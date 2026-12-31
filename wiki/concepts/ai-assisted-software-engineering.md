# AI 辅助软件工程与规格驱动开发

> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.

## What This Topic Covers

AI coding assistants, specification-first workflows, code retrieval and review, human oversight, and maintainable delivery in new and existing codebases.

## Key Ideas

### 先明确工作模式和可编辑范围

AI 编码助手可以提供补全、对话、跨文件编辑和自主 Agent 等不同模式。对跨文件任务，应明确 Working Set 或等价的文件范围与任务上下文；当 Agent 模式具有更高自主性时，范围控制尤其重要。[AI Coding Assistant Overview](../../raw/ingested/tech-share/2024-09-11-2024-11-05%20Overview%20of%20the%20AI%20Coding%20Assistant--26dc4d16/presentation.md) [GitHub Copilot 开发流程集成](../../raw/ingested/tech-share/2024-12-27-2025-02-25%20GitHub%20Copilot%20-%20Integrate%20into%20your%20development%20process--ac0f2a3a/presentation.md)

### 规格是委派执行的输入，而不只是文档

SDD 的重点是将需求、意图与约束在编码前外化，使 AI 能在较少中途纠正的情况下执行较长任务。规格应包含任务范围、精确文件路径、原子且可验证的步骤、必要上下文，以及每步的完成条件。[Spec-Driven Development](../../raw/ingested/tech-share/2026-03-23-2026-04-21%20Spec-Driven%20Development%20(SDD)-%20From%20Hype%20to%20Practice--0fd526e6/presentation.md)

### 验证是 AI 交付流程的一部分

对每项任务，先定义预期行为，再以最小实现满足它，最后整理可维护性，形成 Red、Green、Refactor 循环。实现完成后应分别检查规格符合性和代码质量，而不是只依据模型“已完成”的声明。[Spec-Driven Development](../../raw/ingested/tech-share/2026-03-23-2026-04-21%20Spec-Driven%20Development%20(SDD)-%20From%20Hype%20to%20Practice--0fd526e6/presentation.md)

### Agent-assisted reverse engineering is evidence-driven reconstruction

Agent-assisted reverse engineering is distinct from ordinary source-based coding: an agent must inspect external behavior, gather evidence, infer rules, build a candidate implementation, and compare the result with the original. This shifts the engineering work toward behavioral coverage and measurable similarity rather than source-level certainty. [[ai-reverse-engineering|AI Reverse Engineering]] [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]

### Visual-effect integration can use AI coding assistants as an exploration and generation workflow

A planned VS Code demo proposes using AI coding assistants to explore project resources, generate code, and verify results for AI-powered visual effects. The workflow should account for integration effort, dependencies, output quality, and human review rather than treating generated code as an automatically usable product result. [[ai-powered-visual-effects|AI-Powered Visual Effects]] [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]

### The next software-work paradigm may move from directing AI to defining intent

The planned talk “The Line Shaft of the AI Era” argues that AI adoption should redesign work itself: “small software” can mount AI agents on workflow steps, and software teams may shift from directing AI step by step toward defining intent. This changes the role of specifications: intent becomes the durable input while execution is delegated to agents. [[line-shaft-of-the-ai-era|The Line Shaft of the AI Era]] [src: raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md]

## Sources

- [2024-11-05 Overview of the AI Coding Assistant](../../raw/ingested/tech-share/2024-09-11-2024-11-05%20Overview%20of%20the%20AI%20Coding%20Assistant--26dc4d16/message.md) - Covers IDE integration, retrieval, benchmarks, code review, and workflow integration; extracted materials are available.
- [2025-02-25 GitHub Copilot - Integrate into your development process](../../raw/ingested/tech-share/2024-12-27-2025-02-25%20GitHub%20Copilot%20-%20Integrate%20into%20your%20development%20process--ac0f2a3a/message.md) - Focuses on daily engineering adoption, code quality, and readability; extracted materials are available.
- [2026-01-06 Beyond Vibe Coding - From Coder to AI-Era Developer](../../raw/ingested/tech-share/2025-11-18-2026-01-06%20Beyond%20Vibe%20Coding%20-%20From%20Coder%20to%20AI-Era%20Developer--3af7ae40/message.md) - Contrasts high-level prompting with production-grade AI-assisted engineering; extracted materials are available.
- [2026-04-14 How AI Builds Your TechShare](../../raw/ingested/tech-share/2026-03-18-2026-04-14%20How%20AI%20Builds%20Your%20TechShare--b5407b61/message.md) - Provides an end-to-end internal delivery case from topic selection through demonstrations and presentation assets; extracted materials are available.
- [2026-12-29 AI Reverse Engineering: From REA to Craft Anything](../../raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md) - Examines evidence gathering, behavioral reconstruction, result comparison, limits, and legal and protection considerations. [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]
- [2027-01-19 Bringing AI-Powered Visual Effects into Products](../../raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md) - Plans a VS Code AI-assistant workflow for exploring, generating, and verifying visual-effect projects. [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]
- [2027-02-02 The Line Shaft of the AI Era](../../raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md) - Argues that AI productivity requires redesigning work and proposes small-software agents and intent-oriented software delivery. [src: raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md]

