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

### 循环工程将 Agent 编排扩展为持续自主工作流

Loop Engineering is described as a fourth-stage paradigm that turns one-time, human-triggered AI tasks into continuous autonomous loops. Its proposed architecture combines autonomous scheduling, isolated workspaces, persistent external memory, collaborative sub-agents, reusable skills, and MCP connectors. [src: raw/ingested/tech-share/2026-08-11-2026-09-01 The Fourth Paradigm Shift in AI Programming- Loop Engineering--9ad986f2/message.md]

### 持久自主工作的增加使人类注意力成为关键设计问题

AI agents are becoming capable of working more persistently and independently, beyond responding to individual requests. A planned Tech Share by Zheng Li examines the shift from AI assistance to delegated work, persistent and proactive agents, practical autonomy, and the continuing role of human attention and judgment. [[human-attention-agentic-work|Human Attention in Agentic Work]] [src: raw/ingested/tech-share/2026-11-19-2026-12-15 When Agents Don’t Wait- Rethinking Human Attention in Agentic Work--97185466/message.md]

### Agent-assisted reverse engineering turns inspection into an evidence loop

REA and Craft Anything propose agents that inspect existing software, gather evidence, derive behavior or rules, create an implementation, and compare the result with the original. The resulting workflow is an iterative evidence-and-validation loop rather than a simple source-generation task. [[ai-reverse-engineering|AI Reverse Engineering]] [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]

### Bug verification should be measured with a shared test contract

A planned comparison of Playwright and Cua AI proposes to evaluate browser/application interaction, execution speed, correctness, cost, and human effort using a shared test contract. The goal is to determine which approach provides trustworthy fix-verification evidence with less engineer attention. [[playwright-cua-testing|Playwright vs Cua AI for Testing]] [src: raw/ingested/tech-share/2026-11-30-2026-12-07 Playwright vs Cua AI- Which Is Better for Testing---95ff6767/message.md]

### “Small software” suggests agents mounted onto workflow steps

The planned talk “The Line Shaft of the AI Era” proposes that agentic AI should be applied as “small software” to individual workflow steps, while moving software work away from step-by-step direction toward defining intent. This framing links agent placement to broader workflow redesign rather than treating agents as isolated chat interfaces. [[line-shaft-of-the-ai-era|The Line Shaft of the AI Era]] [src: raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md]

### Agent framework selection should preserve replaceability

A proposed Tech Share reviews Agent Builder, Nova, Earth AI, and Cowork, using Pydantic AI as a benchmark, and asks whether teams should switch frameworks, stay with existing frameworks, or borrow useful ideas across frameworks. The review is planned to examine approval state, offline testing, lock-in, and the feasibility of running one product interface on both Pydantic AI and LangChain. [src: raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md]

Approval state is a key framework-evaluation area because framework-independent product behavior should not be accidentally coupled to a framework-specific execution or state model. [src: raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md]

Framework replaceability should be tested by defining the product interface independently, then demonstrating whether the same interface can operate across implementations without embedding framework-specific assumptions in the application boundary. [src: raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md]

## Sources

