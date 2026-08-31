# 2023-10-24 NExT-GPT: Any-to-Any Multimodal LLM - Presentation Text

- Message ID: reply-chain-summary-1695019068156
- Author: Wanbing Yang
- Posted: 2023-09-18T06:37:48.156Z
- Source files: 3

## SharePoint: NExT-GPT-10-24.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/10-24-2023%20NExT-GPT%20-%20Wanbing/NExT-GPT-10-24.pptx?d=w0a812f33d3ac4c9eabe6bac1e346c224&csf=1&web=1&e=UDk7JL
- Local source: data\teams\files\NExT-GPT-10-24.pdf

NExT-GPT: Any-to-Any
Multimodal LLM
24/10/2023 Wanbing Yang

-- 1 of 33 --

Outline
• Why need Any-to-Any Multimodal LLM
• Demo
• Overall Architecture
• Three Stages
• Modality-switching Instruction Tuning
• Conclusion
• Resources

-- 2 of 33 --

Why need Any-to-Any Multimodal LLM

-- 3 of 33 --

Multimodal LLM (MM-LLM)
• Our world is inherently multimodal, and humans perceive the world with different sensory organs for varied
modal information, such as language, images, videos, and sounds, which often complement and synergize
with each other

-- 4 of 33 --

Multimodal LLM (MM-LLM)
SpeechGPT / LLaSM
CLIP / BLIP2 / LLaVA
Video-LLaMA / PandaGPT
• Mimic the human-like any-to-any modality conversion

-- 5 of 33 --

NExT-GPT: Any-to-Any Multimodal LLM
An end-to-end general-purpose any-to-any MM-LLM system

-- 6 of 33 --

Demo
• https://next-gpt.github.io/
• https://1af82a5c77f4cd9f1b.gradio.live/

-- 7 of 33 --

Overall Architecture

-- 8 of 33 --

Overall Architecture
Multimodal Encoding Stage
LLM Understanding and Reasoning Stage
Multimodal Generation Stage

-- 9 of 33 --

Three Stages
Multimodal Encoding Stage

-- 10 of 33 --

Multimodal Encoding Stage
• Multimodal Input Encoding
• LLM-centric Alignment

-- 11 of 33 --

Multimodal Encoding Stage
• Multimodal Input Encoding
• ImageBind - one embedding space to bind six modalities
https://imagebind.metademolab.com/

-- 12 of 33 --

ImageBind
• Does not need datasets where all modalities co-occur with each other
• Learn a single joint embedding space for by using images to bind
them together, align each modality’s embedding to image
embeddings

-- 13 of 33 --

Multimodal Encoding Stage
• LLM-centric Alignment
• Align different inputting multimodal embeddings with the text embedding
space
• Prepare the ‘X-caption’ pair (‘X’ stands for image, audio, or video) data from
existing corpus and benchmarks.
• Enforce LLM to produce the caption of each input modality

-- 14 of 33 --

LLM Understanding and Reasoning Stage
Three Stages

-- 15 of 33 --

LLM Understanding and Reasoning Stage
• LLM-based Semantic Understanding
• Vicuna
• Trained by fine-tuning LLaMA on user-shared
conversations collected from ShareGPT
• Outputs
• The textual responses directly
• Signal tokens (<IMG>, <AUD>, <VID>) of each
modality that serve as instructions to dictate
the decoding layers whether to generate
multimodal contents, and what content to
produce if yes
… …

-- 16 of 33 --

LLM Understanding and Reasoning Stage

-- 17 of 33 --

LLM Understanding and Reasoning Stage

-- 18 of 33 --

Multimodal Generation Stage
Three Stages

-- 19 of 33 --

Multimodal Generation Stage
• Instruction-following Alignment
• Multimodal Output Generation

-- 20 of 33 --

Multimodal Generation Stage
• Instruction-following Alignment
• Feed projection model with the non-text signal tokens
• Compare projected representation to the encoding we get when feeding the
caption to the text encoder of the diffusion model

-- 21 of 33 --

Multimodal Generation Stage
• Multimodal Output Generation
• Stable Diffusion for image synthesis
• Zeroscope4 for video synthesis
• AudioLDM5 for audio synthesis

-- 22 of 33 --

Modality-switching Instruction Tuning (MosIT)

-- 23 of 33 --

MosIT
• Supervised fine-tuning
• Confirmed by other models to be an effective method to improve the
overall LLM capabilities
• BLIP-2, LLaVA, InstructBLIP
• MosIT
• Target: faithfully follow and understand users’ instructions and generate
desired multimodal outputs
• Manually curated a high-quality dataset
• Instruction Tuning (IT)

-- 24 of 33 --

MosIT
• Manually curated a high-quality dataset
• Text + X -> Text — Existing datasets that used in other multimodal LLMs
• Text -> Text + X — Uses GPT-4 to wrap the caption which is now the input, to
make it look like an instruction
• MosIT Data — Leverages GPT-4 to create the conversations, and added
images, videos and audios to the conversations

-- 25 of 33 --

MosIT
• Instruction Tuning (IT)
• Involves additional training of overall MM-LLMs using ‘(INPUT, OUTPUT)’
pairs, where ‘INPUT’ represents the user’s instruction, and ‘OUTPUT’ signifies
the desired model output that conforms to the given instruction

-- 26 of 33 --

Conclusion

-- 27 of 33 --

Models

-- 28 of 33 --

Key Points
• Connect an LLM with multimodal adaptors and different diffusion
decoders
• Train NExT-GPT only entails a few number of parameters (1%) of
certain projection layers
• To enable our NExT-GPT with complex cross-modal semantic understanding
and content generation, we introduce a modality-switching instruction
tuning (MosIT), and manually curated a high-quality dataset for MosIT

-- 29 of 33 --

Comparison

-- 30 of 33 --

Thoughts
• Extend modal encoders/decoders based on specific tasks. For
example, for the new modal: ArcGIS Online WebMap, how to extend
based on ImageBind
• Regarding the use of data sets, in addition to integrating open data
from existing models, try to learn to use LLM (such as ChatGPT, GPT4)
to build high-quality instruction following data for specific tasks

-- 31 of 33 --

Resources
• https://github.com/NExT-GPT/NExT-GPT
• https://next-gpt.github.io/
• https://arxiv.org/pdf/2309.05519.pdf
• https://49c519b4dfde72c4ea.gradio.live/
• https://imagebind.metademolab.com/
• https://ai.meta.com/blog/imagebind-six-modalities-binding-ai/
• https://lmsys.org/blog/2023-03-30-vicuna/
• https://chat.lmsys.org/
• https://www.jiqizhixin.com/articles/2023-09-19-10
• https://zhuanlan.zhihu.com/p/660026282
• https://zhuanlan.zhihu.com/p/657840353

-- 32 of 33 --

Q&A

-- 33 of 33 --

## SharePoint: 2309.05519--3c91303516.pdf

- Source URL: https://esriis.sharepoint.com/:b:/r/sites/beijing/Shared%20Documents/General/TechShare/10-24-2023%20NExT-GPT%20-%20Wanbing/2309.05519.pdf?csf=1&web=1&e=KrQ4Ek
- Local source: data\teams\files\2309.05519--3c91303516.pdf

NExT-GPT: Any-to-Any Multimodal LLM
Shengqiong Wu Hao Fei∗ Leigang Qu Wei Ji Tat-Seng Chua
NExT++, School of Computing, National University of Singapore
Project: https://next-gpt.github.io/
LLM Audio
Diffusion
Video
Diffusion
LLM-based Semantic
Understanding Instruction-following
Alignment
Image
Diffusion
Text
Image
Audio
Video
Image Output
Projection
Audio Output
Projection
Video Output
Projection
Image Input
Projection
Image
Encoder
Audio Input
Projection
Audio
Encoder
Video
Encoder
Video Input
Projection
...	More modalities 	...
Multimodal Input
Encoding Multimodal Output
Generation
LLM-centric
Alignment
Figure 1: By connecting LLM with multimodal adaptors and diffusion decoders, NExT-GPT achieves
universal multimodal understanding and any-to-any modality input and output.
Abstract
While recently Multimodal Large Language Models (MM-LLMs) have made
exciting strides, they mostly fall prey to the limitation of only input-side multimodal
understanding, without the ability to produce content in multiple modalities. As
we humans always perceive the world and communicate with people through
various modalities, developing any-to-any MM-LLMs capable of accepting and
delivering content in any modality becomes essential to human-level AI. To fill
the gap, we present an end-to-end general-purpose any-to-any MM-LLM system,
NExT-GPT. We connect an LLM with multimodal adaptors and different diffusion
decoders, enabling NExT-GPT to perceive inputs and generate outputs in arbitrary
combinations of text, images, videos, and audio. By leveraging the existing
well-trained highly-performing encoders and decoders, NExT-GPT is tuned with
only a small amount of parameter (1%) of certain projection layers, which not
only benefits low-cost training and also facilitates convenient expansion to more
potential modalities. Moreover, we introduce a modality-switching instruction
tuning (MosIT) and manually curate a high-quality dataset for MosIT, based on
which NExT-GPT is empowered with complex cross-modal semantic understanding
and content generation. Overall, our research showcases the promising possibility
of building a unified AI agent capable of modeling universal modalities, paving the
way for more human-like AI research in the community.
∗Hao Fei is the corresponding author: haofei37@nus.edu.sg
Preprint, work in progress.
arXiv:2309.05519v2 [cs.AI] 13 Sep 2023

-- 1 of 22 --

1 Introduction
Recently, the topic of Artificial Intelligence Generated Content (AIGC) has witnessed unprecedented
advancements with certain technologies, such as ChatGPT for text generation [ 59 ] and diffusion
models for visual generation [21 ]. Among these, the rise of Large Language Models (LLMs) has been
particularly remarkable, e.g., Flan-T5 [13 ], Vicuna [12 ], LLaMA [ 80 ] and Alpaca [79 ], showcasing
their formidable human-level language reasoning and decision-making capabilities, shining a light on
the path of Artificial General Intelligence (AGI). Our world is inherently multimodal, and humans
perceive the world with different sensory organs for varied modal information, such as language,
images, videos, and sounds, which often complement and synergize with each other. With such
intuition, the purely text-based LLMs have recently been endowed with other modal understanding
and perception capabilities of visual, video, audio, etc.
A notable approach involves employing adapters that align pre-trained encoders in other modalities
to textual LLMs. This endeavor has led to the rapid development of multimodal LLMs (MM-LLMs),
such as BLIP-2 [ 43], Flamingo [ 1], MiniGPT-4 [ 109 ], Video-LLaMA [ 103 ], LLaVA [52 ], PandaGPT
[ 77 ], SpeechGPT [102 ]. Nevertheless, most of these efforts pay the attention to the multimodal
content understanding at the input side, lacking the ability to output content in multiple modalities
more than texts. We emphasize that real human cognition and communication indispensably require
seamless transitions between any modalities of information. This makes the exploration of any-to-any
MM-LLMs critical to achieving real AGI, i.e., accepting inputs in any modality and delivering
responses in the appropriate form of any modality.
Certain efforts have been made to mimic the human-like any-to-any modality conversion. Lately, CoDi
[78 ] has made strides in implementing the capability of simultaneously processing and generating
arbitrary combinations of modalities, while it lacks the reasoning and decision-making prowess of
LLMs as its core, and also is limited to the simple paired content generation. On the other hand,
some efforts, e.g., Visual-ChatGPT [88] and HuggingGPT [72] have sought to combine LLMs with
external tools to achieve approximately the ‘any-to-any’ multimodal understanding and generation.
Unfortunately, these systems suffer from critical challenges due to the complete pipeline architecture.
First, the information transfer between different modules is entirely based on discrete texts produced
by the LLM, where the cascade process inevitably introduces noise and propagates errors. More
critically, the entire system only leverages existing pre-trained tools for inference only. Due to the
lack of overall end-to-end training in error propagation, the capabilities of content understanding
and multimodal generation can be very limited, especially in interpreting intricate and implicit user
instructions. In a nutshell, there is a compelling need for constructing an end-to-end MM-LLM of
arbitrary modalities.
In pursuit of this goal, we present NExT-GPT, an any-to-any MM-LLM designed to seamlessly
handle input and output in any combination of four modalities: text, images, videos, and audio. As
depicted in Figure 1, NExT-GPT comprises three tiers. First, we leverage established encoders to
encode inputs in various modalities, where these representations are projected into language-like
representations comprehensible to the LLM through a projection layer. Second, we harness an
existing open-sourced LLM as the core to process input information for semantic understanding and
reasoning. The LLM not only directly generates text tokens but also produces unique “modality
signal” tokens that serve as instructions to dictate the decoding layers whether & what modal content
to output correspondingly. Third, the produced multimodal signals with specific instructions, after
projection, route to different encoders and finally generate content in corresponding modalities.
As NExT-GPT encompasses encoding and generation of various modalities, training the system
from scratch would entail substantial costs. Instead, we take advantage of the existing pre-trained
high-performance encoders and decoders, such as Q-Former [ 43 ], ImageBind [ 25 ] and the state-
of-the-art latent diffusion models [68, 69 , 8, 2, 51, 33 ]. By loading the off-the-shelf parameters,
we not only avoid cold-start training but also facilitate the potential growth of more modalities.
For the feature alignment across the three tiers, we consider fine-tuning locally only the input
projection and output projection layers, with an encoding-side LLM-centric alignment and decoding-
side instruction-following alignment, where the minimal computational overhead ensures higher
efficiency. Furthermore, to empower our any-to-any MM-LLM with human-level capabilities in
complex cross-modal generation and reasoning, we introduce a modality-switching instruction tuning
(termed Mosit), equipping the system with sophisticated cross-modal semantic understanding and
content generation. To combat the absence of such cross-modal instruction tuning data in the
community, we manually collect and annotate a Mosit dataset consisting of 5,000 samples of high
2

-- 2 of 22 --

quality. Employing the LoRA technique [ 32], we fine-tune the overall NExT-GPT system on MosIT
data, updating the projection layers and certain LLM parameters.
Overall, this work showcases the promising possibility of developing a more human-like MM-LLM
agent capable of modeling universal modalities. The contributions of this project are as follows:
• We for the first time present an end-to-end general-purpose any-to-any MM-LLM, NExT-
GPT, capable of semantic understanding and reasoning and generation of free input and
output combinations of text, images, videos, and audio.
• We introduce lightweight alignment learning techniques, the LLM-centric alignment at
the encoding side, and the instruction-following alignment at the decoding side, efficiently
requiring minimal parameter adjustments (only 1% params) for effective semantic alignment.
• We annotate a high-quality modality-switching instruction tuning dataset covering intricate
instructions across various modal combinations of text, images, videos, and audio, aiding
MM-LLM with human-like cross-modal content understanding and instruction reasoning.
2 Related Work
Cross-modal Understanding and Generation Our world is replete with multimodal information,
wherein we continuously engage in the intricate task of comprehending and producing cross-modal
content. The AI community correspondingly emerges varied forms of cross-modal learning tasks,
such as Image/Video Captioning [99, 16, 56, 56, 27, 49], Image/Video Question Answering [ 94 ,
90 , 48 , 98, 3], Text-to-Image/Video/Speech Synthesis [ 74, 30, 84, 23 , 17 , 51 , 33 ], Image-to-Video
Synthesis [ 18, 37 ] and more, all of which have experienced rapid advancements in past decades.
Researchers have proposed highly effective multimodal encoders, with the aim of constructing
unified representations encompassing various modalities. Meanwhile, owing to the distinct feature
spaces of different modalities, it is essential to undertake modality alignment learning. Moreover, to
generate high-quality content, a multitude of strong-performing methods have been proposed, such
as Transformer [ 82 , 101 , 17 , 24], GANs [53 , 7, 93 , 110 ], VAEs [ 81 , 67 ], Flow models [ 73 , 6] and the
current state-of-the-art diffusion models [ 31, 64 , 57 , 22, 68]. Especially, the diffusion-based methods
have recently delivered remarkable performance in a plethora of cross-modal generation tasks, such as
DALL-E [66 ], Stable Diffusion [68 ]. While all previous efforts of cross-modal learning are limited to
the comprehension of multimodal inputs only, CoDi [78] lately presents groundbreaking development.
Leveraging the power of diffusion models, CoDi possesses the ability to generate any combination
of output modalities, including language, images, videos, or audio, from any combination of input
modalities in parallel. Regrettably, CoDi might still fall short of achieving human-like deep reasoning
of input content, with only parallel cross-modal feeding&generation.
Multimodal Large Language Models LLMs have already made profound impacts and revolutions
on the entire AI community and beyond. The most notable LLMs, i.e., OpenAI’s ChatGPT [ 59 ] and
GPT4 [60 ], with alignment techniques such as instruction tuning [ 61, 47 , 104 , 52] and reinforcement
learning from human feedback (RLHF) [ 75], have demonstrated remarkable language understanding
and reasoning abilities. And a series of open-source LLMs, e.g., Flan-T5 [13 ], Vicuna [12 ], LLaMA
[80 ] and Alpaca [79 ], have greatly spurred advancement and made contributions to the community
[109 , 100 ]. Afterward, significant efforts have been made to construct LLMs dealing with multimodal
inputs and tasks, leading to the development of MM-LLMs.
On the one hand, most of the researchers build fundamental MM-LLMs by aligning the well-trained
encoders of various modalities to the textual feature space of LLMs, so as to let LLMs perceive other
modal inputs [ 35, 109 , 76 , 40]. For example, Flamingo [ 1] uses a cross-attention layer to connect a
frozen image encoder to the LLMs. BLIP-2 [ 43] employs a Q-Former to translate the input image
queries to the LLMs. LLaVA [ 52] employs a simple projection scheme to connect image features into
the word embedding space. There are also various similar practices for building MM-LLMs that are
able to understand videos (e.g., Video-Chat [44 ] and Video-LLaMA [103 ]), audios (e.g., SpeechGPT
[ 102 ]), etc. Profoundly, PandaGPT [ 77 ] achieves a comprehensive understanding of six different
modalities simultaneously by integrating the multimodal encoder, i.e., ImageBind [25].
Nevertheless, these MM-LLMs all are subject to the limitation of only perceiving multimodal data,
without generating content in arbitrary modalities. To achieve LLMs with both multimodal input
and output, some thus explore employing LLMs as decision-makers, and utilizing existing off-the-
shelf multimodal encoders and decoders as tools to execute multimodal input and output, such
as Visual-ChatGPT [ 88 ], HuggingGPT [72], and AudioGPT [ 34 ]. As aforementioned, passing
3

-- 3 of 22 --

