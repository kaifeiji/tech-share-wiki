---
name: tech-share-ingestion
description: "Use when: capturing Teams Tech Share history, downloading SharePoint attachments, archiving Gamma links, extracting PDF/PPTX/DOCX text, or preparing raw/untracked sources for llm-wiki ingest."
argument-hint: "capture | download | extract | ingest"
---

# Tech Share Ingestion

This skill prepares Tech Share material for the existing `llm-wiki` CLI. It does not plan topics or compile concept pages directly.

## When to Use

- Start the dedicated Teams browser for an authorized user.
- Capture visible Teams channel history into `data/teams/raw/tech-share.json`.
- Download SharePoint file-card attachments into `data/teams/files/`.
- Archive Gamma links from Teams messages into `data/teams/gamma/`.
- Extract Teams messages and downloaded PDF/PPTX/DOCX/Gamma content into `raw/untracked/tech-share/`.
- Hand pending Markdown sources to `llm-wiki` with `wiki ingest`.

## Boundaries

- `data/` is local capture/cache storage and is Git ignored.
- `raw/untracked/` is the queue for new Markdown sources waiting for `llm-wiki`.
- `raw/ingested/` is managed by `wiki ingest` after successful ingestion.
- `wiki/concepts/` is managed by `llm-wiki`; do not recreate the old plan/compile topic workflow.
- Captured Teams messages include `contentHash`, `lastSeenAt`, and `lastChangedAt`; use them to detect visible page changes without relying on a Teams modified-time field.
- Do not export cookies, bypass Teams permissions, commit access tokens, or commit full unreviewed Teams exports.

## Procedure

1. Install Node dependencies:

   ```powershell
   npm install
   ```

2. Start the dedicated Teams Chrome and let the user sign in interactively:

   ```powershell
   npm run teams:browser
   ```

3. Capture authorized Teams history after the channel is loaded:

   ```powershell
   npm run capture:teams -- --max-posts 100
   ```

4. Download SharePoint attachments from the capture JSON:

   ```powershell
   npm run download:attachments -- data/teams/raw/tech-share.json
   ```

5. Archive Gamma links when present:

   ```powershell
   npm run download:gamma -- data/teams/raw/tech-share.json
   ```

6. Extract messages and downloaded material into the `llm-wiki` pending queue:

   ```powershell
   npm run extract:text
   ```

   Use `npm run extract:text -- --force` only when intentionally regenerating raw source Markdown.

   The extractor compares each captured message by stable `Message ID` identity and ignores capture-only metadata (`Last seen`, `Last changed`, `Content hash`) so a re-capture does not enqueue the full history. It removes stable duplicate directories already under `raw/ingested/tech-share/` and writes only new or materially changed messages to `raw/untracked/tech-share/`, then replaces the pending manifest with that incremental set.

7. Inspect pending raw files, then ingest with `llm-wiki`:

   ```powershell
   npm run wiki:list -- raw
   npm run wiki:ingest -- "tech-share/<message-directory>/message.md" -y
   ```

   Default to a single pending source or an explicit list of only newly changed sources. `wiki ingest` expects a path relative to `raw/`, not `raw/untracked/`. Do not use `--all` when `raw/untracked/` has been used before; it can re-ingest historical sources.

   For Copilot-backed ingestion, start `npm run wiki:copilot-proxy` and keep it running. `.wikirc.yaml` may point to `http://127.0.0.1:31842/v1` with a dummy local `apiKey`; the proxy forwards prompts to the logged-in GitHub Copilot CLI and requires no external API key. Do not fall back to `--all`, and do not move or delete pending sources unless `wiki ingest` reports a successful ingest.

8. Run a free structural check:

   ```powershell
   npm run wiki:lint -- --skip-llm
   ```

## Command Notes

- Limit capture while debugging: `npm run capture:teams -- --max-posts 10`.
- Change scroll direction: `npm run capture:teams -- --max-posts 100 --direction down`.
- List Gamma links without writing files: `npm run download:gamma -- data/teams/raw/tech-share.json --list`.
- Ingest a single pending file: `npm run wiki:ingest -- tech-share/<path-to-message.md>`.