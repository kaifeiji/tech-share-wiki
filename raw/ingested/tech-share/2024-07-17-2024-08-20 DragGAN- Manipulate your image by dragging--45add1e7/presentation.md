# 2024-08-20 DragGAN: Manipulate your image by dragging - Presentation Text

- Message ID: reply-chain-summary-1721209451445
- Author: Fang Qi
- Posted: 2024-07-17T09:44:11.445Z
- Source files: 1

## SharePoint: 08-20-2024 DragGAN.pdf

- Source URL: https://esriis.sharepoint.com/:p:/r/sites/beijing/Shared%20Documents/General/TechShare/08-20-2024%20DragGAN%20-%20Fang%20Qi/08-20-2024%20DragGAN.pptx?d=we587741a6af546178cced8dc9dc070d7&csf=1&web=1&e=c8ZtkC
- Local source: data\teams\files\08-20-2024 DragGAN.pdf

DRAGGAN

-- 1 of 16 --

CONTENTS
1.What is DragGAN
2.Related work
3.How does DragGAN work
4.Benchmarks & Limitations
5.Conclusion

-- 2 of 16 --

WHAT IS DRAGGAN
 DragGAN is an interactive point-based
manipulation of the generative image manifold.
 It allows for manipulating spatial attributes,
including pose, shape, expression, and layout across
various objects.

-- 3 of 16 --

DRAGGAN
DEMO

-- 4 of 16 --

DRAGGAN
DEMO

-- 5 of 16 --

RELATED WORK
 Generative Models for Interactive Content Creation
• Unconditional GANs
Unconditional GANs like StyleGAN transform low-dimensional
random latent vectors into photorealistic images.
• Conditional GANs
Conditional GANs receive a conditional input (such as segmentation
maps or 3D variables) along with the randomly sampled latent vector,
enabling photorealistic image generation with more control.
• 3D-aware GANs
3D-aware GANs modify the GAN architecture to enable 3D control.
The control is typically limited to global pose or lighting.
 Diffusion Model

-- 6 of 16 --

RELATED WORK
 Point Tracking
The drag action can be regarded as a moving image.
Whereas the drag moves, the target point is tracked.
• RAFT
• PIPs

-- 7 of 16 --

HOW DOES DRAGGAN WORK
Motion Supervision
• It encourages the GAN to
generate images in the direction
of the drag using a shifted patch
loss.

-- 8 of 16 --

HOW DOES
DRAGGAN
WORK
MOTION
SUPERVISION

-- 9 of 16 --

HOW DOES DRAGGAN WORK
Point Tracking
• Point Tracking anchors
handle points in the
generated image for each
drag shift, ensuring that the
points remain consistent
during the manipulation.

-- 10 of 16 --

BENCHMARKS - METHODS
Image Generation: Using StyleGAN, a generator model capable of producing high-quality images,
randomly created two face images.
Landmark Detection: Landmarks were then detected on these images using existing CV techniques.
Image Manipulation: Next, these images were subjected to the DragGAN’s manipulation techniques.
The aim was to alter the landmarks on the first image to mimic those on the second image.
Measurement:The effectiveness of this operation was evaluated by measuring the mean distance
between the landmarks in both images.

-- 11 of 16 --

BENCHMARKS

-- 12 of 16 --

BENCHMARKS

-- 13 of 16 --

LIMITATIONS
The DragGAN methodology marks an
advancement in image synthesis and
manipulation.
However, it’s worth noting that DragGAN
does have limitations, such as struggles in
out-of-distribution generation (e.g.,
unnatural human poses) and point tracking
on texture-less image areas.

-- 14 of 16 --

DRAGGAN
DEMO

-- 15 of 16 --

REFERENCES
 https://arxiv.org/pdf/2305.10973
 https://vcai.mpi-inf.mp
 https://medium.com/@ben.burtenshaw/pa
per-review-draggan-for-interactive-and-
generative-image-manipulation-
f0b00500c809g.de/projects/DragGAN/
 https://36kr.com/p/2283809080563460
 https://xie.infoq.cn/article/c96f42086378cc
427ef348058

-- 16 of 16 --

