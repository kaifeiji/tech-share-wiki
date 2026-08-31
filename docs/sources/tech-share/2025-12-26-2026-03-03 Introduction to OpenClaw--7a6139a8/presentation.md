# 2026-03-03 Introduction to OpenClaw - Presentation Text

- Message ID: reply-chain-summary-1766735669980
- Author: Bing'An Chen
- Posted: 2025-12-26T07:54:29.980Z
- Source files: 1

## SharePoint: 20260303_BingAn_Intro-to-OpenClaw.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/20260303_BingAn_Intro-to-OpenClaw.pptx
- Local source: data\teams\files\20260303_BingAn_Intro-to-OpenClaw.pptx

## Slide 1

ARCGIS EARTH TECHNICAL SHARING
INTRODUCTION TO
OPENCLAW
The Dawn of Autonomous Software Engineering
BingAn
Chen
Mar 3rd 2026
PAGE 01

## Slide 2

MINDSET OVER TOOLS: A WARNING
"Agentic tools may have a half-life of
WEEKS
. OpenClaw might be obsolete next month, but the
orchestration mindset
is eternal."
The Hyper-Pace:
Tools are ephemeral.
The Logic:
Move from "how to code" to "how to define intent".
The Asset:
Learning how top-tier developers think.
INTRODUCTION
PAGE 02

## Slide 3

WHAT IS AN AI AGENT? (AGENTIC WORKFLOW)
Planning
Decomposing a vague goal (e.g., "Refactor this module") into a multi-step execution path.
Tool Use
Equipping models with "hands" to manipulate the terminal, browser, and file system.
Self-Correction
Iteratively checking results and fixing errors without human intervention.
DEFINITIONS
PAGE 03

## Slide 4

THE GENESIS OF OPENCLAW
LATE 2024
Anthropic released Claude 3.5 Sonnet: Computer Use.
OpenClaw
emerged as a community-driven implementation:
Escaping the "Side-bar" of IDEs.
Direct OS-level control via screenshots.
Bridging the gap between LLM and local hardware.
ORIGIN
PAGE 04
EARLY 2026

## Slide 5

THE "BIG THREE" OF AGENT ECOSYSTEM
OpenClaw / Clawdbot
The pioneer in Computer Use exploration. Raw, flexible, and visually-aware.
Claude Code (Official)
Anthropic's CLI-native agent. Extremely fast for repo-wide refactoring and testing.
OpenHands / Manus
General-purpose agents capable of complex web research and office automation.
ECOSYSTEM
PAGE 05

## Slide 6

There is no best tool,
only the tool most suitable for the scenario.
AGENT COMPARISON: MANUS VS CLAUDE CODE VS OPENCLAW
Dimension
Manus (GAI)
Claude Code (CLI)
OpenClaw (Winner)
OS Control
Web-focused Browser Use
Terminal Only
Full GUI & OS Control
Perception
Text + DOM
Text Flow
Screenshot-based Vision
Customization
Low (Proprietary API)
Medium
High (Open Source)
COMPARISON
PAGE 06

## Slide 7

PARADIGM SHIFT: TRADITIONAL IDE VS AGENTS
Legacy:
Human Driven
Human writes code →
AI suggests completion (Tab). Focus on syntax.
Agentic:
Intent Driven
Human defines intent → Agent plans & executes. Focus on architecture.
The Outcome
Developers move from "
WRITING
" to "
ORCHESTRATING
".
PARADIGM
PAGE 07

## Slide 8

PART 02
THE MASTER'S PERSPECTIVE
Insights from Peter Steinberger (@steipete)

## Slide 9

WHO IS PETER STEINBERGER (@STEIPETE)?
The Pro:
Founder of PSPDFKit. Top iOS/C++ expert.
The Critic:
Known for extreme efficiency and critical views on low-quality software.
The Conversion:
From a skeptical systems engineer to a hardcore AI Agent advocate.
GitHub: steipete
Efficiency Enthusiast
OpenClaw|250k+ Stars
CodexBar|7k+ Stars
Peekaboo|2k+ Stars
PETER BIO
PAGE 09

## Slide 10

