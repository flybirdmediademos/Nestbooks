import { resolveServerAsset } from "../core/api.js";
import { esc, rupee, formatDate } from "../core/utils.js";
import { resolveStateCode, parseStructuredBank } from "../core/validators.js";
import { DEJAVU_FONT_FACE_CSS } from "../core/dejavuFont.js";

function numberToIndianWords(num) {
  const n = Math.round(Math.abs(Number(num || 0)));
  if (n === 0) return "Zero Rupees Only";
  const a = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen", "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen", "Nineteen"];
  const b = ["", "", "Twenty", "Thirty", "Forty", "Fifty", "Sixty", "Seventy", "Eighty", "Ninety"];
  const twoDigits = (x) => x < 20 ? a[x] : `${b[Math.floor(x / 10)]}${x % 10 ? " " + a[x % 10] : ""}`;
  const threeDigits = (x) => {
    const h = Math.floor(x / 100);
    const rem = x % 100;
    return `${h ? a[h] + " Hundred" : ""}${h && rem ? " " : ""}${rem ? twoDigits(rem) : ""}`.trim();
  };
  let parts = [];
  const crore = Math.floor(n / 10000000);
  const lakh = Math.floor((n % 10000000) / 100000);
  const thousand = Math.floor((n % 100000) / 1000);
  const rest = n % 1000;
  if (crore) parts.push(`${twoDigits(crore)} Crore`);
  if (lakh) parts.push(`${twoDigits(lakh)} Lakh`);
  if (thousand) parts.push(`${twoDigits(thousand)} Thousand`);
  if (rest) parts.push(threeDigits(rest));
  return `${parts.join(" ")} Rupees Only`;
}

function fmtNum(v) {
  return new Intl.NumberFormat("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(Number(v || 0));
}

function fmtMoneyPlain(v) {
  return new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(v || 0));
}

function fmtRateDisplay(v) {
  const n = Number(v || 0);
  const hasHundredth = Math.round(n * 100) % 10 !== 0;
  return new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: hasHundredth ? 2 : 1,
    maximumFractionDigits: 2
  }).format(n);
}

function cleanPartyName(name = "") {
  return String(name || "")
    .replace(/\s+/g, " ")
    .replace(/^((?:m\/s\.?\s*){2,})/i, "M/S. ")
    .trim();
}

function cleanAddressText(addr = "") {
  return String(addr || "")
    .replace(/,{2,}/g, ", ")
    .replace(/\s*,\s*/g, ", ")
    .replace(/\s+/g, " ")
    .replace(/^,\s*/g, "")
    .trim();
}

function composeAddressLine(addr = "", city = "", state = "", pincode = "") {
  const base = cleanAddressText(addr);
  const lower = base.toLowerCase();
  const extras = [];
  if (city && !lower.includes(String(city).trim().toLowerCase())) extras.push(String(city).trim());
  if (state && !lower.includes(String(state).replace(/\s*\(New\)$/i, "").trim().toLowerCase())) extras.push(String(state).trim());
  if (pincode && !lower.includes(String(pincode).trim())) extras.push(String(pincode).trim());
  return [base.replace(/,\s*$/, ""), ...extras].filter(Boolean).join(", ");
}

function resolveBankForDoc(doc = {}, business = {}, extra = {}) {
  const structuredDoc = (doc.bank_account_holder || doc.bank_account_number || doc.bank_ifsc || doc.bank_name || doc.bank_branch)
    ? parseStructuredBank({ ...business, ...doc })
    : null;
  const structuredBiz = structuredDoc || parseStructuredBank(extra.bank ? { ...business, bank_details: extra.bank } : business);
  return {
    holder: structuredBiz.bank_account_holder || business.name || "-",
    acc: structuredBiz.bank_account_number || "-",
    ifsc: structuredBiz.bank_ifsc || "-",
    bank: structuredBiz.bank_name || "-",
    branch: structuredBiz.bank_branch || "-"
  };
}

export const DEFAULT_INVOICE_PDF_SETTINGS = {
  show_bank_upi: true,
  show_signature: true,
  show_terms: true,
  opt_export: true,
  opt_transport: true,
  opt_other: true,
  opt_additional: true,
  doc_receive_payment: true,
  doc_cash_discount: true,
  doc_additional_charges: true,
  doc_round_off: true,
  doc_party_balance: false,
  doc_party_limit: false,
  doc_auto_eway: false,
  doc_tcs: false,
  doc_tax_inclusive: false,
  doc_notes: false,
  receiver_signature: false,
  show_business_slogan: false,
  business_slogan: "Thank you for doing business with us",
  show_bottom_slogan: false,
  bottom_slogan: "Thank you for your business",
  show_header: true,
  show_copy_box: true,
  show_watermark: false,
  watermark: "ORIGINAL"
};

export function getInvoicePdfSettings() {
  try {
    const raw = JSON.parse(localStorage.getItem("nb_invoice_settings") || "{}");
    return { ...DEFAULT_INVOICE_PDF_SETTINGS, ...raw };
  } catch {
    return { ...DEFAULT_INVOICE_PDF_SETTINGS };
  }
}

export function saveInvoicePdfSettings(patch = {}) {
  const next = { ...getInvoicePdfSettings(), ...patch };
  try { localStorage.setItem("nb_invoice_settings", JSON.stringify(next)); } catch {}
  return next;
}

export const INVOICE_TEMPLATES = [
  { key: "Classic", label: "Classic (Ref)", hdrBg: "#dbeafe", boxBdr: "1px solid #1e293b", previewLbl: "TAX INVOICE" },
  { key: "Clean", label: "Clean", hdrBg: "#fff", boxBdr: "none", previewLbl: "CLEAN" },
  { key: "Tally", label: "Tally", hdrBg: "#fff", boxBdr: "1px solid #111827", previewLbl: "TALLY GRID" },
  { key: "Detailed", label: "Detailed", hdrBg: "#dbeafe", boxBdr: "1px solid #1e3a8a", previewLbl: "DETAILED" }
];

export function normalizeTemplateName(tpl = "") {
  const k = String(tpl || "").trim().toLowerCase();
  if (k === "clean" || k === "modern") return "Clean";
  if (k === "tally" || k === "latest") return "Tally";
  if (k === "detailed") return "Detailed";
  if (k === "minimal") return "Minimal";
  return "Classic";
}

