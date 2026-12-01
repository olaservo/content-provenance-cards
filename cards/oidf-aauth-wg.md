---
name: OpenID Foundation AAuth Working Group
aliases: [AAuth, Agent Auth]
type: working-group
website: https://openid.net/wg/aauth/
status: Launched 2026-11-24; weekly meetings from 2026-11-30, where adopting the AAuth Protocol, AAuth Budgets and HTTP Signature Keys drafts was on the agenda; Implementers Drafts planned from Q1 2027 (HTTP Signature Keys) and Q2 2027 (AAuth Protocol)
contribute: "[GitHub](https://github.com/openid/aauth)"
discussion: "[mailing list](https://lists.openid.net/mailman/listinfo/openid-specs-aauth)"
meetings: "[meeting agendas](https://github.com/openid/aauth/tree/main/meetings)"
tags: [type/working-group, layer/identity, stage/trust]
updated: 2026-12-01
---
OpenID Foundation working group writing a protocol for agents that act for people across organizations. Its scope covers identifying an agent and the provider that issued its identity, with proof of possession on every request and no pre-registration or shared secrets, and asserting to a resource who the agent acts for. The charter names [[ietf-web-bot-auth]], [[w3c]] and the [[mcp]] and A2A projects among the groups it will coordinate with ([charter](https://openid.net/wg/aauth/charter/)).

## Topics
- **Agent identity**: proving which agent is asking, and which provider vouches for it, on each request.
- **Acting for a person**: telling a resource whom the agent acts for, and getting that person's decision while a task is underway.

## Related
- The charter puts payment protocols, agent runtime and model behavior, and changes to OAuth 2.0, OpenID Connect and HTTP Message Signatures (RFC 9421) out of scope.
- The AAuth drafts started at the [[ietf]] as individual drafts by Dick Hardt, such as [draft-hardt-oauth-aauth-protocol](https://datatracker.ietf.org/doc/draft-hardt-oauth-aauth-protocol/). The announcement says the working group will decide whether to adopt them.

## Compare
- [[aaif-identity-trust-wg]] also works on agent identity. Neither names the other (searched 2026-12-01).

## History
- 2026-11-30: First meeting, with adoption of the AAuth Protocol, AAuth Budgets and HTTP Signature Keys drafts on the agenda ([agenda](https://github.com/openid/aauth/tree/main/meetings/2026-11-30)).
- 2026-11-24: The OpenID Foundation announced the working group ([announcement](https://openid.net/announcing-the-agent-auth-aauth-working-group/)).
