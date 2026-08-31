# 2025-10-14 Agent Lightning - Presentation Text

- Message ID: reply-chain-summary-1755570018334
- Author: Dan Jiang
- Posted: 2025-08-19T02:20:18.334Z
- Source files: 2

## SharePoint: Agent-Lightning.pdf

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/Agent-Lightning.pdf
- Local source: data\teams\files\Agent-Lightning.pdf

Agent Lightning:
Optimize ANY agent with
ANY framework
Dan Jiang 2025/10/21

-- 1 of 19 --

Agenda
Introduction
The AI Agent Challenge Today
What is Agent Lightning
Key Highlights
Technical Core
Agents as MDPs
Unified Data Interface
LightningRL Framework
Architecture & Application
System Architecture Overview
How Agent Lightning Works
Use Cases & Demo
Impact & Future
Benefits & Practical Considerations
Future Work & Extensions
Q&A

-- 2 of 19 --

The AI Agent Challenge Today
1
Limits of Context Engineering
Prompt and context design alone cannot unlock the full potential of LLM-based agents.
Training or fine-tuning is needed to adapt agents effectively.
2
Static Data vs. Real-World Interaction
Human-curated datasets miss the richness of real-world agent experiences.
Leveraging interaction data enables more adaptive and versatile agents.
3
Challenges Extending RL to Agents
Existing RL methods focus on static, single-turn tasks (e.g., alignment, math).
Agents add complexity (multi-step reasoning, tool use, API calls) and diversity (different applications, workflows).
This makes RL design and system integration substantially harder.

-- 3 of 19 --

What is Agent Lightning
Agent Lightning is a flexible and extensible framework that enables seamless agent optimization for any existing agent
framework. Here agent optimization includes various data-driven techniques to customize the agent for better performance, including
but not limited to model fine-tuning, prompt tuning, model selection, etc. By bridging the gap between agent workflow
development and agent optimization, Agent Lightning empowers developers to go beyond static, pre-trained models and unlock the
full potential of adaptive, learning-based agents

-- 4 of 19 --

Highlights
Seamless Integration
Works with any agent framework (OpenAI Agent SDK,
LangChain, AutoGen, etc.) 4 no code changes required.
Decoupled Design
Lightning Server & Client separate training from agent logic,
enabling plug-and-play optimization.
Real-World Ready
Handles multi-turn interactions, memory, and multi-agent
coordination for dynamic applications.
Built-in Error Monitoring
Tracks execution failures and edge cases to ensure stable,
reliable optimization.

-- 5 of 19 --

Technical Core
Agents as MDPs
Unified Data Interface
LightningRL Framework

-- 6 of 19 --

Agents as MDPs: What is an MDP?
A Markov Decision Process (MDP) provides a robust
mathematical framework for modeling decision-making in
situations where outcomes are partly random and partly under
the control of a decision maker. It's the standard framework for
reinforcement learning.
Why MDP for Agents?
Agent workflows = sequences of states, actions, and
outcomes.
Natural fit: multi-turn reasoning, external tool/API calls, error
states.
Makes agent execution trainable with RL.
State (s)
The agent9s complete context at any given step, with
all relevant information for decision-making.
Action (a)
The model9s output or a specific tool call executed
by the agent in response to its current state.
Reward (r)
A feedback signal indicating the success or failure of
the agent's actions in achieving its task goals.
Transition (t)
Describes how the agent's state evolves to a new
state after an action, leading for further decisions.
Discount Factor (³)
A 0~1 value that determines the importance of future
rewards compared to immediate rewards.

-- 7 of 19 --

Unified Data Interface
For the -th execution of task , state at timestep containing variables (Semantic Variable) is represented as:	k x t V
state (x, k) =	t variable	{ i
x,k,t}i=1
V
Changes to Semantic Variables occur through Component Invocation of agents. Assume that the -th execution of consists of
component invocations/calls:
k x N
call =i
x,k (meta , input , output ), with output =i
x,k
i
x,k
i
x,k
i
x,k C (input )	i i
x,k
execution(x, k) = call	{ i
x,k }i=1
N
An execution with its reward signals is represented as:
execution (x, k) =R (call , r )	{ i
x,k
i
x,k }i=1
N
Universality Decoupling Simplification

