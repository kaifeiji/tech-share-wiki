import { createHash } from "node:crypto";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { basename, resolve } from "node:path";
import { chromium } from "playwright";

const inputPath = process.argv[2];
if (!inputPath) {
  throw new Error("Usage: npm run download:attachments -- <capture-json-path>");
}
const onlyIndex = process.argv.indexOf("--only");
const only = onlyIndex === -1 ? null : process.argv[onlyIndex + 1];
if (onlyIndex !== -1 && !only) {
  throw new Error("Usage: --only <attachment-name-or-url>");
}

const capture = JSON.parse(await readFile(resolve(inputPath), "utf8"));
const outputDirectory = resolve("data/teams/files");
const manifestPath = resolve(outputDirectory, "download-manifest.json");
const directDownloadTimeout = 3_000;
const documentRequestTimeout = 120_000;
const externalPdfRequestTimeout = 600_000;
const officeLoadTimeout = 12_000;
const officeControlTimeout = 3_000;
const pdfDialogTimeout = 8_000;
const pdfDownloadTimeout = 12_000;
const pdfExportAttempts = 8;
const pdfRetryDelay = 1_000;
const previewProbeTimeout = 5_000;
const directAttachments = capture.messages.flatMap((message) =>
  (message.attachments ?? [])
    .filter((attachment) => attachment.href)
    .filter((attachment) => isSharePointUrl(attachment.href))
    .filter((attachment) => !isExcludedSourceUrl(attachment.href))
    .map((attachment) => ({ attachment, messageId: message.id })),
);
const groupedAttachments = Map.groupBy(directAttachments, ({ attachment }) => attachment.href);
const capturedAttachmentUrls = new Set(groupedAttachments.keys());
const sourceUrlsByFileName = new Map();
for (const [href, entries] of groupedAttachments) {
  const fileName = fileNameFor(href, entries[0].attachment.name);
  const sourceUrls = sourceUrlsByFileName.get(fileName) ?? new Set();
  sourceUrls.add(href);
  sourceUrlsByFileName.set(fileName, sourceUrls);
}
const attachmentsToDownload = [...groupedAttachments].filter(
  ([href, entries]) =>
    !only || href === only || entries.some(({ attachment }) => attachment.name === only),
);
if (only && attachmentsToDownload.length === 0) {
  throw new Error(`No captured attachment matches: ${only}`);
}

const browser = await chromium.connectOverCDP("http://127.0.0.1:9222");
const context = browser.contexts()[0];
if (!context) throw new Error("No browser context is available in the Teams Chrome session.");
const page = await context.newPage();
await page.goto("https://esriis.sharepoint.com/sites/beijing", { waitUntil: "domcontentloaded" });
await mkdir(outputDirectory, { recursive: true });

let manifest;
try {
  manifest = JSON.parse(await readFile(manifestPath, "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  manifest = { downloaded: [], unresolved: [] };
}
manifest.capturedAt = new Date().toISOString();
manifest.downloaded ??= [];
manifest.unresolved ??= [];
const attachmentNameWithoutLabel = (name) =>
  name.replace(/^PPT\s+link\s*[:：]\s*/i, "").trim();
manifest.unresolved = manifest.unresolved.filter((entry) => {
  if (entry.sourceUrl && !capturedAttachmentUrls.has(entry.sourceUrl)) return false;
  if (entry.reason !== "No file URL was exposed by Teams." || !entry.messageId) return true;
  const message = capture.messages.find((candidate) => candidate.id === entry.messageId);
  return Boolean(message?.attachments?.some(
    (attachment) =>
      !attachment.href &&
      attachmentNameWithoutLabel(attachment.name) === attachmentNameWithoutLabel(entry.fileName),
  ));
});
const unresolvedKey = (entry) =>
  entry.sourceUrl ?? `${entry.messageId ?? ""}\u0000${entry.fileName}`;
manifest.unresolved = [...new Map(
  manifest.unresolved.map((entry) => [unresolvedKey(entry), entry]),
).values()];
for (const entry of manifest.downloaded) {
  if (!isArxivPdfUrl(entry.sourceUrl) || /\.pdf$/i.test(entry.fileName)) continue;
  const localPath = resolve(outputDirectory, `${entry.fileName}.pdf`);
  try {
    if (!isExpectedBinary(await readFile(entry.localPath))) continue;
    await rename(entry.localPath, localPath);
    entry.fileName = `${entry.fileName}.pdf`;
    entry.localPath = localPath;
  } catch {
    // Leave entries whose prior file cannot be migrated for normal re-download handling.
  }
}

function addUnresolved(entry) {
  manifest.unresolved = manifest.unresolved.filter(
    (existing) => unresolvedKey(existing) !== unresolvedKey(entry),
  );
  manifest.unresolved.push(entry);
}

async function writeManifest() {
  const temporaryPath = `${manifestPath}.tmp`;
  await writeFile(temporaryPath, `${JSON.stringify(manifest, null, 2)}\n`);
  await rename(temporaryPath, manifestPath);
}

function isExpectedBinary(contents) {
  return (
    contents.subarray(0, 4).equals(Buffer.from([0x50, 0x4b, 0x03, 0x04])) ||
    contents.subarray(0, 5).equals(Buffer.from("%PDF-")) ||
    contents.subarray(0, 8).equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]))
  );
}

