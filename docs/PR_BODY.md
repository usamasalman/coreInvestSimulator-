# PR: ETF as instruments (not sectors)

## Summary
This PR implements ETF support as candidate instruments in the matching engine and removes ETFs as a selectable sector.

## Why
- Prevents UX confusion from treating ETFs as sectors
- Improves matching accuracy by letting ETFs compete with stocks
- Reduces regulatory risk by keeping inputs non-advisory and showing ETFs as illustrative exposures

## What changed
- Types: add `instrumentType` and `instrumentReason` to `StockRecommendation`
- Data: add ETF mock recommendations
- Engine: add `matching.ts` with ETF scoring and generateRecommendations
- UI: show `ETF` badges and `instrumentReason` text in recommendations and top pick
- Audit: add `audit.ts` to log ETF selections
- Tests: add unit tests and UI tests; add CI workflow
- Docs: `docs/ETF-Guidance.md`, `CONTRIBUTING.md`, `docs/CHANGELOG.md`

## Acceptance criteria
- [ ] No ETF option in sector selector
- [ ] ETFs appear in results with label + reason
- [ ] Audit logs include ETF selection records
- [ ] Tests pass in CI and locally

## Deployment
Merge after Product and Compliance sign-off. Monitor audit logs and support for the first release.
