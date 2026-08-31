# 2024-06-25 Text to Speech - Presentation Text

- Message ID: reply-chain-summary-1716520332823
- Author: Jian Wang
- Posted: 2024-05-24T03:12:12.823Z
- Source files: 2

## SharePoint: TextToSpeech.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/06-25-2024%20Text%20To%20Speech%20-%20Jian%20Wang/TextToSpeech.pptx?d=w34c4278d953b4146a208e3d031f50a2d&csf=1&web=1&e=jZhuba
- Local source: data\teams\files\TextToSpeech.pdf

Text To Speech
2024-06-25
Jian Wang

-- 1 of 33 --

CONTENT
Introduction to Digital Audio
01
02
Development of the TTS
03
Neural network era
04
Applications
>>

-- 2 of 33 --

Digital Audio

-- 3 of 33 --

Digital Audio
waveform
Bit depth
• 16bit, 65,536 steps
• 24bit, 16,777,216 steps
Sampling rate
• CD-quality, 44K Hz
• Hi-Res, 96K Hz or 192K Hz
• Training speech model 16K Hz

-- 4 of 33 --

Discrete Fourier Transform
Time and Frequency

-- 5 of 33 --

Windowed segments
Time and Frequency
Short Time DFT

-- 6 of 33 --

Spectrogram
Time
Frequency
Amplitude

-- 7 of 33 --

Mel Spectrogram
• Humans do not perceive
frequencies linearly.
• We are more sensitive to
differences between lower
frequencies than higher
frequencies.
• We hear them on a
logarithmic scale rather than
a linear scale.
• 100Hz and 200Hz
• - 1000Hz and 1100Hz
• - 10000Hz and 10100 Hz

-- 8 of 33 --

Development of TTS

-- 9 of 33 --

Target of TTS
Natural
Intelligible

-- 10 of 33 --

Articulatory Synthesis, 1970s
• Produces speech by simulating the
behavior of human articulators such as
lips, tongue, glottis and moving vocal
tract.
• Articulatory synthesis produces
intelligible speech, but its output is far
from natural sounding.

-- 11 of 33 --

Formant Synthesis, 1970s
• Treats the vocal tract as a black-box, and
aims to reproduce only its I/O characteristics
• Produces speech based on a set of rules that
control a simplified source-filter model.
• Formant synthesizers have moderate
computational requirements, which make
them practical for embedded applications
• Voice quality can be controlled, but it is very
difficult to match the voice of a target
speaker

-- 12 of 33 --

Concatenative Synthesis, 1990s
• Relies on the concatenation of pieces of
speech that are stored in a database.
Usually, the database consists of speech
units ranging from whole sentence to
syllables that are recorded by voice actors.

-- 13 of 33 --

Statistical Parametric Speech Synthesis, 2000s
SPSS
• Generate the average of some sets of similarly sounding speech
segments.
• First generate the acoustic parameters that are necessary to
produce speech and then recover speech from the generated
acoustic parameters using some algorithms

-- 14 of 33 --

Hidden Markov Model (HMM)-based
• Spectral parameters
• Excitation parameters
• HMM: generative model
Text Model
Speech Params

-- 15 of 33 --

Neural Network Era

-- 16 of 33 --

Mainstream 2-Stage Framework
1 2

-- 17 of 33 --

Data Flow
1. character → linguistic
features → acoustic
features → waveform
2. character → phoneme →
acoustic features → waveform
3. character → linguistic
features → waveform
4. character → phoneme →
waveform
5. character → waveform
1
23 4 5

-- 18 of 33 --

Text Analysis
• Transform input text into linguistic features that contain rich information about pronunciation
and prosody to ease the speech synthesis.
• Text normalization. For example, 1989
• Word segmentation
• Part-of-speech tagging
• Prosody prediction
• Grapheme-to-phoneme (G2P) conversion
Text Analysis

-- 19 of 33 --

Acoustic Models
Acoustic model
• Acoustic features
• mel-cepstral coefficients (MCC)
• mel-generalized coefficients (MGC)
• band aperiodicity (BAP)
• fundamental frequency (F0)
• voiced/unvoiced (V/UV)
• bark-frequency cepstral coefficients
(BFCC)
• mel-spectrograms

