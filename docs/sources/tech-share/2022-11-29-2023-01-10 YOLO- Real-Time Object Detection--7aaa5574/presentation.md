# 2023-01-10 YOLO: Real-Time Object Detection - Presentation Text

- Message ID: reply-chain-summary-1669695804324
- Author: Jun Wei
- Posted: 2022-11-29T04:23:24.324Z
- Source files: 1

## SharePoint: 2023-01-10 YOLO (Jun Wei).pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/01-10-2023%20YOLO%20-%20Jun%20Wei/2023-01-10%20YOLO%20(Jun%20Wei).pptx?d=wff6b3d7a74dc4325be7dddc87e2b5d1a&csf=1&web=1&e=3hcgI0
- Local source: data\teams\files\2023-01-10 YOLO (Jun Wei).pdf

YOLO
Real-Time Object Detection
1/10/2023 Jun Wei

-- 1 of 30 --

-- 2 of 30 --

Agenda
What is YOLO
Computer vision and
Machine learning
Object Classification and
Localization
YOLO Algorithm
Demo

-- 3 of 30 --

What is YOLO?
YOLO is an abbreviation for the
term ‘You Only Look Once’.
This is an algorithm that detects
and recognizes various objects
in a picture (in real-time).
Object detection in YOLO is
done as a regression problem
and provides the class
probabilities of the detected
images.

-- 4 of 30 --

-- 5 of 30 --

Joseph Redmon
Published <You Only Look Once: Unified,
Real-Time Object Detection> in 2016.
Got <OpenCV People’s Choice Award> in
CVPR 2016.
Published <YOLO9000>, got <Best Paper
Honorable Mention> in CVPR 2017.
Published <YOLOv3> in 2018.
Got <Google PhD Fellowship> in 2018.
Stopped doing CV research in 2020.

-- 6 of 30 --

Comparison to Other Detectors

-- 7 of 30 --

YOLO YOLO

-- 8 of 30 --

Computer vision and Machine learning
Convolutional
Neural Network
(CNN)

-- 9 of 30 --

车牌识别系统

-- 10 of 30 --

gray open bin
cannyclose	find
车牌定位

-- 11 of 30 --

字符识别
Cut character Templated
Matching
Nearest
character
Find
Feature Point

-- 12 of 30 --

KNN
The k-nearest neighbors algorithm
(k-NN) is a non-parametric
supervised learning method.

-- 13 of 30 --

KNN
A1 A2
A3 A4
A5	[0.56,0.55,0.40,0.57,0.52]
P

-- 14 of 30 --

Neural Network

-- 15 of 30 --

Convolutional Neural Network

-- 16 of 30 --

-- 17 of 30 --

-- 18 of 30 --

Back to YOLO
Speed: This algorithm improves the speed of detection
because it can predict objects in real-time.
High accuracy: YOLO is a predictive technique that
provides accurate results with minimal background errors.
Learning capabilities: The algorithm has excellent
learning capabilities that enable it to learn the
representations of objects and apply them in object
detection.

-- 19 of 30 --

How the YOLO works

-- 20 of 30 --

P
x
y
w
h
c1
c2
c3
Bounding boxes

-- 21 of 30 --

IOU(Intersection over Union)

-- 22 of 30 --

NMS(non-maximum suppression) 非极大值抑制

-- 23 of 30 --

Residual block
Bounding box
P
x
y
w
h
c1
c2
c3
P
x
y
w
h
c1
c2
c3
P
x
y
w
h
c1
c2
c3

-- 24 of 30 --

-- 25 of 30 --

-- 26 of 30 --

-- 27 of 30 --

-- 28 of 30 --

Demo

-- 29 of 30 --

Thanks
Jun Wei
jwei@esri.com
https://blog.csdn.net/xiexu911/article/details/80609298
https://blog.csdn.net/jjw_zyfx/article/details/121692780
https://blog.csdn.net/qq_41498261/article/details/121983012
https://www.section.io/engineering-education/introduction-to-yolo-
algorithm-for-object-detection

-- 30 of 30 --

