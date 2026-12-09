---
title: "Daystream – Data analytics and AI for safe and reliable mobility"
summary: "Real-time detection of safety- and operations-critical mobility events from text and data streams, coordinated by DFKI (2017–2020)."
date: '2017-01-01'
featured: false
tags:
  - Past project
links:
  - type: site
    url: https://www.dfki.de/en/web/research/projects-and-publications/project/daystream
    label: DFKI project page
---

**Period:** 2017–2020 · **Funding:** BMVI (mFUND, 19F2031A) · **Partners:** DB Sicherheit, idalab, University of Kassel, Rhein-Main-Verkehrsverbund Servicegesellschaft · **My role:** Principal investigator; lead for the Speech and Language Technology Lab; technical consortium lead (project coordinated by DFKI) · [DFKI project page](https://www.dfki.de/en/web/research/projects-and-publications/project/daystream)

Accidents, disruptions, construction sites or security incidents in public transport often show up first in text: in traffic reports, operator announcements, news and social media posts. Transport operators and security staff could react much faster if they learned about such events in real time and knew exactly where they happen. Daystream developed data-driven methods to detect, track and predict safety- and operations-critical mobility events from a continuous stream of structured and unstructured data, and to link the results into new, partly open data resources for the federal mobility data portal mCloud.

Our lab was responsible for the language technology:

- **Real-time event extraction.** We extended our streaming text-mining pipeline [SPREE](/projects/spree/), built on Apache Flink, to recognise mobility events such as accidents, traffic jams, closures and rail replacement services in German text as it arrives.
- **Fine-grained locations.** To be useful for operators, an event must be tied to a specific street, stop or route, not just a city, so we developed models for recognising such geo-entities and linking them to OpenStreetMap and Wikidata.
- **Training and test data.** Since no suitable German data existed, we built and released annotated corpora of traffic reports and social media posts.

What came out of it: Our German corpus of traffic and industry events annotates streets, stops and routes as well as 15 types of events such as accidents and traffic jams, and the follow-up dataset MobIE became the first German dataset that combines entity recognition, entity linking and relation extraction in one resource. Our neural model for predicting where a tweet was written, using both its text and metadata, achieved state-of-the-art accuracy on a public benchmark. The streaming pipeline processed incoming documents with about one second of latency, and the MobIE data was later reused to train models for interpreting emergency calls.

**Publications**

- [Streaming Text Analytics for Real-Time Event Recognition](/publications/thomas-2017-streaming/) (RANLP 2017)
- [Twitter Geolocation Prediction Using Neural Networks](/publications/thomas-2017-twitter/) (GSCL 2017)
- [A German Corpus for Fine-Grained Named Entity Recognition and Relation Extraction of Traffic and Industry Events](/publications/schiersch-2018-german/) (LREC 2018)
- [MobIE: A German Dataset for Named Entity Recognition, Entity Linking and Relation Extraction in the Mobility Domain](/publications/hennig-2021-mobie/) (KONVENS 2021)
