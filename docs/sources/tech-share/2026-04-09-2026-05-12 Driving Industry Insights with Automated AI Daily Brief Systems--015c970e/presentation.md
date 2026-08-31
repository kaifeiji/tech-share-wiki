# 2026-05-12 Driving Industry Insights with Automated AI Daily Brief Systems - Presentation Text

- Message ID: reply-chain-summary-1775730593155
- Author: Wei Wang
- Posted: 2026-04-09T10:29:53.155Z
- Source files: 1

## SharePoint: WeiWang_From Information Overload to Actionable Insights.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/WeiWang_From%20Information%20Overload%20to%20Actionable%20Insights.pptx
- Local source: data\teams\files\WeiWang_From Information Overload to Actionable Insights.pptx

## Slide 1

From Information Overload to Actionable Insights
AI INTELLIGENCE PRACTICE
Wei
Wang
2026-5-12

## Slide 2

Agenda
01
Why This Matters
02
Workflow Design
03
Workflow Walkthrough
04
Outputs and Practical Lessons
05
Next Steps

## Slide 3

Why build an insight
pipeline?
I
nformation is abundant, but useful input is scarce.
The real challenge is no longer access, but filtering for what is relevant, reliable, and worth attention.
01
02
03
04
05
Velocity
updates move faster than manual tracking
Noise
high-value signals are buried in low-value content
Redundancy
the same event is repeated across sources
Validity
some items are hard to verify quickly
Relevance
broad coverage is easy; relevant coverage is harder

## Slide 4

From Raw Information to
Structured Output
Raw Information
Continuous updates
Isolated items
Repetitive signals
Hard to act on
Structured Brief
Theme-based
Filtered & reviewed
Traceable to original inputs
Ready for action

## Slide 5

Common Ways to Track Industry Signals
Manual Tracking
flexible and context-aware
Time-consuming and difficult to sustain
RSS Aggregation
broad coverage across sources
high noise and weak filtering
One-off LLM Summaries
fast extraction and quick output
unstable structure and lost detail
Custom AI Workflows
flexible and highly customizable
Costly to build, integrate, and maintain

## Slide 6

A Lightweight Brief Workflow
Source collection
Captures signals from selected feeds and saved searches.
Workflow orchestration
Connects the steps and automates handoffs.
AI processing
Reviews items, clusters topics, and generates daily briefs.
Structured storage
Stores reviewed items, topics, and archived briefs.
Output channels
Delivers the final brief for daily review.

## Slide 7

System Architecture:
Three Layers
Information Ingest
Processing & Structuring
Brief Delivery
Collection Layer
Captures signals from external sources
Processing Layer
Filters, structures, clusters, and stores
signals
Output  Layer
Turns topics into a daily brief for focused review

## Slide 8

Core
B
uilding
B
locks
Notion databases
Raw_Items
—
reviewed items, kept traceable at the signal level
Topics
—
grouped outputs synthesized from multiple items
Daily_Brief
—
final briefs stored for review and reuse
Dify
stages
Single Item Reviewer
—
evaluates each item and extracts key points
Topic Clustering
—
groups related items into topics and identifies key themes
Daily Brief Generator
—
turns topic outputs into a readable brief
Make scenarios
Real-time Ingestion
—
captures new items and routes them into the workflow
Daily Aggregator
—
gathers qualified items and triggers topic synthesis
Brief Distributor
—
archives the final brief and sends it to output channels

## Slide 9

Signal intake
Item review
Topic synthesis
Brief generation
Delivery
Workflow Overview
captures from
sends item to
writes to
reads from Notion DB 1
writes to
reads from Notion DB 2
writes to
distributes to
Make Scenario1
(Real-time Ingestion)
↓
Inoreader
Make Scenario1
↓
Dify
1
(Single Item Reviewer)
↓
Notion DB 1
(
Raw_Items
)
Make Scenario
2
(Daily Aggregator)
↓
Dify
2
(Topic Clustering)
↓
Notion DB 2
(Topics)
Make Scenario
3
(Brief Distributor)
↓
Dify
3
(Brief Generator)
↓
Notion DB 3
(
Daily_Brief
)
↓
Make Scenario
3

## Slide 10

Scenario 1: Signal
Ingestion & Item Review
From RSS signal to a reviewed raw item in Notion
INPUT
OUTPUT
RSS
Watch RSS feed items from
Inoreader
NOTION
Search existing records for deduplication
HTTP + JSON
Call
Dify
and parse structured output
ROUTER
Use Router for explicit skip handling
NOTION
Write qualified items into
Raw_Items
RESUME / IGNORE
Handle exceptions without stopping the pipeline
Reviewed raw item written to
Notion DB 1 (
Raw_Items
)

## Slide 11

Dify
1: Single Item Reviewer
RSS
Watch RSS feed items from
Inoreader
NOTION
Search existing records for deduplication
HTTP + JSON
Call
Dify
and parse structured output
ROUTER
NOTION
Write qualified items into
Raw_Items
RESUME / IGNORE
Handle exceptions without stopping the pipeline
PROMPT LOGIC
Input
: title / content / URL
Task
:
summarize, classify, and score each item
Decision
: keep or skip
Output
: s
tructured review result for downstream processing
Use Router for explicit skip handling