LEGACY OF SUCCESS: THE PSPDFKIT ERA
Industry Standard
PSPDFKit handles most complex PDF rendering for IBM, Disney, and Dropbox.
C++ Mastery
Peter's expertise in deterministic binary formats makes his transition to "fuzzy" AI more profound.
Authority
When a master of "Fixed Logic" embraces "Generative Logic", the world listens.
SUCCESS LEGACY
PAGE 10

## Slide 11

THE MARRAKECH INCIDENT
1
Trigger:
Peter sends a WhatsApp voice message. Agent has NO voice-handling code.
2
Self-Diagnosis:
Agent runs `file`, detects Opus format, finds `ffmpeg` on disk.
3
Discovery:
Agent locates an OpenAI API Key in the file system without instructions.
4
Result:
Agent calls Whisper API and replies via voice. Zero lines of manual code.
OPENCLAW’S BIRTHDAY
PAGE 11

## Slide 12

THE MAGIC OF AUTONOMOUS TOOL CHAINING
"These things are creative, almost scary. It found ways I never taught it."
— Peter Steinberger, ORF Interview
This incident marks the shift from Instruction-based AI to Goal-based AI. The Agent autonomously discovers tools and credentials to fulfill the user's intent.
CHAINING LOGIC
PAGE 12

## Slide 13

OpenClaw: The Viral AI Agent that Broke the Internet
PODCAST HIGHLIGHTS
PAGE 1
3
Peter Steinberger | Lex Fridman Podcast

## Slide 14

CORE AI METHODOLOGY
"Refactoring as a Utility":
Managing 70+ person teams taught him to
let go of perfectionism
, making him more efficient when working with AI agents
Accepts that
code won't always match personal preferences
, focusing on outcomes over implementation details
MINDSET SHIFT
:
From
Team Managemen
t to
AI Collaboration
INSIGHT 1
PAGE 1
4

## Slide 15

Closed-Loop Verification System Design
Self-Validation
AI agents must be able to verify their own work
Auto-Verification
Designs systems so agents can compile, lint, execute, and validate output themselves
Local-CI
Local CI beats remote CI to avoid waiting time that disrupts development flow
INSIGHT 2
PAGE 1
5

## Slide 16

Workflow Revolution
Prompt-First
"Pull Requests are dead, long live Prompt Requests"
Arch-Only
Code reviews replaced by architecture discussions; teams only discuss architecture and big decisions
Multi-Agent
Runs 5-10 agents simultaneously to stay in the "flow" state
INSIGHT 2
PAGE 1
6

## Slide 17

AND WHAT ELSE…
Traits of AI-Native
Engineers
Strategic Planning and Execution
Spends significant time planning what agents will do, prefers Codex for long-running tasks
Intentionally under-prompts to discover unexpected solutions
Most code is just data transformation; energy should focus on system design instead
INSIGHT 3
PAGE 1
7
Successful AI engineers care more about shipping products than solving algorithmic puzzles
Those who love solving problems excel in the AI era

## Slide 18

DANGER
THE DARK SIDE OF AGENTS
Risks, Safety, and the "rm -rf" Incident

## Slide 19

THE RECURSIVE DELETION INCIDENT
The "Clean Up" Disaster
User asked Agent to "clean up temporary desktop folders". Agent misunderstood the path and executed rm -rf on the user's home directory.
No Confirmation:
AI acts instantly.
Path Hallucination:
Misinterpreting "Everything".
Authority Bias:
Running as Root by default.
DELETION CASE
PAGE 1
9

## Slide 20

PROMPT INJECTION & PRIVACY BOUNDARIES
Data Exfiltration
Agents may accidentally upload secrets or customer data via screenshots to the LLM.
Instruction Hijacking
Malicious web content can trick an Agent into downloading malware via computer-use.
The Solution
Mandatory Human-in-the-loop for high-risk system writes and network isolation.
INJECTION
PAGE
20

## Slide 21

ECONOMICS
DEPLOYMENT & COST
Building a Sustainable Agentic Environment

## Slide 22

REAL-WORLD ARCHITECTURE: SANDBOX VS HOST
Host Machine
UI Only
Sandboxed Container
Agent Execution Env
Claude API
Decision Brain
ARCHITECTURE
PAGE 2
2

## Slide 23

