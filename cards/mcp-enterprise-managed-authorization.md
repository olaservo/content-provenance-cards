---
name: Enterprise-Managed Authorization
aliases: [SEP-990, EMA, ID-JAG]
type: specification
website: https://modelcontextprotocol.io/extensions/auth/enterprise-managed-authorization
part_of: "[[mcp]]"
status: Stable since 2026-06-18; tested in the OpenID Foundation and Gartner interoperability event, with results published 2026-12-08; AWS Sign-In supports it for AWS MCP Server since 2026-11-25; its interest group was folded into the Authorization IG on 2026-08-17
contribute: "[ext-auth issues](https://github.com/modelcontextprotocol/ext-auth/issues), [Authorization IG charter](https://modelcontextprotocol.io/community/interest-groups/auth)"
discussion: "[Discord #auth-ig](https://discord.com/channels/1358869848138059966/1360835991749001368)"
meetings: "[community calendar: auth-ig](https://meet.modelcontextprotocol.io/tag/auth-ig)"
tags: [type/specification, venue/mcp, layer/identity, layer/permissions]
updated: 2026-12-14
---
An MCP authorization extension (`io.modelcontextprotocol/enterprise-managed-authorization`) that lets an organization's identity provider decide which MCP servers its users can reach. The user signs in once. The client exchanges that sign-in at the identity provider for an Identity Assertion JWT Authorization Grant (ID-JAG), and the MCP server's authorization server exchanges the grant for an access token.

## Topics
- **One sign-in for many servers**: standard MCP authorization has each user authorize each server. Here the identity provider evaluates policy and issues the grant, with no per-server consent step.
- **Admin control**: the spec gives administrators "visibility and control over which MCP Servers are able to be used within the organization."
- **Three parties**: the identity provider, the MCP client and the server's authorization server all have to support it. The interest group charter says the flow "only delivers value" when the three interoperate end to end.
- **Identity without entitlements**: the spec does not mention licences or entitlements (2026-07-28 revision read 2026-11-16). Which content a user's institution has licensed is left to the server.

## Related
- Written for corporate identity providers. The Authorization IG charter lists Okta, Entra ID, Ping and Keycloak.
- The 2026-06-18 announcement names Anthropic, Microsoft and Okta as adopters.
- A separate experimental extension, Workload Identity Federation, covers an MCP client that runs as a workload and acts as itself, not for a user. It gets an access token from a Workload Authorization Grant with no client registration ([ext-auth#42](https://github.com/modelcontextprotocol/ext-auth/pull/42), merged 2026-12-04). The grant is an individual IETF draft by authors at Anthropic, OpenAI, Okta, Defakto Security and Ping Identity ([draft-carleton-workload-authz-grant-02](https://datatracker.ietf.org/doc/draft-carleton-workload-authz-grant/), 2026-11-02).

## Compare
- [[getftr]] answers whether a user's institution is entitled to an article, which this extension leaves to the server. Its MCP service authenticates with an API key (docs read 2026-11-16). Neither names the other (searched 2026-11-16).

## In use
- [AWS Sign-In](https://aws.amazon.com/blogs/security/secure-agentic-access-to-aws-with-enterprise-managed-authorization/) (2026-11-25) accepts an ID-JAG from an enterprise identity provider such as Okta for access to AWS MCP Server, with IAM permissions deciding what the agent may do ([setup](https://docs.aws.amazon.com/signin/latest/userguide/aws-mcp-server.html)).

## History
- 2026-12-08: The OpenID Foundation published results of an MCP interoperability test its AI Identity Management Community Group ran with Gartner ([OpenID Foundation](https://openid.net/securing-ai-agents-mcp-interoperability-results-at-gartner/)). It covered this extension, OAuth Client ID Metadata Documents and MCP's OAuth flow. 32 implementations interoperated on at least one of the three, and the [results file](https://openid.github.io/cg-ai-identity-management/gartner-dec-2026/data/results.json) lists 21 of them for this extension.
- 2026-11-25: AWS Sign-In added support for the extension for AWS MCP Server, with an Okta walkthrough ([AWS Security Blog](https://aws.amazon.com/blogs/security/secure-agentic-access-to-aws-with-enterprise-managed-authorization/)).
- 2026-08-17: Interest group folded into the Authorization IG.
- 2026-06-18: Extension announced as stable.
- 2025-06-04: SEP-990 created.
