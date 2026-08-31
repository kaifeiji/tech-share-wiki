# 2022-04-26 AR placement type - Presentation Text

- Message ID: reply-chain-summary-1647312613234
- Author: Li Xian
- Posted: 2022-03-15T02:50:13.234Z
- Source files: 1

## SharePoint: Li Xian-20220426.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/04-26-2022%20AR%20Placement%20Type%20-%20Li%20Xian/Li%20Xian-20220426.pptx?d=w8c53fa31860f42278442be7e55106610&csf=1&web=1&e=m8iJVQ
- Local source: data\teams\files\Li Xian-20220426.pdf

AR placement type
L i Xi an
04 /26/ 2022

-- 1 of 51 --

Features of AR
·
Combination of virtual and real
·
real-time interaction
·
Seamless

-- 2 of 51 --

Application
scenarios
AR placement type

-- 3 of 51 --

Features of AR
·
Stochastic
·
Knowledge
·
Home
·
Game
·
Interactive

-- 4 of 51 --

Interactive Frames
and Nodes
AR placement type

-- 5 of 51 --

Application scenarios AR placement type
*Note：Scene construction is a process driven by AR technology, which facilitates the stable integration of the model with the real
environment. First, let the mobile phone camera know the surrounding environment, find the plane where the model is placed, and
then put the model down.
Initial startup Scene construction
Application launch
Content guide
Model loading
Technical preparations
Environmental recognition
Model placement
Model interaction
Displacement
Zoom
Rotate
Checked
Delete
Abnormal situation
Model is missing
Model out of the screen
Exit &back

-- 6 of 51 --

Node Analysis and Design
Recommendations for
Initial Startup

-- 7 of 51 --

Node Analysis and Design Recommendations for Initial Startup
The role of the initial start-up
User understanding material preparation
⚫ Help users to quickly recognize the APP and
establish a preliminary impression
⚫ Assist to enhance the subsequent experience
immersion
⚫ APP content loading, such as model, light and other
material loading and rendering
⚫ Preparing for AR technology

-- 8 of 51 --

Node Analysis and Design Recommendations for Initial Startup
The role of the initial start-up
Open AR Scan plane
Start page
Brand appears
Atmosphere
Guide pages
Product description
Security advice
Experience
suggestion
Trial guide
…
loading page
Model loading
Material rendering
UI
light
…

-- 9 of 51 --

Node Analysis and Design Recommendations for Initial Startup
Definition and design form of startup page
design content 1: Brand appears design content 2: Atmosphere

-- 10 of 51 --

Node Analysis and Design Recommendations for Initial Startup
Definition and design form of startup page
design content 1: Brand story design content 2: Atmosphere

-- 11 of 51 --

Node Analysis and Design Recommendations for Initial Startup
The definition and design form of the guide page
design content 1: Product description design content 2: Supplementary information
design content 3 Experience suggestion design content 4: Background story design content 5: Trial guide

-- 12 of 51 --

Node Analysis and Design Recommendations for Initial Startup
The definition and design form of the guide page
design content 1:
Product description
design content 2:
Supplementary information
design content 3:
Experience suggestion
design content 4:
Background story

-- 13 of 51 --

Node Analysis and Design Recommendations for Initial Startup
Loading page definition and design form
design content 1: Progress bar design content 2: Copywriting
design content 3: Transition design content 4: Download design content 5: Silent
*Note: It is recommended to use AR applications such as Jigspace, Lego AR, and AliceARQuest for experience.

-- 14 of 51 --

Node Analysis and Design Recommendations for Initial Startup
Initial Startup Design Principles and Recommendations
Discretionary choice Immersion appointment
⚫ The first step in the initial launch design is to select
the design content and form according to the
application type
⚫ Startup page design goal-oriented, not
procrastinating or boring
⚫ The design of the guide page is simple and direct, and the
multi-dimensional design method is used to increase the
richness of the guide information
⚫ Loading page design gives priority to imperceptible
loading, otherwise different forms are used according to
the loading time
Simple and direct

-- 15 of 51 --

Node analysis and
design suggestions for
scene construction

-- 16 of 51 --

Node analysis and design suggestions for scene construction
The role of scene construction
1. Identify planes in the real environment 2. Placing the model on the plane

-- 17 of 51 --

The role of plane recognition and the complete node
1. Establish 3D coordinate
system based on mobile
phone
3. Establish square meters	2. Feature point detection
Node analysis and design suggestions for scene construction

