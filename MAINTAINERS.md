# AgentMesh maintainers

## Current maintainer

| Maintainer | GitHub | Responsibilities |
| --- | --- | --- |
| Gurcan Karagoz | [@gurcankrgg](https://github.com/gurcankrgg) | Architecture, issue triage, pull-request review, releases, dependency maintenance, security coordination, Stellar integration, deployment, and documentation |

AgentMesh currently has one maintainer. This is a known continuity risk, not a
claim of a larger team. Contributions that make verification, release, and
incident procedures reproducible reduce that dependency.

## Decision process

- Bug fixes, tests, and documentation corrections can be accepted through a
  focused pull request with passing CI.
- Changes to authorization, model-output handling, payment construction,
  signing keys, network selection, or audit semantics require an issue and an
  explicit trust-boundary analysis before implementation.
- Mainnet support, real-value defaults, or custody features require a separate
  security review and are outside the current Testnet release scope.
- The maintainer may reject changes that make public claims stronger than the
  evidence available in the repository or on Stellar Testnet.

## Review and release policy

Every release must:

1. Pass the application and AXL CI jobs.
2. Pass `pnpm audit --prod` with no known production advisories.
3. Document user-visible changes and unresolved limitations.
4. Use a signed or GitHub-generated tag from the reviewed `main` commit.
5. Remain a prerelease until the project has an independent security review
   and a repeatable external Testnet pilot.

Dependency pull requests are reviewed for compatibility and are not merged
solely because they were opened automatically.

## Security ownership

Private reports are coordinated by the primary maintainer through GitHub
Security Advisories. See [SECURITY.md](SECURITY.md). No response-time guarantee
or bounty is currently offered.

## Third-party scope

The source snapshot under `axl/source` is maintained upstream by Gensyn. Local
changes to that snapshot should be minimized and provenance-reviewed. AgentMesh
maintainers do not claim authorship or licensing authority over it.
