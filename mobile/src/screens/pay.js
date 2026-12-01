import { api } from "../core/api.js";
import { esc, rupee, formatDate, today, skeletonCards, openSheet, closeSheet, openExternalUrl, shareTextWhatsApp, toast } from "../core/utils.js";
import { iconCircle, SVG } from "../core/svgIcons.js";

export async function renderPayScreen(container, ctx) {
  let tab = "overview";

  async function load() {
    container.innerHTML = `
      <div class="pay-hero">
        <div class="flex-between">
          <div>
            <div class="text-xs" style="color:#f5c518;font-weight:700">NEST BOOKS PAY</div>
            <h1 style="margin:2px 0 0;font-size:20px;font-weight:800">Business Payments &amp; Collections</h1>
          </div>
          <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="payAddBtn">+ Record</button>
        </div>
      </div>
      <div class="page-body">${skeletonCards(4)}</div>`;

    try {
      const [payments, invoices, purchases, dash] = await Promise.all([
        api("/api/payments"),
        api("/api/invoices"),
        api("/api/purchases"),
        api("/api/dashboard")
      ]);
      draw(payments, invoices, purchases, dash);
    } catch (err) {
      toast(err.message);
    }
  }

  function draw(payments, invoices, purchases, dash) {
    const biz = ctx.boot?.business || {};
    const collections = payments.filter(p => p.party_type === "customer");
    const supplierPays = payments.filter(p => p.party_type === "supplier");
    const openInvoices = invoices.filter(i => Number(i.grand_total) > Number(i.paid_amount || 0) && i.status !== "Cancelled");
    const openPurchases = purchases.filter(p => Number(p.grand_total) > Number(p.paid_amount || 0));

    const totalCollected = collections.reduce((s, p) => s + Number(p.amount || 0), 0);
    const totalPaidOut = supplierPays.reduce((s, p) => s + Number(p.amount || 0), 0);
    const gstPayable = Number(dash?.kpis?.gst_payable || 0);

    const utilityServices = [
      ["Credit Card Pay", "Business Card Bill", "#EFF6FF", "#2563EB"],
      ["Bharat Connect", "BBPS Biller Pay", "#F0FDF4", "#16A34A"],
      ["Mobile Recharge", "Prepaid / Postpaid", "#FFF7ED", "#EA580C"],
      ["FASTag Recharge", "Fleet Tolls", "#F5F3FF", "#7C3AED"],
      ["Electricity Bill", "Office Power Utility", "#FEFCE8", "#CA8A04"],
      ["Insurance", "Business Premium", "#ECFEFF", "#0891B2"],
      ["DTH Recharge", "TV Services", "#FDF2F8", "#DB2777"],
      ["Broadband", "Internet / Leased Line", "#F3F4F6", "#374151"]
    ];

    container.innerHTML = `
      <div class="pay-hero">
        <div class="flex-between">
          <div>
            <div class="text-xs" style="color:#f5c518;font-weight:700">NEST BOOKS PAY</div>
            <h1 style="margin:2px 0 0;font-size:20px;font-weight:800">Business Payments &amp; Collections</h1>
          </div>
          <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="payAddBtn">+ Record</button>
        </div>
        <div class="overview-kpis" style="margin-top:12px">
          <div class="kpi-pill"><span>Customer Collections</span><strong>${rupee(totalCollected)}</strong></div>
          <div class="kpi-pill"><span>Supplier Payments</span><strong>${rupee(totalPaidOut)}</strong></div>
          <div class="kpi-pill"><span>Outstanding Receivables</span><strong>${rupee(openInvoices.reduce((s, i) => s + (Number(i.grand_total) - Number(i.paid_amount || 0)), 0))}</strong></div>
          <div class="kpi-pill"><span>GST / Tax Payable</span><strong>${rupee(gstPayable)}</strong></div>
        </div>
      </div>

      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${tab === "overview" ? "active" : ""}" data-tab="overview">Payments &amp; Links</button>
          <button type="button" class="filter-chip ${tab === "history" ? "active" : ""}" data-tab="history">History (${payments.length})</button>
          <button type="button" class="filter-chip ${tab === "outstanding" ? "active" : ""}" data-tab="outstanding">Outstanding (${openInvoices.length + openPurchases.length})</button>
        </div>

        ${tab === "overview" ? `
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:10px">Business Payment Workflows</h2>
            <div class="action-grid-4">
              <button type="button" class="action-tile" id="actCollectBtn">${iconCircle(SVG.receipt, "#ECFDF5", "#16A34A")}<span class="tile-label">Customer Collection</span></button>
              <button type="button" class="action-tile" id="actSupplierBtn">${iconCircle(SVG.wallet, "#FEF2F2", "#DC2626")}<span class="tile-label">Supplier Payment</span></button>
              <button type="button" class="action-tile" id="actPayLinkBtn">${iconCircle(SVG.qr, "#EFF6FF", "#2563EB")}<span class="tile-label">Payment Links</span></button>
              <button type="button" class="action-tile" id="actTaxBtn">${iconCircle(SVG.bank, "#FEFCE8", "#CA8A04")}<span class="tile-label">Tax Payments</span></button>
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:8px">
              <h2 class="section-title">Recharges &amp; Utility Bills</h2>
              <span class="setup-chip">API Setup Required</span>
            </div>
            <p class="text-xs muted" style="margin:0 0 12px">External Bharat Connect (BBPS) and Card Payment Rails require authorized provider API credentials before live transactions can run.</p>
            <div class="action-grid-4">
              ${utilityServices.map(([name, desc, bg, color]) => `
                <button type="button" class="action-tile bbps-tile" data-service="${esc(name)}" data-desc="${esc(desc)}">
                  ${iconCircle(SVG.wallet, bg, color)}
                  <span class="tile-label">${esc(name)}</span>
                </button>
              `).join("")}
            </div>
          </section>
        ` : ""}

        ${tab === "history" ? `
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${payments.length ? payments.map(p => `
              <div class="list-row">
                <div>
                  <div class="fw-700">${esc(p.party_name || "-")} <span class="chip ${p.party_type === "customer" ? "chip-paid" : "chip-unpaid"}">${p.party_type === "customer" ? "Collection" : "Paid Out"}</span></div>
                  <div class="text-xs muted">${formatDate(p.payment_date)} · ${esc(p.mode || "Bank")} ${p.reference ? `· Ref: ${esc(p.reference)}` : ""}</div>
                </div>
                <strong style="color:${p.party_type === "customer" ? "#16a34a" : "#dc2626"}">${rupee(p.amount)}</strong>
              </div>
            `).join("") : `<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>`}
          </section>
        ` : ""}

        ${tab === "outstanding" ? `
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Customer Receivables (${openInvoices.length})</h2>
            ${openInvoices.length ? openInvoices.map(i => {
              const due = Number(i.grand_total) - Number(i.paid_amount || 0);
              return `
                <div class="list-row">
                  <div>
                    <div class="fw-700">${esc(i.customer_name)}</div>
                    <div class="text-xs muted">${esc(i.number)} · Total ${rupee(i.grand_total)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#16a34a">${rupee(due)}</div>
                    <button type="button" class="text-xs fw-700 rec-inv-btn" style="color:#2563eb" data-id="${i.id}" data-cid="${i.customer_id}" data-due="${due}">Record ›</button>
                  </div>
                </div>`;
            }).join("") : `<div class="muted text-sm">No pending customer invoices.</div>`}
          </section>

          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Pending Supplier Payables (${openPurchases.length})</h2>
            ${openPurchases.length ? openPurchases.map(p => {
              const due = Number(p.grand_total) - Number(p.paid_amount || 0);
              return `
                <div class="list-row">
                  <div>
                    <div class="fw-700">${esc(p.supplier_name)}</div>
                    <div class="text-xs muted">${esc(p.number)} · ${formatDate(p.purchase_date)}</div>
                  </div>
                  <div style="text-align:right">
                    <div class="fw-700" style="color:#dc2626">${rupee(due)}</div>
                    <button type="button" class="text-xs fw-700 pay-sup-btn" style="color:#2563eb" data-sid="${p.supplier_id}" data-due="${due}" data-id="${p.id}">Pay ›</button>
                  </div>
                </div>`;
            }).join("") : `<div class="muted text-sm">No pending supplier bills.</div>`}
          </section>
        ` : ""}
      </div>`;

    document.getElementById("payAddBtn").onclick = () => openRecordPaymentSheet("customer", {}, load, ctx);
    container.querySelectorAll("[data-tab]").forEach(b => {
      b.onclick = () => { tab = b.dataset.tab; draw(payments, invoices, purchases, dash); };
    });

    const actCollect = document.getElementById("actCollectBtn");
    if (actCollect) actCollect.onclick = () => openRecordPaymentSheet("customer", {}, load, ctx);
    const actSup = document.getElementById("actSupplierBtn");
    if (actSup) actSup.onclick = () => openRecordPaymentSheet("supplier", {}, load, ctx);
    const actLink = document.getElementById("actPayLinkBtn");
    if (actLink) actLink.onclick = () => openPaymentLinkSheet(biz, openInvoices);
    const actTax = document.getElementById("actTaxBtn");
    if (actTax) actTax.onclick = () => ctx.navigate("gst-filing");

    container.querySelectorAll(".bbps-tile").forEach(btn => {
      btn.onclick = () => {
        openSheet({
          title: `${btn.dataset.service} — Setup Required`,
          center: true,
          html: `
            <p style="margin:0 0 10px;color:#374151;line-height:1.5">
              <strong>${esc(btn.dataset.service)} (${esc(btn.dataset.desc)})</strong> is not enabled yet because an authorized provider gateway (Bharat Connect / BBPS Aggregator API key &amp; merchant ID) is not configured in backend settings.
            </p>
            <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
              Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL on the Nest Books server. No simulated or fake transactions are generated.
            </div>
            <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`
        });
      };
    });

    container.querySelectorAll(".rec-inv-btn").forEach(btn => {
      btn.onclick = () => openRecordPaymentSheet("customer", {
        party_id: btn.dataset.cid,
        document_id: btn.dataset.id,
        amount: btn.dataset.due
      }, load, ctx);
    });
    container.querySelectorAll(".pay-sup-btn").forEach(btn => {
      btn.onclick = () => openRecordPaymentSheet("supplier", {
        party_id: btn.dataset.sid,
        document_id: btn.dataset.id,
        amount: btn.dataset.due
      }, load, ctx);
    });
  }

  load();
}

