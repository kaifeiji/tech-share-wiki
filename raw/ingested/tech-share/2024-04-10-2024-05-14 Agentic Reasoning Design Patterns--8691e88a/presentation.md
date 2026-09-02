# 2024-05-14 Agentic Reasoning Design Patterns - Presentation Text

- Message ID: reply-chain-summary-1712716658565
- Author: Qian Wang
- Posted: 2024-04-10T02:37:38.565Z
- Source files: 2

## SharePoint: AI agentic workflows.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/AI%20agentic%20workflows.pptx
- Local source: data\teams\files\AI agentic workflows.pptx

## Slide 1

4 Patterns of Agentic Reasoning Design
AGENTIC REASONING
Agentic reasoning refers to the ability of an AI system to autonomously perceive its environment, reason about goals, formulate plans, and take actions to achieve desired outcomes.
TECH
SHARE
Qian
Wang

## Slide 2

Andrew Ng
Field of expertise: Computer science, machine learning, artificial intelligence (AI)
Cofounder and head of Google Brain
Formerly associate professor and Director of Stanford AI Lab (SAIL)
Cofounder of DeepLearning.AI
Former Chief Scientist at Baidu
吴恩达

## Slide 3

What
‘
s
LLM Agents?
Introduction:
LLM agents, short for Large Language Model agents, are advanced AI systems that utilize large language models (LLMs) as their central computational engine.
Andrew Ng
https://
www.andrewng.org
/
LLM Powered Autonomous Agents
https://
lilianweng.github.io
/posts/2023-06-23-agent/?

## Slide 4

LLM-based
agents
Non-agentic
workflow
(zero-shot):
Please type out an essay on topic X from start to finish in one go, without using backspace.
Agnetic Workflow
Start
Finish

## Slide 5

LLM-based
agents
Agentic workflow :
Write an essay outline on topic X
Do you need any web research?
Write a first draft.
Consider what parts need revision or more research.
Revise your draft.
…
Agnetic Workflow
Revise
Thinking/Research

## Slide 6

Coding benchmark
HumanEval
def
solution(lst):
"""Given a non-empty list of integers, return the sum of all of the odd elements that are in even positions.
Examples
solution ([5, 8, 7, 11) =>12
solution([3, 3, 3, 3, 31) =>9 solution([30, 13, 24, 321]) =>0
"""
Example
problem :
return
sum
(lst[i]
for
i
in
range
(
0
,
len
(lst))
if
i %
2
==
0
and
lst[i] %
2
==
1
)
Solution
:

## Slide 7

Coding benchmark
HumanEval
GPT-3.5
GPT-4
40%
50%
60%
70%
80%
90%
100%
Zero-Shot
(48%)
Zero-Shot
(67%)
Zero-Shot
Reflection
Tool Use
Planning
Multiagent
Intervenor
MetaGPT
Language
Agent
Tree
Seach
LDB+Reflexion
Code
T
ANPL
Reflexion
Language
Agent
Tree
Seach
AgentCoder
GPT-3.5 and GPT-4 performance using zero-shot and agent workflows

## Slide 8

1. Reflection
2. Tool use
3. Planning
4. Multi-agent collaboration
Agentic Reasoning Design Patterns
robist
technology
emerging
technology

## Slide 9

Reflection
Agentic Reasoning Design Patterns
Please write code for {task}
Coder
Agent
(LLM)
def
do_task
(x)
:
.
.
.
def
do_task_v2
(x)
:
def
do_task_v3
(x)
:
Here's
code
intended
for
{task}
:
def
do_task
(x)
:
.
.
.
Check the code carefully for correctness, style and efficiency, and give constructive criticism for how to improve it.
There's
a
bug
on
line
5.
Fix
it
by…
It
failed
Unit
Test
3.
Try
changing…
Recommended reading
:
Self-Refine: Iterative Refinement with Self-Feedback, by Madaan et al. (2023)
Reflexion: Language Agents with Verbal Reinforcement Learning, by Shinn et al. (2023)

## Slide 10

Reflection
Agentic Reasoning Design Patterns
Please write code for {task}
Coder
Agent
(LLM)
def
do_task
(x)
:
.
.
.
def
do_task_v2
(x)
:
def
do_task_v3
(x)
:
There's a bug on line 5. Fix it by ...
It
failed
Unit
Test
3.
Try
changing…
Here's
code
intended
for
{task}
:
def
do_task
(x)
:
.
.
.
Check the code carefully for correctness, style and efficiency, and give constructive criticism for how to improve it.
Critic
Agent
(LLM)

## Slide 11

