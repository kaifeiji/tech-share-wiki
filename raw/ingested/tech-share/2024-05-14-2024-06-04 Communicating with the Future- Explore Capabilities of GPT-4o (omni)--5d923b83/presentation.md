# 2024-06-04 Communicating with the Future: Explore Capabilities of GPT-4o (omni) - Presentation Text

- Message ID: reply-chain-summary-1715648761186
- Author: Zhifang Wang
- Posted: 2024-05-14T01:06:01.186Z
- Source files: 2

## SharePoint: 20240604 Communicating with the Future- Explore Capabilities of GPT-4o.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/06-04-2024%20Communicating%20with%20the%20Future_Explore%20Capabilities%20of%20GPT-4o%20-%20Zhifang%20Wang/20240604%20Communicating%20with%20the%20Future-%20Explore%20Capabilities%20of%20GPT-4o.pptx?d=w1bc9e57452ab4ff1840902cb58f3576f&csf=1&web=1&e=MR2gcZ
- Local source: data\teams\files\20240604 Communicating with the Future- Explore Capabilities of GPT-4o.pdf

Communicating with the Future:
Explore Capabilities of GPT-4o
6/4/2024
Zhifang Wang

-- 1 of 32 --

Outline
• Introduction to GPT-4o
• Understanding GPT-4o's capabilities
• Challenges and considerations

-- 2 of 32 --

Introduction to GPT-4o

-- 3 of 32 --

Before GPT-4o…
Demo: Gemini Pro 1.5 + Raspberry pi

-- 4 of 32 --

What is GPT-4o?
Demo: Voice variation

-- 5 of 32 --

What is GPT-4o (omni)?
• "o" for "omni"
• OpenAI's new flagship model
• Reasons across audio, vision, and text in real time
• The first natively multimodal model
• Multimodal in, multimodal out
• End-to-end

-- 6 of 32 --

What is GPT-4o?
• Audio
• Responds compared to human response time
• Can pick up on nuances in a voice, generating response in a range of
different emotive styles
• Can handle interruptions
• Text
• Supports 50+ languages
• Matches GPT-4 Turbo performance in English text and code
• Significant improvement in non-English languages
• Vision
• Better performance than GPT-4 Turbo

-- 7 of 32 --

Compared to GPT-4 Turbo
• 2x faster
• 50% cheaper
• gpt-4o: $5/1M tokens (input), $15/1M tokens (output)
• gpt-4-turbo: $10/1M tokens (input), $30/1M tokens (output)
• gpt-3.5-turbo: $0.5/1M tokens (input), $1.5/1M tokens (output)
• 5x higher rate limits
• Improved vision
• Improved non-English language capabilities
• 128K context window, knowledge cut-off date of October 2023

-- 8 of 32 --

Release
• Announced in OpenAI Spring Update (May 13, 2024)
• im-a-good-gpt2-chatbot, im-also-a-good-gpt2-chatbot in LMSYS Chatbot
Arena
• Available in OpenAI API (text, vision)
• Available in ChatGPT
• For free
• Plus users have 5x higher message limits
• Notes
• Audio and video capabilities are not available yet
• Will be available to trusted partners in the API in coming weeks

-- 9 of 32 --

Release
• ChatGPT desktop app for macOS
• GPTs and GPT Store are available for free users
• Improvements to data analysis in ChatGPT

-- 10 of 32 --

Understanding GPT-4o’s Capabilities

-- 11 of 32 --

Audio
Demo: Real-time translation

-- 12 of 32 --

Audio
Demo: Meeting assistant

-- 13 of 32 --

Audio
• Prior to GPT-4o
• 1. Transcribe audio to text; 2. Generate text; 3. Text to speech
• Latencies of 2.8 seconds (GPT-3.5) and 5.4 seconds (GPT-4) on average
• GPT-4o
• Inputs and outputs are processed by the same neural network
• Approx. human response time (avg. of 320 milliseconds, min. 232
milliseconds)
• Input: tone emotion, multiple speakers, background noises
• Output: a range of different emotive styles (e.g. laughter, singing)

