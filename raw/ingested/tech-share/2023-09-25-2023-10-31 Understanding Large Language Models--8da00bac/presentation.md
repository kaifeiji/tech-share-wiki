# 2023-10-31 Understanding Large Language Models - Presentation Text

- Message ID: reply-chain-summary-1695606347890
- Author: Chengfang Dong
- Posted: 2023-09-25T01:45:47.890Z
- Source files: 1

## SharePoint: understand-llm-chengfang.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/10-31-2023%20Understanding%20Large%20Language%20Models%20-%20chengfang/understand-llm-chengfang.pptx?d=w9dc5ef4388f5425b8fec3ca798ef2842&csf=1&web=1&e=tED4cD
- Local source: data\teams\files\understand-llm-chengfang.pdf

Understanding Large
Language Models
Chengfang dong

-- 1 of 44 --

-- 2 of 44 --

Chat with Einstein
• https://huggingface.co/google/matcha-chartqa

-- 3 of 44 --

An question
• What changes have led to the rapid development of
large language models in the past few years?
Bring in transformer and self attention mechanism,
as well as continuously expanding and improving
based on this framework.

-- 4 of 44 --

Agenda
What is LLM Main architecture of
LLM
Improving efficiency

-- 5 of 44 --

What is LLM
• A large language model (LLM) is a deep
learning algorithm that can perform a
variety of natural language processing
(NLP), computer vision, speech recognition
tasks.
• Following the original transformer
architecture, large language model research
started to bifurcate in two main directions:
1. Encoder-style transformers for
predictive modeling tasks such as text
classification.
2. Decoder-style transformers for
generative modeling tasks such as
translation, summarization, and other
forms of text creation.

-- 6 of 44 --

-- 7 of 44 --

• Decoder-only models have been gradually
dominating the development of LLMs.
• LLMs exhibit a tendency towards closed-
sourcing.
• OpenAI consistently maintains its leadership
position in LLM.
• Meta contributes significantly to open-source
LLMs and promotes research of LLMs.

-- 8 of 44 --

Main architecture of LLM

-- 9 of 44 --

Encoder Decoder
Encoder Decoder
Input sequence
output sequence
mediate sequence
Transformer

-- 10 of 44 --

Natural Language
Image
Speech
Graph
this is a cat
…
Embedding
Word2vec: https://jalammar.github.io/illustrated-word2vec/
Sent2vec: https://arxiv.org/abs/1703.02507
Doc2vec: https://cs.stanford.edu/~quocle/paragraph_vector.pdf
Img2vec: https://github.com/christiansafka/img2vec/
Node2vec: https://arxiv.org/abs/1607.00653
ViT: https://github.com/lukemelas/PyTorch-Pretrained-ViT
Pyannote embedding: https://huggingface.co/pyannote/embedding
Inputs vs embedding

-- 11 of 44 --

Model
What is the output?
• Each vector has a label.
N	N
• The whole sequence has a label.
• Model decides the number of labels itself.
N N’
Model
Translation (HW5)
Model
seq2seq
focus of this lecture

-- 12 of 44 --

Attention
Nonvolitional cue Volitional cue

-- 13 of 44 --

Attention
• CNN, FC and pooling layers just consider
nonvolitional cues.
• Attention mechanism consider volitional cues.
o Volitional cues as query.
o Nonvolition cues as key.
o Each input is a pair of key and value.
o Use attention mechanism to bias select some inputs.

-- 14 of 44 --

𝒒𝟏 𝒌𝟐
𝒂𝟒𝒂𝟑𝒂𝟐𝒂𝟏
𝒒𝟏 = 𝑊𝑞𝒂𝟏
𝒌𝟑 𝒌𝟒
𝒌𝟐 = 𝑊𝑘𝒂𝟐 𝒌𝟑 = 𝑊𝑘𝒂𝟑 𝒌𝟒 = 𝑊𝑘𝒂𝟒
𝛼1,2 𝛼1,3 𝛼1,4
𝒌𝟏
𝛼1,1
Soft-max
1,1𝛼′ 1,2𝛼′ 1,3𝛼′ 1,4𝛼′
𝒌𝟏 = 𝑊𝑘𝒂𝟏
Self-attention

