---
layout: page
title: Do histology images help?
description: A statistical evaluation of histology images in spatial domain detection
img: assets/img/publication_preview/histology_eval.jpg
importance: 3
category: research
github: https://github.com/asifajrof/StHistDDComp
related_publications: true
---

Many spatial transcriptomics platforms capture a high-resolution **histology image** of the tissue alongside gene expression, and a growing number of methods integrate the two for spatial domain detection. But how much does the image actually help?

We reviewed methods that integrate histology for spatial domain detection, comparing how each one incorporates the image and where they differ. We then designed a **statistical framework** that runs each method _with_ and _without_ the histology image and tests whether the difference in domain quality is significant.

<div class="row justify-content-sm-center">
    <div class="col-sm-10 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/publication_preview/histology_eval.jpg" title="Statistical evaluation framework" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Workflow for testing whether adding histology images significantly improves spatial domain detection.
</div>

Across the methods we studied, adding histology images produced **no notable improvement** in spatial domain detection. We discuss why the images may fail to help and suggest directions for integrating them more effectively {% cite noman2026histology %}.