-- 14 of 32 --

Video
Demo: Tell feeling by looking your face

-- 15 of 32 --

Video
• Introduction to GPT-4o cookbook
• A video needs to be converted to frames (2-4 frames per second, sampled
uniformly or via a keyframe selection algorithm) to input into the model.

-- 16 of 32 --

Video
Demo: Tutor math problems

-- 17 of 32 --

Video
Demo: Minecraft

-- 18 of 32 --

Text
• 2x faster than GPT-4 Turbo
• New `o200k_base`
tokenizer improves
efficiency for tokenization
and reduction in token usage.

-- 19 of 32 --

Model Evaluations - Text
• Improved Reasoning
• GPT-4o sets a new high-score of
88.7% on 0-shot COT MMLU
(general knowledge questions).
• Gathered with our new simple
evals.

-- 20 of 32 --

Model Evaluations - Audio ASR
• Audio ASR performance
• GPT-4o dramatically improves
speech recognition
performance over Whisper-v3
across all languages,
particularly for lower-resourced
languages.

-- 21 of 32 --

Model Evaluations - Audio Translation
• Audio translation performance
• GPT-4o sets a new state-of-the-
art on speech translation and
outperforms Whisper-v3 on the
MLS benchmark.

-- 22 of 32 --

Model Evaluations - M3Exam
• M3Exam Zero-Shot Results
• M3Exam - The M3Exam
benchmark is both a
multilingual and vision
evaluation, consisting of
multiple choice questions from
other countries’ standardized
tests that sometimes include
figures and diagrams. GPT-4o is
stronger than GPT-4 on this
benchmark across all
languages.

-- 23 of 32 --

Model Evaluations - Vision Understanding
• Vision understanding evals
• GPT-4o achieves state-of-the-
art performance on visual
perception benchmarks. All
vision evals are 0-shot, with
MMMU, MathVista, and
ChartQA as 0-shot CoT.

-- 24 of 32 --

Challenges and Considerations

-- 25 of 32 --

AI Ethics
• Voice "Sky" in ChatGPT and Scarlett Johansson
• OpenAI used a voice in ChatGPT that Scarlett Johansson claims sounds
eerily similar to hers.
• Johansson: Declined OpenAI's offer to lend her voice to ChatGPT in
September 2023.
• Public: Many noted the striking similarity to Johansson's voice,
reminiscent of her role (Samantha) in the movie "Her".
• OpenAI: Stated the voice actor was chosen before contacting Johansson
but paused using Sky's voice out of respect.

-- 26 of 32 --

Energy Consumption
• Scaling law:
• As models scale up, the computational resources and time required for
training increase significantly
• Leads to higher power consumption due to the extensive use of GPUs and
TPUs
• The Obscene Energy Demands of A.I.
• ChatGPT burns 17,000 times more power than an ordinary US family
every day
• Data center electricity consumption was 2.5% of the U.S. total in 2022
and is expected to 7.5% by 2030
• The end of AGI is energy
• Controlled nuclear fusion would power future AI

-- 27 of 32 --

LLM -> Multimodal LLM
Mar.14th
2023
Nov.6th
GPT-4 Turbo Preview
GPT-4 Vision Preview
Apr.9th
GPT-4 Turbo GA
with Vision
May13th
GPT-4o
2025
GPT-4
(demoed vision)
Nov.30th
ChatGPT
(with GPT-3.5)
2024
Dec.6th
Gemini 1.0
Feb.15th
Gemini 1.5
May14th
Gemini 1.5 Flash
Project Astra

-- 28 of 32 --

LLM -> Multimodal LLM
• Google Project Astra in Google I/O 2024
• Jim Fan: One thing Google is doing right: they are finally making
serious efforts to integrate Al into the search box. I sense the
agent flow: planning, real-time browsing, and multimodal input,
all from the landing page. Google's strongest moat is distribution.
Gemini doesn't have to be the best model to be the most used one
in the world.

-- 29 of 32 --

