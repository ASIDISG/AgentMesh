# Third-party notices

AgentMesh integrates third-party packages through `package.json` and `go.mod`.
Their respective licenses remain with their copyright holders.

The repository's root MIT License applies to original AgentMesh code. It does
not apply to the third-party source under `axl/source`, and the AgentMesh
maintainer does not grant rights to that directory.

## Gensyn AXL source snapshot

The `axl/source` directory is a source snapshot of
[`gensyn-ai/axl`](https://github.com/gensyn-ai/axl), used for the optional local
encrypted agent-to-agent transport demo. Its Go module declares:

```text
github.com/gensyn-ai/axl
```

As checked on December 13, 2026, neither the local snapshot nor the upstream
repository exposed a machine-detectable license file. This notice records
provenance and does not grant rights to that third-party code. Before
redistributing AXL source or binaries, verify the current upstream terms with
its maintainers.

AgentMesh-specific code and AXL code should not be presented as having the same
authorship or licensing status. A future release should either reference AXL as
an external dependency at a pinned revision or include the license and notices
provided by its upstream maintainers.
