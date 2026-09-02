# 2026-06-02 Beyond the Map: What AI World Models Mean for Geospatial - Presentation Text

- Message ID: reply-chain-summary-1777452779395
- Author: Victor Xue
- Posted: 2026-04-29T08:52:59.395Z
- Source files: 1

## SharePoint: Beyond-the-Map (1).pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/Beyond-the-Map%20(1).pptx
- Local source: data\teams\files\Beyond-the-Map (1).pptx

## Slide 1

Beyond the Map
What AI World Models Mean for Geospatial
Victor Xue · 2026 Tech Share · Esri

## Slide 2

Today's flow
Why world models?
ANI → AGI gap, prediction, action, and internal world state.
Why geospatial should care
From measured space to generated / simulatable places.
Three demos
Text-to-world, image-to-world, and simulation.
What stays with ArcGIS
Measured truth, validation, and operational credibility.

## Slide 3

ANI, AGI, ASI
Before we talk about world models, one vocabulary check:
ANI
Task-specific or bounded-domain AI. Excels at narrow, well-defined problems.
AGI
Hypothetical general intelligence that can learn, reason, adapt, and plan across domains.
ASI
Speculative intelligence beyond human capability. Largely theoretical today.
The useful question today is the gap between
ANI
and
AGI
.

## Slide 4

Why Good Prediction Is Not a World Model
Good prediction can still miss the world.
Language is a thin slice of reality
A model can learn many useful patterns:
What words usually follow other words
What turns usually follow other turns
What routes usually work in familiar data
But text tokens float over missing physical experiences: balance, weight, light, action consequences.
Robust intelligence needs more than patterns
A street grid can be memorized without understanding it. Real navigation requires:
The question is whether the model has learned the
coherent structure underneath the sequence
.
Grounding
Causality
Time
Transfer

## Slide 5

Why World Models?
The ANI-to-AGI gap is a robustness gap. World models are one candidate bridge because they organize intelligence around a core loop:
See / Perceive
What is here now
Predict
What is likely to happen next
Act
What changes when I act
The point is not image generation. The point is
robust agency
.

## Slide 6

What is a World Model?
A world model is an AI system that learns an internal representation of how a world works — its structure, dynamics, and physics — then uses that representation to predict, generate, edit, or simulate that world.
The key word is
world
, not
picture
.
Generative models
World models
Take a prompt → produce output frames
Take prompts, images, or actions → build a latent world state
Produce a finished artifact
Produce an interactive substrate
"What should this look like?"
"What happens in this world if...?"

## Slide 7

2018 ANCHOR
The 2018 Anchor: See, Predict, Act
Ha & Schmidhuber split the agent into three roles:
V — Vision
Compress pixels into latent
z
.
M — Memory
Predict the next latent state from current state, action, and history.
C — Controller
Choose actions from the predictive state.
The breakthrough was not photorealism.
It was this idea:
learn a compact model of the world, practice behavior through it, and bring useful behavior back to reality.

## Slide 8

From V-M-C to Modern World Models
1
2018
VAE + MDN-RNN/LSTM. Small game worlds. Proved the compress → predict → act pattern.
2
2019–2024
Latent RL / video SSL. Richer latent dynamics. Broader environments and longer rollouts.
3
2025+
Transformer-scale world models. Long context · action-conditioned · 3D · multimodal.
The 2018 model proved the pattern:
compress perception → predict future latent state → act through the prediction.
Modern world models keep the
roles
but upgrade the machinery:
Stronger visual/video representation · longer-context dynamics · action-conditioned rollout

## Slide 9

Two GIS Reactions
DISRUPTION
Ed Parsons —
The Map of Dreams
World models may disrupt how spatial content is produced.
Core question:
What happens if AI can generate usable spatial scenes?
OPPORTUNITY
Matt Sheehan —
Beyond the Map
World models may help GIS move from records to faster future-testing.
Core question:
What happens if GIS can test possible futures faster?
The balanced view:
world models are promising, but GIS still owns truth, data quality, and validation.

## Slide 10

From Measured Worlds to Possible Worlds
World models are not a better GIS.
They are a different category of tool — different inputs, different outputs, different use cases. The disruption is not ArcGIS getting beaten at its own game. It is a new game opening up beside it.
ArcGIS
World Models
Space
Represents
measured
space
Survey,
imagery, LiDAR,
etc
…
Generates / edits / simulates space
Truth source
Gets truth from instruments
Builds truth from learned priors + sparse evidence
Output
Editable geometry
Renderable, navigable worlds
Question answered
Analyzes what is
Imagines what could be

## Slide 11