Conclusion
• LLM will be natively multimodal.
• The challenge of practical implementation and real-world
deployment remains substantial.
• We’re looking at the future of interaction between ourselves and
machines.
• Sam Altman: The new voice (and video) mode is the best computer
interface I’ve ever used. It feels like AI from the movies; and it’s still a bit
surprising to me that it’s real.
• The journey towards AI’s full potential is only just beginning.

-- 30 of 32 --

References
• OpenAI. (2024, May 13). OpenAI Sprint Update
• OpenAI. (2024, May 13). Hello GPT-4o
• OpenAI. (2024, May 13). Introducing GPT-4o and more tools to ChatGPT free users
• Sam Altman. GPT-4o
• Microsoft Azure. Exploring the New Frontier of AI: OpenAI's GPT-4-o For Indic
Languages
• OpenAI. (2024, May 8). Introducing the Model Spec
• OpenAI. Introduction to gpt-4o cookbook
• Medium. Unveiling GPT-4o: Pioneering the Next Frontier of AI Language Models
• 硅谷101. 抢电、圈地、对赌，深聊科技巨头的千亿美元AI能源大战

-- 31 of 32 --

Thank you!

-- 32 of 32 --

## SharePoint: Simple notes.pdf

- Source URL: https://esriis.sharepoint.com/:w:/r/sites/beijing/Shared%20Documents/General/TechShare/06-04-2024%20Communicating%20with%20the%20Future_Explore%20Capabilities%20of%20GPT-4o%20-%20Zhifang%20Wang/Simple%20notes.docx?d=w1c71bdf4d59d45cf865dcd975b72202a&csf=1&web=1&e=P1XLAx
- Local source: data\teams\files\Simple notes.pdf

Page1：Cover
人工智能在交通流量管理中的应用
主要探讨人工智能在交通流量管理中的关键应用，包括实时监测、拥
堵检测与缓解以及交通信号优化。
Page2：Outline
1. 实时监测
2. 拥堵检测与缓解
3. 交通信号优化
Page3：Real-time Monitoring
实时监测
Page4：Computer Vision and Deep Learning
实时监测对于有效的交通流量管理至关重要。以下是其工作原理：
• 计算机视觉和深度学习：
• 利用计算机视觉技术，交通摄像头从道路上捕获实时视觉
数据。
• 深度学习算法处理这些数据，检测车辆数量、速度和拥堵
模式。
• 系统持续分析视频数据，提供最新信息。

-- 1 of 9 --

YOLO 卫军
利用上述算法，交通摄像头能够实时检测和识别道路上的车辆
Page5：Vehicle Detection
车辆检测：
算法能够在视频流中检测并标记所有的车辆。每个检测到的车辆会被
一个边界框包围，并标注车辆类别（如汽车、卡车、巴士等）。
Page6：Vehicle Counting
车辆计数：
通过持续监测视频流，算法可以计数通过摄像头视野的车辆数量。这
对于交通流量统计和分析非常有用。
Page7：Vehicle Tracking
车辆跟踪：
算法不仅能检测车辆，还能跟踪每辆车的运动轨迹，确保每辆车在视
频中的位置都被准确记录。这对于了解交通模式和分析交通行为至关
重要。

-- 2 of 9 --

Page8：Real-time Processing
实时处理：
由于算法能够以接近实时的速度处理视频流，交通管理系统可以立即
响应检测到的事件，如交通拥堵或交通违规。
Page9：High Precision Detection
高精度检测：
使用 YOLO 等先进的深度学习模型，算法能够在各种复杂的道路场
景中准确地检测车辆，即使在高密度交通或低光照条件下也能保持高
精度。
Page10：Traffic Flow Maps
交通流量地图：
实时交通流量地图是一种显示当前道路交通情况的地图服务。这类地
图通常会使用不同的颜色或符号来表示道路上的交通密度，例如绿色
表示畅通，黄色表示轻度拥堵，橙色表示中度拥堵，红色表示严重拥
堵。这些地图可以帮助司机选择最佳的行车路线，避开拥堵，节省时
间。

-- 3 of 9 --

