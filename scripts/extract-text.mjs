import { createHash } from "node:crypto";
import { mkdir, readFile, readdir, rename, rm, writeFile } from "node:fs/promises";
import { basename, extname, join, relative, resolve } from "node:path";
import { PDFParse } from "pdf-parse";
import mammoth from "mammoth";
import JSZip from "jszip";

const force = process.argv.includes("--force");
const outputRoot = resolve("raw/untracked/tech-share");
const ingestedRoot = resolve("raw/ingested/tech-share");
const rawPath = resolve("data/teams/raw/tech-share.json");
const filesManifestPath = resolve("data/teams/files/download-manifest.json");
const gammaManifestPath = resolve("data/teams/gamma/gamma-manifest.json");

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

async function readJson(path, fallback) {
  try {
    return JSON.parse(await readFile(path, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return fallback;
    throw error;
  }
}

function titleFor(message) {
  return (message.text ?? "")
    .split("\n")
    .map((line) => line.trim())
    .find(Boolean) ?? message.id ?? "untitled";
}

function slugFor(value) {
  return value
    .normalize("NFKD")
    .replace(/[<>:"/\\|?*\u0000-\u001f]+/g, "-")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[. ]+$/g, "")
    .slice(0, 120) || "untitled";
}

function sourceDirectoryNameFor(message) {
  const postedDate = typeof message.postedAt === "string" ? message.postedAt.slice(0, 10) : "unknown-date";
  const title = titleFor(message);
  const hash = createHash("sha256").update(message.id ?? title).digest("hex").slice(0, 8);
  return `${postedDate}-${slugFor(title)}--${hash}`;
}

function outputDirectoryFor(root, message) {
  return resolve(root, sourceDirectoryNameFor(message));
}

function normalizeText(text) {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function stableMessageMarkdown(markdown) {
  return markdown
    .replace(/^- (?:Last seen|Last changed|Content hash):.*$/gm, "")
    .replace(/\r\n/g, "\n")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n{2,}/g, "\n")
    .trim();
}

function messageIdForMarkdown(markdown) {
  return markdown.match(/^- Message ID:\s*(.+)$/m)?.[1]?.trim() || null;
}

async function indexIngestedMessages(root) {
  const byMessageId = new Map();
  async function visit(directory) {
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      const path = join(directory, entry.name);
      if (entry.isDirectory()) await visit(path);
      if (entry.isFile() && entry.name === "message.md") {
        const markdown = await readFile(path, "utf8").catch(() => null);
        if (markdown) {
          const messageId = messageIdForMarkdown(markdown);
          if (messageId) byMessageId.set(messageId, markdown);
        }
      }
    }
  }
  await visit(root).catch((error) => {
    if (error.code !== "ENOENT") throw error;
  });
  return byMessageId;
}

async function extractPdf(filePath) {
  const parser = new PDFParse({ data: await readFile(filePath) });
  try {
    const result = await parser.getText();
    return normalizeText(result.text ?? "");
  } finally {
    await parser.destroy();
  }
}

async function extractDocx(filePath) {
  const result = await mammoth.extractRawText({ path: filePath });
  return normalizeText(result.value ?? "");
}

function decodeXmlText(value) {
  return value
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function slideNumber(path) {
  return Number(path.match(/slide(\d+)\.xml$/)?.[1] ?? Number.MAX_SAFE_INTEGER);
}

async function extractPptx(filePath) {
  const zip = await JSZip.loadAsync(await readFile(filePath));
  const slidePaths = Object.keys(zip.files)
    .filter((path) => /^ppt\/slides\/slide\d+\.xml$/.test(path))
    .sort((left, right) => slideNumber(left) - slideNumber(right));
  const parts = [];
  for (const slidePath of slidePaths) {
    const xml = await zip.files[slidePath].async("text");
    const texts = [...xml.matchAll(/<a:t>(.*?)<\/a:t>/gs)]
      .map((match) => decodeXmlText(match[1]).trim())
      .filter(Boolean);
    if (texts.length > 0) {
      parts.push(`## Slide ${slideNumber(slidePath)}\n\n${texts.join("\n")}`);
    }
  }
  return normalizeText(parts.join("\n\n"));
}

async function extractText(filePath) {
  const extension = extname(filePath).toLowerCase();
  if (extension === ".pdf") return extractPdf(filePath);
  if (extension === ".docx") return extractDocx(filePath);
  if (extension === ".pptx") return extractPptx(filePath);
  throw new Error(`Unsupported file type: ${extension || "none"}`);
}

function filesForMessage(message, filesManifest, gammaManifest) {
  const messageId = message.id;
  const files = [];
  for (const entry of asArray(filesManifest.downloaded)) {
    if (!asArray(entry.sourceMessageIds).includes(messageId)) continue;
    if (isExcludedSourceUrl(entry.sourceUrl)) continue;
    files.push({
      sourceKind: "SharePoint",
      sourceUrl: entry.sourceUrl,
      displayName: entry.fileName ?? basename(entry.localPath ?? "file"),
      localPath: entry.localPath,
    });
  }
  for (const entry of asArray(gammaManifest.downloaded)) {
    if (!asArray(entry.sourceMessageIds).includes(messageId)) continue;
    files.push({
      sourceKind: "Gamma",
      sourceUrl: entry.sourceUrl,
      displayName: `${entry.slug ?? basename(entry.pdfPath ?? "gamma")}.pdf`,
      localPath: entry.pdfPath,
    });
  }
  return files.filter((file) => file.localPath);
}

function isExcludedSourceUrl(sourceUrl) {
  try {
    const decodedUrl = decodeURIComponent(new URL(sourceUrl).href);
    return [
      "InfoQ-2020中国技术发展白皮书.pdf",
      "2021年元宇宙报告0.991版.pdf",
      "英文报告原文The 100 Definitive Applications of Generative AI by Marc Zao Sanders Filtered.pdf",
      "the-state-of-ai-in-2025-agents-innovation-and-transformation.pdf",
    ].some((fragment) => decodedUrl.includes(fragment));
  } catch {
    return false;
  }
}

async function writeAtomic(path, contents) {
  const temporaryPath = `${path}.tmp`;
  await writeFile(temporaryPath, contents);
  await rename(temporaryPath, path);
}

function markdownLinkText(value) {
  return String(value ?? "").replace(/[\[\]]/g, "").trim();
}

function messageMarkdown(message, files) {
  return [
    `# ${titleFor(message)}`,
    "",
    `- Message ID: ${message.id ?? ""}`,
    `- Author: ${message.author ?? ""}`,
    `- Posted: ${message.postedAt ?? ""}`,
    `- Presentation sources: ${files.length}`,
    "",
    "## Links",
    "",
    ...asArray(message.links).map((link) => `- [${markdownLinkText(link.text || link.href)}](${link.href})`),
    "",
    "## Attachments",
    "",
    ...asArray(message.attachments).map((attachment) => `- [${markdownLinkText(attachment.name || attachment.href)}](${attachment.href})`),
    "",
    "## Raw Message",
    "",
    message.text ?? "",
    "",
  ].join("\n");
}

function presentationHeader(message, files) {
  return [
    `# ${titleFor(message)} - Presentation Text`,
    "",
    `- Message ID: ${message.id ?? ""}`,
    `- Author: ${message.author ?? ""}`,
    `- Posted: ${message.postedAt ?? ""}`,
    `- Source files: ${files.length}`,
    "",
  ].join("\n");
}

const raw = await readJson(rawPath, { messages: [] });
const filesManifest = await readJson(filesManifestPath, { downloaded: [] });
const gammaManifest = await readJson(gammaManifestPath, { downloaded: [] });
const messages = asArray(raw.messages);

await mkdir(outputRoot, { recursive: true });

const summary = {
  outputRoot: relative(process.cwd(), outputRoot),
  messagesScanned: messages.length,
  messageDirectories: 0,
  messageOnlyDirectories: 0,
  skippedAlreadyIngested: 0,
  stableDuplicatesRemoved: 0,
  incrementalMessages: 0,
  filesConsidered: 0,
  presentationFilesWritten: 0,
  presentationFilesSkippedExisting: 0,
  filesExtracted: 0,
  filesFailed: 0,
};
const manifest = { capturedAt: new Date().toISOString(), outputRoot: relative(process.cwd(), outputRoot), entries: [] };
const ingestedMessagesById = await indexIngestedMessages(ingestedRoot);

for (const message of messages) {
  const files = filesForMessage(message, filesManifest, gammaManifest);
  const messageDirectory = outputDirectoryFor(outputRoot, message);
  const ingestedMessagePath = resolve(outputDirectoryFor(ingestedRoot, message), "message.md");
  const nextMessageMarkdown = messageMarkdown(message, files);
  const existingIngestedMessage =
    ingestedMessagesById.get(message.id) ??
    await readFile(ingestedMessagePath, "utf8").catch(() => null);
  if (!force && existingIngestedMessage &&
      stableMessageMarkdown(existingIngestedMessage) === stableMessageMarkdown(nextMessageMarkdown)) {
    summary.skippedAlreadyIngested += 1;
    if (resolve(messageDirectory) !== resolve(outputDirectoryFor(ingestedRoot, message))) {
      await rm(messageDirectory, { recursive: true, force: true });
      summary.stableDuplicatesRemoved += 1;
    }
    continue;
  }
  summary.incrementalMessages += 1;
  const messagePath = resolve(messageDirectory, "message.md");
  const presentationPath = resolve(messageDirectory, "presentation.md");
  await mkdir(messageDirectory, { recursive: true });
  await writeAtomic(messagePath, nextMessageMarkdown);
  summary.messageDirectories += 1;

  const entry = {
    messageId: message.id ?? null,
    title: titleFor(message),
    author: message.author ?? null,
    postedAt: message.postedAt ?? null,
    directory: relative(process.cwd(), messageDirectory),
    messagePath: relative(process.cwd(), messagePath),
    files: [],
  };

  if (files.length === 0) {
    summary.messageOnlyDirectories += 1;
    manifest.entries.push(entry);
    continue;
  }

  entry.presentationPath = relative(process.cwd(), presentationPath);

  const existingPresentation = await readFile(presentationPath, "utf8").catch(() => null);
  if (!force && existingPresentation?.trim()) {
    summary.presentationFilesSkippedExisting += 1;
    manifest.entries.push({ ...entry, skipped: true });
    continue;
  }

  const sections = [presentationHeader(message, files)];
  for (const file of files) {
    summary.filesConsidered += 1;
    const sourcePath = resolve(file.localPath);
    try {
      const text = await extractText(sourcePath);
      summary.filesExtracted += 1;
      sections.push([
        `## ${file.sourceKind}: ${file.displayName}`,
        "",
        `- Source URL: ${file.sourceUrl}`,
        `- Local source: ${relative(process.cwd(), sourcePath)}`,
        "",
        text || "(No text extracted.)",
        "",
      ].join("\n"));
      entry.files.push({
        sourceKind: file.sourceKind,
        displayName: file.displayName,
        sourceUrl: file.sourceUrl,
        localPath: relative(process.cwd(), sourcePath),
        textLength: text.length,
      });
    } catch (error) {
      summary.filesFailed += 1;
      sections.push([
        `## ${file.sourceKind}: ${file.displayName}`,
        "",
        `- Source URL: ${file.sourceUrl}`,
        `- Local source: ${relative(process.cwd(), sourcePath)}`,
        `- Extraction error: ${error.message}`,
        "",
      ].join("\n"));
      entry.files.push({
        sourceKind: file.sourceKind,
        displayName: file.displayName,
        sourceUrl: file.sourceUrl,
        localPath: relative(process.cwd(), sourcePath),
        error: error.message,
      });
    }
  }

  await writeAtomic(presentationPath, `${sections.join("\n")}\n`);
  summary.presentationFilesWritten += 1;
  manifest.entries.push(entry);
}

await writeAtomic(resolve(outputRoot, "manifest.json"), `${JSON.stringify(manifest, null, 2)}\n`);
console.log(JSON.stringify(summary, null, 2));
