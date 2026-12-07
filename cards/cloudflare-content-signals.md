---
name: Cloudflare Content Signals
aliases: [draft-romm-aipref-contentsignals]
type: specification
website: https://contentsignals.org
status: Individual AIPREF draft, shown as expired on Datatracker (read 2026-11-15); parsed by policycheck
discussion: "[ai-control mailing list](https://mailarchive.ietf.org/arch/browse/ai-control/)"
tags: [type/specification, layer/permissions]
updated: 2026-12-06
---
Three robots.txt categories, `search`, `ai-input` and `ai-train`, proposed as [[ietf-aipref]] vocabulary.

## Topics
- **Use categories**: separating search indexing, use as model input and training in one signal.
- **Reservation of rights**: the policy text says restrictions expressed through content signals "are express reservations of rights under Article 4" of EU Directive 2019/790 ([Cloudflare blog](https://blog.cloudflare.com/content-signals-policy/)). Article 4 is the [exception for text and data mining](https://eur-lex.europa.eu/eli/dir/2019/790/oj).

## In use
- Cloudflare's managed robots.txt serves the policy with `search=yes, ai-train=no` by default. Cloudflare said customers had turned managed robots.txt on for over 3.8 million domains at launch ([Cloudflare blog](https://blog.cloudflare.com/content-signals-policy/), 2025-09-24).
- [policycheck](https://github.com/openattribution-org/policycheck) v0.2.1 (2026-02-15) reads `Content-Signal` lines in robots.txt.
