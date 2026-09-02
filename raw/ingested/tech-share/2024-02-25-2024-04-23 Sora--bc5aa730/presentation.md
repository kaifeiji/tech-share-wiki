# 2024-04-23 Sora - Presentation Text

- Message ID: reply-chain-summary-1708834274616
- Author: Yawei Wang
- Posted: 2024-02-25T04:11:14.616Z
- Source files: 1

## SharePoint: Sora.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/04-23-2024%20Sora%20-%20YaweiWang/Sora.pptx?d=w49851edd811049bbb52f57774d5230bc&csf=1&web=1&e=efqc20&xsdata=MDV8MDJ8fGE2NjY4ZWNjOTI3NTRmNjEwMzZiMDhkYzYzM2QwMmYwfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2Mzg0OTQzNjA4NzMyMDY2MzV8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxMM1JsWVcxekx6RTVPbVEwT0RVMVpEUTFNREUwWmpSa1pEbGlNRFU0TURreE1XVXdObUl4TVRKalFIUm9jbVZoWkM1emEzbHdaUzlqYUdGdWJtVnNjeTh4T1RveE5tTmpPR1F5TWpka056TTBORFUzT1RFeU5XSTJNVEUzWW1SaE1XSTJaVUIwYUhKbFlXUXVjMnQ1Y0dVdmJXVnpjMkZuWlhNdk1UY3dPRGd6TkRJM05EWXhOZz09fDZkNzQxNjk4MTlmMjQ4ZGQwMzZiMDhkYzYzM2QwMmYwfGMzN2ViNmM1ZTNkNzRmMzJhZTgxNTIxZWVkYjg1Njc1&sdata=bytYSVRUb3ArMFBaRGNPTGxIRGpEckRXVElaSTFPOVBGOEVGWSsvSGMycz0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\Sora.pdf

Sora
OpenAI's text-to-video generative AI mode
Yawei Wang
2024.04.23

-- 1 of 27 --

What’s Sora	01
Sora’s features	02
Sora’s technology	03
Other text-to-video models	04
CONTENTS

-- 2 of 27 --

/01
What’s Sora

-- 3 of 27 --

“We’re teaching AI to understand and simulate the physical world in
motion, with the goal of training models that help people solve
problems that require real-world interaction.”
Sora can generate videos up to a minute long while maintaining visual
quality and adherence to the user’s prompt.
Prompt: A stylish woman walks down a Tokyo street filled with warm glowing
neon and animated city signage. She wears a black leather jacket, a long red
dress, and black boots, and carries a black purse. She wears sunglasses and
red lipstick. She walks confidently and casually. The street is damp and
reflective, creating a mirror effect of the colorful lights. Many pedestrians walk
about.
What’s Sora
4
Video generation models as world simulators

-- 4 of 27 --

Assessments
5
02. Hands-On Experience Faction
• Sora’s just much better at longer scenes.
• Sora generates videos with more texture and authenticity.
03. Technical Faction
• Jim Fan(NVDIA Senior Scientist): Sora is the GPT-3 moment. It’s a data-driven physics engine, a world model.
• Animesh Garg(Assistant Professor at New York University): Sora is built on top of the diffusion Transformer model, and the entire
Sora model may have 3 billion parameters.
• Yann LeCun(VP and Chief AI Scientist, Facebook): Modeling the world for action by generating pixel is as wasteful and doomed to
failure as the largely-abandoned idea of "analysis by synthesis".
01. Spectator-Commentator
• Elon Musk: gg humans
• Runway CEO: A year‘s worth of progress is now happening in months. Months’ worth of progress will start to happen in days. Days’ worth of
progress will soon begin to happen in hours.
• 周鸿祎：Sora
将缩短AGI
（通用人工智能）实现时间，从10
年缩短到1
年。
https://ai.meta.com/blog/v-jepa-yann-lecun-ai-model-video-joint-embedding-predictive-architecture/

-- 5 of 27 --

/02
Sora’s features

-- 6 of 27 --

Sora’s features
7
Video Length: Rapidly produce videos up to one minute long. Resolutions: Up to1080P. Precision: Reflects
user prompts with pinpoint accuracy. Continuity: Achieves seamless, one-shot videos, surpassing the
limitations of coherence within seconds seen in other AI tools. Complex Scenes: Capable of presenting
intricate scenes with multiple characters, specific actions, and precise details of themes and backgrounds.
Prompt: This close-up shot of a Victoria crowned pigeon showcases
its striking blue plumage and red chest. Its crest is made of delicate,
lacy feathers, while its eye is a striking red color. The bird’s head is
tilted slightly to the side, giving the impression of it looking regal and
majestic. The background is blurred, drawing attention to the bird’s
striking appearance.
Prompt: A Chinese Lunar New Year celebration video with Chinese Dragon.

-- 7 of 27 --