-- 15 of 44 --

Self-attention
1,1𝛼′ 1,2𝛼′ 1,3𝛼′ 1,4𝛼′
𝒌𝟏𝒒𝟏 𝒗𝟏 𝒌𝟐 𝒗𝟐 𝒌𝟑 𝒗𝟑 𝒌𝟒 𝒗𝟒
𝒂𝟒𝒂𝟑𝒂𝟐𝒂𝟏
𝒃𝟏
Extract information based
on attention scores
𝒗𝟏 = 𝑊𝑣𝒂𝟏 𝒗𝟐 = 𝑊𝑣𝒂𝟐 𝒗𝟑 = 𝑊𝑣𝒂𝟑 𝒗𝟒 = 𝑊𝑣𝒂𝟒

-- 16 of 44 --

Self-attention

-- 17 of 44 --

Self-attention
𝒂𝟒𝒂𝟑𝒂𝟐𝒂𝟏
𝒃𝟒𝒃𝟑𝒃𝟐𝒃𝟏
parallel

-- 18 of 44 --

Self-attention
𝒗𝟏𝒌𝟏𝒒𝟏 𝒗𝟐𝒌𝟐𝒒𝟐 𝒗𝟑𝒌𝟑𝒒𝟑 𝒗𝟒𝒌𝟒𝒒𝟒
𝒂𝟒𝒂𝟑𝒂𝟐𝒂𝟏
𝒒𝒊 = 𝑊𝑞𝒂𝒊
𝒌𝒊 = 𝑊𝑘𝒂𝒊
𝒗𝒊 = 𝑊𝑣𝒂𝒊
𝒒𝟏 𝒒𝟐 𝒒𝟑 𝒒𝟒 = 𝑊𝑞 𝒂𝟏𝒂𝟐𝒂𝟑𝒂𝟒
= 𝑊𝑘
= 𝑊𝑣
𝒂𝟏𝒂𝟐𝒂𝟑𝒂𝟒
𝒂𝟏𝒂𝟐𝒂𝟑𝒂𝟒𝒗𝟏 𝒗𝟐𝒗𝟑 𝒗𝟒
𝒌𝟏 𝒌𝟐𝒌𝟑 𝒌𝟒
I
I
I
𝑄
𝐾
𝑉

-- 19 of 44 --

Self-attention
𝒗𝟏𝒌𝟏𝒒𝟏 𝒗𝟐𝒌𝟐𝒒𝟐 𝒗𝟑𝒌𝟑𝒒𝟑 𝒗𝟒𝒌𝟒𝒒𝟒
𝟏
𝒌𝟏
𝒌𝟐
𝒌𝟑
𝒌𝟒
=
𝛼1,1
𝛼1,2
𝛼1,3
𝛼1,4
𝛼2,1
𝛼2,2
𝛼2,3
𝛼2,4
𝛼3,1
𝛼3,2
𝛼3,3
𝛼3,4
𝛼4,1
𝛼4,2
𝛼4,3
𝛼4,4
𝐾𝑇𝐴
𝑄
𝒒 𝒒 𝒒 𝒒𝟐 𝟑 𝟒
1,1𝛼′
1,2𝛼′
1,3𝛼′
1,4𝛼′
2,1𝛼′
2,2𝛼′
2,3𝛼′
2,4𝛼′
3,1𝛼′
3,2𝛼′
3,3𝛼′
3,4𝛼′
4,1𝛼′
4,2𝛼′
4,3𝛼′
4,4𝛼′
𝐴′
𝛼1,1 = 𝒒𝟏𝒌𝟏 𝛼1,2 = 𝒒𝟏𝒌𝟐
𝛼1,3 =
𝛼2,1
𝒒𝟏𝒌𝟑 𝛼1,4 = 𝒒𝟏𝒌𝟒
𝒒𝟏
𝒌𝟏
𝒌𝟐
𝒌𝟑
𝒌𝟒
=
𝛼1,1
𝛼1,2
𝛼1,3
𝛼1,4
𝛼2,2 𝛼2,3 𝛼2,4
softmax