- [2026-08-18 Beyond the Graph: Multi-Agent Orchestration with Mastra](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/message.md) - Presents coordination patterns, shared state, and memory trade-offs; an extracted presentation is available.
- [2026-09-29 Practice of unit testing and regression verification for artificial intelligence agents](../../raw/ingested/tech-share/2026-08-25-2026-09-29%20Practice%20of%20unit%20testing%20and%20regression%20verification%20for%20artificial%20intelligence%20agents--798e99af/message.md) - Covers natural-language tests, sandbox isolation, permissions, deterministic assertions, and regression checks.
- [2025-08-26 Context Engineering](../../raw/ingested/tech-share/2025-07-04-2025-08-26%20Context%20Engineering--ea93ea6d/message.md) - Provides context-management terminology and links; use only as a team explanation of external material.
- [2025-04-15 AI empowered workflow automation](../../raw/ingested/tech-share/2025-03-17-2025-04-15%20AI%20empowered%20workflow%20automation--bc5f1670/message.md) - Supplies an agentic-workflow and autonomous-execution case.
- [2025-06-03 Manus AI Agent](../../raw/ingested/tech-share/2025-03-21-2025-06-03%20Manus%20AI%20Agent--3293c2f9/message.md) - Supplies an additional autonomous agent workflow case.
- [2026-09-01 The Fourth Paradigm Shift in AI Programming: Loop Engineering](../../raw/ingested/tech-share/2026-08-11-2026-09-01 The Fourth Paradigm Shift in AI Programming- Loop Engineering--9ad986f2/message.md) - Describes continuous autonomous loops, external memory, sub-agents, reusable skills, MCP connectors, use cases, and human-supervision limitations.
- [2026-12-15 When Agents Don’t Wait: Rethinking Human Attention in Agentic Work](../../raw/ingested/tech-share/2026-11-19-2026-12-15 When Agents Don’t Wait- Rethinking Human Attention in Agentic Work--97185466/message.md) - Examines delegated work, persistent and proactive agents, agent autonomy, and the continuing role of human attention and judgment. [src: raw/ingested/tech-share/2026-11-19-2026-12-15 When Agents Don’t Wait- Rethinking Human Attention in Agentic Work--97185466/message.md]
- [2026-12-29 AI Reverse Engineering: From REA to Craft Anything](../../raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md) - Explores agents inspecting existing software, deriving rules, rebuilding implementations, and comparing results. [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]
- [2026-12-07 Playwright vs Cua AI for Testing](../../raw/ingested/tech-share/2026-11-30-2026-12-07 Playwright vs Cua AI- Which Is Better for Testing---95ff6767/message.md) - Plans to compare browser/application interaction, execution speed, correctness, cost, and human effort for bug verification. [src: raw/ingested/tech-share/2026-11-30-2026-12-07 Playwright vs Cua AI- Which Is Better for Testing---95ff6767/message.md]
- [2027-02-02 The Line Shaft of the AI Era](../../raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md) - Presents small-software and intent-economy framing for redesigning agentic work. [src: raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md]
- [2027-02-16 Switch, Stay, or Borrow? - Evaluating Agent Frameworks](../../raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md) - Reviews four agent products using Pydantic AI as a benchmark and proposes a cross-framework evaluation checklist for framework replaceability. [src: raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md]

## Patterns And Practices

- 先定义完成条件、超时和重试边界，再引入 Supervisor 循环，避免委派无限扩张。[Mastra 编排分享](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/presentation.md)
- 将确定性步骤建模为 Pipeline，将需要独立产出的工作建模为 Fan-out；合并点应有明确的输入和输出契约。[Mastra 编排分享](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/presentation.md)
- 为 Agent 运行维护最小必要上下文，并把跨角色状态传递限制为可审视的摘要或工件。[Context Engineering](../../raw/ingested/tech-share/2025-07-04-2025-08-26%20Context%20Engineering--ea93ea6d/message.md)
- 对会变更的 Skills、提示词、工具调用和执行流程，建立自然语言测试、隔离沙箱、权限控制、确定性断言和回归验证的测试闭环。[AI Agent 单元测试与回归验证](../../raw/ingested/tech-share/2026-08-25-2026-09-29%20Practice%20of%20unit%20testing%20and%20regression%20verification%20for%20artificial%20intelligence%20agents--798e99af/message.md)
- For continuous loops, preserve persistent external memory while isolating sub-agent workspaces and retaining explicit scheduling, completion, and supervision controls. [src: raw/ingested/tech-share/2026-08-11-2026-09-01 The Fourth Paradigm Shift in AI Programming- Loop Engineering--9ad986f2/message.md]
- For reverse-engineering agents, preserve evidence, inferred rules, reconstructed artifacts, and original-versus-candidate comparison results so the investigation remains inspectable. [[ai-reverse-engineering|AI Reverse Engineering]] [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]
- For bug-verification workflows, compare execution speed, correctness, cost, and human effort under a shared test contract rather than relying on one approach's qualitative reputation. [[playwright-cua-testing|Playwright vs Cua AI for Testing]] [src: raw/ingested/tech-share/2026-11-30-2026-12-07 Playwright vs Cua AI- Which Is Better for Testing---95ff6767/message.md]
- Evaluate framework choices by interface behavior and replaceability: preserve framework-independent approval state, run offline tests, identify real lock-in boundaries, and compare implementations against the same product contract. [src: raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md]
- Use a repeatable cross-role checklist for Dev, QA, PM, and Design rather than making framework decisions from framework features alone. [src: raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md]

## Notable Examples

