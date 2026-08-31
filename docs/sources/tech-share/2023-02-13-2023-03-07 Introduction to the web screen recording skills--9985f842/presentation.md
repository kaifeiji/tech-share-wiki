# 2023-03-07 Introduction to the web screen recording skills - Presentation Text

- Message ID: reply-chain-summary-1676254708866
- Author: Liwu Fu
- Posted: 2023-02-13T02:18:28.866Z
- Source files: 1

## SharePoint: Introduction to Web Screen Recording Technology.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/03-07-2023%20Introduction%20to%20Web%20Screen%20Recording%20Technology%20-%20Liwu%20Fu/Introduction%20to%20Web%20Screen%20Recording%20Technology.pptx?d=wa131e5db1cca485d98d6310d2f94758a&csf=1&web=1&e=9Zrr4p&xsdata=MDV8MDF8fGMyZDNlZTI5MDQzMDQ2NDFjZTZiMDhkYjFlYjQyZWUxfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzgxMzc1MzE0MzI1NTQwOTF8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxNVFkzT0RFMU5qTTBNVGs0TXpzeE5qYzJNalUwTnpBNE9EWTJPekU1T2pFMlkyTTRaREl5TjJRM016UTBOVGM1TVRJMVlqWXhNVGRpWkdFeFlqWmxRSFJvY21WaFpDNXphM2x3WlE9PXw5Y2ZjMjhlMDFjM2E0NmU2Y2U2YjA4ZGIxZWI0MmVlMXwwNTgxMTk3ZGQwY2M0NjAyOTU2NjRhYWEwOGY4NGE1YQ%3D%3D&sdata=aWN6YVVNZVNjU1hDZmh4K3d3SDVuMnVScVBhMTFrNGdXa2h0OTBSWDRNOD0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\Introduction to Web Screen Recording Technology.pdf

Introduction to
Web Screen Recording Technology
Liwu Fu
2023.3.7

-- 1 of 39 --

Preface
What’s screen recording
Examples of screen recording:
• Teams meeting share screen
• MacOS/iOS record screen
• Online classroom teaching
Wikipedia: Screen recording, also known as screencast or screen capture, is a digital
recording of computer screen output. Compare with screenshot, which generates a single
picture of a computer screen, and screen recording is essentially a movie of the changes
over time that a user sees on a computer screen, that can be enhanced with audio narration
and captions.

-- 2 of 39 --

Preface
What’s web screen recording
What are the main characteristics of web screen recording compared with normal screen
recording?
• Environment: browser (desktop, mobile), app webview container
• Content: Web page
• Resolution: Front-end technology

-- 3 of 39 --

Application scenarios
Sensitive recording vs non-sensitive recording
• Sensitive recording screen generally means that the user will be recorded into video by
obtaining the user's authorization or notifying the user that the next operation will be
recorded, and the user has the right to turn off the interrupted recording screen during the
recording process. That is, whether before or during screen recording, users can always
decide whether screen recording can be carried out.
• Non-sensitive recording screen refers to recording the user's actions on the page without
the user's perception.

-- 4 of 39 --

Application scenarios
Non-sensitive
• Record the way the customer uses products, for analyzing and optimizing.
• Collect the operation path of the user when encountering a bug, and reproduce it.
• Record the execution of E2E test in CI environment.
Sensitive
• Making product tutorials video
• Real-time collaborative scene, live teaching
• Financial: record users sign agreements

-- 5 of 39 --

Technical resolutions
The solutions for web screen recording
• WebRTC
• Canvas
• DOM based

-- 6 of 39 --

WebRTC

-- 7 of 39 --

WebRTC
Background
• WebRTC (Web Real-Time Communication) is a technology that enables Web applications
and sites to capture and optionally stream audio and/or video media, as well as to
exchange arbitrary data between browsers without requiring an intermediary. The set of
standards that comprise WebRTC makes it possible to share data and perform
teleconferencing peer-to-peer, without requiring that the user install plug-ins or any other
third-party software.
• Survey123 realizes the functions of taking photos and audio recording through WebRTC
• Demo: https://www.discountspig.com/game/record.html (need vpn)

-- 8 of 39 --