-- 20 of 44 --

1,1𝛼′
1,2𝛼′
1,3𝛼′
1,4𝛼′
2,1𝛼′
2,2𝛼′
2,3𝛼′
2,4𝛼′
3,1𝛼′
3,2𝛼′
3,3𝛼′
3,4𝛼′
4,1𝛼′
4,2𝛼′
4,3𝛼′
4,4𝛼′
Self-attention
𝑣1𝑘1𝑞1 𝑞2 𝑘2 𝑣2 𝑣3𝑞3 𝑘3 𝑘4 𝑣4𝑞4
𝐴′
𝒗𝟏 𝒗𝟐𝒗𝟑 𝒗𝟒
𝑉
=	𝒃𝟏𝒃𝟐 𝒃𝟑 𝒃𝟒
O
𝒃𝟏
1,1𝛼′ 1,2𝛼′ 1,3𝛼′ 1,4𝛼′

-- 21 of 44 --

Self-attention = 𝑊𝑞
= 𝑊𝑘
= 𝑊𝑣
Q
K
V
𝐾𝑇 Q	A	A′
A′	V	=
I
O
=
I
I
Attention Matrix
Parameters
to be learned

-- 22 of 44 --

Multi-head Self-attention
𝒒𝒊,𝟐𝒒𝒊,𝟏 𝒌𝒊,𝟐𝒌𝒊,𝟏 𝒗𝒊,𝟐𝒗𝒊,𝟏 𝒒𝒋,𝟐𝒒𝒋,𝟏 𝒌𝒋,𝟐𝒌𝒋,𝟏 𝒗𝒋,𝟐𝒗𝒋,𝟏
𝒃𝒊,𝟏
𝒒𝒊,𝟏 = 𝑊𝑞,1𝒒𝒊
𝒒𝒊,𝟐 = 𝑊𝑞,2𝒒𝒊
𝒂𝒋
𝒂𝒊 (2 heads as example)
Different types of relevance

-- 23 of 44 --

Multi-head Self-attention Different types of relevance
How to get different 𝑊𝑞, 𝑊𝑘, 𝑊v corresponding to different heads?

-- 24 of 44 --

Multi-head Self-attention
𝒃𝒊,𝟏
𝒃𝒊,𝟐
𝒒𝒊,𝟐𝒒𝒊,𝟏 𝒌𝒊,𝟐𝒌𝒊,𝟏 𝒗𝒊,𝟐𝒗𝒊,𝟏 𝒒𝒋,𝟐
𝒂𝒋𝒂𝒊 (2 heads as example)
𝒒𝒋,𝟏 𝒌𝒋,𝟐𝒌𝒋,𝟏 𝒗𝒋,𝟐𝒗𝒋,𝟏
𝒒𝒊,𝟏 = 𝑊𝑞,1𝒒𝒊
𝒒𝒊,𝟐 = 𝑊𝑞,2𝒒𝒊
Different types of relevance

-- 25 of 44 --

Multi-head Self-attention
𝒃𝒊,𝟏
𝒃𝒊,𝟐
𝒃𝒊 = 𝑊𝑂
𝒒𝒊,𝟐𝒒𝒊,𝟏 𝒌𝒊,𝟐𝒌𝒊,𝟏 𝒗𝒊,𝟐𝒗𝒊,𝟏 𝒒𝒋,𝟐
𝒂𝒋
𝒂𝒊 (2 heads as example)
𝒒𝒋,𝟏 𝒌𝒋,𝟐𝒌𝒋,𝟏 𝒗𝒋,𝟐𝒗𝒋,𝟏
Different types of relevance
𝒒𝒊,𝟏 = 𝑊𝑞,1𝒒𝒊
𝒒𝒊,𝟐 = 𝑊𝑞,2𝒒𝒊

-- 26 of 44 --

