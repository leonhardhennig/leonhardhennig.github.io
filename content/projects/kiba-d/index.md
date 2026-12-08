---
title: "KIBA-D: LLM-based support for national biodiversity assessments"
summary: "An LLM pipeline and literature crawler that make Germany's national biodiversity assessment continuously updatable (2025–2027)."
date: '2025-01-01'
featured: true
tags:
  - System
  - Current project
links:
  - type: site
    url: https://www.feda.bio/de/forschung/kiba-d/
    label: Project website (FEdA)
  - type: site
    url: https://www.dfki.de/en/web/research/projects-and-publications/project/kiba-d
    label: DFKI project page
  - type: code
    url: https://github.com/DFKI-NLP/kibad-crawler
---

**Period:** 2025–2027 · **Funding:** BMFTR (Forschungsinitiative zum Erhalt der Artenvielfalt, FEdA) · **Partner:** German Centre for Integrative Biodiversity Research ([iDiv](https://www.idiv.de)) · **My role:** Principal investigator and consortium lead; system design and development lead · [Project website (FEdA)](https://www.feda.bio/de/forschung/kiba-d/) · [DFKI project page](https://www.dfki.de/en/web/research/projects-and-publications/project/kiba-d)

The goal of KIBA-D (*Kontinuierliche KI-basierte Biodiversitäts-Assessments für Deutschland*) is to make Germany's national biodiversity assessment, the *Faktencheck Artenvielfalt*, continuously updatable, an effort that originally took 145 authors three and a half years.

The system has two components:

- **A configurable LLM extraction pipeline** that turns PDF documents into structured, schema-conformant records of habitats, species groups, biodiversity metrics and trends. It runs on exchangeable open-weight or proprietary models and logs every run, prompt and model output for traceability and reproducibility.
- **A crawler** ([github.com/DFKI-NLP/kibad-crawler](https://github.com/DFKI-NLP/kibad-crawler)) that tracks newly published literature via Semantic Scholar and ranks it for relevance using the experts' earlier screening decisions.

Evaluated against the assessment's expert annotations, open-weight models match or exceed GPT-5 at a fraction of the cost, and a manual review by the domain experts showed the extractions to be considerably more accurate than automatic scores suggest. KIBA-D is the first large testbed for my work on generative information extraction with provenance.
