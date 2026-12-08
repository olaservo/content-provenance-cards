---
name: SEP-2640 Skills Extension
aliases: [SEP-2640, ext-skills]
type: specification
website: https://github.com/modelcontextprotocol/modelcontextprotocol/pull/2640
part_of: "[[mcp]]"
status: Final 2026-09-13; Beta under SEP-3392; ext-skills v0.1.0 tagged 2026-11-20; public beta in Claude and Claude Code since 2026-11-24; supported in agentgateway v1.8.0 (2026-12-01); served by n8n in preview since 2026-12-02
contribute: "[ext-skills issues](https://github.com/modelcontextprotocol/ext-skills/issues)"
discussion: "[Discord #skills-over-mcp-wg](https://discord.com/channels/1358869848138059966/1464745826629976084)"
meetings: "[community calendar: skills-over-mcp-wg](https://meet.modelcontextprotocol.io/tag/skills-over-mcp-wg)"
tags: [type/specification, venue/mcp, layer/provenance, layer/licensing, stage/at-rest, topic/skills, medium/code]
updated: 2026-12-07
---
Serves [[agent-skills]] over MCP. Each skill entry carries its `SKILL.md` frontmatter verbatim, including any `license`, and a manifest of its files with SHA-256 digests that a client checks when it reads them ([spec](https://github.com/modelcontextprotocol/ext-skills/blob/main/specification/beta/skills.mdx)).

## Topics
- **Skills over MCP**: distributing skills to clients with digests and a `_meta` slot for intermediaries.

## Related
- At-rest signing is not on the Skills WG agenda ([[agent-skills-signing]]).

## In use
- [ext-skills v0.1.0](https://github.com/modelcontextprotocol/ext-skills/releases/tag/v0.1.0) (2026-11-20), a GitHub pre-release: the Beta specification with a JSON Schema and TypeScript types, against MCP base revision 2026-07-28.
- [Claude and Claude Code](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more) (2026-11-24): public beta, on by default for Pro, Max and Ultra plans and available to Team plans once an admin enables it.
- [GitHub MCP Server v2.2.0](https://github.com/github/github-mcp-server/releases/tag/v2.2.0) (2026-11-16) serves skills filtered to the tools on each connection.
- [Context7 MCP 4.9.0](https://github.com/upstash/context7/releases/tag/%40upstash%2Fcontext7-mcp%404.9.0) (2026-11-26): the hosted server serves the skills a teamspace installed in the Context7 dashboard.
- [agentgateway v1.8.0](https://github.com/agentgateway/agentgateway/releases/tag/v1.8.0) (2026-12-01) supports the extension, including across multiplexed targets.
- [n8n](https://blog.n8n.io/skills-over-mcp-support-in-n8n/) (2026-12-02): its MCP server serves the skills a user enables for MCP clients, in preview.

## History
- 2026-12-02: n8n announced preview support for serving its skills over the extension ([n8n blog](https://blog.n8n.io/skills-over-mcp-support-in-n8n/)).
- 2026-12-01: agentgateway v1.8.0 released with support for the extension, including across multiplexed targets ([agentgateway#4490](https://github.com/agentgateway/agentgateway/pull/4490)).
- 2026-11-24: Anthropic put Skills over MCP into public beta in Claude and Claude Code ([announcement](https://claude.com/resources/articles/skills-over-mcp-tasks-and-more)).
- 2026-11-20: agentgateway merged initial support for the extension, without multiplexing ([agentgateway#4214](https://github.com/agentgateway/agentgateway/pull/4214)).
- 2026-11-20: ext-skills v0.1.0, the first tagged release, at Beta stage.
- 2026-09-13: SEP-2640 marked Final.