function isExpectedBinaryContentType(contentType) {
  return /application\/(?:pdf|octet-stream|zip|vnd\.)/i.test(contentType ?? "");
}

function isSharePointUrl(sourceUrl) {
  return new URL(sourceUrl).hostname.endsWith("sharepoint.com");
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

async function pointsToPreviewPage(requestContext, sourceUrl) {
  try {
    const response = await requestContext.head(sourceUrl.toString(), { timeout: previewProbeTimeout });
    if (!response.ok()) return false;
    return !isExpectedBinaryContentType(response.headers()["content-type"]);
  } catch {
    return false;
  }
}

function downloadUrlFor(sourceUrl) {
  const source = new URL(sourceUrl);
  if (isGoogleSlidesUrl(sourceUrl)) {
    return googleSlidesExportUrl(sourceUrl);
  }
  if (source.hostname.endsWith("sharepoint.com") && source.pathname.startsWith("/:")) {
    // Share links carry authorization context in their original query parameters.
    source.searchParams.set("download", "1");
    return source;
  }
  source.searchParams.set("download", "1");
  return source;
}

function filePathFor(sourceUrl) {
  const source = new URL(sourceUrl);
  return decodeURIComponent(source.searchParams.get("id") ?? source.pathname);
}

function isArxivPdfUrl(sourceUrl) {
  const source = new URL(sourceUrl);
  return source.hostname.endsWith("arxiv.org") && /^\/pdf\/[^/]+$/.test(source.pathname);
}

function googleSlidesId(sourceUrl) {
  const source = new URL(sourceUrl);
  if (source.hostname !== "docs.google.com") return null;
  return source.pathname.match(/^\/presentation\/d\/([^/]+)/)?.[1] ?? null;
}

function isGoogleSlidesUrl(sourceUrl) {
  return Boolean(googleSlidesId(sourceUrl));
}

function googleSlidesExportUrl(sourceUrl) {
  const documentId = googleSlidesId(sourceUrl);
  if (!documentId) return new URL(sourceUrl);
  return new URL(`https://docs.google.com/presentation/d/${documentId}/export/pptx`);
}

function fileNameFor(sourceUrl, fallbackName) {
  const googleSlideId = googleSlidesId(sourceUrl);
  if (googleSlideId) return `google-slides-${googleSlideId}.pptx`;
  const fileName = basename(filePathFor(sourceUrl)) || fallbackName;
  if (!/\.(pdf|pptx?|docx?|xlsx?|zip)$/i.test(fileName) && /\.(pdf|pptx?|docx?|xlsx?|zip)$/i.test(fallbackName)) {
    return fallbackName;
  }
  return isArxivPdfUrl(sourceUrl) && !/\.pdf$/i.test(fileName) ? `${fileName}.pdf` : fileName;
}

function localFileNameFor(fileName, sourceUrl) {
  if ((sourceUrlsByFileName.get(fileName)?.size ?? 0) < 2) return fileName;
  const extensionIndex = fileName.lastIndexOf(".");
  const stem = extensionIndex === -1 ? fileName : fileName.slice(0, extensionIndex);
  const extension = extensionIndex === -1 ? "" : fileName.slice(extensionIndex);
  const sourceHash = createHash("sha256").update(sourceUrl).digest("hex").slice(0, 10);
  return `${stem}--${sourceHash}${extension}`;
}

async function visibleOfficeControl(page, selector, timeout) {
  const deadline = Date.now() + timeout;
  while (Date.now() < deadline) {
    for (const frame of page.frames()) {
      const control = frame.locator(selector).first();
      if (await control.isVisible().catch(() => false)) return control;
    }
    await page.waitForTimeout(250);
  }
  throw new Error(`Office control did not become visible: ${selector}`);
}

async function dismissOfficeDialog(page) {
  for (const frame of page.frames()) {
    const closeButton = frame
      .locator("[role='dialog'][aria-modal='true'] button[aria-label='close']")
      .first();
    if (await closeButton.isVisible().catch(() => false)) {
      await closeButton.click({ force: true }).catch(() => undefined);
    }
  }
}

async function downloadFromSharePointPreview(page, sourceUrl, temporaryPath, pdfCommandId) {
  await page.goto(sourceUrl, { waitUntil: "domcontentloaded" });
  await visibleOfficeControl(page, "#FileMenuFlyoutLauncher", officeLoadTimeout);
  let lastError;
  for (let attempt = 1; attempt <= pdfExportAttempts; attempt += 1) {
    try {
      const fileMenu = await visibleOfficeControl(
        page,
        "#FileMenuFlyoutLauncher",
        officeControlTimeout,
      );
      await fileMenu.click();
      const exportMenu = await visibleOfficeControl(
        page,
        "[data-unique-id='FileMenuExportSection']",
        officeControlTimeout,
      );
      await exportMenu.click();
      await visibleOfficeControl(
        page,
        "[role='menu'][aria-label='导出'], [role='menu'][aria-label='Export']",
        officeControlTimeout,
      );
      const downloadControl = await visibleOfficeControl(
        page,
        `[data-unique-id='${pdfCommandId}']`,
        officeControlTimeout,
      );
      await downloadControl.click({ force: true });
      const downloadDialog = await visibleOfficeControl(
        page,
        "[role='dialog'][aria-modal='true']",
        pdfDialogTimeout,
      );
      const confirmDownload = downloadDialog
        .getByRole("button", { name: /^(下载|Download)$/ })
        .first();
      await confirmDownload.waitFor({ state: "visible", timeout: officeControlTimeout });
      const downloadPromise = page.waitForEvent("download", { timeout: pdfDownloadTimeout });
      await confirmDownload.click({ force: true });
      const download = await downloadPromise;
      await download.saveAs(temporaryPath);
      return { contents: await readFile(temporaryPath), exportedAsPdf: true };
    } catch (error) {
      lastError = error;
      if (attempt < pdfExportAttempts) {
        await dismissOfficeDialog(page);
        await page.waitForTimeout(pdfRetryDelay);
      }
    }
  }
  throw lastError;
}

async function downloadFromSharePointPdfPreview(page, sourceUrl, temporaryPath) {
  await page.goto(sourceUrl, { waitUntil: "domcontentloaded" });
  const downloadControl = await visibleOfficeControl(
    page,
    "#downloadCommand, [data-automation-id='downloadCommand']",
    officeLoadTimeout,
  );
  const downloadPromise = page.waitForEvent("download", { timeout: pdfDownloadTimeout });
  await downloadControl.click({ force: true });
  const download = await downloadPromise;
  await download.saveAs(temporaryPath);
  return { contents: await readFile(temporaryPath), fileName: download.suggestedFilename() };
}

async function hasValidExistingDownload(href) {
  const prior = manifest.downloaded.find((entry) => entry.sourceUrl === href);
  if (!prior?.localPath) return false;
  try {
    return isExpectedBinary(await readFile(prior.localPath));
  } catch {
    return false;
  }
}

for (const [href, entries] of attachmentsToDownload) {
  const originalName = entries[0].attachment.name;
  let fileName = fileNameFor(href, originalName);
  const outputPath = resolve(outputDirectory, localFileNameFor(fileName, href));
  const temporaryPath = `${outputPath}.download`;
  if (await hasValidExistingDownload(href)) {
    manifest.unresolved = manifest.unresolved.filter((entry) => entry.sourceUrl !== href);
    continue;
  }
  console.log(`Downloading: ${fileName}`);

  try {
    const downloadUrl = downloadUrlFor(href);
    const sourcePath = filePathFor(href);
    const isPdf = /\.pdf$/i.test(originalName) || /\.pdf$/i.test(sourcePath);
    const isPowerPoint =
      !isPdf && (/\.pptx?$/i.test(originalName) || /\.pptx?$/i.test(sourcePath));
    const isWord = !isPdf && (/\.docx?$/i.test(originalName) || /\.docx?$/i.test(sourcePath));
    let contents;
    let exportedAsPdf = false;
    if (isPdf) {
      if (isSharePointUrl(href) && await pointsToPreviewPage(context.request, downloadUrl)) {
        console.log(`Request looks like a preview; downloading from SharePoint PDF viewer: ${fileName}`);
        const downloaded = await downloadFromSharePointPdfPreview(page, href, temporaryPath);
        contents = downloaded.contents;
        if (downloaded.fileName) fileName = downloaded.fileName;
      } else {
        console.log(`Requesting PDF bytes: ${fileName}`);
        const response = await context.request.get(downloadUrl.toString(), {
          timeout: isSharePointUrl(href) ? documentRequestTimeout : externalPdfRequestTimeout,
        });
        if (!response.ok()) throw new Error(`HTTP ${response.status()}`);
        contents = Buffer.from(await response.body());
        if (!isExpectedBinary(contents) && isSharePointUrl(href)) {
          console.log(`Request returned a preview; downloading from SharePoint PDF viewer: ${fileName}`);
          const downloaded = await downloadFromSharePointPdfPreview(page, href, temporaryPath);
          contents = downloaded.contents;
          if (downloaded.fileName) fileName = downloaded.fileName;
        }
        await writeFile(temporaryPath, contents);
      }
    } else {
      const useOfficePdfExport = isSharePointUrl(href) && (isPowerPoint || isWord) &&
        await pointsToPreviewPage(context.request, downloadUrl);
      const downloadPromise = useOfficePdfExport
        ? null
        : page.waitForEvent("download", { timeout: directDownloadTimeout }).catch((error) => error);
      if (!useOfficePdfExport) {
        await page.goto(downloadUrl.toString(), { waitUntil: "commit" }).catch(() => undefined);
      }
      try {
        if (useOfficePdfExport) throw new Error("Timeout while waiting for direct download");
        const download = await downloadPromise;
        if (download instanceof Error) throw download;
        await download.saveAs(temporaryPath);
        contents = await readFile(temporaryPath);
      } catch (error) {
        if (!/Timeout.*download/i.test(error.message)) throw error;
        if (isSharePointUrl(href) && (isPowerPoint || isWord)) {
          console.log(`No direct download; exporting PDF from SharePoint: ${fileName}`);
          const exported = await downloadFromSharePointPreview(
            page,
            href,
            temporaryPath,
            isWord ? "DownloadAsPDF" : "PptJewelDownloadACopyAsPdf",
          );
          contents = exported.contents;
          exportedAsPdf = exported.exportedAsPdf;
        } else {
          console.log(`No download event; requesting file bytes: ${fileName}`);
          const response = await context.request.get(downloadUrl.toString(), {
            timeout: documentRequestTimeout,
          });
          if (!response.ok()) throw new Error(`HTTP ${response.status()}`);
          contents = Buffer.from(await response.body());
          await writeFile(temporaryPath, contents);
        }
      }
    }
    if (!isExpectedBinary(contents)) {
      throw new Error("The source returned a non-file response instead of an Office/PDF binary.");
    }
    const downloadedFileName = exportedAsPdf
      ? fileName.replace(/\.[^.]+$/, ".pdf")
      : localFileNameFor(fileName, href);
    const downloadedPath = resolve(outputDirectory, downloadedFileName);
    await rename(temporaryPath, downloadedPath);
    manifest.downloaded = manifest.downloaded.filter((entry) => entry.sourceUrl !== href);
    manifest.unresolved = manifest.unresolved.filter((entry) => entry.sourceUrl !== href);
    manifest.downloaded.push({
      fileName: downloadedFileName,
      localPath: downloadedPath,
      sourceUrl: href,
      sourceMessageIds: entries.map(({ messageId }) => messageId).filter(Boolean),
    });
  } catch (error) {
    await unlink(temporaryPath).catch(() => undefined);
    console.log(`Download failed: ${fileName} (${error.message})`);
    addUnresolved({ fileName, sourceUrl: href, reason: error.message });
  }
  await writeManifest();
}

for (const message of capture.messages) {
  const linkedAttachmentNames = new Set(
    (message.attachments ?? [])
      .filter((attachment) => attachment.href)
      .map((attachment) => attachmentNameWithoutLabel(attachment.name)),
  );
  for (const attachment of message.attachments ?? []) {
    const normalizedName = attachmentNameWithoutLabel(attachment.name);
    if (!attachment.href && !linkedAttachmentNames.has(normalizedName)) {
      addUnresolved({
        fileName: attachment.name,
        messageId: message.id ?? null,
        reason: "No file URL was exposed by Teams.",
      });
    }
  }
}

await writeManifest();
await page.close();
console.log(`Downloaded ${manifest.downloaded.length} files. Manifest: ${manifestPath}`);