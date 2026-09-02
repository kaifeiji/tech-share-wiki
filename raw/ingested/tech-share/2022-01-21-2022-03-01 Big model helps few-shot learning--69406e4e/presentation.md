# 2022-03-01 Big model helps few-shot learning - Presentation Text

- Message ID: reply-chain-summary-1642734567909
- Author: Yue Zhao
- Posted: 2022-01-21T03:09:27.909Z
- Source files: 1

## SharePoint: Yue_Few-shot-learning in NLP.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/03-01-2022%20Few%20shot%20learning%20in%20NLP%20-%20Yue/Yue_Few-shot-learning%20in%20NLP.pptx?d=w2bf274fc47f1411493c4586c9111db7e&csf=1&web=1&e=10DXwo
- Local source: data\teams\files\Yue_Few-shot-learning in NLP.pdf

Prompt learning in NLP
2022-3-1
Yue Zhao

-- 1 of 95 --

CONTENTS
00 Pre-train，fine-tune model in NLP
01 The origin of prompt learning
02 Automatically Construct Prompt
03 Continuous Prompt
04 Prompt as the 4th Paradigm for NLP

-- 2 of 95 --

Recent NLP tasks got substantial gains

-- 3 of 95 --

Q：Can we train a similar Language
model like that？

-- 4 of 95 --

-- 5 of 95 --

Q：Can we take advantage of
existing models like GPT-3？

-- 6 of 95 --

-- 7 of 95 --

Step 1 : Model
Y = W * X
Step 2 : Target
1 = W * 2
Step 3: Initialize
Y = 0.1 * X
Step 4 : calculate output & error
1<-----0.2 = 0.1 * 2
Step 6 : n backpropagations，we got 0.5 as W：
Y = 0.5 * X
Step 5 : backpropagation & adjust the parameters:
1<-----0.4 = 0.2 * 2

-- 8 of 95 --

Step 7 : If some one told you the initial value of W should be around 0.47
Y = 0.47 * X
Step 8 : Then you will complete the task with only 1-2 steps
1<--------0.94 = 0.47 * 2
Pre-trained model
Fine tune

-- 9 of 95 --

Pre-training

-- 10 of 95 --

Masked Language Modeling (MLM)
Next Sentence Prediction (NSP) Sentiment Analysis

-- 11 of 95 --

Fine-tuning
https://zhuanlan.zhihu.com/p/130913995
https://skimai.com/fine-tuning-bert-for-sentiment-analysis/
Bert softmax Downstream task softmax

-- 12 of 95 --

-- 13 of 95 --

Q：What is the problem of “pre-
training and fine-tuning” mode？

-- 14 of 95 --

-- 15 of 95 --

The origin of prompt learning	01

-- 16 of 95 --

Few-shot
14,192,122 images (as of July 2020) Few data samples
Boston
terrier
?
French
bulldog

-- 17 of 95 --

Q：How to do Few-Shot Learning for
NLP system?

-- 18 of 95 --

A：2020, GPT-3 paper (Language models
are few shot learners)

-- 19 of 95 --

How to remove
fine-tuning
• Meta-learning（In-context-learning）
• Large scale transformers

-- 20 of 95 --

Traditional fine-tuning （Not used in GPT-3）	In-context learning
10-100
1
0

-- 21 of 95 --

-- 22 of 95 --

PET GPT3
AutoPrompt
P-tuning

-- 23 of 95 --

Pattern-Exploiting Training （PET）
Pattern: It was__.
Verbalizer: V(great)=positive, V(bad)=negative
PVP（pattern-verbalizer pairs）
Input:
T1: This was the best pizza I’ve ever had.
T2: You can get better sushi for half the price.
T3: Pizza was average. Not worth the price.
《Exploiting Cloze Questions for Few Shot Text Classification and Natural Language Inference》， 21 Jan 2020
Combining PVPs
4 patterns
5 verbalizers

-- 24 of 95 --

Pattern-Exploiting Training （PET）
• Semi-supervised training procedure
1. reformulates input examples as cloze-
style
2. assign soft labels to a large set of
unlabeled examples
3. standard supervised training is
performed on the resulting training set
《Exploiting Cloze Questions for Few Shot Text Classification and Natural Language Inference》， 21 Jan 2020

-- 25 of 95 --

Pattern-Exploiting Training （PET）
• Semi-supervised training procedure
1. reformulates input examples as
cloze-style
《Exploiting Cloze Questions for Few Shot Text Classification and Natural Language Inference》， 21 Jan 2020

-- 26 of 95 --

Pattern-Exploiting Training （PET）
• Semi-supervised training procedure
1. reformulates input examples as cloze-
style
2. assign soft labels to a large set of
unlabeled examples
《Exploiting Cloze Questions for Few Shot Text Classification and Natural Language Inference》， 21 Jan 2020

