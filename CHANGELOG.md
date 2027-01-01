# Changelog

Changes to the cards and the explorer, newest first. Dates are when the change was made in the source repo. The site is rebuilt from it afterwards.

## 2026-12-31

- New card on [[okf]] covers how a Markdown footnote credits a source for one claim and how a reader can check who verified the document.
- [[ard]] now covers v1.0 and both well-known paths. The [[ai-catalog]] card explains which entry definition ARD uses.
- The ARD and OKF cards use Banyan Search to distinguish a registry address and a link to access instructions from a citation for a claim.

## 2026-12-23

- New card: [[dpga]], the Digital Public Goods Alliance. It covers the DPG Standard's rule that an AI system's training data be openly licensed, the access controls an open dataset may use, the DPG Defence Playbook's ratings of defences against AI scraping, and the DPGs for AI collection.
- The [[okfn]] and [[wikimedia]] cards record their joint policy report of 2026-11-16, which asks governments to treat open knowledge systems as critical digital infrastructure. The okfn card no longer says that no source connects the two organisations.
- The [[wikimedia]] card records that Wikipedia and Wikidata are in the DPGs for AI collection, and the Foundation's call of 2026-11-30 for attribution and financial support from AI developers. The [[croissant]] card lists the collection's criteria under In use.
- The [[knight-georgetown-institute]] card adds its Better Access framework for researchers' access to public platform data.

## 2026-12-17

- The [[c2pa]] card's line on HTML now says an external manifest is found by a `link` element with `rel="c2pa-manifest"`, and that a validator matches on `rel` alone. It did not mention `rel`.
- The [[cawg]] card records DIF's report of 2026-10-21 that the decision was made for CAWG to leave DIF and take a new name. Its status says no name or date is announced.

## 2026-12-14

- The [[w3c-agentic-web-wg]] card records the proposed charter's Advisory Committee review, open for public comments until 2027-01-15, and the new Agentic Web Community Group. It now says Agent Identity is a tentative deliverable with no draft.
- The [[oidf-aauth-wg]] card records Draft 00 of the six specifications, the adoption of AAuth Bootstrap Guidance and the discussion of post-quantum minimum algorithms.
- The [[mcp-registry]] card records the registry's experimental AI Catalog and the compromised zotero-mcp-server release of 2026-12-10. The [[ai-catalog]] and [[mcp-server-cards]] cards list the catalog under In use.
- The [[mcp-enterprise-managed-authorization]] card records the OpenID Foundation and Gartner interoperability results, and links the IETF draft behind the Workload Authorization Grant.
- The [[poppy]] card lists four companies that report implementing version 1.0, and the proposed Assertion Sign-In RFC.
- The [[x402]] card records the `clearing` scheme, and the [[ucp]] card catalog recommendations and split payments across schedules.
- Craft Sharing Protocol and Agentic Commerce Commons are on the watch list.
- The weekly release moved from Monday to Tuesday, and its notes include entries added on the day of the previous release.

## 2026-12-08

- The [[poppy]] card says Sierra and Meta are developing the protocol with industry partners, calls poppy-agent a community SDK as its README does, and links sources for its 2026-12-01 and 2026-10-09 History bullets.
- The [[ai-robots-txt]] card records v2.3, released 2026-12-06, which adds GeneralRetrievalBot, Sofya bot and FreeSerpAIBot and excludes `__usage_ai-training` from the generated server configs.
- The [[getftr]] card lists GetFTR's integration on the Annals of Internal Medicine platform, announced 2026-12-04, under In use.
- The [[iptc]] card records the 2026-12-07 release of ninjs 3.3, 2.4 and 1.8, which add a `contentDigitised` property and a rendition `extensions` object.

## 2026-12-07

