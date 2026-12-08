---
name: W3C Agentic Web Working Group (proposed)
aliases: [Agentic Web WG, WebMCP]
type: group
website: https://w3c.github.io/charter-drafts/2026/agenticweb-wg.html
part_of: "[[w3c]]"
status: Draft charter in charter refinement ([w3c/strategy#576](https://github.com/w3c/strategy/issues/576)), with its mission and Out of Scope list rewritten 2026-11-30 and its Scope made a closed list 2026-12-07; accessibility, internationalization, privacy and security reviews completed by 2026-11-23, TAG review open ([w3ctag/design-reviews#1300](https://github.com/w3ctag/design-reviews/issues/1300)); Agent Identity, Agent Delegation and Agent Interaction Measurement explainers assigned 2026-11-12 for the end of November; WebMCP in origin trials, with a tools-ready signal added 2026-11-24
contribute: "[WebMCP issues](https://github.com/webmachinelearning/webmcp/issues), [Web Machine Learning Community Group](https://www.w3.org/community/webmachinelearning/)"
discussion: "[charter review issue](https://github.com/w3c/strategy/issues/576)"
tags: [type/group, layer/identity, topic/discovery]
updated: 2026-12-07
---
Proposed W3C working group on how AI agents interact with the web. Its Agent Identity deliverable would tell a page that an agent is acting for a user, and where appropriate which agent and for whom, building on [[ietf-web-bot-auth]] and OAuth without duplicating them. Its first draft is WebMCP, a browser API (`document.modelContext`) that lets a page expose tools to agents, incubated in the Web Machine Learning Community Group. WebMCP is a W3C effort, separate from the [[mcp]] project. The draft charter names Heather Flanagan, Liad Yosef and Yoav Weiss as chairs.

## Topics
- **Telling a site an agent is acting**: conveying that an interaction comes from an agent on a user's behalf, so a site can decide which actions need the user directly. The draft puts detecting agents that do not disclose themselves, and cryptographic authentication, out of scope.
- **Measuring agent use**: Agent Interaction Measurement would let a page measure capability invocations, interaction timing and coarse outcomes such as user feedback, through the Performance Timeline and Reporting API. It must not expose the user's conversation with the agent.
- **Site capabilities**: describing a page's functions as tools with input and output schemas and hints such as read-only or needing user acknowledgement. WebMCP is the starting draft.

## Related
- The draft charter puts out of scope site-wide files or headers that tell crawlers and agents which pages they may fetch, such as robots.txt, and content provenance and disclosures. It names [[ietf-aipref]] and [[c2pa]] as liaisons, and says it will coordinate with C2PA where agents consume or produce content whose provenance matters. It also names [[ietf-web-bot-auth]], the [[dif]] Trusted AI Agents Working Group and [[aaif]], and says it will coordinate with AAIF on how its specifications relate to MCP ([draft charter](https://w3c.github.io/charter-drafts/2026/agenticweb-wg.html), read 2026-12-07).
- Yoav Weiss, one of the proposed chairs, writes for Shopify Engineering that the platform still needs a way for agents to identify themselves. He says an agent in a cloud browser can sign its requests with Web Bot Auth, and an agent in the user's own browser has no safe place to keep a private key ([Shopify Engineering](https://shopify.engineering/webmcp), 2026-12-01).

## In use
- WebMCP origin trials in Chrome 149 and Edge 150 ([implementation status](https://github.com/webmachinelearning/webmcp/blob/main/implementation-status.md), checked 2026-11-24).
- [@w3c/webmcp-polyfill](https://www.npmjs.com/package/@w3c/webmcp-polyfill) 0.2.0 on npm (checked 2026-11-24).

## History
- 2026-12-07: The draft charter made its Scope a closed list ([#944](https://github.com/w3c/charter-drafts/pull/944)) and defined agent, user agent, site capability and invocation ([#942](https://github.com/w3c/charter-drafts/pull/942)).
- 2026-12-04: The draft charter added coordination with the Agent Identity Community Group, on agent identity and recorded delegation of authority ([#966](https://github.com/w3c/charter-drafts/pull/966)).
- 2026-12-02: WebMCP merged an explainer for generic tool calling, with three API changes answering Mozilla's feedback ([webmcp#375](https://github.com/webmachinelearning/webmcp/pull/375)).
- 2026-11-30: The draft charter's mission was rewritten around how web pages and installed web applications expose functionality to agents ([#938](https://github.com/w3c/charter-drafts/pull/938)), and its Out of Scope list was rewritten ([#950](https://github.com/w3c/charter-drafts/pull/950)).
- 2026-11-24: WebMCP added `waitForToolsUntil()`, which lets a page tell the browser when its tools are ready before the browser observes it ([webmcp#373](https://github.com/webmachinelearning/webmcp/pull/373)).
- 2026-11-23: Accessibility review of the draft charter completed, after security on 2026-11-12 and internationalization and privacy on 2026-11-19. The TAG review is still open.
- 2026-11-19: WebMCP replaced the `RegisteredTool` dictionary with a `Tool` interface keyed by a UUID, a breaking change ([webmcp#348](https://github.com/webmachinelearning/webmcp/pull/348)).
- 2026-11-12: The Web Machine Learning Community Group assigned explainers for Agent Identity, Agent Delegation and Agent Interaction Measurement, due by the end of November so the charter can go to Advisory Committee review ([minutes](https://www.w3.org/2026/11/12-webmachinelearning-minutes.html)).
- 2026-09-28: Charter review issue opened ([w3c/strategy#576](https://github.com/w3c/strategy/issues/576)).
