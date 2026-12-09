---
title: "KIBA-D: LLM-based support for national biodiversity assessments"
summary: "Can language models keep Germany's national biodiversity assessment continuously up to date? An evidence-citing LLM pipeline and literature crawler, tested against expert data (2025–2027)."
date: '2025-01-01'
featured: true
tags:
  - System
  - Current project
links:
  - type: site
    url: https://www.feda.bio/en/projects/kiba-d/
    label: Project website (FEdA)
  - type: site
    url: https://www.dfki.de/en/web/research/projects-and-publications/project/kiba-d
    label: DFKI project page
  - type: code
    url: https://github.com/DFKI-NLP/kibad-llm
  - type: code
    url: https://github.com/DFKI-NLP/kibad-crawler
---

**Period:** 2025–2027 · **Client:** Forschungsinitiative zum Erhalt der Artenvielfalt (FEdA) of the BMFTR · **Partners:** German Centre for Integrative Biodiversity Research ([iDiv](https://www.idiv.de)), Unabhängiges Institut für Umweltfragen (UfU), Öko-Institut · **My role:** Principal investigator and consortium lead; system design and development lead · [Project website (FEdA)](https://www.feda.bio/en/projects/kiba-d/) · [DFKI project page](https://www.dfki.de/en/web/research/projects-and-publications/project/kiba-d)

How is biodiversity in Germany doing, and what drives its change? The *Faktencheck Artenvielfalt*, Germany's first national biodiversity assessment, answered these questions in more than 1,200 pages. It took 145 authors three and a half years to screen and analyse thousands of papers and reports, an effort that cannot simply be repeated every few years. Meanwhile the literature keeps growing: a repeated search on just one of the assessment's topics found almost 3,800 new papers in three and a half years. KIBA-D (*Kontinuierliche KI-basierte Biodiversitäts-Assessments für Deutschland*) asks whether generative AI can take over the laborious early steps of an assessment, finding and reading the literature and recording its key facts, so that experts can spend their time on synthesis, evaluation and consensus building.

We built two components:

- **A "digital questionnaire" for language models** ([github.com/DFKI-NLP/kibad-llm](https://github.com/DFKI-NLP/kibad-llm)). A schema defines which facts to record from a publication, for example habitat, species group, measured variable and trend direction, and which answers are allowed. A large language model reads the full document, fills in the questionnaire and cites the text passage behind every answer, so experts can check each entry in seconds. The pipeline needs no training, works on German and English full texts including reports and theses, and runs on open-weight models on our own hardware, so no documents have to be sent to external providers.
- **A literature crawler** ([github.com/DFKI-NLP/kibad-crawler](https://github.com/DFKI-NLP/kibad-crawler)) that reruns the assessment's original search queries every two weeks, filters the results by keywords and by a relevance classifier trained on the experts' earlier screening decisions, and collects the full texts. Some automatic filtering is unavoidable: the 100 journals most cited in the assessment alone publish about 5,000 new articles every two weeks.

Comparing the pipeline's output with the experts' own annotations taught us several things. When biodiversity experts rechecked the disagreements between predictions and human annotations, many apparent AI errors turned out to be correct facts that the original annotators had missed, especially in long reports and books. Open-weight models such as gpt-oss-120b are competitive with commercial alternatives, and remain a practical choice wherever documents must not leave the institution. Recognising biodiversity trends remains hard, because it means linking a habitat, a species group, a measured variable and a direction that may be spread across a text and phrased with hedges such as "observations suggest". Humans should stay in the loop: the models find more than they should rather than less, which suits a workflow in which the AI proposes and cites evidence and experts check and decide.

**Publications**

- [AI meets Biodiversity: How Large Language Models can Support Continuous Biodiversity Assessments](/publications/ellerbrok-2026-ai/) (submitted to Ecological Informatics): the full evaluation of the extraction pipeline against the Faktencheck data.
- [KIBA-D: Kann generative KI Biodiversitäts-Assessments kontinuierlich machen?](/publications/hennig-2026-kiba/) (NaturschutzDigital 2026, to appear): a German-language overview of the project for the nature conservation community.
