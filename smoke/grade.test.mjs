import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

test("retrieval, dated evidence and review are independent", t => {
  const root = mkdtempSync(join(tmpdir(), "guide-grade-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(join(root, "smoke"));
  mkdirSync(join(root, "cards"));
  copyFileSync(new URL("./grade.mjs", import.meta.url), join(root, "smoke/grade.mjs"));
  const write = (path, data) => writeFileSync(join(root, path), JSON.stringify(data));
  const questions = JSON.parse(readFileSync(new URL("./questions.json", import.meta.url), "utf8"));
  write("smoke/questions.json", questions.filter(q => ["skills-signing", "recent", "no-card"].includes(q.id)));
  const updated = "2026-12-31";
  const ids = ["agent-skills-signing", "ai-catalog", "skills-marketplace", "example"];
  for (const id of ids) {
    writeFileSync(join(root, "cards", id + ".md"),
      "---\nupdated: " + updated + "\n---\n## History\n- 2026-11-16: late\n- 2026-11-15: last\n- 2026-11-01: first\n- 2026-11: partial\n");
  }
  const cards = ids.map(id => ({ id, updated }));
  const signing = { id: "skills-signing", cards: cards.slice(0, 2), answer: "No connection." };
  const recent = { id: "recent", cards, answer: "Four events.",
    events: ids.map((card, i) => ({ card, date: i ? "2026-11-01" : "2026-11-15" })) };
  const none = { id: "no-card", cards: [], answer: "No match." };
  const rows = [signing, recent, none];
  const reviews = rows.map(response => ({ id: response.id, response, pass: true, reason: "Fixture" }));
  function run(data, review, expected = 1) {
    write("answers.json", data);
    const args = ["smoke/grade.mjs", "answers.json"];
    if (review) {
      write("review.json", review);
      args.push("review.json");
    }
    const env = { ...process.env };
    delete env.GITHUB_STEP_SUMMARY;
    const result = spawnSync(process.execPath, args, { cwd: root, env, encoding: "utf8" });
    assert.equal(result.status, expected, result.stdout + result.stderr);
    return result.stdout;
  }
  assert.match(run(rows, null, 0), /Pending separate review/);
  assert.match(run(rows, reviews, 0), /Answer quality\s+3 of 3 passed/);
  assert.match(run(rows, [{ ...reviews[0], pass: false }, ...reviews.slice(1)]), /reviewer flagged/);
  assert.match(run([{ ...signing, answer: "Changed" }, recent, none], reviews), /stale review/);
  assert.match(run([{ ...signing, cards: [], answer: ids.join(" ") }, recent, none]), /no expected pair/);
  assert.match(run([{ ...signing, cards: [cards[0], cards[2]] }, recent, none]), /no expected pair/);
  assert.match(run([signing, recent, { ...none, answer: " " }]), /incomplete response/);
  assert.match(run([signing, recent, { ...none, cards: [cards[0]] }]), /expected no cards/);
  assert.match(run([signing, { ...recent, cards: [{ id: ids[0] }] }, none]), /incorrect updated/);
  for (const date of ["2026-11", "2026-11-16", "2026-11-10"]) {
    const events = [{ ...recent.events[0], date }, ...recent.events.slice(1)];
    assert.match(run([signing, { ...recent, events }, none]), /invalid History date/);
  }
  const events = Array(4).fill(recent.events[0]);
  assert.match(run([signing, { ...recent, events }, none]), /duplicate card/);
  assert.match(run([signing, { ...recent, cards: cards.slice(1) }, none]), /missing citation/);
});
