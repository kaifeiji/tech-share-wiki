# 2026-03-10 Generative UI - Presentation Text

- Message ID: reply-chain-summary-1767865959338
- Author: Mingyang Han
- Posted: 2026-01-08T09:52:39.338Z
- Source files: 1

## SharePoint: 20260310_MingyangHan_Generative UI.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news%2C%20not%20the%20meeting)/20260310_MingyangHan_Generative%20UI.pptx
- Local source: data\teams\files\20260310_MingyangHan_Generative UI.pptx

## Slide 1

Generative UI
From Static Screens to Agent-Driven Interfaces
Mingyang Han
2026-03-10

## Slide 2

Outline
Background
Why UI Is Changing
Generative UI fundamentals
Three Patterns of Generative UI
Summary
The agent is the product

## Slide 3

Why UI Is Changing

## Slide 4

Why UI Is Changing
Traditional UI are decided by the backend, while the frontend renders a predefined screen, and the user clicks → waits → clicks again.
Traditional UI
Agent UI
Agent UI includes reasoning, planning, tool calls, tool results, state transitions and multi‑step execution

## Slide 5

New Demands of Agent UI
Agent should interact with us
Agents don’t just answer... they do things, and that requires UI that can show steps, ask for approvals, and keep state.
Agent can generate UIs
The UI layer can now be created on demand (per user intent), instead of being fully pre-designed for every workflow.
New capabilities and types of apps
Apps are shifting from “screens you navigate” to “outcomes you request”.

## Slide 6

What is Generative UI

## Slide 7

What is Generative UI (
GenUI
)
The UI is created dynamically based on the user’s needs and context; the agent decides which UI components to show and how to update state.
Beyond plain text
: agents can request structured inputs, render task‑specific UIs (forms, charts) and update the interface as tools run.
Benefits
: richer interaction, structured input collection, visible progress and state adaptation.

## Slide 8

Three Patterns of Generative UI
Static
UI is chosen from a fixed set
of hand built components.
Declarative
A structured UI specification (cards, lists, forms, widgets) is used between agent and frontend.
Open-Ended
Arbitrary UI (HTML, iframes,free form content) is passed between agent and frontend.
Who decides?

## Slide 9

Static Generative UI
Agent selects predefined components

## Slide 10

Static Generative UI
Developers pre‑build UI components; agent chooses which component appears and supply data. Layout and interactions are fully owned by the application.

## Slide 11

Example: Static Generative UI
The agent defines tools, AG-UI handles the connection, and the frontend renders predefined components.

## Slide 12

Strengths:
High consistency
Strong design control
Predictable UX
Limitations:
Complex UI patterns are difficult to describe using schemas
Different renderers may interpret the schema differently
Large UI structures can become difficult for LLMs to generate
Static Generative UI: Strengths and Limitations

## Slide 13

Declarative Generative UI
Agent returns a UI schema

## Slide 14

Declarative Generative UI
The agent returns a structured UI description (cards, lists, forms) rather than selecting predefined components. The frontend renders it according to its own constraints and styling.

## Slide 15

A2UI enables AI agents to generate rich, interactive user interfaces that render natively across web, mobile, and desktop—without executing arbitrary code.
Declarative Generative UI: A2UI
Secure by Design
Declarative data format, not executable code. Agents can only use pre-approved components from your catalog—no UI injection attacks.
LLM-Friendly
Flat, streaming JSON (JSONL) structure designed for easy generation. LLMs can build UIs incrementally without perfect JSON in one shot.
Framework-Agnostic
One agent response works everywhere. Render the same UI on Angular, Flutter, React, or native mobile with your own styled components.
Progressive Rendering
Stream UI updates as they're generated. Users see the interface building in real-time instead of waiting for complete responses.

## Slide 16

Example:  A2UI
Book a table for 2 tomorrow at 7pm

## Slide 17

Open-JSON-UI is an open standardization of OpenAI's internal declarative Generative UI schema, designed to enable agents to generate structured user interfaces.
Declarative Generative UI: Open-JSON-UI
Declarative schema
SON-based component definitions
Standardized structure
Common patterns for UI generation
Framework-Agnostic
Render JSON UI description  on different platforms.
Type safety
Well-defined component types and properties

## Slide 18

Example:  Open-JSON-UI

## Slide 19

Strengths:
Flexible UI composition
Cross-platform rendering
Maintains control
Limitations:
Complex UI patterns are difficult to describe using schemas
Different renderers may interpret the schema differently
Large UI structures can become difficult for LLMs to generate
Declarative Generative UI: Strengths and Limitations

## Slide 20

Open-Ended Generative UI
Agent  returns an entire UI surface

## Slide 21

Open-Ended Generative UI
The most flexible pattern. The agent returns an entire UI surface (HTML, iframe or custom widget); the frontend mainly hosts whatever is provided
Pros
: Maximum flexibility; agents can embed dashboards, visualization tools or complete mini‑apps; rapid prototyping.
Cons
: Security risks (sandboxing required), styling consistency issues, and portability problems across platforms

## Slide 22

Build interactive UIs for MCP tools — charts, forms, dashboards — that render inline in Claude, ChatGPT and any other compliant chat client.
Context preservation
: the app lives within the conversation, so users stay in flow instead of opening new tabs
Bidirectional data flow & integration
: the app can call tools on the MCP server, and the host can push fresh results; it also leverages host capabilities (e.g. scheduling, file access)
Security isolation
: content runs in a sandboxed iframe, preventing access to parent DOM or cookies
MCP Apps

## Slide 23

Example:  MCP Apps

## Slide 24

Generative UI:  Freedom vs Control
Generative UI exists on a spectrum of control: from static components to declarative assemblies to fully generated HTML.
Static generative UI uses prebuilt components; it offers maximum reliability and accessibility but limited flexibility.
Declarative generative UI mixes approved components and balances flexibility with safety.
Fully generated UI outputs raw HTML/CSS, enabling maximum creativity and rapid prototyping at the cost of styling and security risks.
Agent Control
Developer Control
UI Freedom
Declarative
OpenEnded
Static
The more freedom you give the model, the more guardrails you must build

## Slide 25

Generative UI:  Demo

## Slide 26

Summary
The Interface Paradigm Is Changing.
From predefined screens to goal-driven interfaces generated by agents.
Generative UI enables agents to produce structured UI on demand.
Static UI
:
Predefined components.
Best for predictable workflows and critical operations.
Declarative UI
:
Agents assemble UI from structured components.
Balances flexibility and control.
Open-Ended UI
:
Agents generate arbitrary UI experiences.
Maximum flexibility but less control.
The future is Hybrid UI

## Slide 27

Final Takeaway
The UI is no longer the product.
The agent is the product.
The interface is just what the agent decides you need next.

## Slide 28

Generative UI for Agentic Apps
A2UI
The Developer's Guide to Generative UI in 2026 | Blog | CopilotKit
The A2UI Protocol: A 2026 Complete Guide to Agent-Driven Interfaces - DEV Community
Open-JSON-UI
MCP Apps - Bringing UI Capabilities To MCP Clients | Model Context Protocol Blog
Generative UI - Agent User Interaction Protocol
AG-UI: The Interface Protocol for Human-Agent Collaboration | by Jatin Garg | Medium
Reference

