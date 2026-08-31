# 2024-09-10 GraphRAG: Advanced RAG that combines knowledge graphs - Presentation Text

- Message ID: reply-chain-summary-1721272467230
- Author: Tao Ruan
- Posted: 2024-07-18T03:14:27.230Z
- Source files: 2

## SharePoint: 09-10-2024 GraphRAG - Ruan Tao.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/09-10-2024%20GraphRAG%20-%20Ruan%20Tao/09-10-2024%20GraphRAG%20-%20Ruan%20Tao.pptx?d=w2ab0d7fd211b4a4a8d77bed27dccdd0c&csf=1&web=1&e=GXOeLU
- Local source: data\teams\files\09-10-2024 GraphRAG - Ruan Tao.pdf

Sep 2024, Ruan tao
GraphRAG

-- 1 of 74 --

Graph-RAG
• knowledge graph + RAG
• it has a 70%-80% winning rate
(compared with baseline-RAG)

-- 2 of 74 --

Outline
1 What is RAG (Retrieval-Augmented Generation)
2 RAG Workflow (Baseline RAG + LangChain)
3 What is GraphRAG
4 Demos (Advantages of GraphRAG)

-- 3 of 74 --

What is RAG
(Retrieval-Augmented Generation)
01

-- 4 of 74 --

What is RAG (Retrieval-Augmented Generation)
Wiki:
• RAG is a type of information retrieval process
• allows LLMs to use domain-specific and/or
updated information
Use cases:
• providing chatbot access to internal company data
• giving factual information only from an authoritative
source

-- 5 of 74 --

The RAG process
Preparation:
• 1. all the data must be prepared and indexed
for use by the LLM
Query:
• 2. Retrieval phase
• 3. Augmentation phase
• 4. Generation phase
1
2
3
4

-- 6 of 74 --

RAG Workflow
(Baseline RAG + LangChain)
02

-- 7 of 74 --

• Prism
• AI Mapping
• Wanbing & Me
• From July 2023
1
2

-- 8 of 74 --

-- 9 of 74 --

1
2

-- 10 of 74 --

Augmented:
1. Code snippets
(API demo)
2. Layer information
(ArcGIS Living Atlas)
3. Mapping methods
(university textbook)

-- 11 of 74 --

-- 12 of 74 --

“most similar” doesn’t necessarily mean
“most relevant”

-- 13 of 74 --

What is GraphRAG
03

-- 14 of 74 --

GraphRAG
https://microsoft.github.io/graphrag/

-- 15 of 74 --

Pipeline
1 2

-- 16 of 74 --

Pipeline
4	1
2 3

-- 17 of 74 --

What is Knowledge Graphs
0

-- 18 of 74 --

Knowledge Graphs
• Entity
• node (element)
1
2
1

-- 19 of 74 --

Knowledge Graphs
• Relationship

-- 20 of 74 --

Knowledge Graphs
Triplets
• Subject
• Predicate
• Object

-- 21 of 74 --

Knowledge Graphs

-- 22 of 74 --

Knowledge Graphs

-- 23 of 74 --

Knowledge Graphs

-- 24 of 74 --

Knowledge Graphs

-- 25 of 74 --

Meituan
https://tech.meituan.com/2021/04/01/nebula-graph-practice-in-meituan.html

-- 26 of 74 --

ArcGIS Pro
ArcGIS Knowledge forCriminal Network Investigations
https://esriis-my.sharepoint.com/:p:/g/personal/adam9084_esri_com/EQuc4T867F5OrXHf5J8xU48BnS27GE-
7Jm2_cjSjJPGwjA?e=QZ2knj

-- 27 of 74 --

ArcGIS Pro
ArcGIS Knowledge forCriminal Network Investigations

-- 28 of 74 --

ArcGIS Pro
ArcGIS Knowledge forCriminal Network Investigations

-- 29 of 74 --

ArcGIS Pro
ArcGIS Knowledge forCriminal Network Investigations

-- 30 of 74 --

What is GraphRAG
03

-- 31 of 74 --

Pipeline
https://arxiv.org/pdf/2404.16130

-- 32 of 74 --

Pipeline
1. Graph-Indexing
2. Graph-Retrieval
3. Graph-Generation
1
2
3

-- 33 of 74 --

