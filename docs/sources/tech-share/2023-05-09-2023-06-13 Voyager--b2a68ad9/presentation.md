# 2023-06-13 Voyager - Presentation Text

- Message ID: reply-chain-summary-1683629622055
- Author: Willy Li
- Posted: 2023-05-09T10:53:42.055Z
- Source files: 1

## SharePoint: Voyager_LLM_20230613_ZhijunLi.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/06-13-2023%20Voyager%20-%20Zhijun/Voyager_LLM_20230613_ZhijunLi.pptx?d=w010e71cab4764c488e8ce3b1f30dfe4d&csf=1&web=1&e=a39BQ1
- Local source: data\teams\files\Voyager_LLM_20230613_ZhijunLi.pdf

VOYAGER
Li Zhijun(2023-06-13)

-- 1 of 25 --

Contents
What is Voyager Voyager components Voyager performance

-- 2 of 25 --

Voyager
An Open-Ended Embodied Agent
with Large Language Models

-- 3 of 25 --

Agent to
Minecraft

-- 4 of 25 --

Powered by GPT
GPT
Hi, I am Voyager

-- 5 of 25 --

Voyager
Components
Automatic Curriculum
Skill Library
Iterative Prompting Mechanism
Self-Verification

-- 6 of 25 --

Voyager Components
Self-Verification

-- 7 of 25 --

Automatic
Curriculum

-- 8 of 25 --

Input Prompt to GPT
• Directives encouraging diverse behaviors and
imposing constraints
• The agent’s current state
• Previously completed and failed tasks
• Additional context

-- 9 of 25 --

GPT-4 Generated Tasks

-- 10 of 25 --

Skill Library

-- 11 of 25 --

Input Prompt to GPT
• Guidelines for code generation
(Your function will be reused for building more complex functions.
Therefore, you should make it generic and reusable)
• Control primitive APIs, and relevant skills
• The generated code from the last round, environment
feedback, execution errors, and critique
• The agent’s current state
• Chain-of-thought prompting

-- 12 of 25 --

Skill Library Process

-- 13 of 25 --

Iterative
Prompting
Mechanism

-- 14 of 25 --

Iterate executing code
• Environment feedback
(I cannot make an iron chestplate because I need:7 more iron
ingots)
• Execution errors
• Self-verification

-- 15 of 25 --

Refine Program

-- 16 of 25 --

Voyager
System
GPT3.5/4 Text-embedding-ada
MineDojo
Mineflayer Python

-- 17 of 25 --

-- 18 of 25 --

-- 19 of 25 --

-- 20 of 25 --

Run Voyager

-- 21 of 25 --

Other LLM Agents
• ReAct, chain-of-thought prompting
• Reflecxion, base on ReAct, self-reflection
• AutoGPT, decomposing a high-level goal into
multiple subgoals

-- 22 of 25 --

Voyager Performance

-- 23 of 25 --

References
Voyager: An Open-Ended Embodied Agent with Large Language Models
Voyager: An Open-Ended Embodied Agent with Large Language Models(PDF)
MineDojo Building Open-Ended Embodied Agents with Internet-Scale Knowledge
Create Minecraft bots with a powerful, stable, and high level JavaScript API
Text-embedding-ada-002, New and improved embedding model
Text-embedding-ada-002, New and improved embedding model
OpenAI API references

-- 24 of 25 --

Thank you

-- 25 of 25 --

