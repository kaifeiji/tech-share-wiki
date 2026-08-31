# 2026-02-03 Skill-based AI Architecture: From Concepts to Practical Applications - Presentation Text

- Message ID: reply-chain-summary-1766525999083
- Author: Calvin Jung
- Posted: 2025-12-23T21:39:59.083Z
- Source files: 1

## SharePoint: 20260210_CalvinJung_Agent-Skills.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/20260210_CalvinJung_Agent-Skills.pptx?d=w9083a08fae564c7e8253cc356a1356c9&csf=1&web=1&e=2PUByR&isSPOFile=1&xsdata=MDV8MDJ8fDM3MzY2ZGQ1M2QwOTQ3NTEwZjFmMDhkZTY4NGEwOGFkfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzkwNjI4NjQzMTU2MTcwNTV8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDNSbFlXMXpMekU1T21RME9EVTFaRFExTURFMFpqUmtaRGxpTURVNE1Ea3hNV1V3Tm1JeE1USmpRSFJvY21WaFpDNXphM2x3WlM5amFHRnVibVZzY3k4eE9Ub3hObU5qT0dReU1qZGtOek0wTkRVM09URXlOV0kyTVRFM1ltUmhNV0kyWlVCMGFISmxZV1F1YzJ0NWNHVXZiV1Z6YzJGblpYTXZNVGMzTURZNE9UWXlPVGt4T1E9PXw1NWI2ZjA0ZmM1ZDE0YTZjNzNkMDA4ZGU2ODRhMDhhY3wwYzg4MGY4ZGM4YzY0Mjg3YjM2ZjM2ZWUwNGU2MzNiMQ%3D%3D&sdata=QTg2M0JEY1Y1UDF1d0lWTnR2cVIxTzZmNUlqWm5ZaVNkNm5oWG1hTXExbz0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\20260210_CalvinJung_Agent-Skills.pdf

preencoded.png
Agent Skill
Calvin Jung
02/10/2026

-- 1 of 17 --

preencoded.png
Agenda
01
What is an Agent Skill?
Features, Structure, vs. Prompts & MCP
02
Installing a Skill
Seamless integration
03
Popular Skills Showcase
Real-world examples
04
Creating Your Own Skill
Empowering customization
05
Summary & Q&A
Key takeaways

-- 2 of 17 --

preencoded.png
What is an Agent Skill?
A modular, self-contained package that extends an AI agent's capabilities
with specialized knowledge, workflows, and tools.
Think of a Skill as an onboarding document for an employee. It tells the
agent how to do a specific job, not just what to do.
Transforms a general-purpose model into a specialized expert (e.g., from
"Generic Coder" to "Angular Architect").

-- 3 of 17 --

preencoded.png
A Rapid History: Agent Skills Evolution
1
Oct 2025: The Big Bang
Anthropic open-sources Agent Skills.
2
Nov 2025: Community Explosion
GitHub stars skyrocket, "Skill vs. Prompt"
debates emerge.
3
Dec 2025: Ecology Emerges
First Skill Stores and public repositories
appear.
4
Jan 2026: Standardization
Agent Skills become the de-facto standard for
specialized AI.
From an open-source release to an industry standard in just three months, Agent Skills rapidly reshaped AI development.

-- 4 of 17 --

preencoded.png
Features of a Skill
Specialized Workflows
Defines multi-step procedures for
complex tasks (e.g., refactoring
legacy React components).
Tool Integrations
Instructions on how to use specific
CLIs, APIs, or data formats.
Domain Expertise
Encapsulates specific business logic,
coding standards, or design systems.
Bundled Resources
Includes scripts, templates, and reference docs directly in
the package.
Progressive Disclosure
Smartly loads information only when needed to save context
window space.

-- 5 of 17 --

preencoded.png
Skill Folder Structure
skill-name/├── SKILL.md # The Brain (Required)│
├── YAML Metadata # Name & Description (Trigger)│ └──
Instructions # The "How-To" Guide└── Bundled Resources/ #
The Toolkit (Optional) ├── scripts/ # Python/Bash scripts
(Deterministic tasks) ├── references/ # Docs/Schemas
(Loaded on demand) └── assets/ # Templates/Icons
(Used in output)