WebRTC
Background
2017.11, the W3C WebRTC 1.0 draft was officially finalized. 2021.1, WebRTC was released
as the official standard by W3C and IETF (WebRTC 1.0: Real-Time Communication
Between Browsers).
Several advantages of WebRTC:
• Real-time: allows network applications or sites to establish peer-to-peer connections
between browsers without the help of media to realize the transmission of video stream
and/or audio stream or other arbitrary data.
• No dependency: no plug-ins or third-party software need to be installed.
• Protocol: It includes multiple protocol standards including media, encryption, transport
layer, etc., and a set of JavaScript based APIs. It includes audio and video acquisition,
encoding and decoding, network transmission, display and other functions.
• Compatibility: mainstream browsers support WebRTC standard API.

-- 9 of 39 --

WebRTC
Screen recording API
• Navigator.mediaDevices.getDisplayMedia: prompts the user to select and authorize to
capture the displayed content or part of the content (such as a tab/window/screen) in a
MediaStream. This media stream can then be recorded using the MediaStream Recording
API or transmitted as part of a WebRTC session.
• MediaRecorder: The MediaStream Recording API consists of a main interface,
MediaRecorder, which is responsible for all the work of getting data from MediaStream and
passing it to you for processing. Data is passed through a series of dataavailable events,
which have become the format declared when you create MediaRecorder. You can then
further process the data or write it to a file as needed.

-- 10 of 39 --

WebRTC
Navigator.mediaDevices.getDisplayMedia
In webRTC, there are two types of constraints: video constraints
and audio constraints.
Common video constraints are:
• width
• height
• AspectRatio: Aspect ratio
• frameRate
• FacingMode: camera flipping (front and rear camera) (This
configuration is mainly for mobile end, because the browser only has
front camera)
• ResizeMode: Whether to trim
Common audio constraints include:
• Volume: volume
• SampleRate: sample rate
• SampleSize: sample size
• NoiseSuppression: noise reduction
• Latency: latency (according to different scenarios, the smaller the
latency, the better the experience)
• ChannelCount: mono/dual channel
The MediaStream interface is a stream of media content. A
stream contains several tracks, such as video and audio tracks.

-- 11 of 39 --

WebRTC
Navigator.mediaDevices.getDisplayMedia
• Trigger the pop-up window to obtain
user authorization, and choose which
tab/window/screen for recording.

-- 12 of 39 --

WebRTC
MediaRecorder
MimeType specifies the encoding type of
video and audio after acquisition, and can
specify the encoder.
• mimeType: 'video/webm; codecs=vp8'
• mimeType: 'video/mp4;
codecs="avc1.424028, mp4a.40.2”’
• Codec level can use hardware
acceleration
Start recording media. When this method
is called, you can set a millisecond value
for the timeslice parameter. If you set this
millisecond value, the recorded media will
be divided into separate blocks according
to the value you set, instead of recording
an unusually large block of content by
default.

-- 13 of 39 --

WebRTC
Flow chart

-- 14 of 39 --

WebRTC
Browser compatibility

-- 15 of 39 --

WebRTC
FFMPEG.WASM
• ffmpeg.wasm is a pure WebAssembly /
JavaScript port of FFmpeg. It enables
video & audio record, convert and
stream right inside browsers.
• Support browser and node

-- 16 of 39 --

Canvas

-- 17 of 39 --

Canvas
Core concept
• When a user is browsing the
page, draw a DOM snapshot
sequentially every some time,
and then combine the
screenshots into a screen
recording video.
• Snapshot methods
- html2canvas
- dom-to-image

-- 18 of 39 --

Canvas
html2canvas
• The script allows you to take "screenshots" of webpages or parts of it, directly on the users
browser. The screenshot is based on the DOM and as such may not be 100% accurate to
the real representation as it does not make an actual screenshot, but builds the screenshot
based on the information available on the page.
• The script traverses through the DOM of the page it is loaded on. It gathers information on
all the elements there, which it then uses to build a representation of the page. In other
words, it does not actually take a screenshot of the page, but builds a representation of it
based on the properties it reads from the DOM.

-- 19 of 39 --

Canvas
html2canvas limitations
• it is only able to render correctly properties that it understands, meaning there are many
CSS properties which do not work
• The canvas drawing instruction may differ slightly from the DOM rendering result
• Resources such as images need to follow the same origin policy. Resources that do not
allow cross-domain access will not be rendered. The same applies to the resources used
by the canvas element in the document.

-- 20 of 39 --

