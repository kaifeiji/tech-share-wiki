# 2026-08-18 Beyond the Graph: Multi-Agent Orchestration with Mastra - Presentation Text

- Message ID: reply-chain-summary-1784217297380
- Author: David Martinez
- Posted: 2026-07-16T15:54:57.380Z
- Source files: 1

## SharePoint: Beyond-the-Graph.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/Beyond-the-Graph.pptx
- Local source: data\teams\files\Beyond-the-Graph.pptx

## Slide 1

Beyond the Graph
Multi-Agent Orchestration Patterns with Mastra
A TypeScript-native deep dive coming from LangGraph
TechShare  ·  ~20 min

## Slide 2

What We'll Cover
01
Why Single Agents Break Down
Context, complexity, specialization limits
02
Meet Mastra
TypeScript-native, v1.0 Jan 2026, built on Vercel AI SDK
03
The 4 Core Patterns
Supervisor · Pipeline · Fan-out · Council
04
Shared State — The Hard Part
Observational memory, isolation, failure modes
05
Live Demo
Research → Writer → Critic pipeline
06
LangGraph vs Mastra
Honest contrast, when to use which

## Slide 3

Why Single Agents Hit a Wall
Context Overflow
Long tasks exceed token limits; agents lose early context mid-run
Task Complexity
Multi-domain problems need different reasoning styles in one prompt
No Specialization
One generalist agent can't be expert researcher AND precise writer
Error Propagation
One failure cascades: no isolation, no recovery boundary
My baseline: LangGraph
→
Python-first, explicit state graph
→
You own the topology:  nodes + edges
→
Great control, verbose setup
→
Checkpoint & interrupt built-in
→
Multi-agent needs manual wiring
The question: is there a better fit
for TypeScript teams?

## Slide 4

Meet Mastra
TypeScript-native · Built on Vercel AI SDK · v1.0 Jan 2026
27k+
GitHub Stars
4M
npm downloads/mo
40+
Model providers
$35M
Total funding
6 First-Class Primitives
Agents
Model-driven loops
Workflows
Deterministic step graphs
Tools
Zod-typed actions
Memory
Working + conversation
RAG
Retrieval pipelines
Evals
Built-in testing

## Slide 5

The 4 Core Patterns
Supervisor
Central coordinator delegates tasks to specialist subagents. Tracks iterations, evaluates completion, keeps memory isolated.
→ Research + write + review pipelines
Pipeline
Sequential handoff: output of one agent becomes input to the next. Each agent refines the previous result.
→ Code: planner → coder → reviewer
Fan-out
Split work across parallel agents, merge results at the end. Best for independent subtasks that can run concurrently.
→ Multi-source research, batch analysis
Council
Multiple agents tackle the same problem independently, then outputs are synthesized. No dedicated
Mastra
primitive;ß
build it.
→ High-stakes decisions, ambiguous questions

## Slide 6

Shared State: The Hard Part
Mastra's Observational Memory
✓
Observer + Reflector background agents
✓
Compress old messages into dense structured observations
✓
Context window stays stable as conversations grow
✓
No vector DB required
✓
Prompt-cacheable
Failure Modes to Know
⚠ Context pollution
Subagent A's memory leaks into B's context → wrong outputs
⚠ Race conditions
Parallel agents write to shared state simultaneously
⚠ Cascading failures
Subagent timeout propagates up; supervisor needs timeouts
⚠ Unbounded delegation
Supervisor loops indefinitely if completion criteria are vague
⚠ Trust boundaries
Subagents should not be able to call each other directly (see OWASP Top 10 Agentic 2026)

## Slide 7

Live Demo
Research → Writer → Critic pipeline using Mastra's supervisor pattern
Supervisor
Orchestrates the pipeline
Researcher
Web search + summarize
Writer
Drafts from research notes
Critic
Reviews + requests revision
What to watch for during the demo:
→  How the supervisor delegates without knowing the subagents' internals
→  How state (research notes) passes between agents via the message context
→  How the critic triggers a revision loop and when it terminates

## Slide 8

LangGraph vs
Mastra
: Honest Contrast
LangGraph
Language:
Python-first (JS port exists)
Mental model:
Explicit graph: nodes + edges
State:
You define & type the state shape
Multi-agent:
Manual wiring required
Observability:
LangSmith (separate product)
Evals:
DIY or LangSmith
Best for:
Fine-grained control, Python teams
Mastra
Language:
TypeScript-native from the ground up
Mental model:
Agents + Workflows as primitives
State:
Observational Memory (auto-compress)
Multi-agent:
Supervisor pattern, first-class
Observability:
Built-in tracing + Studio UI
Evals:
Shipped with the framework
Best for:
TypeScript teams, fast iteration

## Slide 9

Key Takeaways
1.
Pick the pattern to match your coordination need, not the other way around
2.
Supervisor is the 2026 default; start there before reaching for complexity
3.
State isolation is the key discipline, shared memory = shared failure surface
4.
Mastra is worth a look if you're TypeScript-first and want batteries included

