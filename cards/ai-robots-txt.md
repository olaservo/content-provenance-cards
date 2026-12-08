---
name: ai.robots.txt
type: project
website: https://github.com/ai-robots-txt/ai.robots.txt
news: https://github.com/ai-robots-txt/ai.robots.txt/releases
feed: https://github.com/ai-robots-txt/ai.robots.txt/releases.atom
contribute: "[GitHub issues](https://github.com/ai-robots-txt/ai.robots.txt/issues)"
discussion: "[GitHub discussions](https://github.com/ai-robots-txt/ai.robots.txt/discussions)"
tags: [type/project, layer/permissions]
updated: 2026-12-08
---
Community list of AI-related crawlers "of all types, regardless of purpose" ([README](https://github.com/ai-robots-txt/ai.robots.txt#readme)), with generated robots.txt, Apache .htaccess, nginx, Caddy, HAProxy and lighttpd blocks. Since v2.2 its robots.txt also carries the `__usage_ai-training` group of the [[aipref-training-token]].

## Topics
- **Crawler blocking today**: giving site operators ready-made blocks, and a record of what they deploy compared with what [[ietf-aipref]] specifies.

## In use
- v2.2 (2026-11-16) adds the [[aipref-training-token]] group `User-agent: __usage_ai-training` to its robots.txt.

## History
- 2026-12-06: [v2.3](https://github.com/ai-robots-txt/ai.robots.txt/releases/tag/v2.3) released. It adds GeneralRetrievalBot, Sofya bot and FreeSerpAIBot. It excludes `__usage_ai-training` from the generated server configs.
- 2026-11-16: [v2.2](https://github.com/ai-robots-txt/ai.robots.txt/releases/tag/v2.2) released with the `__usage_ai-training` token.