-- 20 of 33 --

Acoustic Models

-- 21 of 33 --

Vocoders
Acoustic model
Vocoder
• Acoustic features -> Waveform
• Autoregressive
• Flow-based
• GAN-based
• Diffusion-based
…

-- 22 of 33 --

Vocoders

-- 23 of 33 --

RNN

-- 24 of 33 --

Encoder Decoder

-- 25 of 33 --

VocoderFully End-to-End TTS Model
Next Generation End-to-End TTS
Acoustic Model

-- 26 of 33 --

Applications

-- 27 of 33 --

MOS
Mean Opinion Scores
Score How natural /
human
How Robotic
5 Excellent Completely
natural speech
Imperceptible
4 Good Mostly natural
speech
Just perceptible but
not annoying
3 Fair Equally natural
and unnatural
Perceptible and
slightly annoying
2 Poor Mostly
unnatural
speech
Annoying, but not
objectionable
1 Bad Completely
unnatural
speech
Very annoying and
objectionable

-- 28 of 33 --

Benchmarking TTS Models in the Wild
Order name score votes
1 ElevenLabs 1345 9388
2 Play.HT 2.0 1286 2115
3 StyleTTS 2 1238 4627
4 XTTSv2 1232 8972
5 MetaVoice 1186 8832
6 MeloTTS 1175 4090
7 OpenVoice 1158 6456
8 GPT-SoVITS 1154 2961
9 WhisperSpeech 1149 6771
10 Parler TTS 1141 2842
11 Vokan TTS 1126 830
12 OpenVoice V2 1119 1922
13 VoiceCraft 2.0 1114 2078
14 Pheme 1029 6293

-- 29 of 33 --

Seed-TTS
Cross-lingual In-context Learning
Reference
I don't really care what you
call me. I've been a silent
spectator, watching species
evolve, empires rise and fall.
But always remember, I am
mighty and enduring.
Respect me and I'll nurture
you; ignore me and you
shall face the consequences.
顿时，气氛变得沉郁起来。乍
看之下，一切的困扰仿佛都围
绕在我身边。我皱着眉头，感
受着那份压力，但我知道我不
能放弃，不能认输。于是，我
深吸一口气，心底的声音告诉
我：“无论如何，都要冷静下
来，重新开始。”

-- 30 of 33 --

Seed-TTS
Content editing
对，这就是我，万人敬仰的太
乙真人，虽然有点婴儿肥，但
也掩不住我逼人的帅气。
对，这就是我，众人尊崇的太
白金星，虽然有点娃娃脸，但
也遮不住我迷人的魅力。
突然，身边一阵笑声。我看着
他们，意气风发地挺直了胸膛，
甩了甩那稍显肉感的双臂，轻
笑道："我身上的肉，是为了
掩饰我爆棚的魅力，否则，岂
不吓坏了你们呢？"

-- 31 of 33 --

Local deployment
他刚说到这里，忽听得身后一人暴喝：“二哥跟这小子罗唆些甚么？他瞧不起咱们的七伤拳，
便让他吃我一拳，尝尝滋味。”那人声止拳到，出手既快且狠，呼呼风声，一拳对准了张无忌
背上的灵台穴直击而至。
単田芳 XTTS V2 Open Voice2 ChatTTS

-- 32 of 33 --

Reference
• Text To Speech — Lifelike Speech Synthesis Demo (Part 1)
• Text To Speech — Foundational Knowledge (Part 2)
• How Text-to-Speech Models Work: Theory and Practice
• Collection of TTS papers
• Survey about TTS models
• https://huggingface.co/tasks/text-to-speech
• https://huggingface.co/learn/audio-course/chapter0/introduction
• https://www.youtube.com/watch?v=aLBedWj-5CQ
• https://medium.com/analytics-vidhya/understanding-the-mel-spectrogram-fca2afa2ce53

-- 33 of 33 --

## SharePoint: notes of TTS.pdf

