# 2023-04-25 The Magic of RLHF (Reinforcement Learning from Human Feedback) - Presentation Text

- Message ID: reply-chain-summary-1677638001694
- Author: Yue Zhao
- Posted: 2023-03-01T02:33:21.694Z
- Source files: 1

## SharePoint: The Magic of RLHF.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/04-25-2023%20The%20Magic%20of%20RLHF%20-%20Yue%20Zhao/The%20Magic%20of%20RLHF.pptx?d=wc5a764d18bed441193a6c0624873a3e0&csf=1&web=1&e=ALCpsx
- Local source: data\teams\files\The Magic of RLHF.pdf

The Magic of RLHF
Zhao Yue
2023.4.25

-- 1 of 87 --

Related
topics review
• Transformer- by Wang Jian
• RL- by Jiang Dan
• Prompt Tuning – by Zhao Yue
• Chatbots- by Xuewen
• Copilot – by Cheng Jia
• ChatGPT- by Wang Qian

-- 2 of 87 --

Outline
Background
GPT series
ChatGPT
Instruction Fine-Tuning
Alignment
RLHF
Introduction
• Reinforcement learning
• Simulate human feedback
• From PG to PPO
RLHF in GPT3.5
• Step1. SFT
• Step2. RM
• Step3. PPO
The Future
AI Models & AI Companies
Us

-- 3 of 87 --

Background • GPT series
• ChatGPT
• Instruction Fine-Tuning
• Alignment

-- 4 of 87 --

1. Solidify the foundation - Transformer era
Before 2017
•PG, TRPO, algorithms
2017
OpenAI and DeepMind: Deep
Reinforcement Learning from
Human Preferences(RLHF)
2017.6
Transformer/Self-Attention
2017.6
OpenAI: PPO to improve the
performance of TRPO
2017.7
GPT(Generative Pre-trained
Transformer)，based on
Transformer-Decoder and
Masked Self-Attention
2018.6
GPT2 with prompt learning
2019.2
Google released T5(transfer
text to text transformer)，
base on transformer
encoder-decoder
2019.10

-- 5 of 87 --

GPT

-- 6 of 87 --

2. Great efforts bring miracles
2020.5
GPT3, In-context
learning(ICL)
2020.9 OpenAI started to
research RLHF on GPT3,
using PPO
2021.7
OpenAI released Codex,
finetuning GPT3 with code
2021.9
Google released FLAN
Model, an instruction-tuned
version of LaMDA-PT
2021.12
OpenAI GPT3.5
2022.1
Google released LaMDA 《
LaMDA: Language Models
for Dialog Applications》
Google raised the idea of
“Chain of Thought” (CoT)
2022.3
OpenAI released
instructGPT：GPT3 +
instruction tuning + RLHF +
PPO，
2022.4
Google released PaLM:
Scaling Language Modeling
with Pathways，540B
2022.10
Google released Flan-T5
• Large Model
• More Training Data

-- 7 of 87 --

Larger and larger models • PaLM: 540B

-- 8 of 87 --

Trained on more and more data
• Chinchilla，DeepMind’s 70B Model in 2022，
《Training Compute-Optimal Large
Language Models》
• Scaling the number of training tokens (that
is, the amount of text data the model is
fed) is as important as scaling model size.

-- 9 of 87 --

Model Release time Parameters Training data
GPT 2018 117M 7000 unique books
(4.6GB text)
GPT-2 2019 1.5B 40GB of internet text
data (WebText)
GPT-3 2020 175B Over 600GB

-- 10 of 87 --

GPT3：In-context learning

-- 11 of 87 --

3. The world is different every day（X-GPT）
OpenAI ChatGPT：based
on GPT3.5
2022.11
Google release multi model
LLM PaLM-E
2023.3
Microsoft integrated
GPT3.5 to Bing
2023.1
OpenAI released GPT-4，
support image as input
2023.3.15
Microsoft release Microsoft
365 Copilot，integrate the
capability of GPT4
2023.3.17
Microsoft release GitHub
Copilot X，auto coding
2023.3.23
OpenAI claim supports
plugin, chatGPT can access
network and other tools
2023.3.24

-- 12 of 87 --

-- 13 of 87 --

-- 14 of 87 --

-- 15 of 87 --

ChatGPT API, released by OpenAI in 2023.3.2

-- 16 of 87 --

-- 17 of 87 --

-- 18 of 87 --

-- 19 of 87 --

Fine tuning
to Instruct
fine-tuning

-- 20 of 87 --

Instruction Fine-Tuning (IFT)
• 2021.9, Google, FLAN《Finetuned Language Models Are Zero-Shot Learners》
• Finetuned Language Net, Base mode is LaMDA
• Chain-of-thought

-- 21 of 87 --

