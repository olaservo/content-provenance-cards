// Serves the field guide: static files from site/, Markdown for clients that ask for it,
// and an MCP endpoint at /mcp with the skills (SEP-2640) and six read-only tools.
// site/ and generated/ are written by `node build.mjs --public --worker`.
import { createMcpHandler, McpServer } from "@modelcontextprotocol/server";
import { memorySkillFiles, SkillsExtension } from "@modelcontextprotocol/server/ext/skills";
import MiniSearch from "minisearch";
import { stemmer } from "stemmer";
import * as z from "zod/v4";
import data from "../generated/data.json";
import skillFiles from "../generated/skills.json";

interface Card {
  id: string;
  name: string;
  aliases: string[];
  type: string;
  status: string;
  updated: string;
  tags: string[];
  summary: string;
  sections: { title: string; text: string }[];
}
interface Update {
  date: string;
  card: string;
  name: string;
  text: string;
}
interface Match {
  a: string;
  b: string;
  text: string;
}

const READER = "content-provenance-field-guide";
const CONTRIBUTOR = "content-provenance-field-guide-contributor";
const FEEDBACK = "content-provenance-field-guide-feedback";
const files = skillFiles as Record<string, string>;
const cards = data.cards as Card[];
const updates = data.updates as Update[];
const matches = data.matches as Match[];
const byId = new Map(cards.map((c) => [c.id, c]));
const layers = Object.keys(data.vocab.layers);
const types = Object.keys(data.vocab.types);
const typeText = Object.entries(data.vocab.types as Record<string, string>).map(([k, v]) => `${k}: ${v}`).join("; ");
const layersOf = (c: Card) => c.tags.filter((t) => t.startsWith("layer/")).map((t) => t.slice(6));
const plain = (s: string) => s.replace(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]*))?\]\]/g, (_, id: string, label?: string) => label || byId.get(id.trim())?.name || id);
const cardUri = (id: string) => `skill://${READER}/references/cards/${id}.md`;
const text = (s: string) => ({ content: [{ type: "text" as const, text: s }] });

const instructions = `A field guide to the organizations, working groups, specifications and proposals on content provenance, access, licensing, attribution and payment for AI systems. ${cards.length} cards, as of ${data.as_of}.

To answer questions from it, or when the user's own work touches these areas, such as robots.txt rules, licensing or crediting their content, citations in tool results, registry entries, or signing skills and images, load the skill at skill://${READER}/SKILL.md. It reads the cards a few at a time. The tools search_cards, get_card, list_updates and list_unconnected return the same content for clients without skill support. search and fetch return the same cards in the shape ChatGPT deep research expects.

The guide is an early alpha, shared for feedback. Card fields, these tools and the file formats may change. Tell the user this when it bears on their question.

To report a wrong, stale or missing card, or a problem with these tools, load skill://${FEEDBACK}/SKILL.md. It files a GitHub issue with the user's own account. Clients without skill support can open an issue at https://github.com/olaservo/content-provenance-cards/issues. To suggest a new card or a correction as a pull request, see skill://${CONTRIBUTOR}/SKILL.md.`;

// The catalog is the same for every request, so it is built once per isolate.
let catalog: ReturnType<typeof SkillsExtension.load> | undefined;
function skills() {
  catalog ??= SkillsExtension.load(memorySkillFiles(files), { strict: true, cacheHint: { ttlMs: 300_000, cacheScope: "public" } }).catch((err) => {
    catalog = undefined;
    throw err;
  });
  return catalog;
}

