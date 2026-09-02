# AI UX：生成式界面与设计审查

> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.

## What This Topic Covers

Generative UI rendering models, control and consistency trade-offs, accessibility, and AI-supported discovery of unclear interaction, validation, error, and edge states in design.

## Key Ideas

生成式 UI 可按控制度分为预构建组件选择、声明式 schema 和任意 HTML/iframe；风险越高、流程越重复，越应采用受控组件而非开放渲染。[Generative UI](../../raw/ingested/tech-share/2026-01-08-2026-03-10%20Generative%20UI--3cd0ecd9/presentation.md)

## Sources

- [2026-03-10 Generative UI](../../raw/ingested/tech-share/2026-01-08-2026-03-10%20Generative%20UI--3cd0ecd9/message.md) - Compares component selection, declarative schemas, and open HTML with portability, safety, accessibility, and consistency considerations; an extracted presentation is available.
- [2026-11-03 AI-Assisted Testability Review: Finding Gaps in UX Designs](../../raw/ingested/tech-share/2026-08-26-2026-11-03%20AI-Assisted%20Testability%20Review-%20Finding%20Gaps%20in%20UX%20Designs--44781335/message.md) - Candidate case study for design-time review of states, interactions, validation, errors, and edge cases.
- [2026-08-11 UserAgent: Multi-Modal AI Agents for Automated Accessibility & Persona-Based UX Auditing](../../raw/ingested/tech-share/2026-06-26-2026-08-11%20UserAgent-%20Multi-Modal%20AI%20Agents%20for%20Automated%20Accessibility%20&%20Persona-Based%20UX%20Auditing--2d217627/message.md) - Adds a multimodal, accessibility, and persona-based UX-audit case; an extracted presentation is available.

## Patterns And Practices

- Agent UI 应展示步骤、状态、工具结果和需要批准的动作；UX/A11y 审计应把发现映射为用户问题、UI 根因、最小修复和复测检查。[Generative UI](../../raw/ingested/tech-share/2026-01-08-2026-03-10%20Generative%20UI--3cd0ecd9/presentation.md) [UserAgent](../../raw/ingested/tech-share/2026-06-26-2026-08-11%20UserAgent-%20Multi-Modal%20AI%20Agents%20for%20Automated%20Accessibility%20&%20Persona-Based%20UX%20Auditing--2d217627/presentation.md)

## Notable Examples

- 可在克隆沙箱中以多 persona 和可执行 WCAG 检查前移 UX/A11y 发现，再回到设计工具处理大范围设计决策。[UserAgent](../../raw/ingested/tech-share/2026-06-26-2026-08-11%20UserAgent-%20Multi-Modal%20AI%20Agents%20for%20Automated%20Accessibility%20&%20Persona-Based%20UX%20Auditing--2d217627/presentation.md)

## Caveats

- Boundary: General UI trends or design-tool announcements without an AI workflow or reusable design constraint.
- Sources vary in depth and material availability; retain the linked evidence when applying topic conclusions.
- 2026-11-03 AI-Assisted Testability Review: Finding Gaps in UX Designs has message-only evidence.

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../../raw/ingested/tech-share/2026-01-08-2026-03-10%20Generative%20UI--3cd0ecd9/message.md) | 2026-01-08 | Mingyang Han | [presentation](../../raw/ingested/tech-share/2026-01-08-2026-03-10%20Generative%20UI--3cd0ecd9/presentation.md) | Compares component selection, declarative schemas, and open HTML with portability, safety, accessibility, and consistency considerations; an extracted presentation is available. |
| [message](../../raw/ingested/tech-share/2026-08-26-2026-11-03%20AI-Assisted%20Testability%20Review-%20Finding%20Gaps%20in%20UX%20Designs--44781335/message.md) | 2026-08-26 | Shengdi Zhang | Message only | Candidate case study for design-time review of states, interactions, validation, errors, and edge cases. |
| [message](../../raw/ingested/tech-share/2026-06-26-2026-08-11%20UserAgent-%20Multi-Modal%20AI%20Agents%20for%20Automated%20Accessibility%20&%20Persona-Based%20UX%20Auditing--2d217627/message.md) | 2026-06-26 | Liujun Wang | [presentation](../../raw/ingested/tech-share/2026-06-26-2026-08-11%20UserAgent-%20Multi-Modal%20AI%20Agents%20for%20Automated%20Accessibility%20&%20Persona-Based%20UX%20Auditing--2d217627/presentation.md) | Adds a multimodal, accessibility, and persona-based UX-audit case; an extracted presentation is available. |

