# Smoke checks

Run `node build.mjs --public`, then `node smoke/find.mjs` with the Worker dependencies installed. This tests whether the recorded searches can find the expected cards. Run `node --test smoke/grade.test.mjs` for the scoring rules.

## Retrieval evidence

Use the [MCP workflow](../.github/workflows/mcp-smoke.md) to collect responses. For a local run give the answering agent only the question IDs and prompts, and the same tool and output instructions. Keep the answer key out of its prompt. A replay of saved responses is a regression check. Label it as such.

Run `node smoke/grade.mjs smoke-answers.json`. The hosted workflow saves the responses as the smoke-responses artifact. This first pass checks the structured card IDs and their update dates. A lookup needs at least half the expected cards, a comparison needs a listed pair, and an uncovered question needs an empty card list. The date question accepts any four different card and exact date combinations in the specified period from public History sections. A month alone cannot place an event in that window. Never use the date the card was edited as the event date.

A retrieval pass says the response identifies relevant records. It cannot show that the agent made a tool call or that its explanation is right. Quality stays pending until reviewed.

## Answer quality

Read each answer against the cited cards and the question. Check that the answer actually explains what happened, supports each claim, states relevant limits and credits the right effort. Reject bare IDs, contradictions and unsupported conclusions. Check the following cases in particular.

- For a date range, match each description to its cited History entry. Reject duplicate events described by multiple cards.
- For signing, identify the mechanism on each side and distinguish planned work from available support. Author metadata alone does not establish signing.
- For comparisons, distinguish an observation by the guide from evidence of collaboration. Give the search date where available.
- For an uncovered question, limit the conclusion to the guide's coverage.

Create a separate JSON array with one object per response. Each object has `id`, `response` (the original JSON object including its evidence), `pass` (a boolean) and `reason` (the reviewer's specific assessment). Run `node smoke/grade.mjs smoke-answers.json review.json`. The command reports both results and fails if either fails, a decision is missing, or a response changed after review. It records a reviewer's judgment. It does not judge prose automatically.

Report both results before calling a release checked. Keep the original responses and decisions with the run. For a fresh evaluation use a reviewer who did not write the answers.
