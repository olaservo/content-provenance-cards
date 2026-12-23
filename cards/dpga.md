---
name: Digital Public Goods Alliance
aliases: [DPGA, DPG Standard, DPG Registry, DPGs for AI, DPG4AI, DPG Defence Playbook]
type: organization
website: https://www.digitalpublicgoods.net
news: https://www.digitalpublicgoods.net/blog
status: Review of the training data rule for AI systems took comments until 2026-11-18, and its issue closed 2026-12-01 with the outcome still to be announced; DPGs for AI collection launched 2026-10-29
contribute: "[DPG Standard issues](https://github.com/DPGAlliance/dpg-standard/issues)"
tags: [type/organization, layer/licensing, layer/permissions, layer/governance, topic/quality]
updated: 2026-12-23
---
Alliance of governments, multilateral bodies and other organisations. Its secretariat maintains the DPG Standard and a registry of the open-source software, open data, open AI systems and open content collections reviewed against it. Its rules say which licences an AI system's training data needs, and which defences against AI crawlers and scraping an open dataset or content collection can use and stay listed.

## Topics
- **Open training data**: what an AI system must release to be recognised as a digital public good. The [rules set out on 2025-05-21](https://www.digitalpublicgoods.net/blog/ai-systems-as-dpgs) require the datasets used to train, validate and test the system to carry licences that conform to the Open Definition. The post says "all data used in an AI system must be open and available". A [public review](https://github.com/DPGAlliance/dpg-standard/issues/216) of the rule took comments from 2026-10-29 to 2026-11-18, and describes itself as "not a review premised on relaxing or changing the openness requirement". The indicators on the [Standard's page](https://www.digitalpublicgoods.net/standard) do not mention AI systems (read 2026-12-23).
- **Access controls on open data**: how far an open dataset or content collection can limit automated access and keep its listing. The [open licensing guide](https://github.com/DPGAlliance/dpg-resources/wiki/2.-Open-Licensing) allows "logins, registrations, API keys, and API throttling", provided they "do not discriminate against any users".
- **Defences against AI scraping**: telling owners of open data and content which defences are compatible with staying open. The [DPG Defence Playbook](https://content.digitalpublicgoods.net/The_DPG_Defence_Playbook_90d076d138.pdf) (version 1.0, July 2026) rates 27 mechanisms as Acceptable, Grey Area or Fails against the Open Definition and the DPG Standard. It rates as Acceptable a robots.txt policy, preference signals such as the TDM reservation protocol ([[w3c-tdmrep]]) and attribution standards, for which it gives [[c2pa]] as an example. It rates blocking named AI crawlers, API keys and API rate limiting as Grey Area, and paywalls and data poisoning as Fails. The open licensing guide allows API keys and API throttling for open data and content. A paid API offered beside free access, such as Wikimedia Enterprise ([[wikimedia]]), is "Acceptable if used in parallel".
- **What AI developers owe open projects**: a [concept note](https://dpgalliance.github.io/dpg-public-letters/dpg-open-content-data/en) by owners of open data and open content digital public goods, in the DPGA's public letters repository, asks AI companies to publish the major sources in their training corpora, to comply with robots.txt and to fund the projects whose content they rely on. It asks for standards under which "AI outputs must link back to and cite the original source datasets". Wikipedia is among the projects it acknowledges.
- **Documented AI datasets**: the [criteria](https://github.com/DPGAlliance/dpg-standard/blob/main/collections/dpgs-for-ai/criteria.md) for the DPGs for AI collection (version 0.1.0) require an open dataset to have machine-readable metadata, with [[croissant]] preferred, and documentation of bias, limitations and how the data was collected. A copyright attestation, an "explicit statement of the legal basis for source inputs", is recommended and not required.

## Related
- The licensing guide describes the Open Definition as "recommended by the Open Knowledge Foundation" ([[okfn]]). The Playbook says the definition "was developed in 2005, in a pre-AI era", and rates a tiered licence with benefit-sharing terms, the Nwulite Obodo Open Data Licence, as Fails under it.
- The Playbook rates as Acceptable the proposal by [[okfn]] and the Wikimedia Foundation to designate open knowledge as critical digital infrastructure. It says DPGA members are developing attribution frameworks under [[cc-signals]].
- The 2025-05-21 post names [[open-future]], [[creative-commons]] and the Open Knowledge Foundation as members the DPGA consulted on the AI rules.
- The [programme](https://amm.digitalpublicgoods.net/2026/event-information) of its 2026 Annual Members Meeting listed a roundtable on 2026-11-18, "Enabling Attribution for AI Systems through DPGA Standard Indicators", with Creative Commons, the Wikimedia Foundation, the Open Source Initiative, the Open Knowledge Foundation and Open Future. The DPGA's [recap](https://www.digitalpublicgoods.net/blog/dpga-amm-2026-paris) says workshops covered "the need for attribution" and reports no outcome (read 2026-12-23).

## Compare
- The Playbook describes attribution standards as "Forcing a behavioural loop where AI outputs must link back to and cite the original source datasets that informed them", with C2PA as its example. [[c2pa]] specifies signed manifests bound to an asset (Playbook page 11, read 2026-12-23).

## In use
- The [DPG Registry](https://www.digitalpublicgoods.net/registry) listed 259 digital public goods on 2026-12-23. Recognition is valid for one year and is then reassessed.
- The [DPGs for AI collection](https://www.digitalpublicgoods.net/dpgs-for-ai) listed six digital public goods on 2026-12-23, among them Wikipedia, Wikidata and the Mozilla Common Voice dataset.
- The [Biomass Prediction Model](https://www.digitalpublicgoods.net/r/biomass-prediction-model) is the first AI system recognised under the AI rules, according to the review issue of 2026-10-29.

## History
- 2026-12-01: Published [Rethinking Friction in the Age of AI](https://www.digitalpublicgoods.net/blog/rethinking-friction-in-the-age-of-ai), which says more than 25 owners of digital public goods have reported or shown a rise in bot traffic. The review issue for the training data rule closed the same day, with the outcome to be announced in a follow-up.
- 2026-11-17: Held its Annual Members Meeting in Paris, 17 to 19 November.
- 2026-10-29: [Launched](https://www.digitalpublicgoods.net/blog/dpg4ai-collection-launch) the DPGs for AI collection with the United Nations International Computing Centre, the Open Data Institute and Digital Futures Lab, and opened the review of the training data rule for AI systems.
- 2026-07: Published version 1.0 of the DPG Defence Playbook.
- 2025-05-21: Set out the components an AI system must release openly to be recognised as a digital public good.
