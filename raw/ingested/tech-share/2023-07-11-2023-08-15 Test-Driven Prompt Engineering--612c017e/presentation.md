# 2023-08-15 Test-Driven Prompt Engineering - Presentation Text

- Message ID: reply-chain-summary-1689042194477
- Author: Yixin Huo
- Posted: 2023-07-11T02:23:14.477Z
- Source files: 1

## SharePoint: 2023_08_techshare.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/2023_08_techshare.pptx
- Local source: data\teams\files\2023_08_techshare.pptx

## Slide 1

Test-Driven Prompt Engineering
YixinHuo

## Slide 2

OUTLINE
TDD ( Test Driven Development )
Test-driven in prompt
e
ngineering
Areas to focus & testing tools
My prompt workflow

## Slide 3

Part A
TDD - Test Driven Development
Test-driven in prompt engineering
Areas to
Focus
&
Testing
tools
My
Prompt
workflow

## Slide 4

Test Driven Development
Is a software development practice
Write Tests First
: Before writing any code, automated test cases are created to define the expected functionality.
Write and Pass Code
: Next, the minimal amount of code is written to pass the newly created tests. Once the tests are passed, you can move on to the next step.
Refactor and Repeat
: After passing the tests, the code is refactored to improve its structure and efficiency.

## Slide 5

Part B
Test-driven in Prompt Engineering
Areas to
Focus
&
Testing
tools
My
Prompt
workflow
TDD ( Test Driven Development )

## Slide 6

Different
Prompt Software
ChatGPT
,
Midjourney
,
C
laude
AI-powered chat interface that generates human-like text based on context and past conversations.
AI writing
a
ssistant:
Grammarly
The AI communication assistant that’s up to speed on your context and preferred writing style.

## Slide 7

Prompt crafting and Prompt engineering
Crafting
Use AI models to receive useful and relevant responses.
Allows users to refine their questions and receive better results.
Engineering
I
nvolves a more systematic and technical approach to designing and building systems, applications, or products that leverage AI models like GPT.
Engineers iteratively test and evaluate the performance of prompts, refining them for optimal results within a specific context.

## Slide 8

Why the test is essential in prompt engineering
P
robabilistic and often unpredictable nature
Little differences in prompt
will amplify
unpredictable
A different response will
destroy the whole workflow
USER INTERFACE
SOFTWARE FRAMEWORK
PROMPT RESULT
PROMPT
LLM

## Slide 9

Factors in the prompt that can significantly alter the response
Different keywords (or more description).
The formatting and ordering of the context can change the answer.
Emphasizing certain words, such as adding "IMPORTANT!" in front of something or capitalizing a word.
The role you gave.
Too much format and placeholder can lead to AI confusion.
The "engine” or the "temperature

## Slide 10

Different keywords in Midjourney

## Slide 11

Factors in the prompt that can significantly alter the response
Different keywords (or more description).
The formatting and ordering of the context can change the answer.
Emphasizing certain words, such as adding "IMPORTANT!" in front of something or capitalizing a word.
The role in the prompt.
Too much format and placeholder can lead to AI confusion.
The "engine” or the "temperature

## Slide 12

UI Designer vs
Graphic Designer
vs Survey Designer
UI Designer
Graphic Designer
Survey Designer
Report your whale sightings by completing this survey. The data submitted by you and other citizen scientists will assist with tracking whale migrations and other behavior.

## Slide 13

Factors in the prompt that can significantly alter the response
Different keywords (or more description).
The formatting and ordering of the context can change the answer.
Emphasizing certain words, such as adding "IMPORTANT!" in front of something or capitalizing a word.
The role you gave.
Too much format and placeholder can lead to AI confusion.
The “engine” or the “temperature
”

## Slide 14

Too much format and placeholder can lead to AI confusion.
V2 - Prompt Design Survey
Survey designer
Bullet point
V1 - Prompt Design Survey
Workflow
Design Survey
Survey123 JSON format
Convert your design into Survey123 Format
V2 – Create Simple JSON
JSON creator
Survey123 JSON schema
Create simple JSON

## Slide 15

Factors in the prompt that can significantly alter the response
Different keywords (or more description).
The formatting and ordering of the context can change the answer.
Emphasizing certain words, such as adding "IMPORTANT!" in front of something or capitalizing a word.
The role you gave.
Too much format and placeholder can lead to AI confusion.
The "engine” or the "temperature”

## Slide 16

Changeling in prompt software
AI systems are inherently unpredictable, making it necessary to rigorously test prompts to understand their
behavior
and outcomes better.
AI systems are complex, and their outcomes depend on numerous factors, such as engine, model version, temperature, and prompt variations.
The risks associated with AI systems, such as biases and ethical concerns, make testing essential.
Allows prompt engineers to constantly update and improve their prompts, ensuring that the AI system remains effective and relevant.
Handling complexity
Reducing risk
Embracing unpredictability
Continuous improvement

## Slide 17

Part C
Areas to focus & testing tools
My
Prompt
workflow
TDD ( Test Driven Development )
Test-driven in prompt engineering

## Slide 18

