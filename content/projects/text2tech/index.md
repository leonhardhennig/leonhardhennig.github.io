---
title: "Text2Tech – Deep-learning-based text mining for technology monitoring in automotive production"
summary: "Extracting knowledge about technologies, materials, methods and companies from German and English text for automotive technology monitoring (2022–2025)."
date: '2022-01-01'
featured: false
tags:
  - Past project
links:
  - type: site
    url: https://www.text2tech.de/
    label: Project website
  - type: site
    url: https://www.dfki.de/en/web/research/projects-and-publications/project/text2tech
    label: DFKI project page
---

**Period:** 2022–2025 · **Funding:** BMBF (KI4KMU, 01IS22017B) · **Partners:** Neofonie (coordinator), inpro (a joint venture of Volkswagen and Siemens) · **My role:** Principal investigator; lead author of sketch and full proposal; DFKI lead · [Project website](https://www.text2tech.de/) · [DFKI project page](https://www.dfki.de/en/web/research/projects-and-publications/project/text2tech)

Companies in automotive production need to know early which new technologies, materials and manufacturing methods are emerging, and who is working on them. Today this technology monitoring is largely manual reading of news, scientific articles and patents. Text2Tech developed AI methods that extract this knowledge automatically from German and English texts and store it in a knowledge graph, carrying the industry text-mining approach of [SPREE](/projects/smart-data-web/) into the era of deep learning and large language models. Unlike people, places or companies, technologies have no standard names and no ready-made training data, so the project had to start from scratch.

DFKI was responsible for the core language technology:

- **Data.** Together with the partners we defined what counts as a technological system, a method, a material, a technology field or an organisation, and annotated about 200 news articles, scientific papers and patents for entities, relations and links to Wikidata.
- **Recognition models.** We compared few-shot learning, fine-tuned multilingual encoders and prompted large language models for recognising technologies and the relations between them.
- **Multilingual relation extraction and entity linking.** With MultiTACRED, a translation of a standard relation extraction benchmark into twelve languages, we studied how well relation extraction transfers across languages, and we evaluated state-of-the-art methods for linking extracted entities to Wikidata.

What we learned: Defining technology concepts precisely enough for consistent annotation took several rounds of guideline refinement with at least three annotators per document. Models fine-tuned on the project's own data clearly outperformed few-shot methods, but technology entities remain much harder to recognise than standard entity types, with F1 scores around 0.5. Prompted LLMs came close to the fine-tuned models and handled some complex classes better, which makes a combination of both the most promising approach, and LLMs proved useful for pre-annotating data to speed up manual labelling. Wikidata covers most of the relevant technology concepts, but off-the-shelf entity linkers, built for people, places and companies, need domain adaptation to find them. Across languages, models trained on machine-translated data come close to English performance for most languages, and languages that are poorly represented in a model's pre-training data benefit most from adding translated training data.

**Publications**

- [MultiTACRED: A Multilingual Version of the TAC Relation Extraction Dataset](/publications/hennig-2023-multitacred/) (ACL 2023)
- [Text2Tech - Deep Learning-based Text Mining for Technology Monitoring in Automotive Production](/publications/seipp-2023-text2tech/) (Global TechMining Conference 2023, talk)
- [Deep Learning-based Text Mining for Technology Monitoring in the Automotive Domain](/publications/seipp-2024-deep/) (Global TechMining Conference 2024, talk)
- [Text2Tech – Deep Learning-gestütztes Text Mining für Technologiemonitoring in der Automobilproduktion](/publications/sandig-2025-text2tech/) (project report, TIB Hannover)
