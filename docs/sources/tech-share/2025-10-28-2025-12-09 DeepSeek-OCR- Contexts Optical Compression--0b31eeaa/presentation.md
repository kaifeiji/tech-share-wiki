# 2025-12-09 DeepSeek-OCR: Contexts Optical Compression - Presentation Text

- Message ID: reply-chain-summary-1761621465987
- Author: Juanjuan Li
- Posted: 2025-10-28T03:17:45.987Z
- Source files: 1

## SharePoint: 20251209_JuanjuanLi_DeepSeek-OCRContexts-Optical-Compression.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/20251209_JuanjuanLi_DeepSeek-OCRContexts-Optical-Compression.pptx?d=w8602f7cc751148a4aa41e7f4560afa91&csf=1&web=1&e=ESpK1q&isSPOFile=1&xsdata=MDV8MDJ8fDJlMDc4ZWEwZWEwYzQ2OTc3MzVmMDhkZTM2ZGM1NWE2fGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzkwMDg1MTcwOTA4NzQ3MTd8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKRFFTSTZJbFJsWVcxelgwRlVVRk5sY25acFkyVmZVMUJQVEU5R0lpd2lWaUk2SWpBdU1DNHdNREF3SWl3aVVDSTZJbGRwYmpNeUlpd2lRVTRpT2lKUGRHaGxjaUlzSWxkVUlqb3hNWDA9fDF8TDNSbFlXMXpMekU1T21RME9EVTFaRFExTURFMFpqUmtaRGxpTURVNE1Ea3hNV1V3Tm1JeE1USmpRSFJvY21WaFpDNXphM2x3WlM5amFHRnVibVZzY3k4eE9Ub3hObU5qT0dReU1qZGtOek0wTkRVM09URXlOV0kyTVRFM1ltUmhNV0kyWlVCMGFISmxZV1F1YzJ0NWNHVXZiV1Z6YzJGblpYTXZNVGMyTVRZeU1UUTJOVGs0Tnc9PXw4ZDllZmFkOGEyNTA0MjM3MjZkYTA4ZGUzNmRjNTVhNnw5MjQ2NjYwZDg2NTQ0MzdhYjdhOTIzYmEyYTQzOGY4OQ%3D%3D&sdata=dFVjNWo1Wi82ZktUdzRocHNQSm1VZlZnaW1ScW1WNTBFMlRNcmdUekFKUT0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\20251209_JuanjuanLi_DeepSeek-OCRContexts-Optical-Compression.pdf

DeepSeek-OCR:
Contexts Optical Compression
Open source at github.com/deepseek-ai/DeepSeek-OCR
Juanjuan Li - 2025-12-09

-- 1 of 25 --

Introduction
• An open-source multimodal OCR model from DeepSeek-AI.
• Pioneers optical compression of text information using visual input.
• Achieves higher efficiency by capturing rich document details with significantly fewer tokens than traditional digital text.
• Integrates visual understanding with large language models.
• Provides powerful tools for advanced document analysis, OCR tasks, and visual-text reasoning.

-- 2 of 25 --

Problem Solution
• Large Language Models (LLMs) face significant computational
challenges.
• Processing long textual content leads to quadratic scaling with
sequence length.
• This results in high resource demands and slower processing.
• Leverage visual modality as an efficient compression medium.
• A single image can represent rich document text information.
• Substantially fewer tokens are required, improving efficiency.

-- 3 of 25 --

Current Limitations & Research Gap
Existing VLM Encoder Challenges:
• Dual-Tower (Vary): Complex deployment
• Tile-Based (InternVL2.0): Excessive tokens
• Adaptive (Qwen2-VL): Memory overflow
OCR Evolution: Traditional pipeline → End-to-end frameworks
Key Models: Nougat, GOT-OCR2.0, Qwen-VL, InternVL series
Critical Research Question: How many vision tokens for 1000
words?
DeepSeek-OCR Goal: Explore 10-20× compression feasibility

