# 2026-04-28 AI-Powered Issue Verification - Presentation Text

- Message ID: reply-chain-summary-1774938419436
- Author: Qun Sun
- Posted: 2026-03-31T06:26:59.436Z
- Source files: 1

## SharePoint: QunSun_AI-Powered Issue Verification.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/QunSun_AI-Powered%20Issue%20Verification.pptx
- Local source: data\teams\files\QunSun_AI-Powered Issue Verification.pptx

## Slide 1

AI-Powered Issue Verification
Qun Sun
1

## Slide 2

2
Project Background
AI-Powered Issue Verification Workflow
Demo & Real-world Cases
Future Roadmap & Next Steps
01
02
03
04
Agenda

## Slide 3

Issue Lifecycle
Step 1
Step 2
Step 3
Step 4
Issue created.
Issue fixed.
Verified on devext.
Reproduce issue.
Step 5
Verified on qaext.
Step 6
Closed.
3

## Slide 4

Identifying the Bottlenecks
Manual Work
Weakness of Scripts
Disconnected Loops
Validation Delay
•
Significant time loss in manual environment setup.
•
Spent engineering hours on repetitive reproduction steps.
•
Scripts rely on rigid CSS selectors.
•
Tiny UI changes cause test cases to fail.
•
High cost to update and fix "broken" code.
•
High manual effort for evidence collection(screenshots/recordings).
•
Fragmented communication between verification and reporting.
•
Sprint N issues sit idle until Sprint N+
3
check
.
•
Lack of real-time assurance on fix quality.
4

## Slide 5

Core Objectives
AI-Driven Verification
Fully automate the issue verification  using AI by i
mplement
ing
semantic UI understanding
.
Multi-Env Support
Verify issues across different environments, including devext, qaext and prod.
Automated Feedback
Auto-upload verification videos and update GitHub issue status to close the feedback loop.
5

## Slide 6

The Evolution of Browser Automation
GPT-4V (Vision)
It is the first consumer-grade large language model with visual understanding capabilities.
Midscene.js
It uses multimodal capabilities to operate the browser using natural language.
Claude 3.5 Sonnet
It is the first commercial-grade computer use model and the first mainstream API that allows an LLM to control a computer directly.
browser-use
It is currently one of the most popular agent libraries on GitHub for browser automation.
OpenAI Operator
As an autonomous agent product, it marks the transition of browser agents from the lab to consumer-grade applications.
Playwright MCP
It is an MCP that enables browser operation based on LLMs and Playwright.
2023.09
2024.09
2024.10
2024.11
2025.01
2025.10
2025.03
OpenAI Atlas Browser
It brings AI-native browsers to the attention of the general public.
6

## Slide 7

AI-Powered
Issue Verification Workflow
01
read issue
02
preprocess
03
extract key points
04
refine issue
05
e2e verification
06
export video
07
update issue
08
verify related issues
7

## Slide 8

Issue Case
8
https://devtopia.esri.com/Beijing-R-D-Center/
ExperienceBuilder
-Web-Extensions/issues/14815

## Slide 9

Issue Case
9

## Slide 10

Read Issue
Issue URL
Backend Service
GitHub Rest API
Issue Info
https://devtopia.esri.com/Beijing-R-D-Center/
ExperienceBuilder
-Web-Extensions/issues/14815
Build backend services with Node.js and Fastify
Call Issue REST API with GitHub access token and Octokit.
Fetch issue information, including the title, body, and labels.
10

## Slide 11

