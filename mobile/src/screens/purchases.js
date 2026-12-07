import { api, resolveServerAsset } from "../core/api.js";
import { UNITS, GST_RATES } from "../core/config.js";
import {
  esc, rupee, formatDate, today, matchesDateFilter, statusChipClass,
  skeletonCards, openSheet, closeSheet, openSearchPicker, confirmDialog,
  printHtmlDocument, pickImageAsDataUrl, toast
} from "../core/utils.js";
import { buildDocumentHtml } from "./invoicePrint.js";
import { openRecordPaymentSheet } from "./pay.js";
import { openPartyListsOverlay, openProductListOverlay } from "./invoiceForm.js";

const DATE_RANGES = [
  { id: "all", label: "All Dates" },
  { id: "today", label: "Today" },
  { id: "month", label: "This Month" },
  { id: "30d", label: "30 Days" }
];

function openPurchaseCreatePickerModal(ctx) {
  document.getElementById("purCreatePickerBd")?.remove();
  const scansLeft = Math.max(0, Number(localStorage.getItem("nb_ai_scans_left") ?? 10));
  const bd = document.createElement("div");
  bd.id = "purCreatePickerBd";
  bd.className = "sheet-backdrop center";
  bd.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(15,23,42,0.52);display:flex;align-items:center;justify-content:center;padding:18px";
  bd.innerHTML = `
    <div style="background:#fff;border-radius:16px;width:90%;max-width:340px;padding:24px 18px;box-shadow:0 20px 44px rgba(15,23,42,0.28);display:grid;grid-template-columns:1fr 1fr;gap:14px;text-align:center">
      <button type="button" id="purPickNewBtn" style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:10px 6px;border-radius:12px">
        <div style="width:74px;height:74px;border-radius:50%;background:#fde68a;display:flex;align-items:center;justify-content:center;font-size:28px;color:#854d0e">📄</div>
        <span style="font-size:15px;font-weight:500;color:#111827">Create New</span>
      </button>
      <button type="button" id="purPickScanBtn" style="display:flex;flex-direction:column;align-items:center;gap:8px;padding:10px 6px;border-radius:12px">
        <div style="width:74px;height:74px;border-radius:16px;background:#fef9e7;border:1.5px solid #f5d061;display:flex;align-items:center;justify-content:center;font-size:28px;color:#31398c">✦</div>
        <span style="font-size:15px;font-weight:500;color:#111827">Scan with Nest AI</span>
        <span style="font-size:11px;color:#b45309">${scansLeft} free scans left</span>
      </button>
    </div>`;
  document.body.appendChild(bd);
  bd.onclick = (e) => { if (e.target === bd) bd.remove(); };
  bd.querySelector("#purPickNewBtn").onclick = () => {
    bd.remove();
    ctx.navigate("invoice-create", { invoiceType: "PurchaseInvoice" });
  };
  bd.querySelector("#purPickScanBtn").onclick = async () => {
    const pic = await pickImageAsDataUrl();
    if (!pic) return;
    try {
      const up = await api("/api/uploads", {
        method: "POST",
        body: JSON.stringify({ dataBase64: pic.dataBase64, folder: "purchases", filename: pic.filename })
      });
      localStorage.setItem("nb_ai_scans_left", String(Math.max(0, scansLeft - 1)));
      bd.remove();
      toast("Purchase bill attached — review & save");
      ctx.navigate("invoice-create", { invoiceType: "PurchaseInvoice", attachmentUrl: up.url });
    } catch (err) {
      toast(err.message);
    }
  };
}

