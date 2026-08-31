# 2025-06-24 Browser-Use: The Open-Source AI Agent That Automates the Web - Presentation Text

- Message ID: reply-chain-summary-1747711470038
- Author: Yongbo Hong
- Posted: 2025-05-20T03:24:30.038Z
- Source files: 1

## SharePoint: 20250624_YongboHong_Browser-use-AI Powered Browser Automation.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/20250624_YongboHong_Browser-use-AI%20Powered%20Browser%20Automation.pptx?d=wd6df27bd89e3442cbb05bc87733c5498&csf=1&web=1&e=Jn3pn7&isSPOFile=1&xsdata=MDV8MDJ8fDk2MWFlZjZiYTQyNjRlZGUwNjE3MDhkZGIyYzY0NGI3fGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2Mzg4NjMyODY3ODI1OTI1MzV8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDNSbFlXMXpMekU1T21RME9EVTFaRFExTURFMFpqUmtaRGxpTURVNE1Ea3hNV1V3Tm1JeE1USmpRSFJvY21WaFpDNXphM2x3WlM5amFHRnVibVZzY3k4eE9Ub3hObU5qT0dReU1qZGtOek0wTkRVM09URXlOV0kyTVRFM1ltUmhNV0kyWlVCMGFISmxZV1F1YzJ0NWNHVXZiV1Z6YzJGblpYTXZNVGMwTnpjeE1UUTNNREF6T0E9PXwzMjRkNzYwNTFmYzk0ZDMyMDYxNzA4ZGRiMmM2NDRiN3w5M2I1ZDU1ZDUyM2I0ZjNkYjg1N2U3Y2JiMjI2ZWQxMQ%3D%3D&sdata=dmtjS0c3NTBBb0VvWXZxVk1oaDN2d1lYM2RvR0U3WFQxMUh1bG1NUVZoMD0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\20250624_YongboHong_Browser-use-AI Powered Browser Automation.pdf

AI-Powered Browser Automation with
Browser-use
Yongbo Hong
6/24/2025

-- 1 of 22 --

Agenda
• Evolution of Browser Automation
• Traditional Automation
• RPA Tools
• AI-Driven Automation
• Browser-use Deep Dive
• How It Works
• Key Features
• AI Browser Automation in Testing
• Conclusion
2

-- 2 of 22 --

3
Evolution of Browser Automation
The Three Stages of Browser Automation
• Stage 1: Traditional Browser Automation (2004-2015)
• Stage 2: RPA Solutions (2015-2020)
• Stage 3: AI-Driven Automation (2020-Present)

-- 3 of 22 --

4
Stage 1 -Traditional Browser Automation
•Key Technologies:
• Selenium WebDriver (2004)
• Puppeteer (2017)
• Playwright (2020)
•Characteristics:
• Element-based targeting (XPath, CSS selectors)
• Programmatic scripting required
• Deterministic workflows
•Pros:
• Precise control
• large community
•Cons:
• Breaks with UI changes
• High maintenance
• Steep learning curve
• Complex scripts

-- 4 of 22 --

5
Stage 2 - RPA Solutions
•Key Technologies:
• UiPath
• Power Automate
• Automation Anywhere
•Characteristics:
• Visual workflow builders
• Image/coordinate-based recognition
• Business process focus
•Pros:
• Accessible to non-developers
• Good for stable, rule-based workflows
•Cons:
• Poor browser-native control
• Can be slow, breaks with UI changes
• High maintenance

-- 5 of 22 --

6
Stage 3 - AI-Driven Automation
Core Concept:
Using Large Language and Vision Models (LLMs/LVMs) to understand and interact with web pages
Key AI-Driven Characteristics:
Natural Language Instructions
• Communicate with systems using natural language
• No need for complex scripting or programming
Visual Understanding
• AI "sees" and interprets web page elements
• Context-aware decision making
Resilience
• Adapts to changing web interfaces
• Handles unexpected situations gracefully
Self-Healing
• Automatically recovers from errors
• Learns from failures to improve performance

-- 6 of 22 --

7
Stage 3 - AI-Driven Automation
Market Players & Positioning
General-Purpose Desktop Agents
• OpenAI Operator - Comprehensive task automation
• Claude Computer-use - Full desktop environment control
Specialized Browser Solutions
• Microsoft Magnetic-UI - Precision UI element interaction
• Google Project Mariner - Advanced web navigation capabilities
Open-Source Innovation
• Open Operator(browserbase) - Community-driven development
• Browser-use - Developer-focused framework for custom solutions