-- 18 of 51 --

Action guidance Plane recognition
succeeded
Plane recognition
The role of plane recognition and the complete node
plane recognition
exception
⚫ Bootstrap content
⚫ Design advice
⚫ Design advice ⚫ Design advice ⚫ prompt strategy
⚫ language design
⚫ Design form
Node analysis and design suggestions for scene construction

-- 19 of 51 --

The main guide content is:
guide the user to move the
phone towards a plane in any
direction, so as to recognize
the plane.
Action guide definition and design form
Node analysis and design suggestions for scene construction

-- 20 of 51 --

Animation class combination guide
Visually display the actions that users need to do
with moving pictures, and supplemented by text
descriptions, which is clear and intuitive.
Action guide definition and design form
Node analysis and design suggestions for scene construction
Voice class combination guide
Visual + auditory dual-channel prompts make
information more effective.

-- 21 of 51 --

Animation class combination guide
Action guide definition and design form
Node analysis and design suggestions for scene construction
Voice class combination guide

-- 22 of 51 --

Motion transition
Definition and Design Form in Plane Recognition
Node analysis and design suggestions for scene construction
Visual recognition progress
The state of the plane being recognized is
represented by dynamic effects such as feature
point flashing and plane extension.
The status is represented by quantifying the
progress of plane recognition, allowing users to
clearly understand the status stage they are in.

-- 23 of 51 --

Motion transition
Definition and Design Form in Plane Recognition
Node analysis and design suggestions for scene construction
Visual recognition progress

-- 24 of 51 --

Flat visualization
The Definition and Design Form of Plane Recognition Success
Node analysis and design suggestions for scene construction
Visualization of where the model is placed
The recognized plane is directly visualized
through the UI layer, such as using UI forms
such as grids.
Visualize the identified plane parts through the
UI side of the model placement position, which
naturally connects with the next step.

-- 25 of 51 --

Flat visualization
The Definition and Design Form of Plane Recognition Success
Node analysis and design suggestions for scene construction
Visualization of where the model is placed

-- 26 of 51 --

Reason and Design of Plane Recognition Abnormality
Node analysis and design suggestions for scene construction
Too dim light overexposure lack of texture blurry image

-- 27 of 51 --

Reason and Design of Plane Recognition Abnormality
Node analysis and design suggestions for scene construction
Targeted tips
Prompt the user to adjust the lighting
Prompt users to avoid exposure
Prompt the user to change the plane
to scan
Prompt users not to move
the phone too quickly
Speaking Suggestions
Please use it in a well-lit environment
Please try another plane
Please move your phone slowly
Please try another direction
Too dim light
Overexposure
Few flat features
blurry image
Abnormal situation
Suggestion 1: Targeted prompts for speech suggestions
Can't find plane?
Please move the phone slowly, try to use it in a place with good ambient light, and try it in another direction
Suggestion 2: Summarizing Prompt Talking Suggestions

-- 28 of 51 --

Design principles and suggestions for plane identification
Node analysis and design suggestions for scene construction
⚫ Action guidance needs to be natural, intuitive and easy to learn. Reduce user cognitive costs.
⚫ Real-time feedback of recognition status, which can be in the form of vision, sound or even
vibration. Give users a sense of control and control.
⚫ A fault-tolerant design is required. Avoid user frustration from identifying failures.
⚫ Consistency of design form. The design forms of action guidance and abnormal prompts need to
be matched to ensure the consistency of the design.

-- 29 of 51 --

1. Definition and role of model placement
Node analysis and design suggestions for scene construction
Automatic placement
After the plane is detected, the model
automatically appears in the scene
without the user having to do anything.
Click Manual Placement
After the plane is detected, the user
needs to tap the screen to trigger
model placement.
Drag and drop to place manually
After the plane is detected, drag the
model from the model library on the
screen onto the plane.

-- 30 of 51 --

Definition and role of model placement
Node analysis and design suggestions for scene construction
Automatic placement
Click Manual Placement
Drag and drop to place manually

-- 31 of 51 --

2. Design content and suggestion of placement location
Node analysis and design suggestions for scene construction
Best location design
In automatic placement scenarios and
partial click-triggered placement scenarios, it
is recommended to set a default optimal
position for the model.
Placeable area design
In the drag and drop scene, it is
recommended to set a placeable area for
the model.
Best position for the model Placeable area
Furthest
Nearest

-- 32 of 51 --