## Patterns And Practices

- 将复杂目标拆为带明确完成条件的微任务，再把计划和必要上下文交给 Agent 执行。[Spec-Driven Development](../../raw/ingested/tech-share/2026-03-23-2026-04-21%20Spec-Driven%20Development%20(SDD)-%20From%20Hype%20to%20Practice--0fd526e6/presentation.md)
- 用 AI 辅助理解和记录遗留代码，再进行有边界的重构，例如分离数据访问、业务逻辑和 UI；生成的改动仍应以可读性与可维护性为验收标准。[GitHub Copilot 开发流程集成](../../raw/ingested/tech-share/2024-12-27-2025-02-25%20GitHub%20Copilot%20-%20Integrate%20into%20your%20development%20process--ac0f2a3a/presentation.md)
- 将代码生成与 IDE、代码检索/RAG、测试、文档和代码审查结合，按工作流选择能力，不把单一补全工具当作完整工程平台。[AI Coding Assistant Overview](../../raw/ingested/tech-share/2024-09-11-2024-11-05%20Overview%20of%20the%20AI%20Coding%20Assistant--26dc4d16/presentation.md)
- For reverse-engineering tasks, require behavior evidence and a measurable comparison against the original in addition to the reconstructed implementation. [[ai-reverse-engineering|AI Reverse Engineering]] [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]
- For visual-effect integration, use the coding assistant to explore and generate but verify output quality and retain human review before product use. [[ai-powered-visual-effects|AI-Powered Visual Effects]] [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]
- In intent-oriented workflows, preserve explicit scope, constraints, completion criteria, and validation because a higher-level delegation increases the need for inspectable outcomes. [[line-shaft-of-the-ai-era|The Line Shaft of the AI Era]] [src: raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md]

## Notable Examples

- Copilot Edits 将对话式指令与跨文件编辑结合，并通过 Working Set 让使用者控制待修改文件。[GitHub Copilot 开发流程集成](../../raw/ingested/tech-share/2024-12-27-2025-02-25%20GitHub%20Copilot%20-%20Integrate%20into%20your%20development%20process--ac0f2a3a/presentation.md)
- Superpowers 的分享将头脑风暴、计划、隔离工作区、子 Agent 执行、TDD 和合并验证组织为连续流程；其具体工具选择可替换，但“证据优先于完成声明”的原则可复用。[Spec-Driven Development](../../raw/ingested/tech-share/2026-03-23-2026-04-21%20Spec-Driven%20Development%20(SDD)-%20From%20Hype%20to%20Practice--0fd526e6/presentation.md)
- Beyond Vibe Coding 的材料主要是外部工具和参考链接清单，可用于发现候选工具，不足以单独支持生产效能或质量结论。[Beyond Vibe Coding](../../raw/ingested/tech-share/2025-11-18-2026-01-06%20Beyond%20Vibe%20Coding%20-%20From%20Coder%20to%20AI-Era%20Developer--3af7ae40/presentation.md)
- [[ai-reverse-engineering|AI Reverse Engineering]] proposes using REA and Craft Anything on real examples, then comparing the rebuilt result with the original. [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]
- [[ai-powered-visual-effects|AI-Powered Visual Effects]] proposes comparing project formats and integration trade-offs through a hands-on VS Code demonstration. [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]
- [[line-shaft-of-the-ai-era|The Line Shaft of the AI Era]] proposes placing agents at individual workflow steps and shifting software work from direct instruction toward intent definition. [src: raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md]

## Caveats

