# 2024-10-22 End-to-end Autonomous Driving: A New Era? - Presentation Text

- Message ID: reply-chain-summary-1724728827898
- Author: Bing'An Chen
- Posted: 2024-08-27T03:20:27.898Z
- Source files: 1

## SharePoint: 20241022-End2EndAutonomousDriving-BingAn.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/10-22-2024%20End-to-End%20Autonomous%20Driving-Bing%27An%20Chen/20241022-End2EndAutonomousDriving-BingAn.pptx?d=w6d02f45825ad439e90fad1abd692a4f2&csf=1&web=1&e=LyIgWa
- Local source: data\teams\files\20241022-End2EndAutonomousDriving-BingAn.pdf

End-to-End
Autonomous Driving
p r e s e n t a t i o n
d e s i g n
t e m p l a t e
Oct 22nd
Bing 'An

-- 1 of 28 --

End-to-end
Autonomous
Driving
Contents
1. Conventional Autonomous Driving
2. Motivation & Trends
3. Roadmap
4. Methods
5. Frontiers and Challenges
6. Summary

-- 2 of 28 --

Conventional Autonomous Driving Systems
Perception Prediction Planning
What are around?
How will they go in the future?
Where should I go?

-- 3 of 28 --

Conventional Autonomous Driving Systems – Modular
Based
• Independent teams for module
development
• Dataset friendly
• Quantitatively evaluation for
intermediate tasks
• Great interpretability
• Parallel onboard deployment
• Error accumulation, information
loss. Results, instead of features are
traversed across modules.
• Openset problems
• Long-tail problems

-- 4 of 28 --

Motivation | Why End-to-end Autonomous Driving?
End-to-end autonomous driving system - A suite of fully
differentiable programs that:
• Take raw sensor data as input
• Produce a plan and/or low-level control actions as
output

-- 5 of 28 --

Motivation | Why End-to-end Autonomous Driving?
• Simplicity in combining all modules into a single model
that can be joint trained
• Preventing cascading errors in modular design
• Directly optimized toward the ultimate task, planning /
trajectory prediction
• Computational efficiency (all shared backbone),
production-level friendly

-- 6 of 28 --

Motivation | Why End-to-end Autonomous Driving?
• Closed-loop evaluation only available in simulator /
onboard test
• Lack of real-world data (Generalization)
• Hard to interpret / XAI

-- 7 of 28 --

Tesla FSD
Trending | End-to-end Autonomous Driving?

-- 8 of 28 --

Trending | End-to-end Autonomous Driving
(FSD) is reserved for when FSD is end-
to-end AI, from images in to steering.
Brakes & acceleration out.
• Currently, End-to-end FSD is probably a backup module
• Massive high-quality data prevail
• Mapless is promising and feasible

-- 9 of 28 --

Mobiley
e
Mobileye announces its E2E Approach in CES
2024
Waymo
Waymo started to use E2E to perform Multi-
View Fusion for 3D Object Dectection in LiDar
Point Clouds
End-to-End Multi-View Fusion for 3D Object Detection in
LiDAR Point Clouds
Wayve
Next-Generation Automated Driving: the
Power of End-to-End AI

-- 10 of 28 --

XPENG
Xiaopeng will achieve the full deployment of
end-to-end large models in vehicles
Xiaomi
Xiaomi's self-developed end-to-end perception
and decision-making large model will be the
first in the world to be implemented in vehicles.
C.
Etc.

-- 11 of 28 --

Roadmap

-- 12 of 28 --

Roadmap | End-to-end Autonomous Driving
•CARLA Simulator

-- 13 of 28 --

Roadmap | End-to-end Autonomous Driving
Summary:
• CARLA leaderboard gets much improved over the years. With new mapping /
scenarios (leaderboard v2) and nuPlan benchmark, this field got so much to do.
• RL method is prevalent in the beginning (since it’s natural)
• Input modality and more advanced structure boosts the performance

-- 14 of 28 --

