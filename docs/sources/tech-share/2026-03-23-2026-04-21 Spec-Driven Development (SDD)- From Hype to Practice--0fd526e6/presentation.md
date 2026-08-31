# 2026-04-21 Spec-Driven Development (SDD)- From Hype to Practice - Presentation Text

- Message ID: reply-chain-summary-1774252221915
- Author: Nan Zhang
- Posted: 2026-03-23T07:50:21.915Z
- Source files: 1

## SharePoint: 20260421_NanZhang_Spec-Driven Development (SDD)- From Hype to Practice.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/20260421_NanZhang_Spec-Driven%20Development%20(SDD)-%20From%20Hype%20to%20Practice.pptx?d=wa70647bc952a453e8220fb32e255589a&csf=1&web=1&e=xjHMqB&isSPOFile=1&xsdata=MDV8MDJ8fDgyNTgzM2ZiZDE5ZjQ2MGU2YTVlMDhkZTlmNGZiZjYyfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzkxMjMzNjE5OTUzMjY1MjV8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDNSbFlXMXpMekU1T21RME9EVTFaRFExTURFMFpqUmtaRGxpTURVNE1Ea3hNV1V3Tm1JeE1USmpRSFJvY21WaFpDNXphM2x3WlM5amFHRnVibVZzY3k4eE9Ub3hObU5qT0dReU1qZGtOek0wTkRVM09URXlOV0kyTVRFM1ltUmhNV0kyWlVCMGFISmxZV1F1YzJ0NWNHVXZiV1Z6YzJGblpYTXZNVGMzTkRJMU1qSXlNVGt4TlE9PXxjMGZjYjQ4NGRlMDE0MDQzZTk3ODA4ZGU5ZjRmYmY2MXw1MjE0ZmZkYWZmMDQ0OWFlYjcyNzUxYjE4ZGFhNzJmYw%3D%3D&sdata=cmVhOXRzL29lQllKcEQzRmRnY0JwS29CNmkwd1VHTE9KdzB3OGFpRHFRcz0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\20260421_NanZhang_Spec-Driven Development (SDD)- From Hype to Practice.pdf

Spec-Driven Development
(SDD): From Hype to Practice
Nan Zhang 2026-04-21

-- 1 of 37 --

Outline
The Problem
What SDD solves & current
landscape
Superpowers
Deep dive into the hottest SDD
framework
Brownfield Challenges
Applying SDD in legacy codebases

-- 2 of 37 --

Where We Are Today
1 Dec 2025
Li Zhijun introduced SDD concepts & frameworks
2 Recent Weeks
Xiaodong shared Spec-kit usage in ExB development
3 Now
New frameworks exploding: Superpowers, GSD …

-- 3 of 37 --

What SDD Is Solving
Knowledge Misalignment
• Human AI: output doesn't meet expectations
• Undocumented knowledge dispersed across code,
conventions, and individuals
Energy Misallocation
• Underinvestment in upfront requirement clarification
• Intent left implicit rather than made explicit
• Result: correction loops replace forward progress
AI work time = human online time
Correcting more than executing

-- 4 of 37 --

Two Directions
Externalize tacit knowledge
• Code, docs & history
• Lower cognitive load
• Shared context for human & AI
Intent before execution
• Spec before code
• AI executes autonomously
• No mid-cycle interruptions
Knowledge Visibility Spec-Driven Development

-- 5 of 37 --

Define First.
Then Execute.
Write the Spec
Clarify requirements, intent, and constraints before a single line of code
Delegate to AI
Hand off a complete, unambiguous spec — AI executes autonomously
Reduce Back-and-Forth
Fewer mid-implementation conversations, higher quality output

-- 6 of 37 --

What SDD Really Is
SDD is NOT about writing documentation
It's about enabling AI to execute longer with fewer
interactions — and produce higher quality results.
The Mindset Shift
From: Conversational programming
— constant prompts, corrections, nudges
To: Delegated execution
— clear spec, autonomous AI, verified output

-- 7 of 37 --

The General SDD Flow
AI Parses Needs
Needs
Understand and
organize
requirements
Generate Specs
Specs
Create spec doc
Input
Requirements
User defines
needed features
Confirm
Execution
Human approves
the plan
Clarify
Requirements
Human reviews;
AI asks questions

-- 8 of 37 --

