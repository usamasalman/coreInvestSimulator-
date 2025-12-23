# ROI Buckets (product guidance)

Use the following ROI buckets in the profile input UI to set realistic user expectations and improve matching accuracy:

- Capital preservation: 0–5%
- Conservative growth: 5–10%
- Balanced growth: 10–15%
- Aggressive growth: 15–25%
- High growth / high risk: 25%+

Implementation notes:
- The UI should offer these buckets as single-select options (buttons or a dropdown), not a free-text percentage.
- For matching/filtering, use the lower bound of the selected bucket as the `desiredRoi` filter value (e.g., Conservative → 5%). This reduces impossible expectations while ensuring results meet the user's minimum acceptable return.
- Communicate the bucket meaning in tooltips and help text to set reasonable expectations.
