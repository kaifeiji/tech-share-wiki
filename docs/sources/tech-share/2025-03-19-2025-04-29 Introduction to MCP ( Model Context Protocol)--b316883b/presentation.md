# 2025-04-29 Introduction to MCP ( Model Context Protocol) - Presentation Text

- Message ID: reply-chain-summary-1742346819160
- Author: Allen Zhang
- Posted: 2025-03-19T01:13:39.160Z
- Source files: 1

## SharePoint: AllenZhang-techshare-AI in satellite imagery.pdf

- Source URL: https://esriis.sharepoint.com/:b:/s/beijing/EUU8D_p6BVhNkOMvaAf5Ij0B-_zwiMsJfnLvRPovnIwuSg?e=qNUjbO&isSPOFile=1&xsdata=MDV8MDJ8fDkyNWI2NzZiMDhhOTRhYjVhZWRiMDhkZDg2YzRkNjYxfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2Mzg4MTQ5MDIxMjQ5MTY0NDN8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxMM1JsWVcxekx6RTVPbVEwT0RVMVpEUTFNREUwWmpSa1pEbGlNRFU0TURreE1XVXdObUl4TVRKalFIUm9jbVZoWkM1emEzbHdaUzlqYUdGdWJtVnNjeTh4T1RveE5tTmpPR1F5TWpka056TTBORFUzT1RFeU5XSTJNVEUzWW1SaE1XSTJaVUIwYUhKbFlXUXVjMnQ1Y0dVdmJXVnpjMkZuWlhNdk1UYzBNak0wTmpneE9URTJNQT09fDNhNmI2ZWM4MmMyYTRhZDFhZWRiMDhkZDg2YzRkNjYxfGYwZDk0OTc1YzI3NjQxZjY4MjRlNDdlYzcxZWZiNTBi&sdata=bHp3N3F6MmtBRnE4THZyOXJ0YmtQTlNwOGI3RUVFcHpCWk9NSnV2UUh4Yz0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\AllenZhang-techshare-AI in satellite imagery.pdf

AI model’s metrics and
engineering considerations
in satellite imagery analysis

-- 1 of 33 --

Introduction
What is satellite imagery?
How we analyze it?
Practical and doable ways
2
4
1 Metrics
How to choose an AI model?
Strategies and skills.
Engineering
3
References Share
5
Table of contents

-- 2 of 33 --

Introduction
1
What is satellite imagery? How we analyze it?

-- 3 of 33 --

1. Introduction – First pic of earth (1946)
General Electric V-2 No.13

-- 4 of 33 --

Vulcan Point —— An Island in a Lake on an Island in a Lake on an Island
1. Introduction – Vulcan Point

-- 5 of 33 --

1. Introduction – Alphabet of earth
By Adam Voiland Design by Jesse Allen & Paul Przyborski

-- 6 of 33 --

1. Introduction – Applications
Natural Resource
Forest, Grassland, Desert,
Lake, River
City Plan
Buildings, Roads,
Vegetation
Argriculture
Farmland, Fishpond,
Facility
Emergency
Earthquake, Land Slide,
Debris Flow, Forest Fire
Environment
Landfill, Water Quality,
Mine Restoration
National Security
Airport, Port, Campus

-- 7 of 33 --

1. Introduction –Image analysis tasks
Image Classification
Semantic Segmentation
Object Detection
Change Detection

-- 8 of 33 --

Metrics
2
How to choose an AI model? Strategies and skills.

-- 9 of 33 --

2. Metrics – How to evaluate
● Choose models by multiple metrics, just like how we choose computers
● Task specific:
● Accuracy for classification
● mAP for object detection
● fps for real-time, low-latency detection
● Dataset specific:
● MS Coco metrics – mAP | AP50 | AP75 | APS | APM | APL

-- 10 of 33 --

2. Metrics – Confusion Matrix & Accuracy
● Based on classification prediction,
we can construct a confusion matrix
● Binary classification for example
● Positive – is | Negative – not
● True – √ | False – ×
● TP(37) + TN(48) = 85
● FP(8) + FN(4) = 12
● Accuracy = 85 / ( 85 + 12) = 87.6%
not a cat × is a cat √
not a cat √ is a cat ×

-- 11 of 33 --

2. Metrics – Precision & Recall
● Multi-class classification
● y – Truth | x – Prediction
● Accuracy = diagonal / all = 65%
● Cat column – Prediction
● Precision = 8 / 9 = 88.9%
● Cat row – Truth
● Recall = 8 / 10 = 80%
● Strike a balance: Precision & Recall
Recall: 80%
Precision: 88.9%
1 2 5 2
0 4 5 1
0 2 6 2
0 2 2 6
Recall: 10%
Precision: 100%
10 0 0 0
10 0 0 0
10 0 0 0
10 0 0 0
Recall: 100%
Precision: 25%

