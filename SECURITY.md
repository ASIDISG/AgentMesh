# Security policy

AgentMesh coordinates model output with a transaction-signing service. Treat
every change to authorization, parsing, payment construction, secrets, and
network selection as security-sensitive.

## Supported scope

Only the latest commit on `main` is maintained. AgentMesh is an experimental,
Stellar Testnet-only project. It is not audited, does not support Mainnet, and
must not be used with production funds.

## Report a vulnerability

Please use GitHub's private vulnerability reporting flow:

<https://github.com/gurcankrgg/AgentMesh/security/advisories/new>

Include:

- the affected commit and component;
- reproduction steps or a minimal proof of concept;
- the expected and observed behavior;
- likely impact, including whether a Testnet payment can be triggered; and
- suggested mitigations, if known.

Do not include live credentials, real secret seeds, or third-party personal
data. Do not open a public issue until a fix or disclosure plan is agreed.

## Security boundaries

- The executor seed is server-side and must remain Testnet-only.
- LLM responses are untrusted, even when syntactically valid JSON.
- A score is not an authorization proof; server policy remains authoritative.
- Payment destination and amount come from server configuration, not prompts.
- Audit digests prove payload consistency, not the truth of an agent's claims.
- The in-memory task store is not durable and clears on restart.
- The AXL transport and its provenance require independent review.

## Disclosure expectations

The maintainer will acknowledge a complete report when practicable, reproduce
the issue, and coordinate a fix before public disclosure. No bounty or response
time is currently guaranteed.
