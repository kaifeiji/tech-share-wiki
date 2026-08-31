# Tech Share Topic Plan

## Scope

This plan covers every record in `docs/sources/tech-share/manifest.json`. The generated [_coverage.md](_coverage.md) ledger assigns every source to exactly one cross-domain topic, `external-reference`, `channel-operations`, or `needs-review`. Topic pages prioritize original team shares with accessible messages or extracted presentations. They must distinguish internal practice, team explanation of external work, and external reference material.

The ledger is the complete source mapping; this document defines topic boundaries and compilation priorities. Run `npm run plan:coverage` whenever the manifest changes.

## Topics

### agent-engineering

- Title: Agent 工程：编排、上下文与可测试性
- Scope: Multi-agent coordination, state and memory boundaries, context management, agent test design, sandboxing, permissions, and regression verification.
- Exclude: Product-specific demos without reusable engineering practices; security risk evaluation belongs in `agent-security-evaluation`.
- Source candidates:
  - [Beyond the Graph: Multi-Agent Orchestration with Mastra](../sources/tech-share/2026-07-16-2026-08-18%20Beyond%20the%20Graph-%20Multi-Agent%20Orchestration%20with%20Mastra--6071e207/message.md) - Presents coordination patterns, shared state, and memory trade-offs; an extracted presentation is available.
  - [Practice of unit testing and regression verification for artificial intelligence agents](../sources/tech-share/2026-08-25-2026-09-29%20Practice%20of%20unit%20testing%20and%20regression%20verification%20for%20artificial%20intelligence%20agents--798e99af/message.md) - Covers natural-language tests, sandbox isolation, permissions, deterministic assertions, and regression checks.
  - [Context Engineering](../sources/tech-share/2025-07-04-2025-08-26%20Context%20Engineering--ea93ea6d/message.md) - Provides context-management terminology and links; use only as a team explanation of external material.
  - [AI empowered workflow automation](../sources/tech-share/2025-03-17-2025-04-15%20AI%20empowered%20workflow%20automation--bc5f162b/message.md) - Supplies an agentic-workflow and autonomous-execution case.
  - [Manus AI Agent](../sources/tech-share/2025-03-21-2025-06-03%20Manus%20AI%20Agent--3293c2f9/message.md) - Supplies an additional autonomous agent workflow case.
- Notes:
  - The latter two sessions are scheduled after the current archive capture date and have message-only evidence; confirm delivery and obtain materials before treating their claims as final.

### rag-knowledge-systems

- Title: RAG 与知识组织
- Scope: Retrieval architectures, knowledge-graph extraction, hierarchical summaries, structured search, and applicability boundaries relative to vector retrieval.
- Exclude: Generic document-management announcements and untested vendor claims.
- Source candidates:
  - [Microsoft GraphRAG v2](../sources/tech-share/2025-06-30-2025-08-19%20Microsoft%20GraphRAG%20v2--467945fa/message.md) - Introduces graph extraction, community hierarchy, community summaries, and structured retrieval.
- Notes:
  - This is a team introduction to a Microsoft approach, not evidence of internal benchmark results. The source is message-only, so retain only claims supported by the message and linked materials.

### geoai-world-models

- Title: GeoAI：世界模型与空间应用
- Scope: The relationship between generative/simulated worlds and measured geospatial systems, including validation, authoritative data, and operational trust.
- Exclude: General 3D, AR, or mapping topics that do not concern AI models and spatial reasoning.
- Source candidates:
  - [Beyond the Map: What AI World Models Mean for Geospatial](../sources/tech-share/2026-04-29-2026-06-02%20Beyond%20the%20Map-%20What%20AI%20World%20Models%20Mean%20for%20Geospatial--c1cb32ad/message.md) - Establishes the boundary between generated or simulated space and geospatial systems of record; an extracted presentation is available.
- Notes:
  - Preserve the presentation's limitations and verification requirements rather than presenting world models as a replacement for authoritative spatial data.

