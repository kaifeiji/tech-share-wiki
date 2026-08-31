# 2025-09-02 LWM - Solving-Real-World-Problems-with-AI - Presentation Text

- Message ID: reply-chain-summary-1752219402889
- Author: Lemao Wu
- Posted: 2025-07-11T07:36:42.889Z
- Source files: 2

## SharePoint: LWM-Solving-Real-World-Problems-with-AI.pdf

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/LWM-Solving-Real-World-Problems-with-AI.pdf
- Local source: data\teams\files\LWM-Solving-Real-World-Problems-with-AI.pdf

LWM: Solving Real-World Problems
with AI
Lemao Wu
September 2, 2025

-- 1 of 17 --

-- 2 of 17 --

Outline
Why LWM?
Core Tech
Applications
Challenges

-- 3 of 17 --

LLM vs. LWM
LLM LWM
Vague advice Actionable plans
Text-based Physics + Memory
Understands instructions Executes actions correctly

-- 4 of 17 --

LWM Core Tech - 4 Layers
Core Logic: Tech chain for real-world problem-solving
Foundation: World Models
Learn environment rules
Data: Multimodal Tokenization + Fusion
Unify diverse info
Ability: Simulation & Prediction + Memory
& Grounding
Use knowledge
Efficiency: Ring Attention
Fast processing for complex tasks

-- 5 of 17 --

