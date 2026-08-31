# 2024-11-05 Overview of the AI Coding Assistant - Presentation Text

- Message ID: reply-chain-summary-1726021933907
- Author: Yixin Huo
- Posted: 2024-09-11T02:32:13.907Z
- Source files: 1

## SharePoint: 11-05-2024 Overview of the AI Coding Assistant - Yixin Huo.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/General/TechShare/11-05-2024%20Overview%20of%20the%20AI%20Coding%20Assistant%20-%20Yixin%20Huo/11-05-2024%20Overview%20of%20the%20AI%20Coding%20Assistant%20-%20Yixin%20Huo.pptx
- Local source: data\teams\files\11-05-2024 Overview of the AI Coding Assistant - Yixin Huo.pptx

## Slide 1

AI Coding Assistant Overview
Yixin Huo

## Slide 2

1. Why We Need to Pay Attention to Coding Assistants
AI in software development 2024 survey
2024
stackoverflow
Developer Survey | AI
2. LLMs and Product Integration
Models
IDE & Plugin
AI-Powered Search ( RAG )
AI Software Platform
3. Training Data and Benchmarks
4. Tips for Using AI in Coding
Outline

## Slide 3

AI in software development 2024 survey
2024
stackoverflow
Developer Survey | AI
Artificial Intelligence Index Report 2024 - Stanford University
Coding Assistants Surveys

## Slide 5

AI
In
Work

## Slide 6

AI
In
Work

## Slide 7

Trust

## Slide 8

Trust

## Slide 9

AI
In the Development Workflow

## Slide 10

AI
In the Development Workflow

## Slide 11

AI Writes Over 25% Of Code At Google—What Does The Future Look Like For Software Engineers?

## Slide 12

=>
Brief History
Models
IDE & Plugin & RAG
AI Software Platform
LLMs and Product Integration

## Slide 13

Brief history of AI for code generation
Credit to
Josh Payne
Pre-LLM era:
RNNs and search
Early applications:
GPT-3, Codex, GitHub Copilot
Actually write code now:
GPT-3.5, GPT-4, OSS LLMs
AI x software engineering:
Agents and integrated workflows
CodeNN (Iyer et al., 2016)
Neural Attention Model
Code summarization
Aroma (Luan et al, 2019)
Code search (early copilot)
Code2Seq (Alon et al., 2019)
Encoder-Decoder
Better code summarization

## Slide 14

Brief history of AI for code generation
Pre-LLM era:
RNNs and search
Early applications:
GPT-3, Codex, GitHub Copilot
Actually write code now:
GPT-3.5, GPT-4, OSS LLMs
AI x software engineering:
Agents and integrated workflows
2021
June

## Slide 15

Brief history of AI for code generation
Pre-LLM era:
RNNs and search
Early applications:
GPT-3, Codex, GitHub Copilot
Actually write code now:
GPT-3.5, GPT-4, OSS LLMs
AI x software engineering:
OpenAI o1, Agents and integrated workflows
2023
March

## Slide 16

Pre-LLM era:
RNNs and search
Early applications:
GPT-3, Codex, GitHub Copilot
Actually write code now:
GPT-3.5, GPT-4, OSS LLMs
AI x software engineering:
OpenAI o1, Agents and integrated workflows
Brief history of AI for code generation
2024

## Slide 17

Brief History
=> Models
IDE & Plugin
AI Software Platform
LLMs and Product Integration

## Slide 18

Models
A Survey on Large Language Models for Code Generation
Open
Source
/ Private
Base Models / Instruct-tuned models
Code
LLaMa
Code
LLaMa
- Python
Encoder-Decoder / Decoder
-Only
Code to Code/Text
Text to Code

## Slide 19

Models (private)

## Slide 20

Models (
open-source
)

## Slide 21

Brief History
Models
=> IDE & Plugin
AI Software Platform
LLMs and Product Integration

## Slide 22

IDE & Plugin
IDE
Migrations
RAG / Chat
Issues & Test
Docs

## Slide 23

Brief History
Models
IDE & Plugin
=> AI Software Platform
LLMs and Product Integration

## Slide 24

AI Software Platform
-
GitHub Spark
Without needing to write or deploy any code.
An
NL-based editor
, which allows easily describing your ideas, and then refining them over time
A
managed runtime environment
, which hosts your sparks, and provides them access to data storage, theming, and LLMs
A PWA-enabled dashboard, which lets you manage and launch your sparks from anywhere

## Slide 25

AI Software Platform
-
Replit
Agent
A computer for every idea:
With instant environments, you get access to a computer for every branch, idea, or feature.
Focus on building, we‘ll handle the rest
:
Manage all of your cloud services in one place.

## Slide 26

=> Training Data
Benchmarks
Training Data and Benchmarks

## Slide 27

Training Data

## Slide 28

Training Data
=> Benchmarks
Training Data and Benchmarks

## Slide 29

Benchmarks
paperswithcode
Benchmark Tasks
HumanEval
, MBPP
Competitions
AlphaCode
by DeepMind (Li et al., Dec 2022) created
CodeContests
, a dataset of compiled competitive programming problems.
Other examples: the LSAT, USMLE,
AlphaGeometry
Repository
RepoEval
,
Stack-Repo

## Slide 30

