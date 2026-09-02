# 2022-12-27 ARCore Geospatial API - Presentation Text

- Message ID: reply-chain-summary-1668991912895
- Author: Yongwei Kang
- Posted: 2022-11-21T00:51:52.895Z
- Source files: 1

## SharePoint: ARCore Geospatial API.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/12-27-2022%20ARCore%20Geospatial%20API%20-%20Yongwei/ARCore%20Geospatial%20API.pptx?d=w58ab8fac6cb544efb96042d343e5d673&csf=1&web=1&e=27pI3g&xsdata=MDV8MDF8fDdjMWJiMDE5NzUyYjRiNGZhOTBjMDhkYWU3YjEwZjAwfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2MzgwNzcwNDQ4NzMyNzU2NjB8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxNVFkzTWpFd056WTROakk0TXpzeE5qWTRPVGt4T1RFeU9EazFPekU1T2pFMlkyTTRaREl5TjJRM016UTBOVGM1TVRJMVlqWXhNVGRpWkdFeFlqWmxRSFJvY21WaFpDNXphM2x3WlE9PXwxZjQ0NTRjMjJjNzY0MGJlYTkwYzA4ZGFlN2IxMGYwMHw4NWU2NGIwN2MwNDA0M2VlYjRlNTVhMjkyZWQwMmM1ZQ%3D%3D&sdata=SGY5N08rWnRmeDF2OFU1anhpZ3oxcVZ2WndCR3ErV3p5UWJpUjZSMWdUZz0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\ARCore Geospatial API.pdf

ARCore Geospatial
API
Yongwei Kang
2022.12

-- 1 of 21 --

Content
Introduction to
ARCore
Location-based
AR
Geospatial API The Tech Behind
Use cases
2

-- 2 of 21 --

ARCore is Google’s platform for building augmented
reality experiences. Using different APIs, ARCore enables
your phone to sense its environment, understand the
world and interact with information.
ARCore
3

-- 3 of 21 --

Motion tracking
• Motion tracking allows the phone to understand and track its
position relative to the world.
Environmental understanding
Light estimation
• Environmental understanding allows the phone to detect the
size and location of all type of surfaces: horizontal, vertical
and angled surfaces like the ground, a coffee table or walls.
• Light estimation allows the phone to estimate the
environment's current lighting conditions.
3 key
capabilities
4

-- 4 of 21 --

Location-based augmented reality is the technology that
doesn’t require any physical markers or identifiers to
work.
Location-based AR
5

-- 5 of 21 --

Build-in sensors
Limited accuracy in urban environments,
especially for orientation.
6

-- 6 of 21 --

Cloud Anchors API
Accurate localization for small-scale experiences.
Requires upfront mapping by user or developer.
7
The older ARCore Cloud Anchor API has been deprecated and will not be supported after August 31, 2023.

-- 7 of 21 --

The ARCore Geospatial API enables you to remotely attach
content to any area covered by Google Street View and
create AR experiences on a global scale.
Geospatial API
8

-- 8 of 21 --

The Tech Behind

-- 9 of 21 --

The Visual Positioning System (VPS) uses
your phone’s camera and Google’s
extensive back-end data to analyze your
surroundings to identify where you are
with greater accuracy.
VPS
10

-- 10 of 21 --

Machine Readable
3D Model
Geometrically and semantically understanding the
world with rich ground level detail.
A geo-semantic mirror of reality. Optimized for
machines to interpret and localize against.
11

-- 11 of 21 --

Geospatial anchors are based on geodetic latitude,
longitude, and altitude.
A Terrain anchor is a type of Geospatial anchor that
allows you to place AR objects using only latitude and
longitude
Geospatial anchors
12

-- 12 of 21 --

Geospatial API offers best of both worlds
13

-- 13 of 21 --

Determine the user's position
Place an anchor using Earth coordinates
• Configure the ARCore session to use the Geospatial API
• Request data from the Geospatial API
• Determine the positioning of the new Anchor
• Show the placed marker on the map
Using the
ARCore
Geospatial API
14
Set up your development environment
• Set up a Google Cloud Project
• Enable the necessary APIs, e.g. ARCore API and Maps SDK for
Android
• Create API Key credentials

-- 14 of 21 --

Use cases

-- 15 of 21 --

Guide users to
specific locations
Make directions more precise
16

-- 16 of 21 --

Gaming
Make games more fun
17

-- 17 of 21 --

Self-expression
Make art more interactive
18

-- 18 of 21 --

Make the world your canvas
with the ARCore Geospatial
API.
19

-- 19 of 21 --

References
20
• Build global-scale, immersive, location-based AR experiences with the ARCore Geospatial API | Google Developers
• Build an augmented reality (AR) app using the new ARCore Geospatial API | Google Developers
• Google Developers Blog: Make the world your canvas with the ARCore Geospatial API (googleblog.com)
• Geospatial ARCore API & Visual Positioning System - How Is AR Making Street Navigation Easy? - Advantal
Technologies
• Location-Based AR: Guide with Examples (wear-studio.com)
• What is a Visual Positioning System(VPS)? A Techfunnel Guide
• VPS and the ARCore Geospatial API – YouTube
• Make the world your canvas with the ARCore Geospatial API - YouTube

-- 20 of 21 --

Thank you

-- 21 of 21 --

