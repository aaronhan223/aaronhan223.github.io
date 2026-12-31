---
title: "On Expert Estimation in Hierarchical Mixture of Experts: Beyond Softmax Gating Functions"
date: 2024-10-01
id: hmoe24
cover: /images/paper_images/hmoe24.svg
cover_alt: "The first gate assigns weights to groups of experts. Each group’s gate then weights the experts within it."
cover_animated: true
topics: [foundations]
authors:
  - "Huy Nguyen*"
  - "Xing Han*"
  - "Carl Harris"
  - "Nhat Ho"
  - "Suchi Saria"
pub: "In submission to JMLR"
tldr: "A new routing rule helps expert models learn from fewer examples."
abstract: "Replaces softmax with a Laplace gating function at both levels of a hierarchical mixture of experts, provably eliminating the harmful parameter interactions that slow expert estimation."
links:
  Arxiv:
    url: "https://arxiv.org/abs/2410.02935"
---
