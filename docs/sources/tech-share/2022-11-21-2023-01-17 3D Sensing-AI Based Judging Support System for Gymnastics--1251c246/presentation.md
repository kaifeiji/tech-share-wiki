# 2023-01-17 3D Sensing/AI Based Judging Support System for Gymnastics - Presentation Text

- Message ID: reply-chain-summary-1668997383390
- Author: Jia Cheng
- Posted: 2022-11-21T02:23:03.390Z
- Source files: 1

## SharePoint: techshare jia 2023.pptx

- Source URL: https://esriis.sharepoint.com/sites/beijing/Shared%20Documents/Tech%20Share%20(news,%20not%20the%20meeting)/techshare%20jia%202023.pptx
- Local source: data\teams\files\techshare jia 2023.pptx

## Slide 1

AI Based Judging Support System for Gymnastics
Jia
Cheng
2023.01.31

## Slide 2

Artisti
c
Gymnastics
Artistic gymnastics is a sports event with a long history. As early as 1896, there was a gymnastics event in the first Olympic Games.
2
2012
London Olympic Games BB final on YouTube's Olympic Channel.
2
times
world
uneven
bar
champion
韦筱圆

## Slide 3

The problems of Human-based Judging
As a consequence of human biases, the sport of gymnastics has had to deal with several judging scandals in its history
.
1

## Slide 4

Mistake Gave Paul Hamm Gold
in
2004
Olympic
Games
After reviewing a tape of the all-around, FIG officials determined Yang should have been awarded a start value of 10. With the extra 0.10, he would have finished with 57.874 points and defeated Hamm by 0.051.
Three judges were suspended, but the FIG said results would not be changed and Hamm would keep his gold medal.
4

## Slide 5

Such bias can be based on
Nationality, reputation order of performance.
Gymnast
’s
appearance and popularity
.
The viewing position of the judges and fatigue can play a role in the evaluation of gymnasts.
Others.
5

## Slide 6

Gymnastics
elements
are divided into different difficulty groups according to the difficulty, the lowest group A, the highest group
J
, the score of group A is 0.1
.
The score for
a
routine
= D
score
+ E
score
– deduction
.
D points = sum of 10 (8) highest difficulty group scores + connection
values
+ 2.0 specific points + dismount reward points
E points = 10 - deduction for each action (0.1 0.3 0.5 1.0)
6

## Slide 7

Audiences
There are many gymnastics elements, and each element has a lot of deductions, which makes it difficult for ordinary audiences to understand the game;
Broadcast
The referee's scoring time is very long, which is not conducive to the broadcast of the game.
7
Disadvantages

## Slide 8

Artificial Intelligence to the rescue
T
he FIG (International Gymnastics Federation) and Fujitsu are collaborating to develop a new judging system that should be free of bias.
8

## Slide 9

What is Judging Support System(JSS)?
2

## Slide 10

10
T
he JSS captures Artistic Gymnastic movements and transmits the images and data to a computer that projects a graphic 3D image of the gymnast's performance.
Fujitsu's judging support system for Gymnastics has officially used at the 49th Artistic Gymnastics World Championships.

## Slide 11

3 Usage Scenarios
Judging
"Support" – Judges
Judging Support
With 360 degrees 3DCG data
Training
"Perform" – Gymnasts
Same system as the World
Championships for training
Contents
"View" – Spectators
Enriching contents with 3D data
New viewing experience for fans
11

## Slide 12

Architecture
Capturing 3D Data
Capture 3D data of gymnasts‘ performance markers.
Skeleton Recognition
AI analyses the position of athletes’ joints and tracks the movement of the human body.
Data Matching
AI recognizes the performed elements and checks them with the element’s dictionary(database).
Multi-Angle View
Display the performance in 360 degrees to check the angles and distances of each element.
Element Recognition
Display the D-score as well as the name of performed elements, symbol marks, etc.
12

## Slide 13

Place your screenshot here
13

## Slide 14

