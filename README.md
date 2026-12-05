# Provenance, Attribution, Rights and Payment for AI Content: A Field Guide from an MCP Point of View

Cards for the standards orgs, working groups, specs and proposals that decide where content came from (provenance), what may be done with it (permissions, licensing, payment), and whether its source gets credited and its contribution measured (attribution), plus who the agent or signer is (identity) and the bodies and law around them (governance). It is written from inside the Model Context Protocol (MCP) community, so MCP efforts get more cards and more detail than other venues. One markdown file per card, Obsidian-compatible, with a small static explorer and plain Markdown and JSON copies for agents.

This field guide is an early alpha, shared for feedback, and these are one person's working notes. Card fields, the MCP tools, the plugin layout and the published file formats may change. Status lines carry the dates the sources gave, so check upstream before relying on one. Corrections and new cards are welcome as [issues](https://github.com/olaservo/content-provenance-cards/issues) or pull requests, see [CONTRIBUTING.md](CONTRIBUTING.md).

## Start here

To read the guide, browse https://www.olahungerford.com/content-provenance/.

The explorer has an optional Vectorheart theme, in a late-1990s vector style: click the three-bar mark under the footer, or add `?theme=vectorheart` to the address.

To ask an agent about it, install the plugin locally from GitHub. It adds a read-only MCP server that serves the skills below. The plugin comes in Claude Code's plugin format and in the portable [Agent Plugins](https://agent-plugins.org/) format, which the [compatible clients](https://agent-plugins.org/compatible-clients) load.

In Claude Code:

```sh
claude plugin marketplace add olaservo/content-provenance-cards
claude plugin install content-provenance-field-guide@content-provenance-cards
```

In Codex:

```sh
codex plugin marketplace add olaservo/content-provenance-cards
codex plugin add content-provenance-field-guide@content-provenance-cards
```

Then ask a question, for example "Which efforts let a publisher say whether AI may train on its content?" or "Is DDEX connected to C2PA?". `smoke/questions.json` has more.

To add or correct a card, see [CONTRIBUTING.md](CONTRIBUTING.md). To build the explorer or run the Worker, see [docs/maintaining.md](docs/maintaining.md).

## For agents

A prototype at https://content-provenance-field-guide.olahungerford.workers.dev serves the guide to agents. It is public, read-only and needs no sign-in. Cloudflare's Workers Logs record requests to it. It is experimental: the `workers.dev` address may move, the tools may change, and there is no uptime promise.

### MCP endpoint

```sh
claude mcp add --transport http field-guide https://content-provenance-field-guide.olahungerford.workers.dev/mcp
```

Other clients take the same URL as a Streamable HTTP server. A client with the [Skills over MCP extension](https://modelcontextprotocol.io/extensions/skills/overview) (`io.modelcontextprotocol/skills`) reads the [skills](#skills) from the server and needs only this URL, with no local install. Clients that don't support the extension yet can read the same skills as resources at `skill://<name>/SKILL.md`, which the server's instructions name. Every client gets six read-only tools:

| Tool | Returns |
|---|---|
| `search_cards` | Cards that match words in the name, aliases, status, summary or topics, optionally limited to one layer or type. |
| `get_card` | One card as Markdown, by id. |
| `list_updates` | Dated events from the cards' histories, newest first, optionally limited by date range, card or layer. |
| `list_unconnected` | The pairs in `matches.md`: cards the guide compares that no primary source connects. |
| `search` and `fetch` | The same search and cards in the shape ChatGPT deep research and company knowledge expect: `search` takes a few keywords and returns up to 10 cards, best match first, each with its id, title and Explorer URL. `fetch` returns one card's text by id. |

### Skills

- `content-provenance-field-guide` answers questions from the cards, loading the index first and then only the cards a question needs.
- `content-provenance-field-guide-contributor` suggests a pull request here when your work touches something the guide covers.
- `content-provenance-field-guide-feedback` files an issue with your own GitHub account when a card is wrong, stale or missing. The guide never posts anything itself.
- `content-provenance-field-guide-reviewer` checks a card change against [CONTRIBUTING.md](CONTRIBUTING.md). The `pr-review` workflow runs it on pull requests.

The MCP endpoint serves them, so they come with the plugin or with the endpoint URL alone. They are also plain files at `skills/<name>/` on the Worker.

### Plain files

- [cards.md](https://www.olahungerford.com/content-provenance/cards.md) and [cards.json](https://www.olahungerford.com/content-provenance/cards.json): every card in one file, with the vocabularies.
- [llms.txt](https://www.olahungerford.com/content-provenance/llms.txt): where an agent should start.
- [updates.md](https://www.olahungerford.com/content-provenance/updates.md) and [watch.md](https://www.olahungerford.com/content-provenance/watch.md): dated events from every card, and where each effort posts its news. Both also come as JSON.
- On the Worker: `cards/<id>.md` and `cards/<id>.json` for one card, `index.md` with one line per card, `layers/<layer>.md` and `topics/<topic>.md`. `/` and `/cards/<id>` answer `Accept: text/markdown` with Markdown.

## Licence

The cards, the skills, the data files (`vocab.json`, `watchlist.json`, `smoke/questions.json`), the changelog and the docs are under [CC BY 4.0](LICENSE-CC-BY-4.0), and so is every file the build makes from them. Reuse them with credit to Ola Hungerford and a link to https://www.olahungerford.com/content-provenance/. `cards.json`, the plugin manifests and the Worker's pages name the licence.

The code is under the [MIT licence](LICENSE): `build.mjs`, `worker/`, `ui/index.html`, `.github/release/notes.mjs` and the scripts under `.claude/skills/`.