LLM
Image Input
Projection
Image
Encoder
I am so into summer, especially the
sea; I hope I can go to the seaside
to have some fun. 	Image
Diffusion
Image Output
Projection
Audio Input
Projection
Audio
Encoder
Video
Encoder
Video Input
Projection
Audio
Diffusion
Video
Diffusion
Audio Output
Projection
Video Output
Projection
Absolutely! There are so
many activities to enjoy
by the sea, like beach
volleyball.
But I'm really interested
in trying out surfing. I
think it's super cool. It
would be even better if I
could create a vlog to
showcase my progress.
LLM
Image Input
Projection
Image
Encoder
Image
Diffusion
Image Output
Projection
Audio Input
Projection
Audio
Encoder
Video
Encoder
Video Input
Projection
Audio
Diffusion
Video
Diffusion
Audio Output
Projection
Video Output
Projection
Vlog content can be
quite diverse. Here's a
reference
Img. Sig. Tok. Rep.
Vid. Sig. Tok. Rep.
LLM
Image Input
Projection
Image
Encoder
Image
Diffusion
Image Output
Projection
Audio Input
Projection
Audio
Encoder
Video
Encoder
Video Input
Projection
Audio
Diffusion
Video
Diffusion
Audio Output
Projection
Video Output
Projection
For the cover, it should
definitely feature you
surfing. As for the
music, I recommend
something lively, like
this?
I am so into summer, especially the
sea; I hope I can go to the seaside
to have some fun.
Absolutely! There are so
many activities to enjoy
by the sea, like beach
volleyball.
Absolutely! There are so
many activities to enjoy
by the sea, like beach
volleyball.
But I'm really interested
in trying out surfing. I
think it's super cool. It
would be even better if I
could create a vlog to
showcase my progress.
I am so into summer, especially the
sea; I hope I can go to the seaside
to have some fun.
Vlog content can be
quite diverse. Here's a
reference
Creating a vlog requires a cover and
music. What do you think would be
a good style?
Img. Sig. Tok. Rep.
Aud. Sig. Tok. Rep.
LLM
Image Input
Projection
Image
Encoder
Image
Diffusion
Image Output
Projection
Audio Input
Projection
Audio
Encoder
Video
Encoder
Video Input
Projection
Audio
Diffusion
Video
Diffusion
Audio Output
Projection
Video Output
Projection
Of course! To begin learning surfing,
you should first find a good surfing
instructor to learn basic skills and
safety knowledge. Additionally ...
Absolutely! There are so
many activities to enjoy
by the sea, like beach
volleyball.
But I'm really interested
in trying out surfing. I
think it's super cool. It
would be even better if I
could create a vlog to
showcase my progress.
I am so into summer, especially the
sea; I hope I can go to the seaside
to have some fun.
Vlog content can be
quite diverse. Here's a
reference
Creating a vlog requires a cover and
music. What do you think would be
a good style?
For the cover, it should
definitely feature you
surfing. As for the
music, I recommend
something lively, like
this?
Can you provide me with some
learning tips? I can't wait to start
learning.
Figure 2: NExT-GPT inference process. Grey colors denote the deactivation of the modules.
messages between modules with pure texts (i.e., LLM textual instruction) under the discrete pipeline
scheme will inevitably introduce noises. Also lacking comprehensive tuning across the whole system
significantly limits the efficacy of semantics understanding. Our work takes the mutual benefits of
both the above two types, i.e., learning an any-to-any MM-LLM in an end-to-end manner.
3 Overall Architecture
Figure 1 presents the schematic overview of the framework. NExT-GPT consists of three main tiers:
the encoding stage, the LLM understanding and reasoning stage, and the decoding stage.
Multimodal Encoding Stage First, we leverage existing well-established models to encode inputs
of various modalities. There are a set of alternatives of encoders for different modalities, e.g., Q-
Former [43], ViT [19], CLIP [65 ]. Here we take advantage of the ImageBind [ 25 ], which is a unified
high-performance encoder across six modalities. With ImageBind, we are spared from managing
4

-- 4 of 22 --

Encoder Input Projection LLM Output Projection Diffusion
Name Param Name Param Name Param Name Param Name Param
Text — — — — — — — —
Image Vicuna [12] 7B Transformer 31M SD [68] 1.3B
Audio (LoRA 33M ) Transformer 31M AudioLDM [51] 975M
Video
ImageBind [25] 1.2B Linear 4M
Transformer 32M Zeroscope [8] 1.8B
Table 1: Summary of system configuration. Only 1% parameters need updating.
many numbers of heterogeneous modal encoders. Then, via the linear projection layer, different input
representations are mapped into language-like representations that are comprehensible to the LLM.
LLM Understanding and Reasoning Stage An LLM is used as the core agent of NExT-GPT.
Technically, we employ the Vicuna2 [ 12], which is the open-source text-based LLM that is widely
used in the existing MM-LLMs [77 , 103 ]. LLM takes as input the representations from different
modalities and carries out semantic understanding and reasoning over the inputs. It outputs 1) the
textual responses directly, and 2) signal tokens of each modality that serve as instructions to dictate
the decoding layers whether to generate multimodal contents, and what content to produce if yes.
Multimodal Generation Stage Receiving the multimodal signals with specific instructions from
LLM (if any), the Transformer-based output projection layers map the signal token representations
into the ones that are understandable to following multimodal decoders. Technically, we employ the
current off-the-shelf latent conditioned diffusion models of different modal generations, i.e., Stable
Diffusion (SD)3 for image synthesis [ 68 ], Zeroscope4 for video synthesis [ 8 ], and AudioLDM5 for
audio synthesis [ 51]. The signal representations are fed into the condition encoders of the conditioned
diffusion models for content generation.
In Table 1 we summarize the overall system configurations. It is noteworthy that in the entire
system, only the input and output projection layers of lower-scale parameters (compared with
the overall huge capacity framework) are required to be updated during the following learning,
with all the rest encoders and decoders frozen. That is, 131M(=4+33+31+31+32) / [131M +
12.275B(=1.2+7+1.3+1.8+0.975)], only 1% parameters are to be updated. This is also one of
the key advantages of our MM-LLM.
In Figure 2 we further illustrate the inference procedure of NExT-GPT. Given certain user inputs of
any combination of modalities, the corresponding modal encoders, and projectors transform them
into feature representations and pass them to LLM6. Then, LLM decides what content to generate,
i.e., textual tokens, and modality signal tokens. If LLM identifies a certain modality content (except
language) to be produced, a special type of token [ 40 ] will be output indicating the activation of
that modality; otherwise, no special token output means deactivation of that modality. Technically,
we design the ‘<IMGi>’ (i = 0, · · · , 4) as image signal tokens; ‘<AUDi>’ (i = 0, · · · , 8) as audio
signal tokens; and ‘<VIDi>’ (i = 0, · · · , 24) as video signal tokens. After LLM, the text responses
are output to the user; while the representations of the signal tokens of certain activated modalities
are passed to the corresponding diffusion decoders for content generation.
4 Lightweight Multimodal Alignment Learning
To bridge the gap between the feature space of different modalities, and ensure fluent semantics
understanding of different inputs, it is essential to perform alignment learning for NExT-GPT. Since
we design the loosely-coupled system with mainly three tiers, we only need to update the two
projection layers at the encoding side and decoding side.
4.1 Encoding-side LLM-centric Multimodal Alignment
Following the common practice of existing MM-LLMs, we consider aligning different inputting
multimodal features with the text feature space, the representations that are understandable to the core
2https://huggingface.co/lmsys/vicuna-7b-delta-v0, 7B, version 0
3https://huggingface.co/runwayml/stable-diffusion-v1-5, version 1.5.
4https://huggingface.co/cerspense/zeroscope_v2_576w, version zeroscope_v2_576w.
5https://audioldm.github.io/, version audioldm-l-full.
6Except the text inputs, which will be directly fed into LLM.
5

-- 5 of 22 --