Sheehan's Three Levels of Simulation
Matt Sheehan proposes a three-tiered hierarchy for the application of world models in geospatial contexts:
1
LEVEL 3 — What-if Simulation - The Sandbox
Real-time scenario testing to achieve accelerated decision velocity.
2
LEVEL 2 — AI-Inferred Structures- Thre Dream
Leveraging AI to infer structures, drastically reducing environment construction costs.
3
LEVEL 1 — Digital Twins - The Mirror
Replicating historical data and current reality, a fundamental strength of ArcGIS.

## Slide 12

CAPABILITY 1
Text in. World out.
Introducing
World Labs Marble
—a web-based world-generation tool that turns prompts and images into navigable 3D scenes.
Input: No image, no map, no survey data—only a natural-language description.
Marble workflow:
prompt → panorama reference → user confirmation → 3D world scene
.
The scene is a near-realistic navigable 3D world of an urban lakeside park, reminiscent of the Central Park Reservoir in New York City, captured with a photorealistic style under bright, clear-morning daylight. The overall tone is serene and expansive, inviting exploration along the tranquil waterfront. The reservoir dominates the scene, presenting a broad body of calm water, hundreds of meters across, with subtle ripples and soft reflections mirroring the open blue sky above. A narrow shoreline path, approximately 2-4 meters wide, runs along the water's edge, providing a pedestrian-height perspective. Along parts of the water's edge, low, waist-height park fencing or railings are installed, offering a subtle barrier. Adjacent to the path, lush green grass, various shrubs, and comfortable park benches are interspersed among mature trees, roughly 10-20 meters high, forming a verdant edge around the reservoir. These trees are human-scale but tall, creating a natural canopy. Across the far side of the expansive water, a distant Manhattan residential skyline emerges behind the treeline, featuring mid-rise and high-rise apartment buildings, approximately 15-40 stories tall. These buildings, while clearly larger than the trees in real-world scale, appear visually smaller due to their considerable distance across the reservoir. The buildings are separated from the viewer by the wide expanse of water and the park landscape, ensuring no skyscrapers are directly beside the path. The scene forms one coherent, continuous environment with a curving shoreline, natural shadows, realistic scale, and consistent geography, allowing a user to walk along the shoreline and view the water from multiple angles.

## Slide 13

Output World - Text Input
CityEngine

## Slide 14

CAPABILITY 2
Image evidence in. Navigable 3D world out.
World Labs Marble processes various forms of visual evidence, transforming
sparse inputs
into richly detailed
3D worlds
. We scan through three kinds of inputs:
Single Image
One standard photo to infer the surrounding world.
Multiple Images
Several photos of the same location for more visual anchors.
Panorama Image
Leveraging existing panoramas, a preferred intermediate.
The key takeaway is the pattern:
sparse visual evidence becomes a rich, navigable world you can enter.

## Slide 15

Output World - Single Image Input
source: Mapillary

## Slide 16

Output World - Multiple Image Input

## Slide 17

Output World - 360 Panorama Input

## Slide 18

CAPABILITY 3
Simulation: Rolling Worlds Forward
Generation gives us a scene. Simulation asks:
what happens next?
It’s about more than just rendering an environment; it’s about understanding and predicting its dynamic evolution over time.
Three research demos show the frontier from different angles:
interaction, prediction, and physical-AI training.
Google
Genie 3
Interactive generated worlds
Meta
V-JEPA
Predictive visual representations
NVIDIA Cosmos
Physical-AI simulation and synthetic data

## Slide 19

CAPABILITY 3
Demo 1 — Genie 3: Interactive Worlds
What you're seeing
Genie 3
generates interactive worlds that can be navigated in real time.
Why this matters
This is the most intuitive version of "world model":
not a single image, but a world that stays coherent while
you move and act.
Key idea:
interaction requires memory, persistence, and action-conditioned rollout.

## Slide 20

CAPABILITY 3
Demo 2 — V-JEPA: Predictive Representations
Prediction 1
Stuffing [something] into [something]:
0.21
Putting [something] into [something]: 0.19
Plugging [something] into [something] 0.15
Closing [something]: 0.11
Attaching [something] to [something]: 0.04
Prediction 2
Throwing [something]:
0.45
Letting [something] roll along a flat surface: 0.26
Rolling [something] on a flat surface: 0.10
Letting [something] roll down a slanted surface: 0.07
Spinning [something] so it continues spinning: 0.02
Clips: Kinetics Mini bowling samples. Action labels: Something-Something-V2.
What you're seeing
V-JEPA
is different from Marble and Genie 3: it is a video foundation model, not a world-generation product.
Why this matters
A foundation model learns reusable video representations first. Downstream tasks can then use those representations for action understanding.