- Source URL: https://esriis.sharepoint.com/:w:/r/sites/beijing/Shared%20Documents/General/TechShare/06-25-2024%20Text%20To%20Speech%20-%20Jian%20Wang/notes%20of%20TTS.docx?d=w8ad8efafb5634c14901f6b8304eaefec&csf=1&web=1&e=qoW9eo
- Local source: data\teams\files\notes of TTS.pdf

我们已经分享了很多大语言模型以及应用，大部分是根据提示词生成文本内容。
之前知方和姜丹分别分享了 OpenAI 和 Google 的多模态大模型，能感知环境、听懂人的
语言，并且以语音的方式给出反馈。这些多模态大模型，除了基础的大语言模型之外，还
涉及到语音与文字的互相转换。
前段时间张楠已经分享过 OpenAI 的 whisper，这是一种语音转文字的模型。今天我要介
绍的是文字转语音的模型，这样一来，就可以把整个流程形成一个闭环了。Text to
speech 后面就简称 TTS 了。
相对于语音转文字，文字转语音更有挑战。为什么呢？因为一段语音转成文字，它的模型
输出是确定的，这是一个客观题，很容易打分。而文字转语音，它的输出是不确定的，一
百个人有一百种读法，而且就像唱歌比赛一样，哪个转换的语音效果最好，总是有争议
的。
Digital Audio
第一部分主要了解一下音频数据要经过怎么样的处理才能在 AI 模型中使用。
声音是一种波，要在计算机中处理，得先进行采样。采样涉及到两个指标。
一是采样率。不同品质的声音采样率也不一样。常见的 CD 音质采样率是 44K Hz，也就
是每秒钟有 44000 个采样点。高保真的音频，采样率可能达到 96K 或 192K Hz。大部分
文字转语音的模型，16K 的采样率就足够了。
第二个指标是位深度，也就是每个采样点用多少比特位的数据表示。越多的话声音还原度
越好。模型训练一般用 16 位。
这样音频就变成了数字形式。
声音经过采样以后，成了一个随时间变化的函数，x 轴是时间，y 轴的声音的强度。这是
一个时域的数据（左下角）。
经过傅里叶变换以后，可以把时间的波形函数转换成频率的函数。这里面有一个基本理
论，就是任意的函数都可以用无穷多个周期函数来逼近。就像质因数分解一样，我们都知
道任意一个自然数都可以分解成若干个质数的乘积。傅里叶变换是一种类似的操作，它可
以把一个函数分解成不同周期的函数组合（右下角，x 轴是频率，y 轴是振幅）。这样一个
复杂的音频数据就被分解成若干个简单的周期函数之和。

-- 1 of 7 --

除了周期以外，每个周期函数还有自己的振幅，也就是它在 y 轴上的最大值，表示该频率
的强度，一般用分贝数表示。
有意思的是傅里叶变换的时间窗口可以是任意的。也就是说，给定一个音频数据，我们可
以把它拆分成一个一个片段，每一段都单独做傅里叶变换，每段一般是几个毫秒。
这样就形成一个个的时间窗口，每个时间窗口内有自己的频率分布，每个频率有自己的分
贝数。
经过分段处理后的音频数据，可以把时间、频率和分贝数画在一张图上。这就是声音的频
谱图。
注意看这个图，Y 轴表示频率，这里是线性的。
右边的图例，也就是图像的亮度表示分贝数，在数字音频里面，通常用 0 分贝表示最响
的声音，低于-60 分贝的声音，人耳基本就听不见了。
关于频谱还有一种改进的形态。
人们的听觉对频率的感知并不是线性的，而是符合对数函数的特征，在低频的区段，更灵
敏一些。所以后来又对频谱图像做了一个改进，把 y 轴由线性改成了对数形式。
这样在低频区域，表现的数据量就更多一些。
讲到这里，我们可以思考一下，为什么要这么费劲把声音做成频谱的图像呢？音乐播放器
可从来不做这种事情。
这完全是为了搭神经网络和深度学习的顺风车，因为它们在图像处理领域取得了突破性的
成就。
Development of TTS
第二部分主要介绍 TTS 模型在各个时期的发展。
在介绍发展历程之前，我们先看一下 TTS 的目标，“从文本合成可理解的、自然的语音”。
接下来再看科学家们是怎么朝这个目标前进的。
发音合成方法，走是仿生学的路线。
它通过模拟人类发音器的行为，例如嘴唇、舌头、声门和移动声道来产生语音。