Page11：
• 通过整合多个数据源（摄像头、GPS 设备、道路传感器），生成
实时交通流量地图。
• 这些地图显示拥堵区域、交通密度和潜在瓶颈。
• 管理部门可以利用这些地图做出明智决策，并迅速应对变化的
情况。
Page12：Congestion Detection and Alleviation
• 拥堵检测与缓解
• 预测和管理拥堵对于流畅的交通至关重要
Page13：Congestion Prediction
拥堵预测

-- 4 of 9 --

Page14：Machine Learning Models
机器学习模型
Page15：Data Analysis
数据分析：机器学习模型使用大量历史交通模式数据来学习和预测未
来的拥堵情况。
Page16：Algorithms
算法：采用各种算法，如回归分析、神经网络和决策树，以发现数据
中的模式和相关性。
通过收集交通流量、车速和拥堵水平等实时数据。
这些数据与历史交通模式数据一起输入到机器学习模型中
这些模型使用各种算法来分析数据并识别模式，例如，它们可能预测
到一场重要的体育赛事将导致某些路线的交通量增加，从而让管理部
门采取预防措施，如调整交通信号或提供替代路线以减轻拥堵
Page17：Considerations
还有一些需要考虑的因素

-- 5 of 9 --

Page18：
时间：交通模式会随着时间、周几和季节变化而变化。
天气条件：天气对交通流量有显著影响，如雨、雪和雾会导致不同程
度的拥堵。
特殊事件：如音乐会、体育比赛和公共假日等事件会引发异常的交通
高峰。
Page19：Mitigation Measures
缓解措施
Page20：
• 提前检测 有助于采取积极措施减少拥堵影响。
• 路线优化：导航系统可以向司机建议绕开预期拥堵的替代路线。
• 变速限制：根据交通状况调整限速。
• 事故管理：迅速响应事故或道路封闭，及时清理现场，恢复正
常交通。
• 交通管理：基于预测的拥堵情况，管理部门可以调整红绿灯时
间、开放额外车道或部署交通人员。
• 公众预警：通过应用程序或公共公告向司机提前发出警告，避

-- 6 of 9 --

免特定路线。
Page21：Traffic Signal Optimization
交通信号优化
Page22：Adaptive Algorithms
自适应算法：
1. 人工智能算法根据实时交通数据动态调整信号灯时长。
2. 绿灯/红灯的持续时间优化，以最小化等待时间。
3. 系统从模式中学习，适应不断变化的交通状况。
Page23：Signal Coordination
• 信号协调
• 绿波路段：通过协调多个连续交通信号灯的切换时间，使车辆
可以在主要道路上连续通过多个交叉口而无需频繁停车。
• 自适应信号控制：利用实时交通数据，动态调整信号灯时间，
以适应不断变化的交通流量。

-- 7 of 9 --

Page24：Signal Cycle Adjustment
信号周期调整：
• 高峰时段与非高峰时段：在高峰时段延长绿灯时间，以应对大
量车辆的通行需求；在非高峰时段缩短绿灯时间，减少等待时
间。
• 特定方向优先：根据交通流量的方向性特点，适当延长特定方
向的绿灯时间，提高主要流向的通行效率。
Page25：Traffic Priority
交通优先权：
• 公共交通优先：对公共交通车辆（如公交车、急救车）提供优
先通行权，减少这些车辆的延误。
• 行人优先：在行人流量较大的区域，为行人提供更长的绿灯时
间，确保行人安全和便捷通行。
Page26：Video
视频分享 Data From Sky TrafficSurvey 产品

-- 8 of 9 --

Page27：Video
Data From Sky FLOW 框架
智能的实时单一交通框架，适用于所有任务。允许从普通视频流创建
一个超级智能的多传感器解决方案
Page28：Video
亮灯分析布尔诺的街道
Page29：References
• https://docs.ultralytics.com/
• https://docs.ultralytics.com/guides/instance-segmentation-and-
tracking/#what-is-instance-segmentation
• https://www.youtube.com/watch?v=nsrKyNINgVU
• https://www.mdpi.com/1424-8220/24/2/642
• https://datafromsky.com/trafficsurvey
Thanks

-- 9 of 9 --

