---
title: "Smart Data Web and Smart Data for Mobility"
summary: "Linking public web and news text with company and mobility data: knowledge graphs for industry and real-time event detection for transport (2015–2018)."
date: '2015-01-01'
aliases:
  - /projects/spree/
featured: false
tags:
  - Past project
links:
  - type: site
    url: https://www.dfki.de/en/web/research/projects-and-publications/project/sdw
    label: DFKI project page (Smart Data Web)
  - type: site
    url: https://www.dfki.de/en/web/research/projects-and-publications/project/sd4m
    label: DFKI project page (SD4M)
---

**Period:** 2015–2018 · **Funding:** BMWi, Smart Data programme (Smart Data Web 01MD15010A, SD4M 01MD15007B) · **Partners:** Smart Data Web: Beuth University of Applied Sciences, Leipzig University, Ubermetrics Technologies, VICO Research & Consulting, Siemens (coordinated by DFKI); SD4M: DB Systel (coordinator), idalab, init, PS-Team · **My role:** Supporting author of the full proposals; technical lead DFKI (Smart Data Web) · [DFKI project page (SDW)](https://www.dfki.de/en/web/research/projects-and-publications/project/sdw) · [DFKI project page (SD4M)](https://www.dfki.de/en/web/research/projects-and-publications/project/sd4m)

Companies need to know quickly when something outside their walls affects them: a strike at a supplier, a flood near a factory, a competitor's new product, a closed rail line. Much of this information first appears as text, in news, press releases and social media, while the companies' own knowledge sits in internal databases. Smart Data Web set out to bridge the two with knowledge graphs that combine public web knowledge with company data, tested in supply chain monitoring and market research with Siemens and the media analytics partners. Its sister project Smart Data for Mobility (SD4M), led by DB Systel, built a data platform for mobility providers that combines timetables, traffic sensors, weather and police reports with what people and operators write online.

Both projects relied on our real-time text analytics pipeline SPREE ([ACL 2016 demo](/publications/hennig-2016-real/)). Our lab's work covered:

- **Text analytics for the knowledge graph (Smart Data Web).** We extended recognition and linking of companies, products and fine-grained locations, grew relation extraction to 30 relation types, more than 20 of them about companies and their products, and delivered the extracted facts to the German Knowledge Graph and the Siemens corporate knowledge graph. We also compiled a German company dataset covering many more small and medium-sized firms than DBpedia or Freebase.
- **Mobility event detection (SD4M).** We adapted the pipeline to traffic and public transport, recognising street, stop and line names in German tweets, news and RSS feeds, normalising times and places, and linking text-based events to structured data such as timetables and OpenStreetMap. As technical coordinator we also helped integrate the platform's data sources, from 150 million tweets to weather and road sensor data.

What we learned: Linking business and mobility text to a knowledge base is hardest for the long tail, as small companies have little context to go on and names like "S1" or "Hauptstraße" exist in hundreds of places, so we resolved ambiguous places by their geographic proximity to other places mentioned in the same text. Distant supervision, which labels training data automatically by matching known facts to sentences, worked well for relations such as company headquarters with millions of examples, but failed for products and technologies, which open knowledge bases barely cover. Even a model's most confident predictions varied widely in quality, from 100% correct for financial events to 13% for company leadership, so every relation needed its own quality check before its facts could enter a knowledge graph. Our neural model for predicting where a tweet was written achieved state-of-the-art results on the WNUT 2016 benchmark and helped narrow down which "Hauptstraße" a message refers to. Comparing data sources in SD4M showed that police reports of weather-related traffic problems were confirmed by weather data, but that many weather-related problems were never reported, and that weather alone did not show a clear linear relationship with traffic flow.

**Publications**

- [Real-Time Discovery and Geospatial Visualization of Mobility and Industry Events from Large-Scale, Heterogeneous Data Streams](/publications/hennig-2016-real/) (ACL 2016 Demos)
- [Streaming Text Analytics for Real-Time Event Recognition](/publications/thomas-2017-streaming/) (RANLP 2017)
- [Twitter Geolocation Prediction Using Neural Networks](/publications/thomas-2017-twitter/) (GSCL 2017)
- [In-Memory Distributed Training of Linear-Chain Conditional Random Fields with an Application to Fine-Grained Named Entity Recognition](/publications/schwarzenberg-2017-memory/) (GSCL 2017)
- [A Corpus Study and Annotation Schema for Named Entity Recognition and Relation Extraction of Business Products](/publications/schon-2018-corpus/) (LREC 2018)
- [A German Corpus for Fine-Grained Named Entity Recognition and Relation Extraction of Traffic and Industry Events](/publications/schiersch-2018-german/) (LREC 2018)