-- 4 of 25 --

Methodology: DeepSeek-OCR Architecture
DeepEncoder (~380M)
80M SAM-base + 300M CLIP-large connected in series.
Extracts image features and tokenizes visual representations.
Decoder (3B MoE)
DeepSeek-3B-MoE with 570M activated parameters.
Generates required results from image tokens and prompts.

-- 5 of 25 --

DeepEncoder Design Requirements
To explore contexts optical compression feasibility, need a vision encoder with specific features:
High Resolution Processing
Capable of handling high-resolution inputs effectively
Low Activation
Maintains low activation memory at high resolutions
Few Vision Tokens
Produces minimal number of vision tokens
Multiple Resolutions
Supports various resolution inputs
Moderate Parameters
Maintains reasonable parameter count
Current open-source encoders cannot fully satisfy all conditions.

-- 6 of 25 --

DeepEncoder Architecture Details
Example Flow
1024×1024 image 4096 patch tokens
(1024/16 × 1024/16, 16 is
patch size)
Window attention
80M, acceptable
activation
Compression to 256
(4096/16) tokens
Global attention
Result: Controllable activation memory

-- 7 of 25 --

Native vs Dynamic Resolution

-- 8 of 25 --

The MoE Decoder
The decoder reconstructs the original text representation from the compressed latent
vision tokens of DeepEncoder as:
DeepSeekMoE Architecture
3B model with 570M activated parameters during inference
Expert Routing
Activates 6 of 64 routed experts plus 2 shared experts
Optimal Balance
Expressive capability of 3B model with inference efficiency of 500M model

-- 9 of 25 --

Data Engine Overview
OCR 1.0 Data
Traditional OCR tasks: scene
images and document OCR
OCR 2.0 Data
Parsing complex artificial
images: charts, chemical
formulas, geometry
General Vision
General image understanding
capabilities
Text-Only
Preserving language
capabilities

-- 10 of 25 --

Training Pipelines
Stage 1: Train DeepEncoder
Use compact language model with next token prediction.
All OCR 1.0/2.0 data + 100M LAION samples. 2 epochs,
batch size 1280, AdamW optimizer, learning rate 5e-5,
sequence length 4096.
Stage 2: Train DeepSeek-OCR
Pipeline parallelism (PP=4) on HAI-LLM platform. 20
nodes (8 A100-40G each), DP=40, global batch size 640.
AdamW optimizer, learning rate 3e-5. Speed: 90B
tokens/day (text-only), 70B tokens/day (multimodal).
Gundam-master mode obtained via continued training on pre-trained model with 6M sampled data.

-- 11 of 25 --

Evaluation: Vision-Text Compression Study
97%
High Precision Zone
Decoding precision within 10×
compression ratio
60%
Extended Range
Precision maintained at nearly 20×
compression
10×
Lossless Threshold
Nearly lossless contexts compression
achievable
These results indicate that optical contexts compression is a very promising and worthwhile research direction. This
approach brings no overhead as it leverages existing VLM infrastructure.

-- 12 of 25 --

Compression on Fox benchmark

-- 13 of 25 --

Evaluation: OCR Practical Performance
DeepSeek-OCR demonstrates strong practical capabilities for LLM/VLM pretraining data construction.
100
Tokens to Beat GOT-OCR2.0
Surpasses GOT-OCR2.0 (256 tokens) with just
100 vision tokens
400
State-of-the-Art Performance
Achieves on-par performance with leading
models (285 valid tokens at 1280×1280)
800
Outperforms MinerU2.0
Beats MinerU2.0 (7000+ tokens) using fewer
than 800 tokens in Gundam mode

-- 14 of 25 --

Performance on Omnidocbench

-- 15 of 25 --