-- 6 of 17 --

preencoded.png
Inside a Skill Package: The Four Layers
Layer 4: Scripts
Executable files: Never loaded into
context.
Layer 3: References
External Markdown: Hidden until specifically needed.
Layer 2: Content
Markdown Body: Hidden until triggered.
Layer 1: Metadata
YAML Frontmatter: Always visible to agent's router.
This layered architecture enables efficient, token-optimized loading and execution.

-- 7 of 17 --

preencoded.png
Prompt / Skill / MCP
Feature System Prompt Agent Skill MCP (Model Context Protocol)
Definition Fixed instructions at start Modular executable unit Standard for external tools
Scalability Limited (Context Window) Unlimited (1000s skills) Limited (Tool Count)
Token Cost High (Every turn) Low (On trigger) Medium/High (Tools always visible)
Loading Strategy Always On (Static) On-Demand (Lazy) Always On (Tool definitions)
Best For Simple, static instructions Complex, dynamic tasks Standard API calls
Agent Skills revolutionize the token economy by remaining dormant until needed, significantly reducing costs and enhancing scalability.

-- 8 of 17 --

preencoded.png
How to Install Skills
1
AI IDEs
Integrate skills within your development environment:
• Claude
• VS Code
• Cursor
• …
2
Agent Frameworks
Incorporate skills into your agent-based applications
• Claude Agent SDK
• Vercel Agent SDK
• pip install agent-skill-sdk
Installation Methods: Copy-Paste skill content directly

-- 9 of 17 --

preencoded.png
Where to Find & Download Skills
Official Anthropic Skills Repository
Official public repository for Agent Skills maintained by Anthropic
https://github.com/anthropics/skills
Claude Skills Library
Curated collection of featured and community skills with descriptions and use cases
https://mcpservers.org/claude-skills
Awesome Agent Skills
Community-curated list of skills, tools, tutorials, and capabilities for AI agents
https://github.com/heilcheng/awesome-agent-skills

-- 10 of 17 --

preencoded.png
Popular Skills Showcase
skill-creator
The Meta-Skill: guides skill development, validation, and packaging.
typescript-pro
Language Expert: enforces type safety, modern ES2023+ features.
angular-architect
Framework Specialist: knows Angular patterns (Standalone, Signals, RxJS).
react-best-practice
Performance Guru: focuses on render optimization, hook patterns, Next.js.
frontend-design
The Implementer: writes distinct HTML/CSS/Code, avoids "AI Slop".
notebooklm
The Researcher: tailored for Google's NotebookLM, reduces hallucinations.
From code generation to research and design, the Agent Skill ecosystem is rapidly expanding.

-- 11 of 17 --

preencoded.png
Creating Your Own Skill
Unlock the potential of AI agents by building custom skills tailored to your specific needs. The process is designed to be in tuitive
and powerful, ensuring your agent can perform tasks with precision and efficiency.
Real-World Application: survey123-js-api
Consider the survey123-js-api skill as a concrete example. This skill was developed to enable an agent to interact with Esri's
Survey123 JavaScript API. Key steps in its creation involved:
• Understanding the API: Deep diving into the Survey123 JavaScript API documentation to identify core functionalities.
• Structuring the Skill: Designing the skill's commands and parameters to reflect the API's methods in an agent -friendly format.
• Adding Examples: Crafting practical examples that demonstrate how the skill should be used, encapsulating API knowledge and
best practices.
This process ensured that the agent could leverage Survey123's capabilities effectively, without needing to learn the API fro m
scratch every time.

-- 12 of 17 --

