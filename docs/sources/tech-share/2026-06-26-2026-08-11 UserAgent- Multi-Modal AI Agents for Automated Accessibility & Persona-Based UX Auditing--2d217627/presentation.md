# 2026-08-11 UserAgent: Multi-Modal AI Agents for Automated Accessibility & Persona-Based UX Auditing - Presentation Text

- Message ID: reply-chain-summary-1782463672240
- Author: Liujun Wang
- Posted: 2026-06-26T08:47:52.240Z
- Source files: 1

## SharePoint: tech-share-liujun-20260811.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/tech-share-liujun-20260811.pptx
- Local source: data\teams\files\tech-share-liujun-20260811.pptx

## Slide 1

Summary of work
– from March to July
Participating Survey123 Web 3.26 release (from start to end)
UX
design of tags for survey info; and submission apps logic and design
Resolving Survey123 supporting issues
Helping deploying feature enhancement
For example, the new default thumbnails for surveys – to align with Survey123 app’s new design.
I18N
Strings review
Work with translation team for string translation
Auto-testing
Researching Agent Skills on internal auto test workflow
Work with
BeyondSoft
company to start Survey123 Web test automation
C3:
Learning and developing Agent Skills
Agent AI help UX/UI design

## Slide 2

UserAgent:
Multi-Modal AI Agents for Automated Accessibility & Persona-Based UX Auditing
Liujun Wang, Aug 2026

## Slide 3

What are we talking about when we talk about
“Poor UX Design"?
https://www.cbdnews.com.au/council-to-overhaul-on-street-parking-simplify-confusing-signs/
If
we
designed
in
this
way:

## Slide 4

What are we talking about when we talk about
“Poor UX Design"?
https://ie.pinterest.com/fixingbaduxdesign/bad-ux-design/
If
we
designed
in
this
way:

## Slide 5

What are we talking about when we talk about
“Poor UX Design"?
26
high level A11y issues identified on Production build – most of them related to keyboard navigation and label (aria-label)
Slider question - Undesigned keyboard navigation
Real Issues:

## Slide 6

Hidden Pain Points
in Traditional Web Development and Delivery
A11y and UX Audits:
Costly When Addressed Too Late
R
ely heavily on manual review, making them costly and often resulting in a "fix-it-later" approach after issues have already been introduced.
Keyboard trap — Undesigned navigation (unable to use ArrowUp/ArrowDown)​
Long text strings – Leads to text overflow, compression, and overlapping UI elements
The Experience Trap:
D
epend on personal judgment
PEs often lack objective evaluation criteria and rely too heavily on personal intuition when making UX decisions.
Blindly pursuing flashy or overly minimal UI (e.g., no remove button – must use backspace to delete tags)​
Code-Design Drift:
Leads to Costly Rework
Code implementation gradually drifts away from the original design, making the manual recreation of design components highly time-consuming and labor-intensive.
After frontend refactors layout, designers must manually re-draw in Figma by inspecting the implemented webpage
Breakthrough Core:
Experience diagnosis happens too late, and unified standards are absent. We need AI to shift UX evaluation
"left"
into the development phase — letting code feed back into design.
​

## Slide 7

AI to the Rescue:
Sandbox Reconstruction and Multi-Persona Audit Gates
> EXEC_INIT: Shift UX Audits Fully Left in a Cloned Sandbox Environment_
Sandbox Setup
Low-cost cloning
of target web pages to build a secure, flexible local testing playground.
UI enhancement & feature exploration
: Quickly prototype new UI layouts and interaction patterns directly in a cloned DOM environment
Multi-Persona Audit
AI-simulated personas
Convert violations into realistic user pain points and A11y improvement guidance.
Prompt-driven scenarios:
Drive Playwright using natural-language user intent to reproduce real-world behaviors and extreme usage.
Automated Gate
Identify defects
& AI auto-patches
DOM & attributes to yield a solid PASS report
and realize A11y by Design.
> RUN_AGENT_MATRIX
[01] "Blind User" Persona -> LIMIT_DATA_INJECT
[02] "Elderly User" Persona -> DOM_DELAY_SCAN
[03] "Speed Keyboard" -> KEYBOARD_STREAM
STATUS: ACTIVE & MONITORING...
PASS

