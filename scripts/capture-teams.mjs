import { createHash } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";

const argumentsAfterScript = process.argv.slice(2);
const channelUrl =
  argumentsAfterScript.find((argument) => argument.startsWith("https://")) ??
  "https://teams.cloud.microsoft/l/channel/19%3A16cc8d227d7344579125b6117bda1b6e%40thread.skype/Tech%20Share?groupId=64d4d2da-f4b7-4bf1-96b0-4e6c40173bcd&tenantId=aee6e3c9-711e-4c7c-bd27-04f2307db20d";
const maxPostsArgument = argumentsAfterScript.indexOf("--max-posts");
const maxPosts =
  maxPostsArgument === -1
    ? Number.POSITIVE_INFINITY
    : Number.parseInt(argumentsAfterScript[maxPostsArgument + 1] ?? "", 10);
if (!Number.isFinite(maxPosts) && maxPosts !== Number.POSITIVE_INFINITY || maxPosts <= 0) {
  throw new Error("--max-posts must be a positive integer.");
}
const directionArgument = argumentsAfterScript.indexOf("--direction");
const direction = directionArgument === -1 ? "up" : argumentsAfterScript[directionArgument + 1];
if (direction !== "up" && direction !== "down") {
  throw new Error("--direction must be either up or down.");
}
const scrollDistanceArgument = argumentsAfterScript.indexOf("--scroll-distance");
const scrollDistance =
  scrollDistanceArgument === -1
    ? null
    : Number.parseInt(argumentsAfterScript[scrollDistanceArgument + 1] ?? "", 10);
if (scrollDistance !== null && (!Number.isFinite(scrollDistance) || scrollDistance <= 0)) {
  throw new Error("--scroll-distance must be a positive integer in pixels.");
}
const outputDirectory = resolve("data/teams/raw");
const outputPath = resolve(outputDirectory, "tech-share.json");

const timestampPattern = /^(?:\d{1,2}\/\d{1,2}|星期.)\s+\d{1,2}:\d{2}$/;
const noisePattern = /^(?:查看更多信息|在会话中回复|已编辑|\d+\s*个\s*.*表情符号。|\d+)$/;
const nextPresentersPattern = /^Next four presenters[：:]?$/i;

function cleanLines(lines) {
  const nextPresentersIndex = lines.findIndex((line) => nextPresentersPattern.test(line.trim()));
  const contentLines = nextPresentersIndex === -1 ? lines : lines.slice(0, nextPresentersIndex);
  return contentLines.filter((line) => !noisePattern.test(line.trim()));
}

function parseThread(rawText) {
  const lines = rawText.split("\n").map((line) => line.trim()).filter(Boolean);
  const replyStarts = [];
  for (let index = 2; index < lines.length - 1; index += 1) {
    if (timestampPattern.test(lines[index + 1]) && !noisePattern.test(lines[index])) {
      replyStarts.push(index);
    }
  }

  const firstReplyStart = replyStarts[0] ?? lines.length;
  const replies = replyStarts.map((start, replyIndex) => {
    const end = replyStarts[replyIndex + 1] ?? lines.length;
    const text = cleanLines(lines.slice(start + 2, end)).join("\n");
    return { author: lines[start], text };
  }).filter((reply) => reply.text);

  return {
    author: lines[0] ?? null,
    postedAt: timestampPattern.test(lines[1] ?? "") ? lines[1] : null,
    text: cleanLines(lines.slice(2, firstReplyStart)).join("\n"),
    replies,
  };
}

function sourceTimestamp(sourceId) {
  const timestamp = Number(sourceId?.match(/^message-body-(\d{13})$/)?.[1]);
  return Number.isFinite(timestamp) ? new Date(timestamp).toISOString() : null;
}

function isRetiredTechShareRepoUrl(href) {
  try {
    const source = new URL(href);
    return source.hostname === "github.com" &&
      source.pathname.toLowerCase().startsWith("/esri-devcenter-beijing/techshare");
  } catch {
    return false;
  }
}

function cleanLinks(message) {
  const attachmentHrefs = new Set(
    (Array.isArray(message.attachments) ? message.attachments : [])
      .map((attachment) => typeof attachment?.href === "string" ? attachment.href.trim() : "")
      .filter(Boolean),
  );
  if (!Array.isArray(message.links)) return message;

  return {
    ...message,
    links: message.links.filter((link) => {
      const href = typeof link?.href === "string" ? link.href.trim() : "";
      return href && !attachmentHrefs.has(href) && !isRetiredTechShareRepoUrl(href);
    }),
  };
}

