# LLM+GIS：空间推理、分析与 Geo-RAG

> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.

## What This Topic Covers

LLM interaction with GIS data, spatial question answering, spatial analysis, geospatial foundation models, and retrieval-augmented geospatial workflows.

## Key Ideas

LLM 更适合自然语言解释、简单数据任务和 GIS 工作流辅助；复杂空间分析仍应由 GIS 工具执行并单独验证。GeoAI 同时涉及文本、影像、轨迹、知识图和矢量数据，不能直接套用单模态模型假设。[LLM+Geo](../../raw/ingested/tech-share/2024-03-26-2024-05-07%20LLM%2BGeo--edd542bd/presentation.md) [Geospatial Foundation Models](../../raw/ingested/tech-share/2023-05-08-2023-06-20%20On%20the%20Opportunities%20and%20Challenges%20of%20Foundation%20Models%20for%20Geospatial%20Artificial%20Intelligence--182fc9c7/presentation.md)

## Sources

- [2024-05-07 LLM+Geo](../../raw/ingested/tech-share/2024-03-26-2024-05-07%20LLM+Geo--edd542bd/message.md) - Covers autonomous GIS, GPT4GEO, GeoQAMap, and RAG, including limits of complex spatial reasoning; an extracted presentation is available.
- [2023-06-20 On the Opportunities and Challenges of Foundation Models for Geospatial Artificial Intelligence](../../raw/ingested/tech-share/2023-05-08-2023-06-20%20On%20the%20Opportunities%20and%20Challenges%20of%20Foundation%20Models%20for%20Geospatial%20Artificial%20Intelligence--182fc9c7/message.md) - Covers geospatial foundation-model tasks, Text-to-Map, and ChatGeoPT; extracted materials are available.
- [2025-09-30 AlphaEarth: The Foundation Model for Understanding Our Planet](../../raw/ingested/tech-share/2025-08-04-2025-09-30%20AlphaEarth-%20The%20Foundation%20Model%20for%20Understanding%20Our%20Planet--d05b7880/message.md) - Candidate source for multimodal Earth representation and Geo-RAG.

## Patterns And Practices

- 让模型解释查询、规划候选分析步骤和说明结果，将空间计算交给 GIS；按数据更新频率和任务边界选择 RAG、微调或规划策略。[LLM+Geo](../../raw/ingested/tech-share/2024-03-26-2024-05-07%20LLM%2BGeo--edd542bd/presentation.md)

## Notable Examples

- 地名识别、地点描述识别、遥感和 POI 等任务应使用各自评测集，不以单一地理问答分数代表全部能力。[Geospatial Foundation Models](../../raw/ingested/tech-share/2023-05-08-2023-06-20%20On%20the%20Opportunities%20and%20Challenges%20of%20Foundation%20Models%20for%20Geospatial%20Artificial%20Intelligence--182fc9c7/presentation.md)

## Caveats

- Boundary: World-model simulation and systems-of-record boundaries, which belong in `geoai-world-models`; general mapping topics without LLM relevance.
- Sources vary in depth and material availability; retain the linked evidence when applying topic conclusions.
- 2025-09-30 AlphaEarth: The Foundation Model for Understanding Our Planet has message-only evidence.

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../../raw/ingested/tech-share/2024-03-26-2024-05-07%20LLM+Geo--edd542bd/message.md) | 2024-03-26 | Ben Tan | [presentation](../../raw/ingested/tech-share/2024-03-26-2024-05-07%20LLM+Geo--edd542bd/presentation.md) | Covers autonomous GIS, GPT4GEO, GeoQAMap, and RAG, including limits of complex spatial reasoning; an extracted presentation is available. |
| [message](../../raw/ingested/tech-share/2023-05-08-2023-06-20%20On%20the%20Opportunities%20and%20Challenges%20of%20Foundation%20Models%20for%20Geospatial%20Artificial%20Intelligence--182fc9c7/message.md) | 2023-05-08 | Xuewen Zhang | [presentation](../../raw/ingested/tech-share/2023-05-08-2023-06-20%20On%20the%20Opportunities%20and%20Challenges%20of%20Foundation%20Models%20for%20Geospatial%20Artificial%20Intelligence--182fc9c7/presentation.md) | Covers geospatial foundation-model tasks, Text-to-Map, and ChatGeoPT; extracted materials are available. |
| [message](../../raw/ingested/tech-share/2025-08-04-2025-09-30%20AlphaEarth-%20The%20Foundation%20Model%20for%20Understanding%20Our%20Planet--d05b7880/message.md) | 2025-08-04 | Qiuyi Du | Message only | Candidate source for multimodal Earth representation and Geo-RAG. |

