# 2024-04-09 Google GraphCast - Presentation Text

- Message ID: reply-chain-summary-1707823943100
- Author: Jun Wei
- Posted: 2024-02-13T11:32:23.100Z
- Source files: 1

## SharePoint: 2024-04-09 GraphCast (Jun Wei).pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/04-09-2024%20GraphCast%20-%20Jun%20Wei/2024-04-09%20GraphCast%20(Jun%20Wei).pptx?d=wa23b7cf789924d7a822b9927da19c64f&csf=1&web=1&e=35DQcF
- Local source: data\teams\files\2024-04-09 GraphCast (Jun Wei).pdf

1
21
Esri Beijing R&D Center TechShare: GraphCast
GraphCast
Learning skillful medium-range global weather forecasting
4/9/2024 Jun Wei

-- 1 of 21 --

2
21
Esri Beijing R&D Center TechShare: GraphCast
Agenda
Summary of weather forecast
An overview of GraphCast
How does it work
Other similar products
Graph Neural Networks
Limitations and key next steps
Resources

-- 2 of 21 --

3
21
Esri Beijing R&D Center TechShare: GraphCast
Summary of weather forecast

-- 3 of 21 --

4
21
Esri Beijing R&D Center TechShare: GraphCast
NWP (Numerical Weather Prediction)
• Collect the current weather observations
• Updated prediction equations with history data (made by meteorology expert)
Three famous organizations
• ECMWF (HRES)
• NOAA
• UKMO

-- 4 of 21 --

5
21
Esri Beijing R&D Center TechShare: GraphCast
Google DeepMind: Our state-of-the-art model delivers 10-day weather predictions at unprecedented
accuracy in under one minute

-- 5 of 21 --

6
21
Esri Beijing R&D Center TechShare: GraphCast
For inputs, GraphCast requires just two sets of data:
• the state of the weather 6 hours ago, and the current state
of the weather.
• The model then predicts the weather 6 hours in the future.
This process can then be rolled forward in 6-hour increments
to provide state-of-the-art forecasts up to 10 days in advance.

-- 6 of 21 --

7
21
Esri Beijing R&D Center TechShare: GraphCast
online demo
https://charts.ecmwf.int/products/graphcast_medium-mslp-wind850

-- 7 of 21 --

8
21
Esri Beijing R&D Center TechShare: GraphCast
Data
ERA5 reanalysis
Assimilation is still NWP-based!
Massive dataset
• 1979 – 2018
• Size: 35TB
High-quality data
Compute
32 TPUs
Increase in scale in ML models
Parallel compute
1 min on 1 TPU vs 1h on 10k CPU
Deep Learning algorithms
Graph Neural Networks
Encoded inductive biases
Locality
Equivariance
Tensor Processing Unit GNN	ERA5 is produced by ECMWF
GraphCast

-- 8 of 21 --

9
21
Esri Beijing R&D Center TechShare: GraphCast
Weather data is very large by ML standards
GraphCast Model:
⚫ Works at 0.25 °latitude/longitude resolution:
✓ 360 * 4 * 180 * 4 = 1440 * 720 = 1,036,800
⚫ Predicts 6 atmospheric variables with 37 vertical levels + 5 surface variables:
✓ 37 *6 + 5 = 227 variables
✓ 3x more variables than previous ML baselines
⚫ Predicts 10 days at 6h resolution: 10 * 4 = 40 frames
✓ 235M values/frame * 40 frames = 9.4B values (about 35GB)

-- 9 of 21 --

10
21
Esri Beijing R&D Center TechShare: GraphCast
Encoder-Processor-Decoder
Encoder dog (99%)
cat (1%)
Encoder Decoder
GraphCast is a sophisticated machine learning model that leverages Graph Neural
Networks (GNNs) in an “encoder-processor-decoder” framework.

-- 10 of 21 --

11
21
Esri Beijing R&D Center TechShare: GraphCast
GraphCast
Three main components:
• Encoder maps input to a
multi-mesh
• Processor message-passing
over mesh
• Decoder maps back to the
state space
Multi-mesh
Iteratively refined icosahedron
41k nodes, 328k edges

