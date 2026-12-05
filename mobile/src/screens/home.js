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

  let summary = null;
  try {
    summary = await api("/api/dashboard");
  } catch {
    summary = null;
  }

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

      <section class="overview-strip">
        <div class="flex-between">
          <div>
            <div class="text-xs" style="color:#f5c518;font-weight:700">BUSINESS OVERVIEW</div>
            <div style="font-size:15px;font-weight:800;margin-top:2px">Live Books Snapshot</div>
          </div>
          <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022;font-weight:800" data-nav="dashboard">View Report ›</button>
        </div>
        <div class="overview-kpis">
          <div class="kpi-pill"><span>You Will Receive</span><strong>${summary ? rupeeCompact(summary.kpis?.receivables ?? 0) : "—"}</strong></div>
          <div class="kpi-pill"><span>You Will Pay</span><strong>${summary ? rupeeCompact(summary.kpis?.payables ?? 0) : "—"}</strong></div>
          <div class="kpi-pill"><span>Cash &amp; Bank</span><strong>${summary ? rupeeCompact(summary.kpis?.cash_bank ?? 0) : "—"}</strong></div>
          <div class="kpi-pill"><span>GST to Pay</span><strong>${summary ? rupeeCompact(summary.kpis?.gst_payable ?? 0) : "—"}</strong></div>
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title" style="font-size:15px">Workspace &amp; Compliance</h2>
        </div>
        <div class="action-grid-3">
          <button type="button" class="action-tile" data-nav="banking">${iconCircle(SVG.bank, "#EFF6FF", "#1D4ED8")}<span class="tile-label">Banking</span></button>
          <button type="button" class="action-tile" data-nav="accounting">${iconCircle(SVG.chart, "#F5F3FF", "#6D28D9")}<span class="tile-label">Accounting</span></button>
          <button type="button" class="action-tile" data-nav="masters">${iconCircle(SVG.users, "#ECFEFF", "#0E7490")}<span class="tile-label">Masters</span></button>
          <button type="button" class="action-tile" data-nav="staff">${iconCircle(SVG.users, "#FEF3C7", "#B45309")}<span class="tile-label">Manage Staff</span></button>
          <button type="button" class="action-tile" data-nav="gst-filing">${iconCircle(SVG.shield, "#ECFDF5", "#059669")}<span class="tile-label">GST Filing</span></button>
          <button type="button" class="action-tile" data-nav="restore-deleted">${iconCircle(SVG.trashRestore, "#FEF2F2", "#DC2626")}<span class="tile-label">Restore Deleted</span></button>
        </div>
      </section>
    </div>

    <button type="button" class="fab-create-invoice" id="fabCreateInvBtn">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${SVG.editBox}</svg>
      <span>Create Invoice</span>
    </button>
  `;

  document.getElementById("openDrawerBtn").onclick = () => ctx.openDrawer();
  document.getElementById("openCompanySwitchBtn").onclick = () => openCompanySwitcherSheet(ctx);
  document.getElementById("topCreateInvBtn").onclick = () => ctx.navigate("invoice-create");
  document.getElementById("fabCreateInvBtn").onclick = () => ctx.navigate("invoice-create");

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
