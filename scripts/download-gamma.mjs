import { createHash } from "node:crypto";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";

const inputPath = process.argv[2];
if (!inputPath) {
  throw new Error("Usage: npm run download:gamma -- <capture-json-path> [--list] [--only <gamma-url-or-slug>]");
}

const listOnly = process.argv.includes("--list");
const onlyIndex = process.argv.indexOf("--only");
const only = onlyIndex === -1 ? null : process.argv[onlyIndex + 1];
if (onlyIndex !== -1 && !only) {
  throw new Error("Usage: --only <gamma-url-or-slug>");
}

const capture = JSON.parse(await readFile(resolve(inputPath), "utf8"));
const outputDirectory = resolve("data/teams/gamma");
const manifestPath = resolve(outputDirectory, "gamma-manifest.json");
const navigationTimeout = 90_000;
const settleTimeout = 15_000;

async function hasValidPdf(filePath) {
  try {
    return (await readFile(filePath, { flag: "r" })).subarray(0, 5).equals(Buffer.from("%PDF-"));
  } catch {
    return false;
  }
}

function isGammaUrl(href) {
  if (typeof href !== "string") return false;
  try {
    const source = new URL(href);
    return source.hostname === "gamma.app" && source.pathname.startsWith("/docs/");
  } catch {
    return false;
  }
}

function slugFor(sourceUrl) {
  const source = new URL(sourceUrl);
  const rawSlug = decodeURIComponent(source.pathname.split("/").filter(Boolean).at(-1) ?? "gamma");
  return rawSlug
    .replace(/[^a-z0-9._-]+/gi, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120) || "gamma";
}

function localBaseNameFor(sourceUrl) {
  const sourceHash = createHash("sha256").update(sourceUrl).digest("hex").slice(0, 10);
  return `${slugFor(sourceUrl)}--${sourceHash}`;
}

function collectGammaLinks(messages) {
  const byHref = new Map();
  for (const message of messages) {
    for (const link of message.links ?? []) {
      const href = typeof link?.href === "string" ? link.href.trim() : "";
      if (!isGammaUrl(href)) continue;
      const existing = byHref.get(href) ?? {
        href,
        text: link.text || href,
        sourceMessageIds: [],
      };
      if (message.id && !existing.sourceMessageIds.includes(message.id)) {
        existing.sourceMessageIds.push(message.id);
      }
      byHref.set(href, existing);
    }
  }
  return [...byHref.values()];
}

async function writeManifest(manifest) {
  const temporaryPath = `${manifestPath}.tmp`;
  await writeFile(temporaryPath, `${JSON.stringify(manifest, null, 2)}\n`);
  await rename(temporaryPath, manifestPath);
}

const messages = Array.isArray(capture.messages) ? capture.messages : [];
let gammaLinks = collectGammaLinks(messages);
if (only) {
  gammaLinks = gammaLinks.filter((entry) => entry.href === only || slugFor(entry.href).includes(only));
  if (gammaLinks.length === 0) throw new Error(`No Gamma link matches: ${only}`);
}

if (listOnly) {
  console.log(JSON.stringify({ count: gammaLinks.length, links: gammaLinks }, null, 2));
  process.exit(0);
}

await mkdir(outputDirectory, { recursive: true });

let manifest;
try {
  manifest = JSON.parse(await readFile(manifestPath, "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  manifest = { capturedAt: null, downloaded: [], unresolved: [] };
}
manifest.downloaded ??= [];
manifest.unresolved ??= [];

let browser;
try {
  browser = await chromium.connectOverCDP("http://127.0.0.1:9222");
} catch {
  throw new Error("Chrome is not available. Run `npm run teams:browser` and keep that window open.");
}
const context = browser.contexts()[0];
if (!context) throw new Error("No browser context is available in the Chrome session.");
const page = await context.newPage();
page.setDefaultTimeout(settleTimeout);

for (const entry of gammaLinks) {
  const baseName = localBaseNameFor(entry.href);
  const pdfPath = resolve(outputDirectory, `${baseName}.pdf`);
  const temporaryPdfPath = resolve(outputDirectory, `${baseName}.download.pdf`);
  if (await hasValidPdf(pdfPath)) {
    manifest.downloaded = manifest.downloaded.filter((item) => item.sourceUrl !== entry.href);
    manifest.unresolved = manifest.unresolved.filter((item) => item.sourceUrl !== entry.href);
    manifest.downloaded.push({
      slug: slugFor(entry.href),
      pdfPath,
      sourceUrl: entry.href,
      sourceMessageIds: entry.sourceMessageIds,
      capturedAt: new Date().toISOString(),
      skipped: true,
    });
    manifest.capturedAt = new Date().toISOString();
    await writeManifest(manifest);
    console.log(`Skipping existing Gamma PDF: ${slugFor(entry.href)}`);
    continue;
  }
  console.log(`Archiving Gamma: ${slugFor(entry.href)}`);

  try {
    await unlink(temporaryPdfPath).catch(() => undefined);
    await page.goto(entry.href, { waitUntil: "domcontentloaded", timeout: navigationTimeout });
    await page.waitForLoadState("networkidle", { timeout: settleTimeout }).catch(() => undefined);
    await page.locator("body").waitFor({ state: "visible", timeout: settleTimeout });
    await page.pdf({ path: temporaryPdfPath, format: "A4", printBackground: true });
    if (!await hasValidPdf(temporaryPdfPath)) throw new Error("Generated PDF is invalid.");
    await rename(temporaryPdfPath, pdfPath);

    manifest.downloaded = manifest.downloaded.filter((item) => item.sourceUrl !== entry.href);
    manifest.unresolved = manifest.unresolved.filter((item) => item.sourceUrl !== entry.href);
    manifest.downloaded.push({
      slug: slugFor(entry.href),
      pdfPath,
      sourceUrl: entry.href,
      sourceMessageIds: entry.sourceMessageIds,
      capturedAt: new Date().toISOString(),
    });
  } catch (error) {
    await unlink(temporaryPdfPath).catch(() => undefined);
    manifest.unresolved = manifest.unresolved.filter((item) => item.sourceUrl !== entry.href);
    manifest.unresolved.push({
      slug: slugFor(entry.href),
      sourceUrl: entry.href,
      sourceMessageIds: entry.sourceMessageIds,
      reason: error.message,
    });
    console.log(`Gamma archive failed: ${slugFor(entry.href)} (${error.message})`);
  }

  manifest.capturedAt = new Date().toISOString();
  await writeManifest(manifest);
}

await page.close();
await writeManifest(manifest);
console.log(`Archived ${manifest.downloaded.length} Gamma PDFs. Manifest: ${manifestPath}`);