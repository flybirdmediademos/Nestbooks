import { api } from "../core/api.js";
import { UNITS, GST_RATES } from "../core/config.js";
import {
  esc, rupee, formatDate, today, matchesDateFilter, statusChipClass,
  skeletonCards, openSheet, closeSheet, openSearchPicker, confirmDialog,
  printHtmlDocument, toast
} from "../core/utils.js";
import { buildDocumentHtml } from "./invoicePrint.js";
import { openRecordPaymentSheet } from "./pay.js";

const DATE_RANGES = [
  { id: "all", label: "All Dates" },
  { id: "today", label: "Today" },
  { id: "month", label: "This Month" },
  { id: "30d", label: "30 Days" }
];

export async function renderPurchasesScreen(container, ctx) {
  let q = "";
  let st = "All";
  let dateRange = "all";

  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div><button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("purBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/purchases");
    draw(rows);
  }

  function draw(rows) {
    const filtered = rows.filter(r => {
      if (st !== "All" && String(r.status) !== st) return false;
      if (!matchesDateFilter(r.purchase_date, dateRange)) return false;
      if (q && !String((r.number || "") + (r.supplier_name || "") + (r.supplier_invoice_number || "")).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    const totalPur = filtered.reduce((s, r) => s + Number(r.grand_total || 0), 0);
    const totalPaid = filtered.reduce((s, r) => s + Number(r.paid_amount || 0), 0);

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases (${filtered.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="purAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Purchases</span><span>Balance Payable</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong style="font-size:17px;color:#f5c518">${rupee(totalPur)}</strong>
            <strong style="font-size:15px;color:#f87171">${rupee(Math.max(0, totalPur - totalPaid))}</strong>
          </div>
        </section>
        <input class="input" id="purSearchInp" value="${esc(q)}" placeholder="Search bill no. or supplier...">
        <div class="filter-chips">
          ${DATE_RANGES.map(d => `<button type="button" class="filter-chip ${dateRange === d.id ? "active" : ""}" data-pudr="${d.id}">${d.label}</button>`).join("")}
        </div>
        <div class="filter-chips">
          ${["All", "Unpaid", "Partial", "Paid"].map(s => `<button type="button" class="filter-chip ${st === s ? "active" : ""}" data-pust="${s}">${s}</button>`).join("")}
        </div>
        ${filtered.length ? filtered.map(r => `
          <div class="doc-card pur-row-card" data-id="${r.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.supplier_name)}</div><div class="text-xs muted">${esc(r.number)}${r.supplier_invoice_number ? ` · Ref ${esc(r.supplier_invoice_number)}` : ""} · ${formatDate(r.purchase_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${rupee(r.grand_total)}</div><span class="${statusChipClass(r.status)}">${esc(r.status)}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>Paid: ${rupee(r.paid_amount || 0)}</span>
              <span>Due: ${rupee(Math.max(0, Number(r.grand_total) - Number(r.paid_amount || 0)))}</span>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>`}
      </div>`;

    document.getElementById("purBackBtn").onclick = () => ctx.back();
    document.getElementById("purSearchInp").oninput = (e) => { q = e.target.value; draw(rows); };
    document.querySelectorAll("[data-pudr]").forEach(b => { b.onclick = () => { dateRange = b.dataset.pudr; draw(rows); }; });
    document.querySelectorAll("[data-pust]").forEach(b => { b.onclick = () => { st = b.dataset.pust; draw(rows); }; });
    document.getElementById("purAddBtn").onclick = () => openCreatePurchaseSheet(load, ctx);
    document.querySelectorAll(".pur-row-card").forEach(card => {
      card.onclick = () => {
        const rec = filtered.find(x => String(x.id) === card.dataset.id);
        if (rec) openPurchaseDetailSheet(rec, load, ctx);
      };
    });
  }
  load();
}

function openPurchaseDetailSheet(rec, onChanged, ctx) {
  const bal = Math.max(0, Number(rec.grand_total) - Number(rec.paid_amount || 0));
  openSheet({
    title: `Purchase ${rec.number}`,
    html: `
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${esc(rec.supplier_name)}</div>
        <div class="text-xs muted">Date: ${formatDate(rec.purchase_date)} · Vendor Ref: ${esc(rec.supplier_invoice_number || "-")}</div>
        <div class="text-xs muted" style="margin-top:4px">Total: <strong>${rupee(rec.grand_total)}</strong> · Due: <strong style="color:#dc2626">${rupee(bal)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="purDetPay" ${bal <= 0 ? "disabled" : ""}>${bal <= 0 ? "Fully Paid" : "Record Payment"}</button>
        <button type="button" class="btn btn-dark btn-sm" id="purDetPrint">Print Bill</button>
      </div>
      <button type="button" class="btn btn-danger btn-sm" style="width:100%" id="purDetDel">Delete Purchase</button>`,
    onOpen: () => {
      document.getElementById("purDetPay").onclick = () => {
        closeSheet();
        openRecordPaymentSheet("supplier", { party_id: rec.supplier_id, document_id: rec.id, amount: bal || rec.grand_total }, onChanged, ctx);
      };
      document.getElementById("purDetPrint").onclick = () => {
        const doc = {
          number: rec.number, invoice_date: rec.purchase_date, customer_name: rec.supplier_name,
          taxable_total: rec.taxable_total || rec.grand_total,
          cgst_total: rec.cgst_total || 0, sgst_total: rec.sgst_total || 0, igst_total: rec.igst_total || 0,
          grand_total: rec.grand_total, notes: rec.notes,
          items: [{ product_name: `Purchase Bill (${rec.supplier_invoice_number || rec.number})`, quantity: 1, unit: "NOS", rate: rec.taxable_total || rec.grand_total, total: rec.grand_total }]
        };
        printHtmlDocument(buildDocumentHtml(doc, ctx.boot?.business, "Purchase Invoice"), rec.number);
      };
      document.getElementById("purDetDel").onclick = async () => {
        const ok = await confirmDialog({ title: "Delete Purchase", message: `Archive ${rec.number}? Stock change will be reversed.`, confirmLabel: "Delete", danger: true });
        if (!ok) return;
        await api(`/api/purchases/${rec.id}`, { method: "DELETE" });
        closeSheet();
        toast("Purchase moved to Restore Deleted Docs");
        await ctx.reloadBoot();
        onChanged();
      };
    }
  });
}

function openCreatePurchaseSheet(onSaved, ctx) {
  const suppliers = ctx.boot?.suppliers || [];
  const products = ctx.boot?.products || [];
  const state = {
    supplier_id: suppliers[0]?.id || "",
    purchase_date: today(),
    supplier_invoice_number: "",
    notes: "",
    pay_now: "",
    payment_mode: "Bank Transfer",
    items: products[0] ? [{
      product_id: products[0].id, product_name: products[0].name,
      quantity: 1, unit: products[0].primary_unit || "PCS",
      rate: Number(products[0].purchase_price || products[0].sale_price || 100),
      gst_rate: Number(products[0].gst_rate ?? 18)
    }] : []
  };

  function calcTotal() {
    return state.items.reduce((s, i) => s + Number(i.quantity || 0) * Number(i.rate || 0) * (1 + Number(i.gst_rate || 0) / 100), 0);
  }

  function renderSheet() {
    openSheet({
      title: "Record Purchase Invoice",
      html: !suppliers.length || !products.length ? `
        <p class="text-sm muted">Add a Vendor and Product in Masters first before recording a Purchase bill.</p>
      ` : `
        <form id="purForm">
          <div class="flex-between" style="margin-bottom:4px">
            <label class="text-xs fw-700 muted">Supplier / Vendor</label>
            <button type="button" class="section-link" id="purPickSupBtn">Search</button>
          </div>
          <div class="field"><select class="select" id="purSupSel">${suppliers.map(s => `<option value="${s.id}" ${String(s.id) === String(state.supplier_id) ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</select></div>
          <div class="row-2">
            <div class="field"><label>Purchase Date</label><input class="input" type="date" id="purDateInp" value="${state.purchase_date}" required></div>
            <div class="field"><label>Vendor Inv No.</label><input class="input" id="purRefInp" value="${esc(state.supplier_invoice_number)}" placeholder="Supplier bill ref"></div>
          </div>

          <div class="flex-between" style="margin:6px 0">
            <strong class="text-sm">Purchase Items (${state.items.length})</strong>
            <button type="button" class="section-link" id="purAddItemBtn">+ Add Item</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${state.items.map((it, idx) => `
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <button type="button" class="text-xs fw-700 pur-pick-item" data-idx="${idx}">${esc(it.product_name)} ▾</button>
                  <button type="button" class="text-xs fw-700 pur-rem-item" data-idx="${idx}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input pur-qty" data-idx="${idx}" type="number" step="0.001" min="0.001" value="${it.quantity}"></div>
                  <div class="field" style="margin:0"><label>Unit</label><select class="select pur-unit" data-idx="${idx}">${UNITS.map(u => `<option ${u === it.unit ? "selected" : ""}>${u}</option>`).join("")}</select></div>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Buy Rate (₹)</label><input class="input pur-rate" data-idx="${idx}" type="number" step="0.01" min="0" value="${it.rate}"></div>
                  <div class="field" style="margin:0"><label>GST %</label><select class="select pur-gst" data-idx="${idx}">${GST_RATES.map(r => `<option value="${r}" ${Number(it.gst_rate) === r ? "selected" : ""}>${r}%</option>`).join("")}</select></div>
                </div>
              </div>`).join("")}
          </div>

          <div class="row-2">
            <div class="field"><label>Pay Now (₹ Optional)</label><input class="input" type="number" step="0.01" min="0" id="purPayNow" value="${esc(state.pay_now)}" placeholder="0.00"></div>
            <div class="field"><label>Payment Mode</label><select class="select" id="purPayMode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
          </div>
          <div class="field"><label>Notes</label><input class="input" id="purNotesInp" value="${esc(state.notes)}"></div>
          <div class="flex-between" style="margin-bottom:10px;padding:8px 12px;background:#171022;color:#fff;border-radius:10px">
            <span class="text-sm">Total Bill</span>
            <strong id="purTotalSpan" style="color:#f5c518">${rupee(calcTotal())}</strong>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Bill</button>
        </form>`,
      onOpen: () => {
        const form = document.getElementById("purForm");
        if (!form) return;
        document.getElementById("purPickSupBtn").onclick = () => openSearchPicker({
          title: "Pick Supplier",
          items: suppliers,
          labelFn: (s) => s.name,
          subFn: (s) => s.phone || s.state || "",
          onSelect: (s) => { state.supplier_id = s.id; renderSheet(); }
        });
        document.getElementById("purSupSel").onchange = (e) => { state.supplier_id = e.target.value; };
        document.getElementById("purDateInp").onchange = (e) => { state.purchase_date = e.target.value; };
        document.getElementById("purRefInp").oninput = (e) => { state.supplier_invoice_number = e.target.value; };
        document.getElementById("purPayNow").oninput = (e) => { state.pay_now = e.target.value; };
        document.getElementById("purPayMode").onchange = (e) => { state.payment_mode = e.target.value; };
        document.getElementById("purNotesInp").oninput = (e) => { state.notes = e.target.value; };

        document.getElementById("purAddItemBtn").onclick = () => openSearchPicker({
          title: "Add Purchase Product",
          items: products,
          labelFn: (p) => p.name,
          subFn: (p) => `Buy: ${rupee(p.purchase_price || p.sale_price || 0)} · Stock ${Number(p.current_stock ?? 0)}`,
          onSelect: (p) => {
            state.items.push({ product_id: p.id, product_name: p.name, quantity: 1, unit: p.primary_unit || "PCS", rate: Number(p.purchase_price || p.sale_price || 100), gst_rate: Number(p.gst_rate ?? 18) });
            renderSheet();
          }
        });
        document.querySelectorAll(".pur-pick-item").forEach(b => {
          b.onclick = () => {
            const idx = Number(b.dataset.idx);
            openSearchPicker({
              title: "Select Product",
              items: products,
              labelFn: (p) => p.name,
              subFn: (p) => `Buy: ${rupee(p.purchase_price || p.sale_price || 0)}`,
              onSelect: (p) => {
                state.items[idx] = { ...state.items[idx], product_id: p.id, product_name: p.name, unit: p.primary_unit || "PCS", rate: Number(p.purchase_price || p.sale_price || 100), gst_rate: Number(p.gst_rate ?? 18) };
                renderSheet();
              }
            });
          };
        });
        document.querySelectorAll(".pur-rem-item").forEach(b => {
          b.onclick = () => { if (state.items.length > 1) { state.items.splice(Number(b.dataset.idx), 1); renderSheet(); } };
        });
        const updTotal = () => { const el = document.getElementById("purTotalSpan"); if (el) el.textContent = rupee(calcTotal()); };
        document.querySelectorAll(".pur-qty").forEach(el => { el.oninput = () => { state.items[Number(el.dataset.idx)].quantity = Number(el.value || 0); updTotal(); }; });
        document.querySelectorAll(".pur-unit").forEach(el => { el.onchange = () => { state.items[Number(el.dataset.idx)].unit = el.value; }; });
        document.querySelectorAll(".pur-rate").forEach(el => { el.oninput = () => { state.items[Number(el.dataset.idx)].rate = Number(el.value || 0); updTotal(); }; });
        document.querySelectorAll(".pur-gst").forEach(el => { el.onchange = () => { state.items[Number(el.dataset.idx)].gst_rate = Number(el.value || 0); updTotal(); }; });

        form.onsubmit = async (e) => {
          e.preventDefault();
          const created = await api("/api/purchases", {
            method: "POST",
            body: JSON.stringify({
              supplier_id: Number(state.supplier_id),
              supplier_invoice_number: state.supplier_invoice_number || undefined,
              purchase_date: state.purchase_date,
              notes: state.notes,
              items: state.items.map(i => ({ product_id: Number(i.product_id), quantity: Number(i.quantity), unit: i.unit, rate: Number(i.rate), gst_rate: Number(i.gst_rate) }))
            })
          });
          const payAmt = Number(state.pay_now || 0);
          if (payAmt > 0 && created?.id) {
            await api("/api/payments", {
              method: "POST",
              body: JSON.stringify({
                party_type: "supplier",
                party_id: Number(state.supplier_id),
                document_id: created.id,
                amount: payAmt,
                payment_date: state.purchase_date,
                payment_mode: state.payment_mode,
                notes: `Paid with bill ${created.number || ""}`
              })
            });
          }
          closeSheet();
          toast("Purchase saved & stock increased");
          await ctx.reloadBoot();
          onSaved();
        };
      }
    });
  }
  renderSheet();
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
      b.onclick = async () => { await api(`/api/purchase-orders/${b.dataset.id}/convert`, { method: "POST", body: "{}" }); toast("Converted to Purchase & stock increased"); await ctx.reloadBoot(); load(); };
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
  const state = {
    supplier_id: suppliers[0]?.id || "",
    order_date: today(),
    items: products[0] ? [{ product_id: products[0].id, product_name: products[0].name, quantity: 1, rate: Number(products[0].purchase_price || 100), gst_rate: Number(products[0].gst_rate ?? 18) }] : []
  };

  function renderSheet() {
    openSheet({
      title: "Create Purchase Order",
      html: `
        <form id="poForm">
          <div class="field"><label>Supplier</label><select class="select" id="poSupSel">${suppliers.map(s => `<option value="${s.id}" ${String(s.id) === String(state.supplier_id) ? "selected" : ""}>${esc(s.name)}</option>`).join("")}</select></div>
          <div class="field"><label>Order Date</label><input class="input" type="date" id="poDateInp" value="${state.order_date}"></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${state.items.length})</strong><button type="button" class="section-link" id="poAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${state.items.map((it, idx) => `
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${esc(it.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 po-rem" data-idx="${idx}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input po-qty" data-idx="${idx}" type="number" step="0.01" min="1" value="${it.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input po-rate" data-idx="${idx}" type="number" step="0.01" min="0" value="${it.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Purchase Order</button>
        </form>`,
      onOpen: () => {
        document.getElementById("poSupSel").onchange = (e) => { state.supplier_id = e.target.value; };
        document.getElementById("poDateInp").onchange = (e) => { state.order_date = e.target.value; };
        document.getElementById("poAddItemBtn").onclick = () => openSearchPicker({
          title: "Add PO Product",
          items: products,
          labelFn: (p) => p.name,
          subFn: (p) => `Buy: ${rupee(p.purchase_price || 0)}`,
          onSelect: (p) => { state.items.push({ product_id: p.id, product_name: p.name, quantity: 1, rate: Number(p.purchase_price || 0), gst_rate: Number(p.gst_rate ?? 18) }); renderSheet(); }
        });
        document.querySelectorAll(".po-rem").forEach(b => { b.onclick = () => { if (state.items.length > 1) { state.items.splice(Number(b.dataset.idx), 1); renderSheet(); } }; });
        document.querySelectorAll(".po-qty").forEach(el => { el.oninput = () => { state.items[Number(el.dataset.idx)].quantity = Number(el.value || 1); }; });
        document.querySelectorAll(".po-rate").forEach(el => { el.oninput = () => { state.items[Number(el.dataset.idx)].rate = Number(el.value || 0); }; });
        document.getElementById("poForm").onsubmit = async (e) => {
          e.preventDefault();
          await api("/api/purchase-orders", {
            method: "POST",
            body: JSON.stringify({
              supplier_id: Number(state.supplier_id),
              order_date: state.order_date,
              items: state.items.map(i => ({ product_id: Number(i.product_id), quantity: Number(i.quantity), rate: Number(i.rate), gst_rate: Number(i.gst_rate || 18) }))
            })
          });
          closeSheet();
          toast("Purchase Order saved");
          onSaved();
        };
      }
    });
  }
  renderSheet();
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
              <div><div class="fw-700">${esc(r.supplier_name || "-")}</div><div class="text-xs muted">${esc(r.voucher_number)} · ${formatDate(r.refund_date)} · ${esc(r.payment_mode || "Bank Transfer")}</div></div>
              <div style="text-align:right"><div class="fw-700">${rupee(r.amount)}</div><span class="${statusChipClass(r.status)}">${esc(r.status || "Recorded")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${esc(r.notes || "")}</span>
              <button type="button" class="text-xs fw-700 vr-del-btn" data-id="${r.id}" style="color:#dc2626">Delete</button>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No vendor refund vouchers yet.</div>`}
      </div>`;
    document.getElementById("vrBackBtn").onclick = () => ctx.back();
    container.querySelectorAll(".vr-del-btn").forEach(b => {
      b.onclick = async () => { await api(`/api/vendor-refund-vouchers/${b.dataset.id}`, { method: "DELETE" }); toast("Deleted"); load(); };
    });
    document.getElementById("vrAddBtn").onclick = () => {
      const suppliers = ctx.boot?.suppliers || [];
      openSheet({
        title: "New Vendor Refund Voucher",
        html: `<form id="vrForm">
          <div class="field"><label>Supplier</label><select class="select" name="supplier_id">${suppliers.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="refund_date" value="${today()}"></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="field"><label>Mode</label><select class="select" name="payment_mode"><option>Bank Transfer</option><option>UPI</option><option>Cash</option></select></div>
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
  let catFilter = "All";
  let cats = [];

  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div><button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("expBackBtn").onclick = () => ctx.back();
    const [rows, catList] = await Promise.all([
      api("/api/expenses"),
      api("/api/expense-categories").catch(() => [])
    ]);
    cats = (catList || []).map(c => c.name);
    if (!cats.length) cats = ["Office", "Rent", "Travel", "Utilities", "Salary", "Freight", "General"];
    draw(rows);
  }

  function draw(rows) {
    const filtered = rows.filter(e => catFilter === "All" || e.category === catFilter);
    const total = filtered.reduce((s, e) => s + Number(e.amount || 0), 0);
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses (${filtered.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="expAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px">
          <div class="flex-between"><span class="text-xs" style="color:#cbd5e1">Total Expenses</span><strong style="font-size:17px;color:#fb923c">${rupee(total)}</strong></div>
        </section>
        <div class="filter-chips">
          ${["All", ...cats].map(c => `<button type="button" class="filter-chip ${catFilter === c ? "active" : ""}" data-ecat="${esc(c)}">${esc(c)}</button>`).join("")}
        </div>
        ${filtered.length ? filtered.map(e => `
          <div class="doc-card exp-row-card" data-id="${e.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(e.name || e.category)}</div><div class="text-xs muted">${esc(e.category)} · ${formatDate(e.expense_date)} ${e.vendor ? `· ${esc(e.vendor)}` : ""}</div></div>
              <div style="text-align:right"><div class="fw-700" style="color:#ea580c">${rupee(e.amount)}</div><span class="${statusChipClass(e.status || "Paid")}">${esc(e.status || "Paid")}</span></div>
            </div>
            <div class="flex-between text-xs muted">
              <span>${esc(e.payment_mode || "Cash")}</span>
              <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${e.id}">Delete</button>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No expenses match filter.</div>`}
      </div>`;
    document.getElementById("expBackBtn").onclick = () => ctx.back();
    document.getElementById("expAddBtn").onclick = () => openCreateExpenseSheet(null, cats, load);
    document.querySelectorAll("[data-ecat]").forEach(b => { b.onclick = () => { catFilter = b.dataset.ecat; draw(rows); }; });
    container.querySelectorAll(".exp-row-card").forEach(c => {
      c.onclick = (ev) => {
        if (ev.target.closest(".exp-del-btn")) return;
        const rec = filtered.find(x => String(x.id) === c.dataset.id);
        if (rec) openCreateExpenseSheet(rec, cats, load);
      };
    });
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

function openCreateExpenseSheet(existing, cats, onSaved) {
  const options = [...new Set([...(cats || []), existing?.category].filter(Boolean))];
  openSheet({
    title: existing ? "Edit Business Expense" : "Add Business Expense",
    html: `
      <form id="expForm">
        <div class="field"><label>Expense Title</label><input class="input" name="name" value="${esc(existing?.name || "")}" placeholder="e.g. Office Rent, Freight" required></div>
        <div class="row-2">
          <div class="field"><label>Category</label><select class="select" name="category">${options.map(c => `<option ${existing?.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}</select></div>
          <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" value="${existing ? Number(existing.amount || 0) : ""}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Date</label><input class="input" type="date" name="expense_date" value="${esc(existing?.expense_date || today())}" required></div>
          <div class="field"><label>Payment Mode</label><select class="select" name="payment_mode">${["UPI", "Bank Transfer", "Cash", "Card"].map(m => `<option ${existing?.payment_mode === m ? "selected" : ""}>${m}</option>`).join("")}</select></div>
        </div>
        <div class="field"><label>Vendor / Paid To</label><input class="input" name="vendor" value="${esc(existing?.vendor || "")}"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${existing ? "Update Expense" : "Save Expense"}</button>
      </form>`,
    onOpen: () => {
      document.getElementById("expForm").onsubmit = async (e) => {
        e.preventDefault();
        const body = JSON.stringify(Object.fromEntries(new FormData(e.target).entries()));
        if (existing) await api(`/api/expenses/${existing.id}`, { method: "PUT", body });
        else await api("/api/expenses", { method: "POST", body });
        closeSheet();
        toast(existing ? "Expense updated" : "Expense saved & synced");
        onSaved();
      };
    }
  });
}