function attachmentNameScore(name) {
  const trimmedName = name.trim();
  if (!trimmedName) return 0;
  if (/^https?:\/\//i.test(trimmedName)) return 1;
  if (/^(?:link|ppt|slides|ppt uploaded)$/i.test(trimmedName)) return 2;
  if (/\.(pdf|pptx?|docx?|xlsx?|zip)$/i.test(trimmedName)) return 5;
  return 3;
}

function betterAttachment(existing, next) {
  if (!existing) return next;
  if (!existing.href && next.href) return next;
  if (attachmentNameScore(next.name) > attachmentNameScore(existing.name)) return next;
  return existing;
}

function contentComparable(message) {
  return {
    id: message.id ?? null,
    author: message.author ?? null,
    postedAt: message.postedAt ?? null,
    text: message.text ?? "",
    links: (Array.isArray(message.links) ? message.links : [])
      .map((link) => ({ text: link.text ?? "", href: link.href ?? "" }))
      .sort((left, right) => `${left.href}\n${left.text}`.localeCompare(`${right.href}\n${right.text}`)),
    attachments: (Array.isArray(message.attachments) ? message.attachments : [])
      .map((attachment) => ({
        name: attachment.name ?? "",
        href: attachment.href ?? "",
        source: attachment.source ?? "",
      }))
      .sort((left, right) => `${left.href}\n${left.name}`.localeCompare(`${right.href}\n${right.name}`)),
    replies: (Array.isArray(message.replies) ? message.replies : [])
      .map((reply) => ({ author: reply.author ?? "", text: reply.text ?? "" })),
  };
}

function contentHashFor(message) {
  return createHash("sha256").update(JSON.stringify(contentComparable(message))).digest("hex");
}

function withCaptureMetadata(message, existing, capturedAt) {
  const contentHash = contentHashFor(message);
  const previousContentHash = existing?.contentHash ?? (existing ? contentHashFor(existing) : null);
  const changed = previousContentHash !== contentHash;
  return {
    ...message,
    contentHash,
    firstCapturedAt: existing?.firstCapturedAt ?? existing?.capturedAt ?? capturedAt,
    lastSeenAt: capturedAt,
    lastChangedAt: changed ? capturedAt : existing?.lastChangedAt ?? capturedAt,
  };
}

let browser;
try {
  browser = await chromium.connectOverCDP("http://127.0.0.1:9222");
} catch {
  throw new Error("Teams Chrome is not available. Run `npm run teams:browser` and keep that window open.");
}
const context = browser.contexts()[0];
if (!context) throw new Error("No browser context is available in the Teams Chrome session.");
const page =
  context.pages().find((candidate) => candidate.url().includes("teams.cloud.microsoft")) ??
  context.pages()[0] ??
  (await context.newPage());

console.log("Connected to the existing Teams Chrome. Confirm the target channel is visible.");
console.log(
  `Press Enter here to capture the currently loaded channel history (max posts: ${Number.isFinite(maxPosts) ? maxPosts : "unlimited"}; direction: ${direction}; scroll distance: ${scrollDistance ?? "80% viewport"}).`,
);
await new Promise((resolveInput) => process.stdin.once("data", resolveInput));

await mkdir(outputDirectory, { recursive: true });
let archive;
try {
  archive = JSON.parse(await readFile(outputPath, "utf8"));
} catch (error) {
  if (error.code !== "ENOENT") throw error;
  archive = { channelUrl, createdAt: new Date().toISOString(), messages: [] };
}
if (!Array.isArray(archive.messages)) throw new Error("Existing tech-share.json has no messages array.");
archive.messages = archive.messages.map(cleanLinks);

const snapshots = [];
const archiveIndexById = new Map(
  archive.messages.map((message, index) => [message.id, index]).filter(([id]) => id),
);
const capturedThisRun = new Set();
const diagnostics = [];
let newSinceFlush = 0;
let capturedCount = 0;
let boundaryWaits = 0;
const maxBoundaryWaits = 8;

async function flushArchive() {
  if (snapshots.length === 0) return;
  const capturedAt = new Date().toISOString();
  for (const message of snapshots.splice(0)) {
    const existingIndex = archiveIndexById.get(message.id);
    if (existingIndex === undefined) {
      archiveIndexById.set(message.id, archive.messages.length);
      archive.messages.push(withCaptureMetadata(message, null, capturedAt));
    } else {
      archive.messages[existingIndex] = withCaptureMetadata(message, archive.messages[existingIndex], capturedAt);
    }
  }
  archive.updatedAt = capturedAt;
  archive.channelUrl = channelUrl;
  const temporaryPath = `${outputPath}.tmp`;
  await writeFile(temporaryPath, `${JSON.stringify(archive, null, 2)}\n`);
  await rename(temporaryPath, outputPath);
  newSinceFlush = 0;
  console.log(`Saved ${archive.messages.length} total posts to ${outputPath}`);
}

for (let index = 0; capturedCount < maxPosts; index += 1) {
  let moved = false;
  let frameNavigated = false;
  for (const frame of [page.mainFrame()]) {
    let snapshot;
    try {
      snapshot = await frame.evaluate(({ scrollDirection, distanceOverride }) => {
    const messageBodies = [...document.querySelectorAll("[id^='message-body-']")];
    const scrollContainer = document.querySelector("[data-tid='channel-pane-viewport']") ?? messageBodies
      .flatMap((body) => {
        const ancestors = [];
        let ancestor = body.parentElement;
        while (ancestor) {
          if (ancestor.scrollHeight - ancestor.clientHeight > 200) ancestors.push(ancestor);
          ancestor = ancestor.parentElement;
        }
        return ancestors;
      })
      .sort(
        (left, right) =>
          right.querySelectorAll("[id^='message-body-']").length -
            left.querySelectorAll("[id^='message-body-']").length ||
          left.clientHeight - right.clientHeight,
      )[0] ?? document.scrollingElement;
    const isSupportedAttachmentUrl = (href) => {
      try {
        const source = new URL(href);
        const decodedHref = decodeURIComponent(source.href);
        const excludedAttachmentFragments = [
          "InfoQ-2020中国技术发展白皮书.pdf",
          "2021年元宇宙报告0.991版.pdf",
          "英文报告原文The 100 Definitive Applications of Generative AI by Marc Zao Sanders Filtered.pdf",
          "the-state-of-ai-in-2025-agents-innovation-and-transformation.pdf",
        ];
        if (excludedAttachmentFragments.some((fragment) => decodedHref.includes(fragment))) return false;
        if (!source.hostname.endsWith("sharepoint.com")) return false;
        return (
          /\.(pdf|pptx?|docx?|xlsx?|zip)(?:$|[?#])/i.test(href) ||
          source.pathname.startsWith("/:")
        );
      } catch {
        return false;
      }
    };
    const messages = [...document.querySelectorAll(
      "article, [role='listitem'], [data-message-id], [data-tid*='message']",
    )]
      .map((element) => ({
        id: element.getAttribute("id")?.startsWith("reply-chain-summary-")
          ? element.getAttribute("id")
          : null,
        sourceId: element.querySelector("[id^='message-body-']")?.id ?? null,
        text: (element.innerText ?? "").trim(),
        links: [...element.querySelectorAll("a[href]")].map((link) => ({
          text: (link.textContent ?? "").trim(),
          href: link.href,
        })),
        attachments: [...element.querySelectorAll("[data-tid='file-attachment-grid'], a[href]")]
          .flatMap((attachment) => {
            const labels = [
              attachment.getAttribute("aria-label"),
              ...[...attachment.querySelectorAll("[aria-label]")].map((child) => child.getAttribute("aria-label")),
            ].filter(Boolean);
            const cardText = labels.join("\n");
            const href = attachment instanceof HTMLAnchorElement
              ? attachment.href
              : cardText.match(/https?:\/\/[^\s]+/i)?.[0] ?? null;
            const name =
              attachment.querySelector("[data-testid='content-card-custom-title']")?.getAttribute("aria-label")?.split("\n")[0] ??
              attachment.getAttribute("aria-label") ??
              attachment.textContent ??
              "";
            const isTeamsFileCard = attachment.matches("[data-tid='file-attachment-grid']");
            return [{ name: name.trim(), href, source: isTeamsFileCard ? "file-card" : "external-link" }];
          })
          .filter(({ name, href, source }) => {
            if (href) return isSupportedAttachmentUrl(href);
            return source === "file-card" && /\.(pdf|pptx?|docx?|xlsx?|zip)$/i.test(name);
          }),
      }))
      .filter((message) => {
        const replyAffordances = (message.text.match(/在会话中回复/g) ?? []).length;
        return replyAffordances === 1 && !message.text.startsWith("在频道中发布");
      });

    if (messages.length === 0 && document.querySelector("main")?.innerText?.trim()) {
      messages.push({
        text: document.querySelector("main").innerText.trim(),
        links: [...document.querySelectorAll("main a[href]")].map((link) => ({
          text: (link.textContent ?? "").trim(),
          href: link.href,
        })),
      });
    }

    const before = scrollContainer?.scrollTop ?? 0;
    if (scrollContainer) {
      const distance = distanceOverride ?? scrollContainer.clientHeight * 0.8;
      scrollContainer.scrollTop = scrollDirection === "down"
        ? Math.min(scrollContainer.scrollHeight - scrollContainer.clientHeight, before + distance)
        : Math.max(0, before - distance);
      scrollContainer.dispatchEvent(new WheelEvent("wheel", {
        bubbles: true,
        deltaY: scrollDirection === "down" ? distance : -distance,
      }));
      scrollContainer.dispatchEvent(new Event("scroll", { bubbles: true }));
    }
    return {
      messages,
      moved: Boolean(scrollContainer && scrollContainer.scrollTop !== before),
      scrollTop: scrollContainer?.scrollTop ?? 0,
      maxScrollTop: Math.max(0, (scrollContainer?.scrollHeight ?? 0) - (scrollContainer?.clientHeight ?? 0)),
      title: document.title,
      visibleTextLength: (document.body?.innerText ?? "").trim().length,
    };
      }, { scrollDirection: direction, distanceOverride: scrollDistance });
    } catch (error) {
      if (/Execution context was destroyed|frame was detached/i.test(error.message)) {
        frameNavigated = true;
        console.log(`Scroll ${index + 1}: Teams is refreshing; retrying this position.`);
        continue;
      }
      throw error;
    }
    diagnostics.push({
      moved: snapshot.moved,
      title: snapshot.title,
      visibleTextLength: snapshot.visibleTextLength,
      candidateCount: snapshot.messages.length,
    });
    moved ||= snapshot.moved;

    const uniqueMessages = snapshot.messages.filter((message) => {
      const key = message.id ?? message.sourceId ?? message.text.replaceAll(/\s+/g, " ");
      if (capturedThisRun.has(key)) return false;
      capturedThisRun.add(key);
      return true;
    });
    const parsedMessages = uniqueMessages.slice(0, maxPosts - capturedCount).map((message) => {
        const thread = parseThread(message.text);
        const attachmentsByKey = new Map();
        for (const attachment of message.attachments) {
          const name = attachment.name.replace(/^链接\s+/, "");
          const normalized = { name, href: attachment.href, source: attachment.source };
          const key = attachment.href || name;
          attachmentsByKey.set(key, betterAttachment(attachmentsByKey.get(key), normalized));
        }
        const attachments = [...attachmentsByKey.values()];
        return cleanLinks({
          ...(message.id ? { id: message.id } : {}),
          author: thread.author,
          postedAt: sourceTimestamp(message.sourceId) ?? thread.postedAt,
          text: thread.text,
          links: message.links,
          attachments,
          replies: thread.replies,
        });
      });
    snapshots.push(...parsedMessages);
    newSinceFlush += parsedMessages.length;
      capturedCount += parsedMessages.length;
    if (newSinceFlush >= 10) await flushArchive();
    console.log(
      `Scroll ${index + 1}: ${parsedMessages.length} captured posts, ${archive.messages.length + snapshots.length} archived, ${snapshot.moved ? `scrolled ${direction}` : "at scroll boundary"}.`,
    );
  }
  await page.waitForTimeout(moved ? 1200 : 3000);
  if (frameNavigated) continue;
  if (moved) {
    boundaryWaits = 0;
    continue;
  }
  boundaryWaits += 1;
  if (boundaryWaits < maxBoundaryWaits) {
    console.log(`Waiting for Teams to load more history at the scroll boundary (${boundaryWaits}/${maxBoundaryWaits}).`);
    continue;
  }
  console.log("No additional history loaded after boundary retries.");
  break;
}

await flushArchive();
console.log(`Capture complete: ${archive.messages.length} total posts archived.`);