function openPurchaseSortFiltersModal(state, onApply) {
  let activeCat = "sort";
  let draft = { ...state };
  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";

  function draw() {
    const cats = [
      ["sort", "Sort by"],
      ["date", "Date"],
      ["pay", "Payment Status"],
      ["doc", "Document Status"]
    ];
    let rightHtml = "";
    if (activeCat === "sort") {
      rightHtml = [
        ["latest", "Latest First"],
        ["oldest", "Oldest First"],
        ["high", "Amount (High to Low)"],
        ["low", "Amount (Low to High)"]
      ].map(([id, lbl]) => `
        <button type="button" class="sf-opt-btn ${draft.sortBy === id ? "active" : ""}" data-sfval="${id}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${draft.sortBy === id ? "#f5c518" : "transparent"};background:${draft.sortBy === id ? "#fefce8" : "transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;font-weight:${draft.sortBy === id ? "600" : "400"};color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${draft.sortBy === id ? "#eab308" : "#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${draft.sortBy === id ? `<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>` : ""}</span>
          <span>${lbl}</span>
        </button>`).join("");
    } else if (activeCat === "date") {
      rightHtml = DATE_RANGES.map(d => `
        <button type="button" class="sf-opt-btn ${draft.dateRange === d.id ? "active" : ""}" data-sfval="${d.id}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${draft.dateRange === d.id ? "#f5c518" : "transparent"};background:${draft.dateRange === d.id ? "#fefce8" : "transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${draft.dateRange === d.id ? "#eab308" : "#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${draft.dateRange === d.id ? `<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>` : ""}</span>
          <span>${d.label}</span>
        </button>`).join("");
    } else if (activeCat === "pay") {
      rightHtml = ["All", "Unpaid", "Partial", "Paid"].map(s => `
        <button type="button" class="sf-opt-btn ${draft.st === s ? "active" : ""}" data-sfval="${s}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${draft.st === s ? "#f5c518" : "transparent"};background:${draft.st === s ? "#fefce8" : "transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${draft.st === s ? "#eab308" : "#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${draft.st === s ? `<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>` : ""}</span>
          <span>${s}</span>
        </button>`).join("");
    } else {
      rightHtml = ["Created", "All"].map(s => `
        <button type="button" class="sf-opt-btn ${draft.docTab === s ? "active" : ""}" data-sfval="${s}" style="width:100%;text-align:left;padding:12px 14px;border-radius:10px;border:1.5px solid ${draft.docTab === s ? "#f5c518" : "transparent"};background:${draft.docTab === s ? "#fefce8" : "transparent"};display:flex;align-items:center;gap:12px;margin-bottom:6px;font-size:15px;color:#111827">
          <span style="width:18px;height:18px;border-radius:50%;border:2px solid ${draft.docTab === s ? "#eab308" : "#9ca3af"};display:inline-flex;align-items:center;justify-content:center">${draft.docTab === s ? `<span style="width:9px;height:9px;border-radius:50%;background:#eab308"></span>` : ""}</span>
          <span>${s}</span>
        </button>`).join("");
    }

    ov.innerHTML = `
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e5e7eb">
        <h2 style="margin:0;font-size:19px;font-weight:500">Sort and Filters</h2>
        <button type="button" id="sfCloseBtn" style="font-size:22px;color:#374151">✕</button>
      </div>
      <div style="flex:1;display:flex;padding-top:56px;padding-bottom:76px;background:#fff;overflow:hidden">
        <div style="width:128px;border-right:1px solid #e5e7eb;background:#fff">
          ${cats.map(([id, lbl]) => `
            <button type="button" class="sf-cat-btn" data-cat="${id}" style="width:100%;text-align:left;padding:14px 12px;font-size:14px;font-weight:${activeCat === id ? "700" : "400"};background:${activeCat === id ? "#fefce8" : "#fff"};color:${activeCat === id ? "#111827" : "#4b5563"}">${lbl}</button>
          `).join("")}
        </div>
        <div style="flex:1;padding:12px 14px;overflow:auto">${rightHtml}</div>
      </div>
      <div class="ref-sticky-footer" style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
        <button type="button" class="btn btn-outline" id="sfClearBtn" style="border-radius:10px">Clear filter</button>
        <button type="button" class="btn btn-primary" id="sfApplyBtn" style="border-radius:10px">Apply</button>
      </div>`;

    ov.querySelector("#sfCloseBtn").onclick = () => ov.remove();
    ov.querySelectorAll(".sf-cat-btn").forEach(b => { b.onclick = () => { activeCat = b.dataset.cat; draw(); }; });
    ov.querySelectorAll(".sf-opt-btn").forEach(b => {
      b.onclick = () => {
        const v = b.dataset.sfval;
        if (activeCat === "sort") draft.sortBy = v;
        else if (activeCat === "date") draft.dateRange = v;
        else if (activeCat === "pay") draft.st = v;
        else draft.docTab = v;
        draw();
      };
    });
    ov.querySelector("#sfClearBtn").onclick = () => {
      draft = { sortBy: "latest", dateRange: "all", st: "All", docTab: "Created" };
      ov.remove();
      onApply(draft);
    };
    ov.querySelector("#sfApplyBtn").onclick = () => { ov.remove(); onApply(draft); };
  }
  document.body.appendChild(ov);
  draw();
}

