---
description: "Compile one planned Tech Share topic into a formal page from source notes"
name: "Compile Tech Share Topic Draft"
argument-hint: "Topic slug from docs/topics/_plan.md, e.g. agentic-ai"
agent: "agent"
---

You are compiling one topic in a Tech Share Wiki from source notes. Produce a formal, evidence-linked topic page.

Goal: read `docs/topics/_plan.md` and the source notes for one topic, then create or update `docs/topics/<topic-slug>.md`.

Inputs:
- `docs/topics/_plan.md`
- Source files referenced by the requested topic:
  - `docs/sources/tech-share/<source>/message.md`
  - `docs/sources/tech-share/<source>/presentation.md` when present
- Existing `docs/topics/<topic-slug>.md` if present, to avoid duplicating established content

Principles:
- Compiled topic pages are knowledge layers, not dumps of presentation text.
- Every non-trivial claim must be traceable to a source link.
- Separate team-share content from external references mentioned in the share.
- Preserve uncertainty: mark weak, missing, unreadable, or low-confidence sources.
- Do not summarize unreadable mojibake as if it were meaningful.
- Avoid generic AI summaries. Extract reusable technical ideas, comparisons, patterns, caveats, and examples.

Process:
1. Locate the requested topic in `docs/topics/_plan.md`.
2. Read the listed source notes.
3. Build a concise topic draft organized by ideas, not by chronological order only.
4. Include a source index for traceability.
5. Write `docs/topics/<topic-slug>.md`.

Output format:

```markdown
# <Topic Title>

> Draft compiled from Tech Share sources. Review before promoting to a formal topic page.

## What This Topic Covers

Brief scope and audience.

## Key Ideas

### <Idea>

Short explanation in original prose.

Sources:
- [<source title>](../sources/tech-share/<directory>/message.md)
- [presentation text](../sources/tech-share/<directory>/presentation.md)

## Patterns And Practices

- <Reusable engineering or product pattern> — source links.

## Notable Examples

- <Example or case> — source links.

## Caveats

- <Limitations, low-confidence extraction, duplicated sessions, external-only material.>

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../sources/tech-share/<directory>/message.md) | YYYY-MM-DD | Name | [presentation](../sources/tech-share/<directory>/presentation.md) | Why included |
```

Rules:
- Use relative Markdown links; source notes from `docs/topics/` require the `../sources/tech-share/` prefix.
- Do not create or edit final `docs/topics/<topic-slug>.md` unless explicitly asked.
- Do not copy long blocks from sources.
- Do not include unsupported claims.
- If the plan is missing, stop and ask to run the Plan Tech Share Topics prompt first.
- If the topic slug is ambiguous, list matching topic slugs and stop.
