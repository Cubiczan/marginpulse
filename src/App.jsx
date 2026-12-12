import { useEffect, useMemo, useRef, useState } from 'react'
import './App.css'

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const todayLabel = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric' })
const pnl = monthNames.map((month, i) => ({
  month,
  revenue: [2.18, 2.34, 2.46, 2.51, 2.63, 2.72, 2.88, 2.77, 2.94, 3.08, 3.21, 3.36][i] * 1000000,
  margin: [31, 32, 30, 29, 33, 34, 32, 30, 35, 36, 34, 37][i],
}))

const vendorSeed = [
  ['Atlas Industrial Supply','INV-10482','Materials','2024-01-08',18420,72,62,'Open'],
  ['Atlas Industrial Supply','INV-10482','Materials','2024-02-08',18420,72,62,'Open'],
  ['ForgeLine Metals','FL-7721','Materials','2024-02-14',29880,118,101,'Review'],
  ['ForgeLine Metals','FL-7810','Materials','2024-03-11',33240,134,101,'Open'],
  ['Northstar Freight','NS-33091','Logistics','2024-03-18',8420,1,1,'Approved'],
  ['Northstar Freight','NS-33144','Logistics','2024-04-04',11980,1,1,'Open'],
  ['Vertex Field Services','VX-2208','Contractors','2024-04-09',42600,12,12,'Approved'],
  ['Vertex Field Services','VX-2291','Contractors','2024-05-03',48750,12,12,'Open'],
  ['Kinetic Safety Co.','KS-9104','Safety','2024-05-21',6380,46,43,'Approved'],
  ['Kinetic Safety Co.','KS-9220','Safety','2024-06-07',7140,51,43,'Review'],
  ['Pioneer Rentals','PR-4412','Equipment','2024-06-12',15300,18,18,'Approved'],
  ['Pioneer Rentals','PR-4517','Equipment','2024-07-13',17250,20,18,'Open'],
  ['BlueArc Energy','BA-7720','Utilities','2024-07-18',9680,1,1,'Approved'],
  ['BlueArc Energy','BA-7813','Utilities','2024-08-22',10420,1,1,'Approved'],
  ['Titan Calibration','TC-1008','Services','2024-08-29',4320,4,4,'Open'],
  ['Titan Calibration','TC-1092','Services','2024-09-19',4960,4,4,'Review'],
  ['Harbor Industrial','HI-6340','Materials','2024-09-24',22100,88,83,'Approved'],
  ['Harbor Industrial','HI-6418','Materials','2024-10-15',24750,94,83,'Open'],
  ['Signal Fire Systems','SF-2081','Safety','2024-10-21',5860,34,34,'Approved'],
  ['Signal Fire Systems','SF-2190','Safety','2024-11-02',6120,35,34,'Approved'],
  ['Meridian Waste','MW-4401','Facilities','2024-11-06',3740,1,1,'Open'],
  ['Meridian Waste','MW-4498','Facilities','2024-12-02',4580,1,1,'Approved'],
  ['Redwood Crane','RC-0092','Equipment','2024-12-05',18800,2,2,'Review'],
  ['Redwood Crane','RC-0131','Equipment','2024-12-18',21150,2,2,'Open'],
  ['Westline Telecom','WT-5518','Technology','2024-12-20',2960,1,1,'Approved'],
].map(([vendor, invoice, category, date, amount, unitPrice, baseline, status], id) => ({ id: id + 1, vendor, invoice, category, date, amount, unitPrice, baseline, status }))

const nav = [
  { id: 'overview', label: 'Overview', detail: 'Margin radar', icon: '◈' },
  { id: 'runway', label: 'Stress tester', detail: 'Cash runway', icon: '⌁' },
  { id: 'vendors', label: 'Invoice audit', detail: '25 records', icon: '▦' },
  { id: 'brief', label: 'Board brief', detail: 'Executive memo', icon: '✦' },
]

const money = (n) => n >= 1000000 ? `$${(n / 1000000).toFixed(2)}m` : `$${Math.round(n / 1000)}k`
const pct = (n) => `${n.toFixed(1)}%`

function Sparkline({ values, color = '#8ce3c1' }) {
  const max = Math.max(...values), min = Math.min(...values)
  const points = values.map((v, i) => `${(i / (values.length - 1)) * 100},${92 - ((v - min) / (max - min || 1)) * 76}`).join(' ')
  return <svg className="sparkline" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={points} fill="none" stroke={color} strokeWidth="3" vectorEffect="non-scaling-stroke" /></svg>
}