The technologies behind.
3
During the competition, data was fed from the sensors to the deep learning workstation, equipped with an
NVIDIA TITAN GPU
, with
cuDNN
-based software for inference, that measured and analyzed speeds, angles, and skeletal positions of the athletes in real time.

## Slide 15

The technologies
3D
laser
scanning.
R
eal-time
keypoint
detection.
Deep
learning
(
cuDNN
).
Action Recognition
.
15

## Slide 16

Two main types of 3D scanning
TIME-OF-FLIGHT
T
ime-of-flight scanning can occur at a great distance and is often used for larger scanning jobs, such as a building or vehicle.
The way they make these measurements is through a LiDAR system.
TRIANGULATION
Triangulation uses trigonometry to get the most accurate dimensions of the object.
As the distance and the angle between the laser and the camera are known, the scanner can calculate the distance to the object and then begin taking the measurements of the entire object
.
The scanner takes its measurements by emitting a laser line.
What Is 3D Laser Scanning Technology?
16

## Slide 17

Real-time
keypoint
detection
In the following, we will cover the following:
Pose Estimation
What is
OpenPose
?
How does it work?
How to Use
OpenPose
?
17

## Slide 18

Pose Estimation
I
t is a set of data points that can be connected to describe an individual’s pose
;
Each data point in the skeleton can also be called a part or coordinate, or point
;
A relevant connection between two coordinates is known as a limb or pair
;
18

## Slide 19

What’s
OpenPose
?
OpenPose
is a real-time multi-person human pose detection library that has for the first time shown the capability to jointly detect the human body, foot, hand, and facial
keypoints
on single images.
OpenPose
is capable of detecting a total of 135
keypoints
.
The method is the winner of the COCO 2016
Keypoints
Challenge and is popular for its decent quality and robustness to multi-person settings.
19
Keypoints
detected by
OpenPose
on the Coco Dataset.

## Slide 20

What are the
features of
OpenPose
?
20
3D triangulation with multiple camera views
Real-time 3D single-person
keypoint
detections
OpenPose
Real-time 2D multi-person
keypoint
detections
Flir
camera compatibility
15,18,27-keypoint body/foot
keypoint
estimation
70 face
keypoint
estimation
21 hand
keypoint
estimation
Single-person tracking for speeding up the detection and visual smoothing
Calibration toolbox for the estimation of extrinsic, intrinsic, and distortion camera parameters

## Slide 21

How
to
Use
OpenPose
Lightweight
OpenPose
Lightweight
OpenPose
is a heavily optimized
OpenPose
implementation to perform real-time inference on CPU with minimal accuracy loss.
It detects a skeleton consisting of
keypoints
and the connections between them to determine human poses for every single person in the image.
The pose may include multiple
keypoints
, including ankles, ears, knees, eyes, hips, nose, wrists, neck, elbows, and shoulders.
21
Hardware and Camera
OpenPose
supports video input from images, videos, and camera streams of webcams,
Flir
/Point Grey cameras, IP cameras (CCTV), and custom input sources (such as depth cameras, stereo lens cameras, etc.)
Hardware-wise,
OpenPose
supports different versions for Nvidia GPU (CUDA), AMD GPU (OpenCL), and non-GPU (CPU) computing. It can be run on Ubuntu, Windows, Mac, and Nvidia Jetson TX2.
OpenPose
was licensed under a license that allows free non-commercial use.

## Slide 22

How
to
Use
OpenPose
The fastest and easiest way to use
OpenPose
is using a platform like
Viso
Suite
This end-to-end solution provides everything needed to build, deploy and scale
OpenPose
applications.
22

## Slide 23

How Does
OpenPose
Work?
23
The
OpenPose
Pipeline consists of multiple sequential tasks:
1
Acquisition of the entire image as input (image or video frame)
2
Two-branch CNNs jointly predict confidence maps for body part detection
3
Estimate the Part Affinity Fields (PAF) for parts association
4
Set of bipartite matchings to associate body parts candidates
5
Assemble them into full-body poses for all people in the image

