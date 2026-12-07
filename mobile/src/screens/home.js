import { api, apiState } from "../core/api.js";
import { store } from "../core/storage.js";
import { esc, rupeeCompact, openSheet, closeSheet, toast } from "../core/utils.js";
import { ICON_IMGS, iconImageCircle, primaryCardImgIcon, iconCircle, SVG } from "../core/svgIcons.js";
import { INDIAN_STATES } from "../core/config.js";
import { isEinvoiceLinked, isEwayLinked, openEinvoiceOneTimeSetupSheet, openEwayOneTimeSetupSheet } from "./einvoiceSetup.js";

export async function renderHomeScreen(container, ctx) {
  const biz = ctx.boot?.business || {};
  const isGstReg = Boolean((biz.gstin || "").trim());

  const quickActions = [
    { label: "e-Invoice", screen: "module-einvoice", img: ICON_IMGS.einvoice },
    { label: "e-Way Bills", screen: "module-eway-bill", img: ICON_IMGS.eway },
    { label: "Autosync Invoice", screen: "autosync-sync", img: ICON_IMGS.autosync, badge: "New" },
    { label: "Proforma Invoices", screen: "module-proforma", img: ICON_IMGS.proforma },
    { label: "Payment Receipts", screen: "payment-receipts", img: ICON_IMGS.receipts },
    { label: "Debit Notes", screen: "module-debit-notes", img: ICON_IMGS.debitnote },
    { label: "Credit Notes", screen: "module-credit-notes", img: ICON_IMGS.creditnote },
    { label: "Delivery Challans", screen: "module-delivery-challans", img: ICON_IMGS.challan }
  ];

  const moreOptions = [
    { label: "Purchases", screen: "purchases", img: ICON_IMGS.purchases },
    { label: "Payments Made", screen: "payments-made", img: ICON_IMGS.paymentsMade },
    { label: "Digital Signature", screen: "digital-signature", img: ICON_IMGS.digitalSign, badge: "New" },
    { label: "Inventory", screen: "inventory", img: ICON_IMGS.inventory },
    { label: "Ledgers", screen: "ledgers", img: ICON_IMGS.ledgers },
    { label: "Reports", screen: "reports", img: ICON_IMGS.reports },
    { label: "Expenses", screen: "expenses", img: ICON_IMGS.expenses },
    { label: "Job Work", screen: "module-job-work", img: ICON_IMGS.jobWork, badge: "New" }
  ];

  container.innerHTML = `
    <header class="home-header">
      <div class="home-header-row">
        <button type="button" class="icon-btn-flat" id="openDrawerBtn" aria-label="Open menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="20" y2="6"/><line x1="3" y1="12" x2="15" y2="12"/><line x1="3" y1="18" x2="10" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${esc(biz.name || "Nest Books")}</span>
          </div>
          <div class="gst-status-pill ${isGstReg ? "reg" : "unreg"}">
            ${isGstReg ? `GST · ${esc(biz.gstin)}` : "Unregistered"}
          </div>
        </button>

        <button type="button" class="header-create-link" id="topCreateInvBtn">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${SVG.editBox}</svg>
          <span>Create Invoice</span>
        </button>
      </div>
    </header>

    <div class="page-body">
      <section class="primary-cards-grid">
        <button type="button" class="primary-card" data-nav="invoices">
          ${primaryCardImgIcon(ICON_IMGS.invoices, "Invoices")}
          <div class="primary-card-footer"><span>Invoices</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${primaryCardImgIcon(ICON_IMGS.retail, "Retail")}
          <div class="primary-card-footer"><span>Retail</span><span class="arrow">→</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${primaryCardImgIcon(ICON_IMGS.quotation, "Quotation")}
          <div class="primary-card-footer"><span>Quotation</span><span class="arrow">→</span></div>
        </button>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">Quick Actions</h2>
        </div>
        <div class="action-grid-4">
          ${quickActions.map(a => `
            <button type="button" class="action-tile" data-nav="${a.screen}">
              ${a.badge ? `<span class="badge-new">${a.badge}</span>` : ""}
              ${iconImageCircle(a.img, esc(a.label))}
              <span class="tile-label">${esc(a.label)}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:16px">More Options</h2>
          <button type="button" class="section-link" data-nav="all-modules">View All</button>
        </div>
        <div class="action-grid-4">
          ${moreOptions.map(a => `
            <button type="button" class="action-tile" data-nav="${a.screen}">
              ${a.badge ? `<span class="badge-new">${a.badge}</span>` : ""}
              ${iconImageCircle(a.img, esc(a.label))}
              <span class="tile-label">${esc(a.label)}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section id="homeCapitalBanner" style="background:linear-gradient(135deg,#fffef8 0%,#fef3c7 100%);border:1px solid #fde68a;border-radius:16px;padding:16px 14px;box-shadow:0 4px 14px rgba(15,23,42,0.06);display:grid;grid-template-columns:1.25fr 0.75fr;gap:10px;align-items:center">
        <div>
          <div style="display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#78350f;margin-bottom:6px">
            <span style="width:16px;height:16px;border-radius:50%;background:#f5c518;display:inline-flex;align-items:center;justify-content:center;font-size:10px">₹</span>
            <span>Nest Books Capital</span>
          </div>
          <div style="font-size:18px;font-weight:800;line-height:1.2;color:#1c1917">Quick Loans<br>by Nest Books Capital</div>
          <div style="display:flex;flex-wrap:wrap;gap:4px;margin:8px 0">
            <span style="background:#fff;border:1px solid #e5e7eb;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:600;color:#334155">Salary Advance</span>
            <span style="background:#fff;border:1px solid #e5e7eb;border-radius:999px;padding:2px 8px;font-size:10px;font-weight:600;color:#334155">Small Business Loans</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:4px;font-size:11px;color:#44403c;margin-bottom:10px">
            <div><span style="color:#9a3412;font-weight:700">✓</span> Quick Approvals</div>
            <div><span style="color:#9a3412;font-weight:700">✓</span> Interest Rates Starting at <strong>3%*</strong></div>
            <div><span style="color:#9a3412;font-weight:700">✓</span> 100% Digital Process</div>
          </div>
          <button type="button" id="homeApplyLoanBtn" style="background:#f5c518;color:#111827;border-radius:8px;padding:7px 14px;font-size:11px;font-weight:800;letter-spacing:0.3px">APPLY NOW →</button>
        </div>
        <div style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px">
          <div style="width:86px;height:108px;border-radius:16px;background:linear-gradient(180deg,#dbeafe 0%,#fef3c7 100%);border:2px solid #fff;box-shadow:0 6px 16px rgba(0,0,0,0.08);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:8px;text-align:center">
            <span style="font-size:34px">💼</span>
            <span style="font-size:10px;font-weight:700;color:#1e3a8a;margin-top:4px">Instant Business Credit</span>
          </div>
          <div style="background:#fff;border:1.5px solid #9a3412;border-radius:999px;padding:3px 8px;font-size:9px;font-weight:700;color:#7c2d12;text-align:center">✓ Verified NBFC Partners</div>
        </div>
      </section>
    </div>

    <button type="button" class="fab-create-invoice" id="fabCreateInvBtn">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${SVG.editBox}</svg>
      <span>Create Invoice</span>
    </button>
    <button type="button" id="homeAiFabBtn" aria-label="Nest AI Assistant" style="position:fixed;right:16px;bottom:76px;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 30% 30%,#a855f7,#312e81);color:#fff;font-size:20px;box-shadow:0 8px 20px rgba(49,46,129,0.4);display:flex;align-items:center;justify-content:center;z-index:25">✦</button>
  `;

  const bindClick = (id, fn) => {
    const el = container.querySelector(`#${id}`) || document.getElementById(id);
    if (el) el.onclick = fn;
  };
  bindClick("openDrawerBtn", () => ctx.openDrawer());
  bindClick("openCompanySwitchBtn", () => openCompanySwitcherSheet(ctx));
  bindClick("topCreateInvBtn", () => ctx.navigate("invoice-create"));
  bindClick("fabCreateInvBtn", () => ctx.navigate("invoice-create"));
  bindClick("homeApplyLoanBtn", () => openSheet({
    title: "Nest Books Capital",
    html: `<p class="text-sm" style="line-height:1.5;color:#334155">Apply for working capital, salary advance, or small business loans with 100% digital verification.</p>
      <form id="loanReqForm">
        <div class="field"><label>Required Loan Amount (₹)</label><input class="input" type="number" name="amount" placeholder="e.g. 200000" required></div>
        <div class="field"><label>Business Contact Number</label><input class="input" type="tel" name="phone" value="${esc(biz.phone || "")}" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Request Callback</button>
      </form>`,
    onOpen: () => {
      const f = document.getElementById("loanReqForm");
      if (f) f.onsubmit = (e) => {
        e.preventDefault();
        closeSheet();
        toast("Loan callback request submitted");
      };
    }
  }));
  bindClick("homeAiFabBtn", () => openSheet({
    title: "Nest AI Assistant",
    html: `<div style="display:flex;flex-direction:column;gap:8px">
      <button type="button" class="btn btn-outline" id="aiInvBtn">Create Tax / Retail Invoice</button>
      <button type="button" class="btn btn-outline" id="aiPurBtn">Scan Purchase Bill with Nest AI</button>
      <button type="button" class="btn btn-outline" id="aiRepBtn">Open GST &amp; Business Reports</button>
    </div>`,
    onOpen: () => {
      const iBtn = document.getElementById("aiInvBtn");
      const pBtn = document.getElementById("aiPurBtn");
      const rBtn = document.getElementById("aiRepBtn");
      if (iBtn) iBtn.onclick = () => { closeSheet(); ctx.navigate("invoice-create"); };
      if (pBtn) pBtn.onclick = () => { closeSheet(); ctx.navigate("purchases"); };
      if (rBtn) rBtn.onclick = () => { closeSheet(); ctx.navigate("reports"); };
    }
  }));

  container.querySelectorAll("[data-nav]").forEach((el) => {
    el.onclick = () => {
      const target = el.dataset.nav;
      if (target === "module-einvoice" && !isEinvoiceLinked(ctx)) {
        openEinvoiceOneTimeSetupSheet(ctx);
        return;
      }
      if (target === "module-eway-bill" && !isEwayLinked(ctx)) {
        openEwayOneTimeSetupSheet(ctx);
        return;
      }
      ctx.navigate(target);
    };
  });
}

export function renderAllModulesScreen(container, ctx) {
  const groups = [
    {
      title: "Sales & Invoicing",
      items: [
        ["Tax Invoices", "invoices", ICON_IMGS.invoices],
        ["Retail Invoices", "retail", ICON_IMGS.retail],
        ["Quotations", "quotations", ICON_IMGS.quotation],
        ["Proforma Invoices", "module-proforma", ICON_IMGS.proforma],
        ["Delivery Challans", "module-delivery-challans", ICON_IMGS.challan],
        ["Payment Receipts", "payment-receipts", ICON_IMGS.receipts],
        ["Credit Notes", "module-credit-notes", ICON_IMGS.creditnote],
        ["Sales Debit Notes", "module-sales-debit-note", ICON_IMGS.debitnote],
        ["Sales Orders", "sales-orders", ICON_IMGS.invoices],
        ["e-Invoice", "module-einvoice", ICON_IMGS.einvoice],
        ["e-Way Bills", "module-eway-bill", ICON_IMGS.eway],
        ["Export Invoices", "module-export-invoice", ICON_IMGS.proforma],
        ["Recurring Invoices", "module-recurring-invoices", ICON_IMGS.autosync],
        ["Refund Vouchers", "module-refund-vouchers", ICON_IMGS.receipts]
      ]
    },
    {
      title: "Purchases & Expenses",
      items: [
        ["Purchase Invoices", "purchases", ICON_IMGS.purchases],
        ["Purchase Orders", "purchase-orders", ICON_IMGS.purchases],
        ["Debit Notes", "module-debit-notes", ICON_IMGS.debitnote],
        ["Payments Made", "payments-made", ICON_IMGS.paymentsMade],
        ["Vendor Refunds", "vendor-refund-vouchers", ICON_IMGS.paymentsMade],
        ["Expenses", "expenses", ICON_IMGS.expenses]
      ]
    },
    {
      title: "Inventory, Masters & Finance",
      items: [
        ["Business Overview", "dashboard", ICON_IMGS.reports],
        ["Inventory & Stock", "inventory", ICON_IMGS.inventory],
        ["Party Ledgers", "ledgers", ICON_IMGS.ledgers],
        ["Masters (Party & Item)", "masters", ICON_IMGS.retail],
        ["Banking & Cash", "banking", ICON_IMGS.expenses],
        ["Accounting", "accounting", ICON_IMGS.ledgers],
        ["Financial Reports", "reports", ICON_IMGS.reports],
        ["Job Work", "module-job-work", ICON_IMGS.jobWork],
        ["Digital Signature", "digital-signature", ICON_IMGS.digitalSign],
        ["Manage Staff", "staff", ICON_IMGS.paymentsMade],
        ["GST Filing", "gst-filing", ICON_IMGS.einvoice],
        ["Restore Deleted Docs", "restore-deleted", ICON_IMGS.autosync]
      ]
    }
  ];

  container.innerHTML = `
    <div class="sub-header yellow-top">
      <div class="sub-header-left">
        <button type="button" class="icon-btn-circle" id="backAllModBtn">←</button>
        <h1>All Nest Books Modules</h1>
      </div>
    </div>
    <div class="page-body">
      ${groups.map(g => `
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:12px">${esc(g.title)}</h2>
          <div class="action-grid-3">
            ${g.items.map(([label, nav, img]) => `
              <button type="button" class="action-tile" data-nav="${nav}">
                ${iconImageCircle(img, esc(label))}
                <span class="tile-label">${esc(label)}</span>
              </button>
            `).join("")}
          </div>
        </section>
      `).join("")}
    </div>
  `;

  document.getElementById("backAllModBtn").onclick = () => ctx.back();
  container.querySelectorAll("[data-nav]").forEach((el) => {
    el.onclick = () => {
      const target = el.dataset.nav;
      if (target === "module-einvoice" && !isEinvoiceLinked(ctx)) {
        openEinvoiceOneTimeSetupSheet(ctx);
        return;
      }
      if (target === "module-eway-bill" && !isEwayLinked(ctx)) {
        openEwayOneTimeSetupSheet(ctx);
        return;
      }
      ctx.navigate(target);
    };
  });
}

export function openCompanySwitcherSheet(ctx) {
  const list = ctx.boot?.businesses || [];
  const activeId = ctx.boot?.business?.id;
  openSheet({
    title: "Switch or Add Business",
    html: `
      <div style="display:flex;flex-direction:column;gap:8px;margin-bottom:16px">
        ${list.map(b => `
          <button type="button" class="doc-card switch-biz-row" data-id="${b.id}" style="flex-direction:row;align-items:center;justify-content:space-between;border-color:${b.id === activeId ? "#171022" : "#e5e7eb"}">
            <div>
              <div class="fw-700">${esc(b.name)}</div>
              <div class="text-xs muted">${esc(b.state || "India")} · ${b.gstin ? esc(b.gstin) : "Unregistered"}</div>
            </div>
            ${b.id === activeId ? '<span class="chip chip-paid">Active</span>' : '<span class="text-xs fw-700" style="color:#2563eb">Select</span>'}
          </button>
        `).join("")}
      </div>
      <details>
        <summary style="font-weight:700;color:#2563eb;cursor:pointer;padding:6px 0">+ Create New Company</summary>
        <form id="addCompanyForm" style="margin-top:10px">
          <div class="field"><label>Business Name</label><input class="input" name="name" required></div>
          <div class="row-2">
            <div class="field"><label>State</label><select class="select" name="state">${INDIAN_STATES.map(s => `<option ${s === "Maharashtra" ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
            <div class="field"><label>GSTIN (Optional)</label><input class="input" name="gstin" placeholder="27AAB..."></div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%">Create &amp; Switch</button>
        </form>
      </details>`,
    onOpen: () => {
      document.querySelectorAll(".switch-biz-row").forEach((btn) => {
        btn.onclick = async () => {
          const bid = Number(btn.dataset.id);
          await api("/api/auth/switch-business", { method: "POST", body: JSON.stringify({ business_id: bid }) }).catch(() => {});
          apiState.businessId = String(bid);
          await store.setBusinessId(apiState.businessId);
          closeSheet();
          toast("Switched active business");
          await ctx.reloadBoot();
          ctx.rerender();
        };
      });
      const form = document.getElementById("addCompanyForm");
      if (form) {
        form.onsubmit = async (e) => {
          e.preventDefault();
          const data = Object.fromEntries(new FormData(form).entries());
          const created = await api("/api/businesses", { method: "POST", body: JSON.stringify(data) });
          apiState.businessId = String(created.id);
          await store.setBusinessId(apiState.businessId);
          closeSheet();
          toast("New business created");
          await ctx.reloadBoot();
          ctx.rerender();
        };
      }
    }
  });
}