-- 8 of 19 --

LightningRL
01
Credit assignment
Simply assumes each action within the
episode has the same value, equal to the
final return R
02
Trajectories to transitions
Each transition includes the current input
(current state context), output, and reward
(from step 1)
03
Existing single-call RL training
GRPO (Group Relative Policy
Optimization), PPO (Proximal Policy
Optimization), REINFORCE++

-- 9 of 19 --

Architecture &
Application
System Architecture Overview
How Agent Lightning Works
Use Cases & Demo

-- 10 of 19 --

System Architecture

-- 11 of 19 --

How Agent Lightning Works
Start server & tasks
Initialize server, load LLM,
select training task, and
generate temporary API for
client.
Agent runs client-side
Client-side agents execute
tasks using the provided API
to retrieve results. Interaction
trajectories are automatically
captured by server.
Reward computing
Calculate rewards by
comparing execution results
against training data. The full
trace and final reward are
then packaged and sent to
the server.
Training
Server processes reward-
annotated traces, updates the
LLM through training, and
prepares the refined model for
future tasks.

-- 12 of 19 --

Use Cases
Text-to-SQL via Spider
Natural language ³ SQL queries, improved
accuracy with RL.
RAG via MuSiQue
External knowledge retrieval, more relevant
responses.
Math Tool Utilization
Multi-step math solving, higher consistency
and fewer errors.
Prompt Optimization
Finds the best system prompt, boosting agent
performance.

-- 13 of 19 --

Demo
Find the best system prompt

-- 14 of 19 --

Impact & Future
Benefits & Practical Considerations
Future Work & Extensions
Q&A

-- 15 of 19 --

Practical Considerations
Compute Requirements
RL-based optimization is resource
intensive 4 even small demos may
need g 40 GB GPUs.
Data Utilization
Effectively leveraging logs from real
agent runs (vs. static datasets) is key
to scalable training.
Beyond Model Training
Performance can also be improved via
prompt design, context management,
tool selection, or workflow refinement.
Reward Design
Defining meaningful reward signals that reflect real task
success remains non-trivial.
System Integration
Ensuring smooth data flow between agent runtime, training
infrastructure, and evaluation pipelines is crucial for reliability.

-- 16 of 19 --

Future Work & Extensions
Optimization Methods
Focusing on the key components and its invocations is a
principle way for agent optimization, not limiting to RL-based
methods - <Components of Interest= (CoI)
RL Algorithms
These aspects include but are not limited to long-horizon
credit assignment, exploration algorithms, off-policy
algorithms, and so on.
RL System Infrastructure for Agents
The further disaggregation of system components4
separating the trainer, rollout (inference engine), and agent
workflows4to address the rollout bottleneck and enhance
scalability in large-scale RL training.
Efficient Serving
Advanced approaches with more LLM-friendly abstraction,
sparse computing for long-context processing, better
resource scheduling for serving environments and tools, etc.

-- 17 of 19 --

Reference
Project page: https://www.microsoft.com/en-us/research/project/agent-lightning/
GitHub repo: https://github.com/microsoft/agent-lightning?tab=readme-ov-file
arXiv paper: Agent Lightning: Train ANY AI Agents with Reinforcement Learning
Medium blog: Training AI Agents to Write and Self-correct SQL with Reinforcement Learning

-- 18 of 19 --

Q & A

-- 19 of 19 --

## Gamma: Agent-Lightning--y6wr6rwckft5vjj.pdf

- Source URL: https://gamma.app/docs/Agent-Lightning--y6wr6rwckft5vjj
- Local source: data\teams\gamma\Agent-Lightning--y6wr6rwckft5vjj--a80c6ad32a.pdf