Pipeline: Indexing
Indexing:
1. Graph Indexing
2. Text Indexing
3. Vector Indexing

-- 34 of 74 --

Pipeline: Indexing
Indexing:
1. Graph Indexing: easy access to structural information
2. Text Indexing: Simplifies retrieval of textual content
3. Vector Indexing: Enables fast and efficient searching
hybrid method

-- 35 of 74 --

Pipeline: Retrieval

-- 36 of 74 --

Pipeline: Retrieval
Retriever
1. Non-parametric Retriever:
Traditional graph search algorithms, Non-dependent on machine learning, fast execution
2. LM-based Retriever:
NLP capabilities, applicable to a wide spectrum of retrieval tasks
3. GNN-based Retriever
GNN (Graph Neural Networks): capable of comprehending complex graph structures, can score
graph queries

-- 37 of 74 --

Pipeline: Retrieval
Local Search Global Search

-- 38 of 74 --

Local Search

-- 39 of 74 --

Global Search

-- 40 of 74 --

Pipeline: Retrieval
Local Search Global Search
Query Scope Focused on specific entities or local
information Searches across the entire dataset
Search Method Graph traversal starting from specific
entities
Uses pre-computed entity
community summaries
Suitable Scenarios Targeted queries about specific entities Broad, thematic questions not
tied to specific entities
Context Building Expands context through graph
relationships from most relevant entities
Uses pre-computed community
reports as context data
Response Characteristics More precise answers, focused on
specific entities or relationships
More comprehensive answers,
may include broader background
and perspectives

-- 41 of 74 --

Pipeline: Generation

-- 42 of 74 --

Pipeline
1. Pre-Generation Enhancement
2. Mid-Generation Enhancement
3. Post-Generation Enhancement

-- 43 of 74 --

Pipeline: Generation
1. Retrieval Enhancement
2. Query Enhancement

-- 44 of 74 --

Pipeline: Generation
Mid-Generation:
Graph --> LLM
1. Graph Languages
2. Graph Embedding

-- 45 of 74 --

Evaluation
1.Podcast transcripts
• Kevin Scott, Microsoft CTO, and other technology leaders
• Size: 1669 × 600-token text chunks
• with 100-token overlaps between chunks (∼1 million tokens).
2.News articles
• news articles published from September 2013 to December 2023
including entertainment, business, sports, technology, health, and science
• Size: 3197 × 600-token text chunks,
• with 100-token overlaps between chunks (∼1.7 million tokens).

-- 46 of 74 --

Evaluation
• C0: Uses root-level community summaries (fewest in number)
• C1: Uses high-level community summaries (sub-communities of C0)
• C2: Uses intermediate-level (sub-communities of C1)
• C3: Uses low-level community summaries (greatest in number)
• TS: Summarize the text with map-reduce (rather than community summaries)
• SS: Baseline-RAG

-- 47 of 74 --

Results
1. Win rates
• Podcast transcripts: 72-83%
• News articles: 72-80%
2.Save Tokens
• C0: 97%
• C3: 26-33%

-- 48 of 74 --

Demo1
04

-- 49 of 74 --

Indexing workflow
• Install GraphRAG
• Get a sample dataset
• Running the Indexer

-- 50 of 74 --

Indexing workflow
• Index Results

-- 51 of 74 --

Indexing workflow
• collection of knowledge graph triples generated by GraphRAG with gpt-4o-mini.

-- 52 of 74 --

Query
• Query use Command line

-- 53 of 74 --

GraphRAG VS RAG(ChromaDB)
GRAG Response (Microsoft GraphRAG) RAG response (ChromaDB)
Ebenezer Scrooge is a central character in
Charles Dickens’ novella “A Christmas
Carol,” known for his miserly, cold-
hearted nature, and his initial disdain for
Christmas and festive generosity. He is
depicted as a squeezing, wrenching,
grasping, scraping, clutching, covetous
old sinner, hard and sharp as flint, with a
cold demeanor that profoundly affects
his physical appearance, social
interactions, and his preference for
solitude over family and festivity. Scrooge
is solitary, unapproachable, and widely
disliked by the community, showing no
warmth or generosity towards others,
In the context provided, Scrooge is
portrayed as a central character who has
a strained relationship with his family and
others around him, principally due to his
miserly, sour, and secluded disposition.
From the snippets of the story, it
becomes clear that Scrooge:
1. **Was personally known by many
people during their lives:** This hints at
Scrooge’s long-standing presence and
possibly longstanding negative or at least
significant impact on the lives of those
around him. It suggests a history of
interactions that were likely unfavorable,
based on the overall tone regarding him.

