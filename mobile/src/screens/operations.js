import { api } from "../core/api.js";
import { INDIAN_STATES, GST_RATES, UNITS } from "../core/config.js";
import { esc, rupee, formatDate, today, statusChipClass, skeletonCards, openSheet, closeSheet, confirmDialog, toast } from "../core/utils.js";
import { openQuickCustomerSheet, openQuickProductSheet } from "./invoiceForm.js";

export async function renderInventoryScreen(container, ctx) {
  let q = "";
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory &amp; Stock</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("invtBackBtn").onclick = () => ctx.back();
    const res = await api("/api/inventory");
    const items = Array.isArray(res) ? res : (res.products || []);
    draw(items);
  }

  function draw(items) {
    const filtered = items.filter(p => !q || String(p.name + p.sku + p.hsn_sac).toLowerCase().includes(q.toLowerCase()));
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory (${filtered.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="invtAddProdBtn">+ Item</button>
      </div>
      <div class="page-body">
        <input class="input" id="invtSearch" value="${esc(q)}" placeholder="Search item, SKU or HSN...">
        ${filtered.map(p => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(p.name)}</div><div class="text-xs muted">HSN: ${esc(p.hsn_sac || "-")} · GST ${Number(p.gst_rate || 0)}%</div></div>
              <div style="text-align:right">
                <div class="fw-700" style="color:${Number(p.current_stock) <= Number(p.minimum_stock || 0) ? "#dc2626" : "#16a34a"}">${Number(p.current_stock || 0)} ${esc(p.primary_unit || "PCS")}</div>
                <button type="button" class="text-xs fw-700 adj-stock-btn" style="color:#2563eb" data-id="${p.id}" data-name="${esc(p.name)}">Adjust Stock</button>
              </div>
            </div>
          </div>
        `).join("")}
      </div>`;
    document.getElementById("invtBackBtn").onclick = () => ctx.back();
    document.getElementById("invtSearch").oninput = (e) => { q = e.target.value; draw(items); };
    document.getElementById("invtAddProdBtn").onclick = () => openQuickProductSheet(ctx, load);
    container.querySelectorAll(".adj-stock-btn").forEach(b => {
      b.onclick = () => {
        openSheet({
          title: `Adjust Stock — ${b.dataset.name}`,
          html: `<form id="adjForm">
            <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
            <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual stock count"></div>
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

    container.innerHTML = `
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Party Ledgers</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${partyType === "customer" ? "active" : ""}" data-pt="customer">Customers</button>
          <button type="button" class="filter-chip ${partyType === "supplier" ? "active" : ""}" data-pt="supplier">Suppliers</button>
        </div>
        <select class="select" id="ledPartySel">
          ${parties.map(p => `<option value="${p.id}" ${String(p.id) === String(selectedId) ? "selected" : ""}>${esc(p.name)}</option>`).join("")}
        </select>
        ${entries.length ? entries.map(e => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(e.particulars || e.description || e.type || "Entry")}</div><div class="text-xs muted">${formatDate(e.date)} ${e.ref ? `· ${esc(e.ref)}` : ""}</div></div>
              <div style="text-align:right">
                ${Number(e.debit || 0) ? `<div class="text-xs" style="color:#16a34a">Dr ${rupee(e.debit)}</div>` : ""}
                ${Number(e.credit || 0) ? `<div class="text-xs" style="color:#dc2626">Cr ${rupee(e.credit)}</div>` : ""}
                ${e.balance !== undefined ? `<div class="fw-700 text-xs">Bal ${rupee(e.balance)}</div>` : ""}
              </div>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No ledger entries for selected party.</div>`}
      </div>`;
    document.getElementById("ledBackBtn").onclick = () => ctx.back();
    container.querySelectorAll("[data-pt]").forEach(b => {
      b.onclick = () => { partyType = b.dataset.pt; selectedId = listFor()[0]?.id || ""; load(); };
    });
    document.getElementById("ledPartySel").onchange = (e) => { selectedId = e.target.value; load(); };
  }
  load();
}

export async function renderMastersScreen(container, ctx) {
  let tab = "customers";
  async function draw() {
    const rows = tab === "customers" ? (ctx.boot?.customers || []) : tab === "suppliers" ? (ctx.boot?.suppliers || []) : (ctx.boot?.products || []);
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${tab === "customers" ? "active" : ""}" data-mtab="customers">Customers</button>
          <button type="button" class="filter-chip ${tab === "suppliers" ? "active" : ""}" data-mtab="suppliers">Vendors</button>
          <button type="button" class="filter-chip ${tab === "products" ? "active" : ""}" data-mtab="products">Products</button>
        </div>
        ${rows.length ? rows.map(r => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.name)}</div><div class="text-xs muted">${esc(r.gstin || r.hsn_sac || r.state || "-")}</div></div>
              ${tab === "products" ? `<strong>${rupee(r.sale_price)}</strong>` : `<span class="text-xs muted">${esc(r.phone || "")}</span>`}
            </div>
          </div>
        `).join("") : `<div class="section-card muted">No ${tab} yet.</div>`}
      </div>`;
    document.getElementById("masBackBtn").onclick = () => ctx.back();
    container.querySelectorAll("[data-mtab]").forEach(b => { b.onclick = () => { tab = b.dataset.mtab; draw(); }; });
    document.getElementById("masAddBtn").onclick = () => {
      if (tab === "customers") return openQuickCustomerSheet(ctx, draw);
      if (tab === "products") return openQuickProductSheet(ctx, draw);
      openSheet({
        title: "Add New Vendor",
        html: `<form id="supQuickForm">
          <div class="field"><label>Vendor Name</label><input class="input" name="name" required></div>
          <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin"></div></div>
          <div class="field"><label>State</label><select class="select" name="state">${INDIAN_STATES.map(s => `<option>${esc(s)}</option>`).join("")}</select></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Vendor</button>
        </form>`,
        onOpen: () => {
          document.getElementById("supQuickForm").onsubmit = async (e) => {
            e.preventDefault();
            await api("/api/suppliers", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
            await ctx.reloadBoot();
            closeSheet();
            toast("Vendor added");
            draw();
          };
        }
      });
    };
  }
  draw();
}

export async function renderReportsScreen(container, ctx) {
  let type = "sales";
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("repBackBtn").onclick = () => ctx.back();
    const rows = await api(`/api/reports/${type}`);
    const list = Array.isArray(rows) ? rows : (rows.rows || []);
    container.innerHTML = `
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          ${[["sales", "Sales"], ["purchases", "Purchases"], ["gst", "GST"], ["stock", "Stock"], ["profit", "Profit"], ["outstanding", "Outstanding"]].map(([k, lbl]) => `
            <button type="button" class="filter-chip ${type === k ? "active" : ""}" data-rtype="${k}">${lbl}</button>
          `).join("")}
        </div>
        ${list.length ? list.slice(0, 40).map(r => `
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
            closeSheet();
            toast("Account saved");
            load();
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
            closeSheet();
            toast("Transaction saved");
            load();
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
    const [coa, journals, reports] = await Promise.all([
      api("/api/chart-of-accounts").catch(() => []),
      api("/api/journal-entries").catch(() => []),
      api("/api/accounting-reports").catch(() => ({}))
    ]);
    draw(Array.isArray(coa) ? coa : (coa.rows || []), Array.isArray(journals) ? journals : (journals.rows || []), reports);
  }

  function draw(coa, journals, reports) {
    container.innerHTML = `
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${tab === "coa" ? "active" : ""}" data-at="coa">Chart of Accounts (${coa.length})</button>
          <button type="button" class="filter-chip ${tab === "journal" ? "active" : ""}" data-at="journal">Journal Entries (${journals.length})</button>
          <button type="button" class="filter-chip ${tab === "summary" ? "active" : ""}" data-at="summary">Statements</button>
        </div>
        ${tab === "coa" ? coa.slice(0, 50).map(a => `
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${esc(a.name || a.account_name)}</div><div class="text-xs muted">${esc(a.type || a.account_type || "")} · ${esc(a.code || "")}</div></div><strong>${rupee(a.balance || 0)}</strong></div></div>
        `).join("") : ""}
        ${tab === "journal" ? journals.slice(0, 40).map(j => `
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${esc(j.entry_number || j.narration || "Journal")}</div><div class="text-xs muted">${formatDate(j.entry_date)} · ${esc(j.status || "Posted")}</div></div><strong>${rupee(j.total_debit || j.amount || 0)}</strong></div></div>
        `).join("") : ""}
        ${tab === "summary" ? `
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Accounting Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${rupee(reports.total_assets || 0)}</strong></div>
            <div class="list-row"><span>Total Liabilities</span><strong>${rupee(reports.total_liabilities || 0)}</strong></div>
            <div class="list-row"><span>Net Profit</span><strong>${rupee(reports.net_profit || 0)}</strong></div>
          </section>
        ` : ""}
      </div>`;
    document.getElementById("accBackBtn").onclick = () => ctx.back();
    container.querySelectorAll("[data-at]").forEach(b => { b.onclick = () => { tab = b.dataset.at; draw(coa, journals, reports); }; });
  }
  load();
}

export async function renderDigitalSignatureScreen(container, ctx) {
  const b = ctx.boot?.business || {};
  const prof = await api("/api/digital-signature/profile").catch(() => ({}));
  container.innerHTML = `
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="dsBackBtn">←</button><h1>Digital Signature</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Business Signatory Profile</h2>
        <div class="list-row"><span>Company Name</span><strong>${esc(b.name || "-")}</strong></div>
        <div class="list-row"><span>GSTIN</span><strong>${esc(b.gstin || "Unregistered")}</strong></div>
        <div class="list-row"><span>DSC Token Status</span><span class="setup-chip">${prof.dsc_configured ? "Configured" : "USB DSC Token Required on Desktop"}</span></div>
        <p class="text-xs muted" style="margin:10px 0 0;line-height:1.5">Standard authorised signatory stamp prints automatically on PDF invoices. Hardware USB Class-3 DSC signing requires a connected desktop utility token.</p>
      </section>
    </div>`;
  document.getElementById("dsBackBtn").onclick = () => ctx.back();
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
              <button type="button" class="btn btn-danger btn-sm stf-del-btn" data-id="${s.id}">Remove</button>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No staff members added yet.</div>`}
      </div>`;
    document.getElementById("stfBackBtn").onclick = () => ctx.back();
    document.getElementById("stfAddBtn").onclick = () => {
      openSheet({
        title: "Add Staff & Login Access",
        html: `<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role"><option>Staff</option><option>Accountant</option><option>Manager</option><option>Viewer</option><option>Owner</option></select></div>
          <div class="field"><label>App Login Password (Optional, min 6 chars)</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank for record-only"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,
        onOpen: () => {
          document.getElementById("stfForm").onsubmit = async (e) => {
            e.preventDefault();
            await api("/api/staff", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
            closeSheet();
            toast("Staff saved");
            load();
          };
        }
      });
    };
    container.querySelectorAll(".stf-del-btn").forEach(b => {
      b.onclick = async () => {
        await api(`/api/staff/${b.dataset.id}`, { method: "DELETE" });
        toast("Staff removed");
        load();
      };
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
    container.innerHTML = `
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div></div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${session ? `GSTIN ${esc(session.gstin)} · User: ${esc(session.username)}` : "Connect GST Portal Credentials"}</div></div>
            <span class="${session?.connected ? "chip chip-paid" : "setup-chip"}">${session?.connected ? "Linked" : "Not Connected"}</span>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Direct GSTN live OTP API requires an authorized GSP provider credential. Local GSTR records and purchase reconciliation remain active below.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${tab === "records" ? "active" : ""}" data-gt="records">GSTR-2A / 2B (${records.length})</button>
          <button type="button" class="filter-chip ${tab === "reconcile" ? "active" : ""}" data-gt="reconcile">Reconciliation</button>
        </div>
        ${tab === "records" ? (records.length ? records.map(r => `
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${esc(r.supplier_name || r.supplier_gstin)}</div><div class="text-xs muted">${esc(r.return_type)} · ${esc(r.invoice_number)}</div></div><strong>${rupee(r.taxable_value)}</strong></div></div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet.</div>`) : `
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong>${rec.summary?.matched ?? 0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong>${rec.summary?.mismatch ?? 0}</strong></div>
            <div class="list-row"><span>Missing in Books</span><strong>${rec.summary?.missing ?? 0}</strong></div>
          </section>
        `}
      </div>`;
    document.getElementById("gstBackBtn").onclick = () => ctx.back();
    container.querySelectorAll("[data-gt]").forEach(b => { b.onclick = () => { tab = b.dataset.gt; draw(session, records, rec); }; });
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
      <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${rows.length})</h1></div></div>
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
    container.querySelectorAll(".res-ok-btn").forEach(b => {
      b.onclick = async () => { await api(`/api/deleted-documents/${b.dataset.id}/restore`, { method: "POST", body: "{}" }); toast("Document restored & synced"); load(); };
    });
    container.querySelectorAll(".res-perm-btn").forEach(b => {
      b.onclick = async () => { await api(`/api/deleted-documents/${b.dataset.id}`, { method: "DELETE" }); toast("Removed permanently"); load(); };
    });
  }
  load();
}
