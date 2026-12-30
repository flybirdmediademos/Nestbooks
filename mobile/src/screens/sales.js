import { api } from "../core/api.js";
import { GST_RATES, UNITS } from "../core/config.js";
import {
  esc, rupee, formatDate, today, addDays, matchesDateFilter, statusChipClass,
  skeletonCards, openSheet, closeSheet, openSearchPicker, confirmDialog,
  printHtmlDocument, shareDocumentPdf, mountScaledPdfPreview, sanitizePdfFilename, buildWhatsAppCaption, shareTextWhatsApp, shareEmail, toast
} from "../core/utils.js";
import { buildDocumentHtml, INVOICE_TEMPLATES, getActiveTemplate, setActiveTemplate } from "./invoicePrint.js";
import { openRecordPaymentSheet } from "./pay.js";

function renderTemplateBarHtml(activeTpl) {
  return `
    <div style="flex-shrink:0;background:#fff;border-bottom:1px solid #e2e8f0;padding:7px 12px;display:flex;align-items:center;gap:6px;overflow-x:auto">
      <span style="font-size:11.5px;font-weight:700;color:#475569;white-space:nowrap">Template:</span>
      ${INVOICE_TEMPLATES.map(t => {
        const active = activeTpl === t.key;
        return `<button type="button" class="draft-tpl-pill" data-tpl="${t.key}" style="border:1.5px solid ${active ? "#31398c" : "#cbd5e1"};background:${active ? "#31398c" : "#fff"};color:${active ? "#fff" : "#334155"};border-radius:999px;padding:4px 10px;font-size:11.5px;font-weight:700;white-space:nowrap;cursor:pointer">${t.label}</button>`;
      }).join("")}
    </div>`;
}

function wireDraftTemplateBar(barHost, kind, syncDocType, onChanged) {
  if (!barHost) return;
  const drawBar = () => {
    const activeTpl = getActiveTemplate(kind);
    barHost.innerHTML = renderTemplateBarHtml(activeTpl);
    barHost.querySelectorAll(".draft-tpl-pill").forEach(btn => {
      btn.onclick = () => {
        const nextTpl = setActiveTemplate(kind, btn.dataset.tpl);
        if (syncDocType) {
          api("/api/template-settings", {
            method: "PUT",
            body: JSON.stringify({ doc_type: syncDocType, template_key: nextTpl.toLowerCase() })
          }).catch(() => {});
        }
        drawBar();
        toast(`${nextTpl === "Classic" ? "Classic (Reference)" : nextTpl} template applied`);
        onChanged(nextTpl);
      };
    });
  };
  drawBar();
}

const DATE_RANGES = [
  { id: "all", label: "All Dates" },
  { id: "today", label: "Today" },
  { id: "month", label: "This Month" },
  { id: "30d", label: "30 Days" }
];

export async function renderInvoicesListScreen(container, ctx, mode = "all") {
  const stateKey = `invoices:${mode}`;
  const savedState = ctx.getScreenState ? ctx.getScreenState(stateKey, { activeChip: "All", dateRange: "all", searchQ: "" }) : {};
  let activeChip = savedState.activeChip || "All";
  let dateRange = savedState.dateRange || "all";
  let searchQ = savedState.searchQ || "";
  let pageLimit = 25;
  const saveFilters = () => ctx.setScreenState?.(stateKey, { activeChip, dateRange, searchQ });

  async function load() {
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${mode === "retail" ? "Retail Invoices" : "Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:15px" id="invListCreateBtn">📝 Create New</button>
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

  function badgeClass(status) {
    const s = String(status || "").toLowerCase();
    if (s === "paid") return "ref-badge-status paid";
    if (s === "partial") return "ref-badge-status partial";
    if (s === "draft" || s === "cancelled") return "ref-badge-status draft";
    return "ref-badge-status";
  }

  function draw(allRows) {
    const filtered = allRows.filter(r => {
      if (activeChip === "E-Invoices" && !String(r.invoice_type || "").toLowerCase().includes("e-invoice") && !r.irn) return false;
      if (activeChip === "Export Invoices" && !String(r.invoice_type || "").toLowerCase().includes("export")) return false;
      if (["Unpaid", "Partial", "Paid", "Draft", "Cancelled"].includes(activeChip) && String(r.status) !== activeChip) return false;
      if (!matchesDateFilter(r.invoice_date, dateRange)) return false;
      if (searchQ.trim()) {
        const q = searchQ.toLowerCase();
        return String(r.number || "").toLowerCase().includes(q) || String(r.customer_name || "").toLowerCase().includes(q);
      }
      return true;
    });
    const visible = filtered.slice(0, pageLimit);

    if (mode === "retail" && !allRows.length) {
      container.innerHTML = `
        <div class="sub-header yellow-top">
          <div class="sub-header-left">
            <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
            <h1>Retail Invoices</h1>
          </div>
          <button type="button" style="color:#111827;font-size:15px;font-weight:500" id="invListCreateBtn">Create New</button>
        </div>
        <div class="ret-empty-state" id="retEmptyTapArea">
          <div><strong id="retTapHereBtn" style="color:#111827;cursor:pointer">Tap here</strong> to create your<br>first Retail Invoice<br>or<br>Use <strong style="color:#111827">Create New</strong> button in<br>the top</div>
        </div>`;
      document.getElementById("invListBackBtn").onclick = () => ctx.back();
      document.getElementById("invListCreateBtn").onclick = () => ctx.navigate("invoice-create", { invoiceType: "Retail" });
      document.getElementById("retTapHereBtn").onclick = () => ctx.navigate("invoice-create", { invoiceType: "Retail" });
      document.getElementById("retEmptyTapArea").onclick = () => ctx.navigate("invoice-create", { invoiceType: "Retail" });
      return;
    }

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invListBackBtn">←</button>
          <h1>${mode === "retail" ? "Retail Invoices" : "Invoices"}</h1>
        </div>
        <button type="button" class="ref-rec-pay-btn" style="color:#111827;font-size:14px;font-weight:700" id="invListCreateBtn">${mode === "retail" ? "Create New" : "📝 Create New"}</button>
      </div>

      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span style="color:#94a3b8;font-size:16px">🔍</span>
            <input id="invSearchInput" value="${esc(searchQ)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invFilterSlidersBtn" aria-label="Filters">🎛</button>
        </div>

        <div class="ref-chip-row">
          ${["All", "E-Invoices", "Export Invoices", "Unpaid", "Paid", "Partial", "Draft"].map(s => `<button type="button" class="ref-chip ${activeChip === s ? "active" : ""}" data-ichip="${s}">${s}</button>`).join("")}
        </div>

        ${visible.length ? visible.map(r => {
          const bal = Math.max(0, Number(r.grand_total) - Number(r.paid_amount || 0));
          return `
          <div class="ref-inv-card" data-id="${r.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div style="font-size:16px;font-weight:600;color:#111827;flex:1;line-height:1.3">${esc(r.customer_name || "Customer")}</div>
              <div style="font-size:16px;font-weight:700;color:#111827;white-space:nowrap">₹ ${new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(r.grand_total || 0))}</div>
            </div>
            <div class="flex-between" style="align-items:center">
              <div>
                <div style="font-size:14px;font-weight:700;color:#111827">${esc(r.number)}</div>
                <div class="text-xs muted" style="margin-top:2px">${formatDate(r.invoice_date)}</div>
              </div>
              <span class="${badgeClass(r.status)}">${esc(r.status || "Unpaid")}</span>
            </div>
            <div class="ref-inv-card-foot">
              <button type="button" class="ref-rec-pay-btn inv-card-pay" data-id="${r.id}" data-cid="${r.customer_id}" data-bal="${bal}">
                <span>🧾</span>
                <span>${bal <= 0 && r.status === "Paid" ? "View Receipt / PDF" : "Record Payment"}</span>
              </button>
              <button type="button" class="inv-card-more" data-id="${r.id}" style="font-size:20px;padding:2px 8px;color:#334155">⋮</button>
            </div>
          </div>`;
        }).join("") : `<div class="section-card muted" style="text-align:center;padding:28px">No invoices yet. Tap <strong>Create New</strong> above.</div>`}

        ${filtered.length > visible.length ? `<button type="button" class="btn btn-outline" id="loadMoreInvBtn">Load More (${filtered.length - visible.length} remaining)</button>` : ""}
      </div>`;

    document.getElementById("invListBackBtn").onclick = () => ctx.back();
    document.getElementById("invListCreateBtn").onclick = () => ctx.navigate("invoice-create", { invoiceType: mode === "retail" ? "Retail" : "Tax" });
    document.getElementById("invSearchInput").oninput = (e) => { searchQ = e.target.value; saveFilters(); draw(allRows); };
    document.querySelectorAll("[data-ichip]").forEach(b => { b.onclick = () => { activeChip = b.dataset.ichip; saveFilters(); draw(allRows); }; });
    const lm = document.getElementById("loadMoreInvBtn");
    if (lm) lm.onclick = () => { pageLimit += 25; draw(allRows); };

    document.getElementById("invFilterSlidersBtn").onclick = () => {
      openSheet({
        title: "Filter Invoices",
        html: `
          <div class="field"><label>Date Range</label>
            <div class="filter-chips">
              ${DATE_RANGES.map(d => `<button type="button" class="filter-chip ${dateRange === d.id ? "active" : ""}" data-fdr="${d.id}">${d.label}</button>`).join("")}
            </div>
          </div>
          <div class="field"><label>Status</label>
            <div class="filter-chips">
              ${["All", "Unpaid", "Partial", "Paid", "Draft", "Cancelled"].map(s => `<button type="button" class="filter-chip ${activeChip === s ? "active" : ""}" data-fst="${s}">${s}</button>`).join("")}
            </div>
          </div>`,
        onOpen: () => {
          document.querySelectorAll("[data-fdr]").forEach(b => { b.onclick = () => { dateRange = b.dataset.fdr; saveFilters(); closeSheet(); draw(allRows); }; });
          document.querySelectorAll("[data-fst]").forEach(b => { b.onclick = () => { activeChip = b.dataset.fst; saveFilters(); closeSheet(); draw(allRows); }; });
        }
      });
    };

    document.querySelectorAll(".ref-inv-card").forEach(card => {
      card.onclick = (e) => {
        if (e.target.closest(".inv-card-pay") || e.target.closest(".inv-card-more")) return;
        openInvoiceDraftOverlay(Number(card.dataset.id), ctx, { onDone: load });
      };
    });
    document.querySelectorAll(".inv-card-pay").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const bal = Number(btn.dataset.bal || 0);
        if (bal <= 0) {
          openInvoiceDraftOverlay(Number(btn.dataset.id), ctx, { onDone: load });
          return;
        }
        openRecordPaymentSheet("customer", { party_id: Number(btn.dataset.cid), document_id: Number(btn.dataset.id), amount: bal }, load, ctx);
      };
    });
    document.querySelectorAll(".inv-card-more").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        openInvoiceDetailSheet(Number(btn.dataset.id), load, ctx);
      };
    });
  }

  load();
}