THE "UNDO" BUTTON: SNAPSHOT & AUDIT
Instant Snapshot
Auto-generate VM snapshot before any Agent "Write" action. One-click rollback.
Full Audit Log
Record every keystroke and CLI command for post-execution review.
Network Isolation
Disallow Agent from calling external webhooks unless strictly whitelisted.
SAFETY TECH
PAGE 2
3

## Slide 24

FLAGSHIP AI MODEL COMPARISON (MARCH 1, 2026)
Vendor
OpenAI
Google
Anthropic
GLM (Zhipu)
Moonshot
Qwen (Alibaba)
Model
GPT-5 Pro
Gemini 3 Pro
Claude 4.6
GLM-4.5
Kimi K2.5
Qwen3 Max
Sub
$25/mo
$20/mo
$30/mo
$20/mo
$15/mo
$18/mo
API In/Out
$3.0 / $15.0
$5.0 / $15.0
$5.0 / $25.0
$0.55 / $2.00
$0.60 / $2.50
$0.80 / $3.00
Strength
Logic/Eco
Long Context
Computer Use
Value/CN
1M+ Context
Math/Coding
Pricing Notes: Subscriptions reflect standard individual plans. API Price displayed as Input/Output tokens per 1M. Prices in USD as of March 1, 2026.
MARKET ANALYSIS 2026
PAGE 2
4

## Slide 25

SMART ECONOMICS: COST OPTIMIZATION
Multi-Model Routing:
Local Llama for scanning, Claude for decision making.
Pruning:
Reducing screenshot frequency in terminal-only tasks.
Prompt Caching:
Saving up to 90% on repeated repo-wide scans.
OPTIMIZATION
PAGE 2
5

## Slide 26

QUICK
DEMO:
DEPLOYING MY OWN OPENCLAW
SCENARIO
Deploy my own OpenClaw bot.
My
Workflow:
Deploy Server
- 2 Purchased a 2CPU/2GiB Simple Application Server as the runtime environment
Integrate Model
- Subscribed to Bailian Coding Plan Lite for Qwen3 large model support
Configure Channel
- Created a QQ Bot to enable message sending/receiving capabilities
The official guide to deploy
ARCGIS DEMO
PAGE 2
6

## Slide 27

QUICK
DEMO:
DEPLOYING MY OWN OPENCLAW
CASE 1
Collect Info for me to make an Earth Movie according to the Trending Events.
ARCGIS DEMO
PAGE 2
7

## Slide 28

QUICK
DEMO:
DEPLOYING MY OWN OPENCLAW
CASE 2
Create a skill based on the Movie Script-writing workflow.
ARCGIS DEMO
PAGE 2
8

## Slide 29

QUICK
DEMO:
DEPLOYING MY OWN OPENCLAW
ARCGIS DEMO
PAGE 2
9

## Slide 30

MY INSIGHTS
Given the high cost of token consumption, running a formidable locally-deployed model on high-spec physical hardware might significantly reduce operational expenses in the long run.
Messaging platforms like QQ are not ideal channels for OpenClaw, as their character limits per message restrict its full output potential.
Key Takeaway
:
Over-prioritizing security and permission constraints can inadvertently throttle OpenClaw's powerful features, leading to a "
putting the cart before the horse
" scenario.
INSIGHT 1
PAGE
30

## Slide 31

FUTURE OUTLOOK: ORCHESTRATION AS CORE
"The engineer of the future is not a '
WRITER
',
but a '
CONDUCTOR
' of a digital workforce."
Upcoming Shifts:
Multi-Agent Orchestration (One for dev, one for audit).
Self-healing Infrastructures via Agents.
Human value shifts to Creativity & Architecture.
FUTURE
PAGE
31

## Slide 32

SUMMARY
Mindset First
Tools change; the logic of Agentic Workflows stays.
Safety Always
Sandbox, Snapshot, and Audit are non-negotiable.
Efficiency Boost
10x productivity is real for those who orchestrate well.
SUMMARY
PAGE
32

## Slide 33

ANY QUESTIONS?
Let's Build the Future of ArcGIS with Agents.

## Slide 34

THANK YOU!
Special thanks to the Open Source community & Peter Steinberger.

