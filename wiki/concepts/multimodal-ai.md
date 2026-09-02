# 多模态生成、感知与交互模型

> Compiled from Tech Share source notes. Follow the linked evidence when applying this material.

## What This Topic Covers

Models that understand or generate across text, images, audio, video, sign language, and screen interfaces, including modality alignment and UI perception.

## Key Ideas

任意模态系统可拆为输入编码、语言模型理解或决策、以及图像、音频和视频解码；跨模态对齐是这些部件协作的前提。[NExT-GPT](../../raw/ingested/tech-share/2023-09-18-2023-10-24%20NExT-GPT-%20Any-to-Any%20Multimodal%20LLM--2a98d47e/presentation.md)

## Sources

- [2023-10-24 NExT-GPT: Any-to-Any Multimodal LLM](../../raw/ingested/tech-share/2023-09-18-2023-10-24%20NExT-GPT-%20Any-to-Any%20Multimodal%20LLM--2a98d47e/message.md) - Covers encoding, LLM reasoning, generation, ImageBind alignment, and any-to-any inputs and outputs; extracted materials are available.
- [2023-07-04 Introduction to Text to Video](../../raw/ingested/tech-share/2023-06-08-2023-07-04%20Introduction%20to%20Text%20to%20Video--a75a1940/message.md) - Compares GAN, Transformer, and diffusion approaches to video generation; extracted materials are available.
- [2024-04-23 Sora](../../raw/ingested/tech-share/2024-02-25-2024-04-23%20Sora--bc5aa730/message.md) - Provides a text-to-video model case; extracted materials are available.
- [2024-12-10 How AI understands screen UI.](../../raw/ingested/tech-share/2024-11-07-2024-12-10%20How%20AI%20understands%20screen%20UI--6d56ad1a/message.md) - Links visual UI perception to computer-use systems; extracted materials are available.
- [2025-04-01 Sign Language Production with Large Language Models](../../raw/ingested/tech-share/2025-02-25-2025-04-01%20Sign%20Language%20Production%20with%20Large%20Language%20Models--653bffc1/message.md) - Covers an accessibility-focused multimodal architecture, training, and evaluation case.

## Patterns And Practices

- 优先用适配器连接既有编码器、语言模型和解码器，而不是从头训练整套系统；分别验收视频延展、补帧和编辑能力。[NExT-GPT](../../raw/ingested/tech-share/2023-09-18-2023-10-24%20NExT-GPT-%20Any-to-Any%20Multimodal%20LLM--2a98d47e/presentation.md) [Sora](../../raw/ingested/tech-share/2024-02-25-2024-04-23%20Sora--bc5aa730/presentation.md)

## Notable Examples

- UI 感知需区分整图语义和元素级定位；高分辨率界面可结合全图、自适应分块、控件边界和文本信息。[How AI understands screen UI](../../raw/ingested/tech-share/2024-11-07-2024-12-10%20How%20AI%20understands%20screen%20UI--6d56ad1a/presentation.md)

## Caveats

- Boundary: Generative UI architecture and design review, which belong in `generative-ai-ux`; conventional computer-vision shares without LLM or generative-model relevance.
- Sources vary in depth and material availability; retain the linked evidence when applying topic conclusions.
- 2025-04-01 Sign Language Production with Large Language Models has message-only evidence.

## Source Index

| Source | Date | Presenter | Material | Notes |
| --- | --- | --- | --- | --- |
| [message](../../raw/ingested/tech-share/2023-09-18-2023-10-24%20NExT-GPT-%20Any-to-Any%20Multimodal%20LLM--2a98d47e/message.md) | 2023-09-18 | Wanbing Yang | [presentation](../../raw/ingested/tech-share/2023-09-18-2023-10-24%20NExT-GPT-%20Any-to-Any%20Multimodal%20LLM--2a98d47e/presentation.md) | Covers encoding, LLM reasoning, generation, ImageBind alignment, and any-to-any inputs and outputs; extracted materials are available. |
| [message](../../raw/ingested/tech-share/2023-06-08-2023-07-04%20Introduction%20to%20Text%20to%20Video--a75a1940/message.md) | 2023-06-08 | Shengtao Ding | [presentation](../../raw/ingested/tech-share/2023-06-08-2023-07-04%20Introduction%20to%20Text%20to%20Video--a75a1940/presentation.md) | Compares GAN, Transformer, and diffusion approaches to video generation; extracted materials are available. |
| [message](../../raw/ingested/tech-share/2024-02-25-2024-04-23%20Sora--bc5aa730/message.md) | 2024-02-25 | Yawei Wang | [presentation](../../raw/ingested/tech-share/2024-02-25-2024-04-23%20Sora--bc5aa730/presentation.md) | Provides a text-to-video model case; extracted materials are available. |
| [message](../../raw/ingested/tech-share/2024-11-07-2024-12-10%20How%20AI%20understands%20screen%20UI--6d56ad1a/message.md) | 2024-11-07 | Nan Zhang | [presentation](../../raw/ingested/tech-share/2024-11-07-2024-12-10%20How%20AI%20understands%20screen%20UI--6d56ad1a/presentation.md) | Links visual UI perception to computer-use systems; extracted materials are available. |
| [message](../../raw/ingested/tech-share/2025-02-25-2025-04-01%20Sign%20Language%20Production%20with%20Large%20Language%20Models--653bffc1/message.md) | 2025-02-25 | Wei Ying | Message only | Covers an accessibility-focused multimodal architecture, training, and evaluation case. |

