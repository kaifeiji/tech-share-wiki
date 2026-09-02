# 2026-05-26 Auto Dev Agent: Build an AI-Powered Expense Tracker - Presentation Text

- Message ID: reply-chain-summary-1777211699226
- Author: Suming Sun
- Posted: 2026-04-26T13:54:59.226Z
- Source files: 1

## SharePoint: 20260526_SumingSun_Auto-Dev-Agent-Build-an-AI-powered-Expense-tracker.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/20260526_SumingSun_Auto-Dev-Agent-Build-an-AI-powered-Expense-tracker.pptx
- Local source: data\teams\files\20260526_SumingSun_Auto-Dev-Agent-Build-an-AI-powered-Expense-tracker.pptx

## Slide 1

Auto Dev Agent
Build an AI-Powered Expense Tracker
Suming Sun
2026.05.26
AI ENGINEERING
MVP DEMO

## Slide 2

Outline
AI Coding
Auto Dev Agent
Expense Tracker MVP + Demo
Summary
Others
Creating ExB widgets using coding agent - Xiaodong
How to use coding agent to fix issue - Qiuyi
Verify issues by AI descriptions - Qun

## Slide 3

1. AI Coding
User writes a prompt → LLM generates code → humans copy, run, debug, and fix it themselves
🔧
Fragmented output
LLMs generate isolated code snippets without full context
⚠️
Hallucinations and errors
Fabricated APIs, incorrect dependencies, and logic bugs are common
🔁
No iterative fixing
Cannot run tests autonomously and correct errors
📦
No delivery loop
Too many manual steps from code to deployment

## Slide 4

2. Auto Dev Agent
1
Receive Requirements
2
Agent Analyzes Tasks
3
Generate Code
4
Auto Run
5
Read Error Logs
6
Auto Fix
7
Run Again
8
Until Successful Delivery
Autonomous Planning
LLM breaks requirements into executable tasks
Tool Invocation
Autonomous coding, running, testing, and debugging
Continuous Iteration
Failures are automatically analyzed and fixed in a loop
Complete Delivery
Requirement input → runnable application

## Slide 5

2. Auto Dev Agent
Core Capability Comparison
Capability
Regular AI Coding
Auto Dev Agent
Code completion
✅
✅
Understand project structure
Partial
✅
Automatically run code
❌
✅
Debug
Manual
Agent automatic
Multi-round fixes
❌
✅
Tool Calling
Limited
Core capability
Long-task planning
Weak
Strong
Autonomous execution
❌
✅
The advantage of Auto Dev Agent is that it not only generates code, but also understands the project, calls tools, automatically runs, continuously fixes issues, and ultimately delivers the result.

## Slide 6

2. Auto Dev Agent
Maturity Assessment Criteria
Criteria
Description
Can understand the entire codebase
Not just single-file completion, but can understand dependencies across files
Can execute commands
Can run install, build, test, lint, and scripts
Can self-repair based on errors
After a run fails, it can read logs, locate the issue, and modify again
Can produce reviewable changes
Best delivered as a branch / diff / PR
Has permissions and sandbox mechanisms
Avoids accidental file deletion, key leakage, and dangerous commands
Can integrate with team workflows
GitHub, Jira, Slack, CI/CD, coding standards, documentation, etc.
Controllable, reversible, auditable
Enterprise adoption requires review, trace, and approve capabilities

## Slide 7

2. Auto Dev Agent
Mature Commercial Solutions (End-to-End Coding Agents)
Claude Code
Terminal / codebase-level agent, good at reading large codebases, editing multiple files, running commands, and assisting refactoring
OpenAI Codex / Codex App
Cloud software engineering agent that can handle multiple tasks in parallel, write code, debug, test, and generate PRs
GitHub Copilot Coding Agent
You can assign a GitHub Issue directly to Copilot, which works in the background through GitHub Actions and submits a PR
Devin
Independently understands tasks, browses the codebase, executes shell commands, debugs, and submits results; aimed at engineering teams and multi-repo projects
Cursor Agent / Cursor Cloud Agent
AI-native IDE with Agent mode, codebase understanding, automatic modifications, and multi-file editing

## Slide 8

2. Auto Dev Agent
Mature open-source / self-hosted solutions
1
OpenHands (formerly OpenDevin)
Open source, model-agnostic, capable of executing real engineering tasks, supports local/cloud, Web UI, CLI, SDK
2
SWE-agent / mini-SWE-agent
Designed for automatically fixing bugs from GitHub issues, simple structure, suitable for research and demos
3
Cline / Roo Code / Continue, etc.
Agent plugins inside VS Code that can read and write files and execute commands