export async function openInvoiceDraftOverlay(id, ctx, { onDone } = {}) {
  const existingOv = document.getElementById("nbDraftOverlay");
  if (existingOv) existingOv.remove();

  const doc = await api(`/api/invoices/${id}`);
  const biz = ctx.boot?.business || {};
  const kind = doc.invoice_type === "Retail" ? "Retail Invoice" : doc.invoice_type === "Proforma" ? "Proforma Invoice" : "Tax Invoice";
  let html = buildDocumentHtml(doc, biz, kind);
  const bal = Math.max(0, Number(doc.grand_total) - Number(doc.paid_amount || 0));

  const ov = document.createElement("div");
  ov.id = "nbDraftOverlay";
  ov.className = "ref-overlay-page";
  ov.style.cssText = "height:100vh;overflow:hidden;padding-bottom:0;";
  ov.innerHTML = `
    <div class="sub-header yellow-top" style="flex-shrink:0">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="draftCloseBtn">←</button>
        <h1>${esc(doc.number)} (${esc(doc.status || "Draft")})</h1>
      </div>
      <button type="button" class="btn btn-sm btn-dark" id="draftEditTopBtn">Edit</button>
    </div>
    <div id="draftTplBarHost"></div>
    <div id="draftPdfViewport" style="flex:1;min-height:0;background:#e2e8f0;padding:10px;display:flex;flex-direction:column;overflow:hidden"></div>
    <div style="flex-shrink:0;background:#fff;border-top:1px solid #e2e8f0;padding:10px 14px calc(12px + var(--safe-bottom));box-shadow:0 -4px 14px rgba(15,23,42,0.08)">
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="draftPrintBtn">Download / Print PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="draftWaBtn">WhatsApp</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-primary" id="draftSharePdfBtn">Send PDF</button>
        <button type="button" class="btn btn-outline" id="draftDoneBtn">Done</button>
      </div>
    </div>`;
  document.body.appendChild(ov);

  const viewport = document.getElementById("draftPdfViewport");
  let cleanupPreview = mountScaledPdfPreview(viewport, html);

  wireDraftTemplateBar(document.getElementById("draftTplBarHost"), kind, "invoice", (tpl) => {
    html = buildDocumentHtml(doc, biz, kind, tpl);
    cleanupPreview();
    cleanupPreview = mountScaledPdfPreview(viewport, html);
  });

  const closeOverlay = () => {
    cleanupPreview();
    ov.remove();
    if (onDone) onDone();
  };
  document.getElementById("draftCloseBtn").onclick = closeOverlay;
  document.getElementById("draftDoneBtn").onclick = closeOverlay;
  document.getElementById("draftEditTopBtn").onclick = () => {
    cleanupPreview();
    ov.remove();
    ctx.navigate("invoice-create", { editId: doc.id });
  };
  document.getElementById("draftPrintBtn").onclick = () => printHtmlDocument(html, doc.number);
  const draftPdfPrefix = doc.invoice_type === "Retail" ? "retail_invoice" : doc.invoice_type === "Proforma" ? "proforma_invoice" : "invoice";
  const draftPdfFile = sanitizePdfFilename(draftPdfPrefix, doc.number, doc.customer_name || biz.name);
  const draftWaCaption = buildWhatsAppCaption(doc.customer_name || biz.name, biz.name);
  document.getElementById("draftSharePdfBtn").onclick = () => shareDocumentPdf({
    html,
    filename: draftPdfFile,
    title: `${kind} ${doc.number}`,
    text: draftWaCaption,
    phone: doc.customer_phone || ""
  });
  document.getElementById("draftWaBtn").onclick = () => shareDocumentPdf({
    html,
    filename: draftPdfFile,
    title: `${kind} ${doc.number}`,
    text: draftWaCaption,
    phone: doc.customer_phone || "",
    preferWhatsApp: true
  });
}

async function openInvoiceDetailSheet(id, onChanged, ctx) {
  const doc = await api(`/api/invoices/${id}`);
  const biz = ctx.boot?.business || {};
  const bal = Math.max(0, Number(doc.grand_total) - Number(doc.paid_amount || 0));
  const kind = doc.invoice_type === "Retail" ? "Retail Invoice" : doc.invoice_type === "Proforma" ? "Proforma Invoice" : "Tax Invoice";
  const payments = doc.payments || [];

  openSheet({
    title: `${doc.number} (${doc.status})`,
    html: `
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700" style="font-size:15px">${esc(doc.customer_name)}</div>
        <div class="text-xs muted">Date: ${formatDate(doc.invoice_date)} · Due: ${formatDate(doc.due_date)} · ${esc(doc.invoice_type || "Tax")}</div>
        <div class="text-xs muted" style="margin-top:4px">Grand Total: <strong>${rupee(doc.grand_total)}</strong> · Paid: <strong>${rupee(doc.paid_amount || 0)}</strong> · Balance: <strong style="color:#dc2626">${rupee(bal)}</strong></div>
      </div>

      ${(doc.items || []).length ? `
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${doc.items.length})</div>
          ${doc.items.slice(0, 5).map(i => `
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${esc(i.product_name || i.description || "Item")} × ${i.quantity} ${esc(i.unit || "")}</span>
              <strong>${rupee(i.total)}</strong>
            </div>`).join("")}
        </div>` : ""}

      ${payments.length ? `
        <div style="margin-bottom:10px;border:1px solid #dcfce7;border-radius:10px;padding:8px 10px;background:#f0fdf4">
          <div class="text-xs fw-700" style="color:#15803d;margin-bottom:4px">PAYMENTS RECORDED (${payments.length})</div>
          ${payments.map(p => `
            <div class="flex-between text-xs" style="padding:2px 0">
              <span>${formatDate(p.payment_date)} · ${esc(p.payment_mode || p.mode || "UPI")}</span>
              <strong style="color:#15803d">${rupee(p.amount)}</strong>
            </div>`).join("")}
        </div>` : ""}

      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="actInvPrint">Preview / PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="actInvEdit">Edit Invoice</button>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="actInvWa">WhatsApp Share</button>
        <button type="button" class="btn btn-outline btn-sm" id="actInvEmail">Email Share</button>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="actInvPay" ${bal <= 0 ? "disabled" : ""}>${bal <= 0 ? "Fully Paid" : "Record Payment"}</button>
        <button type="button" class="btn btn-outline btn-sm" id="actInvDup">Duplicate</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="actInvShareFile">Share File</button>
        <button type="button" class="btn btn-danger btn-sm" id="actInvDel">Delete</button>
      </div>
      ${doc.status !== "Cancelled" ? `<button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:8px" id="actInvCancel">Cancel Invoice</button>` : ""}`,
    onOpen: () => {
      const getLatestHtml = () => buildDocumentHtml(doc, biz, kind);
      const pdfPrefix = doc.invoice_type === "Retail" ? "retail_invoice" : doc.invoice_type === "Proforma" ? "proforma_invoice" : "invoice";
      const pdfFile = sanitizePdfFilename(pdfPrefix, doc.number, doc.customer_name || biz.name);
      const waCaption = buildWhatsAppCaption(doc.customer_name || biz.name, biz.name);
      document.getElementById("actInvPrint").onclick = () => printHtmlDocument(getLatestHtml(), doc.number);
      document.getElementById("actInvShareFile").onclick = () => shareDocumentPdf({
        html: getLatestHtml(),
        filename: pdfFile,
        title: `${kind} ${doc.number}`,
        text: waCaption,
        phone: doc.customer_phone || ""
      });
      document.getElementById("actInvEdit").onclick = () => {
        closeSheet();
        ctx.navigate("invoice-create", { editId: doc.id });
      };
      document.getElementById("actInvWa").onclick = () => shareDocumentPdf({
        html: getLatestHtml(),
        filename: pdfFile,
        title: `${kind} ${doc.number}`,
        text: waCaption,
        phone: doc.customer_phone || "",
        preferWhatsApp: true
      });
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
        await ctx.reloadBoot();
        onChanged();
      };
    }
  });
}

export async function renderQuotationsScreen(container, ctx) {
  const savedQState = ctx.getScreenState ? ctx.getScreenState("quotations", { qSearch: "", qStatus: "All", dateRange: "all", showFilters: false }) : {};
  let qSearch = savedQState.qSearch || "";
  let qStatus = savedQState.qStatus || "All";
  let dateRange = savedQState.dateRange || "all";
  let showFilters = Boolean(savedQState.showFilters);
  const saveQFilters = () => ctx.setScreenState?.("quotations", { qSearch, qStatus, dateRange, showFilters });

  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div><button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("qBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/quotations");
    draw(rows);
  }

  function matchQuotationStatus(status, filter) {
    const s = String(status || "Pending");
    if (filter === "All") return true;
    if (filter === "Pending") return s === "Pending" || s === "Draft" || s === "Sent";
    if (filter === "Accepted") return s === "Accepted" || s === "Converted";
    if (filter === "Cancelled") return s === "Cancelled" || s === "Rejected";
    return s === filter;
  }

  function draw(rows) {
    const filtered = rows.filter(r => {
      if (!matchQuotationStatus(r.status, qStatus)) return false;
      if (!matchesDateFilter(r.quotation_date, dateRange)) return false;
      if (qSearch && !String((r.number || "") + (r.customer_name || "")).toLowerCase().includes(qSearch.toLowerCase())) return false;
      return true;
    });
    const isEmptyAll = !rows.length && !qSearch && qStatus === "All" && dateRange === "all";

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="qBackBtn">←</button><h1>Quotations</h1></div>
        <button type="button" id="qCreateBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="qSearchInp" value="${esc(qSearch)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="qToggleFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${showFilters ? `
          <div class="filter-chips" style="margin-bottom:8px">
            ${DATE_RANGES.map(d => `<button type="button" class="filter-chip ${dateRange === d.id ? "active" : ""}" data-qdr="${d.id}">${d.label}</button>`).join("")}
          </div>
        ` : ""}

        <div class="ref-chip-row">
          ${["All", "Pending", "Accepted", "Cancelled"].map(s => `<button type="button" class="ref-chip ${qStatus === s ? "active" : ""}" data-qst="${s}">${s}</button>`).join("")}
        </div>

        ${isEmptyAll ? `
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:34px 16px 24px;text-align:center">
            <svg width="132" height="120" viewBox="0 0 140 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="70" cy="60" r="46" fill="#EFE4D2"/>
              <rect x="28" y="88" width="76" height="14" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
              <path d="M52 72H59V88H52V72Z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
              <path d="M59 75C62 75 62 82 59 82" stroke="#94A3B8" stroke-width="1.2"/>
              <path d="M55 68C54 62 58 60 56 54" stroke="#CBD5E1" stroke-width="1.5" stroke-linecap="round"/>
              <path d="M78 30L94 30L91 52H81L78 30Z" fill="#FFFFFF"/>
              <path d="M80 52L76 72L84 72L87 52Z" fill="#1E40AF"/>
              <path d="M87 52L90 72L96 72L92 52Z" fill="#1D4ED8"/>
              <circle cx="86" cy="23" r="6" fill="#FDBA74"/>
              <path d="M62 86L95 26L101 29L68 89L60 92L62 86Z" fill="#F5B82E" stroke="#B45309" stroke-width="1.2"/>
            </svg>
            <div style="font-size:20px;font-weight:500;color:#111827;margin-top:8px">Create your first Quotation</div>
            <svg width="70" height="110" viewBox="0 0 70 110" fill="none" style="margin:8px 0">
              <path d="M18 6 C 48 26, 48 68, 22 66 C 12 65, 16 48, 30 56 C 42 63, 44 82, 42 100" stroke="#F5C518" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
              <path d="M35 92 L42 103 L49 92" stroke="#F5C518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <button type="button" class="btn btn-primary" id="qEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>Create Quotation</span>
            </button>
          </div>
        ` : filtered.length ? filtered.map(r => `
          <div class="ref-inv-card q-card" data-id="${r.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${esc(r.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${esc(r.number)} · ${formatDate(r.quotation_date)}${r.valid_until ? ` · Valid till ${formatDate(r.valid_until)}` : ""}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${rupee(r.grand_total)}</div>
                <span class="${statusChipClass(r.status)}" style="margin-top:4px;display:inline-block">${esc(r.status)}</span>
              </div>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No quotations match current filter.</div>`}
      </div>`;

    document.getElementById("qBackBtn").onclick = () => ctx.back();
    const goCreate = () => ctx.navigate("quotation-create");
    document.getElementById("qCreateBtn").onclick = goCreate;
    const emptyBtn = document.getElementById("qEmptyCreateBtn");
    if (emptyBtn) emptyBtn.onclick = goCreate;
    document.getElementById("qToggleFilterBtn").onclick = () => { showFilters = !showFilters; saveQFilters(); draw(rows); };
    document.getElementById("qSearchInp").oninput = (e) => { qSearch = e.target.value; saveQFilters(); draw(rows); };
    document.querySelectorAll("[data-qdr]").forEach(b => { b.onclick = () => { dateRange = b.dataset.qdr; saveQFilters(); draw(rows); }; });
    document.querySelectorAll("[data-qst]").forEach(b => { b.onclick = () => { qStatus = b.dataset.qst; saveQFilters(); draw(rows); }; });
    document.querySelectorAll(".q-card").forEach(c => {
      c.onclick = () => openQuotationDetailSheet(Number(c.dataset.id), load, ctx);
    });
  }
  load();
}