2020.5 2022.11 ChatGPT
Align with human intentions

-- 22 of 87 --

Alignment
• Model & human
• RLHF
• Input & output
• NLU & NLG
• Text & image
• CLIP

-- 23 of 87 --

RLHF
• Introduction
• Reinforcement learning
• From PG to PPO
• Simulate human feedback
• RLHF
• RLHF in GPT3.5
• Step1. SFT
• Step2. RM
• Step3. PPO

-- 24 of 87 --

-- 25 of 87 --

Reinforcement
Learning
• Agent makes an action
• Environment
• Give reword
• Change to a new state

-- 26 of 87 --

• Supervised Learning
• static training dataset (labeled)
• Best model: arg min Loss
• Immediate feedback
• Inputs are independent
We can be pretty sure that our model will
converge to a pretty decent local optimum.
• Reinforcement Learning
• training data is depend on the current
policy(no label)
• Best policy: arg max Reword
• Delayed feedback
• One action affects the next decision
vs.

-- 27 of 87 --

MDP = MRP + Action made by Agent

-- 28 of 87 --

Markov process
deterministic system non-deterministic system

-- 29 of 87 --

Reinforcement Learning
Value based
Policy based

-- 30 of 87 --

Trajectory probability
Action probability (policy) State transfer probability

-- 31 of 87 --

How does Reinforcement Learning works?
Game NLP

-- 32 of 87 --

How does Reinforcement Learning works in NLP?
• How about the movie?
The movie was fantastic
just
OK
I haven't seen the movie yet, so I can't give an opinion on it.
not bad

-- 33 of 87 --

Policy Gradient
Loss

-- 34 of 87 --

Problem of
Policy Gradient
C1: Data Inefficiency
• For each new policy, need to
generate a completely new
trajectory
• The data is thrown out after
just one gradient update
• As complex neural networks
need many updates, this
makes the training process
very slow

-- 35 of 87 --

Problem of
Policy Gradient

-- 36 of 87 --

How to solve the problems of
Policy Gradient?

-- 37 of 87 --

-- 38 of 87 --

-- 39 of 87 --

Proximal Policy Optimization (PPO)
• OpenAl 2017 https://openai.com/blog/openai-baselines-ppo/
• "PPO has become the default reinforcement learning algorithm at
OpenAl because of its ease of use and good performance"
• OpenAl-5 and ChaptGPT was trained with PPO
Schulman, J., Wolski, F., Dhariwal, P., Radford, A., & Klimov, O. (2017). Proximal policy optimization algorithms.
arXiv preprint arXiv:1707.06347

-- 40 of 87 --

On-policy vs. Off-policy

-- 41 of 87 --

Importance sampling
p
q

-- 42 of 87 --

Importance Sampling Problem?
• The distributions of p(x) and q(x) must not be so different that the
learning needs very large numbers of samples
q(x)
p(x)
When using sampling method to estimate them -> variance is also important
Limit the difference between p(x) and q(x) ->Data Inefficiency

-- 43 of 87 --

Mini-batch training
• On-policy vs. Off-policy
• On-policy -> Off-policy
• Importance Sampling

-- 44 of 87 --

Trust Region Policy Optimization (TRPO)
TRPO A2C PPO PPO2

-- 45 of 87 --

Trust Region Policy Optimization (TRPO)
• KL divergence
• Trust region
• Appropriate step
• Problem
• KL divergence not in objective
function, difficult to calculate
TRPO A2C PPO PPO2

-- 46 of 87 --

Advantage Actor-Critic（A2C）
TRPO A2C PPO PPO2

-- 47 of 87 --

PPO
• PPO-penalty
• PPO-clip(PPO2)
TRPO A2C PPO PPO2

-- 48 of 87 --

TRPO A2C PPO PPO2

-- 49 of 87 --

PPO
• PPO-penalty
• PPO-clip(PPO2)
TRPO A2C PPO PPO2

-- 50 of 87 --

PPO with Clipped Objective
TRPO A2C PPO PPO2

-- 51 of 87 --

-- 52 of 87 --

Policy
Gradient
Challenges
• PPO to make effective use of limited data and stable
learning performance.
• Mini-batch training with importance sampling
• KL divergence
• Clip Objective

-- 53 of 87 --

PPO Performance

-- 54 of 87 --

Q：How can we
mock human
feedback in NLP？

-- 55 of 87 --

Inverse reinforcement learning
• No human-made rules
• Only some demonstrations from
humans/experts
• Train a reward model using human-
labeled data
• Once the reward function is
established, conventional
reinforcement learning methods can be
used to determine the optimal policies
or actions

-- 56 of 87 --

