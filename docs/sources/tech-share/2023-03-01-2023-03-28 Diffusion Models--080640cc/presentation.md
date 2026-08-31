# 2023-03-28 Diffusion Models - Presentation Text

- Message ID: reply-chain-summary-1677631972441
- Author: Jian Wang
- Posted: 2023-03-01T00:52:52.441Z
- Source files: 1

## SharePoint: DiffusionModel.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/03-28-2023%20Diffusion%20Model%20-%20Jian%20Wang/DiffusionModel.pptx?d=w847204d0fe07435f9e9c9a64f3a02675&csf=1&web=1&e=WFqJo1
- Local source: data\teams\files\DiffusionModel.pdf

Diffusion Model
J I A N W A N G
2023-03-28

-- 1 of 39 --

Outline
• Diffusion Model
• Latent Dfiffusion Model
• Applications
• Resources

-- 2 of 39 --

A Generative Model
Population ？

-- 3 of 39 --

• Diffusion models are a new
class of state-of-the-art
generative models that
generate diverse high-
resolution images.

-- 4 of 39 --

Diffusion
Model(DM)

-- 5 of 39 --

Diffusion Model
...

-- 6 of 39 --

Denoising diffusion
probabilistic models
(DDPMs)
• Forward diffusion
• a Markov chain of T steps
• They take the input image 𝑥0 and gradually add Gaussian
noise to it through a series of T steps.
• at each step of the Markov chain we add Gaussian noise
with variance β𝑡 𝑡𝑜 𝑥𝑡−1

-- 7 of 39 --

𝑥𝑡 = 1 − 𝛽𝑡𝑥𝑡−1 + 𝛽𝑡𝜖𝑡−1
= 𝛼𝑡𝛼𝑡−1𝑥𝑡−2 + 1 − 𝛼𝑡𝛼𝑡−1ത	ϵ𝑡−2
= ⋯
= ഥ	α𝑡𝑥0 + 1 − ഥ	α𝑡𝜖
If we defien 𝛼𝑡 = 1 − 𝛽𝑡, 𝛼𝑡 = ς𝑠=0
𝑡 𝛼𝑠, where 𝜖0, … , 𝜖𝑡−2, 𝜖𝑡−1 ∼ Ν(0, 𝐼), one can use
reparameterization trick in a recursive manager to prove that:
𝑎𝜖1 + 𝑏𝜖2~ 𝑎2 + 𝑏2 ҧ 𝜖

-- 8 of 39 --

Variance
schedule
• The original DDPM authors utilized a
linear schedule increasing from 𝛽1 = 10−4 𝑡𝑜 𝛽𝑇
0.02.
• Nichol et al. 2021 showed that
employing a cosine schedule works
even better.

-- 9 of 39 --

• Reverse diffuse
• As T→∞, the latent 𝑥𝑇 is nearly an isotropic Gaussian distribution.
Therefore if we manage to learn the reverse distribution 𝑞(𝑥𝑡−1|𝑥𝑡) ,
we can sample 𝑥𝑇 from Ν(0, 𝐼), run the reverse process and acquire a
sample from 𝑞(𝑥0), generating a novel data point from the original
data distribution.

-- 10 of 39 --

• 𝑞(𝑥𝑡−1|𝑥𝑡) is intractab. 255𝑊×𝐻×3
• we need to learn a model 𝑝𝜃 to approximate these conditional
probabilities in order to run the reverse diffusion process.
• 𝑞(𝑥𝑡−1|𝑥𝑡, 𝑥0) is tractable
𝒑𝜽 𝑥𝑡−1 𝑥𝑡 = Ν(𝑥𝑡−1; 𝜇𝜃 𝑥𝑡, 𝑡 , Σ𝜃(𝑥𝑡, 𝑡))

-- 11 of 39 --

Training
• 1: repeat
• 2: 𝑥0 ~ 𝑞 𝑥0
• 3: 𝑡 ~ 𝑈𝑛𝑖𝑓𝑜𝑟𝑚 1, … , 𝑇
• 4: 𝜖 ~ 𝑁 0, 𝐼
• 5: Take gradient descent step on
• ∇𝜃∥ 𝜖 − 𝜖𝜃 ത	𝛼𝑡𝑥0 + 1 − ത	𝛼𝑡𝜖, 𝑡 ∥2
• 6: until converged

-- 12 of 39 --

Sampling
• 1: 𝑥𝑇 ~ 𝑁(0, 𝐼)
• 2: for t = T, ..., 1 do
• 3: 𝑧 ~ 𝑁 0, 𝐼 if t > 1, else z = 0
• 4: x𝑡−1 = 1
𝛼𝑡
𝑥𝑡 − 1−𝛼𝑡
1−ഥ	𝛼𝑡
𝜖𝜃 𝑥𝑡, 𝑡 + 𝜎𝑡𝑧
• 5: end for
• 6: return 𝑥0

-- 13 of 39 --

