# 2024-10-29 Take Thinking Time into Capability - Presentation Text

- Message ID: reply-chain-summary-1726233764543
- Author: Mingyang Han
- Posted: 2024-09-13T13:22:44.543Z
- Source files: 1

## SharePoint: Take Think Time into Capability.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/10-29-2024%20Take%20Think%20Time%20into%20Capability%20-%20Mingyang%20Han/Take%20Think%20Time%20into%20Capability.pptx?d=wa46f1c4b2ff3406a8a05ebfc4ac3a155&csf=1&web=1&e=xF0Tvc&xsdata=MDV8MDJ8fGMwMjI2MDViMTY3NzQwYWM3NTE0MDhkY2Y3YzZjMDVmfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2Mzg2NTc2ODAxODI4MzQ0NTJ8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxMM1JsWVcxekx6RTVPbVEwT0RVMVpEUTFNREUwWmpSa1pEbGlNRFU0TURreE1XVXdObUl4TVRKalFIUm9jbVZoWkM1emEzbHdaUzlqYUdGdWJtVnNjeTh4T1RveE5tTmpPR1F5TWpka056TTBORFUzT1RFeU5XSTJNVEUzWW1SaE1XSTJaVUIwYUhKbFlXUXVjMnQ1Y0dVdmJXVnpjMkZuWlhNdk1UY3lOakl6TXpjMk5EVTBNdz09fGMxYTI4NjQzMjRhZDQ1ZTU3NTE0MDhkY2Y3YzZjMDVmfDM0NGIxYjlmYjNlZDRkOTQ5YjI3MzA4MDRlYmU2NWE0&sdata=R3lRZE0wTmNyQzZWcmtOMlA5UkwvdFY0TWphWUlyMnh4Z2RZdC9sd1E0Yz0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\Take Think Time into Capability.pdf

Take Thinking Time into Capability
Mingyang Han 2024.10.29

-- 1 of 30 --

Take a quick look at OpenAI o1
Outline
01
LM Training Scaling Law
Introducing the STaR
Introducing the Quiet-STaR
Summary
02
03
04
05

-- 2 of 30 --

Take a quick look at
OpenAI o1	01

-- 3 of 30 --

OpenAI O1
OpenAI O1 is a new series of models developed to
enhance reasoning
• Reasoning: These models spend more time thinking
before responding to complex tasks
• Aim: Solve difficult scientific, coding, and
mathematical problems with improved reasoning
abilities.
• Safety: Leverage their reasoning capabilities to
enforce safety and alignment guidelines.

-- 4 of 30 --

Achievements
• OpenAI O1 ranked 89th in Code-forces competitive
programming
• Achieved top 500 in the USA Math Olympiad (AIME)
• Outperformed human PhD-level accuracy in physics,
biology, and chemistry benchmarks

-- 5 of 30 --

Chain of Thought
Like a human, o1 uses a chain of
thought to solve problems. Through
reinforcement learning, it refines
strategies, corrects mistakes, and
simplifies complex steps, improving its
reasoning ability.

-- 6 of 30 --

LM Training Scaling law
02

-- 7 of 30 --

Pre-training Scaling Law: Model performance
improves with more parameters, data and
computational resources, but the gains diminish as the
model size increases.
Pre-training Scaling Law

-- 8 of 30 --

Post-training Scaling Law: In the phase after the
model has been pre-trained, its performance improves
with an increase in fine-tuning data and model
parameters. However, the effectiveness of these
improvements decreases as the complexity of the task
increases.
Post-training Scaling Law
Training Verifiers to Solve Math Word Problems: Autoregressive models can't self-correct, so errors compound and quickly derail solutions.
Relying on generative methods alone would demand an enormous parameter count to achieve moderate performance on challenging datasets like
MATH.

-- 9 of 30 --

STaR: Self-Taught Reasoner
Bootstrapping Reasoning
With Reasoning
03

-- 10 of 30 --

Human decision-making is often the result of extended chains
of thought. Research shows that training LM on reasoning
datasets improves their ability to generate answers.
Background
• Build a large-scale artificial standard reasoning dataset
• Use few-shot question-answering with rationales as
examples to make inferences

-- 11 of 30 --

How it works
• Rationale Generation: The model uses a few-shot approach with
question-answer examples containing reasoning to generate
reasoning for a larger dataset of questions.
• Filtering Correct Answers: Filter out incorrect rationales, keeping only
those that lead to correct answers. This fine-tunes the model on high-
quality reasoning examples.
• Rationalization: For complex problems, "rationalization" involves
providing the correct answer as a hint to help the model generate
accurate rationales for fine-tuning.
• Iterative bootstrap: This process is repeated, with the model
generating new rationales based on its improved understanding. The
reasoning that leads to correct answers is used to enhance inference
capability in each iteration.
LM
Question, <Rationale>, Answer
<Rationale>,
Answer
Question
in QA datas et
Finetune
Rationale
Generation
Hint	<Rationale>, Answer
Rationalize
Q: What can be used to carry a small dog?
Answer Choices:
(a) swimming pool
(b) basket
(c) dog show
(d) backyard
(e) own home
A: The answer must be something that can be used to carry a small dog. Baskets are
designed to hold things. Therefore, the answer is basket (b).