-- 54 of 74 --

GraphRAG VS Baseline-RAG(ChromaDB)
GRAG Response (Microsoft GraphRAG) RAG response (ChromaDB)
艾比尼泽·史高治是查尔斯·狄更斯中篇小说《圣诞颂歌》中的主角，他生性吝啬、冷酷，
最初对圣诞节和节日的慷慨大方嗤之以鼻。他被描绘成一个贪婪、吝啬、强取豪夺、
贪得无厌的老罪人，冷酷无情，深深影响着他的外表、社交互动，以及他喜欢独处而
不是与家人和节日欢聚。史高治孤僻、难以接近，社区里的人都不喜欢他，即使在圣
诞节期间，他也不向别人展示任何温暖或慷慨，对穷人缺乏同情，宁愿支持监狱和济
贫院等既有机构，也不愿直接施舍 [数据：实体 (31)]。
# 史高治的主要关系
## 鲍勃·克拉奇特
鲍勃·克拉奇特是史高治手下薪水过低、工作繁重的职员，他饱受史高治吝啬行为之苦，
但尽管工作条件恶劣，他依然心地善良、温柔。故事结尾时，史高治和克拉奇特的关
系发生了重大转变，史高治成为克拉奇特及其家人的恩人，象征是史高治慷慨赠送的
火鸡和加薪的承诺 [数据：关系 (62)；实体 (29)]。
……….
## 精灵
过去、现在和未来的圣诞精灵在史高治的转变中扮演着至关重要的角色。每个精灵都
向史高治展示了他的生活场景和周围人的生活场景，促使他反思自己的行为及其后果。
这些超自然的干预对于史高治面对孤立的现实并引导他走向救赎至关重要 [数据：关系
(23, 25, 30)；实体 (53, 111)]。
## 小蒂姆
小蒂姆是鲍勃·克拉奇特的小儿子，他虚弱的体质和乐观的生活态度深深地影响了史高
治。虽然史高治和小蒂姆在故事的大部分时间里并没有直接互动，但史高治对小蒂姆
福祉的关心成为他转变的一个重要因素。史高治的改变使他成为克拉奇特家族的恩人，
间接改善了小蒂姆的未来前景 [数据：关系 (108)；实体 (29)]。
总而言之，史高治与这些人物的关系是他从守财奴变成体现圣诞精神的人的关键。通
过与鲍勃·克拉奇特、雅各布·马利、弗雷德、精灵和小蒂姆的互动，史高治经历了深刻
的转变，突出了救赎、同情心以及慷慨和社区精神的重要性等主题。
在所提供的上下文中，史高治被描绘成一个中心人物，他与家人和周围的人关系紧张，
主要是因为他吝啬、刻薄、孤僻的性格。从故事的片段中可以清楚地看出，史高治：
1. **一生中被许多人认识**：这暗示着史高治的存在由来已久，并且可能对他周围人
的生活产生了长期的负面或至少是重大的影响。根据人们对他的总体看法，这表明他
与周围人交往的历史可能并不愉快。
2. **被比喻为“家庭中的怪物”**：**这种描述表明，在家庭关系中，史高治被视为
可怕的、几乎是怪物般的人物，这可能是因为他令人不快的举止、缺乏温暖，以及不
愿意参与欢乐的家庭活动。
3. **有一个侄子，尽管史高治不讨人喜欢，但他还是试图让他加入家庭欢乐之中：**
他的侄子努力与他互动，同时提到史高治说话不连贯，被认为是“一个可笑的家伙”，
描绘了一个既被家人嘲笑又被家人怜悯的男人的形象。尽管史高治举止如此，但他的
侄子仍然主张让他加入，强调史高治错过了愉快的经历和陪伴，这些对他来说可能是
有益的。
4. **有商业伙伴：**提到史高治多年来有一个合作伙伴，这表明他们之间有职业关系，
尽管在提供的上下文中没有提供太多关于这种合作关系性质的细节。然而，考虑到史
高治的整体形象，可以推断这种合作关系可能更具功能性，而不是热情或友好。
从本质上讲，史高治被描绘成一个复杂的人物，他很大程度上由于自己的行为和态度
而孤立无援。他的主要关系包括家庭关系，尤其是与似乎对他表现出一些同情的侄子
的关系，以及一个被顺便提及但没有太多情感深度的商业伙伴关系。这与查尔斯·狄更
斯的《圣诞颂歌》中的埃比尼泽·史高治的性格相符，他以吝啬、与家人疏远和最终的
救赎而闻名，这重新点燃了他的人际关系并改变了他的人生观。

