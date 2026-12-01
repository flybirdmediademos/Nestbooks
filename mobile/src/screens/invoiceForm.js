import { api, resolveServerAsset } from "../core/api.js";
import { INDIAN_STATES, UNITS, GST_RATES } from "../core/config.js";
import { esc, rupee, formatDate, today, addDays, openSheet, closeSheet, pickImageAsDataUrl, toast } from "../core/utils.js";
import { openInvoiceDraftOverlay } from "./sales.js";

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
  const initialType = params.invoiceType || "Tax";
  let clientReqId = `mob_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  let saving = false;
  let optionalOpen = true;
  let termsExpanded = false;

  const extraInit = {
    reverse_charge: "No",
    challan_no: "",
    vehicle_no: "",
    transporter: "",
    supply_date: today(),
    po_number: "",
    bank: null,
    additional_fields: []
  };

  let formState = {
    invoice_type: initialType,
    customer_id: "",
    number: "",
    invoice_date: today(),
    due_date: initialType === "Retail" ? today() : addDays(today(), 15),
    place_of_supply: biz.state || "Andhra Pradesh",
    billing_address: "",
    shipping_address: "",
    customer_gstin: "",
    tax_inclusive: false,
    cash_discount: 0,
    additional_charges: 0,
    round_off_auto: true,
    terms_conditions: biz.terms_conditions || "1. This is an electronically generated document.\n2. All disputes are subject to seller city jurisdiction.",
    notes: "",
    include_signature: true,
    attachment_url: "",
    payment_status: initialType === "Retail" ? "Paid" : "Unpaid",
    record_payment_amount: "",
    record_payment_mode: initialType === "Retail" ? "Cash" : "UPI",
    extra: extraInit,
    items: []
  };

  function syncCustomerFields(cid) {
    const c = (ctx.boot?.customers || []).find(x => String(x.id) === String(cid));
    if (!c) return;
    formState.customer_gstin = c.gstin || "";
    formState.billing_address = c.billing_address || "";
    formState.shipping_address = c.shipping_address || c.billing_address || "";
    formState.place_of_supply = c.state || ctx.boot?.business?.state || "Andhra Pradesh";
  }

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
        place_of_supply: existing.place_of_supply || biz.state || "Andhra Pradesh",
        billing_address: existing.billing_address || existing.customer_address || "",
        shipping_address: existing.shipping_address || "",
        customer_gstin: existing.customer_gstin || "",
        cash_discount: Number(existing.cash_discount || 0),
        additional_charges: Number(existing.additional_charges || 0),
        round_off_auto: Number(existing.round_off || 0) !== 0,
        terms_conditions: existing.terms_conditions || biz.terms_conditions || formState.terms_conditions,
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
    // Retail auto-selects Cash Sale; Tax starts clean showing "+ Select Buyer" & "+ Add Item" just like Image 3!
    if (initialType === "Retail") {
      const walk = (ctx.boot?.customers || []).find(c => /cash|walk[-\s]?in/i.test(c.name || ""));
      if (walk) {
        formState.customer_id = walk.id;
        syncCustomerFields(walk.id);
      }
    }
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

  function render() {
    const curBiz = ctx.boot?.business || {};
    const customers = ctx.boot?.customers || [];
    const t = calcTotals();
    const selBuyer = customers.find(c => String(c.id) === String(formState.customer_id));
    const typeLabel = formState.invoice_type === "Retail" ? "Retail Invoice" : formState.invoice_type === "Export" ? "Export Invoice" : "Tax Invoice/E-Invoice";

    container.innerHTML = `
      <div class="sub-header yellow-top" style="padding-bottom:8px">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="invFormBackBtn">←</button>
          <h1>${editId ? "Edit Invoice" : "Create Invoice"}</h1>
        </div>
        <button type="button" id="invGearBtn" style="font-size:22px;padding:4px 8px;color:#111827" aria-label="Invoice Settings">⚙</button>
      </div>

      <div class="ref-type-bar">
        <button type="button" class="ref-type-select-btn" id="invTypePickBtn">
          <span>${esc(typeLabel)}</span>
          <span style="font-size:13px">▾</span>
        </button>
      </div>

      <div class="ref-create-scroll">
        <!-- Block 1: Invoice No & Date -->
        <button type="button" class="ref-block" id="invMetaBlockBtn" style="text-align:left;cursor:pointer">
          <div class="flex-between" style="width:100%">
            <div>
              <div style="font-size:15px;color:#111827">Invoice No: <strong style="color:#31398c">${esc(formState.number || "Auto")}</strong></div>
              <div class="text-sm muted" style="margin-top:4px;display:flex;align-items:center;gap:6px">
                <span>📅</span><span>${formatDate(formState.invoice_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </div>
        </button>

        <!-- Block 2: Firm / Company Details + Dispatch Address -->
        <div class="ref-block">
          <button type="button" id="invEditBizRowBtn" class="flex-between" style="width:100%;text-align:left;padding:2px 0">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${esc(curBiz.name || "My Company")}</div>
              ${curBiz.gstin ? `<div class="text-xs muted">GSTIN: ${esc(curBiz.gstin)} · ${esc(curBiz.state || "")}</div>` : ""}
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
          <div style="display:flex;justify-content:flex-end">
            <button type="button" class="btn-pill-indigo" id="invDispatchBtn">
              ${formState.shipping_address ? "✓ Dispatch Address" : "+ Dispatch Address"}
            </button>
          </div>
        </div>

        <!-- Block 3: Buyer Details -->
        <div class="ref-block">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
            <span>👤</span><span>Buyer Details</span>
          </div>
          ${selBuyer ? `
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${esc(selBuyer.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="selectBuyerBtn">Change</button>
              </div>
              ${selBuyer.gstin ? `<div class="text-xs muted" style="margin-top:2px">GSTIN: ${esc(selBuyer.gstin)}</div>` : ""}
              ${formState.billing_address ? `<div class="text-xs muted" style="margin-top:2px">${esc(formState.billing_address)}</div>` : ""}
              <div class="text-xs muted" style="margin-top:2px">Place of Supply: ${esc(formState.place_of_supply)}</div>
            </div>
          ` : `
            <button type="button" class="btn-soft-yellow" id="selectBuyerBtn" style="width:100%">+ Select Buyer</button>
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
        ${!editId ? `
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
              <button type="button" class="btn-pill-indigo" id="optBankBtn">${curBiz.bank_details ? "Edit" : "+ Add"}</button>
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
          ${editId ? "Update Invoice" : "Save Invoice"}
        </button>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    document.getElementById("invFormBackBtn").onclick = () => ctx.back();

    document.getElementById("invGearBtn").onclick = () => {
      openSheet({
        title: "Invoice Quick Settings",
        html: `
          <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" id="qsRoundChk" ${formState.round_off_auto ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Tax-Inclusive Pricing</span><label class="switch"><input type="checkbox" id="qsTaxIncChk" ${formState.tax_inclusive ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Include Signature on PDF</span><label class="switch"><input type="checkbox" id="qsSigChk" ${formState.include_signature ? "checked" : ""}><span class="slider"></span></label></div>`,
        onOpen: () => {
          document.getElementById("qsRoundChk").onchange = (e) => { formState.round_off_auto = e.target.checked; render(); };
          document.getElementById("qsTaxIncChk").onchange = (e) => { formState.tax_inclusive = e.target.checked; render(); };
          document.getElementById("qsSigChk").onchange = (e) => { formState.include_signature = e.target.checked; render(); };
        }
      });
    };

    document.getElementById("invTypePickBtn").onclick = () => {
      openSheet({
        title: "Select Invoice Type",
        html: `
          <button type="button" class="btn btn-outline" style="width:100%;margin-bottom:8px" data-picktype="Tax">Tax Invoice / E-Invoice</button>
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

    document.getElementById("invMetaBlockBtn").onclick = () => {
      openSheet({
        title: "Invoice Number & Date",
        html: `
          <form id="metaSheetForm">
            <div class="row-2">
              <div class="field"><label>Invoice No.</label><input class="input" name="number" value="${esc(formState.number)}" placeholder="Auto-generated"></div>
              <div class="field"><label>Status</label><select class="select" name="payment_status">${["Unpaid", "Paid", "Partial", "Draft"].map(s => `<option ${formState.payment_status === s ? "selected" : ""}>${s}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${esc(formState.invoice_date)}"></div>
              <div class="field"><label>Due Date</label><input class="input" type="date" name="due_date" value="${esc(formState.due_date)}"></div>
            </div>
            <div class="field"><label>Place of Supply</label><select class="select" name="place_of_supply">${INDIAN_STATES.map(s => `<option ${s === formState.place_of_supply ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Apply</button>
          </form>`,
        onOpen: () => {
          document.getElementById("metaSheetForm").onsubmit = (e) => {
            e.preventDefault();
            const f = Object.fromEntries(new FormData(e.target).entries());
            formState.number = f.number;
            formState.payment_status = f.payment_status;
            formState.invoice_date = f.invoice_date;
            formState.due_date = f.due_date;
            formState.place_of_supply = f.place_of_supply;
            closeSheet();
            render();
          };
        }
      });
    };

    // Images 4 & 5: Edit Business Details
    document.getElementById("invEditBizRowBtn").onclick = () => openEditBusinessOverlay(ctx, () => render());

    document.getElementById("invDispatchBtn").onclick = () => {
      openSheet({
        title: "Dispatch / Shipping Address",
        html: `
          <form id="dispForm">
            <div class="field"><label>Billing Address</label><textarea class="textarea" name="billing">${esc(formState.billing_address)}</textarea></div>
            <div class="field"><label>Dispatch / Shipping Address</label><textarea class="textarea" name="shipping">${esc(formState.shipping_address)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Address</button>
          </form>`,
        onOpen: () => {
          document.getElementById("dispForm").onsubmit = (e) => {
            e.preventDefault();
            formState.billing_address = e.target.billing.value;
            formState.shipping_address = e.target.shipping.value;
            closeSheet();
            render();
          };
        }
      });
    };

    // Image 6: Party Lists Buyer Picker
    document.getElementById("selectBuyerBtn").onclick = () => openPartyListsOverlay(ctx, (customer) => {
      formState.customer_id = customer.id;
      syncCustomerFields(customer.id);
      render();
    });

    // Image 7: Product List Picker
    document.getElementById("addItemOverlayBtn").onclick = () => openProductListOverlay(ctx, formState.items, (pickedItems) => {
      formState.items = pickedItems;
      render();
    });

    const taxIncChk = document.getElementById("invTaxIncChk");
    if (taxIncChk) taxIncChk.onchange = (e) => { formState.tax_inclusive = e.target.checked; render(); };

    document.querySelectorAll(".edit-line-btn").forEach(b => {
      b.onclick = () => {
        const idx = Number(b.dataset.idx);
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
      };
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
        openSheet({
          title: "Bank Details for Invoice",
          html: `<form id="bnkInvForm">
            <div class="field"><label>Bank Details (Holder, A/c No, IFSC, Bank, Branch)</label><textarea class="textarea" name="bank_details" placeholder="Holder Name: ...&#10;A/C: ...&#10;IFSC: ...&#10;Bank: ...&#10;Branch: ...">${esc(b.bank_details || "")}</textarea></div>
            <div class="field"><label>UPI ID (for QR / Link)</label><input class="input" name="upi_id" value="${esc(b.upi_id || "")}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,
          onOpen: () => {
            document.getElementById("bnkInvForm").onsubmit = async (e) => {
              e.preventDefault();
              await api("/api/business", { method: "PUT", body: JSON.stringify({ ...b, bank_details: e.target.bank_details.value, upi_id: e.target.upi_id.value }) });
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

  async function submitInvoice() {
    if (saving) return;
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
      const notesWithExtra = [
        formState.notes,
        formState.extra.vehicle_no ? `Vehicle: ${formState.extra.vehicle_no}` : "",
        formState.extra.challan_no ? `Challan: ${formState.extra.challan_no}` : "",
        ...formState.extra.additional_fields.map(f => `${f.label}: ${f.value}`)
      ].filter(Boolean).join(" | ");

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

      let savedId = editId;
      if (editId) {
        await api(`/api/invoices/${editId}`, { method: "PUT", body: JSON.stringify(payload) });
        toast("Invoice updated");
      } else {
        const res = await api("/api/invoices", { method: "POST", body: JSON.stringify(payload) });
        savedId = res.id;
        toast("Invoice saved — opening PDF Draft");
      }
      await ctx.reloadBoot();
      if (savedId) {
        await openInvoiceDraftOverlay(savedId, ctx, {
          onDone: () => ctx.navigate(formState.invoice_type === "Retail" ? "retail" : "invoices")
        });
      } else {
        ctx.navigate(formState.invoice_type === "Retail" ? "retail" : "invoices");
      }
    } catch (err) {
      toast(err.message);
    } finally {
      saving = false;
      if (btn) { btn.disabled = false; btn.textContent = editId ? "Update Invoice" : "Save Invoice"; }
    }
  }

  render();
}

// Images 4 & 5: Edit Business Details Overlay
function openEditBusinessOverlay(ctx, onSaved) {
  const b = { ...(ctx.boot?.business || {}) };
  const parsed = parseCityPincode(b.address || "");
  let draftLogo = b.logo_url || "";
  let extraFields = [];
  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";

  function draw() {
    const logoSrc = resolveServerAsset(draftLogo);
    ov.innerHTML = `
      <div class="ref-overlay-header">
        <div class="flex-between" style="gap:12px">
          <button type="button" id="bizOvCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Edit Business Details</h2>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="bizOvSaveBtn" style="border-radius:8px;padding:6px 18px">Save</button>
      </div>
      <div class="ref-overlay-body">
        <div class="ref-outline-field"><label>GST Number</label><input id="bzGstin" value="${esc(b.gstin || "")}" placeholder="27AABCU9603R1ZM"></div>
        <div class="ref-outline-field"><label>Firm Name</label><input id="bzName" value="${esc(b.name || "")}" required></div>
        <div class="ref-outline-field"><label>Mobile Number</label><input id="bzPhone" type="tel" value="${esc(b.phone || "")}"></div>
        <div class="ref-outline-field"><label>Address</label><input id="bzAddr" value="${esc(b.address || "")}" placeholder="Street, Building"></div>
        <div class="ref-outline-field"><label>City</label><input id="bzCity" value="${esc(parsed.city || "")}" placeholder="Visakhapatnam"></div>
        <div class="ref-outline-field"><label>State</label>
          <select id="bzState">${INDIAN_STATES.map(s => `<option ${s === (b.state || "Andhra Pradesh") ? "selected" : ""}>${esc(s)}</option>`).join("")}</select>
        </div>
        <div class="ref-outline-field"><label>Pincode</label><input id="bzPin" value="${esc(parsed.pincode || "")}" placeholder="531011"></div>
        <div class="ref-outline-field"><label>PAN Number</label><input id="bzPan" value="${esc(b.pan || "")}"></div>
        <div class="ref-outline-field"><label>E-mail</label><input id="bzEmail" type="email" value="${esc(b.email || "")}"></div>

        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" class="ref-logo-tile" id="bzLogoBtn">
            ${logoSrc ? `<img src="${esc(logoSrc)}" alt="Logo" style="width:100%;height:100%;object-fit:cover">` : `<span style="font-size:20px">🖼</span><span>Add Photo</span>`}
          </button>
          <span style="font-size:15px;color:#475569">Company logo</span>
        </div>

        <div style="border-top:1px solid #eef0f3;padding-top:12px">
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#475569;margin-bottom:8px"><span>📑</span><span>Additional Fields</span></div>
          ${extraFields.map((f, i) => `<div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px"><span><strong>${esc(f.label)}:</strong> ${esc(f.value)}</span><button type="button" data-re="${i}">✕</button></div>`).join("")}
          <button type="button" id="bzAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px">
            <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
            <span>Add Fields</span>
          </button>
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
    document.getElementById("bzAddFieldBtn").onclick = () => {
      const label = window.prompt("Field Name (e.g. MSME / Udyam No)");
      if (!label) return;
      const val = window.prompt(`Value for ${label}`) || "";
      extraFields.push({ label, value: val });
      draw();
    };
    document.getElementById("bizOvSaveBtn").onclick = async () => {
      const baseAddr = document.getElementById("bzAddr").value.trim();
      const city = document.getElementById("bzCity").value.trim();
      const pin = document.getElementById("bzPin").value.trim();
      let combinedAddr = baseAddr;
      if (city && !baseAddr.toLowerCase().includes(city.toLowerCase())) combinedAddr = [combinedAddr, city].filter(Boolean).join(", ");
      if (pin && !combinedAddr.includes(pin)) combinedAddr = [combinedAddr, pin].filter(Boolean).join(" - ");
      await api("/api/business", {
        method: "PUT",
        body: JSON.stringify({
          ...b,
          gstin: document.getElementById("bzGstin").value.trim(),
          name: document.getElementById("bzName").value.trim() || b.name,
          phone: document.getElementById("bzPhone").value.trim(),
          address: combinedAddr,
          state: document.getElementById("bzState").value,
          pan: document.getElementById("bzPan").value.trim(),
          email: document.getElementById("bzEmail").value.trim(),
          logo_url: draftLogo
        })
      });
      await ctx.reloadBoot();
      ov.remove();
      toast("Business details saved");
      if (onSaved) onSaved();
    };
  }
  document.body.appendChild(ov);
  draw();
}

// Image 6: Party Lists Overlay
function openPartyListsOverlay(ctx, onSelect) {
  let query = "";
  let favOnly = false;
  let viewMode = "all";
  let favIds = [];
  try { favIds = JSON.parse(localStorage.getItem("nb_fav_parties") || "[]"); } catch { favIds = []; }

  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";

  function draw() {
    const customers = ctx.boot?.customers || [];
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
    document.getElementById("plImportBtn").onclick = () => openQuickCustomerSheet(ctx, () => draw());
    document.getElementById("plNewBtn").onclick = () => openQuickCustomerSheet(ctx, (newId) => {
      const created = (ctx.boot?.customers || []).find(x => String(x.id) === String(newId));
      if (created) {
        ov.remove();
        onSelect(created);
      } else {
        draw();
      }
    });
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

// Image 7: Product List Overlay
function openProductListOverlay(ctx, currentItems, onDone) {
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
        discount_rate: 0, gst_rate: Number(prod.gst_rate ?? 18)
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
          discount_rate: 0, gst_rate: Number(p.gst_rate ?? 18)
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
        <div class="field"><label>State</label><select class="select" name="state">${INDIAN_STATES.map(s => `<option ${s === (ctx.boot?.business?.state || "Andhra Pradesh") ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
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
