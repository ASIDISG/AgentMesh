## What changed

Describe the problem and the smallest change that solves it.

## Verification

- [ ] `pnpm check`
- [ ] `pnpm audit --prod`
- [ ] `go test ./...` from `axl/source` when transport code changes
- [ ] No real seeds, API keys, employee data, or Mainnet credentials were used

## Trust-boundary impact

Explain any change to agent authorization, model output handling, payment
construction, audit records, secret storage, or network assumptions. Write
`None` when the change does not cross a trust boundary.
