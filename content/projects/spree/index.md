---
title: "SPREE: real-time information extraction from text streams"
summary: "A distributed, fault-tolerant pipeline that extracts entities, relations and events from German and English text streams in real time (2015–2018)."
date: '2015-01-01'
featured: true
tags:
  - System
  - Past project
links: []
---

**Period:** 2015–2018 · **Context:** Smart Data Web (BMWi), Berlin Big Data Center (BMBF), Smart Data for Mobility (BMWi) · **My role:** Technical lead; design and development lead

SPREE ([ACL 2016 demo](https://aclanthology.org/P16-4007/); [RANLP 2017](https://aclanthology.org/R17-1096/)) is a distributed, fault-tolerant pipeline on Apache Flink that continuously ingests tweets, news and RSS feeds, recognises and links entities against a knowledge base of more than 24 million entries, extracts up to 30 relation and event types for the industry and mobility domains, and makes the results available for search, map-based monitoring and knowledge graph construction.

Four streaming pipelines for German and English, with batch variants of the same pipelines for training and evaluation, scaled across a compute cluster at about one second latency per document. SPREE populated the German Knowledge Graph and the corporate knowledge graphs of Smart Data Web, supported the market-research and supply-chain scenarios of the industry partners (Siemens, uberMetrics, VICO) and the mobility use cases of DB Systel, and was shown as a permanent exhibit at the Smart Data Forum in Berlin.

SPREE lived on in the follow-up projects [PLASS](/projects/plass/) and [Daystream](/projects/daystream/), and its industry text-mining approach was carried into [Text2Tech](/projects/text2tech/). The experience from building SPREE also shaped our later software: [PyTorch-IE](https://github.com/ArneBinder/pytorch-ie), an open-source framework for fast, reproducible and reusable information extraction models, and the [KIBA-D](/projects/kiba-d/) pipeline.