-- 55 of 74 --

Graphrag visualization
https://noworneverev.github.io/graphrag-visualizer/

-- 56 of 74 --

Cost
• GPT-4 (default)
• GPT4-o + ada-002

-- 57 of 74 --

Demo2
04

-- 58 of 74 --

Medical-Graph-RAG
https://github.com/MedicineToken/Medical-Graph-RAG
https://arxiv.org/html/2408.04187v1

-- 59 of 74 --

Medical-Graph-RAG
https://github.com/MedicineToken/Medical-Graph-RAG
https://arxiv.org/html/2408.04187v1

-- 60 of 74 --

Future Prospects
01

-- 61 of 74 --

Future Prospects
• Dynamic and Adaptive Graphs
• Multi-Modality Information Integration
• Scalable and Efficient Retrieval Mechanisms

-- 62 of 74 --

Refs
1. GraphRAG
https://microsoft.github.io/graphrag/
https://arxiv.org/pdf/2404.16130
https://github.com/microsoft/graphrag
2. Neo4j
https://neo4j.com/blog/graphrag-manifesto/
3. DeepLearning.ai
https://www.deeplearning.ai/short-courses/knowledge-graphs-rag/
4. Alibaba Ant Group
https://arxiv.org/pdf/2408.08921
5. Medical-GraphRAG
https://github.com/MedicineToken/Medical-Graph-RAG
https://arxiv.org/html/2408.04187v1

-- 63 of 74 --

Q & A

-- 64 of 74 --

Thanks !

-- 65 of 74 --

-- 66 of 74 --

Pipeline
Map-reduce汇总机制

-- 67 of 74 --

About Training

-- 68 of 74 --

Indexing workflow

-- 69 of 74 --

Pipeline
https://github.com/microsoft/graphrag/blob/main/graphrag/index/graph/extractors/graph/prompts.py

-- 70 of 74 --

Pipeline
https://github.com/microsoft/graphrag/blob/main/graphrag/index/graph/extractors/summarize/prompts.py

-- 71 of 74 --

Pipeline
社区(一群联结较强的节点集合)检测算法: Leiden因为它能够有效地恢复大规模图的层次社区结构
4	1 2 3
E & E:
• Explore
• Exploit

-- 72 of 74 --

Pipeline
https://github.com/microsoft/graphrag/blob/main/graphrag/index/graph/extractors/community_reports/prompts.py

-- 73 of 74 --

-- 74 of 74 --

## SharePoint: Notes.pdf

- Source URL: https://esriis.sharepoint.com/:w:/r/sites/beijing/Shared%20Documents/General/TechShare/09-10-2024%20GraphRAG%20-%20Ruan%20Tao/Notes.docx?d=w2a1114b71d7344fe9b5d2eec0f16ef78&csf=1&web=1&e=drmxtp
- Local source: data\teams\files\Notes.pdf

