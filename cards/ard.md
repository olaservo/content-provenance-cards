---
name: Agentic Resource Discovery
aliases: [ARD, ard-spec, ard.json]
type: specification
website: https://agenticresourcediscovery.org/spec/
status: v1.0 released 2026-12-17
contribute: "[GitHub issues](https://github.com/ards-project/ard-spec/issues)"
discussion: "[Discord](https://discord.gg/2TK3Tnn27R)"
tags: [type/specification, layer/identity, layer/provenance, topic/discovery]
updated: 2026-12-31
---
A way for agents to search registries for MCP servers, skills, APIs and datasets. A registry can pass a search to other registries. A result can identify the registry that supplied it and carry separate claims about who published or assessed the artifact.

## Topics
- **Choosing tools and data**: registries index entries and answer `POST /search`. Publishers can supply representative queries to help match a request to an entry.
- **Finding a publisher's catalog**: [ARD §5](https://agenticresourcediscovery.org/spec/) recommends `/.well-known/ai-catalog.json` for new publishers. Existing publishers can keep `/.well-known/ard.json`. Consumers using well-known discovery must check both paths.
- **Publisher identity**: an identifier must be an absolute URI. The conventional `urn:air:<publisher>:<name>[:<kind>]` form names a publisher domain. A verifier checks that a publisher manifest's contributor matches that domain. With an identifier such as a UUID URN, there is no publisher domain to check and ARD recognises no publisher manifest (§4.5.1).
- **Provenance**: each contributor can supply a separate manifest in `trustManifests`, for example to attest to a build. A consumer evaluates each manifest independently. A registry can omit optional fields from search results.
- **Usage terms**: [v1.0](https://github.com/ards-project/ard-spec/blob/main/spec/ard.md) defines no dedicated entry field for a licence or entitlement (checked 2026-12-31).

## Related
- An ARD entry extends a specific revision of the [[ai-catalog]] entry. ARD adds discovery terms such as `representativeQueries`. Publishers can use JSON-LD `@context` to introduce terms from other vocabularies.

## In use
- [Banyan Search on Hugging Face](https://huggingface.co/spaces/huggingface/banyan-search/blob/main/README.md) serves [[okf]] records over ARD and the MCP tool `search_datasets`. In a search for SEC research and development expense, the result's `source` identified the search service. The record described an SEC filing concept (checked 2026-12-31).
- Hugging Face's [hf-discover](https://github.com/huggingface/hf-discover) documents its client and server as targeting ARD v0.91 (checked 2026-12-31).

## History
- 2026-12-17: [v1.0 released](https://agenticresourcediscovery.org/spec/). Consumers resolve both well-known paths.
- 2026-08-26: v0.91.
- 2026-07-09: Loose coupling with AI Catalog agreed.
- 2026-06-17: Announced by Google.
- 2026-06-16: v0.9 (Draft).
- 2026-05-28: v0.5.