const mcp = createMcpHandler(async () => {
  const server = new McpServer({ name: READER, title: data.title, version: data.as_of || "0" }, { instructions });
  (await skills()).attach(server);

  server.registerTool(
    "search_cards",
    {
      title: "Search cards",
      description: "Find cards in the field guide by words in the name, aliases, status, summary or topics, optionally limited to one layer or type. Returns one line per card with its id, status and the URI of its file. Cards with the words in their name or aliases come first. The rest mention the words elsewhere, sometimes only in passing, so a result with no name match can mean the guide has no card on the subject.",
      inputSchema: z.object({
        query: z.string().optional().describe("Words to match. Every word must appear somewhere in the card, in any form, so training also matches train. Leave out to list by layer or type."),
        layer: z.enum(layers as [string, ...string[]]).optional().describe("Only cards on this layer"),
        type: z.enum(types as [string, ...string[]]).optional().describe(`Only cards of this type. ${typeText}.`),
        limit: z.number().int().min(1).max(100).optional().describe("Most cards to return. Default 40."),
      }),
      annotations: { readOnlyHint: true },
    },
    async ({ query, layer, type, limit }) => {
      const words = (query ?? "").toLowerCase().split(/\s+/).filter(Boolean);
      // A card matches when it contains every word as typed, or every word's stem.
      const stemHits = new Set(query ? index.search(query, { combineWith: "AND", prefix: false, fuzzy: false }).map((r) => r.id as string) : []);
      const hits = cards.filter((c) => {
        if (layer && !layersOf(c).includes(layer)) return false;
        if (type && c.type !== type) return false;
        const hay = [c.name, c.id, ...c.aliases, c.status, c.summary, ...c.sections.map((s) => s.text), ...c.tags].join(" ").toLowerCase();
        return words.every((w) => hay.includes(w)) || stemHits.has(c.id);
      });
      const line = (c: Card) => `- ${c.name} (id ${c.id}; ${[c.type, ...layersOf(c)].join(", ")})${c.status ? `: ${plain(c.status)}` : ""} ${cardUri(c.id)}`;
      const count = (n: number) => `${n} ${n === 1 ? "card" : "cards"}`;
      if (hits.length === 0) return text(`No card matches. The guide may not cover this: it has ${cards.length} cards and is not a complete list.`);

      // A card named for the words is about them. A card that only mentions them may not be.
      const isNamed = (c: Card) => words.length > 0 && words.every((w) => [c.name, c.id, ...c.aliases].join(" ").toLowerCase().includes(w));
      const max = limit ?? 40;
      const named = hits.filter(isNamed);
      // Cards that only mention the words come in the order the search index ranks them.
      const rank = new Map(index.search(query ?? "").map((r, i) => [r.id as string, i]));
      const mentions = hits.filter((c) => !isNamed(c)).sort((a, b) => (rank.get(a.id) ?? Infinity) - (rank.get(b.id) ?? Infinity));
      const shownNamed = named.slice(0, max);
      const shownMentions = mentions.slice(0, max - shownNamed.length);
      const shown = shownNamed.length + shownMentions.length;
      const head = `${hits.length} of ${cards.length} cards match${hits.length > shown ? `, showing ${shown}` : ""}. Read a card with get_card or its URI.`;
      if (words.length === 0) return text(`${head}\n\n${hits.slice(0, max).map(line).join("\n")}`);

      const parts = [head];
      if (named.length > 0) parts.push(`${count(named.length)} with these words in the name or aliases:\n${shownNamed.map(line).join("\n")}`);
      else parts.push("No card has these words in its name or aliases.");
      if (shownMentions.length > 0) parts.push(`${count(mentions.length)} ${mentions.length === 1 ? "mentions" : "mention"} them elsewhere, sometimes only in passing:\n${shownMentions.map(line).join("\n")}`);
      return text(parts.join("\n\n"));
    },
  );

  server.registerTool(
    "get_card",
    {
      title: "Get a card",
      description: "Return one card as Markdown: type, status, tags, summary, topics, history, and links to related cards.",
      inputSchema: z.object({ id: z.string().describe("Card id, as returned by search_cards, for example c2pa or ietf-aipref") }),
      annotations: { readOnlyHint: true },
    },
    async ({ id }) => {
      const body = files[`${READER}/references/cards/${id}.md`];
      if (body === undefined) return { ...text(`No card has the id ${id}. Use search_cards to find one.`), isError: true };
      return text(body);
    },
  );

  server.registerTool(
    "list_updates",
    {
      title: "List updates",
      description: "List dated events from the cards' histories, newest first: releases, charters, launches, renames and similar. Use it for questions like what has happened since a date, overall or for one card or layer.",
      inputSchema: z.object({
        since: z.string().regex(/^\d{4}(-\d{2}){0,2}$/).optional().describe("Earliest date to include, as YYYY, YYYY-MM or YYYY-MM-DD"),
        until: z.string().regex(/^\d{4}(-\d{2}){0,2}$/).optional().describe("Latest date to include, as YYYY, YYYY-MM or YYYY-MM-DD"),
        card: z.string().optional().describe("Only events for this card id"),
        layer: z.enum(layers as [string, ...string[]]).optional().describe("Only events for cards on this layer"),
      }),
      annotations: { readOnlyHint: true },
    },
    async ({ since, until, card, layer }) => {
      // An event dated 2026-10 counts as inside any range that touches October 2026.
      const hits = updates.filter((u) => {
        if (since && u.date < since.slice(0, u.date.length)) return false;
        if (until && u.date.slice(0, until.length) > until) return false;
        if (card && u.card !== card) return false;
        const c = byId.get(u.card);
        return !layer || (c !== undefined && layersOf(c).includes(layer));
      });
      const lines = hits.map((u) => `- ${u.date} ${u.name} (id ${u.card}): ${plain(u.text)}`);
      const note = `The guide records ${updates.length} dated events and was last updated ${data.as_of}. A card with no events here may still have changed: check its status with get_card.`;
      return text(`${hits.length} events match.\n\n${lines.join("\n")}\n\n${note}`);
    },
  );

  server.registerTool(
    "list_unconnected",
    {
      title: "List unconnected pairs",
      description: "List pairs of cards that the guide compares and that no primary source connects: neither effort's own material names the other. Each line says what was searched and when. Use it for questions like who should talk, who is working on the same problem separately, or whether two efforts are connected.",
      inputSchema: z.object({
        card: z.string().optional().describe("Only pairs that include this card id"),
        layer: z.enum(layers as [string, ...string[]]).optional().describe("Only pairs with a card on this layer"),
      }),
      annotations: { readOnlyHint: true },
    },
    async ({ card, layer }) => {
      if (card && !byId.has(card)) return { ...text(`No card has the id ${card}. Use search_cards to find one.`), isError: true };
      const onLayer = (id: string) => layersOf(byId.get(id)!).includes(layer!);
      const hits = matches.filter((m) => (!card || m.a === card || m.b === card) && (!layer || onLayer(m.a) || onLayer(m.b)));
      const lines = hits.map((m) => `- ${byId.get(m.a)!.name} (id ${m.a}) and ${byId.get(m.b)!.name} (id ${m.b}): ${plain(m.text)}`);
      const note = "These are comparisons the guide makes. People from the two efforts may still have talked. A pair that is not listed is either connected by a source, which get_card shows as a link outside the card's Compare section, or not compared by the guide.";
      return text(`${hits.length} of ${matches.length} unconnected pairs match.\n\n${lines.join("\n")}\n\n${note}`);
    },
  );

  // ChatGPT deep research and company knowledge call tools named search and fetch, with these
  // shapes: https://developers.openai.com/api/docs/mcp
  server.registerTool(
    "search",
    {
      title: "Search",
      description: "Search the field guide's cards. Works best with a few keywords, such as \"AI training opt-out\" or \"agent payment\". Returns up to 10 cards, best match first, each with an id to pass to fetch. Prefer search_cards when you can name a layer or type.",
      inputSchema: z.object({ query: z.string().describe("A few keywords") }),
      outputSchema: z.object({ results: z.array(z.object({ id: z.string(), title: z.string(), url: z.string() })) }),
      annotations: { readOnlyHint: true },
    },
    async ({ query }) => {
      const results = index
        .search(query)
        .slice(0, 10)
        .map((r) => ({ id: r.id as string, title: byId.get(r.id)!.name, url: data.site + "#" + r.id }));
      return { ...text(JSON.stringify({ results })), structuredContent: { results } };
    },
  );

  server.registerTool(
    "fetch",
    {
      title: "Fetch a card",
      description: "Return one card's full text by id, as returned by search or search_cards.",
      inputSchema: z.object({ id: z.string().describe("Card id, for example c2pa or ietf-aipref") }),
      outputSchema: z.object({
        id: z.string(),
        title: z.string(),
        text: z.string(),
        url: z.string(),
        metadata: z.record(z.string(), z.string()),
      }),
      annotations: { readOnlyHint: true },
    },
    async ({ id }) => {
      const c = byId.get(id);
      const body = files[`${READER}/references/cards/${id}.md`];
      if (!c || body === undefined) return { ...text(`No card has the id ${id}. Use search to find one.`), isError: true };
      const doc = { id, title: c.name, text: body, url: data.site + "#" + id, metadata: { type: c.type, layers: layersOf(c).join(", "), status: plain(c.status), updated: c.updated } };
      return { ...text(JSON.stringify(doc)), structuredContent: doc };
    },
  );

  return server;
});