宠物在我们每个家庭中都有着非常重要的地位。它不同于我们其他的一些高精尖或者科技
行业，是和我们的生活息息相关的。家里的宠物对于我们来说可以说是一个家人，家庭中
不可或缺的一部分。
相比很多其他行业的和 AI 结合，很多都还停留在愿景阶段不同，在宠物行业,AI 有很多实
际的应用落地，有很多普通人可以实际用到并且能够影响到我们生活的产品和应用。
今天我主要将会从下面几个方面去讨论。
首先我们会先看一下当今宠物市场的一个发展现状，了解一下一些 2024 年新推出的一些
好的宠物科技产品。我们后面会主要关注一下 AI 驱动的一些宠物应用，以及机器人宠
物，AI 宠物等等。最后会有一个简单的总结。
首先我们来看一下宠物市场目前在全球的数据。
在过去的 2023 年，宠物市场在全球的份额达到了 3200 亿美元。而到 2030 年，这个数
字预计将会来到 5000 亿美元，是一个非常庞大的数字。那么如此之大的市场份额，用户
们是怎么创造的呢？
我们可以通过 Bloomberg 在年初的一个 survey 来一探究竟。
首先，是宠物主人们愿意为自己的宠物支付多少费用。根据调查显示，在家里既有孩子又
有宠物的情况下，有接近一半的人在宠物身上花的钱比在孩子身上花的还要多。有 40%
的人每个月在宠物身上的花费在 100-300 美元之间；更有五分之一的人在宠物上每年的
消费超过 3600 美元，相当于每年要支付超过 25000 人民币的费用。
另外，宠物主人不仅花的多，还花的非常坚决。有超过一半的人愿意给宠物买东西，而放
弃给自己买东西。超过一半的人愿意贷款给宠物买东西。有超过 1/4 的人可以为了给宠物
看病，而自己先不去看病。
可以说宠物主人们对宠物的关怀真的是无微不至。从目前各种先进的科技宠物设备，就可
见一斑。
ORO 是一款高度先进的 AI 驱动宠物机器人，它具备多个摄像头和雷达探测器，能够实时
绘制当前的房屋地图，定位自己所在房间中的位置，并且探测和追踪宠物所在的位置。

-- 1 of 8 --

ORO 通过自适应学习的方式与宠物进行互动游戏，可以自主提供零食，通过行为学习形
成智能喂食器管理喂食时间表。它还能够实时检测并响应狗狗的需求，通过声音，动作等
等，对宠物进行玩耍、喂食还是安抚。可以说这是在当前一个主人不在家的时候，陪伴宠
物的终极科技形态了。
另外一个产品，Companion，结合了正向强化训练和 AI 技术，它的计算机视觉技术能够
识别并理解狗狗的动作，实时互动并适应，从而主动与狗狗互动并强化行为。
与大多数其他宠物玩具不同的是，Companion 具有高度个性化的特点，能够根据狗狗的
习惯进行相应调整。因此，它能够根据狗狗的喜好进行互动，选择不同的游戏。
除此之外，今年还有包括 Invoxia 的智能狗颈圈，具备了 GPS 和医疗级健康追踪器，能够
跟踪狗狗的位置、食欲、心脏健康、活动和行为。监测狗的吠叫。
PetSafe 的 SmartDoor 通过佩戴在宠物身上的门钥匙自动开门，也可以将宠物的芯片与系
统配对。
Enfy 的宠物摄像头，也是一个相对廉价的智能宠物解决方案，可以通过宠物检测技术自
动识别并跟踪狗狗，并具备喂食，情绪安抚等功能。
这两年随着 AI 的快速发展，AI 驱动的宠物应用程序受到了极大的欢迎。宠物主人越来越
关注宠物安全和健康，并且更加努力地通过 AI 技术检测来预防安全和健康问题。
失去宠物是一件让人非常痛苦和心碎的事情。Petnow 就是为了解决这个问题。它是一款
AI 驱动的宠物注册应用程序，用户可以通过拍摄猫或者狗的鼻子来注册。
这些数据会与用户个人信息关联。如果你的狗或猫丢失了，被找到的人可以通过 Petnow
应用扫描它们的脸部或鼻子，应用会告诉他们这只动物是否已被报告丢失，以及主人的联
系信息。
Pet now 是使用动物生物特征来唯一识别宠物。就像人类的指纹一样。Pet now 可以通过
照片和视频来扫描识别猫和狗的鼻子部分的特征（鼻纹）来进行识别。
Pet Now 背后采用了一种叫做 DogNoseNetwork (DNNet) 的一种框架来识别宠物。要了解
这个框架，我们首先需要了解一下 Siamese Networks，也就是孪生神经网络。
孪生神经网络是一种特殊类型的神经网络架构。与一个学习对其输入进行分类的模型不
同，该神经网络是学习在两个输入中进行区分。它学习了两个输入之间的相似之处，举例

-- 2 of 8 --