-- 7 of 22 --

8
Comparative Analysis
Feature Traditional RPA AI-Driven
Setup Complexity High Medium Low
Maintenance High Medium Low
Adaptability Low Medium High
Natural Language No Limited Yes
Dynamic Content Poor Fair Excellent
Technical Skill Required High Medium Low

-- 8 of 22 --

9
Trends and Innovations
• Modernization of Traditional Tools (e.g., shift toward Playwright)
• RPA Integrating AI (e.g., UiPath Autopilot, AI Center)
• Rise of AI Agents for Web Interaction
• Emergence of Multimodal Agents (vision + text)
• Enterprise Adoption Trends and Concerns

-- 9 of 22 --

10
Browser-use Deep Dive
Browser-use: An Open-Source Python Library for AI-Powered Web Automation
Core Principle:
Multimodal Understanding
Vision + HTML Structure = Robust Web Interaction

-- 10 of 22 --

11
Browser-use Deep Dive

-- 11 of 22 --

12
Key Parameters
Browser Parameters
Playwright
• headless
• ……
Agent Parameters
• task
• llm
• planner_llm
• use_vision
• controller
• output_model
• ……

-- 12 of 22 --

13
Browser-use Deep Dive

-- 13 of 22 --

14
"data": {
"stats": {
"completed_missions": 490,
"total_landings": 445,
"total_reflights": 415
},
"engine": {
"sea_level": {
"thrust": "845 kN",
"propellant": "LOX/RP-1"
},
"vacuum": {
"thrust": "981 kN",
"propellant": "LOX/RP-1"
}
}
}

-- 14 of 22 --

15
Browser-use Deep Dive
task=f"""
1. Navigate to https://www.spacex.com/
2. Click on 'FALCON 9' in the navigation bar, scroll down 500px
3. Scroll to 'stats' section and then Extracte Falcon 9 stats of COMPLETED MISSIONS, TOTAL LANDINGS, TOTAL REFLIGHTS
4. Scroll down to the bottom of the page
5. Scroll to 'engines’ section which which have 'SEA LEVEL' and 'VACUUM' tabpanel inside
6. Click 'SEA LEVEL' to Extract MERLIN ENGINE DETAILS for SEA LEVE from TABLE.
7. Click 'VACUUM' to Extract MERLIN ENGINE DETAILS for VACUUM from TABLE.
8. Scroll up to the top of the page
9. Click on 'STARLINK' in the navigation bar then switch to the new tab
"""

-- 15 of 22 --

16
The Pain Points of Traditional Web Testing
High
Maintenance
01 Test
Flakiness
02 Dynamic
Content
03 Complex
Scenarios
04

-- 16 of 22 --

18
Browser-Use for Automated Testing
Automation:
• Lifecycle Hooks: on_step_start,
on_step_end
Extraction:
• Output Format: output_model
• Custom Functions: controller
Validation:
• Custom Functions: controller
• Agent History: final_result
Demo: Verify Input Mask in Survey123

-- 17 of 22 --

19
Limitations and Considerations
Deterministic: Non-Deterministic, Black Box
Accuracy: Non-Determinism, Potential for Unexpected Actions
Reliability: Non-Determinism, Dependency on AI Model Availability
Performance: Slow test execution
Pricing: High-Cost
Coverage & Validation Challenges: False Positives/Negatives

-- 18 of 22 --

20
Browser-use’s sollution
Record workflow to generate deterministic workflow
https://github.com/browser-use/workflow-use

-- 19 of 22 --

Conclusion
21
• Browser automation is evolving from rigid,
selector-based scripts to intelligent, goal-oriented
agents.
• AI testing isn't 'stronger Selenium', it's a new
paradigm
• Still early—needs thoughtful integration and
human oversight

-- 20 of 22 --

References
• https://browser-use.com/
• https://github.com/browser-use/browser-use
• https://github.com/browser-use/web-ui
• https://github.com/browser-use/workflow-use
• https://juejin.cn/post/7486757133808746546
• https://juejin.cn/post/7491858512605069352

-- 21 of 22 --

-- 22 of 22 --

