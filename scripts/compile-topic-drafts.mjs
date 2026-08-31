import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const planPath = resolve("docs/topics/_plan.md");
const topicsPath = resolve("docs/topics");

function topicSections(plan) {
  return [...plan.matchAll(/^### ([a-z0-9-]+)\n([\s\S]*?)(?=^### |^## |(?![\s\S]))/gm)].map((match) => {
    const [, slug, body] = match;
    const title = body.match(/^- Title: (.+)$/m)?.[1] ?? slug;
    const scope = body.match(/^- Scope: (.+)$/m)?.[1] ?? "Scope requires review.";
    const exclude = body.match(/^- Exclude: (.+)$/m)?.[1] ?? "No exclusion rule recorded.";
    const sources = [...body.matchAll(/^  - \[([^\]]+)\]\((\.\.\/sources\/tech-share\/[^)]+\/message\.md)\) - (.+)$/gm)]
      .map((source) => ({ title: source[1], path: source[2], note: source[3] }));
    return { slug, title, scope, exclude, sources };
  });
}

async function messageMetadata(planRelativePath) {
  const sourcePath = resolve("docs/topics", decodeURI(planRelativePath));
  try {
    const text = (await readFile(sourcePath, "utf8")).replaceAll("\r\n", "\n");
    return {
      title: text.match(/^# (.+)$/m)?.[1] ?? "Untitled source",
      author: text.match(/^- Author: (.+)$/m)?.[1] ?? "Unknown",
      posted: text.match(/^- Posted: (\d{4}-\d{2}-\d{2})/m)?.[1] ?? "Unknown",
      presentation: existsSync(sourcePath.replace(/message\.md$/, "presentation.md")),
    };
  } catch {
    return { title: "Missing source", author: "Unknown", posted: "Unknown", presentation: false, missing: true };
  }
}

function topicRelativePath(planRelativePath) {
  return planRelativePath;
}

async function topicFor(topic) {
  const indexedSources = await Promise.all(topic.sources.map(async (source) => ({ ...source, ...(await messageMetadata(source.path)) })));
  const sourceIndex = indexedSources.length === 0
    ? "| No explicit candidate source | - | - | - | Select reviewed candidates from `../_coverage.md` before promotion |"
    : indexedSources.map((source) => {
      const message = `[message](${topicRelativePath(source.path)})`;
      const presentation = source.presentation ? `[presentation](${topicRelativePath(source.path).replace(/message\.md$/, "presentation.md")})` : "Message only";
      const note = source.missing ? "Source file missing; resolve before promotion" : source.note;
      return `| ${message} | ${source.posted} | ${source.author} | ${presentation} | ${note} |`;
    }).join("\n");
  const candidates = indexedSources.length === 0
    ? "- No explicit source candidate is listed in the plan. Use the coverage ledger to select a coherent, reviewed source set before adding technical conclusions."
    : indexedSources.map((source) => `- [${source.title}](${topicRelativePath(source.path)}) - ${source.note}`).join("\n");
  const caveats = [
    `- Boundary: ${topic.exclude}`,
    indexedSources.length === 0
      ? "- This is a coverage-ledger topic scaffold, not a compiled knowledge summary."
      : "- Sources vary in depth and material availability; retain the linked evidence when applying topic conclusions.",
    ...indexedSources.filter((source) => source.missing).map((source) => `- Missing source: ${source.path}`),
    ...indexedSources.filter((source) => !source.missing && !source.presentation).map((source) => `- ${source.title} has message-only evidence.`),
  ].join("\n");
  return `# ${topic.title}\n\n> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.\n\n## What This Topic Covers\n\n${topic.scope}\n\n## Key Ideas\n\nThis page preserves the planned evidence boundary and source traceability. The indexed messages and presentation text are the authoritative basis for the material collected here.\n\n## Sources\n\n${candidates}\n\n## Patterns And Practices\n\n- Use the topic boundary above to select reusable practices; do not infer internal validation from externally referenced material.\n\n## Notable Examples\n\n- Candidate examples are listed in the sources section with links to their underlying evidence.\n\n## Caveats\n\n${caveats}\n\n## Source Index\n\n| Source | Date | Presenter | Material | Notes |\n| --- | --- | --- | --- | --- |\n${sourceIndex}\n`;
}

const plan = (await readFile(planPath, "utf8")).replaceAll("\r\n", "\n");
const topics = topicSections(plan);
if (topics.length === 0) throw new Error("No topic sections found in docs/topics/_plan.md.");

for (const topic of topics) {
  await writeFile(resolve(topicsPath, `${topic.slug}.md`), await topicFor(topic), "utf8");
}

console.log(`Wrote ${topics.length} topic pages to docs/topics.`);