---
title: João Paulo Schiavon - Resume
description: Resume of João Paulo Schiavon, Data Science Engineer and Software Engineer.
layout: ../layouts/Minimalist.astro
pdfLink: resume.pdf
---

# João Paulo Schiavon

**Data Science Engineer | Software Engineer**

Florianópolis, BR | hey@joaopaulo.me | https://joaopaulo.me

Data Science Engineer with ~7 years turning raw, messy data into models that run in production. At Mercado Livre I work on the models and services that estimate how long a seller takes to hand a package to the carrier, which feeds the delivery date buyers see, and on models that help warehouses choose which stock locations to count. Before that, at Softplan, I built NLP pipelines that classify 1.5M+ judicial documents a day. In my M.Sc. research at UFSC, I use ML and LLMs to find signs of fraud in public spending. My work covers the whole path: data pipelines, modeling, experiments, serving, and the tooling and monitoring around them.

## Work Experience

### [Mercado Livre - Florianópolis/Brazil](https://www.mercadolivre.com.br/)

#### DATA SCIENCE ENGINEER | Jul 2024 - Present

- **Seller handling time**, the estimate behind the delivery date buyers see: set up the initial structure of the training pipeline for the team's new model generation, built an offline evaluation bench against the legacy system with walk-forward validation, and analyzed the team's A/B test.
- Built the first version of the event-driven Go service that delivers these predictions per seller, with staged and shadow releases for new model versions.
- Extended seller handling time to cross-border sellers: data models, training and prediction pipelines, offline simulations and serving.
- **Inventory record inaccuracy**, models that choose which warehouse stock locations to count: added retraining with data-drift reports, threshold-calibration simulations and separate models for smaller and larger warehouses, and moved experiment tracking to MLflow.

### [Compass.UOL - Florianópolis/Brazil](https://compass.uol/en/home/)

#### DATA SCIENTIST | Nov 2023 - Jun 2024

- Analyzed customer data and used clustering to find patterns in customer datasets.
- Used LLMs to generate product descriptions and to classify and recommend products.
- Built data visualizations that presented the results to the team.

### [Softplan - Florianópolis/Brazil](https://www.softplan.com.br/)

#### DATA SCIENTIST | Nov 2020 - Nov 2023

- Built a document classification pipeline processing 1.5M+ documents a day (FastAPI, RabbitMQ, Celery).
- Built an ETL handling 1M+ documents a day on AWS (Lambda, SQS, S3).
- Trained NLP models for Brazil's judicial system: classification, NER and relation extraction. Tested LLM summarization to cut processing effort.
- Built an annotation platform, a Doccano fork (Django, Vue.js, PostgreSQL, Elasticsearch percolation), that let non-technical users create 150+ document classifiers.
- Set up dataset and model versioning with DVC in a CI/CD pipeline.

### [Finch Soluções - Bauru/Brazil](https://finchsolucoes.com.br/)

#### DATA SCIENTIST | Mar 2020 - Nov 2020

- Built an Airflow pipeline that updates input data and retrains models every week.
- Trained an NLP model that classifies clusters of legacy documents, so clients could organize their historical data.
- Parallelized NER jobs with Ray, making processing 25% faster.

### Nindoo - São Paulo/Brazil

#### SOFTWARE ENGINEER / PYTHON DEVELOPER | Jun 2019 - Mar 2020

- Built web crawlers for government portals with Selenium and Scrapy, coordinated with RabbitMQ and Celery.

### Earlier

- **EY - São Paulo/Brazil** | Trainee, Customer Advisory | Feb 2019 - Jun 2019
- **New Way - Bauru/Brazil** | Software Engineer Intern: annotation tool for chatbot dialogue data and ML for chat | Jan 2017 - Feb 2018

## Research

### UFSC - Florianópolis/Brazil

#### M.SC. RESEARCHER, COMPUTER SCIENCE (PPGCC) | 2024 - Present

Fraud detection in public spending with ML and LLMs, with CEOS/UFSC and the Santa Catarina State Prosecution Office (MPSC). Advisor: Prof. Dr. Márcio Castro; co-advisor: Prof. Dr. Jônata Tyska.

- Proposed an unsupervised consensus ensemble (Isolation Forest, KNN, LOF, GMM, OCSVM) for parliamentary expenses, published in the [_International Journal of Data Science and Analytics_](https://doi.org/10.1007/s41060-026-01079-9) (2026).
- Dissertation: an LLM extraction pipeline plus Positive-Unlabeled learning to rank tenders that resemble confirmed fraud.

## Education

- **M.Sc. Candidate, Computer Science**, UFSC | 2024 - Present
- **Bachelor, Computer Science**, UNESP | May 2015 - Jun 2019
- **Languages:** native Portuguese · advanced English · professional Spanish · basic Japanese