Areas to Focus
Prompt Content
Prompt as code, prompt template
Prompt unit test
Prompt analyze tool
Prompt management tool
Prompt Runtime
Format LLM result:
typechat
Performance monitor and A/B testing
Prompt Result
P
romptfoo
New Prompt
1. Prompt Content
2. Prompt Runtime
3
. Prompt Result
Deploy?
Improve
Test

## Slide 19

1. Test Prompt Content
Prompt as code, prompt template
Prompt unit test
Prompt analyze tool
Prompt management tool
New Prompt
1. Prompt Content
2. Prompt Runtime
3
. Prompt Result
Deploy?

## Slide 20

Tools – Prompt Content
Prompt as Code,
Prompt Unit Test
Prompt as Code -
Prompt templates
Promptrix
:
github.com/Stevenic/promptrix
Prompt unit test
Test with content filter database or API
Midjourney
style group

## Slide 21

Tools – Prompt Content
Betterprompt
=>
github.com/krrishdholakia/betterprompt
C
alculates the perplexity of the text using the
OpenAI
GPT-3 API. It returns the perplexity as a float.
Over a wide range of tasks, we show that the lower the perplexity of the prompt (i.e. closer to zero) is, the better the prompt is able to perform the task.
Sample
perplexity
Is this example correct English usage?
25.79
Is this example using English correctly?
25.46
Is this example correct English?
25.33
Is this the example in correct English?
25.00
Is English in this example correct?
24.90

## Slide 22

Tools – Prompt Content
Prompt management tool =>
promptperfect
clickprompt
vidura.ai
Prompt history
Prompt playground
Shareable prompt lib
Collaborate, rating, and comment
Compare outputs from multiple models

## Slide 23

1. Test Prompt Runtime
Format LLM result
Performance monitor and A/B testing
New Prompt
1. Prompt Content
2. Prompt Runtime
3
. Prompt Result
Deploy?
Improve Prompt
Test

## Slide 24

Tools
-
Prompt
Runtime
Typechat
:
microsoft.github.io/
TypeChat
Is a library that makes it easy to build natural language interfaces using types.
Define
Response
Type
Send Request
Get JSON Response with Type

## Slide 25

Tools
-
Prompt
Runtime
Typechat
:
microsoft.github.io/
TypeChat
User Input
LLM
TypeChat
Converter
JSON Res
Result
Request Prompt
User Input
System prompt
JSON type schema
Repair Prompt
Validation error
TypeChat
Validate
Error
Pass

## Slide 26

Tools
-
Prompt
Runtime
Typechat
:
microsoft.github.io/
TypeChat

## Slide 27

Tools
-
Prompt
Runtime
LangSmith
smith.langchain.com
A unified platform for debugging, testing, evaluating, and monitoring your LLM applications
Log LLM call at each step
Tracking token usage
Tracking and debug
Understanding users

## Slide 28

1. Test Prompt Result
promptimize
p
romptfoo
prompts-royale
New Prompt
1. Prompt Content
2. Prompt Runtime
3
. Prompt Result
Deploy?
Improve Prompt
Test

## Slide 29

Tools -
Prompt Result
promptimize
preset.io/blog/introducing-promptimize
Is a toolkit designed to support prompt engineering and evaluation.
Define “prompts cases” as code
Attach evaluation functions
Generate prompt variations dynamically
Execute and rank across engines
Report on prompt performance

## Slide 30

Tools -
Prompt Result
promptimize
preset.io/blog/introducing-promptimize

## Slide 31

Tools -
Prompt Result
promptimize
preset.io/blog/introducing-promptimize
E
valuation functions are assumed to return a value between 0 and 1.
Evaluation
by LLM prompt
Save test results or generate a report

## Slide 32

Tools -
Prompt Result
p
romptfoo
github.com
/
promptfoo
/
promptfoo
I
s a tool for testing and evaluating LLM output quality.

## Slide 33

Tools -
Prompt Result
prompts-royale
github.com
/
meistrari
/prompts-royale
Automatic prompt generation
Automatic test cases generation
Monte Carlo Matchmaking + ELO Rating
Everything is customizable
Ranking by LLM with prompt

## Slide 34

Changeling in prompt software
A well-designed software test case should consistently produce the same result. However, in prompt engineering, the outcome is inherently probabilistic.
Conventional unit tests in TDD yield binary results – either success or failure – and any failures are expected to be addressed. On the other hand, prompt engineering test cases may demonstrate varying degrees of success.
S
oftware test cases often have objective, quantifiable criteria to determine success or failure. However, in prompt engineering, evaluating the quality of generated responses may involve subjective judgments.
Determinism
Probabilistic Outcomes
Binary
Gradual Results
Objective
Subjective Evaluation

## Slide 35

Part D
My Prompt workflow
TDD ( Test Driven Development )
Test-driven in prompt engineering
Areas to Focus & Testing tools

## Slide 36

Prompt idea => Prompt test => Batter prompt
prompt idea
Use
prompts
Run the new prompt with
Airtable
script plugin
Save the result in
Airtable
Test history
Test by code
Export result into CSV
Analyze by LLM
Analyze

## Slide 37

Thanks
Q&A

## Slide 38

Copyright © 2023 Esri. All rights reserved.

