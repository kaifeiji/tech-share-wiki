# 2026-07-07 How I Built an App from Scratch with AI: My Journey and Lessons Learned - Presentation Text

- Message ID: reply-chain-summary-1780891727680
- Author: Jody Zheng Liu
- Posted: 2026-06-08T04:08:47.680Z
- Source files: 1

## SharePoint: 20260707_ZhengLiu_How-I-Built-an-App-from-Scratch-with-AI.pdf

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/20260707_ZhengLiu_How-I-Built-an-App-from-Scratch-with-AI.pdf
- Local source: data\teams\files\20260707_ZhengLiu_How-I-Built-an-App-from-Scratch-with-AI.pdf

How I Built an App from
Scratch with AI
My Journey and Lessons Learned — exploring AI-assisted development
across two very different projects
Zheng Liu | July 7, 2026

-- 1 of 11 --

Agenda
1
Motivation & Setup
Why I started this experiment and
the tools I used
2
Project 1 — FIFA 2026 App
Building with vague, exploratory
requirements
3
Project 2 — Onboarding App
Building with specific, well-defined
requirements
4
Side-by-Side Comparison
Time breakdown and key differences
between the two projects
5
Key Takeaways
What worked, what didn't, and the
planning principle
6
Tools & Next Steps
My setup, the meta-experiment, and
what's next

-- 2 of 11 --

Motivation & Setup
I wanted to test whether AI could build a functional app from the ground
up — even starting from zero. The goal: compare AI's real productivity
across vague vs. specific requirement scenarios.
Two AI coding agents working in parallel:
GitHub Copilot
GPT 5.4 Medium — used for
the FIFA App
Codex
GPT 5.4 Medium — used for
the Onboarding App
Chat Window
A "third brain" for technical questions and tool guidance

-- 3 of 11 --

PROJECT 1 — FIFA 2026
Exploratory Development: The FIFA 2026
App
A Vague-Requirement App
Riding the World Cup hype, I gave AI a simple prompt:
"Build a FIFA 2026 app using ArcGIS Maps SDK." No clear
spec — I followed its suggestions.
AI proposed directions and built the prototype fast
Figma screenshot guided the UI redesign
ArcGIS Maps SDK integration handled automatically
Under 10 iterations; minor bugs fixed in 1–2 rounds
Result: a working WebApp in ~45 minutes. Looks convincing — but limited real-world utility.

-- 4 of 11 --

PROJECT 2 — ONBOARDING APP
Precision Development: The Onboarding
App
A Specific-Requirement App
Goal: transform our company's Excel-based onboarding checklist into an interactive Web App — with internal
logic only we know.
3 days mentally mapping the full process before any AI chat
2 hours converting requirements into an AI-executable Plan
~15 min for initial code generation
3+ hours of iteration to match real workflow
Total hands-on time: ~5–6 hours. Total elapsed: ~4 days.

-- 5 of 11 --

Side-by-Side Comparison
Dimension 	FIFA App — Vague Requirements 	Onboarding App — Specific Requirements
Preparation 	~2 minutes 	~3 days (mental) + 2 hrs (Plan)
Coding 	~20 minutes 	Under 30 minutes
Review & Iteration 	~20 minutes 	~3 hours
Total Time 	~45 minutes 	~4 days (~5–6 hrs hands-on)
App Nature 	Exploratory / no prototype 	Spec-driven / structured
Tool Used 	GitHub Copilot (GPT 5.4 Medium) 	Codex (GPT 5.4 Medium)

-- 6 of 11 --

Key Takeaway 1: Planning
Beats Coding
In the AI era, deep understanding and planning are infinitely more
valuable. Write the Spec in natural language first, then let AI code. The
better your Plan, the less iteration you need — saving time, effort, and
tokens.
The Anti-Pattern
Jumping straight into coding without a Plan burns credits fast and
produces code you'll rewrite anyway.
The Winning Formula
Invest in the Plan phase. Use AI to structure requirements, define
data models, and clarify logic
before writing a single line of code.

-- 7 of 11 --

Key Takeaway 2: Effective vs. Ineffective AI
Collaboration
✅ What Works
Dump everything first — share all context, even messy,
and let AI structure the Plan
Use screenshots for UI — works well when
requirements are loose
Ask about next steps — use AI to clarify approach
before committing
❌ What Doesn't
Over-delegating judgment — business context and
trade-offs are yours to make
Letting AI over-engineer — I chased a complex
internet/intranet solution that didn't exist; a simple
assumption solved it
Vague UI refs for precise needs — specific requirements
demand specific design inputs

-- 8 of 11 --

My "Frictionless Recording" Setup
The Meta-Experiment: This Deck Itself
Feeding raw chat history directly into Gamma or Doubao
produced poor results. The fix: use AI to filter and structure
the notes into a clean Markdown script first — proving once
again that Planning beats Coding.
Better input structure = dramatically better AI
output. This presentation is its own case study.
Voice Input
AI voice-to-
text —
capture dev
flow hands-
free
Hardware
Ultra-
lightweight
and long
battery life for
daily work
Reuse
Cross-tool
comparing for
the same
input

-- 9 of 11 --

What's Next
Automate
Onboarding
Add automated account
provisioning to eliminate
manual application
steps
Build a Mobile App
Build a native mobile
app
Go Deeper with AI
Experiment with advanced prompting patterns and
explore different AI models
The experiment continues — every project teaches
something new about working with AI.
=The agents supply volume.
You supply taste, direction,
and the react-and-redirect
loop.<
— Matt Van Horn

-- 10 of 11 --

References:
Figma
FIFA 2022 (Community)
Created with Figma
Figma
Employee Onboarding (Community)
Created with Figma
Figma
Greatiffy SaaS website theme (Community)
Created with Figma
Thank
you!
Questions
?

-- 11 of 11 --

