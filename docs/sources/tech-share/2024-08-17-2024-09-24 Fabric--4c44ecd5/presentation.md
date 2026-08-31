# 2024-09-24 Fabric - Presentation Text

- Message ID: reply-chain-summary-1723860696727
- Author: Shengtao Ding
- Posted: 2024-08-17T02:11:36.727Z
- Source files: 1

## SharePoint: fabric.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/09-24-2024%20Fabric%20-%20Shengtao%20Ding/fabric.pptx?d=w7d988d03141f4e3daaf21f3206c571ce&csf=1&web=1&e=hoXnl9
- Local source: data\teams\files\fabric.pdf

Fabric
Shengtao Ding
2024.09.24
https://github.com/danielmiessler/fabric

-- 1 of 19 --

Agenda
• Background of Fabric
• What is Fabric
• How to use
• Features and Advantages of Fabric

-- 2 of 19 --

Background
• A million different prompts, but it's hard to discover new ones, know
if they are good or not, and manage different versions of the ones we
like.
• We're not doing tech for the sake of tech or AI for the sake of AI.
• We're thinking about what we are trying to do daily regarding the
problems we're trying to solve and the challenges we're trying to
overcome.

-- 3 of 19 --

-- 4 of 19 --

What is Fabric
• Fabric is an open-source framework for augmenting humans using AI.
• It provides a modular framework for solving specific problems using a
crowdsourced set of AI prompts that can be used anywhere.

-- 5 of 19 --

Pattern 0
open ai llama azure gemini grocq anthropic
Patterns
User command line
Pattern 1 Pattern 2 Pattern N	…
LLMs
Result
Find a pattern
Find a LLM

-- 6 of 19 --

Patterns

-- 7 of 19 --

How to use
• Install Fabric
• Input from keybord(general)
• Input from clipboard
• Input from Youtube
• Using multi-patterns
• Custom pattern
• Integrated into Obsidian note book

-- 8 of 19 --

Installation
• install go language
https://go.dev/doc/install
• download fabric
go install github.com/danielmiessler/fabric@latest
• setup fabric
fabric --setup
https://github.com/danielmiessler/fabric

-- 9 of 19 --

Input from keyboard (general)
fabric --pattern ai what is LLMs
fabric --pattern write_micro_essay what is LLMs

-- 10 of 19 --

Input from clipboard
Pbpaste | fabric --pattern summarize
Get-Clipboard | fabric --pattern summarize
Mac Linux:
Windows:

-- 11 of 19 --

Input from Youtube
yt https://youtu.be/UbDyjIIGaxQ | fabric --pattern extract_wisdom
Need YouTube API key when installing

-- 12 of 19 --

Using multi-patterns
Get-clipboard | fabric --pattern summarize --pattern write_essay

-- 13 of 19 --

Custom Pattern
• Change the pattern doc directly
• Using command line

-- 14 of 19 --

Integrated into Obsidian note book
yt https://youtu.be/UbDyjIIGaxQ | fabric --pattern extract_wisdom --output ‘fabric.md’
Obsidian download - Sharpen your thinking
Fabric plug-in

-- 15 of 19 --

Features and Advantages
• Pre-designed patterns
• Simplifies AI interaction
• Reusability
• You can customize patterns

-- 16 of 19 --

Limitations
• Context
• GUI
• Chinese

-- 17 of 19 --

Refs
• GitHub - danielmiessler/fabric
• Introducing Fabric — A Human AI Augmentation Framework - YouTube
• Fabric: The Best AI Integration Tool For Obsidian (youtube.com)
• You've been using AI Wrong (youtube.com)
• Fabric：使用人工智能增强人类能力的开源框架，涵盖了51个常用生活工作场景高效辅助，大大地提升工作生活效率，哔哩哔哩
_bilibili
• Atera's AI: So Good, IT Teams Can't Believe It's Real (youtube.com)

-- 18 of 19 --

Thanks

-- 19 of 19 --