const STOP_WORDS = new Set(["a", "about", "an", "and", "any", "are", "as", "at", "be", "but", "by", "can", "could", "do", "does", "for", "from", "has", "have", "how", "i", "if", "in", "is", "it", "its", "may", "my", "of", "on", "or", "our", "should", "so", "that", "the", "their", "there", "this", "to", "was", "we", "what", "when", "where", "which", "who", "why", "will", "with", "would", "you", "your"]);

// Ranks cards for a question with BM25. Name and aliases count most, then status and summary.
// Words are indexed and searched by their Porter stem, so training, trains and train match.
const index = new MiniSearch({
  fields: ["name", "aliases", "status", "summary", "body", "tags"],
  extractField: (c, field) => {
    const card = c as Card;
    if (field === "id") return card.id;
    if (field === "aliases") return card.aliases.join(" ");
    if (field === "body") return card.sections.map((s) => s.text).join(" ");
    if (field === "tags") return card.tags.join(" ");
    return card[field as "name" | "status" | "summary"];
  },
  processTerm: (term) => stemmer(term.toLowerCase()),
  // Queries are sometimes full sentences, so common words are dropped from them and only longer
  // words get prefix and typo matching.
  searchOptions: {
    boost: { name: 4, aliases: 4, status: 2, summary: 2 },
    processTerm: (term) => (STOP_WORDS.has(term.toLowerCase()) ? null : stemmer(term.toLowerCase())),
    prefix: (term) => term.length > 4,
    fuzzy: (term) => (term.length > 5 ? 0.2 : false),
  },
});
index.addAll(cards);

