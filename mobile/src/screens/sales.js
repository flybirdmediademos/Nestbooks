import { api } from "../core/api.js";
import { esc, rupee, formatDate, today, addDays, statusChipClass, skeletonCards, openSheet, closeSheet, confirmDialog, printHtmlDocument, shareDocumentHtml, shareTextWhatsApp, shareEmail, toast } from "../core/utils.js";
import { buildDocumentHtml } from "./invoicePrint.js";
import { openRecordPaymentSheet } from "./pay.js";

export async function renderInvoicesListScreen(container, ctx, mode = "all") {
  let filterStatus = "All";
  let searchQ = "";
  let pageLimit = 25;

  async function load() {
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${mode === "retail" ? "Retail Invoices" : "Tax Invoices"}</h1>
        </div>
        <button type="button" class="btn btn-sm btn-dark" id="invListCreateBtn">+ New</button>
      </div>
      <div class="page-body">${skeletonCards(4)}</div>`;

    document.getElementById("invListBackBtn").onclick = () => ctx.back();
    try {
      const url = mode === "retail" ? "/api/invoices?type=Retail" : "/api/invoices";
      const rows = await api(url);
      draw(rows);
    } catch (err) {
      toast(err.message);
    }
  }

  function draw(allRows) {
    const filtered = allRows.filter(r => {
      if (filterStatus !== "All" && String(r.status) !== filterStatus) return false;
      if (searchQ.trim()) {
        const q = searchQ.toLowerCase();
        return String(r.number || "").toLowerCase().includes(q) || String(r.customer_name || "").toLowerCase().includes(q);
      }
      return true;
    });
    const visible = filtered.slice(0, pageLimit);

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${mode === "retail" ? "Retail Invoices" : "Tax Invoices"} (${filtered.length})</h1>
        </div>
        <button type="button" class="btn btn-sm btn-dark" id="invListCreateBtn">+ New</button>
      </div>

      <div class="page-body">
        <div class="search-bar">
          <input class="input" id="invSearchInput" value="${esc(searchQ)}" placeholder="Search invoice no. or customer...">
        </div>
        <div class="filter-chips">
          ${["All", "Unpaid", "Partial", "Paid", "Draft", "Cancelled"].map(s => `<button type="button" class="filter-chip ${filterStatus === s ? "active" : ""}" data-fst="${s}">${s}</button>`).join("")}
        </div>

        ${visible.length ? visible.map(r => `
          <div class="doc-card inv-row-card" data-id="${r.id}">
            <div class="doc-card-top">
              <div>
                <div class="fw-700">${esc(r.customer_name || "Customer")}</div>
                <div class="text-xs muted">${esc(r.number)} · ${formatDate(r.invoice_date)} · ${esc(r.invoice_type || "Tax")}</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:15px;font-weight:800">${rupee(r.grand_total)}</div>
                <span class="${statusChipClass(r.status)}">${esc(r.status)}</span>
              </div>
            </div>
            <div class="flex-between text-xs muted">
              <span>Paid: ${rupee(r.paid_amount || 0)}</span>
              <span>Balance: ${rupee(Math.max(0, Number(r.grand_total) - Number(r.paid_amount || 0)))}</span>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center;padding:24px">No invoices match the current filter.</div>`}

        ${filtered.length > visible.length ? `<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${filtered.length - visible.length} remaining)</button>` : ""}
      </div>`;

    document.getElementById("invListBackBtn").onclick = () => ctx.back();
    document.getElementById("invListCreateBtn").onclick = () => ctx.navigate("invoice-create", { invoiceType: mode === "retail" ? "Retail" : "Tax" });
    document.getElementById("invSearchInput").oninput = (e) => { searchQ = e.target.value; draw(allRows); };
    document.querySelectorAll("[data-fst]").forEach(b => {
      b.onclick = () => { filterStatus = b.dataset.fst; draw(allRows); };
    });
    const lm = document.getElementById("loadMoreInvBtn");
    if (lm) lm.onclick = () => { pageLimit += 25; draw(allRows); };

    document.querySelectorAll(".inv-row-card").forEach(card => {
      card.onclick = () => openInvoiceDetailSheet(Number(card.dataset.id), load, ctx);
    });
  }

  load();
}

async function openInvoiceDetailSheet(id, onChanged, ctx) {
  const doc = await api(`/api/invoices/${id}`);
  const biz = ctx.boot?.business || {};
  const bal = Math.max(0, Number(doc.grand_total) - Number(doc.paid_amount || 0));
  const kind = doc.invoice_type === "Retail" ? "Retail Invoice" : "Tax Invoice";

  openSheet({
    title: `${doc.number} (${doc.status})`,
    html: `
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700" style="font-size:15px">${esc(doc.customer_name)}</div>
        <div class="text-xs muted">Date: ${formatDate(doc.invoice_date)} · Due: ${formatDate(doc.due_date)}</div>
        <div class="text-xs muted">Grand Total: <strong>${rupee(doc.grand_total)}</strong> · Balance: <strong style="color:#dc2626">${rupee(bal)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="actInvPrint">Preview / PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="actInvEdit">Edit Invoice</button>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="actInvWa">WhatsApp Share</button>
        <button type="button" class="btn btn-outline btn-sm" id="actInvEmail">Email Share</button>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="actInvPay">Record Payment</button>
        <button type="button" class="btn btn-outline btn-sm" id="actInvDup">Duplicate</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="actInvShareFile">Share File</button>
        <button type="button" class="btn btn-danger btn-sm" id="actInvDel">Delete</button>
      </div>
      ${doc.status !== "Cancelled" ? `<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>` : ""}`,
    onOpen: () => {
      const html = buildDocumentHtml(doc, biz, kind);
      document.getElementById("actInvPrint").onclick = () => printHtmlDocument(html, doc.number);
      document.getElementById("actInvShareFile").onclick = () => shareDocumentHtml({
        html,
        filename: `${doc.number}.html`,
        title: `${kind} ${doc.number}`,
        text: `${kind} ${doc.number} for ${rupee(doc.grand_total)} from ${biz.name}`
      });
      document.getElementById("actInvEdit").onclick = () => {
        closeSheet();
        ctx.navigate("invoice-create", { editId: doc.id });
      };
      document.getElementById("actInvWa").onclick = () => {
        shareTextWhatsApp(
          `Hello ${doc.customer_name},\nHere are details for ${kind} ${doc.number} dated ${formatDate(doc.invoice_date)}.\nTotal: ${rupee(doc.grand_total)}\nBalance Due: ${rupee(bal)}\nThank you,\n${biz.name || "Nest Books"}`,
          doc.customer_phone
        );
      };
      document.getElementById("actInvEmail").onclick = () => {
        shareEmail({
          to: doc.customer_email || "",
          subject: `${kind} ${doc.number} - ${biz.name || "Nest Books"}`,
          body: `Dear ${doc.customer_name},\n\nPlease find ${kind} ${doc.number} (${formatDate(doc.invoice_date)}).\nGrand Total: ${rupee(doc.grand_total)}\nBalance Due: ${rupee(bal)}\n\nRegards,\n${biz.name || "Nest Books"}`
        });
      };
      document.getElementById("actInvPay").onclick = () => {
        closeSheet();
        openRecordPaymentSheet("customer", { party_id: doc.customer_id, document_id: doc.id, amount: bal || doc.grand_total }, onChanged, ctx);
      };
      document.getElementById("actInvDup").onclick = async () => {
        const res = await api(`/api/invoices/${doc.id}/duplicate`, { method: "POST", body: "{}" });
        closeSheet();
        toast(`Duplicated as ${res.number}`);
        onChanged();
      };
      const cBtn = document.getElementById("actInvCancel");
      if (cBtn) {
        cBtn.onclick = async () => {
          const ok = await confirmDialog({ title: "Cancel Invoice", message: `Mark ${doc.number} as Cancelled?`, confirmLabel: "Cancel Invoice", danger: true });
          if (!ok) return;
          await api(`/api/invoices/${doc.id}/cancel`, { method: "POST", body: "{}" });
          closeSheet();
          toast("Invoice cancelled");
          onChanged();
        };
      }
      document.getElementById("actInvDel").onclick = async () => {
        const ok = await confirmDialog({ title: "Delete Invoice", message: `Move ${doc.number} to Restore Deleted Documents? Stock quantities will be restored.`, confirmLabel: "Delete", danger: true });
        if (!ok) return;
        await api(`/api/invoices/${doc.id}`, { method: "DELETE" });
        closeSheet();
        toast("Invoice moved to Restore Deleted Docs");
        onChanged();
      };
    }
  });
}

export async function renderQuotationsScreen(container, ctx) {
  let qSearch = "";
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" class="btn btn-sm btn-dark" id="qCreateBtn">+ New</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("qBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/quotations");
    draw(rows);
  }

  function draw(rows) {
    const filtered = rows.filter(r => !qSearch || String(r.number + r.customer_name).toLowerCase().includes(qSearch.toLowerCase()));
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations (${filtered.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="qCreateBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="qSearchInp" value="${esc(qSearch)}" placeholder="Search quotation or customer...">
        ${filtered.length ? filtered.map(r => `
          <div class="doc-card q-card" data-id="${r.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.customer_name)}</div><div class="text-xs muted">${esc(r.number)} · ${formatDate(r.quotation_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${rupee(r.grand_total)}</div><span class="${statusChipClass(r.status)}">${esc(r.status)}</span></div>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No quotations yet.</div>`}
      </div>`;

    document.getElementById("qBackBtn").onclick = () => ctx.back();
    document.getElementById("qCreateBtn").onclick = () => openCreateQuotationSheet(null, load, ctx);
    document.getElementById("qSearchInp").oninput = (e) => { qSearch = e.target.value; draw(rows); };
    document.querySelectorAll(".q-card").forEach(c => {
      c.onclick = () => openQuotationDetailSheet(Number(c.dataset.id), load, ctx);
    });
  }
  load();
}

async function openQuotationDetailSheet(id, onChanged, ctx) {
  const q = await api(`/api/quotations/${id}`);
  openSheet({
    title: `Quotation ${q.number}`,
    html: `
      <div class="doc-card" style="background:#f8fafc;margin-bottom:12px">
        <div class="fw-700">${esc(q.customer_name)}</div>
        <div class="text-xs muted">Date: ${formatDate(q.quotation_date)} · Total: <strong>${rupee(q.grand_total)}</strong></div>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="qPrintBtn">Preview / PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="qConvertBtn">${q.converted_invoice_id ? "Already Converted" : "Convert to Invoice"}</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="qEditBtn">Edit</button>
        <button type="button" class="btn btn-danger btn-sm" id="qDelBtn">Delete</button>
      </div>`,
    onOpen: () => {
      document.getElementById("qPrintBtn").onclick = () => printHtmlDocument(buildDocumentHtml(q, ctx.boot?.business, "Quotation"), q.number);
      const cBtn = document.getElementById("qConvertBtn");
      if (q.converted_invoice_id) cBtn.disabled = true;
      cBtn.onclick = async () => {
        const res = await api(`/api/quotations/${q.id}/convert`, { method: "POST", body: "{}" });
        closeSheet();
        toast(`Converted to Invoice ${res.number}`);
        onChanged();
      };
      document.getElementById("qEditBtn").onclick = () => openCreateQuotationSheet(q, onChanged, ctx);
      document.getElementById("qDelBtn").onclick = async () => {
        const ok = await confirmDialog({ title: "Delete Quotation", message: `Archive ${q.number}?`, confirmLabel: "Delete", danger: true });
        if (!ok) return;
        await api(`/api/quotations/${q.id}`, { method: "DELETE" });
        closeSheet();
        toast("Quotation moved to Restore Deleted Docs");
        onChanged();
      };
    }
  });
}

function openCreateQuotationSheet(existing, onSaved, ctx) {
  const customers = ctx.boot?.customers || [];
  const products = ctx.boot?.products || [];
  const firstProd = existing?.items?.[0] || products[0] || {};
  openSheet({
    title: existing ? `Edit ${existing.number}` : "Create Quotation",
    html: `
      <form id="qForm">
        <div class="field"><label>Customer</label><select class="select" name="customer_id">${customers.map(c => `<option value="${c.id}" ${String(c.id) === String(existing?.customer_id || "") ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></div>
        <div class="row-2">
          <div class="field"><label>Date</label><input class="input" type="date" name="quotation_date" value="${esc(existing?.quotation_date || today())}" required></div>
          <div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${esc(existing?.valid_until || addDays(today(), 15))}"></div>
        </div>
        <div class="field"><label>Product</label><select class="select" name="product_id">${products.map(p => `<option value="${p.id}" ${String(p.id) === String(firstProd.product_id || firstProd.id || "") ? "selected" : ""}>${esc(p.name)}</option>`).join("")}</select></div>
        <div class="row-2">
          <div class="field"><label>Quantity</label><input class="input" type="number" step="0.01" min="1" name="quantity" value="${firstProd.quantity || 1}" required></div>
          <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${firstProd.rate ?? firstProd.sale_price ?? 100}" required></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" value="${esc(existing?.notes || "")}"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Quotation</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("qForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(form).entries());
        const prod = products.find(p => String(p.id) === String(fd.product_id));
        const payload = {
          customer_id: Number(fd.customer_id),
          quotation_date: fd.quotation_date,
          valid_until: fd.valid_until,
          notes: fd.notes,
          items: [{ product_id: Number(fd.product_id), quantity: Number(fd.quantity), rate: Number(fd.rate), gst_rate: Number(prod?.gst_rate || 18) }]
        };
        if (existing) await api(`/api/quotations/${existing.id}`, { method: "PUT", body: JSON.stringify(payload) });
        else await api("/api/quotations", { method: "POST", body: JSON.stringify(payload) });
        closeSheet();
        toast("Quotation saved");
        onSaved();
      };
    }
  });
}

export async function renderModuleRecordScreen(container, ctx, { moduleKey, title }) {
  let q = "";
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${esc(title)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("modBackBtn").onclick = () => ctx.back();
    const rows = await api(`/api/module-records?module=${encodeURIComponent(moduleKey)}`);
    draw(rows);
  }

  function draw(rows) {
    const filtered = rows.filter(r => !q || String((r.title || "") + (r.party_name || "") + (r.doc_number || "")).toLowerCase().includes(q.toLowerCase()));
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${esc(title)} (${filtered.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${esc(q)}" placeholder="Search ${esc(title)}...">
        ${filtered.length ? filtered.map(r => `
          <div class="doc-card mod-rec-card" data-id="${r.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.title || r.doc_number || title)}</div><div class="text-xs muted">${esc(r.party_name || r.data?.party || "-")} · ${formatDate(r.record_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${rupee(r.amount)}</div><span class="${statusChipClass(r.status)}">${esc(r.status)}</span></div>
            </div>
            ${r.notes ? `<div class="text-xs muted">${esc(r.notes)}</div>` : ""}
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No ${esc(title)} records yet. Tap + New to add one.</div>`}
      </div>`;

    document.getElementById("modBackBtn").onclick = () => ctx.back();
    document.getElementById("modSearchInp").oninput = (e) => { q = e.target.value; draw(rows); };
    document.getElementById("modAddBtn").onclick = () => openModuleForm(null, rows);
    document.querySelectorAll(".mod-rec-card").forEach(el => {
      el.onclick = () => {
        const rec = rows.find(x => String(x.id) === el.dataset.id);
        if (rec) openModuleForm(rec, rows);
      };
    });
  }

  function openModuleForm(existing) {
    openSheet({
      title: existing ? `Edit ${title}` : `New ${title}`,
      html: `
        <form id="modRecForm">
          <div class="field"><label>Title / Reference</label><input class="input" name="title" value="${esc(existing?.title || "")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" value="${esc(existing?.doc_number || "")}"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${esc(existing?.record_date || today())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" value="${esc(existing?.party_name || "")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" value="${Number(existing?.amount || 0)}"></div>
          </div>
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft", "Active", "Pending", "Completed", "Cancelled"].map(s => `<option ${existing?.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>
          <div class="field"><label>Notes</label><textarea class="textarea" name="notes">${esc(existing?.notes || "")}</textarea></div>
          <div class="row-2">
            ${existing ? `<button type="button" class="btn btn-danger" id="modDelBtn">Delete</button>` : `<button type="button" class="btn btn-outline" onclick="document.getElementById('nbSheetBackdrop').remove()">Cancel</button>`}
            <button type="submit" class="btn btn-primary">Save</button>
          </div>
        </form>`,
      onOpen: () => {
        const form = document.getElementById("modRecForm");
        form.onsubmit = async (e) => {
          e.preventDefault();
          const payload = { module_key: moduleKey, ...Object.fromEntries(new FormData(form).entries()) };
          if (existing) await api(`/api/module-records/${existing.id}`, { method: "PUT", body: JSON.stringify(payload) });
          else await api("/api/module-records", { method: "POST", body: JSON.stringify(payload) });
          closeSheet();
          toast(`${title} saved`);
          load();
        };
        const dBtn = document.getElementById("modDelBtn");
        if (dBtn) {
          dBtn.onclick = async () => {
            await api(`/api/module-records/${existing.id}`, { method: "DELETE" });
            closeSheet();
            toast("Moved to Restore Deleted Docs");
            load();
          };
        }
      }
    });
  }

  load();
}

export async function renderPaymentsListScreen(container, ctx, partyType = "customer", title = "Payment Receipts") {
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${esc(title)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="pAddBtn">+ Record</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("pBackBtn").onclick = () => ctx.back();
    const rows = await api(`/api/payments?party_type=${partyType}`);
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${esc(title)} (${rows.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="pAddBtn">+ Record</button>
      </div>
      <div class="page-body">
        ${rows.length ? rows.map(p => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(p.party_name || "-")}</div><div class="text-xs muted">${formatDate(p.payment_date)} · ${esc(p.mode || "Bank")} ${p.reference ? `· ${esc(p.reference)}` : ""}</div></div>
              <strong style="color:${partyType === "customer" ? "#16a34a" : "#dc2626"}">${rupee(p.amount)}</strong>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No records yet.</div>`}
      </div>`;
    document.getElementById("pBackBtn").onclick = () => ctx.back();
    document.getElementById("pAddBtn").onclick = () => openRecordPaymentSheet(partyType, {}, load, ctx);
  }
  load();
}

export async function renderSalesOrdersScreen(container, ctx) {
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders</h1></div><button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("soBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/sales-orders");
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="soBackBtn">←</button><h1>Sales Orders (${rows.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="soAddBtn">+ New</button>
      </div>
      <div class="page-body">
        ${rows.length ? rows.map(r => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.customer_name)}</div><div class="text-xs muted">${esc(r.number)} · ${formatDate(r.order_date)}</div></div>
              <div style="text-align:right"><div class="fw-700">${rupee(r.grand_total)}</div><span class="${statusChipClass(r.status)}">${esc(r.status)}</span></div>
            </div>
            <div class="doc-actions-row">
              ${!r.converted_invoice_id ? `<button type="button" class="btn btn-primary btn-sm so-conv" data-id="${r.id}">Convert to Invoice</button>` : ""}
              <button type="button" class="btn btn-danger btn-sm so-del" data-id="${r.id}">Delete</button>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No Sales Orders yet.</div>`}
      </div>`;
    document.getElementById("soBackBtn").onclick = () => ctx.back();
    document.getElementById("soAddBtn").onclick = () => openCreateSalesOrderSheet(load, ctx);
    container.querySelectorAll(".so-conv").forEach(b => {
      b.onclick = async () => { await api(`/api/sales-orders/${b.dataset.id}/convert`, { method: "POST", body: "{}" }); toast("Converted to Invoice"); load(); };
    });
    container.querySelectorAll(".so-del").forEach(b => {
      b.onclick = async () => { await api(`/api/sales-orders/${b.dataset.id}`, { method: "DELETE" }); toast("Moved to trash"); load(); };
    });
  }
  load();
}

function openCreateSalesOrderSheet(onSaved, ctx) {
  const customers = ctx.boot?.customers || [];
  const products = ctx.boot?.products || [];
  openSheet({
    title: "Create Sales Order",
    html: `
      <form id="soForm">
        <div class="field"><label>Customer</label><select class="select" name="customer_id">${customers.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join("")}</select></div>
        <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" name="order_date" value="${today()}"></div><div class="field"><label>Due Date</label><input class="input" type="date" name="due_date" value="${addDays(today(), 10)}"></div></div>
        <div class="field"><label>Product</label><select class="select" name="product_id">${products.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join("")}</select></div>
        <div class="row-2"><div class="field"><label>Qty</label><input class="input" type="number" name="quantity" value="1" min="1"></div><div class="field"><label>Rate</label><input class="input" type="number" name="rate" value="${products[0]?.sale_price || 100}"></div></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("soForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        const f = Object.fromEntries(new FormData(form).entries());
        await api("/api/sales-orders", {
          method: "POST",
          body: JSON.stringify({
            customer_id: Number(f.customer_id),
            order_date: f.order_date,
            due_date: f.due_date,
            items: [{ product_id: Number(f.product_id), quantity: Number(f.quantity), rate: Number(f.rate) }]
          })
        });
        closeSheet();
        toast("Sales Order saved");
        onSaved();
      };
    }
  });
}
