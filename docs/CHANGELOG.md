# Changelog

## Unreleased

### Added
- ETF support as instruments in the matching engine (not a sector) — `docs/ETF-Guidance.md`
- ETF scoring functions, audit logging, and UI labels for ETFs
- Unit & UI tests covering ETF behavior
- CI workflow to run tests on push/PR
- CONTRIBUTING instructions for running tests on Windows environments

### Changed
- Recommendations UI now displays `instrumentType` badges and `instrumentReason` in results and reports
- Sector filtering allows ETFs to appear even when their sector isn't explicitly selected

### Notes
- Product & Compliance review required before merging to `main` (see `PULL_REQUEST_TEMPLATE.md`)
