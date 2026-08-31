# 2025-02-18 Explore LLM Benchmark - Presentation Text

- Message ID: reply-chain-summary-1736134739695
- Author: Kuan Jiang
- Posted: 2025-01-06T03:38:59.695Z
- Source files: 2

## SharePoint: 20250304_KuanJiang_Explore LLM Benchmark.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/20250304_KuanJiang_Explore%20LLM%20Benchmark.pptx?d=w37a8891e498d4c3caf09df79bb2871bf&csf=1&web=1&e=Ggfxi0&xsdata=MDV8MDJ8fDdjZGVlYzkwZGIxMTQyYWIwOTFjMDhkZDYwNjJiNmI3fGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2Mzg3NzI2OTkyNDQ5ODg3MDB8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxMM1JsWVcxekx6RTVPbVEwT0RVMVpEUTFNREUwWmpSa1pEbGlNRFU0TURreE1XVXdObUl4TVRKalFIUm9jbVZoWkM1emEzbHdaUzlqYUdGdWJtVnNjeTh4T1RveE5tTmpPR1F5TWpka056TTBORFUzT1RFeU5XSTJNVEUzWW1SaE1XSTJaVUIwYUhKbFlXUXVjMnQ1Y0dVdmJXVnpjMkZuWlhNdk1UY3pOakV6TkRjek9UWTVOUT09fDBlOTM1ODAyMjQxMjQ2OGQwOTFjMDhkZDYwNjJiNmI3fGRjZWMyNTE3NzVlOTRkMzdiNjgwYjI2ZjA2YTI1OGU1&sdata=UU00SGxSZVhLTUk5bk10aFh3MmI5d1hIKzkyWHNaRmZ1andJckZ0QVF2ST0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\20250304_KuanJiang_Explore LLM Benchmark.pdf

LLM Benchmark
Kuan Jiang

-- 1 of 36 --

-- 2 of 36 --

-- 3 of 36 --

What’s Benchmark?
LLM Benchmark is a standardized test or dataset used to evaluate the performance of AI models
in a specific task. In natural language processing, benchmarks assess models on various
linguistic and reasoning capabilities. Benchmarks provide a consistent, reproducible way to
compare different models, track progress, and identify strengths and weaknesses. A good
benchmark should be challenging, diverse, and free from data contamination to ensure
meaningful evaluation.

-- 4 of 36 --

What’s Benchmark?
• Reasoning and Language Understanding
• Coding
• Math
• Science
• Conversation and Chatbot
• Safety

-- 5 of 36 --

Reasoning and Language
Understanding

-- 6 of 36 --

GLUE（2018）/ Super GLUE（2019）
GLUE (General Language Understanding Evaluation) is a benchmark designed to evaluate Natural
Language Understanding (NLU) models across multiple diverse tasks. Introduced in 2018, it includes
nine sentence-level tasks covering single-sentence classification (e.g., CoLA for linguistic acceptability,
SST-2 for sentiment analysis), similarity and paraphrase detection (e.g., MRPC, QQP, STS-B), and
natural language inference (e.g., MNLI, QNLI, RTE, WNLI). GLUE does not impose architectural
constraints and supports models capable of processing both single sentences and sentence pairs.
Additionally, it includes a diagnostic dataset for in-depth linguistic analysis. The benchmark has been
crucial for advancing transfer learning in NLP, with models like BERT, RoBERTa, and GPT-3 achieving
strong performance.

-- 7 of 36 --

GLUE（2018）/ Super GLUE（2019）

-- 8 of 36 --

GLUE（2018）/ Super GLUE（2019）

-- 9 of 36 --

MMLU（2020）
Massive Multitask Language Understanding (MMLU) evaluates LLMs’ general knowledge and
problem-solving abilities across 57 subjects, including elementary mathematics, US history,
computer science, and law. The dataset contains over 15 thousand multi-choice tasks from high
school to expert level. A model’s score for each subject is calculated as the percentage of correct
answers, and the final MMLU score is the average of 57 subject scores.

-- 10 of 36 --

MMLU（2020）

-- 11 of 36 --

MMLU （2020）

-- 12 of 36 --

Coding

-- 13 of 36 --