-- 12 of 33 --

2. Metrics – F-score & F1-score
● F1 score is the harmonic mean of Recall and Precision
● F1 score balances out the strengths of Recall and Precision
● The bigger, the better.
β = 1

-- 13 of 33 --

2. Metrics – Confidence & PR curve & AP & mAP
● Order by confidence → PR curve
● AP is the area under PR curve
● mAP is the mean of all APs
Image Prediction Confidence Precision Recall
1 TP 95% 1 0.1
2 TP 95% 1 0.1
3 TP 91% 1 0.2
4 TP 88% 1 0.3
5 TP 84% 1 0.4
6 FP 80% 0.8333 0.4
7 TP 78% 0.8671 0.5
8 TP 74% 0.875 0.6
9 FP 71% 0.75 0.7
10 TP 70% 0.8 0.8

-- 14 of 33 --

2. Metrics – Object detection on Coco
MS Coco metrics – mAP

-- 15 of 33 --

2. Metrics – IoU & AP50 & AP75
● AP50 is AP@IOU=0.5
● AP75 is AP@IOU=0.75
● Use AP50 if you only cares about box hit rate
● Use AP75 if you need more accurate boxes

-- 16 of 33 --

2. Metrics – APS & APM & APL
APS for small images
< 32²
APM for medium images
32² - 96² APL for large images
> 96²

-- 17 of 33 --

2. Metrics – Summary
● Object detection on COCO dataset
● Confusion Matrix & Accuracy
● Precision & Recall
● Confidence & PR curve & AP & mAP
● IOU & AP50 & AP75
● APS & APM &APL
● Frameworks and tools can automatically generate metrics and visualization
● We learn metrics’ meaning and make right choices
● Don’t fixate on the exactly top model, top 5 will do
● Spend time to build high quality dataset

-- 18 of 33 --

Engineering
3
Practical and doable ways

-- 19 of 33 --

3. Engineering – GPU
● Normal model size: params(100M) * 2(Float16) / 1024 / 1024 = 190MB
● Normal image data size: 30000 * 30000 * 3 * 1B(8-bit) / 1024 /1024 = 2.6GB
● Memory for middle process and calculation
● Memory size for AI inference: (190MB + 2.6GB) * 2 = 5.58GB
● Memory size for AI training: (190MB + 2.6GB) * 10 = 27.9GB
● Training need a A100 40GB version($17209.99)
● It’s expensive for small businesses

-- 20 of 33 --

3. Engineering – GPU: How to reduce data size
● Resample image from 30000² to 1000²
● Resample will lose information
● Suitable for big objects, e.g. stadiums

-- 21 of 33 --

3. Engineering – GPU: How to reduce data size
● For large size images
● And small objects
● Use a sliding window
● Inference on each
● Combine results

-- 22 of 33 --

Center pivot irrigation systems
250m /pixel	120m /pixel	100m /pixel	60m /pixel	30m /pixel	15m /pixel	10m/pixel
3. Engineering – Various spatial resolutions
● The lower spatial resolution, the lower
image definition
● Same object has fewer pixels in low
resolution
● Different pixel size affects feature study
in the model training
● Unstable feature results in low accuracy
● For better results, we should use high-
resolution images as possible
● 0.3m - $8/km²

-- 23 of 33 --

3. Engineering – Different bit depths
● Bit depth is the amount of detail in each pixel expressed in units of bits.
● 16-bit for 65536 colors, 8-bit for 256 colors, 4-bit for 16 colors
● Pixel values is quite different, must normalize before training
16-bit 4-bit	8-bit

-- 24 of 33 --

3. Engineering – Diverse bands and combinations
and Resolut ion Central
Wavelength Descript ion
B1 60 m 443 nm
Ultra Blue
(Coastal and
Aerosol)
B2 10 m 490 nm Blue
B3 10 m 560 nm Green
B4 10 m 665 nm Red
B5 20 m 705 nm Visible and Near
Infrared (VNIR)
B6 20 m 740 nm Visible and Near
Infrared (VNIR)
B7 20 m 783 nm Visible and Near
Infrared (VNIR)
B8 10 m 842 nm Visible and Near
Infrared (VNIR)
B8a 20 m 865 nm Visible and Near
Infrared (VNIR)
B9 60 m 940 nm Short Wave
Infrared (SWIR)
B10 60 m 1375 nm Short Wave
Infrared (SWIR)
B11 20 m 1610 nm Short Wave
Infrared (SWIR)
B12 20 m 2190 nm Short Wave
Infrared (SWIR)
● Sentinel-2 Multispectral Imager (MSI)
● 13 spectral bands in different wavelength
ranges
● Ultra Blue (B1)
● Visible: blue (B2), green (B3), red (B4)
● Visible & Near-infrared (B5 – B8a)
● Short Wave Infrared (B9 – B12)