OCR Practical Performance
Different document types require varying token counts for optimal performance:
Low Token Needs
• Slides: 64 tokens sufficient
• Books: 100 tokens achieves good
results
• Reports: 100 tokens effective
Medium Token Needs
• Textbooks: 256-400 tokens
• Academic Papers: 256-400
tokens
• Financial Reports: 400+ tokens
High Token Needs
• Newspapers: Gundam or Gundam-
master mode required
• Reason: 4-5,000 text tokens far
exceed 10× compression of other
modes

-- 16 of 25 --

Qualitative Study - Deep Parsing
DeepSeek-OCR goes beyond simple text extraction, integrating advanced capabilities for comprehensive document understanding and structural analysis.
DeepSeek-OCR uniquely combines sophisticated layout comprehension with powerful OCR 2.0 capabilities, facilitating granular, secondary model calls for unprecedented image parsing depth within documents.

-- 17 of 25 --

Financial research report
n the field of financial research reports, the deep parsing mode of DeepSeek-OCR can be used to obtain structured results
of charts within documents. Charts are a crucial form of data representation in finance and scientific fields, and the chart
structured extraction is an indispensable capability for future OCR models.

-- 18 of 25 --

Prompt：<image>\n<|grounding|>Convert the document to markdown.

-- 19 of 25 --

Multilingual Recognition
DeepSeek-OCR handles nearly 100 languages for PDF documents. Minority language documents support both layout and
non-layout outputs through different prompts.

-- 20 of 25 --

Memory Forgetting Mechanism
Contexts optical compression can simulate human memory decay by rendering historical text onto images for initial
compression, then progressively resizing older images to achieve multi-level compression where token counts decrease and
text becomes increasingly blurred.

-- 21 of 25 --

PaddleOCR is an industry-leading, production-ready OCR and document AI engine developed by Baidu PaddlePaddle team,
offering end-to-end solutions from text extraction to intelligent document understanding.

-- 22 of 25 --

DeepSeek-OCR vs PaddleOCR Comparison
Although both are OCR technologies, they have significantly different focuses and application scenarios
DeepSeek-OCR
• Core Positioning: Vision-text compression research
• Technical Features: 10-20x compression ratio,
converting images to minimal vision tokens
• Main Applications: LLM/VLM pretraining data
construction, long-text compression
• Model Scale: 3B parameters (570M activated)
• Advantage Scenarios: Academic research, large model
training, memory optimization
PaddleOCR
• Core Positioning: Production-grade OCR toolchain
• Technical Features: End-to-end document processing,
high-precision text recognition
• Main Applications: Real business scenarios for
document recognition and parsing
• Model Scale: Lightweight (2M parameters PP-OCRv5)
• Advantage Scenarios: Industrial deployment, real-time
recognition, multilingual support
DeepSeek-OCR focuses on research innovation and data compression, while PaddleOCR focuses on industrial applications
and production deployment

-- 23 of 25 --

Use Cases and Selection Guide
Choose DeepSeek-OCR for:
• Building large-scale LLM/VLM training
datasets
• Requiring extreme text compression
ratio (10-20x)
• Researching vision-language model
compression mechanisms
• Memory optimization for ultra-long
documents
• Academic research and algorithm
innovation
Choose PaddleOCR for:
• Production environment document
recognition needs
• Requiring fast deployment and high
stability
• Multilingual document processing
(supports 109 languages)
• Complex document parsing (tables,
formulas, seals)
• Mobile and edge device deployment
• Requiring complete training and
deployment toolchain
Complementary, Not Competitive
DeepSeek-OCR drives research frontiers, PaddleOCR serves practical applications

-- 24 of 25 --

Conclusion & Future Directions
DeepSeek-OCR preliminarily validates the feasibility of contexts optical compression, demonstrating that models can
effectively decode text tokens exceeding 10× from a small number of vision tokens.
Research Impact
Promising direction for VLM and
LLM development
Practical Value
Large-scale pretraining data
production capability
Future Work
Digital-optical text interleaved
pretraining and needle-in-haystack
testing

-- 25 of 25 --

