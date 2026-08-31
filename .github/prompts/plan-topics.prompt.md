---
description: "Plan complete Tech Share topic coverage from source notes without writing final topic pages"
name: "Plan Tech Share Topics"
argument-hint: "Optional focus area, e.g. agentic AI, GeoAI, RAG"
agent: "agent"
---

You are compiling this repository as a Tech Share Wiki, not summarizing files for their own sake.

Goal: read the source-note layer and produce a topic plan at `docs/topics/_plan.md`. Cover every manifest entry by assigning it to a durable topic, `external-reference`, `channel-operations`, or `needs-review`. Do not create or edit final topic pages.

Inputs:
- `docs/sources/tech-share/*/message.md`
- `docs/sources/tech-share/*/presentation.md` when present
- `docs/sources/tech-share/manifest.json` if useful
- `docs/topics/_coverage.md` when present
- Existing `docs/topics/` pages, if any

Principles:
- Treat `docs/sources/tech-share/` as evidence, not polished knowledge.
- Prefer durable technical themes over one-off presentation titles.
- Distinguish original team sharing from external reference reports, papers, product pages, and link-only posts.
- Exclude or flag sources whose `presentation.md` is mostly unreadable, mojibake, OCR garbage, or unrelated external reference material.
- Keep the plan reviewable. Do not invent facts not supported by sources.

Process:
1. Scan titles, message metadata, links, and the beginning of presentation text when present.
2. Identify candidate topics with clear boundaries across all Tech Share domains, not only LLM material.
3. Generate or update `docs/topics/_coverage.md` so each manifest entry has exactly one disposition.
4. Assign representative, high-value source directories to each topic and use the coverage ledger for the complete mapping.
5. Mark sources that should not be compiled into topics and explain why.
5. Write or update `docs/topics/_plan.md`.

Output format for `docs/topics/_plan.md`:

```markdown
# Tech Share Topic Plan

## Scope

Short description of what this plan covers and what it deliberately excludes.

## Topics

### <topic-slug>

- Title: <Chinese or bilingual title>
- Scope: <what belongs here>
- Exclude: <what does not belong here>
- Source candidates:
  - [<source title>](../sources/tech-share/<directory>/message.md) — reason for inclusion
- Notes:
  - Quality caveats, duplicates, missing presentation text, or external-reference warnings.

## Excluded Or Low-Value Sources

- [<source title>](../sources/tech-share/<directory>/message.md) — <reason>

## Open Questions

- <questions for human review>
```

Rules:
- Link to source files with relative Markdown links.
- Do not create `docs/topics/<topic>.md` in this prompt.
- Do not copy long source text into the plan.
- If a source has no `presentation.md`, plan from `message.md` only and mark the confidence lower.
- If the user provided a focus area, prioritize that area but still note adjacent topics when obvious.
