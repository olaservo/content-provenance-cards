---
name: Open Knowledge Format
aliases: [OKF]
type: specification
website: https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md
status: v0.3 added to the specification repository on 2026-10-23
contribute: "[Specification repository](https://github.com/open-knowledge-format/open-knowledge-format)"
tags: [type/specification, layer/provenance, layer/attribution, stage/at-rest, medium/data, topic/lineage, topic/quality]
updated: 2026-12-31
---
A Markdown format for sharing knowledge about data and systems with people and AI agents. A document can list the sources it draws on, credit a source for an individual claim and record who verified the document.

## Topics
- **Source lineage**: the optional `sources` list records what a document draws on. A source can be a URL, a file in the same bundle or a description of a collection such as all queries in a project.
- **Credit for a claim**: a Markdown footnote such as `[^survey]` points to the source whose `id` is `survey`. The citation survives a change in the order of the sources. [Section 5.1](https://github.com/open-knowledge-format/open-knowledge-format/blob/main/SPEC.md#51-provenance-sources) gives an example.
- **Verification**: `generated` records who or what produced the content. `verified` records checks against the sources or the underlying asset. When both timestamps are present, a reader can compare the last meaningful change with the verification date.
- **Freshness**: `stale_after` tells consumers when the information needs checking again.

## In use
- [Banyan Search](https://huggingface.co/spaces/huggingface/banyan-search/blob/main/README.md) returns OKF documents through [[ard]] and MCP. Its SEC research and development expense record links to access instructions with `source: ./_access.md`. This singular field serves a different purpose from the optional `sources` list used for claim attribution (checked 2026-12-31).

## History
- 2026-10-23: [v0.3 added to the repository](https://github.com/open-knowledge-format/open-knowledge-format/commit/9506f310ed17c4f7c4ec942fb5a4aadce6152629).
