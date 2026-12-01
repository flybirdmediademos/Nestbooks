import { SUPPORT_CONTACT } from "../core/config.js";
import { esc, openSheet, closeSheet, openExternalUrl } from "../core/utils.js";
import { iconCircle, SVG } from "../core/svgIcons.js";

const FAQS = [
  ["How do I switch between Tax Invoices and Retail Invoices?", "Open Invoices or Retail from the Home screen, or toggle Invoice Type inside Create Invoice between Tax Invoice and Retail Invoice."],
  ["How does website & Android synchronization work?", "Both the Nest Books Web App and Android App connect directly to the same Nest Books database server. Saved invoices, customers, stock, and company settings reflect immediately."],
  ["Why do Bharat Connect / Utility Bill options show Setup Required?", "Live utility bill payments and credit card gateways require authorized BBPS / Payment Aggregator API credentials configured on the server."],
  ["How can I restore an accidentally deleted invoice or quotation?", "Open Settings → Restore Deleted Documents (or Home → Core Management → Restore Deleted) to restore or permanently remove archived documents."]
];

const GUIDES = [
  ["Creating Your First GST Invoice", "Select a customer, add items with HSN/SAC & GST %, choose CGST+SGST or IGST via Place of Supply, preview PDF and share via WhatsApp or Email."],
  ["Recording Payments & Collections", "Open any invoice → Record Payment or visit the Nest Books Pay tab to log UPI/Bank/Cash receipts and auto-update invoice status."],
  ["GST Filing & GSTR-2A / 2B Reconciliation", "Use Home → Core Management → GST Filing to review GSTR summaries and match vendor bills against portal records."]
];

export function openTalkToExpertDialog(ctx) {
  openSheet({
    title: "Talk To Our Expert",
    center: true,
    html: `
      <p style="margin:0 0 14px;color:#4b5563;font-size:13px;line-height:1.5">
        Need help getting started or have questions about features, setup, or business support?
      </p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="doc-card" id="supCallBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${iconCircle(SVG.phone, "#EFF6FF", "#2563EB")}
          <div><div class="fw-700">Speak With Expert</div><div class="text-xs muted">${SUPPORT_CONTACT.phoneDisplay}</div></div>
        </button>

        <button type="button" class="doc-card" id="supWaBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${iconCircle(SVG.quote, "#ECFDF5", "#16A34A")}
          <div><div class="fw-700">Chat With Expert</div><div class="text-xs muted">Official Nest Books WhatsApp Support</div></div>
        </button>

        <button type="button" class="doc-card" id="supEmailBtn" style="flex-direction:row;align-items:center;gap:12px">
          ${iconCircle(SVG.mail, "#FEFCE8", "#CA8A04")}
          <div><div class="fw-700">Email Support</div><div class="text-xs muted">${SUPPORT_CONTACT.email}</div></div>
        </button>

        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="supHelpCenterBtn">Help Center</button>
          <button type="button" class="btn btn-outline btn-sm" id="supVideosBtn">How-to Guides</button>
        </div>
        <button type="button" class="btn btn-dark btn-sm" id="supFaqBtn">Frequently Asked Questions</button>
      </div>`,
    onOpen: () => {
      document.getElementById("supCallBtn").onclick = () => openExternalUrl(SUPPORT_CONTACT.phoneHref);
      document.getElementById("supWaBtn").onclick = () => openExternalUrl(SUPPORT_CONTACT.whatsappUrl);
      document.getElementById("supEmailBtn").onclick = () => openExternalUrl(`${SUPPORT_CONTACT.mailtoHref}?subject=${encodeURIComponent("Nest Books Support Request")}`);
      document.getElementById("supHelpCenterBtn").onclick = () => { closeSheet(); ctx.navigate("help-center"); };
      document.getElementById("supVideosBtn").onclick = () => { closeSheet(); ctx.navigate("help-center"); };
      document.getElementById("supFaqBtn").onclick = () => { closeSheet(); ctx.navigate("help-center"); };
    }
  });
}

export function renderHelpCenterScreen(container, ctx) {
  container.innerHTML = `
    <div class="sub-header">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" style="background:rgba(255,255,255,0.12);color:#fff" id="helpBackBtn">←</button>
        <h1>Help Center &amp; Support</h1>
      </div>
      <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022" id="helpCallExpertBtn">Expert</button>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Official Support Channels</h2>
        <div class="row-2">
          <button type="button" class="btn btn-outline btn-sm" id="hcPhone">Call ${SUPPORT_CONTACT.phoneDisplay}</button>
          <button type="button" class="btn btn-outline btn-sm" id="hcEmail">Email Support</button>
        </div>
        <button type="button" class="btn btn-primary" style="width:100%;margin-top:8px" id="hcWa">Chat on WhatsApp</button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">How-to Walkthrough Guides</h2>
        ${GUIDES.map(([t, d]) => `
          <div class="list-row" style="flex-direction:column;align-items:flex-start">
            <div class="fw-700">${esc(t)}</div>
            <div class="text-xs muted" style="line-height:1.5">${esc(d)}</div>
          </div>
        `).join("")}
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:8px">Frequently Asked Questions</h2>
        ${FAQS.map(([q, a]) => `
          <details style="padding:10px 0;border-bottom:1px solid #f1f5f9">
            <summary style="font-weight:700;cursor:pointer">${esc(q)}</summary>
            <p class="text-xs muted" style="margin:6px 0 0;line-height:1.55">${esc(a)}</p>
          </details>
        `).join("")}
      </section>
    </div>`;

  document.getElementById("helpBackBtn").onclick = () => ctx.back();
  document.getElementById("helpCallExpertBtn").onclick = () => openTalkToExpertDialog(ctx);
  document.getElementById("hcPhone").onclick = () => openExternalUrl(SUPPORT_CONTACT.phoneHref);
  document.getElementById("hcEmail").onclick = () => openExternalUrl(SUPPORT_CONTACT.mailtoHref);
  document.getElementById("hcWa").onclick = () => openExternalUrl(SUPPORT_CONTACT.whatsappUrl);
}