### prompting-reasoning

- Title: 提示工程与推理策略
- Scope: Prompt structure, zero- and few-shot prompting, reasoning patterns, tool-oriented prompting, prompt iteration, and test-driven prompt improvement.
- Exclude: Agent orchestration and state management, which belong in `agent-engineering`; instruction tuning and RLHF implementation, which belong in `model-training-evaluation`.
- Source candidates:
  - [Prompt Engineering](../sources/tech-share/2023-06-19-2023-07-25%20Prompt%20Engineering--4c8f2198/message.md) - Covers prompt composition, zero/few-shot approaches, chain/tree-of-thought, and CRISPE; an extracted presentation is available.
  - [Test-Driven Prompt Engineering](../sources/tech-share/2023-07-11-2023-08-15%20Test-Driven%20Prompt%20Engineering--612c017e/message.md) - Frames prompt optimization as a repeatable test and tuning process; an extracted presentation is available.
  - [Prompting for LLM-Based Agents](../sources/tech-share/2023-06-30-2023-08-08%20Prompting%20for%20LLM-Based%20Agents--d15f44f5/message.md) - Covers chain-of-thought, ReAct, plan-and-solve, and tool inputs from an agent perspective.
- Notes:
  - Maintain clear boundaries between techniques described by the sources and evidence of their effectiveness in internal products.

### multimodal-ai

- Title: 多模态生成、感知与交互模型
- Scope: Models that understand or generate across text, images, audio, video, sign language, and screen interfaces, including modality alignment and UI perception.
- Exclude: Generative UI architecture and design review, which belong in `generative-ai-ux`; conventional computer-vision shares without LLM or generative-model relevance.
- Source candidates:
  - [NExT-GPT: Any-to-Any Multimodal LLM](../sources/tech-share/2023-09-18-2023-10-24%20NExT-GPT-%20Any-to-Any%20Multimodal%20LLM--2a98d47e/message.md) - Covers encoding, LLM reasoning, generation, ImageBind alignment, and any-to-any inputs and outputs; extracted materials are available.
  - [Introduction to Text to Video](../sources/tech-share/2023-06-08-2023-07-04%20Introduction%20to%20Text%20to%20Video--a75a1940/message.md) - Compares GAN, Transformer, and diffusion approaches to video generation; extracted materials are available.
  - [Sora](../sources/tech-share/2024-02-25-2024-04-23%20Sora--bc5aa730/message.md) - Provides a text-to-video model case; extracted materials are available.
  - [How AI understands screen UI](../sources/tech-share/2024-11-07-2024-12-10%20How%20AI%20understands%20screen%20UI--6d56ad1a/message.md) - Links visual UI perception to computer-use systems; extracted materials are available.
  - [Sign Language Production with Large Language Models](../sources/tech-share/2025-02-25-2025-04-01%20Sign%20Language%20Production%20with%20Large%20Language%20Models--653bffc1/message.md) - Covers an accessibility-focused multimodal architecture, training, and evaluation case.
- Notes:
  - Distinguish model capability claims from task-specific quality, safety, and accessibility validation.

### ai-assisted-software-engineering

