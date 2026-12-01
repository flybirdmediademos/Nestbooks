import { api, resolveServerAsset } from "../core/api.js";
import { INDIAN_STATES, UNITS, GST_RATES } from "../core/config.js";
import { esc, rupee, today, addDays, openSheet, closeSheet, pickImageAsDataUrl, printHtmlDocument, toast } from "../core/utils.js";
import { buildDocumentHtml } from "./invoicePrint.js";

export async function renderInvoiceFormScreen(container, ctx, params = {}) {
  const biz = ctx.boot?.business || {};
  const editId = params.editId || null;
  const initialType = params.invoiceType || "Tax";
  let clientReqId = `mob_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  let saving = false;

  let formState = {
    invoice_type: initialType,
    customer_id: ctx.boot?.customers?.[0]?.id || "",
    number: "",
    invoice_date: today(),
    due_date: addDays(today(), 15),
    place_of_supply: biz.state || "Maharashtra",
    billing_address: "",
    shipping_address: "",
    customer_gstin: "",
    cash_discount: 0,
    additional_charges: 0,
    round_off_auto: true,
    terms_conditions: biz.terms_conditions || "",
    notes: "",
    include_signature: true,
    attachment_url: "",
    payment_status: "Unpaid",
    record_payment_amount: "",
    record_payment_mode: "UPI",
    items: []
  };

  if (editId) {
    try {
      const existing = await api(`/api/invoices/${editId}`);
      formState = {
        ...formState,
        invoice_type: existing.invoice_type || "Tax",
        customer_id: existing.customer_id,
        number: existing.number || "",
        invoice_date: existing.invoice_date || today(),
        due_date: existing.due_date || addDays(today(), 15),
        place_of_supply: existing.place_of_supply || biz.state || "Maharashtra",
        billing_address: existing.billing_address || existing.customer_address || "",
        shipping_address: existing.shipping_address || "",
        customer_gstin: existing.customer_gstin || "",
        cash_discount: Number(existing.cash_discount || 0),
        additional_charges: Number(existing.additional_charges || 0),
        round_off_auto: Number(existing.round_off || 0) !== 0,
        terms_conditions: existing.terms_conditions || biz.terms_conditions || "",
        notes: existing.notes || "",
        include_signature: existing.include_signature !== 0,
        attachment_url: existing.attachment_url || "",
        payment_status: existing.status || "Unpaid",
        items: (existing.items || []).map(i => ({
          product_id: i.product_id,
          name: i.product_name || "",
          hsn_sac: i.hsn_sac || "",
          quantity: Number(i.quantity || 1),
          unit: i.unit || "PCS",
          rate: Number(i.rate || 0),
          discount_rate: Number(i.discount_rate || 0),
          gst_rate: Number(i.gst_rate || 0)
        }))
      };
    } catch (err) {
      toast(err.message);
    }
  } else {
    const firstProd = ctx.boot?.products?.[0];
    if (firstProd) {
      formState.items.push({
        product_id: firstProd.id,
        name: firstProd.name,
        hsn_sac: firstProd.hsn_sac || "",
        quantity: 1,
        unit: firstProd.primary_unit || "PCS",
        rate: Number(firstProd.sale_price || 0),
        discount_rate: 0,
        gst_rate: initialType === "Retail" ? 0 : Number(firstProd.gst_rate || 18)
      });
    }
    syncCustomerFields(formState.customer_id);
  }

  function syncCustomerFields(cid) {
    const c = (ctx.boot?.customers || []).find(x => String(x.id) === String(cid));
    if (!c) return;
    formState.customer_gstin = c.gstin || "";
    formState.billing_address = c.billing_address || "";
    formState.shipping_address = c.shipping_address || c.billing_address || "";
    formState.place_of_supply = c.state || biz.state || "Maharashtra";
  }

  function calcTotals() {
    const interState = (formState.place_of_supply || biz.state) && biz.state && formState.place_of_supply !== biz.state;
    let taxable = 0, cgst = 0, sgst = 0, igst = 0;
    const computedItems = formState.items.map(it => {
      const qty = Number(it.quantity || 0);
      const rate = Number(it.rate || 0);
      const discPct = Number(it.discount_rate || 0);
      const gstPct = Number(it.gst_rate || 0);
      const base = qty * rate;
      const lineTaxable = Math.max(0, base * (1 - discPct / 100));
      const gstAmt = lineTaxable * (gstPct / 100);
      const lIgst = interState ? gstAmt : 0;
      const lCgst = interState ? 0 : gstAmt / 2;
      const lSgst = interState ? 0 : gstAmt / 2;
      taxable += lineTaxable;
      cgst += lCgst;
      sgst += lSgst;
      igst += lIgst;
      return { ...it, taxable_amount: lineTaxable, cgst: lCgst, sgst: lSgst, igst: lIgst, total: lineTaxable + gstAmt };
    });
    const rawGrand = taxable + cgst + sgst + igst - Number(formState.cash_discount || 0) + Number(formState.additional_charges || 0);
    const roundOff = formState.round_off_auto ? Math.round(rawGrand) - rawGrand : 0;
    const grand = Math.max(0, rawGrand + roundOff);
    return { interState, taxable, cgst, sgst, igst, roundOff, grand, computedItems };
  }

  function render() {
    const customers = ctx.boot?.customers || [];
    const products = ctx.boot?.products || [];
    const t = calcTotals();

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${editId ? "Edit Invoice" : "Create Invoice"}</h1>
        </div>
        <button type="button" class="btn btn-sm btn-dark" id="invPreviewTopBtn">Preview</button>
      </div>

      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${formState.invoice_type === "Tax" ? "active" : ""}" data-itype="Tax">Tax Invoice</button>
          <button type="button" class="filter-chip ${formState.invoice_type === "Retail" ? "active" : ""}" data-itype="Retail">Retail Invoice</button>
        </div>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px">
            <h2 class="section-title">Customer &amp; Supply Details</h2>
            <button type="button" class="section-link" id="quickAddCustBtn">+ New Customer</button>
          </div>
          <div class="field">
            <label>Select Customer</label>
            <select class="select" id="invCustSel">
              <option value="">-- Select Customer --</option>
              ${customers.map(c => `<option value="${c.id}" ${String(c.id) === String(formState.customer_id) ? "selected" : ""}>${esc(c.name)} (${esc(c.state || "Local")})</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Customer GSTIN</label><input class="input" id="invGstin" value="${esc(formState.customer_gstin)}" placeholder="Optional"></div>
            <div class="field"><label>Place of Supply</label><select class="select" id="invPos">${INDIAN_STATES.map(s => `<option ${s === formState.place_of_supply ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Billing Address</label><input class="input" id="invBillAddr" value="${esc(formState.billing_address)}" placeholder="Billing address"></div>
            <div class="field"><label>Shipping Address</label><input class="input" id="invShipAddr" value="${esc(formState.shipping_address)}" placeholder="Shipping address"></div>
          </div>
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Invoice Metadata</h2>
          <div class="row-2">
            <div class="field"><label>Invoice Number</label><input class="input" id="invNo" value="${esc(formState.number)}" placeholder="Auto-generated"></div>
            <div class="field"><label>Payment Status</label>
              <select class="select" id="invPayStatus">
                ${["Unpaid", "Paid", "Partial", "Draft"].map(s => `<option ${formState.payment_status === s ? "selected" : ""}>${s}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="row-2">
            <div class="field"><label>Invoice Date</label><input class="input" type="date" id="invDate" value="${esc(formState.invoice_date)}"></div>
            <div class="field"><label>Due Date</label><input class="input" type="date" id="invDueDate" value="${esc(formState.due_date)}"></div>
          </div>
          ${!editId ? `
            <div class="row-2">
              <div class="field"><label>Record Payment Now (₹)</label><input class="input" type="number" step="0.01" min="0" id="invPayNow" value="${esc(formState.record_payment_amount)}" placeholder="0.00"></div>
              <div class="field"><label>Payment Mode</label><select class="select" id="invPayMode"><option>UPI</option><option>Cash</option><option>Bank Transfer</option><option>Card</option></select></div>
            </div>
          ` : ""}
        </section>

        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px">
            <h2 class="section-title">Products &amp; Services (${formState.items.length})</h2>
            <button type="button" class="section-link" id="quickAddProdBtn">+ New Product</button>
          </div>
          <div id="invItemsWrap" style="display:flex;flex-direction:column;gap:10px">
            ${formState.items.map((it, idx) => `
              <div class="doc-card" style="background:#f9fafb">
                <div class="flex-between">
                  <strong class="text-sm">Item #${idx + 1}</strong>
                  <button type="button" class="text-xs fw-700 rem-line-btn" style="color:#dc2626" data-idx="${idx}">Remove</button>
                </div>
                <select class="select line-prod" data-idx="${idx}">
                  ${products.map(p => `<option value="${p.id}" ${String(p.id) === String(it.product_id) ? "selected" : ""}>${esc(p.name)} (${esc(p.hsn_sac || "No HSN")})</option>`).join("")}
                </select>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Qty</label><input class="input line-qty" data-idx="${idx}" type="number" step="0.001" min="0.001" value="${it.quantity}"></div>
                  <div class="field" style="margin:0"><label>Unit</label><select class="select line-unit" data-idx="${idx}">${UNITS.map(u => `<option ${u === it.unit ? "selected" : ""}>${u}</option>`).join("")}</select></div>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>Rate (₹)</label><input class="input line-rate" data-idx="${idx}" type="number" step="0.01" min="0" value="${it.rate}"></div>
                  <div class="field" style="margin:0"><label>Disc %</label><input class="input line-disc" data-idx="${idx}" type="number" step="0.01" min="0" max="100" value="${it.discount_rate}"></div>
                </div>
                <div class="row-2">
                  <div class="field" style="margin:0"><label>GST %</label><select class="select line-gst" data-idx="${idx}">${GST_RATES.map(r => `<option value="${r}" ${Number(it.gst_rate) === r ? "selected" : ""}>${r}%</option>`).join("")}</select></div>
                  <div class="field" style="margin:0"><label>HSN / SAC</label><input class="input line-hsn" data-idx="${idx}" value="${esc(it.hsn_sac)}"></div>
                </div>
              </div>
            `).join("")}
          </div>
          <button type="button" class="btn btn-outline btn-sm" style="width:100%;margin-top:10px" id="addLineBtn">+ Add Product / Line</button>
        </section>

        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Charges, Bank, Terms &amp; Attachments</h2>
          <div class="row-2">
            <div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" min="0" id="invCashDisc" value="${formState.cash_discount}"></div>
            <div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" min="0" id="invAddChg" value="${formState.additional_charges}"></div>
          </div>
          <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" id="invRoundOff" ${formState.round_off_auto ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" id="invSigToggle" ${formState.include_signature ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Bank Details (from Business Profile)</label><textarea class="textarea" readonly style="background:#f8fafc">${esc(biz.bank_details || "Add bank details in Settings → Bank & Payment Settings")}</textarea></div>
          <div class="field"><label>Terms &amp; Conditions</label><textarea class="textarea" id="invTerms">${esc(formState.terms_conditions)}</textarea></div>
          <div class="field"><label>Notes</label><input class="input" id="invNotes" value="${esc(formState.notes)}" placeholder="Optional remarks"></div>
          <div class="flex-between">
            <span class="text-xs muted">${formState.attachment_url ? `Attached: ✓ Photo saved` : "No attachment added"}</span>
            <button type="button" class="btn btn-outline btn-sm" id="invAttachBtn">${formState.attachment_url ? "Change Attachment" : "+ Attach Receipt / File"}</button>
          </div>
          ${formState.attachment_url ? `<img src="${esc(resolveServerAsset(formState.attachment_url))}" alt="Attachment" style="width:80px;height:80px;object-fit:cover;border-radius:8px;margin-top:8px">` : ""}
        </section>

        <section class="section-card" style="background:#171022;color:#fff">
          <div class="flex-between text-sm"><span>Taxable Amount</span><span>${rupee(t.taxable)}</span></div>
          ${t.interState
            ? `<div class="flex-between text-sm"><span>IGST</span><span>${rupee(t.igst)}</span></div>`
            : `<div class="flex-between text-sm"><span>CGST</span><span>${rupee(t.cgst)}</span></div>
               <div class="flex-between text-sm"><span>SGST</span><span>${rupee(t.sgst)}</span></div>`}
          ${t.roundOff ? `<div class="flex-between text-sm"><span>Round Off</span><span>${rupee(t.roundOff)}</span></div>` : ""}
          <div class="flex-between" style="font-size:18px;font-weight:800;margin-top:8px;padding-top:8px;border-top:1px solid rgba(255,255,255,0.2)">
            <span>Total Amount</span><span style="color:#f5c518" id="invGrandSpan">${rupee(t.grand)}</span>
          </div>
        </section>

        <div class="row-2" style="margin-bottom:12px">
          ${!editId ? `<button type="button" class="btn btn-outline" id="saveDraftBtn">Save Draft</button>` : `<button type="button" class="btn btn-outline" id="cancelEditBtn">Cancel</button>`}
          <button type="button" class="btn btn-primary" id="saveInvoiceBtn">${editId ? "Update Invoice" : "Save Invoice"}</button>
        </div>
      </div>`;

    bindEvents();
  }

  function updateSummaryDom() {
    const t = calcTotals();
    const el = document.getElementById("invGrandSpan");
    if (el) el.textContent = rupee(t.grand);
  }

  function bindEvents() {
    document.getElementById("invFormBackBtn").onclick = () => ctx.back();
    const canBtn = document.getElementById("cancelEditBtn");
    if (canBtn) canBtn.onclick = () => ctx.back();

    document.querySelectorAll("[data-itype]").forEach(b => {
      b.onclick = () => {
        formState.invoice_type = b.dataset.itype;
        render();
      };
    });

    document.getElementById("invCustSel").onchange = (e) => {
      formState.customer_id = e.target.value;
      syncCustomerFields(e.target.value);
      render();
    };
    document.getElementById("invGstin").oninput = (e) => { formState.customer_gstin = e.target.value; };
    document.getElementById("invPos").onchange = (e) => { formState.place_of_supply = e.target.value; render(); };
    document.getElementById("invBillAddr").oninput = (e) => { formState.billing_address = e.target.value; };
    document.getElementById("invShipAddr").oninput = (e) => { formState.shipping_address = e.target.value; };
    document.getElementById("invNo").oninput = (e) => { formState.number = e.target.value; };
    document.getElementById("invPayStatus").onchange = (e) => { formState.payment_status = e.target.value; };
    document.getElementById("invDate").onchange = (e) => { formState.invoice_date = e.target.value; };
    document.getElementById("invDueDate").onchange = (e) => { formState.due_date = e.target.value; };
    const payNow = document.getElementById("invPayNow");
    if (payNow) payNow.oninput = (e) => { formState.record_payment_amount = e.target.value; };
    const payMode = document.getElementById("invPayMode");
    if (payMode) payMode.onchange = (e) => { formState.record_payment_mode = e.target.value; };

    document.getElementById("invCashDisc").oninput = (e) => { formState.cash_discount = Number(e.target.value || 0); updateSummaryDom(); };
    document.getElementById("invAddChg").oninput = (e) => { formState.additional_charges = Number(e.target.value || 0); updateSummaryDom(); };
    document.getElementById("invRoundOff").onchange = (e) => { formState.round_off_auto = e.target.checked; render(); };
    document.getElementById("invSigToggle").onchange = (e) => { formState.include_signature = e.target.checked; };
    document.getElementById("invTerms").oninput = (e) => { formState.terms_conditions = e.target.value; };
    document.getElementById("invNotes").oninput = (e) => { formState.notes = e.target.value; };

    document.getElementById("addLineBtn").onclick = () => {
      const p = ctx.boot?.products?.[0];
      if (!p) return toast("Add a product first using + New Product");
      formState.items.push({
        product_id: p.id, name: p.name, hsn_sac: p.hsn_sac || "",
        quantity: 1, unit: p.primary_unit || "PCS", rate: Number(p.sale_price || 0),
        discount_rate: 0, gst_rate: formState.invoice_type === "Retail" ? 0 : Number(p.gst_rate || 18)
      });
      render();
    };

    document.querySelectorAll(".rem-line-btn").forEach(b => {
      b.onclick = () => {
        if (formState.items.length <= 1) return toast("Invoice must have at least 1 item");
        formState.items.splice(Number(b.dataset.idx), 1);
        render();
      };
    });

    document.querySelectorAll(".line-prod").forEach(sel => {
      sel.onchange = () => {
        const idx = Number(sel.dataset.idx);
        const p = (ctx.boot?.products || []).find(x => String(x.id) === sel.value);
        if (!p) return;
        formState.items[idx] = {
          ...formState.items[idx],
          product_id: p.id, name: p.name, hsn_sac: p.hsn_sac || "",
          unit: p.primary_unit || "PCS", rate: Number(p.sale_price || 0),
          gst_rate: formState.invoice_type === "Retail" ? 0 : Number(p.gst_rate || 18)
        };
        render();
      };
    });

    document.querySelectorAll(".line-qty").forEach(el => {
      el.oninput = () => { formState.items[Number(el.dataset.idx)].quantity = Number(el.value || 0); updateSummaryDom(); };
    });
    document.querySelectorAll(".line-unit").forEach(el => {
      el.onchange = () => { formState.items[Number(el.dataset.idx)].unit = el.value; };
    });
    document.querySelectorAll(".line-rate").forEach(el => {
      el.oninput = () => { formState.items[Number(el.dataset.idx)].rate = Number(el.value || 0); updateSummaryDom(); };
    });
    document.querySelectorAll(".line-disc").forEach(el => {
      el.oninput = () => { formState.items[Number(el.dataset.idx)].discount_rate = Number(el.value || 0); updateSummaryDom(); };
    });
    document.querySelectorAll(".line-gst").forEach(el => {
      el.onchange = () => { formState.items[Number(el.dataset.idx)].gst_rate = Number(el.value || 0); render(); };
    });
    document.querySelectorAll(".line-hsn").forEach(el => {
      el.oninput = () => { formState.items[Number(el.dataset.idx)].hsn_sac = el.value; };
    });

    document.getElementById("invAttachBtn").onclick = async () => {
      const pic = await pickImageAsDataUrl();
      if (!pic) return;
      const up = await api("/api/uploads", {
        method: "POST",
        body: JSON.stringify({ dataBase64: pic.dataBase64, folder: "invoices", filename: pic.filename })
      });
      formState.attachment_url = up.url;
      toast("Attachment uploaded");
      render();
    };

    document.getElementById("quickAddCustBtn").onclick = () => openQuickCustomerSheet(ctx, (newId) => {
      formState.customer_id = newId;
      syncCustomerFields(newId);
      render();
    });

    document.getElementById("quickAddProdBtn").onclick = () => openQuickProductSheet(ctx, (prod) => {
      formState.items.push({
        product_id: prod.id, name: prod.name, hsn_sac: prod.hsn_sac || "",
        quantity: 1, unit: prod.primary_unit || "PCS", rate: Number(prod.sale_price || 0),
        discount_rate: 0, gst_rate: Number(prod.gst_rate || 18)
      });
      render();
    });

    document.getElementById("invPreviewTopBtn").onclick = () => {
      const t = calcTotals();
      const c = (ctx.boot?.customers || []).find(x => String(x.id) === String(formState.customer_id));
      const html = buildDocumentHtml({
        ...formState,
        customer_name: c?.name || "Customer",
        customer_phone: c?.phone || "",
        taxable_total: t.taxable,
        cgst_total: t.cgst,
        sgst_total: t.sgst,
        igst_total: t.igst,
        round_off: t.roundOff,
        grand_total: t.grand,
        items: t.computedItems.map(i => ({ ...i, product_name: i.name }))
      }, biz, formState.invoice_type === "Retail" ? "Retail Invoice" : "Tax Invoice");
      printHtmlDocument(html, formState.number || "Invoice Preview");
    };

    const draftBtn = document.getElementById("saveDraftBtn");
    if (draftBtn) draftBtn.onclick = () => submitInvoice("Draft");
    document.getElementById("saveInvoiceBtn").onclick = () => submitInvoice(formState.payment_status);
  }

  async function submitInvoice(forcedStatus) {
    if (saving) return;
    if (!formState.customer_id) return toast("Please select a customer");
    if (!formState.items.length) return toast("Add at least one item");
    saving = true;
    const btn = document.getElementById("saveInvoiceBtn");
    if (btn) { btn.disabled = true; btn.textContent = "Saving..."; }
    try {
      const t = calcTotals();
      const payload = {
        customer_id: Number(formState.customer_id),
        number: formState.number.trim() || undefined,
        invoice_date: formState.invoice_date,
        due_date: formState.due_date,
        place_of_supply: formState.place_of_supply,
        invoice_type: formState.invoice_type,
        billing_address: formState.billing_address,
        shipping_address: formState.shipping_address,
        customer_gstin: formState.customer_gstin,
        cash_discount: Number(formState.cash_discount || 0),
        additional_charges: Number(formState.additional_charges || 0),
        round_off: Number(t.roundOff.toFixed(2)),
        terms_conditions: formState.terms_conditions,
        notes: formState.notes,
        attachment_url: formState.attachment_url || null,
        include_signature: formState.include_signature ? 1 : 0,
        status: forcedStatus,
        client_request_id: clientReqId,
        record_payment_amount: formState.record_payment_amount ? Number(formState.record_payment_amount) : 0,
        record_payment_mode: formState.record_payment_mode,
        items: formState.items.map(i => ({
          product_id: Number(i.product_id),
          hsn_sac: i.hsn_sac,
          quantity: Number(i.quantity || 1),
          unit: i.unit,
          rate: Number(i.rate || 0),
          discount_rate: Number(i.discount_rate || 0),
          gst_rate: Number(i.gst_rate || 0)
        }))
      };
      if (editId) {
        await api(`/api/invoices/${editId}`, { method: "PUT", body: JSON.stringify(payload) });
        toast("Invoice updated & synced");
      } else {
        await api("/api/invoices", { method: "POST", body: JSON.stringify(payload) });
        toast(forcedStatus === "Draft" ? "Draft saved" : "Invoice saved & synced");
      }
      ctx.navigate(formState.invoice_type === "Retail" ? "retail" : "invoices");
    } catch (err) {
      toast(err.message);
    } finally {
      saving = false;
      if (btn) { btn.disabled = false; btn.textContent = editId ? "Update Invoice" : "Save Invoice"; }
    }
  }

  render();
}

export function openQuickCustomerSheet(ctx, onCreated) {
  openSheet({
    title: "Add New Customer",
    html: `
      <form id="qcForm">
        <div class="field"><label>Customer / Business Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${INDIAN_STATES.map(s => `<option ${s === (ctx.boot?.business?.state || "Maharashtra") ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="billing_address" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Customer</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("qcForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        const res = await api("/api/customers", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form).entries())) });
        await ctx.reloadBoot();
        closeSheet();
        toast("Customer added");
        if (onCreated) onCreated(res.id);
      };
    }
  });
}

export function openQuickProductSheet(ctx, onCreated) {
  openSheet({
    title: "Add New Product / Service",
    html: `
      <form id="qpForm">
        <div class="field"><label>Item Name</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Sale Price (₹)</label><input class="input" name="sale_price" type="number" step="0.01" required></div>
          <div class="field"><label>Purchase Price (₹)</label><input class="input" name="purchase_price" type="number" step="0.01" value="0"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>GST Rate %</label><select class="select" name="gst_rate">${GST_RATES.map(r => `<option value="${r}" ${r === 18 ? "selected" : ""}>${r}%</option>`).join("")}</select></div>
          <div class="field"><label>Unit</label><select class="select" name="primary_unit">${UNITS.map(u => `<option>${u}</option>`).join("")}</select></div>
        </div>
        <div class="row-2">
          <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Product</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("qpForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        const res = await api("/api/products", { method: "POST", body: JSON.stringify(data) });
        await ctx.reloadBoot();
        closeSheet();
        toast("Product added");
        if (onCreated) onCreated({ id: res.id, ...data });
      };
    }
  });
}
