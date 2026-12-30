import { resolveServerAsset } from "../core/api.js";
import { esc, rupee, formatDate } from "../core/utils.js";

const STATE_CODES = {
  "Jammu and Kashmir": "01", "Himachal Pradesh": "02", "Punjab": "03", "Chandigarh": "04",
  "Uttarakhand": "05", "Haryana": "06", "Delhi": "07", "Rajasthan": "08",
  "Uttar Pradesh": "09", "Bihar": "10", "Sikkim": "11", "Arunachal Pradesh": "12",
  "Nagaland": "13", "Manipur": "14", "Mizoram": "15", "Tripura": "16",
  "Meghalaya": "17", "Assam": "18", "West Bengal": "19", "Jharkhand": "20",
  "Odisha": "21", "Chhattisgarh": "22", "Madhya Pradesh": "23", "Gujarat": "24",
  "Maharashtra": "27", "Karnataka": "29", "Goa": "30", "Kerala": "32",
  "Tamil Nadu": "33", "Puducherry": "34", "Telangana": "36", "Andhra Pradesh": "37"
};

function getStateCode(stateName = "", gstin = "") {
  if (gstin && /^\d{2}/.test(gstin)) return gstin.slice(0, 2);
  const clean = String(stateName || "").replace(/\s*\(New\)$/i, "").trim();
  return STATE_CODES[clean] || STATE_CODES[Object.keys(STATE_CODES).find(k => k.toLowerCase() === clean.toLowerCase())] || "-";
}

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

function fmtPct(v) {
  const n = Number(v || 0);
  return Number.isInteger(n) ? `${n}%` : `${Number(n.toFixed(2))}%`;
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
    .replace(/^,\s*|,\s*$/g, "")
    .trim();
}

