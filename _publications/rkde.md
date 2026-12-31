---
title: "Designing Robust Transformers using Robust Kernel Density Estimation"
date: 2023-12-01
id: rkde
selected: true
cover: /images/paper_images/rkde.svg
cover_alt: "As a corrupted observation loses influence, attention shifts back to the cluster of reliable observations."
cover_animated: true
topics: [trustworthy, foundations]
authors:
  - "Xing Han"
  - "Tongzheng Ren"
  - "Tan Minh Nguyen"
  - "Khai Nguyen"
  - "Joydeep Ghosh"
  - "Nhat Ho"
pub: "37th Conference on Neural Information Processing Systems (NeurIPS 2023)"
tldr: "Recasts self-attention as robust kernel density estimation, keeping transformers reliable on corrupted or adversarial inputs"
abstract: "Reformulates self-attention using robust kernel density estimation, yielding a family of attention mechanisms that down-weight contaminated samples and plug into diverse Transformer architectures."
links:
  Arxiv:
    url: "https://arxiv.org/pdf/2210.05794.pdf"
  Conference:
    url: "https://proceedings.neurips.cc/paper_files/paper/2023/file/a766f56d2da42cae20b5652970ec04ef-Paper-Conference.pdf"
  Code:
    url: "https://github.com/aaronhan223/robust_transformer"
---