Tool
use
Agentic Reasoning Design Patterns
Microsoft Copilot
You
What is the best coffee maker according to reviewers?
Copilot
Searching for best coffee maker according to reviewers
GPT
-
4
You
If I invest $100 at compound 7% interest for 12 years, what do I have at the end?
principal = 100
interest_rate = 0.07
years = 12
value = Principal*(l t interest rate **years!
Web search tool
Code execution tool

## Slide 12

Tool
use
Agentic Reasoning Design Patterns
Analysis
Code Execution
Wolfram Alpha
Bearly Code Interpreter
Productivity
Email
Calendar
Cloud Storage
Research
Search engine
Web browsing
Wikipedia
Images
Image generation (e.g., Dall-E )
Image captioning
Object detection
Recommended reading
:
Gorilla: Large Language Model Connected with Massive APIs
,
by Patil et al. (2023)
MM-REACT: Prompting ChatGPT for Multimodal Reasoning and Action
,
by Yang et al. (2023)

## Slide 13

Planning
Agentic Reasoning Design Patterns
Request:
Please generate an image where a girl is reading a book, and her pose is the same as the boy in the image example.jpg, then please describe the new image with your voice.
example.jpg
Pose Determination
openpose model
HuggingFace
This pattern involves interweaving multiple LMs to accomplish a task. By determining each step, what model to use, what choices to make, it enables autonomous driving of a complex multi-step agentic workflow.

## Slide 14

Planning
Agentic Reasoning Design Patterns
Pose-to-Image
google/vit model
VIT
M
odel
Image-to-text
vit-gpt2 modle
"A girl is sitting on the couch reading a book. "
Text-to-Speech
fastspeech model
Request:
Please generate an image where a girl is reading a book, and her pose is the same as the boy in the image example.jpg, then please describe the new image with your voice.

## Slide 15

Planning
Agentic Reasoning Design Patterns
Request:
Please generate an image where a girl is reading a book, and her pose is the same as the boy in the image example.jpg, then please describe the new image with your voice.
Recommended reading
:
Chain-of-Thought Prompting Elicits Reasoning in Large Language Models, by Wei et al. (2022)
HuggingGPT: Solving AI Tasks with ChatGPT and its Friends in Hugging Face, by Shen et al. (2023)

## Slide 16

Multiagent Collaboration
Agentic Reasoning Design Patterns
Multi-Agent Collaboration (MAC) is a means by which agents solve complex real-world problems. It encompasses agents' coordination, negotiation and cooperation towards their shared goal. A distributed collaboration community consisting of heterogeneous agents in ever-changing environments faces varying degrees of collaborators' goals and/or polices conflicts.
Prompting an LLM to play different roles for different parts of a complex task summons a team of AI agents that can do the job more effectively.

## Slide 17

Multiagent Collaboration
Chat-powered Software Development
ChatDev
ChatDev stands as a virtual software company that operates through various intelligent agents holding different roles, including CEO , CPO, CTO, programmer, reviewer, tester, art designer. These agents form a multi-agent organizational structure and are united by a mission to "revolutionize the digital world through programming." The agents within ChatDev collaborate by participating in specialized functional seminars, including tasks such as designing, coding, testing, and documenting.
The primary objective of ChatDev is to offer an easy-to-use, highly customizable and extendable framework, which is based on LLMs and serves as an ideal scenario for studying collective intelligence.
OpenBMB
Open Lab for Big Model Base
THUNLP
https://
github.com
/
OpenBMB
/
ChatDev

## Slide 18

Multiagent Collaboration
ChatDev
Human

## Slide 19

Multiagent Collaboration
ChatDev
Human

## Slide 20

Multiagent Collaboration
ChatDev
Waterfall
Model
Chat Chain
Instructor
Assistant
Designing
Coding
Testing
Documenting

## Slide 21

Multiagent Collaboration
ChatDev
-
Designing
Role Specialization
Self-Reflection
Memory Stream
The Process of Communication
Designing

## Slide 22

Multiagent Collaboration
ChatDev
-
Designing
:
Programming Language
To satisfy the new user's demand and make a desktop application realizable, you should propose a concrete programming language.
Python with the Pygame library is a suitable choice for implementing a basic Gomoku game.
Great! Python is a versatile and widely-used programming language that will be suitable for implementing a basic Gomoku game. Its simplicity and readability make it a popular choice for beginners and experienced developers alike.
Let's get started with the development of the basic Gomoku game in Python using the Pygame library!
<END> Python.
CEO
(Chief Executive Officer)
CTO
(Chief Technology Officer)
Designing

## Slide 23

Multiagent Collaboration
ChatDev
-
Coding
Naive Instruction in Coding
Thought Instruction in Coding
Coding

## Slide 24

Multiagent Collaboration
ChatDev
-
Testing
Native Instruction in Testing
Thought Instruction in Testing
Testing

## Slide 25

Multiagent Collaboration
ChatDev
-
Documenting
Human
Reading
Installing
Running
Documenting

## Slide 26

Multiagent Collaboration
ChatDev
:
Software Production Duration (s)
1100.00
1000.00
900.00
800.00
700.00
600.00
500.00
400.00
300.00
200.00
100.00
0.00
409.84
Tasks
Duration
of
each
task
Averaged
duration
of
all
tasks
Fitted
curve
#Self-Reflection
#Utterances
#Prompt Tokens
#Completion Tokens
#Total Tokens
Min
1.00
24.00
11,119.00
3,161.00
15,294.00
Max
4.00
104.00
91,208.00
27,162.00
111,019.00
Avg.
1.24
45.60
36,902.23
11,567.37
48,469.60

## Slide 27

What Can ChatDev Do?
Create Customized Software with Natural Language Ideas
Programming assistants, casual mini-games, efficiency management tools, creation aids, etc.

## Slide 28

Multiagent Collaboration
Agentic Reasoning Design Patterns
Devin
3.12
–
Devin
(
First AI Software Engineer
)
3.13
–
OpenDevin
https://
github.com
/
OpenDevin
/
OpenDevin
3.13
–
AutoDev
https://
link.zhihu.com
/?target=https%3A//
arxiv.org
/pdf/2403.08299.pdf
3.18
–
AutoCoder
https://link.zhihu.com/?target=https%3A//github.com/allwefantasy/auto-coder
4.02
–
通义灵码
4.03
–
SWE-agent
https://link.zhihu.com/?target=https%3A//github.com/princeton-nlp/SWE-agent
4.09
–
Replit
Teams
……

## Slide 29

Multiagent Collaboration
Agentic Reasoning Design Patterns
Multiagent
Debate
Task
Single
agent
Multi-agent
Biographies
MMLU
Chess move
66.0
%
63.9
%
29.3
%
73.8
%
71.1
%
45.2
%
Recommended reading
:
Communicative Agents for Software Development, Qian et al. (2023)
AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation, Wu et al. (2023)

## Slide 30

Conclusion
Agentic Reasoning Design Patterns
The set of tasks that Al can do will expand dramatically because of agentic workflows.
We have to get used to delegating tasks to Al agents and patiently wait for a response.
Fast token generation is important. Generating more tokens even from a lower quality LLM can give good Results.
If you're looking forward to running GPT-5/Claude 4/Gemini 2.0 (zero shot) on your application, you might already be able to get similar performance with agentic reasoning on an earlier model.

## Slide 31

THANK
YOU
2024
https://www.andrewng.org/
https://github.com/OpenBMB/ChatDev/tree/main
Madaan, A., et al. (2023). Self-Refine: Iterative Refinement with Self-Feedback.
Shinn, S., et al. (2023). Reflexion: Language Agents with Verbal Reinforcement Learning.
Patil, P., et al. (2023). Gorilla: Large Language Model Connected with Massive APIs.
Yang, Y., et al. (2023). MM-REACT: Prompting ChatGPT for Multimodal Reasoning and Action.
Wei, J., et al. (2022). Chain-of-Thought Prompting Elicits Reasoning in Large Language Models.
Shen, S., et al. (2023). HuggingGPT: Solving AI Tasks with ChatGPT and its Friends in Hugging Face.
Qian, Q., et al. (2023). Communicative Agents for Software Development.
Wu, W., et al. (2023). AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation.
Sequoia Capital. (2023). AI Ascent 2024. YouTube video
Reference
TECH
SHARE
Qian
Wang

## SharePoint: TechShare-Agentic Reasoning.docx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/TechShare-Agentic%20Reasoning.docx
- Local source: data\teams\files\TechShare-Agentic Reasoning.docx

Page1：Cover

在今年的红杉资本人工智能峰会（Sequoia Capital AI Ascent 2024）上，著名人工智能学者吴恩达（Andrew Ng）受邀做了一场演讲。演讲过程中，他归纳总结了AI Agent工作流的四种设计模式，并且提出AI Agent Workflow或许能够超越下一代的基础模型。

Page2：Andrew Ng

我们先介绍一下吴恩达。他是人工智能和机器学习领域中最有影响力的人物之一。

专业领域：计算机科学、机器学习、人工智能

Google Brain联合创始人兼负责人（该项目利用Google的分布式计算设施开发了大规模的人工神经网络，其项目的一个著名成功案例是，该神经网络通过观看YouTube视频学会了识别猫）

曾任斯坦福大学人工智能实验室（SAIL）副教授兼主任（SAIL是人工智能、机器学习、自然语言处理、计算机视觉、机器人和相关领域的领先研究中心之一。）

DeepLearning.AI联合创始人（这是一家为企业提供人工智能解决方案的公司，Landing AI通过提供工具、平台和服务来帮助公司利用人工智能改变其业务模式。）

曾任百度公司首席科学家，负责百度研究院的领导工作。

吴恩达被广泛认为是世界上最顶尖的人工智能和机器学习专家之一，他在深度学习的发现和应用方面做出了显著的贡献。

Page3：What‘s LLM Agents?

首先，什么是AI Agent，当我们谈论“Agent”，我们在说些什么？

在计算机专业技术领域，一般将Agent译为“智能体”。OpenAI则将AI Agent定义为以大语言模型为大脑驱动，具有自主理解感知、规划、记忆和使用工具的能力，能自动化执行完成复杂任务的系统。

［连接］：吴恩达个站、OpenAI发布的Agent相关论文。

Page4：LLM-based agents

代理工作流（Agentic Workflow）是与大型语言模型（LLM）交互和完成任务的一种方法。目前使用大语言模型的主要方式是非Agent性工作流程。

你输入一个提示，它生成一个回答。我们大多数人使用LLM的方式就是这样。

这就好比你让一个人就某个话题写一篇论文，现在，你让他坐到键盘前面，从头到尾不间断的打字写完这篇论文，不要使用退格键。就像ChatGPT一样，它会根据你给的提示(Prompt)直接生成结果。这就是是非Agent性工作流程，目前在这一点上AI就已经完成得极其出色。

Page5：LLM-based agents

相比之下，Agent Workflow则是一个迭代的过程。

更像是将写作过程分解为多个步骤：在给出提示词后，它会思考文章主题，根据主题写一个大纲和草稿，这里可能还需要一些网络调研，然后写出第一稿，再阅读它自己的第一稿，思考对草稿进行哪部分修改、分析和补充，之后是进一步完善和润色，如此反复迭代，直到最终生成期望的结果。

在这个过程中，我们不是直接向LLM提出“写一篇文章”这样的指令，而是将任务分解为多个子任务，引导LLM按步骤完成每个子任务。每个子任务的输出将作为下一步的输入，如此循环往复。

Page6：Example-Coding benchmark

案例：

针对一个函数问题（计算给定非空整数列表中位于偶数位置的奇数元素的总和），答案就是这样的代码片段。

所以现在，我们很多人都会使用零样本提示，这意味着我们告诉人工智能，编写一段可以直接运行的代码。我们输入这些代码后就可以顺利的计算给出的函数问题。

Source: Evaluating Large Language Models Trained on Code, Chen et al., 2021

Page7：Example-Coding benchmark

使用Open AI几年前发布的Human Eval Benchmark编码基准分析一些数据后。

我们可以得知，如果让GPT也按照非Agent工作流模式。使用零示例提示方法，也就是直接让AI生成解决方案的代码，GPT-3.5的正确率在48%，而使用GPT-4，正确率为67%，虽然结果要好很多，但表现得也都相对一般。

但是，如果你采用Agent工作流程，将任务分解为分析问题、迭代编写代码、测试和调试等多个步骤时，GPT-3.5的表现甚至超过了GPT-4之前的正确率。

如果你将这种类型的工作流程应用于GPT-4，它也同样取得了非常出色的结果。

也就是说，这个案例展示了，即使是较低版本的大型语言模型（如GPT-3.5），通过将任务分解为多个步骤并进行反复迭代优化，也能在解决复杂问题上达到超越一次性直接生成输出的卓越性能。

这意味着，这对我们所有人构建应用程序的方式有着第二层次的影响。

Page8：Agentic Reasoning Design Patterns

Agent这个术语已经被广泛使用。也有很多报告和论文，诸如：代理怎么样，人工智能的未来，等等。你可以在Agent方面看到的广泛的设计模式，但这是一个非常混乱并且动荡的领域，有大量的研究和开源项目。

在这次峰会上，吴恩达将众多混乱的Agent设计模式总结为四种：分别是反思（Reflection）、工具使用（Tool use）、规划（Planning）和 多智能协作（Multiagent collaboration）。

前两种我们经常用到，目前技术已相对成熟；而规划和多智能协作则属于正在兴起的技术。

Page9：Reflection

第一个Reflection，反思，即让Agent审视和修正自己的输出。

以编程场景为例，比方说我询问一个系统，为我编写一个给定任务的代码。然后我们有一个编码代理员，这是一个LLM，你会提示它编写代码。比如说，“请为执行{某项任务}，编写一个代码。”

自我Reflection的一个例子可能是，如果你随后向LLM提出这样的建议：“只需返回与我们刚刚生成的完全相同的代码即可。”同时“要仔细检查代码的正确性、风格和效率并就如何改进提出建设性意见。”只需要像这样写一个提示就可以了。

那么结果可能是，LLM也许能够在第5行发现了一个错误的问题，并通过某种方式修复它。如果你现在获取它自己的发现并将其重新提示给它，它可能会提出比第一个版本更好的第二个版本。大多情况下，这个方法确实是很有效的。

若你让它运行单元测试，如果失败，你问它为什么会失败？如此进行这样的对话或许能弄清楚为什么没能通过单元测试。你再试着修改一些提示，可能还能得到更好的第个三版。

Recommended reading：

Self-Refine: Iterative Refinement with Self-Feedback, by Madaan et al. (2023)

该论文介绍了SELF-REFINE方法，这是一种基于反馈和迭代的方法，用于提高大型语言模型(LLM)的输出质量。通过反馈使用和迭代，SELF-REFINE确保输出达到所需的质量，并且不需要人工协助。实验表明，SELF-REFINE在多种任务中表现出显著的性能提升，特别是在自我反馈和迭代完善的方面。

Reflexion: Language Agents with Verbal Reinforcement Learning, by Shinn et al. (2023)

该论文介绍了Reflexion方法，这是一种基于语言反馈的方法，用于强化语言代理。Reflexion代理通过维护自己的反思文本在事件记忆缓冲区中来提供更好的决策。Reflexion可以接受各种类型和来源的反馈信号，并在多种任务中表现出显著的改进。

Page10：Reflection

前面为了演示它的原理，描述的是单个编码器代理，你提示它进行自我对话并自然的演化下去。同样你也可以拥有两个Agent，其中一个是代码Agent，另一个是评论Agent。

这些可以是相同的基础LLM模型，但以不同的方式进行提示。比如我们说：“A，你是专家级的代码Agent，负责编写代码。”另一个B：“你是一位专家级的代码审查者，审查这段代码。”这种类型的Agent workflow很容易实现。这是一种非常通用的技术，适用于很多工作流程，并且这也将显著提高LLM的性能。

这种模式涉及AI系统通过自我反馈和迭代完善来提高自身能力。通过这种方式，AI系统能够在生成初始解决方案后，通过进一步的反思和分析，提高其输出的质量和准确性。这种方法不仅可以用于编程任务，还可以扩展到其他领域，如写作、设计或任何需要迭代改进的工作。

Page11：Tool use

第二种设计模式是Tool use（工具使用），即大模型生成代码、调用API等适当的工具进行实际操作。

例如左边，微软的Copilot。对于你提出的问题，它可以通过网络检索来回应问题。

右边是GPT-4，它可以生成并且运行代码来解决你的问题。

Page12：Tool use

Tool use的出现大大扩展了大模型的应用能力。

事实证明，有很多不同的工具被许多不同的人用于分析、获取信息、采取行动和提高个人生产力。

工具使用范式源于早期计算机视觉领域的探索。由于当时的语言模型无法处理图像，唯一的选择是生成可调用视觉API的函数，如图像生成、目标检测等。随着GPT等多模态语言模型的出现，工具使用的概念得以推广，语言模型不再被视为孤立的系统，而是与外部工具和知识库相连的智能代理。

通过工具使用，语言模型可以执行诸如网页搜索、代码生成、提高个人效率等多种任务，这些都远超越了其原有的自然语言处理能力。未来，工具使用或许将成为语言模型发展的重要方向，也能够赋予它们更强的计划、推理和行动能力。

Recommended reading:

Gorilla: Large Language Model Connected with Massive APIs, by Patil et al. (2023)

该论文提出了Gorilla，一种大型语言模型，能够有效地利用API调用。Gorilla通过解决输入参数生成和幻觉问题，在生成准确的API调用方面超过了GPT-4。当与文档检索器相结合时，Gorilla可以适应测试时的文档变化，并缓解幻觉问题。模型与检索系统的集成提高了可靠性。Gorilla将于2023年7月4日开源。

MM-REACT: Prompting ChatGPT for Multimodal Reasoning and Action, by Yang et al. (2023)

该论文提出了MM-REACT，一种基于提示的方法，使ChatGPT能够进行多模态推理和行动。作者设计了一种提示模板，将自然语言指令与图像、网页等多模态输入相结合，从而使ChatGPT能够理解和执行涉及多个模态的复杂任务。他们在多个基准测试中评估了MM-REACT，结果显示其在多模态推理和行动方面表现出色。该工作扩展了大型语言模型在多模态领域的应用。

Page13：Planning

Planning（规划）

它涉及交织多个LLM来完成一项任务。通过确定每个步骤、使用什么模型、做出什么选择，它可以实现复杂的多步骤代理工作流程的自主驱动。

举个例子，你要求AI生成一张女孩正在看书的图片，她的姿势与「示例图片」中的男孩姿势相同，然后用语音描述这张新图像。对比之前的GPT而言，直接生成是有一定难度的，这时我们可以通过规划将上述大目标拆分成若干更容易执行的小目标。

使用AI Agent，你就可以进行规划，首先要做的第一件事是确定男孩的姿势。然后在HiggingFace上找到正确的模型提取出姿态。

Page14：Planning

接下来，找到一个后期图像模型，基于姿态来生成女孩的图像。［如图所示］

再使用图像转文本模型得到描述：“一个女孩坐在沙发上看书。”最后使用文本转语音模型读出描述。

这种方法很多时候会取得超出预期的效果。

总结来看，规划是指“训练语言模型进行推理、策划和分解复杂任务的能力。”这使得语言模型不仅能回答问题，还能主动制定并执行行动计划。

通过规划能力，语言模型可以自主分解任务，确定所需的子步骤和工具，并协调不同模型的调用。

规划赋予了语言模型一种“工具使用”的能力，使其不再被限制在特定领域，而是能够灵活地组合不同专业模型完成各种复杂任务。

Page15：Planning

Recommended reading：

Chain-of-Thought Prompting Elicits Reasoning in Large Language Models, by Wei et al. (2022)

该论文提出了“思维链提示”(Chain-of-Thought Prompting)的新方法，旨在促进大型语言模型进行逐步推理。通过特定的提示形式，可以引导语言模型分解复杂问题，逐步推导出解决方案。实验结果表明，思维链提示可显著提高语言模型在算术推理、常识推理和符号推理等任务上的表现。

HuggingGPT: Solving AI Tasks with ChatGPT and its Friends in Hugging Face, by Shen et al. (2023)

该工作将ChatGPT与Hugging Face生态系统中的多个专家模型相结合，构建了一个名为HuggingGPT的多模态AI系统。HuggingGPT能够利用ChatGPT的自然语言理解和生成能力，协调调用计算机视觉、语音识别等专家模型，完成复杂的多模态任务。作者设计了一种提示工程方法，使ChatGPT能够根据任务需求自主决策调用哪些专家模型。

Page16：Multiagent Collaboration

最后一个设计模式，Multiagent Collaboration，多智能体协作。

这种多Agent合作模式听起来可能有些奇特，但实际上它的效果可能比我们想象的要好。

有不少科幻片都描绘了这样的世界：数字实体执行一座城市的所有任务，人工智能可以与数字世界甚至物理世界的一切事物进行交互，并且能够不断的学习和适应新环境，周围的人对此司空见惯，仿佛一切都理应如此……

现在，随着AI Agents的应用浮出水面，这种幻想逐渐有了实现的可能性。

Page17：Multiagent Collaboration – ChatDev

去年7月，［面壁智能］联合几所研究院校，发布了一个“大模型驱动的全流程自动化软件开发框架”——ChatDev (Chat-powered Software Development）

它所做的就是一个多代理系统的例子。ChatDev拟作一个由多智能体协作运营的虚拟软件公司，你可以提示让LLM扮演CEO、CTO、程序员、设计师、产品经理或测试人员。

在人类“用户”指定一个具体的任务需求后，不同角色的智能体将进行交互式协同，最终产出一个完整软件（包括源代码、环境依赖说明书、用户手册等）。

具体它使用了哪些技术，ChatDev诞生的过程和年表，感兴趣的话可以看这个地址：https://github.com/OpenBMB/ChatDev

而我们可以从框架概要、评测结果、软件示例几个方面简单介绍一下ChatDev。

Page18：Multiagent Collaboration – ChatDev

举一个例子：

首先，我们作为人类（绿色头发小人）

他提出一个目标，要做一个五子棋游戏。

ChatDev则将其分为：软件设计（Designing）、系统开发（Coding）、集成测试（Testing）、文档编制（Documenting）四个主要环节。

之后，通过对软件开发瀑布模型的进一步分解，形成由原子任务构成的交流链（Chat Chain）。整条交流链可视为由原子任务组成的“软件生产线”。链中的每个子任务通过专业角色的智能体进行对话式信息交互和决策；驱动其进行自动化需求分析、头脑风暴、系统开发、集成测试、GUI创作、文档编制等全流程软件工程。

Page19：Multiagent Collaboration – ChatDev

最后，ChatDev将软件连同源代码、用户手册和依赖环境规范一起交付给用户。那这中间都发生了什么呢，我们从聊天链开始看一下ChatDev的架构和工作原理。

Page20：Multiagent Collaboration – ChatDev

正如我们在前面提到的，ChatDev框架使用瀑布模型进行软件开发，将软件开发过程分为四个阶段：设计、编码、测试和文档。

每个阶段在开发过程中都有自己的作用，它们之间需要有效的沟通。而确定每个环节参与的人和互动顺序也是一个问题。

为了解决这个问题，ChatDev框架使用了交流链（Chat Chain），这是一种通用架构。每次单独交流，主导都会先发指令，然后引导对话完成任务，同时助理们按照主导的指示，提出具有可行性的解决方案。然后导员和助理进行多轮讨论对话，直到达成共识。然后将其递交给下一个阶段，如此循序渐进，直至最终任务成功完成。

交流链为用户提供了开发过程的透明视图，揭示了决策路径，并提供了出现错误时调试的机会，允许最终用户分析和诊断错误，检查中间输出，并在认为有必要时干预这个过程。

Page21：Multiagent Collaboration – ChatDev – Designing

在设计阶段，ChatDev需要来自人类的初始想法作为输入，并且在此阶段设定几个预定义的角色。这个过程叫做［角色专业化（Role Specialization）］，角色专业化通过角色扮演机制（Role-Playing）确保每个智能体各司其职，在指定的专业角色下完成相应的方案提议和决策讨论。

之后的阶段叫［记忆流（Memory Stream）］，记忆流通过将历史对话进行呈现，保证上下文感知的对话过程，并动态地对对话历史信息进行汇总和决策。在这个阶段双方将达成共识。

但有时会出现一些不良行为，例如无限循环、无信息响应和指令冗余，即使双方达成了共识，但未触发预定义的通信协议等等状况。

为了解决这个问题，ChatDev引入了自我反思机制（Self-Reflection）。这有助于检索和提取记忆。在对话没有自动触发结束协议时生效，通过整轮对话进行文本摘要，摘录出对话过程达成一致后的最终决议。

Page22：Multiagent Collaboration – ChatDev – Designing

这个示例展现了 ChatDev 框架中“CEO”和“CTO”两个智能体对“编程语言研讨”的对话交流过程：

CEO：为了满足新用户的需求，实现桌面应用程序，你应该提出一种具体的编程语言。

CTO：Python 和Pygame库是实现基本五子棋游戏的合适选择。

CEO：太棒了！Python 是一种通用且广泛使用的编程语言，适用于实现基本的五子棋游戏。它的简洁性和可读性使其成为初学者和经验丰富的开发人员的首选。

CTO：让我们开始使用Pygame库在Python中开发基本的五子棋游戏！

CEO：<END>Python.

Page23：Multiagent Collaboration – ChatDev – Coding

在编码阶段，有三个预定义的角色，即CTO、程序员和设计师。聊天链机制将编码阶段划分为单独的亚原子任务，例如生成代码或设计界面。

ChatDev框架使用Python、Java和 C++等编程语言来处理复杂的软件系统，因为这些编程语言的模块化允许使用独立的对象，这些对象不仅有助于故障排除，而且还有助于协作开发，并且还可以通过继承的概念等特性减少整个系统的代码冗余度。

ChatDev使用代码演化（Version Evolution）机制，仅将最新版的源代码呈现给交流链的各个环节。

此外，传统的问答方法通常会导致出现不相关的信息或不准确，尤其是在生成代码时，因为提供简单的指令可能会导致代码幻觉问题，为了缓解这个问题，ChatDev引入了“思维指令”机制，具体是通过角色翻转（Role Flipping）来获取交流过程中，代码审查员（Instructor）实际想让程序员（Assistant）修改的精确片段，之后将此思维更加详细精确的指示注入给程序员进行代码优化。（例如编写未实现的接口、添加必要注释、消除测试BUG等问题）。

Page24：Multiagent Collaboration – ChatDev – Testing

在测试阶段，同样分为三个角色：程序员、测试员和评审员。他们同样通过角色翻转的机制来验证软件的执行情况，和评估应用程序的黑盒测试。

Page25：Multiagent Collaboration – ChatDev – Documenting

在完成设计、编码和测试阶段后，它会雇用几个代理，即CEO、CTO、CPO和程序员来生成软件项目的文档。通过需求和代码的理解进行环境配置说明书和用户手册的生成。

然后人类“用户”即可将ChatDev生成的软件“打包带走”并配置使用。

Page26：Multiagent Collaboration – ChatDev – Evaluation

ChatDev测评结果——“给我1杯可乐的钱和时间”

为了分析ChatDev框架的性能，开发团队根据一些关键指标（包括消耗的代币、对话总数、图像资产、软件文件、版本更新等）对框架生成的软件应用程序进行了统计分析。从任务库中随机提取了70个开发任务进行测试。根据用户任务需求的抽象或具体程度不同，ChatDev所生成的软件复杂度也大不相同，如图所示，ChatDev平均为软件生成了131.61行代码，2.9个外部依赖，及53.96行使用说明。

此外，ChatDev所生成的软件复杂度与用户任务需求的具体程度密切相关。而根据软件复杂度，每个任务完成的具体用时也有所浮动。从接收需求到生产完软件的全程开发周期最长耗时1030.0秒（17.16分钟）、最短耗时169.0秒。ChatDev的软件制作平均时间小于7.0分钟，且制作成本小于￥3.0元（即买一杯可乐🥤的价格并喝完它的时间）。

Page27：Multiagent Collaboration – ChatDev – What Can ChatDev Do?

ChatDev能做什么？

ChaDev可以生成的软件种类丰富，目前覆盖：编程助手（网络爬虫、数据库读写、文件批处理、网页设计），休闲小游戏（五子棋、贪吃蛇、乒乓球游戏）、效率管理工具（代办清单、数字时钟、数学计算器、密码生成器），创作辅助工具（词典、绘画板、图片编辑器）等。

当然ChatDev的能力边界不止这些示例，OpenBMB开源社区里有更多开源项目。感兴趣的可以去自己看一看。

Page28：Multiagent Collaboration – Devin

Devin：今年3月12日，美国一家创业公司（Cognition Labs）推出了号称「全球首位AI软件工程师」的AI Agent——Devin。不同于我们在前两年看到的GitHub Copilot等AI编程助手，Devin并非单纯辅助的角色，而是能够完全独立、端到端地完成整个开发项目，包括从编写代码、修复BUG到最终执行的完整编程生命周期。

这之后——

3月13日，（Devin 发布第二天）首次出现的Devin克隆版本——OpenDevin。

同样在3月13日，微软按捺不住提交了一篇关于全自动软件开发框架的论文，推出了AutoDev，同时还介绍了多智能体协同的概念。

3月18日，祝威廉的团队首次发布的命令行版Devin——AutoCoder。

4月2日，阿里的首个AI编程程序员——通义灵码上岗。

4月3日，普林斯顿大学发布了开源软件工程Agent——SWE-agent。

4月9日，初创公司Replit发布的Devin竞品——Replit Teams。

此外，还有许多早于Devin诞生的Agent。比如张海龙的Babel，是Devin的直接竞品，其团队更是目前国内唯一一个聚焦Coding Agent的初创企业。

随着类Devin工具的“扎堆”发布，编程领域的Agent已经为所有开发者展现了强大的能力。但想实现真正的通用人工智能（AGI），只让Agent会编程显然还是不够的，除了“AI程序员”，我们还需要各司其职的其他Agent（比如“AI数据科学家”、“AI物理学家”、“AI技术委员会”……）协同工作。

Page29：Multiagent Collaboration

回到主题，关于第四种模式——多智能体协作

可以预见的，未来，多智能体系统或许将成为解决复杂问题的有力工具，并展现出超越单一智能体的协同能力。

Communicative Agents for Software Development, Qian et al. (2023)

该论文提出了ChatDev系统，这是一种基于大型语言模型的多智能体协作框架，用于软件开发任务。ChatDev通过提示语言模型扮演不同角色（如CEO、设计师、开发人员等），模拟一个软件开发团队的协作过程。这些虚拟智能体可以就产品需求、设计、编码等展开持续对话，并最终生成相对完整的程序。实验表明，ChatDev在多个编程任务上表现出色，展现了多智能体协作的潜力。

AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation, Wu et al. (2023)

该工作提出了AutoGen，一种通过多智能体内部对话实现复杂任务的框架。AutoGen将多个语言模型组合成一个多智能体系统，通过分工协作完成从需求分析到代码生成的全流程。不同的智能体负责不同的子任务，如需求理解、架构设计、代码实现等，并通过自然语言对话进行协调。实验结果显示，AutoGen在代码生成等任务上表现优于单一语言模型，证明了多智能体方法的有效性。

Page30：Conclusion

总结：

1、由于采用了代理工作流，AI可以完成的任务将大幅增加。

2、我们要习惯于将任务委托给AI代理，并耐心等待回应。

3、快速生成token非常重要。即使从质量较低的LLM中生成更多的token，也能获得不错的结果。

4、如果您希望在自己的应用中运行诸如GPT-5/Claude4/Gemini2.0之类的下一个阶段的大语言模型，那么您可能已经可以在早期模型上通过代理推理获得类似的性能。

吴恩达：通往AGI（通用人工智能）的道路感觉像是一次旅程而非一个目的地，但我认为这种Agent工作流程可能帮助我们在这个非常长的旅程上向前迈出一小步。

Page30：

Reference：

https://www.andrewng.org/

https://github.com/OpenBMB/ChatDev/tree/main

Madaan, A., et al. (2023). Self-Refine: Iterative Refinement with Self-Feedback.

Shinn, S., et al. (2023). Reflexion: Language Agents with Verbal Reinforcement Learning.

Patil, P., et al. (2023). Gorilla: Large Language Model Connected with Massive APIs.

Yang, Y., et al. (2023). MM-REACT: Prompting ChatGPT for Multimodal Reasoning and Action.

Wei, J., et al. (2022). Chain-of-Thought Prompting Elicits Reasoning in Large Language Models.

Shen, S., et al. (2023). HuggingGPT: Solving AI Tasks with ChatGPT and its Friends in Hugging Face.

Qian, Q., et al. (2023). Communicative Agents for Software Development.

Wu, W., et al. (2023). AutoGen: Enabling Next-Gen LLM Applications via Multi-Agent Conversation.

Sequoia Capital. (2023). AI Ascent 2024. YouTube video

Thank

