# 2026-03-24 Claude Code is shifting developers from code writers to agent orchestrators - Presentation Text

- Message ID: reply-chain-summary-1769586882501
- Author: Yixin Huo
- Posted: 2026-01-28T07:54:42.501Z
- Source files: 1

## SharePoint: Code-writers-to-agent-orchestrators.pdf

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/Code-writers-to-agent-orchestrators.pdf
- Local source: data\teams\files\Code-writers-to-agent-orchestrators.pdf

Code writers to agent
orchestrators
From "someone who writes code" ³ to "someone who directs Agents"
TECH SHARE
Yixin Huo

-- 1 of 18 --

The Core Shift in One Line
AI isn't just making coding faster. It's changing the most fundamental way developers work.
Before
Humans execute, tools assist
Learn technologies & APIs
Read documentation
Write code manually
Solve logic step by step
Now
Agents execute, humans orchestrate
Define the problem
Provide structured context
Delegate execution to agents
Review, validate, and decide
Developer value is shifting from implementing code ³ to defining problems, organizing context, and making key decisions.

-- 2 of 18 --

Outline
1 Development Enters Parallel Mode
2 Knowledge is Being Redefined

-- 3 of 18 --

PART 1
Development Enters Parallel
Mode
Human × Agent parallel development is becoming the new normal.

-- 4 of 18 --

WHAT AGENTS HANDLE NOW
What My Agents Handle Now
Many execution-heavy tasks that used to require a human can now be handed off:
What Agents Execute
Analyze & Fix issues
Agents triage and attempt resolution without waiting for you.
Auto comment and enrich PRs
Full PR descriptions, context, and change analysis 4 written
automatically.
Auto regression analysis
Systematic comparisons across large codebases done in
seconds.
Auto generate knowledge chip and docs
Summaries, explanations, and change analysis surfaced
automatically.
What Humans Decide
Provide context
The critical input that guides the work.
Set constraints & boundaries
Define scope, standards, and what not to change.
Review & validate outputs
Catch issues and confirm the results are usable.
Make judgment calls
Choose the right tradeoffs when the answer isn9t obvious.
The bottleneck is no longer execution 4 it's context and judgment.

-- 5 of 18 --

Demo: Programming Agent Flow
Issue-radar Skill
Identify and track
relevant project tasks
and dependencies.
Context Skill
Understand the
codebase and its
surrounding
environment.
Issue-to-PR Skill
Automate branching,
merging, and
versioning workflows.
Human in the
Loop
Incorporate user
feedback and manual
review processes.

-- 6 of 18 --