Node analysis and design suggestions for scene construction
When making a specific placement location design, the following factors need to be considered
The model is fully rendered The interaction distance is
appropriate
The layout of scene
elements is logical.

-- 33 of 51 --

Design analysis and
experience suggestions for
model interaction

-- 34 of 51 --

The current model interaction mainly uses two-dimensional interaction on the screen to drive the model in the AR three-dimensional
scene, thereby interacting with the model. The screen two-dimensional interaction design mainly uses two-dimensional gestures and
interface controls to achieve the purpose of interaction.
Design analysis and experience suggestions for model interaction

-- 35 of 51 --

Design analysis and experience suggestions for model interaction
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
Design analysis and experience suggestions for model interaction
Interaction definition and design form of model movement
3D space coordinate system in mobile phone screen

-- 36 of 51 --

Design analysis and experience suggestions for model interaction
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
Design analysis and experience suggestions for model interaction
4. Where to go
Interaction definition and design form of model movement
1. Press and hold with one finger
to move left and right
2. Press and hold with one finger
to move back and forth 3. Press and hold with one finger to
move up and down
5. Interface rocker

-- 37 of 51 --

Design analysis and experience suggestions for model interaction
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
Design analysis and experience suggestions for model interaction
3. Where to go
Interaction definition and design form of model movement
1. Press and hold the XZ axis with
one finger to move
2. Press and hold the Y-axis with
one finger to move
4. Interface rocker

-- 38 of 51 --

Design analysis and experience suggestions for model interaction
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
Design analysis and experience suggestions for model interaction
Interactive definition and design form of model rotation
1. Twist with two fingers in
clockwise/anticlockwise direction
2. Two-finger swipe left/right 3. Swipe left/right with one finger

-- 39 of 51 --

Design analysis and experience suggestions for model interaction
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
Design analysis and experience suggestions for model interaction
Interactive definition and design form of model rotation
1. Twist with two fingers in
clockwise/anticlockwise direction
2. Two-finger swipe left/right

-- 40 of 51 --

Design analysis and experience suggestions for model interaction
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
Design analysis and experience suggestions for model interaction
Interactive definition and design form of model scaling
1. Pinch to expand/pinch to zoom 2. Drag the slider to zoom 3. Fixed zoom factor button

-- 41 of 51 --

Design analysis and experience suggestions for model interaction
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
Design analysis and experience suggestions for model interaction
Design principles and recommendations for model interaction
1
Define the interaction degrees of
freedom according to the needs
of the model
2
Gestures are simple and intuitive
3
Gesture design should be
matched and not conflicted

-- 42 of 51 --

Design analysis and experience suggestions for model interaction
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
Design analysis and experience suggestions for model interaction
Interactive definition and design form of model scaling
1. Drag the slider to zoom 2. Fixed zoom factor button

-- 43 of 51 --

Design analysis and
experience suggestions for
exception handling

-- 44 of 51 --

Design analysis and experience suggestions for exception handling
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
1. Definition and design content of abnormal situations in AR
Browsing the web –
network exception
Login account –
password abnormal
AR scene

-- 45 of 51 --

Design analysis and experience suggestions for exception handling
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
1. Definition and design content of abnormal situations in AR
1. Model out of the screen 2. Model lost reset

-- 46 of 51 --

Design analysis and experience suggestions for exception handling
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
1. Definition and design content of abnormal situations in AR
1. Back to AR scene again 2. Reset the model position

-- 47 of 51 --

Design analysis and experience suggestions for exception handling
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
1. Definition and design content of abnormal situations in AR
Plane recognition failure guide

-- 48 of 51 --

Design analysis and experience suggestions for exception handling
Use two-dimensional gestures to drive the displacement of the model in the three-dimensional space on
the X-axis, Y-axis, and Z-axis
2. Design principles and recommendations for abnormal situations
⚫ Timely guide users to find the model
⚫ Guide users with easy-to-use interactions
⚫ Preserve continuity
⚫ Avoid awkwardness
⚫ Pay attention to the design form to be consistent

-- 49 of 51 --

Reference：
⚫ https://baijiahao.baidu.com/s?id=1674338927852494208&wfr=spider&for=pc
⚫ https://www.cnwebe.com/articles/140726.html
⚫ https://zhuanlan.zhihu.com/p/32098329
⚫ https://developers.google.cn/ar/design

-- 50 of 51 --

Thanks！

-- 51 of 51 --

