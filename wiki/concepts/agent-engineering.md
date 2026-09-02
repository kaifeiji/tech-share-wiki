# Agent 工程：编排、上下文与可测试性

> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.

## What This Topic Covers

Multi-agent coordination, state and memory boundaries, context management, agent test design, sandboxing, permissions, and regression verification.

## Key Ideas

### 先按任务依赖选择编排模式

多 Agent 不应因“更智能”而默认使用。任务需要协调、共享进度与迭代控制时采用 Supervisor；输出需要逐步加工时采用 Pipeline；子任务相互独立时采用 Fan-out；高不确定性或高风险决策需要独立观点再综合时采用 Council。[Mastra 编排分享](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/presentation.md)

### 共享状态是主要可靠性边界

并行 Agent 共享可变状态会带来上下文污染、竞争条件与级联失败。将每个子 Agent 的上下文隔离，并通过显式消息或受控的汇总结果传递状态，能够使失败边界和恢复策略更清楚。[Mastra 编排分享](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/presentation.md)

### 上下文是运行时资源

Context Engineering 将问题从单次提示词写作扩展到 Agent 轨迹中的信息供给：在每一步选择写入、选择、压缩或隔离哪些上下文。其目标是为当前任务保留足够而不过量的信息，而不是把完整历史持续附加到提示词中。[Context Engineering](../../raw/ingested/tech-share/2025-07-04-2025-08-26%20Context%20Engineering--ea93ea6d/message.md)

## Sources

- [2026-08-18 Beyond the Graph: Multi-Agent Orchestration with Mastra](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/message.md) - Presents coordination patterns, shared state, and memory trade-offs; an extracted presentation is available.
- [2026-09-29 Practice of unit testing and regression verification for artificial intelligence agents](../../raw/ingested/tech-share/2026-08-25-2026-09-29%20Practice%20of%20unit%20testing%20and%20regression%20verification%20for%20artificial%20intelligence%20agents--798e99af/message.md) - Covers natural-language tests, sandbox isolation, permissions, deterministic assertions, and regression checks.
- [2025-08-26 Context Engineering](../../raw/ingested/tech-share/2025-07-04-2025-08-26%20Context%20Engineering--ea93ea6d/message.md) - Provides context-management terminology and links; use only as a team explanation of external material.
- [2025-04-15 AI empowered workflow automation](../../raw/ingested/tech-share/2025-03-17-2025-04-15%20AI%20empowered%20workflow%20automation--bc5f162b/message.md) - Supplies an agentic-workflow and autonomous-execution case.
- [2025-06-03 Manus AI Agent](../../raw/ingested/tech-share/2025-03-21-2025-06-03%20Manus%20AI%20Agent--3293c2f9/message.md) - Supplies an additional autonomous agent workflow case.

## Patterns And Practices

- 先定义完成条件、超时和重试边界，再引入 Supervisor 循环，避免委派无限扩张。[Mastra 编排分享](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/presentation.md)
- 将确定性步骤建模为 Pipeline，将需要独立产出的工作建模为 Fan-out；合并点应有明确的输入和输出契约。[Mastra 编排分享](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/presentation.md)
- 为 Agent 运行维护最小必要上下文，并把跨角色状态传递限制为可审视的摘要或工件。[Context Engineering](../../raw/ingested/tech-share/2025-07-04-2025-08-26%20Context%20Engineering--ea93ea6d/message.md)
- 对会变更的 Skills、提示词、工具调用和执行流程，建立自然语言测试、隔离沙箱、权限控制、确定性断言和回归验证的测试闭环。[AI Agent 单元测试与回归验证](../../raw/ingested/tech-share/2026-08-25-2026-09-29%20Practice%20of%20unit%20testing%20and%20regression%20verification%20for%20artificial%20intelligence%20agents--798e99af/message.md)

## Notable Examples

- Researcher、Writer、Critic 的 Supervisor 流程：研究结果作为受控上下文传给写作角色，评审角色触发修订，并以完成条件结束循环。[Mastra 编排分享](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/presentation.md)
- Manus 分享将自主 Agent 拆为控制器、记忆、环境感知与动作、工具集成、实现以及学习优化等模块，适合用作分析自主任务系统职责的概念清单。[Manus AI Agent](../../raw/ingested/tech-share/2025-03-21-2025-06-03%20Manus%20AI%20Agent--3293c2f9/presentation.md)
- 工作流自动化分享用 Make 的 compound AI 与 n8n 的 agentic AI 演示，说明传统流程自动化可逐步引入 AI 决策环节。[AI empowered workflow automation](../../raw/ingested/tech-share/2025-03-17-2025-04-15%20AI%20empowered%20workflow%20automation--bc5f162b/message.md)

## Caveats

- Boundary: Product-specific demos without reusable engineering practices; security risk evaluation belongs in `agent-security-evaluation`.
- Sources vary in depth and material availability; retain the linked evidence when applying topic conclusions.
- Agent 单元测试与回归验证的分享排期为 2026-09-29，晚于当前归档抓取日；目前只有预告摘要，不应将其方法表述为已验证的内部结果。[AI Agent 单元测试与回归验证](../../raw/ingested/tech-share/2026-08-25-2026-09-29%20Practice%20of%20unit%20testing%20and%20regression%20verification%20for%20artificial%20intelligence%20agents--798e99af/message.md)
- 2025-08-26 Context Engineering has message-only evidence.
- 2025-04-15 AI empowered workflow automation has message-only evidence.

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/message.md) | 2026-07-16 | David Martinez | [presentation](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/presentation.md) | Presents coordination patterns, shared state, and memory trade-offs; an extracted presentation is available. |
| [message](../../raw/ingested/tech-share/2026-08-25-2026-09-29%20Practice%20of%20unit%20testing%20and%20regression%20verification%20for%20artificial%20intelligence%20agents--798e99af/message.md) | 2026-08-25 | Bolan Chen | Message only | Covers natural-language tests, sandbox isolation, permissions, deterministic assertions, and regression checks. |
| [message](../../raw/ingested/tech-share/2025-07-04-2025-08-26%20Context%20Engineering--ea93ea6d/message.md) | 2025-07-04 | Ben Tan | Message only | Provides context-management terminology and links; use only as a team explanation of external material. |
| [message](../../raw/ingested/tech-share/2025-03-17-2025-04-15%20AI%20empowered%20workflow%20automation--bc5f162b/message.md) | 2025-03-17 | Ruth Jiateng Xu | Message only | Supplies an agentic-workflow and autonomous-execution case. |
| [message](../../raw/ingested/tech-share/2025-03-21-2025-06-03%20Manus%20AI%20Agent--3293c2f9/message.md) | 2025-03-21 | Wenzhi Hao | [presentation](../../raw/ingested/tech-share/2025-03-21-2025-06-03%20Manus%20AI%20Agent--3293c2f9/presentation.md) | Supplies an additional autonomous agent workflow case. |

