# 2023-07-25 Prompt Engineering - Presentation Text

- Message ID: reply-chain-summary-1687158922442
- Author: Bing'An Chen
- Posted: 2023-06-19T07:15:22.442Z
- Source files: 1

## SharePoint: Prompt_Engineering.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/08-01-2023%20Prompt%20Engineering%20-%20Bing%27An%20Chen/Prompt_Engineering.pptx?d=wc368e514271c4b8ea0b7fb98aa06f9f9&csf=1&web=1&e=Sr0LPk
- Local source: data\teams\files\Prompt_Engineering.pdf

Prompt Engineering
Aug. 1st
Bing’An

-- 1 of 29 --

OUTLINE
◼INTRODUCTION OF PROMPTS
◼BASICS OF PROMPTING
◼ELEMENTS OF A PROMPT
◼TECHNIQUES IN PROMPT ENGINEERING
◼PROMPT ENGINEERING IN ARTS
◼SEVERAL THOUGHTS
2

-- 2 of 29 --

What is it?
Prompt engineering is a
new technique that utilizes
large language models like
ChatGPT to generate
content or code simply
from natural language
prompts.
INTRODUCTION OF PROMPT ENGINEERING
3

-- 3 of 29 --

The ‘Unrecognized’ Prompt
✘ Command Prompt
✗ is typically displayed as a greater than sign
followed by a blinking cursor, e.g. C:>
✗ indicates that the system is ready to accept
command input from the user.
✗ it executes various operations.
✗ allows the user to interact with the
computer
4

-- 4 of 29 --

INTRODUCTION OF PROMPT ENGINEERING
5
Why is it so important?
It has made prompt
engineering accessible to
anyone, allowing people to
leverage AI for a wide range
of applications just by
providing the right prompts.
✘ Democratizes AI
✘ Rapid Prototyping
✘ Customization
✘ Low Barrier

-- 5 of 29 --

SIGNIFICANCES OF PROMPT ENGINEERING
✘ Democratizes AI
Prompt engineering opens AI
capabilities to a broader audience
beyond experts. Anyone can guide
language models with intuitive
prompts instead of needing deep
technical skills. This makes AI more
accessible.
Before the emergence of LMM
1. Collect and preprocess training data
2. Design the model architecture
3. Write model code
4. Train the model
5. Evaluate and tune
6. Deploy and test
But Now,
PROMPT ENGINEERING!
6
Prompt engineering is essentially conducting
targeted training of models temporarily using natural language

-- 6 of 29 --

Leading Actor
Anthropic Claude
More Up to date, but hard to get API
7
OpenAI ChatGPT/GPT 3.5
Playground, most complete API

-- 7 of 29 --

BASICS OF PROMPTING
✘ The language model usually outputs a continuation of
strings that make sense given the context
8

-- 8 of 29 --

BASICS OF PROMPTING
✘ Add Descriptions/Tasks to your prompt to make it
clear to read/understand.
9

-- 9 of 29 --

ZERO/FEW-SHOT FORMATTING
✘ Prompts in previous pages are referred to zero-shot
prompting: providing a prompt to an AI system
without any prior fine-tuning, relying solely on the
capabilities of the pre-trained model.
✘ Few-shot prompting with formats are more popular.
10

-- 10 of 29 --

ELEMENTS OF A PROMPT
11
OUTPUT INDICATOR
TONES
INSTRUCTION
INPUT DATA
CONTEXT
DESIRED APPROACHES
Be Specific
Internal/External/Additional
Data or Question
Functionalities
Type/Format
Feelings/Attitudes

-- 11 of 29 --

TECHNIQUES IN
PROMPT ENGINEERING
Chain-of-Thought
Tree of Thoughts
CRISPE Framework
12

-- 12 of 29 --

Chain-of-Thought
Chain-of-thought (CoT) prompting enables complex reasoning
capabilities through intermediate reasoning steps.
13

-- 13 of 29 --

A Simple Math Problem For Instance
14

-- 14 of 29 --

