# Bard from Google - Presentation Text

- Message ID: reply-chain-summary-1679446976795
- Author: Zheng Li
- Posted: 2023-03-22T01:02:56.795Z
- Source files: 1

## SharePoint: Conversational-AI-in-the-Transformer-Era.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/10-26-2021%20Conversational%20AI%20in%20the%20Transformer%20Era%20-%20Zheng%20Li/Conversational-AI-in-the-Transformer-Era.pptx?d=w616d08bf806e40669c225c559a6f28b3&csf=1&web=1&e=h0HAb3&isSPOFile=1&xsdata=MDV8MDF8fGQ4ZTI1NzhmMWI0ZTQ1ZWVhZTQyMDhkYjJhNzEyYzk4fGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzgxNTA0Mzc3NzA5MzE3Nzh8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxNVFkzT1RRME5qazNOamM1TlRzeE5qYzVORFEyT1RjMk56azFPekU1T2pFMlkyTTRaREl5TjJRM016UTBOVGM1TVRJMVlqWXhNVGRpWkdFeFlqWmxRSFJvY21WaFpDNXphM2x3WlE9PXw4MTE1MWQ4NTJmOWI0MWE2YWU0MjA4ZGIyYTcxMmM5OHw0ODBkYTIwZGQ4YjU0OWVkYWM2NDA0YmQyZjk5M2I0Yw%3D%3D&sdata=QndqZ3VUY2RhUTFoZWtieTZpdWZuL29LMW4zQjJieTlxNGZ1TkdlM3c1TT0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\Conversational-AI-in-the-Transformer-Era.pdf

Conversational AI in the
Transformer Era
Li, Zheng | 2021.10.26

-- 1 of 28 --

Outline
Chatbot and Conversational AI
Traditional Chatbot framework
Transformer and End-to-end Learning
Meena and LaMDA
Blenderbot
The evolution of Transformer-based Models
Problems and Concerns
Q&A

-- 2 of 28 --

Chatbots in
a nutshell
• What is a Chatbot? Chat + Robot
Graphical user interface, application
Description automatically generated

-- 3 of 28 --

Conversational AI
vs
Chatbots
• Task-oriented or Chit-chat
• Closed domain or Open domain

-- 4 of 28 --

Pre-
Transformer
era
superstar
XiaoIce
https://arxiv.org/pdf/1812.08989v1.pdf

-- 5 of 28 --

The arrival of the
“Cybertronians”
https://arxiv.org/abs/1706.03762

-- 6 of 28 --

The arrival of the
“Cybertronians”

-- 7 of 28 --

The arrival of the
“Cybertronians”

-- 8 of 28 --

Meena from Google
EVOLVED TRANSFORMER
(VIA NAS)
SSA METRIC PERPLEXITY CORRELATION END-TO-END MODEL

-- 9 of 28 --

Meena - model
• A transformer-based model
with 2.6 B params Params be like…
y = ax + b
https://arxiv.org/abs/2001.09977

-- 10 of 28 --

Meena - model
• The Evolved Transformer (ET) is from the
Neural Architecture Search (NAS)

-- 11 of 28 --

Meena – Human Evaluation Metric
• SSA = Sensibleness + Specificity (Average)
• Sensibleness:
• Does it make sense?
• Specificity:
• Is it specific?
“今天食堂菜好吃吗？”
“一会儿去扔飞盘” （doesn’t make sense）
“还行” (make sense but not specific)
“今天的黄焖鸡不错” (make sense and specific)

-- 12 of 28 --

Meena – Perplexity Correlation
• Perplexity: auto metric (not from human evaluation)
SSA has strong
correlation
with perplexity

-- 13 of 28 --

LaMDA – “Enhanced Meena”
Sensibleness
Specificity
Interestingness
Factuality (not “hallucinate”)

-- 14 of 28 --

LaMDA – “Enhanced Meena”

-- 15 of 28 --

Blenderbot from Facebook
BLENDING
SKILLS
GENERATION
STRATEGY
ACUTE-EVAL OPEN SOURCE

-- 16 of 28 --

Blenderbot from Facebook
Blending Skills (BST)
• Personality
• Knowledge
• Empathy
Generation Strategies
ACUTE-Eval
• Who would you prefer to talk to for
a long convo?
• Which speaker sounds more human? https://arxiv.org/abs/2004.13637

-- 17 of 28 --

Blenderbot – compare to Meena
WIN
WIN

-- 18 of 28 --

Blenderbot – battle with Kuki
Wires on fire - Telegraph India

-- 19 of 28 --

Blenderbot 2.0
• Long-term memory
• Search the internet

-- 20 of 28 --

Blenderbot – open sourced

-- 21 of 28 --

The Evolution of Transformer-based
(Chatbot) Models
Transformer
(Architecture)
2017.08
GPT-1
2018.06
GPT-2
2019.02
Meena chatbot
2020.01
BlenderBot
2020.04
GPT-3
2020.05
LaMDA chatbot
2021.06
BlenderBot 2.0
2021.07

-- 22 of 28 --

Concerns
and
Problems
Bias and hate speeches
Safety and security
Privacy

-- 23 of 28 --

Concerns
and
Problems
• Google’s AI Principles
• https://www.blog.google/technology/ai/
ai-principles/
• Fakebooks’ Guidelines
• https://arxiv.org/pdf/2006.12442.pdf

-- 24 of 28 --

On human(-like)…agent
• “…we aim to build an agent that is
preferred on average to an alternative
human speaking partner in open
conversation…We note that this is
different from passing a Turing test
(Turing, 1950): we do not wish
to fool humans into believing
our agent is human, but instead that
our agent should be enjoyed
as a speaking partner,
which we believe is a simpler problem.”
(Roller, S. 2020 Open-Domain Conversational Agents: Current Progress,
Open Problems, and Future Directions)

-- 25 of 28 --

References
• Towards a Conversational Agent that Can Chat About…Anything
• https://arxiv.org/abs/2001.09977
• A state-of-the-art open source chatbot
• https://arxiv.org/abs/2004.13637
• LaMDA: our breakthrough conversation technology
• AI at Google: our principles
• Blender Bot 2.0: An open source chatbot that builds long-term
memory and searches the internet
• https://arxiv.org/abs/2006.12442
• Bot Battle Highlights: Facebook Blenderbot vs. Pandorabots Kuki
• https://arxiv.org/abs/1706.03762
• Applying AutoML to Transformer Architectures
• https://lifearchitect.ai/timeline/
• What Is a Chatbot? What It’s Used for and Why It’s Important
• https://arxiv.org/abs/2004.08449
• https://zhuanlan.zhihu.com/p/57532328
• 端到端的开域聊天机器人技术

-- 26 of 28 --

Q&A

-- 27 of 28 --

Thanks

-- 28 of 28 --