-- 11 of 21 --

12
21
Esri Beijing R&D Center TechShare: GraphCast
Development phase:
• Architecture and hyperparameter search, etc
• Choose training protocol, stopping criteria, etc
• Freeze protocol
Test phase:
• Re-train with data up to evaluation period (2018)
Training GraphCast
Training takes 3 weeks on 32 Cloud TPU v4 devices
Once trained, generating a 10-day forecast with GraphCast takes 1 minute on a Cloud TPU v4 device
ECMWF’s HRES takes about 1 hour on a 11000-core HPC cluster, though of course it’s higher resolution

-- 12 of 21 --

13
21
Esri Beijing R&D Center TechShare: GraphCast
Name Company arXiv GitHub
Watch/Fork/Star
FourCastNet Nvidia 2022.2 22/111/424
PanguWeather Huawei 2022.11 14/171/904
GraphCast Google 2023.8 69/493/4100
Other similar products
Nvidia and Huawei have all released models in the past year.
GraphCast outperforms the best of them (Huawei’s PanguWeather) on 99% of targets.

-- 13 of 21 --

14
21
Esri Beijing R&D Center TechShare: GraphCast
GNN (Graph Neural Networks)

-- 14 of 21 --

15
21
Esri Beijing R&D Center TechShare: GraphCast
Social networks as graphs
Social networks are tools to study patterns in collective behaviour of people,
institutions and organizations.
Six degrees of separation is the idea that all people are six or fewer social connections away from
each other. As a result, a chain of "friend of a friend" statements can be made to connect any two
people in a maximum of six steps. It is also known as the six handshakes rule.

-- 15 of 21 --

16
21
Esri Beijing R&D Center TechShare: GraphCast
GNN Predictions
1
2
3
45

-- 16 of 21 --

17
21
Esri Beijing R&D Center TechShare: GraphCast
Graph-valued data in the wild

-- 17 of 21 --

18
21
Esri Beijing R&D Center TechShare: GraphCast
Limitations and key next steps
⚫ Lower resolution
• HRES operates at ~0.1°horizontal resolution, while GraphCast operates at 0.25 °
• This choice was due to ERA5 being 0.25°resolution, and the ~6x memory footprint of
operating at 0.1°
• Hardware/engineering improvements should allow us to go to 0.1° soon though
⚫ RMSE training objective encourages spatial blurring
• Because of predictive uncertainty, GraphCast expresses its uncertainty via blurring
• Perturbed ensembles and probabilistic predictions may allow GraphCast to capture
uncertainty while preserving highest frequencies
⚫ Longer range forecasts.
• Current we train and evaluate on 10-day forecasts, but there's no reason we can't push
this longer

-- 18 of 21 --

19
21
Esri Beijing R&D Center TechShare: GraphCast
应当指出，对于多数显示出混沌的非线性系统来说，要给它精确选定初始
条件并确定其结果，在实际上是办不到的，因为这种系统的运动具有显著
的随机性。例如地球表面附近的大气层就是个相当复杂的非线性系统，而
大气环流、海洋潮汐、太阳活动等因素的某些偶然变化，都会使仅仅靠求
解气象方程来精确预报天气成为不可能和不现实的事。
——马文蔚《物理学（第六版）》
Weather forecast and Chaos
The Butterfly Effect is the
idea that one small effect
could have large
consequences.

-- 19 of 21 --

20
21
Esri Beijing R&D Center TechShare: GraphCast
Unknown areas

-- 20 of 21 --

21
21
Esri Beijing R&D Center TechShare: GraphCast
Thanks
• https://deepmind.google/discover/blog/graphcast-ai-model-for-faster-and-more-
accurate-global-weather-forecasting/
• https://github.com/google-deepmind/graphcast
• https://www.ecmwf.int/en/forecasts/dataset/machine-learning-model-data
• https://charts.ecmwf.int/products/graphcast_medium-mslp-wind850
• https://zhuanlan.zhihu.com/p/625790751
• https://blog.csdn.net/zuiyishihefang/article/details/134680239

-- 21 of 21 --

