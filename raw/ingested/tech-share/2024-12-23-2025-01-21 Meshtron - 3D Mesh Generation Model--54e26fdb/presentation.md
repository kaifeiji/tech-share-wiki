# 2025-01-21 Meshtron - 3D Mesh Generation Model - Presentation Text

- Message ID: reply-chain-summary-1734931865209
- Author: Wanbing Yang
- Posted: 2024-12-23T05:31:05.209Z
- Source files: 1

## SharePoint: Meshtron.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/02-18-2025%20Meshtron/Meshtron.pptx?d=wa1bb37f7fdb14910be39846d36c0b1d8&csf=1&web=1&e=1a53fb&xsdata=MDV8MDJ8fGE2MjZhNzIwNjRlNTQ1ZjkwYjczMDhkZDRmY2M3MTgyfGFlZTZlM2M5NzExZTRjN2NiZDI3MDRmMjMwN2RiMjBkfDB8MHw2Mzg3NTQ0NjE2NTI3NDkxNzF8VW5rbm93bnxWR1ZoYlhOVFpXTjFjbWwwZVZObGNuWnBZMlY4ZXlKV0lqb2lNQzR3TGpBd01EQWlMQ0pRSWpvaVYybHVNeklpTENKQlRpSTZJazkwYUdWeUlpd2lWMVFpT2pFeGZRPT18MXxMM1JsWVcxekx6RTVPbVEwT0RVMVpEUTFNREUwWmpSa1pEbGlNRFU0TURreE1XVXdObUl4TVRKalFIUm9jbVZoWkM1emEzbHdaUzlqYUdGdWJtVnNjeTh4T1RveE5tTmpPR1F5TWpka056TTBORFUzT1RFeU5XSTJNVEUzWW1SaE1XSTJaVUIwYUhKbFlXUXVjMnQ1Y0dVdmJXVnpjMkZuWlhNdk1UY3pORGt6TVRnMk5USXdPUT09fDlkYTVmZjNhMzZkMDQ2YjIwYjczMDhkZDRmY2M3MTgyfDhlOGRlMzI4NjRhNjRjNGU5N2M3Y2E0M2FhYjEwMGVi&sdata=dG9OaURIeUMwd3ZqR3NtemVlNWtZbVhucUtzZzRnZWdMVGxBN3pwZ25TND0%3D&ovuser=aee6e3c9-711e-4c7c-bd27-04f2307db20d%2Call13636%40esri.com
- Local source: data\teams\files\Meshtron.pdf

Meshtron
Wanbing Yang 2/18/2025

-- 1 of 29 --

Outlines
• 3D Generation
• What’s Meshtron?
• Core Technologies
• Demo
• Thoughts
• Resources

-- 2 of 29 --

3D Generation

-- 3 of 29 --

3D implicit representations
• NeRF (Neural Radiance Fields)
• Gaussian Splatting

-- 4 of 29 --

Mesh extraction and reconstruction
• Algorithms
• Marching Cubes
• Marching Tetrahedra
• Limitations
• Exhibit poor topology, characterized by overly dense tessellation, over-
smoothing, and bumpy artifacts
• Focus on recovering the geometry and do not model the mesh tessellation

-- 5 of 29 --

Mesh extraction and reconstruction

-- 6 of 29 --

Model the vertices and faces of the mesh
• PolyGen
• MeshAnything V1/V2

-- 7 of 29 --

Model the vertices and faces of the mesh
• Limitations
• Constrained by the extreme
lengths of the resulting
sequences
• Failed to generate detailed,
realistic shapes

-- 8 of 29 --

What’s the Meshtron?

-- 9 of 29 --

What’s the Meshtron?
• A point cloud-conditioned autoregressive mesh generation model

-- 10 of 29 --

Model architecture

-- 11 of 29 --

Core Technologies

-- 12 of 29 --

Hierarchical mesh modeling with hourglass
transformers
• Vanilla Transformer
• High Computational Complexity
• Difficulty in Capturing Multi-Scale
Features

-- 13 of 29 --

Hierarchical mesh modeling with hourglass
transformers
• Hourglass Transformer

-- 14 of 29 --

Hierarchical mesh modeling with hourglass
transformers
• Identify a distinctive repetitive pattern

-- 15 of 29 --

Hierarchical mesh modeling with hourglass
transformers
• Transformer stack
• Multi-scale feature enhancement
• Semantic alignment during resolution transitions
• Information leakage prevention
• Training stability assurance

-- 16 of 29 --

Training on truncated sequences and
inference with sliding-window
• Train model with fixed-length
truncated segments of mesh
sequences

-- 17 of 29 --

Training on truncated sequences and
inference with sliding-window
• Sort triangles from bottom to top, layer by layer
• Adopt a sliding window approach for efficient training and inference
• Use a rolling KV-cache with a buffer size equal to the attention
window

-- 18 of 29 --

Global conditioning on truncated sequences
with cross-attention
• Use cross-attention to condition all mesh segments on global
conditioning signals
• Combine local and global information during both training and
inference

-- 19 of 29 --

Global conditioning on truncated sequences
with cross-attention

-- 20 of 29 --

Global conditioning on truncated sequences
with cross-attention
• Replace every 4th layer in the Transformer stack with a cross-attention
layer

-- 21 of 29 --

Robust mesh generation with mesh sequence
ordering enforcement
• Constrain generation by following a lexicographic ascending order
• yzx order

-- 22 of 29 --

Robust mesh generation with mesh sequence
ordering enforcement
• Quantization of coordinates
• Sample from a multinomial distribution
• 1024-level
x
y
z 1024
1024
1024

-- 23 of 29 --

Demo

-- 24 of 29 --

Demo

-- 25 of 29 --

Demo
• https://youtu.be/akj3bSYCBTk
• Replace the movie with an url.

-- 26 of 29 --

Thoughts
• Diligently study and deeply reflect on the design structure and
principles of each model
• Expand comprehensive knowledge in Computer Vision (CV),
Computer Graphics (CG), and Artificial Intelligence (AI)

-- 27 of 29 --

Resources
• https://github.com/buaacyw/MeshAnythingV2
• https://buaacyw.github.io/meshanything-v2/
• https://meshtron.github.io/
• https://research.nvidia.com/labs/dir/meshtron/index.html
• https://developer.nvidia.com/blog/high-fidelity-3d-mesh-generation-
at-scale-with-meshtron/
• https://arxiv.org/abs/2002.10880
• https://export.arxiv.org/pdf/2110.13711v2.pdf
• https://github.com/OpenMeshLab/MeshXL

-- 28 of 29 --

Thanks

-- 29 of 29 --

