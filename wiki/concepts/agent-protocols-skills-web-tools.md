# Agent 协议、Skills 与 Web 工具

> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.

## What This Topic Covers

Cross-application context and tool connections, reusable skills, web-native structured tools, input schemas, browser tool discovery, and direct invocation.

## Key Ideas

MCP 用统一方式连接模型、应用、数据源和工具；Skill 则将知识、流程、工具和按需资源封装为模块化工作包。[Introduction to MCP](../../raw/ingested/tech-share/2025-03-19-2025-04-29%20Introduction%20to%20MCP%20(%20Model%20Context%20Protocol)--b316883b/message.md) [Skill-based AI Architecture](../../raw/ingested/tech-share/2025-12-23-2026-02-03%20Skill-based%20AI%20Architecture-%20From%20Concepts%20to%20Practical%20Applications--0fbe3f6c/presentation.md)

## Sources

- [2026-02-03 Skill-based AI Architecture: From Concepts to Practical Applications](../../raw/ingested/tech-share/2025-12-23-2026-02-03%20Skill-based%20AI%20Architecture-%20From%20Concepts%20to%20Practical%20Applications--0fbe3f6c/message.md) - Covers skills as reusable packaging for domain knowledge, tools, and workflows; extracted materials are available.
- [2026-11-17 WebMCP: Turning the Web Page Itself Into an Agent-Callable Tool](../../raw/ingested/tech-share/2026-08-28-2026-11-17%20WebMCP-%20Turning%20the%20Web%20Page%20Itself%20Into%20an%20Agent-Callable%20Tool--f49d5e75/message.md) - Describes `document.modelContext`, structured tool definitions, and browser-mediated discovery and invocation.

## Patterns And Practices

- 将触发元数据、正文指引、按需 references 与确定性 scripts 分层；对项目 API 明确参数、嵌套结构、事件和示例，并在升级时回归验证。[Skill-based AI Architecture](../../raw/ingested/tech-share/2025-12-23-2026-02-03%20Skill-based%20AI%20Architecture-%20From%20Concepts%20to%20Practical%20Applications--0fbe3f6c/presentation.md)

## Notable Examples

- Candidate examples are listed in the sources section with links to their underlying evidence.

## Caveats

- Boundary: Browser automation based solely on human-facing UI, unless it is used as a comparison point; agent workflow design belongs in `agent-engineering`.
- Sources vary in depth and material availability; retain the linked evidence when applying topic conclusions.
- 2026-11-17 WebMCP: Turning the Web Page Itself Into an Agent-Callable Tool has message-only evidence.

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../../raw/ingested/tech-share/2025-12-23-2026-02-03%20Skill-based%20AI%20Architecture-%20From%20Concepts%20to%20Practical%20Applications--0fbe3f6c/message.md) | 2025-12-23 | Calvin Jung | [presentation](../../raw/ingested/tech-share/2025-12-23-2026-02-03%20Skill-based%20AI%20Architecture-%20From%20Concepts%20to%20Practical%20Applications--0fbe3f6c/presentation.md) | Covers skills as reusable packaging for domain knowledge, tools, and workflows; extracted materials are available. |
| [message](../../raw/ingested/tech-share/2026-08-28-2026-11-17%20WebMCP-%20Turning%20the%20Web%20Page%20Itself%20Into%20an%20Agent-Callable%20Tool--f49d5e75/message.md) | 2026-08-28 | Yongbo Hong | Message only | Describes `document.modelContext`, structured tool definitions, and browser-mediated discovery and invocation. |

