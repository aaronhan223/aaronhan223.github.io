---
title: "FLAME: Adaptive Mixture-of-Experts for Continual Multimodal Multi-Task Learning"
date: 2026-05-01
id: flame26
selected: true
highlight_order: 2
cover: /images/paper_images/flame26.svg
cover_alt: "FLAME compresses each new task into a fixed memory while retaining knowledge from earlier tasks."
cover_animated: true
topics: [multimodal, healthcare]
authors:
  - "Xing Han"
  - "Shravan Chaudhari"
  - "Tanvi Ranade"
  - "Rama Chellappa"
  - "Suchi Saria"
pub: "Neural Information Processing Systems (NeurIPS) 2026"
tldr: "Learns new tasks after deployment without forgetting, staying competitive with 5–15× fewer encoder parameters than baselines"
abstract: "A fixed-capacity mixture-of-experts framework with modality-specific routers that pretrains across flexible modality combinations and continually absorbs new tasks by compressing accumulated expert knowledge into low-rank memory subspaces, alleviating catastrophic forgetting."
links:
  Arxiv:
    url: "https://arxiv.org/abs/2605.09355"
  Code:
    url: "https://github.com/FLAME-NeuRIPS2026/FLAME"
---