issue-radar Skill
name: issue-radar
description: Use when the user wants to check their GitHub work status, triage issues, see what needs attention, find issues with
clear fixes, know what to work on next, or check PRs needing review. Triggers on "check my work", "what should I work on", "triage
issues", "work radar", or any request to see a prioritized GitHub work overview. Also triggers on annotation commands like "ignore
#N", "priority #N", "clear #N".
issue-radar
Personal GitHub work assistant. Produces a prioritized work view filtered by your local state.
Two modes 4 read the user's input first:
If the input is ONLY an annotation command (ignore #N, priority #N, clear #N) ³ go directly to Step 7. Do not fetch GitHub data,
do not produce a work view.
Otherwise ³ run the full scan (Steps 136).
Cache File
~/.work-radar.json 4 your personal judgments, never pushed to GitHub.
{
"last_run": "2026-03-19T10:00:00Z",
"items": {
"issue-123": { "action": "dismiss", "updated_at": "2026-03-19T09:00:00Z" },
"issue-789": { "action": "priority", "level": "high", "updated_at": "2026-03-19T09:00:00Z" }
}
}
Keys use format issue-<number> or pr-<number>. If the file doesn't exist, treat it as empty and create it on first write.
Note: The first time you write to ~/.work-radar.json, the user will be prompted to approve the write. This is expected 4 let them
know if they see a permissions prompt.
Step 1: Load local state
Read ~/.work-radar.json. Extract the set of dismissed IDs and priority IDs.
Step 2: Get current user
gh api user --jq .login
Store as $ME.
Step 3: Fetch GitHub data in parallel
# Assigned open issues
gh issue list --assignee @me --state open --limit 100 --json number,title,url
# PRs requesting your review
gh pr list --search "review-requested:@me" --state open --limit 50 --json number,title,url,author
Then fetch full details for each issue in parallel:
gh issue view <number> --comments --json number,title,body,comments,url,labels
Step 4: Filter dismissed items
Remove any issue/PR whose ID appears in cache with "action": "dismiss". Do not show them. Do not mention them.
Step 5: Analyze remaining issues
Clear fix 4 the goal is to surface issues where someone can start coding immediately, without needing to investigate further.
True when ANY of these hold:
A specific PR, patch, or commit is referenced that directly addresses the issue
Step-by-step instructions to fix the problem are provided (by anyone in the thread)
Root cause is identified AND a concrete solution path is described (e.g. "the bug is in auth.ts:42, fix by checking for null before
calling getToken()")
The issue body itself describes a precise, self-contained change (e.g. "support both https://example.com and
https://example.com/sharing/rest 4 normalize by stripping the suffix on load")
False when:
Still being investigated or waiting for reproduction steps
Only vague suggestions like "maybe try X" or "could be related to Y"
Disagreement about the right approach
Root cause unknown
Be strict: if uncertain, lean false.
Needs your reply 4 true when: has comments, most recent comment is NOT from $ME, AND either it @mentions $ME or $ME has
previously commented.
Light context 4 for each issue, derive one short phrase: which module/area it touches + who is currently driving it (last commenter
or assignee). Max ~60 chars.
Step 6: Output
Today's Focus
Select up to 3 items ranked by:
Manually marked priority: high in cache	1.
Has a clear fix AND needs your reply	2.
Has a clear fix	3.
Needs your reply	4.

Today's Focus
#123 4 Fix login timeout (marked high priority by you)
#456 4 Clear fix available, changes concentrated in auth module
If nothing qualifies: omit this section entirely.
Section 1 4 Issues with a clear fix
Processed N assigned issues. (only if N > 20)
# Description Context Link
#123 One-line distillation (~80
chars max)
module + who #123
If none: > No assigned issues currently have a clear fix solution identified.
Section 2 4 Issues needing your reply
# Description Waiting on you Link
#456 Brief topic @username #456
If none: > No assigned issues are currently waiting on your reply.
Section 3 4 PRs needing your review
# Description Author Link
#789 What the PR is about @author #789
If none: > No PRs are currently requesting your review.
Annotation prompt (always shown at bottom)
T
Annotation commands:
ignore #123 ³ dismiss, won't appear again
priority #456 ³ pin to Today's Focus
clear #789 ³ remove local annotation
Step 7: Handle annotation commands
Only enter this step if the user's input is solely an annotation command 4 no full scan.
Read ~/.work-radar.json, apply the change, write it back, then reply with a single confirmation line. Do not fetch any GitHub data.
User input Action
ignore #N / dismiss #N Write issue-N: { action: dismiss, updated_at: <now> }
priority #N / high #N Write issue-N: { action: priority, level: high, updated_at:
<now> }
clear #N Delete issue-N cache entry
Also update last_run timestamp on every full scan (not on annotation-only updates).
Confirmation line format:
7 #123 marked as ignored 4 won't appear in future work-radar runs.
7 #456 pinned to Today's Focus.
7 #789 annotation cleared.
Notes
Fetch all issue details in parallel before analyzing
Analysis happens after ALL data is fetched 4 no incremental output mid-analysis
Keep output tables tight 4 no explanatory prose between sections
If loop is running (/loop Xm /work-radar), the annotation prompt still appears each run

-- 7 of 18 --

issue-to-pr Skill
name: auto-fix
description: Fix a GitHub issue by number following the full AI fix workflow. Use this skill whenever the user says "fix #NNN".
Auto-Fix Workflow
End-to-end process for resolving a project issue. Follow each phase in order.
CRITICAL: Never trigger issue state changes
In commit messages, PR titles, and PR bodies 4 never use any keyword that GitHub interprets as closing an issue:
close, closes, closed, fix, fixes, fixed, resolve, resolves, resolved
These keywords (with or without #) cause GitHub to automatically close the issue when the PR merges, which is not desired here.
Use neutral language instead:
Correct: Related to #554, See #554, Addresses #554
Wrong: Fixes #554, Closes #554, Resolves #554
This rule applies everywhere: commit subject, commit body, PR title, PR body.
Phase 1 4 Read the issue
gh issue view <NUMBER> --json number,title,body,labels,assignees,state
Understand:
What is broken or requested?
Repro steps, expected vs. actual behavior, design references?
Labels indicating the type (bug / enhancement / etc.)?
If the issue is already closed, surface that to the user before continuing.
Phase 2 4 Query the codebase and knowledge doc for context
Use the query skill (invoke Skill tool with skill: "query") to look up relevant context before touching any code. Good questions to ask:
Where in the codebase does the described behavior live?
Are there related types, APIs, or components mentioned in the issue?
Is there prior art 4 similar fixes, adjacent utilities, shared types?
Run multiple queries if the issue touches multiple areas. Arrive at Phase 3 with a clear mental model of what needs changing and
why.
Phase 3 4 Create a branch ( using worktrees)
Determine the branch type from the issue labels or body:
Bug / error / regression ³ ai/fix/<short-slug>
New feature / enhancement ³ ai/feat/<short-slug>
The slug should be 234 lower-case words derived from the issue title, joined by hyphens.
git fetch origin develop
git checkout -b ai/fix/<slug> origin/develop # or ai/feat/<slug>
Phase 4 4 Implement the fix
Keep changes focused on what the issue describes. Do not refactor surrounding code unless directly required. Follow repo
conventions (types from @agent-builder/shared, lower-case commit subjects, etc.).
If the fix is large or touches multiple packages, describe the scope to the user after Phase 2 and let them confirm before proceeding.
Phase 5 4 Commit
Use the commit skill (invoke Skill tool with skill: "commit") to stage and commit all changes with a proper conventional commit
message.
Remind the commit skill: no closing keywords (fix, close, resolve, etc.) anywhere in the commit message 4 neither in the subject nor
the body.
Phase 6 4 Push and open a PR
Use the create-pr skill (invoke Skill tool with skill: "create-pr") to push the branch and open the PR.
Remind the create-pr skill:
No issue-closing keywords (fix, close, resolve, etc.) anywhere in the PR title or body 4 use Related to #NUMBER instead.
All PR content must be in English.

-- 8 of 18 --

Personal Tooling: Now Nearly Zero-Cost
Before Agents
We knew internal tools were valuable 4 but building them was
expensive. Most ideas stayed as "do it when I have time."
High development cost
Ideas stuck in backlog
Only critical tools got built
After Agents
Tools are now build-on-demand. A small idea can be validated
immediately.
work-radar: Hourly scan of issues/PRs/comments ³
surfaces only what needs your judgment
knowledge auto: Collects scattered notes, chat logs, and
PRs into queryable, reusable context
The new question isn't
"Is there an existing tool?" 4 it's "Should I just build one right now?"

-- 9 of 18 --

Information Density is Exploding
With Agents in the loop, process information gets richer than ever.
Agents are good at externalizing their reasoning, the process itself becomes much more visible and detailed than before.
More transparent · More traceable · More information-dense
During the fixing process, agents leave behind richer artifacts
³ detailed plans, reasoning steps, and execution traces
Agent-assisted commits provide more precise change summaries
³ better capture of what changed and why
Agents can continuously analyze the entire repo
³ compare across all regression scenarios without fatigue
So the critical question shifts from:
"Is the documentation formal enough?" To: "Can this raw context actually be used by an Agent?"

-- 10 of 18 --

Tips
Be sure to try pure Agent mode for a period of time, especially on tasks you're already very familiar with.
What context Agents are missing
Where Agents tend to misjudge
Which information is most critical to success
Which processes are worth productizing
Try to use voice input (Handy / Typeless)
Focus on building the right context 4 and let the agent handle execution.

-- 11 of 18 --

PART 2
Knowledge is Being
Redefined
The core of development is shifting from writing code to managing context.

-- 12 of 18 --

Human Memory vs Agent Memory
What Humans Should Remember
Understanding system architecture
Making high-level abstractions
Judging what matters and what doesn9t
Making decisions in ambiguous situations
What Agents Should Handle
Retrieving detailed information
Revisiting code and logs
Performing large-scale comparisons and analysis
Identifying patterns across vast contexts
So in the future, developers shouldn9t train themselves to be <people who memorize API documentation.=
Instead, they should reserve their attention for higher-value work.

-- 13 of 18 --

Knowledge Is No Longer Just Documentation 4
It's Contextual Assets
Traditionally, knowledge meant documentation: wikis, guides, and reference pages that captured what teams needed to know. But
that boundary has expanded. In an age of agents, knowledge can come from many places that were once treated as temporary,
informal, or peripheral.
Issues
Open problems, edge cases,
and decision history.
PRs
Design rationale,
implementation tradeoffs, and
review context.
Chats
Fast-moving discussions that
preserve intent and nuance.
Logs
Behavioral traces that reveal
what actually happened.
Temporary notes
Working memory captured
during exploration and
coordination.
Testing processes
Repeatable checks, validation
steps, and quality signals.
Failure cases
Examples of what breaks, why
it breaks, and how to recover.
Analysis steps
Reasoning trails that show how
conclusions were reached.
Key insight: the core of knowledge is no longer just <writing things down,= but structuring information into context that agents
can read, retrieve, and compose.

-- 14 of 18 --

Context Quality > Model Quality
We spend a lot of time asking: "Which model? How capable?" But in real development, what determines output quality is almost
always context.
AI Quality = Context Quality ×
Model Ability
Poor context + powerful
model
High-speed generation of errors 4
mistakes scale fast across your
entire system.
Rich context + ordinary
model
Surprisingly practical, accurate
results 4 context fills the gap.
What to actually focus on
Completeness of context, clear
boundaries, structured inputs,
accessible background knowledge.

-- 15 of 18 --

Knowledge manage by agent

-- 16 of 18 --

TIPS
Tip: Always Manage Your Context
AI performance is fundamentally determined by context quality
AI doesn't replace thinking / AI amplifies your system
Core Principle
w
Don't trust the output first 4 design the context first
Good context ³ amplified efficiency
Poor context ³ amplified errors
Agents "run fast in the wrong direction"
Looks productive, but becomes uncontrollable
Errors scale quickly across the system
w
Always watch context length ( Add the context status in claude code status bar )

-- 17 of 18 --

CLOSING
Thanks
Questions? Let9s talk about building smarter systems together.

-- 18 of 18 --

