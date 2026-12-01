import { api } from "../core/api.js";
import { INDIAN_STATES, UNITS, GST_RATES } from "../core/config.js";
import { esc, rupee, formatDate, today, statusChipClass, skeletonCards, openSheet, closeSheet, confirmDialog, toast } from "../core/utils.js";

export async function renderPurchasesScreen(container, ctx) {
  let q = "";
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div><button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("purBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/purchases");
    draw(rows);
  }

  function draw(rows) {
    const filtered = rows.filter(r => !q || String((r.number || "") + (r.supplier_name || "")).toLowerCase().includes(q.toLowerCase()));
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases (${filtered.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="purSearchInp" value="${esc(q)}" placeholder="Search bill no. or supplier...">
        ${filtered.length ? filtered.map(r => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.supplier_name)}</div><div class="text-xs muted">${esc(r.number)} · ${formatDate(r.purchase_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${rupee(r.grand_total)}</div><span class="${statusChipClass(r.status)}">${esc(r.status)}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>Paid: ${rupee(r.paid_amount || 0)}</span>
              <button type="button" class="text-xs fw-700 pur-del-btn" style="color:#dc2626" data-id="${r.id}" data-no="${esc(r.number)}">Delete</button>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No purchase invoices yet.</div>`}
      </div>`;

    document.getElementById("purBackBtn").onclick = () => ctx.back();
    document.getElementById("purSearchInp").oninput = (e) => { q = e.target.value; draw(rows); };
    document.getElementById("purAddBtn").onclick = () => openCreatePurchaseSheet(load, ctx);
    container.querySelectorAll(".pur-del-btn").forEach(b => {
      b.onclick = async () => {
        const ok = await confirmDialog({ title: "Delete Purchase", message: `Archive ${b.dataset.no}? Stock change will be reversed.`, confirmLabel: "Delete", danger: true });
        if (!ok) return;
        await api(`/api/purchases/${b.dataset.id}`, { method: "DELETE" });
        toast("Purchase moved to Restore Deleted Docs");
        load();
      };
    });
  }
  load();
}

function openCreatePurchaseSheet(onSaved, ctx) {
  const suppliers = ctx.boot?.suppliers || [];
  const products = ctx.boot?.products || [];
  openSheet({
    title: "Record Purchase Invoice",
    html: !suppliers.length || !products.length ? `
      <p class="text-sm muted">Add a Vendor and Product in Masters first before recording a Purchase bill.</p>
    ` : `
      <form id="purForm">
        <div class="field"><label>Supplier / Vendor</label><select class="select" name="supplier_id">${suppliers.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select></div>
        <div class="row-2">
          <div class="field"><label>Purchase Date</label><input class="input" type="date" name="purchase_date" value="${today()}" required></div>
          <div class="field"><label>Vendor Bill No.</label><input class="input" name="number" placeholder="Auto"></div>
        </div>
        <div class="field"><label>Product</label><select class="select" name="product_id" id="purProdSel">${products.map(p => `<option value="${p.id}" data-rate="${p.purchase_price || p.sale_price || 0}" data-gst="${p.gst_rate || 18}" data-unit="${p.primary_unit || "PCS"}">${esc(p.name)}</option>`).join("")}</select></div>
        <div class="row-2">
          <div class="field"><label>Qty</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="1" required></div>
          <div class="field"><label>Unit</label><select class="select" name="unit">${UNITS.map(u => `<option>${u}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" name="rate" id="purRateInp" value="${products[0]?.purchase_price || products[0]?.sale_price || 100}" required></div>
          <div class="field"><label>GST %</label><select class="select" name="gst_rate">${GST_RATES.map(r => `<option value="${r}" ${r === 18 ? "selected" : ""}>${r}%</option>`).join("")}</select></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Bill</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("purForm");
      if (!form) return;
      document.getElementById("purProdSel").onchange = (e) => {
        const opt = e.target.selectedOptions[0];
        if (opt) document.getElementById("purRateInp").value = opt.dataset.rate || 0;
      };
      form.onsubmit = async (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(form).entries());
        await api("/api/purchases", {
          method: "POST",
          body: JSON.stringify({
            supplier_id: Number(f.supplier_id),
            number: f.number || undefined,
            purchase_date: f.purchase_date,
            notes: f.notes,
            items: [{ product_id: Number(f.product_id), quantity: Number(f.quantity), unit: f.unit, rate: Number(f.rate), gst_rate: Number(f.gst_rate) }]
          })
        });
        closeSheet();
        toast("Purchase saved & stock increased");
        onSaved();
      };
    }
  });
}

export async function renderPurchaseOrdersScreen(container, ctx) {
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("poBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/purchase-orders");
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="poBackBtn">←</button><h1>Purchase Orders (${rows.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="poAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${rows.length ? rows.map(r => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.supplier_name)}</div><div class="text-xs muted">${esc(r.number)} · ${formatDate(r.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${rupee(r.grand_total)}</div><span class="${statusChipClass(r.status)}">${esc(r.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${!r.converted_purchase_id ? `<button type="button" class="btn btn-primary btn-sm po-conv" data-id="${r.id}">Convert to Purchase</button>` : ""}
              <button type="button" class="btn btn-danger btn-sm po-del" data-id="${r.id}">Delete</button>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No Purchase Orders yet.</div>`}
      </div>`;
    document.getElementById("poBackBtn").onclick = () => ctx.back();
    document.getElementById("poAddBtn").onclick = () => openCreatePoSheet(load, ctx);
    container.querySelectorAll(".po-conv").forEach(b => {
      b.onclick = async () => { await api(`/api/purchase-orders/${b.dataset.id}/convert`, { method: "POST", body: "{}" }); toast("Converted to Purchase"); load(); };
    });
    container.querySelectorAll(".po-del").forEach(b => {
      b.onclick = async () => { await api(`/api/purchase-orders/${b.dataset.id}`, { method: "DELETE" }); toast("Moved to trash"); load(); };
    });
  }
  load();
}

function openCreatePoSheet(onSaved, ctx) {
  const suppliers = ctx.boot?.suppliers || [];
  const products = ctx.boot?.products || [];
  openSheet({
    title: "Create Purchase Order",
    html: `
      <form id="poForm">
        <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${suppliers.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select></div>
        <div class="field"><label>Order Date</label><input class="input" type="date" name="order_date" value="${today()}"></div>
        <div class="field"><label>Product</label><select class="select" name="product_id">${products.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join("")}</select></div>
        <div class="row-2"><div class="field"><label>Qty</label><input class="input" type="number" name="quantity" value="1" min="1"></div><div class="field"><label>Rate</label><input class="input" type="number" name="rate" value="${products[0]?.purchase_price || 100}"></div></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("poForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(form).entries());
        await api("/api/purchase-orders", {
          method: "POST",
          body: JSON.stringify({ supplier_id: Number(f.supplier_id), order_date: f.order_date, items: [{ product_id: Number(f.product_id), quantity: Number(f.quantity), rate: Number(f.rate) }] })
        });
        closeSheet();
        toast("Purchase Order saved");
        onSaved();
      };
    }
  });
}

export async function renderVendorRefundsScreen(container, ctx) {
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds</h1></div><button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button></div><div class="page-body">${skeletonCards(2)}</div>`;
    document.getElementById("vrBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/vendor-refund-vouchers");
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="vrBackBtn">←</button><h1>Vendor Refunds (${rows.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="vrAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${rows.length ? rows.map(r => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.supplier_name || "-")}</div><div class="text-xs muted">${esc(r.voucher_number)} · ${formatDate(r.refund_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${rupee(r.amount)}</div><span class="${statusChipClass(r.status)}">${esc(r.status)}</span></div>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>`}
      </div>`;
    document.getElementById("vrBackBtn").onclick = () => ctx.back();
    document.getElementById("vrAddBtn").onclick = () => {
      const suppliers = ctx.boot?.suppliers || [];
      openSheet({
        title: "New Vendor Refund Voucher",
        html: `<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${suppliers.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${today()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Notes</label><input class="input" name="notes"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Refund</button>
        </form>`,
        onOpen: () => {
          document.getElementById("vrForm").onsubmit = async (e) => {
            e.preventDefault();
            const f = Object.fromEntries(new FormData(e.target).entries());
            const sup = suppliers.find(s => String(s.id) === String(f.supplier_id));
            await api("/api/vendor-refund-vouchers", { method: "POST", body: JSON.stringify({ ...f, supplier_name: sup?.name || "" }) });
            closeSheet();
            toast("Vendor refund saved");
            load();
          };
        }
      });
    };
  }
  load();
}

export async function renderExpensesScreen(container, ctx) {
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div><button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("expBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/expenses");
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses (${rows.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${rows.length ? rows.map(e => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(e.name || e.category)}</div><div class="text-xs muted">${esc(e.category)} · ${formatDate(e.expense_date)} ${e.vendor ? `· ${esc(e.vendor)}` : ""}</div></div>
              <div style="text-align:right"><div class="fw-700" style="color:#ea580c">${rupee(e.amount)}</div><span class="${statusChipClass(e.status || "Paid")}">${esc(e.status || "Paid")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${esc(e.payment_mode || "Cash")}</span>
              <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${e.id}">Delete</button>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No expenses recorded yet.</div>`}
      </div>`;
    document.getElementById("expBackBtn").onclick = () => ctx.back();
    document.getElementById("expAddBtn").onclick = () => openCreateExpenseSheet(load);
    container.querySelectorAll(".exp-del-btn").forEach(b => {
      b.onclick = async () => {
        await api(`/api/expenses/${b.dataset.id}`, { method: "DELETE" });
        toast("Moved to Restore Deleted Docs");
        load();
      };
    });
  }
  load();
}

function openCreateExpenseSheet(onSaved) {
  openSheet({
    title: "Add Business Expense",
    html: `
      <form id="expForm">
        <div class="field"><label>Expense Title</label><input class="input" name="name" placeholder="e.g. Office Rent, Freight" required></div>
        <div class="row-2">
          <div class="field"><label>Category</label><select class="select" name="category"><option>Office</option><option>Rent</option><option>Travel</option><option>Utilities</option><option>Salary</option><option>Freight</option><option>General</option></select></div>
          <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Date</label><input class="input" type="date" name="expense_date" value="${today()}" required></div>
          <div class="field"><label>Payment Mode</label><select class="select" name="payment_mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option></select></div>
        </div>
        <div class="field"><label>Vendor / Paid To</label><input class="input" name="vendor"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Expense</button>
      </form>`,
    onOpen: () => {
      document.getElementById("expForm").onsubmit = async (e) => {
        e.preventDefault();
        await api("/api/expenses", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
        closeSheet();
        toast("Expense saved & synced");
        onSaved();
      };
    }
  });
}