preencoded.png
Case Study: Building survey123-js-api Skill
1	Use 'skill-creator' to convert survey123-js-api documentation into a
skill:
• Survey123 JS API:
https://developers.arcgis.com/survey123/api-reference/web-
app/
• A JavaScript API library for embedding Survey123 surveys into
webpages with interactive functions and properties
• Surveys only require an ArcGIS Online form item ID for
embedding
• Important: Surveys may be shared privately or to organization
only, requiring user authentication
• Reference ArcGIS Online OAuth2 documentation for
authentication flow:
https://developers.arcgis.com/documentation/security-and-
authentication/user-authentication/oauth-credentials-
user/location-platform/
• Goal: Users should be able to use the survey123-js-api skill in
their own development environment with AI assistance,
leveraging natural language to interact with the API
2 Create an app using survey123-js-api that embeds survey
(bdd63ca640dd4a3e9a1599eb59044afd)
• After form loads, pass browser.agent information to the first
question in the survey
3	Enhance survey123-js-api skill with form.json understanding:
• Add knowledge of form structure including portalUrl,
layerName, header, subHeader
• Document question properties: id, name, type, fieldLength,
label, description, defaultValue, isRequired
• Include validation rules, calculations, visibility expressions,
and input masks
4 Add rules to form_schema.md and api_method.md:
• Form.questions has hierarchical structure (e.g., questions
nested under page nodes)
• survey123webform.getQuestions() only returns top-level
questions
• When searching by question name, must recursively check for
nested questions nodes
• Continue searching down the hierarchy until the target
question is found
5	Update skill files to use modern event handling:
• Use .on()/.off() methods for event listeners (e.g.,
.on('formLoaded', callback))
• Avoid deprecated methods like setOnFormLoaded() and
setOnFormSubmit()
• Document all supported events and their usage patterns 6 Building an Interactive Application
• Use survey123-js-api skill to create an app
• Embed survey with ID: bdd63ca640dd4a3e9a1599eb59044afd
• Pass today's date to "untitled question 1"
• Listen to questionChanged event
• Add timestamp to user input and pass back to the question
7	Enhanced Callback Structure
• Use skill-creator to modify survey123-js-api skill
• Add questionValueChanged callback object with properties:
◦ field: string (question name)
◦ formId: string (form item id)
◦ path: string (path to the question from the form)
◦ trigger: string (which method triggered the value
change event)
◦ type: string (value change type)
◦ value: any (question changed value)
8 Update with Latest API
• Update the interactive app based on latest survey123-js-api
changes
• Refactor questionValueChanged implementation
• Ensure compatibility with current API version
9	Integrate Community Examples
• Parse and integrate demo source code from GitHub repository

-- 13 of 17 --

preencoded.png

-- 14 of 17 --

preencoded.png
Real-World Examples: survey123-js-api in Action
Example 1: Dark Theme Survey Application
Create a web app using survey123-js-api skill that:
- Embeds survey with item ID: ebbcb23108d54b04a946613f384c36d6
- Applies dark theme styling to the survey
- Demonstrates theme customization capabilities
Example 2: Map-Driven Survey Data Collection
Build an interactive application combining arcgis-js-api and survey123-js-api:
- Left side: Interactive map with satellite imagery basemap
- Right side: Survey form
- Map features: Load US population layer
- Interaction: Listen to map click events
- Data flow: Extract feature attributes from clicked location
- Auto-populate: Pass population count to 'untitled_question_1' in the survey

-- 15 of 17 --

preencoded.png
Agent Skills: Key Takeaways
Advantages of Agent Skills
• Modular and reusable knowledge packages
• Seamless integration across AI IDEs (Claude, ChatGPT, etc.)
• Efficient token usage compared to system prompts
• Easy to share and collaborate within teams
• Progressive disclosure of information
Important Considerations
• Security: Skills execute scripts and code - only download from
trusted sources
• Verify skill authenticity before installation
• Review skill contents for security risks
• Keep skills updated from reliable repositories
Universal Compatibility
• Works across all major AI IDEs
• No vendor lock-in
• Consistent experience regardless of platform
Building Project-Specific Skills
• Create custom skills for your team's standards:
◦ PR review guidelines and checklists
◦ Coding style and conventions
◦ Design patterns and best practices
◦ Naming conventions and standards
• Standardize workflows across your team
• Improve consistency and quality

-- 16 of 17 --

preencoded.png
https://www.deeplearning.ai/short-courses/agent-skills-with-anthropic/

-- 17 of 17 --

