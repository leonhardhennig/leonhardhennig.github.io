---
title: "Berlin Big Data Center (BBDC)"
summary: "Scalable text analytics and information extraction in Germany's national big data competence center, phases 1 and 2 (2014–2022), which grew into BIFOLD."
date: '2014-01-01'
featured: false
tags:
  - Past project
links:
  - type: site
    url: https://www.dfki.de/en/web/research/projects-and-publications/project/bbdcii
    label: DFKI project page
  - type: site
    url: https://www.bifold.berlin
    label: BIFOLD
---

**Period:** 2014–2018 (phase 1), 2018–2022 (phase 2) · **Funding:** BMBF (01IS14013E, 01IS18025E) · **Partners:** TU Berlin (coordinator), Zuse Institute Berlin, Fraunhofer HHI, Charité, HU Berlin, FU Berlin and others · **My role:** Joint proposal author with Hans Uszkoreit and technical lead DFKI (phase 1); supporting author and DFKI lead (phase 2) · [DFKI project page](https://www.dfki.de/en/web/research/projects-and-publications/project/bbdcii)

The Berlin Big Data Center was one of two national competence centers that the German government set up in 2014 to bring scalable data management and machine learning together. Database researchers built systems such as Apache Flink that process huge data streams across many machines, while machine learning researchers developed the models that make sense of the data, and BBDC's bet was that both sides would do better when designed together. Real applications in medicine, materials science and "information marketplaces" served as test cases. In its second phase, BBDC joined forces with the Berlin Center for Machine Learning and eventually became the [Berlin Institute for the Foundations of Learning and Data (BIFOLD)](https://www.bifold.berlin), one of Germany's permanent national AI centers.

Our lab contributed the language technology side, working on how to extract structured knowledge from large and fast-moving streams of text:

- **Phase 1: text analytics at scale.** We built SPREE, a text analytics pipeline running on Apache Flink that processes news, RSS feeds and tweets in German and English in near real time, from language identification through named entity recognition, entity linking and geolocation to the extraction of events such as traffic jams, strikes or company acquisitions. We also used Flink to generate distantly supervised training data at scale by joining millions of sentences with facts from knowledge bases such as DBpedia and Freebase.
- **Phase 2: neural information extraction and conversational interfaces.** We moved relation extraction to pre-trained transformer language models, studied what these models learn and where they fail, extended them to many languages, and explored conversational assistants, explainability methods and weak supervision. In a smaller sub-project, we built a German corpus of patient forum posts to study how well the detection of adverse drug reactions transfers from English to German.

What we learned: Running a complete NLP pipeline inside a stream processing engine is practical, as SPREE handled a tweet in about 250 ms and an RSS message in about one second, and a four-server cluster could absorb roughly a hundred times the incoming data volume without added latency. Distributing the training of classic sequence models across a cluster also paid off, as our Flink-based CRF matched state-of-the-art accuracy on standard NER benchmarks while scaling training across a cluster. Hand-crafted and automatically learned extraction patterns clearly fell behind statistical and neural models on industry relations, which pushed us towards learned representations. Our transformer-based relation extraction models TRE and DISTRE reached state-of-the-art results on standard benchmarks without any hand-engineered linguistic features. A careful re-annotation of TACRED, the most widely used relation extraction benchmark, showed that label errors cost models about 8 F1 points and that more than half of the hardest examples had to be relabelled. Building prompts from relation triples with only minimal translation turned out to be enough to classify relations in 14 languages, beating standard fine-tuning in both full-data and few-shot settings. For adverse drug reactions, transferring a classifier from English to German worked only partly, but high-recall models proved useful as filters that cut down manual annotation effort.

**Publications**

- [Real-Time Discovery and Geospatial Visualization of Mobility and Industry Events from Large-Scale, Heterogeneous Data Streams](/publications/hennig-2016-real/) (ACL 2016 Demos)
- [Streaming Text Analytics for Real-Time Event Recognition](/publications/thomas-2017-streaming/) (RANLP 2017)
- [In-Memory Distributed Training of Linear-Chain Conditional Random Fields with an Application to Fine-Grained Named Entity Recognition](/publications/schwarzenberg-2017-memory/) (GSCL 2017)
- [Improving Relation Extraction by Pre-trained Language Representations](/publications/alt-2019-improving/) (AKBC 2019)
- [Fine-tuning Pre-Trained Transformer Language Models to Distantly Supervised Relation Extraction](/publications/alt-2019-fine/) (ACL 2019)
- [TACRED Revisited: A Thorough Evaluation of the TACRED Relation Extraction Task](/publications/alt-2020-tacred/) (ACL 2020)
- [Probing Linguistic Features of Sentence-Level Representations in Relation Extraction](/publications/alt-2020-probing/) (ACL 2020)
- [Multilingual Relation Classification via Efficient and Effective Prompting](/publications/chen-2022-multilingual/) (EMNLP 2022)
