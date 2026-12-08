---
title: "Training-Free Character-Length Control in Summarization with Diffusion Language Models"
authors:
  - "Steffen Castle"
  - "Nils Feldhus"
  - "Christopher Ebert"
  - "me"
  - "Sebastian Möller"
date: '2026-11-04'
publishDate: '2026-11-04'
publication_types:
  - paper-conference
publication: "Proceedings of EMNLP 2026"
abstract: "Summarization with a fixed character length is important for tasks such as headline and article preview generation, where text must fit an exact space. Autoregressive language models (LMs) struggle with precise character-length control: training-based methods require task-specific fine-tuning, while zero-shot prompting strategies achieve only approximate compliance. We propose DELTA (Diffusion Expected Length Targeting Algorithm), a training-free inference-time method for masked diffusion LMs that estimates expected character length at each denoising step and dynamically inserts or removes masked positions to steer toward a target length. DELTA requires no fine-tuning and is designed for off-the-shelf masked diffusion LMs. Across three summarization benchmarks, it reduces character-length errors by an order of magnitude compared to baselines while maintaining competitive summary quality in both automatic and human evaluation."
summary: ''
tags: []
featured: true
doi: "10.18653/v1/2026.emnlp-main.121"
links:
  - type: pdf
    url: "https://aclanthology.org/2026.emnlp-main.121.pdf"
  - type: source
    url: "https://aclanthology.org/2026.emnlp-main.121/"
    label: "ACL Anthology"
  - type: preprint
    url: "https://arxiv.org/abs/2611.06371"
---
