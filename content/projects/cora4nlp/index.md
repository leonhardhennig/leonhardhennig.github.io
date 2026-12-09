---
title: "Cora4NLP – Contextual reasoning and adaptation for NLP"
summary: "Basic research on language understanding with little training data, across languages and domains that change over time, with a focus on information extraction (2020–2023)."
date: '2020-01-01'
featured: false
tags:
  - Past project
links:
  - type: site
    url: https://cora4nlp.github.io/
---

**Period:** 2020–2023 · **Funding:** BMBF (01IW20010) · **My role:** Supporting author of the proposal; project lead for the Speech and Language Technology Lab · [Project website](https://cora4nlp.github.io/)

Language leaves a lot unsaid, and it keeps changing: new domains, new terms and new languages come up all the time. Yet in 2020, most language understanding methods assumed plenty of training data in a major language, looked at little more than a single sentence, and treated the world as static. Cora4NLP was DFKI's basic research project on closing these gaps, carried out by the Speech and Language Technology Lab in Berlin and the Multilinguality and Language Technology Lab in Saarbrücken as the successor of DEEPLEE and the predecessor of [TRAILS](/projects/trails/). Our lab in Berlin focused on information extraction, that is, turning text into structured facts about entities and their relations.

In Berlin we worked on three questions:

- **Learning from little data.** How well do pre-trained language models recognise new kinds of entities and relations when only a handful of examples exist, in English, German and other languages?
- **Understanding more than a sentence.** How can models extract argument structures from entire scientific papers, and tell whether a reported relation is a fact, a possibility or a plan?
- **Adapting to change.** How can models keep up with new domains and with text written after they were trained, without retraining from scratch?

What we learned: Which pre-trained encoder works best with very few examples depends strongly on the data, with differences of up to 25 F1 points between models, so there is no single safe default. The standard practice of reporting a single micro-F1 score hides how badly relation extraction models perform on rare classes, so we argued for reporting several class-weighted scores. Building prompts directly from the structure of a relation lets multilingual relation classification work with almost no translation and beats language-specific fine-tuning, especially for lower-resource languages. On full scientific papers, our argument mining pipeline set a new state of the art for finding argumentative units, but recovering the full argument structure of a paper is still far from solved. A contrastive language model pre-trained on the task's own data degraded 3 to 20 times less on future text than standard language models. To make this research possible, we built MobIE, the first German dataset annotated for entities, entity linking and relations at once, and MultiTACRED, which brings the largest English relation extraction benchmark to twelve more languages.

**Publications**

- [MultiTACRED: A Multilingual Version of the TAC Relation Extraction Dataset](/publications/hennig-2023-multitacred/) (ACL 2023)
- [Multilingual Relation Classification via Efficient and Effective Prompting](/publications/chen-2022-multilingual/) (EMNLP 2022)
- [A Comparative Study of Pre-trained Encoders for Low-Resource Named Entity Recognition](/publications/chen-2022-comparative/) (RepL4NLP 2022)
- [Why only Micro-F1? Class Weighting of Measures for Relation Classification](/publications/harbecke-2022-why/) (NLP Power! 2022)
- [Full-Text Argumentation Mining on Scientific Publications](/publications/binder-2022-full/) (WIESP 2022)
- [MobIE: A German Dataset for Named Entity Recognition, Entity Linking and Relation Extraction in the Mobility Domain](/publications/hennig-2021-mobie/) (KONVENS 2021)
