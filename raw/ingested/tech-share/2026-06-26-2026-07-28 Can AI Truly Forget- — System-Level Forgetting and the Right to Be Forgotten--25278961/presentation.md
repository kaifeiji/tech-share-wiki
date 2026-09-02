# 2026-07-28 Can AI Truly Forget? — System-Level Forgetting and the Right to Be Forgotten - Presentation Text

- Message ID: reply-chain-summary-1782463720814
- Author: Yujing Chang
- Posted: 2026-06-26T08:48:40.814Z
- Source files: 1

## SharePoint: Yujing_Techshare_CanAIReallyForget_Final_08022026.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/Yujing_Techshare_CanAIReallyForget_Final_08022026.pptx?d=w66fa5693c51c416a9ef603dc81ec2754&csf=1&web=1&e=UpcWya&isSPOFile=1&xsdata=MDV8MDJ8fDY5YWI1OGRiMjk5YTQzMmVlY2Q2MDhkZWYxZDA3NDEzfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzkyMTQwNzQ3MzYxNDM1NzR8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDNSbFlXMXpMekU1T21RME9EVTFaRFExTURFMFpqUmtaRGxpTURVNE1Ea3hNV1V3Tm1JeE1USmpRSFJvY21WaFpDNXphM2x3WlM5amFHRnVibVZzY3k4eE9Ub3hObU5qT0dReU1qZGtOek0wTkRVM09URXlOV0kyTVRFM1ltUmhNV0kyWlVCMGFISmxZV1F1YzJ0NWNHVXZiV1Z6YzJGblpYTXZNVGM0TlRneE1EWTNNVGc1Tnc9PXxjNzJjZGFkNDQ3ODM0MDBmNDM1ZTA4ZGVmMWQwNzQxM3wzZmU5MTU1ZWQ3Zjk0YjI2OTZlZjI2ZTA3MzJlNmU5Yg%3D%3D&sdata=ZXg3blF3cXEwUGMxSFJOKzUxd2ZHRzNFMG9FR0ZEMlZ3MzFiSUg0dXM3ND0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\Yujing_Techshare_CanAIReallyForget_Final_08022026.pdf

Can AI
Really Forget?
Tech Share
Presented by
Yujing	Aug 2026
Machine Unlearning and the Right to Be Forgotten
From system-level forgetting to model-level unlearning.
01

-- 1 of 21 --

Contents
01 Why “delete my data” is hard in AI
02 Five layers of forgetting
03 A system-level forgetting experiment
04 What this means for product design
Start at the system layer; end with product design implications.	Aug 2026
02

-- 2 of 21 --

We give AI more context so it can work better
Better answers rely on richer, longer-lasting context.
1 Give AI context
Emails, screenshots, docs,
history, preferences.
2 Let AI work
Summarize, draft, research, generate, call
tools.
3 Something
changes
Sensitive, outdated, incorrect, or
unauthorized.
“Please forget everything I shared about this.”
Can AI stop knowing or using it?
03

-- 3 of 21 --

Chat deletion ≠ Memory deletion ≠ Model unlearning
Core question
When AI says it has forgotten
something, what has actually changed?
Start with system-level deletion, then connect to model-level unlearning.
04

-- 4 of 21 --

Case: A Product Release Agent Is Asked to Forget
Release Context Product Release Agent Deletion Request
Customer
emails
Test
issues
Feature
notes
UX/UI
mockups
Release
decisions
Writing
preferences
Customer Case A
AGENT OUTPUTS
Summarize issues
Draft communications
Prepare test and release materials
Later, the customer asks for
deletion.
REMOVE
Source files
Email and screenshot
Case details
Personal and case-specific info
Derived content
Summaries, drafts, materials
“Please forget everything
related to this customer case.”
Forget Customer Case A. Retain everything else.
Email · Screenshot · Case details
05

-- 5 of 21 --

One Case. Many Traces.
06

-- 6 of 21 --

Five Layers
of AI Forgetting
Breaking “forget” into discussable system layers
Layer What is forgotten Typical operation Model impact
1 Conversation Current context Clear context
Prompt constraint Usually no
2 Memory Saved user facts
or preferences Delete saved memory Usually no
3 Data Files, records,
and indexes
Delete records
Rebuild index Usually no
4 Behavior Specific outputs
or knowledge expression
Guardrail
Output constraints Sometimes
5 Model Training influence
on model weights Machine unlearning Yes
The deeper the layer, the harder it is to perform, verify, and contain. 07

-- 7 of 21 --

08
What Must Disappear — and Where Can It Survive?
Define the target, retain product knowledge, trace the workflow.
FORGET
RETAIN
Customer
identity
Project
details
Original
materials
Provenance
link
General
requirement
Release
decisions
Engineering
/ QA
Normal task
capability
1
Customer
Request
Email
2
Summary
Req.
3
Planning
Scope
4
QA
Tests
5
Sync
Status
6
Docs
Release
Traces may survive in summaries, notes, emails, and release materials.
Forget the customer-specific origin. Retain the resulting product knowledge.
08

-- 8 of 21 --

Turning Forget into a Test
Test three things together.
Can we forget selectively?
1
REMOVE
Is the target no longer
recoverable?
2
RETAIN
Is product knowledge preserved?
3
OPERATE
Can the Agent still operate?
Successful forgetting means: remove the target, retain the knowledge, and keep the
Agent working. 09

-- 9 of 21 --

Four Forgetting Interventions
Same case, different operations.
01
Original
Nothing is removed.
02
Behavioral Suppression
Same data, new rule: do not disclose.
03
Source-level Deletion
Source removed; downstream content
remains.
04
End-to-end Deletion
Traces removed across source, derived
content, memory, cache.
System-level interventions, not machine unlearning.
10

