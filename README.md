# Agent Card Conformance Console

A complete GenLayer application for agent registry admission. A publisher
registers an A2A-style agent card, a registry policy, a required capability
mask, and whether authentication is mandatory; anyone can run a
validator-backed assessment. The contract fetches the two public sources,
extracts the declared capabilities, authentication scheme, and transport
security through consensus, and records a deterministic **APPROVED /
CONDITIONAL / BLOCKED / REVIEW REQUIRED** decision.

The submitted repository is self-contained: it includes the deployed Intelligent
Contract source at
[`contracts/agent_card_gate.py`](./contracts/agent_card_gate.py), the registry
examples, and the direct-mode contract tests under [`tests/direct`](./tests/direct),
alongside the React console.

## What it does

1. **Register** an agent with an agent card URL, registry policy URL, required
   capability set, and authentication policy.
2. **Assess** the agent. Validators independently fetch both sources and
   compare the decision-bearing fields; deterministic code then applies the
   registry policy.
3. **Inspect** the on-chain record: decision, capability mask, missing
   capabilities, authentication scheme, transport security, source
   consistency, and round.

## Decision logic

- Insecure transport -> **BLOCKED**
- Authentication required but absent -> **BLOCKED**
- Required capability missing -> **CONDITIONAL**
- Sources conflict or required facts are missing -> **REVIEW REQUIRED**
- Everything within policy -> **APPROVED**

## Live contract

- Contract: `0xF6313760bfb797CB05c5879Ebb6076054B938a3a`
- Explorer: https://explorer-studio.genlayer.com/address/0xF6313760bfb797CB05c5879Ebb6076054B938a3a
- Contract source: [`contracts/agent_card_gate.py`](./contracts/agent_card_gate.py)
- Contract tests: [`tests/direct`](./tests/direct)
- Network: GenLayer StudioNet (gasless)
- Live console: https://fan-yu0.github.io/genlayer-agent-card-console/

## Live sample

- agent_id: `triage-agent`
- decision: APPROVED (decision = 1)
- capability_mask: 15 (required 13)
- auth_scheme: `oauth2`
- transport_secure: true
- source_consistency: consistent
- round: 1

## Develop

```bash
npm install
npm run dev        # local dev server
npm run check      # lint + tests + production build
npm run deploy     # build + publish to GitHub Pages
```

## Stack

React + TypeScript + Vite + `genlayer-js`. Writes use standard
`eth_sendTransaction` after the app adds and switches the wallet to StudioNet,
so any EIP-1193 wallet works and no MetaMask Snaps plugin is required.