Calculate Step By Step
15

-- 15 of 29 --

Given The Result Directly?
16 Link to Chat

-- 16 of 29 --

Tree of Thoughts
a framework that generalizes over chain-of-thought
prompting and encourages exploration over thoughts
17

-- 17 of 29 --

18

-- 18 of 29 --

Roadmap of TOT(Tree of Thoughts)
19
1 3 5
4	2
Brainstorming Strategies Expanding on Strategies Repeat
Evaluating Pros and Cons Deciding on the Best
Approach

-- 19 of 29 --

SAMPLE PROMPT FOR TOT
✘ Assume there are three different experts answering this
question.
✘ Each expert writes down the first step they would take
to think about the question and shares it with everyone.
✘ Then, each expert writes down their next step and shares
it. This continues until all experts have written down all of
their steps for thinking through the question.
✘ As soon as anyone notices an expert's step is incorrect,
that expert must leave. The question is...
20

-- 20 of 29 --

CRISPE Prompt Framework
21
Capacity and Role
Defining the role or capacity
in which you want LMM to
function.
Insight
Necessitates providing any
necessary background or
contextual information.
the core of your prompt:
What are you asking ChatGPT
to do? Be specific.
Statement and Personality
Ask LMM to provide multiple
responses or examples, then
choose the best.
Experiment
CR
SP E
I

-- 21 of 29 --

An Example
Steps Examples Given
Capacity and Role
As a software development expert and professional blogger on machine learning
frameworks, the audience for this blog is technical professionals interested in the latest
machine learning advancements.
Insight Provide a comprehensive overview of the most popular machine learning frameworks,
including their pros and cons.
Statement Demonstrate how these frameworks have been successfully applied across industries
through real-world examples and case studies.
Personality When answering questions, incorporate the writing styles of Andrej Karpathy, Francois
Chollet, Jeremy Howard, and Yann LeCun.
Experiment Please provide me with multiple different examples.
22

-- 22 of 29 --

23
Link to Chat

-- 23 of 29 --

Not Only LLM…
loseup shot of raising a blade, detailed face, star
wars warfare, cinematic contour lighting, in the
style of detailed crowd scenes, earthy naturalism,
teal and yellow, frostpunk, interior scenes, cinestill
50d --ar 21:9 —style raw
24
laser cannon beam, star wars warfare, cinematic
contour lighting, in the style of detailed crowd
scenes, earthy naturalism, teal and yellow,
frostpunk, interior scenes, cinestill 50d --ar 21:9 —
style raw

-- 24 of 29 --

Not Only LLM…
Humans attached to computer by wired, detailed
face, star wars warfare, cinematic contour lighting,
in the style of detailed crowd scenes, earthy
naturalism, teal and yellow, frostpunk, interior
scenes, cinestill 50d --ar 21:9 —style raw
25
Cinematic Shot, Crystal Object in the middle of
circular room, star wars warfare, earthy
naturalism, teal and yellow, frostpunk, interior
scenes, cinestill 50d --ar 21:9 —style raw

-- 25 of 29 --

Midjourney AI Artist - @Nicolas Neubert
26

-- 26 of 29 --

SEVERAL ENDING THOUGHTS ON PROMPT ENGINEERING
⚫ We still have an advantage in this industry.
⚫ Pure rational thinking alone can no longer adapt to the changing
circumstances.
⚫ Keep learning, trying and sharing.
27

-- 27 of 29 --

THANKS!
Tame the chaos.
28

-- 28 of 29 --

References
1. Prompt Engineering Guide | Prompt Engineering Guide (promptingguide.ai)
2. CRISPE — ChatGPT Prompt Engineering Framework | by Denys
Dinkevych | Medium
3. [2305.10601] Tree of Thoughts: Deliberate Problem Solving with Large Language Models (arxiv.org)
4. mattnigh/ChatGPT3-Free-Prompt-List: A free guide for learning to create ChatGPT3 Prompts
(github.com)
29

-- 29 of 29 --