子来说，比如是复述评分是输入是两个句子，输出是他们是多么相似的得分；或者签名验
证，确定两个签名是否来自同一个人。
当在做单样本分类任务的时候，我们通常是比较测试集与训练集中的每张图片，然后挑选
出哪一张与他最可能是同样类别。孪生神经网络架构可以同时输入两张图片，输出他们属
于同一个类别的概率。在这样的任务中，通常使用两个相同的子网络来处理两个输入，并
产生最终输出的向量。
在这里，我们一起来看一下 DNNet 的原理。它的目标是建立一个基于生物识别的个体识
别系统，利用狗鼻纹的独特模式提取区分性特征。由于目前没有公开的狗鼻纹数据集，研
究人员使用移动设备收集了一个狗鼻纹数据集。所提出的框架使用了孪生网络结构，其中
的主要目标是解决验证问题。
DNNet 包含两个步骤：特征提取和注意力模块。
特征提取模块在 DNNet 框架中是第一个步骤。它使用深度残差网络（ResNet-152）作为
主干网络，每个残差单元由卷积层、批量归一化（BN）和修正线性单元组成。特征提取
模块的主要功能是通过残差网络提取图像的特征图。为了减少特征图的通道数，框架在主
干网络之后增加了两个由卷积层、BN 和 ReLU 激活函数组成的网络块。这一操作旨在确
保在框架的第二步（注意力模块）中能够有效聚合特征，而不会因为通道过多而增加复杂
性。
注意力模块是 DNNet 框架的第二步。其主要目标是识别出输入图像中最具信息性的部
分，并控制特征图中的无用成分，从而聚焦于区分性特征。该模块分为通道注意力模块和
空间注意力模块。在通道注意力模块中，输入特征图通过矩阵运算计算出通道注意力图。
在空间注意力模块中，计算出的空间注意力图能够描述特征图中的全局上下文信息，从而
进一步增强区分性特征。然后，将这两个注意力图与原始特征图进行元素级的加法运算，
得到最终的通道注意力图。
最后进入全局平均池化（GAP）层和全连接层（FC 层），得到嵌入向量。
损失函数
为了优化 DNNet 框架，这里采用了两个目标函数：对比损失（Contrastive Loss）和
ArcFace 损失。

-- 3 of 8 --

对比损失：对比损失的目标是增加类间距离（负对）并减少类内距离（正对）。它通过欧
几里得距离来判断输入图像对之间的相似性或差异性。
ArcFace 损失：ArcFace 损失通过在角度空间中施加边际惩罚来最大化决策边界，从而提
取出更具区分性的特征。
最终，DNNet 框架通过这两个损失函数的组合来进行统一的端到端优化，从而得到稳定
且区分性强的嵌入向量。
这里是对对比损失（Contrastive Loss）的一个直观描述。类内距离，指的就是相同狗的
鼻纹，不同照片产生向量的距离；类间距离是指不同狗的鼻纹照片产生的向量之间的距
离。
这里是 DNNet 的精度分析。
S is siamese network structure
C is contrastive loss
A is attention module (DAN)
M is margin-based loss (ArcFace).
这里对比了不同 backbone, 是否使用注意力模块和损失优化算法得到的结果。可以看到，
DNNet 使用的方式 Rank 1 精度达到了接近 99%，在各类方法中最高。后面针对不同 FAR
（错误通过率）阈值的比较中，也是在列表中最优秀的
此外，研究还对使用不同注意力模型进行了对比，采用了 DAN 模型的 DNNet 也是最为优
秀的。
我们可以从 ROC 曲线的角度再来看一下结果。ROC 曲线（Receiver operating
characteristic curve) 是评估分类方法阈值表现的一种图表。其中有几个概念需要了解：
True Positive（真正，TP）：将正类预测为正类数.
True Negative（真负，TN）：将负类预测为负类数.
False Positive（假正，FP）：将负类预测为正类数 一 误报（Type lerror）.
False Negative（假负，FN）：将正类预测为负类数 一漏报 （Type ll error）
误识率（FAR）简单地说就是“把不应该匹配的指纹当成匹配的指纹”的比例。
拒识率（FRR）简单地说就是“把应该相互匹配成功的指纹当成不能匹配的指纹"的比例。

-- 4 of 8 --