export async function renderPurchasesScreen(container, ctx) {
  let q = "";
  let st = "All";
  let dateRange = "all";
  let sortBy = "latest";
  let docTab = "Created";

  async function load() {
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("purBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/purchases");
    draw(rows);
  }

  function draw(rows) {
    let filtered = rows.filter(r => {
      if (st !== "All" && String(r.status) !== st) return false;
      if (!matchesDateFilter(r.purchase_date, dateRange)) return false;
      if (q && !String((r.number || "") + (r.supplier_name || "") + (r.supplier_invoice_number || "")).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    filtered = [...filtered].sort((a, b) => {
      if (sortBy === "oldest") return Number(a.id) - Number(b.id);
      if (sortBy === "high") return Number(b.grand_total || 0) - Number(a.grand_total || 0);
      if (sortBy === "low") return Number(a.grand_total || 0) - Number(b.grand_total || 0);
      return Number(b.id) - Number(a.id);
    });
    const isEmptyAll = !rows.length && !q && st === "All" && dateRange === "all";

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="purBackBtn">←</button><h1>Purchases</h1></div>
        <button type="button" id="purAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box">
            <span>🔍</span>
            <input id="purSearchInp" value="${esc(q)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="purFilterBtn" title="Sort and Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div class="ref-chip-row">
          <button type="button" class="ref-chip ${docTab === "Created" ? "active" : ""}" data-putab="Created">Created</button>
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
            <div style="font-size:21px;font-weight:500;color:#475569;margin-top:8px">Nothing To Show Yet</div>
            <div style="font-size:13px;color:#64748b;margin-top:6px">Create Your first Purchase</div>
            <svg width="70" height="106" viewBox="0 0 70 110" fill="none" style="margin:6px 0">
              <path d="M18 6 C 48 26, 48 68, 22 66 C 12 65, 16 48, 30 56 C 42 63, 44 82, 42 100" stroke="#F5C518" stroke-width="3.5" stroke-dasharray="5 5" stroke-linecap="round" fill="none"/>
              <path d="M35 92 L42 103 L49 92" stroke="#F5C518" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
            </svg>
            <button type="button" class="btn btn-primary" id="purEmptyCreateBtn" style="padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
              <span>📝</span><span>Create Purchase Invoice</span>
            </button>
          </div>
        ` : filtered.length ? filtered.map(r => `
          <div class="ref-inv-card pur-row-card" data-id="${r.id}">
            <div class="flex-between" style="align-items:flex-start">
              <div>
                <div class="fw-700" style="font-size:15px;color:#111827">${esc(r.supplier_name || "Seller")}</div>
                <div class="text-xs muted" style="margin-top:3px">${esc(r.number)}${r.supplier_invoice_number ? ` · Ref ${esc(r.supplier_invoice_number)}` : ""} · ${formatDate(r.purchase_date)}</div>
              </div>
              <div style="text-align:right">
                <div class="fw-700" style="font-size:15px;color:#111827">${rupee(r.grand_total)}</div>
                <span class="${statusChipClass(r.status)}" style="margin-top:4px;display:inline-block">${esc(r.status)}</span>
              </div>
            </div>
            <div class="flex-between text-xs muted" style="margin-top:6px">
              <span>Paid: ${rupee(r.paid_amount || 0)}</span>
              <span>Due: ${rupee(Math.max(0, Number(r.grand_total) - Number(r.paid_amount || 0)))}</span>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No purchase invoices match filter.</div>`}
      </div>`;

    document.getElementById("purBackBtn").onclick = () => ctx.back();
    document.getElementById("purSearchInp").oninput = (e) => { q = e.target.value; draw(rows); };
    document.getElementById("purFilterBtn").onclick = () => {
      openPurchaseSortFiltersModal({ sortBy, dateRange, st, docTab }, (next) => {
        sortBy = next.sortBy;
        dateRange = next.dateRange;
        st = next.st;
        docTab = next.docTab;
        draw(rows);
      });
    };
    const openPicker = () => openPurchaseCreatePickerModal(ctx);
    document.getElementById("purAddBtn").onclick = openPicker;
    const emptyBtn = document.getElementById("purEmptyCreateBtn");
    if (emptyBtn) emptyBtn.onclick = openPicker;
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
  let q = "";
  let viewTab = "all"; // "all" | "category" | "vendor"
  let filters = { sortBy: "newest", payStatus: "", expType: "", category: "All", from: "", to: "", minAmt: "", maxAmt: "" };
  let cats = [];

  async function load() {
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div>
        <button type="button" id="expAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("expBackBtn").onclick = () => ctx.back();
    const [rows, catList] = await Promise.all([
      api("/api/expenses").catch(() => []),
      api("/api/expense-categories").catch(() => [])
    ]);
    cats = (catList || []).map(c => c.name);
    if (!cats.length) cats = ["Office", "Rent", "Travel", "Utilities", "Salary", "Freight", "Marketing", "Software", "General"];
    draw(Array.isArray(rows) ? rows : []);
  }

  function openFiltersOverlay(rows) {
    let draft = { ...filters };
    const ov = document.createElement("div");
    ov.className = "ref-overlay-page";
    function pill(group, val, label, activeVal) {
      const act = activeVal === val;
      return `<button type="button" class="ef-pill" data-grp="${group}" data-val="${esc(val)}" style="padding:8px 16px;border-radius:999px;font-size:14px;font-weight:${act ? "600" : "500"};background:${act ? "#31398c" : "#e2e8f0"};color:${act ? "#fff" : "#111827"}">${esc(label)}</button>`;
    }
    function drawF() {
      ov.innerHTML = `
        <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
          <h2 style="margin:0;font-size:20px;font-weight:600">Filters</h2>
          <button type="button" id="efClearBtn" style="font-size:14px;font-weight:600;color:#31398c">Clear All</button>
        </div>
        <div class="ref-overlay-body" style="padding:68px 16px 88px;background:#fff">
          <div style="font-size:14px;color:#475569;margin-bottom:8px">Sort by</div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px">
            ${pill("sortBy", "newest", "Newest first", draft.sortBy)}
            ${pill("sortBy", "oldest", "Oldest first", draft.sortBy)}
            ${pill("sortBy", "high", "Amount: high to low", draft.sortBy)}
            ${pill("sortBy", "low", "Amount: low to high", draft.sortBy)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Payment status</div>
          <div style="display:flex;gap:8px;margin-bottom:18px">
            ${pill("payStatus", "Paid", "Paid", draft.payStatus)}
            ${pill("payStatus", "Unpaid", "Unpaid", draft.payStatus)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Expense type</div>
          <div style="display:flex;gap:8px;margin-bottom:18px">
            ${pill("expType", "non_gst", "Simple (Non-GST)", draft.expType)}
            ${pill("expType", "gst", "GST", draft.expType)}
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Category</div>
          <select class="select" id="efCatSel" style="margin-bottom:18px;height:46px">
            <option value="All">All categories</option>
            ${cats.map(c => `<option value="${esc(c)}" ${draft.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
          </select>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Expense date</div>
          <div class="row-2" style="margin-bottom:18px">
            <input class="input" type="date" id="efFrom" value="${esc(draft.from)}">
            <input class="input" type="date" id="efTo" value="${esc(draft.to)}">
          </div>

          <div style="font-size:14px;color:#475569;margin-bottom:8px">Amount</div>
          <div class="row-2">
            <input class="input" type="number" id="efMin" placeholder="Min" value="${esc(draft.minAmt)}">
            <input class="input" type="number" id="efMax" placeholder="Max" value="${esc(draft.maxAmt)}">
          </div>
        </div>
        <div class="ref-sticky-footer">
          <button type="button" class="btn btn-primary" id="efApplyBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>
        </div>`;

      ov.querySelectorAll(".ef-pill").forEach(b => {
        b.onclick = () => {
          const g = b.dataset.grp;
          const v = b.dataset.val;
          if (g === "sortBy") draft.sortBy = v;
          else draft[g] = draft[g] === v ? "" : v;
          drawF();
        };
      });
      ov.querySelector("#efCatSel").onchange = (e) => { draft.category = e.target.value; };
      ov.querySelector("#efFrom").onchange = (e) => { draft.from = e.target.value; };
      ov.querySelector("#efTo").onchange = (e) => { draft.to = e.target.value; };
      ov.querySelector("#efMin").oninput = (e) => { draft.minAmt = e.target.value; };
      ov.querySelector("#efMax").oninput = (e) => { draft.maxAmt = e.target.value; };
      ov.querySelector("#efClearBtn").onclick = () => {
        filters = { sortBy: "newest", payStatus: "", expType: "", category: "All", from: "", to: "", minAmt: "", maxAmt: "" };
        ov.remove();
        draw(rows);
      };
      ov.querySelector("#efApplyBtn").onclick = () => {
        filters = draft;
        ov.remove();
        draw(rows);
      };
    }
    document.body.appendChild(ov);
    drawF();
  }

  function renderExpCard(e) {
    const isGst = /\[GST\]/i.test(e.notes || "") || Number(e.gst_amount || 0) > 0;
    return `
      <div class="ref-inv-card exp-row-card" data-id="${e.id}">
        <div class="flex-between" style="align-items:flex-start">
          <div>
            <div class="fw-700" style="font-size:15px;color:#111827">${esc(e.name || e.category || "Expense")}</div>
            <div class="text-xs muted" style="margin-top:3px">${esc(e.category || "General")} · ${formatDate(e.expense_date)}${e.vendor ? ` · ${esc(e.vendor)}` : ""}</div>
          </div>
          <div style="text-align:right">
            <div class="fw-700" style="font-size:15px;color:#ea580c">${rupee(e.amount)}</div>
            <span class="${statusChipClass(e.status || "Paid")}" style="margin-top:4px;display:inline-block">${esc(e.status || "Paid")}</span>
          </div>
        </div>
        <div class="flex-between text-xs muted" style="margin-top:6px">
          <span>${isGst ? "GST Expense" : "Non-GST"} · ${esc(e.payment_mode || "Cash")}</span>
          <button type="button" class="text-xs fw-700 exp-del-btn" style="color:#dc2626" data-id="${e.id}">Delete</button>
        </div>
      </div>`;
  }

  function draw(rows) {
    let filtered = rows.filter(e => {
      const isGst = /\[GST\]/i.test(e.notes || "") || Number(e.gst_amount || 0) > 0;
      if (filters.category !== "All" && e.category !== filters.category) return false;
      if (filters.payStatus && String(e.status || "Paid") !== filters.payStatus) return false;
      if (filters.expType === "gst" && !isGst) return false;
      if (filters.expType === "non_gst" && isGst) return false;
      if (filters.from && String(e.expense_date || "").slice(0, 10) < filters.from) return false;
      if (filters.to && String(e.expense_date || "").slice(0, 10) > filters.to) return false;
      if (filters.minAmt !== "" && Number(e.amount || 0) < Number(filters.minAmt)) return false;
      if (filters.maxAmt !== "" && Number(e.amount || 0) > Number(filters.maxAmt)) return false;
      if (q && !String((e.name || "") + " " + (e.category || "") + " " + (e.vendor || "")).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    filtered = [...filtered].sort((a, b) => {
      if (filters.sortBy === "oldest") return Number(a.id) - Number(b.id);
      if (filters.sortBy === "high") return Number(b.amount || 0) - Number(a.amount || 0);
      if (filters.sortBy === "low") return Number(a.amount || 0) - Number(b.amount || 0);
      return Number(b.id) - Number(a.id);
    });

    const isEmptyAll = !rows.length && !q && filters.category === "All" && !filters.payStatus && !filters.expType;
    let bodyListHtml = "";
    if (isEmptyAll) {
      bodyListHtml = `
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:86px 20px 24px;text-align:center">
          <div style="width:112px;height:112px;border-radius:50%;background:#1e6fb8;display:flex;align-items:center;justify-content:center;font-size:48px;color:#fff;box-shadow:0 8px 20px rgba(30,111,184,0.22)">👛</div>
          <div style="font-size:21px;font-weight:500;color:#475569;margin-top:18px">No expenses yet</div>
          <div style="font-size:13.5px;color:#64748b;margin-top:8px;max-width:270px;line-height:1.45">Record what your business spends and it will show up here.</div>
          <button type="button" class="btn btn-primary" id="expEmptyCreateBtn" style="margin-top:22px;padding:12px 24px;border-radius:10px;font-size:15px;font-weight:600;display:inline-flex;align-items:center;gap:8px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">
            <span>📝</span><span>Create Expense</span>
          </button>
        </div>`;
    } else if (!filtered.length) {
      bodyListHtml = `<div class="section-card muted" style="text-align:center">No expenses match filter.</div>`;
    } else if (viewTab === "category" || viewTab === "vendor") {
      const groups = {};
      filtered.forEach(e => {
        const k = viewTab === "category" ? (e.category || "General") : (e.vendor || "Direct / No Seller");
        if (!groups[k]) groups[k] = [];
        groups[k].push(e);
      });
      bodyListHtml = Object.entries(groups).map(([grp, list]) => `
        <div style="margin-top:10px">
          <div style="background:#eef2ff;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#31398c;display:flex;justify-content:space-between;margin-bottom:6px">
            <span>${esc(grp)}</span><span>${rupee(list.reduce((s, x) => s + Number(x.amount || 0), 0))}</span>
          </div>
          ${list.map(renderExpCard).join("")}
        </div>`).join("");
    } else {
      bodyListHtml = filtered.map(renderExpCard).join("");
    }

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="expBackBtn">←</button><h1>Expenses</h1></div>
        <button type="button" id="expAddBtn" style="font-size:14px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>📝</span><span>Create New</span></button>
      </div>
      <div class="page-body">
        <div class="ref-search-row">
          <div class="ref-search-box" style="height:44px;flex:1">
            <span>🔍</span>
            <input id="expSearchInp" value="${esc(q)}" placeholder="Search Expenses">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="expFilterBtn" title="Filters">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/><circle cx="9" cy="6" r="2" fill="#fff"/><circle cx="15" cy="12" r="2" fill="#fff"/><circle cx="10" cy="18" r="2" fill="#fff"/></svg>
          </button>
        </div>

        <div class="ref-chip-row">
          ${[["all", "All Expenses"], ["category", "Category Wise"], ["vendor", "Vendor Wise"]].map(([id, lbl]) => `
            <button type="button" class="ref-chip ${viewTab === id ? "active" : ""}" data-etab="${id}">${lbl}</button>
          `).join("")}
        </div>

        ${bodyListHtml}
      </div>`;

    document.getElementById("expBackBtn").onclick = () => ctx.back();
    const goCreate = () => openCreateExpenseOverlay(null, cats, rows.length + 1, load, ctx);
    document.getElementById("expAddBtn").onclick = goCreate;
    const emptyBtn = document.getElementById("expEmptyCreateBtn");
    if (emptyBtn) emptyBtn.onclick = goCreate;
    document.getElementById("expSearchInp").oninput = (e) => { q = e.target.value; draw(rows); };
    document.getElementById("expFilterBtn").onclick = () => openFiltersOverlay(rows);
    container.querySelectorAll("[data-etab]").forEach(b => { b.onclick = () => { viewTab = b.dataset.etab; draw(rows); }; });
    container.querySelectorAll(".exp-row-card").forEach(c => {
      c.onclick = (ev) => {
        if (ev.target.closest(".exp-del-btn")) return;
        const rec = filtered.find(x => String(x.id) === c.dataset.id);
        if (rec) openCreateExpenseOverlay(rec, cats, rows.length + 1, load, ctx);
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

function openCreateExpenseOverlay(existing, cats, nextSeq, onSaved, ctx) {
  let expType = existing && /\[GST\]/i.test(existing.notes || "") ? "gst" : "non_gst";
  let optionalOpen = true;
  const accounts = (() => {
    try { return JSON.parse(localStorage.getItem("nb_ledger_accounts") || "[]"); } catch { return []; }
  })();
  const state = {
    voucher_no: existing ? `EXP${existing.id}` : `EXP${nextSeq || 1}`,
    expense_date: existing?.expense_date || today(),
    invoice_date: existing?.expense_date || today(),
    invoice_no: "",
    category: existing?.category || "",
    vendor: existing?.vendor || "",
    amount: existing ? String(existing.amount || "") : "",
    mark_paid: (existing?.status || "Paid") === "Paid",
    payment_mode: existing?.payment_mode || "Cash",
    account: accounts[0]?.name || "",
    payment_date: today(),
    items: [],
    add_charges: 0,
    tds_tcs: 0,
    discount: 0,
    notes: (existing?.notes || "").replace(/^\[GST\]\s*/i, ""),
    attachment_url: ""
  };

  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";

  function calcGstTotal() {
    const itemsTot = state.items.reduce((s, i) => s + Number(i.quantity || 1) * Number(i.rate || 0) * (1 - Number(i.discount_rate || 0) / 100) * (1 + Number(i.gst_rate || 0) / 100), 0);
    return Math.max(0, itemsTot + Number(state.add_charges || 0) - Number(state.tds_tcs || 0) - Number(state.discount || 0));
  }

  function draw() {
    const options = [...new Set([...(cats || []), state.category].filter(Boolean))];
    const modes = [["Cash", "💵"], ["Cheque", "🏛"], ["Net Banking", "🏛"], ["UPI", "📱"], ["Card", "💳"]];
    const totalAmt = expType === "gst" && state.items.length ? calcGstTotal() : Number(state.amount || 0);

    ov.innerHTML = `
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ceBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${existing ? "Edit Expense" : "Create Expense"}</h2>
        </div>
      </div>

      <div style="flex:1;overflow:auto;padding-top:56px;padding-bottom:84px;background:#f1f3f6">
        <div style="background:#f5c518;padding:6px 16px 12px;display:flex;align-items:center;gap:24px">
          ${[["non_gst", "Non GST Expense"], ["gst", "GST Expense"]].map(([id, lbl]) => `
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;font-weight:500;color:#111827;cursor:pointer">
              <input type="radio" name="ceType" value="${id}" ${expType === id ? "checked" : ""} style="width:18px;height:18px;accent-color:#111827">
              <span>${lbl}</span>
            </label>`).join("")}
        </div>

        <div class="ref-block">
          <button type="button" class="flex-between" id="ceMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:15px;font-weight:700;color:#31398c">${esc(state.voucher_no)}</div>
              <div class="text-xs muted" style="margin-top:4px">📅 ${formatDate(state.expense_date)}</div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>

          <div style="font-size:14px;font-weight:500;color:#475569;margin-top:6px">Category</div>
          <select class="select" id="ceCatSel" style="height:46px;border-radius:8px">
            <option value="">Select Category</option>
            ${options.map(c => `<option value="${esc(c)}" ${state.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
          </select>

          ${expType === "gst" ? `
            <div class="row-2" style="margin-top:6px">
              <div class="field" style="margin:0"><label>Invoice Date</label><input class="input" type="date" id="ceInvDate" value="${esc(state.invoice_date)}"></div>
              <div class="field" style="margin:0"><label>Invoice No.</label><input class="input" id="ceInvNo" value="${esc(state.invoice_no)}" placeholder="Bill No."></div>
            </div>
          ` : ""}
        </div>

        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827"><span>👤</span><span>Seller Details</span></div>
            ${state.vendor ? `<button type="button" class="btn-pill-indigo" id="ceSellerBtn">Change</button>` : ""}
          </div>
          ${state.vendor ? `
            <div style="padding:10px 12px;border:1px solid #e2e8f0;border-radius:10px;background:#fffbeb;font-weight:600">${esc(state.vendor)}</div>
          ` : `
            <button type="button" class="btn-soft-yellow" id="ceSellerBtn" style="width:100%">+ Add Seller</button>
          `}
        </div>

        ${expType === "gst" ? `
          <div class="ref-block">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827"><span>📦</span><span>Items / Services ${state.items.length ? `(${state.items.length})` : ""}</span></div>
            ${state.items.map(it => `
              <div class="flex-between" style="padding:8px 10px;border:1px solid #e2e8f0;border-radius:8px;background:#f8fafc;font-size:13px">
                <span><strong>${esc(it.name)}</strong> (${it.quantity} ${esc(it.unit)})</span>
                <strong>${rupee(Number(it.quantity || 1) * Number(it.rate || 0) * (1 + Number(it.gst_rate || 0) / 100))}</strong>
              </div>`).join("")}
            <button type="button" class="btn-soft-yellow" id="ceAddItemBtn" style="width:100%">+ Add Item</button>
          </div>
        ` : ""}

        <div class="ref-block">
          ${expType === "non_gst" ? `
            <div style="position:relative">
              <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:700">₹</span>
              <input class="input" id="ceAmtInp" type="number" step="0.01" min="0" value="${esc(state.amount)}" placeholder="Expense Amount" style="height:50px;padding-left:34px;border-radius:8px;font-size:15px">
            </div>
          ` : ""}

          <label style="display:flex;align-items:center;gap:10px;font-size:15.5px;font-weight:600;color:#111827;cursor:pointer">
            <input type="checkbox" id="cePaidChk" ${state.mark_paid ? "checked" : ""} style="width:18px;height:18px;accent-color:#eab308">
            <span>Mark as Paid</span>
          </label>

          ${state.mark_paid ? `
            <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
              ${modes.map(([m, ico]) => {
                const act = state.payment_mode === m;
                return `<button type="button" class="ce-mode-pill" data-mode="${m}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${act ? "#31398c" : "#cbd5e1"};background:${act ? "#eef2ff" : "#fff"};font-weight:${act ? "700" : "500"};font-size:13px;white-space:nowrap;flex-shrink:0"><span>${ico}</span><span>${m}</span></button>`;
              }).join("")}
            </div>
            <select class="select" id="ceAccSel" style="height:48px;border-radius:8px">
              <option value="">Account</option>
              ${accounts.map(a => `<option value="${esc(a.name)}" ${state.account === a.name ? "selected" : ""}>${esc(a.name)}</option>`).join("")}
            </select>
            ${expType === "gst" ? `<div class="field" style="margin:0"><label>Payment Date</label><input class="input" type="date" id="cePayDate" value="${esc(state.payment_date)}"></div>` : ""}
          ` : ""}
        </div>

        ${expType === "gst" ? `
          <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
            <button type="button" class="btn-soft-yellow" id="ceAddChgBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${state.add_charges ? `Charges: ${rupee(state.add_charges)}` : "+ Add Additional Charges"}</button>
            <button type="button" class="btn-soft-yellow" id="ceTdsBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${state.tds_tcs ? `TDS/TCS: ${rupee(state.tds_tcs)}` : "+ Add TDS / TCS"}</button>
            <button type="button" class="btn-soft-yellow" id="ceDiscBtn" style="min-height:36px;padding:6px 14px;font-size:13px">${state.discount ? `Discount: ${rupee(state.discount)}` : "+ Add Expense Level Discount"}</button>
          </div>
        ` : ""}

        <div class="ref-block">
          <button type="button" id="ceOptToggle" style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span><span>${optionalOpen ? "⌃" : "⌄"}</span>
          </button>
          ${optionalOpen ? `
            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
              <button type="button" class="btn-pill-indigo" id="ceNotesBtn">${state.notes ? "Edit" : "+ Add"}</button>
            </div>
            <div style="padding:8px 0">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span>📎</span><span style="font-size:15px">Attach Expense Document</span></div>
              <button type="button" id="ceAttachBtn" style="width:92px;height:112px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f3f4f6;display:flex;align-items:center;justify-content:center;overflow:hidden">
                ${state.attachment_url ? `<img src="${esc(resolveServerAsset(state.attachment_url))}" alt="Expense doc" style="width:100%;height:100%;object-fit:cover">` : `<span style="font-size:24px;color:#334155">+</span>`}
              </button>
            </div>
          ` : ""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ceSaveBtn" style="width:100%;min-height:48px;font-size:15.5px;font-weight:600;border-radius:10px">
          ${existing ? "Update Expense" : `Save Expense${totalAmt > 0 ? ` (${rupee(totalAmt)})` : ""}`}
        </button>
      </div>`;

    ov.querySelector("#ceBackBtn").onclick = () => ov.remove();
    ov.querySelectorAll('input[name="ceType"]').forEach(r => { r.onchange = () => { if (r.checked) { expType = r.value; draw(); } }; });
    ov.querySelector("#ceCatSel").onchange = (e) => { state.category = e.target.value; };
    ov.querySelector("#ceMetaBtn").onclick = () => openSheet({
      title: "Expense Voucher & Date",
      html: `<form id="ceMForm"><div class="row-2"><div class="field"><label>Voucher No</label><input class="input" name="v" value="${esc(state.voucher_no)}"></div><div class="field"><label>Date</label><input class="input" type="date" name="d" value="${esc(state.expense_date)}"></div></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,
      onOpen: () => {
        document.getElementById("ceMForm").onsubmit = (e) => {
          e.preventDefault();
          state.voucher_no = e.target.v.value.trim() || state.voucher_no;
          state.expense_date = e.target.d.value || state.expense_date;
          closeSheet();
          draw();
        };
      }
    });
    ov.querySelector("#ceSellerBtn").onclick = () => openPartyListsOverlay(ctx, (sup) => { state.vendor = sup.name; draw(); }, { mode: "seller" });
    const addItemBtn = ov.querySelector("#ceAddItemBtn");
    if (addItemBtn) addItemBtn.onclick = () => openProductListOverlay(ctx, state.items, (items) => { state.items = items; draw(); });
    const amtInp = ov.querySelector("#ceAmtInp");
    if (amtInp) amtInp.oninput = (e) => { state.amount = e.target.value; };
    ov.querySelector("#cePaidChk").onchange = (e) => { state.mark_paid = e.target.checked; draw(); };
    ov.querySelectorAll(".ce-mode-pill").forEach(b => { b.onclick = () => { state.payment_mode = b.dataset.mode; draw(); }; });
    const accSel = ov.querySelector("#ceAccSel");
    if (accSel) accSel.onchange = (e) => { state.account = e.target.value; };
    const invDate = ov.querySelector("#ceInvDate");
    if (invDate) invDate.onchange = (e) => { state.invoice_date = e.target.value; };
    const invNo = ov.querySelector("#ceInvNo");
    if (invNo) invNo.oninput = (e) => { state.invoice_no = e.target.value; };
    const payDt = ov.querySelector("#cePayDate");
    if (payDt) payDt.onchange = (e) => { state.payment_date = e.target.value; };

    const promptAmt = (title, key) => {
      const v = window.prompt(title, String(state[key] || 0));
      if (v !== null) { state[key] = Number(v || 0); draw(); }
    };
    const chgBtn = ov.querySelector("#ceAddChgBtn");
    if (chgBtn) chgBtn.onclick = () => promptAmt("Additional Charges (₹)", "add_charges");
    const tdsBtn = ov.querySelector("#ceTdsBtn");
    if (tdsBtn) tdsBtn.onclick = () => promptAmt("TDS / TCS Amount (₹)", "tds_tcs");
    const discBtn = ov.querySelector("#ceDiscBtn");
    if (discBtn) discBtn.onclick = () => promptAmt("Expense Level Discount (₹)", "discount");

    ov.querySelector("#ceOptToggle").onclick = () => { optionalOpen = !optionalOpen; draw(); };
    const notesBtn = ov.querySelector("#ceNotesBtn");
    if (notesBtn) notesBtn.onclick = () => {
      const n = window.prompt("Notes / Remarks", state.notes);
      if (n !== null) { state.notes = n; draw(); }
    };
    const attachBtn = ov.querySelector("#ceAttachBtn");
    if (attachBtn) attachBtn.onclick = async () => {
      const pic = await pickImageAsDataUrl();
      if (!pic) return;
      const up = await api("/api/uploads", { method: "POST", body: JSON.stringify({ dataBase64: pic.dataBase64, folder: "expenses", filename: pic.filename }) });
      state.attachment_url = up.url;
      toast("Expense document attached");
      draw();
    };

    ov.querySelector("#ceSaveBtn").onclick = async () => {
      const finalAmt = expType === "gst" && state.items.length ? calcGstTotal() : Number(ov.querySelector("#ceAmtInp")?.value || state.amount || 0);
      if (!(finalAmt > 0)) return toast("Enter Expense Amount");
      const cat = state.category || "General";
      const payload = {
        name: existing?.name || `${cat}${state.vendor ? ` - ${state.vendor}` : ""}`,
        category: cat,
        amount: Number(finalAmt.toFixed(2)),
        expense_date: state.expense_date,
        payment_mode: state.payment_mode,
        vendor: state.vendor,
        status: state.mark_paid ? "Paid" : "Unpaid",
        notes: `${expType === "gst" ? "[GST] " : ""}${state.notes || ""}`.trim()
      };
      if (existing) await api(`/api/expenses/${existing.id}`, { method: "PUT", body: JSON.stringify(payload) });
      else await api("/api/expenses", { method: "POST", body: JSON.stringify(payload) });
      ov.remove();
      toast(existing ? "Expense updated" : "Expense saved");
      onSaved();
    };
  }
  document.body.appendChild(ov);
  draw();
}