-- 25 of 33 --

3. Engineering – Diverse bands and combinations
Atmospheric
Penetration Atmospheric Removal Chlorophyll Index Snow / Cloud Color Infrared
False Color Agriculture Index Stack (NDVI,
NDWI, NDSI) Natural Color,
Pansharpen Natural Color
NDMI NDSI NDVI NDWI Panchromatic And
Pansharpened
Shortwave Infrared Thermal Thermal Infrared 1 Thermal Infrared 2 Vegetation Analysis

-- 26 of 33 --

3. Engineering – Seasonal & regional changes

-- 27 of 33 --

3. Engineering – Complexity of satellite imagery
● Resolution: 100m | 30m | 10m | 1m | 0.5m | 0.3m
● Bit depth: 16-bit | 8-bit | 4-bit
● Satellite: Sentinel | Landsat | Gaofen | …
● Band combination: Natural | False | NDMI| NDSI | NDVI | NDWI | …
● Season: Spring | Summer | Autumn | Winter
● Region: Asia | North America | South America | Europe | Siberia | Africa | …

-- 28 of 33 --

Resolution
Bit depth
Satellite
Band combination
Season
Region
Target
3. Engineering – A mighty warrior vs many minions
● A big and general model for all classes
● Many small models for specific single class

-- 29 of 33 --

3. Engineering – System design
Sample Management
• Store and manage samples
• Provide unified API for sample acquiring
Model Training
• Automatic training by rules and plans
• Output model metrics for reference
Production Line
• Model inference initial results
• Human review and labeling
Resolution
Bit depth
Satellite
Band combination
Season
Region
Target

-- 30 of 33 --

4 References
1. satellite-image-deep-learning. (n.d.). GitHub. https://github.com/satellite-image-deep-learning
2. Andonians, V. (2023, January 27). Four key metrics for evaluating AI models - Cognaize - Medium. Medium.
https://medium.com/cognaize/four-key-metrics-for-evaluating-ai-models-5b4f93b93a13
3. Ghosh, S. (2023, September 29). The Ultimate Guide to Evaluation and Selection of Models in Machine Learning. neptune.ai.
https://neptune.ai/blog/ml-model-evaluation-and-selection
4. Krishnamurthy, S. (2023, December 8). AI Performance Metrics: The Science & Art of Measuring AI - Version 1. Version 1.
https://www.version1.com/blog-ai-performance-metrics-the-science-and-art-of-measuring-ai/
5. Lipponen, A. (2018, June 15). Comparison of spatial resolutions in satellite images. Medium.
https://medium.com/@anttilip/comparison-of-spatial-resolutions-in-satellite-images-3185963a2e96
6. Liu, Y. (2020, May 18). The confusing metrics of AP and MAP for object detection / instance segmentation. Medium.
https://yanfengliux.medium.com/the-confusing-metrics-of-ap-and-map-for-object-detection-3113ba0386ef
7. NASA Earth Observatory. (n.d.). Reading the ABCs from Space. https://earthobservatory.nasa.gov/features/ABC
8. Nighania, K. (2021, December 7). Various ways to evaluate a machine learning model’s performance. Medium.
https://towardsdatascience.com/various-ways-to-evaluate-a-machine-learning-models-performance-230449055f15
9. Roboflow. (2023, May 25). How to choose the best computer Vision model for your project [Video]. YouTube.
https://www.youtube.com/watch?v=CilXrt3S-ws
10. Satellite Band Combinations: Analytical Methods for Imagery. (n.d.). EOS Data Analytics. https://eos.com/make-an-analysis/
11. Sharma, A. (2022, July 14). Mean Average precision (MAP) using the COCO evaluator - PyImageSearch. PyImageSearch.
https://pyimagesearch.com/2022/05/02/mean-average-precision-map-using-the-coco-evaluator/
12. State of satellite imagery. (n.d.). https://landscape.satsummit.io/distribution/key-concepts.html
13. Student Slideshow: The Change of Seasons: Views from Space | NASA/JPL Edu. (2019, August 27). NASA/JPL Edu.
https://www.jpl.nasa.gov/edu/learn/slideshow/the-change-of-seasons-views-from-space/

-- 31 of 33 --

5 Share
● llamafile – A single executable LLAMA model
● https://simonwillison.net/2023/Nov/29/llamafile/
● LLM Visualization – LLM principles step-by-step
● https://bbycroft.net/llm

-- 32 of 33 --

Slidesgo Flaticon
Freepik
CREDITS: This presentation template was created by
Slidesgo, including icons by Flaticon, infographics &
images by Freepik
Thank you!

-- 33 of 33 --

