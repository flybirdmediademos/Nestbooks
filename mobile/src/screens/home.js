import { api, apiState } from "../core/api.js";
import { store } from "../core/storage.js";
import { esc, rupeeCompact, openSheet, closeSheet, toast } from "../core/utils.js";
import { iconCircle, primaryCardIcon, SVG } from "../core/svgIcons.js";
import { INDIAN_STATES } from "../core/config.js";

export async function renderHomeScreen(container, ctx) {
  const biz = ctx.boot?.business || {};
  const isGstReg = Boolean((biz.gstin || "").trim());

  const quickActions = [
    { label: "e-Invoice", screen: "module-einvoice", bg: "#EFF6FF", color: "#2563EB", svg: SVG.qr },
    { label: "e-Way Bills", screen: "module-eway-bill", bg: "#FFF7ED", color: "#EA580C", svg: SVG.truck },
    { label: "Auto-Sync Invoice", screen: "tax-settings", bg: "#ECFDF5", color: "#16A34A", svg: SVG.sync, badge: "NEW" },
    { label: "Proforma Invoices", screen: "module-proforma", bg: "#F5F3FF", color: "#7C3AED", svg: SVG.doc },
    { label: "Payment Receipts", screen: "payment-receipts", bg: "#F0FDF4", color: "#15803D", svg: SVG.receipt },
    { label: "Debit Notes", screen: "module-debit-notes", bg: "#FEF2F2", color: "#DC2626", svg: SVG.note },
    { label: "Credit Notes", screen: "module-credit-notes", bg: "#ECFEFF", color: "#0891B2", svg: SVG.note },
    { label: "Delivery Challans", screen: "module-delivery-challans", bg: "#FEFCE8", color: "#CA8A04", svg: SVG.truck }
  ];

  const moreOptions = [
    { label: "Purchases", screen: "purchases", bg: "#FFF7ED", color: "#EA580C", svg: SVG.bag },
    { label: "Payments Made", screen: "payments-made", bg: "#FEF2F2", color: "#DC2626", svg: SVG.wallet },
    { label: "Digital Signature", screen: "digital-signature", bg: "#EFF6FF", color: "#2563EB", svg: SVG.shield, badge: "NEW" },
    { label: "Inventory", screen: "inventory", bg: "#F0FDF4", color: "#16A34A", svg: SVG.box },
    { label: "Ledgers", screen: "ledgers", bg: "#F5F3FF", color: "#7C3AED", svg: SVG.book },
    { label: "Reports", screen: "reports", bg: "#ECFEFF", color: "#0891B2", svg: SVG.chart },
    { label: "Expenses", screen: "expenses", bg: "#FEFCE8", color: "#B45309", svg: SVG.rupee },
    { label: "Job Work", screen: "module-job-work", bg: "#F3F4F6", color: "#374151", svg: SVG.wrench, badge: "NEW" }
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
        <button type="button" class="icon-btn-circle" id="openDrawerBtn" aria-label="Open menu">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
        </button>

        <button type="button" class="company-trigger" id="openCompanySwitchBtn">
          <div class="company-title-line">
            <span class="company-title-text">${esc(biz.name || "Nest Books Business")}</span>
            <span style="font-size:12px">▾</span>
          </div>
          <div class="gst-status-badge">
            <span class="gst-dot ${isGstReg ? "" : "unreg"}"></span>
            <span>${isGstReg ? `GST Registered · ${esc(biz.gstin)}` : "GST Unregistered"}</span>
          </div>
        </button>

        <button type="button" class="header-cta" id="topCreateInvBtn">+ Create</button>
      </div>
    </header>

    <div class="page-body">
      <section class="primary-cards-grid">
        <button type="button" class="primary-card" data-nav="invoices">
          ${primaryCardIcon(SVG.doc, "#EFF6FF", "#2563EB")}
          <div class="primary-card-title">Invoices <span>›</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="retail">
          ${primaryCardIcon(SVG.bag, "#FFF7ED", "#EA580C")}
          <div class="primary-card-title">Retail <span>›</span></div>
        </button>
        <button type="button" class="primary-card" data-nav="quotations">
          ${primaryCardIcon(SVG.quote, "#FDF2F8", "#DB2777")}
          <div class="primary-card-title">Quotations <span>›</span></div>
        </button>
      </section>

      <section class="overview-strip" id="overviewCardBtn">
        <div class="flex-between">
          <div>
            <div class="text-xs" style="color:#f5c518;font-weight:700">BUSINESS OVERVIEW</div>
            <div style="font-size:15px;font-weight:800;margin-top:2px">Live Books Snapshot</div>
          </div>
          <button type="button" class="btn btn-sm" style="background:#f5c518;color:#171022;font-weight:800" data-nav="dashboard">Full Dashboard ›</button>
        </div>
        <div class="overview-kpis">
          <div class="kpi-pill">
            <span>You Will Receive</span>
            <strong>${summary ? rupeeCompact(summary.kpis?.receivables ?? 0) : "—"}</strong>
          </div>
          <div class="kpi-pill">
            <span>You Will Pay</span>
            <strong>${summary ? rupeeCompact(summary.kpis?.payables ?? 0) : "—"}</strong>
          </div>
          <div class="kpi-pill">
            <span>Cash &amp; Bank</span>
            <strong>${summary ? rupeeCompact(summary.kpis?.cash_bank ?? 0) : "—"}</strong>
          </div>
          <div class="kpi-pill">
            <span>GST to Pay</span>
            <strong>${summary ? rupeeCompact(summary.kpis?.gst_payable ?? 0) : "—"}</strong>
          </div>
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title">Quick Actions</h2>
          <button type="button" class="section-link" data-nav="all-modules">All Docs ›</button>
        </div>
        <div class="action-grid-4">
          ${quickActions.map(a => `
            <button type="button" class="action-tile" data-nav="${a.screen}">
              ${a.badge ? `<span class="badge-new">${a.badge}</span>` : ""}
              ${iconCircle(a.svg, a.bg, a.color)}
              <span class="tile-label">${esc(a.label)}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title">More Options</h2>
          <button type="button" class="section-link" data-nav="all-modules">View All ›</button>
        </div>
        <div class="action-grid-4">
          ${moreOptions.map(a => `
            <button type="button" class="action-tile" data-nav="${a.screen}">
              ${a.badge ? `<span class="badge-new">${a.badge}</span>` : ""}
              ${iconCircle(a.svg, a.bg, a.color, "soft-square")}
              <span class="tile-label">${esc(a.label)}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="section-card">
        <div class="section-head">
          <h2 class="section-title">Core Management</h2>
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

    <button type="button" class="fab-create-invoice" id="fabCreateInvBtn">+ Create Invoice</button>
  `;

  document.getElementById("openDrawerBtn").onclick = () => ctx.openDrawer();
  document.getElementById("openCompanySwitchBtn").onclick = () => openCompanySwitcherSheet(ctx);
  document.getElementById("topCreateInvBtn").onclick = () => ctx.navigate("invoice-create");
  document.getElementById("fabCreateInvBtn").onclick = () => ctx.navigate("invoice-create");

  container.querySelectorAll("[data-nav]").forEach((el) => {
    el.onclick = () => ctx.navigate(el.dataset.nav);
  });
}

export function renderAllModulesScreen(container, ctx) {
  const groups = [
    {
      title: "Sales & Invoicing",
      items: [
        ["Tax Invoices", "invoices", SVG.doc],
        ["Retail Invoices", "retail", SVG.bag],
        ["Quotations", "quotations", SVG.quote],
        ["Proforma Invoices", "module-proforma", SVG.doc],
        ["Delivery Challans", "module-delivery-challans", SVG.truck],
        ["Payment Receipts", "payment-receipts", SVG.receipt],
        ["Credit Notes", "module-credit-notes", SVG.note],
        ["Sales Debit Notes", "module-sales-debit-note", SVG.note],
        ["Sales Orders", "sales-orders", SVG.doc],
        ["e-Invoice", "module-einvoice", SVG.qr],
        ["e-Way Bills", "module-eway-bill", SVG.truck],
        ["Export Invoices", "module-export-invoice", SVG.doc],
        ["Recurring Invoices", "module-recurring-invoices", SVG.sync],
        ["Refund Vouchers", "module-refund-vouchers", SVG.receipt]
      ]
    },
    {
      title: "Purchases & Expenses",
      items: [
        ["Purchase Invoices", "purchases", SVG.bag],
        ["Purchase Orders", "purchase-orders", SVG.bag],
        ["Debit Notes", "module-debit-notes", SVG.note],
        ["Payments Made", "payments-made", SVG.wallet],
        ["Vendor Refunds", "vendor-refund-vouchers", SVG.receipt],
        ["Expenses", "expenses", SVG.rupee]
      ]
    },
    {
      title: "Inventory, Masters & Finance",
      items: [
        ["Business Overview", "dashboard", SVG.chart],
        ["Inventory & Stock", "inventory", SVG.box],
        ["Party Ledgers", "ledgers", SVG.book],
        ["Masters (Party & Item)", "masters", SVG.users],
        ["Banking & Cash", "banking", SVG.bank],
        ["Accounting", "accounting", SVG.chart],
        ["Financial Reports", "reports", SVG.chart],
        ["Job Work", "module-job-work", SVG.wrench],
        ["Digital Signature", "digital-signature", SVG.shield],
        ["Manage Staff", "staff", SVG.users],
        ["GST Filing", "gst-filing", SVG.shield],
        ["Restore Deleted Docs", "restore-deleted", SVG.trashRestore]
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
            ${g.items.map(([label, nav, svg]) => `
              <button type="button" class="action-tile" data-nav="${nav}">
                ${iconCircle(svg, "#F3F4F6", "#171022", "soft-square")}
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
    el.onclick = () => ctx.navigate(el.dataset.nav);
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
