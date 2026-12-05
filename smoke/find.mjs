// Checks that search_cards finds each smoke question's expected cards with the words a reader would use.
// Usage: node smoke/find.mjs, after `node build.mjs` and `npm ci` in worker/.
// A question with a `search` list passes when every expected card is among the first DEFAULT_LIMIT
// results for at least one of its phrases. It runs the Worker's own search code without AI.
import { readFileSync, appendFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { DEFAULT_LIMIT, findCards, makeIndex } from "../worker/src/search.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { cards } = JSON.parse(readFileSync(join(root, "ui", "cards.json"), "utf8"));
const questions = JSON.parse(readFileSync(join(root, "smoke", "questions.json"), "utf8"));
const index = makeIndex(cards);

const rows = [];
let failed = 0;
for (const q of questions.filter((q) => q.search)) {
  const found = new Set();
  for (const phrase of q.search) {
    const { named, mentions } = findCards(index, cards, phrase);
    for (const c of [...named, ...mentions].slice(0, DEFAULT_LIMIT)) found.add(c.id);
  }
  const missing = q.cards.filter((id) => !found.has(id));
  if (missing.length) failed++;
  rows.push(`| ${missing.length ? "FAIL" : "pass"} | ${q.id} | ${q.search.join("; ")} | ${missing.length ? `missing ${missing.join(", ")}` : `${q.cards.length} of ${q.cards.length} cards`} |`);
}

const report = [
  "## Findability",
  "",
  `${rows.length - failed} of ${rows.length} questions find all their cards with search_cards.`,
  "",
  "| Result | Question | Phrases | Detail |",
  "|---|---|---|---|",
  ...rows,
  "",
].join("\n");
console.log(report);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, report);
process.exit(failed ? 1 : 0);