Agent Lightning:
Optimize ANY agent with
ANY framework
Dan Jiang 	2025/10/21
Agenda
Introduction
The AI Agent Challenge Today
What is Agent Lightning
Key Highlights
Technical Core
Agents as MDPs
Unified Data Interface
LightningRL Framework
由 	制作

-- 1 of 19 --

Architecture & Application
System Architecture Overview
How Agent Lightning Works
Use Cases & Demo
Impact & Future
Benefits & Practical Considerations
Future Work & Extensions
Q&A
由 	制作

-- 2 of 19 --

The AI Agent Challenge Today
1
Limits of Context Engineering
Prompt and context design alone cannot unlock the full potential of LLM-based agents.
Training or fine-tuning is needed to adapt agents effectively.
2
Static Data vs. Real-World Interaction
Human-curated datasets miss the richness of real-world agent experiences.
Leveraging interaction data enables more adaptive and versatile agents.
3
Challenges Extending RL to Agents
Existing RL methods focus on static, single-turn tasks (e.g., alignment, math).
Agents add complexity (multi-step reasoning, tool use, API calls) and diversity (different applications,
workflows).
This makes RL design and system integration substantially harder.
由 	制作

-- 3 of 19 --

What is Agent Lightning
Agent Lightning is a flexible and extensible framework that enables seamless agent optimization for any existing agent
framework. Here agent optimization includes various data-driven techniques to customize the agent for better performance,
including but not limited to model fine-tuning, prompt tuning, model selection, etc. By bridging the gap between agent
workflow development and agent optimization, Agent Lightning empowers developers to go beyond static, pre-trained
models and unlock the full potential of adaptive, learning-based agents
由 	制作

-- 4 of 19 --

Highlights
Seamless Integration
Works with any agent framework (OpenAI Agent SDK,
LangChain, AutoGen, etc.) — no code changes required.
Decoupled Design
Lightning Server & Client separate training from agent
logic, enabling plug-and-play optimization.
Real-World Ready
Handles multi-turn interactions, memory, and multi-agent
coordination for dynamic applications.
Built-in Error Monitoring
Tracks execution failures and edge cases to ensure
stable, reliable optimization.
由 	制作

-- 5 of 19 --

Technical Core
Agents as MDPs
Unified Data Interface
LightningRL Framework
Agents as MDPs: What is an MDP?
A Markov Decision Process (MDP) provides a robust
mathematical framework for modeling decision-making in
situations where outcomes are partly random and partly
under the control of a decision maker. It's the standard
framework for reinforcement learning.
State (s)
由 	制作

-- 6 of 19 --

Why MDP for Agents?
Agent workflows = sequences of states, actions, and
outcomes.
Natural fit: multi-turn reasoning, external tool/API calls,
error states.
Makes agent execution trainable with RL.
The agent’s complete context at any given
step, with all relevant information for decision-
making.
Action (a)
The model’s output or a specific tool call
executed by the agent in response to its
current state.
Reward (r)
A feedback signal indicating the success or
failure of the agent's actions in achieving its
task goals.
Transition (t)
Describes how the agent's state evolves to a
new state after an action, leading for further
decisions.
Discount Factor (γ)
A 0~1 value that determines the importance of
future rewards compared to immediate
rewards.
由 	制作

-- 7 of 19 --

Unified Data Interface
For the -th execution of task , state at timestep containing 	variables (Semantic Variable) is represented as:	k 	x 	t 	V
state (x, k) =	t 	variable	{ i
x,k,t}i=1
V
Changes to Semantic Variables occur through Component Invocation of agents. Assume that the -th execution of
consists of 	component invocations/calls:
k 	x
N
call 	=i
x,k (meta 	, input 	, output 	), 	with output 	=i
x,k
i
x,k
i
x,k
i
x,k C (input 	)	i 	i
x,k
execution(x, k) = call	{ i
x,k }i=1
N
An execution with its reward signals is represented as:
execution (x, k) =R (call 	, r 	)	{ 	i
x,k
i
x,k }i=1
N
由 	制作

