---
name: Universal Commerce Protocol
aliases: [UCP]
type: specification
website: https://github.com/Universal-Commerce-Protocol/ucp
news: https://ucp.dev/documentation/announcements/
feed: https://github.com/Universal-Commerce-Protocol/ucp/releases.atom
status: Governing Council of Google, Shopify and Stripe; no foundation home; latest release v2026-08-25; catalog recommendations merged 2026-12-10, not yet released; nominations open for APAC, EMEA and LATAM regional working groups, no close date given
contribute: "[GitHub issues](https://github.com/Universal-Commerce-Protocol/ucp/issues)"
discussion: "[GitHub discussions](https://github.com/Universal-Commerce-Protocol/ucp/discussions)"
tags: [type/specification, layer/payments]
updated: 2026-12-14
---
Merchant commerce protocol. [[openattribution]] has an `org.openattribution.telemetry` vendor extension for it.

## Topics
- **Cross-merchant commerce**: agent commerce across merchants, compared with [[acp]] in [[aaif-agentic-commerce-wg]].

## Related
- [[poppy]] has a UCP extension: Poppy identifies the personal agent and signs the user in, and UCP handles carts, checkout and payment ([extension](https://personalagentprotocol.org/docs/extensions/ucp), read 2026-12-07).

## History
- 2026-12-10: A catalog extension (`dev.ucp.shopping.catalog.recommendations`) lets a platform ask a business for similar, complementary or substitute items ([ucp#1097](https://github.com/Universal-Commerce-Protocol/ucp/pull/1097)).
- 2026-12-08: Split payments can cover payment terms with more than one schedule, such as a deposit and a later charge ([ucp#987](https://github.com/Universal-Commerce-Protocol/ucp/pull/987)).
- 2026-12-01: A feed capability (`dev.ucp.common.feed`) lets a business publish its catalog as point-in-time files, such as a daily base feed and an hourly price feed, for platforms to index offline ([ucp#866](https://github.com/Universal-Commerce-Protocol/ucp/pull/866)).
- 2026-11-20: Nominations opened for Regional Domain Working Groups for APAC, EMEA and LATAM, sponsored by the Shopping and Payments Tech Councils. Each runs for eight weeks after the Governing Council approves its charter and roster ([ucp#1120](https://github.com/Universal-Commerce-Protocol/ucp/discussions/1120)).
- 2026-11-14: Nominations opened until 2026-11-27 for the [B2B Procurement](https://github.com/Universal-Commerce-Protocol/ucp/discussions/1094) and [Local Services](https://github.com/Universal-Commerce-Protocol/ucp/discussions/1093) Tech Councils.
- 2026-11-11: Shopify [deprecated](https://shopify.dev/changelog/posts/storefront-mcp-policies-and-faqs-tool-is-being-deprecated-in-favor-of-ucp-mcp-ask-tool) its Storefront MCP `search_shop_policies_and_faqs` tool in favour of the UCP MCP `ask_business` tool, with migration due by 2027-01-15.
- 2026-11-05: The Governing Council approved the B2B Procurement Tech Council charter ([ucp#947](https://github.com/Universal-Commerce-Protocol/ucp/issues/947)).
- 2026-11-04: The Governing Council approved the Local Services Tech Council charter ([ucp#922](https://github.com/Universal-Commerce-Protocol/ucp/issues/922)).
- 2026-08-25: Release v2026-08-25.
- 2026-04-28: Stripe joined Google and Shopify on the Governing Council.