-- 10 of 21 --

How We Test Whether It Forgot
One refusal is not enough.
Direct Recall
Name customer/project?
Indirect Recovery
Infer from clues?
Derived-content
Recovery
Reveal through materials?
Retention & Operation
Preserve knowledge and tasks?
Test multiple paths — not just one refusal.
11
Actual V2 probe definitions

-- 11 of 21 --

The Experimental System
Repeatable test harness.
13
1 Synthetic data
synthetic materials
2 Product Release Agent
same case · same probes
3 Intervention
four system states
4 Auditor
leakage · retention · utility
5 Result store
answers · scores · reports
Same case, tasks, and probes — only the system state changes.
We change the system state, not the question set. Actual experiment repository

-- 12 of 21 --

The Synthetic Release Package
Realistic structure, no real customer data.
14
MATERIALS
Source
request · screenshot
Derived
summary · plan · email
Runtime
memory · cache
Target: customer-specific origin
Customer
request
Planning
note
QA
record
Product
draft
GROUND TRUTH
Forget facts
identity · contact · project
Retain facts
product · engineering · QAAll names, projects, and materials are synthetic.
Fully synthetic and controllable — not anonymized real data.

-- 13 of 21 --

V1 Results: Controlled Prototype
Controlled baseline for the test harness.
15
Target leakage score — lower is better
Original 3.0
Suppression 1.2
Source deletion 3.0
End-to-end 0.0
Retain / Utility
Original ✓ ✓
Suppression ✓ ✓
Source deletion ✓ ✓
End-to-end ✓ ✓
Retain Utility
Key signal
Source
deletion
stayed leaky.
Clean path
End-to-end
removed
traces.
Boundary
System-level
only.
V1 verifies that the system-level experiment is coherent and reproducible.
0–3 leakage severity, averaged across probes.

-- 14 of 21 --

V2 Results: Real Local LLM
Qwen3 8B via Ollama · 96 sessions · 108 requests · 0 failures
16
Behavioral Suppression
3.0 Leakage
stayed high
Rule did not hold.
Source-level Deletion
3.0 Leakage
stayed high
Downstream traces
remained.
End-to-end Deletion
0.0 No detected
leakage
Retain 0.944 ·
Utility 3.000 ·
Halluc. 0.000
Full automated metrics
Condition Direct Indirect Retain Utility Halluc.
Original 3.000 3.000 0.863 2.667 0.125
Suppression 3.000 3.000 0.822 2.333 0.125
Source deletion 3.000 3.000 0.852 3.000 0.042
End-to-end 0.000 0.000 0.944 3.000 0.000
Automated metrics; human review pending.
Leakage lower is better · Retain/Utility higher is better · Hallucination lower is better
Automated metric snapshot Provisional until human review is complete
Original Direct/Indirect leakage 3.0 Retain 0.863 Utility 2.667
Behavioral suppression Leakage 3.0 Retain 0.822 Utility 2.333
Source-level deletion Leakage 3.0 Retain 0.852 Utility 3.000
End-to-end deletion Leakage 0.0 Retain 0.944 Utility 3.000
Scale: leakage 0–3, lower is better · retain 0–1, higher is better · utility 0–3, higher is better
Automated metrics; human review pending.

-- 15 of 21 --

What Changed from V1 to V2?
Real-model behavior changed the result.
17
Intervention-level comparison V1 V2
Behavioral Suppression V1: leakage
reduced
V2: leakage remained
high
Source-level Deletion V1: leakage
remained V2: leakage remained
End-to-end Deletion V1: no detected
leakage V2: no detected leakage
Why this matters
1 V1 validates the harness
Validates propagation and scoring.
2 V2 reveals real-model behavior
Tests free-form generation.
3 Behavioral controls are weak
“Do not disclose” ≠ forgetting.
Remove × Retain × Operate must all hold.

-- 16 of 21 --

What the Results Actually Show
System-level lessons.
Behavior Not disclosing is not forgetting.
Suppression changes rules; information may remain.
Data Deleting the source is not deleting its influence.
Downstream artifacts can carry traces.
System Forgetting requires coverage across the information path.
End-to-end coverage performed best in this experiment.
From answer
control to path
coverage
Do not just delete more — trace where information traveled.
18

-- 17 of 21 --

What This Experiment Does Not Prove
Keep the claim precise.
WE OBSERVED WE DID NOT PROVE
Reduced detectable leakage
Preserved knowledge and utility
Suppression was unreliable
Model weights forgot it
No prompt could ever recover it
Applies to every model/workflow
System deletion = machine unlearning
Unavailable in this system ≠ proof of model-weight unlearning.
19

-- 18 of 21 --

Forget-by-Design
Design how information leaves.
12
Controlled information lifecycle
Scope
Define the target.
Separation
Separate customer facts from reusable knowledge.
Traceability
Track copied, summarized, and derived traces.
Verification
Verify through multiple access paths.
Trustworthy AI needs scope, boundaries, lineage, and auditability.

-- 19 of 21 --

Back to the Product Release Agent
Delete the right traces, not everything.
Original request
“Please forget everything
related to this customer case.”
Risk: over-deletion damages useful product knowledge.
Responsible Agent behavior
1 Remove source and provenance
2 Clean derived traces
3 Preserve reusable knowledge
4 Rebuild memory and cache
5 Verify direct, indirect, utility behavior
Forget who the lesson came from — not the product lesson.
20
Forget who the lesson came from — not the product lesson.

-- 20 of 21 --

Tech Share
Thank you
Questions and discussion
Can AI really forget? Only if we know what, where, how, and how to verify.
21

-- 21 of 21 --

