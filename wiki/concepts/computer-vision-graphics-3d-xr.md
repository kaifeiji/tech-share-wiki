# 计算机视觉、图形与 XR

> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.

## What This Topic Covers

Vision models, object detection and tracking, neural or geometric reconstruction, 3D assets, rendering, AR, VR, spatial interfaces, and AI-assisted visual effects.

## Key Ideas

多目标跟踪由检测、外观 ReID、运动预测和数据关联组成；网格生成还需同时处理局部细节、全局条件与长序列结构。[Deep SORT](../../raw/ingested/tech-share/2025-06-19-2025-08-05%20Deep%20SORT--292421c5/presentation.md) [Meshtron](../../raw/ingested/tech-share/2024-12-23-2025-01-21%20Meshtron%20-%203D%20Mesh%20Generation%20Model--54e26fdb/presentation.md)

AI-powered visual effects can use several resource formats, including code-drawn illustrations and animation, motion-design prompts and examples, AI-guided animation workflows, and reusable pixel-art code libraries. [[ai-powered-visual-effects|AI-Powered Visual Effects]] [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]

## Sources

- [Deep SORT](../../raw/ingested/tech-share/2025-06-19-2025-08-05%20Deep%20SORT--292421c5/presentation.md) - Covers detection, ReID appearance features, motion prediction, and association for multi-object tracking.
- [Meshtron](../../raw/ingested/tech-share/2024-12-23-2025-01-21%20Meshtron%20-%203D%20Mesh%20Generation%20Model--54e26fdb/presentation.md) - Covers 3D mesh generation and its requirements for detail, global conditions, and sequence structure.
- [2027-01-19 Bringing AI-Powered Visual Effects into Products](../../raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md) - Proposes comparing open-source visual-effect projects and their product-integration trade-offs. [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]

## Patterns And Practices

- 对跟踪使用检测框、ReID 特征、Kalman filter 与匈牙利算法建立和更新轨迹；对重建单独验收拓扑、细节与条件一致性。[Deep SORT](../../raw/ingested/tech-share/2025-06-19-2025-08-05%20Deep%20SORT--292421c5/presentation.md)
- Compare visual-effect projects by capabilities, strengths, limitations, format, integration effort, dependencies, output quality, and human involvement before selecting one for a product. [[ai-powered-visual-effects|AI-Powered Visual Effects]] [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]
- Use AI coding assistants in VS Code to explore resources and generate code, but verify the result and retain human review. [[ai-assisted-software-engineering|AI-Assisted Software Engineering]] [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]

## Notable Examples

- `anidoodle` is proposed as a code-drawn illustration and animation project. [[ai-powered-visual-effects|AI-Powered Visual Effects]] [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]
- `mg-styles-15` is proposed as a motion-design examples and prompt resource. [[ai-powered-visual-effects|AI-Powered Visual Effects]] [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]
- `huashu-art-motion` is proposed as an AI-guided animation workflow. [[ai-powered-visual-effects|AI-Powered Visual Effects]] [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]
- `pixelfx` is proposed as a pixel-art effect code library for product integration. [[ai-powered-visual-effects|AI-Powered Visual Effects]] [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]

## Caveats

- Boundary: LLM-powered spatial analysis belongs in `llm-geoanalysis`; robotics control belongs in `robotics-embodied-autonomy`.
- The AI-powered visual-effects source is a presentation announcement and outline; it provides no project benchmarks or completed implementation evidence. [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]
- Do not infer output quality or integration effort until the planned project comparison and demo are available. [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md]

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [Deep SORT](../../raw/ingested/tech-share/2025-06-19-2025-08-05%20Deep%20SORT--292421c5/presentation.md) | 2025-08-05 | - | Presentation | Covers detection, ReID, motion prediction, and association for multi-object tracking. |
| [Meshtron](../../raw/ingested/tech-share/2024-12-23-2025-01-21%20Meshtron%20-%203D%20Mesh%20Generation%20Model--54e26fdb/presentation.md) | 2025-01-21 | - | Presentation | Covers 3D mesh generation with local detail and global structural constraints. |
| [2027-01-19 Bringing AI-Powered Visual Effects into Products](../../raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md) | 2027-01-19 | Jia Cheng | Message summary | Plans a comparison of four open-source visual-effect project types and a VS Code AI-assisted integration workflow. [src: raw/ingested/tech-share/2026-12-14-2027-01-19 Bringing AI-Powered Visual Effects into Products--4e429e3b/message.md] |
