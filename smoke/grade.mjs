// Usage: node smoke/grade.mjs answers.json [review.json]
// Without a review this checks retrieval evidence only. Never infer evidence from prose.
import { readFileSync, readdirSync, appendFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const json = path => JSON.parse(readFileSync(path, "utf8"));
const questions = json(join(root, "smoke/questions.json"));
const answers = json(process.argv[2]);
const reviews = process.argv[3] ? json(process.argv[3]) : null;
const cards = new Map();
for (const file of readdirSync(join(root, "cards")).filter(f => f.endsWith(".md"))) {
  const src = readFileSync(join(root, "cards", file), "utf8");
  if (/^publish: false$/m.test(src)) continue;
  const history = src.split(/^## History\s*$/m)[1]?.split(/^## /m)[0] ?? "";
  cards.set(file.slice(0, -3), {
    updated: src.match(/^updated:\s*(\S+)/m)?.[1],
    dates: new Set([...history.matchAll(/^- (\d{4}-\d\d-\d\d):/gm)].map(m => m[1])),
  });
}

function index(rows) {
  if (!Array.isArray(rows)) throw new Error("Expected a JSON array");
  const byId = new Map();
  for (const row of rows) {
    if (!questions.some(q => q.id === row.id) || byId.has(row.id))
      throw new Error("Unknown or duplicate question ID");
    byId.set(row.id, row);
  }
  return byId;
}

function retrieval(q, a) {
  if (typeof a?.answer !== "string" || !a.answer.trim()) return "incomplete response";
  if (!Array.isArray(a.cards)) return "missing cards array";
  const named = new Set();
  for (const c of a.cards) {
    const card = cards.get(c?.id);
    if (!card || !card.updated || c.updated !== card.updated) return "unknown card or incorrect updated date";
    named.add(c.id);
  }
  if (q.events) {
    const { count, since, until } = q.events;
    if (!Array.isArray(a.events) || a.events.length !== count) return `expected ${count} events`;
    const seen = new Set();
    for (const e of a.events) {
      if (!named.has(e?.card) || !cards.get(e.card).dates.has(e.date) || e.date < since || e.date > until)
        return "missing citation or invalid History date";
      const key = e.card + "/" + e.date;
      if (seen.has(key)) return "duplicate card and date";
      seen.add(key);
    }
    return "";
  }
  if (q.pairs) {
    return q.pairs.some(([x, y]) => named.has(x) && named.has(y)) ? "" : "no expected pair";
  }
  if (!q.cards.length) return named.size ? "expected no cards" : "";
  const found = q.cards.filter(id => named.has(id)).length;
  return found >= Math.ceil(q.cards.length / 2) ? "" : `found ${found} of ${q.cards.length} expected cards`;
}

const evidence = index(answers);
const judgments = reviews === null ? null : index(reviews);
const lines = ["## MCP retrieval", ""];
let failed = false;
function report(check) {
  const rows = questions.map(q => [q.id, check(q, evidence.get(q.id))]);
  const misses = rows.filter(([, reason]) => reason);
  failed ||= misses.length > 0;
  lines.push(`${rows.length - misses.length} of ${rows.length} passed.`, "",
    "| Result | Question | Detail |", "|---|---|---|",
    ...rows.map(([id, reason]) => `| ${reason ? "FAIL" : "pass"} | ${id} | ${reason} |`), "");
}
report(retrieval);
lines.push("## Answer quality", "");
if (!judgments) {
  lines.push("Pending separate review. See smoke/README.md.");
} else {
  report((q, a) => {
    const review = judgments.get(q.id);
    if (typeof a?.answer !== "string" || !a.answer.trim()) return "missing answer";
    if (!isDeepStrictEqual(review?.response, a) || typeof review.reason !== "string" || !review.reason.trim())
      return "missing or stale review";
    return review.pass === true ? "" : "reviewer flagged answer";
  });
}
console.log(lines.join("\n"));
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join("\n") + "\n");
if (failed) process.exitCode = 1;
