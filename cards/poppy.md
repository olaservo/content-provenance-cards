---
name: Personal Agent Protocol
aliases: [Poppy]
type: specification
website: https://personalagentprotocol.org
news: https://personalagentprotocol.org/docs/changelog
status: Version 1.0 published 2026-11-14; draft 1.1 in progress; Assertion Sign-In proposed as an RFC against it 2026-12-14; no foundation or standards body named
contribute: "[GitHub issues](https://github.com/personal-agent-protocol/personal-agent-protocol/issues)"
tags: [type/specification, layer/identity, layer/permissions]
updated: 2026-12-14
---
Open protocol that Sierra and Meta are developing with industry partners ([Sierra](https://sierra.ai/blog/introducing-personal-agent-protocol), 2026-10-06), for how a personal agent acting for one user identifies itself to a company, signs the user in and works through the company's APIs, website and company agent. A company decides which personal agents it accepts, whether they may work signed out and what they may do. The agent identifies itself with an OAuth client metadata document and signs each request with a Session JWT. The spec recommends a [[ietf-web-bot-auth]] signature so that a company's existing bot defenses can recognize the agent's operator ([spec 1.1 draft](https://personalagentprotocol.org/docs/1.1/spec)).

## Topics
- **Telling a company which agent is acting**: a personal agent's `client_id` is an HTTPS URL for its metadata document, which lists the keys it signs with. Until the user signs in, the company sees only a pseudonymous user ID that is different at each company.
- **Recognizing agents at the bot defenses**: the spec recommends a Web Bot Auth operator signature on requests. It says a verified operator signature does not verify the session, authorize account access or decide whether the company accepts the request.
- **Choosing what agents may do**: the company decides whether agents may work signed out or must sign the user in, which personal agents to accept, and which channels to offer.
- **Linking terms of service**: draft 1.1 adds an optional `tos_uri` to API and company agent entries, linking human-readable terms ([#110](https://github.com/personal-agent-protocol/personal-agent-protocol/pull/110)). The spec says linking the terms is not acceptance.

## Related
- Its UCP extension hands carts, checkout and payment to [[ucp]], while this protocol identifies the agent and signs the user in ([extension](https://personalagentprotocol.org/docs/extensions/ucp)). Sierra's 1.0 announcement says Shopify co-authored the commerce extension ([Sierra](https://sierra.ai/blog/releasing-poppy)).
- Sierra announced the first draft with Meta, Genesys, Instinct, NiCE, Rocket, Shopify, Stripe and Walmart as design partners ([Sierra](https://sierra.ai/blog/poppy)).

## Compare
- [[oidf-aauth-wg]] also covers an agent proving who it is and whom it acts for, across organizations. Neither names the other (searched 2026-12-07).
- The Agent Identity deliverable of the [[w3c-agentic-web-wg]] would tell a page that an agent acts for a user. The draft charter does not name this protocol (searched 2026-12-07).

## In use
- Companies that report implementing version 1.0 and serve a discovery file (checked 2026-12-14): [Print and Mail Company](https://github.com/personal-agent-protocol/personal-agent-protocol/issues/140), with sign-in and an MCP server; [X1 Wealth](https://github.com/personal-agent-protocol/personal-agent-protocol/issues/144), as a company and as a personal agent; [BetterOff](https://github.com/personal-agent-protocol/personal-agent-protocol/issues/141), which accepts no personal agents in production yet; and [Robin](https://github.com/personal-agent-protocol/personal-agent-protocol/issues/138), the discovery file only.
- [poppy-agent 2.0.0](https://github.com/descope/poppy-agent/releases/tag/poppy-agent-v2.0.0) (2026-12-01), a TypeScript SDK for personal agents in Descope's GitHub organization, which its [README](https://github.com/descope/poppy-agent) calls a community SDK. The release implements version 3 of the Operations extension.

## History
- 2026-12-14: Assertion Sign-In published as a proposed [RFC](https://personalagentprotocol.org/docs/rfcs/assertion-sign-in) against draft 1.1. A personal agent would sign a user in with an ID-JAG from an issuer the company trusts, usually without sending the user to the company's page. By default the user signs in there the first time. The RFC says it is not part of the specification.
- 2026-12-02: Draft 1.1 merged optional version lists in the agent's metadata document ([#106](https://github.com/personal-agent-protocol/personal-agent-protocol/pull/106)) and `tos_uri` links to terms of service ([#110](https://github.com/personal-agent-protocol/personal-agent-protocol/pull/110)).
- 2026-12-01: poppy-agent 2.0.0 released, in which an approval records whether the user or the agent approved ([release](https://github.com/descope/poppy-agent/releases/tag/poppy-agent-v2.0.0)).
- 2026-11-14: Version 1.0 published ([changelog](https://personalagentprotocol.org/docs/changelog)).
- 2026-10-09: Sierra shared the first draft, version 0.1 ([Sierra](https://sierra.ai/blog/poppy), [changelog](https://personalagentprotocol.org/docs/changelog)).