export async function openQuotationDraftOverlay(id, ctx, opts = {}) {
  const { onDone } = opts;
  const q = await api(`/api/quotations/${id}`);
  const biz = ctx.boot?.business || {};
  const html = buildDocumentHtml(q, biz, "Quotation");

  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";
  ov.style.cssText = "height:100vh;overflow:hidden;padding-bottom:0;";
  ov.innerHTML = `
    <div class="ref-overlay-header" style="background:#f5c518;position:static;flex-shrink:0">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="qDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">Quotation ${esc(q.number)}</h2>
      </div>
      <button type="button" id="qDraftEditTopBtn" style="font-size:14px;font-weight:600;color:#111827">Edit</button>
    </div>
    <div id="qDraftTplBarHost"></div>
    <div id="qDraftPdfViewport" style="flex:1;min-height:0;background:#e5e7eb;padding:10px;display:flex;flex-direction:column;overflow:hidden"></div>
    <div style="flex-shrink:0;background:#fff;border-top:1px solid #e2e8f0;padding:10px 14px calc(12px + var(--safe-bottom));box-shadow:0 -4px 14px rgba(15,23,42,0.08)">
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="qDraftPrintBtn">Download / Print PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="qDraftWaBtn">WhatsApp</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-primary" id="qDraftSharePdfBtn">Send PDF</button>
        <button type="button" class="btn btn-outline" id="qDraftDoneBtn">Done</button>
      </div>
    </div>`;
  document.body.appendChild(ov);

  let qHtml = html;
  const qViewport = document.getElementById("qDraftPdfViewport");
  let cleanupPreview = mountScaledPdfPreview(qViewport, qHtml);
  wireDraftTemplateBar(document.getElementById("qDraftTplBarHost"), "Quotation", "quotation", (tpl) => {
    qHtml = buildDocumentHtml(q, biz, "Quotation", tpl);
    cleanupPreview();
    cleanupPreview = mountScaledPdfPreview(qViewport, qHtml);
  });

  const closeOverlay = () => {
    cleanupPreview();
    ov.remove();
    if (onDone) onDone();
  };
  document.getElementById("qDraftCloseBtn").onclick = closeOverlay;
  document.getElementById("qDraftDoneBtn").onclick = closeOverlay;
  document.getElementById("qDraftEditTopBtn").onclick = () => {
    cleanupPreview();
    ov.remove();
    ctx.navigate("quotation-create", { editId: q.id });
  };
  document.getElementById("qDraftPrintBtn").onclick = () => printHtmlDocument(qHtml, q.number);
  const pdfFile = sanitizePdfFilename("quotation", q.number, q.customer_name || biz.name);
  const waCaption = buildWhatsAppCaption(q.customer_name || biz.name, biz.name);
  document.getElementById("qDraftSharePdfBtn").onclick = () => shareDocumentPdf({
    html: qHtml,
    filename: pdfFile,
    title: `Quotation ${q.number}`,
    text: waCaption,
    phone: q.customer_phone || ""
  });
  document.getElementById("qDraftWaBtn").onclick = () => shareDocumentPdf({
    html: qHtml,
    filename: pdfFile,
    title: `Quotation ${q.number}`,
    text: waCaption,
    phone: q.customer_phone || "",
    preferWhatsApp: true
  });
}

