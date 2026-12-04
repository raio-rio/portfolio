---
title: "ProMorph: Classification Model in ICIAC Japan 2024"
summary: "A published classifier for dermoscopic skin-lesion images. It uses morphological dilation to isolate the lesion before classification."
year: 2024
role: "Machine learning, research"
client: "Personal research"
sector: "Applied research"
cover: "/images/projects/promorph.webp"
coverAlt: "Collage of the ProMorph team at ICBDA and ICIAI 2024, the conference presentation, and the lesion-preprocessing pipeline."
gallery:
  - src: /images/projects/promorph-2.webp
    alt: ProMorph presented on screen at ICIAC Japan 2024.
  - src: /images/projects/promorph-diagram.webp
    alt: Diagram of the ProMorph preprocessing and lesion-segmentation pipeline used on dermoscopic images.
stack:
  - Python
  - TensorFlow
  - Keras
  - Scikit-learn
  - AWS
highlights:
  - ACM-published classifier presented at ICIAC Japan 2024.
  - Morphological dilation isolates the lesion before classification.
links:
  - label: Read paper
    href: "https://dl.acm.org/doi/10.1145/3655497.3655510"
isNew: false
order: 3
draft: false
---

ProMorph is a published classifier for dermoscopic skin-lesion images. The pipeline removes hair and vignette artifacts, isolates the lesion with morphological dilation, and classifies the resulting image.

## Pipeline

The preprocessing stage starts with hair and vignette removal, then moves through grayscale conversion, Gaussian blur, median filtering, blackhat filtering, binary thresholding, and hair inpainting.

The segmentation stage builds a binary lesion mask, applies morphological dilation, and extracts the segmented skin lesion for classification.

## Publication

The work was presented at ICIAC Japan 2024 and published by ACM.

## Stack

Python, TensorFlow, Keras, Scikit-learn, Jupyter, AWS.

[Read the paper](https://dl.acm.org/doi/10.1145/3655497.3655510)