- Researcher、Writer、Critic 的 Supervisor 流程：研究结果作为受控上下文传给写作角色，评审角色触发修订，并以完成条件结束循环。[Mastra 编排分享](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/presentation.md)
- Manus 分享将自主 Agent 拆为控制器、记忆、环境感知与动作、工具集成、实现以及学习优化等模块，适合用作分析自主任务系统职责的概念清单。[Manus AI Agent](../../raw/ingested/tech-share/2025-03-21-2025-06-03%20Manus%20AI%20Agent--3293c2f9/presentation.md)
- 工作流自动化分享用 Make 的 compound AI 与 n8n 的 agentic AI 演示，说明传统流程自动化可逐步引入 AI 决策环节。[AI empowered workflow automation](../../raw/ingested/tech-share/2025-03-17-2025-04-15%20AI%20empowered%20workflow%20automation--bc5f1670/message.md)
- [[loop-engineering|Loop Engineering]] adds a continuous-loop perspective: CI/CD repair, frontend optimization, test generation, document synchronization, and ticket processing are proposed use cases. [src: raw/ingested/tech-share/2026-08-11-2026-09-01 The Fourth Paradigm Shift in AI Programming- Loop Engineering--9ad986f2/message.md]
- [[human-attention-agentic-work|Human Attention in Agentic Work]] asks where human attention and judgment remain important as agents become more persistent and autonomous. [src: raw/ingested/tech-share/2026-11-19-2026-12-15 When Agents Don’t Wait- Rethinking Human Attention in Agentic Work--97185466/message.md]
- [[ai-reverse-engineering|AI Reverse Engineering]] proposes a real-example case study using REA and Craft Anything together, with a measurement of similarity to the original. [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]
- [[playwright-cua-testing|Playwright vs Cua AI for Testing]] proposes a demo that compares bug verification effectiveness and a shared-contract measurement of speed, correctness, cost, and human effort. [src: raw/ingested/tech-share/2026-11-30-2026-12-07 Playwright vs Cua AI- Which Is Better for Testing---95ff6767/message.md]
- [[line-shaft-of-the-ai-era|The Line Shaft of the AI Era]] proposes AI agents mounted at workflow steps and a shift from step-by-step direction toward intent definition. [src: raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md]
- The planned framework review proposes a live offline demo that runs one product interface against Pydantic AI and LangChain. [src: raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md]
- The planned presentation outlines a 2027 discussion of what comes after frameworks. [src: raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md]

## Caveats

