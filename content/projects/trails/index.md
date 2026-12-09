---
title: "TRAILS – Trustworthy and Inclusive Machines"
summary: "Basic research on where large language models fall short: long-tail phenomena, hidden biases, underrepresented languages, and efficiency (2024–2027)."
date: '2024-01-01'
featured: true
tags:
  - Current project
links:
  - type: site
    url: https://trails-dfki.github.io/
---

**Period:** 2024–2027 · **Funding:** BMFTR (16IW24005) · **My role:** Co-lead author of the proposal (with Simon Ostermann); project lead for the Speech and Language Technology Lab · [Project website](https://trails-dfki.github.io/)

Today's language models learn from enormous amounts of uncurated web text. That makes them strongest on what is common, such as major languages, mainstream viewpoints and frequent phenomena, and weakest on the "long tail": smaller languages and cultures, rare but critical cases such as negated side effects in a medical text, and subtle framing in political language. Because standard benchmarks also mostly test the common cases, these weaknesses and the biases behind them often go unnoticed, and the race for ever larger models shuts out everyone who cannot afford them. TRAILS is DFKI's basic research project on these gaps, carried out jointly by the Speech and Language Technology Lab and the Multilinguality and Language Technology Lab as the successor of DEEPLEE and [Cora4NLP](/projects/cora4nlp/).

In our lab we work on three questions:

- **Testing the long tail.** We build test suites and benchmarks for rare but high-stakes cases, for example in drug safety, biomedical literature and fact-checking, to find out what models really can and cannot do.
- **Bias and trust.** We study how hidden biases, such as sensitivity to political framing, affect LLM judgements, and how far professionals can rely on LLM output in their daily work.
- **Efficiency.** We develop methods that make models cheaper to train and that work well with little training data, so that trustworthy NLP does not depend on the largest models.

What we have learned so far: Classifiers for adverse drug effects that score almost identically on standard test sets behave very differently on hand-crafted test cases for negation and temporal order, and often mistake a beneficial effect for a side effect. When fact-checking German political claims, LLMs are swayed more by judgmental wording, such as "mandatory contributions" instead of "social contributions", than by the political leaning of a claim, and asking them to be objective does not fix this. In biomedical texts, LLMs recognise relations between drugs and diseases well, but struggle to tell an established fact from a possibility or a hypothesis, a distinction that matters before such statements enter a knowledge base. Professional editors preferred LLM-rewritten help texts over the human-written reference in 42% of cases, so LLMs can support editorial work but not replace it. A modified attention mechanism halves the number of training steps needed to pre-train BERT-like models while slightly improving accuracy, and a compact model that classifies all relation types jointly won the DialAM-2024 shared task on argument mining in dialogue.

**Publications**

- [Evaluating the Robustness of Adverse Drug Event Classification Models using Templates](https://aclanthology.org/2024.bionlp-1.3/) (BioNLP 2024)
- [PolBiX: Detecting LLMs' Political Bias in Fact-Checking through X-phemisms](https://aclanthology.org/2025.findings-emnlp.932/) (Findings of EMNLP 2025)
- [From Facts to Hypotheses: Joint Detection of Biomedical Relations and Epistemic Commitment Using LLMs](https://aclanthology.org/2026.lrec-1.602/) (LREC 2026)
- [Enhancing Editorial Tasks: A Case Study on Rewriting Customer Help Page Contents Using Large Language Models](/publications/gabryszak-2024-enhancing/) (INLG 2024)
- [Symmetric Dot-Product Attention for Efficient Training of BERT Language Models](/publications/courtois-2024-symmetric/) (Findings of ACL 2024)
- [DFKI-MLST at DialAM-2024 Shared Task: System Description](/publications/binder-2024-dfki/) (ArgMining 2024)
- [Reverse Probing: Evaluating Knowledge Transfer via Finetuned Task Embeddings for Coreference Resolution](/publications/anikina-2025-reverse/) (RepL4NLP 2025)