Positional encoding
• No position information
in self-attention.
• Each position has a unique
positional vector 𝑒𝑖
• hand-crafted
• learned from data
𝒗𝒊𝒌𝒊𝒒𝒊
𝒂𝒊𝒆𝒊 +
Each column represents a
positional vector 𝑒𝑖
-1 291
I saw a saw saw a wood into two pieces.

-- 27 of 44 --

Encoder
𝒉𝟒𝒉𝟑𝒉𝟐	𝒉𝟏
𝒙𝟒𝒙𝟑𝒙𝟐𝒙𝟏
I use the same network
architecture as
transformer encoder.
BERT
Residual Connection
+ Layer normalization

-- 28 of 44 --

Encoder
( 机器学习)
器
START
机
机
学
器
习
学
END
Stop at here!
Decoder
习
Decoder
Start at here!

-- 29 of 44 --

Encoder Decoder
Decoder

-- 30 of 44 --

𝒗𝟏𝒌𝟏𝒒𝟏 𝒗𝟐𝒌𝟐𝒒𝟐
Self-attention
2,1𝛼′ 2,2𝛼′
𝒃𝟐
𝒂𝟐𝒂𝟏
Why masked? Consider how does decoder work
Masked Self-attention
𝒗𝟑𝒌𝟑 𝒗𝟒𝒌𝟒
2,3𝛼′ 2,4𝛼′
𝒂𝟒𝒂𝟑
𝒒𝟒𝒒𝟑

-- 31 of 44 --

Cross
attention
Decoder-Cross attention

-- 32 of 44 --

𝒂𝟏 𝒂𝟐 𝒂𝟑
𝒒
𝒗
FC
Encoder
START
1𝛼′ 2𝛼′ 3𝛼′
Self-attention (Masked)
Cross
attention
𝒗𝟏
𝒌𝟏 𝒗𝟐
𝒌𝟐 𝒗𝟑
𝒌𝟑
Decoder-Cross attention

-- 33 of 44 --

Self-attention v.s. CNN
https://arxiv.org/pdf/2010.11929.pdf
An Image is Worth 16x16 Words: Transformers for Image
Recognition at Scale
Good for more data
Self-attention
Good for less data
CNN • CNN: self-attention that can only
attends in a receptive field
➢ CNN is simplified self-attention.
• Self-attention: CNN with learnable
receptive field
➢ Self-attention is the complex
version of CNN.

-- 34 of 44 --

Self-attention v.s. RNN
RNN
FC
RNN
parallel
nonparallel
hard to
consider
Self-attention
easy to
consider
Recurrent Neural Network (RNN)
FC FC FC
RNN RNN	memory

-- 35 of 44 --

Improving efficiency

-- 36 of 44 --

Improving efficiency

-- 37 of 44 --

Improving efficiency
https://arxiv.org/pdf/2106.09685.pdf
Which weight matrices in transformer should we apply LoRa to?

-- 38 of 44 --

LLaMA-2	Normal
Improving efficiency
Group query attention

-- 39 of 44 --

Improving efficiency
Ring Attention with Blockwise Transformers
for Near-Infinite Context
• Distributes input sequences across multiple
devices, allowing simultaneous computation
and communication.
• The novelty is in its use of a blockwise
approach for both self-attention and
feedforward computations and its ability to
distribute computation in a ring-like structure
among multiple devices.
• The result is that it can train sequences more
than 500 times longer than previous methods
and handle sequences over 100 million in
length.
https://arxiv.org/abs/2310.01889

-- 40 of 44 --

Improving efficiency

-- 41 of 44 --

Conclusion
• Bring into self attention
mechanisms and transformers
has led to the rapid
development of LLM.
• Understanding the architecture
and operational mechanisms of
LLM can help us understand
them.

-- 42 of 44 --

References
• https://magazine.sebastianraschka.com/p/understanding-large-
language-models
• https://arxiv.org/abs/1706.03762
• https://arxiv.org/abs/2304.13712
• https://arxiv.org/abs/2106.09685
• https://www.youtube.com/watch?v=n9TlOhRjYoc&t=1557s
• https://m.youtube.com/watch?v=yHoAq1IT_og&t=69s

-- 43 of 44 --

Thanks

-- 44 of 44 --

