# Prompt Wizard preflight

Completed before source generation. The original request is the acceptance authority; the enhancement only adds clarity and cannot remove source requirements.

Model: claude-sonnet-4-6

## Original request (verbatim)

Build a polished, multi-view financial analytics web app called MarginPulse for founders and finance ops teams. No login wall—open straight into the interactive workbench with realistic preloaded sample data (an industrial services company with 12 months of P&L and 25 vendor invoices) plus CSV upload. Include 4 views in a clean dark/slate executive sidebar: (1) Overview & Margin Leakage Radar with KPI cards, monthly revenue vs. gross margin chart, and top cost-creep alerts; (2) 12-Month Cash Runway Stress-Tester with live sliders for revenue shock, supplier inflation, DSO/DPO days, and headcount, plus save/compare scenarios in localStorage; (3) Vendor & Invoice Audit Table with search, filters, sorting, automatic anomaly flags (duplicate invoices, >15% unit-price spikes, late-fee risk), inline status triage, and CSV export; (4) Board Brief Generator that compiles the active scenario and flagged leaks into a copyable Markdown executive memo. Also include <script defer src="https://app.merryshipmas.com/u.js" data-project="marginpulse-53cbf3"></script> in index.html head.

## Additive Wizard enhancement

Key Requirements:
Preserve every explicit requirement from the source prompt. This is a new project built from scratch. Create all files and features needed. Every acceptance criterion below must be satisfied.
Goal:
Build MarginPulse, a polished single-file (index.html) multi-view financial analytics web app for founders and finance ops teams. No login. Opens directly into the interactive workbench.
Execute these tasks exactly:
1. In index.html head, include exactly: <script defer src="https://app.merryshipmas.com/u.js" data-project="marginpulse-53cbf3"></script>
2. Build a full-height dark executive layout: slate-900 page background, fixed left sidebar (240px) in slate-800 with the MarginPulse wordmark and four nav items (Overview, Runway Stress-Tester, Vendor Audit, Board Brief). Active state uses a cyan-500 left border and slate-700 background. Main content area scrolls independently.
3. Preload realistic sample data in a JS constants block: an industrial services company (Vantex Industrial LLC) with 12 months of P&L (revenue $280K-$410K range with seasonal dips, COGS, gross margin %, opex line items) and exactly 25 vendor invoices with fields: id, vendor, date, dueDate, amount, unitPrice, qty, category, status, flags.
4. VIEW 1 - Overview and Margin Leakage Radar: Four KPI cards (Trailing Revenue, Gross Margin %, Cash on Hand, Burn Rate) with delta badges. A Chart.js dual-axis line chart showing monthly revenue vs gross margin %. A cost-creep alerts panel listing top 3 anomalies with severity color coding (red/amber).
5. VIEW 2 - Cash Runway Stress-Tester: Four live range sliders (Revenue Shock -50% to +20%, Supplier Inflation 0-40%, DSO 15-90 days, DPO 15-60 days). Runway result updates in real time showing months of runway with a color-coded gauge (red under 6, amber 6-12, green over 12). Save Scenario button writes named scenario to localStorage. Saved scenarios panel renders all stored scenarios as comparison cards with a delete option.
6. VIEW 3 - Vendor and Invoice Audit Table: Search input filtering vendor name and invoice id. Filter dropdowns for category and status. Sortable column headers (date, amount, vendor). Anomaly auto-detection on load: flag duplicate invoice amounts within same vendor (within 5%), flag unit-price increases over 15% vs vendor 3-month average, flag invoices past due date as late-fee risk. Flags render as colored badge chips on each row. Inline status dropdown per row (Pending, Approved, Disputed, Paid) updates state. CSV export button downloads current filtered view.
7. VIEW 4 - Board Brief Generator: Compiles active runway scenario values, all flagged invoice anomalies, and KPI snapshot into a formatted Markdown executive memo. Displays in a monospace textarea. Copy to Clipboard button with confirmation toast. Memo sections: Executive Summary, Financial Snapshot, Risk Flags, Scenario Analysis, Recommended Actions.
8. Apply a cohesive design system via CSS custom properties: --bg-page: #0f172a, --bg-sidebar: #1e293b, --bg-card: #1e293b, --border: #334155, --accent: #06b6d4, --accent-green: #10b981, --accent-red: #ef4444, --accent-amber: #f59e0b, --text-primary: #f1f5f9, --text-muted: #94a3b8. Cards use border radius 8px, 1px solid var(--border), subtle box-shadow. Use Chart.js from CDN. No external CSS frameworks.
9. All four views are rendered by a single JS showView(id) function that toggles display. State is a single JS object mutated by controls. CSV upload input (accept=.csv) on the Vendor Audit view parses and merges rows into the invoices array and re-renders the table.

## Planned changes

1. **medium** [High priority] Build the full HTML/CSS/JS application with dark/slate sidebar nav housing four views, all wired to a shared state object initialized with realistic 12-month P&L data for an industrial services company and 25 vendor invoices.
2. **medium** [High priority] Implement each of the four views: Overview with KPI cards, revenue/margin Chart.js line chart, and cost-creep alerts; Cash Runway Stress-Tester with live range sliders updating runway projections and localStorage scenario save/compare; Vendor & Invoice Audit Table with search, column filters, sort, anomaly detection logic, inline status triage dropdowns, and CSV export; Board Brief Generator assembling active scenario + flagged leaks into copyable Markdown.
3. **high** [High priority] Inject the required tracking script tag with defer and correct data-project attribute into the index.html head section.
4. **low** [Medium priority] Apply a cohesive executive dark theme using CSS custom properties (slate-900 background, slate-700 sidebar, cyan/emerald accent palette), responsive layout, and polished typography with no external CSS frameworks.