- From the AAIF newsletter of 2026-12-07: the [[oidf-aauth-wg]] card records the six drafts adopted on 2026-11-30, and the [[w3c-agentic-web-wg]] card the rewritten mission, Out of Scope list and Scope of the draft charter, the WebMCP generic tool calling explainer and Shopify's post on agent identity. The [[ucp]] card records the catalog feed capability, [[x402]] Circle's Funded Agent Index, [[mcp-registry]] release v1.8.22, [[mcp-skills-extension]] links to the ext-skills implementations list and the extension support matrix in place of individual implementations, and [[mcp-enterprise-managed-authorization]] the experimental Workload Identity Federation extension.
- New card: [[poppy]], the Personal Agent Protocol, on how a personal agent identifies itself to a company and what the company lets it do. The [[ietf-web-bot-auth]] and [[ucp]] cards link to it.
- The [[mcp-sep-3094-citations]] card records the Core Primitives WG's 2026-12-07 plan to draft a problem statement and proposal in the WG, then present it to the core maintainers.

## 2026-12-06

- The [[ietf-aipref]] card records that the WG vocabulary draft was first posted as "Proposal for an Opt-Out Vocabulary", and the [[cloudflare-content-signals]] card quotes its policy text, which calls restrictions expressed through content signals express reservations of rights under Article 4 of the EU text and data mining exception.
- SeamlessAccess is on the watch list.
- The reader skill's description covers questions from someone who knows one effort, or has read an article about one, asking who else works on the problem, who to talk to or how to join in.

## 2026-12-05

- The MCP endpoint has `search` and `fetch` tools in the shape ChatGPT deep research expects. `search` ranks cards by relevance to a few keywords, and a card does not need to contain every word.
- On a touch screen, the graph zooms with a two-finger pinch.
- `smoke/find.mjs` checks that `search_cards` finds each smoke question's cards with the queries agents sent for it, and the Build workflow reports the result on every pull request.
- `search_cards` matches words in any form, so "training" also finds cards that say `ai-train`, and returns up to 40 cards by default. Cards that only mention the words are ranked by relevance. `search` matches word forms the same way.
- The [[cc-signals]], [[ai-robots-txt]] and [[w3c-tdmrep]] summaries say how each one relates to AI training.
- The contributor and reviewer skills ask for summaries written in the words a reader would search for.
- The reader skill also applies when the user's own work touches these areas without naming them, such as writing robots.txt, signing skills or images, or listing an MCP server in a registry. In that case it answers the task first and ends with where the user could take part in any draft their work relies on.

## 2026-12-04

- Card types are now organization, group, specification, project and regulation. Working, community and interest groups are all `group`, and proposals are `specification`, with how far along each is left to `status`. [[w3c-odrl]] is a specification, since the card describes the policy language. Links and filters that use the old `type/` tags no longer match, and the MCP `search_cards` tool takes the new values.
- Each type has a definition, such as a group you can join or a spec you can implement or comment on. The explorer shows it when you hover over a type filter, and does the same for layer and stage filters. The vocabulary in the agent files lists the types, and the `search_cards` tool describes them.

## 2026-12-02

- The access layer is now called permissions: whether a crawler or agent may read or use content, as a preference the publisher states or an entitlement the agent must hold. Links and filters that use `layer/access` no longer match, and the MCP tools take `permissions` as the layer. "Access" is left for the channels agents use to reach content, as in KGI's primer.
- The discovery topic now covers how an agent reaches content as well as how it finds it, including well-known files such as llms.txt and endpoints such as MCP servers, NLWeb and WebMCP, as described in [[knight-georgetown-institute]]'s primer pages on [site files for agents](https://kgi.georgetown.edu/automated-web-content-access/mechanisms-for-agentic-access/site-files-for-agents/), [NLWeb](https://kgi.georgetown.edu/automated-web-content-access/mechanisms-for-agentic-access/nlweb/) and [WebMCP](https://kgi.georgetown.edu/automated-web-content-access/mechanisms-for-agentic-access/webmcp/). [[mcp]] and [[w3c-agentic-web-wg]] carry the topic.
- The provenance layer covers origin information carried as metadata as well as signed records, matching cards such as [[iptc]].
- [[knight-georgetown-institute]] records its technical primer on automated web content access, announced 2026-11-24, and links six of the efforts it covers.
- The Vectorheart credit under the footer also names the David Rumsey Map Collection's early maps of Silicon Valley and the web, which the layer lines come from.

