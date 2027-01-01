---
description: Answer the smoke questions through the Worker's MCP endpoint and check retrieval against smoke/questions.json. Answer quality is reviewed separately.
on:
  workflow_dispatch:
permissions:
  contents: read
engine: copilot
checkout: false
network:
  allowed:
    - defaults
    - content-provenance-field-guide.olahungerford.workers.dev
mcp-servers:
  field-guide:
    type: http
    url: https://content-provenance-field-guide.olahungerford.workers.dev/mcp
    allowed: [search_cards, get_card, list_updates, list_unconnected]
tools:
  github: false
  edit:
  bash: ["cat"]
safe-outputs:
  create-issue: false
  noop:
    report-as-issue: false
  report-failure-as-issue: false
timeout-minutes: 20
max-ai-credits: 500
steps:
  - name: Write the questions without their expected answers
    run: |
      curl -fsSL "https://raw.githubusercontent.com/${GITHUB_REPOSITORY}/${GITHUB_SHA}/smoke/questions.json" \
        | jq '[.[] | {id, question}]' > "$GITHUB_WORKSPACE/questions.json"
post-steps:
  - name: Check out the cards
    if: always()
    uses: actions/checkout@v7.0.1
    with:
      path: repo
      persist-credentials: false
  - name: Save responses for separate answer review
    if: always()
    uses: actions/upload-artifact@v7.0.2
    with:
      name: smoke-responses
      path: smoke-answers.json
      if-no-files-found: error
  - name: Check retrieval evidence
    if: always()
    run: node repo/smoke/grade.mjs "$GITHUB_WORKSPACE/smoke-answers.json"
---

# Answer the field guide's smoke questions through MCP

You are testing the field guide's MCP server, `field-guide`. Answer every question in `questions.json` in the workspace (read it with `cat questions.json`) using only the `field-guide` tools: `search_cards`, `get_card`, `list_updates` and `list_unconnected`. Do not answer from memory. If the tools do not support an answer, say so.

For each question:

1. Search for and read the cards that answer it. Use `list_updates` for questions about dates and `list_unconnected` for questions about who should talk or what is not connected.
2. Write a short answer that names the cards it relies on by their ids.
3. For every card you name, record its `updated` date exactly as `get_card` returns it in the card's frontmatter. Call `get_card` for each card you name.
4. For each comparison, put the guide's search or source-check date next to the pair in the answer text. Use the dates in `list_unconnected` or the cards' Compare sections. If the two sides have different dates, give both with their scope. If no date is given, say so. Never substitute a card's `updated` date. Describe what the guide found without inferring whether the people have spoken.
5. For each milestone, check the wording of the dated History entry and status. Say what actually happened on that date. If an announcement describes a future step, report the announcement and keep the step in the future unless a later entry confirms it started or finished. Distinguish proposals, work in progress and releases.
6. For the four-event question, also include an `events` array of four objects shaped like `{"card":"card-id","date":"YYYY-MM-DD"}`. Use History dates from list_updates. Omit month-only entries and avoid counting the same event on two cards. Include each cited card in `cards` with its own updated date.

When all questions are answered, use the edit tool to write `smoke-answers.json` in the workspace root. It must be a JSON array with one object per question, in this shape:

```json
[
  { "id": "opt-out", "answer": "…", "cards": [ { "id": "ietf-aipref", "updated": "2026-11-20" } ] }
]
```

Use the question ids from `questions.json`. For a question no card covers, give an answer saying so and an empty `cards` list. A later step checks retrieval evidence, so write valid JSON and nothing else in it. Then call `noop` with a one-line summary. Do not produce any other output.
