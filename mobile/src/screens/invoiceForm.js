import { api, resolveServerAsset } from "../core/api.js";
import { INDIAN_STATES, UNITS, GST_RATES } from "../core/config.js";
import { esc, rupee, formatDate, today, addDays, openSheet, closeSheet, pickImageAsDataUrl, printHtmlDocument, shareDocumentPdf, mountScaledPdfPreview, sanitizePdfFilename, buildWhatsAppCaption, shareTextWhatsApp, toast } from "../core/utils.js";
import { resolveStateCode, validateBusinessDetails, parseStructuredBank, composeBankDetailsText, isValidIfsc } from "../core/validators.js";
import { buildDocumentHtml, getInvoicePdfSettings, saveInvoicePdfSettings, resetInvoicePdfSettings, INVOICE_TEMPLATES, getActiveTemplate, setActiveTemplate } from "./invoicePrint.js";
import { openInvoiceDraftOverlay, openNoteDraftOverlay } from "./sales.js";
import { openPortalHelpSheet } from "./einvoiceSetup.js";

function parseCityPincode(addr = "") {
  const parts = String(addr || "").split(",").map(s => s.trim()).filter(Boolean);
  let pincode = "", city = "";
  if (parts.length && /\b\d{6}\b/.test(parts[parts.length - 1])) {
    const m = parts[parts.length - 1].match(/(\d{6})/);
    if (m) pincode = m[1];
  }
  if (parts.length >= 2) city = parts[parts.length - 1].replace(/[-\s]*\d{6}/, "").trim() || parts[parts.length - 2] || "";
  return { city, pincode };
}