- Boundary: Product-specific demos without reusable engineering practices; security risk evaluation belongs in `agent-security-evaluation`.
- Sources vary in depth and material availability; retain the linked evidence when applying topic conclusions.
- Agent 单元测试与回归验证的分享排期为 2026-09-29，晚于当前归档抓取日；目前只有预告摘要，不应将其方法表述为已验证的内部结果。[AI Agent 单元测试与回归验证](../../raw/ingested/tech-share/2026-08-25-2026-09-29%20Practice%20of%20unit%20testing%20and%20regression%20verification%20for%20artificial%20intelligence%20agents--798e99af/message.md)
- 2025-08-26 Context Engineering has message-only evidence.
- 2025-04-15 AI empowered workflow automation has message-only evidence.
- Loop Engineering's efficiency benefits, 24/7 operation, and use cases are presentation claims in a message summary with a PPTX attachment; no extracted presentation or measured outcome is available in the raw source. [src: raw/ingested/tech-share/2026-08-11-2026-09-01 The Fourth Paradigm Shift in AI Programming- Loop Engineering--9ad986f2/message.md]
- The 2026-12-15 human-attention presentation has a message summary and PPTX attachment, but no extracted presentation text or hands-on observations are available in the archived source. [src: raw/ingested/tech-share/2026-11-19-2026-12-15 When Agents Don’t Wait- Rethinking Human Attention in Agentic Work--97185466/message.md]
- The 2026-12-29 AI reverse-engineering source provides a summary and PDF attachment but no extracted findings or measured case-study results. [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]
- The 2026-12-07 Playwright versus Cua AI source is a planned-presentation summary with a PPTX attachment, external tool links, and no extracted findings or measured benchmark results. [src: raw/ingested/tech-share/2026-11-30-2026-12-07 Playwright vs Cua AI- Which Is Better for Testing---95ff6767/message.md]
- The Line Shaft of the AI Era source is a planned-presentation summary with no extracted presentation text or measured productivity or industrial-operation results. [src: raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md]
- The framework-evaluation source is a planned-presentation summary with no extracted presentation text, benchmark results, or completed product comparison. The claims about framework lock-in and replaceability should be treated as proposed evaluation topics until the demo evidence is available. [src: raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md]
- The presentation is scheduled in Chinese. [src: raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md]

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/message.md) | 2026-07-16 | David Martinez | [presentation](../../raw/ingested/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/presentation.md) | Presents coordination patterns, shared state, and memory trade-offs; an extracted presentation is available. |
| [message](../../raw/ingested/tech-share/2026-08-25-2026-09-29%20Practice%20of%20unit%20testing%20and%20regression%20verification%20for%20artificial%20intelligence%20agents--798e99af/message.md) | 2026-08-25 | Bolan Chen | Message only | Covers natural-language tests, sandbox isolation, permissions, deterministic assertions, and regression checks. |
| [message](../../raw/ingested/tech-share/2025-07-04-2025-08-26%20Context%20Engineering--ea93ea6d/message.md) | 2025-07-04 | Ben Tan | Message only | Provides context-management terminology and links; use only as a team explanation of external material. |
| [message](../../raw/ingested/tech-share/2025-03-17-2025-04-15%20AI%20empowered%20workflow%20automation--bc5f1670/message.md) | 2025-03-17 | Ruth Jiateng Xu | Message only | Supplies an agentic-workflow and autonomous-execution case. |
| [message](../../raw/ingested/tech-share/2025-03-21-2025-06-03%20Manus%20AI%20Agent--3293c2f9/message.md) | 2025-03-21 | Wenzhi Hao | [presentation](../../raw/ingested/tech-share/2025-03-21-2025-06-03%20Manus%20AI%20Agent--3293c2f9/presentation.md) | Supplies an additional autonomous agent workflow case. |
| [message](../../raw/ingested/tech-share/2026-08-11-2026-09-01%20The%20Fourth%20Paradigm%20Shift%20in%20AI%20Programming-%20Loop%20Engineering--9ad986f2/message.md) | 2026-09-01 | Shaoyi Yuan | Message summary; PPTX attachment | Describes continuous autonomous loops, six core modules, use cases, benefits, and limitations. [src: raw/ingested/tech-share/2026-08-11-2026-09-01 The Fourth Paradigm Shift in AI Programming- Loop Engineering--9ad986f2/message.md] |
| [message](../../raw/ingested/tech-share/2026-11-19-2026-12-15%20When%20Agents%20Don%E2%80%99t%20Wait-%20Rethinking%20Human%20Attention%20in%20Agentic%20Work--97185466/message.md) | 2026-12-15 | Zheng Li | Message summary; PPTX attachment | Examines the shift from assistance to delegated work, persistent and proactive agents, practical autonomy, and human attention and judgment. [src: raw/ingested/tech-share/2026-11-19-2026-12-15 When Agents Don’t Wait- Rethinking Human Attention in Agentic Work--97185466/message.md] |
| [message](../../raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md) | 2026-12-29 | Yongwei Kang | Message summary; PDF attachment | Explores agent-assisted reverse engineering, evidence gathering, reconstruction, comparison, limits, legal questions, and software protection. [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md] |
| [message](../../raw/ingested/tech-share/2026-11-30-2026-12-07 Playwright vs Cua AI- Which Is Better for Testing---95ff6767/message.md) | 2026-12-07 | Yanlin Li | Message summary; PPTX attachment; two external reference links | Compares planned approaches for browser/application bug verification using a shared test contract and measures of speed, correctness, cost, and human effort. [src: raw/ingested/tech-share/2026-11-30-2026-12-07 Playwright vs Cua AI- Which Is Better for Testing---95ff6767/message.md] |
| [message](../../raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md) | 2027-02-02 | Yawei Wang | Message summary | Explores historical technology adoption, small software, the intent economy, software development, and a 1400°C cement-kiln case study. [src: raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md] |
| [message](../../raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md) | 2027-02-16 | Ben Tan | Message summary; five external reference links | Reviews Agent Builder, Nova, Earth AI, and Cowork using Pydantic AI as a benchmark and proposes switch/stay/borrow decisions, approval-state and lock-in evaluation, and a live Pydantic AI versus LangChain offline demo. [src: raw/ingested/tech-share/2026-12-29-2027-02-16 Switch, Stay, or Borrow- - Evaluating Agent Frameworks--efa1f608/message.md] |