## Slide 21

CAPABILITY 3
Demo 3 —
NVIDIA Cosmos: Three Core Capabilities
NVIDIA Cosmos is a physical-AI model platform with specialized capabilities to simulate, transform, and reason within dynamic environments.
Predict2.5
Core:
Predicts future world states.
Output:
New video from text, image, or video prompts.
Story:
"Given this scene/context, generate what happens next."
Transfer2.5
Core:
Transforms existing videos using structural controls.
Output:
Restyled/context-changed video preserving layout/motion.
Story:
"Turn this driving video into a snowy/night version."
Reason2
Core:
Vision-language reasoning for physical AI.
Output:
Text reasoning, captions, action/planning analysis.
Story:
"Explain what is happening or what the robot should do next."
These capabilities allow for generative world simulation, controlled video augmentation, and deep understanding for autonomous systems.

## Slide 22

CAPABILITY 3
Demo 3 —
NVIDIA Cosmos: Predict 2.5
Predicts future world states with a single image and textual prompt.
Textual Prompt:
A nighttime city bus terminal gradually shifts from stillness to subtle movement. At first, multiple double-decker buses are parked under the glow of overhead lights, with a central bus labeled '87D' facing forward and stationary. As the video progresses, the bus in the middle moves ahead slowly, its headlights brightening the surrounding area and casting reflections onto adjacent vehicles. The motion creates space in the lineup, signaling activity within the otherwise quiet station. It then comes to a smooth stop, resuming its position in line. Overhead signage in Chinese characters remains illuminated, enhancing the vibrant, urban night scene.

## Slide 23

Where ArcGIS Still Wins
Four example areas where measured truth still rules:
Cadastral Precision
Property lines, easements, legal descriptions. A probabilistic twin is unacceptable.
Regulatory Auditability
Insurance claims, emergency-response plans, planning approvals. Black-box generative output doesn't pass audit.
Semantic Ground Truth
Utility networks, asset attributes, version-controlled feature data. World models are
visual surface
models.
Engineering Accuracy
Survey-grade measurements for construction. Centimeters matter. World models are nowhere close.

## Slide 24

Summary
NEW CATEGORY
World models are not better GIS. They are a new stack for generating, navigating, and simulating possible worlds.
NEW COST CURVE
The disruption is cost and speed. Text, photos, and sparse evidence can now produce plausible spatial worlds quickly.
NEW INTEGRATION POINT
ArcGIS still anchors reality. Precision, auditability, georeferencing, and measured truth remain essential.
The future is not GIS vs. world models. It is measured truth + generated worlds.

## Slide 25

References
Sources and further reading that informed this presentation:
Cameron, O. (n.d.). Why We Must Build World Models.
https://olivercameron.substack.com/p/why-we-must-build-world-models
Natarajan, P. (n.d.). ANI vs AGI vs ASI. LinkedIn.
https://www.linkedin.com/posts/prem-natarajan-ai_ani-vs-agi-vs-asi-hypothetical-take-on-activity-7370799099677286400-gafk
Quanta Magazine. (2025). World Models, an Old Idea in AI, Mount a Comeback.
https://www.quantamagazine.org/world-models-an-old-idea-in-ai-mount-a-comeback-20250902/
Vafa, K., Chen, J. Y., Kleinberg, J., Mullainathan, S., & Rambachan, A. (2024). Evaluating the World Model Implicit in a Generative Model. NeurIPS 2024.
https://arxiv.org/abs/2406.03689
Safron, A., Levin, M., Klimaj, V., Sheikhbahaee, Z., et al. (2026). World models, artificial general intelligence and the hard problems of life-mind continuity: Toward a unified understanding of natural and artificial intelligence. Philosophical Transactions of the Royal Society A.
https://doi.org/10.1098/rsta.2024.0533
Ha, D., & Schmidhuber, J. (2018). Recurrent World Models Facilitate Policy Evolution. NeurIPS 2018.
https://arxiv.org/abs/1803.10122
Assran, M., et al. (2025). V-JEPA 2: Self-Supervised Video Models Enable Understanding, Prediction and Planning.
https://arxiv.org/abs/2506.09985
Google DeepMind. (n.d.). Genie 3.
https://deepmind.google/models/genie/
Hugging Face. (n.d.). Something-Something-V2 Dataset Card.
https://huggingface.co/datasets/HuggingFaceM4/something_something_v2
NVIDIA. (n.d.). NVIDIA Cosmos.
https://www.nvidia.com/en-us/ai/cosmos/