export function getTemplateStorageKey(kind = "Tax Invoice") {
  const k = String(kind || "").toLowerCase();
  if (k.includes("credit note") || k.includes("sales return")) return "nb_cn_template";
  if (k.includes("purchase invoice") || k.includes("bill of supply")) return "nb_pur_template";
  if (k.includes("quotation")) return "nb_quotation_template";
  if (k.includes("debit note") || k.includes("purchase return")) return "nb_dn_template";
  if (k.includes("challan")) return "nb_dc_template";
  return "nb_invoice_template";
}

function ensureDefaultReferenceTemplate() {
  try {
    if (!localStorage.getItem("nb_v13_tpl_init")) {
      localStorage.setItem("nb_invoice_template", "Classic");
      localStorage.setItem("nb_v13_tpl_init", "1");
    }
  } catch {}
}

export function getActiveTemplate(kind = "Tax Invoice") {
  ensureDefaultReferenceTemplate();
  try {
    const storageKey = getTemplateStorageKey(kind);
    const saved = localStorage.getItem(storageKey) || localStorage.getItem("nb_invoice_template") || "Classic";
    return normalizeTemplateName(saved);
  } catch {
    return "Classic";
  }
}

export function setActiveTemplate(kind = "Tax Invoice", tpl = "Classic") {
  ensureDefaultReferenceTemplate();
  const norm = normalizeTemplateName(tpl);
  try {
    const storageKey = getTemplateStorageKey(kind);
    localStorage.setItem(storageKey, norm);
    if (storageKey === "nb_invoice_template") localStorage.setItem("nb_invoice_template", norm);
  } catch {}
  return norm;
}

export function resetInvoicePdfSettings() {
  try { localStorage.removeItem("nb_invoice_settings"); } catch {}
  return { ...DEFAULT_INVOICE_PDF_SETTINGS };
}