function parseBankLines(raw = "", businessName = "") {
  if (!raw) return { holder: businessName || "-", acc: "-", ifsc: "-", bank: "-", branch: "-" };
  if (typeof raw === "object") {
    return {
      holder: raw.holder || businessName || "-",
      acc: raw.account_no || raw.acc || "-",
      ifsc: raw.ifsc || "-",
      bank: raw.bank_name || raw.bank || "-",
      branch: raw.branch || "-"
    };
  }
  const str = String(raw);
  const accM = str.match(/(?:A\/C|Account(?:\s*No\.?)?|Acc)[:\s-]*([A-Z0-9]+)/i);
  const ifscM = str.match(/IFSC[:\s-]*([A-Z0-9]{11})/i);
  const bankM = str.match(/Bank(?:\s*Name)?[:\s-]*([^\n,|]+)/i);
  const brM = str.match(/Branch[:\s-]*([^\n,|]+)/i);
  const holM = str.match(/Holder(?:\s*Name)?[:\s-]*([^\n,|]+)/i);
  return {
    holder: holM ? holM[1].trim() : (businessName || "-"),
    acc: accM ? accM[1].trim() : str.trim(),
    ifsc: ifscM ? ifscM[1].trim() : "-",
    bank: bankM ? bankM[1].trim() : "-",
    branch: brM ? brM[1].trim() : "-"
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
  show_business_slogan: true,
  business_slogan: "Thank you for doing business with us",
  show_bottom_slogan: true,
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

export function resetInvoicePdfSettings() {
  try { localStorage.removeItem("nb_invoice_settings"); } catch {}
  return { ...DEFAULT_INVOICE_PDF_SETTINGS };
}

export function buildDocumentHtml(doc, business = {}, kind = "Tax Invoice", templateOverride = "") {
  const pdfCfg = getInvoicePdfSettings();
  let tpl = templateOverride;
  if (!tpl) {
    try {
      if (kind === "Credit Note" || kind === "Sales Return") {
        tpl = localStorage.getItem("nb_cn_template") || "Classic";
      } else if (kind === "Purchase Invoice" || kind === "Bill Of Supply") {
        tpl = localStorage.getItem("nb_pur_template") || "Classic";
      } else {
        const tplStorageKey = kind === "Quotation"
          ? "nb_quotation_template"
          : (kind === "Debit Note" || kind === "Purchase Return")
            ? "nb_dn_template"
            : (kind === "Delivery Challan" || kind === "Inward Delivery Challan")
              ? "nb_dc_template"
              : "nb_invoice_template";
        tpl = localStorage.getItem(tplStorageKey) || localStorage.getItem("nb_invoice_template") || "Classic";
      }
    } catch { tpl = "Classic"; }
  }
  const tplKey = String(tpl || "Classic").toLowerCase();
  const logo = resolveServerAsset(business.logo_url);
  const sigImg = resolveServerAsset(doc.signature_url || "");
  const items = doc.items || [];
  const interState = Number(doc.igst_total || 0) > 0;
  const totalQty = items.reduce((s, it) => s + Number(it.quantity || 0), 0);
  const totalTax = Number(doc.cgst_total || 0) + Number(doc.sgst_total || 0) + Number(doc.igst_total || 0);
  const extra = typeof doc.extra_details === "object" && doc.extra_details ? doc.extra_details : {};
  const bank = parseBankLines(extra.bank || business.bank_details, business.name);
  const bizState = business.state || "";
  const custState = doc.place_of_supply || doc.customer_state || bizState;
  const bizCode = getStateCode(bizState, business.gstin);
  const custCode = getStateCode(custState, doc.customer_gstin);
  const bizDisplayName = cleanPartyName(business.name || "Nest Books Business");
  const bizDisplayAddr = cleanAddressText(business.address || "");
  const custDisplayName = cleanPartyName(doc.customer_name || "-");
  const custBillAddr = cleanAddressText(doc.billing_address || doc.customer_address || "") || "-";
  const custShipAddr = cleanAddressText(doc.shipping_address || doc.billing_address || doc.customer_address || "") || "-";
  const termsText = doc.terms_conditions || business.terms_conditions || "1. This is an electronically generated document.\n2. All disputes are subject to seller city jurisdiction.";
  const termsLines = String(termsText).split(/\r?\n/).filter(Boolean).map(t => `<div>${esc(t)}</div>`).join("");
  const minRows = Math.max(0, 7 - items.length);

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
        <td class="prod-cell"><strong>${esc(it.product_name || it.description || "Item")}</strong>${it.description && it.product_name ? `<br><span class="muted">${esc(it.description)}</span>` : ""}</td>
        <td class="c">${esc(it.hsn_sac || "-")}</td>
        <td class="r num">${fmtNum(qty)}</td>
        <td class="c">${esc(it.unit || "PCS")}</td>
        <td class="r num">${fmtNum(rate)}</td>
        <td class="r num">${rupee(taxable)}</td>
        ${interState ? `
          <td class="c num">${fmtPct(gstPct)}</td>
          <td class="r num">${rupee(igstAmt)}</td>
        ` : `
          <td class="c num">${fmtPct(gstPct / 2)}</td>
          <td class="r num">${rupee(cgstAmt)}</td>
          <td class="c num">${fmtPct(gstPct / 2)}</td>
          <td class="r num">${rupee(sgstAmt)}</td>
        `}
        <td class="r num"><strong>${rupee(lineTotal)}</strong></td>
      </tr>`;
  }).join("") + Array.from({ length: minRows }).map(() => `
    <tr class="blank-row">
      <td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td>
      ${interState ? `<td></td><td></td>` : `<td></td><td></td><td></td><td></td>`}
      <td></td>
    </tr>`).join("");

  const isTally = tplKey === "tally";
  const isClean = tplKey === "clean";
  const isDetailed = tplKey === "detailed" || tplKey === "modern";
  const isMinimal = tplKey === "minimal";
  const isChallanKind = kind === "Delivery Challan" || kind === "Inward Delivery Challan";

  if (isChallanKind && !isTally && !isClean && !isDetailed && !isMinimal) {
    const fmtAmt = (v) => new Intl.NumberFormat("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Number(v || 0));
    const dcRows = items.map((it, idx) => {
      const qty = Number(it.quantity || 0);
      const rate = Number(it.rate || 0);
      const taxable = Number(it.taxable_amount ?? (qty * rate));
      const lineTotal = Number(it.total ?? taxable);
      return `
        <tr>
          <td class="c">${idx + 1}</td>
          <td><strong>${esc(it.product_name || it.description || "Item")}</strong>${it.description && it.product_name ? `<br><span class="muted">${esc(it.description)}</span>` : ""}</td>
          <td class="c">${fmtNum(qty)}</td>
          <td class="c">${esc(it.unit || "")}</td>
          <td class="r">${fmtAmt(rate)}</td>
          <td class="r">${fmtAmt(taxable)}</td>
          <td class="r"><strong>${fmtAmt(lineTotal)}</strong></td>
        </tr>`;
    }).join("");
    const dcBlankCount = Math.max(0, 14 - items.length);
    const dcBlanks = Array.from({ length: dcBlankCount }).map(() => `
      <tr class="blank-row"><td>&nbsp;</td><td></td><td></td><td></td><td></td><td></td><td></td></tr>`).join("");
    const topSlogan = pdfCfg.show_business_slogan ? (pdfCfg.business_slogan || "Thank you for doing business with us") : "";
    const bottomSlogan = pdfCfg.show_bottom_slogan ? (pdfCfg.bottom_slogan || "Thank you for your business") : "";
    const dcTitle = kind.toUpperCase();
    const numLabel = kind === "Inward Delivery Challan" ? "Inward Delivery Challan Number" : "Delivery Challan Number";
    const dateLabel = kind === "Inward Delivery Challan" ? "Inward Delivery Challan Date" : "Delivery Challan Date";
    const dcTerms = doc.terms_conditions || business.terms_conditions || "1. This is an electronically generated document. 2. All disputes are subject to buyer city jurisdiction.";
    const dcTermsLines = String(dcTerms).split(/\r?\n/).filter(Boolean).map(t => `<div>${esc(t)}</div>`).join("");
    const dcTaxable = Number(doc.taxable_total ?? doc.grand_total ?? 0);
    const dcGrand = Number(doc.grand_total ?? dcTaxable);
    return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
      <title>${esc(kind)} - ${esc(doc.number || "")}</title>
      <style>
        @page { size: A4 portrait; margin: 8mm; }
        * { box-sizing: border-box; }
        html, body { background: #fff; margin: 0; padding: 0; width: 100%; }
        body { font-family: Arial, Helvetica, sans-serif; color: #111827; padding: 14px 16px; font-size: 11px; line-height: 1.38; }
        .slogan-top { text-align: center; font-size: 10px; font-style: italic; color: #374151; margin-bottom: 6px; }
        .sheet { border: 1.5px solid #111827; width: 100%; max-width: 762px; min-width: 720px; min-height: 980px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; }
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
        .wm-layer { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; pointer-events: none; overflow: hidden; }
        .wm-text { transform: rotate(-38deg); font-size: 30px; font-weight: 700; color: rgba(107, 114, 128, 0.25); letter-spacing: 1px; user-select: none; }
        table.dc-items { width: 100%; border-collapse: collapse; table-layout: fixed; position: relative; z-index: 1; flex: 1; }
        table.dc-items th { border-bottom: 1px solid #111827; border-right: 1px solid #d1d5db; padding: 6px 6px; font-size: 11px; font-weight: 700; text-align: center; background: #fff; }
        table.dc-items th:last-child { border-right: none; }
        table.dc-items td { border-right: 1px solid #d1d5db; padding: 5px 6px; vertical-align: top; font-size: 11px; font-variant-numeric: tabular-nums; word-break: break-word; }
        table.dc-items td:last-child { border-right: none; }
        table.dc-items tr.blank-row td { height: 22px; }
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
        .footer-note { text-align: center; font-size: 10px; font-style: italic; color: #374151; margin-top: 8px; }
        .made-pill { margin: 8px auto 0; display: table; background: #f3f4f6; border-radius: 8px; padding: 5px 12px; font-size: 10px; color: #374151; }
      </style>
    </head><body>
      ${topSlogan ? `<div class="slogan-top">${esc(topSlogan)}</div>` : ""}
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
          <span class="state-pill">State Code : ${esc(custCode || "None")}</span>
        </div>
        <div class="items-wrap">
          <div class="wm-layer"><div class="wm-text">${esc(bizDisplayName)}</div></div>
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
            <tbody>
              ${dcRows}
              ${dcBlanks}
            </tbody>
            <tfoot>
              <tr>
                <td colspan="2" class="r">Total Quantity</td>
                <td class="c">${fmtNum(totalQty)}</td>
                <td></td>
                <td></td>
                <td class="r">${dcTaxable.toFixed(2)}</td>
                <td class="r">${fmtAmt(dcGrand)}</td>
              </tr>
            </tfoot>
          </table>
        </div>
        <div class="bottom-split">
          <div class="b-left">
            <div class="words-box">
              <div style="font-weight:700;margin-bottom:4px">TOTAL AMOUNT IN WORDS :-</div>
              <div style="font-weight:700">${esc(numberToWords(dcGrand))} /-</div>
            </div>
            ${pdfCfg.show_terms ? `
              <div class="terms-box">
                <div style="font-weight:700;margin-bottom:4px">Terms And Conditions</div>
                ${dcTermsLines}
              </div>
            ` : ""}
          </div>
          <div class="b-right">
            <div class="tot-row"><span>Total Amount Before Tax</span><strong>${fmtAmt(dcTaxable)}</strong></div>
            <div class="tot-row grand"><span>Total Amount</span><strong>${fmtAmt(dcGrand)}</strong></div>
            <div class="sig-box">
              <div>
                <div>Certified that the particular given above are true and correct</div>
                <div style="font-weight:700;font-size:12px;margin-top:4px">For, ${esc(bizDisplayName)}</div>
              </div>
              ${pdfCfg.show_signature && doc.include_signature !== 0 ? (sigImg ? `<img src="${esc(sigImg)}" alt="Signature" style="max-height:42px;margin:4px auto">` : `<div style="height:36px"></div>`) : `<div style="height:36px"></div>`}
              <div>
                <div class="sig-line"></div>
                <div>Authorised Signatory</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      ${bottomSlogan ? `<div class="footer-note">${esc(bottomSlogan)}</div>` : ""}
      <div class="made-pill">Document Made From &nbsp;<strong>Nest Books</strong></div>
    </body></html>`;
  }
  const accentBg = isTally ? "#f8fafc" : "#dbeafe";
  const borderCol = isClean || isMinimal ? "#cbd5e1" : "#1e293b";
  const colGroupHtml = interState
    ? `<colgroup>
        <col style="width:4%">
        <col style="width:28%">
        <col style="width:9%">
        <col style="width:5.5%">
        <col style="width:5.5%">
        <col style="width:9%">
        <col style="width:11.5%">
        <col style="width:6%">
        <col style="width:10.5%">
        <col style="width:11%">
      </colgroup>`
    : `<colgroup>
        <col style="width:4%">
        <col style="width:23.5%">
        <col style="width:8.5%">
        <col style="width:5%">
        <col style="width:5%">
        <col style="width:8.5%">
        <col style="width:10%">
        <col style="width:5%">
        <col style="width:8%">
        <col style="width:5%">
        <col style="width:8%">
        <col style="width:9.5%">
      </colgroup>`;

  const sharedCss = `
    @page { size: A4 portrait; margin: 8mm; }
    * { box-sizing: border-box; }
    html, body { background: #fff; margin: 0; padding: 0; width: 100%; }
    body { font-family: Arial, Helvetica, sans-serif; color: #0f172a; padding: 14px; font-size: 10.5px; line-height: 1.38; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
    .sheet { border: ${isClean || isMinimal ? "1px solid #e2e8f0" : `1.5px solid ${borderCol}`}; width: 100%; min-width: 730px; max-width: 766px; min-height: 1020px; margin: 0 auto; display: flex; flex-direction: column; background: #fff; position: relative; }
    @media print {
      body { padding: 0; }
      .sheet { min-width: 0; max-width: none; min-height: auto; }
      tr { page-break-inside: avoid; break-inside: avoid; }
    }
    .nowrap { white-space: nowrap; }
    .num { font-variant-numeric: tabular-nums; white-space: nowrap; }
    .top-banner { display: grid; grid-template-columns: ${logo && !isClean ? "74px 1fr 74px" : isClean ? (logo ? "74px 1fr auto" : "1fr auto") : "1fr"}; align-items: center; padding: 11px 14px; border-bottom: ${isClean ? "2px solid #1e3a8a" : `1.5px solid ${borderCol}`}; gap: 12px; }
    .logo-wrap { width: 70px; height: 70px; display: flex; align-items: center; justify-content: center; }
    .logo-wrap img { width: 68px; height: 68px; border-radius: 50%; object-fit: cover; border: 1px solid #cbd5e1; }
    .biz-center { text-align: ${isClean || isDetailed ? "left" : "center"}; min-width: 0; }
    .biz-name { font-size: 18px; font-weight: 800; color: #0f172a; margin-bottom: 3px; letter-spacing: 0.2px; }
    .biz-addr { font-size: 10.5px; color: #334155; max-width: 540px; margin: ${isClean || isDetailed ? "0 0 4px" : "0 auto 4px"}; word-break: break-word; }
    .biz-contact { display: flex; flex-wrap: wrap; justify-content: ${isClean || isDetailed ? "flex-start" : "center"}; gap: 3px 12px; font-size: 10.2px; color: #1e293b; }
    .title-strip { display: grid; grid-template-columns: ${pdfCfg.show_copy_box ? "184px 1fr 184px" : "1fr"}; align-items: stretch; border-bottom: 1.5px solid ${borderCol}; background: ${accentBg}; }
    .title-main { display: flex; align-items: center; justify-content: center; text-align: center; font-size: 15px; font-weight: 800; letter-spacing: 0.7px; padding: 6px 8px; color: #0f172a; }
    .copy-box { width: 184px; border-left: 1px solid ${borderCol}; background: ${isTally ? "#fff" : "#eff6ff"}; font-size: 9.5px; display: flex; flex-direction: column; justify-content: center; }
    .copy-row { display: flex; align-items: center; border-bottom: 1px solid #cbd5e1; padding: 3px 7px; gap: 6px; }
    .copy-row:last-child { border-bottom: none; }
    .copy-chk { width: 12px; height: 12px; border: 1px solid #475569; border-radius: 2px; display: inline-flex; align-items: center; justify-content: center; font-size: 9px; font-weight: 800; background: #fff; flex-shrink: 0; line-height: 1; }
    .copy-chk.on { background: #1e293b; color: #fff; border-color: #1e293b; }
    .copy-lbl { font-weight: 600; color: #1e293b; white-space: nowrap; }
    .grid-2 { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; border-bottom: 1.5px solid ${borderCol}; }
    .col-2 { display: table-cell; width: 50%; vertical-align: top; padding: 7px 10px; }
    .col-2 + .col-2 { border-left: 1.5px solid ${borderCol}; }
    .kv-row { display: flex; align-items: flex-start; margin-bottom: 3px; line-height: 1.38; }
    .kv-row:last-child { margin-bottom: 0; }
    .kv-k { width: 96px; flex-shrink: 0; white-space: nowrap; color: #334155; font-weight: 500; }
    .kv-k.narrow { width: 58px; }
    .kv-k.bank { width: 124px; }
    .kv-sep { width: 10px; flex-shrink: 0; text-align: center; font-weight: 600; color: #334155; }
    .kv-v { flex: 1; min-width: 0; font-weight: 600; color: #0f172a; word-break: break-word; overflow-wrap: anywhere; }
    .state-row { display: flex; justify-content: space-between; align-items: baseline; flex-wrap: wrap; gap: 2px 10px; }
    .subhead { background: ${accentBg}; font-weight: 800; text-align: ${isClean ? "left" : "center"}; padding: 5px 8px; border-bottom: 1px solid ${borderCol}; font-size: 10.5px; color: #0f172a; }
    .dispatch-bar { padding: 5px 10px; border-bottom: 1.5px solid ${borderCol}; font-size: 10px; background: #f8fafc; line-height: 1.4; color: #1e293b; word-break: break-word; }
    table.items { width: 100%; table-layout: fixed; border-collapse: collapse; }
    table.items th { background: ${isTally ? "#f8fafc" : "#dbeafe"}; border: ${isClean ? "none" : `1px solid ${borderCol}`}; border-bottom: 1.5px solid ${isClean ? "#1e3a8a" : borderCol}; padding: 5px 4px; font-size: 9.5px; font-weight: 800; text-align: center; color: #0f172a; line-height: 1.25; }
    table.items td { border-left: ${isClean ? "none" : `1px solid ${borderCol}`}; border-right: ${isClean ? "none" : `1px solid ${borderCol}`}; ${isClean ? "border-bottom: 1px solid #e2e8f0;" : ""} padding: 4px 4px; vertical-align: top; font-size: 9.8px; color: #0f172a; }
    table.items td.prod-cell { word-break: break-word; overflow-wrap: anywhere; }
    ${isDetailed || (!isTally && !isClean) ? `table.items td:nth-child(7), table.items th:nth-child(7) { background: #eff6ff; }` : ""}
    table.items tr.blank-row td { height: 21px; }
    table.items tfoot td { border-top: 1.5px solid ${borderCol}; border-bottom: 1.5px solid ${borderCol}; background: ${isTally || isClean ? "#f8fafc" : "#dbeafe"}; font-weight: 800; padding: 5px 4px; font-size: 9.8px; }
    .c { text-align: center; }
    .r { text-align: right; }
    .muted { color: #475569; font-size: 9.5px; }
    .bottom-grid { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; margin-top: auto; border-top: 1.5px solid ${borderCol}; }
    .b-left { display: table-cell; width: 57%; vertical-align: top; border-right: ${isClean ? "none" : `1.5px solid ${borderCol}`}; }
    .b-right { display: table-cell; width: 43%; vertical-align: top; }
    .b-block { padding: 7px 10px; border-bottom: 1px solid ${borderCol}; }
    .b-block:last-child { border-bottom: none; }
    .tot-line { display: flex; justify-content: space-between; align-items: center; padding: 4px 10px; border-bottom: 1px solid #cbd5e1; gap: 8px; font-size: 10.2px; }
    .tot-line span:last-child { white-space: nowrap; font-variant-numeric: tabular-nums; font-weight: 600; }
    .tot-line.hi { background: ${isTally ? "#f8fafc" : "#dbeafe"}; font-weight: 800; font-size: 11px; border-top: 1px solid ${borderCol}; border-bottom: 1.5px solid ${borderCol}; }
    .sign-box { padding: 8px 10px; text-align: center; min-height: 92px; display: flex; flex-direction: column; justify-content: space-between; }
    .meta-tbl { display: table; width: 100%; table-layout: fixed; border-collapse: collapse; }
    .meta-cell { display: table-cell; width: 50%; border: 1px solid ${borderCol}; padding: 4px 6px; font-size: 9.8px; vertical-align: top; word-break: break-word; }
  `;

  let headerBlock = `
    <div class="top-banner">
      ${logo ? `<div class="logo-wrap"><img src="${esc(logo)}" alt="Logo"></div>` : ""}
      <div class="biz-center">
        <div class="biz-name">${esc(bizDisplayName)}</div>
        ${bizDisplayAddr ? `<div class="biz-addr">${esc(bizDisplayAddr)}</div>` : ""}
        <div class="biz-contact">
          ${business.phone ? `<span><strong>Mobile:</strong> ${esc(business.phone)}</span>` : ""}
          ${business.email ? `<span><strong>Email:</strong> ${esc(business.email)}</span>` : ""}
          ${business.gstin ? `<span><strong>GSTIN:</strong> ${esc(business.gstin)}</span>` : ""}
        </div>
      </div>
      ${logo && !isClean ? `<div></div>` : ""}
      ${isClean ? `<div style="text-align:right;white-space:nowrap"><div style="font-size:17px;font-weight:800;color:#1e3a8a">${esc(kind.toUpperCase())}</div><div class="muted">Original For Recipient</div></div>` : ""}
    </div>`;

  if (isTally) {
    headerBlock = `
      <div style="text-align:center;font-size:15px;font-weight:800;padding:6px;border-bottom:1.5px solid #1e293b;letter-spacing:0.6px">${esc(kind.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2">
          <div class="biz-name" style="font-size:15px">${esc(bizDisplayName)}</div>
          ${bizDisplayAddr ? `<div style="font-size:10px;color:#334155;margin-bottom:2px">${esc(bizDisplayAddr)}</div>` : ""}
          <div style="font-size:10px">${business.phone ? `Mobile: ${esc(business.phone)}` : ""}${business.email ? ` · ${esc(business.email)}` : ""}</div>
          ${business.gstin ? `<div style="font-size:10px;margin-top:2px"><strong>GSTIN: ${esc(business.gstin)}</strong> · State Code: ${esc(bizCode)}</div>` : ""}
          <div style="margin-top:8px;padding-top:6px;border-top:1px solid #cbd5e1">
            <div style="font-weight:800;margin-bottom:2px">Buyer (Billed To): ${esc(custDisplayName)}</div>
            <div style="font-size:10px;color:#334155">${esc(custBillAddr)}</div>
            <div style="font-size:10px;margin-top:2px">GSTIN: ${esc(doc.customer_gstin || "-")} · State: ${esc(custState || "-")} (${esc(custCode)})</div>
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell"><strong>${kind === "Quotation" ? "Quotation No" : "Invoice No"}</strong><br>${esc(doc.number || "-")}</div><div class="meta-cell"><strong>Date</strong><br><span class="nowrap">${formatDate(doc.invoice_date || doc.quotation_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>${kind === "Quotation" ? "Valid Until" : "Due Date"}</strong><br><span class="nowrap">${formatDate(doc.valid_until || doc.due_date || doc.invoice_date)}</span></div><div class="meta-cell"><strong>Place of Supply</strong><br>${esc(custState || "-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Challan No</strong><br>${esc(extra.challan_no || "-")}</div><div class="meta-cell"><strong>Vehicle No</strong><br>${esc(extra.vehicle_no || "-")}</div></div>
            <div style="display:table-row"><div class="meta-cell"><strong>Reverse Charge</strong><br>${esc(extra.reverse_charge || "No")}</div><div class="meta-cell"><strong>Date of Supply</strong><br><span class="nowrap">${formatDate(extra.supply_date || doc.invoice_date || doc.quotation_date)}</span></div></div>
          </div>
        </div>
      </div>`;
  } else if (isDetailed) {
    headerBlock = `
      <div style="text-align:center;font-size:15px;font-weight:800;padding:5px;border-bottom:1.5px solid #1e293b;background:#eff6ff;letter-spacing:0.6px">${esc(kind.toUpperCase())}</div>
      <div class="grid-2">
        <div class="col-2">
          <div style="display:flex;gap:10px;align-items:center">
            ${logo ? `<div class="logo-wrap" style="flex-shrink:0"><img src="${esc(logo)}" alt="Logo"></div>` : ""}
            <div style="min-width:0;flex:1">
              <div class="biz-name" style="font-size:15px">${esc(bizDisplayName)}</div>
              ${bizDisplayAddr ? `<div style="font-size:10px;color:#334155">${esc(bizDisplayAddr)}</div>` : ""}
              <div style="font-size:10px">${business.phone ? `Mobile: ${esc(business.phone)}` : ""}${business.email ? ` · ${esc(business.email)}` : ""}</div>
              ${business.gstin ? `<div style="font-size:10px"><strong>GSTIN: ${esc(business.gstin)}</strong> (Code: ${esc(bizCode)})</div>` : ""}
            </div>
          </div>
        </div>
        <div class="col-2" style="padding:0">
          <div class="meta-tbl">
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>${kind === "Quotation" ? "Quotation No" : "Invoice No."}</strong><br>${esc(doc.number || "-")}</div><div class="meta-cell" style="width:33%"><strong>Date</strong><br><span class="nowrap">${formatDate(doc.invoice_date || doc.quotation_date)}</span></div><div class="meta-cell" style="width:33%"><strong>Due / Valid</strong><br><span class="nowrap">${formatDate(doc.valid_until || doc.due_date || doc.invoice_date)}</span></div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Place of Supply</strong><br>${esc(custState || "-")}</div><div class="meta-cell" style="width:33%"><strong>Supply Date</strong><br><span class="nowrap">${formatDate(extra.supply_date || doc.invoice_date)}</span></div><div class="meta-cell" style="width:33%"><strong>Rev. Charge</strong><br>${esc(extra.reverse_charge || "No")}</div></div>
            <div style="display:table-row"><div class="meta-cell" style="width:34%"><strong>Challan No</strong><br>${esc(extra.challan_no || "-")}</div><div class="meta-cell" style="width:33%"><strong>Vehicle No</strong><br>${esc(extra.vehicle_no || "-")}</div><div class="meta-cell" style="width:33%"><strong>State Code</strong><br>${esc(bizCode)}</div></div>
          </div>
        </div>
      </div>
      <div class="dispatch-bar">
        <strong>Dispatch From (Consignor):</strong> ${esc(bizDisplayName)} &middot; ${esc(bizDisplayAddr || "-")} &middot; State: ${esc(bizState || "-")} (Code: ${esc(bizCode)})
      </div>`;
  }

  const kvRow = (label, valueHtml, keyClass = "") => `
    <div class="kv-row">
      <span class="kv-k ${keyClass}">${label}</span>
      <span class="kv-sep">:</span>
      <span class="kv-v">${valueHtml}</span>
    </div>`;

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
      ${pdfCfg.show_copy_box ? `<div></div>` : ""}
      <div class="title-main">${esc(kind.toUpperCase())}</div>
      ${pdfCfg.show_copy_box ? `
      <div class="copy-box">
        <div class="copy-row"><span class="copy-chk on">✓</span><span class="copy-lbl">Original for Recipient</span></div>
        <div class="copy-row"><span class="copy-chk"></span><span class="copy-lbl">Duplicate for Transporter</span></div>
        <div class="copy-row"><span class="copy-chk"></span><span class="copy-lbl">Triplicate for Supplier</span></div>
      </div>` : ""}
    </div>

    <div class="grid-2">
      <div class="col-2">
        ${kvRow("Reverse Charge", esc(extra.reverse_charge || "No"))}
        ${kvRow(kind === "Quotation" ? "Quotation No." : "Invoice No.", esc(doc.number || "-"))}
        ${kvRow(kind === "Quotation" ? "Quotation Date" : "Invoice Date", `<span class="nowrap">${formatDate(doc.invoice_date || doc.quotation_date)}</span>`)}
        ${kvRow("State", `<span class="state-row"><span>${esc(bizState || "-")}</span><span class="nowrap" style="font-size:10px;color:#334155"><strong>State Code:</strong> ${esc(bizCode)}</span></span>`)}
      </div>
      <div class="col-2">
        ${kvRow(kind === "Quotation" ? "Valid Until" : "Challan No.", kind === "Quotation" ? `<span class="nowrap">${formatDate(doc.valid_until)}</span>` : esc(extra.challan_no || "-"))}
        ${kvRow("Vehicle No.", esc(extra.vehicle_no || "-"))}
        ${kvRow("Date of Supply", `<span class="nowrap">${formatDate(extra.supply_date || doc.invoice_date || doc.quotation_date)}</span>`)}
        ${kvRow("Place of Supply", esc(custState || "-"))}
      </div>
    </div>
    <div class="dispatch-bar">
      <strong>Dispatch From (Consignor):</strong> ${esc(bizDisplayName)} &middot; ${esc(bizDisplayAddr || "-")} &middot; State: ${esc(bizState || "-")} (Code: ${esc(bizCode)})
    </div>
    ` : ""}

    ${isClean ? `
    <div style="display:table;width:100%;table-layout:fixed;border-bottom:1.5px solid #cbd5e1;padding:6px 0">
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Details of Receiver | Billed to:</div>
        <div style="word-break:break-word"><strong>${esc(custDisplayName)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${esc(custBillAddr)}</div>
        <div style="font-size:10px;margin-top:2px">GSTIN: ${esc(doc.customer_gstin || "-")}</div>
      </div>
      <div style="display:table-cell;width:34%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        <div style="font-weight:800;color:#1e3a8a;margin-bottom:3px">Consignee | Shipped to:</div>
        <div style="word-break:break-word"><strong>${esc(custDisplayName)}</strong></div>
        <div style="word-break:break-word;font-size:10px;color:#334155">${esc(custShipAddr)}</div>
        <div style="font-size:10px;margin-top:2px">State: ${esc(custState || "-")} (${esc(custCode)})</div>
      </div>
      <div style="display:table-cell;width:32%;padding:6px 10px;vertical-align:top;border-left:1px solid #e2e8f0">
        ${kvRow("Number", esc(doc.number || "-"), "narrow")}
        ${kvRow("Date", `<span class="nowrap">${formatDate(doc.invoice_date || doc.quotation_date)}</span>`, "narrow")}
        ${kvRow("Supply", esc(custState || "-"), "narrow")}
      </div>
    </div>
    ` : !isTally ? `
    <div class="grid-2">
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Receiver | ${kind === "Quotation" ? "Quotation To:" : "Billed to:"}</div>
        <div style="padding:7px 10px">
          ${kvRow("Name", esc(custDisplayName), "narrow")}
          ${kvRow("Address", esc(custBillAddr), "narrow")}
          ${kvRow("GSTIN", esc(doc.customer_gstin || "-"), "narrow")}
          ${kvRow("Mobile", esc(doc.customer_phone || "-"), "narrow")}
          ${kvRow("State", `<span class="state-row"><span>${esc(custState || "-")}</span><span class="nowrap" style="font-size:10px;color:#334155"><strong>State Code:</strong> ${esc(custCode)}</span></span>`, "narrow")}
        </div>
      </div>
      <div class="col-2" style="padding:0">
        <div class="subhead">Details of Consignee | Shipped to:</div>
        <div style="padding:7px 10px">
          ${kvRow("Name", esc(custDisplayName), "narrow")}
          ${kvRow("Address", esc(custShipAddr), "narrow")}
          ${kvRow("GSTIN", esc(doc.customer_gstin || "-"), "narrow")}
          ${kvRow("Mobile", esc(doc.customer_phone || "-"), "narrow")}
          ${kvRow("State", `<span class="state-row"><span>${esc(custState || "-")}</span><span class="nowrap" style="font-size:10px;color:#334155"><strong>State Code:</strong> ${esc(custCode)}</span></span>`, "narrow")}
        </div>
      </div>
    </div>
    ` : ""}

    <table class="items">
      ${colGroupHtml}
      <thead>
        <tr>
          <th rowspan="2">Sr.<br>No.</th>
          <th rowspan="2">Name of Product</th>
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
    <table class="items" style="margin-top:4px;border-top:1.5px solid #1e293b">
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

    <div class="bottom-grid">
      <div class="b-left">
        <div class="b-block" style="text-align:center">
          <div style="font-weight:800;margin-bottom:4px">Total Invoice Amount in words</div>
          <div style="font-size:11px;font-weight:700">${esc(numberToIndianWords(doc.grand_total))}</div>
        </div>
        ${pdfCfg.show_bank_upi ? `
        <div class="b-block">
          <div style="font-weight:800;text-align:center;margin-bottom:5px">Bank &amp; Payment Details</div>
          ${kvRow("Account Holder Name", esc(bank.holder), "bank")}
          ${kvRow("Bank Account Number", esc(bank.acc), "bank")}
          ${kvRow("Bank IFSC Code", esc(bank.ifsc), "bank")}
          ${kvRow("Bank Name", esc(bank.bank), "bank")}
          ${business.upi_id ? kvRow("UPI ID", esc(business.upi_id), "bank") : ""}
        </div>` : ""}
        ${pdfCfg.show_terms ? `
        <div class="b-block">
          <div style="font-weight:800;margin-bottom:4px">Terms And Conditions</div>
          <div style="font-size:10px;color:#334155;line-height:1.45">${termsLines}</div>
          ${doc.notes ? `<div style="margin-top:4px;font-size:10px"><strong>Note:</strong> ${esc(doc.notes)}</div>` : ""}
        </div>` : ""}
      </div>

      <div class="b-right">
        <div class="tot-line hi" style="border-top:none"><span>Total Amount Before Tax</span><span>${rupee(doc.taxable_total)}</span></div>
        ${interState ? `
          <div class="tot-line"><span>Add : IGST</span><span>${rupee(doc.igst_total)}</span></div>
        ` : `
          <div class="tot-line"><span>Add : CGST</span><span>${rupee(doc.cgst_total)}</span></div>
          <div class="tot-line"><span>Add : SGST</span><span>${rupee(doc.sgst_total)}</span></div>
        `}
        ${Number(doc.cash_discount || 0) ? `<div class="tot-line"><span>Less : Cash Discount</span><span>-${rupee(doc.cash_discount)}</span></div>` : ""}
        ${Number(doc.additional_charges || 0) ? `<div class="tot-line"><span>Add : Other Charges</span><span>${rupee(doc.additional_charges)}</span></div>` : ""}
        <div class="tot-line hi"><span>Tax Amount : GST</span><span>${rupee(totalTax)}</span></div>
        <div class="tot-line"><span>Round Off Value</span><span>${rupee(doc.round_off || 0)}</span></div>
        <div class="tot-line hi"><span>Amount With Tax</span><span>${rupee(doc.grand_total)}</span></div>
        ${pdfCfg.show_signature ? `
        <div class="sign-box">
          <div style="font-size:10px">Certified that the particular given above are true and correct<br><strong>For, ${esc(bizDisplayName)}</strong></div>
          <div>${sigImg ? `<img src="${esc(sigImg)}" alt="Sign" style="max-height:42px;object-fit:contain">` : `<div style="height:28px"></div>`}</div>
          <div style="font-size:10px;border-top:1px solid #cbd5e1;padding-top:4px">Authorised Signatory${pdfCfg.receiver_signature ? " &nbsp; | &nbsp; Receiver Signature" : ""}</div>
        </div>` : ""}
      </div>
    </div>
    ${pdfCfg.show_bottom_slogan && pdfCfg.bottom_slogan ? `<div style="text-align:center;font-size:9.5px;color:#475569;padding:5px 8px;border-top:1px solid #cbd5e1">${esc(pdfCfg.bottom_slogan)} &middot; Document Made From Nest Books</div>` : ""}
  </div>
</body>
</html>`;
}