- Title: AI 辅助软件工程与规格驱动开发
- Scope: AI coding assistants, specification-first workflows, code retrieval and review, human oversight, and maintainable delivery in new and existing codebases.
- Exclude: Building the underlying agent runtime, which belongs in `agent-engineering`; prompt techniques without a software-delivery workflow, which belong in `prompting-reasoning`.
- Source candidates:
  - [Overview of the AI Coding Assistant](../sources/tech-share/2024-09-11-2024-11-05%20Overview%20of%20the%20AI%20Coding%20Assistant--26dc4d16/message.md) - Covers IDE integration, retrieval, benchmarks, code review, and workflow integration; extracted materials are available.
  - [GitHub Copilot - Integrate into your development process](../sources/tech-share/2024-12-27-2025-02-25%20GitHub%20Copilot%20-%20Integrate%20into%20your%20development%20process--ac0f2a3a/message.md) - Focuses on daily engineering adoption, code quality, and readability; extracted materials are available.
  - [Beyond Vibe Coding - From Coder to AI-Era Developer](../sources/tech-share/2025-11-18-2026-01-06%20Beyond%20Vibe%20Coding%20-%20From%20Coder%20to%20AI-Era%20Developer--3af7ae40/message.md) - Contrasts high-level prompting with production-grade AI-assisted engineering; extracted materials are available.
  - [Spec-Driven Development (SDD): From Hype to Practice](../sources/tech-share/2026-03-23-2026-04-21%20Spec-Driven%20Development%20(SDD)-%20From%20Hype%20to%20Practice--0fd526e6/message.md) - Covers incremental specification practices for legacy codebases, implicit assumptions, and missing documentation; extracted materials are available.
  - [How AI Builds Your TechShare](../sources/tech-share/2026-03-18-2026-04-14%20How%20AI%20Builds%20Your%20TechShare--b5407b61/message.md) - Provides an end-to-end internal delivery case from topic selection through demonstrations and presentation assets; extracted materials are available.
- Notes:
  - Compile reusable practices, constraints, and review points rather than tool marketing claims.

### llm-geoanalysis

- Title: LLM+GIS：空间推理、分析与 Geo-RAG
- Scope: LLM interaction with GIS data, spatial question answering, spatial analysis, geospatial foundation models, and retrieval-augmented geospatial workflows.
- Exclude: World-model simulation and systems-of-record boundaries, which belong in `geoai-world-models`; general mapping topics without LLM relevance.
- Source candidates:
  - [LLM+Geo](../sources/tech-share/2024-03-26-2024-05-07%20LLM+Geo--edd542bd/message.md) - Covers autonomous GIS, GPT4GEO, GeoQAMap, and RAG, including limits of complex spatial reasoning; an extracted presentation is available.
  - [On the Opportunities and Challenges of Foundation Models for Geospatial Artificial Intelligence](../sources/tech-share/2023-05-08-2023-06-20%20On%20the%20Opportunities%20and%20Challenges%20of%20Foundation%20Models%20for%20Geospatial%20Artificial%20Intelligence--182fc9c7/message.md) - Covers geospatial foundation-model tasks, Text-to-Map, and ChatGeoPT; extracted materials are available.
  - [AlphaEarth: The Foundation Model for Understanding Our Planet](../sources/tech-share/2025-08-04-2025-09-30%20AlphaEarth-%20The%20Foundation%20Model%20for%20Understanding%20Our%20Planet--d05b7880/message.md) - Candidate source for multimodal Earth representation and Geo-RAG.
- Notes:
  - The AlphaEarth session is scheduled after the archive capture date and has no extracted presentation; retain it as a pending candidate.

### model-training-evaluation

- Title: 模型训练、评估与能力边界
- Scope: Converting domain records to training data, lightweight model training, search and self-play extensions, functional evaluation, and trustworthy-agent risk evaluation.
- Exclude: Agent implementation testing, which belongs in `agent-engineering`; privacy deletion, which belongs in `ai-safety-governance`.
- Source candidates:
  - [Learning to Train a Small Model: A Chinese Chess Case Study](../sources/tech-share/2026-08-18-2026-09-15%20Learning%20to%20Train%20a%20Small%20Model-%20A%20Chinese%20Chess%20Case%20Study--02a97a17/message.md) - Covers data transformation, lightweight neural networks, evaluation, self-play, MCTS, and resource constraints.
  - [Agent Security Arena: Evaluating Trustworthy AI Agents](../sources/tech-share/2026-06-12-2026-07-14%20Agent%20Security%20Arena-%20Evaluating%20Trustworthy%20AI%20Agents--cdaa4bc2/message.md) - Supplies a separate security-evaluation perspective based on reproducible environments and auditability.
  - [Explore LLM Benchmark](../sources/tech-share/2025-01-06-2025-02-18%20Explore%20LLM%20Benchmark--99f79b34/message.md) - Adds benchmark-selection and interpretation context; extracted materials are available.
  - [LLM & Math reasoning](../sources/tech-share/2025-08-26-2025-10-21%20LLM%20&%20Math%20reasoning--49acb52e/message.md) - Adds reasoning-evaluation context.
