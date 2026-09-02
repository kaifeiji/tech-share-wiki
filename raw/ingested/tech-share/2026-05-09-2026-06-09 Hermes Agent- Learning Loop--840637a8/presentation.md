# 2026-06-09 Hermes Agent: Learning Loop - Presentation Text

- Message ID: reply-chain-summary-1778321869394
- Author: Kai Shang
- Posted: 2026-05-09T10:17:49.394Z
- Source files: 1

## SharePoint: 20260609_KaiShang_Hermes-Agent-Learning-Loop.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/20260609_KaiShang_Hermes-Agent-Learning-Loop.pptx
- Local source: data\teams\files\20260609_KaiShang_Hermes-Agent-Learning-Loop.pptx

## Slide 1

Hermes Agent: Learning Loop
INTERNAL TECH TALK

## Slide 2

Agenda
01
Hermes Agent Overview
What it is, what it does
02
The Learning Loop
Memory, Sessions, Skills, External Providers
03
Case Study
Issue Assistant with Hermes + Obsidian

## Slide 3

Hermes Agent Capabilities
Hermes is engineered for versatility, offering a robust set of features to handle diverse tasks and environments.
Multiple Surfaces
Interact via CLI, TUI, or various messaging gateways.
Multiple Models
Supports OpenAI, Anthropic, OpenRouter, Nous Portal, and custom endpoints.
Tool Execution
Leverages terminal, files, browser, MCP, and advanced search functions.
Multiple Environments
Operates locally, in Docker, via SSH, Modal, and other distributed setups.
Profiles
Ensures isolated agent identities and state for distinct personas or projects.
Learning Loop
Incorporates dynamic memory, session tracking, skill acquisition, and external providers for continuous improvement.
Automation
Enables scheduled tasks via Cron, seamless gateway integrations, and background job processing.

## Slide 4

Learning Loop Overview
Execute task → Classify experience → Persist into layers → Enhance future context

## Slide 5

Experience Classification Layer: How Hermes Decides Where to Persist
Hermes uses a multi-faceted approach to determine what information to store and where, ensuring efficient and relevant learning.
SYSTEM PROMPT GUIDANCE
Guides the main agent on what information to save and what to discard during task execution, based on explicit instructions.
(
hermes
-agent/agent/
prompt_builder.py
)
TOOL SCHEMA
Defines and constrains the types of data written, ensuring that information is routed correctly through specific
memory
,
skill_manage
, and
session_search
tools.
BACKGROUND REVIEW
After responding to a user, the agent performs a background analysis to assess whether internal
memory
or
skills
need updating based on the recent interaction.
PROVIDER LIFECYCLE HOOKS
External memory providers asynchronously sync, extract, and prefetch data after each turn, ensuring up-to-date information without blocking the main task.
PROFILE SCOPE
Determines which specific agent identity or persona these persistent learning artifacts belong to, maintaining isolation and relevance for distinct contexts.
Classification is not a single point module, but a constraint collectively formed by Prompts, tools, background reviews, Provider lifecycle hooks, and Profile boundaries.

## Slide 6

Learning Artifacts
Artifact
What it stores
How it returns to context
Best for
Memory
Stable facts / user profile
Injected at session start
Preferences, project conventions, environment facts
Sessions
Conversation history
On-demand via
session_search
Prior discussions, task details
Skills
Reusable procedures
Loaded when relevant
SOPs, debugging workflows, project runbooks
External Provider
Semantic memory / user modeling
Prefetch or provider tools
Large-scale context, cross-session modeling
Memory stores facts. Sessions retrieve history. Skills store methods. Providers provide deep recall.

## Slide 7

Memory: MEMORY.md /
USER.md
MEMORY.md — 2,200 chars
Environment facts, project conventions, tool quirks
USER.md — 1,375 chars
Preferences, communication style, expectations
Both files enter the system prompt as a structured text block — not a hidden database.
How it appears in the system prompt
══════════════════════════════════════════════
MEMORY (your personal notes) [67% — 1,474/2,200 chars]
══════════════════════════════════════════════
User's project is a Rust web service using Axum + SQLx
§
This machine runs Ubuntu 22.04, has Docker installed
§
User prefers concise responses