The Rapid Evolution of SDD Frameworks
Kiro
AWS-backed spec-first IDE agent
Spec-Kit
Modular spec toolkit for team workflows
OpenSpec
Rapidly evolving open standard
Superpowers
Currently the most popular — composable
engineering skills
GSD
A meta-prompting, context engineering
and spec-driven development system

-- 9 of 37 --

What Is Superpowers?
A complete software development methodology for your coding
agents, built on top of a set of composable skills and some initial
instructions.
• Test-Driven Development - Write tests first, always
• Systematic over ad-hoc - Process over guessing
• Complexity reduction - Simplicity as primary goal
• Evidence over claims - Verify before declaring success

-- 10 of 37 --

Superpowers: Workflow
Superpowers locks in professional team methodology — so AI works like a senior engineer.
Finish
Subagent Dev
Write Plan	Worktrees	Brainstorm
TDD cycle runs continuously throughout every stage — Red, Green, Refactor on every task.

-- 11 of 37 --

Superpowers: 9-Skill Full Workflow

-- 12 of 37 --

Workflow: Brainstorm
• Socratic inquiry — one question at a time
• Progressive design disclosure, staged presentation
• Scope only to what is necessary (YAGNI)
• You aren’t gonna need it(YAGNI)
• 2–3 alternatives before committing to a path
Output: a human-reviewed spec. No code until sign-off.

-- 13 of 37 --

Brainstorming Output (1/2)
Generated from .md spec files — AI-produced artifacts from the Brainstorm phase

-- 14 of 37 --

Brainstorming Output (2/2)
Generated from .md spec files — AI-produced artifacts from the Brainstorm phase

-- 15 of 37 --

Writing Plans: Surgical Precision
2–5 min per task
Micro-tasks that are atomic and verifiable
Exact file paths
No ambiguity — AI knows exactly what to
touch
Code snippets included
Context embedded directly in the plan
Clear verification steps
Each task defines its own done condition

-- 16 of 37 --

Writing Plans: Surgical Precision
Generated from .md spec files — AI-produced artifacts from the Writing-plans phase

-- 17 of 37 --

Writing Plans: Surgical Precision (cont.)

-- 18 of 37 --

Execute
Merge & Verify
TDD Loop
Sub-Agent
Execution
Create
Worktree

-- 19 of 37 --

TDD Cycle: The Core Loop
Every single task runs through this loop — no exceptions.
RED
Write a failing test first — define expected behavior
GREEN
Minimal implementation — just enough to pass the
test
REFACTOR
Clean up — keep it maintainable and readable

-- 20 of 37 --

Review & Merge
Phase 1: Spec Conformance
Does the implementation match
what was specified?
AI self-reviews against the original
spec.
Phase 2: Code Quality
Is the code clean, readable, and
maintainable?
Follows team conventions and best
practices.
Merge
All tests pass → human approves →
branch merged cleanly.

-- 21 of 37 --

Strengths of Superpowers
Strong Behavioral
Constraints
Execution is governed by
codified behavioral
constraints — ad-hoc
improvisation is
structurally excluded
Complete End-to-
End Process
End
Specification → Test →
Review pipeline that
faithfully replicates high-
performing team
engineering practice
Minimal, Clean Spec Structure
Deliberately minimal file structure underpinned by high-
leverage, opinionated conventions
All spec artifacts in one place
docs
│
├── superpowers/
│ │
│ ├── plans/
│ │ ├── 2026-03-14-feature a.md
│ │ ├── 2026-03-15-feature b.md
│ │
│ └── specs/
│ ├── 2026-03-14-feature a.md
│ └── 2026-03-15-feature b.md

-- 22 of 37 --

SDD Superpowers Meet Brownfield Reality
Greenfield Projects
Clean slate, no legacy constraints. SDD works well — AI
has full context, specs map cleanly to implementation.
Brownfield Reality
The vast majority of real projects have legacy code,
technical debt, and unwritten rules. This is where SDD
starts to crack.

-- 23 of 37 --

The Hard Truth About Legacy Systems
What real systems look like
Legacy Code
Undocumented, evolved over years
Technical Debt
Shortcuts that compound over time
Informal Conventions
Rules that live only in people's heads
In practice, when working on brownfield systems,
after dozens of rounds of AI iteration, the chance
of not breaking existing functionality can drop
below 25%.
The larger and messier the codebase, the faster AI loses its
grip on what it shouldn't touch.

-- 24 of 37 --

