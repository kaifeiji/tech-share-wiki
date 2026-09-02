# 2023-10-17 AIGC APP with embedding - Presentation Text

- Message ID: reply-chain-summary-1694619146855
- Author: Zhe Zheng
- Posted: 2023-09-13T15:32:26.855Z
- Source files: 1

## SharePoint: zz_aigc_app_embedding_20231017.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/10-17-2023%20AIGC%20App%20Embedding%20-%20Zhe%20Zheng/zz_aigc_app_embedding_20231017.pptx?d=we39c4af1b3a0499e8fc11112dfd188f7&csf=1&web=1&e=wMmdwA&xsdata=MDV8MDF8fDg1YTI5NmMwNjZkZjQ4NTVmOGI1MDhkYmNlYzA5YmI1fGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzgzMzEwOTg4NDQ0OTQwMDV8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxMM1JsWVcxekx6RTVPbVEwT0RVMVpEUTFNREUwWmpSa1pEbGlNRFU0TURreE1XVXdObUl4TVRKalFIUm9jbVZoWkM1emEzbHdaUzlqYUdGdWJtVnNjeTh4T1RveE5tTmpPR1F5TWpka056TTBORFUzT1RFeU5XSTJNVEUzWW1SaE1XSTJaVUIwYUhKbFlXUXVjMnQ1Y0dVdmJXVnpjMkZuWlhNdk1UWTVORFl4T1RFME5qZzFOUT09fDcwNTgzNDU4M2JmMjQ5NzJmOGI1MDhkYmNlYzA5YmI1fGZiMTFlNmYwYWI2ODRhYzJiZjY5ZDg3ODQwYWUzNGQ1&sdata=aDlPdGdNTnE5cmp6QldoQkRjSWI1Nm14cllKd3UreEJYeXdhSnZFdUl4QT0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\zz_aigc_app_embedding_20231017.pdf

Embedding
ZheZheng
October 17, 2023

-- 1 of 30 --

Computer Data Representation
• ASCLL
- GB2312
- Big5
- EUC-JP
- …
• Unicode
- UTF-8
- …

-- 2 of 30 --

Representation Learning

-- 3 of 30 --

Representation Learning

-- 4 of 30 --

Representation Learning
Through the use of learning algorithms, automatically acquire a representation or feature
representation from raw data that better captures the important features and structure of the
data.

-- 5 of 30 --

Embedding
Map high-dimensional data into a representation in lower-dimensional space.

-- 6 of 30 --

Representation Learning

-- 7 of 30 --

Representation Learning

-- 8 of 30 --

Representation Learning

-- 9 of 30 --

Value of Embedding
• Dimensionality Reduction
• Capturing Semantic Information
• Adaptation
• Generalization
• Interpretability

-- 10 of 30 --

LLM Embedding
• Embedding
- Word2Vec
• LLM Embedding
- Text-embedding-ada

-- 11 of 30 --

ZKGPT
Requirements
• Notes
• Earth data
• Professional Domain

-- 12 of 30 --

LangChain

-- 13 of 30 --

LangChain
LLM App ≠ GPT API Wrapper

-- 14 of 30 --

LangChain
LLM App

-- 15 of 30 --

ZKGPT
Pipeline
• Loading
• Splitting
• Storage
• Retrieval
• Output

-- 16 of 30 --

Loading
• CSV
• HTML
• JSON
• PDF
• DB
• File Directory
• ArXiv
• Discord
• Figma
• GitHub
• Reddit
• Bilibili

-- 17 of 30 --

Transform
Splitting

-- 18 of 30 --

Embedding

-- 19 of 30 --

Vector Store
• Faiss
• Chroma
• Pinecone
• Activeloop's Deep Lake
• MongoDB Atlas
• Redis
• AnalyticDB
• …

-- 20 of 30 --

Faiss
• Performance
• Embedding
• MIT
• CPU | GPU
- GpuIndexFlatL2
- IndexFlatL2

-- 21 of 30 --

Faiss
Performance
• 1-recall
• 500 QPS
• Datasets of Deep Descriptors
- CVPR 2016

-- 22 of 30 --

Retrievers
• Similarity_search
- Cosine Similarity
• Similarity_search_with_score
- Cosine Similarity
• Max_marginal_relevance_search
- Maximum Margin Correlation, MMC

-- 23 of 30 --

Agent
reAct: Reasoning + Acting

-- 24 of 30 --

Agent

-- 25 of 30 --

Agent
• Autonomous
- Auto-GPT
- BabyAGI
• Action
- OpenAI Function call, ReAct
• Simulation
- CAMEL

-- 26 of 30 --

Agent
Tool
• SerpApi
• Web request
• DB
• …

-- 27 of 30 --

Agent
Tool

-- 28 of 30 --

-- 29 of 30 --

-- 30 of 30 --