## Slide 24

NVIDIA
cuDNN
The NVIDIA CUDA® Deep Neural Network library (
cuDNN
) is a GPU-accelerated library of primitives for
deep neural networks
.
cuDNN
provides highly tuned implementations for standard routines such as forward and backward convolution, pooling, normalization, and activation layers.
It allows users to focus on training neural networks and developing software applications rather than spending time on low-level GPU performance tuning.
cuDNN
accelerates widely used deep learning frameworks, including
Caffe2
,
Chainer
,
Keras
,
MATLAB
,
MxNet
,
PaddlePaddle
,
PyTorch
, and
TensorFlow
.
24

## Slide 25

cuDNN
Key Features
Tensor Core acceleration for all popular convolutions including 2D, 3D, Grouped, Depth-wise separable, and Dilated with NHWC and NCHW inputs and outputs
Optimized kernels for computer vision and speech models including
ResNet
,
ResNext
,
EfficientNet
,
EfficientDet
, SSD,
MaskRCNN
,
Unet
,
VNet
, BERT, GPT-2, Tacotron2 and
WaveGlow
Supports FP32, FP16, BF16 and TF32 floating point formats and INT8, and UINT8 integer formats
Arbitrary dimension ordering, striding, and sub-regions for 4d tensors means easy integration into any neural net implementation
Speed up fused operations on any CNN architecture
25

## Slide 26

Place your screenshot here
26
Understanding Human Activity Recognition
the task of classifying or predicting the activity/action being performed by someone is called Activity recognition
.
Human Activity Recognition
is a type of time series classification problem
where you need data from a series of timesteps to correctly classify the action being performed.

## Slide 27

H
ow was Human Activity Recognition traditionally solved?
The most common and effective technique is to attach a wearable sensor
on to a person.
T
hen train a temporal model like an LSTM on the output of the sensor data
Here the person’s movement in
x,y,z
is the direction and his angular velocity is being recorded by the accelerometer and the gyroscope sensor in the smartphone.
27

## Slide 28

Video Classification Methods:
In this section we will take a look at some methods to perform video classification
28

## Slide 29

Method 1: Single-Frame CNN:
T
he most basic implementation of video classification is using an image classification network.
R
un an image classification model on every single frame of the video.
A
verage all the individual probabilities to get the final probabilities vector.
29

## Slide 30

Method 2: Late Fusion:
The only difference is that in the Single-Frame CNN approach, averaging across all the predicted probabilities is performed once the network has finished its work.
I
n the Late Fusion approach, the process of averaging (or some other fusion technique) is built into the network itself.
A Fusion layer is used to merge the output of separate networks that operate on temporally distant frames. It is normally implemented using the max pooling, average pooling or flattening technique
.
30

## Slide 31

Method 3: Early Fusion:
T
he temporal dimension and the channel (RGB) dimension of the video are fused at the start before passing it to the model which allows the first layer to operate over frames and learn to identify local pixel motions between adjacent frames.
An input video of shape (T x 3 x H x W) with a temporal dimension, three RGB channel dimensions, and two spatial dimensions H and W, after fusion, becomes a tensor of shape (3T x H x W).
31

## Slide 32

Method 4: Using CNN with LSTM’s:
The idea in this approach is to use convolutional networks to extract local features of each frame.
The outputs of these independent convolutional networks are fed to a many-to-one multilayer LSTM network to fuse this extracted information temporarily.
32

## Slide 33

Method 5: Using 3D CNN’s / Slow Fusion :
This method is also called the  Slow Fusion approach. Unlike Early and Late fusion, this method fuses the temporal and spatial information slowly at each CNN layer throughout the entire network.
33

## Slide 34

Method 6: Using Pose Detection and LSTM:
U
se an off the shelf pose detection model to get the key points of a person’s body  for each frame in the video.
U
se those extracted key points and feed them to an LSTM network to determine the activity being performed in the video.
34

