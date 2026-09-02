# 2026-06-30 AI-Native Spatial App Prototyping: From seasonal knowledge to Interactive GeoApps with Cursor and ArcGIS - Presentation Text

- Message ID: reply-chain-summary-1779951055426
- Author: Tonghui Ming
- Posted: 2026-05-28T06:50:55.426Z
- Source files: 1

## SharePoint: AI-Native-Spatial-App-Prototyping.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/AI-Native-Spatial-App-Prototyping.pptx
- Local source: data\teams\files\AI-Native-Spatial-App-Prototyping.pptx

## Slide 1

AI-Native Spatial App Prototyping
From seasonal knowledge to interactive GeoApps with
Cursor
and
ArcGIS
Tonghui Ming
June 30, 2026

## Slide 2

Outline
Introduction - Why? What?
Workflow
From Idea to Application
Domain Modeling
Spatial Modeling
Human-in-the-loop
Demonstration
Future Directions
Key Takeaways

## Slide 3

CHAPTER 1 — INTRODUCTION
Why This Experiment?
How does AI-native developement change the way we build spatial applications?
Traditional Bottleneck
Long planning cycles
Scattered project knowledge
Slow idea-to-application cycle
Domain knowledge difficult to translate into code
What AI Agents Change
Ideas become runnable in hours
Shared project context
Rapid idea validation
The bottleneck shifts from building to deciding

## Slide 4

CHAPTER 1 — INTRODUCTION
The Application: Seasonal Wellness Map
Built around China's
24 Solar Terms
(节气)—a traditional calendar of seasonal transitions—the application combines regional climate, dietary guidance, and wellness recommendations.
24 Solar Terms
A traditional calendar marking searsonal transitions and environmental changes, driven by the Sun's annual motion.
Regional Mapping
Provinces are grouped into climate regions for scalable metadata management.
Wellness Guidance
Structured recommentdations for foods, lifestyle, and seasonal health risks.
ArcGIS Integration
An interactive map built with ArcGIS Maps SDK for JavaScript with rich spatial interaction.

## Slide 5

CHAPTER 2 — WORKFLOW
The AI-Native Prototyping Workflow
The project evovled through a lightweight loop:
1. Define
Clarify the problem
（first 4 solar terms）
2. Context
Build shared knowledge
（requests to .md）
3. Prototype
Generate with AI
（cursor - simple workable version）
4. Review
Refine and improve the result
（GeoJSON, debug, mapping）
Key insight:
Better context leads to better AI output.
Two markdown files,
project-overview.md
and
data-structure.md
, makes context reusable across iterations.

## Slide 6

CHAPTER 3 — IDEA TO APPLICATION
Domain Modeling
The project started with a simple idea. AI transformed it into a structured domain model.
Schema Evolution via AI
Core
entities
:
solarTerm
— name, date range, description
region
— province, climate zone
climate
— temperature, humidity, precipitation
foods
— recommended / avoided foods
advice
— seasonal recommendations
riskLevel
— low / medium / high

## Slide 7

CHAPTER 3 — IDEA TO APPLICATIONS
Spatial Modeling
The next step: connect the domain modal to the map.

## Slide 8

CHAPTER 3 — IDEA TO APPLICATION
Human-in-the-Loop: Where Decisions Matter
AI generated the implementation. Human decisions shaped the architechture.
GeoJSON Structure
AI suggested:
Inline GeoJSON
I decided:
External GeoJSON file for maintainability and version control.
Province-to-Region Abstraction
AI suggested:
Province-level model
I decided:
Regional abstraction to support climate queries and future API integration.
ArcGIS Interaction Design
AI generated:
Basic map rendering
I designed:
Layer interactions, pop-ups, and the overal UX.
Design decision
:
Separating
region
from
climate
made the schema extensible.

## Slide 9

CHAPTER 4 — DEMO
Prototype Walkthrough: Seasonal Wellness Map
From an initial prototype to a working spatial application. See the journey below:
Developement Journey
Initial prototype
Basic Interaction
Feature refinement
Final application
1. Initial prototype
Basic working initial app showed up
2. Add ArcGIS Map SDK
Just the map, no interactions.
Bug - the dropdown cannot be clicked; debug: map node covers the dropdown & Cursor browser issue
3. Import GeoJSON, add map iteractions by province & region
Works okay, but pop-up being cut off; map too small; only four solar terms
4. Add all 24 solar terms, timeline by month, current date, map by color, and I18N (EN)
1 - 目前选择器只有夏天的四个，需要扩展到全节气（24）
2 - 每个节气的具体起始月份日期没有，这个需要加上；做成一个按照年来的时间轴timeline最好了，配合dropdown（或者替代dropdown），可以清楚看到春夏秋冬和节气的细分（春夏秋冬用对应的五行颜色区分）；旁边显示，比如夏至是几月几号到几月几号。后续在header上扩展实时天气
3 - 加上对节气的描述，Description
4 - 根据today的日期，自动定位到当前节气
5 - 地图不够大，浏览器里看着很小
6 - 反选feature之后，希望右侧的面板可以回退到空值
7 - pop-up定位在map内，不要cut-off
8 - 希望能够出现按照region对不同城市的颜色分类
9 - 多语言，英文、中文
下一步：
Live weather，接API, 同步实时天气，给出预报；同时给risk alert - 花粉过敏、UV、台风等
九种体质（输入/多选框）
AI chat: “今天，我，适合户外跑步吗”
更多区域：比如国外
Bug - map cannot be interacted
No data:
The pop-up CSS issue:
5. UI/CSS refinement about the timeline, date; map zoom, default extent, fullscreen, etc.
🎬
Next: Live Demo

## Slide 10

CHAPTER 5 — FUTURE DIRECTIONS
From Static Metadata to Dynamic Intelligence
The prototype was designed for
extensibility
—not just a demo
.
These are natural next steps rather than architechtural changes.
Expand Coverage
Scale from 4 to all 24 solar terms and finer regional coverage - all through data updates.
数据能力 - 更多节气
Integrate Live Data APIs
Replace static JSON with live weather and environmental APIs.
数据能力 - 更多实时数据
Context-Aware Reasoning
Understand user context by combining solar terms, weather, and user
profile (age, gender,
constitution
, etc.).
AI能力 - 理解context
Intelligent Spatial Application
Generate personalized wellness guidance that adapts to changing conditions, powered by live data and AI.
AI能力 - 最终输出什么value

## Slide 11

SUMMARY
Key Takeaways
AI-native development is not about replacing engineers—it's about enabling engineers to iterate faster and make better decisions.
Context Is the Lever
Well-structured context improves AI output quality.
Invest in context before code.
Decisions Move Upstream
AI handles implementation; engineers focus on framing, architecture, and review.
High-value work shifts earlier in the cycle.
Data Model Is Architecture
A clean data model outlasts UI and integrations.
The data contract anchors everything.
Design for Evolution
Design every prototype with future evolution in mind.
A good data model enables incremental growth.
References
Cursor documentation:
docs.cursor.com
ArcGIS Maps SDK for JavaScript:
https://developers.arcgis.com/javascript/latest/
中国地图数据集（GeoJSON）：
https://geojson.cn/data/atlas/china#geojson
Gamma

## Slide 12

Thank You

