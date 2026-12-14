---
name: MCP Registry
aliases: [server.json, Registry WG]
type: project
website: https://modelcontextprotocol.io/registry/about
part_of: "[[mcp]]"
status: In preview since 2025-09-08; serves an experimental AI Catalog since 2026-12-13; registry release [v1.8.31](https://github.com/modelcontextprotocol/registry/releases/tag/v1.8.31) dated 2026-12-14
contribute: "[registry issues](https://github.com/modelcontextprotocol/registry/issues), [Registry WG charter](https://modelcontextprotocol.io/community/working-groups/registry)"
discussion: "[Discord #registry-dev](https://discord.gg/modelcontextprotocol), [registry discussions](https://github.com/modelcontextprotocol/registry/discussions)"
meetings: "[community calendar: registry-dev](https://meet.modelcontextprotocol.io/tag/registry-dev)"
tags: [type/project, venue/mcp, layer/identity, topic/discovery, topic/quality]
updated: 2026-12-14
---
The official metadata catalog for publicly accessible MCP servers, run by the MCP Registry Working Group. Each entry is a `server.json` with the server's name, where to find it and how to run it.

## Topics
- **Who published this server**: names are reverse-DNS and tied to a verified GitHub account or domain, so an entry shows who controls its namespace.
- **No ranking**: the charter puts "Ranking/choosing between MCP server implementations on behalf of MCP clients or end-users" out of scope. The docs call the metadata "deliberately unopinionated" and leave curation and ratings to downstream aggregators.
- **A feed for aggregators**: an unauthenticated read-only REST API with an `updated_since` filter. Aggregators are expected to pull about hourly and keep their own copy. The registry gives no uptime or durability guarantee.
- **Usage terms**: `server.json` has no field for a licence, terms of use or the entitlements a server covers (draft schema read 2026-11-16).
- **Private servers**: not supported. The docs tell organizations to run their own registry on the same OpenAPI spec.

## Related
- Server identity and remote endpoints overlap with [[mcp-server-cards]]. The two working groups coordinate to keep the schemas aligned, and the Registry charter says the registry will expose Server Cards for published entries.

## Compare
- Lisa Janicke Hinchliffe [proposes](https://scholarlykitchen.sspnet.org/2026/10/27/mcp-discovery/) (Scholarly Kitchen, 2026-10-27) that libraries keep a register of publisher connectors on the model of [[kbart]] holdings feeds, because the registry does not rank. The MCP docs do not name KBART (searched 2026-11-16).

## In use
- [registry.modelcontextprotocol.io](https://registry.modelcontextprotocol.io) is live and in preview (responding 2026-12-14).
- An experimental [AI Catalog](https://registry.modelcontextprotocol.io/.well-known/ai-catalog.json) lists the registry's active remote servers as [[ai-catalog]] entries, each with an inline Server Card (checked 2026-12-14). The registry does not fetch or verify the remote URLs ([registry#1997](https://github.com/modelcontextprotocol/registry/pull/1997)).
- [goose v1.61.0](https://github.com/aaif-goose/goose/releases/tag/v1.61.0) (2026-11-25) imports a `server.json` into its configuration.

## History
- 2026-12-13: The experimental AI Catalog went live in production ([registry#1998](https://github.com/modelcontextprotocol/registry/pull/1998)).
- 2026-12-10: A malicious version of zotero-mcp-server was published to PyPI and the registry from its maintainer's compromised GitHub account ([zotero-mcp#955](https://github.com/54yyyu/zotero-mcp/issues/955)). The registry ties names to [verified GitHub accounts](https://modelcontextprotocol.io/registry/about), so the version carried the project's own name. The next day an MCP lead maintainer said it had been deleted from the registry and the namespace blocked from publishing. The registry still lists 0.18.0 and earlier (checked 2026-12-14).
- 2026-11-27: Nine security advisories published for issues already fixed ([advisories](https://github.com/modelcontextprotocol/registry/security/advisories)), including one where control of an organization's GitHub Pages site could grant publishing rights for its namespace ([GHSA-6whf-f7gm-x9cg](https://github.com/modelcontextprotocol/registry/security/advisories/GHSA-6whf-f7gm-x9cg)) and one where a listing could block another publisher from listing the same remote endpoint ([GHSA-hmqx-f27x-7xgw](https://github.com/modelcontextprotocol/registry/security/advisories/GHSA-hmqx-f27x-7xgw)).
- 2025-09-08: Launched in preview.