## Slide 12

HTTP
RSS
Watch RSS feed items from
Inoreader
NOTION
Search existing records for deduplication
HTTP + JSON
Call
Dify
and parse structured output
ROUTER
NOTION
Write qualified items into
Raw_Items
RESUME / IGNORE
Handle exceptions without stopping the pipeline
JSON
Use Router for explicit skip handling

## Slide 13

Notion DB 1:
Raw_Items
RSS
Watch RSS feed items from
Inoreader
NOTION
Search existing records for deduplication
HTTP + JSON
Call
Dify
and parse structured output
ROUTER
NOTION
Write qualified items into
Raw_Items
RESUME / IGNORE
Handle exceptions without stopping the pipeline
CORE FIELDS
Use Router for explicit skip handling

## Slide 14

Scenario 2: Daily Topic Synthesis
From reviewed raw items to structured topics in Notion
INPUT
OUTPUT
NOTION
Search qualified items from
Raw_Items
Array Aggregator
+ JSON
Batch daily items and package them into AI-ready JSON
HTTP
+ BREAK
Call
Dify
for topic clustering and synthesis
JSON + ITERATOR
Parse results and split them into individual topic records
NOTION
Write each topic into
Topics
Clustered topics stored in
Notion DB 2 (Topics)
Reviewed raw item from
Notion DB 1 (
Raw_Items
)

## Slide 15

Scenario
3
: Brief Generation & Delivery
From structured topics to a distributed daily brief
INPUT
OUTPUT
NOTION
Search daily topics from
Topics
Array Aggregator + JSON
Batch topic records into one AI-ready input
HTTP
Call
Dify
for brief generation
and formatting
NOTION
Write the final brief into
Daily_Brief
JSON + ROUTER
Format and distribute the brief across channels
Delivered daily brief across Feishu and email, with archive traceability
Structured topics from
Notion DB 2 (Topics)
HTTP + GMAIL
Send the brief to Feishu webhook and email

## Slide 16

Dify
3
:Daily Brief Generator
PROMPT LOGIC
Input: a batch of structured topics
Task: compose and format the daily brief
Delivery-ready: supports downstream channel distribution
Output
:
a structured, readable daily brief
NOTION
Search daily topics from
Topics
Array Aggregator + JSON
Batch topic records into one AI-ready input
HTTP
Call
Dify
for brief generation
and formatting
NOTION
Write the final brief into
Daily_Brief
JSON + ROUTER
Format and distribute the brief across channels
HTTP + GMAIL
Send the brief to Feishu webhook and email

## Slide 17

NOTION
Search daily topics from
Topics
Array Aggregator + JSON
Batch topic records into one AI-ready input
HTTP
Call
Dify
for brief generation
and formatting
NOTION
Write the final brief into
Daily_Brief
JSON + ROUTER
Format and distribute the brief across channels
HTTP + GMAIL
Send the brief to Feishu webhook and email
HTTP

## Slide 18

Notion DB
3
:
Daily_Brief
CORE FIELDS
NOTION
Search daily topics from
Topics
Array Aggregator + JSON
Batch topic records into one AI-ready input
HTTP
Call
Dify
for brief generation
and formatting
NOTION
Write the final brief into
Daily_Brief
JSON + ROUTER
Format and distribute the brief across channels
HTTP + GMAIL
Send the brief to Feishu webhook and email
brief_title
brief_content
related_topics

## Slide 19

JSON
NOTION
Search daily topics from
Topics
Array Aggregator + JSON
Batch topic records into one AI-ready input
HTTP
Call
Dify
for brief generation
and formatting
NOTION
Write the final brief into
Daily_Brief
JSON + ROUTER
Format and distribute the brief across channels
HTTP + GMAIL
Send the brief to Feishu webhook and email

## Slide 20

Final Outputs Across Channels

## Slide 21

Web View of the Daily Brief
Notion page as a quick web view
Shareable via Feishu and Email links
Super.so for a more polished portal experience

## Slide 22

Web View of the Daily Brief
Notion page as a quick web view
Shareable via Feishu and Email links
Super.so for a more polished portal experience

## Slide 23

Practical Tips from Building the Workflow
Integration & Reliability
Use record state to control the flow
a
void duplicates, skip unnecessary runs, and resume safely
Clean JSON before parsing
avoid parser failures from Markdown wrappers
Use Router for yes/no decisions
keep skip logic stable and
debuggable
Prompt & Content Quality
Split the
workflow
into separate AI tasks
avoid oversized and unstable prompts
Add keyword fallback for key products
avoid missing important product topics

## Slide 24

Possible
Extensions
What we can build next on top of this system
Source Tiering
Use source quality as a weighting signal for ranking and brief placement.
AI Search / RAG
Turn archived Topics and Briefs into a searchable knowledge base.

## Slide 25

Thank
You!