## 2026-12-01

- The explorer and site footers give the plugin version after the as-of date, linked to the releases page. The guide's subtitle sits on its own line under the title.
- New card: [[oidf-aauth-wg]], the OpenID Foundation working group on agent identity and acting for a person, launched 2026-11-24. [[ietf-web-bot-auth]] links to it.
- [[mcp-skills-extension]] lists Claude and Claude Code (public beta from 2026-11-24), GitHub MCP Server, Context7 and agentgateway v1.8.0 under In use.
- [[mcp-enterprise-managed-authorization]] records AWS Sign-In supporting it for AWS MCP Server from 2026-11-25.
- [[mcp-registry]] records release v1.8.21, the nine security advisories published on 2026-11-27, and goose importing `server.json`.
- [[w3c-agentic-web-wg]] records four of the five horizontal reviews of the draft charter as complete, with the TAG review open, and WebMCP's tools-ready signal.
- [[aaif-observability-traceability-wg]] records PR 67 merging as a working document on 2026-11-25, still marked not adopted.
- [[ucp]] records nominations for APAC, EMEA and LATAM regional working groups, and drops the passed 2026-11-27 deadline from its status.
- [[mpp]] gives the IETF 127 hand count on adopting the 402 draft, as [[x402]] already did.
- Atlan's ai-registry is on the watch list.
- [[iptc]] records the Atomic News Working Group, which IPTC members voted to establish on 2026-10-21 to create a standard for machine-readable news built from atoms that each carry their own source and attribution.
- [[spur-coalition]] published a position paper on 2026-11-27 saying that AI systems retrieving publisher content must respect the publisher's machine-use controls whoever initiated the request, and its status and History say so.
- The explorer has a fourth theme, Vectorheart. A small mark under the footer turns it on and off, and a link ending in `?theme=vectorheart` opens the explorer in it without saving the choice. The Theme button still cycles Auto, Light and Dark. The theme changes colours, type and layout, and no card text. In the card list it draws one track per layer beside each card, in the order of the Layer filter row, and a card fills the tracks of its layers. While the theme is on, the footer credits the Consumer Aesthetics Research Institute's Vectorheart page and The Designers Republic's sleeves for Autechre.
- The card list no longer scrolls sideways when a card's status holds a long unbroken string. This affected every theme.

## 2026-11-27

- A weekly workflow reads the feeds on the watch list and opens a draft pull request when a new post supports a card update. Each one is checked by the maintainer before it merges, and its changelog lines are added then.
- [[iptc]] now has a History section, starting with the new Controlled Vocabulary server taking over cv.iptc.org on 2026-11-19. It serves NewsCodes such as Digital Source Type under the same identifier URIs.
- [[cawg]] plans to become independent of [[dif]], and the DIF Steering Committee supports transferring the standards. Its status and History say so, along with the interim S/MIME trust-list sunset being extended to 31 December 2027.

## 2026-11-26

- The intro and the guide's description no longer state the number of cards. The count next to the card list is still worked out from the cards when the page loads.

## 2026-11-25

- [[ddex]] and [[c2pa]] are now linked. C2PA's music guidance has an annex on DDEX metadata, and DDEX members agreed at their 45th plenary in November 2025 to engage further with C2PA and [[cawg]]. The pair is no longer on the not-connected list.
- In the graph, a node's size now counts only the links a source backs. A link that appears only under Compare still draws as a dotted edge and adds nothing to size. Cards with six or more sourced links keep their label showing.

## 2026-11-24

