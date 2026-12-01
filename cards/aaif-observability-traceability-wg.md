---
name: AAIF Observability and Traceability WG
type: working-group
website: https://github.com/aaif/wg-observability-and-traceability
part_of: "[[aaif]]"
status: Nine-task Agent Behavior Trace Model plan; provenance initiative lead named 2026-09-02; proposal joining OTel GenAI telemetry to signed action and evidence records merged as a working document 2026-11-25, still marked not adopted; trace model proposal well received at the OTel GenAI SIG 2026-11-11
contribute: "[GitHub issues](https://github.com/aaif/wg-observability-and-traceability/issues)"
discussion: "[Discord channel](https://discord.com/channels/1461090924791595243/1464020789350240266), [mailing list](https://lists.aaif.io/g/wg-observability-traceability)"
meetings: "[meeting schedule](https://github.com/aaif/wg-observability-and-traceability#meetings), [working group calendar](https://aaif.io/working-groups/calendar)"
tags: [type/working-group, layer/provenance, layer/attribution]
updated: 2026-12-01
---
Working group on agent-level observability, above the OpenTelemetry GenAI telemetry conventions.

## Topics
- **Evidence records**: tamper-evident records of agent behavior ([Evidence Record Spec proposal](https://github.com/aaif/wg-observability-and-traceability/issues/37)).
- **Responsibility chains**: attributing which agent or human initiated, delegated or approved an action.
- **Liaisons**: the [liaison roster](https://github.com/aaif/wg-observability-and-traceability/blob/main/LIAISONS.md) has no content-side member.

## Related
- The conventions it builds above, and what they leave out: [[otel-mcp]].

## Compare
- [[content-telemetry]] reports what happens to content after a tool call. Nothing connects it to this group (searched 2026-11-15).

## History
- 2026-11-25: [PR 67](https://github.com/aaif/wg-observability-and-traceability/pull/67) merged as a working document, still marked "Proposal, not adopted". At the meeting, Google and Harbor presented ATIF V2, a trajectory format with lineage support, and a member suggested OTel traces as its wire format and ATIF V2 as its storage format ([minutes](https://github.com/aaif/wg-observability-and-traceability/blob/main/meeting-minutes/2026-11-25.md)).
- 2026-11-11: Minutes record a positive reception of the Agent Behavior Trace Model proposal at the OTel GenAI SIG.
- 2026-11-04: Liaison roster published.
- 2026-10-28: [PR 67](https://github.com/aaif/wg-observability-and-traceability/pull/67) proposes joining OTel GenAI telemetry to signed action and evidence records. The meeting set an action to draft a cross-domain tracing and provenance proposal for OTel.
- 2026-09-02: Provenance initiative lead named.