Steps:1. Login to https://
experiencedev.arcgis.com
with a valid account and set language as ENU. 2. Create a new experience with Blank
fullscreen
template. 3. Drag and drop a Map widget to canvas. 4. Click "Select map" and add a map for it. 5. Turn on live view. 6. Select a feature on map widget. 7. Observe.  Actual Result: Pop-up dialog displays in the back of map tools on Map widget. Please refer to the screenshot "
map.jpg
" for detail. Expected Result: Pop-up dialog should display in the front of map tools on Map widget.  Additional Information: 1. This behavior occurs on Chrome/Edge Chromium/FF/Safari browsers. 2. This behavior does not occur on Production site (1.12.0.2063)  Configuration: 1. Build:
ExB
Online 2023.r02
devext
site (1.13.0.2085) 2. Browser: FF (115.0.2) 3. OS: ENU Win11 64bit 4. Found by date: 7/24/2023  Build Number : 1.13.0.2085
Preprocess
<div><span>Steps:<
br
></span><div>1. Login to https://
experiencedev.arcgis.com
with a valid account and set language as ENU.<
br
> </div><div>2. Create a new experience with Blank
fullscreen
template.<
br
> </div><div>3. Drag and drop a Map widget to canvas.<
br
> </div><div>4. Click &
quot;Select
map&quot
; and add a map for it.<
br
> </div><div>5. Turn on live view.<
br
> </div><div>6. Select a feature on map widget.<
br
> </div><div>7. Observe.<
br
> </div><div><
br
> </div><div>Actual Result:<
br
> </div><div>Pop-up dialog displays in the back of map tools on Map widget.<
br
> </div><div>Please refer to the screenshot &
quot;map.jpg&quot
; for detail.<
br
> </div><div><
img
src
="https://
github.com
/ArcGIS/I18N-BYS-Bugs/blob/master/issues/20799_back.jpg?raw=true" alt = "20799_back.jpg" alt=
back.jpg
><
br
> </div><div>Expected Result:<
br
> </div><div>Pop-up dialog should display in the front of map tools on Map widget.<
br
> </div><div><
br
> </div><div>Additional Information:<
br
> </div><div>1. This behavior occurs on Chrome/Edge Chromium/FF/Safari browsers.<
br
> </div><div>2. This behavior does not occur on Production site (1.12.0.2063)<
br
> </div><div><
br
> </div><div>Configuration:<
br
> </div><div>1. Build:
ExB
Online 2023.r02
devext
site (1.13.0.2085)<
br
> </div><div>2. Browser: FF (115.0.2)<
br
> </div><div>3. OS: ENU Win11 64bit<
br
> </div><span>4. Found by date: 7/24/2023</span><
br
> </div><
br
/> Build Number : 1.13.0.2085
11

## Slide 12

Extract Key Points
LLM
Reasoning & Extraction
Input Source
Reproduce Steps
Step-by-step action sequence
Expected Result
Validation criteria for the fix
Sample App
Target URL & Environment
12

## Slide 13

Extract Key Points
Steps to reproduce the issue:
1. Open the browser and go to https://
experiencedev.arcgis.com
.
2. Create a new experience with Blank
fullscreen
template.
3. Drag and drop a Map widget to canvas.
4. Click "Select map" and add a map for it.
5. Turn on live view.
6. Select a feature on map widget.
Expected result:
Pop-up dialog should display in the front of map tools on Map widget.
Sample app:
https://
experiencedev.arcgis.com
13

## Slide 14

Extract Key Points
Steps to reproduce the issue:
1. Open the browser and go to https://experience.arcgis.com/experience/3ae3bc52544440b5a6a36fda35e29b07/?draft=true.
2. Enable the filter widget.
3. Click `View 8` to switch view.
4. Click `View 7` to switch view.
Expected result:
The filter widget hosted in the map widget should remain enabled (retain its state) after switching map widget visibility/views.
Sample app:
https://experience.arcgis.com/experience/3ae3bc52544440b5a6a36fda35e29b07/?draft=true
14

## Slide 15

browser-use vs Midscene.js
Feature Comparison
browser-use
Midscene.js
Design Philosophy
Full autonomous agent loop;
AI-driven planning & execution
Specialized in
UI testing
and task automation for web apps
Language
Driver
Playwright
&
Puppeteer
Core Mechanism
Sends
simplified DOM
to LLM.
Modes:
dom
-only, vision-only, hybrid
Locate elements using
pure vision
;
Data extraction via screenshot and DOM analysis
API Design
Agent.run
(task="...")
aiAction
(),
aiQuery
(),
aiAssert
()
Reporting
Session recordings in .gif format
Visualized reports with animation replay and AI reasoning
Playwright
15

