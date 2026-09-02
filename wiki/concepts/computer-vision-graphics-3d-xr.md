# 计算机视觉、图形与 XR

> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.

## What This Topic Covers

Vision models, object detection and tracking, neural or geometric reconstruction, 3D assets, rendering, AR, VR, and spatial interfaces.

## Key Ideas

多目标跟踪由检测、外观 ReID、运动预测和数据关联组成；网格生成还需同时处理局部细节、全局条件与长序列结构。[Deep SORT](../../raw/ingested/tech-share/2025-06-19-2025-08-05%20Deep%20SORT--292421c5/presentation.md) [Meshtron](../../raw/ingested/tech-share/2024-12-23-2025-01-21%20Meshtron%20-%203D%20Mesh%20Generation%20Model--54e26fdb/presentation.md)

## Sources

- No explicit source candidate is listed in the plan. Use the coverage ledger to select a coherent, reviewed source set before adding technical conclusions.

## Patterns And Practices

- 对跟踪使用检测框、ReID 特征、Kalman filter 与匈牙利算法建立和更新轨迹；对重建单独验收拓扑、细节与条件一致性。[Deep SORT](../../raw/ingested/tech-share/2025-06-19-2025-08-05%20Deep%20SORT--292421c5/presentation.md)

## Notable Examples

- Candidate examples are listed in the sources section with links to their underlying evidence.

## Caveats

- Boundary: LLM-powered spatial analysis, which belongs in `llm-geoanalysis`; robotics control, which belongs in `robotics-embodied-autonomy`.
- This is a coverage-ledger topic scaffold, not a compiled knowledge summary.

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| No explicit candidate source | - | - | - | Select reviewed candidates from `../_coverage.md` before promotion |