-- 27 of 95 --

Pattern-Exploiting Training （PET）
• Semi-supervised training procedure
1. reformulates input examples as cloze-
style
2. assign soft labels to a large set of
unlabeled examples
3. standard supervised training is
performed on the resulting training
set
《Exploiting Cloze Questions for Few Shot Text Classification and Natural Language Inference》， 21 Jan 2020

-- 28 of 95 --

The iterative variant of PET （iPET）

-- 29 of 95 --

PET with Multiple Tokens
• 《It‘s Not Just Size That Matters: Small Language Models Are Also Few-Shot Learners》，15 Sep 2020

-- 30 of 95 --

• https://github.com/bojone/Pattern-
Exploiting-Training （PET中文测试）
直接利用现成的MLM模型效
大量无标签数据
小量标签数据
小量标签数据+大量无标签数据

-- 31 of 95 --

Workflow for Prompting Methods
✓ Prompt Construction
✓ Answer Construction
✓ Answer Prediction
✓ Answer-Label Mapping

-- 32 of 95 --

Prompting for Sentiment Classification
✓ Task Description:
 Input: sentence x;
 Output: emotional polarity of it
( i . e . , ☺ v.s  ) .
Input: x = I love this movie.

-- 33 of 95 --

Step 1: Prompt Construction
✓ Transform x into prompt x’
through following two steps:
 Defining a template with two slots:
[x] and [z];
Template: [x]
Overall, it was a
[z] movie.
Input: x = I love this movie.

-- 34 of 95 --

Step 1: Prompt Construction
✓ Transform x into prompt x’
through following two steps:
 Defining a template with two slots:
[x] and [z];
Template: [x]
Overall, it was a
[z] movie.
Input: x = I love this movie.
Require
human effort

-- 35 of 95 --

Step 1: Prompt Construction
✓ Transform x into prompt x’
through following two steps:
 Defining a template with two slots:
[x] and [z];
 Instantiate slot [x] with input text.
Input: x = I love this movie.
Template: [x]
Overall, it was a
[z] movie.
Prompting: x’ = I love this movie.
Overall, it was a [z] movie.

-- 36 of 95 --

Step 2: Answer Construction
Build a mapping function
between answers and class labels.
 ☺ ->
fantastic
  -> boring
Template: [x]
Overall, it was a
[z] movie.
Input: x = I love this movie.
Prompting: x’ = I love this movie.
Overall, it was a [z] movie.
Answer:
{fantastic:
☺ ,
boring:
}label answer

-- 37 of 95 --

Step 3: Answer Predicting
✓ Given a prompt，predict the
answer [z].
 Choose a suitable pretrained
language model;
Template: [x]
Overall, it was a
[z] movie.
Input: x = I love this movie.
Answer:
{fantastic:
☺ ,
boring:
}Prompting: x’ = I love this movie.
Overall, it was a [z] movie.
Which one?

-- 38 of 95 --

Step 3: Answer Predicting
✓ Given a prompt，predict the
answer [z]
 Choose a suitable pretrained
language model;
 Fill in [z] as “fantastic”
Template: [x]
Overall, it was a
[z] movie.
Input: x = I love this movie.
Prompting: x’ = I love this movie.
Overall, it was a [z] movie.
Answer:
{fantastic:
☺ ,
boring:
}
Predicting: x’ = I love this movie.
Overall, it was a fantastic movie.

-- 39 of 95 --

Step 4: Answer Mapping
✓ Mapping: Given an answer, mapit
into a class label.
 fantastic => ☺ Template: [x]
Overall, it was a
[z] movie.
Input: x = I love this movie.
Answer:
{fantastic:
☺ ,
boring:
}Prompting: x’ = I love this movie.
Overall, it was a [z] movie.
Predicting: x’ = I love this movie.
Overall, it was a fantastic movie.
Mapping: fantastic = > ☺

-- 40 of 95 --

Summary
Terminology Notation Example
Input x I love this movie
Output (label) y ☺ 
Template - [x] Overall, it was a [z] movie
Prompt x’ I love this movie. Overall, it was a [z] movie
Answer z fantastic, boring

-- 41 of 95 --

Q：Can we generate prompt in an
automated way？

-- 42 of 95 --

Automatically Construct Prompt	02

-- 43 of 95 --

LPAQA（LM Prompt And Query Archive）
《 How Can We Know What Language Models Know?
》，3 May 2020
LAMA: LAnguage
Model Analysis

-- 44 of 95 --

LPAQA（LM Prompt And Query Archive）
《 How Can We Know What Language Models Know?
》，3 May 2020
LAMA: LAnguage
Model Analysis