- Notes:
  - Both sources are message-only; the small-model session is scheduled after the archive capture date and should remain a pending candidate until delivered.

### generative-ai-ux

- Title: AI UX：生成式界面与设计审查
- Scope: Generative UI rendering models, control and consistency trade-offs, accessibility, and AI-supported discovery of unclear interaction, validation, error, and edge states in design.
- Exclude: General UI trends or design-tool announcements without an AI workflow or reusable design constraint.
- Source candidates:
  - [Generative UI](../sources/tech-share/2026-01-08-2026-03-10%20Generative%20UI--3cd0ecd9/message.md) - Compares component selection, declarative schemas, and open HTML with portability, safety, accessibility, and consistency considerations; an extracted presentation is available.
  - [AI-Assisted Testability Review: Finding Gaps in UX Designs](../sources/tech-share/2026-08-26-2026-11-03%20AI-Assisted%20Testability%20Review-%20Finding%20Gaps%20in%20UX%20Designs--44781335/message.md) - Candidate case study for design-time review of states, interactions, validation, errors, and edge cases.
  - [UserAgent: Multi-Modal AI Agents for Automated Accessibility & Persona-Based UX Auditing](../sources/tech-share/2026-06-26-2026-08-11%20UserAgent-%20Multi-Modal%20AI%20Agents%20for%20Automated%20Accessibility%20&%20Persona-Based%20UX%20Auditing--2d217627/message.md) - Adds a multimodal, accessibility, and persona-based UX-audit case; an extracted presentation is available.
- Notes:
  - The testability-review session is a future schedule with message-only evidence; add it after delivery rather than inferring its case-study outcomes.

### ai-safety-governance

- Title: AI 安全、隐私与可验证治理
- Scope: Data and memory deletion, right-to-be-forgotten controls, behavioral versus source-data deletion, and evidence needed to validate system-level forgetting.
- Exclude: Agent attack and risk benchmarks, which belong in `model-training-evaluation`; generic trust-design link collections.
- Source candidates:
  - [Can AI Truly Forget? - System-Level Forgetting and the Right to Be Forgotten](../sources/tech-share/2026-06-26-2026-07-28%20Can%20AI%20Truly%20Forget-%20%E2%80%94%20System-Level%20Forgetting%20and%20the%20Right%20to%20Be%20Forgotten--25278961/message.md) - Provides a five-layer framing for session, memory, data, behavior, and model deletion; an extracted presentation is available.
- Notes:
  - Retain the distinction between system deletion, behavioral suppression, and model-level forgetting. Do not generalize the framework into legal compliance claims without additional review.

### agent-protocols-skills-web-tools

- Title: Agent 协议、Skills 与 Web 工具
- Scope: Cross-application context and tool connections, reusable skills, web-native structured tools, input schemas, browser tool discovery, and direct invocation.
- Exclude: Browser automation based solely on human-facing UI, unless it is used as a comparison point; agent workflow design belongs in `agent-engineering`.
- Source candidates:
  - [Introduction to MCP (Model Context Protocol)](../sources/tech-share/2025-03-19-2025-04-29%20Introduction%20to%20MCP%20(%20Model%20Context%20Protocol)--b316883b/message.md) - Covers data and tool connections, model-provider substitution, and data-security considerations; extracted materials are available.
  - [Skill-based AI Architecture: From Concepts to Practical Applications](../sources/tech-share/2025-12-23-2026-02-03%20Skill-based%20AI%20Architecture-%20From%20Concepts%20to%20Practical%20Applications--0fbe3f6c/message.md) - Covers skills as reusable packaging for domain knowledge, tools, and workflows; extracted materials are available.
  - [WebMCP: Turning the Web Page Itself Into an Agent-Callable Tool](../sources/tech-share/2026-08-28-2026-11-17%20WebMCP-%20Turning%20the%20Web%20Page%20Itself%20Into%20an%20Agent-Callable%20Tool--f49d5e75/message.md) - Describes `document.modelContext`, structured tool definitions, and browser-mediated discovery and invocation.
