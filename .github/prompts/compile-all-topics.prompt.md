---
description: "Compile all planned Tech Share topics into formal pages from source notes"
name: "Compile All Tech Share Topic Drafts"
argument-hint: "Optional: limit to changed/new sources, or a comma-separated topic subset"
agent: "agent"
---

You are batch-compiling this repository as a Tech Share Wiki. Produce formal topic pages from the existing topic plan.

Goal: read `docs/topics/_plan.md`, then create or update one formal page per planned topic under `docs/topics/`.

Inputs:
- `docs/topics/_plan.md`
- Source files referenced by each planned topic:
  - `docs/sources/tech-share/<source>/message.md`
  - `docs/sources/tech-share/<source>/presentation.md` when present
- Existing `docs/topics/*.md` pages if present, to preserve useful content where possible

Principles:
- This is a compile step, not an ingest step. Use `docs/sources/tech-share/` as evidence.
- Topic pages are the published knowledge layer. Update `docs/topics/<topic>.md` directly.
- Every non-trivial claim must link back to source notes.
- Organize by reusable ideas, patterns, examples, tradeoffs, and caveats; do not simply list presentations chronologically.
- Separate team-share content from external references mentioned by the presenter.
- Do not summarize unreadable mojibake, OCR garbage, or low-quality extraction as meaningful content.
- Prefer concise, high-signal drafts over exhaustive dumps.

Process:
1. Open `docs/topics/_plan.md`.
2. Identify every topic section with a slug and source candidates.
3. If the user supplied a topic subset, compile only those slugs.
4. For each topic:
   - Read the listed source notes.
   - Extract durable technical ideas and relationships.
   - Mark weak or missing evidence explicitly.
  - Write `docs/topics/<topic-slug>.md`.

Page format for each `docs/topics/<topic-slug>.md`:

```markdown
# <Topic Title>

> Compiled from Tech Share sources. Follow the linked evidence when applying this material.

## What This Topic Covers

Scope, audience, and boundaries.

## Key Ideas

### <Idea>

Short original explanation.

Sources:
- [message](../sources/tech-share/<directory>/message.md)
- [presentation](../sources/tech-share/<directory>/presentation.md)

## Patterns And Practices

- <Reusable pattern or practice> — [source](../sources/tech-share/<directory>/message.md)

## Notable Examples

- <Example, tool, model, workflow, or case> — [source](../sources/tech-share/<directory>/message.md)

## Caveats

- <Low confidence, missing presentation, external-only reference, duplicate source, or extraction quality issue.>

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../sources/tech-share/<directory>/message.md) | YYYY-MM-DD | Name | [presentation](../sources/tech-share/<directory>/presentation.md) | Why included |
```

Rules:
- Use relative Markdown links from files in `docs/topics/`; source notes must use the `../sources/tech-share/` prefix.
- Do not copy long source passages.
- If `docs/topics/_plan.md` is missing, stop and ask to run `/Plan Tech Share Topics` first.
- If a planned source file is missing, include it in the draft caveats and continue.
- If the batch is too large for one response, compile the highest-confidence topics first and record the remaining topic slugs in the final response.
