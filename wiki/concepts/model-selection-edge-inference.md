# 模型选型、端侧推理与资源约束

> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.

## What This Topic Covers

Selecting between model sizes, consumer-device inference, browser and mobile deployment, and capability-resource trade-offs.

## Key Ideas

模型选型同时受复杂推理需求、延迟、离线性、隐私处理位置、数据质量和资源预算影响；模型大小不是唯一性能变量。[Large language models VS. small language models](../../raw/ingested/tech-share/2024-02-08-2024-03-05%20Large%20language%20models%20VS.%20small%20language%20models--14ea88cf/presentation.md)

## Sources

- [2023-09-26 MLC-LLM: bring large language models to consumer devices](../../raw/ingested/tech-share/2023-08-22-2023-09-26%20MLC-LLM-%20bring%20large%20language%20models%20to%20consumer%20devices--56d87af5/message.md) - Covers optimized LLM inference in browsers, laptops, and mobile devices.
- [2024-03-05 Large language models VS. small language models](../../raw/ingested/tech-share/2024-02-08-2024-03-05%20Large%20language%20models%20VS.%20small%20language%20models--14ea88cf/message.md) - Compares LLM and SLM capabilities, limitations, and use cases; extracted materials are available.

## Patterns And Practices

- 将浏览器、笔记本和移动端的部署优化作为独立验证项；敏感或离线专用任务可评估小模型，广泛复杂任务再评估大模型。[MLC-LLM](../../raw/ingested/tech-share/2023-08-22-2023-09-26%20MLC-LLM-%20bring%20large%20language%20models%20to%20consumer%20devices--56d87af5/message.md)

## Notable Examples

- Candidate examples are listed in the sources section with links to their underlying evidence.

## Caveats

- Boundary: Training methods and benchmarks, which belong in `model-training-evaluation`; production service operations without a model-selection concern.
- Sources vary in depth and material availability; retain the linked evidence when applying topic conclusions.
- 2023-09-26 MLC-LLM: bring large language models to consumer devices has message-only evidence.

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../../raw/ingested/tech-share/2023-08-22-2023-09-26%20MLC-LLM-%20bring%20large%20language%20models%20to%20consumer%20devices--56d87af5/message.md) | 2023-08-22 | Qun Sun | Message only | Covers optimized LLM inference in browsers, laptops, and mobile devices. |
| [message](../../raw/ingested/tech-share/2024-02-08-2024-03-05%20Large%20language%20models%20VS.%20small%20language%20models--14ea88cf/message.md) | 2024-02-08 | Alison Gou | [presentation](../../raw/ingested/tech-share/2024-02-08-2024-03-05%20Large%20language%20models%20VS.%20small%20language%20models--14ea88cf/presentation.md) | Compares LLM and SLM capabilities, limitations, and use cases; extracted materials are available. |