RL for fine-tuning supervised models
• In the case of fine-tuning a supervised model, the specific labels are
not available.
• Illustrating Reinforcement Learning from Human Feedback (RLHF)
By providing feedback on the responses generated by ChatGPT, humans can help to improve the model's
accuracy and language generation abilities. Costly!

-- 57 of 87 --

How do we
model
human
preferences?
Problem: human-in-the-loop is expensive!
Solution: instead of directly asking humans for
preferences, model their preferences as a separate (NLP)
problem!

-- 58 of 87 --

How do we
model human
preferences?
Problem: human-in-the-loop is expensive!
Solution: instead of directly asking humans for
preferences, model their preferences as a separate (NLP)
problem!
Word-by-word correction Score the candidates Rank the candidates
costly noisy and miscalibrated pairwise comparisons, more reliable

-- 59 of 87 --

Reword Model - pairwise comparisons

-- 60 of 87 --

-- 61 of 87 --

RLHF: Putting it all together

-- 62 of 87 --

RLHF provides gains over pretraining + finetuning

-- 63 of 87 --

Limitations of RL + Reward Modeling
AI mis-alignment

-- 64 of 87 --

RLHF
• Introduction
• Reinforcement learning
• From PG to PPO
• Simulate human feedback
• RLHF
• RLHF in GPT3.5
• Step1. SFT
• Step2. RM
• Step3. PPO

-- 65 of 87 --

-- 66 of 87 --

1.SFT
model
Training data 13K

-- 67 of 87 --

2.Reword
model
Training data 33K

-- 68 of 87 --

3.PPO
PPO-ptx
Training data 31K

-- 69 of 87 --

-- 70 of 87 --

The Future
• AI Models & AI Companies
• GPT 5
• Fine tune LMs on their own output
• RL from AI feedback
• Use GPT API to do something interesting
• Us
• Rlhf practice (stack LLaMA)
• CoT
• FF forward -forward algorithm
• Consistency Models

-- 71 of 87 --

Fine tune LMs on
their own output

-- 72 of 87 --

Wombat
RL from AI feedback

-- 73 of 87 --

-- 74 of 87 --

获奖作品
• 一等奖：EduJason —— 通过 ChatGPT 生成教学视频
• 根据迄今为所理解的背景，可在几秒钟内创建个性化学习视频。
• 场景 1：用 ChatGPT 搞投资，折现现金流分析教学。
• 场景 2：学习 Rust 所有权规则，帮助程序员避免内存泄漏和数据竞争等常见编
程错误。
• 二等奖：InfraGPT —— 具备类似 Copilot 的 DevOps 助手能力，并拥有
Shell 访问权限
• 可 以 自 动 训 练 、 监 控 和 调 试 机 器 学 习 模 型 ， 适 用 于 多 种 框 架 （ PyTorch、
TensorFlow、Jax等）。
• 三等奖：AutoPM —— 由 ChatGPT 提供支持的产品经理
• 可以与在线产品管理工具 Linear 集成
• 将 GPT-4 集成到项目管理 workflow 中

-- 75 of 87 --

有趣的创意
• 1. MarvinGPT —— 识别面部情
绪，并将其上下文注入
ChatGPT 回答中
• 2. Observe —— 为 LLM 的回复
提供数据可视化和调试功能
• 该插件可以捕获 LLM 的错误回
复
• 3. textbookGPT —— 让
ChatGPT 生成包含来自教科书
的图表的回复

-- 76 of 87 --

The Future
• AI Models & AI Companies
• GPT 5
• Fine tune LMs on their own output
• RL from AI feedback
• Use GPT API to do something interesting
• Us
• Rlhf practice (stack LLaMA)
• CoT
• FF forward -forward algorithm
• Consistency Models

-- 77 of 87 --

Future for us

-- 78 of 87 --

stack-
exchange
dataset

-- 79 of 87 --

Colossal-AI replication of ChatGPT

-- 80 of 87 --

Chain-of-thought

-- 81 of 87 --

Zero-shot chain-of-thought prompting

-- 82 of 87 --

More magic of CoT

-- 83 of 87 --

Chain-of-thought prompting is an emergent property of model scale

-- 84 of 87 --

Back propagation
vs.
Forward-Forward
Algorithm

-- 85 of 87 --

-- 86 of 87 --

Reference
• Introducing ChatGPT: https://openai.com/blog/chatgpt
• InstructGPT论文精读: https://www.bilibili.com/video/BV1eg4y1J7jw/
• InstructGPT : https://arxiv.org/pdf/2203.02155.pdf
• https://mp.weixin.qq.com/s/Q_bxec4-kV_1-Q1uNsAYXg
• https://blog.csdn.net/v_JULY_v/article/details/128579457
• https://arxiv.org/pdf/1707.06347.pdf

-- 87 of 87 --

