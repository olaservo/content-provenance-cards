// Card search shared by the Worker's tools and smoke/find.mjs.
import MiniSearch from "minisearch";
import { stemmer } from "stemmer";

export interface SearchCard {
  id: string;
  name: string;
  aliases: string[];
  status: string;
  summary: string;
  sections: { text: string }[];
  tags: string[];
}

// How many cards search_cards returns when the caller gives no limit.
export const DEFAULT_LIMIT = 40;

const STOP_WORDS = new Set(["a", "about", "an", "and", "any", "are", "as", "at", "be", "but", "by", "can", "could", "do", "does", "for", "from", "has", "have", "how", "i", "if", "in", "is", "it", "its", "may", "my", "of", "on", "or", "our", "should", "so", "that", "the", "their", "there", "this", "to", "was", "we", "what", "when", "where", "which", "who", "why", "will", "with", "would", "you", "your"]);

// Ranks cards for a question with BM25. Name and aliases count most, then status and summary.
// Words are indexed and searched by their Porter stem, so training, trains and train match.
export function makeIndex<C extends SearchCard>(cards: C[]) {
  const index = new MiniSearch<C>({
    fields: ["name", "aliases", "status", "summary", "body", "tags"],
    extractField: (card, field) => {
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
  return index;
}

// The cards search_cards returns for a query, among the cards that pass the filter. A card matches when
// it contains every word as typed, or every word's stem. Cards named for the words come first, and the
// rest in the order the index ranks them.
export function findCards<C extends SearchCard>(index: MiniSearch<C>, cards: C[], query: string, filter: (c: C) => boolean = () => true) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const stemHits = new Set(query ? index.search(query, { combineWith: "AND", prefix: false, fuzzy: false }).map((r) => r.id as string) : []);
  const hits = cards.filter((c) => {
    if (!filter(c)) return false;
    const hay = [c.name, c.id, ...c.aliases, c.status, c.summary, ...c.sections.map((s) => s.text), ...c.tags].join(" ").toLowerCase();
    return words.every((w) => hay.includes(w)) || stemHits.has(c.id);
  });
  // A card named for the words is about them. A card that only mentions them may not be.
  const isNamed = (c: C) => words.length > 0 && words.every((w) => [c.name, c.id, ...c.aliases].join(" ").toLowerCase().includes(w));
  const rank = new Map(index.search(query).map((r, i) => [r.id as string, i]));
  const named = hits.filter(isNamed);
  const mentions = hits.filter((c) => !isNamed(c)).sort((a, b) => (rank.get(a.id) ?? Infinity) - (rank.get(b.id) ?? Infinity));
  return { words, hits, named, mentions };
}