Benchmarks
paperswithcode
Scenario
Benchmark
Size
PL
Date
Link
General
HumanEval
164
Python
Jul-21
https://huggingface.co/datasets/openai_humaneval
General
HumanEval
+
164
Python
May-23
https://huggingface.co/datasets/evalplus/humanevalplus
General
HumanEvalPack
164
6
Aug-23
https://huggingface.co/datasets/bigcode/humanevalpack
General
MBPP
974
Python
Aug-21
https://huggingface.co/datasets/mbpp
General
MBPP+
378
Python
May-23
https://huggingface.co/datasets/evalplus/mbppplus
General
CoNaLa
596.88K
Python
May-18
https://huggingface.co/datasets/neulab/conala
General
Spider
8034
SQL
Sep-18
https://huggingface.co/datasets/xlangai/spider
General
CONCODE
104K
Java
Aug-18
https://huggingface.co/datasets/AhmedSSoliman/CONCOD
General
ODEX
945
Python
Dec-22
https://huggingface.co/datasets/neulab/odex
General
CoderEval
460
Python, Java
Feb-23
https://github.com/CoderEval/CoderEval
General
ReCode
1138
Python
Dec-22
https://github.com/amazon-science/recode
General
StudentEval
1749
Python
Jun-23
https://huggingface.co/datasets/wellesley-easel/StudentEval
Competitions
APPS
10000
Python
May-21
https://huggingface.co/datasets/codeparrot/apps
Competitions
CodeContests
13610
C++, Python, Java
Feb-22
https://huggingface.co/datasets/deepmind/code_contests
Data Science
DSP
1119
Python
Jan-22
https://github.com/microsoft/DataScienceProblems
Data Science
DS-1000
1000
Python
Nov-22
https://huggingface.co/datasets/xlangai/DS-1000
Data Science
ExeDS
534
Python
Nov-22
https://github.com/Jun-jie-Huang/ExeDS
Multilingual
MBXP
12.4K
13
Oct-22
https://huggingface.co/datasets/mxeval/mbxp
Multilingual
Multilingual HumanEval
1.9K
12
Oct-22
https://huggingface.co/datasets/mxeval/multi-humaneval
Multilingual
HumanEval-X
820
Python, C++, Java, JavaScript, Go
Mar-23
https://huggingface.co/datasets/THUDM/humaneval-x
Multilingual
MultiPL-E
161
18
Aug-22
https://huggingface.co/datasets/nuprl/MultiPL-E
Multilingual
xCodeEval
5.5M
11
Mar-23
https://github.com/ntunlp/xCodeEval
Reasoning
MathQA-X
5.6K
Python, Java, JavaScript
Oct-22
https://huggingface.co/datasets/mxeval/mathqa-x
Reasoning
MathQA-Python
23914
Python
Aug-21
https://github.com/google-research/google-research
Reasoning
GSM8K
8.5K
Python
Oct-21
https://huggingface.co/datasets/gsm8k
Reasoning
GSM-HARD
1.32K
Python
Nov-22
https://huggingface.co/datasets/reasoning-machines/gsm-hard
Repository
RepoEval
3573
Python, Java
Mar-23
https://paperswithcode.com/dataset/repoeval
Repository
Stack-Repo
200
Java
Jun-23
https://huggingface.co/datasets/RepoFusion/Stack-Repo
Repository
Repobench
27K
Python, Java
Jan-23
https://github.com/Leolty/repobench
Repository
EvoCodeBench
275
Python
Mar-24
https://huggingface.co/datasets/LJ0815/EvoCodeBench
Repository
SWE-bench
2294
Python
Oct-23
https://huggingface.co/datasets/princeton-nlp/SWE-bench
Repository
CrossCodeEval
10K
Python, Java, TypeScript, C#
Oct-23
https://github.com/amazon-science/cceval
Repository
SketchEval
20355
Python
Mar-24
https://github.com/nl2code/codes

## Slide 31

Benchmarks - Dataset Card for OpenAI
HumanEval
The
HumanEval
dataset released by OpenAI includes 164 programming problems. They were handwritten to ensure not to be included in the training set of code generation models.

## Slide 32

Benchmarks – Google MBPP
The benchmark consists of around 1,000 crowd-sourced Python programming problems.
Each problem consists of a task description, code solution and 3 automated test cases.
As described in the paper, a
subset
of the data has been hand-verified by us.

## Slide 33

=> My AI Assistant
Tips
Tips for Using AI in Coding

## Slide 34

Tips for Using AI in Coding
>
Using code generation wisely
Credit to Joshua
Morony
Avoid
DO

## Slide 35

Tips for Using AI in Coding
>
Prompt engineering is still important
Avoid
Please help me create a function to find the shared element.
DO
Write a JavaScript function that identifies common elements. The input is array of numbers.
Try using
Sudolang
when you have a complex question
Principled Instructions are All You Need
(
Bsharat
et al., December 2023)

## Slide 36

Tips for Using AI in Coding
>
Avoid assigning tasks to AI that are already clearly defined.
Avoid
Finish this for loop, find all objects have
isReady
=false
Replace all “AA” as “AB”
DO
Optimize the performance of this function.
var.css
have all color
css
variables, replace all old
scss
variable and static color value in this file.

## Slide 37

Tips for Using AI in Coding
>
let’s get into the habit of using AI in our everyday lives
Avoid
Whoa, this task is pretty tricky for me. How about we bring in AI to help out?
DO
Check the naming in code.
Find performance issue / A11y / ...
Demo or test code
e.g. Create a python script help me test the Azure OpenAI
tts
module, I have endpoint
url
deployment name and key

## Slide 38

The best way
to deal with change is to not be too set in your ways. Just dive in, try to get it, and keep learning. That’s the trick!

## Slide 39

Copyright © 2024 Esri. All rights reserved.

