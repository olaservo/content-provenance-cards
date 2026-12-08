---
name: IPTC
aliases: [International Press Telecommunications Council]
type: organization
website: https://iptc.org
news: https://iptc.org/news/
feed: https://iptc.org/feed/
status: RightsML and the Data Mining property; Verified News Publishers List; answered the EU opt-out consultation
contribute: "[membership](https://iptc.org/participate/membership/)"
discussion: "[public discussion forums](https://iptc.org/about-iptc/working-groups/), [RightsML forum](https://groups.io/g/iptc-rightsml)"
tags: [type/organization, layer/licensing, layer/permissions, layer/provenance, stage/trust, medium/image, medium/video]
updated: 2026-12-08
---
News-media standards body. RightsML is a profile of [[w3c-odrl]]. Its photo metadata standard has a Data Mining property. [[cawg]]'s metadata assertion can bind IPTC metadata to a C2PA manifest. With Project Origin it runs the Origin Verified News Publishers List for [[c2pa]] signing.

## Topics
- **News rights**: expressing rights for news content in machine-readable form (RightsML).
- **Recognized opt-outs**: getting the EU to recognize workable opt-out mechanisms ([[eu-ai-act-gpai-code]]).
- **Publisher identity**: establishing which news organization signed a [[c2pa]] credential, through signing certificates issued to verified publishers. Its page says the certificates "confirm organisational identity and do not make any judgement on editorial position."

## In use
- The [Origin Verified News Publishers List](https://iptc.org/verified-news-publishers-list/) names the BBC, CBC/Radio-Canada, WDR, Deutsche Welle, AFP, France Télévisions, NTB and RTÉ (read 2026-11-15). Its sample content is images.
- The C2PA conforming products list (2026-11-14) has IPTC's C2PA Signer Tool (2026-03-20) and Content Credentials Signing Service (2026-11-11), CBC/Radio-Canada's Content Provenance Platform (2026-08-26) and BBC Image Distribution Services (2026-10-16). All four sign images or video.

## History
- 2026-12-07: The IPTC News in JSON Working Group released ninjs 3.3, 2.4 and 1.8 ([IPTC](https://iptc.org/news/ninjs-iptcs-standard-for-news-in-json-updated-to-version-3-3/)). The IPTC Standards Committee approved all three versions at its Autumn Meeting in October 2026. They add a `contentDigitised` property for when content became digital, called `contentdigitised` in 1.8 and 2.4. They also add an `extensions` object on each rendition for a provider's own string values.
- 2026-11-19: The new Controlled Vocabulary server took over the cv.iptc.org address, replacing the server launched in 2014 ([IPTC](https://iptc.org/news/new-controlled-vocabulary-server-now-live-at-cv-iptc-org/)). It publishes IPTC's NewsCodes, including Digital Source Type. IPTC says every vocabulary and concept keeps its identifier URI.
- 2026-10-21: IPTC members voted at the IPTC Autumn Meeting 2026 to establish the Atomic News Working Group ([IPTC](https://iptc.org/news/iptc-launches-atomic-news-working-group/)). Its charter defines a news atom as "the smallest storage and transport unit of news and journalism". The group is to create a standard for machine-readable news in which each atom carries its own source, timestamp, attribution and context. Paul Kelly is to lead it.
