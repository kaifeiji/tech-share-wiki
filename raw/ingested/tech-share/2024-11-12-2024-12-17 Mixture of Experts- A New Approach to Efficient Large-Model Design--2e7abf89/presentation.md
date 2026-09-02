# 2024-12-17 Mixture of Experts: A New Approach to Efficient Large-Model Design - Presentation Text

- Message ID: reply-chain-summary-1731395178480
- Author: Qun Sun
- Posted: 2024-11-12T07:06:18.480Z
- Source files: 1

## SharePoint: MoE.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/MoE.pptx
- Local source: data\teams\files\MoE.pptx

## Slide 1

Mixture of Experts
A New Approach to Efficient Large-Model Design
Qun Sun

## Slide 2

What is MoE ?
Application of MoE in LLM
How to train MoE models?
Outline

## Slide 3

What is MoE ?

## Slide 4

Challenges of LLM

## Slide 5

Challenges of LLM

## Slide 6

Dense
Model
vs
Sparse
Model
input
input
output
output

## Slide 7

Mixture of Experts
(
MoE
)
1
2
3

## Slide 8

Advantages of MoE
High Computational Efficiency
MoE models selectively activate only a portion of experts based on the input. This enables LLMs to reduce the computational load for each inference, achieving more efficient inference even with limited resources.
Significant Performance Gains
MoE models contain numerous parameters, allowing them to store more knowledge. They can activate different experts for varied tasks, boosting overall performance, especially in diverse-domain applications like LLMs.
Enhanced Domain Adaptability
MoE models can include experts tailored to specific tasks or domains, such as finance, healthcare, or law. As a result, MoE models can excel in multi-task or cross-domain tasks because domain-specific experts contribute more effectively to related tasks.
Scalability
MoE models can increase the number of experts without a corresponding increase in computational cost during inference. Each input only engages a subset of experts, meaning the addition of more experts doesn't significantly raise inference costs.

## Slide 9

Application of MoE in LLM

## Slide 10

GShard Transformer

## Slide 11

Switch Transformers

## Slide 12

Mi
x
tral 8x7B

## Slide 13

Mi
x
tral 8x7B

## Slide 14

Mi
x
tral 8x7B

## Slide 15

Other
MoEs
V-
MoE
: Brings the
MoE
architecture into the vision field to improve the scalability and performance of the model. It performs well in image recognition tasks.
LIMoE
: The first multimodal model that uses the
MoE
architecture, and its model performance is improved compared to CLIP.
LLaMA-MoE: MoE version of the LLaMA model implemented by the open source community.
Qwen
,
Hunyuan
,
DeepSeek
,
ChatGPT 4?

## Slide 16

How to train MoE models?

## Slide 17

A traditional GPT uses all neurons in all matrices for forward passes
Traditional GPT

## Slide 18

Traditional GPT
A traditional GPT uses all neurons in all matrices for forward passes

## Slide 19

Traditional GPT
A traditional GPT uses all neurons in all matrices for forward passes

## Slide 20

What if we could split the network + choose the best column of weights to use?
1     2      3     4      5     6     7      8
Why MoE?

## Slide 21

Why MoE?
What if we could split the network + choose the best column of weights to use?
1     2      3     4      5     6     7      8

## Slide 22

router
How is
M
o
E
trained?
1     2      3     4      5     6     7      8

## Slide 23

router matrix weights
[0.34, 0.35, 0.73, 0.94]
input vector
[0,0,0,0,0,0,
1
,0]
expert choice
Hello

## Slide 24

transformer weights
router weights
inputs
output tokens
back propagation through
experts
+ router
Training
loss = actual - predicted
1
2
3
4

## Slide 25

router
One expert can dominate!!!
A problem
with
training
MoE
1     2      3     4      5     6     7      8

## Slide 26

router matrix weights
[0.34, 0.35, 0.73, 0.94]
input vector
[0,0,0,0,0,0,1,0]
expert choice
Trick #1
+randomness
[
0
.1
,
0,0,0,0,0,
0.7
,0
.2
]

## Slide 27

transformer weights
router weights
inputs
output tokens
back propagation through
experts
+ router
Trick #2
loss = actual - predicted tokens
+
penalty for uneven router choice

## Slide 28

router
slow to train experts due to noise
A
nother
problem
with
training
MoE
1     2      3     4      5     6     7      8

## Slide 29

Fast
F
eedforward - better than
standard
MoE
?

## Slide 30

router
1
router
2
root
router
Fast
F
eed
F
orward - better than
standard
M
o
E
?

## Slide 31

[0.34, 0.35, 0.73, 0.94]
input vector
[1] or [0] with probability p
expert choice
router matrix weights

## Slide 32

Binary tree
MoE
allow:
Same training time as
standard GPT
Faster inference
Fast
F
eed
f
orward - better than
standard
M
o
E
?

## Slide 33

M
a
=
memorisation
, higher is better
G
a
=
generalisation
, higher is better
ETT =
epoches to train, lower is better
Fast
F
eedforward - better
standard model
standard MoE
binary tree
MoE

## Slide 34

Fast
F
eedforward - inference

## Slide 35

Summary
MoE
can significantly improve inference speed with small impact on model quality
MoE
model
=
Gating
Network
+
Experts
Training
p
roblem1:
o
ne expert can dominate
Random
probability
P
enalty for uneven router choice
Training
p
roblem2:
s
low to train experts due to noise
Binary Tree
MoE
(Fast
Feedforward)

## Slide 36

References
https://huggingface.co/blog/zh/moe
https://huggingface.co/blog/mixtral
https://patmcguinness.substack.com/p/mixtral-8x7b-and-mixture-of-experts
https://huggingface.co/llama-moe
https://newsletter.maartengrootendorst.com/p/a-visual-guide-to-mixture-of-experts
https://zhuanlan.zhihu.com/p/694826485