function BarChart() {
  const maxRevenue = Math.max(...pnl.map(x => x.revenue))
  return <div className="bar-chart" aria-label="Monthly revenue and gross margin chart" role="img">
    <div className="chart-y"><span>$3.5m</span><span>$2.5m</span><span>$1.5m</span></div>
    <div className="bars">{pnl.map((item) => <div className="bar-group" key={item.month}>
      <div className="bar-wrap"><div className="bar revenue" style={{ height: `${(item.revenue / maxRevenue) * 100}%` }} title={`${item.month} revenue ${money(item.revenue)}`} /><div className="bar margin" style={{ height: `${item.margin * 2.05}%` }} title={`${item.month} gross margin ${item.margin}%`} /></div>
      <span>{item.month}</span>
    </div>)}</div>
    <div className="chart-legend"><span><i className="dot cyan" /> Revenue</span><span><i className="dot mint" /> Gross margin</span></div>
  </div>
}

function App() {
  const [view, setView] = useState('overview')
  const [invoices, setInvoices] = useState(vendorSeed)
  const [scenario, setScenario] = useState({ revenueShock: 0, inflation: 4, dso: 45, dpo: 38, headcount: 0 })
  const [saved, setSaved] = useState(() => { try { return JSON.parse(localStorage.getItem('marginpulse-scenarios') || '[]') } catch { return [] } })
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [sort, setSort] = useState('date')
  const [sortAsc, setSortAsc] = useState(false)
  const [notice, setNotice] = useState('')
  const fileRef = useRef(null)

  useEffect(() => { localStorage.setItem('marginpulse-scenarios', JSON.stringify(saved)) }, [saved])
  useEffect(() => { if (notice) { const t = setTimeout(() => setNotice(''), 2600); return () => clearTimeout(t) } }, [notice])

  const anomalies = useMemo(() => invoices.map(inv => ({ ...inv, flags: [
    invoices.filter(x => x.invoice === inv.invoice).length > 1 ? 'Duplicate invoice' : null,
    inv.unitPrice > inv.baseline * 1.15 ? 'Unit price spike' : null,
    new Date(inv.date).getDate() > 20 ? 'Late-fee risk' : null,
  ].filter(Boolean) })), [invoices])
  const flagged = anomalies.filter(x => x.flags.length)
  const runway = Math.max(4.2, 15.8 - scenario.revenueShock * 0.055 - scenario.inflation * 0.22 - Math.max(0, scenario.dso - 45) * 0.045 + Math.max(0, scenario.dpo - 38) * 0.035 - scenario.headcount * 0.1)
  const netCash = 1.84 - scenario.revenueShock * 0.018 - scenario.inflation * 0.024 - scenario.headcount * 0.075
  const filteredInvoices = anomalies.filter(inv => (filter === 'All' || (filter === 'Flagged' ? inv.flags.length : inv.status === filter)) && `${inv.vendor} ${inv.invoice} ${inv.category}`.toLowerCase().includes(search.toLowerCase())).sort((a, b) => { const av = a[sort], bv = b[sort]; return (av > bv ? 1 : -1) * (sortAsc ? 1 : -1) })
  const activeScenario = `Revenue shock ${scenario.revenueShock}%, supplier inflation ${scenario.inflation}%, DSO ${scenario.dso} days, DPO ${scenario.dpo} days, headcount ${scenario.headcount >= 0 ? '+' : ''}${scenario.headcount}`
  const brief = `# MarginPulse board brief\n\n## Executive readout\nIndustrial services operating model remains resilient at **${runway.toFixed(1)} months of runway** with modeled net cash of **${money(netCash * 1000000)}**.\n\n## Active scenario\n${activeScenario}.\n\n## Margin leakage radar\n${flagged.slice(0, 5).map(x => `- **${x.vendor} / ${x.invoice}** — ${x.flags.join(', ')} (${money(x.amount)})`).join('\n')}\n\n## Decisions requested\n1. Approve a vendor re-bid for recurring material and equipment inflation.\n2. Clear duplicate invoice controls before the next close.\n3. Hold discretionary headcount until DSO returns below 45 days.`

  const updateScenario = (key, value) => setScenario(s => ({ ...s, [key]: Number(value) }))
  const saveScenario = () => { setSaved(s => [{ id: Date.now(), name: `Scenario ${s.length + 1}`, created: new Date().toLocaleDateString(), runway, ...scenario }, ...s].slice(0, 5)); setNotice('Scenario saved to this browser') }
  const copyBrief = async () => { try { await navigator.clipboard.writeText(brief); setNotice('Board brief copied as Markdown') } catch { setNotice('Select the memo text to copy') } }
  const toggleSort = (key) => { if (sort === key) setSortAsc(v => !v); else { setSort(key); setSortAsc(false) } }
  const updateStatus = (id, status) => setInvoices(rows => rows.map(row => row.id === id ? { ...row, status } : row))
  const exportCsv = () => { const csv = ['Vendor,Invoice,Category,Date,Amount,Unit Price,Baseline,Status,Flags', ...anomalies.map(x => [x.vendor, x.invoice, x.category, x.date, x.amount, x.unitPrice, x.baseline, x.status, x.flags.join('|')].join(','))].join('\n'); const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); const a = document.createElement('a'); a.href = url; a.download = 'marginpulse-invoice-audit.csv'; a.click(); URL.revokeObjectURL(url); setNotice('Audit CSV exported') }
  const onFile = (e) => { const file = e.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { const lines = String(reader.result).split(/\r?\n/).map(line => line.trim()).filter(Boolean); const rows = lines.slice(1).map((line, i) => { const [vendor, invoice, category, date, amount, unitPrice, baseline, status] = line.split(',').map(value => value?.trim()); return { id: Date.now() + i, vendor, invoice, category, date, amount: Number(amount), unitPrice: Number(unitPrice), baseline: Number(baseline || unitPrice), status: status || 'Open' } }).filter(x => x.vendor && x.invoice && x.date && Number.isFinite(x.amount) && Number.isFinite(x.unitPrice)); if (rows.length) { setInvoices(rows); setNotice(`${rows.length} invoice records loaded`); setView('vendors') } else setNotice('CSV needs vendor, invoice, date, amount, and unit price columns') }; reader.readAsText(file) }

  return <div className="app-shell">
    <aside className="sidebar">
      <div className="brand"><div className="brand-mark">M<span>↗</span></div><div><strong>MarginPulse</strong><small>Finance intelligence</small></div></div>
      <div className="workspace"><span className="status-dot" /> <div><small>WORKSPACE</small><b>Northstar Industrial</b></div><span className="chevron">⌄</span></div>
      <nav aria-label="Primary navigation">{nav.map(item => <button key={item.id} className={`nav-item ${view === item.id ? 'active' : ''}`} onClick={() => setView(item.id)} data-cipher-preview-probe={`nav-${item.id}`}><span className="nav-icon">{item.icon}</span><span><b>{item.label}</b><small>{item.detail}</small></span>{item.id === 'vendors' && <em>{flagged.length}</em>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="data-health"><span className="pulse" /><div><b>Data synced</b><small>Last refresh · just now</small></div></div><button className="help-btn">? <span>Command guide</span><kbd>⌘K</kbd></button></div>
    </aside>
    <main className="main-content">
      <header className="topbar"><div className="breadcrumb"><span>Workspace</span><b>/</b><strong>{nav.find(x => x.id === view)?.label}</strong></div><div className="top-actions"><button className="icon-btn" aria-label="Notifications">♧<i /></button><button className="avatar">AM</button></div></header>
      <div className="page-wrap">
         {view === 'overview' && <section className="view" aria-labelledby="overview-title"><div className="section-heading"><div><span className="eyebrow">{todayLabel.toUpperCase()} · CLOSE READINESS 92%</span><h1 id="overview-title">Good morning, Alex <span>✦</span></h1><p>Your margin radar found <strong>{flagged.length} signals</strong> worth a closer look.</p></div><button className="ghost-btn" onClick={() => setNotice('Data refreshed just now')}>↻ Refresh data</button></div>
          <div className="kpi-grid"><div className="kpi-card feature"><div className="card-top"><span>Revenue · trailing 12 mo</span><span className="trend up">↗ 8.4%</span></div><strong>$32.1m</strong><div className="spark-holder"><Sparkline values={pnl.map(x => x.revenue)} /><small>vs. prior period</small></div></div><div className="kpi-card"><div className="card-top"><span>Gross margin</span><span className="trend up">↗ 2.1 pts</span></div><strong>33.2%</strong><div className="mini-stat"><span>Target</span><b>35.0%</b></div></div><div className="kpi-card"><div className="card-top"><span>Cash on hand</span><span className="trend neutral">Stable</span></div><strong>$1.84m</strong><div className="mini-stat"><span>Runway</span><b>{runway.toFixed(1)} months</b></div></div><div className="kpi-card warning"><div className="card-top"><span>At-risk spend</span><span className="trend down">↗ 14.8%</span></div><strong>$184k</strong><div className="mini-stat"><span>Across</span><b>{flagged.length} flagged invoices</b></div></div></div>
          <div className="content-grid"><div className="panel chart-panel"><div className="panel-heading"><div><span className="eyebrow">PERFORMANCE</span><h2>Revenue & margin trajectory</h2></div><button className="select-btn">Last 12 months⌄</button></div><BarChart /></div><div className="panel radar-panel"><div className="panel-heading"><div><span className="eyebrow">MARGIN LEAKAGE RADAR</span><h2>Signals to review</h2></div><button className="text-btn" onClick={() => setView('vendors')}>View all ↗</button></div><div className="signal-list">{flagged.slice(0, 4).map((item, i) => <button className="signal" key={item.id} onClick={() => setView('vendors')}><span className={`signal-icon ${i % 2 ? 'amber' : 'red'}`}>{i % 2 ? '↗' : '!'}</span><span><b>{item.flags[0]}</b><small>{item.vendor} · {item.invoice}</small></span><strong>{money(item.amount)}</strong></button>)}</div></div></div>
          <div className="bottom-callout"><span className="callout-icon">✦</span><div><b>Margin opportunity detected</b><p>Supplier inflation is running 6.2% above plan in Materials. Stress-test the impact before your next procurement review.</p></div><button onClick={() => setView('runway')}>Run stress test <span>→</span></button></div>
        </section>}
        {view === 'runway' && <section className="view" aria-labelledby="runway-title"><div className="section-heading"><div><span className="eyebrow">SCENARIO LAB · LIVE MODEL</span><h1 id="runway-title">Stress-test your runway <span>⌁</span></h1><p>See how operating decisions move liquidity over the next 12 months.</p></div><button className="primary-btn" onClick={saveScenario} data-cipher-preview-probe="save-scenario">＋ Save scenario</button></div><div className="runway-layout"><div className="panel controls-panel"><div className="panel-heading"><div><span className="eyebrow">ASSUMPTIONS</span><h2>Move the levers</h2></div><span className="live-pill"><i /> Live</span></div>{[['revenueShock','Revenue shock','Downside to base plan','%',0,30],['inflation','Supplier inflation','Materials & services','%',0,20],['dso','Days sales outstanding','Cash collection speed','days',30,75],['dpo','Days payable outstanding','Supplier payment terms','days',20,70],['headcount','Headcount change','Planned net additions','people',-5,12]].map(([key, label, hint, unit, min, max]) => <label className="slider-row" key={key}><div><span>{label}</span><small>{hint}</small></div><output>{scenario[key] > 0 && key === 'headcount' ? '+' : ''}{scenario[key]}{unit}</output><input type="range" min={min} max={max} value={scenario[key]} onChange={e => updateScenario(key, e.target.value)} aria-label={label} /></label>)}<div className="scenario-actions"><button className="ghost-btn" onClick={() => setScenario({ revenueShock: 0, inflation: 4, dso: 45, dpo: 38, headcount: 0 })}>Reset base case</button><span>Changes save locally</span></div></div><div className="panel runway-panel"><div className="panel-heading"><div><span className="eyebrow">LIQUIDITY OUTLOOK</span><h2>{runway.toFixed(1)} months of runway</h2></div><span className="scenario-tag">Active scenario</span></div><div className="runway-number">{runway.toFixed(1)} <small>months</small></div><div className="runway-track"><div style={{ width: `${Math.min(100, runway / 18 * 100)}%` }} /><span className="marker" style={{ left: `${(12 / 18) * 100}%` }}>12 mo target</span></div><div className="runway-metrics"><div><small>Net cash</small><b>{money(netCash * 1000000)}</b><span className={netCash > 1.4 ? 'good' : 'bad'}>{netCash > 1.4 ? 'Healthy buffer' : 'Needs action'}</span></div><div><small>Monthly burn</small><b>$126k</b><span>+{scenario.inflation.toFixed(1)}% modeled</span></div><div><small>Cash conversion</small><b>{Math.max(18, 61 - (scenario.dso - scenario.dpo))} days</b><span>DSO less DPO</span></div></div><div className="chart-lines"><Sparkline values={[15.8, 15.4, 14.8, 14.2, 13.7, 12.9, 12.2, 11.8, 11.1, 10.4, 9.8, runway]} color="#56c8ed" /><div className="chart-line-labels"><span>Now</span><span>Month 12</span></div></div></div></div><div className="panel saved-panel"><div className="panel-heading"><div><span className="eyebrow">SCENARIO HISTORY</span><h2>Saved comparisons</h2></div></div>{saved.length ? <div className="saved-list">{saved.map(item => <button key={item.id} onClick={() => { setScenario(item); setNotice(`${item.name} loaded`) }}><span><b>{item.name}</b><small>{item.created} · {item.revenueShock}% shock · {item.inflation}% inflation</small></span><strong>{item.runway.toFixed(1)} mo</strong></button>)}</div> : <div className="empty-state">No saved scenarios yet. Move a lever and save a comparison.</div>}</div></section>}
        {view === 'vendors' && <section className="view" aria-labelledby="vendors-title"><div className="section-heading"><div><span className="eyebrow">CONTROL TOWER · {invoices.length} RECORDS</span><h1 id="vendors-title">Vendor & invoice audit <span>▦</span></h1><p>Find leakage before it becomes a close adjustment.</p></div><div className="heading-actions"><input ref={fileRef} type="file" accept=".csv" onChange={onFile} hidden /><button className="ghost-btn" onClick={() => fileRef.current?.click()} data-cipher-preview-probe="upload-csv">↑ Upload CSV</button><button className="primary-btn" onClick={exportCsv} data-cipher-preview-probe="export-csv">↓ Export audit</button></div></div><div className="panel audit-panel"><div className="audit-toolbar"><label className="search"><span>⌕</span><input placeholder="Search vendors, invoices..." value={search} onChange={e => setSearch(e.target.value)} /></label><div className="filter-tabs">{['All', 'Flagged', 'Open', 'Review', 'Approved'].map(x => <button className={filter === x ? 'selected' : ''} key={x} onClick={() => setFilter(x)}>{x}{x === 'Flagged' && <em>{flagged.length}</em>}</button>)}</div></div><div className="table-wrap"><table><thead><tr><th onClick={() => toggleSort('vendor')}>Vendor ↕</th><th onClick={() => toggleSort('invoice')}>Invoice ↕</th><th>Category</th><th onClick={() => toggleSort('date')}>Date ↕</th><th onClick={() => toggleSort('amount')}>Amount ↕</th><th>Risk signals</th><th>Status</th></tr></thead><tbody>{filteredInvoices.map(item => <tr key={item.id}><td><b>{item.vendor}</b></td><td><code>{item.invoice}</code></td><td><span className="category">{item.category}</span></td><td>{item.date}</td><td className="amount">{money(item.amount)}</td><td><div className="flags">{item.flags.map(flag => <span key={flag} className="flag">{flag}</span>)}{!item.flags.length && <span className="clear">Clear</span>}</div></td><td><select className={`status status-${item.status.toLowerCase()}`} value={item.status} onChange={e => updateStatus(item.id, e.target.value)} aria-label={`Status for ${item.invoice}`}><option>Open</option><option>Review</option><option>Approved</option></select></td></tr>)}</tbody></table>{!filteredInvoices.length && <div className="empty-state">No invoices match this view.</div>}</div><div className="table-foot"><span>Showing {filteredInvoices.length} of {invoices.length} records</span><span><i className="dot red" /> {flagged.length} need attention</span></div></div></section>}
        {view === 'brief' && <section className="view" aria-labelledby="brief-title"><div className="section-heading"><div><span className="eyebrow">BOARD PACK · GENERATED FROM LIVE WORKSPACE</span><h1 id="brief-title">Your board brief <span>✦</span></h1><p>A concise narrative from the active scenario and your margin radar.</p></div><button className="primary-btn" onClick={copyBrief} data-cipher-preview-probe="copy-brief">▣ Copy Markdown</button></div><div className="brief-layout"><div className="panel brief-editor"><div className="editor-bar"><span><i className="dot mint" /> Markdown preview</span><span>Auto-generated · {new Date().toLocaleDateString()}</span></div><pre>{brief}</pre></div><div className="panel brief-side"><span className="eyebrow">BRIEF CONTEXT</span><h2>What changed</h2><div className="context-item"><span className="context-icon cyan">⌁</span><div><b>Active runway</b><small>{runway.toFixed(1)} months under current assumptions</small></div></div><div className="context-item"><span className="context-icon amber">!</span><div><b>{flagged.length} leakage signals</b><small>{money(flagged.reduce((sum, x) => sum + x.amount, 0))} of spend in review</small></div></div><div className="context-item"><span className="context-icon mint">↗</span><div><b>Close readiness</b><small>92% of control checks complete</small></div></div><div className="brief-tip"><b>Tip</b><p>Copy this memo into your board pack, then link the audit export as supporting detail.</p></div></div></div></section>}
      </div>
     </main>{notice && <div className="toast" role="status" aria-live="polite">✓ {notice}</div>}
  </div>
}

export default App
