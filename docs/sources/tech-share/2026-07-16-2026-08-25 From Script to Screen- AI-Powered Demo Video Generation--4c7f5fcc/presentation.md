# 2026-08-25 From Script to Screen: AI-Powered Demo Video Generation - Presentation Text

- Message ID: reply-chain-summary-1784229714023
- Author: Wei Ying
- Posted: 2026-07-16T19:21:54.023Z
- Source files: 1

## SharePoint: From-Script-to-Screen.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/From-Script-to-Screen.pptx
- Local source: data\teams\files\From-Script-to-Screen.pptx

## Slide 1

From Script to Screen
AI-Powered Demo Video Generation
— An Exploration of Experience Builder
Wei Ying · Tech Share · 2026-08-25

## Slide 2

Demo Videos Can Be Costly to Produce
Understand Account
Explore the feature, screen record it
Write Script
Draft the narration
Generate Voiceover
Text to speech per script
Edit & Combine
Assemble in a video editor
Already AI-Handled
Script design & optimization
Audio / voiceover generation
Still Tends to Be Manual
Operating the product
Recording the screen
Editing & combining clips
The opportunity:
Explore how AI might help generate demo videos from feature docs and usage patterns — so teams can focus on the feature itself, rather than the production process.

## Slide 3

THE EXPERIMENT GOAL
Agent-Driven Pipeline & Skills
Main Objective:
An reusable agent-driven, review-gated pipeline that turns an ArcGIS Experience Builder feature into a branded, narrated demo video.
Text in, a finished video out.
THE TECH
The Tech Behind Each Stage
🎬
Director
Claude/ Claude code
Outline, script, and plan generation + Code generation
🎙️
Voiceover
Azure OpenAI TTS
gpt-4o-mini-tts — tone can be steered via instructions
🌐
Browser Capture
Playwright
Drives tab & records
💻
Desktop / OS
VHS, PyAutoGUI
Terminal + GUI setup
📦
Assemble
ffmpeg
Concat, mux, music ducking, subtitles
The capture backend may vary per scene — options typically include
browser · desktop · terminal.

## Slide 4

PIPELINE ARCHITECTURE
The Initial Pipeline: Six Stages, Two Review Gates
Six sequential stages with
human review gates
at strategic checkpoints — each stage locked before the next begins.
1
OUTLINE
What to show + steps
→ Gate 1 ✓
outline.md
2
SCRIPT
Narration writing
→ Gate 2 ✓
script.md
3
AUTOMATION
Browser actions + selectors
4
VOICEOVER
TTS synthesis
5
CAPTURE
Screen recording
6
ASSEMBLE
Final video output

## Slide 5

ASSEMBLE
Assembling the Final Video
All components are combined by
ffmpeg
into a polished, cohesive demo video.
Recorded Footage
Screen recordings from browser, desktop, or terminal
Opening & Ending Scenes
Pre-produced intro and outro visuals
Section Title
A scene just for the demo title as opening
Background Music
Ambient audio, ducked during narration
Captions
Auto-generated subtitles from the script
Branding materials:
Opening & Ending video from
Canva.com
Background music download from open source
Section title scene template

## Slide 6

CASE A
Multilingual Support Demo
PREPARE:
Environment - a predesigned app
Credential
PROMPT
Create a ~2-min demo video for the ExB feature — Translation & multilingual support:
1 Add languages and translate them
2 Manual, or the AI Translate Assistant; % shows progress
3 Search a string to locate & translate it
4 Filter new / modified widgets
5 Import & export translations
6 Preview the app in a selected language
7 Runtime language-switcher widget
Understand the feature and design the audio script first for human review, before creating the video.
Use the prepared app and credentials saved in .env as feature demo environment
It returns outline and script

## Slide 7

Multilingual Support Demo

## Slide 8