Sora’s features
Static Image to Video Generation
Sora also possesses the capability to generate videos based on static images, allowing the content of the images to
come to life while focusing on detailed parts, making the generated videos more vivid and lifelike.

-- 8 of 27 --

Sora’s features
Video Extension and Missing Frame Filling
Sora is capable of acquiring existing videos and extending them or filling in missing frames. This feature holds
helping users quickly supplement and enhance video content.

-- 9 of 27 --

Sora’s features
Video-to-video editing
Diffusion models have enabled a plethora of methods for editing images and videos from text prompts. We apply one of these
methods, SDEdit to Sora. This technique enables Sora to transform the styles and environments of input videos zero-shot.
SDEdit: Guided Image Synthesis and Editing with Stochastic Differential Equations

-- 10 of 27 --

Sora’s features
Connecting videos
We can also use Sora to gradually interpolate between two input videos, creating seamless transitions between
videos with entirely different subjects and scene compositions.

-- 11 of 27 --

Sora’s features
Interacting with the world
Sora can sometimes simulate actions that affect the state of the world in simple ways.

-- 12 of 27 --

Sora’s features
Image generation
Sora is also capable of generating images. We do this by arranging patches of Gaussian noise in a spatial grid with
a temporal extent of one frame. The model can generate images of variable sizes—up to 2048x2048 resolution.

-- 13 of 27 --

Sora’s features
Weaknesses
The current model has weaknesses. It may struggle with accurately simulating the physics of a complex scene, and
may not understand specific instances of cause and effect.

-- 14 of 27 --

/03
Sora’s technology

-- 15 of 27 --

Architecture – Pre-Knowledge
16
Latent Diffusion
1.One image is divided into multiple patches sequences;
2.The patches sequences incorporate positional information;
3.Transformer encoder extracts features;
1. Transforming high-dimensional space into low-dimensional
space (latent space) through encoding;
2. Stepwise adding noise in the low-dimensional space;
3. Stepwise denoising in the low-dimensional space using UNet,
with the integration of conditional vectors during denoising;
4. Finally, transforming the low-dimensional space back into high-
dimensional space through decoding.

-- 16 of 27 --

Architecture
17
Diffusion
Transformer
Toke
nizer
Visual
Visual
Decoder Video
1. The prompt is encoded into an embedding which serves as an input
condition for the denoising in the decoder;
2. The video is dimensionally reduced by the encoder and converted
into spatiotemporal patches, which are inputted into the Diffusion
Transformer;
3. Noise is added to the inputted spatiotemporal patches in the latent
space;
4. Denoising is performed in conjunction with the conditional
embedding;
5. The final denoised embedding is decoded to produce the video;

-- 17 of 27 --

Dataset
18
Sources
• GPT & DALLE3
• shutterstock
• UE & Unity3D (speculation)
• Others (speculation)
Features
• Big data
• Various durations
• Various resolutions
• Various aspect ratios
Types
• Text
• Image
• Video

-- 18 of 27 --

Data Preprocessing - Turning visual data into patches
19
Spacetime latent
patches
• Visual Encoder(VAE?): The network takes raw video as input and outputs a latent representation that is compressed both temporally and spatially.
• Spacetime latent patches: Our patch-based representation enables Sora to train on videos and images of variable resolutions, durations and aspect
ratios. At inference time, we can control the size of generated videos by arranging randomly-initialized patches in an appropriately-sized grid.
Embeddings
Text
Re-captioning Model
GPT

-- 19 of 27 --

Training & Inference
20
DiT
• Training process: The processed video embeddings and text embeddings are inputted, the video embeddings are noised step
by step, then fused with the text embeddings for denoising using DiT, predicting the final video embedding, and finally calculating
the loss with the input video embedding for feedback updates;
• Inference process: The input text embedding serves as a conditional control, generating Gaussian-distributed latent variable
random noise, and undergoing the denoising process.
Image pre-training Video pre-training HQ Video fine-tuning

-- 20 of 27 --

/04
Other text-to-video models

-- 21 of 27 --

Stable Video
22
https://www.stablevideo.com/generate

-- 22 of 27 --

Runway Gen-2
23	https://research.runwayml.com/gen2

-- 23 of 27 --

Pika
24
https://pika.art/my-library

-- 24 of 27 --

Sora
25

-- 25 of 27 --

References
1. https://openai.com/research/video-generation-models-as-world-simulators
2. https://github.com/hpcaitech/Open-Sora/blob/main/docs/zh_CN/report_v1.md
3. https://arxiv.org/pdf/2212.09748.pdf
4. 复现 Sora 的方法及路径分析
5. 没等来OpenAI，等来了Open-Sora全面开源
6. Sora竟是用这些数据训练的？OpenAI CTO坦白惹众怒

-- 26 of 27 --

Thanks

-- 27 of 27 --