export function buildDocumentHtml(doc, business = {}, kind = "Tax Invoice", templateOverride = "") {
  const pdfCfg = getInvoicePdfSettings();
  const resolvedTpl = templateOverride ? normalizeTemplateName(templateOverride) : getActiveTemplate(kind);
  const tplKey = resolvedTpl.toLowerCase();
  const logo = resolveServerAsset(business.logo_url);
  const sigImg = resolveServerAsset(doc.signature_url || "");
  const items = doc.items || [];
  const interState = Number(doc.igst_total || 0) > 0;
  const totalQty = items.reduce((s, it) => s + Number(it.quantity || 0), 0);
  const totalTax = Number(doc.cgst_total || 0) + Number(doc.sgst_total || 0) + Number(doc.igst_total || 0);
  const extra = typeof doc.extra_details === "object" && doc.extra_details ? doc.extra_details : (() => {
    try { return typeof doc.extra_details === "string" && doc.extra_details ? JSON.parse(doc.extra_details) : {}; } catch { return {}; }
  })();

  const bank = resolveBankForDoc(doc, business, extra);

  const bizState = doc.seller_state || business.state || "";
  const bizCode = doc.seller_state_code || business.state_code || resolveStateCode(bizState, business.gstin) || "-";

  const billState = doc.billing_state || doc.place_of_supply || doc.customer_state || bizState || "";
  const billCode = doc.billing_state_code || doc.place_of_supply_code || resolveStateCode(billState, doc.customer_gstin) || "-";

  const sameAsBilling = doc.same_as_billing !== undefined ? Number(doc.same_as_billing) !== 0 : true;
  const shipName = cleanPartyName((!sameAsBilling && doc.consignee_name) ? doc.consignee_name : (doc.customer_name || "-"));
  const shipGstin = (!sameAsBilling && doc.consignee_gstin !== undefined) ? (doc.consignee_gstin || "") : (doc.customer_gstin || "");
  const shipState = (!sameAsBilling && doc.consignee_state) ? doc.consignee_state : billState;
  const shipCode = (!sameAsBilling && doc.consignee_state_code) ? doc.consignee_state_code : (resolveStateCode(shipState, shipGstin) || billCode);

  const reverseChargeVal = doc.reverse_charge ?? extra.reverse_charge ?? "No";
  const challanNoVal = doc.challan_no ?? extra.challan_no ?? "";
  const vehicleNoVal = doc.vehicle_no ?? extra.vehicle_no ?? "";
  const supplyDateVal = doc.supply_date || extra.supply_date || doc.invoice_date || doc.quotation_date || "";
  const placeOfSupplyVal = doc.place_of_supply || "";

  const bizDisplayName = cleanPartyName(business.name || "Nest Books Business");
  const bizDisplayAddr = composeAddressLine(business.address || "", business.city || "", business.state || "", business.pincode || "");
  const custDisplayName = cleanPartyName(doc.customer_name || "-");
  const custBillAddr = cleanAddressText(doc.billing_address || doc.customer_address || "") || "-";
  const custShipAddr = sameAsBilling
    ? custBillAddr
    : (cleanAddressText(doc.shipping_address || doc.customer_shipping_address || doc.billing_address || doc.customer_address || "") || "-");

  const termsText = doc.terms_conditions || business.terms_conditions || "1. This is an electronically generated document.\n2. All disputes are subject to seller city jurisdiction.";
  const termsLines = String(termsText).split(/\r?\n/).filter(Boolean).map(t => `<div>${esc(t)}</div>`).join("");

  const minRows = Math.max(0, 8 - items.length);
  const itemRowsHtml = items.map((it, idx) => {
    const qty = Number(it.quantity || 0);
    const rate = Number(it.rate || 0);
    const gstPct = Number(it.gst_rate || 0);
    const taxable = Number(it.taxable_amount ?? (qty * rate));
    const cgstAmt = Number(it.cgst ?? (interState ? 0 : (taxable * gstPct / 200)));
    const sgstAmt = Number(it.sgst ?? (interState ? 0 : (taxable * gstPct / 200)));
    const igstAmt = Number(it.igst ?? (interState ? (taxable * gstPct / 100) : 0));
    const lineTotal = Number(it.total ?? (taxable + cgstAmt + sgstAmt + igstAmt));
    return `
      <tr>
        <td class="c">${idx + 1}</td>
        <td class="prod-cell">${esc(it.product_name || it.description || "Item")}${it.description && it.product_name && it.description !== it.product_name ? `<br><span class="muted">${esc(it.description)}</span>` : ""}</td>
        <td class="c">${esc(it.hsn_sac || "-")}</td>
        <td class="r num">${fmtNum(qty)}</td>
        <td class="c">${esc(it.unit || "PCS")}</td>
        <td class="r num">${fmtRateDisplay(rate)}</td>
        <td class="r num">${fmtMoneyPlain(taxable)}</td>
        ${interState ? `
          <td class="c num">${gstPct.toFixed(2)}%</td>
          <td class="r num">${fmtMoneyPlain(igstAmt)}</td>
        ` : `
          <td class="c num">${(gstPct / 2).toFixed(2)}%</td>
          <td class="r num">${fmtMoneyPlain(cgstAmt)}</td>
          <td class="c num">${(gstPct / 2).toFixed(2)}%</td>
          <td class="r num">${fmtMoneyPlain(sgstAmt)}</td>
        `}
        <td class="r num"><strong>${fmtMoneyPlain(lineTotal)}</strong></td>
      </tr>`;
  }).join("") + Array.from({ length: minRows }).map(() => `
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${interState ? `<td></td><td></td>` : `<td></td><td></td><td></td><td></td>`}
      <td></td>
    </tr>`).join("");

  const isTally = tplKey === "tally";
  const isClean = tplKey === "clean";
  const isDetailed = tplKey === "detailed";
  const isMinimal = tplKey === "minimal";
  const isChallanKind = kind === "Delivery Challan" || kind === "Inward Delivery Challan";

  if (isChallanKind && !isTally && !isClean && !isDetailed && !isMinimal) {
    const dcRows = items.map((it, idx) => {
      const qty = Number(it.quantity || 0);
      const rate = Number(it.rate || 0);
      const taxable = Number(it.taxable_amount ?? (qty * rate));
      const lineTotal = Number(it.total ?? taxable);
      return `
        <tr>
          <td class="c">${idx + 1}</td>
          <td><strong>${esc(it.product_name || it.description || "Item")}</strong>${it.description && it.product_name && it.description !== it.product_name ? `<br><span class="muted">${esc(it.description)}</span>` : ""}</td>
          <td class="c">${fmtNum(qty)}</td>
          <td class="c">${esc(it.unit || "")}</td>
          <td class="r">${fmtMoneyPlain(rate)}</td>
          <td class="r">${fmtMoneyPlain(taxable)}</td>
          <td class="r"><strong>${fmtMoneyPlain(lineTotal)}</strong></td>
        </tr>`;
    }).join("");
    const dcBlankCount = Math.max(0, 12 - items.length);
    const dcBlanks = Array.from({ length: dcBlankCount }).map(() => `
      <tr class="blank-row"><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join("");
    const dcTitle = kind.toUpperCase();
    const numLabel = kind === "Inward Delivery Challan" ? "Inward Delivery Challan Number" : "Delivery Challan Number";
    const dateLabel = kind === "Inward Delivery Challan" ? "Inward Delivery Challan Date" : "Delivery Challan Date";
    const dcTaxable = Number(doc.taxable_total ?? doc.grand_total ?? 0);
    const dcGrand = Number(doc.grand_total ?? dcTaxable);
    return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>${esc(kind)} - ${esc(doc.number || "")}</title>
      <style>
        ${DEJAVU_FONT_FACE_CSS}
        @page { size: A4 portrait; margin: 8mm; }
        * { box-sizing: border-box; font-family: "NBDejaVuSans", "DejaVu Sans", Arial, sans-serif !important; }
        html, body { background: #fff; margin: 0; padding: 0; width: 100%; font-family: "NBDejaVuSans", "DejaVu Sans", Arial, sans-serif !important; }
        body { color: #111827; padding: 14px 16px; font-size: 11px; line-height: 1.38; -webkit-font-smoothing: antialiased; }
        .sheet { border: 1.3px solid #111827; width: 100%; max-width: 762px; min-width: 720px; min-height: 980px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; }
        @media print {
          body { padding: 0; }
          .sheet { min-width: 0; max-width: none; min-height: auto; }
        }
        .hdr { text-align: center; padding: 12px 16px 10px; border-bottom: 1px solid #111827; }
        .hdr-name { font-size: 16.5px; font-weight: 800; color: #111827; margin-bottom: 4px; }
        .hdr-sub { font-size: 11px; color: #1f2937; margin-bottom: 4px; }
        .hdr-contact { font-size: 11px; color: #1f2937; }
        .title-band { position: relative; background: #fdf7e7; border-bottom: 1px solid #111827; padding: 8px 12px; text-align: center; }
        .title-text { font-size: 16px; font-weight: 800; letter-spacing: 0.4px; color: #111827; }
        .orig-lbl { position: absolute; right: 12px; top: 50%; transform: translateY(-50%); font-size: 10px; font-style: italic; color: #1f2937; }
        .meta-box { padding: 8px 12px; border-bottom: 1px solid #111827; }
        .meta-row { display: flex; justify-content: space-between; margin-bottom: 3px; font-size: 11px; }
        .meta-row:last-child { margin-bottom: 0; }
        .challan-for-band { background: #fdf7e7; border-bottom: 1px solid #111827; padding: 4px 12px; font-size: 11px; font-weight: 600; color: #111827; }
        .party-box { padding: 8px 12px 10px; border-bottom: 1.5px solid #111827; }
        .party-name { font-size: 13px; font-weight: 800; color: #111827; margin-bottom: 4px; }
        .state-pill { display: inline-block; border: 1px solid #6b7280; border-radius: 4px; padding: 1px 6px; font-size: 10.5px; color: #1f2937; }
        .items-wrap { position: relative; flex: 1; display: flex; flex-direction: column; }
        table.dc-items { width: 100%; border-collapse: collapse; table-layout: fixed; flex: 1; }
        table.dc-items th { border-bottom: 1px solid #111827; border-right: 1px solid #d1d5db; padding: 6px; font-size: 11px; font-weight: 700; text-align: center; background: #fff; }
        table.dc-items th:last-child { border-right: none; }
        table.dc-items td { border-right: 1px solid #d1d5db; padding: 5px 6px; vertical-align: top; font-size: 11px; font-variant-numeric: tabular-nums; word-break: break-word; }
        table.dc-items td:last-child { border-right: none; }
        table.dc-items tr.blank-row td { height: 24px; }
        table.dc-items tfoot td { border-top: 1px solid #111827; border-bottom: 1px solid #111827; background: #fdf7e7; font-weight: 700; padding: 6px; font-size: 11px; font-variant-numeric: tabular-nums; }
        .c { text-align: center; }
        .r { text-align: right; }
        .muted { color: #4b5563; font-size: 10px; }
        .bottom-split { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; }
        .b-left { display: table-cell; width: 60%; vertical-align: top; border-right: 1px solid #111827; }
        .b-right { display: table-cell; width: 40%; vertical-align: top; }
        .words-box { padding: 8px 12px; border-bottom: 1px solid #111827; text-align: center; font-size: 11px; }
        .terms-box { padding: 8px 12px; font-size: 10.5px; }
        .tot-row { display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; border-bottom: 1px solid #111827; font-size: 11px; gap: 8px; }
        .tot-row strong { white-space: nowrap; font-variant-numeric: tabular-nums; }
        .tot-row.grand { font-size: 14px; font-weight: 800; padding: 8px 10px; }
        .sig-box { padding: 8px 12px; text-align: center; min-height: 110px; display: flex; flex-direction: column; justify-content: space-between; font-size: 10.5px; }
        .sig-line { border-top: 1px solid #111827; width: 82%; margin: 0 auto 4px; }
      </style>
    </head><body>
      <div class="sheet">
        <div class="hdr">
          <div class="hdr-name">${esc(bizDisplayName)}</div>
          <div class="hdr-sub">${esc(bizDisplayAddr || bizState || "")}</div>
          <div class="hdr-contact">${business.phone ? `Mobile: ${esc(business.phone)}` : ""}${business.email ? ` &nbsp;|&nbsp; Email: ${esc(business.email)}` : ""}</div>
        </div>
        <div class="title-band">
          <div class="title-text">${esc(dcTitle)}</div>
          <div class="orig-lbl">Original For Recipient</div>
        </div>
        <div class="meta-box">
          <div class="meta-row"><span>${numLabel}</span><strong>${esc(doc.number || "1")}</strong></div>
          <div class="meta-row"><span>${dateLabel}</span><strong style="white-space:nowrap">${formatDate(doc.invoice_date)}</strong></div>
          <div class="meta-row"><span>State</span><strong>${esc(bizState || "-")}</strong></div>
        </div>
        <div class="challan-for-band">Challan For</div>
        <div class="party-box">
          <div class="party-name">${esc(custDisplayName === "-" ? "Cash Sale" : custDisplayName)}</div>
          ${custBillAddr !== "-" ? `<div style="font-size:10.5px;color:#374151;margin-bottom:4px">${esc(custBillAddr)}</div>` : ""}
          <span class="state-pill">State Code : ${esc(billCode || "None")}</span>
        </div>
        <div class="items-wrap">
          <table class="dc-items">
            <thead>
              <tr>
                <th style="width:42px">Sr.<br>No.</th>
                <th>Name of Product</th>
                <th style="width:52px">QTY</th>
                <th style="width:58px">Unit</th>
                <th style="width:74px">Rate</th>
                <th style="width:92px">Taxable Value</th>
                <th style="width:86px">Total</th>
              </tr>
            </thead>
            <tbody>${dcRows}${dcBlanks}</tbody>
            <tfoot>
              <tr>
                <td colspan="2" class="r">Total Quantity</td>
                <td class="c">${fmtNum(totalQty)}</td>
                <td></td><td></td>
                <td class="r">${fmtMoneyPlain(dcTaxable)}</td>
                <td class="r">${fmtMoneyPlain(dcGrand)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div class="bottom-split">
          <div class="b-left">
            <div class="words-box">
              <div style="font-weight:700;margin-bottom:4px">TOTAL AMOUNT IN WORDS :-</div>
              <div style="font-weight:700">${esc(numberToIndianWords(dcGrand))}</div>
            </div>
            ${pdfCfg.show_terms ? `<div class="terms-box"><div style="font-weight:700;margin-bottom:4px">Terms And Conditions</div>${termsLines}</div>` : ""}
          </div>
          <div class="b-right">
            <div class="tot-row"><span>Total Amount Before Tax</span><strong>${fmtMoneyPlain(dcTaxable)}</strong></div>
            <div class="tot-row grand"><span>Total Amount</span><strong>${fmtMoneyPlain(dcGrand)}</strong></div>
            <div class="sig-box">
              <div>
                <div>Certified that the particular given above are true and correct</div>
                <div style="font-weight:700;font-size:12px;margin-top:4px">For, ${esc(bizDisplayName)}</div>
              </div>
              ${pdfCfg.show_signature && doc.include_signature !== 0 ? (sigImg ? `<img src="${esc(sigImg)}" alt="Signature" style="max-height:42px;margin:4px auto">` : `<div style="height:36px"></div>`) : `<div style="height:36px"></div>`}
              <div><div class="sig-line"></div><div>Authorised Signatory</div></div>
            </div>
          </div>
        </div>
      </div>
    </body></html>`;
  }

  const accentBg = isTally ? "#f8fafc" : "#cfe2f3";
  const borderCol = isClean || isMinimal ? "#cbd5e1" : "#111827";
  const colGroupHtml = interState
    ? `<colgroup>
        <col style="width:4%">
        <col style="width:28%">
        <col style="width:9.5%">
        <col style="width:5.5%">
        <col style="width:6%">
        <col style="width:8.5%">
        <col style="width:11.5%">
        <col style="width:6.5%">
        <col style="width:10%">
        <col style="width:10.5%">
      </colgroup>`
    : `<colgroup>
        <col style="width:4%">
        <col style="width:23%">
        <col style="width:9%">
        <col style="width:5%">
        <col style="width:6%">
        <col style="width:8%">
        <col style="width:10%">
        <col style="width:5.5%">
        <col style="width:7.5%">
        <col style="width:5.5%">
        <col style="width:7.5%">
        <col style="width:9%">
      </colgroup>`;

  const sharedCss = `
    ${DEJAVU_FONT_FACE_CSS}
    @page { size: A4 portrait; margin: 8mm; }
    * { box-sizing: border-box; font-family: "NBDejaVuSans", "DejaVu Sans", Arial, sans-serif !important; }
    html, body { background: #fff; margin: 0; padding: 0; width: 100%; font-family: "NBDejaVuSans", "DejaVu Sans", Arial, sans-serif !important; }
    body { color: #0f172a; padding: 14px; font-size: 10.5px; line-height: 1.38; -webkit-print-color-adjust: exact; print-color-adjust: exact; -webkit-font-smoothing: antialiased; }
    .sheet { border: ${isClean || isMinimal ? "1px solid #cbd5e1" : `1.2px solid ${borderCol}`}; width: 100%; min-width: 730px; max-width: 766px; min-height: 1020px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; position: relative; }
    @media print {
      body { padding: 0; }
      .sheet { min-width: 0; max-width: none; min-height: auto; }
      tr { page-break-inside: avoid; break-inside: avoid; }
    }
    .nowrap { white-space: nowrap; }
    .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
    .top-banner { display: grid; grid-template-columns: ${logo && !isClean ? "104px 1fr" : isClean ? (logo ? "84px 1fr auto" : "1fr auto") : "1fr"}; align-items: center; padding: 10px 14px 9px; border-bottom: ${isClean ? "2px solid #1e3a8a" : `1.2px solid ${borderCol}`}; gap: 10px; }
    .logo-wrap { width: 92px; height: 92px; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 88px; height: 88px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { text-align: ${isClean || isDetailed ? "left" : "center"}; min-width: 0; }
    .biz-name { font-size: 17px; font-weight: 700; color: #000; margin-bottom: 3px; letter-spacing: 0.2px; }
    .biz-line { font-size: 10.5px; font-weight: 700; color: #111827; line-height: 1.42; word-break: break-word; }
    .title-strip { position: relative; display: flex; align-items: center; justify-content: center; min-height: 46px; border-bottom: 1.2px solid ${borderCol}; background: ${accentBg}; }
    .title-main { font-size: 15px; font-weight: 700; letter-spacing: 0.6px; padding: 10px 8px; color: #000; text-align: center; }
    .copy-box { position: absolute; right: 0; top: 0; bottom: 0; width: 156px; border-left: 1.2px solid ${borderCol}; background: ${isTally ? "#fff" : "#f4f8fc"}; font-size: 9px; display: flex; flex-direction: column; }
    .copy-row { flex: 1; display: flex; align-items: stretch; border-bottom: 1px solid ${borderCol}; }
    .copy-row:last-child { border-bottom: none; }
    .copy-chk { width: 18px; border-right: 1px solid ${borderCol}; display: inline-flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 700; color: #111827; flex-shrink: 0; }
    .copy-lbl { padding: 1px 6px; display: flex; align-items: center; font-weight: 400; color: #111827; white-space: nowrap; }
    .grid-2 { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; border-bottom: 1.2px solid ${borderCol}; }
    .col-2 { display: table-cell; width: 50%; vertical-align: top; padding: 0; position: relative; }
    .col-2 + .col-2 { border-left: 1.2px solid ${borderCol}; }
    .col-pad { padding: 6px 8px; }
    .kv-row { display: flex; align-items: flex-start; margin-bottom: 3px; line-height: 1.38; font-size: 10.2px; }
    .kv-row:last-child { margin-bottom: 0; }
    .kv-k { width: 104px; flex-shrink: 0; white-space: nowrap; color: #111827; font-weight: 400; }
    .kv-k.narrow { width: 58px; }
    .kv-sep { width: 10px; flex-shrink: 0; text-align: center; font-weight: 400; color: #111827; }
    .kv-v { flex: 1; min-width: 0; font-weight: 400; color: #0f172a; word-break: break-word; overflow-wrap: anywhere; }
    .state-split { display: flex; align-items: stretch; justify-content: space-between; margin: 2px -8px -6px 0; min-height: 28px; }
    .state-main { flex: 1; display: flex; align-items: flex-start; padding-right: 6px; min-width: 0; font-size: 10.2px; }
    .state-code-box { width: 88px; flex-shrink: 0; border-top: 1px solid ${borderCol}; border-left: 1px solid ${borderCol}; padding: 2px 6px; font-size: 9.8px; display: flex; align-items: center; justify-content: space-between; gap: 4px; background: #fff; }
    .state-code-lbl { line-height: 1.1; color: #111827; font-weight: 400; }
    .state-code-val { font-weight: 400; white-space: nowrap; color: #000; }
    .subhead { background: ${accentBg}; font-weight: 700; text-align: ${isClean ? "left" : "center"}; padding: 4px 8px; border-bottom: 1.2px solid ${borderCol}; font-size: 10.5px; color: #000; }
    table.items { width: 100%; table-layout: fixed; border-collapse: collapse; flex: 1; }
    table.items th { background: ${isTally ? "#f8fafc" : accentBg}; border: ${isClean ? "none" : `1px solid ${borderCol}`}; border-bottom: 1.2px solid ${isClean ? "#1e3a8a" : borderCol}; padding: 4px 3px; font-size: 9.5px; font-weight: 700; text-align: center; color: #000; line-height: 1.25; }
    table.items td { border-left: ${isClean ? "none" : `1px solid ${borderCol}`}; border-right: ${isClean ? "none" : `1px solid ${borderCol}`}; ${isClean ? "border-bottom: 1px solid #e2e8f0;" : ""} padding: 4px 4px; vertical-align: top; font-size: 10px; color: #0f172a; }
    table.items td.prod-cell { word-break: break-word; overflow-wrap: anywhere; }
    ${isDetailed || (!isTally && !isClean) ? `table.items tbody td:nth-child(7) { background: ${accentBg}; }` : ""}
    table.items tr.blank-row td { height: 24px; }
    table.items tfoot td { border-top: 1.2px solid ${borderCol}; border-bottom: 1.2px solid ${borderCol}; background: ${isTally ? "#f8fafc" : "#fff"}; font-weight: 700; padding: 5px 4px; font-size: 10px; color: #000; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 9.3px; }
    .bottom-wrap { margin-top: auto; border-top: 1.2px solid ${borderCol}; }
    .mid-split { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; }
    .b-left { display: table-cell; width: 58%; vertical-align: top; border-right: ${isClean ? "none" : `1.2px solid ${borderCol}`}; }
    .b-right { display: table-cell; width: 42%; vertical-align: top; }
    .words-blk { padding: 7px 10px; border-bottom: 1.2px solid ${borderCol}; text-align: center; }
    .bank-blk { padding: 6px 10px; }
    .bank-row { display: flex; justify-content: space-between; align-items: baseline; font-size: 10px; line-height: 1.48; gap: 10px; }
    .bank-k { color: #111827; font-weight: 400; white-space: nowrap; }
    .bank-v { font-weight: 400; color: #000; text-align: right; word-break: break-word; }
    .tot-line { display: flex; align-items: center; justify-content: space-between; padding: 4px 8px; border-bottom: 1px solid ${borderCol}; font-size: 10.2px; }
    .tot-line:last-child { border-bottom: none; }
    .tot-line.hi { background: ${isTally ? "#f8fafc" : accentBg}; font-weight: 700; font-size: 10.3px; color: #000; }
    .tot-line.hi .tot-v { font-weight: 700; }
    .tot-k { flex: 1; color: #0f172a; font-weight: 400; }
    .tot-sep { width: 12px; text-align: center; font-weight: 400; }
    .tot-v { min-width: 82px; text-align: right; font-variant-numeric: tabular-nums; white-space: nowrap; font-weight: 400; }
    .footer-split { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; border-top: 1.2px solid ${borderCol}; }
    .terms-cell { display: table-cell; width: 58%; vertical-align: top; border-right: ${isClean ? "none" : `1.2px solid ${borderCol}`}; padding: 7px 10px; min-height: 108px; }
    .sign-cell { display: table-cell; width: 42%; vertical-align: top; padding: 7px 10px; text-align: center; }
    .sign-inner { min-height: 98px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-tbl { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; }
    .meta-cell { display: table-cell; width: 50%; border: 1px solid ${borderCol}; padding: 4px 6px; font-size: 9.8px; vertical-align: top; word-break: break-word; }
  `;

  let headerBlock = `
    <div class="top-banner">
      ${logo ? `<div class="logo-wrap"><img src="${esc(logo)}" alt="Logo"></div>` : ""}
      <div class="biz-center">
        <div class="biz-name">${esc(bizDisplayName)}</div>
        ${bizDisplayAddr ? `<div class="biz-line">${esc(bizDisplayAddr)},</div>` : ""}
        ${business.phone ? `<div class="biz-line">${esc(business.phone)},</div>` : ""}
        ${business.email ? `<div class="biz-line">${esc(business.email)}</div>` : ""}
        ${business.gstin ? `<div class="biz-line">GSTIN : ${esc(business.gstin)}</div>` : ""}
      </div>
      ${isClean ? `<div style="text-align:right;white-space:nowrap"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${esc(kind.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>` : ""}
    </div>`;

  if (isTally) {
    headerBlock = `
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.2px solid ${borderCol};letter-spacing:0.6px">${esc(kind.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2 col-pad">
          <div class="biz-name" style="font-size:15px">${esc(bizDisplayName)}</div>
          ${bizDisplayAddr ? `<div style="font-size:10px;color:#334155;margin-bottom:2px">${esc(bizDisplayAddr)}</div>` : ""}
          <div style="font-size:10px">${business.phone ? esc(business.phone) : ""}${business.email ? ` · ${esc(business.email)}` : ""}</div>
          ${business.gstin ? `<div style="font-size:10px;margin-top:2px"><strong>GSTIN: ${esc(business.gstin)}</strong> · State Code: ${esc(bizCode)}</div>` : ""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${esc(custDisplayName)}</div>
            <div style="font-size:10px;color:#334155">${esc(custBillAddr)}</div>
            <div style="font-size:10px;margin-top:2px">GSTIN: ${esc(doc.customer_gstin || "-")} · State: ${esc(billState || "-")} (${esc(billCode)})</div>
          </div>
        </div>
        <div class="col-2">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell"><strong>${kind === "Quotation" ? "Quotation No" : "Invoice No"}</strong><br>${esc(doc.number || "-")}</div><div class="meta-cell"><strong>Date</strong><br><span class="nowrap">${formatDate(doc.invoice_date || doc.quotation_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${kind === "Quotation" ? "Valid Until" : "Due Date"}</strong><br><span class="nowrap">${formatDate(doc.valid_until || doc.due_date || doc.invoice_date)}</span></div><div class="meta-cell"><strong>Place of Supply</strong><br>${esc(placeOfSupplyVal || "-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${esc(challanNoVal || "-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${esc(vehicleNoVal || "-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${esc(reverseChargeVal)}</div><div class="meta-cell"><strong>Date of Supply</strong><br><span class="nowrap">${formatDate(supplyDateVal)}</span></div></div>
          </div>
        </div>
      </div>`;
  } else if (isDetailed) {
    headerBlock = `
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.2px solid ${borderCol};background:${accentBg};letter-spacing:0.6px">${esc(kind.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2 col-pad">
          <div style="display:flex;gap:10px;align-items:center">
            ${logo ? `<div class="logo-wrap" style="flex-shrink:0;width:72px;height:72px"><img src="${esc(logo)}" alt="Logo" style="width:68px;height:68px"></div>` : ""}
            <div style="min-width:0;flex:1">
              <div class="biz-name" style="font-size:15px">${esc(bizDisplayName)}</div>
              ${bizDisplayAddr ? `<div style="font-size:10px;color:#334155">${esc(bizDisplayAddr)}</div>` : ""}
              <div style="font-size:10px">${business.phone ? esc(business.phone) : ""}${business.email ? ` · ${esc(business.email)}` : ""}</div>
              ${business.gstin ? `<div style="font-size:10px"><strong>GSTIN: ${esc(business.gstin)}</strong> (Code: ${esc(bizCode)})</div>` : ""}
            </div>
          </div>
        </div>
        <div class="col-2">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>${kind === "Quotation" ? "Quotation No" : "Invoice No."}</strong><br>${esc(doc.number || "-")}</div><div class="meta-cell" style="width:33%"><strong>Date</strong><br><span class="nowrap">${formatDate(doc.invoice_date || doc.quotation_date)}</span></div><div class="meta-cell" style="width:33%"><strong>Due / Valid</strong><br><span class="nowrap">${formatDate(doc.valid_until || doc.due_date || doc.invoice_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Place of Supply</strong><br>${esc(placeOfSupplyVal || "-")}</div><div class="meta-cell" style="width:33%"><strong>Supply Date</strong><br><span class="nowrap">${formatDate(supplyDateVal)}</span></div><div class="meta-cell" style="width:33%"><strong>Rev. Charge</strong><br>${esc(reverseChargeVal)}</div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Challan No</strong><br>${esc(challanNoVal || "-")}</div><div class="meta-cell" style="width:33%"><strong>Vehicle No</strong><br>${esc(vehicleNoVal || "-")}</div><div class="meta-cell" style="width:33%"><strong>State Code</strong><br>${esc(bizCode)}</div></div>
          </div>
        </div>
      </div>`;
  }

  const kvRow = (label, valueHtml, keyClass = "") => `
    <div class="kv-row">
      <span class="kv-k ${keyClass}">${label}</span>
      <span class="kv-sep">:</span>
      <span class="kv-v">${valueHtml}</span>
    </div>`;

  const stateWithBox = (labelWidthClass, stateName, code) => `
    <div class="state-split">
      <div class="state-main">
        <span class="kv-k ${labelWidthClass}">State</span>
        <span class="kv-sep">:</span>
        <span class="kv-v">${esc(stateName || "-")}</span>
      </div>
      <div class="state-code-box">
        <span class="state-code-lbl">State<br>Code</span>
        <span class="state-code-val">: ${esc(code || "-")}</span>
      </div>
    </div>`;

  const cashDiscVal = Number(doc.cash_discount || 0);
  const addChgVal = Number(doc.additional_charges || 0);
  const roundOffVal = Number(doc.round_off || 0);

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(kind)} - ${esc(doc.number || "")}</title>
<style>${sharedCss}</style>
</head>
<body>
  <div class="sheet">
    ${pdfCfg.show_watermark && pdfCfg.watermark ? `<div style="position:absolute;top:44%;left:50%;transform:translate(-50%,-50%) rotate(-28deg);font-size:46px;font-weight:900;color:rgba(15,23,42,0.06);letter-spacing:6px;pointer-events:none;white-space:nowrap">${esc(pdfCfg.watermark)}</div>` : ""}
    ${pdfCfg.show_business_slogan && pdfCfg.business_slogan ? `<div style="text-align:center;font-size:9.5px;color:#475569;padding:4px 8px;border-bottom:1px solid #e2e8f0">▲ ${esc(pdfCfg.business_slogan)}</div>` : ""}
    ${pdfCfg.show_header ? headerBlock : ""}

    ${!isTally && !isClean && !isDetailed ? `
    <div class="title-strip">
      <div class="title-main">${esc(kind.toUpperCase())}</div>
      ${pdfCfg.show_copy_box ? `
      <div class="copy-box">
        <div class="copy-row"><span class="copy-chk">✓</span><span class="copy-lbl">Original for Recipient</span></div>
        <div class="copy-row"><span class="copy-chk"></span><span class="copy-lbl">Duplicate for Transporter</span></div>
        <div class="copy-row"><span class="copy-chk"></span><span class="copy-lbl">Triplicate for Supplier</span></div>
      </div>` : ""}
    </div>

    <div class="grid-2">
      <div class="col-2 col-pad">
        ${kvRow("Reverse Charge", esc(reverseChargeVal))}
        ${kvRow(kind === "Quotation" ? "Quotation No." : "Invoice No.", esc(doc.number || "-"))}
        ${kvRow(kind === "Quotation" ? "Quotation Date" : "Invoice Date", `<span class="nowrap">${formatDate(doc.invoice_date || doc.quotation_date)}</span>`)}
        ${stateWithBox("", bizState, bizCode)}
      </div>
      <div class="col-2 col-pad">
        ${kvRow(kind === "Quotation" ? "Valid Until" : "Challan No.", kind === "Quotation" ? `<span class="nowrap">${formatDate(doc.valid_until)}</span>` : esc(challanNoVal))}
        ${kvRow("Vehicle No.", esc(vehicleNoVal))}
        ${kvRow("Date of Supply", `<span class="nowrap">${formatDate(supplyDateVal)}</span>`)}
        ${kvRow("Place of Supply", esc(placeOfSupplyVal))}
      </div>
    </div>
    ` : ""}

    ${isClean ? `
    <div style="display:table;width:100%;table-layout:fixed;border-bottom:1.5px solid #cbd5e1;padding:6px 0">
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Details of Receiver | Billed to:</div>
        <div style="word-break:break-word"><strong>${esc(custDisplayName)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${esc(custBillAddr)}</div>
        <div style="font-size:10px;margin-top:2px">GSTIN: ${esc(doc.customer_gstin || "-")}</div>
        <div style="font-size:10px;margin-top:2px">State: ${esc(billState || "-")} (${esc(billCode)})</div>
      </div>
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Consignee | Shipped to:</div>
        <div style="word-break:break-word"><strong>${esc(shipName)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${esc(custShipAddr)}</div>
        <div style="font-size:10px;margin-top:2px">State: ${esc(shipState || "-")} (${esc(shipCode)})</div>
      </div>
      <div style="display:table-cell;width:32%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        ${kvRow("Number", esc(doc.number || "-"), "narrow")}
        ${kvRow("Date", `<span class="nowrap">${formatDate(doc.invoice_date || doc.quotation_date)}</span>`, "narrow")}
        ${kvRow("Supply", esc(placeOfSupplyVal || "-"), "narrow")}
      </div>
    </div>
    ` : !isTally ? `
    <div class="grid-2">
      <div class="col-2">
        <div class="subhead">Details of Receiver | ${kind === "Quotation" ? "Quotation To:" : "Billed to:"}</div>
        <div class="col-pad">
          ${kvRow("Name", esc(custDisplayName), "narrow")}
          ${kvRow("Address", esc(custBillAddr), "narrow")}
          ${kvRow("GSTIN", esc(doc.customer_gstin || "-"), "narrow")}
          ${stateWithBox("narrow", billState, billCode)}
        </div>
      </div>
      <div class="col-2">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div class="col-pad">
          ${kvRow("Name", esc(shipName), "narrow")}
          ${kvRow("Address", esc(custShipAddr), "narrow")}
          ${kvRow("GSTIN", esc(shipGstin || "-"), "narrow")}
          ${stateWithBox("narrow", shipState, shipCode)}
        </div>
      </div>
    </div>
    ` : ""}

    <table class="items">
      ${colGroupHtml}
      <thead>
        <tr>
          <th rowspan="2">Sr.<br>No.</th>
          <th rowspan="2">Name of product</th>
          <th rowspan="2">HSN/SAC</th>
          <th rowspan="2">QTY</th>
          <th rowspan="2">Unit</th>
          <th rowspan="2">Rate</th>
          <th rowspan="2">Taxable<br>Value</th>
          ${interState ? `<th colspan="2">IGST</th>` : `<th colspan="2">CGST</th><th colspan="2">SGST</th>`}
          <th rowspan="2">Total</th>
        </tr>
        <tr>
          ${interState ? `<th>Rate</th><th>Amount</th>` : `<th>Rate</th><th>Amount</th><th>Rate</th><th>Amount</th>`}
        </tr>
      </thead>
      <tbody>${itemRowsHtml}</tbody>
      <tfoot>
        <tr>
          <td colspan="3" class="c">Total Quantity</td>
          <td class="r num">${fmtNum(totalQty)}</td>
          <td colspan="2"></td>
          <td class="r num">${rupee(doc.taxable_total)}</td>
          ${interState ? `
            <td></td><td class="r num">${rupee(doc.igst_total)}</td>
          ` : `
            <td></td><td class="r num">${rupee(doc.cgst_total)}</td>
            <td></td><td class="r num">${rupee(doc.sgst_total)}</td>
          `}
          <td class="r num">${rupee(doc.grand_total)}</td>
        </tr>
      </tfoot>
    </table>

    ${isTally ? `
    <table class="items" style="margin-top:4px;border-top:1.2px solid ${borderCol};flex:0">
      <thead>
        <tr>
          <th>HSN/SAC</th><th>QTY</th><th>Taxable Value</th><th>CGST + SGST / IGST</th><th>Total Tax</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td class="c">${esc(items[0]?.hsn_sac || "-")}</td>
          <td class="r num">${fmtNum(totalQty)}</td>
          <td class="r num">${rupee(doc.taxable_total)}</td>
          <td class="r num">${interState ? `IGST ${rupee(doc.igst_total)}` : `CGST ${rupee(doc.cgst_total)} + SGST ${rupee(doc.sgst_total)}`}</td>
          <td class="r num"><strong>${rupee(totalTax)}</strong></td>
        </tr>
      </tbody>
    </table>
    ` : ""}

    <div class="bottom-wrap">
      <div class="mid-split">
        <div class="b-left">
          <div class="words-blk">
            <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
            <div style="font-size:11px;font-weight:500">${esc(numberToIndianWords(doc.grand_total))}</div>
          </div>
          ${pdfCfg.show_bank_upi ? `
          <div class="bank-blk">
            <div style="font-weight:800;text-align:center;margin-bottom:4px">Bank Details</div>
            <div class="bank-row"><span class="bank-k">Account Holder Name :</span><span class="bank-v">${esc(bank.holder)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank Account Number :</span><span class="bank-v">${esc(bank.acc)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank IFSC Code :</span><span class="bank-v">${esc(bank.ifsc)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank Name :</span><span class="bank-v">${esc(bank.bank)}</span></div>
            <div class="bank-row"><span class="bank-k">Bank Branch Name :</span><span class="bank-v">${esc(bank.branch)}</span></div>
            ${business.upi_id ? `<div class="bank-row"><span class="bank-k">UPI ID :</span><span class="bank-v">${esc(business.upi_id)}</span></div>` : ""}
          </div>` : ""}
        </div>

        <div class="b-right">
          <div class="tot-line hi"><span class="tot-k">Total Amount Before Tax</span><span class="tot-sep">:</span><span class="tot-v">${rupee(doc.taxable_total)}</span></div>
          ${interState ? `
            <div class="tot-line"><span class="tot-k">Add : IGST</span><span class="tot-sep">:</span><span class="tot-v">${rupee(doc.igst_total)}</span></div>
          ` : `
            <div class="tot-line"><span class="tot-k">Add : CGST</span><span class="tot-sep">:</span><span class="tot-v">${rupee(doc.cgst_total)}</span></div>
            <div class="tot-line"><span class="tot-k">Add : SGST</span><span class="tot-sep">:</span><span class="tot-v">${rupee(doc.sgst_total)}</span></div>
          `}
          ${cashDiscVal ? `<div class="tot-line"><span class="tot-k">Less : Cash Discount</span><span class="tot-sep">:</span><span class="tot-v">-${rupee(cashDiscVal)}</span></div>` : ""}
          ${addChgVal ? `<div class="tot-line"><span class="tot-k">Add : Other Charges</span><span class="tot-sep">:</span><span class="tot-v">${rupee(addChgVal)}</span></div>` : ""}
          <div class="tot-line hi"><span class="tot-k">Tax Amount : GST</span><span class="tot-sep">:</span><span class="tot-v">${rupee(totalTax)}</span></div>
          ${roundOffVal ? `<div class="tot-line"><span class="tot-k">Round Off Value</span><span class="tot-sep">:</span><span class="tot-v">${rupee(roundOffVal)}</span></div>` : ""}
          <div class="tot-line hi"><span class="tot-k">Amount With Tax</span><span class="tot-sep">:</span><span class="tot-v">${rupee(doc.grand_total)}</span></div>
        </div>
      </div>

      <div class="footer-split">
        <div class="terms-cell">
          ${pdfCfg.show_terms ? `
            <div style="font-weight:800;margin-bottom:4px">Terms And Conditions</div>
            <div style="font-size:10px;color:#111827;line-height:1.45">${termsLines}</div>
            ${doc.notes ? `<div style="margin-top:4px;font-size:10px"><strong>Note:</strong> ${esc(doc.notes)}</div>` : ""}
          ` : ""}
        </div>
        <div class="sign-cell">
          ${pdfCfg.show_signature ? `
          <div class="sign-inner">
            <div style="font-size:10px;font-weight:700">Certified that the particular given above are true and correct<br><span style="font-size:11.5px;font-weight:800">For, ${esc(bizDisplayName)}</span></div>
            <div>${sigImg ? `<img src="${esc(sigImg)}" alt="Sign" style="max-height:46px;object-fit:contain">` : `<div style="height:36px"></div>`}</div>
            <div style="font-size:10px">Authorised Signatory${pdfCfg.receiver_signature ? " &nbsp; | &nbsp; Receiver Signature" : ""}</div>
          </div>` : ""}
        </div>
      </div>
    </div>
    ${pdfCfg.show_bottom_slogan && pdfCfg.bottom_slogan ? `<div style="text-align:center;font-size:9.5px;color:#475569;padding:5px 8px;border-top:1px solid #cbd5e1">${esc(pdfCfg.bottom_slogan)} &middot; Document Made From Nest Books</div>` : ""}
  </div>
</body>
</html>`;
}