正识率（TAR）则与拒识率（FRR）相对，也就是应该正确识别的准确率。
从 ROC 曲线上可以看出，这是在误识率（FAR）和正识率（TAR）伤的 trade-off。DNNet
凭借其在误识率（FAR）较低的情况下（也就是容错率低）情况下，优秀的正确识别的概
率，在这些算法中脱颖而出。
为了实验 PetNow 理论及其应用的有效性，我把我的猫的生物信息进行了扫描。app 接受
并识别了 15 张照片，作为它的生物信息。
然后在 app 上，我提交了遗失报告。然后在扫描另外一只猫，扫描过程是非常迅速的，
并且也没有收到笼子等障碍物遮挡的干扰。最终没有匹配到相符的宠物。这个结果是正确
的。
然后，我用我刚才录入信息并报告遗失的猫进行了测试，最终 Pet Now 为我匹配到了两
只可能性较高的猫。
关联度最高的就是我的这只猫，这个是非常准确的；另外是一只在拉斯维加斯的一只叫
Alex 的猫。这只猫的照片质量不是很高，但通过对比其实可以看出两只猫的鼻部的特征
其实是非常相似的，另外两只猫的面部特征也是比较相近的。可以看出 Pet Now 在宠物
特征识别上还是比较可靠的。
另外 Pet Now 也可以通过地图去查看当前区域遗失的猫。不过不是很清楚在查找遗失的
猫的过程中，地理位置是否作为一个因素被参考。这个因素如果被参考，我感觉也是比较
合理的。
下面我们来看一下宠物的健康问题。除去带给宠物本身的不适和痛苦之外，对宠物主人来
说也是一个沉重的经济负担。
比如，这是我在今年上半年某次带我的猫去宠物医院拔牙的账单，包含所有检查及手术费
用一共 4000 多。与之对比的是，我前段时间去三甲医院补了两颗牙，一共也才花了
310。这也正面验证了最开始说到的宠物主人愿意为宠物支付高昂健康费用的说法。
TT Care 就是为了解决这个问题而出现的 App。它是一款 AI 驱动的宠物健康应用程序，曾
获得 2023 年宠物创新奖和福布斯 100 强关注奖。
它允许主人拍摄并上传宠物的眼睛、牙齿、关节等照片和视频。应用程序通过 AI 技术，

-- 5 of 8 --

识别潜在的疾病或异常迹象，并返回结果以及兽医的意见。
这在识别早期健康警示信号和促使及时就医方面有很大帮助。
关于 TT Care 我没有找到太多关于背后实现原理的材料，但根据实际反映出的功能，想必
也是通过大量的宠物正常和患病部位的照片和视频，针对病患类型进行标签和分组，并进
行大量的深度学习和强化训练。
我也对这款 app 进行了试用，发现还是存在很多潜在的问题。
首先目前 TT Care 仅支持对眼部和牙部进行识别，而针对宠物经常出现的消化道，肠道和
皮肤病无法进行分析。
其次识别存在一定挑战，需要摄像头对检测部位对焦 10 秒左右，所以大多数情况下只能
采用强迫手段来控制宠物。识别准确度也不是很高，经常出现无法对焦的情况。
检测报告的结果也比较简单，结果是以患病概率显示，报告描述中的免责叙述也让我对检
测的准确性缺乏信心，目前阶段针对宠物疾病，仍然无法有效脱离兽医诊断。
下面我们切换一下讨论方向，从另一个角度来讨论宠物的定义。从人的角度而言，宠物本
质上是一种给人以情绪价值和抚慰，它既可以是动物，也可以不是动物。比如我们小时候
玩的电子宠物，甚至 windows 上的曲别针，都是宠物的一种形式。
就目前情况而言，机器人宠物通常还是会以猫狗为模拟形态，通过 AI 赋能的形式来模拟
真实宠物的行为和反馈。
机器人宠物非常适合那些希望养宠物，但又无法为宠物提供照顾的群体，比如老年人，行
动不便人群，孩子，以及心理缺陷患者等。
目前机器人宠物主要有两个方向：动作仿真和 AI 驱动。也就是长得像宠物的，和像宠物
一样思考的。下面我们来看两个极端的例子。
这是波士顿动力的机器狗。之前雪黎也曾在 tech share 中分享过机器人的 topic。他现在
由 ChatGPT 驱动，能够理解用户的各项指令和情绪，能够像狗一样行走，跑动，转向，
甚至完成一些真实的狗无法完成的体力劳动。而且它还会说一口标准的英式英语。

-- 6 of 8 --