export function openRecordPaymentSheet(partyType, prefill = {}, onSaved, ctx) {
  const parties = partyType === "customer" ? (ctx.boot?.customers || []) : (ctx.boot?.suppliers || []);
  openSheet({
    title: partyType === "customer" ? "Record Customer Collection" : "Record Supplier Payment",
    html: `
      <form id="nbRecordPayForm">
        <div class="field">
          <label>${partyType === "customer" ? "Customer" : "Supplier"}</label>
          <select class="select" name="party_id" required>
            ${parties.map(p => `<option value="${p.id}" ${String(p.id) === String(prefill.party_id || "") ? "selected" : ""}>${esc(p.name)}</option>`).join("")}
          </select>
        </div>
        <div class="row-2">
          <div class="field"><label>Amount (₹)</label><input class="input" name="amount" type="number" step="0.01" min="0.01" value="${esc(prefill.amount || "")}" required></div>
          <div class="field"><label>Date</label><input class="input" name="payment_date" type="date" value="${today()}" required></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mode</label><select class="select" name="mode"><option>UPI</option><option>Bank Transfer</option><option>Cash</option><option>Cheque</option><option>Card</option></select></div>
          <div class="field"><label>Reference / UTR</label><input class="input" name="reference" placeholder="Optional UTR"></div>
        </div>
        <div class="field"><label>Notes</label><input class="input" name="notes" placeholder="Payment remarks"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Payment</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("nbRecordPayForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(form).entries());
        data.party_type = partyType;
        if (prefill.document_id) data.document_id = Number(prefill.document_id);
        await api("/api/payments", { method: "POST", body: JSON.stringify(data) });
        closeSheet();
        toast("Payment saved & synced");
        if (onSaved) onSaved();
      };
    }
  });
}

function openPaymentLinkSheet(biz, openInvoices) {
  const upi = (biz.upi_id || "").trim();
  openSheet({
    title: "Share UPI Payment Request",
    html: !upi ? `
      <p style="margin:0 0 12px;color:#374151">Add your Business UPI ID in Settings → Bank &amp; Payment Settings to generate customer UPI payment requests.</p>
      <button type="button" class="btn btn-dark" style="width:100%" id="closeUpiMissing">Close</button>
    ` : `
      <form id="upiLinkForm">
        <div class="field"><label>Your Business UPI ID</label><input class="input" value="${esc(upi)}" readonly></div>
        <div class="field"><label>Invoice / Purpose</label>
          <select class="select" id="upiInvSel">
            <option value="">Custom Amount</option>
            ${openInvoices.map(i => `<option value="${Number(i.grand_total) - Number(i.paid_amount || 0)}" data-no="${esc(i.number)}">${esc(i.number)} · ${esc(i.customer_name)} (${rupee(Number(i.grand_total) - Number(i.paid_amount || 0))})</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>Amount (₹)</label><input class="input" name="amt" id="upiAmtInput" type="number" step="0.01" min="1" required></div>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="upiWaBtn">Share via WhatsApp</button>
          <button type="button" class="btn btn-primary" id="upiOpenBtn">Open UPI App</button>
        </div>
      </form>`,
    onOpen: () => {
      const cl = document.getElementById("closeUpiMissing");
      if (cl) { cl.onclick = closeSheet; return; }
      const sel = document.getElementById("upiInvSel");
      const amtEl = document.getElementById("upiAmtInput");
      sel.onchange = () => { if (sel.value) amtEl.value = Number(sel.value).toFixed(2); };
      const buildUri = () => {
        const amt = Number(amtEl.value || 0).toFixed(2);
        return `upi://pay?pa=${encodeURIComponent(upi)}&pn=${encodeURIComponent(biz.name || "Nest Books")}&am=${amt}&cu=INR&tn=${encodeURIComponent("Invoice Payment")}`;
      };
      document.getElementById("upiWaBtn").onclick = () => {
        if (!amtEl.value) return toast("Enter amount");
        const uri = buildUri();
        shareTextWhatsApp(`Hello, please pay ₹${amtEl.value} to ${biz.name} via UPI ID ${upi}.\nUPI Link: ${uri}`);
      };
      document.getElementById("upiOpenBtn").onclick = () => {
        if (!amtEl.value) return toast("Enter amount");
        openExternalUrl(buildUri());
      };
    }
  });
}