Canvas
Dom-to-image
• dom-to-image is a library which can turn arbitrary DOM node into a vector (SVG) or raster
(PNG or JPEG) image, written in JavaScript.
• Core concept： SVG <foreignObject> tag, ForeignObject can embed XHTML in svg.

-- 21 of 39 --

Canvas
Dom-to-image how it works
• Recursively clone dom nodes, where
- Convert canvas to image object
- Extract the calculated style of the element and insert it into the new style label. For ": before,: after" pseudo elements, their
styles will be extracted, placed in the new style name and inserted into the new style label for use by the node to which they
belong.
- Process input content and svg.
• Insert font
- Get all style sheets and process them as arrays, extract and include rule. type===CSSRule. FONT_ FACE_ RULE rules, and
then extract rules containing src.
- Download the resource, convert it to dataUrl and give it to src.
• Processing pictures
- All images are processed as dataUrl
• Serialize the dom node as a string, and then embed the converted string in the foreignObject. ForeignObject can
embed XHTML in the svg, and then process the svg as dataUrl data.
• Render the processed dataUrl data with canvas.
• Finally, got the canvas.

-- 22 of 39 --

Canvas
problems
In order to make the generated video smoother, we need to generate at least 24 frames in a
second, that is, 24 screenshots
• Each time the screenshot is generated, it needs to traverse all the DOM nodes, which
consume a lot of resources.
• When using server generating video, all screenshots need to be transmitted through the
network, and the transmission volume is large.
• Generating video requires a certain performance loss on both the client and the server.

-- 23 of 39 --

Canvas
Other snapshot methods
Unlimited browser environment
• puppeteer： follow DevTools protocol, can be used to capture screen and generate pdf
• Survey123 use it to print map

-- 24 of 39 --

DOM based

-- 25 of 39 --

DOM based
Core concept
• Snapshot + Operation sequence
• Snapshot: record the DOM state of the initial page or the DOM state at a specific time
• Operation sequence: The subsequent collection is the operation instructions at different
time points or the change of a certain DOM at a certain time as an incremental snapshot.
On the basis of the original snapshot, the DOM data parsed according to the behavior is
continuously added, and the subsequent snapshot is constructed to reduce the amount of
data.
• Playback: restore the snapshot, and then overlay the operation sequence according to the
time line

-- 26 of 39 --

DOM based
rrweb
rrweb refers to 'record and replay the web', which is a tool for recording and replaying users'
interactions on the web.
rrweb is mainly composed of 3 parts:
• rrweb-snapshot, including both snapshot and rebuilding features. The snapshot is used to
convert the DOM and its state into a serializable data structure with a unique identifier; the
rebuilding feature is to rebuild the snapshot into corresponding DOM.
• rrweb, including two functions, record and replay. The record function is used to record all
the mutations in the DOM; the replay is to replay the recorded mutations one by one
according to the corresponding timestamp.
• rrweb-player, is a player UI for rrweb, providing GUI-based functions like pause, fast-
forward, drag and drop to play at any time.

-- 27 of 39 --

DOM based
rrweb flowchart
It is somewhat similar to the way of video encoding and decoding, constrast to key frame + inter-
frame change

-- 28 of 39 --

DOM based
rrweb serialization
• Why: rrweb record and replay are independent of each other. The intermediate data needs
to be able to be persistent and can be played independently without relying on the network
environment.
• Two main factors: definition of intermediate (record) data format; How to identify / associate
/ match incremental records
How:
1.Output needs to be descriptive. All JavaScript in the original recorded page should not be
executed on replay. In rrweb we do this by replacing script tags with placeholder noscript
tags in snapshots.
2.Recording view state that is not reflected in the HTML. For example, the value of <input
type="text" /> will not be reflected in its HTML, but will be recorded by the value attribute.

-- 29 of 39 --

DOM based
rrweb serialization
3.Relative paths are converted to absolute paths. During replay, we will place the recorded
page in an <iframe>. Relative paths maybe incorrect.
4.Use inline CSS. If the recorded page links to external style sheets, This way stylesheets
that are not always accessible.
Uniquely identifies
• Our serialization should also include both full and incremental types
• When we traverse the DOM tree, we use Node as the unit.
• We add a unique identifier id to each Node, which is used for subsequent incremental
snapshots.
The record is sometype a virtual DOM, id is its identifier, and calculate the increment is a diff
algorithm.

