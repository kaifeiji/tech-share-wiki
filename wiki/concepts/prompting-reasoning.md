# 提示工程与推理策略

> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.

## What This Topic Covers

Prompt structure, zero- and few-shot prompting, reasoning patterns, tool-oriented prompting, prompt iteration, and test-driven prompt improvement.

## Key Ideas

提示应明确角色、背景、任务、输入、输出格式和期望方法；零样本、少样本、CoT 与 ToT 是不同的信息供给或推理探索策略，不应假定某一种对所有任务都更准确。[Prompt Engineering](../../raw/ingested/tech-share/2023-06-19-2023-07-25%20Prompt%20Engineering--4c8f2198/presentation.md)

## Sources

- [2023-07-25 Prompt Engineering](../../raw/ingested/tech-share/2023-06-19-2023-07-25%20Prompt%20Engineering--4c8f2198/message.md) - Covers prompt composition, zero/few-shot approaches, chain/tree-of-thought, and CRISPE; an extracted presentation is available.
- [2023-08-15 Test-Driven Prompt Engineering](../../raw/ingested/tech-share/2023-07-11-2023-08-15%20Test-Driven%20Prompt%20Engineering--612c017e/message.md) - Frames prompt optimization as a repeatable test and tuning process; an extracted presentation is available.
- [2023-08-08 Prompting for LLM-Based Agents](../../raw/ingested/tech-share/2023-06-30-2023-08-08%20Prompting%20for%20LLM-Based%20Agents--d15f44f5/message.md) - Covers chain-of-thought, ReAct, plan-and-solve, and tool inputs from an agent perspective.

## Patterns And Practices

- 将提示、上下文排列、角色、模型版本和温度作为可版本化工件；分别测试内容、运行时和结果，并以 JSON 或类型校验约束输出后再回归比较。[Test-Driven Prompt Engineering](../../raw/ingested/tech-share/2023-07-11-2023-08-15%20Test-Driven%20Prompt%20Engineering--612c017e/presentation.md)

## Notable Examples

- 工具型 Agent 可按任务比较 CoT、ReAct、Plan-and-Solve 与 Plan-and-Execute，而不是只优化单轮自然语言回复。[Prompting for LLM-Based Agents](../../raw/ingested/tech-share/2023-06-30-2023-08-08%20Prompting%20for%20LLM-Based%20Agents--d15f44f5/message.md)

## Caveats

- Boundary: Agent orchestration and state management, which belong in `agent-engineering`; instruction tuning and RLHF implementation, which belong in `model-training-evaluation`.
- Sources vary in depth and material availability; retain the linked evidence when applying topic conclusions.
- 2023-08-08 Prompting for LLM-Based Agents has message-only evidence.

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../../raw/ingested/tech-share/2023-06-19-2023-07-25%20Prompt%20Engineering--4c8f2198/message.md) | 2023-06-19 | Bing'An Chen | [presentation](../../raw/ingested/tech-share/2023-06-19-2023-07-25%20Prompt%20Engineering--4c8f2198/presentation.md) | Covers prompt composition, zero/few-shot approaches, chain/tree-of-thought, and CRISPE; an extracted presentation is available. |
| [message](../../raw/ingested/tech-share/2023-07-11-2023-08-15%20Test-Driven%20Prompt%20Engineering--612c017e/message.md) | 2023-07-11 | Yixin Huo | [presentation](../../raw/ingested/tech-share/2023-07-11-2023-08-15%20Test-Driven%20Prompt%20Engineering--612c017e/presentation.md) | Frames prompt optimization as a repeatable test and tuning process; an extracted presentation is available. |
| [message](../../raw/ingested/tech-share/2023-06-30-2023-08-08%20Prompting%20for%20LLM-Based%20Agents--d15f44f5/message.md) | 2023-06-30 | Mingyang Han | Message only | Covers chain-of-thought, ReAct, plan-and-solve, and tool inputs from an agent perspective. |

