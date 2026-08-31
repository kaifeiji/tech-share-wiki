# 2023-11-28 AI Video Generation - Presentation Text

- Message ID: reply-chain-summary-1698394811413
- Author: Yujing Chang
- Posted: 2023-10-27T08:20:11.413Z
- Source files: 1

## SharePoint: TechShare-AI-Video-Generation_Yujing_2023.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/11-28-2023%20AI%20Video%20Generation%20-%20Yujing/TechShare-AI-Video-Generation_Yujing_2023.pptx?d=w7be340da9fef4c398298d67ff6178cab&csf=1&web=1&e=uwOPQ3&xsdata=MDV8MDF8fDA5M2M0ZThiZDI1ZDQ5YzgyYjlhMDhkYmVmZDhkOWNmfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzgzNjc0ODY4NDkyNjQ1Mzh8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxMM1JsWVcxekx6RTVPbVEwT0RVMVpEUTFNREUwWmpSa1pEbGlNRFU0TURreE1XVXdObUl4TVRKalFIUm9jbVZoWkM1emEzbHdaUzlqYUdGdWJtVnNjeTh4T1RveE5tTmpPR1F5TWpka056TTBORFUzT1RFeU5XSTJNVEUzWW1SaE1XSTJaVUIwYUhKbFlXUXVjMnQ1Y0dVdmJXVnpjMkZuWlhNdk1UWTVPRE01TkRneE1UUXhNdz09fDkxYmFhYjUwZjQzNjQyYmYyYjlhMDhkYmVmZDhkOWNmfDcwN2M5ODk0MmU3MDQzYjY4NjA5MmIyODk0YTA3Y2Uz&sdata=WE9xU2N6YXgrSndpVDNnMEpka1lRbkN1ZFdNeTE2NktaczVnekkwQzkwMD0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\TechShare-AI-Video-Generation_Yujing_2023.pdf

AI Video Generation
Exploring the Workflow and Tools for AI-Driven Video Creation
by Yujing Chang

-- 1 of 24 --

▪ Stable Diffusion
▪ Workflow for AI video
Workflows for AI video generation	01 ▪ Runway and Pika
▪ Heygen
▪ Editors
Tools for AI video generation	02
▪ SVD Release- 11.21
▪ Open platform
Stability.AI	03 ▪ Set up SVD
▪ Compete with Runway
Demo	04
Contents

-- 2 of 24 --

Recap of Previous Session
• Text to Video – Shengtao (July)

-- 3 of 24 --

Workflow and Tools

-- 4 of 24 --

1.Pre-production Phase
• Conceptualization and Planning
• Scriptwriting
2.Production Phase
• Filming
• Recording Audio
3.Post-production Phase
• Video Editing
• Sound Editing
• Subtitle Integration
Video Generation Workflow
AI Tools
In terms of generation methods, AI video generation includes:
• Text/Image to Video: Runway, Pika labs, SD + Deforum, SD + Infinite
zoom, SD + AnimateDiff, Warpfusion, Stability Animation
• Video to Video : Frame by frame generation (SD + Mov2Mov), keyframe +
supplementary frame (SD + Ebsynth, Rerender A Video), motion capture
(Deep motion, Move AI, Wonder Dynamics), and video repair (Topaz Video
AI)
• AI Avatar+ Speech Generation: Synthesia, HeyGen AI, D-ID
• Long-form video and short video: Opus Clip
• Script Generation + Video Matching: Invideo AI
• Scenario generation: Showrunner AI

-- 5 of 24 --

Professional Creative Workflow
Workflow
Ready-to-use Solutions

-- 6 of 24 --

P ro fessio n al C reative W o rkflo w – R unway
Gen-1:
•Video 2 Video, Styling, Storyboarding
•Key Distinction: Exclusive Video 2 Video support
Gen-2:
•Text 2 Video, Text + Image to Video
•Sep Updates: Motion Control, Mirror Effects -
Horizontal, Vertical, Spatial, Rotation, Motion Brush
•Latest Updates: 4K support
Beta – motion brush

-- 7 of 24 --

Professional Creative
Workflow – Pika
• Beta version released, offering free and unlimited text-to-video and image-to-video
generation.
• Text and Image Encryption - In September, Pika Labs introduced a new capability for encrypting
information.

-- 8 of 24 --

G en2 VS Pika
Effects Camera Control

-- 9 of 24 --

R ead y- to - u se S o lutio ns – H ey G en
•100+ AI Avatars, 40+ languages, 300+ voice options.
•Personal Avatar Creation
•Script Input for Quick Video Creation
•New Feature: Video Translate
DID with Microsoft
Good _examples
Limitations

-- 10 of 24 --

R ead y- to - u se S o lutio ns – Invideo A I
Script Generation + Video
Matching

-- 11 of 24 --

Ready-to-use Solutions – Others
Opus Clip - Long to short video Motion Capture - Wonder Dynamics AI
Note：The best performance for Motion is Move AI. he
current version of Move AI is no longer accepting new user
registrations. It will take some time before all features are fully
open for use.

-- 12 of 24 --

Open Platform

-- 13 of 24 --

Stable Video Diffusion - Stability AI
2023 Nov 21

-- 14 of 24 --

Introducing Stable Video Diffusion
Stable Video is designed to serve a wide range of video applications
in fields such as Media, Entertainment, Education, Marketing. It
empowers individuals to transform text and image inputs into vivid
scenes and elevates concepts into live action, cinematic creations.
Stability AI’s First Open Generative AI Video Model

-- 15 of 24 --

Stable Video Diffusion
✓Text to Video
✓(Text to) Image to Video
✓Multi -view finetuning(3D)

-- 16 of 24 --

SVD- Image to Video
This model was trained to generate 25 frames at resolution 576x1024 given a context frame of the same size,
same size, finetuned from SVD Image-to-Video [14 frames]. Finetune the widely used f8-
decoder
decoder
for temporal consistency.
for temporal
The chart above evaluates user
preference for SVD-Image-to-Video
over GEN-2 and PikaLabs.

-- 17 of 24 --

Details in Paper
STEP 1 - Image Pretraining:
Pretrain the model using a 2D
text-to-image pretraining
model.
STEP 3 - High-Quality Video Fine-tuning:
Further enhance the model's generated
video resolution and quality.
STEP 2 - Video Pretraining: Conduct
video pretraining based on a large-
scale video training dataset.

-- 18 of 24 --

Demo for SVD

-- 19 of 24 --

RunSVD
Run in Google Colab（40 min）
✓ Setup
✓ Colab hack for SVD
✓ Download weights
✓ Load Model
✓ Sampling function
✓ Run
Github
Hugging Face

-- 20 of 24 --

Outputs
Image Video

-- 21 of 24 --

SVD VS Runway
Runway
Runway Runway
SVD

-- 22 of 24 --

Conclusion for
AI Video Generation
Stability Challenges Technical Hurdles Usability Concerns – hard
to one-click

-- 23 of 24 --

Thanks

-- 24 of 24 --