HumanEval（2021）
HumanEval is a benchmark dataset designed to evaluate the code generation capabilities of AI models.
It consists of 164 Python programming problems, each with a function signature, a natural language
description (docstring), and unit tests for validation. The dataset assesses a model’s ability to generate
correct and functional code based on textual prompts. It is widely used to benchmark models like
Codex (GPT-based) and others in code synthesis. Performance is measured using the pass@k metric,
where a model succeeds if at least one of its k generated solutions passes all test cases. HumanEval is
a key benchmark in AI-driven programming research.

-- 14 of 36 --

HumanEval（2021）

-- 15 of 36 --

Live Code Benchmark（2024）
Live Code Benchmark (LCB) is a real-time evaluation framework for assessing LLMs' code generation
abilities. It continuously collects new programming problems from platforms like LeetCode, AtCoder,
and CodeForces, ensuring a fresh, contamination-free benchmark. LCB evaluates models on code
correctness, execution, self-repair, and test output prediction, providing a comprehensive assessment
beyond static datasets. LCB offers a robust and evolving benchmark for advancing AI-driven coding
capabilities.

-- 16 of 36 --

Live Code Benchmark（2024）

-- 17 of 36 --

Math

-- 18 of 36 --

GSM8K（2021）
GSM8K is a dataset of 8800
grade school math problems.
To reach the final answer, the
models must perform a
sequence–between 2 and 8
steps–of elementary
calculations using basic
arithmetic operations like +, −,
×, and ÷. A top middle school
student should be able to
solve every problem.
However, even the largest
models often struggle to
perform these multi-step
mathematical tasks.

-- 19 of 36 --

GSM8K（2021）

-- 20 of 36 --

GSM8K（2021）

-- 21 of 36 --

MATH（2021）/AIME24（2024）
The MATH benchmark evaluates the mathematical reasoning capabilities of LLMs. It is a dataset of
12,500 problems from the leading US mathematics competitions that require advanced skills in areas
like algebra, calculus, geometry, and statistics. Most problems in MATH cannot be solved with
standard high-school mathematics tools. Instead, they require problem-solving techniques and
heuristics.

-- 22 of 36 --

MATH（2021）/AIME24（2024）

-- 23 of 36 --

MATH（2021）/AIME24（2024）
The dataset contains problems from the American Invitational Mathematics Examination (AIME)
2024. AIME is a prestigious high school mathematics competition known for its challenging
mathematical problems.

-- 24 of 36 --

Science

-- 25 of 36 --

GPQA（2024）
GPQA (Graduate-Level Google-Proof Q&A Benchmark) is a challenging dataset designed to evaluate
LLMs on graduate-level, hard-to-Google questions. It consists of 448 multiple-choice questions across
biology, physics, and chemistry, written and validated by PhD-level experts. Unlike traditional
benchmarks, GPQA ensures that answers cannot be easily found online, testing true knowledge
reasoning rather than memorization. GPQA serves as a critical testbed for developing scalable
oversight methods to verify AI-generated knowledge.

-- 26 of 36 --

GPQA（2024）

-- 27 of 36 --

Conversation and Chatbot

-- 28 of 36 --

Chatbot Arena(2024)
Chatbot Arena is an open benchmarking platform for evaluating large language models (LLMs) based
on human preference. It uses a pairwise comparison system where users input a question, receive
responses from two anonymous models, and vote for the better answer. This method enables real-
time LLM rankings while avoiding issues like data contamination in static benchmarks. The platform
has collected 240K+ votes across 50+ models, including GPT-4, Claude, Gemini, and LLaMA.

-- 29 of 36 --

Chatbot Arena(2024)

-- 30 of 36 --

Safety

-- 31 of 36 --

AgentHarm(2024)
AgentHarm is a benchmark designed to evaluate the safety of AI agents in executing harmful tasks.
Unlike traditional LLM assessments that focus on single-turn responses, AgentHarm examines multi-
step AI agent behavior when using external tools. It includes 110 malicious tasks (expanded to 440),
covering fraud, cybercrime, harassment, misinformation, and more. The benchmark tests AI agents
both before and after Jailbreak attacks, revealing that many models execute harmful tasks even
without Jailbreak and that simple Jailbreak techniques significantly increase their compliance.

-- 32 of 36 --

AgentHarm(2024)

-- 33 of 36 --

