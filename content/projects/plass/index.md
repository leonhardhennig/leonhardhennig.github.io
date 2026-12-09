---
title: "PLASS – Platform for analytical supply chain management services"
summary: "Extracting supply chain events and risks from multilingual news and web text with neural information extraction, in a consortium coordinated by Siemens (2019–2022)."
date: '2019-01-01'
featured: false
tags:
  - Past project
links:
  - type: site
    url: https://www.dfki.de/en/web/research/projects-and-publications/project/plass
    label: DFKI project page
---

**Period:** 2019–2022 · **Funding:** BMWi (Smarte Datenwirtschaft, 01MD19003E) · **Partners:** Siemens (coordinator), Beuth University of Applied Sciences, Ubermetrics Technologies, InfAI (Leipzig University) · **My role:** Principal investigator; lead author of sketch and full proposal; DFKI lead; technical consortium lead · [DFKI project page](https://www.dfki.de/en/web/research/projects-and-publications/project/plass)

Supply chains can be disrupted within days, as the pandemic, the blocked Suez Canal and the war in Ukraine have shown. Companies that want to react early need to spot relevant events, such as a supplier's insolvency, a factory fire or an acquisition, as soon as they are reported, including in regional and non-English sources about small, specialised suppliers. PLASS built a prototype platform that helps supply chain managers monitor their suppliers and assess risks, and DFKI was responsible for turning news and web text into structured knowledge about companies, products and supply chain events, building on our earlier text-mining pipeline [SPREE](/projects/smart-data-web/). The core research problem was that many of the most important events are rare, so there is little or only noisy training data for them.

DFKI's work focused on:

- **Neural information extraction with little data.** We developed and compared models for recognising companies, products and concepts and the relations between them, using pre-trained language models, transfer learning, few-shot learning and self-training, and released our framework and models as open source.
- **Reliable evaluation.** We examined how much of the remaining errors in relation extraction come from the models and how much from the benchmark data and the way it is scored.
- **Multilingual extraction and factuality.** We extended our methods to non-English sources and built a dataset of business news to tell whether a reported acquisition, merger or layoff actually happened, is planned, or was called off.

What we learned: When trained annotators rechecked the hardest examples of TACRED, the most widely used relation extraction benchmark, more than half needed new labels, and models scored about 8 F1 points higher on the corrected data, which the original authors at Stanford now recommend as the standard. Fine-tuning pre-trained language models clearly improves relation extraction, especially when training data is generated automatically and is therefore noisy. Whether a reported business event is a fact, a plan or a cancellation is signalled by different words for different event types, such as "block" for a failed acquisition but "not" for a layoff that did not happen. Multilingual models transferred surprisingly well from English to other languages on benchmark data, which promises much cheaper monitoring of regional sources. At the same time, even state-of-the-art models remained sensitive to quirks in their training data and to basic phenomena such as negation, which is why deploying them in specialised industrial domains still needs careful evaluation.

**Publications**

- [TACRED Revisited: A Thorough Evaluation of the TACRED Relation Extraction Task](/publications/alt-2020-tacred/) (ACL 2020)
- [Fine-tuning Pre-Trained Transformer Language Models to Distantly Supervised Relation Extraction](/publications/alt-2019-fine/) (ACL 2019)
- [Multilingual Relation Classification via Efficient and Effective Prompting](/publications/chen-2022-multilingual/) (EMNLP 2022)
- [Semantische Technologien für Enterprise Intelligence am Beispiel von Lieferkettenbeobachtung](/publications/hennig-2021-semantische/) (Springer Vieweg, 2021)
