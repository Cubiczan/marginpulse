# MarginPulse

Finance intelligence workbench for founders and finance-ops teams. Opens straight into the app (no login wall) with a preloaded industrial-services dataset: 12 months of P&L and 25 vendor invoices.

**Built with [Shelled AI](https://app.shelled.ai)** (workspace `shelled://9670c287`) for the Merry Shipmas hackathon (Open build + Shelled AI, project `marginpulse-53cbf3`). The original Shelled prompt and Prompt Wizard preflight are preserved in [PROMPT_WIZARD.md](./PROMPT_WIZARD.md) as proof of provenance.

## Features

1. **Overview & Margin Leakage Radar** - KPI cards (revenue, gross margin, cash, at-risk spend), monthly revenue vs. gross-margin chart, and top cost-creep alerts.
2. **12-Month Cash Runway Stress-Tester** - live sliders for revenue shock, supplier inflation, DSO, DPO and headcount; save and reload scenarios (localStorage).
3. **Vendor & Invoice Audit Table** - search, status filters, sortable columns, automatic anomaly flags (duplicate invoices, >15% unit-price spikes, late-fee risk), inline status triage, CSV upload and CSV export.
4. **Board Brief Generator** - compiles the active scenario and flagged leaks into a copyable Markdown executive memo.

## Run locally

```bash
npm install
npm run dev     # development
npm run build   # production build in dist/
```

## Post-export fixes

- `src/main.jsx` imported `../App.jsx`; corrected to `./App.jsx`.
- `index.html` entry script changed to the absolute `/src/main.jsx`.
- CSV export now quotes fields containing commas/quotes.
- Added `package.json`, `vite.config.js`, `.gitignore`.

The unmodified Shelled README is kept as SHELLED_ORIGINAL_README.md.