-- 8 of 19 --

Universality 	Decoupling 	Simplification
LightningRL
01
Credit assignment
Simply assumes each action within the
episode has the same value, equal to
the final return R
02
Trajectories to transitions
Each transition includes the current
input (current state context), output, and
reward (from step 1)
03
Existing single-call RL training
GRPO (Group Relative Policy
Optimization), PPO (Proximal Policy
Optimization), REINFORCE++
由 	制作

-- 9 of 19 --

Architecture &
Application
System Architecture Overview
How Agent Lightning Works
Use Cases & Demo
由 	制作

-- 10 of 19 --

System Architecture
How Agent Lightning Works 由 	制作

-- 11 of 19 --

Start server & tasks
Initialize server, load LLM,
select training task, and
generate temporary API for
client.
Agent runs client-
side
Client-side agents execute
tasks using the provided
API to retrieve results.
Interaction trajectories are
automatically captured by
server.
Reward computing
Calculate rewards by
comparing execution
results against training
data. The full trace and final
reward are then packaged
and sent to the server.
Training
Server processes reward-
annotated traces, updates
the LLM through training,
and prepares the refined
model for future tasks.
由 	制作

-- 12 of 19 --

Use Cases
Text-to-SQL via Spider
Natural language → SQL queries,
improved accuracy with RL.
RAG via MuSiQue
External knowledge retrieval, more
relevant responses.
Math Tool Utilization
Multi-step math solving, higher
consistency and fewer errors.
Prompt Optimization
Finds the best system prompt, boosting
agent performance.
由 	制作

-- 13 of 19 --

由 	制作

-- 14 of 19 --

Demo
Find the best system prompt
由 	制作

-- 15 of 19 --

Impact & Future
Benefits & Practical Considerations
Future Work & Extensions
Q&A
由 	制作

-- 16 of 19 --

Future Work & Extensions
Optimization Methods 	RL Algorithms
Practical Considerations
Compute Requirements
RL-based optimization is resource
intensive — even small demos may
need ≥ 40 GB GPUs.
Data Utilization
Effectively leveraging logs from real
agent runs (vs. static datasets) is
key to scalable training.
Beyond Model Training
Performance can also be improved
via prompt design, context
management, tool selection, or
workflow refinement.
Reward Design
Defining meaningful reward signals that reflect real task
success remains non-trivial.
System Integration
Ensuring smooth data flow between agent runtime,
training infrastructure, and evaluation pipelines is crucial
for reliability.
由 	制作

-- 17 of 19 --

Focusing on the key components and its invocations is
a principle way for agent optimization, not limiting to RL-
based methods - “Components of Interest” (CoI)
These aspects include but are not limited to long-
horizon credit assignment, exploration algorithms, off-
policy algorithms, and so on.
RL System Infrastructure for Agents
The further disaggregation of system components—
separating the trainer, rollout (inference engine), and
agent workflows—to address the rollout bottleneck and
enhance scalability in large-scale RL training.
Efficient Serving
Advanced approaches with more LLM-friendly
abstraction, sparse computing for long-context
processing, better resource scheduling for serving
environments and tools, etc.
Reference
Project page: https://www.microsoft.com/en-us/research/project/agent-lightning/
GitHub repo: https://github.com/microsoft/agent-lightning?tab=readme-ov-file
arXiv paper: Agent Lightning: Train ANY AI Agents with Reinforcement Learning
Medium blog: Training AI Agents to Write and Self-correct SQL with Reinforcement
Learning
由 	制作

-- 18 of 19 --

Gamma 能在几分钟内将创意转化为演示文稿，深受超过 7000 万用户的喜爱。 	免费开始
Q & A
由 	制作

-- 19 of 19 --