- The plugin no longer bundles the skills. Its MCP server serves them with the Skills over MCP extension, and as `skill://` resources to clients without it.
- New title: Provenance, Attribution, Rights and Payment for AI Content: A Field Guide from an MCP Point of View. The README, the explorer intro and the agent files (`index.md`, `llms.txt`, `cards.md`) name all seven layers and say the guide is written from inside the MCP community.
- CONTRIBUTING states the scope: a card is about content that AI systems read, train on, act on or pass along, its tags name at least one layer, and its summary says what the effort does there. An MCP effort also qualifies when it is the place in MCP where work on a layer happens, and then links or compares a card outside MCP on that layer. An effort named after MCP but outside the MCP project takes the same test as any other.
- The attribution layer now covers measuring a source's contribution to an output so it can be paid, as well as crediting it.
- New topic: `topic/quality`, for ratings, certifications and benchmarks. It is on [[fairly-trained]], [[skills-marketplace]] and [[mcp-registry]].
- New card: [[w3c-agentic-web-wg]], the proposed W3C working group whose draft charter covers agent identity, agent interaction measurement and WebMCP. [[ietf-web-bot-auth]] and [[w3c]] link to it.
- [[mcp-interceptors]], [[mcp-skills-extension]] and [[agent-skills]] now carry layer tags, and their summaries say what they do on those layers.
- The MCP Progressive Disclosure WG and MCP Security IG cards moved to the watch list. The Progressive Disclosure WG touches no layer yet, and the Security IG links no card outside MCP.

## 2026-11-23

- For agents, in the explorer and the README: the plugin installs locally from GitHub and comes in Claude Code's plugin format and the Agent Plugins format, with a link to the Agent Plugins compatible clients. A client with the Skills over MCP extension needs only the endpoint URL, and every client gets the four read-only tools.
- Weekly alpha releases: each Monday, when `main` has changed, a workflow creates a GitHub pre-release tagged `vYYYY-MM-DD-alpha` with the week's changelog and `cards.json` and `cards.md` attached. Watch the repository's releases, or its `releases.atom` feed, to follow the guide.

Updates from a weekly newsletter, each checked against the primary source the card links.
- [[mcp-skills-extension]]: ext-skills v0.1.0, the first tagged release, and agentgateway's merged initial support, both 2026-11-20.
- [[x402]]: USDC as default stablecoin on eight more EVM networks, a moderate advisory on batch-settlement voucher signatures, and AWS Marketplace x402 purchases billed through AgentCore payments. Related now notes Mark Nottingham's 402 draft, whose IETF 127 slides list x402 and MPP among current uses of 402, and the HTTP WG's show of hands on adopting it. [[mpp]] gets the same AgentCore In use bullet and a Related note on the slides.
- [[ietf-web-bot-auth]]: a History section, starting with the IETF 127 session, where tracking of sub-agents, sessions or end users was confirmed out of scope.
- [[ucp]]: the B2B Procurement and Local Services Tech Council charters and nominations, and Shopify moving its Storefront MCP policies tool to UCP's `ask_business`.
- [[mcp-registry]]: status now names release v1.8.16.
- Watch list: the Agentic Standards Map, with its releases feed.

## 2026-11-22

