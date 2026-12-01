import { resolveServerAsset } from "../core/api.js";
import { esc, rupee, formatDate } from "../core/utils.js";

export function buildDocumentHtml(doc, business = {}, kind = "Tax Invoice") {
  const logo = resolveServerAsset(business.logo_url);
  const items = doc.items || [];
  const interState = Number(doc.igst_total || 0) > 0;
  const rowsHtml = items.map((it, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td><strong>${esc(it.product_name || it.description || "Item")}</strong>${it.hsn_sac ? `<br><small style="color:#64748b">HSN: ${esc(it.hsn_sac)}</small>` : ""}</td>
      <td style="text-align:right">${Number(it.quantity || 0)} ${esc(it.unit || "")}</td>
      <td style="text-align:right">${rupee(it.rate)}</td>
      <td style="text-align:right">${Number(it.gst_rate || 0)}%</td>
      <td style="text-align:right"><strong>${rupee(it.total)}</strong></td>
    </tr>
  `).join("");

  return `<!doctype html>
<html>
<head>
<meta charset="utf-8">
<title>${esc(kind)} - ${esc(doc.number || "")}</title>
<style>
  body { font-family: Arial, sans-serif; color: #111827; margin: 0; padding: 18px; font-size: 12px; }
  .head { display: flex; justify-content: space-between; align-items: flex-start; border-bottom: 3px solid #f5c518; padding-bottom: 12px; margin-bottom: 14px; }
  .brand { display: flex; gap: 10px; align-items: center; }
  .brand img { width: 52px; height: 52px; object-fit: contain; border-radius: 8px; }
  .title { font-size: 20px; font-weight: 800; color: #171022; text-align: right; }
  .box-grid { display: flex; gap: 12px; margin-bottom: 14px; }
  .box { flex: 1; border: 1px solid #e5e7eb; border-radius: 8px; padding: 10px; }
  table { width: 100%; border-collapse: collapse; margin-bottom: 14px; }
  th { background: #171022; color: #fff; text-align: left; padding: 7px; font-size: 11px; }
  td { border-bottom: 1px solid #e5e7eb; padding: 7px; vertical-align: top; }
  .totals { width: 260px; margin-left: auto; border: 1px solid #e5e7eb; border-radius: 8px; padding: 10px; }
  .t-row { display: flex; justify-content: space-between; margin-bottom: 4px; }
  .t-grand { font-size: 15px; font-weight: 800; border-top: 2px solid #171022; padding-top: 6px; margin-top: 6px; }
  .foot { margin-top: 16px; display: flex; justify-content: space-between; gap: 16px; font-size: 11px; color: #475569; }
</style>
</head>
<body>
  <div class="head">
    <div class="brand">
      ${logo ? `<img src="${esc(logo)}" alt="Logo">` : ""}
      <div>
        <div style="font-size:17px;font-weight:800;color:#171022">${esc(business.name || "Nest Books Business")}</div>
        ${business.gstin ? `<div>GSTIN: <strong>${esc(business.gstin)}</strong></div>` : ""}
        <div>${esc(business.address || "")}</div>
        <div>${esc(business.phone || "")} ${business.email ? `· ${esc(business.email)}` : ""}</div>
      </div>
    </div>
    <div>
      <div class="title">${esc(kind.toUpperCase())}</div>
      <div><strong>No:</strong> ${esc(doc.number || "-")}</div>
      <div><strong>Date:</strong> ${formatDate(doc.invoice_date || doc.quotation_date)}</div>
      ${doc.due_date ? `<div><strong>Due Date:</strong> ${formatDate(doc.due_date)}</div>` : ""}
    </div>
  </div>

  <div class="box-grid">
    <div class="box">
      <div style="font-weight:700;color:#64748b;font-size:10px">BILLED TO</div>
      <div style="font-weight:800;font-size:13px">${esc(doc.customer_name || "-")}</div>
      ${doc.customer_gstin ? `<div>GSTIN: ${esc(doc.customer_gstin)}</div>` : ""}
      <div>${esc(doc.billing_address || doc.customer_address || "")}</div>
      ${doc.customer_phone ? `<div>Ph: ${esc(doc.customer_phone)}</div>` : ""}
    </div>
    <div class="box">
      <div style="font-weight:700;color:#64748b;font-size:10px">SUPPLY &amp; STATUS</div>
      <div>Place of Supply: <strong>${esc(doc.place_of_supply || business.state || "-")}</strong></div>
      <div>Status: <strong>${esc(doc.status || "Unpaid")}</strong></div>
      ${doc.shipping_address ? `<div>Ship To: ${esc(doc.shipping_address)}</div>` : ""}
    </div>
  </div>

  <table>
    <thead>
      <tr>
        <th>#</th><th>Item &amp; HSN</th><th style="text-align:right">Qty</th><th style="text-align:right">Rate</th><th style="text-align:right">GST</th><th style="text-align:right">Amount</th>
      </tr>
    </thead>
    <tbody>${rowsHtml}</tbody>
  </table>

  <div class="totals">
    <div class="t-row"><span>Taxable Value</span><span>${rupee(doc.taxable_total)}</span></div>
    ${interState
      ? `<div class="t-row"><span>IGST</span><span>${rupee(doc.igst_total)}</span></div>`
      : `<div class="t-row"><span>CGST</span><span>${rupee(doc.cgst_total)}</span></div>
         <div class="t-row"><span>SGST</span><span>${rupee(doc.sgst_total)}</span></div>`}
    ${Number(doc.cash_discount || 0) ? `<div class="t-row"><span>Cash Discount</span><span>-${rupee(doc.cash_discount)}</span></div>` : ""}
    ${Number(doc.additional_charges || 0) ? `<div class="t-row"><span>Additional Charges</span><span>+${rupee(doc.additional_charges)}</span></div>` : ""}
    ${Number(doc.round_off || 0) ? `<div class="t-row"><span>Round Off</span><span>${rupee(doc.round_off)}</span></div>` : ""}
    <div class="t-row t-grand"><span>Grand Total</span><span>${rupee(doc.grand_total)}</span></div>
  </div>

  <div class="foot">
    <div style="flex:1">
      ${business.bank_details ? `<div><strong>Bank Details:</strong><br>${esc(business.bank_details)}</div>` : ""}
      ${(doc.terms_conditions || business.terms_conditions) ? `<div style="margin-top:8px"><strong>Terms &amp; Conditions:</strong><br>${esc(doc.terms_conditions || business.terms_conditions)}</div>` : ""}
      ${doc.notes ? `<div style="margin-top:6px"><strong>Notes:</strong> ${esc(doc.notes)}</div>` : ""}
    </div>
    ${doc.include_signature !== 0 ? `
      <div style="text-align:right;min-width:150px">
        <div style="margin-bottom:34px">For <strong>${esc(business.name || "Nest Books")}</strong></div>
        <div style="border-top:1px solid #94a3b8;padding-top:4px">Authorised Signatory</div>
      </div>
    ` : ""}
  </div>
</body>
</html>`;
}