- Boundary: Building the underlying agent runtime, which belongs in `agent-engineering`; prompt techniques without a software-delivery workflow, which belong in `prompting-reasoning`.
- Sources vary in depth and material availability; retain the linked evidence when applying topic conclusions.
- 编码助手概览中的部分调查、市场数据和产品能力来自外部资料，不能视为团队内生产力或质量测量结果。[AI Coding Assistant Overview](../../raw/ingested/tech-share/2024-09-11-2024-11-05%20Overview%20of%20the%20AI%20Coding%20Assistant--26dc4d16/presentation.md)
- 不应以当前的 Beyond Vibe Coding 单页链接清单推导具体工具的成熟度、稳定性或安全性。[Beyond Vibe Coding](../../raw/ingested/tech-share/2025-11-18-2026-01-06%20Beyond%20Vibe%20Coding%20-%20From%20Coder%20to%20AI-Era%20Developer--3af7ae40/presentation.md)
- The AI reverse-engineering source has no extracted presentation findings or measured reconstruction outcomes; do not treat the proposed evaluation as completed evidence. [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md]
- The AI-powered visual-effects source is a planned-presentation outline with no attached presentations or measured integration outcomes. [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]
- The Line Shaft of the AI Era source is a planned-presentation summary and does not establish measured productivity gains or verify the proposed cement-kiln case-study implementation. [src: raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md]

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../../raw/ingested/tech-share/2024-09-11-2024-11-05%20Overview%20of%20the%20AI%20Coding%20Assistant--26dc4d16/message.md) | 2024-09-11 | Yixin Huo | [presentation](../../raw/ingested/tech-share/2024-09-11-2024-11-05%20Overview%20of%20the%20AI%20Coding%20Assistant--26dc4d16/presentation.md) | Covers IDE integration, retrieval, benchmarks, code review, and workflow integration. |
| [message](../../raw/ingested/tech-share/2024-12-27-2025-02-25%20GitHub%20Copilot%20-%20Integrate%20into%20your%20development%20process--ac0f2a3a/message.md) | 2024-12-27 | Chengfang Dong | [presentation](../../raw/ingested/tech-share/2024-12-27-2025-02-25%20GitHub%20Copilot%20-%20Integrate%20into%20your%20development%20process--ac0f2a3a/presentation.md) | Focuses on daily engineering adoption, code quality, and readability. |
| [message](../../raw/ingested/tech-share/2025-11-18-2026-01-06%20Beyond%20Vibe%20Coding%20-%20From%20Coder%20to%20AI-Era%20Developer--3af7ae40/message.md) | 2025-11-18 | Xuewen Zhang | [presentation](../../raw/ingested/tech-share/2025-11-18-2026-01-06%20Beyond%20Vibe%20Coding%20-%20From%20Coder%20to%20AI-Era%20Developer--3af7ae40/presentation.md) | Contrasts high-level prompting with production-grade AI-assisted engineering. |
| [message](../../raw/ingested/tech-share/2026-03-18-2026-04-14%20How%20AI%20Builds%20Your%20TechShare--b5407b61/message.md) | 2026-03-18 | Yitong He | [presentation](../../raw/ingested/tech-share/2026-03-18-2026-04-14%20How%20AI%20Builds%20Your%20TechShare--b5407b61/presentation.md) | Provides an end-to-end internal delivery case. |
| [message](../../raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md) | 2026-12-29 | Yongwei Kang | Message summary; PDF attachment; two project links | Explores agent-assisted reverse engineering, behavioral reconstruction, comparison, limits, legal questions, and software protection. [src: raw/ingested/tech-share/2026-11-24-2026-12-29 AI Reverse Engineering- From REA to Craft Anything--f63b3f91/message.md] |
| [2027-01-19 Bringing AI-Powered Visual Effects into Products](../../raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md) | 2027-01-19 | Jia Cheng | Message summary | Proposes a VS Code AI-assistant workflow for exploring, generating, and verifying visual-effect integration. [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md] |
| [2027-02-02 The Line Shaft of the AI Era](../../raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md) | 2027-02-02 | Yawei Wang | Message summary | Proposes redesigning software work around small software, agents mounted on workflow steps, and intent-oriented delegation. [src: raw/ingested/tech-share/2026-12-22-2027-02-02 The Line Shaft of the AI Era--fd4ecfcb/message.md] |