Problems of Difussion Models
• Runs in the pixel space: 600x600x3=1080000
• It is very slow to generate a sample from DDPM by following the Markov chain
of the reverse diffusion process, as T can be up to one or a few thousand
steps.
• 50k images of size 32 × 32
GAN DDPM	VS
1m 20h

-- 14 of 39 --

Improve
• One simple way is to run a strided
sampling schedule (Nichol & Dhariwal,
2021) by taking the sampling update
every [T/S] steps to reduce the process
from T to S steps. The new sampling
schedule for generation
is {𝜏1, … , 𝜏𝑠}where 𝜏1 < 𝜏2 < … < 𝜏𝑠 ∈
[1, 𝑇] and S<T.
• Denoising Diffusion Implicit Model
(DDIM; Song et al., 2020)

-- 15 of 39 --

We cannot solve
our problems with
the same level of
thinking that
created them.

-- 16 of 39 --

Latent
Diffusion
Model(LDM)

-- 17 of 39 --

• Plato’s Allegory of the Cave

-- 18 of 39 --

embedding
• word, image -> Vectors
• a form of compression

-- 19 of 39 --

-- 20 of 39 --

Plato’s Allegory illustrates the idea behind latent variables as
potentially unobservable representations that determine
observations.
In generative modeling, we generally seek to learn lower-
dimensional latent representations rather than higher-
dimensional ones.

-- 21 of 39 --

LDM
• Encoder: 𝑥 ∈ ℝ𝐻×𝑊×3 -> 𝑧 = 𝜀(𝑥) ∈
ℝ^(ℎ × 𝑤 × 3)
• down sampling rate f=H/h=W/w=2𝑚
• Decoder reconstructs the images
from the latent vector.

-- 22 of 39 --

• The diffusion and denoising processes happen on the latent vector z.
• Each type of conditioning information is paired with a domain-specific
encoder 𝜏𝜃 to project the conditioning input y to an intermediate
representation that can be mapped into cross-attention component

-- 23 of 39 --

• A pair of young Chinese
lovers
• Wearing jackets and
jeans
• Sitting on the roof
• The background is
Beijing in the 1990s
• And the opposite
building can be seen

-- 24 of 39 --

U-Net

-- 25 of 39 --

Convolution

-- 26 of 39 --

Transposed Convolution

-- 27 of 39 --

1 4 1
1 4 3
3 3 1
1 4 1 0 1 4 3 0 3 3 1 0 0 0 0 0
0 1 4 1 0 1 4 3 0 3 3 1 0 0 0 0
0 0 0 0 1 4 1 0 1 4 3 0 3 3 1 0
0 0 0 0 0 1 4 1 0 1 4 3 0 3 3 1
4 5 8 7
1 8 8 8
3 6 6 4
6 5 7 8
4
5
8
7
1
8
8
8
3
6
6
4
6
5
7
8
kernel (3, 3)
Convolution Matrix (4, 16)
Inputs (4, 4)
Inputs (16,1)

-- 28 of 39 --

1 4 1 0 1 4 3 0 3 3 1 0 0 0 0 0
0 1 4 1 0 1 4 3 0 3 3 1 0 0 0 0
0 0 0 0 1 4 1 0 1 4 3 0 3 3 1 0
0 0 0 0 0 1 4 1 0 1 4 3 0 3 3 1
4
5
8
7
1
8
8
8
3
6
6
4
6
5
7
8
122
148
126
134
122 148
126 134

-- 29 of 39 --

1 0 0 0
4 1 0 0
1 4 0 0
0 1 0 0
1 0 1 0
4 1 4 1
3 4 1 4
0 3 0 1
3 0 1 0
3 3 4 1
1 3 3 4
0 1 0 3
0 0 3 0
0 0 3 3
0 0 1 3
0 0 0 1
2
1
4
4
2
9
6
1
6
29
30
7
10
29
33
13
12
24
16
4
2 9 6 1
6 29 30 7
10 29 33 13
12 24 16 4

-- 30 of 39 --

Applications

-- 31 of 39 --

Unconditional Image Generation

-- 32 of 39 --

Text-to-Image Generation

-- 33 of 39 --

Super Resolution Image-to-Image

-- 34 of 39 --

Image-Guided Image Inpainting

-- 35 of 39 --

Text-Guided Image Inpainting
Text (a): “This bird has gray head, black and white wings and
yellow belly.”
Text (b): “This bird is gray in color, with red belly.”Text (c): “A small bird with spotted blue wings, gray tail and
head, and has white throat, breast, belly and white undertail.”

-- 36 of 39 --

Image-to-
Image Text-
Guided
Generation

-- 37 of 39 --

Depth-to-Image Generation

-- 38 of 39 --

Resources
• https://lilianweng.github.io/posts/202
1-07-11-diffusion-models/
• https://naokishibuya.medium.com/up-
sampling-with-transposed-
convolution-9ae4f2df52d0
• https://github.com/CompVis/latent-
diffusion
• https://github.com/CompVis/stable-
diffusion
• https://arxiv.org/pdf/2208.11970.pdf

-- 39 of 39 --