// "/" and "/cards/<id>" each have a Markdown twin among the static files.
function markdownTwin(pathname: string): string | undefined {
  if (pathname === "/" || pathname === "/cards" || pathname === "/cards/") return "/index.md";
  const card = pathname.match(/^\/cards\/([a-z0-9-]+)\/?$/);
  return card ? `/cards/${card[1]}.md` : undefined;
}

function prefersMarkdown(request: Request): boolean {
  const q = (type: string) => {
    for (const part of (request.headers.get("Accept") ?? "").split(",")) {
      const [name, ...params] = part.trim().split(";");
      if (name.trim().toLowerCase() !== type) continue;
      const weight = params.map((p) => p.trim().match(/^q=([\d.]+)$/)).find(Boolean);
      return weight ? Number(weight[1]) : 1;
    }
    return 0;
  };
  const markdown = q("text/markdown");
  return markdown > 0 && markdown >= q("text/html");
}

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "*",
  "Access-Control-Expose-Headers": "*",
};

function withHeaders(response: Response, headers: Record<string, string>): Response {
  const out = new Response(response.body, response);
  for (const [k, v] of Object.entries(headers)) out.headers.append(k, v);
  return out;
}

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);

    // The endpoint is public and read-only, so any origin may call it.
    if (url.pathname === "/mcp") {
      if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
      return withHeaders(await mcp.fetch(request), CORS);
    }

    const twin = markdownTwin(url.pathname);
    if (!twin || (request.method !== "GET" && request.method !== "HEAD")) return env.ASSETS.fetch(request);

    if (prefersMarkdown(request)) {
      const markdown = await env.ASSETS.fetch(new Request(new URL(twin, url), { method: request.method }));
      if (markdown.ok) return withHeaders(markdown, { Vary: "Accept" });
    }
    const page = await env.ASSETS.fetch(request);
    return withHeaders(page, { Vary: "Accept", Link: `<${twin}>; rel="alternate"; type="text/markdown"` });
  },
} satisfies ExportedHandler<Env>;