## Slide 8

Demo Section
Disclaimer:
The demo full focuses on the UI/UX design of tags feature in “Edit survey info” of Survey123 Web. All examples and demonstrations shown in this presentation are based on the previous production release and are not associated with any design or feature updates released on July 21.

## Slide 9

Demo Section
Sandbox Setup
Clone Version 1
Based on
survey123-webpage-clone
skill, an initial replica of the Edit Survey Info page was rapidly generated from the
source code
and
underlying page structure
.

## Slide 10

Demo Section
Sandbox Setup
Clone Version 2
Prompt-Driven
enhancement
:
Simply provide natural-language instructions and the agent automatically applies the necessary updates.
Targeted Patching:
The agent identifies the relevant DOM elements and patches the corresponding CSS/HTML.

## Slide 11

Demo Section
Sandbox Setup
UX-Design Version 1
Prompt-Driven UX Design:
By describing feature requirements in natural language, the agent can rapidly generate an interactive prototype directly within the sandbox environment.

## Slide 12

Demo Section
Sandbox Setup
UX-Design Version 2
Figma-Driven Design Refinement
Leveraging the
figma
-
ui
-refinement
skill, the agent automatically analyzes Figma nodes and extracts design assets, including custom icons, vector elements, and CSS variables (spacing, font sizes, border radii, and shadows).
These assets are seamlessly integrated into the local sandbox, enabling pixel-perfect design and efficient UX refinement.

## Slide 13

Demo Section
Sandbox Setup
UX-Design Version 3
Final Prompt-Based UX Refinement
Before AI auditing begins, fine-tuned through natural-language prompts. Combining the consistency of Figma-driven design with human UX insights, the agent produces a polished, design-compliant version that serves as the target environment for subsequent multi-persona AI audits.

## Slide 14

Demo Section
Sandbox Setup
UX-Design Version 3

## Slide 15

UserAgent
Multi-Persona Audit
& Automated Gate
UserAgent
is not a traditional static code scanner. It interacts with web pages like a real user, evaluates the experience against WCAG 2.2, and generates multi-persona UX and accessibility reports -
what is hard to use, what is inaccessible, how severe the issue is, and exactly which step it occurs.
⚙️ Technical Stack
Core Principles
🎭 Persona-Driven:
Simulates distinct user behaviors
(TECH_NOVICE, GEEK_USER, SCREEN_READER, LOW_VISION, IMPATIENT_USER).
👁️ Visual-First Mandate:
Real DOM rendering & interactive evidence. Code is only used to explain root causes.
📜 SKILL.md Structural & Behavioral Execution
01
Calibration
Metadata:
Defines the scope as an automated visual testing platform.
Inputs & Configuration:
Requires project-folder, feature, entry-html, and persona.
Persona Archetypes:
Configures unique input tempos, viewports, keyboard-only routes, and friction tolerance per persona.
02
Auditing
Workflow Depth:
Every persona executes multiple workflows (Happy, Edge/Unusual, Error Recovery Path).
WCAG 2.2 & Custom Component:
Deep-dive checks for complex UI: focus traps, navigation flow, contrast risks, and flexbox overflows.
03
Assembly
Agent Interactive Loop:
Emits
pending_decision.json
during live sessions; listens to
decision_response.json
for real-time dynamic pathing.
Multi-Persona Synthesis:
Generates heatmaps, drop-off analyses, and WCAG POUR (Perceivable, Operable, Understandable, Robust) scorecards.
Target & Persona Setup ➔ Playwright Walkthrough ➔ Multi-Persona Auditing & WCAG 2.2 POUR Evaluation ➔ Report Output
LIFECYCLE FLOW

## Slide 16

Demo Section
U
serAgent:
Multi-Persona Audit

## Slide 17