-- 45 of 95 --

LPAQA
• Prompt generation
• Mining-based Generation (Wikipedia sentence)
• Middle-word Prompts
• Dependency-based Prompts
• Paraphrasing-based Generation
• back-translation
• Prompt selection and ensemble
• Top-1 Prompt Selection
• Rank-based Ensemble
• Optimized Ensemble
《 How Can We Know What Language Models Know?
》，3 May 2020

-- 46 of 95 --

PET GPT3 P-tuning
AutoPrompt

-- 47 of 95 --

AUTOPROMPT
《AUTOPROMPT: Eliciting Knowledge from Language Models with Automatically Generated Prompts》

-- 48 of 95 --

LM-BFF
《Making Pre-trained Language Models Better Few-shot Learners》， 2 Jun 2021
Based on Google T5（Text-to-Text Transfer Transformer）
Thank you <X> me to your party <Y> week
<X> →“ for inviting ”, <Y> →“last ”
T5

-- 49 of 95 --

Q：Is prompt must be represented
as nature language？
Automatically build Prompt

-- 50 of 95 --

Continuous Prompt	03

-- 51 of 95 --

PET GPT3 P-tuning
AutoPrompt

-- 52 of 95 --

P-tuning
《GPT Understands, Too》， 18 Mar 2021
task-related anchor tokens

-- 53 of 95 --

-- 54 of 95 --

-- 55 of 95 --

• https://github.com/bojone/P-tuning

-- 56 of 95 --

-- 57 of 95 --

-- 58 of 95 --

P-Tuning v2（2021-11-14）
• Prompt Tuning Can Be Comparable to Fine-tuning Universally Across Scales and Tasks
https://arxiv.org/pdf/2110.07602.pdf

-- 59 of 95 --

-- 60 of 95 --

PET GPT3 P-tuning
AutoPrompt

-- 61 of 95 --

The 4th Paradigm for NLP
—— Prompt	04

-- 62 of 95 --

Pretrain, Prompt, Predict - A New Paradigm for NLP
http://pretrain.nlpedia.ai/

-- 63 of 95 --

Purpose
Prompt is the technique of making better use of the knowledge
from the pre-trained model by adding additional texts to the input.
Method
More Technical Definition
task reformulation

-- 64 of 95 --

Rethinking Human Efforts in Prompt-based Methods
Answer:
{fantastic:
☺ ,
boring:
}
Template: [x]
Overall, it was a
[z] movie.
Prompting: x’ = I love this movie.
Overall, it was a [z] movie.
Predicting: x’ = I love this movie.
Overall, it was a fantastic movie.
Input: x = I love this movie. Input: x = I love this movie.
Predicting: ☺
Mapping: fantastic =>☺

-- 65 of 95 --

What are the design
considerations for prompt-based
methods?

-- 66 of 95 --

✓ Prompt Template Engineering
✓ Answer Engineering
✓ Pre-trained Model Choice
✓ Expanding the Paradigm
✓ Prompt-based Training Strategies
Design Considerations for Prompt-based Methods

-- 67 of 95 --

Design Considerations for Prompt-based Methods
✓ Prompt Template Engineering
✓ Answer Engineering
✓ Pre-trained Model Choice
✓ Expanding the Paradigm
✓ Prompt-based Training Strategies

-- 68 of 95 --

Prompt Template Engineering
✓ Research Question:
 how to define appropriate prompt templates
It was a [z] movie
The movie is [z]
The film is [z]

-- 69 of 95 --

Design Considerations for Prompt-based Methods
✓ Prompt Template Engineering
✓ Answer Engineering
✓ Pre-trained Model Choice
✓ Expanding the Paradigm
✓ Prompt-based Training Strategies

-- 70 of 95 --

Answer Engineering
✓ Research Question:
 Given a task (or a prompt), how to define a suitable mapping function between
label space and answer space?
Positive
Negative
Label Space (Y)
Interesting
Fantastic
Happy
Boring
1-star
…
Answer Space (Z)

-- 71 of 95 --

Design Considerations for Prompt-based Methods
✓ Prompt Template Engineering
✓ Answer Engineering
✓ Pre-trained Model Choice
✓ Expanding the Paradigm
✓ Prompt-based Training Strategies

-- 72 of 95 --

Pre-trained Model Choice
✓ Research Question:
 Given a task (or a prompt), which pre-trained language model would be the
most appropriate one?
The story
describes ….,
in summary [z]

-- 73 of 95 --

✓ Prompt Template Engineering
✓ Answer Engineering
✓ Pre-trained Model Choice
✓ Expanding the Paradigm
✓ Prompt-based Training Strategies
Design Considerations for Prompt-based Methods

