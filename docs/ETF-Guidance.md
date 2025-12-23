# ETF Guidance for Core Invest (Compliance-Ready)

## One-line rule
**Sectors are inputs. ETFs are outputs.**

## High-level summary
- **User inputs**: risk tolerance, time horizon, ROI range, sector preferences (Tadawul sectors). No ETF selector in inputs.
- **Matching engine**: ETFs are candidate instruments that compete with stocks when they improve diversification, reduce volatility, or provide better coverage.
- **Results**: ETFs appear with a clear `ETF` label and short, approved explanation text.

## Approved UI phrases (use exactly where possible)
- **Header:** "Illustrative exposure"
- **One-liner (results):** "ETFs are used as instruments to efficiently achieve your target sector exposure while improving diversification and reducing volatility."
- **Tooltip (why an ETF was chosen):** "Selected to improve diversification or to provide broad sector exposure with lower volatility. This is an illustrative allocation and not investment advice."
- **Report disclaimer snippet:** "This allocation illustrates exposure using both individual stocks and ETFs to match your inputs. It is educational and not a solicitation."

## Audit & Logging
- Every ETF included in a recommended list must be logged with:
  - timestamp, instrument name, instrumentReason, scoreBreakdown, and a snapshot of user inputs (riskTolerance, investment, preferredSectors).
- Keep logs immutable and accessible to compliance for review (localStorage used in demo; in prod, send to secure audit service).

## Developer notes
- **Filtering:** sector filters should not block ETFs. Allow ETFs through even if ETF.sector is not among `preferredSectors`.
- **Scoring:** prefer ETF if net score > equivalent stock mix by a margin; include diversification and volatilityReduction terms.
- **UI:** show `instrumentType` tag (ETF) and `instrumentReason` short text in both recommendations list and generated reports.

## Compliance checklist (for reviews)
- [ ] Confirm approved phrasing is used verbatim in UI and reports.
- [ ] Confirm audit logs contain required fields and are surfaced to compliance.
- [ ] Confirm disclaimers are visible and non-advisory wording is used.
