# RAG 与知识组织

> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.

## What This Topic Covers

Retrieval architectures, knowledge-graph extraction, hierarchical summaries, structured search, and applicability boundaries relative to vector retrieval.

## Key Ideas

GraphRAG v2 将 RAG 组织为原始文本、知识图谱、社区层级、社区摘要和结构化检索，适合区分局部事实与跨文档主题；其定位不同于只返回文本片段的朴素检索。[Microsoft GraphRAG v2](../../raw/ingested/tech-share/2025-06-30-2025-08-19%20Microsoft%20GraphRAG%20v2--467945fa/message.md)

## Sources

- [2025-08-19 Microsoft GraphRAG v2](../../raw/ingested/tech-share/2025-06-30-2025-08-19%20Microsoft%20GraphRAG%20v2--467945fa/message.md) - Introduces graph extraction, community hierarchy, community summaries, and structured retrieval.

## Patterns And Practices

- 为实体、关系和社区摘要分别定义局部事实、关系导航和全局主题的检索职责；面对全局问题先检索社区摘要，再回溯图或原文。[Microsoft GraphRAG v2](../../raw/ingested/tech-share/2025-06-30-2025-08-19%20Microsoft%20GraphRAG%20v2--467945fa/message.md)

## Notable Examples

- 知识图谱抽取与社区摘要是该分享中的候选架构，不代表团队已有的性能实测。[Microsoft GraphRAG v2](../../raw/ingested/tech-share/2025-06-30-2025-08-19%20Microsoft%20GraphRAG%20v2--467945fa/message.md)

## Caveats

- Boundary: Generic document-management announcements and untested vendor claims.
- Sources vary in depth and material availability; retain the linked evidence when applying topic conclusions.
- 2025-08-19 Microsoft GraphRAG v2 has message-only evidence.

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../../raw/ingested/tech-share/2025-06-30-2025-08-19%20Microsoft%20GraphRAG%20v2--467945fa/message.md) | 2025-06-30 | Yawei Wang | Message only | Introduces graph extraction, community hierarchy, community summaries, and structured retrieval. |