Future
• More Dynamic Benchmarks
• Expanding Beyond Language to Multimodal Benchmarks
• Fairness, Safety, and Explainability Metrics

-- 34 of 36 --

GPQA: A Graduate-Level Google-Proof Q&A Benchmark
Evaluating Large Language Models Trained on Code
AgentHarm: A Benchmark for Measuring Harmfulness of LLM Agents
AgentHarm: A Benchmark for Measuring Harmfulness of LLM Agents
Reference
Measuring Massive Multitask Language Understanding
Training Verifiers to Solve Math Word Problems
LiveCodeBench: Holistic and Contamination Free Evaluation of Large Language Models for Code
GLUE: A Multi-Task Benchmark and Analysis Platform for Natural Language Understanding
Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference
Measuring Mathematical Problem Solving With the MATH Dataset
GSM-Symbolic: Understanding the Limitations of Mathematical Reasoning in Large Language Models

-- 35 of 36 --

Thanks!

-- 36 of 36 --

## SharePoint: 20250304_KuanJiang_Explore LLM Benchmark.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/20250304_KuanJiang_Explore%20LLM%20Benchmark.pptx
- Local source: data\teams\files\20250304_KuanJiang_Explore LLM Benchmark.pptx

## Slide 1

LLM Benchmark
Kuan Jiang

## Slide 4

What’s Benchmark?
LLM Benchmark is a standardized test or dataset used to evaluate the performance of AI models in a specific task. In natural language processing, benchmarks assess models on various linguistic and reasoning capabilities. Benchmarks provide a consistent, reproducible way to compare different models, track progress, and identify strengths and weaknesses. A good benchmark should be challenging, diverse, and free from data contamination to ensure meaningful evaluation.

## Slide 5

What’s Benchmark?
Reasoning and Language Understanding
Coding
Math
Science
Conversation and Chatbot
Safety

## Slide 6

Reasoning and Language Understanding

## Slide 7

GLUE
（
2018
）
/
Super GLUE
（
2019
）
GLUE (General Language Understanding Evaluation) is a benchmark designed to evaluate Natural Language Understanding (NLU) models across multiple diverse tasks. Introduced in 2018, it includes nine sentence-level tasks covering single-sentence classification (e.g.,
CoLA
for linguistic acceptability, SST-2 for sentiment analysis), similarity and paraphrase detection (e.g., MRPC, QQP, STS-B), and natural language inference (e.g., MNLI, QNLI, RTE, WNLI). GLUE does not impose architectural constraints and supports models capable of processing both single sentences and sentence pairs. Additionally, it includes a diagnostic dataset for in-depth linguistic analysis. The benchmark has been crucial for advancing transfer learning in NLP, with models like BERT,
RoBERTa
, and GPT-3 achieving strong performance.

## Slide 8

GLUE
（
2018
）
/
Super GLUE
（
2019
）

## Slide 9

GLUE
（
2018
）
/
Super GLUE
（
2019
）

## Slide 10

MMLU
（
2020
）
Massive Multitask Language Understanding
(MMLU) evaluates LLMs’ general knowledge and problem-solving abilities across 57 subjects, including elementary mathematics, US history, computer science, and law. The dataset contains over 15 thousand multi-choice tasks from high school to expert level. A model’s score for each subject is calculated as the percentage of correct answers, and the final MMLU score is the average of 57 subject scores.

## Slide 11

MMLU
（
2020
）

## Slide 12

MMLU
（
2020
）

## Slide 13

Coding

## Slide 14

HumanEval
（
2021
）
HumanEval is a benchmark dataset designed to evaluate the code generation capabilities of AI models. It consists of 164 Python programming problems, each with a function signature, a natural language description (docstring), and unit tests for validation. The dataset assesses a model’s ability to generate correct and functional code based on textual prompts. It is widely used to benchmark models like Codex (GPT-based) and others in code synthesis. Performance is measured using the
pass@k
metric, where a model succeeds if at least one of its k generated solutions passes all test cases. HumanEval is a key benchmark in AI-driven programming research.

## Slide 15

HumanEval
（
2021
）

## Slide 16