- Notes:
  - The WebMCP session is scheduled after the archive capture date and has no presentation. Keep WebMCP-specific conclusions in the backlog until the share occurs and source materials are available.

### model-selection-edge-inference

- Title: 模型选型、端侧推理与资源约束
- Scope: Selecting between model sizes, consumer-device inference, browser and mobile deployment, and capability-resource trade-offs.
- Exclude: Training methods and benchmarks, which belong in `model-training-evaluation`; production service operations without a model-selection concern.
- Source candidates:
  - [MLC-LLM: bring large language models to consumer devices](../sources/tech-share/2023-08-22-2023-09-26%20MLC-LLM-%20bring%20large%20language%20models%20to%20consumer%20devices--56d87af5/message.md) - Covers optimized LLM inference in browsers, laptops, and mobile devices.
  - [Large language models VS. small language models](../sources/tech-share/2024-02-08-2024-03-05%20Large%20language%20models%20VS.%20small%20language%20models--14ea88cf/message.md) - Compares LLM and SLM capabilities, limitations, and use cases; extracted materials are available.
- Notes:
  - Make this a standalone topic only when the Wiki needs practical product deployment guidance; otherwise retain it as a model-evaluation chapter.

### mechanistic-interpretability

- Title: 机制可解释性与模型内部行为
- Scope: Interpreting transformer features and circuits, attribution methods, and limits of claims about model behavior.
- Exclude: System-level privacy, deletion, and governance, which belong in `ai-safety-governance`.
- Source candidates:
  - [Peeking Inside LLMs with Attribution Graphs: Mechanistic Interpretability for Transformer Models](../sources/tech-share/2025-04-11-2025-05-20%20Peeking%20Inside%20LLMs%20with%20Attribution%20Graphs-%20Mechanistic%20Interpretability%20for%20Transformer%20Models--9b835905/message.md) - Covers attribution graphs, transformer-model cases, limitations, and future directions; extracted materials are available.
- Notes:
  - There is only one strong source. Start as a section of `model-training-evaluation` unless further material is added.

### computer-vision-graphics-3d-xr

- Title: 计算机视觉、图形与 XR
- Scope: Vision models, object detection and tracking, neural or geometric reconstruction, 3D assets, rendering, AR, VR, and spatial interfaces.
- Exclude: LLM-powered spatial analysis, which belongs in `llm-geoanalysis`; robotics control, which belongs in `robotics-embodied-autonomy`.
- Source candidates: Visual-model, 3D reconstruction, WebGPU, AR/VR, and rendering shares assigned by the coverage ledger.
- Notes: Establish subtopics only after grouping materials by modality and implementation technique; do not merge unrelated visual demos into a single conclusion.

### robotics-embodied-autonomy

- Title: 机器人、具身智能与自主系统
- Scope: Robot learning, humanoids, autonomous driving, simulation-to-reality, motion planning, and related real-world control constraints.
- Exclude: Screen-based agents and browser automation, which belong in `agent-systems-protocols`.
- Source candidates: Robotics, Robotaxi, autonomous-driving, humanoid, and Sim2Real shares assigned by the coverage ledger.
- Notes: Separate conceptual overviews from empirical system results and retain safety limitations.

### web-frontend-app-platform