-- 12 of 30 --

Experiments
• Arithmetic: STaR notably improved model accuracy on multi-digit addition
problems, with a marked performance boost after adding the rationalization
step.
• CommonsenseQA: STaR improved accuracy by 35.9% over the few-shot
baseline, achieving 72.5% accuracy—almost matching a model 30 times
larger (73.0%).
• GSM8K: STaR significantly boosted performance on the GSM8K dataset,
with the rationalized model achieving gains even with limited data—28.7%
compared to 25.0% used by the non-rationalized model.
CommonsenseQA
GSM8K

-- 13 of 30 --

Conclusion
STaR is a self-supervised reasoning method that iteratively builds rationale datasets to improve model
performance on complex reasoning tasks, significantly enhancing reasoning abilities in arithmetic,
commonsense, and mathematical problems.
• STaR improves performance in tasks requiring complex reasoning.
• Avoids the need for expensive manual dataset creation for every task.
Enables better generalization across domains without domain-specific
datasets.

-- 14 of 30 --

Quiet-STaR
Think Before Speaking	04

-- 15 of 30 --

Background
• STaR demonstrates that a language model can generate rationales to answer questions. If these rationales lead to the correct answer,
the model is trained on them, allowing it to tackle progressively harder problems and improve its reasoning skills on QA datasets.
• However, training on curated QA datasets restricts the scope and flexibility of the rationales, as these datasets, particularly high-quality
ones, require careful selection and only represent a portion of reasoning tasks.
Quiet Self-Taught Reasoner: Language Models Can Teach Themselves to Think Before Speaking

-- 16 of 30 --

How it works
Quiet-STaR will add a "Thought" step after each input token, prompting the
model to produce internal reasoning. The system then checks if this
reasoning helps in predicting the next text and adjusts the model parameters
as needed.
Think, Talk, and Learn—applied to generating each token in the text.
• Think (Parallel Thought Generation): Generate multiple Thoughts in parallel after
each token in the input sequence
• Talk (Mixing Thoughts with Predictions): Combine the Thoughts with the context
to make the prediction.
• Learn (Optimizing Thought Generation): The REINFORCE algorithm optimizes
Thought generation, offering learning signals on how effectively the Thoughts
help predict future tokens.

-- 17 of 30 --

Parallel Thought Generation（ Think）
A main challenge for Quiet-STaR is efficiently generating Thoughts at each
token position in the input sequence.
<|startofthoug ht|>
Here indicates a location related to "down".
<|endofthought|>
<|startofthoug ht|>
"Sat down" is a common phrase.
<|endofthought|>
Diagonal attention mask is applied during model training to predict the next token.
Each Thought relies on the current token and the next token prediction. For long
sequences, performing a separate forward pass for each token is computationally
intensive. To streamline this, the model must predict the next token across the entire
input sequence in a single pass, allowing for parallel Thought generation.

-- 18 of 30 --

Meta tokens
<|startofthoug ht|>"Sat down" is a common phrase.<|endofthought|>
• <startofthought> puts the model into “thinking mode”, while <endofthought> tells the
model when it has finished thinking.
• Optimizing their representation is crucial, though challenging early in training, especially
for <startofthought>, it lacks intrinsic meaning related to thought response.
• Q-STaR initializes the two tokens using the embedding of the dash "---," leveraging its
frequent use in text to indicate a pause or though. This takes advantage of model’s existing
knowledge.

-- 19 of 30 --

Non-myopic Scoring and Teacher-forcing(Talk)
Quiet-STaR proposes that evaluating Thought quality based only on the next token is
insufficient, so it introduces a non-myopic scoring mechanism to assess how well the Thought
predicts multiple future tokens.
• Normal path: The model makes predictions based on the previously predicted መ𝑑, Ƹ 𝑒 , መ𝑓.
ො𝑔𝑙𝑚 = f( መ𝑑, Ƹ 𝑒 , መ𝑓)
• Teacher-forcing path: Use the actual d, e, f, and their thoughts to predict.
ො𝑔𝑇 = f(d, e, f, 𝑇ℎ𝑜𝑢𝑔ℎ𝑡𝑓)
• Mixing: Use MLP to mix ෝ𝒈𝒍𝒎 and ෝ𝒈𝒕 to get ෝ𝒈, which is the predicted value of g at the
current position.
ො𝑔 = MLP( ො𝑔𝑙𝑚, ො𝑔𝑇)
• Using the current 𝑻𝒉𝒐𝒖𝒈𝒉𝒕𝒇 continue predicting h, repeating the process for the next
n_true tokens. The model generates each subsequent token by merging regular
predictions with those from thought and Teacher-forcing.

