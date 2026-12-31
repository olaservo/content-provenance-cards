---
name: AI Catalog
aliases: [Agent-Card, ai-catalog.json]
type: specification
website: https://github.com/Agent-Card/ai-catalog
status: [v0.9 is the release candidate for v1.0](https://github.com/Agent-Card/ai-catalog/blob/main/specification/ai-catalog.md) (checked 2026-12-31). ARD v1.0 adopted the entry format on 2026-12-17.
contribute: "[GitHub issues](https://github.com/Agent-Card/ai-catalog/issues)"
discussion: "[GitHub discussions](https://github.com/Agent-Card/ai-catalog/discussions)"
meetings: "[TSC meetings](https://github.com/Agent-Card/ai-catalog/blob/main/GOVERNANCE.md#tsc-meetings)"
tags: [type/specification, layer/provenance, layer/identity, stage/at-rest, topic/discovery]
updated: 2026-12-31
---
Catalog format for discovering agents, MCP servers and skills. A catalog is a JSON list of typed entries that a domain can serve at `/.well-known/ai-catalog.json`, and an entry can be another catalog. A four-seat Technical Steering Committee governs it, with two seats nominated by the [[mcp]] core maintainers and two by the A2A steering committee.

## Topics
- **Discovery**: finding agents, servers and skills across vendors.
- **Catalog trust**: publishers, assessors and operators can each add a [trust manifest](https://github.com/Agent-Card/ai-catalog/blob/main/specification/ai-catalog.md) to an entry's `trustManifests` array. A signature authenticates that contributor's manifest, including the artifact release it describes. Other contributors can add their own claims independently.
- **Publisher and operator**: the party that runs a catalog (`host`) and the party responsible for an artifact (`publisher`) are separate roles. An operator that lists an artifact it does not publish must use an identifier under its own control, and "MUST NOT infer publisher authorization from the artifact's URL or an unsigned `publisher` field" (Catalog Projection).
- **Policy links**: the Policy URLs extension carries `privacyPolicyUrl` and `termsOfServiceUrl` for an artifact. A catalog signature covers the URL strings and not the documents behind them. The spec has no field for machine-readable usage terms or for the entitlements an artifact covers (read 2026-11-16).

## Related
- Entry types include `application/mcp-server-card+json` for [[mcp-server-cards]] and `application/agent-skills+zip` for [[agent-skills]] bundles.
- [[ard]] v1.0 builds on a [specific revision of the catalog entry](https://github.com/ards-project/ard-spec/blob/main/spec/ard.md). Later changes to AI Catalog reach ARD when it updates that reference. An ARD search result can be a valid catalog entry even when the registry leaves out some discovery metadata.

## Compare
- A path parallel to the [[agent-skills-signing]]. Neither cites the other (searched 2026-11-15).

## In use
- The [[mcp-registry]] serves an experimental [catalog](https://registry.modelcontextprotocol.io/.well-known/ai-catalog.json) of its active remote servers, at `specVersion` 0.9 (checked 2026-12-14).

## History
- 2026-12-17: [ARD v1.0](https://agenticresourcediscovery.org/spec/) adopted the catalog entry as the basis for entries and search results.
- 2026-11-11: Spec aligned with ADR-0028 ([PR 131](https://github.com/Agent-Card/ai-catalog/pull/131)).
- 2026-11-05: ADR-0028 accepted, opening catalog and entry objects to unrecognized members.
- 2026-10-28: Independently signed trust manifest contributions merged.
- 2026-07-09: Loose coupling with ARD agreed.