## Slide 9

3. Expense Tracker MVP
Workflow
AI Product Spec
Requirements input + coding constraints
AI Coding Agent
Task planning
Phased development
Automatic execution
Core Features
Income and expense categories
Add expense records
Income/expense records
Set style
Light and dark mode

## Slide 10

3. Expense Tracker MVP
Capability assessment: Requirements analysis → Task decomposition → Code implementation → Run validation → Error fixing → State logging → Next stage
Capability
Currently available?
Automatically read requirements
Basically yes, summarized into an MD file
Automatically plan tasks and define priorities
Yes, depends on the original MD + LLM
Componentization
and engineering structure constraints
Yes, coding rules have been added and dependencies are clearly defined
Automatically generate/modify code
Yes, Codex can do it
Automatically install dependencies
Depends on the tool environment
Automatically run the project
Requires shell / dev server integration
Automatically detect errors
Requires runtime and log analysis
Automatically fix errors
Requires an error feedback loop
Automatically execute tests
Requires test commands and test cases
Automatically submit stage results
Requires Git rules, skills can handle it
Automatically generate QA / TODO
Requires planning and logging constraints

## Slide 11

3. Expense Tracker MVP
product_spec.md
+ auto-dev-log.md

## Slide 12

3. Expense Tracker MVP
product_spec.md

## Slide 13

3. Expense Tracker MVP

## Slide 14

3. Expense Tracker MVP
status files

## Slide 15

3. Expense Tracker MVP
analysis → coding →
install dependencies
→ (
automatic
) run → error analysis → auto-fix → test → record results
Install dependencies
lint, type, test
playwright/test (ui)
lucide-react
Authorization
~/.codex/default.rules
prefix_rule(pattern=["pnpm", "e2e"], decision="allow")
prefix_rule(pattern=["pnpm", "dev"], decision="allow")
prefix_rule(pattern=["lsof", "-ti"], decision="allow")

## Slide 16

3. Expense Tracker MVP
MD file pre-evaluation
Demo

## Slide 17

4. Summary
Major Challenges Still Remaining with Mature Solutions
Long-chain tasks are still unstable
The longer the task, the easier it is to drift from the goal or introduce side effects
Requirements still need human review
Ambiguous requirements, product tradeoffs, and architecture boundaries still require human judgment
Large codebases create high context costs
Multiple repos, multiple services, and historical constraints reduce success rates
Test coverage determines the ceiling
Without tests, an Agent can easily "seem fixed" while actually introducing bugs
Permission and security issues
Shell, network, secrets, and production resource access must be restricted
Code quality is still inconsistent
Runnable does not mean maintainable; code review is still needed
Enterprise adoption depends on process changes
Agents must be integrated into Issue, CI, PR, permissions, and audit systems

## Slide 18

5. Summary
AI helps me write code   →   I hand the task to AI, and it reads the code, edits the code, runs tests, fixes errors, and submits a PR in an isolated environment, completing the delivery
Best-suited scenarios:
✓ Clearly scoped bug fixes
✓ Feature iterations with complete test coverage
✓ Tasks with low codebase comprehension cost
✓ Changes that can be verified and rolled back quickly
✓ Highly repetitive engineering tasks (such as dependency upgrades and code migrations)
Scenarios that still require engineer leadership:
✗ Complex architecture design and refactoring
✗ Ambiguous or multi-meaning requirements
✗ High-risk changes across multiple systems
✗ Feature design that requires deep product understanding
✗ Decisions related to security, performance, and compliance

## Slide 19

References
App – Codex | OpenAI Developers
About GitHub Copilot cloud agent - GitHub Docs
Devin
The best way to code with AI
GitHub - OpenHands/OpenHands:
🙌
OpenHands: AI-Driven Development
OpenHands | The Open Platform for Cloud Coding Agents
GitHub - SWE-agent/SWE-agent: SWE-agent takes a GitHub issue and tries to automatically fix it, using your LM of choice. It can also be employed for offensive cybersecurity or competitive coding chall
GitHub - OpenHands/OpenHands:
🙌
OpenHands: AI-Driven Development
SWE-bench Leaderboards
SWE-Bench Pro (Public Dataset)
AI Coding Agent Benchmarks & Leaderboard | Artificial Analysis

## Slide 20

Q&A

## Slide 21

Thanks
Suming Sun