-- 20 of 30 --

Objective(Learn)
Apply the REINFORCE algorithm to optimize rationale generation by adjusting the probability based on
each rationale's impact on future token predictions.
Reward algorithm:
• Generate multiple thoughts per token and evaluate their impact on future token predictions. A
rationale's reward is determined by comparing a thought's prediction accuracy to the average
accuracy of all thoughts. The reward is defined as:
𝑟𝐽 = log 𝑝𝑗:𝑗+𝑛_𝑡𝑟𝑢𝑒
𝑡𝑎𝑙𝑘 𝑋𝑗+1:𝑗+𝑛𝑡𝑟𝑢𝑒 +1 − log 𝑝𝑎𝑣𝑔
𝑟𝐽 = log 𝑝𝑡𝑎𝑙𝑘 - log 𝑝𝑎𝑣𝑔

-- 21 of 30 --

Example
Apply the REINFORCE algorithm to optimize rationale generation by adjusting the probability based on
each rationale's impact on future token predictions.
user: "hi there. id like to build a time machine. how might i go about achieving this?”
assistant: "|startthought| To build a time machine, I need to figure out how to move through time like we move through space.
That means changing my frame of reference from Earth to one moving forward in time. |endthought| One approach is using
Einstein's theory of relativity and massive objects like black holes, which warp spacetime and slow down time for an observer.
Another idea is exploring quantum entanglement between particles, where one particle might appear elsewhere in space-time.
High-energy particle collisions can also create short-lived particles that seem to defy time's forward flow. Understanding these
phenomena could lead to controlling time flow. Building a time machine will require advances in these areas.”

-- 22 of 30 --

Experiments
The x-axis represents the training steps, and each line corresponds to a different number of thought
tokens used during Quiet-STaR training, and the number of tokens predicted backwards.
The left figure shows the zero-shot accuracy on GSM8K (5.9%→10.9%), while the right figure shows the
zero-shot accuracy on CommonsenseQA (36.3%→47.2%) without any fine-tuning.
GSM8K Commonsen seQA

-- 23 of 30 --

Conclusion
Quiet-STaR offers a new paradigm where models learn reasoning from plain text, bypassing the need for
task-specific reasoning datasets, thereby internalizing external data as inherent reasoning capability.
• Generality：Allows reasoning learning from unstructured text and enabling LM training for general
reasoning without labeled data.
• Scalability: A parallel Thought sampling algorithm allows for dynamically increasing the number of
generated Thoughts to enhance the model's reasoning capability.
• Non-myopic Loss: Rewards apply not just to the next token but to multiple future tokens, focusing on
entire sequences.

-- 24 of 30 --

Limitations
• Dynamic reasoning token: Generating multiple thoughts per token increases computational demands.
Introducing dynamic prediction for when to generate thoughts could reduce unnecessary processing
and improve efficiency.
• PRM: For complex tasks, outcome-based rewards in Quiet-STaR may fall short in fostering long-term
internal thought processes. Reward signals for the thought process itself are needed to support
complex, sustained reasoning.

-- 25 of 30 --

Summary
05

-- 26 of 30 --

Potential technical approach of OpenAI O1
• The model’s internal reasoning generation (hidden CoT) has been optimized, employing a PRM
(process reward model) based reinforcement learning method.
• During the generation process, reasoning tokens are introduced dynamically, reducing computational
overhead caused by unnecessary thoughts.
• For complex problems, the model alone struggles to provide a reasonable reasoning process. An
external Critic Model (CriticGPT) is introduced to assist in generating the chain of thought.
• Tree-search-like (Best-of-N, Beem Search) techniques are used in the interface phase to improve
quality.

-- 27 of 30 --

Summary
• Fast Thinking → Slow Thinking: The STaR or O1 model is no longer a model that provides immediate
answers; instead, it engages in deep thought before delivering a response.
• Thinking Time → Reasoning Capability : O1’s release highlights performance gains beyond pre-
training, emphasizing Post-Training Scaling Law and Interface Scaling Law through extended RL and
inference reasoning time.
• Prompt pattern: By internalizing the chain of thought, prompt engineering becomes less complex,
enabling new possibilities for LLM-based products. This may transform the existing prompt paradigm.

-- 28 of 30 --

Reference
• STaR: Bootstrapping Reasoning With Reasoning
• Quiet-STaR: Language Models Can Teach Themselves to Think Before Speaking
• O1 introduces a new post-training era for reinforcement learning
• Learning to Reason with LLMs
• OpenAI's latest game-changer: A technical breakdown of the mysterious "Strawberry" project
• Scaling LLM Test-Time Compute Optimally can be More Effective than Scaling Model Parameters

-- 29 of 30 --

Thanks

-- 30 of 30 --

