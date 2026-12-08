---
name: IETF Web Bot Auth Working Group
aliases: [webbotauth]
type: group
website: https://datatracker.ietf.org/wg/webbotauth/about/
news: https://datatracker.ietf.org/wg/webbotauth/history/
feed: https://datatracker.ietf.org/feed/group-changes/webbotauth/
part_of: "[[ietf]]"
status: WG draft httpsig-protocol-01 (2026-10-29); met at IETF 127 on 2026-11-17; Cloudflare libraries
contribute: "[GitHub issues](https://github.com/webbotauth/draft-ietf-webbotauth-httpsig-protocol/issues)"
discussion: "[web-bot-auth mailing list](https://mailarchive.ietf.org/arch/browse/web-bot-auth/), [Zulip](https://zulip.ietf.org/#narrow/stream/webbotauth)"
meetings: "[meetings](https://datatracker.ietf.org/wg/webbotauth/meetings/)"
tags: [type/group, layer/identity, layer/permissions]
updated: 2026-12-07
---
Signed bot traffic with RFC 9421 HTTP message signatures and a key directory at `/.well-known/http-message-signatures-directory`.

## Topics
- **Bot identity**: proving who a crawler or agent is. The preference ([[ietf-aipref]]) says what is allowed, bot auth says who is asking.

## Related
- The draft charter for the [[w3c-agentic-web-wg]] says its Agent Identity work will build on this WG's mechanisms and coordinate on how HTTP-level agent identity relates to identity exposed to web pages ([draft charter](https://w3c.github.io/charter-drafts/2026/agenticweb-wg.html), checked 2026-11-24).
- The charter of the OpenID Foundation's [[oidf-aauth-wg]] lists this WG among the groups it will coordinate with ([charter](https://openid.net/wg/aauth/charter/), checked 2026-12-01).
- The [[poppy]] spec recommends a Web Bot Auth signature from a personal agent's operator, so a company's existing bot defenses can recognize it ([spec 1.1 draft](https://personalagentprotocol.org/docs/1.1/spec), read 2026-12-07).

## Compare
- Pairs with [[aims]] and with [[wikimedia]]'s ask that agents be easy to identify. Neither names Web Bot Auth (searched 2026-11-15).

## In use
- [cloudflare/web-bot-auth](https://github.com/cloudflare/web-bot-auth) publishes libraries for signing and verifying requests. `web-bot-auth` on npm is at 0.2.0 (2026-08-31) and was first published on 2025-04-14.

## History
- 2026-11-17: At IETF 127 ([session](https://datatracker.ietf.org/meeting/127/session/webbotauth), 16:30 in San Francisco, 00:30 UTC on 2026-11-18) the WG re-confirmed that tracking or reputation for sub-agents, sessions or end users is out of scope under the charter, in discussion of the Signed Agent Metadata and PACE proposals. The authors will update the httpsig-protocol draft to replace the `tag` parameter, define a minimal set of signed components and add signature-failure response headers ([minutes](https://datatracker.ietf.org/meeting/127/materials/minutes-127-webbotauth-00)).