-- 74 of 95 --

no
Parameter Perspective
Prompts	Pre-trained LMs
frozen	tuned without frozen Tuned
No prompts
No parameters
(discrete
prompts)

-- 75 of 95 --

no
Cases of Parameter Updating
Prompts	Pre-trained LMs
frozen	tuned without frozen Tuned
Example: BERT for text classification

-- 76 of 95 --

no
Cases of Parameter Updating
Prompts	Pre-trained LMs
frozen	tuned without frozen Tuned
Example: BERT + Discrete Prompt for text classification

-- 77 of 95 --

no
Cases of Parameter Updating
Prompts	Pre-trained LMs
frozen	tuned without frozen Tuned
Example: BERT + Transferred Continuous Prompt for text
classification

-- 78 of 95 --

no
Cases of Parameter Updating
Prompts	Pre-trained LMs
frozen	tuned without frozen Tuned
Example: BERT + Continuous Prompt for text classification

-- 79 of 95 --

no
Cases of Parameter Updating
Prompts	Pre-trained LMs
frozen	tuned without frozen Tuned
Example: BERT + Adapter for text classification

-- 80 of 95 --

no
Cases of Parameter Updating
Prompts	Pre-trained LMs
frozen	tuned without frozen Tuned
Example: GPT3 + Discrete Prompts for Machine Translation

-- 81 of 95 --

no
Cases of Parameter Updating
Prompts	Pre-trained LMs
frozen	tuned without frozen Tuned
Example: GPT3 + Continuous Prompts for Machine Translation

-- 82 of 95 --

no
Cases of Parameter Updating
Prompts	Pre-trained LMs
frozen	tuned without frozen Tuned
Example: BART + Continuous Prompts for Machine Translation

-- 83 of 95 --

Too many, difficult to select?
If you have a highly large left-to-
right pre-trained language model
(e.g., GPT3)
If you have few training samples?
If you have lots of training samples?

-- 84 of 95 --

Too many, difficult to select?
If you have a highly large left-to-
right pre-trained language model
(e.g., GPT3)
If you have few training samples?
If you have lots of training samples?
no
Prompts	Pre-trained LMs
frozen	tuned without frozen Tuned

-- 85 of 95 --

Too many, difficult to select?
If you have a highly large left-to-
right pre-trained language model
(e.g., GPT3)
If you have few training samples?
If you have lots of training samples?

-- 86 of 95 --

What (unique) advantages
could prompt learning bring
to us?

-- 87 of 95 --

Four levels of vision
Level 1: Prompt learning
Level 2: Prompt learning v.s Fine-
tuning
Level 3: Modern NLP history
Level 4: Beyond NLP

-- 88 of 95 --

Level-1: (Almost) All NLP Tasks as Language Modeling
-
✓ Pretrained Language models can be fully
utilized
✓ (Almost) all NLP tasks can be handled zero
shotly
✓ Better few-shot performance
✓ Make different tasks methodologically-
connected available
Unified QA (Daniel et al 2020)
Different QA tasks are trained using one
model

-- 89 of 95 --

Level-2: Reverse Thinking
Objective
modification
Task
Reformulation

-- 90 of 95 --

Level-3: Reveal a “secret” about NLP development
Traditional machine
learning
Neural network
methods enhanced by
word2vec
The fine-tune method
represented by BERT
The prompt approach
represented by GPT3
No pre-training language model
The pre-trained language model
plays the role of initializing the
input text signal
The pre-trained language model is responsible for
extracting high-level features from the input text
Pre-training language models take on more
responsibilities: feature extraction, result prediction
Downstream
Tasks
Pre-trained
LMs Reasons	Stages
PLMs and Downstream Tasks are Getting Closer and Closer

-- 91 of 95 --

Level-4: Beyond NLP
• Prompting methods make
• more modalities of signals (e.g. image) connected
• using natural language as relay node
• New view for human to interact with data in the
world
text
image
speech	video
CLIP: Radford
et al 2021

-- 92 of 95 --

Reference
• https://arxiv.org/pdf/2005.14165.pdf
• 《Exploiting Cloze Questions for Few Shot Text Classification and Natural Language Inference》
• https://kexue.fm/archives/8295
• https://kexue.fm/archives/7764
• https://zhuanlan.zhihu.com/p/200978538
• http://pretrain.nlpedia.ai/
• http://explainaboard.nlpedia.ai/leaderboard/prompting/
• 《Pre-train, Prompt, and Predict: A Systematic Survey of Prompting Methods in Natural Language
Processing》https://arxiv.org/pdf/2107.13586.pdf

-- 93 of 95 --

-- 94 of 95 --

Thanks

-- 95 of 95 --