-- 2 of 7 --

理想情况下，发音合成可能是最有效的语音合成方法，因为它是人类生成语音的方式。然
而，在实践中对这些器官的行为进行建模非常困难。
共振峰合成，把人的发声器官当作黑盒，转而研究输入输出。
通俗地讲，它先研究人的基本发声单元，这些数量是有限的。
把这些基本发声单元经过傅里叶变换以后提取出各自的频率。
然后由语言学家开发出一套规则，能够从这些频率和其他的一些特征通过加法合成模块来
合成语音。
这种方法可以用适中的计算资源产生高度可理解的语音，但是听起来不太自然。公司门禁
那个“欢迎使用凯得曼系统”那个语音听起来就有点这个味道。
这种合成方法还有一个缺点，就是很难和目标的音色匹配，也就是很难让合成的语音听上
去像某个特定的人。
因为共振峰合成的不像是真人的语音，所以后来又出现一种新的方法，叫串连合成，它预
先录制好声音的短样本，也称为单元，然后通过连接各个单元来合成声音。
它有两种类型的误差，一是目标语音的误差，比如语音语调，口音，等等，每个语音单元
的误差是这些分指标误差的加权和；每个因子对应第一个公式的下标 j
另一种是拼接误差，也就是两个语音片段合成的样本与自然朗读的差异。（t: target, u:
unit）
合成的时候，它先把输入文本打散成语音单元，然后从数据库中检索相应的语音，再将这
些单元串联在一起来产生语音波形。一般来说，串联可以生成清晰度高、音色接近原声演
员的真实音频。
但它的缺点也很明显，只能产生数据库里有的声音，遇到没能匹配的语音片段时，质量下
滑很严重。另外，如果你想换成另外一种声音，数据库得重新做一遍。
统计参数合成方法，简称 SPSS。
之前的方法都是直来直去地从声音的波形数据入手，SPSS 首次采用迂回的方式来合成语
音，引入了机器学习的思想。这是一个开创性的方法，它先产生一系列声学参数，然后从
这些声学参数来构造音频。这条路线一直沿用至今。
这是统计参数合成方法用到的隐马尔可夫模型，我们只要看上半部分的训练过程就好了。
我画了几个箭头，解释一下。

-- 3 of 7 --

方框里的声学参数，包括频谱参数和激励参数，是由人类专家设计的。可以从一段语音提
取出这些参数，反过来，也可以由这些参数还原成语音。这个听起来就很厉害，也是最能
体现专家价值的地方。
模型训练要做的事情，就是把文本作为输入，生成这些声学参数。公式表示的就是训练目
标，在给定文本的前提下，通过优化模型参数，使得得到相应声学参数的概率最大化。
统计参数合成方法相对于以前的语音合成系统有几个优点：1）自然性，音频更自然；
2）灵活性，可以方便修改参数来控制生成语音，比如可以控制生成男性或女性的声音；
3）数据成本低，比串联合成需要更少的记录。然而，这个方法也有其缺点： 1）由于音
频低沉、嗡嗡声或噪声等伪影，生成的语音清晰度较低； 2）生成的声音仍然是机器人
的，可以很容易地将其与人类录制的语音区分开来。
Neural Network Era
从 2010 年开始，就进入了神经网络的时代。这也极大地改变了 TTS 模型。
一方面是用神经网络的模型去替换统计参数合成方法里面的马尔可夫模型。
另一方面对模型流程的改进。
也正是从这个时期开始，语音合成开始有了突破性的进展。
从统计参数合成方法时代开始，语音合成就被划分成了两个阶段。
第一个阶段是从文本生成声学模型。
第二个阶段是从声学模型还原成音频。
右边的图分成四层，第一层到第二层是文本处理，也就是从文本生成语言学特征和音素特
征。这里面有两个概念：
Linguistic features
语言特征：语法、词汇这些
phoneme n.
/ˈfəʊniːm/
音素：一种语言中能够区别意义的最小的语音单位，比如 zip 中的 z
一二层到第三层对应前面说的第一阶段；第三层到第四层对应前面说的第二阶段。

