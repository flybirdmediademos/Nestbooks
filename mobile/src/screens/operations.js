import { api } from "../core/api.js";
import { INDIAN_STATES, GST_RATES, UNITS } from "../core/config.js";
import { esc, rupee, formatDate, today, statusChipClass, skeletonCards, openSheet, closeSheet, confirmDialog, printHtmlDocument, toast } from "../core/utils.js";
import { buildDocumentHtml } from "./invoicePrint.js";
import { openQuickCustomerSheet, openQuickProductSheet } from "./invoiceForm.js";

export async function renderInventoryScreen(container, ctx) {
  let q = "";
  let tab = "items";
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory &amp; Stock</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("invtBackBtn").onclick = () => ctx.back();
    const [products, moves] = await Promise.all([
      api("/api/products").catch(() => ctx.boot?.products || []),
      api("/api/inventory").catch(() => [])
    ]);
    draw(Array.isArray(products) ? products : [], Array.isArray(moves) ? moves : []);
  }

  function draw(products, moves) {
    const lowCount = products.filter(p => Number(p.current_stock || 0) <= Number(p.minimum_stock || 0)).length;
    const stockVal = products.reduce((s, p) => s + Math.max(0, Number(p.current_stock || 0)) * Number(p.purchase_price || p.sale_price || 0), 0);

    const list = products.filter(p => {
      if (tab === "low" && Number(p.current_stock || 0) > Number(p.minimum_stock || 0)) return false;
      if (q && !String((p.name || "") + (p.sku || "") + (p.hsn_sac || "")).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory (${products.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="invtAddProdBtn">+ Item</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Stock Value</span><span>Low Stock Alerts</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${rupee(stockVal)}</strong>
            <strong style="font-size:15px;color:${lowCount ? "#f87171" : "#4ade80"}">${lowCount} items</strong>
          </div>
        </section>

        <div class="filter-chips">
          <button type="button" class="filter-chip ${tab === "items" ? "active" : ""}" data-itab="items">All Items (${products.length})</button>
          <button type="button" class="filter-chip ${tab === "low" ? "active" : ""}" data-itab="low">Low Stock (${lowCount})</button>
          <button type="button" class="filter-chip ${tab === "moves" ? "active" : ""}" data-itab="moves">Movements (${moves.length})</button>
        </div>

        ${tab !== "moves" ? `
          <input class="input" id="invtSearch" value="${esc(q)}" placeholder="Search item, SKU or HSN...">
          ${list.length ? list.map(p => `
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${esc(p.name)}</div><div class="text-xs muted">HSN: ${esc(p.hsn_sac || "-")} · GST ${Number(p.gst_rate || 0)}% · Sale ${rupee(p.sale_price || 0)}</div></div>
                <div style="text-align:right">
                  <div class="fw-700" style="color:${Number(p.current_stock || 0) <= Number(p.minimum_stock || 0) ? "#dc2626" : "#16a34a"}">${Number(p.current_stock || 0)} ${esc(p.primary_unit || "PCS")}</div>
                  <button type="button" class="text-xs fw-700 adj-stock-btn" style="color:#2563eb" data-id="${p.id}" data-name="${esc(p.name)}">Adjust Stock</button>
                </div>
              </div>
            </div>
          `).join("") : `<div class="section-card muted" style="text-align:center">No items match filter.</div>`}
        ` : `
          ${moves.length ? moves.slice(0, 40).map(m => `
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${esc(m.product_name || "Item")}</div><div class="text-xs muted">${esc(m.transaction_type || "Adjustment")} · ${formatDate(m.transaction_date)} ${m.reference_number ? `· ${esc(m.reference_number)}` : ""}</div></div>
                <strong style="color:${Number(m.quantity_change) >= 0 ? "#16a34a" : "#dc2626"}">${Number(m.quantity_change) >= 0 ? "+" : ""}${Number(m.quantity_change || 0)}</strong>
              </div>
            </div>
          `).join("") : `<div class="section-card muted" style="text-align:center">No stock movements recorded yet.</div>`}
        `}
      </div>`;

    document.getElementById("invtBackBtn").onclick = () => ctx.back();
    container.querySelectorAll("[data-itab]").forEach(b => { b.onclick = () => { tab = b.dataset.itab; draw(products, moves); }; });
    const searchEl = document.getElementById("invtSearch");
    if (searchEl) searchEl.oninput = (e) => { q = e.target.value; draw(products, moves); };
    document.getElementById("invtAddProdBtn").onclick = () => openQuickProductSheet(ctx, load);
    container.querySelectorAll(".adj-stock-btn").forEach(b => {
      b.onclick = () => {
        openSheet({
          title: `Adjust Stock — ${b.dataset.name}`,
          html: `<form id="adjForm">
            <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
            <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
          </form>`,
          onOpen: () => {
            document.getElementById("adjForm").onsubmit = async (e) => {
              e.preventDefault();
              const f = Object.fromEntries(new FormData(e.target).entries());
              await api("/api/inventory/adjust", { method: "POST", body: JSON.stringify({ product_id: Number(b.dataset.id), quantity_change: Number(f.qty), notes: f.reason }) });
              closeSheet();
              toast("Stock updated");
              await ctx.reloadBoot();
              load();
            };
          }
        });
      };
    });
  }
  load();
}

export async function renderLedgersScreen(container, ctx) {
  let partyType = "customer";
  const listFor = () => partyType === "customer" ? (ctx.boot?.customers || []) : (ctx.boot?.suppliers || []);
  let selectedId = listFor()[0]?.id || "";

  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("ledBackBtn").onclick = () => ctx.back();
    const res = selectedId ? await api(`/api/ledger?party_type=${partyType}&party_id=${selectedId}`).catch(() => ({ entries: [] })) : { entries: [] };
    const entries = res.entries || res.rows || (Array.isArray(res) ? res : []);
    const parties = listFor();
    const partyObj = parties.find(p => String(p.id) === String(selectedId));
    const totalDr = entries.reduce((s, e) => s + Number(e.debit_amount ?? e.debit ?? 0), 0);
    const totalCr = entries.reduce((s, e) => s + Number(e.credit_amount ?? e.credit ?? 0), 0);
    const closingBal = res.closing_balance ?? (entries.length ? entries[entries.length - 1].balance : 0);

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div>
        ${entries.length ? `<button type="button" class="btn btn-sm btn-dark" id="ledPrintBtn">Print</button>` : ""}
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${partyType === "customer" ? "active" : ""}" data-pt="customer">Customers</button>
          <button type="button" class="filter-chip ${partyType === "supplier" ? "active" : ""}" data-pt="supplier">Suppliers</button>
        </div>
        <select class="select" id="ledPartySel">
          ${parties.length ? parties.map(p => `<option value="${p.id}" ${String(p.id) === String(selectedId) ? "selected" : ""}>${esc(p.name)}</option>`).join("") : `<option value="">No ${partyType}s found</option>`}
        </select>

        ${entries.length ? `
          <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
            <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>Closing Bal</span></div>
            <div class="flex-between" style="margin-top:4px">
              <strong>${rupee(totalDr)}</strong>
              <strong>${rupee(totalCr)}</strong>
              <strong style="color:#f5c518">${rupee(closingBal || 0)}</strong>
            </div>
          </section>` : ""}

        ${entries.length ? entries.map(e => {
          const dr = Number(e.debit_amount ?? e.debit ?? 0);
          const cr = Number(e.credit_amount ?? e.credit ?? 0);
          const lbl = e.transaction_type || e.particulars || e.description || e.type || "Entry";
          const dt = e.entry_date || e.date;
          const ref = e.voucher_no || e.ref || "";
          return `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(lbl)}</div><div class="text-xs muted">${formatDate(dt)} ${ref ? `· ${esc(ref)}` : ""}</div></div>
              <div style="text-align:right">
                ${dr ? `<div class="text-xs" style="color:#16a34a">Dr ${rupee(dr)}</div>` : ""}
                ${cr ? `<div class="text-xs" style="color:#dc2626">Cr ${rupee(cr)}</div>` : ""}
                ${e.balance !== undefined ? `<div class="fw-700 text-xs">Bal ${rupee(e.balance)}</div>` : ""}
              </div>
            </div>
          </div>`;
        }).join("") : `<div class="section-card muted" style="text-align:center">No ledger entries for selected party.</div>`}
      </div>`;
    document.getElementById("ledBackBtn").onclick = () => ctx.back();
    container.querySelectorAll("[data-pt]").forEach(b => {
      b.onclick = () => { partyType = b.dataset.pt; selectedId = listFor()[0]?.id || ""; load(); };
    });
    document.getElementById("ledPartySel").onchange = (e) => { selectedId = e.target.value; load(); };
    const pBtn = document.getElementById("ledPrintBtn");
    if (pBtn) {
      pBtn.onclick = () => {
        const doc = {
          number: `LEDGER-${selectedId}`, invoice_date: today(), customer_name: partyObj?.name || "Party Ledger",
          taxable_total: closingBal || 0, grand_total: closingBal || 0,
          items: entries.map(e => ({
            product_name: `${formatDate(e.entry_date || e.date)} · ${e.transaction_type || e.particulars || "Entry"} (${e.voucher_no || e.ref || ""})`,
            quantity: 1, unit: "-",
            rate: Number(e.debit_amount ?? e.debit ?? 0) || Number(e.credit_amount ?? e.credit ?? 0),
            total: Number(e.balance ?? 0)
          }))
        };
        printHtmlDocument(buildDocumentHtml(doc, ctx.boot?.business, "Party Ledger Statement"), `Ledger-${partyObj?.name || ""}`);
      };
    }
  }
  load();
}

export async function renderMastersScreen(container, ctx) {
  let tab = "customers";
  let q = "";
  async function draw() {
    const raw = tab === "customers" ? (ctx.boot?.customers || []) : tab === "suppliers" ? (ctx.boot?.suppliers || []) : (ctx.boot?.products || []);
    const rows = raw.filter(r => !q || String((r.name || "") + (r.phone || "") + (r.gstin || "") + (r.hsn_sac || "")).toLowerCase().includes(q.toLowerCase()));
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${tab === "customers" ? "active" : ""}" data-mtab="customers">Customers (${(ctx.boot?.customers || []).length})</button>
          <button type="button" class="filter-chip ${tab === "suppliers" ? "active" : ""}" data-mtab="suppliers">Vendors (${(ctx.boot?.suppliers || []).length})</button>
          <button type="button" class="filter-chip ${tab === "products" ? "active" : ""}" data-mtab="products">Products (${(ctx.boot?.products || []).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${esc(q)}" placeholder="Search ${tab}...">
        ${rows.length ? rows.map(r => `
          <div class="doc-card mas-row-card" data-id="${r.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.name)}</div><div class="text-xs muted">${esc(r.gstin || r.hsn_sac || r.state || "-")}</div></div>
              ${tab === "products" ? `<div style="text-align:right"><strong>${rupee(r.sale_price)}</strong><div class="text-xs muted">Stock ${Number(r.current_stock ?? 0)}</div></div>` : `<span class="text-xs muted">${esc(r.phone || "")}</span>`}
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No ${tab} match search.</div>`}
      </div>`;
    document.getElementById("masBackBtn").onclick = () => ctx.back();
    document.getElementById("masSearchInp").oninput = (e) => { q = e.target.value; draw(); };
    container.querySelectorAll("[data-mtab]").forEach(b => { b.onclick = () => { tab = b.dataset.mtab; q = ""; draw(); }; });
    container.querySelectorAll(".mas-row-card").forEach(el => {
      el.onclick = () => {
        const rec = raw.find(x => String(x.id) === el.dataset.id);
        if (rec) openMasterEditSheet(tab, rec, ctx, draw);
      };
    });
    document.getElementById("masAddBtn").onclick = () => {
      if (tab === "customers") return openQuickCustomerSheet(ctx, draw);
      if (tab === "products") return openQuickProductSheet(ctx, draw);
      openMasterEditSheet("suppliers", null, ctx, draw);
    };
  }
  draw();
}

function openMasterEditSheet(tab, existing, ctx, onDone) {
  if (tab === "products") {
    openSheet({
      title: existing ? `Edit ${existing.name}` : "Add Product",
      html: `<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${esc(existing?.name || "")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number(existing?.sale_price || 0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number(existing?.purchase_price || 0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${GST_RATES.map(r => `<option value="${r}" ${Number(existing?.gst_rate ?? 18) === r ? "selected" : ""}>${r}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${UNITS.map(u => `<option ${existing?.primary_unit === u ? "selected" : ""}>${u}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${esc(existing?.hsn_sac || "")}"></div>
        <div class="row-2">
          ${existing ? `<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>` : `<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>`}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,
      onOpen: () => {
        const cb = document.getElementById("masCanBtn"); if (cb) cb.onclick = closeSheet;
        const db = document.getElementById("masDelBtn");
        if (db) db.onclick = async () => { await api(`/api/products/${existing.id}`, { method: "DELETE" }); await ctx.reloadBoot(); closeSheet(); toast("Product deleted"); onDone(); };
        document.getElementById("masProdForm").onsubmit = async (e) => {
          e.preventDefault();
          const body = JSON.stringify(Object.fromEntries(new FormData(e.target).entries()));
          if (existing) await api(`/api/products/${existing.id}`, { method: "PUT", body });
          else await api("/api/products", { method: "POST", body });
          await ctx.reloadBoot(); closeSheet(); toast("Product saved"); onDone();
        };
      }
    });
    return;
  }
  const ep = tab === "customers" ? "/api/customers" : "/api/suppliers";
  const label = tab === "customers" ? "Customer" : "Vendor";
  openSheet({
    title: existing ? `Edit ${label}` : `Add New ${label}`,
    html: `<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${esc(existing?.name || "")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${esc(existing?.phone || "")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${esc(existing?.gstin || "")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${esc(existing?.email || "")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${INDIAN_STATES.map(s => `<option ${s === (existing?.state || ctx.boot?.business?.state || "Maharashtra") ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${esc(existing?.billing_address || "")}"></div>
      <div class="row-2">
        ${existing ? `<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>` : `<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>`}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,
    onOpen: () => {
      const cb = document.getElementById("masCanBtn"); if (cb) cb.onclick = closeSheet;
      const db = document.getElementById("masDelBtn");
      if (db) db.onclick = async () => { await api(`${ep}/${existing.id}`, { method: "DELETE" }); await ctx.reloadBoot(); closeSheet(); toast(`${label} deleted`); onDone(); };
      document.getElementById("masPartyForm").onsubmit = async (e) => {
        e.preventDefault();
        const body = JSON.stringify(Object.fromEntries(new FormData(e.target).entries()));
        if (existing) await api(`${ep}/${existing.id}`, { method: "PUT", body });
        else await api(ep, { method: "POST", body });
        await ctx.reloadBoot(); closeSheet(); toast(`${label} saved`); onDone();
      };
    }
  });
}

export async function renderReportsScreen(container, ctx) {
  let type = "sales";
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("repBackBtn").onclick = () => ctx.back();
    const rows = await api(`/api/reports/${type}`);
    let list = [];
    if (type === "gst" && rows && !Array.isArray(rows) && (rows.outward || rows.inward)) {
      const o = rows.outward || {};
      const i = rows.inward || {};
      const outTot = Number(o.cgst || 0) + Number(o.sgst || 0) + Number(o.igst || 0) + Number(o.cess || 0);
      const inTot = Number(i.cgst || 0) + Number(i.sgst || 0) + Number(i.igst || 0) + Number(i.cess || 0);
      list = [
        { label: "Outward CGST (Sales)", status: "GSTR-1", amount: Number(o.cgst || 0) },
        { label: "Outward SGST (Sales)", status: "GSTR-1", amount: Number(o.sgst || 0) },
        { label: "Outward IGST (Sales)", status: "GSTR-1", amount: Number(o.igst || 0) },
        { label: "Inward CGST (Purchases)", status: "GSTR-2B ITC", amount: Number(i.cgst || 0) },
        { label: "Inward SGST (Purchases)", status: "GSTR-2B ITC", amount: Number(i.sgst || 0) },
        { label: "Inward IGST (Purchases)", status: "GSTR-2B ITC", amount: Number(i.igst || 0) },
        { label: "Net GST Payable (Outward - Input)", status: "GSTR-3B", amount: Number((outTot - inTot).toFixed(2)) }
      ];
    } else {
      list = Array.isArray(rows) ? rows : (rows.rows || []);
    }
    const grand = type === "gst" && list.length
      ? Number(list[list.length - 1].amount || 0)
      : list.reduce((s, r) => s + Number(r.grand_total ?? r.amount ?? r.balance ?? r.stock_value ?? r.profit ?? 0), 0);
    container.innerHTML = `
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          ${[["sales", "Sales"], ["purchases", "Purchases"], ["gst", "GST"], ["stock", "Stock"], ["profit", "Profit"], ["outstanding", "Outstanding"]].map(([k, lbl]) => `
            <button type="button" class="filter-chip ${type === k ? "active" : ""}" data-rtype="${k}">${lbl}</button>
          `).join("")}
        </div>
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">${type.toUpperCase()} (${list.length} rows)</span><strong style="color:#f5c518">${rupee(grand)}</strong></div>
        </section>
        ${list.length ? list.slice(0, 50).map(r => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.name || r.number || r.customer_name || r.supplier_name || r.month || r.label || "Record")}</div><div class="text-xs muted">${esc(r.invoice_date || r.purchase_date || r.status || r.hsn_sac || "")}</div></div>
              <strong>${rupee(r.grand_total ?? r.amount ?? r.balance ?? r.stock_value ?? r.profit ?? 0)}</strong>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No rows in this report.</div>`}
      </div>`;
    document.getElementById("repBackBtn").onclick = () => ctx.back();
    container.querySelectorAll("[data-rtype]").forEach(b => { b.onclick = () => { type = b.dataset.rtype; load(); }; });
  }
  load();
}

export async function renderBankingScreen(container, ctx) {
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("bnkBackBtn").onclick = () => ctx.back();
    const res = await api("/api/banking");
    const accounts = res.accounts || [];
    const txns = res.transactions || [];
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${accounts.length})</h2>
          ${accounts.map(a => `
            <div class="list-row">
              <div><div class="fw-700">${esc(a.account_name || a.bank_name)}</div><div class="text-xs muted">${esc(a.account_type || "Bank")} ${a.ifsc ? `· ${esc(a.ifsc)}` : ""}</div></div>
              <strong>${rupee(a.current_balance ?? a.opening_balance ?? 0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${txns.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${txns.slice(0, 20).map(t => `
            <div class="list-row">
              <div><div class="fw-700">${esc(t.party_name || t.description || t.txn_type)}</div><div class="text-xs muted">${formatDate(t.txn_date)} · ${esc(t.txn_type)}</div></div>
              <strong style="color:${t.txn_type === "Deposit" ? "#16a34a" : "#dc2626"}">${rupee(t.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`;
    document.getElementById("bnkBackBtn").onclick = () => ctx.back();
    document.getElementById("bnkAddBtn").onclick = () => {
      openSheet({
        title: "Add Bank / Cash Account",
        html: `<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,
        onOpen: () => {
          document.getElementById("bnkAccForm").onsubmit = async (e) => {
            e.preventDefault();
            await api("/api/banking/accounts", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
            closeSheet(); toast("Account saved"); load();
          };
        }
      });
    };
    document.getElementById("bnkTxnBtn").onclick = () => {
      if (!accounts.length) return toast("Add an account first");
      openSheet({
        title: "Record Bank Transaction",
        html: `<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${accounts.map(a => `<option value="${a.id}">${esc(a.account_name || a.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${today()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,
        onOpen: () => {
          document.getElementById("bnkTxnForm").onsubmit = async (e) => {
            e.preventDefault();
            await api("/api/banking/transactions", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
            closeSheet(); toast("Transaction saved"); load();
          };
        }
      });
    };
  }
  load();
}

export async function renderAccountingScreen(container, ctx) {
  let tab = "coa";
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("accBackBtn").onclick = () => ctx.back();
    const [coa, journals, savedReports, profitRows] = await Promise.all([
      api("/api/chart-of-accounts").catch(() => []),
      api("/api/journal-entries").catch(() => []),
      api("/api/accounting-reports").catch(() => []),
      api("/api/reports/profit").catch(() => [])
    ]);
    draw(
      Array.isArray(coa) ? coa : (coa.rows || []),
      Array.isArray(journals) ? journals : (journals.rows || []),
      Array.isArray(savedReports) ? savedReports : [],
      Array.isArray(profitRows) ? profitRows : []
    );
  }

  function draw(coa, journals, savedReports, profitRows) {
    const sumByType = (t) => coa.filter(a => String(a.account_type || a.type || "").toLowerCase() === t).reduce((s, a) => s + Number(a.closing_balance ?? a.balance ?? 0), 0);
    const assets = sumByType("asset");
    const liabilities = sumByType("liability") + sumByType("equity");
    const income = sumByType("income");
    const expense = sumByType("expense");
    const profitNet = profitRows.reduce((s, r) => s + Number(r.profit || 0), 0) || (income - expense);

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="accTopAddBtn">${tab === "journal" ? "+ Journal" : tab === "coa" ? "+ Account" : "+ Snapshot"}</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${tab === "coa" ? "active" : ""}" data-at="coa">Chart of Accounts (${coa.length})</button>
          <button type="button" class="filter-chip ${tab === "journal" ? "active" : ""}" data-at="journal">Journal (${journals.length})</button>
          <button type="button" class="filter-chip ${tab === "summary" ? "active" : ""}" data-at="summary">P&amp;L / Balance Sheet</button>
        </div>
        ${tab === "coa" ? (coa.length ? coa.slice(0, 60).map(a => `
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${esc(a.account_name || a.name)}</div><div class="text-xs muted">${esc(a.account_group || a.type || "")} · ${esc(a.account_type || "")}</div></div><strong>${rupee(a.closing_balance ?? a.balance ?? 0)}</strong></div></div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>`) : ""}
        ${tab === "journal" ? (journals.length ? journals.slice(0, 50).map(j => `
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${esc(j.entry_name || j.journal_no || j.narration || "Journal")}</div><div class="text-xs muted">${esc(j.journal_no || "")} · ${formatDate(j.entry_date)}${j.debit_account_name ? ` · ${esc(j.debit_account_name)} → ${esc(j.credit_account_name || "")}` : ""}</div></div><strong>${rupee(j.amount || j.total_debit || 0)}</strong></div></div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>`) : ""}
        ${tab === "summary" ? `
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${rupee(assets)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${rupee(liabilities)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${rupee(income)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${rupee(expense)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${profitNet >= 0 ? "#16a34a" : "#dc2626"}">${rupee(profitNet)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${savedReports.length})</h2>
            ${savedReports.length ? savedReports.map(r => `
              <div class="list-row">
                <div><div class="fw-700">${esc(r.report_name)}</div><div class="text-xs muted">${esc(r.reference_no)} · ${esc(r.date_range)}</div></div>
                <span class="chip chip-paid">${esc(r.status || "Generated")}</span>
              </div>
            `).join("") : `<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>`}
          </section>
        ` : ""}
      </div>`;
    document.getElementById("accBackBtn").onclick = () => ctx.back();
    container.querySelectorAll("[data-at]").forEach(b => { b.onclick = () => { tab = b.dataset.at; draw(coa, journals, savedReports, profitRows); }; });
    document.getElementById("accTopAddBtn").onclick = async () => {
      if (tab === "coa") {
        openSheet({
          title: "New Ledger Account",
          html: `<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,
          onOpen: () => {
            document.getElementById("coaAddForm").onsubmit = async (e) => {
              e.preventDefault();
              await api("/api/chart-of-accounts", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
              closeSheet(); toast("Account added"); load();
            };
          }
        });
      } else if (tab === "journal") {
        openSheet({
          title: "Post Journal Entry",
          html: `<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${coa.map(a => `<option value="${a.id}">${esc(a.account_name || a.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${coa.map(a => `<option value="${a.id}">${esc(a.account_name || a.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${today()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,
          onOpen: () => {
            document.getElementById("jvAddForm").onsubmit = async (e) => {
              e.preventDefault();
              await api("/api/journal-entries", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
              closeSheet(); toast("Journal posted"); load();
            };
          }
        });
      } else {
        await api("/api/accounting-reports", {
          method: "POST",
          body: JSON.stringify({
            report_name: `Financial Statement (${today()})`,
            date_range: `${today()} to ${today()}`,
            data: { assets, liabilities, income, expense, profitNet }
          })
        });
        toast("Accounting snapshot saved");
        load();
      }
    };
  }
  load();
}

export async function renderDigitalSignatureScreen(container, ctx) {
  const b = ctx.boot?.business || {};
  let prof = await api("/api/digital-signature/profile").catch(() => ({}));
  let step = "intro"; // "intro" | "verify"

  function openSignVerifySheet() {
    openSheet({
      title: "Perform Digital Signature",
      html: `
        <form id="dsVerifyForm">
          <div class="field"><label>Authorised Signatory Name (as per Aadhaar)</label><input class="input" name="signer_name" value="${esc(prof.signer_name || b.name || "")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${esc(prof.designation || "Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${(prof.id_type || "Aadhaar eSign") === "Aadhaar eSign" ? "selected" : ""}>Aadhaar eSign</option><option ${prof.id_type === "Class-3 USB DSC" ? "selected" : ""}>Class-3 USB DSC</option><option ${prof.id_type === "Authorised Stamp" ? "selected" : ""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Aadhaar Last 4 Digits / Masked ID</label><input class="input" name="masked_id" value="${esc(prof.masked_id || "************ 1234")}" placeholder="************ 1234" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Verify &amp; Sign Demo Invoice</button>
        </form>`,
      onOpen: () => {
        document.getElementById("dsVerifyForm").onsubmit = async (e) => {
          e.preventDefault();
          const data = Object.fromEntries(new FormData(e.target).entries());
          await api("/api/digital-signature/profile", { method: "POST", body: JSON.stringify(data) });
          prof = { ...prof, ...data };
          closeSheet();
          toast("Digital Signature verified & saved");
          step = "intro";
          render();
        };
      }
    });
  }

  function render() {
    const signerDisplay = prof.signer_name || b.name || "Nest Books User";
    const maskedDisplay = prof.masked_id || "************ 1234";
    const stampDate = new Date().toString().replace(/\s*\(.*\)$/, "");

    if (step === "verify") {
      container.innerHTML = `
        <div style="min-height:100vh;background:#fff;display:flex;flex-direction:column">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:#fff">
            <button type="button" id="dsVerBackBtn" style="font-size:22px;color:#111827;padding:4px 6px">←</button>
            <button type="button" id="dsVerHelpBtn" style="display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;font-weight:600;color:#111827">
              <span style="background:#f5d061;color:#854d0e;width:20px;height:20px;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-weight:800">?</span>
              <span>Help</span>
            </button>
          </div>

          <div style="flex:1;padding:8px 20px 104px;overflow:auto">
            <h1 style="margin:0 0 10px;font-size:24px;line-height:1.25;font-weight:700;color:#111827">Verify Your Name with a Free Digital Signature</h1>
            <p style="margin:0 0 22px;font-size:14.5px;line-height:1.5;color:#4b5563">
              To ensure your Aadhaar name is captured accurately, sign a demo document digitally—quick, secure, and completely free. This helps us verify your details with confidence.
            </p>

            <div style="position:relative;max-width:270px;margin:12px auto 0">
              <div style="position:absolute;inset:6px;background:#e5e7eb;border-radius:4px;transform:rotate(-5deg);box-shadow:0 4px 12px rgba(0,0,0,0.08)"></div>
              <div style="position:absolute;inset:4px;background:#f3f4f6;border-radius:4px;transform:rotate(4deg);box-shadow:0 4px 12px rgba(0,0,0,0.08)"></div>
              <div style="position:relative;background:#fff;border:1px solid #cbd5e1;padding:10px;border-radius:3px;box-shadow:0 10px 24px rgba(15,23,42,0.12);font-size:7.5px;color:#111827;line-height:1.35">
                <div style="text-align:center;font-size:6px;color:#64748b;margin-bottom:4px">Thank you for doing business with us</div>
                <div style="border:1px solid #1e293b">
                  <div style="padding:5px 6px;border-bottom:1px solid #1e293b">
                    <div style="font-weight:800;font-size:9px">${esc(b.name || "Demo")}</div>
                    <div style="color:#475569">${esc(b.state || "Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;text-align:center;font-weight:800;padding:3px;border-bottom:1px solid #1e293b;font-size:8.5px">TAX INVOICE</div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b;padding:4px 6px;gap:4px">
                    <div><div>Invoice Number : INV1</div><div>Invoice Date : 07-12-2026</div><div>State : ${esc(b.state || "Andhra Pradesh")}</div></div>
                    <div><div>Date Of Supply : 07-12-2026</div><div>Reverse Charge : NO</div></div>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b">
                    <div style="padding:4px 6px;border-right:1px solid #1e293b"><strong>Details of Receiver | Billed to:</strong><br>Name : Demo<br>State : ${esc(b.state || "Andhra Pradesh")}</div>
                    <div style="padding:4px 6px"><strong>Details of Consignee | Shipped to:</strong><br>Name : Demo<br>State : ${esc(b.state || "Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;font-weight:700;border-bottom:1px solid #1e293b;padding:3px 4px">
                    <span>Sr.</span><span>Name of Product</span><span>QTY</span><span>Unit</span><span>Rate</span><span style="text-align:right">Total</span>
                  </div>
                  <div style="display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;padding:4px;min-height:90px;border-bottom:1px solid #1e293b">
                    <span>1</span><span>Demo Product</span><span>1</span><span>PCS</span><span>0.00</span><span style="text-align:right">₹0.00</span>
                  </div>
                  <div style="display:grid;grid-template-columns:1.2fr 1fr;padding:5px 6px">
                    <div><strong>Terms And Conditions</strong><br>1. Demo terms<br>2. Subject to jurisdiction</div>
                    <div style="text-align:right"><strong>Total : ₹0.00</strong><div style="margin-top:14px">For, ${esc(b.name || "Nest Books")}</div><div style="margin-top:10px;color:#475569">Authorised Signatory</div></div>
                  </div>
                </div>
                <div style="text-align:center;font-size:6px;color:#475569;margin-top:4px">Document Made From <strong>Nest Books</strong></div>
              </div>
            </div>
          </div>

          <div class="ref-sticky-footer">
            <button type="button" class="btn btn-primary" id="dsPerformBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">Perform Digital Signature</button>
          </div>
        </div>`;

      document.getElementById("dsVerBackBtn").onclick = () => { step = "intro"; render(); };
      document.getElementById("dsVerHelpBtn").onclick = () => {
        openSheet({
          title: "Digital Signature Help",
          html: `<p class="text-sm" style="line-height:1.6;color:#334155">Use your own Aadhaar / Authorised Signatory details to verify your name on a demo document. Once verified, your digital signature details automatically appear on invoice PDFs when Signature is enabled.</p>`
        });
      };
      document.getElementById("dsPerformBtn").onclick = openSignVerifySheet;
      return;
    }

    container.innerHTML = `
      <div style="min-height:100vh;background:#f8f7f2;display:flex;flex-direction:column">
        <div style="background:linear-gradient(180deg,#d4bc70 0%,#e9dcb3 65%,#f8f7f2 100%);padding:14px 16px 18px;position:relative">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
            <button type="button" id="dsBackBtn" style="font-size:22px;color:#111827;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.45);display:inline-flex;align-items:center;justify-content:center">←</button>
            ${prof.signer_name ? `<span style="background:#dcfce7;color:#166534;font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px">✓ Verified</span>` : ""}
          </div>
          <div style="display:flex;justify-content:center;margin:6px 0 14px">
            <div style="width:68px;height:68px;border-radius:14px;background:#fefce8;border:1px solid rgba(255,255,255,0.8);box-shadow:0 8px 20px rgba(0,0,0,0.08);display:flex;align-items:center;justify-content:center;font-size:34px">📜</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#3f3f46;margin-bottom:8px">
            <span style="font-size:20px">🎉</span>
            <span>Enjoy 3 Free Promo Credits!</span>
          </div>
          <h1 style="margin:0;font-size:25px;font-weight:500;color:#27272a">Set Up Digital Signature</h1>
        </div>

        <div style="padding:4px 16px 132px;flex:1">
          <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 4px 16px rgba(15,23,42,0.05)">
            <div style="font-size:16px;font-weight:700;color:#111827;margin-bottom:14px">Why Digital Signature?</div>

            <div style="background:#fef3c7;border:1.5px dashed #eab308;border-radius:14px;padding:18px 16px;margin-bottom:18px;display:flex;justify-content:center">
              <div style="background:#fff;padding:14px 16px;border-radius:6px;position:relative;overflow:hidden;min-width:210px;box-shadow:0 2px 8px rgba(0,0,0,0.05)">
                <svg viewBox="0 0 100 100" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:96px;height:96px;opacity:0.85;pointer-events:none">
                  <path d="M22 54 L42 74 L78 24" fill="none" stroke="#22c55e" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <div style="position:relative;z-index:1;font-family:Georgia,serif;font-style:italic;font-size:11px;line-height:1.45;color:#111827">
                  <div>Digitally Signed by</div>
                  <div>Name : ${esc(signerDisplay)}</div>
                  <div>Aadhaar No : ${esc(maskedDisplay)}</div>
                  <div>Digitally signed via Nest Books</div>
                  <div>Date : ${esc(prof.signer_name ? stampDate : "Fri Jul 23 11:45:30 IST 2025")}</div>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:14px">
              ${[
                ["Enhanced Security", "They protect documents from unauthorized alterations."],
                ["Fraud Prevention", "Digital signatures are backed by unique digital identities, making them highly secure and reducing the risk of forgery."],
                ["Legal Validity", "Digital signatures hold legal validity and are widely accepted."]
              ].map(([t, d]) => `
                <div style="display:flex;align-items:flex-start;gap:10px">
                  <span style="color:#64748b;font-weight:700;font-size:14px;margin-top:1px">✓</span>
                  <div>
                    <div style="font-size:15px;font-weight:700;color:#1e293b">${t}</div>
                    <div style="font-size:13.5px;color:#64748b;margin-top:3px;line-height:1.45">${d}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="ref-sticky-footer" style="padding:12px 16px 14px">
          <button type="button" class="btn btn-primary" id="dsSetupStartBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${prof.signer_name ? "Update Digital Signature" : "Set Up Digital Signature"}
          </button>
          <div style="display:flex;align-items:center;gap:10px;margin-top:10px;font-size:12px;color:#475569;line-height:1.35">
            <span style="width:20px;height:20px;border-radius:50%;background:#6b7280;color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">i</span>
            <span>Always use your own Aadhaar details when performing a digital signature.</span>
          </div>
        </div>
      </div>`;

    document.getElementById("dsBackBtn").onclick = () => ctx.back();
    document.getElementById("dsSetupStartBtn").onclick = () => { step = "verify"; render(); };
  }

  render();
}

export async function renderStaffScreen(container, ctx) {
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("stfBackBtn").onclick = () => ctx.back();
    const res = await api("/api/staff");
    const rows = res.rows || [];
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${rows.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${rows.length ? rows.map(s => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(s.name)}</div><div class="text-xs muted">${esc(s.mobile)} ${s.email ? `· ${esc(s.email)}` : ""}</div></div>
              <div style="text-align:right"><span class="chip chip-paid">${esc(s.role)}</span></div>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-outline btn-sm stf-edit-btn" data-id="${s.id}">Edit / Role</button>
              <button type="button" class="btn btn-danger btn-sm stf-del-btn" data-id="${s.id}">Remove</button>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No staff members added yet.</div>`}
      </div>`;
    document.getElementById("stfBackBtn").onclick = () => ctx.back();
    const openStaffForm = (existing = null) => {
      openSheet({
        title: existing ? `Edit ${existing.name}` : "Add Staff & Login Access",
        html: `<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${esc(existing?.name || "")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${esc(existing?.mobile || "")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${esc(existing?.email || "")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff", "Accountant", "Manager", "Viewer", "Owner"].map(r => `<option ${(existing?.role || "Staff") === r ? "selected" : ""}>${r}</option>`).join("")}</select></div>
          <div class="field"><label>${existing ? "New Password (Optional)" : "App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,
        onOpen: () => {
          document.getElementById("stfForm").onsubmit = async (e) => {
            e.preventDefault();
            const body = Object.fromEntries(new FormData(e.target).entries());
            if (!body.password) delete body.password;
            if (existing) await api(`/api/staff/${existing.id}`, { method: "PUT", body: JSON.stringify(body) });
            else await api("/api/staff", { method: "POST", body: JSON.stringify(body) });
            closeSheet(); toast("Staff saved"); load();
          };
        }
      });
    };
    document.getElementById("stfAddBtn").onclick = () => openStaffForm(null);
    container.querySelectorAll(".stf-edit-btn").forEach(b => {
      b.onclick = () => {
        const s = rows.find(x => String(x.id) === b.dataset.id);
        if (s) openStaffForm(s);
      };
    });
    container.querySelectorAll(".stf-del-btn").forEach(b => {
      b.onclick = async () => { await api(`/api/staff/${b.dataset.id}`, { method: "DELETE" }); toast("Staff removed"); load(); };
    });
  }
  load();
}

export async function renderGstFilingScreen(container, ctx) {
  let tab = "records";
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("gstBackBtn").onclick = () => ctx.back();
    const [session, records, rec] = await Promise.all([
      api("/api/gst-filing/session").catch(() => null),
      api("/api/gst-filing/records").catch(() => []),
      api("/api/gst-filing/reconcile").catch(() => ({ summary: {}, rows: [] }))
    ]);
    draw(session, Array.isArray(records) ? records : [], rec);
  }

  function draw(session, records, rec) {
    const recRows = rec.rows || [];
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="gstAddRecBtn">+ GSTR Row</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${session?.gstin ? `GSTIN ${esc(session.gstin)} · User: ${esc(session.username)}` : "Connect GST Portal Credentials"}</div></div>
            <button type="button" class="btn btn-outline btn-sm" id="gstConnBtn">${session?.connected ? "Connected ✓" : "Link Portal"}</button>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Live GSTN OTP API requires an authorized GSP provider credential. Local GSTR-2A/2B records reconcile directly against your Purchases.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${tab === "records" ? "active" : ""}" data-gt="records">GSTR-2A / 2B (${records.length})</button>
          <button type="button" class="filter-chip ${tab === "reconcile" ? "active" : ""}" data-gt="reconcile">Reconciliation (${recRows.length})</button>
        </div>
        ${tab === "records" ? (records.length ? records.map(r => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.supplier_name || r.supplier_gstin)}</div><div class="text-xs muted">${esc(r.return_type)} · ${esc(r.invoice_number)} · ${formatDate(r.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${rupee(r.taxable_amount ?? r.taxable_value ?? 0)}</strong><div class="text-xs muted">Tax ${rupee(r.total_tax ?? 0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${r.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>`) : `
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${rec.summary?.matched ?? 0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${rec.summary?.mismatch ?? rec.summary?.mismatched ?? 0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${rec.summary?.missing ?? ((rec.summary?.missing_in_books ?? 0) + (rec.summary?.missing_in_portal ?? 0))}</strong></div>
          </section>
          ${recRows.slice(0, 40).map(r => `
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${esc(r.supplier_name || r.supplier_gstin || "-")}</div><div class="text-xs muted">${esc(r.invoice_number)} · Portal ${rupee(r.portal_tax || 0)} vs Books ${rupee(r.books_tax || 0)}</div></div>
                <span class="${statusChipClass(r.status === "Matched" ? "Paid" : "Cancelled")}">${esc(r.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`;
    document.getElementById("gstBackBtn").onclick = () => ctx.back();
    container.querySelectorAll("[data-gt]").forEach(b => { b.onclick = () => { tab = b.dataset.gt; draw(session, records, rec); }; });
    document.getElementById("gstConnBtn").onclick = () => {
      openSheet({
        title: "GST Portal Session Details",
        html: `<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${esc(session?.gstin || ctx.boot?.business?.gstin || "")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${esc(session?.username || "")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,
        onOpen: () => {
          document.getElementById("gstSessForm").onsubmit = async (e) => {
            e.preventDefault();
            await api("/api/gst-filing/session", { method: "POST", body: JSON.stringify({ ...Object.fromEntries(new FormData(e.target).entries()), connected: true }) });
            closeSheet(); toast("GST session saved"); load();
          };
        }
      });
    };
    document.getElementById("gstAddRecBtn").onclick = () => {
      openSheet({
        title: "Add GSTR-2A / 2B Record",
        html: `<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${today().slice(0, 7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${today()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,
        onOpen: () => {
          document.getElementById("gstRecForm").onsubmit = async (e) => {
            e.preventDefault();
            await api("/api/gst-filing/records", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
            closeSheet(); toast("Record added"); load();
          };
        }
      });
    };
    container.querySelectorAll(".gst-del-rec").forEach(b => {
      b.onclick = async () => { await api(`/api/gst-filing/records/${b.dataset.id}`, { method: "DELETE" }); toast("Removed"); load(); };
    });
  }
  load();
}

export async function renderTaxSettingsScreen(container, ctx) {
  const cfg = await api("/api/tax-settings");
  container.innerHTML = `
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="taxBackBtn">←</button><h1>Tax &amp; Auto-Sync Settings</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <form id="mobTaxForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${esc(cfg.gstin || "")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${esc(cfg.pan || "")}"></div>
          <div class="list-row"><span>Tax-Inclusive Pricing Default</span><label class="switch"><input type="checkbox" name="tax_inclusive_default" ${Number(cfg.tax_inclusive_default) ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Invoice Auto-Sync Enabled</span><label class="switch"><input type="checkbox" name="invoice_autosync" ${Number(cfg.invoice_autosync) ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:10px"><label>Default Invoice Terms</label><textarea class="textarea" name="terms_conditions">${esc(cfg.terms_conditions || "")}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Tax Settings</button>
        </form>
      </section>
    </div>`;
  document.getElementById("taxBackBtn").onclick = () => ctx.back();
  document.getElementById("mobTaxForm").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target;
    await api("/api/tax-settings", {
      method: "PUT",
      body: JSON.stringify({
        gstin: f.gstin.value.trim(),
        pan: f.pan.value.trim(),
        tax_inclusive_default: f.tax_inclusive_default.checked ? 1 : 0,
        invoice_autosync: f.invoice_autosync.checked ? 1 : 0,
        terms_conditions: f.terms_conditions.value
      })
    });
    toast("Tax settings synced");
    await ctx.reloadBoot();
  };
}

export async function renderRestoreDeletedScreen(container, ctx) {
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("resBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/deleted-documents");
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${rows.length})</h1></div>
        ${rows.length ? `<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>` : ""}
      </div>
      <div class="page-body">
        ${rows.length ? rows.map(r => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.doc_type)} · ${esc(r.doc_number)}</div><div class="text-xs muted">${esc(r.party_name || "-")} · Deleted ${formatDate(r.deleted_date)}</div></div>
              <strong>${rupee(r.amount || 0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${r.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${r.id}">Delete Forever</button>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>`}
      </div>`;
    document.getElementById("resBackBtn").onclick = () => ctx.back();
    const ra = document.getElementById("resAllBtn");
    if (ra) {
      ra.onclick = async () => {
        await api("/api/deleted-documents/restore-bulk", { method: "POST", body: JSON.stringify({ ids: rows.map(r => r.id) }) });
        toast("All documents restored");
        await ctx.reloadBoot();
        load();
      };
    }
    container.querySelectorAll(".res-ok-btn").forEach(b => {
      b.onclick = async () => { await api(`/api/deleted-documents/${b.dataset.id}/restore`, { method: "POST", body: "{}" }); toast("Document restored & synced"); await ctx.reloadBoot(); load(); };
    });
    container.querySelectorAll(".res-perm-btn").forEach(b => {
      b.onclick = async () => { await api(`/api/deleted-documents/${b.dataset.id}`, { method: "DELETE" }); toast("Removed permanently"); load(); };
    });
  }
  load();
}
