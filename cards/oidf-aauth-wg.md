---
name: OpenID Foundation AAuth Working Group
aliases: [AAuth, Agent Auth]
type: group
website: https://openid.net/wg/aauth/
status: Launched 2026-11-24; Draft 00 of its six specifications published 2026-12-08, and Draft 01 of OpenID Signature Keys 2026-12-14; AAuth Bootstrap Guidance adopted as a guidance document 2026-12-07; minimum algorithms, including post-quantum ML-DSA, under discussion; Implementers Drafts planned from Q1 2027 (HTTP Signature Keys) and Q2 2027 (AAuth Protocol)
contribute: "[GitHub](https://github.com/openid/aauth)"
discussion: "[mailing list](https://lists.openid.net/mailman/listinfo/openid-specs-aauth)"
meetings: "[meeting agendas](https://github.com/openid/aauth/tree/main/meetings)"
tags: [type/group, layer/identity]
updated: 2026-12-14
---
OpenID Foundation working group writing a protocol for agents that act for people across organizations. Its scope covers identifying an agent and the provider that issued its identity, with proof of possession on every request and no pre-registration or shared secrets, and asserting to a resource who the agent acts for. The charter names [[ietf-web-bot-auth]], [[w3c]] and the [[mcp]] and A2A projects among the groups it will coordinate with ([charter](https://openid.net/wg/aauth/charter/)).

## Topics
- **Agent identity**: proving which agent is asking, and which provider vouches for it, on each request.
- **Acting for a person**: telling a resource whom the agent acts for, and getting that person's decision while a task is underway.

## Related
- The charter puts payment protocols, agent runtime and model behavior, and changes to OAuth 2.0, OpenID Connect and HTTP Message Signatures (RFC 9421) out of scope.
- Two of the adopted drafts reach past the core protocol. AAuth Rich Resource Requests (R3) expresses authorization in [[mcp]], OpenAPI, gRPC and GraphQL vocabularies, and AAuth Events delivers events to agents through their agent provider ([resources](https://github.com/openid/aauth/blob/main/resources.md), read 2026-12-07).
- The AAuth drafts started at the [[ietf]] as individual drafts by Dick Hardt, such as [draft-hardt-oauth-aauth-protocol](https://datatracker.ietf.org/doc/draft-hardt-oauth-aauth-protocol/). The announcement says the working group will decide whether to adopt them.

## Compare
- [[aaif-identity-trust-wg]] also works on agent identity. Neither names the other (searched 2026-12-01).

## History
- 2026-12-14: OpenID Signature Keys 1.0 Draft 01 published ([publication#229](https://github.com/openid/publication/pull/229)).
- 2026-12-08: Draft 00 of all six specifications published on openid.net, including AAuth Protocol 1.0 ([publication#221](https://github.com/openid/publication/pull/221)).
- 2026-12-07: The group adopted AAuth Bootstrap Guidance, on how an agent gets its first token from its agent provider, as a guidance document. Nobody on the call objected to making ML-DSA-65 the minimum to implement for long-lived keys and RS256 for short-lived agent keys, to be confirmed on the mailing list ([minutes](https://github.com/openid/aauth/blob/main/meetings/2026-12-07/README.md)).
- 2026-11-30: First meeting. The group adopted AAuth Protocol, OpenID Signature Keys, AAuth Supervision, AAuth Events, AAuth Rich Resource Requests (R3) and AAuth Budgets. AAuth Bootstrap Guidance was contributed and not adopted ([resources](https://github.com/openid/aauth/blob/main/resources.md), [meeting](https://github.com/openid/aauth/tree/main/meetings/2026-11-30)).
- 2026-11-24: The OpenID Foundation announced the working group ([announcement](https://openid.net/announcing-the-agent-auth-aauth-working-group/)).
