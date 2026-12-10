---
layout: page
title: FateSens
description: Sensitivity analysis of cell fate trajectories from single-cell transcriptomics
img: assets/img/publication_preview/fatesens.jpg
importance: 1
category: research
github: https://github.com/sashittal-group/FateSens
related_publications: true
---

Cell differentiation is a dynamic process: cells move through high-dimensional gene expression space, guided by gene regulatory networks and environmental cues. Many methods reconstruct **cellular flow maps** from single-cell RNA-seq snapshots, but few ask how _stable_ the inferred trajectories are. Which genes most strongly influence long-term fate outcomes? Where does a cell's commitment become unstable between competing fates?

**FateSens** brings sensitivity analysis from dynamical systems theory to scRNA-seq flow maps. It is designed for the high dimensionality and sparsity of single-cell data, and it identifies:

- **regulatory genes** whose perturbation most changes a cell's long-term fate, and
- **fate boundaries**, the regions of gene expression space where competing fate commitments separate.

<div class="row justify-content-sm-center">
    <div class="col-sm-12 mt-3 mt-md-0">
        {% include figure.liquid path="assets/img/publication_preview/fatesens.jpg" title="FateSens overview" class="img-fluid rounded z-depth-1" %}
    </div>
</div>
<div class="caption">
    Overview of the FateSens framework.
</div>

We applied FateSens to neutrophil–monocyte differentiation in mouse hematopoiesis. FateSens uses only transcriptomic measurements, yet it recovered regulators consistent with known biology and identified fate boundaries supported by the lineage-tracing barcodes in the same dataset.

The method is implemented in Python and available on [GitHub](https://github.com/sashittal-group/FateSens). The work appeared in _Bioinformatics_ as part of the ECCB 2026 proceedings {% cite noman2026fatesens %}.