Where SDD Breaks Down
Context Loss
AI works with incomplete
understanding of the
codebase, leading to
wrong assumptions.
Hallucination
AI reinvents existing
utilities or generates code
that conflicts with existing
patterns.
Catastrophic Actions — In one real experiment, the AI deleted
an entire repository while preparing test scripts.

-- 25 of 37 --

Where SDD Breaks Down
Brainstorming PhaseContext usage spikes just
exploring the codebase
Planning PhaseContext nearly exhausted before any code is written

-- 26 of 37 --

Turning Code into AI-Readable Knowledge
Don't feed the entire repo at once — give AI only what it needs to know.
Option 1 — Pack with Repomix
• Pack selected modules into a single AI-friendly file.
Scope precisely, separate conversations by task.
Option 2 — Generate Module Architecture Doc
# ModuleName Architecture
## Scope
## Folder Structure & Responsibilities
## Key Classes
## Main Workflow
## Major Methods
## Issue Triage Quick Guide
## Maintenance Rules

-- 27 of 37 --

Can We Reverse-Engineer a Spec?
The attempt
Tell the AI to use an SDD framework and generate a spec
document from existing code. Sounds logical — but it
breaks down quickly. Reverse-engineered specs are hard to trust. A
spec that can't be verified is a liability, not an
asset.
Unverifiable output
How do you validate a spec
derived from code you don't
fully understand?
Massive effort, unclear ROI
Producing a large spec that's
hard to verify is expensive and
fragile.
Gap risk
The generated spec may miss
implicit behavior, edge cases, or
tribal knowledge.

-- 28 of 37 --

A Better Approach: Tests as Living Spec
Capture existing code behavior as test cases. This gives AI a verifiable
understanding of current behavior patterns.
Adopt incremental spec — not a big-bang
document, but a living record of intentional
changes.
1 Record behavior via tests
Tests serve as the executable spec
for what the code currently does.
2 Change spec incrementally
When SDD drives a change, tests
must be explicitly updated —
making intent visible.
3 Iterate, don't batch
Write change specs iteratively, not
as a one-time reverse-engineering
effort.

-- 29 of 37 --

The Incremental Spec Model
Create new specs for individual changes, and let those specs drive the project forward.
• High-change areas develop dense specs.
• Stable, untouched code needs no spec.

-- 30 of 37 --

Scoping SDD
Split the Change
One big change — AI gets confused,
output breaks down
Split it — Smaller scope, cleaner
output, easier review
If AI keeps failing on a block of logic, the
boundary is too wide — not the model.
Repo Scope ≠ SDD Scope
Most SDD frameworks assume full
repo coverage — that's not realistic
for brownfield systems.
Full repo SDD — Framework expects
complete spec coverage. Breaks down
on large legacy codebases.

-- 31 of 37 --

Human Review at Every Step — No Unattended Runs
The cost of catching errors late
1 Spec Stage
Cost: ~0 — Fix a line in a doc
2 Plan Stage
Cost: Low — Revise the approach
3 Tasks Stage
Cost: Medium — Rework task breakdown
4 Code Stage
Cost: High — Rewrite code, tests & integrations
The earlier you catch a problem, the cheaper it is to fix. Never let AI run end-to-end without checkpoints.
Spec
Review
Plan
Review
Tasks
Review
Code
Review

-- 32 of 37 --

Pitfall: Over-Engineering with
SDD
The trap
Not every change needs the full SDD pipeline. Applying spec → plan →
tasks → code to a trivial bug fix introduces friction without value.
SDD is a tool, not a religion. Use it where it adds clarity — skip
it where it adds ceremony.

-- 33 of 37 --

Which Tasks
Deserve SDD?
New Feature
Yes — full SDD pipeline
Architecture / Interface Change
Yes — spec is critical
Bug Fix / Performance
Depends on complexity
UI / Minor Adjustments
No — skip the overhead

-- 34 of 37 --

Should Specs Live in the Repo?
The debate
Against
Specs are one-time execution context.
For
Specs are a team asset — shared workflow
documentation. But only if the whole team uses the
same spec pipeline.

-- 35 of 37 --

Specs Are for Communication
Writing a spec is not about producing a document. It's about
reaching shared understanding — between humans, and between
humans and AI.
The spec process forces clarity before a single line of code is written.

-- 36 of 37 --

References
https://github.com/obra/superpowers
https://github.com/yamadashy/repomix
https://www.linkedin.com/pulse/spec-driven-development-brownfield-world-piyush-bhargava-wzone
https://www.infoq.com/articles/enterprise-spec-driven-development/

-- 37 of 37 --