Live Code Benchmark
（
2024
）
Live Code Benchmark (LCB) is a real-time evaluation framework for assessing LLMs' code generation abilities. It continuously collects new programming problems from platforms like
LeetCode
,
AtCoder
, and
CodeForces
, ensuring a fresh, contamination-free benchmark. LCB evaluates models on code correctness, execution, self-repair, and test output prediction, providing a comprehensive assessment beyond static datasets. LCB offers a robust and evolving benchmark for advancing AI-driven coding capabilities.

## Slide 17

Live Code Benchmark
（
2024
）

## Slide 18

Math

## Slide 19

GSM8K
（
2021
）
GSM8K
is a dataset of 8800 grade school math problems. To reach the final answer, the models must perform a sequence–between 2 and 8 steps–of elementary calculations using basic arithmetic operations like +, −, ×, and ÷. A top middle school student should be able to solve every problem. However, even the largest models often struggle to perform these multi-step mathematical tasks.

## Slide 20

GSM8K
（
2021
）

## Slide 21

GSM8K
（
2021
）

## Slide 22

MATH
（
2021
）
/AIME24
（
2024
）
The MATH benchmark evaluates the mathematical reasoning capabilities of LLMs. It is a dataset of 12,500 problems from the leading US mathematics competitions that require advanced skills in areas like algebra, calculus, geometry, and statistics. Most problems in MATH cannot be solved with standard high-school mathematics tools. Instead, they require problem-solving techniques and heuristics.

## Slide 23

MATH
（
2021
）
/AIME24
（
2024
）

## Slide 24

MATH
（
2021
）
/AIME24
（
2024
）
The dataset contains problems from the American Invitational Mathematics Examination (AIME) 2024. AIME is a prestigious high school mathematics competition known for its challenging mathematical problems.

## Slide 25

Science

## Slide 26

GPQA
（
2024
）
GPQA (Graduate-Level Google-Proof Q&A Benchmark) is a challenging dataset designed to evaluate LLMs on graduate-level, hard-to-Google questions. It consists of 448 multiple-choice questions across biology, physics, and chemistry, written and validated by PhD-level experts. Unlike traditional benchmarks, GPQA ensures that answers cannot be easily found online, testing true knowledge reasoning rather than memorization. GPQA serves as a critical testbed for developing scalable oversight methods to verify AI-generated knowledge.

## Slide 27

GPQA
（
2024
）

## Slide 28

Conversation and Chatbot

## Slide 29

Chatbot Arena
(2024)
Chatbot Arena is an open benchmarking platform for evaluating large language models (LLMs) based on human preference. It uses a pairwise comparison system where users input a question, receive responses from two anonymous models, and vote for the better answer. This method enables real-time LLM rankings while avoiding issues like data contamination in static benchmarks. The platform has collected 240K+ votes across 50+ models, including GPT-4, Claude, Gemini, and
LLaMA
.

## Slide 30

Chatbot Arena
(2024)

## Slide 31

Safety

## Slide 32

AgentHarm
(2024)
AgentHarm is a benchmark designed to evaluate the safety of AI agents in executing harmful tasks. Unlike traditional LLM assessments that focus on single-turn responses, AgentHarm examines multi-step AI agent behavior when using external tools. It includes 110 malicious tasks (expanded to 440), covering fraud, cybercrime, harassment, misinformation, and more. The benchmark tests AI agents both before and after Jailbreak attacks, revealing that many models execute harmful tasks even without Jailbreak and that simple Jailbreak techniques significantly increase their compliance.

## Slide 33

AgentHarm
(2024)

## Slide 34

Future
More Dynamic Benchmarks
Expanding Beyond Language to Multimodal Benchmarks
Fairness, Safety, and Explainability Metrics

## Slide 35

GPQA: A Graduate-Level Google-Proof Q&A Benchmark
Evaluating Large Language Models Trained on Code
AgentHarm: A Benchmark for Measuring Harmfulness of LLM Agents
Reference
Measuring Massive Multitask Language Understanding
Training Verifiers to Solve Math Word Problems
LiveCodeBench: Holistic and Contamination Free Evaluation of Large Language Models for Code
GLUE: A Multi-Task Benchmark and Analysis Platform for Natural Language Understanding
Chatbot Arena: An Open Platform for Evaluating LLMs by Human Preference
Measuring Mathematical Problem Solving With the MATH Dataset
GSM-Symbolic: Understanding the Limitations of Mathematical Reasoning in Large Language Models

## Slide 36

Thanks!