Foundation - World Models
Solves: Learn real-world rules (e.g., glass gravity)
Traditional RL: High cost (100+ real trials)
Core Idea: "Virtual Lab" ³ Train a dynamics model to predict: State (s) + Action (a) ³ Next State (s') + Reward (r)
Current State (s)
Initial environment
condition
Action (a)
Agent's chosen move
Next State (s')
Resulting environment
Reward (r)
Feedback signal

-- 6 of 17 --

Data - Multimodal
Tokenization + Fusion
Problem: Diverse data formats
Visual/action/language data in different formats
Step 1: Tokenization (VQ-VAE/VQGAN)
Convert each modality into discrete tokens
Step 2: Fusion (Shared latent space)
Combine tokens in unified representation
Value: AI connects all info across modalities for comprehensive
understanding

-- 7 of 17 --

Ability - Simulation & Prediction + Memory &
Grounding
Simulation & Prediction:
"Mental Rehearsal" ³ Test multiple actions virtually
Multi-step prediction: Simulate 5-10 future states
Memory & Grounding:
Memory: Stores key info
Grounding: Links predictions to real observations
Simulate Multiple
Actions
Predict Future
Outcomes
Store Key
Memories
Ground
Predictions

-- 8 of 17 --

Efficiency - Ring Attention
Problem
Slow long-sequence
processing
How
Ring-structured attention
(adjacent tokens)
Value
Fast + Low memory

-- 9 of 17 --

Application 1 - Robotics &
Embodied AI
Scenario
Restaurant robots delivering
soup (avoid chairs/kids; no
spills).
Key Tech
World Models + Multimodal
Fusion + Simulation
Examples
Google RT-2
Tesla Optimus
World Models
Map layout, objects, people
Multimodal Fusion
Combine vision and spatial
sensors
Simulation
Predict paths to avoid spills

-- 10 of 17 --

Application 2 - Autonomous Driving
Scenario: Rainy day ³ car ahead slows; motorcycle nearby ³ how to steer/brake?
World Models
Understand physics of wet roads
Memory
Track vehicle positions over time
Simulation
Test braking vs. steering scenarios
Decision
Choose safest action
Examples: Tesla FSD, Waymo

-- 11 of 17 --

Application 3 - Digital Twins & Simulation
What it is: Virtual replicas of real systems (factories, cities) for "pre-rehearsal".
Use Cases
Simulate "robot moving heavy parts in the factory ³
avoid equipment collision" before real operation.
BMW's digital twin factory (NVIDIA Omniverse) ³
predicts equipment vibration risks; cuts costs by 20%.

-- 12 of 17 --

Application 4 - Scientific Discovery
Core
Rule-learning + Prediction
Example
DeepMind AlphaFold (protein 3D structure)
Future
New materials, drug R&D
Learn Rules
Infer patterns from
experimental and simulation
data
Predict Outcomes
Generate hypotheses for unseen
molecular states
Validate by Simulation
Test predictions with high-
fidelity simulations
Enable Breakthroughs
Discover protein folds, materials,
and drugs

-- 13 of 17 --

Key Challenges for LWM
Scalability vs.
Compute Cost
Balancing model complexity
with computational
requirements
Simulation-Reality
Gap
Ensuring virtual predictions
match real-world outcomes
Alignment & Safety
Developing systems that act
according to human values
and intentions
Addressing these challenges is crucial for the widespread
adoption and responsible deployment of Large World Models
technology across industries.

-- 14 of 17 --

Conclusion
LWM9s Value: Upgrade AI from "vague
advice" to "real-world action" (solves
LLM9s limitations).
Tech & Application Link: 4 core layers
work together to power robotics, AD,
science, etc.
Future: LWM9s "understand the world"
idea continues to guide AI research4
toward AI that solves practical problems.

-- 15 of 17 --

References
https://github.com/LargeWorldModel/LWM
https://huggingface.co/LargeWorldModel
https://arxiv.org/abs/2410.08368
https://arxiv.org/abs/2402.08268

-- 16 of 17 --

Thank You!

-- 17 of 17 --

## Gamma: LWM-Solving-Real-World-Problems-with-AI-xm8stu9yzna8l85.pdf

- Source URL: https://gamma.app/docs/LWM-Solving-Real-World-Problems-with-AI-xm8stu9yzna8l85
- Local source: data\teams\gamma\LWM-Solving-Real-World-Problems-with-AI-xm8stu9yzna8l85--7c98f666a5.pdf

LWM: Solving Real-World
Problems with AI
Lemao Wu
September 2, 2025
由 	制作

-- 1 of 17 --

由 	制作

-- 2 of 17 --

Outline
Why LWM?
Core Tech
Applications
Challenges
LLM vs. LWM
LLM 	LWM
Vague advice 	Actionable plans 由 	制作

-- 3 of 17 --

Text-based 	Physics + Memory
Understands instructions 	Executes actions correctly
由 	制作

-- 4 of 17 --

LWM Core Tech - 4 Layers
Core Logic: Tech chain for real-world problem-solving
Foundation: World Models
Learn environment rules
Data: Multimodal Tokenization + Fusion
Unify diverse info
Ability: Simulation & Prediction +
Memory & Grounding
Use knowledge
Efficiency: Ring Attention
Fast processing for complex tasks
由 	制作

-- 5 of 17 --

Foundation - World Models
Solves: Learn real-world rules (e.g., glass gravity)
Traditional RL: High cost (100+ real trials)
Core Idea: "Virtual Lab" → Train a dynamics model to predict: State (s) + Action (a) → Next State (s') + Reward (r)
Current State (s)
Initial environment
condition
Action (a)
Agent's chosen move
Next State (s')
Resulting environment
Reward (r)
Feedback signal
由 	制作

-- 6 of 17 --

Data - Multimodal
Tokenization + Fusion
Problem: Diverse data formats
Visual/action/language data in different formats
Step 1: Tokenization (VQ-VAE/VQGAN)
Convert each modality into discrete tokens
Step 2: Fusion (Shared latent space)
Combine tokens in unified representation
Value: AI connects all info across modalities for comprehensive
understanding
由 	制作

-- 7 of 17 --

Ability - Simulation & Prediction + Memory &
Grounding
Simulation & Prediction:
"Mental Rehearsal" → Test multiple actions virtually
Multi-step prediction: Simulate 5-10 future states
Memory & Grounding:
Memory: Stores key info
Grounding: Links predictions to real observations
Simulate Multiple
Actions
Predict Future
Outcomes
Store Key
Memories
Ground
Predictions
由 	制作

-- 8 of 17 --

Efficiency - Ring Attention
Problem
Slow long-sequence
processing
How
Ring-structured attention
(adjacent tokens)
Value
Fast + Low memory
由 	制作

-- 9 of 17 --

Application 1 - Robotics
& Embodied AI
Scenario
Restaurant robots
delivering soup (avoid
chairs/kids; no spills).
Key Tech
World Models + Multimodal
Fusion + Simulation
Examples
Google RT-2
Tesla Optimus
由 	制作

-- 10 of 17 --

World Models
Map layout, objects, people
Multimodal Fusion
Combine vision and spatial
sensors
Simulation
Predict paths to avoid spills
Application 2 - Autonomous Driving
Scenario: Rainy day → car ahead slows; motorcycle nearby → how to steer/brake?
由 	制作

-- 11 of 17 --

World Models
Understand physics of wet roads
Memory
Track vehicle positions over time
Simulation
Test braking vs. steering scenarios
Decision
Choose safest action
Examples: Tesla FSD, Waymo
Application 3 - Digital Twins & Simulation
What it is: Virtual replicas of real systems (factories, cities) for "pre-rehearsal".
Use Cases
由 	制作

-- 12 of 17 --

Simulate "robot moving heavy parts in the factory →
avoid equipment collision" before real operation.
BMW's digital twin factory (NVIDIA Omniverse) →
predicts equipment vibration risks; cuts costs by
20%.
Application 4 - Scientific Discovery
由 	制作

-- 13 of 17 --

Core
Rule-learning + Prediction
Example
DeepMind AlphaFold (protein 3D
structure)
Future
New materials, drug R&D
Learn Rules
Infer patterns from
experimental and simulation
data
Predict Outcomes
Generate hypotheses for unseen
molecular states
Validate by Simulation
Test predictions with high-
fidelity simulations
Enable Breakthroughs
Discover protein folds, materials,
and drugs
由 	制作

-- 14 of 17 --

Key Challenges for LWM
Scalability vs. Compute Cost
Balancing model complexity with computational
requirements
Simulation-Reality Gap
Ensuring virtual predictions match real-world outcomes
Alignment & Safety
Developing systems that act according to human values and
intentions
由 	制作

-- 15 of 17 --

Addressing these challenges is crucial for the widespread
adoption and responsible deployment of Large World
Models technology across industries.
Conclusion
LWM’s Value: Upgrade AI from "vague
advice" to "real-world action" (solves
LLM’s limitations).
Tech & Application Link: 4 core layers
work together to power robotics, AD,
science, etc.
Future: LWM’s "understand the world"
idea continues to guide AI research—
toward AI that solves practical
problems.
References
https://github.com/LargeWorldModel/LWM
https://huggingface.co/LargeWorldModel
https://arxiv.org/abs/2410.08368
由 	制作

-- 16 of 17 --

https://arxiv.org/abs/2402.08268
Thank You!
Gamma 能在几分钟内将创意转化为演示文稿，深受超过 7000 万用户的喜爱。 	免费开始
由 	制作

-- 17 of 17 --