Image
LLM	Audio
Video
Image
Caption
Audio
Caption
Video
Caption
Error Back-prop.
Audio
Encoder
Video
Encoder
Image Input
Projection
Image
Encoder
Audio Input
Projection
Video Input
Projection
LLM Text Encoder
(in Aud. Diff.)
Text Encoder
(in Vid. Diff.)
Text Encoder
(in Img. Diff.)
Image Output
Projection
Audio Output
Projection
Video Output
Projection
Image
Caption
Audio
Caption
Video
Caption
Image Signal Token	Text Response
Audio signal token	Text Response
Video signal token	Text Response
`
Min. Eucli. Dist.
Vid. Rep. 	Aligned Vid. Rep.
LLM Output Rep.
…
…
(a) Encoding-side LLM-centric Alignment
(b) Decoding-side 	Instruction-following Alignment
Aligned Aud. Rep.
Aligned Img. Rep.
Aud. Rep.
Img. Rep.
…
…
Figure 3: Illustration of the lightweight multimodal alignment learning of encoding and decoding.
LLM. This is thus intuitively named the LLM-centric multimodal alignment learning. To accomplish
the alignment, we prepare the ‘X-caption’ pair (‘X’ stands for image, audio, or video) data from
existing corpus and benchmarks. We enforce LLM to produce the caption of each input modality
against the gold caption. Figure 3(a) illustrates the learning process.
4.2 Decoding-side Instruction-following Alignment
On the decoding end, we have integrated pre-trained conditional diffusion models from external
resources. Our main purpose is to align the diffusion models with LLM’s output instructions.
However, performing a full-scale alignment process between each diffusion model and the LLM
would entail a significant computational burden. Alternatively, we here explore a more efficient
approach, decoding-side instruction-following alignment, as depicted in Figure 3(b). Specifically,
since diffusion models of various modalities are conditioned solely on textual token inputs. This
conditioning diverges significantly from the modal signal tokens from LLM in our system, which
leads to a gap in the diffusion models’ accurate interpretation of the instructions from LLM. Thus, we
consider minimizing the distance between the LLM’s modal signal token representations (after each
Transformer-based project layer) and the conditional text representations of the diffusion models.
Since only the textual condition encoders are used (with the diffusion backbone frozen), the learning
is merely based on the purely captioning texts, i.e., without any visual or audio resources. This also
ensures highly lightweight training.
5 Modality-switching Instruction Tuning
5.1 Instruction Tuning
Despite aligning both the encoding and decoding ends with LLM, there remains a gap towards
the goal of enabling the overall system to faithfully follow and understand users’ instructions and
generate desired multimodal outputs. To address this, further instruction tuning (IT) [ 97 , 77, 52 ]
is deemed necessary to enhance the capabilities and controllability of LLM. IT involves additional
training of overall MM-LLMs using ‘(INPUT, OUTPUT)’ pairs, where ‘INPUT’ represents the user’s
instruction, and ‘OUTPUT’ signifies the desired model output that conforms to the given instruction.
Technically, we leverage LoRA [32 ] to enable a small subset of parameters within NExT-GPT to be
updated concurrently with two layers of projection during the IT phase. As illustrated in Figure 4,
when an IT dialogue sample is fed into the system, the LLM reconstructs and generates the textual
6

-- 6 of 22 --

Text
LLM
LoRA
Image Input
Projection
Image
Encoder
Text Encoder
(in Img. Diff.)
Image Output
Projection
Audio Input
Projection
Audio
Encoder
Video
Encoder
Video Input
Projection
Text Encoder
(in Aud. Diff.)
Text Encoder
(in Vid. Diff.)
Audio Output
Projection
Video Output
Projection
Text 	+
Text
Text 	+
Text
Text +
Text
Text
+
Text
Text
Text
Text
Text
Text
Text
Text
<IMGk> ...
<AUDn>...
<VIDm> ...
<IMGk>...
…
Img. Sig.
Tok. Rep.
Aud. Sig.
Tok. Rep.
Vid. Sig.
Tok. Rep.
…
Min. Eucli. Dist.
Image Caption1
Audio Caption
Video Caption
Image Caption2
Input Instructions
Cross
Encropy
…
…
…
LLM Output 	Gold Annotation
Text
Text
Text
Text
Text
Text
Text
Text
<IMGk> ...
<AUDn>...
<VIDm> ...
<IMGk>...
Gold Annotation
Figure 4: Illustration of modality-switching instruction tuning.
content of input (and represents the multimodal content with the multimodal signal tokens). The
optimization is imposed based on gold annotations and LLM’s outputs. In addition to the LLM tuning,
we also fine-tune the decoding end of NExT-GPT. We align the modal signal token representation
encoded by the output projection with the gold multimodal caption representation encoded by the
diffusion condition encoder. Thereby, the comprehensive tuning process brings closer to the goal of
faithful and effective interaction with users.
5.2 Instruction Dataset
For the IT of NExT-GPT, we consider the following datasets.
‘Text+X’ — ‘Text’ Data The commonly used datasets for MM-LLM IT entail inputs of both
texts and multimodal contents (i.e., ‘X’ could be the image, video, audio, or others), and the outputs
are textual responses from LLM. There are well-established data of this type, e.g., LLaVA [ 52 ],
miniGPT-4 [109], VideoChat [44], where we directly employ them for our tuning purpose.
‘Text’ — ‘Text+X’ Data Significantly unlike existing MM-LLMs, in our any-to-any scenario, the
target not only includes the generations of texts, but also the multimodal contents, i.e., ‘Text+X’.
Thus, we construct the ‘Text’ — ‘Text+X’ data, i.e., text-to-multimodal (namely T2M) data. Based
on the rich volume of ‘X-caption’ pairs from the existing corpus and benchmarks [71 , 50 , 5, 38 ], with
some templates, we borrow GPT-4 to produce varied textual instructions to wrap the captions, and
result in the data.
MosIT Data Crafting high-quality instructions that comprehensively cover the desired target be-
haviors is non-trivial. We notice that the above IT datasets fail to meet the requirements for our
any-to-any MM-LLM scenario. Firstly, during a human-machine interaction, users and LLM involve
diverse and dynamically changing modalities in their inputs and outputs. Additionally, we allow
multi-turn conversations in the process, and thus processing and understanding of complex user
intentions is required. However, the above two types of data lack variable modalities, and also are
relatively short in dialogues, failing to mimic real-world scenarios adequately.
To facilitate the development of any-to-any MM-LLM, we propose a novel Modality-switching
Instruction Tuning (MosIT). MosIT not only supports complex cross-modal understanding and
reasoning but also enables sophisticated multimodal content generation. In conjunction with MosIT,
we manually and meticulously construct a high-quality dataset. The MosIT data encompasses a wide
range of multimodal inputs and outputs, offering the necessary complexity and variability to facilitate
the training of MM-LLMs that can handle diverse user interactions and deliver desired responses
accurately. Specifically, we design some template dialogue examples between a ‘Human’ role and a
‘Machine’ role, based on which we prompt the GPT-4 to generate more conversations under various
scenarios with more than 100 topics or keywords. The interactions are required to be diversified,
e.g., including both straightforward and implicit requirements by the ‘Human’, and execution of
perception, reasoning, suggestion, planning, etc., by the ‘Machine’. And the interactive content
should be logically connected and semantically inherent and complex, with in-depth reasoning details
in each response by the ‘Machine’. Each conversation should include 3-7 turns (i.e., QA pairs), where
the ‘Human’-‘Machine’ interactions should involve multiple modalities at either the input or output
side, and switch the modalities alternately. Whenever containing multimodal contents (e.g., image,
audio, and video) in the conversations, we look for the best-matched contents from the external
resources, including the retrieval systems, e.g., Youtube7, and even AIGC tools, e.g., Stable-XL [ 63],
7https://www.youtube.com/
7

-- 7 of 22 --

Dataset

Data Source

In→Out Modality

Approach

Multi-turn Reason

#Img/Vid/Aud

#Dialog Turn.

#Instance
▶ Existing data
MiniGPT-4 [109]

CC [10], CC3M [71]

T+I
→T
Auto

✗
134M/-/-

1
5K
StableLLaVA [47]

SD [68]

T+I
→T
Auto+Manu.

✗
126K/-/-

1
126K
LLaVA [104]

COCO [50]

T+I
→T
Auto

✓
81K/-/-

2.29

150K
SVIT [106]

MS-COCO [50], VG [41]

T+I
→T
Auto

✓
108K/-/-

5
3.2M
LLaVAR [104]

COCO [50], CC3M [71], LAION [70]

T+I
→T
LLaVA+Auto

✓
20K/-/-

2.27

174K
VideoChat [44]

WebVid [5]

T+V
→T
Auto

✓
-/8K/-

1.82

11K
Video-ChatGPT [54]

ActivityNet [28]

T+V
→T
Inherit

✗
-/100K/-

1
100K
Video-LLaMA [103]

MiniGPT-4, LLaVA, VideoChat

T+I/V
→T
Auto

✓
81K/8K/-

2.22

171K
InstructBLIP [15]

Multiple

T+I/V
→T
Auto

✗
-
-
∼ 1.6M
MIMIC-IT [42]

Multiple

T+I/V
→T
Auto

✗
8.1M/502K/-

1
2.8M
PandaGPT [77]

MiniGPT-4, LLaVA

T+I
→T
Inherit

✓
81K/-/-

2.29

160K
MGVLID [107]

Multiple

T+I+B
→T
Auto+Manu.

✗
108K/-/-

-
108K
M3IT [45]

Multiple

T+I/V/B
→T
Auto+Manu.

✗
-/-/-

1
2.4M
LAMM [97]

Multiple

T+I+PC
→T
Auto+Manu.

✓
91K/-/-

3.27

196k
BuboGPT [108]

Clotho [20], VGGSS [11]

T+A/(I+A)
→T
Auto

✗
5k/-/9K

-
9K
mPLUG-DocOwl [96]

Multiple

T+I/Tab/Web
→T
Inherit

✗
-
-
-
▶ In this work
T2M

Webvid [5], CC3M [71], AudioCap [38]

T→T+I/A/V

Auto

✗
4.9K/4.9K/4.9K

1
14.7K
MosIT

Youtube, Google, Flickr, Midjourney, etc.

T+I+A+V
→T+I+A+V

Auto+Manu.

✓
4K/4K/4K

4.8

5K
Table 2: Summary and comparison of existing datasets for multimodal instruction tuning. T: text, I: image, V: video, A: audio, B: bounding box, PC: point cloud, Tab:
	table, Web: web page.
8

-- 8 of 22 --

Method FID (↓)
CogVideo [17] 27.10
GLIDE [58] 12.24
CoDi [78] 11.26
SD [68] 11.21
NExT-GPT 11.28
Table 3: Text-to-image
generation results on
COCO-caption data [50 ].
Method FD (↓) IS (↑)
DiffSound [95] 47.68 4.01
AudioLDM-S [51] 29.48 6.90
AudioLDM-L [51] 23.31 8.13
CoDi [78] 22.90 8.77
NExT-GPT 23.58 8.35
Table 4: Text-to-audio genera-
tion results on AudioCaps [38].
Method FID (↓) CLIPSIM (↑)
CogVideo [30] 23.59 0.2631
MakeVideo [74] 13.17 0.3049
Latent-VDM [68] 14.25 0.2756
Latent-Shift [2] 15.23 0.2773
CoDi [78] — 0.2890
NExT-GPT 13.04 0.3085
Table 5: Text-to-video generation re-
sults (zero-shot) on MSR-VTT [92].
Method B@4 METEOR CIDEr
Oscar [46] 36.58 30.4 124.12
BLIP-2 [43] 43.7 — 145.8
OFA [86] 44.9 32.5 154.9
CoDi [78] 40.2 31.0 149.9
NExT-GPT 44.3 32.9 156.7
Table 6: Image-to-text genera-
tion (image captioning) results on
COCO-caption data [50].
Method SPIDEr CIDEr
AudioCaps [38] 0.369 0.593
BART [26] 0.465 0.753
AL-MixGen [39] 0.466 0.755
CoDi [78] 0.480 0.789
NExT-GPT 0.521 0.802
Table 7: Audio-to-text genera-
tion (audio captioning) results
on AudioCaps [38].
Method B@4 METEOR
ORG-TRL [105] 43.6 28.8
GIT [85] 54.8 33.1
mPLUG-2 [91] 57.8 34.9
CoDi [78] 52.1 32.5
NExT-GPT 58.4 38.5
Table 8: Video-to-text genera-
tion (video captioning) results
on MSR-VTT [92].
Method Object Background
CLIP (↑) FID (↓) CLIP (↑) FID (↓)
PTP [29] 30.33 9.58 31.55 13.92
BLDM [4] 29.95 6.14 30.38 20.44
DiffEdit [14] 29.30 3.78 26.92 1.74
PFB-Diff [36] 30.81 5.93 32.25 13.77
NExT-GPT 29.31 6.52 27.29 15.20
Table 9: Text+image-to-image genera-
tion (text-conditioned image editing) re-
sults on COCO data [50].
Method MCD (↓)
CampNet [87] 0.380
MakeAudio [33] 0.375
AudioLDM-L [51] 0.349
NExT-GPT 0.302
Table 10: Text+audio-
to-audio generation (text-
conditioned speech edit-
ing) results on VCTK
data [83].
Method CLIP-T (↑) CLIP-I (↑)
CogVideo [30] 0.2391 0.9064
TuneVideo [89] 0.2758 0.9240
SDEdit [55] 0.2775 0.8731
Pix2Video [9] 0.2891 0.9767
NExT-GPT 0.2683 0.9645
Table 11: Text+video-to-video
generation (text-conditioned
video editing) results on DAVIS
data [62].
Midjourney8. After human inspections and filtering of inappropriate instances, we obtain a total of
5K dialogues in high quality. In Table 2 we compare the existing multimodal IT datasets with our
MosIT data.
6 Experiments
6.1 Any-to-any Multimodal Generation
We try to quantify the generation quality of NExT-GPT on certain benchmark datasets under some
common settings, such as text-to-X generation, X-to-text generation, and Text-conditioned modality
editing. We mimic the task by taking only one turn of interaction between the user and the model.
• ‘Text’ — ‘X’ Generation represents the most frequent tasks of text-conditioned modal synthesis.
Table 3, 4 and 5 present the comparisons between ours and some state-of-the-art systems. Overall
NExT-GPT shows nice performance on par with the values from the best-performing baselines.
• ‘X’ — ‘Text’ Generation represents the tasks of modal captioning. Table 6, 7 and 8 show
the results on different tasks. Overall, we find that NExT-GPT can mostly achieve much better
performance on the X-to-text generation than the CoDi baseline, owing to the direct generation of
texts from LLM, which is inherently expertized by the LLM.
• ‘Text+X’ — ‘X’ Generation represents a task category of text-conditioned modal editing. Table
9, 10 and 11 show the performances on different tasks. Compared with the above two types of tasks,
NExT-GPT could be not that superior for the text-conditioned modal editing tasks. Yet, it still shows
competitive performance.
8https://www.midjourney.com/
9

-- 9 of 22 --

T I+A
T T+V
T+I V
T+I A
T+V

V
T+V

I+A
T+A

I
T+A

I+A
T+A

V
T+A+I

V
T+A+I

I
T+A+I+V

I
0
2
4
6
8
10
Performance
Figure 5: Comparative performance of NExT-GPT on various complex cross-modal conversions.
• Human Evaluation on Complex Any-to-any QA We also carry out evaluation on some more
scenarios where there are complicated cross-modal interactions between inputs and outputs. We
mainly compare the model performance for the settings with different modality conversions. As no
standard benchmark can be leveraged, here we adopt human evaluation. We ask several evaluators to
score the performance of NExT-GPT on a scale from 1 to 10. Figure 5 shows the comparisons. We
find NExT-GPT is more competent in producing images, compared with the generations on videos
and audio. Also generating mixed combinations of multimodal content is slightly inferior to the
generation of single-modal content, due to the complexity of the latter.
6.2 Example Demonstrations
To demonstrate the effectiveness and potential of our proposed NExT-GPT in developing human-like
conversational agents, here we further offer compelling examples that vividly illustrate the system’s
exceptional capacity to comprehend and reason contents across various modalities in any combination.
Figure 6, 7, 8, 9, 10 and 11 show the examples from NExT-GPT. Go to the project page for more
examples and access the dynamic video and audio contents.
7 Conclusion
In this work, we present an end-to-end general-purpose any-to-any multimodal Large Language Model
(MM-LLM). By connecting an LLM with multimodal adaptors and different diffusion decoders,
NExT-GPT is capable of perceiving inputs and generating outputs in any combination of text, images,
videos, and audio. Harnessing the existing well-trained highly-performing encoders and decoders,
training NExT-GPT only entails a few number of parameters (1%) of certain projection layers,
which not only benefits low costs but also facilitates convenient expansion to future more potential
modalities. To enable our NExT-GPT with complex cross-modal semantic understanding and content
generation, we introduce a modality-switching instruction tuning (MosIT), and manually curated a
high-quality dataset for MosIT. Overall, our research showcases the potential of any-to-any MM-
LLMs in bridging the gap between various modalities and paving the way for more human-like AI
systems in the future.
Limitation and Future work As future work, there are at least following four avenues to explore.
i) Modalities & Tasks Expansion: Due to resource limitations, currently, our system supports input
and output in four modalities: language, images, videos, and audio. Next, we plan to extend this to
accommodate even more modalities (e.g., web page, 3D vision, heat map, tables&figures) and tasks
(e.g., object detection, segmentation, grounding and tracking), broadening the system’s applicability
such that it becomes more universal.
ii) LLM Variants: Currently, we have implemented the 7B Vicuna version of the LLM. Our next
plans involve incorporating various LLM types and sizes, allowing practitioners to choose the most
suitable one for their specific requirements.
10

-- 10 of 22 --

iii) Multimodal Generation Strategies: While our system excels in generating content across
modalities, the quality of generative outputs can sometimes be limited by the capabilities of the
diffusion model. It is very promising to explore the integration of retrieval-based approaches to
complement the generative process, potentially improving the overall system’s performance.
iv) MosIT Dataset Expansion: Currently, our IT dataset has room for expansion. We intend to
significantly increase the amount of annotated data, ensuring a more comprehensive and diverse set
of instructions to further enhance the MM-LLMs’ ability to understand and follow user prompts
effectively.
Figure 6: Example of Text+Image → Text+Audio.
11

-- 11 of 22 --

Figure 7: Example of Text → Text+Image+Video+Audio.
12

-- 12 of 22 --

Figure 8: Example of Text+Image → Text+Image+Video+Audio.
13

-- 13 of 22 --

Figure 9: Example of Text+Video → Text+Image.
14

-- 14 of 22 --

Figure 10: Example of Text+Audio → Text+Image+Video.
15

-- 15 of 22 --

Figure 11: Example of Text+Video → Text+Audio.
16

-- 16 of 22 --

References
[1] Jean-Baptiste Alayrac, Jeff Donahue, Pauline Luc, Antoine Miech, Iain Barr, Yana Hasson, Karel Lenc,
Arthur Mensch, Katherine Millican, Malcolm Reynolds, Roman Ring, Eliza Rutherford, Serkan Cabi,
Tengda Han, Zhitao Gong, Sina Samangooei, Marianne Monteiro, Jacob L. Menick, Sebastian Borgeaud,
Andy Brock, Aida Nematzadeh, Sahand Sharifzadeh, Mikolaj Binkowski, Ricardo Barreira, Oriol Vinyals,
Andrew Zisserman, and Karén Simonyan. Flamingo: a visual language model for few-shot learning. In
Proceedings of the NeurIPS, 2022.
[2] Jie An, Songyang Zhang, Harry Yang, Sonal Gupta, Jia-Bin Huang, Jiebo Luo, and Xi Yin. Latent-shift:
Latent diffusion with temporal shift for efficient text-to-video generation. CoRR, abs/2304.08477, 2023.
[3] Peter Anderson, Xiaodong He, Chris Buehler, Damien Teney, Mark Johnson, Stephen Gould, and Lei
Zhang. Bottom-up and top-down attention for image captioning and visual question answering. In
Proceedings of the CVPR, pages 6077–6086, 2018.
[4] Omri Avrahami, Ohad Fried, and Dani Lischinski. Blended latent diffusion. ACM Trans. Graph., 42(4):
149:1–149:11, 2023.
[5] Max Bain, Arsha Nagrani, Gül Varol, and Andrew Zisserman. Frozen in time: A joint video and image
encoder for end-to-end retrieval. In Proceedings of the ICCV, pages 1708–1718, 2021.
[6] Mohammad Bashiri, Edgar Y. Walker, Konstantin-Klemens Lurz, Akshay Jagadish, Taliah Muhammad,
Zhiwei Ding, Zhuokun Ding, Andreas S. Tolias, and Fabian H. Sinz. A flow-based latent state generative
model of neural population responses to natural images. In Proceedings of the NeurIPS, pages 15801–
15815, 2021.
[7] Andrew Brock, Jeff Donahue, and Karen Simonyan. Large scale GAN training for high fidelity natural
image synthesis. In Proceedings of the ICLR, 2019.
[8] Cerspense. Zeroscope: Diffusion-based text-to-video synthesis. 2023. URL https://huggingface.
co/cerspense.
[9] Duygu Ceylan, Chun-Hao Paul Huang, and Niloy J. Mitra. Pix2video: Video editing using image
diffusion. CoRR, abs/2303.12688, 2023.
[10] Soravit Changpinyo, Piyush Sharma, Nan Ding, and Radu Soricut. Conceptual 12m: Pushing web-scale
image-text pre-training to recognize long-tail visual concepts. In Proceedings of the CVPR, pages
3558–3568, 2021.
[11] Honglie Chen, Weidi Xie, Triantafyllos Afouras, Arsha Nagrani, Andrea Vedaldi, and Andrew Zisserman.
Localizing visual sounds the hard way. In Proceedings of the CVPR, pages 16867–16876, 2021.
[12] Wei-Lin Chiang, Zhuohan Li, Zi Lin, Ying Sheng, Zhanghao Wu, Hao Zhang, Lianmin Zheng, Siyuan
Zhuang, Yonghao Zhuang, Joseph E. Gonzalez, Ion Stoica, and Eric P. Xing. Vicuna: An open-source
chatbot impressing gpt-4 with 90 2023.
[13] Hyung Won Chung, Le Hou, Shayne Longpre, Barret Zoph, Yi Tay, William Fedus, Eric Li, Xuezhi
Wang, Mostafa Dehghani, Siddhartha Brahma, Albert Webson, Shixiang Shane Gu, Zhuyun Dai, Mirac
Suzgun, Xinyun Chen, Aakanksha Chowdhery, Sharan Narang, Gaurav Mishra, Adams Yu, Vincent Y.
Zhao, Yanping Huang, Andrew M. Dai, Hongkun Yu, Slav Petrov, Ed H. Chi, Jeff Dean, Jacob Devlin,
Adam Roberts, Denny Zhou, Quoc V. Le, and Jason Wei. Scaling instruction-finetuned language models,
2022.
[14] Guillaume Couairon, Jakob Verbeek, Holger Schwenk, and Matthieu Cord. Diffedit: Diffusion-based
semantic image editing with mask guidance. In Proceedings of the ICLR, 2023.
[15] Wenliang Dai, Junnan Li, Dongxu Li, Anthony Meng Huat Tiong, Junqi Zhao, Weisheng Wang, Boyang
Li, Pascale Fung, and Steven C. H. Hoi. Instructblip: Towards general-purpose vision-language models
with instruction tuning. CoRR, abs/2305.06500, 2023.
[16] Roberto Dessì, Michele Bevilacqua, Eleonora Gualdoni, Nathanaël Carraz Rakotonirina, Francesca Fran-
zon, and Marco Baroni. Cross-domain image captioning with discriminative finetuning. In Proceedings
of the CVPR, pages 6935–6944, 2023.
[17] Ming Ding, Zhuoyi Yang, Wenyi Hong, Wendi Zheng, Chang Zhou, Da Yin, Junyang Lin, Xu Zou, Zhou
Shao, Hongxia Yang, and Jie Tang. Cogview: Mastering text-to-image generation via transformers. In
Proceedings of the NeurIPS, pages 19822–19835, 2021.
17

-- 17 of 22 --

[18] Michael Dorkenwald, Timo Milbich, Andreas Blattmann, Robin Rombach, Konstantinos G. Derpanis,
and Björn Ommer. Stochastic image-to-video synthesis using cinns. In Proceedings of the CVPR, pages
3742–3753, 2021.
[19] Alexey Dosovitskiy, Lucas Beyer, Alexander Kolesnikov, Dirk Weissenborn, Xiaohua Zhai, Thomas
Unterthiner, Mostafa Dehghani, Matthias Minderer, Georg Heigold, Sylvain Gelly, Jakob Uszkoreit,
and Neil Houlsby. An image is worth 16x16 words: Transformers for image recognition at scale. In
Proceedings of the ICLR, 2021.
[20] Konstantinos Drossos, Samuel Lipping, and Tuomas Virtanen. Clotho: an audio captioning dataset. In
Proceedings of the ICASSP, pages 736–740, 2020.
[21] Wan-Cyuan Fan, Yen-Chun Chen, Dongdong Chen, Yu Cheng, Lu Yuan, and Yu-Chiang Frank Wang.
Frido: Feature pyramid diffusion for complex scene image synthesis. CoRR, abs/2208.13753, 2022.
[22] Weixi Feng, Xuehai He, Tsu-Jui Fu, Varun Jampani, Arjun R. Akula, Pradyumna Narayana, Sugato Basu,
Xin Eric Wang, and William Yang Wang. Training-free structured diffusion guidance for compositional
text-to-image synthesis. CoRR, abs/2212.05032, 2022.
[23] Rinon Gal, Yuval Alaluf, Yuval Atzmon, Or Patashnik, Amit H. Bermano, Gal Chechik, and Daniel
Cohen-Or. An image is worth one word: Personalizing text-to-image generation using textual inversion.
CoRR, abs/2208.01618, 2022.
[24] Songwei Ge, Thomas Hayes, Harry Yang, Xi Yin, Guan Pang, David Jacobs, Jia-Bin Huang, and Devi
Parikh. Long video generation with time-agnostic VQGAN and time-sensitive transformer. In Proceedings
of the ECCV, pages 102–118, 2022.
[25] Rohit Girdhar, Alaaeldin El-Nouby, Zhuang Liu, Mannat Singh, Kalyan Vasudev Alwala, Armand Joulin,
and Ishan Misra. Imagebind: One embedding space to bind them all. CoRR, abs/2305.05665, 2023.
[26] Félix Gontier, Romain Serizel, and Christophe Cerisara. Automated audio captioning by fine-tuning
BART with audioset tags. In Proceedings of the DCASE, pages 170–174, 2021.
[27] Xin Gu, Guang Chen, Yufei Wang, Libo Zhang, Tiejian Luo, and Longyin Wen. Text with knowledge
graph augmented transformer for video captioning. In Proceedings of the CVPR, pages 18941–18951,
2023.
[28] Fabian Caba Heilbron, Victor Escorcia, Bernard Ghanem, and Juan Carlos Niebles. Activitynet: A
large-scale video benchmark for human activity understanding. In Proceedings of the CVPR, pages
961–970, 2015.
[29] Amir Hertz, Ron Mokady, Jay Tenenbaum, Kfir Aberman, Yael Pritch, and Daniel Cohen-Or. Prompt-to-
prompt image editing with cross-attention control. In Proceedings of the ICLR, 2023.
[30] Wenyi Hong, Ming Ding, Wendi Zheng, Xinghan Liu, and Jie Tang. Cogvideo: Large-scale pretraining
for text-to-video generation via transformers. CoRR, abs/2205.15868, 2022.
[31] Emiel Hoogeboom, Didrik Nielsen, Priyank Jaini, Patrick Forré, and Max Welling. Argmax flows and
multinomial diffusion: Towards non-autoregressive language models. CoRR, 2021.
[32] Edward J. Hu, Yelong Shen, Phillip Wallis, Zeyuan Allen-Zhu, Yuanzhi Li, Shean Wang, Lu Wang, and
Weizhu Chen. Lora: Low-rank adaptation of large language models. In Proceedings of the ICLR, 2022.
[33] Rongjie Huang, Jiawei Huang, Dongchao Yang, Yi Ren, Luping Liu, Mingze Li, Zhenhui Ye, Jinglin Liu,
Xiang Yin, and Zhou Zhao. Make-an-audio: Text-to-audio generation with prompt-enhanced diffusion
models. In Proceedings of the ICML, pages 13916–13932, 2023.
[34] Rongjie Huang, Mingze Li, Dongchao Yang, Jiatong Shi, Xuankai Chang, Zhenhui Ye, Yuning Wu,
Zhiqing Hong, Jiawei Huang, Jinglin Liu, Yi Ren, Zhou Zhao, and Shinji Watanabe. Audiogpt: Under-
standing and generating speech, music, sound, and talking head. CoRR, abs/2304.12995, 2023.
[35] Shaohan Huang, Li Dong, Wenhui Wang, Yaru Hao, Saksham Singhal, Shuming Ma, Tengchao Lv,
Lei Cui, Owais Khan Mohammed, Barun Patra, Qiang Liu, Kriti Aggarwal, Zewen Chi, Johan Bjorck,
Vishrav Chaudhary, Subhojit Som, Xia Song, and Furu Wei. Language is not all you need: Aligning
perception with language models. CoRR, abs/2302.14045, 2023.
[36] Wenjing Huang, Shikui Tu, and Lei Xu. Pfb-diff: Progressive feature blending diffusion for text-driven
image editing. CoRR, abs/2306.16894, 2023.
18

-- 18 of 22 --

[37] Johanna Karras, Aleksander Holynski, Ting-Chun Wang, and Ira Kemelmacher-Shlizerman. Dreampose:
Fashion image-to-video synthesis via stable diffusion. CoRR, abs/2304.06025, 2023.
[38] Chris Dongjoo Kim, Byeongchang Kim, Hyunmin Lee, and Gunhee Kim. Audiocaps: Generating
captions for audios in the wild. In Proceedings of the NAACL, pages 119–132, 2019.
[39] Eungbeom Kim, Jinhee Kim, Yoori Oh, Kyungsu Kim, Minju Park, Jaeheon Sim, Jinwoo Lee, and Kyogu
Lee. Improving audio-language learning with mixgen and multi-level test-time augmentation. CoRR,
abs/2210.17143, 2022.
[40] Jing Yu Koh, Daniel Fried, and Ruslan Salakhutdinov. Generating images with multimodal language
models. CoRR, abs/2305.17216, 2023.
[41] Ranjay Krishna, Yuke Zhu, Oliver Groth, Justin Johnson, Kenji Hata, Joshua Kravitz, Stephanie Chen,
Yannis Kalantidis, Li-Jia Li, David A. Shamma, Michael S. Bernstein, and Li Fei-Fei. Visual genome:
Connecting language and vision using crowdsourced dense image annotations. International Journal of
Computer Vision, 123(1):32–73, 2017.
[42] Bo Li, Yuanhan Zhang, Liangyu Chen, Jinghao Wang, Fanyi Pu, Jingkang Yang, Chunyuan Li, and Ziwei
Liu. MIMIC-IT: multi-modal in-context instruction tuning. CoRR, abs/2306.05425, 2023.
[43] Junnan Li, Dongxu Li, Silvio Savarese, and Steven C. H. Hoi. BLIP-2: bootstrapping language-image
pre-training with frozen image encoders and large language models. In Proceedings of the ICML, pages
19730–19742, 2023.
[44] Kunchang Li, Yinan He, Yi Wang, Yizhuo Li, Wenhai Wang, Ping Luo, Yali Wang, Limin Wang, and
Yu Qiao. Videochat: Chat-centric video understanding. CoRR, abs/2305.06355, 2023.
[45] Lei Li, Yuwei Yin, Shicheng Li, Liang Chen, Peiyi Wang, Shuhuai Ren, Mukai Li, Yazheng Yang,
Jingjing Xu, Xu Sun, Lingpeng Kong, and Qi Liu. M 3 it: A large-scale dataset towards multi-modal
multilingual instruction tuning. CoRR, abs/2306.04387, 2023.
[46] Xiujun Li, Xi Yin, Chunyuan Li, Pengchuan Zhang, Xiaowei Hu, Lei Zhang, Lijuan Wang, Houdong
Hu, Li Dong, Furu Wei, Yejin Choi, and Jianfeng Gao. Oscar: Object-semantics aligned pre-training for
vision-language tasks. In Proceedings of the ECCV, pages 121–137, 2020.
[47] Yanda Li, Chi Zhang, Gang Yu, Zhibin Wang, Bin Fu, Guosheng Lin, Chunhua Shen, Ling Chen, and
Yunchao Wei. Stablellava: Enhanced visual instruction tuning with synthesized image-dialogue data.
CoRR, abs/2308.10253, 2023.
[48] Yicong Li, Xiang Wang, Junbin Xiao, Wei Ji, and Tat-Seng Chua. Invariant grounding for video question
answering. In Proceedings of the CVPR, pages 2918–2927, 2022.
[49] Kevin Lin, Linjie Li, Chung-Ching Lin, Faisal Ahmed, Zhe Gan, Zicheng Liu, Yumao Lu, and Lijuan
Wang. Swinbert: End-to-end transformers with sparse attention for video captioning. In Proceedings of
the CVPR, pages 17928–17937, 2022.
[50] Tsung-Yi Lin, Michael Maire, Serge J. Belongie, James Hays, Pietro Perona, Deva Ramanan, Piotr Dollár,
and C. Lawrence Zitnick. Microsoft COCO: common objects in context. In David J. Fleet, Tomás Pajdla,
Bernt Schiele, and Tinne Tuytelaars, editors, Proceedings of the ECCV, pages 740–755, 2014.
[51] Haohe Liu, Zehua Chen, Yi Yuan, Xinhao Mei, Xubo Liu, Danilo P. Mandic, Wenwu Wang, and Mark D.
Plumbley. Audioldm: Text-to-audio generation with latent diffusion models. In Proceedings of the ICML,
pages 21450–21474, 2023.
[52] Haotian Liu, Chunyuan Li, Qingyang Wu, and Yong Jae Lee. Visual instruction tuning. CoRR,
abs/2304.08485, 2023.
[53] Steven Liu, Tongzhou Wang, David Bau, Jun-Yan Zhu, and Antonio Torralba. Diverse image generation
via self-conditioned gans. In Proceedings of the CVPR, pages 14274–14283, 2020.
[54] Muhammad Maaz, Hanoona Abdul Rasheed, Salman H. Khan, and Fahad Shahbaz Khan. Video-chatgpt:
Towards detailed video understanding via large vision and language models. CoRR, abs/2306.05424,
2023.
[55] Chenlin Meng, Yutong He, Yang Song, Jiaming Song, Jiajun Wu, Jun-Yan Zhu, and Stefano Ermon.
Sdedit: Guided image synthesis and editing with stochastic differential equations. In Proceedings of the
ICLR, 2022.
19

-- 19 of 22 --

[56] Victor Siemen Janusz Milewski, Marie-Francine Moens, and Iacer Calixto. Are scene graphs good enough
to improve image captioning? In Proceedings of the AACL, pages 504–515, 2020.
[57] Chong Mou, Xintao Wang, Liangbin Xie, Jian Zhang, Zhongang Qi, Ying Shan, and Xiaohu Qie. T2i-
adapter: Learning adapters to dig out more controllable ability for text-to-image diffusion models. arXiv
preprint arXiv:2302.08453, 2023.
[58] Alexander Quinn Nichol, Prafulla Dhariwal, Aditya Ramesh, Pranav Shyam, Pamela Mishkin, Bob
McGrew, Ilya Sutskever, and Mark Chen. GLIDE: towards photorealistic image generation and editing
with text-guided diffusion models. In Proceedings of the ICML, pages 16784–16804, 2022.
[59] OpenAI. Introducing chatgpt. 2022.
[60] OpenAI. Gpt-4 technical report. 2022.
[61] Long Ouyang, Jeffrey Wu, Xu Jiang, Diogo Almeida, Carroll L. Wainwright, Pamela Mishkin, Chong
Zhang, Sandhini Agarwal, Katarina Slama, Alex Ray, John Schulman, Jacob Hilton, Fraser Kelton, Luke
Miller, Maddie Simens, Amanda Askell, Peter Welinder, Paul F. Christiano, Jan Leike, and Ryan Lowe.
Training language models to follow instructions with human feedback. In Proceedings of the NeurIPS,
2022.
[62] Federico Perazzi, Jordi Pont-Tuset, Brian McWilliams, Luc Van Gool, Markus H. Gross, and Alexander
Sorkine-Hornung. A benchmark dataset and evaluation methodology for video object segmentation. In
Proceedings of the CVPR, pages 724–732, 2016.
[63] Dustin Podell, Zion English, Kyle Lacey, Andreas Blattmann, Tim Dockhorn, Jonas Müller, Joe Penna,
and Robin Rombach. SDXL: improving latent diffusion models for high-resolution image synthesis.
CoRR, abs/2307.01952, 2023.
[64] Leigang Qu, Shengqiong Wu, Hao Fei, Liqiang Nie, and Tat-Seng Chua. Layoutllm-t2i: Eliciting layout
guidance from LLM for text-to-image generation. CoRR, abs/2308.05095, 2023.
[65] Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya Ramesh, Gabriel Goh, Sandhini Agarwal, Girish
Sastry, Amanda Askell, Pamela Mishkin, Jack Clark, Gretchen Krueger, and Ilya Sutskever. Learning
transferable visual models from natural language supervision. In Proceedings of the ICML, pages
8748–8763, 2021.
[66] Aditya Ramesh, Mikhail Pavlov, Gabriel Goh, Scott Gray, Chelsea Voss, Alec Radford, Mark Chen, and
Ilya Sutskever. Zero-shot text-to-image generation. In Proceedings of the ICML, pages 8821–8831, 2021.
[67] Ali Razavi, Aäron van den Oord, and Oriol Vinyals. Generating diverse high-fidelity images with
VQ-VAE-2. In Proceedings of the NeurIPS, pages 14837–14847, 2019.
[68] Robin Rombach, Andreas Blattmann, Dominik Lorenz, Patrick Esser, and Björn Ommer. High-resolution
image synthesis with latent diffusion models. In Proceedings of the CVPR, pages 10674–10685, 2022.
[69] Nataniel Ruiz, Yuanzhen Li, Varun Jampani, Yael Pritch, Michael Rubinstein, and Kfir Aberman. Dream-
booth: Fine tuning text-to-image diffusion models for subject-driven generation. CoRR, abs/2208.12242,
2022.
[70] Christoph Schuhmann, Romain Beaumont, Richard Vencu, Cade Gordon, Ross Wightman, Mehdi Cherti,
Theo Coombes, Aarush Katta, Clayton Mullis, Mitchell Wortsman, Patrick Schramowski, Srivatsa
Kundurthy, Katherine Crowson, Ludwig Schmidt, Robert Kaczmarczyk, and Jenia Jitsev. LAION-5B: an
open large-scale dataset for training next generation image-text models. In Proceedings of the NeurIPS,
2022.
[71] Piyush Sharma, Nan Ding, Sebastian Goodman, and Radu Soricut. Conceptual captions: A cleaned,
hypernymed, image alt-text dataset for automatic image captioning. In Proceedings of the ACL, pages
2556–2565, 2018.
[72] Yongliang Shen, Kaitao Song, Xu Tan, Dongsheng Li, Weiming Lu, and Yueting Zhuang. Hugginggpt:
Solving AI tasks with chatgpt and its friends in huggingface. CoRR, abs/2303.17580, 2023.
[73] Hisaichi Shibata, Shouhei Hanaoka, Yang Cao, Masatoshi Yoshikawa, Tomomi Takenaga, Yukihiro
Nomura, Naoto Hayashi, and Osamu Abe. Local differential privacy image generation using flow-based
deep generative models. CoRR, abs/2212.10688, 2022.
[74] Uriel Singer, Adam Polyak, Thomas Hayes, Xi Yin, Jie An, Songyang Zhang, Qiyuan Hu, Harry Yang,
Oron Ashual, Oran Gafni, Devi Parikh, Sonal Gupta, and Yaniv Taigman. Make-a-video: Text-to-video
generation without text-video data. CoRR, abs/2209.14792, 2022.
20

-- 20 of 22 --

[75] Nisan Stiennon, Long Ouyang, Jeffrey Wu, Daniel M. Ziegler, Ryan Lowe, Chelsea Voss, Alec Radford,
Dario Amodei, and Paul F. Christiano. Learning to summarize with human feedback. In Proceedings of
the NeurIPS, 2020.
[76] Yixuan Su, Tian Lan, Yahui Liu, Fangyu Liu, Dani Yogatama, Yan Wang, Lingpeng Kong, and Nigel
Collier. Language models can see: Plugging visual controls in text generation. CoRR, abs/2205.02655,
2022.
[77] Yixuan Su, Tian Lan, Huayang Li, Jialu Xu, Yan Wang, and Deng Cai. Pandagpt: One model to
instruction-follow them all. CoRR, abs/2305.16355, 2023.
[78] Zineng Tang, Ziyi Yang, Chenguang Zhu, Michael Zeng, and Mohit Bansal. Any-to-any generation via
composable diffusion. CoRR, abs/2305.11846, 2023.
[79] Rohan Taori, Ishaan Gulrajani, Tianyi Zhang, Yann Dubois, Xuechen Li, Carlos Guestrin, Percy Liang,
and Tatsunori B. Hashimoto. Stanford alpaca: An instruction-following llama model. 2023. URL
https://github.com/tatsu-lab/stanford_alpaca.
[80] Hugo Touvron, Thibaut Lavril, Gautier Izacard, Xavier Martinet, Marie-Anne Lachaux, Timothée
Lacroix, Baptiste Rozière, Naman Goyal, Eric Hambro, Faisal Azhar, Aurélien Rodriguez, Armand Joulin,
Edouard Grave, and Guillaume Lample. Llama: Open and efficient foundation language models. CoRR,
abs/2302.13971, 2023.
[81] Arash Vahdat and Jan Kautz. NVAE: A deep hierarchical variational autoencoder. In Proceedings of the
NeurIPS, 2020.
[82] Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszkoreit, Llion Jones, Aidan N. Gomez, Lukasz
Kaiser, and Illia Polosukhin. Attention is all you need. In Proceedings of the NeurIPS, pages 5998–6008,
2017.
[83] Christophe Veaux, Junichi Yamagishi, Kirsten MacDonald, et al. Cstr vctk corpus: English multi-speaker
corpus for cstr voice cloning toolkit. CSTR, 6:15, 2017.
[84] Andrey Voynov, Qinghao Chu, Daniel Cohen-Or, and Kfir Aberman. P+: extended textual conditioning
in text-to-image generation. CoRR, abs/2303.09522, 2023.
[85] Jianfeng Wang, Zhengyuan Yang, Xiaowei Hu, Linjie Li, Kevin Lin, Zhe Gan, Zicheng Liu, Ce Liu, and
Lijuan Wang. GIT: A generative image-to-text transformer for vision and language. Trans. Mach. Learn.
Res., 2022, 2022.
[86] Peng Wang, An Yang, Rui Men, Junyang Lin, Shuai Bai, Zhikang Li, Jianxin Ma, Chang Zhou, Jingren
Zhou, and Hongxia Yang. OFA: unifying architectures, tasks, and modalities through a simple sequence-
to-sequence learning framework. In Proceedings of the ICML, volume 162, 2022.
[87] Tao Wang, Jiangyan Yi, Ruibo Fu, Jianhua Tao, and Zhengqi Wen. Campnet: Context-aware mask
prediction for end-to-end text-based speech editing. IEEE ACM Trans. Audio Speech Lang. Process., 30:
2241–2254, 2022.
[88] Chenfei Wu, Shengming Yin, Weizhen Qi, Xiaodong Wang, Zecheng Tang, and Nan Duan. Visual
chatgpt: Talking, drawing and editing with visual foundation models. CoRR, abs/2303.04671, 2023.
[89] Jay Zhangjie Wu, Yixiao Ge, Xintao Wang, Weixian Lei, Yuchao Gu, Wynne Hsu, Ying Shan, Xiaohu
Qie, and Mike Zheng Shou. Tune-a-video: One-shot tuning of image diffusion models for text-to-video
generation. CoRR, abs/2212.11565, 2022.
[90] Junbin Xiao, Angela Yao, Zhiyuan Liu, Yicong Li, Wei Ji, and Tat-Seng Chua. Video as conditional
graph hierarchy for multi-granular question answering. In Proceedings of the AAAI, pages 2804–2812,
2022.
[91] Haiyang Xu, Qinghao Ye, Ming Yan, Yaya Shi, Jiabo Ye, Yuanhong Xu, Chenliang Li, Bin Bi, Qi Qian,
Wei Wang, Guohai Xu, Ji Zhang, Songfang Huang, Fei Huang, and Jingren Zhou. mplug-2: A modularized
multi-modal foundation model across text, image and video. In Proceedings of the ICML, pages 38728–
38748, 2023.
[92] Jun Xu, Tao Mei, Ting Yao, and Yong Rui. MSR-VTT: A large video description dataset for bridging
video and language. In Proceedings of the CVPR, pages 5288–5296, 2016.
[93] Tao Xu, Pengchuan Zhang, Qiuyuan Huang, Han Zhang, Zhe Gan, Xiaolei Huang, and Xiaodong He.
Attngan: Fine-grained text to image generation with attentional generative adversarial networks. In
Proceedings of the CVPR, pages 1316–1324, 2018.
21

-- 21 of 22 --

[94] Antoine Yang, Antoine Miech, Josef Sivic, Ivan Laptev, and Cordelia Schmid. Just ask: Learning to
answer questions from millions of narrated videos. In Proceedings of the ICCV, pages 1666–1677, 2021.
[95] Dongchao Yang, Jianwei Yu, Helin Wang, Wen Wang, Chao Weng, Yuexian Zou, and Dong Yu. Diffsound:
Discrete diffusion model for text-to-sound generation. IEEE ACM Trans. Audio Speech Lang. Process.,
31:1720–1733, 2023.
[96] Jiabo Ye, Anwen Hu, Haiyang Xu, Qinghao Ye, Ming Yan, Yuhao Dan, Chenlin Zhao, Guohai Xu,
Chenliang Li, Junfeng Tian, Qian Qi, Ji Zhang, and Fei Huang. mplug-docowl: Modularized multimodal
large language model for document understanding. CoRR, abs/2307.02499, 2023.
[97] Zhenfei Yin, Jiong Wang, Jianjian Cao, Zhelun Shi, Dingning Liu, Mukai Li, Lu Sheng, Lei Bai,
Xiaoshui Huang, Zhiyong Wang, Jing Shao, and Wanli Ouyang. LAMM: language-assisted multi-modal
instruction-tuning dataset, framework, and benchmark. CoRR, abs/2306.06687, 2023.
[98] Bowen Yu, Cheng Fu, Haiyang Yu, Fei Huang, and Yongbin Li. Unified language representation for
question answering over text, tables, and images. CoRR, abs/2306.16762, 2023.
[99] Zequn Zeng, Hao Zhang, Ruiying Lu, Dongsheng Wang, Bo Chen, and Zhengjue Wang. Conzic:
Controllable zero-shot image captioning by sampling-based polishing. In Proceedings of the CVPR,
pages 23465–23476, 2023.
[100] Ao Zhang, Hao Fei, Yuan Yao, Wei Ji, Li Li, Zhiyuan Liu, and Tat-Seng Chua. Transfer visual prompt
generator across llms. CoRR, abs/2305.01278, 2023.
[101] Bowen Zhang, Shuyang Gu, Bo Zhang, Jianmin Bao, Dong Chen, Fang Wen, Yong Wang, and Baining
Guo. Styleswin: Transformer-based GAN for high-resolution image generation. In Proceedings of the
CVPR, pages 11294–11304, 2022.
[102] Dong Zhang, Shimin Li, Xin Zhang, Jun Zhan, Pengyu Wang, Yaqian Zhou, and Xipeng Qiu.
Speechgpt: Empowering large language models with intrinsic cross-modal conversational abilities.
CoRR, abs/2305.11000, 2023.
[103] Hang Zhang, Xin Li, and Lidong Bing. Video-llama: An instruction-tuned audio-visual language model
for video understanding. CoRR, abs/2306.02858, 2023.
[104] Yanzhe Zhang, Ruiyi Zhang, Jiuxiang Gu, Yufan Zhou, Nedim Lipka, Diyi Yang, and Tong Sun. Llavar:
Enhanced visual instruction tuning for text-rich image understanding. CoRR, abs/2306.17107, 2023.
[105] Ziqi Zhang, Yaya Shi, Chunfeng Yuan, Bing Li, Peijin Wang, Weiming Hu, and Zheng-Jun Zha. Object
relational graph with teacher-recommended learning for video captioning. In Proceedings of the CVPR,
pages 13275–13285, 2020.
[106] Bo Zhao, Boya Wu, and Tiejun Huang. SVIT: scaling up visual instruction tuning. CoRR, abs/2307.04087,
2023.
[107] Liang Zhao, En Yu, Zheng Ge, Jinrong Yang, Haoran Wei, Hongyu Zhou, Jianjian Sun, Yuang Peng,
Runpei Dong, Chunrui Han, and Xiangyu Zhang. Chatspot: Bootstrapping multimodal llms via precise
referring instruction tuning. CoRR, abs/2307.09474, 2023.
[108] Yang Zhao, Zhijie Lin, Daquan Zhou, Zilong Huang, Jiashi Feng, and Bingyi Kang. Bubogpt: Enabling
visual grounding in multi-modal llms. CoRR, abs/2307.08581, 2023.
[109] Deyao Zhu, Jun Chen, Xiaoqian Shen, Xiang Li, and Mohamed Elhoseiny. Minigpt-4: Enhancing
vision-language understanding with advanced large language models. CoRR, abs/2304.10592, 2023.
[110] Minfeng Zhu, Pingbo Pan, Wei Chen, and Yi Yang. DM-GAN: dynamic memory generative adversarial
networks for text-to-image synthesis. In Proceedings of the CVPR, pages 5802–5810, 2019.
22

-- 22 of 22 --

## SharePoint: imagebind_final.pdf

- Source URL: https://esriis.sharepoint.com/:b:/r/sites/beijing/Shared%20Documents/General/TechShare/10-24-2023%20NExT-GPT%20-%20Wanbing/imagebind_final.pdf?csf=1&web=1&e=y2mfPV
- Local source: data\teams\files\imagebind_final.pdf

IMAGEBIND: One Embedding Space To Bind Them All
Rohit Girdhar∗ Alaaeldin El-Nouby∗ Zhuang Liu Mannat Singh
Kalyan Vasudev Alwala Armand Joulin Ishan Misra∗
FAIR, Meta AI
https://facebookresearch.github.io/ImageBind
1) Cross-Modal Retrieval
Crackle of a Fire
Audio 	Text
“A fire crackles while a pan of food is frying on
the fire.”
“Fire is crackling then wind starts blowing.”
“Firewood crackles then music...”
“A baby is crying while a toddler is laughing.”
“A baby is laughing while an adult is laughing.”
“A baby laughs and something…”
Baby Cooing
Waves
2) Embedding-Space Arithmetic 	3) Audio to Image Generation
Dog 	Engine 	Fire
Images 	Videos 	Depth	&
Rain
Figure 1. IMAGEBIND’s joint embedding space enables novel multimodal capabilities. By aligning six modalities’ embedding into a
common space, IMAGEBIND enables: 1) Cross-Modal Retrieval, which shows emergent alignment of modalities such as audio, depth or
text, that aren’t observed together. 2) Adding embeddings from different modalities naturally composes their semantics. And 3) Audio-to-
Image generation, by using our audio embeddings with a pre-trained DALLE-2 [60] decoder designed to work with CLIP text embeddings.
Abstract
We present IMAGEBIND, an approach to learn a joint
embedding across six different modalities - images, text, au-
dio, depth, thermal, and IMU data. We show that all combi-
nations of paired data are not necessary to train such a joint
embedding, and only image-paired data is sufficient to bind
the modalities together. IMAGEBIND can leverage recent
large scale vision-language models, and extends their zero-
shot capabilities to new modalities just by using their natu-
ral pairing with images. It enables novel emergent applica-
tions ‘out-of-the-box’ including cross-modal retrieval, com-
posing modalities with arithmetic, cross-modal detection
and generation. The emergent capabilities improve with the
strength of the image encoder and we set a new state-of-the-
art on emergent zero-shot recognition tasks across modal-
ities, outperforming specialist supervised models. Finally,
we show strong few-shot recognition results outperforming
prior work, and that IMAGEBIND serves as a new way to
evaluate vision models for visual and non-visual tasks.
∗Equal technical contribution.
1. Introduction
A single image can bind together many experiences – an
image of a beach can remind us of the sound of waves, the
texture of the sand, a breeze, or even inspire a poem. This
‘binding’ property of images offers many sources of super-
vision to learn visual features, by aligning them with any
of the sensory experiences associated with images. Ideally,
for a single joint embedding space, visual features should
be learned by aligning to all of these sensors. However, this
requires acquiring all types and combinations of paired data
with the same set of images, which is infeasible.
Recently, many methods learn image features aligned
with text [1, 30, 45, 59, 63, 80, 81], audio [3, 4, 49, 54,
55, 68] etc. These methods use a single pair of modali-
ties or, at best, a few visual modalities. However, the fi-
nal embeddings are limited to the pairs of modalities used
for training. Thus, video-audio embeddings cannot directly
be used for image-text tasks and vice versa. A major ob-
stacle in learning a true joint embedding is the absence of
large quantities of multimodal data where all modalities are
present together.

-- 1 of 15 --

In this paper, we present IMAGEBIND, which learns a
single shared representation space by leveraging multiple
types of image-paired data. It does not need datasets where
all modalities co-occur with each other. Instead, we lever-
age the binding property of images and we show that just
aligning each modality’s embedding to image embeddings
leads to an emergent alignment across all of the modalities.
In practice, IMAGEBIND leverages web-scale (image, text)
paired data and combines it with naturally occurring paired
data such as (video, audio), (image, depth) etc. to learn
a single joint embedding space. This allows IMAGEBIND
to implicitly align the text embeddings to other modalities
such as audio, depth etc., enabling zero-shot recognition ca-
pabilities on that modality without explicit semantic or tex-
tual pairing. Moreover, we show that it can be initialized
with large-scale vision-language models such as CLIP [59],
thereby leveraging the rich image and text representations
of these models. Thus, IMAGEBIND can be applied to a
variety of different modalities and tasks with little training.
We use large-scale image-text paired data along with nat-
urally paired ‘self-supervised’ data across four new modal-
ities - audio, depth, thermal, and Inertial Measurement Unit
(IMU) readings – and show strong emergent zero-shot clas-
sification and retrieval performance on tasks for each of
these modalities. These emergent properties improve as the
underlying image representation is made stronger. On au-
dio classification and retrieval benchmarks, IMAGEBIND’s
emergent zero-shot classification matches or outperforms
specialist models trained with direct audio-text supervision
on benchmarks like ESC, Clotho, AudioCaps. IMAGEBIND
representations also outperform specialist supervised mod-
els on few-shot evaluation benchmarks. Finally, we show
that IMAGEBIND’s joint embeddings can be used for a wide
variety of compositional tasks as illustrated in Figure 1, in-
cluding cross-modal retrieval, combining embeddings via
arithmetic, detecting audio sources in images, and generat-
ing images given audio input.
2. Related Work
IMAGEBIND builds upon several advances in vision-
language, multimodal, and self-supervised research.
Language Image Pre-training. Training images jointly
with linguistic signals like words or sentences has been
shown to be an effective method for zero-shot, open-
vocabulary recognition and text to image retrieval [13, 17,
37, 66]. Language as supervision can further be used for
learning strong video representations [2, 46, 47]. Joulin et
al. [33] show that using large-scale image dataset with noisy
captions yields strong visual features. Recently, CLIP [59],
ALIGN [30] and Florence [81] collect large collections of
image and text pairs and train models to embed image and
language inputs in a joint space using contrastive learning,
exhibiting impressive zero-shot performance. CoCa [80]
adds an image captioning objective on top of the contrastive
loss for improved performance. Flamingo [1] handles arbi-
trarily interleaved images and texts, and achieves state of the
art on many few-shot learning benchmarks. LiT [82] adopts
contrastive training for fine-tuning and observes freezing
image encoders works the best. This prior line of works
mostly considers image and text, while our work enables
zero-shot recognition on multiple modalities.
Multi-Modal Learning. Our work binds multiple modal-
ity representations in a joint embedding space. Prior works
explored joint training of multiple modalities in a super-
vised [20, 41] or self-supervised contexts [3, 19, 49, 68, 72].
The success of image and language pre-training methods
such as CLIP has inspired approaches that revisits learn-
ing deep semantic representations through matching other
modalities with linguistic inputs. Various methods adapt
CLIP to extract semantically strong video representations
[14, 42, 44, 77]. Most related to our method, Nagrani et
al. [50] create a weakly-labeled dataset for paired video-
audio and captions that allows for training multi-modal
video-audio encoder to match textual features resulting in
strong audio and video retrieval and captioning perfor-
mance. AudioCLIP [26] adds audio as an additional modal-
ity into a CLIP framework, enabling zero-shot audio classi-
fication. In contrast, IMAGEBIND does not require explicit
paired data between all modalities and instead leverages im-
age as a natural weak supervision for unifying modalities.
Feature Alignment Pre-trained CLIP models have been
utilized as teachers to supervise other models due to the
strength of its visual representations [43, 57, 73]. More-
over, CLIP joint image and text embedding space has also
been leveraged for a variety of zero-shot tasks like de-
tection [23, 86], segmentation [40], mesh animation [79]
etc. showing the power of joint embedding spaces. Point-
CLIP [83] finds a pre-trained CLIP encoder can be used for
3D recognition by projecting a point cloud to a number of
2D depth map views, which in turn are encoded using CLIP
visual encoder. In multilingual neural machine translation,
a similar phenomenon to the emergence behavior of IM-
AGEBIND is commonly observed and utilized: if languages
are trained in the same latent space through learned implicit
bridging, translation can be done between language pairs on
which no paired data is provided [32, 39].
3. Method
Our goal is to learn a single joint embedding space for all
modalities by using images to bind them together. We align
each modality’s embedding to image embeddings, such as
text to image using web data and IMU to video using video
data captured from egocentric cameras with IMU. We show
that the resulting embedding space has a powerful emer-
gent zero-shot behavior that automatically associates pairs
of modalities without seeing any training data for that spe-

-- 2 of 15 --

Web Image-Text 	Thermal Data	Depth Sensor Data
IMAGEBIND
Images Videos Text Audio Depth Thermal IMU
Naturally Aligned
Emergent Alignment
Web Videos 	Egocentric Videos
Figure 2. IMAGEBIND overview. Different modalities occur naturally aligned in different data sources, for instance images+text and
video+audio in web data, depth or thermal information with images, IMU data in videos captured with egocentric cameras, etc. IMAGE-
BIND links all these modalities in a common embedding space, enabling new emergent alignments and capabilities.
cific pair. We illustrate our approach in Figure 2.
3.1. Preliminaries
Aligning specific pairs of modalities. Contrastive learn-
ing [27] is a general technique for learning an embedding
space by using pairs of related examples (positives) and un-
related examples (negatives). Using pairs of aligned ob-
servations, contrastive learning can align pairs of modal-
ities such as (image, text) [59], (audio, text) [26], (image,
depth) [68], (video, audio) [49] etc. However, in each case,
the joint embeddings are trained and evaluated using the
same pairs of modalities. Thus, (video, audio) embeddings
are not directly applicable for text-based tasks while (image,
text) embeddings cannot be applied for audio tasks.
Zero-shot image classification using text prompts.
CLIP [59] popularized a ‘zero-shot’ classification task
based on an aligned (image, text) embedding space. This
involves constructing a list of text descriptions that describe
the classes in a dataset. An input image is classified based
on its similarity to the text descriptions in the embedding
space. Unlocking such zero-shot classification for other
modalities requires specifically training using paired text
data, e.g., (audio, text) [26] or (point-clouds, text) [83]. In
contrast, IMAGEBIND unlocks zero-shot classification for
modalities without paired text data.
3.2. Binding modalities with images
IMAGEBIND uses pairs of modalities (I, M), where I
represents images and M is another modality, to learn a sin-
gle joint embedding. We use large-scale web datasets with
(image, text) pairings that span a wide range of semantic
concepts. Additionally, we use the natural, self-supervised
pairing of other modalities – audio, depth, thermal, and In-
tertial Measurement Unit (IMU) – with images.
Consider the pair of modalities (I, M) with aligned ob-
servations. Given an image Ii and its corresponding obser-
vation in the other modality Mi, we encode them into nor-
malized embeddings: qi = f (Ii) and ki = g(Mi) where
f, g are deep networks. The embeddings and the encoders
are optimized using an InfoNCE [53] loss:
LI,M = − log exp(q⊺
i ki/τ )
exp(q⊺
i ki/τ ) + P
j̸ =i exp(q⊺
i kj /τ ) , (1)
where τ is a scalar temperature that controls the smoothness
of the softmax distribution and j denotes unrelated observa-
tions, also called ‘negatives’. We follow [74] and consider
every example j̸ = i in the mini-batch to be a negative. The
loss makes the embeddings qi and ki closer in the joint em-
bedding space, and thus aligns I and M. In practice, we
use a symmetric loss LI,M + LM,I .
Emergent alignment of unseen pairs of modalities. IM-
AGEBIND uses modalities paired with images, i.e., pairs of
the form (I, M) to align each the embeddings from each
modality M to those from images. We observe an emer-
gent behavior in the embedding space that aligns two pairs
of modalities (M1, M2) even though we only train using
the pairs (I, M1) and (I, M2). This behavior allows us
to perform a wide variety of zero-shot and cross-modal re-
trieval tasks without training for them. We achieve state-
of-the-art zero-shot text-audio classification results without
observing a single sample of paired (audio, text).
3.3. Implementation Details
IMAGEBIND is conceptually simple and can be imple-
mented in many different ways. We deliberately choose a
vanilla implementation that is flexible and allows for an ef-
fective study and easy adoption. In § 5, we present design
decisions that are critical for good emergent ‘binding’.
Encoding modalities. We use a Transformer architec-
ture [71] for all the modality encoders. We use the Vision
Transformer (ViT) [12] for images. Following [19], we use
the same encoder for images and videos. We temporally
inflate [7] the patch projection layer of the ViT and use 2
frame video clips sampled from 2 seconds. We follow [21]
for encoding audio and convert a 2 second audio sampled at
16kHz into spectrograms using 128 mel-spectrogram bins.
As the spectrogram is also a 2D signal like an image, we use
a ViT with a patch size of 16 and stride 10. We treat ther-
mal images and depth images as one-channel images and

-- 3 of 15 --

Dataset 	Task #cls Metric #test
Audioset Audio-only (AS-A) [18] Audio cls. 527 mAP 19048
ESC 5-folds (ESC) [58] 	Audio cls. 50 Acc 400
Clotho (Clotho) [16] 	Retrieval - Recall 1045
AudioCaps (AudioCaps) [36] 	Retrieval - Recall 796
VGGSound (VGGS) [8] 	Audio cls. 309 Acc 14073
SUN Depth-only (SUN-D) [67] Scene cls. 19 Acc 4660
NYU-v2 Depth-only (NYU-D) [64] Scene cls. 10 Acc 653
LLVIP (LLVIP) [31] 	Person cls. 2 Acc 15809
Ego4D (Ego4D) [22] 	Scenario cls. 108 Acc 68865
Table 1. Emergent zero-shot classification datasets for audio,
depth, thermal, and Inertial Measurement Unit (IMU) modalities.
We evaluate IMAGEBIND without training for any of these tasks
and without training on paired text data for these modalities. For
each dataset, we report the task (classification or retrieval), number
of classes (#cls), metric for evaluation (Accuracy or mean Average
Precision), and the number of test samples (#test).
also use a ViT to encode them. We follow [20] to convert
depth into disparity maps for scale invariance. We extract
the IMU signal consisting of accelerometer and gyroscope
measurements across the X, Y , and Z axes. We use 5 sec-
ond clips resulting in 2K time step IMU readings which are
projected using a 1D convolution with a kernel size of 8.
The resulting sequence is encoded using a Transformer. Fi-
nally, we follow the text encoder design from CLIP [59].
We use separate encoders for images, text, audio, ther-
mal images, depth images, and IMU. We add a modality-
specific linear projection head on each encoder to obtain a
fixed size d dimensional embedding, that is normalized and
used in the InfoNCE loss from Eq 1. In addition to ease of
learning, this setup allows us to also initialize a subset of
the encoders using pretrained models, e.g., the image and
text encoder using CLIP [59] or OpenCLIP [29].
4. Experiments
We first describe the main experimental setup and pro-
vide full details in the supplement.
Naturally paired modalities and datasets. We use IM-
AGEBIND on six modalities - image/video, text, audio,
depth, thermal images, and IMU. As described in § 3.3, we
treat videos as 2 frame images and process them the same
as images. For the naturally available paired data, we use
the (video, audio) pairs from the Audioset dataset [18], (im-
age, depth) pairs from the SUN RGB-D dataset [67], (im-
age, thermal) pairs from the LLVIP dataset [31] and (video,
IMU) pairs from the Ego4D dataset [22]. For these pairs of
modalities, we do not use any extra supervision like class la-
bels, text etc. Since SUN RGB-D and LLVIP are relatively
small, we follow [20] and replicate them 50× for training.
Large scale image-text pairs. We leverage image-text su-
pervision from large-scale web data [59]. For ease of ex-
perimentation, we use pretrained models that are trained
on billions of (image, text) pairs. Specifically, we use the
pretrained vision (ViT-H 630M params) and text encoders
(302M params) from OpenCLIP [29] in our experiments.
Encoders for each modality. We convert audio into 2D
mel-spectrograms [21], and thermal and depth modalities
into 1 channel images and use ViT-B, ViT-S encoders re-
spectively. The image and text encoders are kept frozen
during the IMAGEBIND training and the audio, depth, ther-
mal, and IMU encoders are updated.
Emergent zero-shot vs. zero-shot. Methods such as
CLIP [59], AudioCLIP [26] etc. train with modality pairs,
(image, text) and (audio, text), to demonstrate zero-shot
classification using text-prompts for the same modality. In
contrast, IMAGEBIND binds modalities together using only
image-paired data. Thus, just by training on (image, text)
and (image, audio), IMAGEBIND can perform zero-shot
classification of audio using text prompts. As we do not
directly train for this ability, we term it emergent zero-shot
classification to distinguish it from methods that specifically
train using paired text-supervision for all modalities.
Evaluation on downstream tasks. We comprehensively
evaluate IMAGEBIND on a many different downstream
tasks using different protocols. We summarize the main
datasets used for evaluation in Table 1.
4.1. Emergent zero-shot classification
We evaluate IMAGEBIND on emergent zero-shot classi-
fication and use the text prompt templates from [59] (full
details in Appendix B). We report the results in Table 2.
Each task measures IMAGEBIND’s ability to associate text
embeddings to the other modalities without observing them
together during training. Given the novelty of our problem
setting, there are no “fair” baselines to compare IMAGE-
BIND with. Nevertheless, we compare to prior work that
uses text paired with certain modalities (e.g. audio [26, 50]),
and for certain “visual-like” modalities such as depth and
thermal, we use the CLIP model directly. We also report
the best reported supervised upper bound per benchmark.
IMAGEBIND achieves a high emergent zero-shot clas-
sification performance. On each benchmark, IMAGEBIND
achieves strong gains and even compares favorably to super-
vised specialist models trained for the specific modality and
task. These results demonstrate that IMAGEBIND aligns the
modalities and implicitly transfers the text supervision as-
sociated with images to other modalities like audio. In par-
ticular, IMAGEBIND shows strong alignment for non-visual
modalities like audio and IMU suggesting that their natu-
rally available pairing with images is a powerful source of
supervision. For completeness, we also report the standard
zero-shot image (ImageNet [62] - IN1K, Places-365 [85] -
P365) and video (Kinetics400 [34] - K400, MSR-VTT 1k-
A [76] - MSR-VTT) tasks. As the image & text encoders
are initialized (and frozen) using OpenCLIP, these results
match those of OpenCLIP.

-- 4 of 15 --

IN1K P365 K400 MSR-VTT NYU-D SUN-D AS-A VGGS ESC LLVIP Ego4D
Random 0.1 0.27 0.25 0.1 10.0 5.26 0.62 0.32 2.75 50.0 0.9
IMAGEBIND 77.7 45.4 50.0 36.1 54.0 35.1 17.6 27.8 66.9 63.4 25.0
Text Paired - - - - 41.9∗ 25.4∗ 28.4† [26] - 68.6† [26] - -
Absolute SOTA 91.0 [80] 60.7 [65] 89.9 [78] 57.7 [77] 76.7 [20] 64.9 [20] 49.6 [38] 52.5 [35] 97.0 [9] - -
Table 2. Emergent zero-shot classification of IMAGEBIND using text prompts highlighted in blue. IMAGEBIND aligns images with text,
depth, audio, thermal and IMU modalities. The resulting embedding space can associate text embeddings with the non-image modalities,
and leads to strong emergent zero-shot classification. We show strong performance even on non-visual modalities such as audio and IMU.
We compare to ‘Text Paired’ baselines wherever possible, which trains with paired text data for that modality. ∗We use the OpenCLIP ViT-
H [29] on depth rendered as grayscale images. †[26] that uses AS class names as supervision during training, and hence is not “zero-shot”.
Overall, IMAGEBIND shows strong emergent zero-shot performance, even compared to such upper bounds. We also report the absolute
state-of-the-art (SOTA) on each dataset for reference, which typically uses additional supervision, model ensembles etc. We report the
top-1 classification accuracy for all datasets except MSR-VTT (Recall@1) and Audioset Audio-only (mAP).
Emergent Clotho AudioCaps ESC
R@1 R@10 R@1 R@10 Top-1
Uses audio and text supervision
AudioCLIP [26] 	✗ 	68.6
Uses audio and text loss
AVFIC [50] 	✗ 3.0 17.5 8.7 37.7
No audio and text supervision
IMAGEBIND 	✓ 6.0 28.4 9.3 42.3 66.9
Supervised
AVFIC finetuned [50] ✗ 8.4 38.6
ARNLQ [52] 	✗ 12.6 45.4 24.3 72.1
Table 3. Emergent zero-shot audio retrieval and classification.
We compare IMAGEBIND to prior work on zero-shot audio re-
trieval and audio classification. Without using audio-specific su-
pervision, IMAGEBIND outperforms prior methods on zero-shot
retrieval and has comparable performance on the classification
task. IMAGEBIND’s emergent zero-shot performance approaches
those of specialist supervised models.
4.2. Comparison to prior work
We now compare IMAGEBIND against prior work in
zero-shot retrieval and classification tasks.
Zero-shot text to audio retrieval and classification. Un-
like IMAGEBIND, prior work trains using paired data for
that modality, e.g., AudioCLIP [26] uses (audio, text) su-
pervision and AVFIC [51] uses automatically mined (au-
dio, text) pairs. We compare their zero-shot text to audio
retrieval and classification performance to IMAGEBIND’s
emergent retrieval and classification in Table 3.
IMAGEBIND significantly outperforms prior work on the
audio text retrieval benchmarks. On the Clotho dataset, IM-
AGEBIND has double the performance of AVFIC despite not
using any text pairing for audio during training. Compared
to the supervised AudioCLIP model, IMAGEBIND achieves
comparable audio classification performance on ESC. Note
that AudioCLIP uses class names from AudioSet as text
targets for audio-text training, hence is referred to as ‘su-
Modality Emergent MSR-VTT
R@1 R@5 R@10
MIL-NCE [48] V ✗ 8.6 16.9 25.8
SupportSet [56] V ✗ 10.4 22.2 30.0
FIT [5] V ✗ 15.4 33.6 44.1
AVFIC [50] A+V ✗ 19.4 39.5 50.3
IMAGEBIND A ✓ 6.8 18.5 27.2
IMAGEBIND A+V ✗ 36.8 61.8 70.0
Table 4. Zero-shot text based retrieval on MSR-VTT 1K-A.
We compare IMAGEBIND’s emergent retrieval performance using
audio and observe that it performs favorably to methods that use
the stronger video modality for retrieval.
pervised’. IMAGEBIND’s strong performance on all three
benchmarks validates its ability to align the audio and text
modalities using images as a bridge.
Text to audio and video retrieval. We use the MSR-VTT
1k-A benchmark to evaluate the text to audio and video re-
trieval performance in Table 4. Only using audio, IMAGE-
BIND achieves strong emergent retrieval performance com-
pared to the video retrieval performance of prior work like
MIL-NCE. The text to video performance for our model is
strong (36.1% R@1 in Table 2) as it uses OpenCLIP’s vi-
sion and text encoders and outperforms many prior meth-
ods. However, combining the audio and video modalities
further boosts performance showing the utility of IMAGE-
BIND’s features over an already strong retrieval model.
4.3. Few-shot classification
We now evaluate the label-efficiency of IMAGEBIND by
evaluating on few-shot classification. We use the audio and
depth encoders from IMAGEBIND and evaluate them on au-
dio and depth classification respectively in Figure 3. For
≥1-shot results, we follow [49, 59] and train linear classi-
fiers on fixed features (details in Appendix B).
On few-shot audio classification (Figure 3 left), we com-
pare with (1) self-supervised AudioMAE model trained

-- 5 of 15 --

0 	1 	2 	4 	8
20
40
60
80
# shots per class
ESC (Fold-1) Top-1
IMAGEBIND
AudioMAE [75]
Supervised [75]
0 	1 	2 	4 	8
10
20
30
40
# shots per class
SUN-D Top-1
IMAGEBIND
MultiMAE [4]
Figure 3. Few-shot classification on audio and depth. We report
the emergent zero-shot classification performance on each bench-
mark (denoted by ⋆). We train linear classifiers on fixed features
for the ≥ 1-shot case. (Left) In all settings, IMAGEBIND outper-
forms the self-supervised AudioMAE model. IMAGEBIND even
outperforms a supervised AudioMAE model upto 4 shot learning
showing its strong generalization. (Right) We compare with the
MultiMAE model trained with images, depth, and semantic seg-
mentation masks. IMAGEBIND outperforms MultiMAE across all
few-shot settings on few-shot depth classification.
on audio from Audioset and (2) a supervised AudioMAE
model finetuned on audio classification. Both baselines
use the same capacity ViT-B audio encoder as IMAGE-
BIND. IMAGEBIND significantly outperforms the Au-
dioMAE model on all settings with gains of ∼40% accuracy
in top-1 accuracy on ≤4-shot classification. IMAGEBIND
also matches or outperforms the supervised model on ≥1-
shot classification. IMAGEBIND’s emergent zero-shot per-
formance surpasses the supervised ≤2-shot performance.
For few-shot depth classification, we compare with the
multimodal MultiMAE [4] ViT-B/16 model trained on im-
ages, depth, and semantic segmentation data. IMAGEBIND
significantly outperforms MultiMAE across all the few-shot
settings. Altogether, these results show the strong gener-
alization of IMAGEBIND audio and depth features trained
with image alignment.
4.4. Analysis and Applications
Multimodal embedding space arithmetic. We study
whether IMAGEBIND’s embeddings can be used to com-
pose information across modalities. In Figure 4, we show
image retrievals obtained by adding together image and au-
dio embeddings. The joint embedding space allows for us to
compose two embeddings: e.g., image of fruits on a table +
sound of chirping birds and retrieve an image that contains
both these concepts, i.e., fruits on trees with birds. Such
emergent compositionality whereby semantic content from
different modalities can be composed will likely enable a
rich variety of compositional tasks.
Without re-training, we can ‘upgrade’ existing vision
models that use CLIP embeddings to use IMAGEBIND em-
beddings from other modalities such as audio.
Upgrading text-based detectors to audio-based. We use a
Claps
Church Bells
Chirping birds
Thunderstorm
Figure 4. Embedding space arithmetic where we add image
and audio embeddings, and use them for image retrieval. The
composed embeddings naturally capture semantics from different
modalities. Embeddings from an image of fruits + the sound of
birds retrieves images of birds surrounded by fruits.
Dog barking 	Keyboard typing 	Clock alarm	Sea waves
Figure 5. Object detection with audio queries. Simply replacing
Detic [86]’s CLIP-based ‘class’ embeddings with our audio em-
beddings leads to an object detector promptable with audio. This
requires no re-training of any model.
pretrained text-based detection model, Detic [86], and sim-
ply replace its CLIP-based ‘class’ (text) embeddings with
IMAGEBIND’s audio embeddings. Without training, this
creates an ‘audio’-based detector that can detect and seg-
ment objects based on audio prompts. As shown in Fig-
ure 5, we can prompt the detector with the barking sound of
a dog to localize a dog.
Upgrading text-based diffusion models to audio-based.
We use a pretrained DALLE-2 [60] diffusion model (private
reimplementation) and replace its prompt embeddings by
our audio embeddings. In Figure 1, we observe that we can
repurpose the diffusion model to generate plausible images
using different types of sounds.
5. Ablation Study
We investigate various design choices for learning a joint
embedding space for different modalities. Since the abla-
tion experimental setup is similar to § 4, we only note the
main differences (full details in Appendix C). We report re-
sults on the ESC fold-1 for the ablation study. We use a ViT-
B encoder for the image, audio, depth, and thermal modali-
ties by default and train them for 16 epochs (vs. 32 epochs

-- 6 of 15 --

ViT-B ViT-L ViT-H
44
46
48
50
NYU-D
ViT-B ViT-L ViT-H
62
64
ESC Fold-1
ViT-B ViT-L ViT-H
58
60
62
LLVIP
ViT-B ViT-L ViT-H
18
20
22
24
Ego4D
Figure 6. Scaling the image encoder size while keeping the other
modality encoders’ size fixed. We measure the performance on
the emergent zero-shot classification of depth, audio, thermal, and
IMU modalities. Scaling the image encoder significantly improves
the zero-shot classification results suggesting that a stronger visual
representation improves the ‘binding’ of modalities.
in § 4). For IMU we use a lightweight 6 layer encoder
with 512 dimensional width and 8 heads, and train it for 8
epochs. The text encoder follows [59] and is a twelve layer
Transformer with a width of 512 dimensions. We initialize
the image and text encoder from the CLIP model [59].
5.1. Scaling the Image Encoder
The central idea in IMAGEBIND is aligning the embed-
dings of all modalities to image embeddings. Thus, the im-
age embeddings plays a central role in the emergent align-
ment of unseen modalities and we study their effect on the
emergent zero-shot performance. We vary the size of the
image encoder and train an encoder for the depth, audio
etc. modalities to match the image representation. To iso-
late the effect of the image representation, we fix the size
of the other modality encoders. We use the pretrained CLIP
(ViT-B and ViT-L) and OpenCLIP (ViT-H) image and text
encoders for this experiment. Our results in Figure 6 show
that IMAGEBIND’s emergent zero-shot performance on all
modalities improves with better visual features. For depth
and audio classification, the stronger ViT-H vs. the ViT-B
image encoder, provides a gain of 7% and 4% respectively.
Thus, stronger visual features can improve recognition per-
formance even on non-visual modalities.
5.2. Training Loss and Architecture
We study the effect of the training design choices on the
emergent zero-shot classification. We focus on two modali-
ties with different characteristics - depth which is visual and
spatial, and audio which is non-visual and has a temporal
component. We found that studying these diverse modali-
ties led to robust and transferable design decisions.
Contrastive loss temperature. We study the effect of the
temperature τ ( Eq 1) in Table 5a. We experiment with a
learnable temperature initialized to 0.07 (parametrized in
the log-scale) following [59] vs. various values of fixed tem-
peratures. Unlike [59], we observe that a fixed temperature
is best for depth, audio and IMU classification. Addition-
ally, we see that a higher temperature is better for train-
ing the depth, thermal, and IMU encoders, whereas a lower
temperature works best for the audio modality.
Projection head. We vary the projection head used for each
encoder from a linear layer to an MLP with 768 hidden di-
mensions. The results in Table 5b show that a linear pro-
jection performs better for both modalities. This is in con-
trast to standard self-supervised methods like SimCLR [10]
whose performance improves with MLP projection heads.
Training epochs. We vary the number training epochs and
report the classification performance in Table 5c. Longer
training consistently improves the emergent zero-shot per-
formance for both modalities across all datasets.
Data augmentation for paired images. During IM-
AGEBIND training, we augment images either using ba-
sic augmentation (cropping, color jitter) or strong aug-
mentation that additionally applies RandAugment [11] and
RandErase [84]. We specify the augmentation parameters
in Appendix C. Stronger augmentation helps depth classifi-
cation when training on the small number of (image, depth)
pairs from the SUN RGB-D dataset. However, for audio,
strongly augmenting the video makes the task too challeng-
ing, leading to a significant drop of 34% on ESC.
Depth specific design choices. We vary the type of spatial
crops used for training in Table 5e. Following CMC [68],
we use two unaligned random crops from the correspond-
ing image and depth pair vs. our default choice of using
spatially aligned random crops. Contrary to CMC, we ob-
serve that random cropping severely degrades performance:
more than 10% on SUN-D. Unlike vanilla self-supervised
learning, our image representations learned from image-
text pairs are more semantic and thus spatially misaligned
crops hurt performance. In Table 5f, we observe that Ran-
domErase [84] boosts performance on depth classification.
Audio specific design choices. We train for video-audio
alignment using temporally aligned samples or unaligned
samples and measure the final performance in Table 5g.
Similar to the depth classification observation, temporally
aligned samples lead to better performance. Table 5h shows
that using frequency masking augmentation for audio also
provides a small boost in performance.
Capacity of the audio and depth encoders and their im-
pact of the classification performance is reported in Table 6.
A smaller encoder for depth improves performance pre-
sumably because of the relatively small size of the (image,
depth) dataset. Conversely, we observe that larger audio en-
coder improves the performance, particularly when paired
with a high capacity image encoder.

-- 7 of 15 --

Temp → Learn 0.05 0.07 0.2 1.0
SUN-D 24.1 27.0 27.3 26.7 28.0
ESC 54.8 56.7 52.4 45.4 24.3
(a) Temperature for loss.
Proj head → Linear MLP
SUN-D 26.7 26.5
ESC 56.7 51.0
(b) Projection Head.
Epochs → 16 32 64
SUN-D 26.7 27.9 29.9
ESC 56.7 61.3 62.9
(c) Training epochs.
Data aug → Basic Strong
SUN-D 25.4 26.7
ESC 56.7 22.6
(d) Data aug for image.
Spatial align → None Aligned
SUN-D 16.0 26.7
(e) Spatial alignment of depth.
Data aug → None RandErase
SUN-D 24.2 26.7
(f) Depth data aug.
Temporal align→ None Aligned
ESC 55.7 56.7
(g) Temporal alignment of audio.
Data aug → Basic +Freq mask
ESC 56.5 56.7
(h) Audio data aug.
Table 5. Training loss and architecture design decisions and their impact on emergent zero-shot classification. Settings for results in § 4
highlighted in gray. (a) A fixed temperature in the contrastive loss outperforms a learnable one for all modalities. (b) A linear projection
head for computing the depth or audio embedding works better than an MLP head. (c) Longer training improves the zero-shot classification
performance for both modalities. (d) Stronger image augmentation improves depth classification while basic augmentation significantly
improves audio classification. (e, f) Using spatially aligned image and depth crops when training IMAGEBIND significantly improves
performance. Similarly, RandErase augmentation is critical to good zero-shot classification on depth. (g, h) Temporally aligned audio and
video matching gives improved performance and using frequency augmentation for audio gives a slight improvement.
Audio Encoder (ESC) Depth Encoder (SUN)
Image Encoder ViT-S ViT-B ViT-S ViT-B
ViT-B 52.8 56.7 30.7 26.7
ViT-H 54.8 60.3 33.3 29.5
Table 6. Capacity of the audio and depth encoders and their
impact on performance. A stronger image encoder improves per-
formance for both audio and depth tasks. As the number of (image,
depth) pairs is small, a smaller encoder improves performance for
depth. For audio classification, a larger encoder is better.
Batch size → 512 1k 2k 4k
NYU-D 47.3 46.5 43.0 39.9
ESC 39.4 53.9 56.7 53.9
Table 7. Effect of scaling batch size. We found the optimal batch
size for contrastive loss varied by the modality. For image-depth
task, a smaller batch size was better, likely due to the small size
and limited diversity of the original dataset. For audio-video task
where we have a lot more positive and negative audio-video pairs,
using a large batch size lead to better results.
Effect of batch size. In Table 7 we evaluate the effect of
batch size on the representation learned. As shown, the
batch size can vary across modalities depending on the size
and complexity of the corresponding pretraining datasets.
IMAGEBIND to evaluate pretrained vision models in Ta-
ble 8. We initialize the vision encoder using a pretrained
model and keep it fixed. We use image-paired data to align
and train text, audio, and depth encoders (full details in Ap-
pendix B). Compared to the supervised DeiT model, the
self-supervised DINO model is better at emergent zero-shot
classification on both depth and audio modalities. More-
over, the emergent zero-shot performance is not correlated
with the pure vision performance on ImageNet suggest-
ing that these tasks measure different properties. IMAGE-
BIND can serve as a valuable tool to measure vision models’
strength on multimodal applications.
IN1K VGGS ESC SUN-D NYU-D
DINO [6] 64.4 17.2 44.7 26.8 48.8
DeiT [70] 74.4† 9.6 25.0 25.2 48.0
Table 8. IMAGEBIND as an evaluation tool. We initialize (and
fix) the image encoder with different methods and align other
modalities. IMAGEBIND measures the impact of visual features
on multimodal tasks. † trained with IN1K supervision.
6. Discussion and Limitations
IMAGEBIND is a simple and practical way to train a joint
embedding space using only image alignment. Our method
leads to emergent alignment across all modalities which
can be measured using cross-modal retrieval and text-based
zero-shot tasks. We enable a rich set of compositional mul-
timodal tasks across different modalities, show a way to
evaluate pretrained vision models for non-vision tasks and
‘upgrade’ models like Detic and DALLE-2 to use using au-
dio. There are multiple ways to further improve IMAGE-
BIND. Our image alignment loss can be enriched by using
other alignment data, for instance other modalities paired
with text, or with each other (e.g. audio with IMU). Our
embeddings are trained without a specific downstream task,
and thus lag the performance of specialist models. More re-
search into adapting general purpose embeddings for each
task, including structured prediction tasks such as detection
will be beneficial. Finally, new benchmarks, e.g. our emer-
gent zero-shot task to measure emergent abilities of multi-
modal models, would help create exciting new applications.
Our model is a research prototype and cannot be readily
used for real world applications ( Appendix F).
Acknowledgements: Authors would like to thank Uriel
Singer, Adam Polyak and Naman Goyal for their help with
the DALLE-2 experiments, and the entire Meta AI team for
many helpful discussions.

-- 8 of 15 --

References
[1] Jean-Baptiste Alayrac, Jeff Donahue, Pauline Luc, Antoine
Miech, Iain Barr, Yana Hasson, Karel Lenc, Arthur Mensch,
Katie Millican, Malcolm Reynolds, et al. Flamingo: a vi-
sual language model for few-shot learning. arXiv preprint
arXiv:2204.14198, 2022. 1, 2
[2] Jean-Baptiste Alayrac, Adria Recasens, Rosalia Schneider,
Relja Arandjelovic, Jason Ramapuram, Jeffrey De Fauw, Lu-
cas Smaira, Sander Dieleman, and Andrew Zisserman. Self-
supervised multimodal versatile networks. NeurIPS, 2020.
2
[3] Relja Arandjelovic and Andrew Zisserman. Look, listen and
learn. In ICCV, 2017. 1, 2
[4] Roman Bachmann, David Mizrahi, Andrei Atanov, and Amir
Zamir. Multimae: Multi-modal multi-task masked autoen-
coders. arXiv preprint arXiv:2204.01678, 2022. 1, 6
[5] Max Bain, Arsha Nagrani, G¨ul Varol, and Andrew Zisser-
man. Frozen in time: A joint video and image encoder
for end-to-end retrieval. arXiv preprint arXiv:2104.00650,
2021. 5
[6] Mathilde Caron, Hugo Touvron, Ishan Misra, Herv´e J´egou,
Julien Mairal, Piotr Bojanowski, and Armand Joulin. Emerg-
ing properties in self-supervised vision transformers. In
ICCV, 2021. 8
[7] Jo˜ao Carreira and Andrew Zisserman. Quo vadis, action
recognition? A new model and the kinetics dataset. In CVPR,
2017. 3
[8] Honglie Chen, Weidi Xie, Andrea Vedaldi, and Andrew Zis-
serman. Vggsound: A large-scale audio-visual dataset. In
ICASSP, 2020. 4, 12
[9] Ke Chen, Xingjian Du, Bilei Zhu, Zejun Ma, Taylor Berg-
Kirkpatrick, and Shlomo Dubnov. Hts-at: A hierarchical
token-semantic audio transformer for sound classification
and detection. In ICASSP, 2022. 5
[10] Ting Chen, Simon Kornblith, Mohammad Norouzi, and Ge-
offrey Hinton. A simple framework for contrastive learning
of visual representations. In ICML, 2020. 7, 14
[11] Ekin D Cubuk, Barret Zoph, Jonathon Shlens, and Quoc V
Le. Randaugment: Practical automated data augmentation
with a reduced search space. In CVPR, 2020. 7
[12] Alexey Dosovitskiy, Lucas Beyer, Alexander Kolesnikov,
Dirk Weissenborn, Xiaohua Zhai, Thomas Unterthiner,
Mostafa Dehghani, Matthias Minderer, Georg Heigold, Syl-
vain Gelly, et al. An image is worth 16x16 words: Trans-
formers for image recognition at scale. In ICLR, 2021. 3
[13] Fartash Faghri, David J Fleet, Jamie Ryan Kiros, and Sanja
Fidler. Vse++: Improving visual-semantic embeddings with
hard negatives. arXiv preprint arXiv:1707.05612, 2017. 2
[14] Han Fang, Pengfei Xiong, Luhui Xu, and Yu Chen.
Clip2video: Mastering video-text retrieval via image clip.
arXiv preprint arXiv:2106.11097, 2021. 2
[15] Christoph Feichtenhofer, Haoqi Fan, Yanghao Li, and Kaim-
ing He. Masked autoencoders as spatiotemporal learners. In
NeurIPS, 2022. 13
[16] Frederic Font, Gerard Roma, and Xavier Serra. Freesound
technical demo. In ACM international conference on Multi-
media, 2013. 4, 12
[17] Andrea Frome, Greg S Corrado, Jon Shlens, Samy Bengio,
Jeff Dean, Marc’Aurelio Ranzato, and Tomas Mikolov. De-
vise: A deep visual-semantic embedding model. Advances
in neural information processing systems, 26, 2013. 2
[18] Jort F. Gemmeke, Daniel P. W. Ellis, Dylan Freedman, Aren
Jansen, Wade Lawrence, R. Channing Moore, Manoj Plakal,
and Marvin Ritter. Audio set: An ontology and human-
labeled dataset for audio events. In ICASSP, 2017. 4, 12
[19] Rohit Girdhar, Alaaeldin El-Nouby, Mannat Singh,
Kalyan Vasudev Alwala, Armand Joulin, and Ishan Misra.
Omnimae: Single model masked pretraining on images and
videos. arXiv preprint arXiv:2206.08356, 2022. 2, 3
[20] Rohit Girdhar, Mannat Singh, Nikhila Ravi, Laurens van der
Maaten, Armand Joulin, and Ishan Misra. Omnivore: A Sin-
gle Model for Many Visual Modalities. In CVPR, 2022. 2,
4, 5, 12
[21] Yuan Gong, Yu-An Chung, and James Glass. AST: Audio
Spectrogram Transformer. In Interspeech, 2021. 3, 4, 13
[22] Kristen Grauman, Andrew Westbury, Eugene Byrne,
Zachary Chavis, Antonino Furnari, Rohit Girdhar, Jackson
Hamburger, Hao Jiang, Miao Liu, Xingyu Liu, et al. Ego4d:
Around the world in 3,000 hours of egocentric video. In
CVPR, 2022. 4, 12
[23] Xiuye Gu, Tsung-Yi Lin, Weicheng Kuo, and Yin Cui.
Open-vocabulary object detection via vision and language
knowledge distillation. arXiv preprint arXiv:2104.13921,
2021. 2
[24] Saurabh Gupta, Pablo Arbelaez, and Jitendra Malik. Per-
ceptual organization and recognition of indoor scenes from
rgb-d images. In CVPR, 2013. 13
[25] Saurabh Gupta, Ross Girshick, Pablo Arbel´aez, and Jitendra
Malik. Learning rich features from rgb-d images for object
detection and segmentation. In ECCV, 2014. 13
[26] Andrey Guzhov, Federico Raue, J¨orn Hees, and Andreas
Dengel. Audioclip: Extending clip to image, text and au-
dio, 2021. 2, 3, 4, 5
[27] Raia Hadsell, Sumit Chopra, and Yann LeCun. Dimension-
ality reduction by learning an invariant mapping. In CVPR,
2006. 3
[28] Gao Huang, Yu Sun, Zhuang Liu, Daniel Sedra, and Kilian Q
Weinberger. Deep networks with stochastic depth. In ECCV,
2016. 14
[29] Gabriel Ilharco, Mitchell Wortsman, Ross Wightman, Cade
Gordon, Nicholas Carlini, Rohan Taori, Achal Dave,
Vaishaal Shankar, Hongseok Namkoong, John Miller, Han-
naneh Hajishirzi, Ali Farhadi, and Ludwig Schmidt. Open-
clip, 2021. 4, 5
[30] Chao Jia, Yinfei Yang, Ye Xia, Yi-Ting Chen, Zarana Parekh,
Hieu Pham, Quoc Le, Yun-Hsuan Sung, Zhen Li, and Tom
Duerig. Scaling up visual and vision-language representation
learning with noisy text supervision. In ICML, 2021. 1, 2
[31] Xinyu Jia, Chuang Zhu, Minzhen Li, Wenqi Tang, and Wenli
Zhou. Llvip: A visible-infrared paired dataset for low-light
vision. In ICCV, 2021. 4, 12, 13
[32] Melvin Johnson, Mike Schuster, Quoc V Le, Maxim Krikun,
Yonghui Wu, Zhifeng Chen, Nikhil Thorat, Fernanda Vi´egas,
Martin Wattenberg, Greg Corrado, et al. Google’s multilin-
gual neural machine translation system: Enabling zero-shot
translation. Transactions of the Association for Computa-
tional Linguistics, 5:339–351, 2017. 2
[33] Armand Joulin, Laurens van der Maaten, Allan Jabri, and

-- 9 of 15 --

Nicolas Vasilache. Learning visual features from large
weakly supervised data. In European Conference on Com-
puter Vision, pages 67–84. Springer, 2016. 2
[34] Will Kay, Joao Carreira, Karen Simonyan, Brian Zhang,
Chloe Hillier, Sudheendra Vijayanarasimhan, Fabio Viola,
Tim Green, Trevor Back, Paul Natsev, AMustafa Suleyman,
and Andrew Zisserman. The kinetics human action video
dataset. arXiv preprint arXiv:1705.06950, 2017. 4
[35] Evangelos Kazakos, Arsha Nagrani, Andrew Zisserman, and
Dima Damen. Slow-fast auditory streams for audio recogni-
tion. In ICASSP, 2021. 5
[36] Chris Dongjoo Kim, Byeongchang Kim, Hyunmin Lee, and
Gunhee Kim. Audiocaps: Generating captions for audios in
the wild. In NAACL, 2019. 4, 12
[37] Ryan Kiros, Ruslan Salakhutdinov, and Richard S Zemel.
Unifying visual-semantic embeddings with multimodal neu-
ral language models. arXiv preprint arXiv:1411.2539, 2014.
2
[38] Khaled Koutini, Jan Schl¨uter, Hamid Eghbal-zadeh, and Ger-
hard Widmer. Efficient training of audio transformers with
patchout. In Interspeech, 2022. 5
[39] Guillaume Lample, Alexis Conneau, Ludovic Denoyer,
and Marc’Aurelio Ranzato. Unsupervised machine trans-
lation using monolingual corpora only. arXiv preprint
arXiv:1711.00043, 2017. 2
[40] Boyi Li, Kilian Q Weinberger, Serge Belongie, Vladlen
Koltun, and Ren´e Ranftl. Language-driven semantic seg-
mentation. arXiv preprint arXiv:2201.03546, 2022. 2
[41] Valerii Likhosherstov, Anurag Arnab, Krzysztof Choroman-
ski, Mario Lucic, Yi Tay, Adrian Weller, and Mostafa De-
hghani. Polyvit: Co-training vision transformers on images,
videos and audio. arXiv preprint arXiv:2111.12993, 2021. 2
[42] Ziyi Lin, Shijie Geng, Renrui Zhang, Peng Gao, Gerard de
Melo, Xiaogang Wang, Jifeng Dai, Yu Qiao, and Hongsheng
Li. Frozen clip models are efficient video learners. In ECCV,
2022. 2
[43] Xingbin Liu, Jinghao Zhou, Tao Kong, Xianming Lin, and
Rongrong Ji. Exploring target representations for masked
autoencoders. arXiv preprint arXiv:2209.03917, 2022. 2
[44] Huaishao Luo, Lei Ji, Ming Zhong, Yang Chen, Wen Lei,
Nan Duan, and Tianrui Li. Clip4clip: An empirical study of
clip for end to end video clip retrieval. corr abs/2104.08860
(2021). arXiv preprint arXiv:2104.08860, 2021. 2
[45] Dhruv Mahajan, Ross Girshick, Vignesh Ramanathan,
Kaiming He, Manohar Paluri, Yixuan Li, Ashwin Bharambe,
and Laurens Van Der Maaten. Exploring the limits of weakly
supervised pretraining. In ECCV, 2018. 1
[46] Antoine Miech, Jean-Baptiste Alayrac, Lucas Smaira, Ivan
Laptev, Josef Sivic, and Andrew Zisserman. End-to-end
learning of visual representations from uncurated instruc-
tional videos. In CVPR, 2020. 2
[47] Antoine Miech, Dimitri Zhukov, Jean-Baptiste Alayrac,
Makarand Tapaswi, Ivan Laptev, and Josef Sivic.
Howto100m: Learning a text-video embedding by watching
hundred million narrated video clips. ICCV, 2019. 2
[48] Antoine Miech, Dimitri Zhukov, Jean-Baptiste Alayrac,
Makarand Tapaswi, Ivan Laptev, and Josef Sivic.
Howto100m: Learning a text-video embedding by watching
hundred million narrated video clips. In ICCV, 2019. 5
[49] Pedro Morgado, Nuno Vasconcelos, and Ishan Misra. Audio-
visual instance discrimination with cross-modal agreement.
In CVPR, 2021. 1, 2, 3, 5
[50] Arsha Nagrani, Paul Hongsuck Seo, Bryan Seybold, Anja
Hauth, Santiago Manen, Chen Sun, and Cordelia Schmid.
Learning audio-video modalities from image captions. In
ECCV, 2022. 2, 4, 5
[51] Arsha Nagrani, Shan Yang, Anurag Arnab, Aren Jansen,
Cordelia Schmid, and Chen Sun. Attention bottlenecks for
multimodal fusion. In NeurIPS, 2021. 5
[52] Andreea-Maria Oncescu, A Koepke, Joao F Henriques,
Zeynep Akata, and Samuel Albanie. Audio retrieval with
natural language queries. arXiv preprint arXiv:2105.02192,
2021. 5, 12
[53] Aaron van den Oord, Yazhe Li, and Oriol Vinyals. Rep-
resentation learning with contrastive predictive coding. In
NeurIPS, 2018. 3
[54] Andrew Owens and Alexei A Efros. Audio-visual scene
analysis with self-supervised multisensory features. In
ECCV, 2018. 1
[55] Mandela Patrick, Yuki M Asano, Ruth Fong, Jo˜ao F Hen-
riques, Geoffrey Zweig, and Andrea Vedaldi. Multi-modal
self-supervision from generalized data transformations. In
ICCV, 2021. 1
[56] Mandela Patrick, Po-Yao Huang, Yuki Asano, Florian
Metze, Alexander Hauptmann, Joao Henriques, and Andrea
Vedaldi. Support-set bottlenecks for video-text representa-
tion learning. arXiv preprint arXiv:2010.02824, 2020. 5
[57] Zhiliang Peng, Li Dong, Hangbo Bao, Qixiang Ye, and Furu
Wei. Beit v2: Masked image modeling with vector-quantized
visual tokenizers. arXiv preprint arXiv:2208.06366, 2022. 2
[58] Karol J Piczak. Esc: Dataset for environmental sound clas-
sification. In ACM MM, 2015. 4, 12
[59] Alec Radford, Jong Wook Kim, Chris Hallacy, Aditya
Ramesh, Gabriel Goh, Sandhini Agarwal, Girish Sastry,
Amanda Askell, Pamela Mishkin, Jack Clark, et al. Learn-
ing transferable visual models from natural language super-
vision. In ICML, 2021. 1, 2, 3, 4, 5, 7, 13, 14, 15
[60] Aditya Ramesh, Prafulla Dhariwal, Alex Nichol, Casey Chu,
and Mark Chen. Hierarchical text-conditional image gen-
eration with clip latents. arXiv preprint arXiv:2204.06125,
2022. 1, 6, 13
[61] Ren´e Ranftl, Katrin Lasinger, David Hafner, Konrad
Schindler, and Vladlen Koltun. Towards robust monocular
depth estimation: Mixing datasets for zero-shot cross-dataset
transfer. TPAMI, 2020. 13
[62] Olga Russakovsky, Jia Deng, Hao Su, Jonathan Krause, San-
jeev Satheesh, Sean Ma, Zhiheng Huang, Andrej Karpathy,
Aditya Khosla, Michael Bernstein, Alexander C. Berg, and
Li Fei-Fei. ImageNet Large Scale Visual Recognition Chal-
lenge. IJCV, 2015. 4
[63] Christoph Schuhmann, Richard Vencu, Romain Beaumont,
Robert Kaczmarczyk, Clayton Mullis, Aarush Katta, Theo
Coombes, Jenia Jitsev, and Aran Komatsuzaki. Laion-400m:
Open dataset of clip-filtered 400 million image-text pairs.
arXiv preprint arXiv:2111.02114, 2021. 1
[64] Nathan Silberman, Derek Hoiem, Pushmeet Kohli, and Rob
Fergus. Indoor segmentation and support inference from
rgbd images. In ECCV, 2012. 4, 12, 13

-- 10 of 15 --

[65] Mannat Singh, Laura Gustafson, Aaron Adcock, Vinicius
de Freitas Reis, Bugra Gedik, Raj Prateek Kosaraju, Dhruv
Mahajan, Ross Girshick, Piotr Doll´ar, and Laurens van der
Maaten. Revisiting weakly supervised pre-training of visual
perception models. In CVPR, 2022. 5
[66] Richard Socher, Andrej Karpathy, Quoc V Le, Christopher D
Manning, and Andrew Y Ng. Grounded compositional se-
mantics for finding and describing images with sentences.
Transactions of the Association for Computational Linguis-
tics, 2014. 2
[67] Shuran Song, Samuel P Lichtenberg, and Jianxiong Xiao.
Sun rgb-d: A rgb-d scene understanding benchmark suite. In
CVPR, 2015. 4, 12
[68] Yonglong Tian, Dilip Krishnan, and Phillip Isola. Con-
trastive multiview coding. arXiv preprint arXiv:1906.05849,
2019. 1, 2, 3, 7
[69] Zhan Tong, Yibing Song, Jue Wang, and Limin Wang.
Videomae: Masked autoencoders are data-efficient learners
for self-supervised video pre-training. In NeurIPS, 2022. 13
[70] Hugo Touvron, Matthieu Cord, Matthijs Douze, Francisco
Massa, Alexandre Sablayrolles, and Herv´e J´egou. Training
data-efficient image transformers & distillation through at-
tention. In ICML, 2021. 8
[71] Ashish Vaswani, Noam Shazeer, Niki Parmar, Jakob Uszko-
reit, Llion Jones, Aidan N Gomez, Lukasz Kaiser, and Illia
Polosukhin. Attention is all you need. In NeurIPS, 2017. 3
[72] Rui Wang, Dongdong Chen, Zuxuan Wu, Yinpeng Chen,
Xiyang Dai, Mengchen Liu, Yu-Gang Jiang, Luowei Zhou,
and Lu Yuan. BEVT: Bert pretraining of video transformers.
In CVPR, 2022. 2
[73] Yixuan Wei, Han Hu, Zhenda Xie, Zheng Zhang, Yue Cao,
Jianmin Bao, Dong Chen, and Baining Guo. Contrastive
learning rivals masked image modeling in fine-tuning via
feature distillation. arXiv preprint arXiv:2205.14141, 2022.
2
[74] Zhirong Wu, Yuanjun Xiong, Stella X Yu, and Dahua Lin.
Unsupervised feature learning via non-parametric instance
discrimination. In CVPR, 2018. 3
[75] Hu Xu, Juncheng Li, Alexei Baevski, Michael Auli, Woj-
ciech Galuba, Florian Metze, and Christoph Feichtenhofer.
Masked autoencoders that listen. In NeurIPS, 2022. 6
[76] Jun Xu, Tao Mei, Ting Yao, and Yong Rui. Msr-vtt: A large
video description dataset for bridging video and language. In
CVPR, 2016. 4
[77] Hongwei Xue, Yuchong Sun, Bei Liu, Jianlong Fu, Ruihua
Song, Houqiang Li, and Jiebo Luo. Clip-vip: Adapting pre-
trained image-text model to video-language representation
alignment. arXiv preprint arXiv:2209.06430, 2022. 2, 5
[78] Shen Yan, Xuehan Xiong, Anurag Arnab, Zhichao Lu, Mi
Zhang, Chen Sun, and Cordelia Schmid. Multiview trans-
formers for video recognition. In CVPR, 2022. 5
[79] Kim Youwang, Kim Ji-Yeon, and Tae-Hyun Oh. Clip-actor:
Text-driven recommendation and stylization for animating
human meshes. In ECCV, 2022. 2
[80] Jiahui Yu, Zirui Wang, Vijay Vasudevan, Legg Yeung, Mo-
jtaba Seyedhosseini, and Yonghui Wu. Coca: Contrastive
captioners are image-text foundation models. arXiv preprint
arXiv:2205.01917, 2022. 1, 2, 5
[81] Lu Yuan, Dongdong Chen, Yi-Ling Chen, Noel Codella,
Xiyang Dai, Jianfeng Gao, Houdong Hu, Xuedong Huang,
Boxin Li, Chunyuan Li, et al. Florence: A new
foundation model for computer vision. arXiv preprint
arXiv:2111.11432, 2021. 1, 2
[82] Xiaohua Zhai, Xiao Wang, Basil Mustafa, Andreas Steiner,
Daniel Keysers, Alexander Kolesnikov, and Lucas Beyer.
Lit: Zero-shot transfer with locked-image text tuning. In
CVPR, 2022. 2
[83] Renrui Zhang, Ziyu Guo, Wei Zhang, Kunchang Li, Xu-
peng Miao, Bin Cui, Yu Qiao, Peng Gao, and Hongsheng
Li. Pointclip: Point cloud understanding by clip. In CVPR,
2022. 2, 3
[84] Zhun Zhong, Liang Zheng, Guoliang Kang, Shaozi Li, and
Yi Yang. Random erasing data augmentation. In AAAI, 2020.
7
[85] Bolei Zhou, Agata Lapedriza, Jianxiong Xiao, Antonio Tor-
ralba, and Aude Oliva. Learning deep features for scene
recognition using places database. In NeurIPS, 2014. 4
[86] Xingyi Zhou, Rohit Girdhar, Armand Joulin, Philipp
Kr¨ahenb¨uhl, and Ishan Misra. Detecting twenty-thousand
classes using image-level supervision. In ECCV, 2022. 2, 6,
13

-- 11 of 15 --

A. Datasets and Metrics
Audioset (AS) [18]. This dataset is used for both training
and evaluation. It contains 10s videos from YouTube anno-
tated into 527 classes. It consists of 3 pre-defined splits, the
balanced split with about 20K videos, test split with 18K
videos, and an unbalanced training split with about 2M vi-
does. For training, we use the 2M unbalanced set without
any labels, and only use it for audio-video matching. For
zero-shot evaluation in Table 2, we use the test set and
compute logits for each class using the textual class names
along with the templates as described later in Appendix B.3.
The metric used is top-1 accuracy.
ESC-50 (ESC) [58]. We use this dataset for evaluating the
learned representations in a zero-shot manner. The task here
is “Environmental Sound Classification” (ESC). It consists
of 2000 5s audio clips classified into 50 classes. It has pre-
defined 5 fold evaluation, each consisting of 400 test audio
clips. In this work, we compute 0-shot predictions on the
evaluation set for each fold and report the 5-fold average
performance. For ablations we use only the first fold for
computational ease. The metric used is top-1 accuracy.
Clotho (Clotho) [16]. This is a dataset of audio from the
Freesound platform with textual descriptions. It consists of
a dev and test set of 2893 and 1045 audio clips respectively,
with each clip associated with 5 descriptions. We consider
the text→audio retrieval task, and consider each of the 5 as-
sociated captions as a separate test query and retrieve from
the set of audio clips. The metric used is recall@K, where
a given test query is assumed to be correctly solved if the
ground truth audio is retrieved within the top-K retrieved
audio clips.
AudioCaps (AudioCaps) [36]. This is a dataset of audio-
visual clips from YouTube accompanied by textual descrip-
tions. It consists of clips from the Audioset dataset as de-
scribed earlier. We use the splits as provided in [52],1 which
removes clips that overlap with the VGGSound dataset. We
end up with 48198 training, 418 validation and 796 test
clips. We only use the test set for zero-shot evaluation of
our model. The task is text→audio retrieval, and evaluation
is performed using recall@K.
VGGSound (VGGS) [8]. This dataset contains about 200K
video clips of 10s length, annotated with 309 sound classes
consisting of human actions, sound-emitting objects and
human-object interactions. We only use the audio from the
test set (with 14073 clips) for 0-shot classification. The
evaluation is done using the top-1 accuracy metric.
SUN RGB-D (SUN). We use the registered RGB and Depth
maps provided in the SUN RGB-D [67] dataset train set
(∼5K pairs) for training our model. We follow [20] to post
process the depth maps in two steps - 1) we use in-filled
1https : / / www . robots . ox . ac . uk / ˜vgg / research / audio -
retrieval/resources/benchmark- files/AudioCaps_retrieval_
dataset.tar.gz
depth values and 2) convert them to disparity for scale nor-
malization. This dataset is only used in training, so we do
not use any metadata or class labels.
SUN Depth-only (SUN-D). We use only the ∼5K depth
maps from the val split of the SUN RGB-D [67] dataset
and denote them as SUN Depth-only. This dataset is only
used for evaluation and we do not use the RGB images. We
process the depth maps similar to SUN RGB-D (in-filled
depth, converted to disparity). We use the 19 scene classes
in the dataset and use their class names for constructing the
zero-shot classification templates.
NYU-v2 Depth-only (NYU-D). We use the 794 val set
depth maps from the NYU-v2 Depth-only [64] dataset
for evaluation only. We post-process the depth similar to
SUN Depth-only. We use the 10 scene class names in the
dataset. The 10th scene class, called ‘other’, correspond to
18 different semantic classes – [’basement’, ’cafe’,
’computer lab’, ’conference room’, ’dinette’,
’exercise room’, ’foyer’, ’furniture store’,
’home storage’, ’indoor balcony’, ’laundry
room’, ’office kitchen’, ’playroom’, ’printer
room’, ’reception room’, ’student lounge’,
’study’, ’study room’]. For zero-shot evaluation,
we compute the cosine similarity of the 10th class as the
maximum cosine similarity among these 18 classnames.
LLVIP (LLVIP). The LLVIP dataset [31] consists of RGB
image and Thermal (infrared low-light) image pairs. The
dataset was collected in an outdoor setting using fixed cam-
eras observing street scenes and contains RGB images taken
in a low-light paired with infrared images (8∼14um fre-
quency). The RGB thermal pairs are registered in the
dataset release. For training, we use the train set with
12025 RGB image and thermal pairs. For evaluation,
we use the val set with 3463 pairs of RGB and ther-
mal images. Since the original dataset is designed for
detection, we post process it for a binary classification
task. We crop out pedestrian bounding boxes and ran-
dom bounding boxes (same aspect ratio and size as pedes-
trian) to create a balanced set of 15809 total boxes (7931
‘person’ boxes). For zero-shot classification, we use the
following class names for the ‘person’ class - [’per-
son’, ’man’, ’woman’, ’people’], and [’street’,
’road’, ’car’, ’light’, ’tree’] for the background
class.
Ego4D (Ego4D) [22]. For the Ego4D dataset, we consider
the task of scenario classification. There are 108 unique sce-
narios present in the 9,645 videos of the Ego4D dataset. We
filter out all videos annotated with more than one scenario
which yields 7,485 videos with a single scenario assigned.
For each video, We select all time-stamps that contains a
synchronized IMU signal as well as aligned narrations. We
sample 5 second clips around each time-stamp. The dataset
is split randomly such that we have 510,142 clips for train-

-- 12 of 15 --

ing, and 68,865 clips for testing. During training we only
use the video frames and their corresponding IMU signal.
We use the test split to measure zero-shot scenario classi-
fication performance, where each clip of IMU signal is as-
signed the video-level scenario label as its ground-truth.
A.1. Data Representations
We use the standard RGB and RGBT representations
for images and videos. For videos, we use 2-frame clips,
inspired from recent work on ViT-style video architec-
tures [15, 69], where a video patch is 2×16×16 (T×H×W ).
We inflate the visual encoder’s weights to work with spa-
tiotemporal patches and and at inference time we aggregate
features over multiple 2-frame clips. Hence, we can use
models trained on image-text data directly on videos.
We used a single-channel image for the thermal data
since it is the natural form in which current infrared thermal
sensors return data [31]. For single-view depth, we ex-
perimented with different encodings – absolute depth [64]
as returned by sensors like the Kinect, inverse depth [61],
disparity [61], and HHA [24, 25]. Overall, we found that
disparity representation (which is a single-channel image)
worked the best. For audio we use the raw waveform pro-
cessed into mel-spectrograms [21], as described in the main
text. For IMU we use a 6 × T tensor to represent the se-
quence of IMU sensor readings over time.
B. Evaluation details
We now describe the evaluation setups used in this work.
B.1. Inference implementation details
Audio/Video: For both these temporal modalities (whether
operated upon together during pre-training or separately
during inference), we sample fixed length clips to operate
on. During training, we randomly sample a clip, typically
2s in length. At inference time, we uniformly sample multi-
ple clips to cover the full length of the input sample. For in-
stance, for 5s ESC videos, we would sample ⌈ 5
2 ⌉ = 3 clips.
For video clips, we sample a fixed number of frames from
each clip. For audio, we process each raw audio waveform
by sampling it at 16KHz followed by extracting a log mel
spectrogram with 128 frequency bins using a 25ms Ham-
ming window with hop length of 10ms. Hence, for a t sec-
ond audio we get a 128 ×100t dimensional input.
IMU: For IMU, we sample fixed length clips of 5 seconds,
centered around time-stamps that are aligned with narra-
tions. For each clip, we get a 6×2000 dimensional input and
we measure the zero-shot performance for scenario classifi-
cation using each clip as an independent testing sample.
B.2. Few-shot evaluation details
For the few-shot results in Figures 3 using the ESC and
SUN datasets, we sampled k training samples per class,
where k ∈ {1, 2, 4, 8}. We fix the k samples such that
our model and the baselines use exactly the same samples
during training. For all few-shot evaluations, including the
baselines, we freeze the encoder parameters and only train
a linear classifier.
Audio: For audio few-shot training with ESC, our model
and the baselines are trained using AdamW with a learning
rate of 1.6 × 10−3 and weight decay of 0.05 for 50 epochs.
Depth: For depth few-shot training with SUN, our model
and the baselines are trained using AdamW with a learning
rate of 10−2 and no weight decay for 60 epochs.
B.3. Zero-shot evaluation details
Query Templates. For all evaluations, we use the default
set of templates from CLIP [59].2 Note that we use the same
templates for non visual modalities like audio and depth as
well since we only use semantic/textual supervision associ-
ated with images.
B.4. Qualitative evaluation details
Cross-modal nearest neighbors. We perform the re-
trieval on the embedding feature after temperature scaling.
The nearest neighbors are computed using cosine distance.
In Figure 1, we show retrievals for audio from ESC, image
retrievals from IN1K and COCO, depth from SUN-D, and
text from AudioCaps.
Embedding arithmetic. For arithmetic, we again use the
embedding features after temperature scaling. We ℓ2 nor-
malize the features and sum the embeddings after scaling
them by 0.5. We use the combined feature to perform near-
est neighbor retrieval using cosine distance, as described
above. In Figure 1, we show combination of images and
audio from IN1K and ESC, and show retrievals from IN1K.
Audio→Image Generation. For generating images form
audio clips, we rely on an in-house reproduced implemen-
tation of DALLE-2 [60]. In DALLE-2, to produce images
from text prompts, the image generation model relies on
text embeddings produced by the pre-trained CLIP-L/14
text encoder. Since IMAGEBIND naturally aligns CLIP’s-
embedding space to that of other modalities proposed in the
paper, we can upgrade the DALLE-2 model to generate im-
ages by prompting it with these new unseen modalities. We
achieve zero-shot audio to image generation with DALLE-2
by simply using the temperature-scaled audio embeddings
generated by IMAGEBIND’s audio encoder as a proxy for
the CLIP’s text embeddings in the DALLE-2’s image gen-
eration model.
Detecting objects using audio. We extract all audio de-
scriptors from the validation set of ESC using an IMAGE-
BIND ViT-B/32 encoder, yielding 400 descriptors in total.
We use an off-the-shelf CLIP-based Detic [86] model and
2https : / / github . com / openai / CLIP / blob / main / notebooks /
Prompt_Engineering_for_ImageNet.ipynb

-- 13 of 15 --

use the audio descriptors as the classifier for Detic in place
of CLIP text-based ‘class’ embeddings. We use a score
threshold of 0.9 for the qualitative results in Figure 5.
C. Pretraining details
C.1. Best setup
In Table 9 we detail the hyperparameters used to pre-
train each of the models reported in Table 4. Our experi-
ments were done on 32GB V100 or 40GB A100 GPUs.
Config 	AS SUN LLVIP Ego4D
Vision encoder 	ViT-Huge
embedding dim. 	768 384 	768 512
number of heads 	12 	8 	12 	8
number of layers 	12 12 	12 	6
Optimizer 	AdamW
Optimizer Momentum 	β1 = 0.9, β2 = 0.95
Peak learning rate 	1.6e-3 1.6e-3 5e-4 5e-4
Weight decay 	0.2 0.2 	0.05 0.5
Batch size 	2048 512 	512 512
Gradient clipping 	1.0 1.0 	5.0 1.0
Warmup epochs 	2
Sample replication 	1.25 50 	25 1.0
Total epochs 	64 64 	64 	8
Stoch. Depth [28] 	0.1 0.0 	0.0 0.7
Temperature 	0.05 0.2 	0.1 0.2
Augmentations:
RandomResizedCrop
size 	224px
interpolation 	Bilinear Bilinear
RandomHorizontalFlip 	p = 0.5 p = 0.5
RandomErase 	p = 0.25 p = 0.25
RandAugment 	9/0.5 9/0.5
Color Jitter 	0.4 	0.4
Frequency masking 	12
Table 9. Pretraining hyperparameters
Contrastive loss batch size vs. modalities. While con-
trastive losses do require larger batch size, this requirement
didn’t increase with the number of modalities. As noted
in Appendix B, our experiments (Table 2) sample a mini-
batch of one pair of modalities at a time: batch size of 2K
for (video, audio), and 512 for (image, depth), (image, ther-
mal), and (video, IMU). These batch sizes are smaller than
the >32K batch sizes used in prior work [10, 59].
Combining modalities. In Table 4, we show results with
combining the audio and video modalities. We combine
them by extracting embeddings from both modalities per
sample and computing a linear combinations of those em-
beddings. We used a weight of 0.95 for video and 0.05 for
audio for this combination, which was found to perform the
best.
Text query: ”Cooking a meal”
Text query: ”A person doing gardening work outdoors”
Figure 7. IMU retrievals. Given a text query, we show some
IMU retrievals and corresponding video frames.
C.2. Ablation setup
The following setup was used for our evaluations in § 5.
Different from the best setup, all ablation experiments uses
ViT-Base both for the vision and the modality-specific en-
coders. The models are trained for 16 epochs, unless men-
tioned otherwise.
For Table 5b, the differences between the linear and MLP
heads are detailed below: The MLP head did not improve
performance in our experiments.
Linear Linear(in dim, out dim)
MLP Linear(in dim, in dim), GELU, Linear(in dim, out dim)
D. Additional Results
Qualitative results. We show additional results (along with
audio) in the accompanying video.
Practical applications of disparate modalities. In gen-
eral, a shared embedding space enables a variety of differ-
ent cross-modal search and retrieval applications. e.g., since
IMU sensors are ubiquitous (in phones, AR/VR headsets,
health trackers), IMAGEBIND can allow a user to search
an IMU database using text queries (without training with
IMU-text pairs). IMU-based text search has applications
in healthcare/activity search. For instance, in Figure 7 we
show examples of IMU (and accompanying video) retrieval
given textual search query. The retrieved IMU sample,
shown as 3-channel Accelerometer (Acc) and Gyroscope
(Gyro) recording, matches the text query.

-- 14 of 15 --

E. Additional Ablations
Design choices in losses. Since the modality-specific en-
coders are trained to align with a frozen image encoder, we
tried using a ℓ2 regression objective. For ZS SUN top-1
accuracy, we observed that regression led to good perfor-
mance as the sole objective (25.17%) or jointly with con-
trastive (29.04%). However, it did not improve over using
only the contrastive objective (31.74%).
F. Ethical considerations
IMAGEBIND learns a joint embedding for multiple
modalities. Such an embedding is intended to associate se-
mantically related concepts from different modalities. How-
ever, such an embedding may also create unintentional as-
sociations. Thus, joint embedding models, including IM-
AGEBIND must be studied carefully with a lens towards
measuring such associations, and their implications. IM-
AGEBIND leverages the image-text embeddings learned by
a pretrained model on large web-based data which has bi-
ases as documented in different studies [59]. For learning
joint embeddings for other modalities such as audio, ther-
mal, depth, and IMU we leverage datasets mentioned in Ap-
pendix A. These joint embeddings are thus limited to the
concepts present in the datasets. For example, the thermal
datasets we used are limited to outdoor street scenes, while
the depth datasets are limited to indoor scenes.

-- 15 of 15 --