async function openQuotationDetailSheet(id, onChanged, ctx) {
  const q = await api(`/api/quotations/${id}`);
  const biz = ctx.boot?.business || {};
  openSheet({
    title: `Quotation ${q.number}`,
    html: `
      <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
        <div class="fw-700">${esc(q.customer_name)}</div>
        <div class="text-xs muted">Date: ${formatDate(q.quotation_date)} · Valid: ${formatDate(q.valid_until)} · Total: <strong>${rupee(q.grand_total)}</strong></div>
      </div>
      ${(q.items || []).length ? `
        <div style="margin-bottom:10px;border:1px solid #e2e8f0;border-radius:10px;padding:8px 10px;background:#fff">
          <div class="text-xs fw-700 muted" style="margin-bottom:4px">ITEMS (${q.items.length})</div>
          ${q.items.map(i => `<div class="flex-between text-xs" style="padding:2px 0"><span>${esc(i.product_name || "Item")} × ${i.quantity}</span><strong>${rupee(i.total)}</strong></div>`).join("")}
        </div>` : ""}
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-primary btn-sm" id="qPrintBtn">Preview / PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="qConvertBtn">${q.converted_invoice_id ? "Converted" : "Convert to Invoice"}</button>
      </div>
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="qWaBtn">WhatsApp</button>
        <button type="button" class="btn btn-outline btn-sm" id="qMailBtn">Email</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-outline btn-sm" id="qEditBtn">Edit</button>
        <button type="button" class="btn btn-danger btn-sm" id="qDelBtn">Delete</button>
      </div>`,
    onOpen: () => {
      document.getElementById("qPrintBtn").onclick = () => printHtmlDocument(buildDocumentHtml(q, biz, "Quotation"), q.number);
      const cBtn = document.getElementById("qConvertBtn");
      if (q.converted_invoice_id) cBtn.disabled = true;
      cBtn.onclick = async () => {
        const res = await api(`/api/quotations/${q.id}/convert`, { method: "POST", body: "{}" });
        closeSheet();
        toast(`Converted to Invoice ${res.number}`);
        await ctx.reloadBoot();
        onChanged();
      };
      document.getElementById("qWaBtn").onclick = () => shareDocumentPdf({
        html: buildDocumentHtml(q, biz, "Quotation"),
        filename: sanitizePdfFilename("quotation", q.number, q.customer_name || biz.name),
        title: `Quotation ${q.number}`,
        text: buildWhatsAppCaption(q.customer_name || biz.name, biz.name),
        phone: q.customer_phone || "",
        preferWhatsApp: true
      });
      document.getElementById("qMailBtn").onclick = () => {
        shareEmail({
          subject: `Quotation ${q.number} - ${biz.name || "Nest Books"}`,
          body: `Dear ${q.customer_name},\n\nPlease find Quotation ${q.number} for ${rupee(q.grand_total)}.\n\nRegards,\n${biz.name || "Nest Books"}`
        });
      };
      document.getElementById("qEditBtn").onclick = () => {
        closeSheet();
        ctx.navigate("quotation-create", { editId: q.id });
      };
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
  const state = {
    customer_id: existing?.customer_id || customers[0]?.id || "",
    quotation_date: existing?.quotation_date || today(),
    valid_until: existing?.valid_until || addDays(today(), 15),
    status: existing?.status || "Draft",
    notes: existing?.notes || "",
    items: (existing?.items?.length ? existing.items : (products[0] ? [{
      product_id: products[0].id, product_name: products[0].name,
      quantity: 1, rate: Number(products[0].sale_price || 100), discount_rate: 0, gst_rate: Number(products[0].gst_rate ?? 18)
    }] : [])).map(i => ({
      product_id: i.product_id || i.id,
      product_name: i.product_name || i.name || "Item",
      quantity: Number(i.quantity || 1),
      rate: Number(i.rate ?? i.sale_price ?? 100),
      discount_rate: Number(i.discount_rate || 0),
      gst_rate: Number(i.gst_rate ?? 18)
    }))
  };

  function calcTotal() {
    return state.items.reduce((sum, it) => {
      const taxable = Math.max(0, Number(it.quantity || 0) * Number(it.rate || 0) * (1 - Number(it.discount_rate || 0) / 100));
      return sum + taxable * (1 + Number(it.gst_rate || 0) / 100);
    }, 0);
  }

  function renderSheet() {
    const cust = customers.find(c => String(c.id) === String(state.customer_id));
    openSheet({
      title: existing ? `Edit ${existing.number}` : "Create Quotation",
      html: `
        <form id="qForm">
          <div class="flex-between" style="margin-bottom:4px">
            <label class="text-xs fw-700 muted">Customer</label>
            <button type="button" class="section-link" id="qPickCustBtn">Search Customer</button>
          </div>
          <div class="field"><select class="select" id="qCustSel">${customers.map(c => `<option value="${c.id}" ${String(c.id) === String(state.customer_id) ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></div>
          <div class="row-2">
            <div class="field"><label>Date</label><input class="input" type="date" id="qDateInp" value="${esc(state.quotation_date)}" required></div>
            <div class="field"><label>Valid Until</label><input class="input" type="date" id="qValidInp" value="${esc(state.valid_until)}"></div>
          </div>
          <div class="field"><label>Status</label><select class="select" id="qStatSel">${["Draft", "Sent", "Accepted", "Rejected"].map(s => `<option ${state.status === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>

          <div class="flex-between" style="margin:6px 0">
            <strong class="text-sm">Items (${state.items.length})</strong>
            <button type="button" class="section-link" id="qAddItemBtn">+ Add Item</button>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${state.items.map((it, idx) => `
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:6px">
                  <button type="button" class="text-xs fw-700 q-pick-item" data-idx="${idx}">${esc(it.product_name)} ▾</button>
                  <button type="button" class="text-xs fw-700 q-rem-item" data-idx="${idx}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input q-qty" data-idx="${idx}" type="number" step="0.01" min="0.01" value="${it.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate (₹)</label><input class="input q-rate" data-idx="${idx}" type="number" step="0.01" min="0" value="${it.rate}"></div>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Disc %</label><input class="input q-disc" data-idx="${idx}" type="number" step="0.01" min="0" value="${it.discount_rate}"></div>
                  <div class="field" style="margin:0"><label>GST %</label><select class="select q-gst" data-idx="${idx}">${GST_RATES.map(r => `<option value="${r}" ${Number(it.gst_rate) === r ? "selected" : ""}>${r}%</option>`).join("")}</select></div>
                </div>
              </div>`).join("")}
          </div>

          <div class="field"><label>Notes</label><input class="input" id="qNotesInp" value="${esc(state.notes)}" placeholder="${cust ? `Terms for ${cust.name}` : "Optional notes"}"></div>
          <div class="flex-between" style="margin-bottom:10px;padding:8px 12px;background:#171022;color:#fff;border-radius:10px">
            <span class="text-sm">Estimated Total</span>
            <strong id="qTotalPreview" style="color:#f5c518">${rupee(calcTotal())}</strong>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Quotation</button>
        </form>`,
      onOpen: () => {
        document.getElementById("qPickCustBtn").onclick = () => openSearchPicker({
          title: "Pick Customer",
          items: customers,
          labelFn: (c) => c.name,
          subFn: (c) => c.phone || c.state || "",
          onSelect: (c) => { state.customer_id = c.id; renderSheet(); }
        });
        document.getElementById("qCustSel").onchange = (e) => { state.customer_id = e.target.value; };
        document.getElementById("qDateInp").onchange = (e) => { state.quotation_date = e.target.value; };
        document.getElementById("qValidInp").onchange = (e) => { state.valid_until = e.target.value; };
        document.getElementById("qStatSel").onchange = (e) => { state.status = e.target.value; };
        document.getElementById("qNotesInp").oninput = (e) => { state.notes = e.target.value; };
        document.getElementById("qAddItemBtn").onclick = () => openSearchPicker({
          title: "Add Quotation Product",
          items: products,
          labelFn: (p) => p.name,
          subFn: (p) => `${rupee(p.sale_price || 0)} · GST ${p.gst_rate ?? 18}%`,
          onSelect: (p) => {
            state.items.push({ product_id: p.id, product_name: p.name, quantity: 1, rate: Number(p.sale_price || 0), discount_rate: 0, gst_rate: Number(p.gst_rate ?? 18) });
            renderSheet();
          }
        });
        document.querySelectorAll(".q-pick-item").forEach(b => {
          b.onclick = () => {
            const idx = Number(b.dataset.idx);
            openSearchPicker({
              title: "Select Product",
              items: products,
              labelFn: (p) => p.name,
              subFn: (p) => `${rupee(p.sale_price || 0)} · GST ${p.gst_rate ?? 18}%`,
              onSelect: (p) => {
                state.items[idx] = { ...state.items[idx], product_id: p.id, product_name: p.name, rate: Number(p.sale_price || 0), gst_rate: Number(p.gst_rate ?? 18) };
                renderSheet();
              }
            });
          };
        });
        document.querySelectorAll(".q-rem-item").forEach(b => {
          b.onclick = () => {
            if (state.items.length <= 1) return toast("At least 1 item required");
            state.items.splice(Number(b.dataset.idx), 1);
            renderSheet();
          };
        });
        const updateTotalText = () => { const el = document.getElementById("qTotalPreview"); if (el) el.textContent = rupee(calcTotal()); };
        document.querySelectorAll(".q-qty").forEach(el => { el.oninput = () => { state.items[Number(el.dataset.idx)].quantity = Number(el.value || 0); updateTotalText(); }; });
        document.querySelectorAll(".q-rate").forEach(el => { el.oninput = () => { state.items[Number(el.dataset.idx)].rate = Number(el.value || 0); updateTotalText(); }; });
        document.querySelectorAll(".q-disc").forEach(el => { el.oninput = () => { state.items[Number(el.dataset.idx)].discount_rate = Number(el.value || 0); updateTotalText(); }; });
        document.querySelectorAll(".q-gst").forEach(el => { el.onchange = () => { state.items[Number(el.dataset.idx)].gst_rate = Number(el.value || 0); updateTotalText(); }; });

        document.getElementById("qForm").onsubmit = async (e) => {
          e.preventDefault();
          if (!state.customer_id) return toast("Select a customer");
          if (!state.items.length) return toast("Add at least 1 product");
          const payload = {
            customer_id: Number(state.customer_id),
            quotation_date: state.quotation_date,
            valid_until: state.valid_until,
            status: state.status,
            notes: state.notes,
            items: state.items.map(i => ({ product_id: Number(i.product_id), quantity: Number(i.quantity), rate: Number(i.rate), discount_rate: Number(i.discount_rate || 0), gst_rate: Number(i.gst_rate || 0) }))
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
  renderSheet();
}

async function renderProformaInvoicesScreen(container, ctx) {
  const savedPState = ctx.getScreenState ? ctx.getScreenState("proforma", { q: "", dateRange: "all", showFilters: false }) : {};
  let q = savedPState.q || "";
  let dateRange = savedPState.dateRange || "all";
  let showFilters = Boolean(savedPState.showFilters);
  const saveFilters = () => ctx.setScreenState?.("proforma", { q, dateRange, showFilters });

  async function load() {
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("pfBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/invoices?type=Proforma");
    draw(rows);
  }

  function draw(rows) {
    const filtered = rows.filter(r => {
      if (!matchesDateFilter(r.invoice_date, dateRange)) return false;
      if (q && !String((r.number || "") + (r.customer_name || "")).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    const isEmptyAll = !rows.length && !q && dateRange === "all";

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="pfBackBtn">←</button>
          <h1>Proforma Invoices</h1>
        </div>
        <button type="button" id="pfCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="pfSearchInp" value="${esc(q)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="pfFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${showFilters ? `
          <div class="filter-chips" style="margin-bottom:8px">
            ${DATE_RANGES.map(d => `<button type="button" class="filter-chip ${dateRange === d.id ? "active" : ""}" data-pfdr="${d.id}">${d.label}</button>`).join("")}
          </div>
        ` : ""}

        ${isEmptyAll ? `
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:38px 16px 24px;text-align:center">
            <svg width="132" height="120" viewBox="0 0 140 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="70" cy="60" r="46" fill="#EFE4D2"/>
              <rect x="28" y="88" width="76" height="14" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
              <path d="M52 72H59V88H52V72Z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
              <path d="M59 75C62 75 62 82 59 82" stroke="#94A3B8" stroke-width="1.2"/>
              <path d="M55 68C54 62 58 60 56 54" stroke="#CBD5E1" stroke-width="1.5" stroke-linecap="round"/>
              <path d="M78 30L94 30L91 52H81L78 30Z" fill="#FFFFFF"/>
              <path d="M80 52L76 72L84 72L87 52Z" fill="#1E40AF"/>
              <path d="M87 52L90 72L96 72L92 52Z" fill="#1D4ED8"/>
              <circle cx="86" cy="23" r="6" fill="#FDBA74"/>
              <path d="M62 86L95 26L101 29L68 89L60 92L62 86Z" fill="#F5B82E" stroke="#B45309" stroke-width="1.2"/>
            </svg>
            <div style="font-size:20px;font-weight:500;color:#111827;margin-top:8px;line-height:1.35">Create your first Proforma<br>Invoice</div>
            <svg width="70" height="110" viewBox="0 0 70 110" fill="none" style="margin:8px 0">
              <path d="M18 6 C 48 26, 48 68, 22 66 C 12 65, 16 48, 30 56 C 42 63, 44 82, 42 100" stroke="#F5C518" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
              <path d="M35 92 L42 103 L49 92" stroke="#F5C518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <button type="button" class="btn btn-primary" id="pfEmptyCreateBtn" style="padding:12px 22px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>Create Proforma Invoice</span>
            </button>
          </div>
        ` : filtered.length ? filtered.map(r => `
          <div class="ref-inv-card pf-card" data-id="${r.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${esc(r.customer_name)}</div>
                <div class="text-xs muted" style="margin-top:3px">#${esc(r.number)} · ${formatDate(r.invoice_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${rupee(r.grand_total)}</div>
                <span class="${statusChipClass(r.status)}" style="margin-top:4px;display:inline-block">${esc(r.status || "Unpaid")}</span>
              </div>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No Proforma Invoices match current filter.</div>`}
      </div>`;

    document.getElementById("pfBackBtn").onclick = () => ctx.back();
    const goCreate = () => ctx.navigate("invoice-create", { invoiceType: "Proforma" });
    document.getElementById("pfCreateTopBtn").onclick = goCreate;
    const emptyBtn = document.getElementById("pfEmptyCreateBtn");
    if (emptyBtn) emptyBtn.onclick = goCreate;
    document.getElementById("pfFilterBtn").onclick = () => { showFilters = !showFilters; saveFilters(); draw(rows); };
    document.getElementById("pfSearchInp").oninput = (e) => { q = e.target.value; saveFilters(); draw(rows); };
    document.querySelectorAll("[data-pfdr]").forEach(b => { b.onclick = () => { dateRange = b.dataset.pfdr; saveFilters(); draw(rows); }; });
    document.querySelectorAll(".pf-card").forEach(c => {
      c.onclick = () => openInvoiceDetailSheet(Number(c.dataset.id), load, ctx);
    });
  }
  load();
}

const NOTE_CONFIGS = {
  "debit-notes": {
    moduleKey: "debit-notes",
    title: "Debit Notes",
    searchPlaceholder: "Search",
    subTabs: ["All", "Debit Notes", "Purchase Return"],
    subMatch: { "Debit Notes": "Debit Note", "Purchase Return": "Purchase Return" },
    emptyHeading: "Create Debit Note",
    ctaLabel: "Create Debit Note",
    invoiceType: "DebitNote",
    defaultSubType: "Debit Note",
    pdfPrefix: "debit_note",
    defaultDocPrefix: "DN"
  },
  "credit-notes": {
    moduleKey: "credit-notes",
    title: "Credit Notes",
    searchPlaceholder: "Search Credit Notes",
    subTabs: ["All", "Credit Notes", "Sales Return"],
    subMatch: { "Credit Notes": "Credit Note", "Sales Return": "Sales Return" },
    emptyHeading: "Create your first Credit Note",
    ctaLabel: "Create Credit Note",
    invoiceType: "CreditNote",
    defaultSubType: "Credit Note",
    pdfPrefix: "credit_note",
    defaultDocPrefix: "CN"
  },
  "delivery-challans": {
    moduleKey: "delivery-challans",
    title: "Delivery Challan",
    searchPlaceholder: "Search Challan",
    subTabs: ["All", "Delivery Challan", "Inward Delivery Challan"],
    subMatch: { "Delivery Challan": "Delivery Challan", "Inward Delivery Challan": "Inward Delivery Challan" },
    emptyHeading: "No Delivery challan create yet",
    emptyStyle: "challan",
    ctaLabel: "Create Delivery Challan",
    invoiceType: "DeliveryChallan",
    defaultSubType: "Delivery Challan",
    pdfPrefix: "delivery_challan",
    defaultDocPrefix: "DC"
  },
  "job-work": {
    moduleKey: "job-work",
    title: "Job Work",
    searchPlaceholder: "Search Job Work",
    subTabs: ["Job Work", "Job Work Return"],
    subMatch: { "Job Work": "Job Work", "Job Work Return": "Job Work Return" },
    emptyHeading: "No Job Work created yet",
    emptyStyle: "challan",
    ctaLabel: "Create Job Work",
    invoiceType: "JobWork",
    defaultSubType: "Job Work",
    pdfPrefix: "job_work",
    defaultDocPrefix: "JW"
  }
};

async function renderNoteModuleScreen(container, ctx, cfg) {
  const savedDState = ctx.getScreenState ? ctx.getScreenState(cfg.moduleKey, { q: "", subType: "All", dateRange: "all", showFilters: false }) : {};
  let q = savedDState.q || "";
  let subType = savedDState.subType || "All";
  let dateRange = savedDState.dateRange || "all";
  let showFilters = Boolean(savedDState.showFilters);
  const saveFilters = () => ctx.setScreenState?.(cfg.moduleKey, { q, subType, dateRange, showFilters });

  async function load() {
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${esc(cfg.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("dnBackBtn").onclick = () => ctx.back();
    const rows = await api(`/api/module-records?module=${encodeURIComponent(cfg.moduleKey)}`);
    draw(rows);
  }

  function draw(rows) {
    const filtered = rows.filter(r => {
      const dataObj = typeof r.data === "string" ? (() => { try { return JSON.parse(r.data); } catch { return {}; } })() : (r.data || {});
      const rSub = dataObj.sub_type || cfg.defaultSubType;
      if (subType !== "All" && cfg.subMatch[subType] && rSub !== cfg.subMatch[subType]) return false;
      if (!matchesDateFilter(r.record_date, dateRange)) return false;
      if (q && !String((r.doc_number || "") + (r.party_name || "") + (r.title || "")).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    const isEmptyAll = !rows.length && !q && subType === "All" && dateRange === "all";

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="dnBackBtn">←</button>
          <h1>${esc(cfg.title)}</h1>
        </div>
        <button type="button" id="dnCreateTopBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="dnSearchInp" value="${esc(q)}" placeholder="${esc(cfg.searchPlaceholder)}">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="dnFilterBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${showFilters ? `
          <div class="filter-chips" style="margin-bottom:8px">
            ${DATE_RANGES.map(d => `<button type="button" class="filter-chip ${dateRange === d.id ? "active" : ""}" data-dndr="${d.id}">${d.label}</button>`).join("")}
          </div>
        ` : ""}

        <div class="ref-chip-row">
          ${cfg.subTabs.map(s => `<button type="button" class="ref-chip ${subType === s ? "active" : ""}" data-dnst="${s}">${s}</button>`).join("")}
        </div>

        ${isEmptyAll ? (cfg.emptyStyle === "challan" ? `
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:56px 16px 24px;text-align:center">
            <svg width="160" height="110" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="20" y="48" width="44" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="10" y="64" width="54" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="30" y="80" width="38" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="122" y="34" width="38" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="128" y="52" width="42" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="124" y="70" width="32" height="10" rx="5" fill="#E5E7EB"/>
              <circle cx="163" cy="75" r="5" fill="#E5E7EB"/>
              <rect x="64" y="24" width="54" height="72" rx="6" fill="#F9FAFB" stroke="#D1D5DB" stroke-width="2" transform="rotate(-4 64 24)"/>
              <rect x="74" y="18" width="54" height="74" rx="6" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="2"/>
              <path d="M112 18V32H128" fill="#E5E7EB"/>
              <rect x="82" y="36" width="34" height="5" rx="2.5" fill="#E5E7EB"/>
              <rect x="82" y="48" width="36" height="5" rx="2.5" fill="#E5E7EB"/>
              <rect x="82" y="60" width="36" height="5" rx="2.5" fill="#E5E7EB"/>
              <rect x="82" y="72" width="26" height="5" rx="2.5" fill="#E5E7EB"/>
            </svg>
            <div style="font-size:14px;font-weight:500;color:#64748b;margin:14px 0 18px">${esc(cfg.emptyHeading)}</div>
            <button type="button" class="btn btn-primary" id="dnEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${esc(cfg.ctaLabel)}</span>
            </button>
          </div>
        ` : `
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:34px 16px 24px;text-align:center">
            <svg width="132" height="120" viewBox="0 0 140 130" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="70" cy="60" r="46" fill="#EFE4D2"/>
              <rect x="28" y="88" width="76" height="14" rx="4" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
              <path d="M52 72H59V88H52V72Z" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.2"/>
              <path d="M59 75C62 75 62 82 59 82" stroke="#94A3B8" stroke-width="1.2"/>
              <path d="M55 68C54 62 58 60 56 54" stroke="#CBD5E1" stroke-width="1.5" stroke-linecap="round"/>
              <path d="M78 30L94 30L91 52H81L78 30Z" fill="#FFFFFF"/>
              <path d="M80 52L76 72L84 72L87 52Z" fill="#1E40AF"/>
              <path d="M87 52L90 72L96 72L92 52Z" fill="#1D4ED8"/>
              <circle cx="86" cy="23" r="6" fill="#FDBA74"/>
              <path d="M62 86L95 26L101 29L68 89L60 92L62 86Z" fill="#F5B82E" stroke="#B45309" stroke-width="1.2"/>
            </svg>
            <div style="font-size:20px;font-weight:500;color:#111827;margin-top:8px">${esc(cfg.emptyHeading)}</div>
            <svg width="70" height="110" viewBox="0 0 70 110" fill="none" style="margin:8px 0">
              <path d="M18 6 C 48 26, 48 68, 22 66 C 12 65, 16 48, 30 56 C 42 63, 44 82, 42 100" stroke="#F5C518" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
              <path d="M35 92 L42 103 L49 92" stroke="#F5C518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <button type="button" class="btn btn-primary" id="dnEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${esc(cfg.ctaLabel)}</span>
            </button>
          </div>
        `) : filtered.length ? filtered.map(r => `
          <div class="ref-inv-card dn-card" data-id="${r.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${esc(r.party_name || r.title || "Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${esc(r.doc_number || `${cfg.defaultDocPrefix}-${r.id}`)} · ${formatDate(r.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${rupee(r.amount)}</div>
                <span class="${statusChipClass(r.status)}" style="margin-top:4px;display:inline-block">${esc(r.status || "Active")}</span>
              </div>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No ${esc(cfg.title)} match current filter.</div>`}
      </div>`;

    document.getElementById("dnBackBtn").onclick = () => ctx.back();
    const goCreate = () => ctx.navigate("invoice-create", { invoiceType: cfg.invoiceType });
    document.getElementById("dnCreateTopBtn").onclick = goCreate;
    const emptyBtn = document.getElementById("dnEmptyCreateBtn");
    if (emptyBtn) emptyBtn.onclick = goCreate;
    document.getElementById("dnFilterBtn").onclick = () => { showFilters = !showFilters; saveFilters(); draw(rows); };
    document.getElementById("dnSearchInp").oninput = (e) => { q = e.target.value; saveFilters(); draw(rows); };
    document.querySelectorAll("[data-dndr]").forEach(b => { b.onclick = () => { dateRange = b.dataset.dndr; saveFilters(); draw(rows); }; });
    document.querySelectorAll("[data-dnst]").forEach(b => { b.onclick = () => { subType = b.dataset.dnst; saveFilters(); draw(rows); }; });
    document.querySelectorAll(".dn-card").forEach(c => {
      c.onclick = () => {
        const rec = rows.find(x => String(x.id) === c.dataset.id);
        if (rec) openNoteDraftOverlay(rec, ctx, { moduleKey: cfg.moduleKey, onDone: load });
      };
    });
  }
  load();
}

export function openNoteDraftOverlay(rec, ctx, opts = {}) {
  const { onDone } = opts;
  const moduleKey = opts.moduleKey || rec.module_key || "debit-notes";
  const cfg = NOTE_CONFIGS[moduleKey] || NOTE_CONFIGS["debit-notes"];
  const biz = ctx.boot?.business || {};
  const extraData = typeof rec.data === "string" ? (() => { try { return JSON.parse(rec.data); } catch { return {}; } })() : (rec.data || {});
  const kindLabel = extraData.sub_type || cfg.defaultSubType;
  const items = Array.isArray(extraData.items) && extraData.items.length
    ? extraData.items
    : [{ product_name: rec.title || kindLabel, quantity: 1, unit: "NOS", rate: rec.amount, total: rec.amount }];
  const doc = {
    number: rec.doc_number || `${cfg.defaultDocPrefix}-${rec.id}`,
    invoice_date: rec.record_date,
    customer_name: rec.party_name || "Party",
    billing_address: extraData.billing_address || "",
    customer_gstin: extraData.customer_gstin || "",
    customer_phone: extraData.customer_phone || "",
    taxable_total: extraData.taxable_total ?? rec.amount,
    cgst_total: extraData.cgst_total || 0,
    sgst_total: extraData.sgst_total || 0,
    igst_total: extraData.igst_total || 0,
    grand_total: rec.amount,
    notes: rec.notes || "",
    terms_conditions: extraData.terms_conditions || "",
    items
  };
  const html = buildDocumentHtml(doc, biz, kindLabel);
  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";
  ov.style.cssText = "height:100vh;overflow:hidden;padding-bottom:0;";
  ov.innerHTML = `
    <div class="ref-overlay-header" style="background:#f5c518;position:static;flex-shrink:0">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="dnDraftCloseBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:18px;font-weight:700">${esc(kindLabel)} ${esc(doc.number)}</h2>
      </div>
      <button type="button" id="dnDraftEditBtn" style="font-size:14px;font-weight:600;color:#111827">Edit</button>
    </div>
    <div id="dnDraftTplBarHost"></div>
    <div id="dnDraftViewport" style="flex:1;min-height:0;background:#e5e7eb;padding:10px;display:flex;flex-direction:column;overflow:hidden"></div>
    <div style="flex-shrink:0;background:#fff;border-top:1px solid #e2e8f0;padding:10px 14px calc(12px + var(--safe-bottom));box-shadow:0 -4px 14px rgba(15,23,42,0.08)">
      <div class="row-2" style="margin-bottom:8px">
        <button type="button" class="btn btn-outline btn-sm" id="dnDraftPrintBtn">Download / Print PDF</button>
        <button type="button" class="btn btn-dark btn-sm" id="dnDraftWaBtn">WhatsApp</button>
      </div>
      <div class="row-2">
        <button type="button" class="btn btn-primary" id="dnDraftShareBtn">Send PDF</button>
        <button type="button" class="btn btn-outline" id="dnDraftDoneBtn">Done</button>
      </div>
    </div>`;
  document.body.appendChild(ov);
  let dnHtml = html;
  const dnViewport = ov.querySelector("#dnDraftViewport");
  let cleanupPreview = mountScaledPdfPreview(dnViewport, dnHtml);
  wireDraftTemplateBar(ov.querySelector("#dnDraftTplBarHost"), kindLabel, null, (tpl) => {
    dnHtml = buildDocumentHtml(doc, biz, kindLabel, tpl);
    cleanupPreview();
    cleanupPreview = mountScaledPdfPreview(dnViewport, dnHtml);
  });
  const closeOv = () => { cleanupPreview(); ov.remove(); if (onDone) onDone(); };
  ov.querySelector("#dnDraftCloseBtn").onclick = closeOv;
  ov.querySelector("#dnDraftDoneBtn").onclick = closeOv;
  ov.querySelector("#dnDraftEditBtn").onclick = () => { cleanupPreview(); ov.remove(); ctx.navigate("invoice-create", { invoiceType: cfg.invoiceType, editModuleId: rec.id }); };
  ov.querySelector("#dnDraftPrintBtn").onclick = () => printHtmlDocument(dnHtml, doc.number);
  const pdfFile = sanitizePdfFilename(cfg.pdfPrefix, doc.number, doc.customer_name || biz.name);
  const waCaption = buildWhatsAppCaption(doc.customer_name || biz.name, biz.name);
  ov.querySelector("#dnDraftShareBtn").onclick = () => shareDocumentPdf({ html: dnHtml, filename: pdfFile, title: `${kindLabel} ${doc.number}`, text: waCaption, phone: doc.customer_phone || "" });
  ov.querySelector("#dnDraftWaBtn").onclick = () => shareDocumentPdf({ html: dnHtml, filename: pdfFile, title: `${kindLabel} ${doc.number}`, text: waCaption, phone: doc.customer_phone || "", preferWhatsApp: true });
}

export function openDebitNoteDraftOverlay(rec, ctx, opts = {}) {
  return openNoteDraftOverlay(rec, ctx, { ...opts, moduleKey: "debit-notes" });
}

function openJobWorkSortFiltersModal(state, onApply) {
  let activeCat = "sort";
  let draft = { ...state };
  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";
  const cats = [
    ["sort", "Sort by"],
    ["date", "Date"],
    ["ret", "Job Work Return Status"],
    ["eway", "E-Waybill Status"],
    ["amt", "Job Work Amount"]
  ];

  function draw() {
    let rightHtml = "";
    const radioOpt = (id, lbl, cur) => `
      <button type="button" class="jwf-opt" data-v="${id}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${cur === id ? "#f5c518" : "transparent"};background:${cur === id ? "#fefce8" : "transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${cur === id ? "600" : "400"};color:#111827">
        <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${cur === id ? "#eab308" : "#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${cur === id ? `<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>` : ""}</span>
        <span>${lbl}</span>
      </button>`;

    if (activeCat === "sort") {
      rightHtml = [["latest", "Latest First"], ["oldest", "Oldest First"], ["high", "Amount (High to Low)"], ["low", "Amount (Low to High)"]].map(([id, lbl]) => radioOpt(id, lbl, draft.sortBy)).join("");
    } else if (activeCat === "date") {
      rightHtml = DATE_RANGES.map(d => radioOpt(d.id, d.label, draft.dateRange)).join("");
    } else if (activeCat === "ret") {
      rightHtml = ["All", "Pending", "Returned"].map(s => radioOpt(s, s, draft.retStatus)).join("");
    } else if (activeCat === "eway") {
      rightHtml = ["All", "Generated", "Not Generated"].map(s => radioOpt(s, s, draft.ewayStatus)).join("");
    } else {
      rightHtml = `
        <div class="field"><label>Min Amount (₹)</label><input class="input" type="number" id="jwfMin" value="${esc(draft.minAmt)}"></div>
        <div class="field"><label>Max Amount (₹)</label><input class="input" type="number" id="jwfMax" value="${esc(draft.maxAmt)}"></div>`;
    }

    ov.innerHTML = `
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e5e7eb">
        <h2 style="margin:0;font-size:19px;font-weight:500">Sort and Filters</h2>
        <button type="button" id="jwfCloseBtn" style="font-size:22px;color:#374151">✕</button>
      </div>
      <div style="flex:1;display:flex;padding-top:56px;padding-bottom:76px;background:#fff;overflow:hidden">
        <div style="width:136px;border-right:1px solid #e5e7eb;background:#fff">
          ${cats.map(([id, lbl]) => `
            <button type="button" class="jwf-cat" data-cat="${id}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;line-height:1.35;font-weight:${activeCat === id ? "700" : "400"};background:${activeCat === id ? "#fefce8" : "#fff"};color:${activeCat === id ? "#111827" : "#4b5563"}">${lbl}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${rightHtml}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="jwfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="jwfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`;

    ov.querySelector("#jwfCloseBtn").onclick = () => ov.remove();
    ov.querySelectorAll(".jwf-cat").forEach(b => { b.onclick = () => { activeCat = b.dataset.cat; draw(); }; });
    ov.querySelectorAll(".jwf-opt").forEach(b => {
      b.onclick = () => {
        const v = b.dataset.v;
        if (activeCat === "sort") draft.sortBy = v;
        else if (activeCat === "date") draft.dateRange = v;
        else if (activeCat === "ret") draft.retStatus = v;
        else if (activeCat === "eway") draft.ewayStatus = v;
        draw();
      };
    });
    const minEl = ov.querySelector("#jwfMin");
    if (minEl) minEl.oninput = (e) => { draft.minAmt = e.target.value; };
    const maxEl = ov.querySelector("#jwfMax");
    if (maxEl) maxEl.oninput = (e) => { draft.maxAmt = e.target.value; };
    ov.querySelector("#jwfClearBtn").onclick = () => {
      draft = { sortBy: "latest", dateRange: "all", retStatus: "All", ewayStatus: "All", minAmt: "", maxAmt: "" };
      ov.remove();
      onApply(draft);
    };
    ov.querySelector("#jwfApplyBtn").onclick = () => { ov.remove(); onApply(draft); };
  }
  document.body.appendChild(ov);
  draw();
}

async function renderJobWorkScreen(container, ctx) {
  let subTab = "Job Work"; // "Job Work" | "Job Work Return"
  let q = "";
  let fState = { sortBy: "latest", dateRange: "all", retStatus: "All", ewayStatus: "All", minAmt: "", maxAmt: "" };

  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="jwBackBtn">←</button><h1>Job Work</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("jwBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/module-records?module=job-work").catch(() => []);
    draw(Array.isArray(rows) ? rows : []);
  }

  function draw(rows) {
    let filtered = rows.filter(r => {
      const dataObj = typeof r.data === "string" ? (() => { try { return JSON.parse(r.data); } catch { return {}; } })() : (r.data || {});
      const rSub = dataObj.sub_type || "Job Work";
      if (rSub !== subTab) return false;
      if (!matchesDateFilter(r.record_date, fState.dateRange)) return false;
      if (fState.minAmt !== "" && Number(r.amount || 0) < Number(fState.minAmt)) return false;
      if (fState.maxAmt !== "" && Number(r.amount || 0) > Number(fState.maxAmt)) return false;
      if (q && !String((r.doc_number || "") + (r.party_name || "") + (r.title || "")).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    filtered = [...filtered].sort((a, b) => {
      if (fState.sortBy === "oldest") return Number(a.id) - Number(b.id);
      if (fState.sortBy === "high") return Number(b.amount || 0) - Number(a.amount || 0);
      if (fState.sortBy === "low") return Number(a.amount || 0) - Number(b.amount || 0);
      return Number(b.id) - Number(a.id);
    });

    const isEmptyTab = !filtered.length && !q && fState.dateRange === "all";
    const emptyText = subTab === "Job Work Return" ? "No Job Work Return created yet" : "No Job Work created yet";
    const ctaText = subTab === "Job Work Return" ? "Create Job Work Return" : "Create Job Work";

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="jwBackBtn">←</button><h1>Job Work</h1></div>
      </div>
      <div class="page-body" style="padding-bottom:92px">
        <div class="ref-search-row">
          <div class="ref-search-box" style="height:44px;flex:1">
            <span>🔍</span>
            <input id="jwSearchInp" value="${esc(q)}" placeholder="Search Job Work">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="jwFilterBtn" title="Sort and Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:10px 0 14px">
          ${["Job Work", "Job Work Return"].map(t => `
            <button type="button" class="jw-tab-btn" data-jtab="${t}" style="padding:11px 8px;border-radius:999px;font-size:14.5px;font-weight:500;background:${subTab === t ? "#31398c" : "#e2e8f0"};color:${subTab === t ? "#fff" : "#111827"}">${t}</button>
          `).join("")}
        </div>

        ${isEmptyTab ? `
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:74px 16px 24px;text-align:center">
            <svg width="160" height="110" viewBox="0 0 180 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="20" y="48" width="44" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="10" y="64" width="54" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="30" y="80" width="38" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="122" y="34" width="38" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="128" y="52" width="42" height="10" rx="5" fill="#E5E7EB"/>
              <rect x="124" y="70" width="32" height="10" rx="5" fill="#E5E7EB"/>
              <circle cx="163" cy="75" r="5" fill="#E5E7EB"/>
              <rect x="64" y="24" width="54" height="72" rx="6" fill="#F9FAFB" stroke="#D1D5DB" stroke-width="2" transform="rotate(-4 64 24)"/>
              <rect x="74" y="18" width="54" height="74" rx="6" fill="#FFFFFF" stroke="#D1D5DB" stroke-width="2"/>
              <path d="M112 18V32H128" fill="#E5E7EB"/>
              <rect x="82" y="36" width="34" height="5" rx="2.5" fill="#E5E7EB"/>
              <rect x="82" y="48" width="36" height="5" rx="2.5" fill="#E5E7EB"/>
              <rect x="82" y="60" width="36" height="5" rx="2.5" fill="#E5E7EB"/>
              <rect x="82" y="72" width="26" height="5" rx="2.5" fill="#E5E7EB"/>
            </svg>
            <div style="font-size:14px;font-weight:500;color:#64748b;margin:14px 0 18px">${emptyText}</div>
            <button type="button" class="btn btn-primary" id="jwEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>${ctaText}</span>
            </button>
          </div>
        ` : filtered.length ? filtered.map(r => `
          <div class="ref-inv-card jw-card" data-id="${r.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${esc(r.party_name || r.title || "Party")}</div>
                <div class="text-xs muted" style="margin-top:3px">#${esc(r.doc_number || `JW-${r.id}`)} · ${formatDate(r.record_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${rupee(r.amount)}</div>
                <span class="${statusChipClass(r.status)}" style="margin-top:4px;display:inline-block">${esc(r.status || "Active")}</span>
              </div>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No ${esc(subTab)} match current filter.</div>`}
      </div>

      <button type="button" id="jwBottomFabBtn" style="position:fixed;left:50%;transform:translateX(-50%);bottom:18px;background:#f5d04c;color:#111827;padding:13px 26px;border-radius:999px;font-size:15px;font-weight:600;box-shadow:0 6px 18px rgba(0,0,0,0.22);display:inline-flex;align-items:center;gap:8px;white-space:nowrap;z-index:20">
        <span style="font-size:18px">+</span><span>${ctaText}</span>
      </button>`;

    document.getElementById("jwBackBtn").onclick = () => ctx.back();
    const goCreate = () => ctx.navigate("invoice-create", { invoiceType: "JobWork", subType: subTab });
    const empBtn = document.getElementById("jwEmptyCreateBtn");
    if (empBtn) empBtn.onclick = goCreate;
    document.getElementById("jwBottomFabBtn").onclick = goCreate;
    document.getElementById("jwSearchInp").oninput = (e) => { q = e.target.value; draw(rows); };
    document.getElementById("jwFilterBtn").onclick = () => {
      openJobWorkSortFiltersModal(fState, (next) => { fState = next; draw(rows); });
    };
    container.querySelectorAll(".jw-tab-btn").forEach(b => { b.onclick = () => { subTab = b.dataset.jtab; draw(rows); }; });
    container.querySelectorAll(".jw-card").forEach(c => {
      c.onclick = () => {
        const rec = rows.find(x => String(x.id) === c.dataset.id);
        if (rec) openNoteDraftOverlay(rec, ctx, { moduleKey: "job-work", onDone: load });
      };
    });
  }
  load();
}

export async function renderModuleRecordScreen(container, ctx, { moduleKey, title }) {
  if (moduleKey === "proforma") {
    return renderProformaInvoicesScreen(container, ctx);
  }
  if (moduleKey === "job-work") {
    return renderJobWorkScreen(container, ctx);
  }
  if (NOTE_CONFIGS[moduleKey]) {
    return renderNoteModuleScreen(container, ctx, NOTE_CONFIGS[moduleKey]);
  }
  let q = "";
  let dateRange = "all";

  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${esc(title)}</h1></div><button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("modBackBtn").onclick = () => ctx.back();
    const rows = await api(`/api/module-records?module=${encodeURIComponent(moduleKey)}`);
    draw(rows);
  }

  function draw(rows) {
    const filtered = rows.filter(r => {
      if (!matchesDateFilter(r.record_date, dateRange)) return false;
      if (q && !String((r.title || "") + (r.party_name || "") + (r.doc_number || "")).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="modBackBtn">←</button><h1>${esc(title)} (${filtered.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="modAddBtn">+ New</button>
      </div>
      <div class="page-body">
        <input class="input" id="modSearchInp" value="${esc(q)}" placeholder="Search ${esc(title)}...">
        <div class="filter-chips">
          ${DATE_RANGES.map(d => `<button type="button" class="filter-chip ${dateRange === d.id ? "active" : ""}" data-mdr="${d.id}">${d.label}</button>`).join("")}
        </div>
        ${filtered.length ? filtered.map(r => `
          <div class="doc-card mod-rec-card" data-id="${r.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.title || r.doc_number || title)}</div><div class="text-xs muted">${esc(r.party_name || r.data?.party || "-")} · ${formatDate(r.record_date)}${r.doc_number ? ` · ${esc(r.doc_number)}` : ""}</div></div>
              <div style="text-align:right"><div class="fw-700">${rupee(r.amount)}</div><span class="${statusChipClass(r.status)}">${esc(r.status)}</span></div>
            </div>
            ${r.notes ? `<div class="text-xs muted">${esc(r.notes)}</div>` : ""}
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No ${esc(title)} records yet. Tap + New to add one.</div>`}
      </div>`;

    document.getElementById("modBackBtn").onclick = () => ctx.back();
    document.getElementById("modSearchInp").oninput = (e) => { q = e.target.value; draw(rows); };
    document.querySelectorAll("[data-mdr]").forEach(b => { b.onclick = () => { dateRange = b.dataset.mdr; draw(rows); }; });
    document.getElementById("modAddBtn").onclick = () => openModuleForm(null);
    document.querySelectorAll(".mod-rec-card").forEach(el => {
      el.onclick = () => {
        const rec = rows.find(x => String(x.id) === el.dataset.id);
        if (rec) openModuleForm(rec);
      };
    });
  }

  async function openModuleForm(existing) {
    const biz = ctx.boot?.business || {};
    const extraData = typeof existing?.data === "string" ? (() => { try { return JSON.parse(existing.data); } catch { return {}; } })() : (existing?.data || {});
    let invoicesList = [];
    try { invoicesList = await api("/api/invoices"); } catch { /* ignore */ }
    const customers = ctx.boot?.customers || [];

    const extraFieldsHtml = () => {
      if (moduleKey === "e-invoice") {
        return `<div class="row-2"><div class="field"><label>IRN</label><input class="input" name="irn" value="${esc(extraData.irn || "")}" placeholder="64-char IRN hash"></div><div class="field"><label>Ack No.</label><input class="input" name="ack_no" value="${esc(extraData.ack_no || "")}"></div></div>`;
      }
      if (moduleKey === "eway-bills") {
        return `<div class="row-2"><div class="field"><label>e-Way Bill No.</label><input class="input" name="ewb_no" value="${esc(extraData.ewb_no || "")}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${esc(extraData.vehicle_no || "")}" placeholder="MH12AB1234"></div></div>
          <div class="row-2"><div class="field"><label>Transporter</label><input class="input" name="transporter" value="${esc(extraData.transporter || "")}"></div><div class="field"><label>Distance (km)</label><input class="input" name="distance_km" type="number" value="${esc(extraData.distance_km || "")}"></div></div>`;
      }
      if (moduleKey === "debit-notes" || moduleKey === "credit-notes") {
        return `<div class="row-2"><div class="field"><label>Linked Invoice No.</label><input class="input" name="linked_invoice" value="${esc(extraData.linked_invoice || "")}"></div><div class="field"><label>Reason</label><input class="input" name="reason" value="${esc(extraData.reason || "Sales/Purchase Return")}"></div></div>`;
      }
      if (moduleKey === "delivery-challans" || moduleKey === "job-work") {
        return `<div class="row-2"><div class="field"><label>Vehicle / Dispatch Ref</label><input class="input" name="vehicle_no" value="${esc(extraData.vehicle_no || "")}"></div><div class="field"><label>Challan Purpose</label><input class="input" name="purpose" value="${esc(extraData.purpose || (moduleKey === "job-work" ? "Job Work" : "Supply on Approval"))}"></div></div>`;
      }
      if (moduleKey === "proforma-invoices") {
        return `<div class="field"><label>Valid Until</label><input class="input" type="date" name="valid_until" value="${esc(extraData.valid_until || addDays(today(), 15))}"></div>`;
      }
      return "";
    };

    openSheet({
      title: existing ? `Edit ${title}` : `New ${title}`,
      html: `
        <form id="modRecForm">
          <div class="row-2" style="margin-bottom:8px">
            <button type="button" class="btn btn-outline btn-sm" id="modLinkCustBtn">Pick Customer</button>
            <button type="button" class="btn btn-outline btn-sm" id="modLinkInvBtn">Link Invoice</button>
          </div>
          <div class="field"><label>Title / Reference</label><input class="input" name="title" id="modTitleInp" value="${esc(existing?.title || "")}" required></div>
          <div class="row-2">
            <div class="field"><label>Document No.</label><input class="input" name="doc_number" id="modDocNoInp" value="${esc(existing?.doc_number || "")}" placeholder="Auto or custom"></div>
            <div class="field"><label>Date</label><input class="input" type="date" name="record_date" value="${esc(existing?.record_date || today())}" required></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Party Name</label><input class="input" name="party_name" id="modPartyInp" value="${esc(existing?.party_name || "")}"></div>
            <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" name="amount" id="modAmtInp" value="${Number(existing?.amount || 0)}"></div>
          </div>
          ${extraFieldsHtml()}
          <div class="field"><label>Status</label><select class="select" name="status">${["Draft", "Active", "Pending", "Generated", "Completed", "Cancelled"].map(s => `<option ${(existing?.status || "Active") === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>
          <div class="field"><label>Notes</label><textarea class="textarea" name="notes" id="modNotesInp">${esc(existing?.notes || "")}</textarea></div>
          ${existing ? `
            <div class="row-2" style="margin-bottom:8px">
              <button type="button" class="btn btn-outline btn-sm" id="modPrintBtn">Preview / PDF</button>
              <button type="button" class="btn btn-outline btn-sm" id="modWaBtn">WhatsApp</button>
            </div>
            ${moduleKey === "proforma-invoices" ? `<button type="button" class="btn btn-dark btn-sm" style="width:100%;margin-bottom:8px" id="modConvertProformaBtn">Convert to Tax Invoice</button>` : ""}
          ` : ""}
          <div class="row-2">
            ${existing ? `<button type="button" class="btn btn-danger" id="modDelBtn">Delete</button>` : `<button type="button" class="btn btn-outline" id="modCancelBtn">Cancel</button>`}
            <button type="submit" class="btn btn-primary">Save</button>
          </div>
        </form>`,
      onOpen: () => {
        const can = document.getElementById("modCancelBtn");
        if (can) can.onclick = closeSheet;

        document.getElementById("modLinkCustBtn").onclick = () => openSearchPicker({
          title: "Pick Customer",
          items: customers,
          labelFn: (c) => c.name,
          subFn: (c) => c.gstin || c.phone || c.state || "",
          onSelect: (c) => { document.getElementById("modPartyInp").value = c.name; }
        });

        document.getElementById("modLinkInvBtn").onclick = () => openSearchPicker({
          title: "Link Existing Invoice",
          items: invoicesList,
          labelFn: (inv) => `${inv.number} · ${inv.customer_name || "Customer"}`,
          subFn: (inv) => `${formatDate(inv.invoice_date)} · ${rupee(inv.grand_total)}`,
          onSelect: (inv) => {
            if (!document.getElementById("modTitleInp").value) document.getElementById("modTitleInp").value = `${title} - ${inv.number}`;
            document.getElementById("modPartyInp").value = inv.customer_name || "";
            document.getElementById("modAmtInp").value = Number(inv.grand_total || 0);
            if (!document.getElementById("modDocNoInp").value) document.getElementById("modDocNoInp").value = inv.number;
            const li = document.querySelector('#modRecForm input[name="linked_invoice"]');
            if (li) li.value = inv.number;
          }
        });

        if (existing) {
          document.getElementById("modPrintBtn").onclick = () => {
            const pseudoDoc = {
              number: existing.doc_number || `${moduleKey.toUpperCase()}-${existing.id}`,
              invoice_date: existing.record_date,
              customer_name: existing.party_name || "Party",
              taxable_total: existing.amount,
              grand_total: existing.amount,
              notes: existing.notes,
              items: [{ product_name: existing.title || title, quantity: 1, unit: "NOS", rate: existing.amount, total: existing.amount }]
            };
            printHtmlDocument(buildDocumentHtml(pseudoDoc, biz, title), pseudoDoc.number);
          };
          document.getElementById("modWaBtn").onclick = () => {
            shareTextWhatsApp(`${title}: ${existing.title || existing.doc_number}\nParty: ${existing.party_name || "-"}\nDate: ${formatDate(existing.record_date)}\nAmount: ${rupee(existing.amount)}\n- ${biz.name || "Nest Books"}`);
          };
          const convBtn = document.getElementById("modConvertProformaBtn");
          if (convBtn) {
            convBtn.onclick = async () => {
              const cust = customers.find(c => (c.name || "").toLowerCase() === (existing.party_name || "").toLowerCase()) || customers[0];
              const prod = ctx.boot?.products?.[0];
              if (!cust || !prod) return toast("Ensure at least 1 customer and 1 product exist");
              const res = await api("/api/invoices", {
                method: "POST",
                body: JSON.stringify({
                  customer_id: cust.id,
                  invoice_type: "Tax",
                  invoice_date: today(),
                  notes: `Converted from Proforma ${existing.doc_number || existing.title}`,
                  items: [{ product_id: prod.id, quantity: 1, rate: Number(existing.amount || prod.sale_price || 0), gst_rate: Number(prod.gst_rate ?? 18) }]
                })
              });
              await api(`/api/module-records/${existing.id}`, { method: "PUT", body: JSON.stringify({ ...existing, status: "Completed" }) });
              closeSheet();
              toast(`Converted to Tax Invoice ${res.number}`);
              load();
            };
          }
        }

        const form = document.getElementById("modRecForm");
        form.onsubmit = async (e) => {
          e.preventDefault();
          const raw = Object.fromEntries(new FormData(form).entries());
          const coreKeys = ["title", "doc_number", "record_date", "party_name", "amount", "status", "notes"];
          const dataObj = {};
          Object.entries(raw).forEach(([k, v]) => { if (!coreKeys.includes(k)) dataObj[k] = v; });
          const payload = {
            module_key: moduleKey,
            title: raw.title,
            doc_number: raw.doc_number,
            record_date: raw.record_date,
            party_name: raw.party_name,
            amount: Number(raw.amount || 0),
            status: raw.status,
            notes: raw.notes,
            data: dataObj
          };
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
  const isReceipt = partyType === "customer";
  const screenTitle = isReceipt ? "Payment Receipt" : "Payment Made";
  const savedPState = ctx.getScreenState ? ctx.getScreenState(`pay:${partyType}`, { q: "", dateRange: "all", showFilters: false }) : {};
  let q = savedPState.q || "";
  let dateRange = savedPState.dateRange || "all";
  let showFilters = Boolean(savedPState.showFilters);
  const saveFilters = () => ctx.setScreenState?.(`pay:${partyType}`, { q, dateRange, showFilters });

  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${esc(screenTitle)}</h1></div><button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("pBackBtn").onclick = () => ctx.back();
    const rows = await api(`/api/payments?party_type=${partyType}`);
    draw(rows);
  }

  function draw(rows) {
    const filtered = rows.filter(p => {
      if (!matchesDateFilter(p.payment_date, dateRange)) return false;
      if (q && !String((p.party_name || "") + (p.reference || "") + (p.payment_mode || p.mode || "")).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    const isEmptyAll = !rows.length && !q && dateRange === "all";

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="pBackBtn">←</button><h1>${esc(screenTitle)}</h1></div>
        <button type="button" id="pAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="paySearchInp" value="${esc(q)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="payFilterToggleBtn" title="Date filter">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        ${showFilters ? `
          <div class="filter-chips" style="margin-bottom:8px">
            ${DATE_RANGES.map(d => `<button type="button" class="filter-chip ${dateRange === d.id ? "active" : ""}" data-pdr="${d.id}">${d.label}</button>`).join("")}
          </div>
        ` : ""}

        ${isEmptyAll ? `
          <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:74px 16px 24px;text-align:center">
            <svg width="110" height="96" viewBox="0 0 110 96" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M16 24C16 19.58 19.58 16 24 16H42L48 24H86C90.42 24 94 27.58 94 32V74C94 78.42 90.42 82 86 82H24C19.58 82 16 78.42 16 74V24Z" fill="#D1D5DB"/>
              <rect x="26" y="10" width="58" height="44" rx="4" fill="#F8FAFC" stroke="#CBD5E1"/>
              <line x1="36" y1="22" x2="74" y2="22" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>
              <line x1="36" y1="32" x2="74" y2="32" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>
              <line x1="36" y1="42" x2="62" y2="42" stroke="#CBD5E1" stroke-width="3" stroke-linecap="round"/>
              <path d="M12 38H98L92 80C91.5 83 89 85 86 85H24C21 85 18.5 83 18 80L12 38Z" fill="#CBD5E1"/>
              <rect x="38" y="58" width="34" height="8" rx="4" fill="#9CA3AF"/>
            </svg>
            <div style="font-size:18px;font-weight:500;color:#475569;margin-top:14px">There are currently no files</div>
            <div style="font-size:14px;color:#64748b;margin-top:4px">${isReceipt ? "Create New Payment Receipt" : "Create New Payment Made"}</div>
            <button type="button" class="btn btn-primary" id="payEmptyCreateBtn" style="margin-top:20px;padding:12px 26px;border-radius:999px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>+</span><span>Create New Receipt</span>
            </button>
          </div>
        ` : filtered.length ? filtered.map(p => `
          <div class="ref-inv-card pay-row-card" data-id="${p.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${esc(p.party_name || "-")}</div>
                <div class="text-xs muted" style="margin-top:3px">${p.reference ? `#${esc(p.reference)} · ` : ""}${formatDate(p.payment_date)} · ${esc(p.payment_mode || p.mode || "Cash")}</div>
              </div>
              <strong style="font-size:15px;color:${isReceipt ? "#16a34a" : "#dc2626"}">${rupee(p.amount)}</strong>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No records match filter.</div>`}
      </div>`;
    document.getElementById("pBackBtn").onclick = () => ctx.back();
    const goCreate = () => ctx.navigate(isReceipt ? "receipt-create" : "payment-made-create");
    document.getElementById("pAddBtn").onclick = goCreate;
    const emptyBtn = document.getElementById("payEmptyCreateBtn");
    if (emptyBtn) emptyBtn.onclick = goCreate;
    document.getElementById("payFilterToggleBtn").onclick = () => { showFilters = !showFilters; saveFilters(); draw(rows); };
    document.getElementById("paySearchInp").oninput = (e) => { q = e.target.value; saveFilters(); draw(rows); };
    document.querySelectorAll("[data-pdr]").forEach(b => { b.onclick = () => { dateRange = b.dataset.pdr; saveFilters(); draw(rows); }; });
    document.querySelectorAll(".pay-row-card").forEach(el => {
      el.onclick = () => {
        const p = filtered.find(x => String(x.id) === el.dataset.id);
        if (!p) return;
        const mode = p.payment_mode || p.mode || "Cash";
        const biz = ctx.boot?.business || {};
        const doc = {
          number: p.reference || `REC-${p.id}`, invoice_date: p.payment_date, customer_name: p.party_name,
          taxable_total: p.amount, grand_total: p.amount,
          items: [{ product_name: `${isReceipt ? "Payment Receipt" : "Payment"} (${mode})${p.reference ? ` · ${p.reference}` : ""}`, quantity: 1, unit: "NOS", rate: p.amount, total: p.amount }]
        };
        const html = buildDocumentHtml(doc, biz, screenTitle);
        openSheet({
          title: `${isReceipt ? "Payment Receipt" : "Payment Voucher"} #${p.reference || p.id}`,
          html: `
            <div class="doc-card" style="background:#f8fafc;margin-bottom:10px">
              <div class="fw-700">${esc(p.party_name || "-")}</div>
              <div class="text-xs muted">${formatDate(p.payment_date)} · Mode: ${esc(mode)}</div>
              <div class="fw-700" style="font-size:16px;margin-top:4px">${rupee(p.amount)}</div>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-primary btn-sm" id="pRecPrintBtn">Print Receipt</button>
              <button type="button" class="btn btn-outline btn-sm" id="pRecWaBtn">WhatsApp PDF</button>
            </div>`,
          onOpen: () => {
            document.getElementById("pRecPrintBtn").onclick = () => printHtmlDocument(html, doc.number);
            document.getElementById("pRecWaBtn").onclick = () => shareDocumentPdf({
              html,
              filename: sanitizePdfFilename("payment_receipt", doc.number, p.party_name || biz.name),
              title: `${screenTitle} ${doc.number}`,
              text: buildWhatsAppCaption(p.party_name || biz.name, biz.name),
              preferWhatsApp: true
            });
          }
        });
      };
    });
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
      b.onclick = async () => { await api(`/api/sales-orders/${b.dataset.id}/convert`, { method: "POST", body: "{}" }); toast("Converted to Invoice"); await ctx.reloadBoot(); load(); };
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
  const state = {
    customer_id: customers[0]?.id || "",
    order_date: today(),
    due_date: addDays(today(), 10),
    notes: "",
    items: products[0] ? [{ product_id: products[0].id, product_name: products[0].name, quantity: 1, rate: Number(products[0].sale_price || 100), gst_rate: Number(products[0].gst_rate ?? 18) }] : []
  };

  function renderSheet() {
    openSheet({
      title: "Create Sales Order",
      html: `
        <form id="soForm">
          <div class="field"><label>Customer</label><select class="select" id="soCustSel">${customers.map(c => `<option value="${c.id}" ${String(c.id) === String(state.customer_id) ? "selected" : ""}>${esc(c.name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Order Date</label><input class="input" type="date" id="soDate" value="${state.order_date}"></div><div class="field"><label>Due Date</label><input class="input" type="date" id="soDue" value="${state.due_date}"></div></div>
          <div class="flex-between" style="margin:6px 0"><strong class="text-sm">Order Items (${state.items.length})</strong><button type="button" class="section-link" id="soAddItemBtn">+ Add Item</button></div>
          <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:10px">
            ${state.items.map((it, idx) => `
              <div class="doc-card" style="background:#f8fafc;margin:0;padding:8px">
                <div class="flex-between" style="margin-bottom:4px">
                  <strong class="text-xs">${esc(it.product_name)}</strong>
                  <button type="button" class="text-xs fw-700 so-rem" data-idx="${idx}" style="color:#dc2626">Remove</button>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input so-qty" data-idx="${idx}" type="number" step="0.01" min="0.01" value="${it.quantity}"></div>
                  <div class="field" style="margin:0"><label>Rate</label><input class="input so-rate" data-idx="${idx}" type="number" step="0.01" min="0" value="${it.rate}"></div>
                </div>
              </div>`).join("")}
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Sales Order</button>
        </form>`,
      onOpen: () => {
        document.getElementById("soCustSel").onchange = (e) => { state.customer_id = e.target.value; };
        document.getElementById("soDate").onchange = (e) => { state.order_date = e.target.value; };
        document.getElementById("soDue").onchange = (e) => { state.due_date = e.target.value; };
        document.getElementById("soAddItemBtn").onclick = () => openSearchPicker({
          title: "Add Product",
          items: products,
          labelFn: (p) => p.name,
          subFn: (p) => `${rupee(p.sale_price || 0)} · Stock ${Number(p.current_stock ?? 0)}`,
          onSelect: (p) => { state.items.push({ product_id: p.id, product_name: p.name, quantity: 1, rate: Number(p.sale_price || 0), gst_rate: Number(p.gst_rate ?? 18) }); renderSheet(); }
        });
        document.querySelectorAll(".so-rem").forEach(b => { b.onclick = () => { if (state.items.length > 1) { state.items.splice(Number(b.dataset.idx), 1); renderSheet(); } }; });
        document.querySelectorAll(".so-qty").forEach(el => { el.oninput = () => { state.items[Number(el.dataset.idx)].quantity = Number(el.value || 1); }; });
        document.querySelectorAll(".so-rate").forEach(el => { el.oninput = () => { state.items[Number(el.dataset.idx)].rate = Number(el.value || 0); }; });
        document.getElementById("soForm").onsubmit = async (e) => {
          e.preventDefault();
          await api("/api/sales-orders", {
            method: "POST",
            body: JSON.stringify({
              customer_id: Number(state.customer_id),
              order_date: state.order_date,
              due_date: state.due_date,
              items: state.items.map(i => ({ product_id: Number(i.product_id), quantity: Number(i.quantity), rate: Number(i.rate), gst_rate: Number(i.gst_rate || 18) }))
            })
          });
          closeSheet();
          toast("Sales Order saved");
          onSaved();
        };
      }
    });
  }
  renderSheet();
}
