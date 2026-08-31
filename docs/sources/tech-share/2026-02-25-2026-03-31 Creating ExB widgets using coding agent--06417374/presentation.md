# 2026-03-31 Creating ExB widgets using coding agent - Presentation Text

- Message ID: reply-chain-summary-1771988435688
- Author: Xiaodong Wang
- Posted: 2026-02-25T03:00:35.688Z
- Source files: 1

## SharePoint: 20260331_xiaodong_Creating ExB widgets using coding agent.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/20260331_xiaodong_Creating%20ExB%20widgets%20using%20coding%20agent.pptx?d=w2d7d09fff4204f4184f4996eb28ff640&csf=1&web=1&e=6mamxs&isSPOFile=1&xsdata=MDV8MDJ8fDE3OGM1Nzk2OTkwODQzNjMzYjI5MDhkZThlZDk3OTE2fGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzkxMDUyNjE4MjM3NDA0OTZ8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDNSbFlXMXpMekU1T21RME9EVTFaRFExTURFMFpqUmtaRGxpTURVNE1Ea3hNV1V3Tm1JeE1USmpRSFJvY21WaFpDNXphM2x3WlM5amFHRnVibVZzY3k4eE9Ub3hObU5qT0dReU1qZGtOek0wTkRVM09URXlOV0kyTVRFM1ltUmhNV0kyWlVCMGFISmxZV1F1YzJ0NWNHVXZiV1Z6YzJGblpYTXZNVGMzTVRrNE9EUXpOVFk0T0E9PXw4MTEwNDUxYjRlMmU0MDNkYWY3ZjA4ZGU4ZWQ5NzkxNXw1NTUyODY1MGU1Yjg0MWQwOTE1M2YzYWUyMzYxM2I5YQ%3D%3D&sdata=bWM2OExHeGU0cDBXSTkvRFlyMHV5NWlpd2FPdFA1UVVvTVdvWW9rM1FyTT0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\20260331_xiaodong_Creating ExB widgets using coding agent.pdf

Creating ExB widgets
using coding agent
Xiaodong

-- 1 of 33 --

1
Description

-- 2 of 33 --

2
Create a ‘login’ widget

-- 3 of 33 --

3
Simple ‘login’ widget

-- 4 of 33 --

4
Simple ‘login’ widget

-- 5 of 33 --

• Demo
5
Simple ‘login’ widget

-- 6 of 33 --

• /speckit.constitution
• /speckit.specify
• /speckit.plan
• /speckit.tasks
• /speckit.implement
6
SDD -- Spec Kit

-- 7 of 33 --

7
/speckit.constitution
• It establishes a set of non-negotiable principles
for your project:
 General team standards and guidelines
 Universal security requirements
 ……

-- 8 of 33 --

8
/speckit.constitution
（meta-prompt）
• /speckit.constitution ‘My prompts’
constitution.agent.md
constitution-
template.md
My prompts
constitution.md

-- 9 of 33 --

• /speckit.constitution
9
/speckit.constitution

-- 10 of 33 --

• Define the baseline specification, describe what you want to
build. Focus on the what and why, not on the how (the tech
stack or designs …).
10
/speckit.specify

-- 11 of 33 --

• provide your tech stack, architecture choices and designs…
• Prompts:
For authentication behavior, refer to ‘session-manager.tsx’ and it’s
‘signIn’, ‘signOut’ and ‘switchAccount’ methods (use OAuth2 to
sign in to ArcGIS orgnization), find necessary ‘params’ variables
from system.
11
/speckit.plan

-- 12 of 33 --

• To create an actionable task list from your plan.
• Prompts:
12
/speckit.tasks

-- 13 of 33 --

• To execute all tasks and build your feature according to the plan.
• Prompts:
13
/speckit.implement

-- 14 of 33 --

•
14
Demo

-- 15 of 33 --

15
New login widget

-- 16 of 33 --

•
16
Demo

-- 17 of 33 --

17
New login widget

-- 18 of 33 --

18
Figma MCP

-- 19 of 33 --

19
Figma MCP

-- 20 of 33 --

20
Figma’s Dev Mode to Codebase
Storybook

-- 21 of 33 --

21
Figma’s Dev Mode to Codebase
Code Connect

-- 22 of 33 --

22
New login widget

-- 23 of 33 --

• provide your tech stack, architecture choices and designs…
• Prompts:
For authentication behavior, refer to ‘session-manager.tsx’ and it’s
‘signIn’, ‘signOut’ and ‘switchAccount’ methods (use OAuth2 to sign in
to ArcGIS orgnization), find necessary ‘params’ variables from system.
• This is the ‘Login Widget’ design from Figma:
@https://www.figma.com/design/SrONhm57qGqQhpR7nm2AbV/Widge
t_login_copilot?node-id=4-287&m=dev
• This is the ‘Setting Panel’ design from Figma:
@https://www.figma.com/design/SrONhm57qGqQhpR7nm2AbV/Widge
t_login_copilot?node-id=3-312&m=dev
• This is the ‘Add Link Panel’ design from Figma:
@https://www.figma.com/design/SrONhm57qGqQhpR7nm2AbV/Widge
t_login_copilot?node-id=3-413&m=dev
23
/speckit.plan

-- 24 of 33 --

24
Demo

-- 25 of 33 --

• How to update or change code? depends on scale of the change.
 Change requirements: /specify, /clarify
 Change design: /plan
 Slight changes: update code
• Cleanup after implementation？
• Community Extensions.
• Errors…
25
Questions & Problems

-- 26 of 33 --

26
ExB Developer Edition + Coding Agent
ExB Widgets Factory
I’m ‘ExB Widgets
Factory’

-- 27 of 33 --

27
Notions
Builder
ExB Dev Server
ExB Widget Factory
Create
Edit Deploy

-- 28 of 33 --

28
Notions
Edit
Create
Deploy
Custom Widget Download
Builder
ExB Widget Factory

-- 29 of 33 --

29
ExB Widget Agent (Online)
ExB Widget Agent
ExB Widget Factory Online

-- 30 of 33 --

30
ExB Widget Agent (Local)
ExB Widget Agent
Download
OR
launch.sh
ExB Widget Factory Local
ExB Widget Factory
Builder

-- 31 of 33 --

31
ExB Widget
Agent Online
ExB Widget
Agent Local
ExB Dev Edition
Builder
ExB Widgets Online
ExB Widget Factory

-- 32 of 33 --

32
Thanks

-- 33 of 33 --