- The explorer intro has a For agents section with the plugin install commands, the MCP endpoint, the skills and the plain files. It says that under the [Skills over MCP extension](https://modelcontextprotocol.io/extensions/skills/overview) a client can read the skills from the endpoint without installing them, and that no such client has been tried yet. Corrections and new cards go to an issue or a pull request.
- New skill `content-provenance-field-guide-feedback`: an agent that finds a wrong, stale or missing card, or a failing tool, files a GitHub issue with the user's own account, using the new `agent-feedback` issue template. The MCP server instructions and the reader skill point to it.
- The guide now says it is an early alpha, shared for feedback, in the README, the explorer intro, `cards.md`, `cards.json`, `llms.txt`, the guide index, the reader skill and the MCP server instructions. Card fields, the MCP tools, the plugin layout and the published file formats may change.
- [[okfn]], [[creative-commons]] and [[open-future]]: Related links for their joint session on attribution through DPG Standard indicators at the DPGA Annual Members Meeting in Paris. [[okfn]] gains The Sharing Shift, which lists [[cc-signals]] and Open Future's Public Digital Infrastructure as connected efforts, and a History section.
- New card: [[podcast-namespace]], the Podcasting 2.0 RSS namespace. It is the guide's first card on paying a creator directly: `<podcast:funding>` carries a donation or membership link. It also has tags for a licence, credits, platform blocking and an `ai-content` disclosure.
- New topic: `topic/lineage`, for how a work or dataset records what it was made from. It is on [[c2pa]], [[agent-skills-signing]], [[openlineage]] and [[mcp-fsig]].
- [[c2pa]]: new topic on derived works and packages, with the three ingredient relationships (`parentOf`, `componentOf`, `inputTo`) and the appendices for ZIP-based files and HTML.
- [[ai-disclosures-project]]: the Open Memory Protocol Initiative and the Open Alpha Registry link to their pages.

## 2026-11-21

- New card: the MCP Progressive Disclosure WG (moved to the watch list on 2026-11-24), the MCP working group exploring how a server's primitives can load progressively, the way [[agent-skills]] load. Its charter names [[mcp-skills-extension]] as related.
- Cards list three ways to take part: Contribute (issue tracker, repository or join page), Discussion (chat, forum or mailing list) and Meetings (public calendar or list of open calls). `participate` is renamed `contribute`. The definitions are in `vocab.json` and appear in the explorer intro, `cards.md`, the guide index and the skill's vocabulary file.
- Every card was checked for public venues on 2026-11-21. 51 cards now list a discussion venue and 24 a meeting calendar or schedule, among them the IETF Zulip streams, the AAIF and MCP group Discord channels and calendars, the [[creative-commons]] Zulip, and the [[openlineage]] and [[croissant]] community calls. Links for adopting or signing on to an effort were removed from [[stim]], [[getftr]], [[fairly-trained]], [[rights-and-ai]], [[internet-licensing-collective]] and [[content-authenticity-initiative]]. Meeting calendars that were empty, cancelled or for members only were left out, and so were closed threads and merged PRs.
- [[mcp-fsig]]: the charter was amended on 2026-11-21. The group now collects problems and routes gaps to Working Groups, and does not sponsor SEPs. "Data lineage and citation" and "Data handling" stay in scope. [[mcp]] and [[mcp-c2pa-in-meta]] quoted the earlier charter text and now quote the current one.
- [[c2pa]]: the JSON guidance in Appendix A.9.3 now links the section and quotes it.
- [[mcp-c2pa-in-meta]]: the 2026-09-25 closure links the maintainer comment that gives the reason.

## 2026-11-20

- A GitHub agentic workflow, `mcp-smoke`, tests the Worker's MCP endpoint after each publish. A Copilot agent answers the 24 smoke questions with only the four MCP tools, and a script scores which cards each answer names and checks the `updated` dates it read.
- Every card was checked claim by claim against primary sources, and each correction was checked again by a second pass. `updated` now moves with any edit to a card, frontmatter included.
- Corrections: [[ietf-aipref]] draft dates (vocab-08 2026-09-14, attach-05 2026-08-19). [[microsoft-grounding-preference]] is not the first vendor grounding signal, and vocab-08 has an `ai-use` category. [[w3c-tdmrep]] is a Final Community Group Report. [[content-telemetry]] and [[spur-coalition]]: v1.0 makes per-event signing optional and defers manifest signing. [[eu-ai-act-gpai-code]]: signatories "identify and comply with" other protocols, not "best efforts". [[c2pa]] soft-binding and conformance counts. [[encypher]] pricing. [[agent-skills-signing]]: discussions 252 and 393 already propose a signer and revocation. [[agent-plugins]] and [[skills-marketplace]]: Agent Skills has a `license` field. [[mcp]] and [[mcp-c2pa-in-meta]]: the Financial Services IG charter covers provenance for its sector. [[cloudflare-content-signals]]: policycheck reads robots.txt only. [[ai-disclosures-project]]: the Open Memory Protocol Initiative. [[okfn]]: an unsourced plan removed. [[microsoft-publisher-content-marketplace]] and [[rsl]]: only a vendor blog links the two. [[ai-catalog]] trust manifests and [[ard]] entries reworded to match the specs.
- New events: [[iab-comp]] 1.0 final, [[acp]] adds Meta, [[ucp]] council and release, [[x402]] executive director and repository move, [[agent-plugins]] approved by the AAIF Technical Committee, [[aipref-training-token]] -01 and its use in [[ai-robots-txt]] v2.2, [[ietf-aipref]] design team call, [[socan]] amended claim, [[cc-signals]] and [[creative-commons]] alpha plans, the [[rsl]] `<reporting>` element, new [[spur-coalition]] members, [[eu-ai-act-gpai-code]] Article 50 dates, [[mcp-registry]] v1.8.10, [[mcp-server-cards]] classed Beta, the [[niso]] pilot timeline and [[croissant]] 1.1 dates.
- Links fixed on [[x402]], [[cawg]], [[counter]], [[creative-commons]], [[w3c]], [[project-nanda]] and [[aaif-observability-traceability-wg]]. [[ddex]] drops a stale news page.
- The watch list gains the Google Search Central Blog and OpenAI News. Neither has a card. OpenAI's feed covers all of its announcements. Anthropic has no feed, and Perplexity's pages refused scripted requests, so neither is listed.
- A `Build` workflow runs `node build.mjs` on every pull request. It fails on a warning or a smoke problem.

## 2026-11-17

- `llms.txt` on olahungerford.com now lists the per-card files first and gives the size of `cards.md`, about 160 KB. In a test on 2026-11-17, five of six Claude Code sessions that started from `llms.txt` read `cards.md`, in two fetches each.
- The Worker's `robots.txt` no longer asks crawlers not to train on the cards. The cards are under CC BY 4.0, which allows any use with credit. It still says yes to search and to answer-time use. olahungerford.com's own `robots.txt` is unchanged.
- `llms.txt` on olahungerford.com now points at the prototype that serves one file per card, with its index, the reader skill and the plugin. It listed only `cards.md`, which holds every card in one file.
- [[agent-skills-signing]]: discussion 651's mechanism, its example repository, and topics on covering the whole folder and on a removed credential. [[c2pa]]: a topic on YAML front matter, where the spec's own example does not parse in PyYAML. [[content-authenticity-initiative]] notes the open c2pa-rs pull request the example depends on.
- The watch list gains Internet Exchange, a weekly newsletter on Internet governance and digital rights. It has no card.
- Cards can now say where an effort posts its news. `news` is its blog or announcements page and `feed` is the RSS, Atom or JSON feed. 42 cards have one or both, read on 2026-11-17. A new watch list, `watch.md` and `watch.json`, collects them for feed readers and scripts. It also lists sources with no card, kept in `watchlist.json`: The Scholarly Kitchen, MLCommons, IAB Tech Lab, the OpenTelemetry blog and the Bing Webmaster blog.
- The two skills and the MCP endpoint now install as one plugin in the [[agent-plugins]] layout. The README has the steps for Codex and Claude Code.
- The cards are now under CC BY 4.0 and the code under MIT. `cards.json`, `updates.json`, `watch.json`, the plugin and the Worker's pages name the licence, and the README says which files each one covers.
- The plugin's version now changes with every publish, written as `2026.11.17+20`. A copy installed on 2026-11-17 kept its first set of cards after a second publish that day, and updates from this one on.
- Topic tags now have definitions and their own lists. `topics/skills.md` and `topics/discovery.md` list the cards with each tag, and the reader skill carries both. The explorer has a Topic filter row, and its front page defines the two topics. [[project-nanda]] gains the `topic/discovery` tag.
- Added [[google-scholar-mediated-reading]]: Google Scholar's Mediated Reading program and its MERU usage protocol, which [[counter]] reports as `SYNDICATED:Google_MERU`. Google's page gives policies and no message format.
- [[counter]]: new topics on retrieval metrics and the Agent access method, how [[content-telemetry]] events map to metrics, third-party reporting, and the absence of a denial metric for AI access. It notes that the AI metrics are optional and not audited.
- [[content-telemetry]]: new topics on coverage declarations and on reporting for an institution. v1.0 has no event for a refused retrieval.
- [[niso]]: Journal Article Versions RP-8-2026, published 2026-10-05.

## 2026-11-16

- Added nine cards on how an agent finds a server and who may reach it. Three are MCP work: [[mcp-registry]], [[mcp-server-cards]] and [[mcp-enterprise-managed-authorization]]. [[ard]] is the federated search layer built on AI Catalog entries. [[niso]], [[kbart]], [[getftr]] and [[trace]] come from scholarly publishing, where libraries already keep holdings feeds and entitlement checks. [[dataspace-protocol]] negotiates ODRL terms before data moves. They carry a new `topic/discovery` tag.
- [[ai-catalog]]: new topics on the split between a catalog's operator and an artifact's publisher, and on the Policy URLs extension. It links [[mcp-server-cards]], [[ard]] and [[agent-skills]], and its status notes ADR-0028.
- None of the registry `server.json`, the Server Card, the AI Catalog entry or the ARD entry has a field for usage terms or for the entitlements a server covers. Each card says so with the date read. `matches.md` lists 59 pairs.
- [[mcp]] gains an In use section with Silverchair's Research Bridge and the [[getftr]] MCP service. [[counter]] notes its [[trace]] funding.
- [[otel-mcp]]: SEP-2448 closed on 2026-09-22. The card said March 2026.
- [[skills-marketplace]]: notes the Book-to-skill pipeline and its benchmark.
- Added three music cards: [[stim]], [[socan]] and [[rights-and-ai]]. STIM offers a license for AI services that requires attribution technology. SOCAN registers works made with AI tools, has named an attribution partner and is suing Suno. Rights & AI is the music publishers' declaration reserving rights against AI training, with a file of the companies behind it.
- [[cisac]]: the STIM license and its attribution requirement moved to [[stim]]. [[gema]]: notes Koda's case against Suno and its referral to the Eastern High Court.
- Checked the findings the link audit left open. MCP Security IG (moved to the watch list on 2026-11-24): the restructure is dated 2026-08-26 in the charter changelog and was merged on 2026-10-31. [[mpp]]: the current draft is `draft-httpauth-payment`, which is active, and the earlier `draft-ryan-httpauth-payment` expired. [[counter]] published phase two on 2026-10-23. [[creative-commons]]: the AIPREF exclusions draft expired on 2026-10-24. [[rsl]]: the SPUR binding links its source.
- [[mcp-fsig]]: the 2026-09-24 meeting notes show the [[openlineage]] lineage key presented and [[mcp-sep-3094-citations]] on the agenda. That pair is now connected by a source, and `matches.md` lists 48 pairs. BearingNode filed the lineage key as FSIG issue 16 on 2026-10-08.
- [[openattribution]]: the status no longer lists the SDKs and the edge worker, which are in the [[spur-coalition]] GitHub organization. [[agent-skills-signing]] counts seven discussions.
- The MCP endpoint has a fourth tool, `list_unconnected`, which lists the pairs in `matches.md` and can filter by card or layer. A client that only uses tools had no way to reach that list.
- [[rsl]]: a Training opt-out topic names the `ai-train` usage token, and the spec's references to [[cloudflare-content-signals]] and [[ietf-aipref]].
- [[otel-mcp]] is no longer marked as part of [[mcp]]. The conventions are an OpenTelemetry document. A Related bullet says what MCP contributes: the reserved `_meta` trace keys and the SDKs that emit the spans.
- Explorer: the Medium filter row says how many cards are media-neutral and have no medium tag. Those cards do not match a medium filter. A medium tag's tooltip gives its definition.
- The README says what gets a card: something others can adopt, join or must follow. A product feature that implements a standard goes under that standard's In use section, and a company gets a card when it publishes a spec or an open implementation.

## 2026-11-15

- Every link between cards was audited twice, by two independent passes, against primary sources. A link now means a primary source connects the two efforts. A comparison that only this guide makes sits under a card's `## Compare` heading, and the graph draws it as a dotted line. Of 141 linked pairs, 92 are connected by a source and 49 are comparisons. `matches.md` lists the 49.
- Corrections from the audit: [[mcp-sep-3094-citations]] was closed without merging on 2026-11-08. [[content-authenticity-initiative]] is a partner of C2PA and not part of it. The [[iptc]] Data Mining property is not maintained with [[cawg]]. [[counter]] has published phase two. The [[content-telemetry]] SDKs are maintained by [[spur-coalition]]. [[agent-plugins]] 1.1.0 is a working draft. The [[mpp]] and [[cloudflare-content-signals]] drafts show as expired on Datatracker. [[agent-skills-signing]] gains discussion 651, which proposes C2PA credentials for skills.
- The `medium/` tag has six values: text, image, audio, video, code and data. Eleven more cards carry one, where the card's own text names the medium.
- Added `smoke/questions.json`: 17 questions the guide should be able to answer, five of them about which efforts are not connected yet. The build checks them.
- Added four music cards: [[ddex]], [[cisac]], [[gema]] and [[fairly-trained]]. The first three carry a new `medium/` tag, which the explorer shows as its own filter row.
- [[c2pa]]: the Stripped metadata topic counts the soft-binding algorithms that list audio.
- [[w3c-tdmrep]]: notes that record companies reserve Article 4 rights by written declaration, with IFPI's list of them.
- [[rsl]]: the status line now mentions the 2026-11-12 relaunch of the collective behind it. The build warns when a card's newest History date is later than every date in its status.
- [[internet-licensing-collective]]: added the ten Publisher Steering Committee members shown on its About page, and the co-founder named in the launch release.
- The `search_cards` tool on the MCP endpoint lists cards with the words in their name or aliases first, and says when the rest only mention them.
- Cards can carry a `## In use` section of released implementations and live uses, each with a date and a link. Twelve cards have one, including [[c2pa]], [[rsl]], [[croissant]] and [[cloudflare-content-signals]]. Commitments, pilots and open pull requests stay in the status line.
- Added [[encypher]]. [[iptc]] gains the Origin Verified News Publishers List, and [[c2pa]] describes the text appendix (A.8).
- [[microsoft-publisher-content-marketplace]] is described as a pilot, as Microsoft's 2026-02-03 post describes it. The card said "launched".
- Cards can carry a `## History` section of dated events. 27 cards have one, restating the dates their status lines already gave, including [[rsl]], [[ietf-aipref]] and [[c2pa]]. The build collects them into `updates.md` and `updates.json`.
- Added a prototype for agents at https://content-provenance-field-guide.olahungerford.workers.dev: a Markdown and JSON file per card, pages that read without JavaScript, and Markdown on request.
- Added two agent skills, one for answering from the guide and one for suggesting pull requests to it, served as files and over MCP at `/mcp` with the Skills extension.

## 2026-11-14

- Added this changelog. The site serves it as `changelog.md`, linked from the explorer footer, `llms.txt` and `cards.json`.

## 2026-11-13

- Added [[internet-licensing-collective]]. The RSL Collective relaunched under that name on 2026-11-12 with Yahoo Scout as its first commercial licensee.
- [[rsl]]: the collecting society behind it is now [[internet-licensing-collective]], and the Adoption topic notes the Yahoo Scout license.

## 2026-11-09

- The site is titled a field guide, and the title links to the intro.

## 2026-11-08

- Source moved to the public repo [olaservo/content-provenance-cards](https://github.com/olaservo/content-provenance-cards).
- Added [[agent-plugins]]. [[mcp-interceptors]] says "context middleware" where it said "hooks".
- [[skills-marketplace]] and [[ai-disclosures-project]] reworded to match the project's own pages.
- Added agent-readable copies of the cards: `cards.md`, `cards.json` and `llms.txt`.
- Renamed the `station/*` tags to `stage/*`.

## 2026-11-05

- First published at https://www.olahungerford.com/content-provenance/.