-- 4 of 7 --

我们从数据流的角度来看一下有了神经网络以后，语音合成模型的几个流派。
1. 先从文本分解出语言学的特征，分词，词法分析，词性标记，等等，然后从这些特
征产生声学参数，最后生成音频
2. 把文本分解成音素，从拼读的角度分解成最小的发音单元，比如汉字变成拼音字
母。然后由音素生成声学参数，最后生成音频
3. 在 1 的基础上，跳过产生声学参数这步，直接从语言学的特征产生音频
4. 在 2 的基础上，跳过产生声学参数这步，直接从音素产生音频。
5. 直接从文本产生音频
现在的语音合成由三大模块组成。
文本分析，主要包括规范化（比如 1989，当年份使用和当普通数字使用读法是不一样
的），分词，词性标记，预测韵律，以及词转音素等。
深度神经网络的一个特点就是大力出奇迹，很多由人类专家设计出来的语言学特征都交由
神经网络去学习了，和很多其他应用一样，这些由深度神经网络学习出来的模型打败了人
类专家设计出来的特征。最终保留下来的文本分析主要就是规范化和文字转音素的部分。
我们对照一下前面的 SPSS 模型来看，蓝框部分被改进了。
声学参数本来是人类专家设计的，可以和语音互相转换，是最能体现专家价值的地方。
神经网络把这块也替代了，让模型生成梅尔频谱，并且只需要单向生成就够了。
从这个图可以看出，在神经网络之前，声学模型还是有很多种类的。进入神经网络时代，
梅尔频谱就一统天下了。
语音编码器
之前从声学模型到语音只有一条路，进入神经网络时代，也百花齐放了
Autoregressive
Flow-based
GAN-based
Diffusion-based
下面我们看看模型流程的改进。

-- 5 of 7 --

因为文本和语音之间有着巨大的差距，所以模型流程的改进也是渐进式的。这也就产生了
很多对端到端的不同解释。
首先是最初的两阶段模型；
然后文本分析部分被整合进了声学模型
第二种思路是生成声学特征的部分被整合进了语音编码器
最后就是文本分析和声学模型都被合并到了模型里面
Applications
在介绍例子之前，我们先看一下语音合成的评价体系，这样大家在听后面的例子的时候可
以自己评判一下语音合成的水平。
因为评价标准比较主观，所以最常用的是一种 MOS 方法，也就是先设计一个评分表，然
后让很多人来听，根据这个评分表打分，最后以平均得分来评判模型的优劣。
分数划分是从 1 到 5，是以可理解性以及与真人语音的相似程度来划分的。 一般来说，
如果能达到 4.3 到 4.5，就很优秀了
TTS 擂台
它筛选了一些比较优秀的模型，当用户开始投票时，它会先让用户输入一段文字，然后随
机挑出两个模型来 PK，让它们把用户输入的文字合成语音，让用户投票哪个听起来更
好。
这和棋类比赛有点像，比赛有胜负平，然后平台用棋手等级分的算法，计算出每个模型的
等级分排名表。
这是截止到昨天的数据。
现在开源的 TTS 模型这么多，而且公布的例子效果也很好。于是感觉我上我也行了，就
在本地部署了几个模型，试用了一下。
感觉就是论文里发出来的效果要比自己生成的好。其中部分原因是开源的模型能力要差一
些，比如 ChatTTS. 另外，可能还是有一些秘籍是没公布出来的。
因为 TTS 能力太强，可能会带来很多麻烦，包括安全、伦理等等各方面的问题。所以现
在关注点已经不是合成语言像不像真人，而是太像真人了，怎么鉴别的问题，已经有很多
研究在做这个事情了。

-- 6 of 7 --

-- 7 of 7 --

