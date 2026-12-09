---
title: "Daystream – Data analytics and AI for safe and reliable mobility"
summary: "Real-time detection of safety- and operations-critical mobility events by combining sensor data with text, coordinated by DFKI (2017–2020)."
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

Traffic jams, accidents, delays and disruptions in public transport leave traces in many places at once: in road sensors, timetable and delay forecasts, weather data, and in text such as traffic reports, operator announcements and social media posts. Daystream asked how these sources can be combined to detect, track and predict safety- and operations-critical mobility events in real time. The project explored this in three scenarios: steering football fans' journeys to and from matches (security), assessing the risk of wildlife collisions on roads in Hesse (safety), and keeping public transport running smoothly in the Rhine-Main region (service).

As coordinator, DFKI built the data and text analytics backbone of the project:

- **Data integration.** We connected and continuously crawled road sensor data from Hessen Mobil, weather data, timetables and delay forecasts, open geodata and web text, and modelled mobility events and their causes in a shared event ontology.
- **Real-time text analytics.** On Apache Flink, we built a pipeline that recognises streets, stops, lines and places in German text, links them to OpenStreetMap, Wikidata and public transport identifiers, and extracts events such as accidents, traffic jams and rail replacement services.
- **Combining text and sensor events.** We investigated how events reported in text can be matched to anomalies detected in sensor and public transport data.

What we learned: Dictionary-based recognition of streets, stops and lines was not accurate enough, and only models trained on our own corpus of about 3,000 annotated traffic reports made location recognition reliable. Pattern-based event extraction also fell short, so we developed TRE, an early relation extraction model built on a pre-trained transformer language model, which reached state-of-the-art results and matched the previous best result on the TACRED benchmark with only a fifth of the training data. Matching text reports to sensor events was limited less by the sensors than by the text side: locations in text are fuzzy compared to exact sensor positions, and most sensor-detected events, such as short traffic jams, are never reported in text at all. Anonymised mobile phone location data, planned as an additional source, proved too imprecise to be useful. We released our annotated corpus of 3,541 traffic reports on the federal mobility data portal mCloud, and it later became part of the MobIE dataset, which has since been reused to train models for interpreting emergency calls.

**Publications**

- [Improving Relation Extraction by Pre-trained Language Representations](/publications/alt-2019-improving/) (AKBC 2019)
- [Fine-tuning Pre-Trained Transformer Language Models to Distantly Supervised Relation Extraction](/publications/alt-2019-fine/) (ACL 2019)
- [A German Corpus for Fine-Grained Named Entity Recognition and Relation Extraction of Traffic and Industry Events](/publications/schiersch-2018-german/) (LREC 2018)
- [Twitter Geolocation Prediction Using Neural Networks](/publications/thomas-2017-twitter/) (GSCL 2017)
- [MobIE: A German Dataset for Named Entity Recognition, Entity Linking and Relation Extraction in the Mobility Domain](/publications/hennig-2021-mobie/) (KONVENS 2021)