## Slide 8

Memory Tool Behavior
Tool Actions
add
New entry
replace
Match by
old_text
remove
Match by
old_text
Write Rules
Save:
stable facts, preferences, env details
Skip:
task progress, PR IDs, temp TODOs
Full memory → agent must merge/replace before retry.

## Slide 9

Frozen Snapshot Pattern
Persist Writes
Build Frozen Snapshot
Read MEMORY
Session Starts
Writes are
durable immediately
, but the current session prompt does not refresh — keeps prefix cache stable, reduces cost and latency.

## Slide 10

Safety and Consistency
Pre-write Scan
Reject on Injection
Locked RMW Replace
On-load Scan → Block
Injection Scan
Pre-write and on-load
File Locking
Atomic replace, no corruption
Drift Detection
Rejects unparseable edits
Blocked Placeholders
Unsafe entries masked in prompt

## Slide 11

Session Search
Every conversation stored in
SQLite state.db
.
session_search
uses
FTS5
— returns actual messages,
no LLM summarization
.
Discovery
session_search(query=...)
Scroll
session_id + around_message_id
Browse
session_search()
— recent sessions

## Slide 12

Skills = Procedural Memory
Skills represent the agent's
procedural memory
– how to do things. Unlike factual memory, skills capture reusable methods, problem-solving strategies, and established workflows.
Triggering Skill Creation & Updates
Complex Task Completion
Successfully navigated 5+ tool calls, warranting a new skill.
Reusable Fix Path
Resolved a tricky error with a method applicable to future issues.
User Correction
Agent's approach, sequence, or format was directly corrected by the user.
Non-Trivial Workflow
A stable, repeatable sequence of actions has been discovered.
Outdated Skill
Identified an existing skill that is incomplete or incorrect.
Skill Package Structure
SKILL.md
references/
templates/
scripts/
Each skill is more than just a single markdown file; it's a package that can include detailed references, reusable templates, and executable scripts for robust, repeatable procedures.

## Slide 13

Curator: Background Skill Maintenance
Curator Safeguards and Principles
Agent-Created Only
Manages only skills developed by the agent, respecting pre-built components.
No Bundled Interference
Bundled or hub-installed skills remain untouched, ensuring stability.
Archive, Not Delete
Skills are archived, never permanently deleted, allowing for retrieval.
Pinned Skills are Sacred
User-pinned skills are explicitly excluded from any Curator actions.
Robust Recovery
Full backup and rollback capabilities are supported for all changes.

## Slide 14

External Memory Provider Lifecycle
Only one external provider can be active at a time.
It is an additive enhancement, not a replacement for internal memory.
Designed to be best-effort; failures should not block the main conversation flow.

## Slide 15

Profile: Isolation Boundary for Learning
Profile = Agent identity / long-term state boundary

## Slide 16

Case Feature Overview: What the Issue Assistant Does
Hermes + Obsidian transforms daily issue triage, prioritization, tracking, and experience capture into a closed loop.
Capability
Description
Module Routing
Routes issues by label to owned modules
Daily Todo
Generates up to 5 priority issues for daily tasks
Dependency Screening
Flags Chart issues as suspected dependencies, prompts user verification
Feedback Logging
Logs judgment correctness, issue completion, and reasons
Experience Capture
Extracts reusable dependency patterns from feedback

## Slide 17

Case Study: Issue Assistant with Hermes Agent + Obsidian
Hermes Agent
Executes tasks and learns from interactions
Obsidian
Stores structured issue state and reusable experience
Hermes Internal Memory
Obsidian Structure
MEMORY.md
Vault path, rules for triage, user-only issue scope, Chart dependency constraints
USER.md
User identity, work domain, long-term Devtopia issue assistant goal

## Slide 18

Hermes Internal Memory:
MEMORY.md
/
USER.md

## Slide 19

Obsidian System Rules

## Slide 20

Issue Assistant Hub-and-Loop Flow
Hermes is the hub. Memory/User provides long-term context. Obsidian stores rules, state, and experience. User feedback closes the loop.

## Slide 21

Output

## Slide 22

Dependency Memory

## Slide 23

Thank You
Q&A
Reference:
hermes-agent.nousresearch.com/docs