不过，虽然它很强大，但由于机械仿真技术的限制，它的动作其实和真实的狗差距很大。
其实对于人们来说，它不能算狗，也不能算宠物，更无法为人类带来情绪价值。
Tombot 上一个极端反差的例子。它模拟了活泼小狗的外观和行为，虽然和人类互动的方
式有限，但是因为外观的相似，以及和宠物相似的动作行为，当真实宠物或情感支持动物
不安全或不切实际时，Tombot 可以提供帮助。
研究表明，这类的机器人动物伴侣可以帮助减少痴呆行为，降低人类对精神药物和抗精神
药物的需求。
那么我们能不能在不追求宠物外观相似度的情况下，发明一种形态，能够让人们也认为这
件东西是宠物呢？
这是 LIVING.AI 给出了的答案，他们旗下的拳头产品 - EMO。从名字就可以看出产品的精
确定位 - 为人类提供情绪价值的工具。
EMO 是一个由 AI 驱动的具有独特性格特征的桌面宠物。它能够通过摄像头和声音传感器
感知周围环境，并根据和人类的交互不断学习和强化自己的行为特征。小小的显示器就是
它的脸，通过不同的图案可以表达不同的内容和情绪。EMO 同时内置 ChatGPT，并支持
OTA，可以通过不断的更新提升自己的能力。
我们可以通过一个简单的视频了解一下 EMO。
除 EMO 之外，市面上也有类似的机器人宠物方案。AIBI pocket pet 是一个提及非常迷你
的设备，能够识别人脸，支持语音交互等功能，可以说是轻量化版的 EMO。
除了左侧列出的可旋转摄像头，毫米级雷达等基础配置之外，AIBI pocket pet 的特点就是
非常便携，在某种程度上也确实具备了一定的宠物的特征，可以陪你聊天，陪你出去玩，
看起来也很可爱。非常容易让人联想到功夫熊猫里的螳螂。
除了机器人宠物，AI 宠物方面也有一定的发展。但这个领域的进展不是很多，过于抽象
化的宠物从情感上来说很难获得人类的共情。
做的比较好的一个例子就是 PetGPT。它是一个基于 OpenAI 调优的一个宠物大语言模
型。PetGPT 通过区块链技术加密，保障宠物的归属权和专一性，并加入和游戏和奖励机
制，有点类似于 RPG 游戏的养成玩法，让玩家更有抚养宠物的体验。
为了提升用户的体验，PetGPT 为每个宠物定制独一无二的 NFT，并且允许用户针对宠物
的发展路线进行定制，比如通过 NPC，故事剧情来引导宠物性格的养成。

-- 7 of 8 --

在游戏过程中，玩家可以抚养多个宠物，通过对话不断加强和宠物的默契度，积累等级和
经验。玩家可以进行一系列的宠物训练和游戏任务，就像训练真正的宠物一样。游戏也引
入了疲劳机制，让宠物看起来更加逼真。
我下载了这个 APP 但是没有试用，因为发现想要用它还是有一定的门槛，创建宠物时需
要为宠物创建一个 NFT，每个 NFT 的价格是 0.01 以太币，数字看起来很小但相当于 30
多美元。
最后，回顾前面的内容，这里有一个小小的思考和总结。
针对目前的 PET AI 行业来说，在未来还有很多待解决的问题，但能够看到宠物 AI 市场有
着巨大的潜力，尤其是与人类交互的方式方面，还有很大的空白等待去挖掘。在现在已经
有了很多可以实际落地使用的宠物 AI 产品，这无疑对后续的研究有着很大的促进作用。
人们愿意为宠物进行付费，也能够吸引更多未来的科研和商业投资。
同时这个行业也有很多需要解决的问题。比如针对机器人宠物的立法，规章制度和引导。
如何让 AI PET 在看着像和感觉像直接做取舍，也是一个问题。
最终，其实也是一个核心论题，如何能够让 AI 像动物一样思考？毕竟，我们目前甚至还
没有搞清楚动物是如何思考的，他们所表达的行为，声音和情绪，也是通过人类总结规律
去得出，我们对动物语言的理解，其实就像动物在训练人类社会这个 AI 大模型，我们得
出的结论，说到底也不过动物的训练样本得出的结果，我们在理解动物行为学上其实还有
很长的路要走。

-- 8 of 8 --

