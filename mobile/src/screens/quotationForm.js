import { api } from "../core/api.js";
import { GST_RATES } from "../core/config.js";
import { esc, rupee, formatDate, today, addDays, openSheet, closeSheet, pickImageAsDataUrl, toast } from "../core/utils.js";
import { buildDocumentHtml } from "./invoicePrint.js";
import { openEditBusinessOverlay, openPartyListsOverlay, openProductListOverlay } from "./invoiceForm.js";
import { openQuotationDraftOverlay } from "./sales.js";

function getNextQuotationNumber(quotations = []) {
  const nums = quotations
    .map(q => Number(String(q.number || "").replace(/\D+/g, "")))
    .filter(n => Number.isFinite(n) && n > 0);
  return String((nums.length ? Math.max(...nums) : 0) + 1);
}

export async function renderQuotationFormScreen(container, ctx, params = {}) {
  const biz = ctx.boot?.business || {};
  const editId = params.editId || null;
  let existing = null;
  if (editId) {
    try {
      existing = await api(`/api/quotations/${editId}`);
    } catch (e) {
      toast(e.message || "Could not load quotation");
    }
  }

  let optionalExpanded = true;
  let saving = false;
  const defaultTerms = "1. This is an electronically generated document.\n2. All disputes are subject to seller city jurisdiction.";

  const formState = {
    prefix: "",
    number: existing?.number || getNextQuotationNumber(ctx.boot?.quotations || []),
    quotation_date: existing?.quotation_date || today(),
    valid_until: existing?.valid_until || "",
    status: existing?.status || "Pending",
    customer_id: existing?.customer_id || "",
    place_of_supply: existing?.customer_state || biz.state || "",
    notes: existing?.notes || "",
    terms_conditions: existing?.terms_conditions || biz.terms_conditions || defaultTerms,
    include_signature: true,
    contact_person: "",
    contact_phone: "",
    show_bank_details: Boolean(biz.bank_name || biz.upi_id),
    additional_fields: [],
    items: (existing?.items || []).map(i => ({
      product_id: i.product_id,
      name: i.product_name || i.name || "Item",
      hsn_sac: i.hsn_sac || "",
      quantity: Number(i.quantity || 1),
      unit: i.unit || "PCS",
      rate: Number(i.rate || 0),
      discount_rate: Number(i.discount_rate || 0),
      gst_rate: Number(i.gst_rate ?? 18)
    }))
  };

  function calcTotals() {
    const cust = (ctx.boot?.customers || []).find(c => String(c.id) === String(formState.customer_id));
    const curBiz = ctx.boot?.business || biz;
    const isInter = formState.place_of_supply && curBiz.state && formState.place_of_supply !== curBiz.state;
    let taxable = 0, gstTotal = 0;
    const computedItems = formState.items.map(i => {
      const qty = Number(i.quantity || 0);
      const rate = Number(i.rate || 0);
      const disc = Number(i.discount_rate || 0);
      const tax = Math.max(0, qty * rate * (1 - disc / 100));
      const gst = tax * (Number(i.gst_rate || 0) / 100);
      taxable += tax;
      gstTotal += gst;
      return { ...i, taxable, gst, total: tax + gst, isInter };
    });
    const grand = taxable + gstTotal;
    return { taxable, gstTotal, grand, computedItems, cust };
  }

  function buildSampleDoc() {
    const { cust, taxable, gstTotal, grand } = calcTotals();
    return {
      number: formState.number || "1",
      quotation_date: formState.quotation_date,
      valid_until: formState.valid_until,
      status: formState.status,
      customer_name: cust?.name || "Sample Buyer",
      billing_address: cust?.billing_address || "",
      customer_gstin: cust?.gstin || "",
      customer_phone: cust?.phone || "",
      customer_state: formState.place_of_supply || cust?.state || "",
      taxable_total: taxable,
      cgst_total: gstTotal / 2,
      sgst_total: gstTotal / 2,
      igst_total: 0,
      grand_total: grand,
      notes: formState.notes,
      terms_conditions: formState.terms_conditions,
      include_signature: formState.include_signature ? 1 : 0,
      items: formState.items.map(i => ({
        product_name: i.name,
        hsn_sac: i.hsn_sac,
        quantity: i.quantity,
        unit: i.unit,
        rate: i.rate,
        discount_rate: i.discount_rate,
        gst_rate: i.gst_rate,
        total: Number(i.quantity || 0) * Number(i.rate || 0) * (1 - Number(i.discount_rate || 0) / 100) * (1 + Number(i.gst_rate || 0) / 100)
      }))
    };
  }

  function render() {
    const curBiz = ctx.boot?.business || biz;
    const { grand, cust } = calcTotals();
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="qFormBackBtn">←</button>
          <h1>${editId ? "Edit Quotation" : "Create Quotation"}</h1>
        </div>
        <button type="button" class="icon-btn-circle" id="qSettingsGearBtn" title="Quotation Settings">⚙</button>
      </div>

      <div class="ref-create-scroll">
        <!-- Block 1: Quotation Number & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qMetaRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${esc((formState.prefix || "") + (formState.number || "1"))}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${formatDate(formState.quotation_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 2: Business Name -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="qBizRowBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-size:16px;font-weight:600;color:#111827">${esc(curBiz.name || "Nest Books Business")}</div>
              ${curBiz.gstin ? `<div class="text-xs muted">GSTIN: ${esc(curBiz.gstin)} · ${esc(curBiz.state || "")}</div>` : ""}
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Block 3: Buyer Details -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>👤</span><span>Buyer Details</span>
            </div>
            ${cust ? `<button type="button" class="section-link" id="qClearBuyerBtn">Clear</button>` : ""}
          </div>
          ${cust ? `
            <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#fffbeb">
              <div class="flex-between">
                <strong style="font-size:15px;color:#111827">${esc(cust.name)}</strong>
                <button type="button" class="btn-pill-indigo" id="qSelectBuyerBtn">Change</button>
              </div>
              ${cust.gstin ? `<div class="text-xs muted" style="margin-top:2px">GSTIN: ${esc(cust.gstin)}</div>` : ""}
              ${cust.billing_address ? `<div class="text-xs muted" style="margin-top:2px">${esc(cust.billing_address)}</div>` : ""}
              ${cust.phone ? `<div class="text-xs muted" style="margin-top:2px">${esc(cust.phone)}</div>` : ""}
            </div>
          ` : `
            <button type="button" class="btn-soft-yellow" id="qSelectBuyerBtn" style="width:100%">+ &nbsp; Select Buyer</button>
          `}
        </div>

        <!-- Block 4: Items / Services -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>📦</span><span>Items / Services ${formState.items.length ? `(${formState.items.length})` : ""}</span>
            </div>
          </div>
          ${formState.items.map((it, idx) => {
            const lineTot = Number(it.quantity || 0) * Number(it.rate || 0) * (1 - Number(it.discount_rate || 0) / 100) * (1 + Number(it.gst_rate || 0) / 100);
            return `
              <div style="border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;background:#f8fafc">
                <div class="flex-between">
                  <strong class="q-edit-item" data-idx="${idx}" style="font-size:14px;color:#111827;cursor:pointer">${esc(it.name)}</strong>
                  <strong style="font-size:14px;color:#111827">${rupee(lineTot)}</strong>
                </div>
                <div class="flex-between text-xs muted" style="margin-top:4px">
                  <span>${it.quantity} ${esc(it.unit)} × ${rupee(it.rate)} · GST ${it.gst_rate}%${it.discount_rate ? ` · Disc ${it.discount_rate}%` : ""}</span>
                  <div style="display:flex;gap:10px">
                    <button type="button" class="fw-700 q-edit-item" data-idx="${idx}" style="color:#31398c">Edit</button>
                    <button type="button" class="fw-700 q-rem-item" data-idx="${idx}" style="color:#dc2626">Remove</button>
                  </div>
                </div>
              </div>`;
          }).join("")}
          <button type="button" class="btn-soft-yellow" id="qAddItemBtn" style="width:100%">+ &nbsp; Add Item</button>
        </div>

        <!-- Block 5: Collapsible Optional Details -->
        <div class="ref-block" style="padding-top:12px;padding-bottom:16px">
          <button type="button" id="qOptToggleBtn" style="display:flex;align-items:center;gap:6px;font-size:15px;font-weight:500;color:#111827;width:100%;text-align:left">
            <span>Optional Details</span>
            <span>${optionalExpanded ? "⌃" : "⌄"}</span>
          </button>

          ${optionalExpanded ? `
            <div style="padding:8px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>🧾</span><span style="font-size:15px">Additional Fields</span></div>
              ${formState.additional_fields.map((f, idx) => `
                <div class="flex-between text-xs" style="background:#f8fafc;padding:6px 10px;border-radius:8px;margin-bottom:6px">
                  <span><strong>${esc(f.label)}:</strong> ${esc(f.value)}</span>
                  <button type="button" class="q-del-af" data-idx="${idx}" style="color:#dc2626;font-weight:700">✕</button>
                </div>
              `).join("")}
              <button type="button" id="qAddFieldBtn" style="display:inline-flex;align-items:center;gap:8px;color:#31398c;font-weight:600;font-size:14px;padding-left:4px">
                <span style="background:#31398c;color:#fff;width:22px;height:22px;border-radius:50%;display:inline-flex;align-items:center;justify-content:center">+</span>
                <span>Add Fields</span>
              </button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">📋</span><span style="font-size:15px">Notes</span></div>
                ${formState.notes ? `<div class="text-xs muted" style="margin-top:3px">${esc(formState.notes)}</div>` : ""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qEditNotesBtn">${formState.notes ? "Edit" : "+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">🏦</span><span style="font-size:15px">Bank Details</span></div>
                ${formState.show_bank_details && (curBiz.bank_name || curBiz.upi_id)
                  ? `<div class="text-xs muted" style="margin-top:3px">${esc(curBiz.bank_name || "")}${curBiz.upi_id ? ` · UPI: ${esc(curBiz.upi_id)}` : ""}</div>`
                  : ""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qBankBtn">${formState.show_bank_details ? "Edit" : "+ Add"}</button>
            </div>

            <div style="padding:10px 0;border-bottom:1px solid #f1f5f9">
              <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px"><span>📋</span><span style="font-size:15px">Terms and Conditions</span></div>
              <textarea class="input" id="qTermsInp" rows="3" style="background:#f8fafc;border-color:#cbd5e1;font-size:13px;line-height:1.45">${esc(formState.terms_conditions)}</textarea>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">✍</span><span style="font-size:15px">Signature and Stamp</span></div>
                <div class="text-xs muted" style="margin-top:2px">${formState.include_signature ? (curBiz.signature_url ? "Business signature included" : "Signature block enabled") : "Hidden"}</div>
              </div>
              <button type="button" class="btn-pill-indigo" id="qSignBtn">${formState.include_signature ? "Change" : "+ Add"}</button>
            </div>

            <div class="ref-opt-row">
              <div style="flex:1;padding-right:10px">
                <div style="display:flex;align-items:center;gap:10px"><span style="font-size:16px">👤</span><span style="font-size:15px">Contact Person</span></div>
                ${formState.contact_person ? `<div class="text-xs muted" style="margin-top:3px">${esc(formState.contact_person)}${formState.contact_phone ? ` (${esc(formState.contact_phone)})` : ""}</div>` : ""}
              </div>
              <button type="button" class="btn-pill-indigo" id="qContactBtn">${formState.contact_person ? "Edit" : "+ Add"}</button>
            </div>
          ` : ""}
        </div>
      </div>

      <div class="ref-sticky-footer">
        <div style="display:flex;justify-content:center;align-items:center;gap:10px;margin-bottom:8px;font-size:15px">
          <span style="color:#475569">Total Quotation Amount</span>
          <strong style="color:#15803d;font-size:16px">↙ ${rupee(grand)}</strong>
        </div>
        <button type="button" class="btn btn-primary" id="saveQuotationBtn" style="width:100%;font-size:15px;border-radius:10px">
          ${editId ? "Update Quotation" : "Save Quotation"}
        </button>
      </div>
    `;

    document.getElementById("qFormBackBtn").onclick = () => ctx.back();
    document.getElementById("qSettingsGearBtn").onclick = () => openQuotationSettingsOverlay(ctx, buildSampleDoc(), () => render());

    document.getElementById("qMetaRowBtn").onclick = () => openSheet({
      title: "Voucher Details",
      html: `
        <form id="qMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">Quotation Number</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="qmPrefix">
              <option value="" ${!formState.prefix ? "selected" : ""}>Ex: QTN</option>
              <option value="QTN-" ${formState.prefix === "QTN-" ? "selected" : ""}>QTN-</option>
              <option value="EST-" ${formState.prefix === "EST-" ? "selected" : ""}>EST-</option>
              <option value="REC-" ${formState.prefix === "REC-" ? "selected" : ""}>REC-</option>
            </select>
            <input class="input" id="qmNum" value="${esc(formState.number)}" placeholder="1" required>
          </div>
          <div class="field">
            <label>Quotation Date</label>
            <input class="input" type="date" id="qmDate" value="${esc(formState.quotation_date)}" required>
          </div>
          <div class="field">
            <label>Validity Date</label>
            <input class="input" type="date" id="qmValid" value="${esc(formState.valid_until || "")}" placeholder="Set Validity Date">
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;font-size:15px;border-radius:10px;margin-top:6px">Save</button>
        </form>`,
      onOpen: () => {
        document.getElementById("qMetaForm").onsubmit = (e) => {
          e.preventDefault();
          formState.prefix = document.getElementById("qmPrefix").value;
          formState.number = document.getElementById("qmNum").value.trim() || formState.number;
          formState.quotation_date = document.getElementById("qmDate").value || formState.quotation_date;
          formState.valid_until = document.getElementById("qmValid").value || "";
          closeSheet();
          render();
        };
      }
    });

    document.getElementById("qBizRowBtn").onclick = () => openEditBusinessOverlay(ctx, () => render());
    document.getElementById("qSelectBuyerBtn").onclick = () => openPartyListsOverlay(ctx, (c) => {
      formState.customer_id = c.id;
      formState.place_of_supply = c.state || formState.place_of_supply;
      render();
    });
    const clearBtn = document.getElementById("qClearBuyerBtn");
    if (clearBtn) {
      clearBtn.onclick = () => { formState.customer_id = ""; render(); };
    }

    document.getElementById("qAddItemBtn").onclick = () => openProductListOverlay(ctx, formState.items, (picked) => {
      formState.items = picked;
      render();
    });

    container.querySelectorAll(".q-rem-item").forEach(btn => {
      btn.onclick = () => {
        formState.items.splice(Number(btn.dataset.idx), 1);
        render();
      };
    });
    container.querySelectorAll(".q-edit-item").forEach(el => {
      el.onclick = () => {
        const idx = Number(el.dataset.idx);
        const it = formState.items[idx];
        openSheet({
          title: `Edit ${it.name}`,
          html: `
            <form id="qEdItemForm">
              <div class="row-2">
                <div class="field"><label>Qty</label><input class="input" type="number" step="0.01" min="0.01" id="qiQty" value="${it.quantity}"></div>
                <div class="field"><label>Rate (₹)</label><input class="input" type="number" step="0.01" min="0" id="qiRate" value="${it.rate}"></div>
              </div>
              <div class="row-2">
                <div class="field"><label>Discount %</label><input class="input" type="number" step="0.01" min="0" max="100" id="qiDisc" value="${it.discount_rate}"></div>
                <div class="field"><label>GST %</label><select class="select" id="qiGst">${GST_RATES.map(r => `<option value="${r}" ${Number(it.gst_rate) === r ? "selected" : ""}>${r}%</option>`).join("")}</select></div>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%">Update Item</button>
            </form>`,
          onOpen: () => {
            document.getElementById("qEdItemForm").onsubmit = (e) => {
              e.preventDefault();
              it.quantity = Number(document.getElementById("qiQty").value || 1);
              it.rate = Number(document.getElementById("qiRate").value || 0);
              it.discount_rate = Number(document.getElementById("qiDisc").value || 0);
              it.gst_rate = Number(document.getElementById("qiGst").value || 0);
              closeSheet();
              render();
            };
          }
        });
      };
    });

    document.getElementById("qOptToggleBtn").onclick = () => { optionalExpanded = !optionalExpanded; render(); };

    if (optionalExpanded) {
      document.getElementById("qAddFieldBtn").onclick = () => openSheet({
        title: "Add Additional Field",
        html: `
          <form id="qAfForm">
            <div class="field"><label>Field Name</label><input class="input" id="qAfLabel" placeholder="e.g. Delivery Time" required></div>
            <div class="field"><label>Field Value</label><input class="input" id="qAfVal" placeholder="e.g. 7 Working Days" required></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Add Field</button>
          </form>`,
        onOpen: () => {
          document.getElementById("qAfForm").onsubmit = (e) => {
            e.preventDefault();
            formState.additional_fields.push({
              label: document.getElementById("qAfLabel").value.trim(),
              value: document.getElementById("qAfVal").value.trim()
            });
            closeSheet();
            render();
          };
        }
      });

      container.querySelectorAll(".q-del-af").forEach(btn => {
        btn.onclick = () => { formState.additional_fields.splice(Number(btn.dataset.idx), 1); render(); };
      });

      document.getElementById("qEditNotesBtn").onclick = () => openSheet({
        title: "Quotation Notes",
        html: `
          <form id="qNoteForm">
            <div class="field"><label>Notes</label><textarea class="input" id="qNoteText" rows="3" placeholder="Delivery schedule, validity notes...">${esc(formState.notes)}</textarea></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
          </form>`,
        onOpen: () => {
          document.getElementById("qNoteForm").onsubmit = (e) => {
            e.preventDefault();
            formState.notes = document.getElementById("qNoteText").value.trim();
            closeSheet();
            render();
          };
        }
      });

      document.getElementById("qBankBtn").onclick = () => openSheet({
        title: "Bank Details on Quotation",
        html: `
          <form id="qBankForm">
            <div class="field"><label>Bank Name</label><input class="input" id="qbBank" value="${esc(curBiz.bank_name || "")}"></div>
            <div class="field"><label>Account Number</label><input class="input" id="qbAcc" value="${esc(curBiz.bank_account || "")}"></div>
            <div class="row-2">
              <div class="field"><label>IFSC</label><input class="input" id="qbIfsc" value="${esc(curBiz.ifsc || "")}"></div>
              <div class="field"><label>UPI ID</label><input class="input" id="qbUpi" value="${esc(curBiz.upi_id || "")}"></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Bank Details</button>
          </form>`,
        onOpen: () => {
          document.getElementById("qBankForm").onsubmit = async (e) => {
            e.preventDefault();
            await api("/api/business", {
              method: "PUT",
              body: JSON.stringify({
                ...curBiz,
                bank_name: document.getElementById("qbBank").value.trim(),
                bank_account: document.getElementById("qbAcc").value.trim(),
                ifsc: document.getElementById("qbIfsc").value.trim(),
                upi_id: document.getElementById("qbUpi").value.trim()
              })
            });
            formState.show_bank_details = true;
            await ctx.reloadBoot();
            closeSheet();
            toast("Bank details saved");
            render();
          };
        }
      });

      document.getElementById("qTermsInp").oninput = (e) => { formState.terms_conditions = e.target.value; };

      document.getElementById("qSignBtn").onclick = () => openSheet({
        title: "Signature & Stamp",
        html: `
          <div style="display:flex;flex-direction:column;gap:10px">
            <label class="flex-between" style="padding:10px;border:1px solid #e2e8f0;border-radius:10px">
              <span class="fw-700 text-sm">Show Signature on PDF</span>
              <input type="checkbox" id="qSigToggle" ${formState.include_signature ? "checked" : ""}>
            </label>
            <button type="button" class="btn btn-outline" id="qSigUploadBtn">Upload Signature / Stamp Image</button>
            <button type="button" class="btn btn-primary" id="qSigDoneBtn">Done</button>
          </div>`,
        onOpen: () => {
          document.getElementById("qSigToggle").onchange = (e) => { formState.include_signature = e.target.checked; };
          document.getElementById("qSigUploadBtn").onclick = async () => {
            const pic = await pickImageAsDataUrl();
            if (!pic) return;
            const up = await api("/api/uploads", { method: "POST", body: JSON.stringify({ dataBase64: pic.dataBase64, folder: "signatures", filename: pic.filename }) });
            await api("/api/business", { method: "PUT", body: JSON.stringify({ ...curBiz, signature_url: up.url }) });
            await ctx.reloadBoot();
            toast("Signature updated");
          };
          document.getElementById("qSigDoneBtn").onclick = () => { closeSheet(); render(); };
        }
      });

      document.getElementById("qContactBtn").onclick = () => openSheet({
        title: "Contact Person",
        html: `
          <form id="qCpForm">
            <div class="field"><label>Contact Person Name</label><input class="input" id="qCpName" value="${esc(formState.contact_person)}" required></div>
            <div class="field"><label>Phone Number</label><input class="input" type="tel" id="qCpPhone" value="${esc(formState.contact_phone)}"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Save Contact Person</button>
          </form>`,
        onOpen: () => {
          document.getElementById("qCpForm").onsubmit = (e) => {
            e.preventDefault();
            formState.contact_person = document.getElementById("qCpName").value.trim();
            formState.contact_phone = document.getElementById("qCpPhone").value.trim();
            closeSheet();
            render();
          };
        }
      });
    }

    document.getElementById("saveQuotationBtn").onclick = async () => {
      if (saving) return;
      if (!formState.customer_id) return toast("Select a Buyer first");
      if (!formState.items.length) return toast("Add at least one item");
      saving = true;
      const btn = document.getElementById("saveQuotationBtn");
      if (btn) { btn.disabled = true; btn.textContent = "Saving..."; }
      try {
        const combinedNotes = [
          formState.notes,
          formState.contact_person ? `Contact: ${formState.contact_person}${formState.contact_phone ? ` (${formState.contact_phone})` : ""}` : "",
          ...formState.additional_fields.map(f => `${f.label}: ${f.value}`)
        ].filter(Boolean).join(" | ");

        let qNum = formState.number.trim();
        if (qNum && formState.prefix && !qNum.startsWith(formState.prefix)) {
          qNum = `${formState.prefix}${qNum}`;
        }

        const payload = {
          customer_id: Number(formState.customer_id),
          number: qNum || undefined,
          quotation_date: formState.quotation_date,
          valid_until: formState.valid_until || addDays(formState.quotation_date, 15),
          place_of_supply: formState.place_of_supply,
          status: formState.status || "Pending",
          notes: combinedNotes,
          terms_conditions: formState.terms_conditions,
          items: formState.items.map(i => ({
            product_id: Number(i.product_id),
            quantity: Number(i.quantity || 1),
            unit: i.unit || "PCS",
            rate: Number(i.rate || 0),
            discount_rate: Number(i.discount_rate || 0),
            gst_rate: Number(i.gst_rate ?? 18)
          }))
        };

        let savedId = editId;
        if (editId) {
          await api(`/api/quotations/${editId}`, { method: "PUT", body: JSON.stringify(payload) });
          toast("Quotation updated");
        } else {
          const res = await api("/api/quotations", { method: "POST", body: JSON.stringify(payload) });
          savedId = res.id;
          toast("Quotation saved — opening PDF Draft");
        }
        await ctx.reloadBoot();
        await openQuotationDraftOverlay(savedId, ctx, {
          onDone: () => ctx.navigate("quotations")
        });
      } catch (err) {
        toast(err.message || "Could not save quotation");
      } finally {
        saving = false;
        if (btn) { btn.disabled = false; btn.textContent = editId ? "Update Quotation" : "Save Quotation"; }
      }
    };
  }

  render();
}

export function openQuotationSettingsOverlay(ctx, sampleDoc, onSaved) {
  const biz = ctx.boot?.business || {};
  let activeTpl = localStorage.getItem("nb_quotation_template") || "Classic";
  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";

  function draw() {
    const html = buildDocumentHtml(sampleDoc, biz, "Quotation", activeTpl);
    ov.innerHTML = `
      <div class="ref-overlay-header">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="qsBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:500">Quotation Settings</h2>
        </div>
        <button type="button" id="qsHelpBtn" style="font-size:20px;color:#111827">📞</button>
      </div>
      <div class="ref-overlay-body" style="background:#f4f5f7;padding:68px 12px 18px">
        <div style="background:#fef3c7;border:1px solid #fde68a;border-radius:12px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:14px">
          <div style="display:flex;align-items:center;gap:10px">
            <span style="font-size:24px">🖌️</span>
            <span style="background:#ef4444;color:#fff;font-size:10px;font-weight:700;padding:2px 6px;border-radius:6px">New</span>
            <div style="font-size:13px;font-weight:600;color:#111827;line-height:1.3">Customise your own<br>Invoice Format?</div>
          </div>
          <button type="button" id="qsGetItBtn" class="btn btn-primary btn-sm" style="border-radius:8px;white-space:nowrap">Get it Now</button>
        </div>

        <div style="background:#fff;border-radius:10px;padding:8px;box-shadow:0 2px 10px rgba(0,0,0,0.06);margin-bottom:16px">
          <div id="qsPreviewScaler" style="position:relative;width:100%;height:360px;overflow:hidden;background:#fff">
            <iframe id="qsPreviewFrame" style="position:absolute;top:0;left:0;width:794px;height:1050px;border:0;background:#fff;transform-origin:top left;pointer-events:none"></iframe>
          </div>
        </div>

        <div class="flex-between" style="margin-bottom:12px">
          <button type="button" id="qsCustomiseBtn" style="display:inline-flex;align-items:center;gap:6px;color:#31398c;font-weight:700;font-size:15px">
            <span>🎨</span><span>Customise</span>
          </button>
          <strong style="font-size:16px;color:#1e293b">Quotation PDF</strong>
        </div>

        <div style="display:flex;gap:12px;overflow-x:auto;padding-bottom:8px">
          ${["Classic", "Modern", "Minimal"].map(tpl => `
            <button type="button" class="qs-tpl-card" data-tpl="${tpl}" style="text-align:center;background:#fff;border:2px solid ${activeTpl === tpl ? "#31398c" : "#e2e8f0"};border-radius:10px;padding:6px;min-width:104px">
              <div style="height:110px;background:#f8fafc;border-radius:6px;display:flex;flex-direction:column;justify-content:space-between;padding:8px;font-size:8px;color:#475569;text-align:left">
                <div style="font-weight:700;color:#111827;border-bottom:1px solid #cbd5e1;padding-bottom:3px">QUOTATION</div>
                <div style="height:32px;border:1px solid #cbd5e1"></div>
                <div style="font-weight:700;text-align:right">Total ₹</div>
              </div>
              <div style="margin-top:6px;font-size:13px;font-weight:700;color:${activeTpl === tpl ? "#31398c" : "#334155"}">${tpl}</div>
            </button>
          `).join("")}
        </div>
      </div>`;

    const scaler = ov.querySelector("#qsPreviewScaler");
    const frame = ov.querySelector("#qsPreviewFrame");
    if (frame && scaler) {
      const boxW = scaler.clientWidth || (window.innerWidth - 40);
      const scale = Math.min(0.48, boxW / 794);
      frame.style.transform = `scale(${scale})`;
      scaler.style.height = `${Math.round(920 * scale)}px`;
      frame.srcdoc = html;
    }

    ov.querySelector("#qsBackBtn").onclick = () => {
      ov.remove();
      if (onSaved) onSaved();
    };
    ov.querySelector("#qsHelpBtn").onclick = () => {
      ov.remove();
      ctx.navigate("help-center");
    };
    ov.querySelector("#qsGetItBtn").onclick = () => openEditBusinessOverlay(ctx, () => draw());
    ov.querySelector("#qsCustomiseBtn").onclick = () => openEditBusinessOverlay(ctx, () => draw());
    ov.querySelectorAll(".qs-tpl-card").forEach(btn => {
      btn.onclick = () => {
        activeTpl = btn.dataset.tpl;
        localStorage.setItem("nb_quotation_template", activeTpl);
        toast(`${activeTpl} Quotation template selected`);
        draw();
      };
    });
  }

  document.body.appendChild(ov);
  draw();
}
