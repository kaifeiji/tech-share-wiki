# 2026-08-18 Beyond the Graph: Multi-Agent Orchestration with Mastra

- Message ID: reply-chain-summary-1784217297380
- Author: David Martinez
- Posted: 2026-07-16T15:54:57.380Z
- Presentation sources: 1

## Links


## Attachments

- [Beyond-the-Graph.pptx](https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/Beyond-the-Graph.pptx)

## Raw Message

2026-08-18 Beyond the Graph: Multi-Agent Orchestration with Mastra
Summary:
This presentation explores multi-agent orchestration patterns through the lens of Mastra, a TypeScript-native agent framework. Coming from LangGraph experience, the talk examines why single agents hit their limits, introduces the core patterns for coordinating multiple agents, and digs into the hardest part: shared state and memory. The session closes with a side-by-side comparison of LangGraph and Mastra to help you decide which stack best fits yours.
Outline:
Four coordination patterns cover most use cases: Supervisor, Pipeline, Fan-out, and Council, each with different cost, flexibility, and debuggability tradeoffs
Shared state is the hardest part; Mastra's Observational Memory handles context compression automatically, but memory isolation and failure modes require deliberate design
Live demo walks through a Research, Writer, and Critic supervisor pipeline
Runnable code scaffold included with all four patterns
Presentation language:
This presentation will be in English