Audit-Driven Design Refinement
Agent Skill
Turn UX and accessibility audit findings into concrete, low-risk design improvements while preserving the product’s existing style and interaction patterns.
Issue-driven
Focuses on fixing real user-impact problems, not redesigning for redesign.
Style preserving
Keeps the established visual language and interaction conventions.
Text-safe
Does not introduce new user-facing context unless explicitly approved.
Implementation ready
Produces actionable, testable changes that can be shipped in the current codebase.
Persona aware
Improves consistency for persona users.
Key
characteristics
The 6-Step Refinement Flow
01 /
PARSE
& Rank Findings
Rank issues by severity, affected personas, journey steps, and usability/WCAG impact.
02 /
MAP
Findings to Fixes
Define user problem, UI root cause, proposed fix, and acceptance check for each issue.
03 /
PRESERVE
Product Language
Align fixes with current interaction behaviors, spacing rhythm, and accessibility rules.
04 /
VALIDATE
Against Design Source
Use design assets to confirm states and intent, or rely on codebase patterns.
05 /
IMPLEMENT
Minimal Risk Updates
Apply focused local updates, avoiding broad rewrites to preserve APIs and data.
06 /
VERIFY
Validate Outcomes
Re-test keyboard flow, screen reader semantics, and nearby visual regression risks.

## Slide 18

Demo Section
Audit-Driven Design Refinement
Keyboard

## Slide 19

From Sandbox to Production
“Two-Track” Implementation
Phase
Path A:
Major UI Changes → Back to Figma (Designer-in-the-Loop)
When:
complex UI updates or require a complete redesign.
Value:
Designers no longer start from scratch. Instead, they build on an AI-validated interaction prototype and finalize high-fidelity visuals.
Path B:
Minor UI Fixes & A11y Improvements → Direct-to-Dev Delivery
When:
Issues are implementation-focused and no complex UI redesign needed.
Value:
Developers can apply the UX design directly to production code. Significantly accelerates delivery, while preserving design intent and A11y compliance.

## Slide 20

The “Green Light“
Value & Business Impact
S
hift-Left
From Reactive Fixes
to Proactive Prevention
Shift-Left Auditing
Before: UX and A11
y
issues are often discovered during development, shortly before release, or even after users report them, making fixes costly and disruptive.
After: As soon as the sandbox is available, AI-driven adversarial auditing identifies issues early, enabling fixes within minutes rather than days.
Scalable WCAG Compliance
No longer rely exclusively on accessibility specialists to perform reviews after the design or implementation. Transform WCAG 2.2 requirements into automated, executable assertions, enabling consistent and scalable accessibility compliance across enterprise applications.
Evidence-Based & Pattern Standardization
Move beyond subjective discussions such as "I think this design feels wrong”. Use “
UserAgent
” and objective evidence, to drive data-backed UX and design improvements. Transform validated A11
y
patterns into reusable design-system standards and tokens, ensuring consistent A11y behavior across all similar components.

## Slide 21

The “Red Light“
Current Limitations
Sandbox R
eality
Gap
I
t
lack deeper context and complex code layers,
and
cannot fully replicate the complexity of a production ecosystem.
Impacts:
Some edge cases that only emerge in real-world business scenarios may remain hidden during sandbox validation.
AI Context & Domain Blind Spots
AI agents lack a deep understanding of product history, business context, and target user segments.
Impacts:
False Positives & False Negatives: AI cannot guarantee complete coverage of all UX and accessibility issues.
Unexpected Design Deviations: AI-generated fixes may comply with general WCAG guidelines while conflicting with established conventions, or product-specific interaction patterns.
Execution Overhead & Scalability Cost
Testing powered by Playwright, including rendering, screen reading, and multi-persona exploratory audits, requires significantly AI tokens and compute resources than traditional static analysis tools.
Impacts:
C
omprehensive
AI-driven audits introduce higher execution costs and may not be suitable for every code change
💡
Human-in-the-Loop: AI finds problems and proposes solutions; humans make the final design and implementation decisions.

## Slide 22

Summary
Efficiency:
Shift UX stress testing and accessibility validation fully left, enabling earlier issue detection and significantly reducing rework costs.
Standardization:
Capture proven accessibility patterns and transform them into company-wide component standards and design-system tokens.
Reliability:
Safeguard product experience through real evidence, including screen reader logs, focus-path assertions, and interaction validation results.
💡 Vision for Future UX

