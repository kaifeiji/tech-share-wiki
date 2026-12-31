# AI 安全、隐私与可验证治理

> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.

## What This Topic Covers

Data and memory deletion, right-to-be-forgotten controls, behavioral versus source-data deletion, and evidence needed to validate system-level forgetting.

## Key Ideas

删除会话、记忆、数据、行为约束和机器遗忘是不同层级；来源删除后，摘要、缓存和派生工件仍可能保留可恢复痕迹。[Can AI Truly Forget?](../../raw/ingested/tech-share/2026-06-26-2026-07-28%20Can%20AI%20Truly%20Forget-%20%E2%80%94%20System-Level%20Forgetting%20and%20the%20Right%20to%20Be%20Forgotten--25278961/presentation.md)

### Agent-assisted reverse engineering adds permission and software-protection questions

The planned Tech Share on [[ai-reverse-engineering|AI Reverse Engineering]] explicitly includes the questions of what is permitted and how to protect software that is shipped. It identifies legal boundaries and protection as practical governance topics, but the archived source does not state a legal conclusion or safe-use rule. [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]

## Sources

- [2026-07-28 Can AI Truly Forget? — System-Level Forgetting and the Right to Be Forgotten](../../raw/ingested/tech-share/2026-06-26-2026-07-28%20Can%20AI%20Truly%20Forget-%20%E2%80%94%20System-Level%20Forgetting%20and%20the%20Right%20to%20Be%20Forgotten--25278961/message.md) - Provides a five-layer framing for session, memory, data, behavior, and model deletion; an extracted presentation is available.
- [2026-12-29 AI Reverse Engineering: From REA to Craft Anything](../../raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md) - Raises questions about legal limits and protection of shipped software in agent-assisted reverse engineering. [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]

## Patterns And Practices

- 先绘制来源、派生内容、记忆、索引和缓存的溯源图；再通过直接回忆、间接推断、派生恢复、保留能力和任务可用性多路径验证。[Can AI Truly Forget?](../../raw/ingested/tech-share/2026-06-26-2026-07-28%20Can%20AI%20Truly%20Forget-%20%E2%80%94%20System-Level%20Forgetting%20and%20the%20Right%20to%20Be%20Forgotten--25278961/presentation.md)
- Treat reverse-engineering permissions, target ownership, protected intellectual property, and software-protection requirements as explicit constraints for an agent workflow rather than assumptions. [[ai-reverse-engineering|AI Reverse Engineering]] [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]

## Notable Examples

- Candidate examples are listed in the sources section with links to their underlying evidence.

## Caveats

- Boundary: Agent attack and risk benchmarks, which belong in `model-training-evaluation`; generic trust-design link collections.
- Sources vary in depth and material availability; retain the linked evidence when applying topic conclusions.
- The reverse-engineering source is a message and attachment summary; it does not provide legal guidance or verify which conduct is allowed. [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../../raw/ingested/tech-share/2026-06-26-2026-07-28%20Can%20AI%20Truly%20Forget-%20%E2%80%94%20System-Level%20Forgetting%20and%20the%20Right%20to%20Be%20Forgotten--25278961/message.md) | 2026-06-26 | Yujing Chang | [presentation](../../raw/ingested/tech-share/2026-06-26-2026-07-28%20Can%20AI%20Truly%20Forget-%20%E2%80%94%20System-Level%20Forgetting%20and%20the%20Right%20to%20Be%20Forgotten--25278961/presentation.md) | Provides a five-layer framing for session, memory, data, behavior, and model deletion; an extracted presentation is available. |
| [message](../../raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md) | 2026-12-29 | Yongwei Kang | Message summary; PDF attachment | Raises legal and software-protection questions for agent-assisted reverse engineering but provides no legal conclusion. [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md] |
