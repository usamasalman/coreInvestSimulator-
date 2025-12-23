## Summary

This PR implements ETF support as instruments (outputs) in the recommendation pipeline. Key changes:
- Treat ETFs as candidate instruments in the matching engine (not a selectable sector).
- Add ETF scoring (diversification, volatility reduction) and logging for auditability.
- Update UI to label ETFs and display short rationale text.
- Add unit & integration tests and CI workflow to run tests.

## Files changed
(See full diff)

## Acceptance criteria
- [ ] UI: No ETF option in sector selector; ETFs appear in results with `ETF` label and approved explanation.
- [ ] Engine: ETFs considered in candidate pool and scoreBreakdown recorded for each selection.
- [ ] Tests: Unit tests and UI tests cover ETF behavior.
- [ ] Compliance: Approved UI copy included and audit logs record ETF selections.

## Notes for reviewers
- See `docs/ETF-Guidance.md` for approved phrasing and audit requirements.
- Run tests: `npm ci && npm test`

## Rollout plan
- Merge to `main` after sign-off from Product and Compliance.
- Monitor audit logs and key metrics for the first week.

## Contacts
- Product: @product-owner
- Compliance: @compliance-team
- Engineering: @dev-team