export async function renderInvoiceFormScreen(container, ctx, params = {}) {
  const biz = ctx.boot?.business || {};
  const editId = params.editId || null;
  const editModuleId = params.editModuleId || null;
  const initialType = params.invoiceType || "Tax";
  let clientReqId = `mob_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  let saving = false;
  let optionalOpen = true;
  let termsExpanded = false;
  let savedRetailDoc = null;

  const bizBank = parseStructuredBank(biz);
  const initSellerState = biz.state || "Andhra Pradesh (New)";
  const initSellerCode = biz.state_code || resolveStateCode(initSellerState, biz.gstin || "") || "37";

  const extraInit = {
    reverse_charge: "No",
    challan_no: "",
    vehicle_no: "",
    transporter: "",
    supply_date: today(),
    po_number: "",
    bank: null,
    additional_fields: [],
    opt_f1: "",
    opt_v1: "",
    opt_f2: "",
    opt_v2: ""
  };

  let formState = {
    invoice_type: initialType,
    sub_type: params.subType || (initialType === "JobWork" ? "Job Work" : initialType === "PurchaseInvoice" ? "Purchase Invoice" : initialType === "DeliveryChallan" ? "Delivery Challan" : initialType === "CreditNote" ? "Credit Note" : (initialType === "DebitNote" ? "Debit Note" : "")),
    retail_prefix: "",
    customer_id: "",
    number: "",
    invoice_date: today(),
    due_date: initialType === "Retail" ? today() : addDays(today(), 15),
    supply_date: today(),
    reverse_charge: "No",
    seller_state: initSellerState,
    seller_state_code: initSellerCode,
    place_of_supply: initSellerState,
    place_of_supply_code: initSellerCode,
    challan_no: "",
    vehicle_no: "",
    billing_address: "",
    billing_state: initSellerState,
    billing_state_code: initSellerCode,
    customer_gstin: "",
    same_as_billing: true,
    consignee_name: "",
    shipping_address: "",
    consignee_gstin: "",
    consignee_state: initSellerState,
    consignee_state_code: initSellerCode,
    bank_account_holder: bizBank.bank_account_holder,
    bank_account_number: bizBank.bank_account_number,
    bank_ifsc: bizBank.bank_ifsc,
    bank_name: bizBank.bank_name,
    bank_branch: bizBank.bank_branch,
    tax_inclusive: false,
    cash_discount: 0,
    additional_charges: 0,
    round_off_auto: true,
    terms_conditions: initialType === "Retail"
      ? "This is an electronically generated document."
      : (biz.terms_conditions || "1. This is an electronically generated document.\n2. All disputes are subject to seller city jurisdiction."),
    notes: "",
    include_signature: true,
    attachment_url: params.attachmentUrl || "",
    payment_status: initialType === "Retail" ? "Paid" : "Unpaid",
    record_payment_amount: "",
    record_payment_mode: initialType === "Retail" ? "Cash" : "UPI",
    extra: extraInit,
    items: []
  };

  function syncCustomerFields(cid) {
    const list = formState.invoice_type === "PurchaseInvoice" ? (ctx.boot?.suppliers || []) : (ctx.boot?.customers || []);
    const c = list.find(x => String(x.id) === String(cid));
    if (!c) return;
    const curBiz = ctx.boot?.business || biz;
    const bState = c.state || curBiz.state || "Andhra Pradesh (New)";
    const bCode = c.billing_state_code || resolveStateCode(bState, c.gstin || "");
    const bAddr = c.billing_address || c.address || "";
    const sAddr = c.shipping_address || "";
    const sameFlag = c.same_as_billing !== undefined && c.same_as_billing !== null
      ? Boolean(Number(c.same_as_billing))
      : (!sAddr || sAddr === bAddr);
    formState.customer_gstin = c.gstin || "";
    formState.billing_address = bAddr;
    formState.billing_state = bState;
    formState.billing_state_code = bCode;
    formState.place_of_supply = bState;
    formState.place_of_supply_code = bCode;
    formState.same_as_billing = sameFlag;
    formState.consignee_name = sameFlag ? (c.name || "") : (c.shipping_name || c.name || "");
    formState.shipping_address = sameFlag ? bAddr : (sAddr || bAddr);
    formState.consignee_gstin = sameFlag ? (c.gstin || "") : (c.shipping_gstin || c.gstin || "");
    formState.consignee_state = sameFlag ? bState : (c.shipping_state || bState);
    formState.consignee_state_code = sameFlag
      ? bCode
      : (c.shipping_state_code || resolveStateCode(c.shipping_state || bState, c.shipping_gstin || c.gstin || ""));
  }

  if (editId) {
    try {
      const existing = await api(`/api/invoices/${editId}`);
      const exExtra = existing.extra_details && typeof existing.extra_details === "object" ? existing.extra_details : {};
      const exBank = parseStructuredBank({
        bank_account_holder: existing.bank_account_holder || bizBank.bank_account_holder,
        bank_account_number: existing.bank_account_number || bizBank.bank_account_number,
        bank_ifsc: existing.bank_ifsc || bizBank.bank_ifsc,
        bank_name: existing.bank_name || bizBank.bank_name,
        bank_branch: existing.bank_branch || bizBank.bank_branch,
        bank_details: existing.bank_details || biz.bank_details || ""
      });
      const bState = existing.billing_state || existing.customer_state || existing.place_of_supply || biz.state || "Andhra Pradesh (New)";
      const bCode = existing.billing_state_code || resolveStateCode(bState, existing.customer_gstin || "");
      const sState = existing.seller_state || biz.state || "Andhra Pradesh (New)";
      const sCode = existing.seller_state_code || biz.state_code || resolveStateCode(sState, biz.gstin || "");
      const sameFlag = existing.same_as_billing !== undefined && existing.same_as_billing !== null
        ? Boolean(Number(existing.same_as_billing))
        : (!existing.shipping_address || existing.shipping_address === (existing.billing_address || existing.customer_address || ""));
      formState = {
        ...formState,
        invoice_type: existing.invoice_type || "Tax",
        customer_id: existing.customer_id,
        number: existing.number || "",
        invoice_date: existing.invoice_date || today(),
        due_date: existing.due_date || addDays(today(), 15),
        supply_date: existing.supply_date || existing.invoice_date || today(),
        reverse_charge: existing.reverse_charge || "No",
        seller_state: sState,
        seller_state_code: sCode,
        place_of_supply: existing.place_of_supply || bState,
        place_of_supply_code: existing.place_of_supply_code || bCode,
        challan_no: existing.challan_no || "",
        vehicle_no: existing.vehicle_no || "",
        billing_address: existing.billing_address || existing.customer_address || "",
        billing_state: bState,
        billing_state_code: bCode,
        customer_gstin: existing.customer_gstin || "",
        same_as_billing: sameFlag,
        consignee_name: existing.consignee_name || existing.customer_name || "",
        shipping_address: existing.shipping_address || existing.billing_address || "",
        consignee_gstin: existing.consignee_gstin || existing.customer_gstin || "",
        consignee_state: existing.consignee_state || bState,
        consignee_state_code: existing.consignee_state_code || bCode,
        ...exBank,
        cash_discount: Number(existing.cash_discount || 0),
        additional_charges: Number(existing.additional_charges || 0),
        round_off_auto: Number(existing.round_off || 0) !== 0,
        terms_conditions: existing.terms_conditions || biz.terms_conditions || formState.terms_conditions,
        notes: existing.notes || "",
        include_signature: existing.include_signature !== 0,
        attachment_url: existing.attachment_url || "",
        payment_status: existing.status || "Unpaid",
        extra: {
          ...extraInit,
          ...exExtra,
          reverse_charge: existing.reverse_charge || "No",
          supply_date: existing.supply_date || existing.invoice_date || today(),
          challan_no: existing.challan_no || "",
          vehicle_no: existing.vehicle_no || ""
        },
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
  } else if (editModuleId) {
    try {
      const modKey = initialType === "JobWork" ? "job-work" : initialType === "DeliveryChallan" ? "delivery-challans" : initialType === "CreditNote" ? "credit-notes" : "debit-notes";
      const rows = await api(`/api/module-records?module=${encodeURIComponent(modKey)}`);
      const rec = rows.find(r => String(r.id) === String(editModuleId));
      if (rec) {
        const extraData = typeof rec.data === "string" ? (() => { try { return JSON.parse(rec.data); } catch { return {}; } })() : (rec.data || {});
        formState = {
          ...formState,
          sub_type: extraData.sub_type || formState.sub_type,
          customer_id: extraData.customer_id || "",
          number: rec.doc_number || "",
          invoice_date: rec.record_date || today(),
          billing_address: extraData.billing_address || "",
          customer_gstin: extraData.customer_gstin || "",
          notes: rec.notes || "",
          terms_conditions: extraData.terms_conditions || formState.terms_conditions,
          items: Array.isArray(extraData.items) ? extraData.items.map(i => ({
            product_id: i.product_id,
            name: i.product_name || i.name || "Item",
            hsn_sac: i.hsn_sac || "",
            quantity: Number(i.quantity || 1),
            unit: i.unit || "PCS",
            rate: Number(i.rate || 0),
            discount_rate: Number(i.discount_rate || 0),
            gst_rate: Number(i.gst_rate || 0)
          })) : []
        };
      }
    } catch (err) {
      toast(err.message);
    }
  } else if (editId === null && initialType === "Retail") {
    // Retail starts clean showing "Add Buyer" & "Add Product" matching Image 2 (defaults to Cash Sale on Create if left blank).
  }

  function calcTotals() {
    const curBiz = ctx.boot?.business || biz;
    const interState = (formState.place_of_supply || curBiz.state) && curBiz.state && formState.place_of_supply !== curBiz.state;
    let subtotal = 0, discountTotal = 0, taxable = 0, cgst = 0, sgst = 0, igst = 0;
    const computedItems = formState.items.map(it => {
      const qty = Number(it.quantity || 0);
      const enteredRate = Number(it.rate || 0);
      const discPct = Number(it.discount_rate || 0);
      const gstPct = Number(it.gst_rate || 0);
      const baseUnitRate = formState.tax_inclusive && gstPct > 0 ? enteredRate / (1 + gstPct / 100) : enteredRate;
      const base = qty * baseUnitRate;
      const discAmt = base * (discPct / 100);
      const lineTaxable = Math.max(0, base - discAmt);
      const gstAmt = lineTaxable * (gstPct / 100);
      const lIgst = interState ? gstAmt : 0;
      const lCgst = interState ? 0 : gstAmt / 2;
      const lSgst = interState ? 0 : gstAmt / 2;
      subtotal += base;
      discountTotal += discAmt;
      taxable += lineTaxable;
      cgst += lCgst;
      sgst += lSgst;
      igst += lIgst;
      return {
        ...it,
        effective_rate: Number(baseUnitRate.toFixed(4)),
        taxable_amount: lineTaxable,
        cgst: lCgst,
        sgst: lSgst,
        igst: lIgst,
        total: lineTaxable + gstAmt
      };
    });
    const rawGrand = taxable + cgst + sgst + igst - Number(formState.cash_discount || 0) + Number(formState.additional_charges || 0);
    const roundOff = formState.round_off_auto ? Math.round(rawGrand) - rawGrand : 0;
    const grand = Math.max(0, rawGrand + roundOff);
    return { interState, subtotal, discountTotal, taxable, cgst, sgst, igst, roundOff, grand, computedItems };
  }

  function editLineItemModal(idx) {
    const it = formState.items[idx];
    if (!it) return;
    openSheet({
      title: `Edit ${it.name}`,
      html: `
        <form id="editLineForm">
          <div class="row-2">
            <div class="field"><label>Quantity</label><input class="input" type="number" step="0.001" min="0.001" name="quantity" value="${it.quantity}" required></div>
            <div class="field"><label>Unit</label><select class="select" name="unit">${UNITS.map(u => `<option ${u === it.unit ? "selected" : ""}>${u}</option>`).join("")}</select></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" name="rate" value="${it.rate}" required></div>
            <div class="field"><label>Disc %</label><input class="input" type="number" step="0.01" min="0" max="100" name="discount_rate" value="${it.discount_rate || 0}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>GST %</label><select class="select" name="gst_rate">${GST_RATES.map(r => `<option value="${r}" ${Number(it.gst_rate) === r ? "selected" : ""}>${r}%</option>`).join("")}</select></div>
            <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${esc(it.hsn_sac || "")}"></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
        </form>`,
      onOpen: () => {
        document.getElementById("editLineForm").onsubmit = (e) => {
          e.preventDefault();
          const f = Object.fromEntries(new FormData(e.target).entries());
          formState.items[idx] = {
            ...it,
            quantity: Number(f.quantity || 1),
            unit: f.unit,
            rate: Number(f.rate || 0),
            discount_rate: Number(f.discount_rate || 0),
            gst_rate: Number(f.gst_rate || 0),
            hsn_sac: f.hsn_sac
          };
          closeSheet();
          render();
        };
      }
    });
  }

  function render() {
    if (formState.invoice_type === "Retail") {
      renderRetailCreate();
      return;
    }
    const curBiz = ctx.boot?.business || {};
    const customers = formState.invoice_type === "PurchaseInvoice" ? (ctx.boot?.suppliers || []) : (ctx.boot?.customers || []);
    const t = calcTotals();
    const selBuyer = customers.find(c => String(c.id) === String(formState.customer_id));
    const typeLabel = formState.invoice_type === "Retail"
      ? "Retail Invoice"
      : formState.invoice_type === "Proforma"
        ? "Proforma Invoice"
        : formState.invoice_type === "DebitNote"
          ? "Debit Note"
          : formState.invoice_type === "CreditNote"
            ? (formState.sub_type || "Credit Note")
            : formState.invoice_type === "DeliveryChallan"
              ? (formState.sub_type || "Delivery Challan")
              : formState.invoice_type === "PurchaseInvoice"
                ? (formState.sub_type || "Purchase Invoice")
                : formState.invoice_type === "Export"
                  ? "Export Invoice"
                  : "Tax Invoice/E-Invoice";
    const isProforma = formState.invoice_type === "Proforma";
    const isDebitNote = formState.invoice_type === "DebitNote";
    const isCreditNote = formState.invoice_type === "CreditNote";
    const isChallan = formState.invoice_type === "DeliveryChallan";
    const isJobWork = formState.invoice_type === "JobWork";
    const isPurchase = formState.invoice_type === "PurchaseInvoice";
    const isNote = isDebitNote || isCreditNote || isChallan || isJobWork;
    const headerTitle = (editId || editModuleId)
      ? (isJobWork ? `Edit ${formState.sub_type || "Job Work"}` : isPurchase ? "Edit Purchase Invoice" : isChallan ? `Edit ${formState.sub_type || "Delivery Challan"}` : isCreditNote ? "Edit Credit Note" : isDebitNote ? "Edit Debit Note" : isProforma ? "Edit Proforma Invoice" : "Edit Invoice")
      : (isJobWork ? `Create ${formState.sub_type || "Job Work"}` : isPurchase ? "Create Purchase Invoice" : isChallan ? `Create ${formState.sub_type || "Delivery Challan"}` : isCreditNote ? "Create Credit Note" : isDebitNote ? "Create Debit Note" : isProforma ? "Create Proforma Invoice" : "Create Invoice");

    container.innerHTML = `
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${esc(headerTitle)}</h1>
        </div>
        ${isJobWork ? "" : `<button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>`}
      </div>

      ${isCreditNote ? `
        <div class="ref-type-bar" style="background:#f5c518;border-bottom:1px solid #e5b714;padding:6px 16px 12px;display:flex;align-items:center;gap:28px">
          ${["Credit Note", "Sales Return"].map(st => `
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;color:#334155;cursor:pointer">
              <input type="radio" name="cnSubType" value="${st}" ${(formState.sub_type || "Credit Note") === st ? "checked" : ""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${st}</span>
            </label>
          `).join("")}
        </div>
      ` : isChallan ? `
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:20px;overflow-x:auto">
          ${["Delivery Challan", "Inward Delivery Challan"].map(st => `
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="dcSubType" value="${st}" ${(formState.sub_type || "Delivery Challan") === st ? "checked" : ""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${st}</span>
            </label>
          `).join("")}
        </div>
      ` : isPurchase ? `
        <div class="ref-type-bar" style="background:#fff;border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;gap:24px;overflow-x:auto">
          ${["Purchase Invoice", "Bill Of Supply"].map(st => `
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827;white-space:nowrap;cursor:pointer">
              <input type="radio" name="purSubType" value="${st}" ${(formState.sub_type || "Purchase Invoice") === st ? "checked" : ""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${st}</span>
            </label>
          `).join("")}
        </div>
      ` : isJobWork ? `` : `
        <div class="ref-type-bar">
          <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
            <span>${esc(typeLabel)}</span>
            <span style="font-size:13px">▾</span>
          </button>
        </div>
      `}

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice Details (Two-Column Aligned Layout) -->
        <div class="ref-block" style="gap:10px">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#111827">
              <span>🧾</span><span>Invoice Details</span>
            </div>
            <span class="text-xs muted">A4 GST Layout</span>
          </div>
          <div class="row-2">
            <div class="field"><label>Invoice Number</label><input class="input" id="invNoInp" value="${esc(formState.number)}" placeholder="Auto"></div>
            <div class="field"><label>Invoice Date</label><input class="input" type="date" id="invDateInp" value="${esc(formState.invoice_date)}"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Date of Supply</label><input class="input" type="date" id="invSupplyDateInp" value="${esc(formState.supply_date || formState.invoice_date)}"></div>
            <div class="field"><label>Reverse Charge</label>
              <select class="select" id="invRevChargeSel">
                <option value="No" ${(formState.reverse_charge || "No") === "No" ? "selected" : ""}>No</option>
                <option value="Yes" ${formState.reverse_charge === "Yes" ? "selected" : ""}>Yes</option>
              </select>
            </div>
          </div>
          <div class="row-2">
            <div class="field"><label>State</label>
              <select class="select" id="invSellerStateSel">
                ${INDIAN_STATES.map(s => `<option value="${esc(s)}" ${s === formState.seller_state ? "selected" : ""}>${esc(s)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>State Code</label><input class="input" id="invSellerCodeInp" value="${esc(formState.seller_state_code || "")}" placeholder="37" maxlength="4"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Place of Supply</label>
              <select class="select" id="invPosSel">
                ${INDIAN_STATES.map(s => `<option value="${esc(s)}" ${s === formState.place_of_supply ? "selected" : ""}>${esc(s)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Challan Number</label><input class="input" id="invChallanInp" value="${esc(formState.challan_no || "")}" placeholder="Optional"></div>
          </div>
          <div class="row-2">
            <div class="field"><label>Vehicle Number</label><input class="input" id="invVehicleInp" value="${esc(formState.vehicle_no || "")}" placeholder="AP31AB1234"></div>
            <div class="field"><label>Due Date / Status</label>
              <div style="display:flex;gap:6px">
                <input class="input" type="date" id="invDueDateInp" value="${esc(formState.due_date)}" style="flex:1;min-width:0;padding:8px 6px">
                <select class="select" id="invPayStatusSel" style="width:92px;padding:8px 6px">
                  ${["Unpaid", "Paid", "Partial", "Draft"].map(s => `<option value="${s}" ${formState.payment_status === s ? "selected" : ""}>${s}</option>`).join("")}
                </select>
              </div>
            </div>
          </div>
        </div>

        <!-- Block 2: Company Details Header -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0;gap:10px">
            <div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0">
              ${curBiz.logo_url ? `<img src="${esc(resolveServerAsset(curBiz.logo_url))}" alt="Logo" style="width:44px;height:44px;border-radius:8px;object-fit:contain;border:1px solid #e2e8f0;background:#fff">` : ""}
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:700;color:#111827">${esc(curBiz.name || "My Company")}</div>
                <div class="text-xs muted" style="white-space:normal">${esc([curBiz.address, curBiz.city, curBiz.state, curBiz.pincode].filter(Boolean).join(", "))}</div>
                <div class="text-xs muted">${esc([curBiz.phone ? `Mob: ${curBiz.phone}` : "", curBiz.email].filter(Boolean).join(" · "))}</div>
                ${curBiz.gstin ? `<div class="text-xs" style="color:#31398c;font-weight:600">GSTIN: ${esc(curBiz.gstin)} (Code: ${esc(curBiz.state_code || resolveStateCode(curBiz.state || "", curBiz.gstin || "") || "")})</div>` : ""}
              </div>
            </div>
            <span style="font-size:18px;color:#31398c;font-weight:600;white-space:nowrap">Edit ›</span>
          </button>
        </div>

        <!-- Block 3: Customer Details (Receiver | Billed to & Consignee | Shipped to) -->
        <div class="ref-block" style="gap:10px">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#111827">
              <span>👤</span><span>${isPurchase ? "Seller Details" : "Customer Details"}</span>
            </div>
            ${selBuyer ? `<button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change Buyer</button>` : ""}
          </div>
          ${selBuyer ? `
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div style="font-size:14px;font-weight:700;color:#111827">${esc(selBuyer.name)}</div>
              <div class="text-xs muted" style="margin-top:2px">Details of Receiver (Billed to)</div>
            </div>
            <div class="field"><label>Billing Address</label><textarea class="textarea" id="invBillAddrInp" style="min-height:54px">${esc(formState.billing_address)}</textarea></div>
            <div class="row-2">
              <div class="field"><label>Receiver GSTIN</label><input class="input" id="invCustGstinInp" value="${esc(formState.customer_gstin)}" placeholder="Optional 15-digit GSTIN"></div>
              <div class="field"><label>State &amp; Code</label>
                <div style="display:flex;gap:6px">
                  <select class="select" id="invBillStateSel" style="flex:1;min-width:0">${INDIAN_STATES.map(s => `<option value="${esc(s)}" ${s === formState.billing_state ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
                  <input class="input" id="invBillStateCodeInp" value="${esc(formState.billing_state_code || "")}" placeholder="37" maxlength="4" style="width:54px;text-align:center">
                </div>
              </div>
            </div>
            <label style="display:flex;align-items:center;gap:8px;font-size:13px;font-weight:600;color:#1e293b;padding:4px 0">
              <input type="checkbox" id="invSameBillChk" ${formState.same_as_billing ? "checked" : ""}>
              <span>Consignee (Shipped to) same as Receiver (Billed to)</span>
            </label>
            ${!formState.same_as_billing ? `
              <div style="border-top:1px dashed #cbd5e1;padding-top:10px;display:grid;gap:8px">
                <div class="text-xs fw-700" style="color:#31398c">Details of Consignee (Shipped to)</div>
                <div class="field"><label>Consignee Name</label><input class="input" id="invConsNameInp" value="${esc(formState.consignee_name)}" placeholder="Consignee / Receiver Name"></div>
                <div class="field"><label>Shipping Address</label><textarea class="textarea" id="invShipAddrInp" style="min-height:54px">${esc(formState.shipping_address)}</textarea></div>
                <div class="row-2">
                  <div class="field"><label>Consignee GSTIN</label><input class="input" id="invConsGstinInp" value="${esc(formState.consignee_gstin)}"></div>
                  <div class="field"><label>State &amp; Code</label>
                    <div style="display:flex;gap:6px">
                      <select class="select" id="invConsStateSel" style="flex:1;min-width:0">${INDIAN_STATES.map(s => `<option value="${esc(s)}" ${s === formState.consignee_state ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
                      <input class="input" id="invConsStateCodeInp" value="${esc(formState.consignee_state_code || "")}" placeholder="37" maxlength="4" style="width:54px;text-align:center">
                    </div>
                  </div>
                </div>
              </div>
            ` : ""}
          ` : `
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">${isPurchase ? "+ Add Seller" : "+ Select Buyer"}</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${formState.items.length ? `(${formState.items.length})` : ""}</span>
            </div>
            ${formState.items.length ? `<label class="text-xs muted" style="display:flex;align-items:center;gap:4px"><input type="checkbox" id="invTaxIncChk" ${formState.tax_inclusive ? "checked" : ""}> Tax Incl.</label>` : ""}
          </div>

          ${t.computedItems.map((it, idx) => `
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
              <div class="flex-between">
                <strong style="font-size:14px;color:#111827">${esc(it.name)}</strong>
                <strong style="font-size:14px;color:#111827">${rupee(it.total)}</strong>
              </div>
              <div class="flex-between text-xs muted" style="margin-top:4px">
                <span>${it.quantity} ${esc(it.unit)} × ${rupee(it.rate)} · GST ${it.gst_rate}%</span>
                <div style="display:flex;gap:10px">
                  <button type="button" class="fw-700 edit-line-btn" data-idx="${idx}" style="color:#31398c">Edit</button>
                  <button type="button" class="fw-700 rem-line-btn" data-idx="${idx}" style="color:#dc2626">Remove</button>
                </div>
              </div>
            </div>
          `).join("")}

          <button type="button" class="btn-soft-yellow" id="addItemOverlayBtn" style="width:100%">+ Add Item</button>
        </div>

        <!-- Receive Payment Pill Row -->
        ${!editId && !isNote && !isPurchase ? `
          <div style="padding:4px 16px;display:flex;justify-content:flex-end">
            <button type="button" class="btn-soft-yellow" id="recPaySheetBtn" style="min-height:38px;padding:6px 14px;font-size:13px">
              ${Number(formState.record_payment_amount || 0) > 0 ? `✓ Received ${rupee(formState.record_payment_amount)} (${esc(formState.record_payment_mode)})` : "+ Receive Payment"}
            </button>
          </div>
        ` : ""}

        <!-- Collapsible Optional Details (Images 3, 8, 9) -->
        <div class="ref-block" style="padding-top:10px;padding-bottom:10px">
          <button type="button" id="toggleOptionalBtn" style="display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span>
            <span>${optionalOpen ? "▾" : "▸"}</span>
          </button>

          ${optionalOpen ? `
            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🚚</span><span style="font-size:15px">Transport Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optTransportBtn">${formState.extra.vehicle_no || formState.extra.challan_no ? "Edit" : "+ Add"}</button>
            </div>

            ${(isChallan || isPurchase || isJobWork) ? `
              <div class="ref-opt-row">
                <div style="display:flex;align-items:center;gap:10px"><span>📋</span><span style="font-size:15px">Notes</span></div>
                <button type="button" class="btn-pill-indigo" id="optNotesBtn">${formState.notes ? "Edit" : "+ Add"}</button>
              </div>
            ` : ""}

            ${isPurchase ? `
              <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
                <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span>📎</span><span style="font-size:15px">Attach Purchase Document</span></div>
                <button type="button" id="optAttachDocBtn" style="width:104px;height:124px;border:1.5px dashed #94a3b8;border-radius:12px;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;overflow:hidden">
                  ${formState.attachment_url ? `<img src="${esc(resolveServerAsset(formState.attachment_url))}" alt="Attached bill" style="width:100%;height:100%;object-fit:cover">` : `<span style="font-size:24px;color:#334155">+</span>`}
                </button>
              </div>
            ` : ""}

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📑</span><span style="font-size:15px">Additional Fields</span></div>
              ${formState.extra.additional_fields.map((f, i) => `
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${esc(f.label)}:</strong> ${esc(f.value)}</span>
                  <button type="button" class="rem-add-field" data-i="${i}" style="color:#dc2626">✕</button>
                </div>
              `).join("")}
              <button type="button" id="optAddFieldBtn" style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:600;font-size:13px;padding-left:6px">
                <span style="background:#31398c;color:#fff;width:20px;height:20px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center;font-size:14px">+</span>
                <span>Add Fields</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>📄</span><span style="font-size:15px">Other Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optOtherBtn">${formState.cash_discount || formState.additional_charges || formState.notes ? "Edit" : "+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>🏦</span><span style="font-size:15px">Bank Details</span></div>
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${(formState.bank_account_number || curBiz.bank_account_number || curBiz.bank_details) ? "Edit" : "+ Add"}</button>
            </div>

            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <button type="button" class="ref-terms-box" id="optTermsBoxBtn" style="width:100%;text-align:left">
                <span style="flex:1;white-space:pre-line">${esc(termsExpanded ? formState.terms_conditions : formState.terms_conditions.split("\n").slice(0, 2).join("\n"))}</span>
                <span>▾</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="display:flex;align-items:center;gap:10px"><span>✍</span><span style="font-size:15px">Signature and Stamp</span></div>
              <button type="button" class="btn-pill-indigo" id="optSigBtn">${formState.include_signature ? "Enabled" : "+ Add"}</button>
            </div>
          ` : ""}
        </div>
      </div>

      <!-- Sticky Bottom Amount & Save Bar -->
      <div class="ref-sticky-footer">
        <button type="button" id="totBreakupBtn" style="width:100%;display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;font-size:15px;color:#111827">
          <span>Total Invoice Amount</span>
          <span style="color:#16a34a">↙</span>
          <strong style="font-size:16px">₹ ${new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(t.grand)}</strong>
        </button>
        <button type="button" class="btn btn-primary" id="saveInvoiceBtn" style="width:100%;font-size:16px;min-height:48px;border-radius:10px">
          ${(editId || editModuleId) ? (isPurchase ? "Update Purchase Invoice" : isNote ? "Update" : isProforma ? "Update Proforma Invoice" : "Update Invoice") : (isPurchase ? "Save Purchase Invoice" : isNote ? "Save" : isProforma ? "Save Proforma Invoice" : "Save Invoice")}
        </button>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    document.getElementById("invFormBackBtn").onclick = () => ctx.back();
    const retGearBtn = document.getElementById("retGearBtn");
    if (retGearBtn) {
      retGearBtn.onclick = () => {
        const sampleDoc = {
          number: formState.number || "RET-1",
          invoice_date: formState.invoice_date,
          invoice_type: "Retail",
          customer_name: selBuyer?.name || "Cash Sale",
          billing_address: formState.billing_address || selBuyer?.billing_address || "",
          customer_gstin: formState.customer_gstin || selBuyer?.gstin || "",
          taxable_total: t.taxable,
          cgst_total: t.cgst,
          sgst_total: t.sgst,
          igst_total: t.igst,
          grand_total: t.grand,
          items: t.computedItems.map(i => ({ ...i, product_name: i.name }))
        };
        openInvoiceSettingsOverlay(ctx, sampleDoc, formState, () => render());
      };
    }

    const gearBtn = document.getElementById("invGearBtn");
    if (gearBtn) gearBtn.onclick = () => {
      const t = calcTotals();
      const selCust = (ctx.boot?.customers || []).find(c => String(c.id) === String(formState.customer_id));
      const sampleDoc = {
        number: formState.number || "INV1",
        invoice_date: formState.invoice_date,
        due_date: formState.due_date,
        supply_date: formState.supply_date || formState.invoice_date,
        reverse_charge: formState.reverse_charge || "No",
        seller_state: formState.seller_state,
        seller_state_code: formState.seller_state_code,
        place_of_supply: formState.place_of_supply,
        place_of_supply_code: formState.place_of_supply_code,
        challan_no: formState.challan_no,
        vehicle_no: formState.vehicle_no,
        invoice_type: formState.invoice_type,
        customer_name: selCust?.name || "Sample Buyer",
        billing_address: formState.billing_address || selCust?.billing_address || "",
        customer_gstin: formState.customer_gstin || selCust?.gstin || "",
        customer_phone: selCust?.phone || "",
        customer_state: formState.billing_state || formState.place_of_supply,
        billing_state: formState.billing_state || formState.place_of_supply,
        billing_state_code: formState.billing_state_code || formState.place_of_supply_code,
        same_as_billing: formState.same_as_billing ? 1 : 0,
        consignee_name: formState.same_as_billing ? (selCust?.name || "Sample Buyer") : formState.consignee_name,
        shipping_address: formState.same_as_billing ? (formState.billing_address || selCust?.billing_address || "") : formState.shipping_address,
        consignee_gstin: formState.same_as_billing ? (formState.customer_gstin || selCust?.gstin || "") : formState.consignee_gstin,
        consignee_state: formState.same_as_billing ? (formState.billing_state || formState.place_of_supply) : formState.consignee_state,
        consignee_state_code: formState.same_as_billing ? (formState.billing_state_code || formState.place_of_supply_code) : formState.consignee_state_code,
        bank_account_holder: formState.bank_account_holder,
        bank_account_number: formState.bank_account_number,
        bank_ifsc: formState.bank_ifsc,
        bank_name: formState.bank_name,
        bank_branch: formState.bank_branch,
        upi_id: curBiz.upi_id || "",
        taxable_total: t.taxable,
        cgst_total: t.cgst,
        sgst_total: t.sgst,
        igst_total: t.igst,
        grand_total: t.grand,
        terms_conditions: formState.terms_conditions,
        include_signature: formState.include_signature ? 1 : 0,
        items: t.computedItems.map(i => ({
          product_name: i.name,
          hsn_sac: i.hsn_sac,
          quantity: i.quantity,
          unit: i.unit,
          rate: i.rate,
          discount_rate: i.discount_rate,
          gst_rate: i.gst_rate,
          total: i.total
        }))
      };
      openInvoiceSettingsOverlay(ctx, sampleDoc, formState, () => render());
    };

    document.querySelectorAll('input[name="cnSubType"]').forEach(r => {
      r.onchange = () => {
        if (r.checked) formState.sub_type = r.value;
      };
    });

    document.querySelectorAll('input[name="dcSubType"]').forEach(r => {
      r.onchange = () => {
        if (r.checked) { formState.sub_type = r.value; render(); }
      };
    });

    document.querySelectorAll('input[name="purSubType"]').forEach(r => {
      r.onchange = () => {
        if (r.checked) { formState.sub_type = r.value; }
      };
    });

    const optAttachDocBtn = document.getElementById("optAttachDocBtn");
    if (optAttachDocBtn) {
      optAttachDocBtn.onclick = async () => {
        const pic = await pickImageAsDataUrl();
        if (!pic) return;
        const up = await api("/api/uploads", { method: "POST", body: JSON.stringify({ dataBase64: pic.dataBase64, folder: "purchases", filename: pic.filename }) });
        formState.attachment_url = up.url;
        toast("Purchase document attached");
        render();
      };
    }

    const optNotesBtn = document.getElementById("optNotesBtn");
    if (optNotesBtn) {
      optNotesBtn.onclick = () => {
        openSheet({
          title: "Notes",
          html: `<form id="dcNotesForm"><div class="field"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${esc(formState.notes)}</textarea></div><button type="submit" class="btn btn-primary" style="width:100%">Save</button></form>`,
          onOpen: () => {
            document.getElementById("dcNotesForm").onsubmit = (e) => {
              e.preventDefault();
              formState.notes = e.target.notes.value.trim();
              closeSheet();
              render();
            };
          }
        });
      };
    }

    const typePickBtn = document.getElementById("invTypePickBtn");
    if (typePickBtn) typePickBtn.onclick = () => {
      openSheet({
        title: "Select Invoice Type",
        html: `
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Proforma">Proforma Invoice</button>
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Retail">Retail Invoice (POS / Cash)</button>
          <button type="button" class="btn btn-outline" style="width:100%" data-picktype="Export">Export Invoice</button>`,
        onOpen: () => {
          document.querySelectorAll("[data-picktype]").forEach(b => {
            b.onclick = () => {
              formState.invoice_type = b.dataset.picktype;
              if (formState.invoice_type === "Retail") {
                const walk = (ctx.boot?.customers || []).find(c => /cash|walk[-\s]?in/i.test(c.name || ""));
                if (walk && !formState.customer_id) { formState.customer_id = walk.id; syncCustomerFields(walk.id); }
                formState.payment_status = "Paid";
              }
              closeSheet();
              render();
            };
          });
        }
      });
    };

    const bindVal = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.oninput = (e) => fn(e.target.value);
    };
    const bindChg = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.onchange = (e) => fn(e.target.value, e.target);
    };

    bindVal("invNoInp", (v) => { formState.number = v; });
    bindChg("invDateInp", (v) => { formState.invoice_date = v; });
    bindChg("invSupplyDateInp", (v) => { formState.supply_date = v; formState.extra.supply_date = v; });
    bindChg("invRevChargeSel", (v) => { formState.reverse_charge = v; formState.extra.reverse_charge = v; });
    bindChg("invSellerStateSel", (v) => {
      formState.seller_state = v;
      const code = resolveStateCode(v, (ctx.boot?.business || {}).gstin || "");
      if (code) {
        formState.seller_state_code = code;
        const scEl = document.getElementById("invSellerCodeInp");
        if (scEl) scEl.value = code;
      }
    });
    bindVal("invSellerCodeInp", (v) => { formState.seller_state_code = v.trim(); });
    bindChg("invPosSel", (v) => {
      formState.place_of_supply = v;
      formState.place_of_supply_code = resolveStateCode(v, formState.customer_gstin || "");
      render();
    });
    bindVal("invChallanInp", (v) => { formState.challan_no = v; formState.extra.challan_no = v; });
    bindVal("invVehicleInp", (v) => { formState.vehicle_no = v.toUpperCase(); formState.extra.vehicle_no = v.toUpperCase(); });
    bindChg("invDueDateInp", (v) => { formState.due_date = v; });
    bindChg("invPayStatusSel", (v) => { formState.payment_status = v; });

    // Edit Business Details
    document.getElementById("invEditBizRowBtn").onclick = () => openEditBusinessOverlay(ctx, () => {
      const nb = ctx.boot?.business || {};
      const nBank = parseStructuredBank(nb);
      formState.seller_state = nb.state || formState.seller_state;
      formState.seller_state_code = nb.state_code || resolveStateCode(formState.seller_state, nb.gstin || "");
      formState.bank_account_holder = nBank.bank_account_holder || formState.bank_account_holder;
      formState.bank_account_number = nBank.bank_account_number || formState.bank_account_number;
      formState.bank_ifsc = nBank.bank_ifsc || formState.bank_ifsc;
      formState.bank_name = nBank.bank_name || formState.bank_name;
      formState.bank_branch = nBank.bank_branch || formState.bank_branch;
      render();
    });

    // Buyer / Receiver / Consignee inline bindings
    bindVal("invBillAddrInp", (v) => { formState.billing_address = v; });
    bindVal("invCustGstinInp", (v) => {
      formState.customer_gstin = v.toUpperCase().trim();
      const autoCode = resolveStateCode("", formState.customer_gstin);
      if (autoCode) {
        formState.billing_state_code = autoCode;
        formState.place_of_supply_code = autoCode;
        const bcEl = document.getElementById("invBillStateCodeInp");
        if (bcEl) bcEl.value = autoCode;
      }
    });
    bindChg("invBillStateSel", (v) => {
      formState.billing_state = v;
      formState.place_of_supply = v;
      const code = resolveStateCode(v, formState.customer_gstin || "");
      if (code) {
        formState.billing_state_code = code;
        formState.place_of_supply_code = code;
      }
      render();
    });
    bindVal("invBillStateCodeInp", (v) => { formState.billing_state_code = v.trim(); formState.place_of_supply_code = v.trim(); });
    bindChg("invSameBillChk", (_v, el) => {
      formState.same_as_billing = el.checked;
      if (el.checked) {
        const selC = (ctx.boot?.customers || []).find(c => String(c.id) === String(formState.customer_id));
        formState.consignee_name = selC?.name || formState.consignee_name;
        formState.shipping_address = formState.billing_address;
        formState.consignee_gstin = formState.customer_gstin;
        formState.consignee_state = formState.billing_state;
        formState.consignee_state_code = formState.billing_state_code;
      }
      render();
    });
    bindVal("invConsNameInp", (v) => { formState.consignee_name = v; });
    bindVal("invShipAddrInp", (v) => { formState.shipping_address = v; });
    bindVal("invConsGstinInp", (v) => {
      formState.consignee_gstin = v.toUpperCase().trim();
      const autoCode = resolveStateCode("", formState.consignee_gstin);
      if (autoCode) {
        formState.consignee_state_code = autoCode;
        const ccEl = document.getElementById("invConsStateCodeInp");
        if (ccEl) ccEl.value = autoCode;
      }
    });
    bindChg("invConsStateSel", (v) => {
      formState.consignee_state = v;
      const code = resolveStateCode(v, formState.consignee_gstin || "");
      if (code) {
        formState.consignee_state_code = code;
        const ccEl = document.getElementById("invConsStateCodeInp");
        if (ccEl) ccEl.value = code;
      }
    });
    bindVal("invConsStateCodeInp", (v) => { formState.consignee_state_code = v.trim(); });

    // Image 6: Party Lists Buyer / Seller Picker
    document.getElementById("selectBuyerBtn").onclick = () => openPartyListsOverlay(ctx, (customer) => {
      formState.customer_id = customer.id;
      syncCustomerFields(customer.id);
      render();
    }, { mode: formState.invoice_type === "PurchaseInvoice" ? "seller" : "buyer" });

    // Image 7: Product List Picker
    document.getElementById("addItemOverlayBtn").onclick = () => openProductListOverlay(ctx, formState.items, (pickedItems) => {
      formState.items = pickedItems;
      render();
    });

    const taxIncChk = document.getElementById("invTaxIncChk");
    if (taxIncChk) taxIncChk.onchange = (e) => { formState.tax_inclusive = e.target.checked; render(); };

    document.querySelectorAll(".edit-line-btn").forEach(b => {
      b.onclick = () => editLineItemModal(Number(b.dataset.idx));
    });

    document.querySelectorAll(".rem-line-btn").forEach(b => {
      b.onclick = () => { formState.items.splice(Number(b.dataset.idx), 1); render(); };
    });

    const recPayBtn = document.getElementById("recPaySheetBtn");
    if (recPayBtn) {
      recPayBtn.onclick = () => {
        const g = calcTotals().grand;
        openSheet({
          title: "Receive Payment",
          html: `
            <form id="invPaySheetForm">
              <div class="row-2">
                <div class="field"><label>Amount Received (₹)</label><input class="input" type="number" step="0.01" min="0" name="amount" value="${esc(formState.record_payment_amount || (g ? g.toFixed(2) : ""))}" required></div>
                <div class="field"><label>Mode</label><select class="select" name="mode">${["Cash", "UPI", "Bank Transfer", "Card", "Cheque"].map(m => `<option ${formState.record_payment_mode === m ? "selected" : ""}>${m}</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Apply Payment</button>
            </form>`,
          onOpen: () => {
            document.getElementById("invPaySheetForm").onsubmit = (e) => {
              e.preventDefault();
              const amt = Number(e.target.amount.value || 0);
              formState.record_payment_amount = amt > 0 ? String(amt) : "";
              formState.record_payment_mode = e.target.mode.value;
              if (amt >= g && g > 0) formState.payment_status = "Paid";
              else if (amt > 0) formState.payment_status = "Partial";
              closeSheet();
              render();
            };
          }
        });
      };
    }

    document.getElementById("toggleOptionalBtn").onclick = () => { optionalOpen = !optionalOpen; render(); };

    if (optionalOpen) {
      document.getElementById("optTransportBtn").onclick = () => {
        openSheet({
          title: "Transport Details",
          html: `<form id="trpForm">
            <div class="row-2"><div class="field"><label>Challan No.</label><input class="input" name="challan_no" value="${esc(formState.extra.challan_no)}"></div><div class="field"><label>Vehicle No.</label><input class="input" name="vehicle_no" value="${esc(formState.extra.vehicle_no)}" placeholder="AP31AB1234"></div></div>
            <div class="row-2"><div class="field"><label>Date of Supply</label><input class="input" type="date" name="supply_date" value="${esc(formState.extra.supply_date)}"></div><div class="field"><label>Reverse Charge</label><select class="select" name="reverse_charge"><option ${formState.extra.reverse_charge === "No" ? "selected" : ""}>No</option><option ${formState.extra.reverse_charge === "Yes" ? "selected" : ""}>Yes</option></select></div></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Transport</button>
          </form>`,
          onOpen: () => {
            document.getElementById("trpForm").onsubmit = (e) => {
              e.preventDefault();
              const f = Object.fromEntries(new FormData(e.target).entries());
              formState.extra = { ...formState.extra, ...f };
              formState.challan_no = f.challan_no || "";
              formState.vehicle_no = (f.vehicle_no || "").toUpperCase();
              formState.supply_date = f.supply_date || formState.supply_date;
              formState.reverse_charge = f.reverse_charge || "No";
              closeSheet();
              render();
            };
          }
        });
      };

      document.getElementById("optAddFieldBtn").onclick = () => {
        openSheet({
          title: "Add Custom Field",
          html: `<form id="afForm"><div class="field"><label>Label (e.g. PO No)</label><input class="input" name="label" required></div><div class="field"><label>Value</label><input class="input" name="value" required></div><button type="submit" class="btn btn-primary" style="width:100%">Add</button></form>`,
          onOpen: () => {
            document.getElementById("afForm").onsubmit = (e) => {
              e.preventDefault();
              formState.extra.additional_fields.push({ label: e.target.label.value, value: e.target.value.value });
              closeSheet();
              render();
            };
          }
        });
      };

      document.querySelectorAll(".rem-add-field").forEach(b => {
        b.onclick = () => { formState.extra.additional_fields.splice(Number(b.dataset.i), 1); render(); };
      });

      document.getElementById("optOtherBtn").onclick = () => {
        openSheet({
          title: "Other Details & Charges",
          html: `<form id="othForm">
            <div class="row-2"><div class="field"><label>Cash Discount (₹)</label><input class="input" type="number" step="0.01" name="cash_discount" value="${formState.cash_discount}"></div><div class="field"><label>Additional Charges (₹)</label><input class="input" type="number" step="0.01" name="additional_charges" value="${formState.additional_charges}"></div></div>
            <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${formState.round_off_auto ? "checked" : ""}><span class="slider"></span></label></div>
            <div class="field" style="margin-top:8px"><label>Notes / Remarks</label><textarea class="textarea" name="notes">${esc(formState.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
          </form>`,
          onOpen: () => {
            document.getElementById("othForm").onsubmit = (e) => {
              e.preventDefault();
              formState.cash_discount = Number(e.target.cash_discount.value || 0);
              formState.additional_charges = Number(e.target.additional_charges.value || 0);
              formState.round_off_auto = e.target.round_off.checked;
              formState.notes = e.target.notes.value;
              closeSheet();
              render();
            };
          }
        });
      };

      document.getElementById("optBankBtn").onclick = () => {
        const b = ctx.boot?.business || {};
        const sb = parseStructuredBank({ ...b, ...formState });
        openSheet({
          title: "Bank Details for Invoice",
          html: `<form id="bnkInvForm">
            <div class="field"><label>Account Holder Name</label><input class="input" name="bank_account_holder" value="${esc(sb.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
            <div class="row-2">
              <div class="field"><label>Account Number</label><input class="input" name="bank_account_number" value="${esc(sb.bank_account_number)}" placeholder="922020039990790"></div>
              <div class="field"><label>IFSC Code</label><input class="input" name="bank_ifsc" value="${esc(sb.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Bank Name</label><input class="input" name="bank_name" value="${esc(sb.bank_name)}" placeholder="Axis Bank"></div>
              <div class="field"><label>Bank Branch Name</label><input class="input" name="bank_branch" value="${esc(sb.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
            </div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${esc(b.upi_id || "")}" placeholder="business@upi"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,
          onOpen: () => {
            document.getElementById("bnkInvForm").onsubmit = async (e) => {
              e.preventDefault();
              const f = Object.fromEntries(new FormData(e.target).entries());
              const bankIfsc = (f.bank_ifsc || "").trim().toUpperCase();
              if (bankIfsc && !isValidIfsc(bankIfsc)) {
                toast("Invalid IFSC Code (format: e.g. UTIB0001888)");
                return;
              }
              const bankPayload = {
                bank_account_holder: (f.bank_account_holder || "").trim(),
                bank_account_number: (f.bank_account_number || "").trim(),
                bank_ifsc: bankIfsc,
                bank_name: (f.bank_name || "").trim(),
                bank_branch: (f.bank_branch || "").trim(),
                upi_id: (f.upi_id || "").trim()
              };
              const bankText = composeBankDetailsText(bankPayload);
              Object.assign(formState, bankPayload);
              await api("/api/business", { method: "PUT", body: JSON.stringify({ ...b, ...bankPayload, bank_details: bankText }) });
              await ctx.reloadBoot();
              closeSheet();
              toast("Bank details saved");
              render();
            };
          }
        });
      };

      document.getElementById("optTermsBoxBtn").onclick = () => {
        openSheet({
          title: "Terms and Conditions",
          html: `<form id="trmForm"><textarea class="textarea" name="terms" style="min-height:110px">${esc(formState.terms_conditions)}</textarea><button type="submit" class="btn btn-primary" style="width:100%;margin-top:10px">Update Terms</button></form>`,
          onOpen: () => {
            document.getElementById("trmForm").onsubmit = (e) => {
              e.preventDefault();
              formState.terms_conditions = e.target.terms.value;
              closeSheet();
              render();
            };
          }
        });
      };

      document.getElementById("optSigBtn").onclick = () => {
        openSheet({
          title: "Signature and Stamp",
          html: `<div class="list-row"><span>Show Authorised Signature on PDF</span><label class="switch"><input type="checkbox" id="sigModChk" ${formState.include_signature ? "checked" : ""}><span class="slider"></span></label></div>`,
          onOpen: () => {
            document.getElementById("sigModChk").onchange = (e) => { formState.include_signature = e.target.checked; render(); };
          }
        });
      };
    }

    document.getElementById("totBreakupBtn").onclick = () => {
      const s = calcTotals();
      openSheet({
        title: "Invoice Tax & Amount Summary",
        html: `
          <div class="list-row"><span>Subtotal</span><strong>${rupee(s.subtotal)}</strong></div>
          <div class="list-row"><span>Taxable Value</span><strong>${rupee(s.taxable)}</strong></div>
          ${s.interState ? `<div class="list-row"><span>IGST</span><strong>${rupee(s.igst)}</strong></div>` : `<div class="list-row"><span>CGST</span><strong>${rupee(s.cgst)}</strong></div><div class="list-row"><span>SGST</span><strong>${rupee(s.sgst)}</strong></div>`}
          <div class="list-row"><span>Round Off</span><strong>${rupee(s.roundOff)}</strong></div>
          <div class="list-row" style="font-size:16px"><strong>Total Invoice Amount</strong><strong style="color:#16a34a">${rupee(s.grand)}</strong></div>`
      });
    };

    document.getElementById("saveInvoiceBtn").onclick = () => submitInvoice();
  }

  function renderRetailCreate() {
    const curBiz = ctx.boot?.business || {};
    const customers = ctx.boot?.customers || [];
    const t = calcTotals();
    const selBuyer = customers.find(c => String(c.id) === String(formState.customer_id));
    const totalGst = Number((t.cgst + t.sgst + t.igst).toFixed(2));
    const fmt2 = (v) => Number(v || 0).toFixed(2);
    const fmtQty = (v) => Number(v || 0) % 1 === 0 ? String(Number(v || 0)) : Number(v || 0).toFixed(2);

    container.innerHTML = `
      <div class="sub-header yellow-top" style="padding-bottom:6px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${savedRetailDoc ? "Retail Invoice" : editId ? "Edit Retail Invoice" : "Create Retail Invoice"}</h1>
        </div>
        <div style="display:flex;align-items:center;gap:6px">
          <button type="button" id="retGearBtn" style="font-size:20px;padding:4px 6px;color:#111827" aria-label="Invoice Settings">⚙</button>
          <button type="button" id="saveInvoiceBtn" style="color:#111827;font-size:15px;font-weight:700;padding:6px 4px">
            ${savedRetailDoc ? "Update" : editId ? "Save" : "Create"}
          </button>
        </div>
      </div>

      <div class="ret-meta-strip">
        <div class="ret-meta-col">
          <label>Invoice Date</label>
          <input type="date" id="retDateInp" value="${esc(formState.invoice_date)}">
        </div>
        <div class="ret-meta-col">
          <label>Invoice Prefix</label>
          <input id="retPrefixInp" value="${esc(formState.retail_prefix)}" placeholder="">
        </div>
        <div class="ret-meta-col">
          <label>Invoice No.</label>
          <input id="retNoInp" value="${esc(formState.number)}" placeholder="Auto" style="text-align:right">
        </div>
      </div>

      <div style="background:#fff;padding-bottom:${savedRetailDoc ? "86px" : "24px"}">
        <div class="ret-sec-bar">Supplier Details</div>
        <div class="ret-white-row" style="align-items:flex-start">
          <div style="flex:1;min-width:0">
            <div style="font-size:16px;color:#111827;font-weight:500">${esc(curBiz.name || "Flybirdmedia")}</div>
            ${curBiz.address ? `<div class="text-sm muted" style="margin-top:3px;line-height:1.4">${esc(curBiz.address)}</div>` : ""}
            ${curBiz.state ? `<div class="text-sm muted">${esc(curBiz.state)}</div>` : ""}
          </div>
          <button type="button" class="ret-circle-icon-btn" id="retEditBizBtn" aria-label="Edit Business">✏️</button>
        </div>

        <div class="ret-sec-bar">Buyer Details</div>
        <div class="ret-white-row">
          <button type="button" id="retAddBuyerBtn" style="display:flex;align-items:center;gap:12px;flex:1;text-align:left">
            <span style="font-size:22px;color:#e0bc3d">👤+</span>
            ${selBuyer ? `
              <div>
                <div style="font-size:15px;font-weight:600;color:#111827">${esc(selBuyer.name)}</div>
                ${(selBuyer.phone || selBuyer.email) ? `<div class="text-xs muted">${esc(selBuyer.phone || selBuyer.email)}</div>` : ""}
              </div>
            ` : `<span style="font-size:16px;color:#dcc05a">Add Buyer</span>`}
          </button>
          <button type="button" class="ret-circle-icon-btn" id="retPickBuyerListBtn" aria-label="Party Lists">☰+</button>
        </div>

        <div class="ret-sec-bar">Product Details</div>
        ${formState.items.map((it, idx) => {
      const lineAmt = Number(it.quantity || 0) * Number(it.rate || 0) * (1 - Number(it.discount_rate || 0) / 100);
      return `
            <div class="ret-line-row">
              <div class="flex-between">
                <div style="font-size:15px;color:#111827;font-weight:500">${esc(it.name)}</div>
                <div style="display:flex;align-items:center;gap:12px">
                  <button type="button" class="edit-line-btn" data-idx="${idx}" style="font-size:15px">✏️</button>
                  <button type="button" class="rem-line-btn" data-idx="${idx}" style="width:22px;height:22px;border-radius:50%;background:#b91c1c;color:#fff;font-size:12px;display:inline-flex;align-items:center;justify-content:center">✕</button>
                </div>
              </div>
              <div class="flex-between" style="margin-top:6px">
                <span class="text-sm muted">${fmtQty(it.quantity)} x ${fmtQty(it.rate)}</span>
                <strong style="color:#4d9e3d;font-size:14px">${fmtQty(lineAmt)}</strong>
              </div>
            </div>`;
    }).join("")}

        <button type="button" class="ret-add-row-btn" id="retAddProdBtn">
          <span style="display:flex;align-items:center;gap:12px">
            <span style="font-size:18px;color:#e0bc3d">☰+</span>
            <span>Add Product</span>
          </span>
        </button>

        ${(formState.items.length > 0 || savedRetailDoc) ? `
          <div class="ret-sec-bar" style="display:flex;justify-content:space-between;align-items:center">
            <span>Amount</span>
            <strong style="color:#111827">${fmt2(t.subtotal)}</strong>
          </div>
          <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:8px;font-size:14px;color:#475569">
            <div class="flex-between"><span>Taxable amount</span><span>${fmt2(t.taxable)}</span></div>
            <div class="flex-between"><span>GST</span><span>${fmt2(totalGst)}</span></div>
            <div class="flex-between"><span>CESS</span><span>0.00</span></div>
            <div class="flex-between" style="padding-bottom:6px;border-bottom:1px solid #e5e7eb"><span>Total Tax</span><span>${fmt2(totalGst)}</span></div>
            <div class="flex-between" style="color:#111827;font-size:15px;font-weight:700;padding-top:2px"><span>Total Amount</span><span>${fmt2(t.grand)}</span></div>
          </div>
        ` : ""}

        <div class="ret-sec-bar">Other Details ( Optional )</div>
        <div style="background:#fff;padding:10px 14px;display:flex;flex-direction:column;gap:10px">
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF1" value="${esc(formState.extra.opt_f1)}" placeholder="Optional Field 1">
            <input class="ret-underline-inp" id="retOptV1" value="${esc(formState.extra.opt_v1)}" placeholder="Optional Value 1">
          </div>
          <div class="row-2">
            <input class="ret-underline-inp" id="retOptF2" value="${esc(formState.extra.opt_f2)}" placeholder="Optional Field 2">
            <input class="ret-underline-inp" id="retOptV2" value="${esc(formState.extra.opt_v2)}" placeholder="Optional Value 2">
          </div>
        </div>

        <div class="ret-sec-bar">Terms and Conditions</div>
        <div style="background:#fff;padding:10px 14px 20px">
          <input class="ret-underline-inp" id="retTermsInp" value="${esc(formState.terms_conditions)}">
        </div>
      </div>

      ${savedRetailDoc ? `
        <div class="ret-bottom-bar5">
          <button type="button" class="ret-bar-item" id="retBarPreview"><span style="font-size:18px">📄</span><span>Preview</span></button>
          <button type="button" class="ret-bar-item" id="retBarSend"><span style="font-size:18px">✉️</span><span>Send</span></button>
          <button type="button" class="ret-bar-item" id="retBarShare"><span style="font-size:18px">🔗</span><span>Share</span></button>
          <button type="button" class="ret-bar-item" id="retBarDownload"><span style="font-size:18px">⬇️</span><span>Download</span></button>
          <button type="button" class="ret-bar-item" id="retBarPrint"><span style="font-size:18px">🖨</span><span>Print</span></button>
        </div>
      ` : ""}
    `;

    document.getElementById("invFormBackBtn").onclick = () => ctx.back();
    const retGearBtn = document.getElementById("retGearBtn");
    if (retGearBtn) {
      retGearBtn.onclick = () => {
        const sampleDoc = {
          number: formState.number || "RET-1",
          invoice_date: formState.invoice_date,
          invoice_type: "Retail",
          customer_name: selBuyer?.name || "Cash Sale",
          billing_address: formState.billing_address || selBuyer?.billing_address || "",
          customer_gstin: formState.customer_gstin || selBuyer?.gstin || "",
          taxable_total: t.taxable,
          cgst_total: t.cgst,
          sgst_total: t.sgst,
          igst_total: t.igst,
          grand_total: t.grand,
          items: t.computedItems.map(i => ({ ...i, product_name: i.name }))
        };
        openInvoiceSettingsOverlay(ctx, sampleDoc, formState, () => render());
      };
    }
    document.getElementById("retDateInp").onchange = (e) => { formState.invoice_date = e.target.value; };
    document.getElementById("retPrefixInp").oninput = (e) => { formState.retail_prefix = e.target.value; };
    document.getElementById("retNoInp").oninput = (e) => { formState.number = e.target.value; };
    document.getElementById("retEditBizBtn").onclick = () => openEditBusinessOverlay(ctx, () => render());
    document.getElementById("retAddBuyerBtn").onclick = () => openRetailAddBuyerOverlay(ctx, (cust) => {
      formState.customer_id = cust.id;
      syncCustomerFields(cust.id);
      render();
    });
    document.getElementById("retPickBuyerListBtn").onclick = () => openPartyListsOverlay(ctx, (cust) => {
      formState.customer_id = cust.id;
      syncCustomerFields(cust.id);
      render();
    });
    document.getElementById("retAddProdBtn").onclick = () => openProductListOverlay(ctx, formState.items, (picked) => {
      formState.items = picked;
      render();
    }, { defaultGstZero: true });
    document.querySelectorAll(".edit-line-btn").forEach(b => { b.onclick = () => editLineItemModal(Number(b.dataset.idx)); });
    document.querySelectorAll(".rem-line-btn").forEach(b => { b.onclick = () => { formState.items.splice(Number(b.dataset.idx), 1); render(); }; });
    document.getElementById("retOptF1").oninput = (e) => { formState.extra.opt_f1 = e.target.value; };
    document.getElementById("retOptV1").oninput = (e) => { formState.extra.opt_v1 = e.target.value; };
    document.getElementById("retOptF2").oninput = (e) => { formState.extra.opt_f2 = e.target.value; };
    document.getElementById("retOptV2").oninput = (e) => { formState.extra.opt_v2 = e.target.value; };
    document.getElementById("retTermsInp").oninput = (e) => { formState.terms_conditions = e.target.value; };
    document.getElementById("saveInvoiceBtn").onclick = () => submitInvoice();

    if (savedRetailDoc) {
      const doc = savedRetailDoc;
      const html = buildDocumentHtml(doc, curBiz, "Retail Invoice");
      const pdfFile = sanitizePdfFilename("retail_invoice", doc.number, doc.customer_name || curBiz.name);
      const waCaption = buildWhatsAppCaption(doc.customer_name || curBiz.name, curBiz.name);
      document.getElementById("retBarPreview").onclick = () => openInvoiceDraftOverlay(doc.id, ctx);
      document.getElementById("retBarSend").onclick = () => shareDocumentPdf({
        html,
        filename: pdfFile,
        title: `Retail Invoice ${doc.number}`,
        text: waCaption,
        phone: doc.customer_phone || "",
        preferWhatsApp: true
      });
      document.getElementById("retBarShare").onclick = () => shareDocumentPdf({
        html,
        filename: pdfFile,
        title: `Retail Invoice ${doc.number}`,
        text: waCaption,
        phone: doc.customer_phone || "",
        preferWhatsApp: false
      });
      document.getElementById("retBarDownload").onclick = () => shareDocumentPdf({
        html,
        filename: pdfFile,
        title: `Retail Invoice ${doc.number}`,
        text: ""
      });
      document.getElementById("retBarPrint").onclick = () => printHtmlDocument(html, doc.number);
    }
  }

  async function submitInvoice() {
    if (saving) return;
    if (!formState.customer_id && formState.invoice_type === "Retail") {
      const allC = ctx.boot?.customers || [];
      const walk = allC.find(c => /cash|walk[-\s]?in/i.test(c.name || "")) || allC[0];
      if (walk) formState.customer_id = walk.id;
    }
    if (!formState.customer_id) {
      toast("Select a Buyer first");
      return;
    }
    if (!formState.items.length) {
      toast("Add at least one item");
      return;
    }
    saving = true;
    const btn = document.getElementById("saveInvoiceBtn");
    if (btn) { btn.disabled = true; btn.textContent = "Saving..."; }
    try {
      const t = calcTotals();
      const optPairs = [
        formState.extra.opt_f1 && formState.extra.opt_v1 ? `${formState.extra.opt_f1}: ${formState.extra.opt_v1}` : "",
        formState.extra.opt_f2 && formState.extra.opt_v2 ? `${formState.extra.opt_f2}: ${formState.extra.opt_v2}` : ""
      ].filter(Boolean);
      const notesWithExtra = [
        formState.notes,
        ...optPairs,
        ...formState.extra.additional_fields.map(f => `${f.label}: ${f.value}`)
      ].filter(Boolean).join(" | ");

      let invNo = formState.number.trim();
      if (invNo && formState.retail_prefix.trim() && !invNo.startsWith(formState.retail_prefix.trim())) {
        invNo = `${formState.retail_prefix.trim()}${invNo}`;
      }

      const selBuyerObj = (formState.invoice_type === "PurchaseInvoice" ? (ctx.boot?.suppliers || []) : (ctx.boot?.customers || []))
        .find(c => String(c.id) === String(formState.customer_id));

      const payload = {
        customer_id: Number(formState.customer_id),
        number: invNo || undefined,
        invoice_date: formState.invoice_date,
        due_date: formState.due_date,
        supply_date: formState.supply_date || formState.invoice_date,
        reverse_charge: formState.reverse_charge || "No",
        seller_state: formState.seller_state,
        seller_state_code: formState.seller_state_code,
        place_of_supply: formState.place_of_supply,
        place_of_supply_code: formState.place_of_supply_code || resolveStateCode(formState.place_of_supply, formState.customer_gstin || ""),
        challan_no: formState.challan_no || "",
        vehicle_no: formState.vehicle_no || "",
        invoice_type: formState.invoice_type,
        billing_address: formState.billing_address,
        billing_state: formState.billing_state || formState.place_of_supply,
        billing_state_code: formState.billing_state_code || formState.place_of_supply_code,
        customer_gstin: formState.customer_gstin,
        same_as_billing: formState.same_as_billing ? 1 : 0,
        consignee_name: formState.same_as_billing ? (selBuyerObj?.name || "") : formState.consignee_name,
        shipping_address: formState.same_as_billing ? formState.billing_address : formState.shipping_address,
        consignee_gstin: formState.same_as_billing ? formState.customer_gstin : formState.consignee_gstin,
        consignee_state: formState.same_as_billing ? (formState.billing_state || formState.place_of_supply) : formState.consignee_state,
        consignee_state_code: formState.same_as_billing ? (formState.billing_state_code || formState.place_of_supply_code) : formState.consignee_state_code,
        bank_account_holder: formState.bank_account_holder || "",
        bank_account_number: formState.bank_account_number || "",
        bank_ifsc: formState.bank_ifsc || "",
        bank_name: formState.bank_name || "",
        bank_branch: formState.bank_branch || "",
        extra_details: {
          transporter: formState.extra.transporter || "",
          po_number: formState.extra.po_number || "",
          additional_fields: formState.extra.additional_fields || [],
          opt_f1: formState.extra.opt_f1 || "",
          opt_v1: formState.extra.opt_v1 || "",
          opt_f2: formState.extra.opt_f2 || "",
          opt_v2: formState.extra.opt_v2 || ""
        },
        cash_discount: Number(formState.cash_discount || 0),
        additional_charges: Number(formState.additional_charges || 0),
        round_off: Number(t.roundOff.toFixed(2)),
        terms_conditions: formState.terms_conditions,
        notes: notesWithExtra,
        attachment_url: formState.attachment_url || null,
        include_signature: formState.include_signature ? 1 : 0,
        status: formState.payment_status,
        client_request_id: clientReqId,
        record_payment_amount: formState.record_payment_amount ? Number(formState.record_payment_amount) : 0,
        record_payment_mode: formState.record_payment_mode,
        items: t.computedItems.map(i => ({
          product_id: Number(i.product_id),
          hsn_sac: i.hsn_sac,
          quantity: Number(i.quantity || 1),
          unit: i.unit,
          rate: Number(i.effective_rate || 0),
          discount_rate: Number(i.discount_rate || 0),
          gst_rate: Number(i.gst_rate || 0)
        }))
      };

      if (formState.invoice_type === "PurchaseInvoice") {
        await api("/api/purchases", {
          method: "POST",
          body: JSON.stringify({
            supplier_id: Number(formState.customer_id),
            supplier_invoice_number: payload.number || undefined,
            purchase_date: formState.invoice_date,
            notes: notesWithExtra,
            attachment_url: formState.attachment_url || null,
            items: t.computedItems.map(i => ({
              product_id: Number(i.product_id),
              quantity: Number(i.quantity || 1),
              unit: i.unit,
              rate: Number(i.effective_rate || 0),
              gst_rate: Number(i.gst_rate || 0)
            }))
          })
        });
        await ctx.reloadBoot();
        toast("Purchase Invoice saved & stock increased");
        ctx.navigate("purchases");
        return;
      }

      if (formState.invoice_type === "DebitNote" || formState.invoice_type === "CreditNote" || formState.invoice_type === "DeliveryChallan" || formState.invoice_type === "JobWork") {
        const isCN = formState.invoice_type === "CreditNote";
        const isDC = formState.invoice_type === "DeliveryChallan";
        const isJW = formState.invoice_type === "JobWork";
        const moduleKey = isJW ? "job-work" : isDC ? "delivery-challans" : isCN ? "credit-notes" : "debit-notes";
        const subTypeLabel = isJW ? (formState.sub_type || "Job Work") : isDC ? (formState.sub_type || "Delivery Challan") : isCN ? (formState.sub_type || "Credit Note") : (formState.sub_type || "Debit Note");
        const docPrefix = isJW ? "JW" : isDC ? "DC" : isCN ? "CN" : "DN";
        const selCust = (ctx.boot?.customers || []).find(c => String(c.id) === String(formState.customer_id));
        const modPayload = {
          module_key: moduleKey,
          doc_number: payload.number || `${docPrefix}-${Date.now().toString().slice(-4)}`,
          title: `${subTypeLabel} - ${selCust?.name || "Party"}`,
          party_name: selCust?.name || "Party",
          record_date: formState.invoice_date,
          amount: Number(t.grand.toFixed(2)),
          status: "Active",
          notes: notesWithExtra,
          data: {
            sub_type: subTypeLabel,
            customer_id: Number(formState.customer_id),
            customer_gstin: formState.customer_gstin || selCust?.gstin || "",
            customer_phone: selCust?.phone || "",
            billing_address: formState.billing_address,
            taxable_total: Number(t.taxable.toFixed(2)),
            cgst_total: Number(t.cgst.toFixed(2)),
            sgst_total: Number(t.sgst.toFixed(2)),
            igst_total: Number(t.igst.toFixed(2)),
            terms_conditions: formState.terms_conditions,
            items: t.computedItems.map(i => ({
              product_id: i.product_id,
              product_name: i.name,
              hsn_sac: i.hsn_sac,
              quantity: i.quantity,
              unit: i.unit,
              rate: i.rate,
              discount_rate: i.discount_rate,
              gst_rate: i.gst_rate,
              total: i.total
            }))
          }
        };
        let savedRec;
        if (editModuleId) {
          savedRec = await api(`/api/module-records/${editModuleId}`, { method: "PUT", body: JSON.stringify(modPayload) });
          savedRec = { id: editModuleId, ...modPayload, ...savedRec };
          toast(`${subTypeLabel} updated`);
        } else {
          const res = await api("/api/module-records", { method: "POST", body: JSON.stringify(modPayload) });
          savedRec = { id: res.id, ...modPayload };
          toast(`${subTypeLabel} saved — opening PDF Draft`);
        }
        await openNoteDraftOverlay(savedRec, ctx, { moduleKey, onDone: () => ctx.navigate(`module-${moduleKey}`) });
        return;
      }

      const targetId = editId || savedRetailDoc?.id || null;
      let savedId = targetId;
      if (targetId) {
        await api(`/api/invoices/${targetId}`, { method: "PUT", body: JSON.stringify(payload) });
        toast("Invoice updated");
      } else {
        const res = await api("/api/invoices", { method: "POST", body: JSON.stringify(payload) });
        savedId = res.id;
        if (res.number) formState.number = res.number;
      }
      await ctx.reloadBoot();
      if (formState.invoice_type === "Retail" && savedId) {
        savedRetailDoc = await api(`/api/invoices/${savedId}`);
        render();
        openWhatsAppSentSheet(savedRetailDoc, ctx.boot?.business || {});
      } else if (savedId) {
        toast("Invoice saved — opening PDF Draft");
        const backTarget = formState.invoice_type === "Proforma" ? "module-proforma" : "invoices";
        await openInvoiceDraftOverlay(savedId, ctx, {
          onDone: () => ctx.navigate(backTarget)
        });
      } else {
        ctx.navigate(formState.invoice_type === "Proforma" ? "module-proforma" : "invoices");
      }
    } catch (err) {
      toast(err.message);
    } finally {
      saving = false;
      if (btn) {
        btn.disabled = false;
        btn.textContent = formState.invoice_type === "Retail"
          ? (savedRetailDoc ? "Update" : editId ? "Save" : "Create")
          : (editId ? "Update Invoice" : "Save Invoice");
      }
    }
  }

  render();
}

function openInvoiceSettingsOverlay(ctx, sampleDoc, formState, onSaved) {
  const biz = ctx.boot?.business || {};
  const isDebitNote = sampleDoc.invoice_type === "DebitNote";
  const isCreditNote = sampleDoc.invoice_type === "CreditNote";
  const isChallan = sampleDoc.invoice_type === "DeliveryChallan";
  const isPurchase = sampleDoc.invoice_type === "PurchaseInvoice";
  const tplStorageKey = isPurchase ? "nb_pur_template" : isChallan ? "nb_dc_template" : isCreditNote ? "nb_cn_template" : isDebitNote ? "nb_dn_template" : "nb_invoice_template";
  const initialKind = isPurchase
    ? (formState?.sub_type || "Purchase Invoice")
    : isChallan
      ? (formState?.sub_type || "Delivery Challan")
      : isCreditNote
        ? (formState?.sub_type || "Credit Note")
        : isDebitNote
          ? "Debit Note"
          : sampleDoc.invoice_type === "Proforma"
            ? "Proforma Invoice"
            : sampleDoc.invoice_type === "Retail"
              ? "Retail Invoice"
              : "Tax Invoice";
  let activeTpl = getActiveTemplate(initialKind);
  const openSec = { optional: true, primary: true, doc: true, pdf: true };
  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";

  function switchHtml(key, checked) {
    return `<label class="switch"><input type="checkbox" class="is-cfg-chk" data-cfg="${key}" ${checked ? "checked" : ""}><span class="slider"></span></label>`;
  }

  function draw() {
    const cfg = getInvoicePdfSettings();
    const kind = isPurchase
      ? (formState?.sub_type || "Purchase Invoice")
      : isChallan
        ? (formState?.sub_type || "Delivery Challan")
        : isCreditNote
          ? (formState?.sub_type || "Credit Note")
          : isDebitNote
            ? "Debit Note"
            : sampleDoc.invoice_type === "Proforma"
              ? "Proforma Invoice"
              : sampleDoc.invoice_type === "Retail"
                ? "Retail Invoice"
                : "Tax Invoice";
    const hasItems = (sampleDoc.items || []).length > 0;
    const previewDoc = {
      ...sampleDoc,
      number: sampleDoc.number || "INV-1",
      customer_name: hasItems ? sampleDoc.customer_name : "Sample Buyer Enterprises",
      billing_address: hasItems ? sampleDoc.billing_address : "MG Road, Visakhapatnam, Andhra Pradesh, 530001",
      customer_gstin: hasItems ? sampleDoc.customer_gstin : "37AABCU9603R1ZM",
      taxable_total: hasItems ? sampleDoc.taxable_total : 2375,
      cgst_total: hasItems ? sampleDoc.cgst_total : 213.75,
      sgst_total: hasItems ? sampleDoc.sgst_total : 213.75,
      grand_total: hasItems ? sampleDoc.grand_total : 2802.5,
      include_signature: cfg.show_signature ? 1 : 0,
      items: hasItems ? sampleDoc.items : [
        { product_name: "Demo Product A", hsn_sac: "8471", quantity: 2, unit: "PCS", rate: 1000, discount_rate: 5, gst_rate: 18, taxable_amount: 1900, cgst: 171, sgst: 171, total: 2242 },
        { product_name: "Demo Service B", hsn_sac: "9983", quantity: 1, unit: "NOS", rate: 500, discount_rate: 5, gst_rate: 18, taxable_amount: 475, cgst: 42.75, sgst: 42.75, total: 560.5 }
      ]
    };
    const html = buildDocumentHtml(previewDoc, biz, kind, activeTpl);

    ov.innerHTML = `
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="isBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">${isPurchase ? "Purchase Settings" : isChallan ? "Delivery Challan Settings" : isCreditNote ? "Credit Note Settings" : isDebitNote ? "Debit Note Settings" : "Invoice Settings"}</h2>
        </div>
        <button type="button" id="isHelpBtn" style="font-size:20px;color:#111827">📞</button>
      </div>

      <div class="ref-overlay-body" style="background:#f1f3f6;padding:68px 12px 28px">
        <div style="background:#fef3c7;border:1px solid #fde68a;border-radius:12px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px">
          <div style="display:flex;align-items:center;gap:10px">
            <span style="font-size:24px">🖌️</span>
            <span style="background:#ef4444;color:#fff;font-size:10px;font-weight:700;padding:2px 6px;border-radius:6px">New</span>
            <div style="font-size:13px;font-weight:600;color:#111827;line-height:1.3">Customise your own<br>Invoice Format?</div>
          </div>
          <button type="button" id="isGetItBtn" class="btn btn-primary btn-sm" style="border-radius:8px;white-space:nowrap">Get it Now</button>
        </div>

        <div style="background:#fff;border-radius:10px;padding:8px;box-shadow:0 2px 10px rgba(0,0,0,0.06);margin-bottom:16px">
          <div id="isPreviewScaler" style="width:100%;overflow:hidden;background:#fff"></div>
        </div>

        <div style="background:#fff;border-radius:12px;padding:14px 12px;margin-bottom:12px">
          <div class="flex-between" style="margin-bottom:12px">
            <span style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:700;font-size:15px"><span>🎨</span><span>Customise</span></span>
            <strong style="font-size:16px;color:#1e293b">${isPurchase ? "Purchase PDF" : isChallan ? "Delivery Challan PDF" : isCreditNote ? "Credit Note PDF" : isDebitNote ? "Debit Note PDF" : "Invoice PDF"}</strong>
          </div>

          <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:6px">
            ${INVOICE_TEMPLATES.map(t => `
              <button type="button" class="is-tpl-card" data-tpl="${t.key}" style="text-align:center;background:#fff;border:2px solid ${activeTpl === t.key ? "#31398c" : "#e2e8f0"};border-radius:10px;padding:6px;min-width:96px;flex-shrink:0">
                <div style="height:106px;background:#fff;border:1px solid #e2e8f0;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:6px;font-size:6.5px;color:#334155;text-align:left">
                  <div style="font-weight:800;color:#111827;background:${t.hdrBg};padding:3px 4px;border-bottom:${t.boxBdr === "none" ? "1.5px solid #1e3a8a" : t.boxBdr}">${t.previewLbl}</div>
                  <div style="display:flex;gap:3px;height:40px">
                    <div style="flex:1;border:${t.boxBdr === "none" ? "none" : "1px solid #cbd5e1"};border-bottom:1px solid #cbd5e1"></div>
                    ${t.key === "Tally" || t.key === "Detailed" ? `<div style="flex:1;border:1px solid #cbd5e1;background:${t.key === "Detailed" ? "#dbeafe" : "#fff"}"></div>` : ""}
                  </div>
                  <div style="font-weight:700;text-align:right;border-top:1px solid #cbd5e1;padding-top:2px">Total ₹</div>
                </div>
                <div style="margin-top:6px;font-size:13px;font-weight:700;color:${activeTpl === t.key ? "#31398c" : "#334155"}">${t.label}</div>
              </button>
            `).join("")}
          </div>
        </div>

        <!-- Quick Toggle Cards -->
        <div style="display:grid;grid-template-columns:repeat(${isCreditNote ? 2 : 3},1fr);gap:10px;margin-bottom:12px">
          ${(isCreditNote ? [
        ["✍", "Signature", "show_signature"],
        ["📋", "Terms & Conditions", "show_terms"]
      ] : [
        ["🏛", "Bank & UPI", "show_bank_upi"],
        ["✍", "Signature", "show_signature"],
        ["📋", "Terms & Conditions", "show_terms"]
      ]).map(([ico, lbl, key]) => `
            <div style="background:#fff;border-radius:10px;padding:10px 8px;display:flex;flex-direction:column;gap:10px">
              <div class="flex-between">
                <span style="font-size:18px">${ico}</span>
                ${switchHtml(key, cfg[key])}
              </div>
              <div style="font-size:12px;font-weight:600;color:#1e293b;line-height:1.25">${lbl}</div>
            </div>
          `).join("")}
        </div>

        <!-- Optional Details -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="optional" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>Optional Details</span><span>${openSec.optional ? "⌃" : "⌄"}</span>
          </button>
          ${openSec.optional ? `
            <div style="margin-top:10px">
              ${[
          ["📦", "Export Details", "opt_export"],
          ["🚚", "Transport Details", "opt_transport"],
          ["📄", "Other Details", "opt_other"],
          ["⊞", "Additional Fields", "opt_additional"]
        ].map(([ico, lbl, key]) => `
                <div class="list-row" style="padding:10px 0">
                  <span class="list-row-left"><span style="font-size:18px">${ico}</span><span>${lbl}</span></span>
                  ${switchHtml(key, cfg[key])}
                </div>
              `).join("")}
              <button type="button" id="isAddFieldsBtn" style="margin-top:8px;display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
                <span style="font-size:18px">+</span><span>${isPurchase ? "Add Fields to Purchase" : "Add Fields to Invoice"}</span>
              </button>
            </div>
          ` : ""}
        </div>

        <!-- Primary Details -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="primary" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>Primary Details</span><span>${openSec.primary ? "⌃" : "⌄"}</span>
          </button>
          ${openSec.primary ? `
            <div style="margin-top:8px">
              <button type="button" class="list-row is-prim-row" data-act="voucher"><span class="list-row-left"><span>📋</span><span>Voucher &amp; E-Invoice Details</span></span><span>›</span></button>
              <button type="button" class="list-row is-prim-row" data-act="company"><span class="list-row-left"><span>💼</span><span>Manage Company Details</span></span><span>›</span></button>
              <button type="button" class="list-row is-prim-row" data-act="party"><span class="list-row-left"><span>👥</span><span>Manage Party Fields</span></span><span>›</span></button>
              <button type="button" class="list-row is-prim-row" data-act="items" style="border-bottom:none"><span class="list-row-left"><span>📦</span><span>Manage Item Column</span></span><span>›</span></button>
            </div>
          ` : ""}
        </div>

        <!-- Document Settings -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="doc" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>Document Settings</span><span>${openSec.doc ? "⌃" : "⌄"}</span>
          </button>
          ${openSec.doc ? `
            <div style="margin-top:8px">
              ${[
          ["Receive Payment When Creating Invoice", "doc_receive_payment"],
          ["Enable Cash Discount", "doc_cash_discount"],
          ["Enable Additional Charges", "doc_additional_charges"],
          ["Enable Round off", "doc_round_off"],
          ["Enable Party Balance", "doc_party_balance"],
          ["Enable Party-wise Limit", "doc_party_limit"],
          ["Auto Generate E-waybill", "doc_auto_eway"],
          ["Enable TCS For All Buyers", "doc_tcs"],
          ["Tax Inclusive Rates", "doc_tax_inclusive"]
        ].map(([lbl, key]) => `
                <div class="list-row" style="padding:10px 0"><span>${lbl}</span>${switchHtml(key, cfg[key])}</div>
              `).join("")}
              <button type="button" class="list-row is-prim-row" data-act="prefix" style="padding:10px 0"><span>Prefix Management</span><span>›</span></button>
              <div class="list-row" style="padding:10px 0"><span>Notes</span>${switchHtml("doc_notes", cfg.doc_notes)}</div>
              <div class="list-row" style="padding:10px 0;border-bottom:none"><span>Receiver Signature</span>${switchHtml("receiver_signature", cfg.receiver_signature)}</div>
            </div>
          ` : ""}
        </div>

        <!-- PDF Settings -->
        <div style="background:#fff;border-radius:12px;padding:12px 14px;margin-bottom:12px">
          <button type="button" class="flex-between is-sec-toggle" data-sec="pdf" style="width:100%;font-size:16px;font-weight:700;color:#334155">
            <span>PDF Settings</span><span>${openSec.pdf ? "⌃" : "⌄"}</span>
          </button>
          ${openSec.pdf ? `
            <div style="margin-top:8px">
              ${[
          ["Business Slogan", "show_business_slogan", "business_slogan"],
          ["Bottom Slogan", "show_bottom_slogan", "bottom_slogan"],
          ["Document Header", "show_header", ""],
          ["Original / Duplicate / Triplicate", "show_copy_box", ""],
          ["Watermark", "show_watermark", "watermark"]
        ].map(([lbl, key, editKey]) => `
                <div class="list-row" style="padding:10px 0">
                  <span style="display:inline-flex;align-items:center;gap:8px">
                    <span>${lbl}</span>
                    ${editKey ? `<button type="button" class="is-edit-pdf-txt" data-ek="${editKey}" data-lbl="${lbl}" style="color:#31398c;font-size:14px">✎</button>` : ""}
                  </span>
                  ${switchHtml(key, cfg[key])}
                </div>
              `).join("")}
            </div>
          ` : ""}
        </div>

        <button type="button" id="isRenameLabelsBtn" style="width:100%;background:#fff;border-radius:12px;padding:14px;display:flex;align-items:center;gap:12px;font-size:15px;font-weight:600;color:#111827;margin-bottom:10px">
          <span>📝</span><span>Rename Labels</span>
        </button>

        <button type="button" id="isResetDefaultBtn" style="width:100%;background:#fff;border-radius:12px;padding:14px;display:flex;align-items:center;gap:12px;font-size:15px;font-weight:600;color:#dc2626">
          <span>↺</span><span>Reset to default</span>
        </button>
      </div>`;

    const scaler = ov.querySelector("#isPreviewScaler");
    if (scaler) {
      if (ov._cleanupPreview) ov._cleanupPreview();
      ov._cleanupPreview = mountScaledPdfPreview(scaler, html, { showZoomToggle: false, compact: true });
    }

    ov.querySelector("#isBackBtn").onclick = () => { if (ov._cleanupPreview) ov._cleanupPreview(); ov.remove(); if (onSaved) onSaved(); };
    ov.querySelector("#isHelpBtn").onclick = () => openPortalHelpSheet();
    ov.querySelector("#isGetItBtn").onclick = () => openEditBusinessOverlay(ctx, () => draw());

    ov.querySelectorAll(".is-tpl-card").forEach(btn => {
      btn.onclick = () => {
        activeTpl = setActiveTemplate(initialKind, btn.dataset.tpl);
        toast(`${activeTpl === "Classic" ? "Classic (Reference)" : activeTpl} template selected`);
        draw();
      };
    });

    ov.querySelectorAll(".is-sec-toggle").forEach(btn => {
      btn.onclick = () => { openSec[btn.dataset.sec] = !openSec[btn.dataset.sec]; draw(); };
    });

    ov.querySelectorAll(".is-cfg-chk").forEach(chk => {
      chk.onchange = (e) => {
        const key = chk.dataset.cfg;
        const val = e.target.checked;
        saveInvoicePdfSettings({ [key]: val });
        if (key === "doc_round_off") formState.round_off_auto = val;
        if (key === "doc_tax_inclusive") formState.tax_inclusive = val;
        if (key === "show_signature") formState.include_signature = val;
        draw();
      };
    });

    const addFldBtn = ov.querySelector("#isAddFieldsBtn");
    if (addFldBtn) {
      addFldBtn.onclick = () => {
        const lbl = window.prompt("Custom Field Name (e.g. PO Number)");
        if (!lbl) return;
        const val = window.prompt(`Default value for ${lbl}:`) || "";
        formState.extra.additional_fields.push({ label: lbl.trim(), value: val.trim() });
        toast(`Added field ${lbl}`);
      };
    }

    ov.querySelectorAll(".is-prim-row").forEach(btn => {
      btn.onclick = () => {
        const act = btn.dataset.act;
        if (act === "company") return openEditBusinessOverlay(ctx, () => draw());
        if (act === "party") return openPartyListsOverlay(ctx, () => draw());
        if (act === "items") return openProductListOverlay(ctx, formState.items, (picked) => { formState.items = picked; draw(); });
        toast("Configured in Invoice Form");
      };
    });

    ov.querySelectorAll(".is-edit-pdf-txt").forEach(btn => {
      btn.onclick = () => {
        const ek = btn.dataset.ek;
        const cur = cfg[ek] || "";
        const next = window.prompt(`Edit ${btn.dataset.lbl}`, cur);
        if (next === null) return;
        saveInvoicePdfSettings({ [ek]: next.trim() });
        draw();
      };
    });

    ov.querySelector("#isRenameLabelsBtn").onclick = () => toast("Custom labels follow active template");
    ov.querySelector("#isResetDefaultBtn").onclick = () => {
      resetInvoicePdfSettings();
      activeTpl = "Classic";
      localStorage.setItem("nb_invoice_template", "Classic");
      toast("Invoice settings reset to default");
      draw();
    };
  }

  document.body.appendChild(ov);
  draw();
}

// Images 4 & 5: Edit Business Details Overlay
export function openEditBusinessOverlay(ctx, onSaved) {
  const b = { ...(ctx.boot?.business || {}) };
  const parsed = parseCityPincode(b.address || "");
  const sb = parseStructuredBank(b);
  let draftLogo = b.logo_url || "";
  const initState = b.state || "Andhra Pradesh (New)";
  const initCode = b.state_code || resolveStateCode(initState, b.gstin || "") || "37";
  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";

  function draw() {
    const logoSrc = resolveServerAsset(draftLogo);
    ov.innerHTML = `
      <div class="ref-overlay-header">
        <div class="flex-between" style="gap:12px">
          <button type="button" id="bizOvCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Company &amp; Bank Settings</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="bizOvSaveBtn" style="border-radius:8px;padding:6px 18px">Save</button>
      </div>
      <div class="ref-overlay-body">
        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" class="ref-logo-tile" id="bzLogoBtn">
            ${logoSrc ? `<img src="${esc(logoSrc)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">` : `<span style="font-size:20px">🖼</span><span>Add Photo</span>`}
          </button>
          <div>
            <div style="font-size:15px;font-weight:600;color:#111827">Company Logo</div>
            <div class="text-xs muted">Shown on top-left of A4 Tax Invoice</div>
            ${logoSrc ? `<button type="button" id="bzRemLogoBtn" class="text-xs" style="color:#dc2626;margin-top:4px;font-weight:600">Remove Logo</button>` : ""}
          </div>
        </div>

        <div class="ref-outline-field"><label>Company Name *</label><input id="bzName" value="${esc(b.name || "")}" required></div>
        <div class="ref-outline-field"><label>GSTIN</label><input id="bzGstin" value="${esc(b.gstin || "")}" placeholder="37EHFPK1342K1Z9" style="text-transform:uppercase"></div>
        <div class="ref-outline-field"><label>Address</label><input id="bzAddr" value="${esc(b.address || "")}" placeholder="SY.No:-20, Street, Mandal"></div>
        <div class="row-2">
          <div class="ref-outline-field"><label>City / District</label><input id="bzCity" value="${esc(b.city || parsed.city || "")}" placeholder="Anakapalli"></div>
          <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${esc(b.pincode || parsed.pincode || "")}" placeholder="531033" maxlength="6"></div>
        </div>
        <div class="row-2">
          <div class="ref-outline-field"><label>State</label>
            <select id="bzState">${INDIAN_STATES.map(s => `<option value="${esc(s)}" ${s === initState ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
          </div>
          <div class="ref-outline-field"><label>State Code</label><input id="bzStateCode" value="${esc(initCode)}" placeholder="37" maxlength="4"></div>
        </div>
        <div class="row-2">
          <div class="ref-outline-field"><label>Mobile Number</label><input id="bzPhone" type="tel" value="${esc(b.phone || "")}" placeholder="9876543210"></div>
          <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${esc(b.pan || "")}" style="text-transform:uppercase"></div>
        </div>
        <div class="ref-outline-field"><label>Email Address</label><input id="bzEmail" type="email" value="${esc(b.email || "")}" placeholder="company@example.com"></div>

        <div style="border-top:1px solid #eef0f3;padding-top:14px;display:grid;gap:12px">
          <div style="font-size:15px;font-weight:700;color:#111827">Bank Details (For Invoice Footer)</div>
          <div class="ref-outline-field"><label>Account Holder Name</label><input id="bzBankHolder" value="${esc(sb.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
          <div class="row-2">
            <div class="ref-outline-field"><label>Account Number</label><input id="bzBankAcc" value="${esc(sb.bank_account_number)}" placeholder="922020039990790"></div>
            <div class="ref-outline-field"><label>IFSC Code</label><input id="bzBankIfsc" value="${esc(sb.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
          </div>
          <div class="row-2">
            <div class="ref-outline-field"><label>Bank Name</label><input id="bzBankName" value="${esc(sb.bank_name)}" placeholder="Axis Bank"></div>
            <div class="ref-outline-field"><label>Bank Branch Name</label><input id="bzBankBranch" value="${esc(sb.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
          </div>
          <div class="ref-outline-field"><label>UPI ID</label><input id="bzUpiId" value="${esc(b.upi_id || "")}" placeholder="business@upi"></div>
        </div>
      </div>`;

    document.getElementById("bizOvCloseBtn").onclick = () => ov.remove();
    document.getElementById("bzLogoBtn").onclick = async () => {
      const pic = await pickImageAsDataUrl();
      if (!pic) return;
      const up = await api("/api/uploads", { method: "POST", body: JSON.stringify({ dataBase64: pic.dataBase64, folder: "logos", filename: pic.filename }) });
      draftLogo = up.url;
      toast("Logo uploaded");
      draw();
    };
    const remLogoBtn = document.getElementById("bzRemLogoBtn");
    if (remLogoBtn) remLogoBtn.onclick = () => { draftLogo = ""; draw(); };

    document.getElementById("bzState").onchange = (e) => {
      const code = resolveStateCode(e.target.value, document.getElementById("bzGstin").value);
      if (code) document.getElementById("bzStateCode").value = code;
    };
    document.getElementById("bzGstin").oninput = (e) => {
      const code = resolveStateCode("", e.target.value);
      if (code) document.getElementById("bzStateCode").value = code;
    };

    document.getElementById("bizOvSaveBtn").onclick = async () => {
      const bankObj = {
        bank_account_holder: document.getElementById("bzBankHolder").value.trim(),
        bank_account_number: document.getElementById("bzBankAcc").value.trim(),
        bank_ifsc: document.getElementById("bzBankIfsc").value.trim().toUpperCase(),
        bank_name: document.getElementById("bzBankName").value.trim(),
        bank_branch: document.getElementById("bzBankBranch").value.trim()
      };
      const payload = {
        ...b,
        name: document.getElementById("bzName").value.trim(),
        gstin: document.getElementById("bzGstin").value.trim().toUpperCase(),
        phone: document.getElementById("bzPhone").value.trim(),
        address: document.getElementById("bzAddr").value.trim(),
        city: document.getElementById("bzCity").value.trim(),
        state: document.getElementById("bzState").value,
        state_code: document.getElementById("bzStateCode").value.trim() || resolveStateCode(document.getElementById("bzState").value, document.getElementById("bzGstin").value),
        pincode: document.getElementById("bzPin").value.trim(),
        pan: document.getElementById("bzPan").value.trim().toUpperCase(),
        email: document.getElementById("bzEmail").value.trim(),
        logo_url: draftLogo,
        ...bankObj,
        upi_id: document.getElementById("bzUpiId").value.trim(),
        bank_details: composeBankDetailsText(bankObj)
      };
      const errs = validateBusinessDetails(payload);
      if (errs.length) {
        toast(errs[0]);
        return;
      }
      await api("/api/business", { method: "PUT", body: JSON.stringify(payload) });
      await ctx.reloadBoot();
      ov.remove();
      toast("Company & bank settings saved");
      if (onSaved) onSaved();
    };
  }
  document.body.appendChild(ov);
  draw();
}

// Image 6: Party Lists Overlay
export function openPartyListsOverlay(ctx, onSelect, opts = {}) {
  const isSeller = opts.mode === "seller";
  let query = "";
  let favOnly = false;
  let viewMode = "all";
  let favIds = [];
  try { favIds = JSON.parse(localStorage.getItem("nb_fav_parties") || "[]"); } catch { favIds = []; }

  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";

  function draw() {
    const customers = isSeller ? (ctx.boot?.suppliers || []) : (ctx.boot?.customers || []);
    const list = customers.filter(c => {
      if (favOnly && !favIds.includes(c.id)) return false;
      if (viewMode === "gst" && !c.gstin) return false;
      if (viewMode === "unreg" && c.gstin) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return String((c.name || "") + " " + (c.gstin || "") + " " + (c.phone || "")).toLowerCase().includes(q);
      }
      return true;
    });

    ov.innerHTML = `
      <div class="ref-overlay-header">
        <div class="flex-between" style="gap:10px">
          <button type="button" id="plBackBtn" style="font-size:20px;color:#111827">←</button>
          <h2 style="margin:0;font-size:18px;font-weight:600">Party Lists</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="plNewBtn" style="border-radius:8px">+ Create New</button>
      </div>
      <div class="ref-overlay-body">
        <div class="ref-search-box" style="width:100%">
          <span style="color:#94a3b8;font-size:16px">🔍</span>
          <input id="plSearchInp" value="${esc(query)}" placeholder="Search Party by Name, GST#, Phone No">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="plFavBtn" style="${favOnly ? "border-color:#ecc533;background:#fefce8" : ""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="plViewBtn">🎛 ${viewMode === "gst" ? "GST Only" : viewMode === "unreg" ? "Non-GST" : "View"}</button>
          <button type="button" class="ref-pill-btn" id="plImportBtn">⬇ Import</button>
        </div>

        ${list.length ? list.map(c => {
      const isFav = favIds.includes(c.id);
      const addr = [c.billing_address, c.city, c.state, c.pincode].filter(Boolean).join(", ");
      return `
          <div class="ref-party-card" data-cid="${c.id}">
            <div class="ref-party-card-head">
              <span>${esc(c.name)}</span>
              <button type="button" class="pl-star-btn" data-cid="${c.id}" style="font-size:16px">${isFav ? "⭐" : "☆"}</button>
            </div>
            <div class="ref-party-card-body">
              ${addr ? esc(addr) : `<span>⭐ No address available</span>`}
              ${c.gstin ? `<div class="text-xs muted" style="margin-top:4px">GSTIN: ${esc(c.gstin)}</div>` : ""}
            </div>
          </div>`;
    }).join("") : `<div class="muted" style="text-align:center;padding:30px">No parties match. Tap <strong>+ Create New</strong> above.</div>`}
      </div>`;

    document.getElementById("plBackBtn").onclick = () => ov.remove();
    document.getElementById("plSearchInp").oninput = (e) => { query = e.target.value; draw(); };
    document.getElementById("plFavBtn").onclick = () => { favOnly = !favOnly; draw(); };
    document.getElementById("plViewBtn").onclick = () => {
      viewMode = viewMode === "all" ? "gst" : viewMode === "gst" ? "unreg" : "all";
      draw();
    };
    document.getElementById("plImportBtn").onclick = () => openQuickCustomerSheet(ctx, () => draw(), { mode: opts.mode });
    document.getElementById("plNewBtn").onclick = () => openQuickCustomerSheet(ctx, (newId) => {
      const pool = isSeller ? (ctx.boot?.suppliers || []) : (ctx.boot?.customers || []);
      const created = pool.find(x => String(x.id) === String(newId));
      if (created) {
        ov.remove();
        onSelect(created);
      } else {
        draw();
      }
    }, { mode: opts.mode });
    ov.querySelectorAll(".pl-star-btn").forEach(btn => {
      btn.onclick = (e) => {
        e.stopPropagation();
        const cid = Number(btn.dataset.cid);
        favIds = favIds.includes(cid) ? favIds.filter(x => x !== cid) : [...favIds, cid];
        localStorage.setItem("nb_fav_parties", JSON.stringify(favIds));
        draw();
      };
    });
    ov.querySelectorAll(".ref-party-card").forEach(card => {
      card.onclick = () => {
        const chosen = customers.find(x => String(x.id) === card.dataset.cid);
        ov.remove();
        if (chosen && onSelect) onSelect(chosen);
      };
    });
  }
  document.body.appendChild(ov);
  draw();
}

// Image 3 (Retail): Add Buyer Fullscreen Form
function openRetailAddBuyerOverlay(ctx, onCreated) {
  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";
  ov.innerHTML = `
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" id="rabCloseBtn" style="font-size:20px;color:#111827;padding:4px 8px">⌄</button>
        <h1 style="flex:1;text-align:center;font-size:19px">Add Buyer</h1>
      </div>
      <button type="button" id="rabSaveBtn" style="font-size:22px;color:#111827;font-weight:700;padding:4px 10px">✓</button>
    </div>
    <div class="ref-overlay-body" style="padding:18px 16px;gap:22px">
      <div>
        <div class="text-xs muted" style="margin-bottom:4px">Buyer Name <span style="color:#dc2626">*</span></div>
        <input class="ret-underline-inp" id="rabName" placeholder="e.g. MANASA ENTERPRISES" autofocus>
      </div>
      <div>
        <div class="text-xs muted" style="margin-bottom:4px">E-Mail</div>
        <input class="ret-underline-inp" type="email" id="rabEmail" placeholder="name@example.com">
      </div>
      <div>
        <div class="text-xs muted" style="margin-bottom:4px">Mobile Number</div>
        <input class="ret-underline-inp" type="tel" id="rabPhone" placeholder="10-digit mobile number">
      </div>
    </div>`;
  document.body.appendChild(ov);
  document.getElementById("rabCloseBtn").onclick = () => ov.remove();
  document.getElementById("rabSaveBtn").onclick = async () => {
    const name = document.getElementById("rabName").value.trim();
    if (!name) return toast("Enter Buyer Name");
    const email = document.getElementById("rabEmail").value.trim();
    const phone = document.getElementById("rabPhone").value.trim();
    const res = await api("/api/customers", {
      method: "POST",
      body: JSON.stringify({ name, email, phone, state: ctx.boot?.business?.state || "Andhra Pradesh" })
    });
    await ctx.reloadBoot();
    ov.remove();
    toast("Buyer added");
    const created = (ctx.boot?.customers || []).find(c => String(c.id) === String(res.id)) || { id: res.id, name, email, phone };
    if (onCreated) onCreated(created);
  };
}

// Image 4 (Retail): WhatsApp Sent Modal after Create
function openWhatsAppSentSheet(doc, biz = {}) {
  openSheet({
    html: `
      <div style="text-align:center;padding:8px 6px 14px;position:relative">
        <button type="button" id="waSentCloseBtn" style="position:absolute;top:0;right:4px;font-size:22px;color:#111827">✕</button>
        <div style="display:flex;align-items:center;justify-content:center;gap:6px;margin:10px auto 16px">
          <div style="width:68px;height:68px;border-radius:50%;background:#dbeafe;display:flex;align-items:center;justify-content:center;font-size:38px">🧑‍💼</div>
          <div style="width:46px;height:46px;border-radius:50%;background:#22c55e;color:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;margin-left:-14px;margin-top:-24px;box-shadow:0 4px 10px rgba(34,197,94,0.35)">💬</div>
        </div>
        <h3 style="margin:0 0 10px;font-size:18px;font-weight:700;color:#111827;text-align:left">We've sent this document to the party on WhatsApp</h3>
        <p class="text-sm muted" style="margin:0 0 16px;text-align:left;line-height:1.5">
          By default, We send all the documents that you create to the buyer or seller on WhatsApp. To disable this, you can change the setting from the WhatsApp Settings section.
        </p>
        <button type="button" class="btn btn-primary" id="waOpenShareNowBtn" style="width:100%">Send PDF on WhatsApp</button>
      </div>`,
    onOpen: () => {
      document.getElementById("waSentCloseBtn").onclick = () => closeSheet();
      document.getElementById("waOpenShareNowBtn").onclick = () => {
        closeSheet();
        const kind = doc.invoice_type === "Retail" ? "Retail Invoice" : "Tax Invoice";
        const prefix = doc.invoice_type === "Retail" ? "retail_invoice" : "invoice";
        const html = buildDocumentHtml(doc, biz, kind);
        shareDocumentPdf({
          html,
          filename: sanitizePdfFilename(prefix, doc.number, doc.customer_name || biz.name),
          title: `${kind} ${doc.number}`,
          text: buildWhatsAppCaption(doc.customer_name || biz.name, biz.name),
          phone: doc.customer_phone || "",
          preferWhatsApp: true
        });
      };
    }
  });
}

// Image 7: Product List Overlay
export function openProductListOverlay(ctx, currentItems, onDone, opts = {}) {
  const defGst = opts.defaultGstZero ? 0 : null;
  let query = "";
  let favOnly = false;
  let favPids = [];
  try { favPids = JSON.parse(localStorage.getItem("nb_fav_products") || "[]"); } catch { favPids = []; }
  const picked = currentItems.map(i => ({ ...i }));

  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";

  function draw() {
    const products = ctx.boot?.products || [];
    const list = products.filter(p => {
      if (favOnly && !favPids.includes(p.id)) return false;
      if (query.trim()) return String((p.name || "") + " " + (p.hsn_sac || "")).toLowerCase().includes(query.toLowerCase());
      return true;
    });
    const totalAmt = picked.reduce((s, i) => s + Number(i.quantity || 0) * Number(i.rate || 0) * (1 + Number(i.gst_rate || 0) / 100), 0);

    ov.innerHTML = `
      <div class="ref-overlay-header">
        <div class="flex-between" style="gap:10px">
          <button type="button" id="prlBackBtn" style="font-size:20px;color:#111827">←</button>
          <h2 style="margin:0;font-size:18px;font-weight:600">Product List</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="prlNewBtn" style="border-radius:8px">+ Create New</button>
      </div>
      <div class="ref-overlay-body" style="padding-bottom:96px">
        <div class="ref-search-box" style="width:100%">
          <span style="color:#94a3b8;font-size:16px">🔍</span>
          <input id="prlSearchInp" value="${esc(query)}" placeholder="Search Product by Name">
        </div>

        <div class="ref-pill-bar-3">
          <button type="button" class="ref-pill-btn" id="prlFavBtn" style="${favOnly ? "border-color:#ecc533;background:#fefce8" : ""}">⭐ Favourites</button>
          <button type="button" class="ref-pill-btn" id="prlViewBtn">🎛 View (${list.length})</button>
          <button type="button" class="ref-pill-btn" id="prlImportBtn">⬇ Import</button>
        </div>

        <div>
          ${list.length ? list.map(p => {
      const added = picked.find(x => String(x.product_id) === String(p.id));
      return `
            <div class="ref-prod-row">
              <div style="flex:1;min-width:0">
                <div style="font-size:15px;font-weight:500;color:#111827">${esc(p.name)}</div>
                <div class="text-xs muted">Rate: ${rupee(p.sale_price || 0)} · GST ${Number(p.gst_rate ?? 18)}% · Stock ${Number(p.current_stock ?? 0)}</div>
              </div>
              <div style="display:flex;align-items:center;gap:8px">
                ${added ? `
                  <div style="display:flex;align-items:center;gap:6px;background:#fbf1c7;border:1px solid #ebd26b;border-radius:10px;padding:4px 8px">
                    <button type="button" class="prl-dec fw-700" data-pid="${p.id}" style="padding:2px 6px">−</button>
                    <strong style="font-size:13px">${added.quantity}</strong>
                    <button type="button" class="prl-inc fw-700" data-pid="${p.id}" style="padding:2px 6px">+</button>
                  </div>
                ` : `<button type="button" class="ref-add-btn prl-add-btn" data-pid="${p.id}">ADD</button>`}
                <button type="button" class="prl-more-btn" data-pid="${p.id}" style="font-size:18px;padding:4px;color:#475569">⋮</button>
              </div>
            </div>`;
    }).join("") : `<div class="muted" style="text-align:center;padding:30px">No products found. Tap + Create New above.</div>`}
        </div>
      </div>
      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="prlDoneBtn" style="width:100%;font-size:15px;border-radius:10px">
          Done (${picked.length} ${picked.length === 1 ? "Item" : "Items"} · ${rupee(totalAmt)})
        </button>
      </div>`;

    document.getElementById("prlBackBtn").onclick = () => ov.remove();
    document.getElementById("prlDoneBtn").onclick = () => { ov.remove(); onDone(picked); };
    document.getElementById("prlSearchInp").oninput = (e) => { query = e.target.value; draw(); };
    document.getElementById("prlFavBtn").onclick = () => { favOnly = !favOnly; draw(); };
    document.getElementById("prlImportBtn").onclick = () => openQuickProductSheet(ctx, () => draw());
    document.getElementById("prlNewBtn").onclick = () => openQuickProductSheet(ctx, (prod) => {
      picked.push({
        product_id: prod.id, name: prod.name, hsn_sac: prod.hsn_sac || "",
        quantity: 1, unit: prod.primary_unit || "PCS", rate: Number(prod.sale_price || 0),
        discount_rate: 0, gst_rate: defGst !== null ? defGst : Number(prod.gst_rate ?? 18)
      });
      draw();
    });

    ov.querySelectorAll(".prl-add-btn").forEach(btn => {
      btn.onclick = () => {
        const p = products.find(x => String(x.id) === btn.dataset.pid);
        if (!p) return;
        picked.push({
          product_id: p.id, name: p.name, hsn_sac: p.hsn_sac || "",
          quantity: 1, unit: p.primary_unit || "PCS", rate: Number(p.sale_price || 0),
          discount_rate: 0, gst_rate: defGst !== null ? defGst : Number(p.gst_rate ?? 18)
        });
        draw();
      };
    });
    ov.querySelectorAll(".prl-inc").forEach(btn => {
      btn.onclick = () => {
        const it = picked.find(x => String(x.product_id) === btn.dataset.pid);
        if (it) { it.quantity = Number(it.quantity || 0) + 1; draw(); }
      };
    });
    ov.querySelectorAll(".prl-dec").forEach(btn => {
      btn.onclick = () => {
        const idx = picked.findIndex(x => String(x.product_id) === btn.dataset.pid);
        if (idx === -1) return;
        if (picked[idx].quantity > 1) picked[idx].quantity -= 1;
        else picked.splice(idx, 1);
        draw();
      };
    });
    ov.querySelectorAll(".prl-more-btn").forEach(btn => {
      btn.onclick = () => {
        const pid = Number(btn.dataset.pid);
        favPids = favPids.includes(pid) ? favPids.filter(x => x !== pid) : [...favPids, pid];
        localStorage.setItem("nb_fav_products", JSON.stringify(favPids));
        toast(favPids.includes(pid) ? "Marked Favourite" : "Removed from Favourites");
      };
    });
  }
  document.body.appendChild(ov);
  draw();
}

export function openQuickCustomerSheet(ctx, onCreated, opts = {}) {
  const isSeller = opts.mode === "seller";
  openSheet({
    title: isSeller ? "Add New Seller" : "Add New Customer",
    html: `
      <form id="qcForm">
        <div class="field"><label>${isSeller ? "Seller / Business Name" : "Customer / Business Name"}</label><input class="input" name="name" required></div>
        <div class="row-2">
          <div class="field"><label>Phone</label><input class="input" name="phone" type="tel"></div>
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" placeholder="Optional"></div>
        </div>
        <div class="field"><label>State</label><select class="select" name="state">${INDIAN_STATES.map(s => `<option ${s === (ctx.boot?.business?.state || "Andhra Pradesh") ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
        <div class="field"><label>Billing Address</label><input class="input" name="${isSeller ? "address" : "billing_address"}" placeholder="Street, City"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">${isSeller ? "Save Seller" : "Save Customer"}</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("qcForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        const endpoint = isSeller ? "/api/suppliers" : "/api/customers";
        const res = await api(endpoint, { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form).entries())) });
        await ctx.reloadBoot();
        closeSheet();
        toast(isSeller ? "Seller added" : "Customer added");
        if (onCreated) onCreated(res.id);
      };
    }
  });
}

export function openQuickProductSheet(ctx, onCreated) {
  openSheet({
    title: "Add Product",
    html: `
      <form id="qpForm">
        <div style="display:flex;align-items:center;gap:24px;margin-bottom:12px;padding:6px 4px;border-bottom:1px solid #eef0f3">
          <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;cursor:pointer">
            <input type="radio" name="item_kind" value="Product" checked style="width:18px;height:18px;accent-color:#31398c">
            <span>Product</span>
          </label>
          <label style="display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:500;cursor:pointer">
            <input type="radio" name="item_kind" value="Service" style="width:18px;height:18px;accent-color:#31398c">
            <span>Service</span>
          </label>
        </div>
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
          <div class="field"><label id="qpCodeLbl">HSN</label><input class="input" name="hsn_sac" placeholder="HSN code"></div>
          <div class="field"><label>Opening Stock</label><input class="input" name="opening_stock" type="number" value="0"></div>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("qpForm");
      const codeLbl = document.getElementById("qpCodeLbl");
      const codeInp = form.querySelector('input[name="hsn_sac"]');
      form.querySelectorAll('input[name="item_kind"]').forEach(r => {
        r.onchange = () => {
          if (r.checked) {
            const isSvc = r.value === "Service";
            if (codeLbl) codeLbl.textContent = isSvc ? "SAC" : "HSN";
            if (codeInp) codeInp.placeholder = isSvc ? "SAC code" : "HSN code";
          }
        };
      });
      form.onsubmit = async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        delete data.item_kind;
        const res = await api("/api/products", { method: "POST", body: JSON.stringify(data) });
        await ctx.reloadBoot();
        closeSheet();
        toast("Product added");
        if (onCreated) onCreated({ id: res.id, ...data });
      };
    }
  });
}
