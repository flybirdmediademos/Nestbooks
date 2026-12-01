import { api } from "../core/api.js";
import { esc, rupee, rupeeCompact, formatDate, today, addDays, skeletonCards, toast } from "../core/utils.js";

export async function renderDashboardScreen(container, ctx) {
  let range = "fy";
  let trendTab = "sales";
  let fromDate = "2026-04-01";
  let toDate = today();

  function setPreset(p) {
    range = p;
    const t = today();
    if (p === "month") {
      fromDate = `${t.slice(0, 7)}-01`;
      toDate = t;
    } else if (p === "30d") {
      fromDate = addDays(t, -30);
      toDate = t;
    } else {
      fromDate = "2026-04-01";
      toDate = t;
    }
    load();
  }

  async function load() {
    container.innerHTML = `
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>
      <div class="page-body">${skeletonCards(4)}</div>`;

    document.getElementById("dashBackBtn").onclick = () => ctx.back();
    try {
      const data = await api(`/api/dashboard?from=${encodeURIComponent(fromDate)}&to=${encodeURIComponent(toDate)}`);
      const k = data.kpis || {};
      const trend = data.trend || [];
      draw(data, k, trend);
    } catch (err) {
      toast(err.message);
    }
  }

  function buildTrendSvg(rows, key) {
    const vals = rows.map(r => Number(r[key] || 0));
    const max = Math.max(1, ...vals);
    const w = 320;
    const h = 130;
    const barW = Math.max(12, Math.floor((w - 24) / Math.max(1, rows.length)) - 6);
    const bars = rows.map((r, i) => {
      const x = 14 + i * ((w - 28) / Math.max(1, rows.length));
      const bh = Math.max(3, (Number(r[key] || 0) / max) * 86);
      const y = 98 - bh;
      const color = key === "sales" ? "#f5c518" : key === "purchases" ? "#2563eb" : key === "collections" ? "#16a34a" : "#ea580c";
      return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW}" height="${bh.toFixed(1)}" rx="4" fill="${color}" />
              <text x="${(x + barW / 2).toFixed(1)}" y="116" text-anchor="middle" font-size="9" fill="#64748b">${esc((r.ym || "").slice(2))}</text>`;
    }).join("");
    return `<svg viewBox="0 0 ${w} ${h}" style="width:100%;height:140px;display:block">${bars}</svg>`;
  }

  function draw(data, k, trend) {
    const recList = data.outstanding_receivables || [];
    const payList = data.outstanding_payables || [];
    const totalSales = trend.reduce((s, r) => s + Number(r.sales || 0), 0);
    const totalPurchases = trend.reduce((s, r) => s + Number(r.purchases || 0), 0);
    const totalCollections = trend.reduce((s, r) => s + Number(r.collections || 0), 0);
    const totalExpenses = trend.reduce((s, r) => s + Number(r.expenses || 0), 0);

    container.innerHTML = `
      <div class="sub-header">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="dashBackBtn">←</button>
          <h1>Business Overview</h1>
        </div>
        <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="dashRefreshBtn">↻</button>
      </div>

      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${range === "fy" ? "active" : ""}" data-range="fy">Current FY</button>
          <button type="button" class="filter-chip ${range === "month" ? "active" : ""}" data-range="month">This Month</button>
          <button type="button" class="filter-chip ${range === "30d" ? "active" : ""}" data-range="30d">Last 30 Days</button>
          <span class="text-xs muted" style="align-self:center;padding:0 4px">${formatDate(fromDate)} → ${formatDate(toDate)}</span>
        </div>

        <div class="row-2">
          <div class="doc-card"><span class="text-xs muted">You Will Receive</span><strong style="font-size:17px;color:#16a34a">${rupee(k.receivables ?? 0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">You Will Pay</span><strong style="font-size:17px;color:#dc2626">${rupee(k.payables ?? 0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Cash &amp; Bank</span><strong style="font-size:17px;color:#171022">${rupee(k.cash_bank ?? 0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">GST to Pay</span><strong style="font-size:17px;color:#2563eb">${rupee(k.gst_payable ?? 0)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Sales</span><strong style="font-size:16px">${rupeeCompact(k.sales ?? totalSales)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Total Purchases</span><strong style="font-size:16px">${rupeeCompact(k.purchases ?? totalPurchases)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Collections</span><strong style="font-size:16px;color:#16a34a">${rupeeCompact(k.collections ?? totalCollections)}</strong></div>
          <div class="doc-card"><span class="text-xs muted">Expenses</span><strong style="font-size:16px;color:#ea580c">${rupeeCompact(k.expenses ?? totalExpenses)}</strong></div>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:10px">
            <h2 class="section-title">Monthly Trend</h2>
          </div>
          <div class="filter-chips" style="margin-bottom:10px">
            ${["sales", "purchases", "collections", "expenses"].map(t => `<button type="button" class="filter-chip ${trendTab === t ? "active" : ""}" data-trend="${t}">${t[0].toUpperCase() + t.slice(1)}</button>`).join("")}
          </div>
          ${trend.length ? buildTrendSvg(trend, trendTab) : `<div class="muted text-sm" style="padding:18px;text-align:center">No monthly transactions yet in selected period</div>`}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Receivables (${recList.length})</h2>
          ${recList.length ? recList.slice(0, 6).map(r => `
            <div class="list-row">
              <div><div class="fw-700">${esc(r.customer_name || r.number)}</div><div class="text-xs muted">${esc(r.number)} · Due ${formatDate(r.due_date)}</div></div>
              <strong style="color:#16a34a">${rupee(r.balance ?? r.grand_total)}</strong>
            </div>
          `).join("") : `<div class="muted text-sm">All customer invoices settled.</div>`}
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Outstanding Payables (${payList.length})</h2>
          ${payList.length ? payList.slice(0, 6).map(r => `
            <div class="list-row">
              <div><div class="fw-700">${esc(r.supplier_name || r.number)}</div><div class="text-xs muted">${esc(r.number)} · ${formatDate(r.purchase_date)}</div></div>
              <strong style="color:#dc2626">${rupee(r.balance ?? r.grand_total)}</strong>
            </div>
          `).join("") : `<div class="muted text-sm">All supplier bills settled.</div>`}
        </section>
      </div>`;

    document.getElementById("dashBackBtn").onclick = () => ctx.back();
    document.getElementById("dashRefreshBtn").onclick = load;
    container.querySelectorAll("[data-range]").forEach(b => { b.onclick = () => setPreset(b.dataset.range); });
    container.querySelectorAll("[data-trend]").forEach(b => {
      b.onclick = () => { trendTab = b.dataset.trend; draw(data, k, trend); };
    });
  }

  load();
}