## Slide 16

v1 - Verify issue by extracted info
browser-use
16
Agent.run
(task="...")

## Slide 17

v1 - Verify issue by extracted info
Midscene.js
17
aiAction
("steps
…
"),
aiAssert
("expected result
…
")

## Slide 18

Refine Issue
ISSUE SOURCE
Unstructured reproduction data from GitHub Issue.
LLM Reasoner
Refine issue
REFINED STEPS
Standardized Reproduction
Clean, executable steps mapped to specific UI components
, ensuring precise environmental context and logical flow for automated agents
.
TROUBLESHOOTING
Intelligent Diagnosis
Practical troubleshooting guidance when the tester gets blocked while executing that specific step.
18

## Slide 19

Refine Issue
With the Map widget selected (so the widget configuration panel is visible), click the "Select map" control in the widget configuration. Click the "Add new data" button located at the bottom of the panel. In the dialog that opens, choose a web map from your ArcGIS Online or Enterprise content list. You can browse the gallery, use the search box to find a web map by name, or paste an item ID if available. After selecting the desired web map, confirm the selection so the map is associated with the Map widget and you see its preview or layers in the widget configuration panel.
If the "Select map" button is disabled or the map you expect is not listed: verify you are signed in to the correct ArcGIS account that has access to that web map. Ensure the resource is a Web Map (not a scene or other item type). Use the search field to find the map by name or item ID. If the dialog fails to load or returns an error, check network connectivity and portal availability. If the chosen web map loads but shows no layers, open the web map in Map Viewer to confirm it contains visible, published layers and that pop-ups are enabled if needed. If problems persist, reload the builder and try again.
Refined steps
Troubleshooting
Click "Select map" and add a map for it.
Original steps
19

## Slide 20

v2 - Verify issue by refined info
20
Midscene.js

## Slide 21

Grounding with Google Search
21

## Slide 22

Skills
Connect/Configure Data Sources (Feature Layers, CSV, Views)
Page Management (Add, Clone, Set Homepage)
Configure Global Navigation & URL Links
Theme Orchestration (Colors, Fonts, Styles)
Site Layout & Device View Optimization
General Skills
Widget Skills
W
idget
S
etting
Skill
(
Builder
Mode
)
Runtime
Skill
(A
pp
U
sage
)
Bind Web Map, configure Zoom/Locate tools, set initial extent & layer visibility.
Pan/Zoom, Feature Select, Layer Switching, Measurement (Distance/Area).
SQL Expression Builder, Group Filter config, UI Arrangement (Vertical/Icon).
Toggle Predefined Filters, Input Custom Values, Reset All Criteria.
Template binding, Sort/Filter trigger config, Spatial Query draw tools.
Search records, Sort UI interaction, Draw spatial area to filter results.
ExB
D
ocs
G
emini
3.1
Reasoning
G
oogle
S
earch
Gro
unding
22

## Slide 23

v3 -        GitHub Copilot SDK
Architecture
Integrated Processing:
The SDK synthesizes MCP-provided context, applies registered Skills, and utilizes Tools through a unified reasoning engine to achieve autonomous objectives.
Autonomous Agent Loop
Orchestrates the iterative cycle of observation, reasoning, and action. The SDK manages the state machine and context window to drive complex multi-step goals.
MCP Support
Model Context Protocol for seamless data integration.
Skills
Encapsulated domain expertise for specific tasks.
Tools
Executable functions for agent interaction.
Application
Copilot SDK Client
Copilot CLI
23

## Slide 24

Playwright MCP
Invocation Path
Lifecycle Management
Media Capture
Core Scripting
Observation & State
User Interactions & Input Control
Tools
24

## Slide 25

E2E Verification
01 I
nput
Source Context
02 E
xecute
Autonomous Action
03 R
esult
Verification Artifacts
Session Closed
Refined Issue Info
Targeted Prompt
Copilot
Hooks
Playwright MCP
Domain Skills
25

## Slide 26

E2E Verification
Prompt
26

## Slide 27

E2E Verification
Intent
Skills
Browser
27

## Slide 28

E2E Verification
28
Click button by
browser_click
and snapshot
Snapshot

## Slide 29

E2E Verification
Add widget by browser_drag
29

## Slide 30

E2E Verification
Add widget by browser_run_code
30

## Slide 31

E2E Verification
Select data source for map
Show popup
31

## Slide 32

E2E Verification
JSON result
Assess verification results based on the final state
32

## Slide 33

Export Video
Capture Timeline
Records all tool interaction details, including names and relative timestamps during the MCP session.
playwright-tool-timeline.jsonl
playwright-tool-timeline.jsonl
33

## Slide 34

Export Video
Capture Timeline
Records all tool interaction details, including names and relative timestamps during the MCP session.
playwright-tool-timeline.jsonl
Filter Segments
Identifies key user interactions and generates critical video intervals with a ±2s safety buffer.
video-highlight-segments.json
video-highlight-segments.json
34

## Slide 35

Export Video
Capture Timeline
Records all tool interaction details, including names and relative timestamps during the MCP session.
playwright-tool-timeline.jsonl
Filter Segments
Identifies key user interactions and generates critical video intervals with a ±2s safety buffer.
video-highlight-segments.json
FFmpeg Synthesis
Converts raw .webm to compressed .mp4 highlights by cropping precisely based on the segment list.
FFmpeg Processing
FFmpeg
video-highlight-segments.json
Source
.webm
Final
.
map4
35

## Slide 36

Export Video
Capture Timeline
Records all tool interaction details, including names and relative timestamps during the MCP session.
playwright-tool-timeline.jsonl
Filter Segments
Identifies key user interactions and generates critical video intervals with a ±2s safety buffer.
video-highlight-segments.json
FFmpeg Synthesis
Converts raw .webm to compressed .mp4 highlights by cropping precisely based on the segment list.
FFmpeg Processing
Automated Upload
Playwright navigates to GitHub Issues to upload assets and retrieve the generated file links.
Playwright Automation
Local Asset
P
laywright
B
ot
G
itHub
I
ssue
https://devtopia.esri.com/user-attachments/assets/cd95f532-28ce-4987-a86d-0f01c7154bd0
🔗
36

## Slide 37

Update Issue
AUTOMATED ACTIONS
Post verification comment & evidence
Verification Pass
Add Comment & Evidence
Remove
Add
Verification Fail
Add Failed Reason Comment
Remove
Label                          skipped
37

## Slide 38

Verify Related Issues
Issue Comments Ingestion
Following the initial fix for Issue
#14973
, the system automatically collects all
issue
comments and metadata
to LLM
for comment analysis
.
Extract Related Issues by LLM
Recursive Testing
The GitHub Copilot SDK is triggered for a new
verification
cycle, specifically targeting the identified Issue
#14815
to ensure zero-regression stability.
The LLM successfully parsed user requirements from the discussion:
"May affect: Need to re-verify #14815"
.
Input: Issue #14973 comments
Verify #14815 in progress…
38

## Slide 39

Demo
#14973
#14815
39

## Slide 40

Next Steps
GitHub Actions
Integrate the verification process with GitHub Actions to automate execution once an issue is fixed.
Chrome Extension
Encapsulate the verification workflow into a Chrome extension, allowing users to trigger tests directly from the issue page.
40

## Slide 41

References
https://docs.browser-use.com/open-source/introduction
https://midscenejs.com/introduction
https://github.com/microsoft/playwright-mcp
https://github.com/github/copilot-sdk
https://github.com/octokit/octokit.js
41

## Slide 42

Thank You
Let’s discuss!
42

