import { api } from "../core/api.js";
import { esc, rupee, formatDate, today, skeletonCards, openSheet, closeSheet, openExternalUrl, shareTextWhatsApp, toast } from "../core/utils.js";
import { ICON_IMGS, SVG } from "../core/svgIcons.js";

export async function renderPayScreen(container, ctx) {
  let tab = "overview";

  async function load() {
    container.innerHTML = `
      <div class="pay-hero-warm">
        <div class="flex-between">
          <div class="pay-avatar">👤</div>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <span class="pay-pill-tag">PAY</span>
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
    const gstPayable = Number(dash?.kpis?.gst_payable ?? dash?.cards?.gstToPay ?? 0);

    const utilityServices = [
      ["Credit Card Bill...", "Business Card Bill", SVG.wallet],
      ["Mobile Prepaid", "Prepaid Plans", SVG.billPhonePre],
      ["Mobile Postpaid", "Monthly Postpaid", SVG.billPhonePost],
      ["FASTag", "Fleet Tolls", SVG.truck],
      ["Electricity", "Office Power Utility", SVG.bulb],
      ["Insurance (Health /...", "Business & Health Cover", SVG.shield],
      ["DTH", "TV Services", SVG.dish],
      ["Broadband Postpaid", "Internet / Leased Line", SVG.router]
    ];

    container.innerHTML = `
      <div class="pay-hero-warm">
        <div class="flex-between">
          <button type="button" class="pay-avatar" id="payProfileBtn" aria-label="Account profile">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="#854d0e" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/></svg>
          </button>
          <div style="font-size:20px;font-weight:800;color:#111827;letter-spacing:-0.3px">Nest Books Pay</div>
          <button type="button" class="pay-pill-tag" id="payAddBtn">
            <span class="pay-tag-icon">▣</span>
            <span>PAY</span>
          </button>
        </div>

        <div class="flex-between" style="margin-top:16px">
          <span style="font-size:16px;font-weight:800;color:#1f2937">Pay with Credit Card</span>
          <div style="display:flex;align-items:center;gap:5px">
            <span style="font-weight:900;font-size:15px;color:#1d4ed8">B</span>
            <span style="font-size:11px;font-weight:700;color:#ea580c;line-height:1.05">Bharat<br>Connect</span>
          </div>
        </div>
      </div>

      <div class="page-body" style="padding-top:10px">
        ${tab === "overview" ? `
          <div class="row-2">
            <button type="button" class="pay-feature-card" id="actBizPayBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Business<br>Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">Paid: ${rupee(totalPaidOut)}</div>
              </div>
              <img src="${ICON_IMGS.payShop}" alt="Business Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>

            <button type="button" class="pay-feature-card" id="actTaxBtn">
              <div style="text-align:left;width:100%">
                <div style="font-size:16px;font-weight:800;color:#111827;line-height:1.2">Tax Payments</div>
                <span class="instant-pill">⚡ INSTANT</span>
                <div class="text-xs muted" style="margin-top:4px">GST: ${rupee(gstPayable)}</div>
              </div>
              <img src="${ICON_IMGS.payTax}" alt="Tax Payments" style="width:100px;height:100px;object-fit:contain;margin-top:6px">
            </button>
          </div>

          <section class="section-card" style="padding:16px 14px">
            <div class="flex-between" style="margin-bottom:6px">
              <div style="font-size:16px;font-weight:800;color:#111827">Recharge and Bills ›</div>
              <div style="text-align:right">
                <div style="font-weight:900;font-size:14px;color:#1d4ed8;line-height:1">B</div>
                <div style="font-size:10px;color:#4b5563">Bill Payment</div>
              </div>
            </div>
            <div style="margin-bottom:8px">
              <span class="instant-pill">⚡ INSTANT</span>
            </div>
            <div style="margin-bottom:14px">
              <button type="button" id="bbpsFeeInfoBtn" style="display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:999px;border:1.2px solid #eab308;background:#fefce8;font-size:12px;font-weight:700;color:#1f2937">
                <span>₹0 Service Charge*</span>
                <span style="width:16px;height:16px;border-radius:50%;border:1px solid #1f2937;display:inline-flex;align-items:center;justify-content:center;font-size:10px">i</span>
              </button>
              <span class="setup-chip" style="margin-left:6px">Setup Required</span>
            </div>
            <div class="action-grid-4">
              ${utilityServices.map(([name, desc, svgPath]) => `
                <button type="button" class="action-tile bbps-tile" data-service="${esc(name)}" data-desc="${esc(desc)}">
                  <div style="width:42px;height:42px;display:flex;align-items:center;justify-content:center;color:#5c5838">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${svgPath}</svg>
                  </div>
                  <span class="tile-label">${esc(name)}</span>
                </button>
              `).join("")}
            </div>
          </section>

          <section class="section-card">
            <div class="flex-between" style="margin-bottom:10px">
              <div>
                <h2 class="section-title">Collections &amp; Payment Links</h2>
                <div class="text-xs muted">Received: ${rupee(totalCollected)} · Due: ${openInvoices.length} invoices</div>
              </div>
              <button type="button" class="section-link" id="openPayHistoryTab">History (${payments.length}) ›</button>
            </div>
            <div class="row-2">
              <button type="button" class="btn btn-outline btn-sm" id="actCollectBtn">+ Customer Receipt</button>
              <button type="button" class="btn btn-primary btn-sm" id="actPayLinkBtn">Share UPI Link</button>
            </div>
          </section>

          <section class="nb-promo-card">
            <div style="background:#fff;border:4px solid #111827;border-radius:22px;padding:10px;max-width:250px;margin:0 auto 14px;box-shadow:0 8px 20px rgba(0,0,0,0.14);text-align:left">
              <div class="flex-between" style="margin-bottom:8px">
                <div><div style="font-size:11px;font-weight:800;color:#111827">${esc(biz.name || "Nest Books")}</div><div style="font-size:8px;background:#e5e7eb;display:inline-block;padding:1px 5px;border-radius:4px">GST Ready</div></div>
                <span style="background:#f5c518;color:#111827;font-size:8px;font-weight:800;padding:3px 6px;border-radius:4px">+ Create</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:5px;margin-bottom:8px">
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${ICON_IMGS.invoices}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Invoices</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${ICON_IMGS.quotation}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Quotation</div></div>
                <div style="background:#f9fafb;border-radius:8px;padding:5px;text-align:center"><img src="${ICON_IMGS.purchases}" style="width:22px;height:22px;border-radius:50%"><div style="font-size:8px;font-weight:700">Purchase</div></div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:4px">
                <img src="${ICON_IMGS.eway}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${ICON_IMGS.proforma}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${ICON_IMGS.receipts}" style="width:22px;height:22px;border-radius:50%;margin:auto">
                <img src="${ICON_IMGS.creditnote}" style="width:22px;height:22px;border-radius:50%;margin:auto">
              </div>
            </div>
            <div style="font-size:17px;font-weight:800;color:#111827">Create an Invoice in 5 sec using</div>
            <div style="font-size:24px;font-weight:900;color:#78350f;margin:2px 0 12px">Nest Books</div>
            <button type="button" class="btn btn-dark" style="width:100%" id="promoCreateInvBtn">+ Create Invoice Now</button>
          </section>
        ` : ""}

        ${tab === "history" ? `
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip active" data-tab="history">History (${payments.length})</button>
            <button type="button" class="filter-chip" data-tab="outstanding">Due (${openInvoices.length + openPurchases.length})</button>
          </div>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Recorded Payment History</h2>
            ${payments.length ? payments.map(p => `
              <div class="list-row">
                <div>
                  <div class="fw-700">${esc(p.party_name || "-")} <span class="chip ${p.party_type === "customer" ? "chip-paid" : "chip-unpaid"}">${p.party_type === "customer" ? "Collection" : "Paid Out"}</span></div>
                  <div class="text-xs muted">${formatDate(p.payment_date)} · ${esc(p.payment_mode || p.mode || "Bank")} ${p.reference ? `· Ref: ${esc(p.reference)}` : ""}</div>
                </div>
                <strong style="color:${p.party_type === "customer" ? "#16a34a" : "#dc2626"}">${rupee(p.amount)}</strong>
              </div>
            `).join("") : `<div class="muted text-sm" style="padding:12px 0">No payments recorded yet.</div>`}
          </section>
        ` : ""}

        ${tab === "outstanding" ? `
          <div class="filter-chips">
            <button type="button" class="filter-chip" data-tab="overview">← Back to Pay</button>
            <button type="button" class="filter-chip" data-tab="history">History (${payments.length})</button>
            <button type="button" class="filter-chip active" data-tab="outstanding">Due (${openInvoices.length + openPurchases.length})</button>
          </div>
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
    const profBtn = document.getElementById("payProfileBtn");
    if (profBtn) profBtn.onclick = () => ctx.switchTab("settings");

    container.querySelectorAll("[data-tab]").forEach(b => {
      b.onclick = () => { tab = b.dataset.tab; draw(payments, invoices, purchases, dash); };
    });

    const histBtn = document.getElementById("openPayHistoryTab");
    if (histBtn) histBtn.onclick = () => { tab = "history"; draw(payments, invoices, purchases, dash); };

    const actBizPay = document.getElementById("actBizPayBtn");
    if (actBizPay) actBizPay.onclick = () => openRecordPaymentSheet("supplier", {}, load, ctx);
    const actCollect = document.getElementById("actCollectBtn");
    if (actCollect) actCollect.onclick = () => openRecordPaymentSheet("customer", {}, load, ctx);
    const actLink = document.getElementById("actPayLinkBtn");
    if (actLink) actLink.onclick = () => openPaymentLinkSheet(biz, openInvoices);
    const actTax = document.getElementById("actTaxBtn");
    if (actTax) actTax.onclick = () => ctx.navigate("gst-filing");
    const promoBtn = document.getElementById("promoCreateInvBtn");
    if (promoBtn) promoBtn.onclick = () => ctx.navigate("invoice-create");

    const showSetupInfo = (serviceName, desc) => {
      openSheet({
        title: `${serviceName} — Setup Required`,
        center: true,
        html: `
          <p style="margin:0 0 10px;color:#374151;line-height:1.5">
            <strong>${esc(serviceName)} (${esc(desc)})</strong> requires an authorized Bharat Connect (BBPS) / Card Payment Aggregator API integration on the Nest Books server before live payments can be processed.
          </p>
          <div style="background:#fef9c3;border:1px solid #fde047;border-radius:10px;padding:10px;font-size:12px;color:#713f12;margin-bottom:14px">
            Required configuration: Authorized BBPS / Payment Aggregator API Key, Merchant Secret &amp; Webhook URL in server .env. No simulated or fake transactions are generated.
          </div>
          <button type="button" class="btn btn-dark" style="width:100%" onclick="document.getElementById('nbSheetBackdrop').remove()">Understood</button>`
      });
    };

    const feeBtn = document.getElementById("bbpsFeeInfoBtn");
    if (feeBtn) feeBtn.onclick = () => showSetupInfo("Recharge & Utility Bills", "Bharat Connect / BBPS Gateway");

    container.querySelectorAll(".bbps-tile").forEach(btn => {
      btn.onclick = () => showSetupInfo(btn.dataset.service, btn.dataset.desc);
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
