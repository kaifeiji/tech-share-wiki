import { readFile, writeFile } from "node:fs/promises";
import { relative, resolve } from "node:path";

const manifestPath = resolve("docs/sources/tech-share/manifest.json");
const outputPath = resolve("docs/topics/_coverage.md");

const dispositions = [
  ["channel-operations", /tech\s*share.*(?:guide|规则|预告|资源|材料|上传|issue)|(?:请|麻烦).*(?:上传|添加|预告)|added.*techshare/i],
  ["external-reference", /^(?:https?:\/\/|www\.)|(?:released|launches|introducing|announced|news|report|白皮书|报告|invite code|worth checking|有一个|转发)/i],
  ["agent-systems-protocols", /\bagent\b|\bautogen\b|\blanggraph\b|\blangchain\b|\bmcp\b|\ba2a\b|computer use|browser-use|webmcp|openclaw|harness|skills?/i],
  ["ai-assisted-engineering", /copilot|claude code|coding agent|vibe coding|spec.?driven|ai software engineer|issue verification|ai-native engineering|ai builds/i],
  ["prompting-interaction", /prompt|chain.of.thought|\bcot\b|\breact\b|context engineering|chat\s?bot|conversational ai/i],
  ["rag-knowledge-data", /\brag\b|graphrag|embedding|knowledge graph|知识图谱|open knowledge|document.*retrieval/i],
  ["multimodal-generative-media", /multimodal|text.to.video|sora|whisper|text.to.speech|\basr\b|ai video|music generation|suno|dall.?e|firefly|image generation/i],
  ["geospatial-spatial-computing", /geoai|llm.?geo|geospatial|\bgis\b|arcgis|map(?:s|illary)?\b|satellite imagery|cartography|spatial (?:app|intelligence|computing|reasoning)|world model/i],
  ["robotics-embodied-autonomy", /robot|robotaxi|autonomous driving|embodied ai|humanoid|sim2real|motion planning/i],
  ["computer-vision-graphics-3d-xr", /computer vision|\byolo\b|deep sort|gaussian splatting|mesh|\b3d\b|webxr|\bar\b|\bvr\b|rendering|webgpu|webgl/i],
  ["security-privacy-identity", /security|privacy|phishing|prompt injection|copyright|forget|right to be forgotten|attack llm/i],
  ["design-ux-accessibility", /\bux\b|\bui\b|figma|design system|accessibility|\ba11y\b|\baria\b|typography|design trend|aesthetic/i],
  ["product-business-domain-ai", /ai (?:in|for|powered)|ai.?based|health|medical|sport|finance|stock|logistics|education|marketing|industry|agriculture|traffic|home appliance/i],
  ["ai-training-evaluation", /\bllm\b|large language model|foundation model|\bgpt\b|gemini|llama|deepseek|transformer|rlhf|benchmark|evaluation|metrics|fine.?tun|mixture of experts|flash attention|mechanistic/i],
  ["web-frontend-app-platform", /react|frontend|front-end|web app|webassembly|\bwasm\b|browser|electron|mobile|android|ios|design2code|low.?code|widget/i],
  ["cloud-backend-devops-data", /kubernetes|microservice|database|\bflink\b|\bapi\b|devops|docker|build system|performance|cloud|server|monorepo|\bvite\b/i],
  ["science-math-emerging-tech", /quantum|physics|biology|astronomy|blockchain|\bnft\b|\b5g\b|metaverse|neuralink|formula 1|human body/i],
];

function asArray(value) {
  return Array.isArray(value) ? value : [];
}

function evidenceFor(entry) {
  const values = ["M"];
  if (entry.presentationPath) values.push("P");
  if (asArray(entry.files).length > 0) values.push("F");
  if (entry.skipped) values.push("S");
  return values.join(",");
}

function titleDate(title) {
  return title.match(/^(\d{4}-\d{2}-\d{2})\b/)?.[1] ?? "";
}

function classify(entry) {
  const title = entry.title ?? "";
  const matches = dispositions.filter(([, pattern]) => pattern.test(title));
  if (matches.length === 0) return ["needs-review", "title does not match a durable topic rule"];
  return [matches[0][0], matches.length > 1 ? `matched ${matches.length} rules; primary topic selected` : "title rule matched"];
}

function sourceLink(entry) {
  const sourcePath = entry.messagePath.replaceAll("\\", "/");
  const target = relative(resolve("docs/topics"), resolve(sourcePath)).replaceAll("\\", "/");
  const identifier = sourcePath.match(/--([a-f0-9]{8})\/message\.md$/i)?.[1] ?? entry.messageId;
  return `[${identifier}](${target})`;
}

const manifest = JSON.parse(await readFile(manifestPath, "utf8"));
const entries = asArray(manifest.entries);
const rows = entries.map((entry) => {
  const [disposition, note] = classify(entry);
  const posted = entry.postedAt?.slice(0, 10) ?? "unknown";
  const scheduled = titleDate(entry.title ?? "");
  return `| ${sourceLink(entry)} | ${posted} | ${scheduled === posted ? "" : scheduled} | ${disposition} | ${evidenceFor(entry)} | ${note} |`;
});

const output = `# Tech Share Coverage Ledger\n\nGenerated from \`docs/sources/tech-share/manifest.json\`. Do not edit manually; run \`npm run plan:coverage\`.\n\nInvariant: ${entries.length} manifest entries = ${rows.length} ledger rows; every row has one disposition.\n\nDisposition precedence: \`channel-operations\`, \`external-reference\`, then the first matching content topic. \`needs-review\` is a deliberate queue for titles that cannot be classified safely.\n\nEvidence: \`M\` message, \`P\` presentation text, \`F\` listed file, \`S\` extraction skipped because presentation text already existed.\n\n| source | posted | scheduled | disposition | evidence | review note |\n| --- | --- | --- | --- | --- | --- |\n${rows.join("\n")}\n`;

await writeFile(outputPath, output, "utf8");
console.log(`Wrote ${rows.length} coverage rows to ${relative(process.cwd(), outputPath)}.`);