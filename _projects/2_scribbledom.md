---
layout: page
title: ScribbleDom
description: Semi-supervised spatial domain detection from scribble-annotated histology images
img: assets/img/publication_preview/scribbledom.jpg
importance: 2
category: research
github: https://github.com/1alnoman/ScribbleDom
github_stars: 1alnoman/ScribbleDom
related_publications: true
---

Identifying **spatial domains**, tissue regions with coherent gene expression, is a core task in spatial transcriptomics. Most existing methods are fully unsupervised, which leaves a lot of room for improvement.

**ScribbleDom** lets a domain expert guide the model by drawing a few quick **scribbles** on the histology image. A semi-supervised convolutional neural network then combines:

- similarity in **gene expression** profiles across spots, and
- agreement with the expert's **scribble annotations**,

while _Inception_ blocks with filters of different sizes capture each spot's microenvironment and keep domains spatially continuous.

<div class="row justify-content-sm-center">
    <div class="col-sm-8 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/publication_preview/scribbledom.jpg" title="Melanoma scribble annotation" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Expert annotation on the melanoma spatial transcriptomics dataset, used as scribble supervision.
</div>

ScribbleDom improved the adjusted Rand index by 1.82% to 169.38% on 9 of the 12 human DLPFC samples and by 15.54% on a melanoma dataset. Without any expert input, it still runs fully unsupervised and remains competitive with state-of-the-art methods {% cite rahman2023scribbledom %}.

This project was supported by a research grant from BUET's Research and Innovation Centre for Science and Engineering (RISE).
