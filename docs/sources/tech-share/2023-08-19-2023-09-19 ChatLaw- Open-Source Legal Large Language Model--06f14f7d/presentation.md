# 2023-09-19 ChatLaw: Open-Source Legal Large Language Model - Presentation Text

- Message ID: reply-chain-summary-1692416383187
- Author: Suming Sun
- Posted: 2023-08-19T03:39:43.187Z
- Source files: 1

## SharePoint: ChatLaw.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/09-19-2023%20ChatLaw%20-%20Suming%20Sun/ChatLaw.pptx?d=wb0a7f16e79b8476cbfe4974be17745df&csf=1&web=1&e=wAuask&xsdata=MDV8MDF8fGEwYmI2NjFiY2ZhZTQwYTY1M2ExMDhkYmI4Yjg0ODlmfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzgzMDY4NzM4MzQ5NTE1ODV8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxMM1JsWVcxekx6RTVPbVEwT0RVMVpEUTFNREUwWmpSa1pEbGlNRFU0TURreE1XVXdObUl4TVRKalFIUm9jbVZoWkM1emEzbHdaUzlqYUdGdWJtVnNjeTh4T1RveE5tTmpPR1F5TWpka056TTBORFUzT1RFeU5XSTJNVEUzWW1SaE1XSTJaVUIwYUhKbFlXUXVjMnQ1Y0dVdmJXVnpjMkZuWlhNdk1UWTVNalF4TmpNNE16RTROdz09fGUwN2MwMmZlMjhjZjRjMTA1M2ExMDhkYmI4Yjg0ODlmfGE1ZDcwZTMxMGE2ODRlYzFiYzQ0Y2MwZGVmMzYwOGM2&sdata=OEN0anBFMzVnNEc2blNxeUpodTVMemtNSElCRXpOSk5TZ0JtK2lIMmpjMD0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\ChatLaw.pdf

ChatLaw Suming Sun
2023-09-19

-- 1 of 25 --

Outline
▪ Introduction
▪ Versions
▪ Dataset
▪ Training process
▪ Experiment and Analysis

-- 2 of 25 --

Introduction
Under the wave of ChatGPT, the continuous expansion and development of artificial
intelligence has provided fertile soil for the proliferation of LLM.
Currently, the medical, education and financial fields have gradually developed their
own models, but there has been no significant progress in the legal field.
▪ Med-PaLM
▪ FinGPT
▪ …
▪ ChatLaw
Serious shortage of practicing lawyers
Background

-- 3 of 25 --

Versions
▪ Academic reference only
▪ ChatLaw-13B (Ziya-LLaMA-13B-v1)
▪ ChatLaw-33B (Anima-33B)
▪ Commercial use (private beta)
▪ ChatLaw-Text2Vec

-- 4 of 25 --

▪ Collection of a vast amount of original legal data
▪ Construction based on legal regulations and judicial
interpretations
▪ Crawling real legal consultation data
▪ Construction of multiple-choice questions for the bar
exam
Dataset

-- 5 of 25 --

Dataset
Training data

-- 6 of 25 --

-- 7 of 25 --

▪ ChatLaw LLM
▪ Keyword LLM
▪ Law LLM
Training process

-- 8 of 25 --

▪ Fine-tuning：Low-Rank Adaptation, LoRA
▪ self-suggestion
▪ A100 GPU
▪ Deepspeed
ChatLaw LLM
Training process

-- 9 of 25 --

▪ Combine vertical-specific LLM with a knowledge base
▪ User queries
▪ Software development methods: such as MySQL and
Elasticsearch
▪ Pre-trained BERT for embedding
Keyword LLM
Training process

-- 10 of 25 --

Keyword LLM
Training process

-- 11 of 25 --

▪ Trained a BERT model using a dataset of 937k national case law
examples to extract corresponding legal provisions and judicial
interpretations from user queries.
▪ This Law LLM model forms an essential component of the ChatLaw
product.
Law LLM
Training process

-- 12 of 25 --

Keyword LLM & Law LLM
Training process

-- 13 of 25 --

Framework

-- 14 of 25 --

ELO分数和胜率图
Framework

-- 15 of 25 --

Framework

-- 16 of 25 --

Framework

-- 17 of 25 --

Experiment and Analysis
Github:

-- 18 of 25 --

Experiment and Analysis
Github:

-- 19 of 25 --

Experiment and Analysis
Private beta:

-- 20 of 25 --

Experiment and Analysis
Private beta:

-- 21 of 25 --

Experiment and Analysis
Private beta:

-- 22 of 25 --

Experiment and Analysis
Private beta:

-- 23 of 25 --

Reference
▪ https://github.com/PKU-YuanGroup/ChatLaw
▪ https://arxiv.org/pdf/2306.16092.pdf
▪ https://chatlaw.cloud/lawchat/#/
▪ https://www.chatlaw.cloud/

-- 24 of 25 --

Thanks

-- 25 of 25 --