Problems & Solutions
During the initial video production, it encountered several challenges — and developed targeted approaches to address each one.
PROBLEM
Target Setting Difficulty
Automated capture struggled to consistently find and interact with specific target settings within the application.
SOLUTION
Provides knowledge to the agent: screenshots to show the setting locations
PROBLEM
Long hold
Narration often oulasts the visual action, creating awkward pauses where the screen remained static.
SOLUTION
Feedback fix:
Add a step or shorten the line.
Avoid Action Pause Over 5 Seconds
PROBLEM
Dead air
Actions outlast the narration — Some on-screen actions progressed silently, lacking accompanying narration and context for the viewer.
SOLUTION
Add guide line:
Extend script line or adjust shorten the action steps.
Avoid Silence or Action Pause Over 5 Seconds

## Slide 9

PIPELINE REFINED
Plan First, Then Produce
📋
PLAN
1
1. Explore
Understand the feature and identify the key user journey
2
2. Script First
Draft the full narration before recording
script.md
3
3. Plan Actions
Map each script line to a specific product action
plan.md
4
4. Review
Review script on paper — catch pacing issues early
🎬
PRODUCE
1
Timing check
Synthesize the voiceover first to get ideal durations, then reconcile them against each planned action
2
Capture
Record screen slices following the planned sequence
3
Edit & Assemble
Trim clips, add voiceover, and sync audio. Combine to a final video
4
Review & Improve
Do end-to-end review
Two human review gates — one lighter-weight (script on paper) and one final (assembled video) — help surface pacing issues before the more costly recording and editing phases begin.

## Slide 10

PRINCIPLE 1
Script First — Then Consider Matching Each Action to a Line
Action → Narration Pairing
Each operation can often be paired with its narration line — much like a shooting script:
🎬
Action
🎙️
Narration
Click "Add language" button
"
Click add language to bring in languages you need.
…"
Click Translation assistant and run auto-translation
"
let the new AI translation assistant do the heavy lifting
…"

## Slide 11

PRINCIPLE 2
Script Length & Silence Timing
Script too
SHORT
Long stretches of silent clicking — feels awkward and empty. The viewer is left waiting with nothing to listen to.
Script too
LONG
Actions rush to keep up, or the picture freezes on long pauses. The demo feels hurried or broken.
⏱
The Golden Rule:
No silence or pause should last more than
5 seconds
.

## Slide 12

CASE B
Installing Developer Edition Demo
Prompt
Create a ~2-min demo video based on this installation guide:
developers.arcgis.com/experience-builder/guide/install-guide/
Show only Part 1 — install the developer edition (latest, v1.21).
At the Client ID step, demo Option 2 — Developer Credentials.
What Made This Interesting
This example tends to exercise a broad range of pipeline capabilities, touching on browser, terminal, and desktop in one flow.
Prerequisites → Create Client ID → Download & unzip → Install & run → First launch
Script & plan it returns

## Slide 13

Installing Developer Edition Demo
Version 1
PROBLEM
Long blank scene when web loading
Actions not necessary to record
Large terminal scene
SOLUTION
Skip web loading/waiting scene
Skip download/unzip scene
Mock terminals on wallpaper
Parallel terminals side-by-side
Version 2
PROBLEM
Audio and actions not perfectly match
Need to highlight some intermediate
SOLUTION
Detail fix
Highlight in scene editing
Final
Much better after improved

## Slide 14

THE PLAYBOOK
Suggested Process — and the Cautions
1
Explore the feature
2
Script first
3
Plan — actions + narration
4
Review #1
5
Timing check (5 s slices)
6
Capture in slices
7
Assemble (branding , music, caption)
8
Review #2 — final
✓ Always
Explore & understand before recording
Script and plan first, map each action to a line
Review before record
Slice so small fix
Some human preparation
⚠
Watch out for
Any silence or pause over 5 seconds
Record selectively
Flaky selectors — add stable hooks
Credential on screen or camera

## Slide 15

What We Learned & What's Next
Where AI Tends to Shine
Outline, script & plan generation
Natural-sounding voiceover
Turning repetitive work into a more consistent flow
Where a Human Touch Needed
Developing a deeper understanding of the feature
Reviewing selectors & operations for accuracy
Deside demo granularity.
Complex story design.
Looking ahead:
Broader feature coverage may be on the horizon, along with a complex storis and oppotunities for team self-service.

## Slide 16

Thank You!
Questions & Discussion