- Title: Web、前端与应用平台
- Scope: Frontend frameworks, browser capabilities, mobile and desktop application platforms, low-code tools, and client-side performance.
- Exclude: AI-assisted coding workflow, which belongs in `ai-assisted-software-engineering`; design practice, which belongs in `design-ux-accessibility`.
- Source candidates: React, WebAssembly, browser, mobile, Electron, widget, low-code, and frontend shares assigned by the coverage ledger.
- Notes: Group by enduring platform capability rather than obsolete version announcements.

### cloud-backend-devops-data

- Title: 云、后端、DevOps 与数据工程
- Scope: Cloud platforms, service architecture, APIs, databases, deployment, observability, build systems, and streaming or data-processing infrastructure.
- Exclude: Client application frameworks and AI model deployment selection.
- Source candidates: Kubernetes, microservice, database, Flink, API, build, server, and cloud shares assigned by the coverage ledger.
- Notes: Record version-sensitive material with its source date and avoid compiling superseded product announcements as current guidance.

### design-ux-accessibility

- Title: 设计、UX 与无障碍
- Scope: Design systems, user research, interaction and visual design, accessibility standards, and inclusive product practice.
- Exclude: AI-specific UX architectures, which belong in `generative-ai-ux`; media-generation models, which belong in `multimodal-ai`.
- Source candidates: Figma, design-system, UX-research, accessibility, ARIA, typography, and interaction-design shares assigned by the coverage ledger.
- Notes: Preserve whether a source reports team practice, an external resource, or a personal design perspective.

### product-business-domain-ai

- Title: 产品、业务与行业 AI 应用
- Scope: Domain applications of AI in health, education, finance, logistics, sports, marketing, public services, and other industries.
- Exclude: General AI architecture or model-method shares without a primary domain application.
- Source candidates: Industry-specific AI shares assigned by the coverage ledger.
- Notes: Organize by transferable problem framing and validation approach, not vendor claims or isolated market news.

### science-math-emerging-tech

- Title: 科学、数学与新兴技术
- Scope: Scientific computing, mathematics, quantum technology, physics, biology, networking, blockchain, and emerging-technology explainers outside the other knowledge domains.
- Exclude: Operational announcements and link-only news.
- Source candidates: Science and emerging-technology shares assigned by the coverage ledger.
- Notes: Keep this as a curated set of independently useful explainers; split it only when a subdomain accumulates enough evidence.

## Non-Topic Dispositions

- [Agent Harness + Claude Code Source Code Review](../sources/tech-share/2026-03-09-2026-04-07%20Agent%20Harness%20+%20Claude%20Code%20Source%20Code%20Review--04ebfb4e/message.md) - The harness discussion may be useful, but the message references leaked source code and must not be compiled as a formal source.
- [AI Product Trust Design Guide](../sources/tech-share/2026-01-06-2025-02-03%20AI%20Product%20Trust%20Design%20Guide--8cd28aa8/message.md) - Curated external design material; retain only as supplementary reading with attribution.
- [How the Open Knowledge Format can improve data sharing](../sources/tech-share/2026-06-13-https-cloud.google.com-blog-products-data-analytics-how-the-open-knowledge-format-can-improve-data-sharing---0cfc2d53/message.md) - Link-only external article, not a team share or evidence for a topic conclusion.
- External reports, papers, product pages, and link-only posts - Assign to `external-reference`; keep as attributed references where useful, but do not use them as evidence for internal conclusions.
- Tech Share rules, scheduling, hosting, and material-management posts - Assign to `channel-operations`; preserve their historical record without compiling them into technical topics.
- Titles that cannot be classified without inspecting material - Assign to `needs-review` in [_coverage.md](_coverage.md) and resolve them during human review.

## Open Questions

- Which planned sessions after 2026-08-31 were actually delivered, and where are their approved materials?
- Should `Agent Security Arena` be a standalone security-evaluation topic once additional sources are available, or remain a section within model evaluation?
- Is there an approved internal benchmark or implementation case study for GraphRAG, WebMCP, or agent testing that can support conclusions beyond introductory material?
- Which presentation extractions require a human quality review before they are used in a compiled draft?