-- 30 of 39 --

DOM based
rrweb incremental snapshots
After a full snapshot, we need to record events that change the state:
• DOM changes
• Node creation, deletion
• Node attribute changes
• Text changes
• Mouse movement
• Mouse interaction
• mouse up, mouse down
• click, double click, context menu
• focus, blur
• touch start, touch move, touch end
• Page or element scrolling
• Window size changes
• Input

-- 31 of 39 --

DOM based
rrweb incremental snapshots
• Use rrweb.record to start record
- checkoutEveryNth: take a full snapshot
after every N events
- checkoutEveryNms: take a full snapshot
after every N ms

-- 32 of 39 --

DOM based
rrweb replay
Some interesting problems when replay
High precision timer
• Each snapshot chain item has a precise time stamp
• synchronously initialize the first full snapshot, and then apply the remaining incremental
snapshots asynchronously. Using a time interval we replay each incremental snapshot one
after the other, which requires a high-precision timer.
• setTimeout / setInterval vs requestAnimationFrame

-- 33 of 39 --

DOM based
rrweb replay
Simulation Hover
• We can‘t trigger the hover state via JavaScript. So when playing back we need to simulate
the hover state to make the style display correctly.
• Traverse the CSS stylesheet, adding the CSS rules for the :hover selector just like in the
original, but with an additional special selector class, such as .:hover.
• When playing back the mouse up mouse interaction event, add the .:hover class name to
the event target and all its ancestors, and remove it when the mouse moves away again.

-- 34 of 39 --

DOM based
rrweb replay
Seeking
• In addition to the basic replay features, we also want players like rrweb-player to provide
similar functionality to video players, such as dragging and dropping to the progress bar to
any point in time.
• In actual implementation, we pass a start time to the method. We can then divide the
snapshot chain into two parts: The parts before and the part after the start time. Then, the
snapshot chain before the start time is executed synchronously, and then the snapshot
chain after the starting times uses the normal asynchronous execution. This way we can
achieve starting replay from any point in time.
• When there are multiple full snapshots: execute from the latest full snapshot before the
start time point

-- 35 of 39 --

DOM based
rrweb replay
iframe sandbox
• Though we rewrite the script tag as a noscript tag to prevent executing javascript. However,
there are still some scripted behaviors that are not included in the script tag, such as inline
scripts in HTML, form submissions, and so on.
• We reconstruct the recorded DOM in an iframe element when we rebuild the snapshot. By
setting its sandbox attribute, we can disable the following behavior:
• Form submission
• pop-up window such as window.open
• JS script (including inline event handlers and javascript: URLs)

-- 36 of 39 --

DOM based
Other
Privacy
• You may find some contents on the webpage which are not willing to be recorded, then you
can use the following approaches:
• An element with the class name .rr-block will not be recorded. Instead, it will replay as a
placeholder with the same dimension.
• An element with the class name .rr-ignore will not record its input events.
Storage
Transform to video

-- 37 of 39 --

Reference
• WebRTC：https://developer.mozilla.org/en-US/docs/Web/API/WebRTC_API
• MediaDevices：https://developer.mozilla.org/zh-CN/docs/Web/API/MediaDevices
• MediaStream：https://developer.mozilla.org/zh-CN/docs/Web/API/MediaStream
• MediaRecorder：https://developer.mozilla.org/zh-CN/docs/Web/API/MediaRecorder
• 《WebRTC实现一个网页在线录制视频》 https://www.zhihu.com/tardis/bd/art/585615905
• 《WebRTC是如何实现音视频的录制》 https://blog.csdn.net/River_ly/article/details/126729664
• FFMPEG.WASM: https://ffmpegwasm.netlify.app/
• 《如何实现Web页面录屏？》 https://developer.aliyun.com/article/717817
• 《dom-to-image原理》 https://www.jianshu.com/p/1628d41ec1ff
• html2canvas: http://html2canvas.hertzen.com/
• dom-to-image: https://github.com/tsayen/dom-to-image
• rrweb: https://www.rrweb.io/
• 《rrweb 录制回放原理分析》 https://juejin.cn/post/6844903925213036552
• 《rrweb：打开 web 页面录制与回放的黑盒子》 https://zhuanlan.zhihu.com/p/60639266

-- 38 of 39 --

-- 39 of 39 --

