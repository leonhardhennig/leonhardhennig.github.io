---
title: "GenKI4Media – Generative AI assistants for media, culture and the creative industries"
summary: "Trustworthy generative AI for newsrooms: length-exact summarization used by dpa editors, press-code checking, and linking generated text to its sources (2025–2028)."
date: '2025-01-01'
featured: true
tags:
  - Current project
links:
  - type: site
    url: https://genki4media.de/
    label: Project website
  - type: site
    url: https://www.dfki.de/en/web/research/projects-and-publications/project/genki4media
    label: DFKI project page
---

**Period:** 2025–2028 · **Funding:** BMFTR (01MK25004E) · **Partners:** Condat, 3pc, Art+Com, Fraunhofer FOKUS, dpa, Deutsche Welle · **My role:** Principal investigator; DFKI lead · [Project website](https://genki4media.de/) · [DFKI project page](https://www.dfki.de/en/web/research/projects-and-publications/project/genki4media)

Newsrooms could hand much of their routine work to generative AI: shortening articles, researching background, or checking a text against editorial rules. In practice, general-purpose language models make more mistakes in specialised domains, rarely show how they arrived at an answer, and are hard to fit into existing editorial workflows, all of which undermines trust. In GenKI4Media we build AI assistants for media, cultural and creative organisations together with the news agency dpa, Deutsche Welle and several SMEs. DFKI's part is to make AI-generated content more transparent, verifiable and trustworthy, preferably with European open-weight models that partners can run themselves.

Our work so far covers three tasks:

- **Shortening articles to an exact length.** Fitting a text into a fixed space in a page layout is daily routine at a news agency, but standard language models cannot reliably count characters. We developed DELTA, a training-free method that steers diffusion language models to a target length, and built a shortening assistant that dpa editors tested in their daily work.
- **Checking texts against the German Press Code.** From the public rulings of the German Press Council we built a benchmark of 161 articles, each annotated with the rules it violated, the severity of the violation and the council's reasoning, and an assistant that flags possible violations, rates their severity and explains its judgement.
- **Linking generated text to its sources.** Our method splits a generated text into individual claims and finds, for each claim, the source sentences that support or contradict it, so that editors can see at a glance where a summary or an AI-generated answer may contain made-up content.

What we have learned so far: In one month of real use, dpa editors rated 85% of the AI-shortened articles as almost or fully publishable, and the most common problem was missing information rather than distorted facts. DELTA reduces length errors by an order of magnitude compared with standard approaches, without any retraining. Judging press-code compliance from the article alone is hard and models tend to see violations where there are none, but they do much better when they also see the reader's complaint and the publisher's response. Our analysis of more than 3,000 research papers shows that automatic evaluation with LLMs as judges is now more common than human evaluation but is rarely checked against human judgement, which is why we evaluate our assistants with the editors who use them.

**Publications**

- [Training-Free Character-Length Control in Summarization with Diffusion Language Models](/publications/castle-2026-training/) (EMNLP 2026)
- [AI-Assisted Length-Constrained Summarization in News Agency Workflows](/publications/gabryszak-2026-ai/) (INLG 2026, non-archival abstract)
- [Compliance Assessment and Justification Generation for Journalistic Self-Regulation](/publications/gabryszak-2026-compliance/) (INLG 2026, non-archival abstract)
- [What Are We Measuring in NLG? A Meta-Analysis of Evaluation Trends 2020-2025](/publications/yang-2026-what/) (EMNLP 2026)
