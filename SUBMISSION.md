# Portal submission - Agent Card Conformance Console

## Category

Developer -> Projects

## Title

Agent Card Conformance Console

## Description (under 1,000 characters)

Agent Card Conformance Console is a complete GenLayer application for agent
registry admission. Publishers register an A2A-style agent card, a registry
policy, a required capability mask, and an authentication policy; anyone can
run a validator-backed assessment. The contract fetches both official sources,
uses consensus on a constrained evidence record, and records a deterministic
APPROVED, CONDITIONAL, BLOCKED, or REVIEW_REQUIRED decision. The console
handles the full transaction lifecycle: wallet signing, submitted hash,
finalization, execution result checks, and a fresh read. It shows the
capability mask, missing capabilities, auth scheme, transport security, source
consistency, and round. The interface also offers public read-only inspection,
Explorer links, responsive layouts, and a live sample. The submitted repository
is self-contained: it includes the Intelligent Contract source, its 19
direct-mode tests and examples, frontend tests, documentation, and GitHub Pages
deployment.

## Links

- Website: https://fan-yu0.github.io/genlayer-agent-card-console/
- Repository: https://github.com/fan-yu0/genlayer-agent-card-console
- Contract: https://explorer-studio.genlayer.com/address/0xF6313760bfb797CB05c5879Ebb6076054B938a3a
- Contract source: https://github.com/fan-yu0/genlayer-agent-card-console/blob/master/contracts/agent_card_gate.py
- Contract tests: https://github.com/fan-yu0/genlayer-agent-card-console/tree/master/tests/direct

## Live sample

- agent_id: triage-agent
- decision: APPROVED (decision = 1)
- capability_mask: 15 (required 13)
- auth_scheme: oauth2
- transport_secure: true
- source_consistency: consistent
- round: 1