Roadmap | End-to-end Autonomous Driving
Summary:
• The First Neural Net based method dates back to 2016 using Imitation Learning
• Learned policy from Experts (IL), with data augmentation, could prevail in
performance
• Interpretability, with explicit design in the network stands out recently
• End-to-end design comes to obsess many merits in previous attempt

-- 15 of 28 --

Methods Fundamental principles behind most existing end-to-end self-driving
approachs.,

-- 16 of 28 --

Roadmap | End-to-end Autonomous Driving
Imitation Learning：Learn a policy from expert demonstrations
• Expert demonstrations are provided
• Supervised learning problem
• Behavior Cloning, Inverse Optimal Control (Inverse Reinforcement Learning)

-- 17 of 28 --

Roadmap | End-to-end Autonomous Driving
Reinforcement Learning: Learn a policy through trial-and-error
• No expert demonstrations given
• Agent discovers itself which actions maximize the expected future reward
• The agent interacts with the environment and obtains reward
• The agent discovers good actions and improves its policy

-- 18 of 28 --

Method | End-to-end Autonomous Driving
Reinforcement Learning:
• Straightforward idea, early attempts
• Easy be trained with privileged
simulator information
• Exploration & Exploitation relieve
causal confusion
• Large search/state-action space (𝛑), especially in outdoor driving
scenarios; long training times
• Trained in simulation mainly. Sim2Real gap.
• And…

-- 19 of 28 --

Frontiers and
Challenges

-- 20 of 28 --

Key Challenges
Sensing and
Input
Modalities
Visual
Abstraction
World
Modeling
for MBRL
Multi-task
Learning

-- 21 of 28 --

Key Challenges
Policy
Distillation
Safe
Guarantee
Causal
Confusion
Robustness
&Generalizati
on

-- 22 of 28 --

Dilemma over Sensing and Input
Modalities
Early Fusion
• Combine sensory information before feeding it into the
feature extractor
• Concatenation (imgs, or point-painting)
Middle Fusion
• Separately encode inputs and then combining them at the
feature level
• Transformer attention
• Fusion under BEV space
Late Fusion
• Combine multiple results from multi-modalities
Challenge:
Various sensors possess distinct perspectives, data distributions (similar issues in perception tasks).
Some unique inputs such as vehicle states and navigation signals exist for E2E driving

-- 23 of 28 --

Summary

-- 24 of 28 --

Folded Arrow Process
01
02
03
04
05
06
Imitation and Reinforcement Learning
End-to-end systems rely on imitation learning (e.g., behavior
cloning, inverse optimal control) or reinforcement learning
Key Challenges
Large state-action space, causal confusion, the
Sim2Real gap, and ensuring the model’s safety
and generalization are critical hurdles.
And…
Future Trends
Integrating foundation models, visual pre-
training, and multi-task learning
Multi-Modal Sensing and Fusion
cameras, LiDAR, and HD maps, using early,
middle, or late fusion strategies
End-to-End Autonomous Driving
This approach generates driving decisions directly
from raw sensor input, optimizing perception and
planning jointly, but faces challenges in
interpretability and robustness.

-- 25 of 28 --

Some Thoughts..
c Waiting for
the
singularity
Any déjà vu with the evolution of GPT?
a E2E and LLM
Researchers have introduced an
innovative language-guided, end-to-
end closed-loop autonomous driving
framework called LMDrive.
b LM’s Poor 3D
Spatial
AbilityFacing similar problem with GIS
engineers.

-- 26 of 28 --

Thank you
p r e s e n t a t i o n
d e s i g n
t e m p l a t e

-- 27 of 28 --

Reference
1. End-to-End Driving at Scale with Hydra-MDP | NVIDIA Technical
Blog
2. End-to-end Autonomous Driving: Challenges and Frontiers
arXiv:2306.16927v3 [cs.RO] 15 Aug 2024
3. Level 2 Autonomous Driving on a Single Device: Diving into the
Devils of Openpilot arXiv:2206.08176v1 [cs.CV] 16 Jun 2022
4. https://opendrivelab.github.io/

-- 28 of 28 --

