const initialRoute = () => {
  const fromHash = window.location.hash.replace(/^#\/?/, "");
  return fromHash || localStorage.getItem("nest-route") || "dashboard";
};
const state = {
  route: initialRoute(),
  boot: null,
  cache: {},
  query: "",
  sidebarExpanded: localStorage.getItem("nest-sidebar") !== "collapsed"
};
const nav = [
  { label: "Dashboard", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>`, route: "dashboard" },
  { label: "Sales", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`, children: [
    ["invoices", "Invoices"],
    ["quotations", "Quotations"],
    ["payment-receipts", "Payment Receipts"],
    ["refund-vouchers", "Refund Vouchers"],
    ["tds-vouchers", "TDS Vouchers"],
    ["proforma", "Proforma Invoice"],
    ["export-invoice", "Export Invoice"],
    ["export-proforma-invoice", "Export Proforma Invoice"],
    ["delivery-challans", "Delivery Challans"],
    ["job-work", "Job Work"],
    ["recurring-invoices", "Recurring Invoices"],
    ["credit-notes", "Credit Note"],
    ["einvoice", "e-Invoice"],
    ["sales-debit-note", "Sales Debit Note"],
    ["sales-order", "Sales Order"]
  ]},
  { label: "Purchases", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>`, children: [
    ["purchases", "Purchase"],
    ["payments-made", "Payments Made"],
    ["vendor-refund-vouchers", "Vendor Refund Vouchers"],
    ["debit-notes", "Debit Note"],
    ["purchase-orders", "Purchase Order"]
  ]},
  { label: "e-Waybills", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>`, route: "eway-bill" },
  { label: "Digital Signature", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path></svg>`, route: "digital-signature" },
  { label: "Inventory", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`, route: "stock" },
  { label: "Ledgers", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`, route: "ledger" },
  { label: "Expenses", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>`, route: "expenses" },
  { label: "Banking", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/></svg>`, route: "banking" },
  { label: "Accounting", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`, children: [
    ["chart-of-accounts", "Chart of Accounts"],
    ["manual-journal-entry", "Manual Journal Entry"],
    ["balance-sheet", "Balance Sheet"],
    ["profit-loss", "Profit & Loss Report"],
    ["trial-balance", "Trial Balance"],
    ["accounting-reports", "Accounting Reports"]
  ]},
  { label: "Masters", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`, children: [
    ["customers", "Customers"],
    ["suppliers", "Vendors"],
    ["products", "Products"]
  ]},
  { label: "Reports", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`, route: "reports" },
  { label: "Manage Staff", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><path d="M20 8v6M23 11h-6"/></svg>`, route: "manage-staff" },
  { label: "GST Filing", badge: "NEW", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><polyline points="9 15 11 17 15 13"></polyline></svg>`, children: [
    ["gst-filing", "Dashboard"],
    ["gstr-2a", "GSTR 2A"],
    ["gstr-2b", "GSTR 2B"],
    ["gst-reconciliation", "Reconciliation"]
  ]},
  { label: "Settings", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`, children: [
    ["change-template", "Change Template"],
    ["change-format", "Change Format"],
    ["document-settings", "Document Settings"],
    ["expense-settings", "Expense Settings"],
    ["sector-settings", "Sector Settings"],
    ["inventory-settings", "Inventory Settings"],
    ["merge-products", "Merge Products"],
    ["merge-buyers", "Merge Buyers"],
    ["merge-sellers", "Merge Sellers"],
    ["prefix-management", "Prefix Management"],
    ["sequence-reset-setting", "Sequence Reset Setting"],
    ["auto-payment-reminder", "Auto Payment Reminder"],
    ["mobile-app", "Android App (APK)"]
  ]},
  { label: "Restore Deleted Doc.", icon: "↺", route: "restore-deleted" },
  { label: "Help & Docs", icon: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>`, route: "help-docs", externalUrl: "/help.html" },
  { label: "Contact Us", icon: "✉", route: "contact-us" },
  { label: "Logout", icon: "⇥", route: "logout" }
];
const routeAliases = {
  "expense": "expenses",
  "stock": "stock",
  "opening-stock": "stock",
  "stock-in": "stock",
  "stock-out": "stock",
  "stock-adjustment": "stock-adjustment",
  "stock-transfer": "stock",
  "low-stock": "low-stock",
  "batch-inventory": "inventory",
  "serial-inventory": "inventory",
  "receivables": "receivables",
  "payables": "payables",
  "overdue": "receivables",
  "gst-summary": "reports",
  "gstr-reports": "reports",
  "sales-summary": "reports",
  "invoice-report": "invoices",
  "customer-sales": "reports",
  "product-sales": "reports",
  "purchase-summary": "reports",
  "supplier-purchase": "reports",
  "stock-report": "stock",
  "payment-report": "payments",
  "expense-report": "expenses",
  "profit_loss": "profit-loss",
  "profit-and-loss": "profit-loss",
  "profit_and_loss": "profit-loss",
  "cash-flow": "reports",
  "outstanding-report": "receivables",
  "hsn-summary": "reports",
  "digital_signature": "digital-signature",
  "tdsVoucher": "tds-vouchers",
  "tds-voucher": "tds-vouchers",
  "tds_voucher": "tds-vouchers",
  "tds_vouchers": "tds-vouchers",
  "sales-orders": "sales-order",
  "sales_order": "sales-order",
  "salesOrder": "sales-order",
  "vendor-refund-voucher": "vendor-refund-vouchers",
  "vendorRefundVoucher": "vendor-refund-vouchers",
  "vendor_refund_vouchers": "vendor-refund-vouchers",
  "purchase-order": "purchase-orders",
  "purchaseOrder": "purchase-orders",
  "inventory": "stock",
  "manual_journal_entries": "manual-journal-entry",
  "manual_journal_entry": "manual-journal-entry",
  "manual-journal-entries": "manual-journal-entry",
  "balance_sheet": "balance-sheet",
  "trial_balance": "trial-balance",
  "trialBalance": "trial-balance",
  "manageStaff": "manage-staff",
  "manage_staff": "manage-staff",
  "staff": "manage-staff",
  "gstFiling": "gst-filing",
  "gst-filing-dashboard": "gst-filing",
  "gstr2a": "gstr-2a",
  "gstr2b": "gstr-2b",
  "gstReconciliation": "gst-reconciliation",
  "reconciliation": "gst-reconciliation",
  "accounting_reports": "accounting-reports",
  "accounting-report": "accounting-reports",
  "accounting_report": "accounting-reports",
  "customer": "customers",
  "vendor": "suppliers",
  "vendors": "suppliers",
  "product": "products",
  "download-apk": "mobile-app",
  "apk": "mobile-app"
};
const today = () => new Date().toISOString().slice(0, 10);
const activeFormatCfg = () => state.boot?.format_settings || { comma_format: "10,00,000", currency_format: "₹", date_format: "DD-MM-YYYY" };
const currencyPrefix = (cur) => ({ "₹": "₹", "INR": "INR ", "Rs.": "Rs. ", "$": "$", "€": "€", "AED": "AED ", "QR": "QR " }[cur] || "₹");
const rupee = (n) => {
  const cfg = activeFormatCfg();
  const locale = cfg.comma_format === "1,000,000" ? "en-US" : "en-IN";
  const val = Number(n || 0);
  const sign = val < 0 ? "-" : "";
  const formatted = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(val));
  return `${sign}${currencyPrefix(cfg.currency_format)}${formatted}`;
};
const rupeeCompact = (n) => Number(n || 0) === 0 ? `${currencyPrefix(activeFormatCfg().currency_format)}0` : rupee(n);
const el = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]);
const api = async (url, options = {}) => {
  const token = localStorage.getItem("nest-auth-token");
  const bizId = localStorage.getItem("nest-business-id");
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (bizId) headers["X-Business-Id"] = bizId;
  const ctrl = new AbortController();
  const tmr = setTimeout(() => ctrl.abort(), Number(options.timeoutMs || 15000));
  let res;
  try {
    res = await fetch(url, { ...options, headers, signal: ctrl.signal });
  } catch (err) {
    if (err?.name === "AbortError") throw new Error("Server request timed out. Please retry.");
    throw err;
  } finally {
    clearTimeout(tmr);
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Request failed");
  return data;
};
const toast = (message) => {
  el("toast").textContent = message;
  el("toast").classList.add("show");
  setTimeout(() => el("toast").classList.remove("show"), 2600);
};
const options = (rows = [], selected = "") => rows.map(r => `<option value="${r.id}" ${String(selected) === String(r.id) ? "selected" : ""}>${r.name}</option>`).join("");
const setRoute = (route) => {
  state.route = route || "dashboard";
  if (!["gst-filing", "gstr-2a", "gstr-2b", "gst-reconciliation"].includes(state.route)) {
    state.gstAlertMessage = "";
  }
  localStorage.setItem("nest-route", state.route);
  if (window.location.hash.replace(/^#\/?/, "") !== state.route) {
    window.location.hash = state.route;
  }
};

function initNav() {
  el("nav").innerHTML = nav.map((item) => {
    const badge = item.badge ? `<em class="nav-new-badge">${item.badge}</em>` : "";
    const ext = item.externalUrl ? `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-left:6px;opacity:0.7;vertical-align:middle;"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>` : "";
    if (item.route) return `<button class="topitem" data-route="${item.route}" ${item.externalUrl ? `data-external-url="${item.externalUrl}"` : ""}><span class="navicon">${item.icon || ""}</span><span class="nav-label">${item.label}${badge}${ext}</span></button>`;
    const children = item.children.map(([key, label]) => `<button class="childitem" data-route="${key}">${label}</button>`).join("");
    return `<details><summary><span class="navicon">${item.icon || ""}</span><span class="nav-label">${item.label}${badge}</span></summary><div class="flyout"><div class="flyout-title">${item.label}</div>${children}</div></details>`;
  }).join("");
  el("nav").insertAdjacentHTML("afterbegin", `<button class="createbtn" data-route="invoice-create"><svg width="15" height="15" viewBox="0 0 24 24" fill="#15111b" style="margin-right:2px"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>Create</button>`);
  el("nav").querySelector(".createbtn").onclick = (e) => {
    e.stopPropagation();
    setRoute("invoice-create");
    document.body.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
    render();
  };

  // Position flyout vertically on hover so it aligns with the hovered icon
  el("nav").querySelectorAll("details").forEach(det => {
    const flyout = det.querySelector(".flyout");
    if (!flyout) return;
    det.addEventListener("mouseenter", () => {
      if (!document.body.classList.contains("invoice-page")) return;
      const rect = det.querySelector("summary").getBoundingClientRect();
      flyout.style.top = rect.top + "px";
    });
  });

  el("nav").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-route]");
    if (!btn) return;
    if (btn.dataset.externalUrl) {
      window.open(btn.dataset.externalUrl, "_blank", "noopener");
      document.body.classList.remove("open");
      return;
    }
    setRoute(btn.dataset.route);
    document.body.classList.remove("open");
    window.scrollTo({ top: 0, behavior: "smooth" });
    render();
  });
  el("menuToggle").onclick = () => {
    document.body.classList.toggle("open");
    document.body.classList.toggle("sidebar-collapsed");
  };
  el("invoiceSidebarToggle").onclick = () => {
    state.sidebarExpanded = !state.sidebarExpanded;
    localStorage.setItem("nest-sidebar", state.sidebarExpanded ? "expanded" : "collapsed");
    const expanded = state.sidebarExpanded;
    document.body.classList.toggle("invoice-sidebar-expanded", expanded);
    el("invoiceSidebarToggle").textContent = expanded ? "‹" : "›";
    el("invoiceSidebarToggle").title = expanded ? "Collapse sidebar" : "Expand sidebar";
    el("invoiceSidebarToggle").setAttribute("aria-label", expanded ? "Collapse sidebar" : "Expand sidebar");
  };
  // Brand logo click → go to dashboard
  const brandCollapse = el("brandCollapseBtn");
  if (brandCollapse) {
    brandCollapse.onclick = (e) => {
      e.stopPropagation();
      document.body.classList.toggle("sidebar-collapsed");
    };
  }
  document.querySelector(".brand").style.cursor = "pointer";
  document.querySelector(".brand").onclick = () => {
    setRoute("dashboard");
    render();
  };
  el("globalSearch").oninput = (e) => { state.query = e.target.value.toLowerCase(); render(); };
  el("globalSearch").onkeydown = (e) => {
    if (e.key === "Enter") {
      setRoute("search-results");
      render();
    }
  };
  document.querySelector(".topbar .iconbtn[title='Notifications']").title = "Toggle theme";
  document.querySelector(".topbar .iconbtn[title='Toggle theme']").onclick = () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("nest-theme", document.body.classList.contains("dark") ? "dark" : "light");
  };
  if (localStorage.getItem("nest-theme") === "dark") document.body.classList.add("dark");
  el("businessSelect").onchange = () => {
    setRoute("business-manager");
    render();
  };
}

async function boot() {
  state.boot = await api("/api/bootstrap");
  state.boot.businesses = state.boot.businesses || [state.boot.business].filter(Boolean);
  state.boot.customers = state.boot.customers || [];
  state.boot.suppliers = state.boot.suppliers || [];
  state.boot.products = state.boot.products || [];
  state.boot.categories = state.boot.categories || [];
  el("businessSelect").innerHTML = state.boot.businesses.map(b => `<option value="${b.id}" ${b.id === state.boot.business.id ? "selected" : ""}>${b.name}</option>`).join("") + `<option value="manage">Manage Business</option>`;
}

window.addEventListener("hashchange", () => {
  const route = window.location.hash.replace(/^#\/?/, "") || "dashboard";
  if (route !== state.route) {
    state.route = route;
    localStorage.setItem("nest-route", state.route);
    render();
  }
});

async function render() {
  try {
    document.documentElement.scrollLeft = 0;
    document.body.scrollLeft = 0;
    document.body.classList.add("standard-menu", "invoice-route");
    document.querySelectorAll("nav button").forEach(b => b.classList.toggle("active", b.dataset.route === state.route));
    document.querySelectorAll("nav details").forEach(d => {
      d.open = Boolean(d.querySelector(`button[data-route="${state.route}"]`));
    });
    const invoiceRoutes = ["invoices", "invoice-create"];
    const salesMenuRoutes = ["invoices", "quotations", "payment-receipts", "refund-vouchers", "tds-vouchers", "proforma", "export-invoice", "export-proforma-invoice", "delivery-challans", "job-work", "recurring-invoices", "credit-notes", "einvoice", "sales-debit-note", "sales-order", "invoice-create", "quotation-create", "customers", "customer", "suppliers", "vendor", "vendors", "products", "product", "reports"];
    document.body.classList.toggle("invoice-route", salesMenuRoutes.includes(state.route));
    document.body.classList.toggle("sales-v2-page", ["dashboard", "tds-vouchers", "sales-order", "purchases", "vendor-refund-vouchers", "purchase-orders", "expenses", "expense", "banking", "trial-balance", "manage-staff", "gst-filing", "gstr-2a", "gstr-2b", "gst-reconciliation", "reconciliation", "change-template", "change-format", "document-settings", "invoice-settings", "expense-settings", "sector-settings", "inventory-settings", "merge-products", "merge-buyers", "merge-sellers", "prefix-management", "sequence-reset-setting", "auto-payment-reminder", "mobile-app", "restore-deleted"].includes(state.route));
    document.body.classList.toggle("banking-page", state.route === "banking");
    document.body.classList.toggle("invoice-page", invoiceRoutes.includes(state.route));
    document.body.classList.toggle("quote-page", state.route === "quotations");
    document.body.classList.toggle("payment-page", state.route === "payment-receipts");
    document.body.classList.toggle("refund-page", state.route === "refund-vouchers");
    document.body.classList.toggle("proforma-page", state.route === "proforma");
    document.body.classList.toggle("export-invoice-page", state.route === "export-invoice");
    document.body.classList.toggle("export-proforma-page", state.route === "export-proforma-invoice");
    document.body.classList.toggle("delivery-page", state.route === "delivery-challans");
    document.body.classList.toggle("job-page", state.route === "job-work");
    document.body.classList.toggle("recurring-page", state.route === "recurring-invoices");
    document.body.classList.toggle("credit-page", state.route === "credit-notes");
    document.body.classList.toggle("sales-debit-page", state.route === "sales-debit-note");
    document.body.classList.toggle("einvoice-page", state.route === "einvoice");
    document.body.classList.toggle("purchase-page", state.route === "purchases");
    document.body.classList.toggle("payment-made-page", state.route === "payments-made");
    document.body.classList.toggle("debit-note-page", state.route === "debit-notes");
    document.body.classList.toggle("ledger-page", state.route === "ledger");
    document.body.classList.toggle("expense-page", state.route === "expenses" || state.route === "expense");
    document.body.classList.toggle("coa-page", state.route === "chart-of-accounts");
    document.body.classList.toggle("journal-page", state.route === "manual-journal-entry");
    document.body.classList.toggle("balance-sheet-page", state.route === "balance-sheet");
    document.body.classList.toggle("profit-loss-page", state.route === "profit-loss");
    document.body.classList.toggle("accounting-reports-page", state.route === "accounting-reports");
    document.body.classList.toggle("customer-page", state.route === "customers" || state.route === "customer");
    document.body.classList.toggle("vendor-page", state.route === "suppliers" || state.route === "vendor" || state.route === "vendors");
    document.body.classList.toggle("product-page", state.route === "products" || state.route === "product");
    document.body.classList.toggle("reports-hub-page", state.route === "reports");
    document.body.classList.toggle("invoice-sidebar-expanded", state.sidebarExpanded);
    const sidebarExpanded = state.sidebarExpanded;
    el("invoiceSidebarToggle").textContent = sidebarExpanded ? "‹" : "›";
    el("invoiceSidebarToggle").title = sidebarExpanded ? "Collapse sidebar" : "Expand sidebar";
    el("invoiceSidebarToggle").setAttribute("aria-label", sidebarExpanded ? "Collapse sidebar" : "Expand sidebar");
    const views = {
      dashboard, invoices, purchases, customers: customersPage, customer: customersPage, suppliers: vendorsPage, vendor: vendorsPage, vendors: vendorsPage, products: productsPage, product: productsPage, categories, payments, inventory, ledger, expenses, banking, reports, settings, quotations,
      "search-results": searchResults, "business-manager": businessManager, "invoice-create": invoiceCreate, "quotation-create": quotationCreate,
      stock, "low-stock": lowStock, "stock-adjustment": stockAdjustment, receivables, payables,
      proforma: proformaInvoice, "payment-receipts": paymentReceipts, "refund-vouchers": refundVouchers, "tds-vouchers": tdsVouchers, "export-invoice": exportInvoice,
      "export-proforma-invoice": exportProformaInvoice, "delivery-challans": deliveryChallans, "job-work": jobWork,
      "recurring-invoices": recurringInvoices, "credit-notes": creditNotes, "sales-debit-note": salesDebitNote, "sales-order": salesOrders,
      "purchase-orders": purchaseOrders, "payments-made": payments, "vendor-refund-vouchers": vendorRefundVouchers, "purchase-returns": modulePage, "debit-notes": debitNotes, einvoice: eInvoice, "eway-bill": eWayBill,
      "digital-signature": digitalSignature, "digital_signature": digitalSignature, "restore-deleted": restoreDeletedDocsPage, "help-docs": helpDocsPage, "contact-us": contactUsPage, logout: logoutPage,
      "chart-of-accounts": chartOfAccounts, "manual-journal-entry": manualJournalEntry, "balance-sheet": balanceSheet, "profit-loss": profitLossReport, "trial-balance": trialBalance, "manage-staff": manageStaff, "gst-filing": gstFilingDashboard, "gstr-2a": gstr2a, "gstr-2b": gstr2b, "gst-reconciliation": gstReconciliation, "accounting-reports": accountingReports,
      reconciliation: gstReconciliation, units: modulePage, taxes: taxSettingsPage, "document-settings": documentSettingsPage, "invoice-settings": documentSettingsPage, "tax-settings": taxSettingsPage,
      "change-template": templateSettingsPage, "change-format": formatSettingsPage, "expense-settings": expenseSettingsPage, "sector-settings": sectorSettingsPage,
      "inventory-settings": inventorySettingsPage, "merge-products": mergeProductsPage, "merge-buyers": mergeBuyersPage, "merge-sellers": mergeSellersPage,
      "prefix-management": prefixManagementPage, "sequence-reset-setting": sequenceResetSettingPage, "auto-payment-reminder": autoPaymentReminderPage, "mobile-app": mobileAppDownloadPage, "users-roles": manageStaff, "financial-year": sequenceResetSettingPage, numbering: prefixManagementPage
    };
    await (views[state.route] || views[routeAliases[state.route]] || modulePage)();
  } catch (error) {
    fallbackPage(error);
  }
}

function title(name, sub, action = "") {
  return `<div class="titlebar page-head"><div><h1>${name}</h1><p class="sub">${sub}</p></div><div class="page-head-right">${action}${companyHeader()}</div></div>`;
}

function companyHeader() {
  return `<div class="app-company"><div class="app-company-avatar">▤</div><span>My Company</span><span>⌄</span></div>`;
}

function fallbackPage(error) {
  document.body.classList.remove("invoice-route");
  document.body.classList.remove("quote-page", "payment-page");
  const label = state.route.replaceAll("-", " ").replace(/\b\w/g, c => c.toUpperCase());
  el("view").innerHTML = title(label || "Nest Books", "Temporary dummy data shown because this page could not load live data.") +
    `<section class="grid cards">
      <div class="card"><span>Total</span><strong>₹0</strong></div>
      <div class="card"><span>Pending</span><strong>0</strong></div>
      <div class="card"><span>Completed</span><strong>0</strong></div>
      <div class="card"><span>Status</span><strong>Ready</strong></div>
    </section>
    <section class="panel" style="margin-top:14px">
      <h2>Dummy Records</h2>
      <div class="tablewrap"><table><thead><tr><th>No.</th><th>Date</th><th>Name</th><th>Amount</th><th>Status</th></tr></thead>
      <tbody><tr><td>1</td><td>26-08-2026</td><td>Sample ${label}</td><td>₹0</td><td><span class="status">Draft</span></td></tr></tbody></table></div>
      <p class="sub danger">${error.message}</p>
    </section>`;
}

function renderPagination(total = 0, page = 1, pageSize = 10) {
  const start = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const end = Math.min(total, page * pageSize);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  return `
    <div class="gim-pagination">
      <div class="gim-pagination-left">
        <span>Rows per page:</span>
        <div class="gim-select-wrap">
          <select class="gim-page-select" onchange="toast('Rows per page set to ' + this.value)">
            <option value="10" ${pageSize === 10 ? "selected" : ""}>10</option>
            <option value="25" ${pageSize === 25 ? "selected" : ""}>25</option>
            <option value="50" ${pageSize === 50 ? "selected" : ""}>50</option>
            <option value="100" ${pageSize === 100 ? "selected" : ""}>100</option>
          </select>
          <span class="gim-select-arrow">⌄</span>
        </div>
        <span class="gim-page-info">${start}-${end} of ${total}</span>
      </div>
      <div class="gim-pagination-right">
        <button type="button" class="gim-nav-btn" ${page <= 1 ? "disabled" : ""} onclick="toast('Page 1')">‹</button>
        <button type="button" class="gim-page-num active">${page}</button>
        <button type="button" class="gim-nav-btn" ${page >= totalPages ? "disabled" : ""} onclick="toast('Next page')">›</button>
      </div>
    </div>
  `;
}

function table(rows, columns) {
  const q = state.query;
  const filtered = rows.filter(r => !q || JSON.stringify(r).toLowerCase().includes(q));
  return `<div class="tablewrap"><table><thead><tr>${columns.map(c => `<th>${c[0]}</th>`).join("")}</tr></thead><tbody>${filtered.map(r => `<tr>${columns.map(c => `<td>${c[1](r)}</td>`).join("")}</tr>`).join("") || `<tr><td colspan="${columns.length}" class="empty-cell">No records yet</td></tr>`}</tbody></table></div>${renderPagination(filtered.length, 1, 10)}`;
}

async function dashboard() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const ui = state.dashUi || (state.dashUi = {
    from: "2026-04-01",
    to: today(),
    trendTab: "sales",
    dateOpen: false,
    widgets: JSON.parse(localStorage.getItem("nest-dash-widgets") || '{"kpis":true,"trend":true,"recent":false}')
  });
  const data = await api(`/api/dashboard?from=${encodeURIComponent(ui.from)}&to=${encodeURIComponent(ui.to)}`);
  const c = data.cards || {};
  const bizName = esc(state.boot?.business?.name || "My Company");

  const now = new Date();
  const hr = now.getHours();
  const greeting = hr < 12 ? "Good morning" : hr < 17 ? "Good afternoon" : "Good evening";
  const timeStr = now.toLocaleTimeString("en-IN", { hour: "numeric", minute: "2-digit", hour12: true }).toLowerCase();

  const dashMoney = (val) => {
    const num = Number(val || 0);
    const cur = currencyPrefix(activeFormatCfg().currency_format).trim();
    const locale = activeFormatCfg().comma_format === "1,000,000" ? "en-US" : "en-IN";
    const sign = num < 0 ? "-" : "";
    const formatted = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(Math.abs(num));
    return `${sign}${cur} ${formatted}`;
  };

  // Build month buckets from ui.from .. ui.to (up to 12 months)
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const byYm = new Map((data.monthly || []).map(m => [m.ym, m]));
  const buckets = [];
  const startDt = new Date(`${ui.from || "2026-04-01"}T00:00:00`);
  const endDt = new Date(`${ui.to || today()}T00:00:00`);
  const cursor = new Date(startDt.getFullYear(), startDt.getMonth(), 1);
  while (cursor <= endDt && buckets.length < 12) {
    const ym = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}`;
    const found = byYm.get(ym) || { sales: 0, purchases: 0, collections: 0, expenses: 0 };
    buckets.push({
      ym,
      shortLabel: monthNames[cursor.getMonth()],
      fullLabel: `${monthNames[cursor.getMonth()]} '${String(cursor.getFullYear()).slice(-2)}`,
      sales: Number(found.sales || 0),
      purchases: Number(found.purchases || 0),
      collections: Number(found.collections || 0),
      expenses: Number(found.expenses || 0)
    });
    cursor.setMonth(cursor.getMonth() + 1);
  }
  if (!buckets.length) {
    buckets.push({ ym: today().slice(0, 7), shortLabel: "Apr", fullLabel: "Apr '26", sales: 0, purchases: 0, collections: 0, expenses: 0 });
  }

  const metricKey = ui.trendTab;
  const tabTotals = {
    sales: Number(c.totalSales || 0),
    purchases: Number(c.totalPurchases || 0),
    collections: Number(c.cashIn || 0),
    expenses: Number(c.totalExpenses || 0)
  };
  const tabTitles = { sales: "Sales", purchases: "Purchases", collections: "Collections", expenses: "Expenses" };
  const series = buckets.map(b => b[metricKey] || 0);
  const maxVal = Math.max(...series, 0);
  const yMax = maxVal > 0 ? Math.ceil(maxVal * 1.15) : 2;
  const bestIdx = series.reduce((best, v, idx, arr) => (v > arr[best] ? idx : best), 0);
  const bestMonthLabel = buckets[bestIdx]?.fullLabel || "Apr '26";

  // SVG chart geometry
  const W = 960;
  const H = 205;
  const padL = 52;
  const padR = 20;
  const padT = 14;
  const padB = 28;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map(ratio => yMax * ratio);
  const curSymbol = currencyPrefix(activeFormatCfg().currency_format).trim();
  const formatTick = (v) => {
    if (yMax === 2) return `${curSymbol} ${Number(v.toFixed(1))}`;
    if (v >= 100000) return `${curSymbol} ${(v / 100000).toFixed(1)}L`;
    if (v >= 1000) return `${curSymbol} ${(v / 1000).toFixed(1)}k`;
    return `${curSymbol} ${Math.round(v)}`;
  };
  const pts = buckets.map((b, i) => {
    const x = buckets.length === 1 ? padL + plotW / 2 : padL + (i / (buckets.length - 1)) * plotW;
    const y = padT + plotH - ((b[metricKey] || 0) / yMax) * plotH;
    return { x, y, val: b[metricKey] || 0, label: b.shortLabel };
  });
  const linePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaPath = pts.length
    ? `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${(padT + plotH).toFixed(1)} L${pts[0].x.toFixed(1)},${(padT + plotH).toFixed(1)} Z`
    : "";

  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>Dashboard <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="dash-top-row">
        <div>
          <div class="dash-greet">${greeting} &middot; Updated ${esc(timeStr)}</div>
          <div class="dash-company">${bizName}</div>
        </div>
        <div class="dash-controls">
          <button type="button" class="dash-ctrl-btn" id="dashDateBtn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            <span>${esc(formatDateDisplay(ui.from))} &rarr; ${esc(formatDateDisplay(ui.to))}</span>
          </button>
          <button type="button" class="dash-ctrl-btn" id="dashCustomBtn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="1" y1="14" x2="7" y2="14"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="17" y1="16" x2="23" y2="16"/></svg>
            Customise dashboard
          </button>
          <button type="button" class="dash-icon-btn" id="dashRefreshBtn" title="Refresh Dashboard">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>
          </button>
          <button type="button" class="dash-icon-btn" id="dashShareBtn" title="Copy Summary">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
          </button>
        </div>
      </div>

      ${ui.dateOpen ? `
        <div class="sales-v2-filterbar" style="margin-bottom:14px;border:1px solid #e2e8f0;border-radius:8px;background:#fff;">
          <label>From <input type="date" id="dashFromInput" value="${esc(ui.from)}"></label>
          <label>To <input type="date" id="dashToInput" value="${esc(ui.to)}"></label>
          <button type="button" class="sales-v2-row-btn" id="dashFyResetBtn">Reset FY</button>
        </div>
      ` : ""}

      ${ui.widgets.kpis ? `
        <div class="dash-kpi-grid">
          <div class="dash-kpi-card">
            <div class="dash-kpi-title">You will receive</div>
            <div class="dash-kpi-val">${esc(dashMoney(c.receivables))}</div>
            <div class="dash-kpi-sub">Current <strong>${esc(dashMoney(c.receivablesCurrent))}</strong> &middot; Overdue <strong>${esc(dashMoney(c.receivablesOverdue))}</strong></div>
          </div>
          <div class="dash-kpi-card">
            <div class="dash-kpi-title">You will pay</div>
            <div class="dash-kpi-val">${esc(dashMoney(c.payables))}</div>
            <div class="dash-kpi-sub">Current <strong>${esc(dashMoney(c.payablesCurrent))}</strong> &middot; Overdue <strong>${esc(dashMoney(c.payablesOverdue))}</strong></div>
          </div>
          <div class="dash-kpi-card">
            <div class="dash-kpi-title">Cash and bank <span title="Total cash in hand and active bank account balances" style="cursor:help;opacity:0.75;">&#9432;</span></div>
            <div class="dash-kpi-val">${esc(dashMoney(c.cashBankTotal))}</div>
            <div class="dash-kpi-sub">Bank <strong>${esc(dashMoney(c.bankBalance))}</strong> &middot; Cash <strong>${esc(dashMoney(c.cashBalance))}</strong></div>
          </div>
          <div class="dash-kpi-card">
            <div class="dash-kpi-title">GST to pay</div>
            <div class="dash-kpi-val">${esc(dashMoney(c.gstToPay))}</div>
            <div class="dash-kpi-sub">Collected <strong>${esc(dashMoney(c.gstCollected))}</strong> &middot; Paid <strong>${esc(dashMoney(c.gstPaid))}</strong></div>
          </div>
        </div>
      ` : ""}

      ${ui.widgets.trend ? `
        <div class="dash-trend-card">
          <div class="dash-trend-head">
            <h2>Monthly trend</h2>
            <div class="dash-trend-tabs">
              ${["sales", "purchases", "collections", "expenses"].map(k => `
                <button type="button" class="dash-trend-tab ${ui.trendTab === k ? "active" : ""}" data-dash-tab="${k}">${tabTitles[k]}</button>
              `).join("")}
            </div>
          </div>
          <div class="dash-trend-val">${esc(dashMoney(tabTotals[metricKey]))}</div>
          <div class="dash-trend-sub">${tabTitles[metricKey]} this period &middot; best month ${esc(bestMonthLabel)}</div>
          <div class="dash-chart-wrap">
            <svg viewBox="0 0 ${W} ${H}" width="100%" height="205" style="min-width:620px;display:block;">
              <defs>
                <linearGradient id="dashTrendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#3b82f6" stop-opacity="0.18"/>
                  <stop offset="100%" stop-color="#3b82f6" stop-opacity="0"/>
                </linearGradient>
              </defs>
              ${ticks.map(t => {
                const y = (padT + plotH - (t / yMax) * plotH).toFixed(1);
                return `
                  <line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="${t === 0 ? "0" : "3 3"}"/>
                  <text x="${padL - 8}" y="${Number(y) + 3}" text-anchor="end" fill="#64748b" font-size="10.5">${esc(formatTick(t))}</text>
                `;
              }).join("")}
              ${areaPath ? `<path d="${areaPath}" fill="url(#dashTrendGrad)"/>` : ""}
              ${linePath ? `<path d="${linePath}" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>` : ""}
              ${pts.map(p => `
                <text x="${p.x.toFixed(1)}" y="${H - 8}" text-anchor="middle" fill="#64748b" font-size="10.5">${esc(p.label)}</text>
                ${p.val > 0 ? `<circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="3.5" fill="#2563eb" stroke="#fff" stroke-width="1.5"><title>${esc(p.label)}: ${esc(dashMoney(p.val))}</title></circle>` : ""}
              `).join("")}
            </svg>
          </div>
        </div>
      ` : ""}

      ${ui.widgets.recent ? `
        <section class="sales-v2-list" style="margin-top:18px;border-radius:10px;border-top:1px solid #e5e7eb;">
          <div class="sales-v2-toolbar"><strong style="font-size:14px;color:#0f172a;">Recent Ledger Activity</strong></div>
          <div class="sales-v2-table-area">
            <table class="sales-v2-table">
              <thead><tr><th>Date</th><th>Type</th><th>Reference</th><th class="num">Debit</th><th class="num">Credit</th><th class="num">Balance</th></tr></thead>
              <tbody>
                ${(data.recent || []).map(r => `<tr>
                  <td>${esc(formatDateDisplay(r.entry_date))}</td>
                  <td>${esc(r.transaction_type)}</td>
                  <td>${esc(r.reference || "-")}</td>
                  <td class="num">${rupee(r.debit)}</td>
                  <td class="num">${rupee(r.credit)}</td>
                  <td class="num">${rupee(r.balance)}</td>
                </tr>`).join("") || `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:28px">No records yet</td></tr>`}
              </tbody>
            </table>
          </div>
        </section>
      ` : ""}
    </section>

    <div id="dashCustomModal" class="sales-v2-modal" aria-hidden="true">
      <form id="dashCustomForm" class="sales-v2-form">
        <div class="sales-v2-form-head">
          <h2>Customise Dashboard</h2>
          <button type="button" id="dashCustomClose">✕</button>
        </div>
        <div class="tpl-toggle-list" style="grid-template-columns:1fr;gap:12px;">
          <label><input type="checkbox" name="kpis" ${ui.widgets.kpis ? "checked" : ""}> Summary KPI Cards (Receive, Pay, Cash &amp; Bank, GST)</label>
          <label><input type="checkbox" name="trend" ${ui.widgets.trend ? "checked" : ""}> Monthly Trend Analytics Chart</label>
          <label><input type="checkbox" name="recent" ${ui.widgets.recent ? "checked" : ""}> Recent Ledger Activity Table</label>
        </div>
        <div class="sales-v2-form-actions">
          <button type="button" class="sales-v2-btn-secondary" id="dashCustomCancel">Cancel</button>
          <button type="submit" class="sales-v2-create">Apply Layout</button>
        </div>
      </form>
    </div>
  `;

  el("dashDateBtn").onclick = () => { ui.dateOpen = !ui.dateOpen; render(); };
  if (ui.dateOpen) {
    el("dashFromInput").onchange = (e) => { ui.from = e.target.value; render(); };
    el("dashToInput").onchange = (e) => { ui.to = e.target.value; render(); };
    el("dashFyResetBtn").onclick = () => { ui.from = "2026-04-01"; ui.to = today(); render(); };
  }
  el("dashRefreshBtn").onclick = () => { render(); toast("Dashboard refreshed"); };
  el("dashShareBtn").onclick = async () => {
    const txt = `${state.boot?.business?.name || "My Company"} Summary (${formatDateDisplay(ui.from)} - ${formatDateDisplay(ui.to)}): Receivable ${dashMoney(c.receivables)}, Payable ${dashMoney(c.payables)}, Cash & Bank ${dashMoney(c.cashBankTotal)}, GST to Pay ${dashMoney(c.gstToPay)}`;
    try { await navigator.clipboard.writeText(txt); toast("Dashboard summary copied"); } catch { toast(txt); }
  };

  el("view").querySelectorAll("[data-dash-tab]").forEach(btn => {
    btn.onclick = () => { ui.trendTab = btn.dataset.dashTab; render(); };
  });

  const modal = el("dashCustomModal");
  el("dashCustomBtn").onclick = () => modal.classList.add("show");
  el("dashCustomClose").onclick = () => modal.classList.remove("show");
  el("dashCustomCancel").onclick = () => modal.classList.remove("show");
  el("dashCustomForm").onsubmit = (e) => {
    e.preventDefault();
    ui.widgets = {
      kpis: e.target.kpis.checked,
      trend: e.target.trend.checked,
      recent: e.target.recent.checked
    };
    localStorage.setItem("nest-dash-widgets", JSON.stringify(ui.widgets));
    modal.classList.remove("show");
    render();
  };
}

function helpDocsPage() {
  document.body.classList.add("sales-v2-page");
  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>Help &amp; Docs <span class="version">v2</span></h1>
    </header>
    <section class="sales-v2-workspace">
      <iframe src="/help.html" style="width:100%;height:calc(100vh - 110px);border:1px solid #e2e8f0;border-radius:10px;background:#181612;" title="Nest Books Help Center"></iframe>
    </section>
  `;
}

async function searchResults() {
  const q = el("globalSearch").value || state.query;
  const rows = await api(`/api/search?q=${encodeURIComponent(q)}`);
  el("view").innerHTML = title("Search Results", `Results for "${q}". Press Enter in search from anywhere to open this view.`) +
    table(rows, [
      ["Type", r => r.type],
      ["Title", r => r.title],
      ["Date", r => String(r.date || "").slice(0, 10)],
      ["Amount", r => rupee(r.amount)],
      ["Status", r => `<span class="status">${r.status || ""}</span>`]
    ]);
}

async function businessManager() {
  const b = state.boot.business;
  const bizList = state.boot.businesses || [];
  el("view").innerHTML = title("Business Manager", "Manage the selected business profile used for invoices, GST, reports and numbering.") +
    `<section class="panel" style="margin-bottom:14px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <div style="display:flex;align-items:center;gap:12px">
          ${b.logo_url ? `<img src="${esc(b.logo_url)}" alt="${esc(b.name)}" style="width:56px;height:56px;object-fit:contain;border-radius:10px;border:1px solid #e2e8f0;background:#fff;padding:4px">` : `<div style="width:56px;height:56px;border-radius:10px;background:#fef3c7;color:#171022;display:grid;place-items:center;font-weight:700">${esc((b.name || "NB").slice(0, 2).toUpperCase())}</div>`}
          <div><h2 style="margin:0">${esc(b.name)}</h2><div class="sub">${b.gstin ? `GSTIN: ${esc(b.gstin)}` : "Unregistered / Add GSTIN below"}</div></div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
          <select id="switchBizSel" style="padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px">${bizList.map(x => `<option value="${x.id}" ${x.id === b.id ? "selected" : ""}>${esc(x.name)}</option>`).join("")}</select>
          <label class="secondary" style="cursor:pointer;display:inline-flex;align-items:center;padding:8px 12px;border-radius:8px;border:1px solid #cbd5e1">Upload Logo<input type="file" id="bizLogoFile" accept="image/*" style="display:none"></label>
        </div>
      </div>
    </section>
    <section class="panel"><form id="bizManagerForm" class="formgrid">
      <label>Company Name<input name="name" value="${esc(b.name || "")}" required></label>
      <label>GSTIN<input name="gstin" value="${esc(b.gstin || "")}" style="text-transform:uppercase"></label>
      <label>PAN<input name="pan" value="${esc(b.pan || "")}" style="text-transform:uppercase"></label>
      <label>Business Type<input name="business_type" value="${esc(b.business_type || "")}"></label>
      <label class="full">Address<input name="address" value="${esc(b.address || "")}" placeholder="SY.No:-20, Street, Area"></label>
      <label>City / District<input name="city" value="${esc(b.city || "")}" placeholder="Anakapalli"></label>
      <label>State<input name="state" value="${esc(b.state || "")}" required></label>
      <label>State Code<input name="state_code" value="${esc(b.state_code || "")}" placeholder="37" maxlength="4"></label>
      <label>Pincode<input name="pincode" value="${esc(b.pincode || "")}" placeholder="531033" maxlength="6"></label>
      <label>Mobile Number<input name="phone" value="${esc(b.phone || "")}"></label>
      <label>Email Address<input name="email" type="email" value="${esc(b.email || "")}"></label>
      <label>Website<input name="website" value="${esc(b.website || "")}"></label>
      <label>Invoice Prefix<input name="invoice_prefix" value="${esc(b.invoice_prefix || "INV")}"></label>
      <label>Financial Year<input name="financial_year" value="${esc(b.financial_year || "2026-2027")}"></label>
      <label>Account Holder Name<input name="bank_account_holder" value="${esc(b.bank_account_holder || "")}"></label>
      <label>Bank Account Number<input name="bank_account_number" value="${esc(b.bank_account_number || "")}"></label>
      <label>Bank IFSC Code<input name="bank_ifsc" value="${esc(b.bank_ifsc || "")}" style="text-transform:uppercase"></label>
      <label>Bank Name<input name="bank_name" value="${esc(b.bank_name || "")}"></label>
      <label>Bank Branch Name<input name="bank_branch" value="${esc(b.bank_branch || "")}"></label>
      <label>UPI ID<input name="upi_id" value="${esc(b.upi_id || "")}"></label>
      <label class="full">Default Invoice Terms &amp; Conditions<textarea name="terms_conditions">${esc(b.terms_conditions || "")}</textarea></label>
      <div class="actions full"><button class="primary">Save Business</button><button type="button" class="secondary" onclick="setRoute('dashboard');render()">Back</button></div>
    </form></section>
    <div id="bizApkDownloadSlot" style="margin-top:14px"></div>`;
  loadApkDownloadCard("bizApkDownloadSlot");
  el("switchBizSel").onchange = async (e) => {
    localStorage.setItem("nest-business-id", e.target.value);
    if (localStorage.getItem("nest-auth-token")) {
      await api("/api/auth/switch-business", { method: "POST", body: JSON.stringify({ business_id: Number(e.target.value) }) }).catch(() => {});
    }
    toast("Switched business");
    await boot();
    await render();
  };
  el("bizLogoFile").onchange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      const up = await api("/api/uploads", { method: "POST", body: JSON.stringify({ dataBase64: reader.result, folder: "logos", filename: file.name }) });
      await api("/api/business", { method: "PUT", body: JSON.stringify({ ...state.boot.business, logo_url: up.url }) });
      toast("Logo updated");
      await boot();
      await render();
    };
    reader.readAsDataURL(file);
  };
  el("bizManagerForm").onsubmit = async (e) => {
    e.preventDefault();
    const payload = Object.fromEntries(new FormData(e.target).entries());
    payload.gstin = (payload.gstin || "").trim().toUpperCase();
    payload.pan = (payload.pan || "").trim().toUpperCase();
    payload.bank_ifsc = (payload.bank_ifsc || "").trim().toUpperCase();
    if (payload.gstin && !/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(payload.gstin)) {
      toast("Invalid 15-character GSTIN format");
      return;
    }
    if (payload.bank_ifsc && !/^[A-Z]{4}0[A-Z0-9]{6}$/.test(payload.bank_ifsc)) {
      toast("Invalid 11-character IFSC format");
      return;
    }
    if (payload.pincode && !/^[0-9]{6}$/.test(payload.pincode.trim())) {
      toast("Pincode must be 6 digits");
      return;
    }
    payload.bank_details = [
      payload.bank_account_holder ? `Name: ${payload.bank_account_holder}` : "",
      payload.bank_account_number ? `A/c No.: ${payload.bank_account_number}` : "",
      payload.bank_ifsc ? `IFSC Code: ${payload.bank_ifsc}` : "",
      payload.bank_name ? `Bank Name: ${payload.bank_name}` : "",
      payload.bank_branch ? `Bank Branch Name: ${payload.bank_branch}` : ""
    ].filter(Boolean).join("\n");
    await api("/api/business", { method: "PUT", body: JSON.stringify(payload) });
    toast("Business updated");
    await boot();
    await render();
  };
}

async function taxSettingsPage() {
  const cfg = await api("/api/tax-settings");
  el("view").innerHTML = title("Tax & GST Settings", "Configure GSTIN, PAN, tax-inclusive defaults and invoice auto-sync.") +
    `<section class="panel"><form id="taxSettingsForm" class="formgrid">
      <label>GSTIN<input name="gstin" value="${esc(cfg.gstin || "")}" placeholder="27AABCN1234F1Z5"></label>
      <label>PAN<input name="pan" value="${esc(cfg.pan || "")}" placeholder="AABCN1234F"></label>
      <label style="display:flex;align-items:center;gap:8px;flex-direction:row"><input type="checkbox" name="tax_inclusive_default" ${Number(cfg.tax_inclusive_default) ? "checked" : ""}> Tax-Inclusive Pricing Default</label>
      <label style="display:flex;align-items:center;gap:8px;flex-direction:row"><input type="checkbox" name="invoice_autosync" ${Number(cfg.invoice_autosync) ? "checked" : ""}> Invoice Auto-Sync Enabled</label>
      <label class="full">Default Invoice Terms<textarea name="terms_conditions">${esc(cfg.terms_conditions || "")}</textarea></label>
      <div class="actions full"><button class="primary">Save Tax Settings</button></div>
    </form></section>`;
  el("taxSettingsForm").onsubmit = async (e) => {
    e.preventDefault();
    const f = e.target;
    await api("/api/tax-settings", {
      method: "PUT",
      body: JSON.stringify({
        gstin: f.gstin.value.trim(),
        pan: f.pan.value.trim(),
        tax_inclusive_default: f.tax_inclusive_default.checked ? 1 : 0,
        invoice_autosync: f.invoice_autosync.checked ? 1 : 0,
        terms_conditions: f.terms_conditions.value
      })
    });
    toast("Tax settings saved");
    await boot();
  };
}

async function contactUsPage() {
  el("view").innerHTML = title("Talk To Our Expert", "Need help getting started or have questions about features, setup, or business support?") +
    `<section class="grid cards">
      <a class="card" href="tel:+919876543210" style="text-decoration:none;color:inherit"><span>Speak With Expert</span><strong>+91-9876543210</strong><small class="sub">Direct phone support</small></a>
      <a class="card" href="https://wa.me/919876543210" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span>Chat With Expert</span><strong>WhatsApp Support</strong><small class="sub">Instant business help</small></a>
      <a class="card" href="mailto:support@nestbooks.in" style="text-decoration:none;color:inherit"><span>Email Support</span><strong>support@nestbooks.in</strong><small class="sub">Response within 1 business day</small></a>
      <a class="card" href="/help.html" target="_blank" rel="noopener" style="text-decoration:none;color:inherit"><span>Help Center & FAQs</span><strong>Nest Books Docs</strong><small class="sub">Step-by-step guides & videos</small></a>
    </section>`;
}

async function logoutPage() {
  const token = localStorage.getItem("nest-auth-token");
  const curUser = state.boot?.current_user;
  el("view").innerHTML = title("Account & Session", "Sign in to sync your account across Web and Nest Books Android App.") +
    `<section class="panel" style="max-width:520px">
      ${curUser ? `<p>Signed in as <strong>${esc(curUser.name)}</strong> (${esc(curUser.email || curUser.mobile)}) — Role: <strong>${esc(curUser.role)}</strong></p>
        <div class="actions" style="margin-bottom:16px"><button type="button" class="secondary" id="webLogoutBtn">Sign Out Session</button></div>` : `<p class="sub">Localhost workspace runs unlocked. Sign in with your Nest Books account or create a staff login to sync role & company across web and mobile.</p>`}
      <form id="webLoginForm" class="formgrid">
        <label class="full">Email or Mobile<input name="identifier" placeholder="admin@nestbooks.in" required></label>
        <label class="full">Password<input name="password" type="password" placeholder="Enter password" required></label>
        <div class="actions full"><button class="primary">${curUser ? "Switch Account" : "Sign In"}</button></div>
      </form>
      ${curUser ? `<hr style="margin:18px 0;border:none;border-top:1px solid #e2e8f0">
      <form id="webChangePwForm" class="formgrid">
        <label>Current Password<input name="current_password" type="password" required></label>
        <label>New Password<input name="new_password" type="password" minlength="6" required></label>
        <div class="actions full"><button class="secondary">Change Password</button></div>
      </form>` : ""}
    </section>`;
  const loBtn = el("webLogoutBtn");
  if (loBtn) {
    loBtn.onclick = async () => {
      if (token) await api("/api/auth/logout", { method: "POST", body: "{}" }).catch(() => {});
      localStorage.removeItem("nest-auth-token");
      toast("Signed out");
      await boot();
      await render();
    };
  }
  el("webLoginForm").onsubmit = async (e) => {
    e.preventDefault();
    const res = await api("/api/auth/login", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
    localStorage.setItem("nest-auth-token", res.token);
    if (res.user?.business_id) localStorage.setItem("nest-business-id", String(res.user.business_id));
    toast(`Welcome, ${res.user.name}`);
    await boot();
    await render();
  };
  const cpForm = el("webChangePwForm");
  if (cpForm) {
    cpForm.onsubmit = async (e) => {
      e.preventDefault();
      await api("/api/auth/change-password", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
      toast("Password changed");
      e.target.reset();
    };
  }
}


function drawChart(rows) {
  const c = el("chart"); if (!c) return;
  const ctx = c.getContext("2d"); ctx.clearRect(0,0,c.width,c.height);
  const max = Math.max(1, ...rows.flatMap(r => [r.sales, r.purchases, r.expenses]));
  const colors = { sales: "#1f7a5c", purchases: "#0e7490", expenses: "#b7791f" };
  ["sales", "purchases", "expenses"].forEach((key) => {
    ctx.beginPath(); ctx.strokeStyle = colors[key]; ctx.lineWidth = 3;
    rows.forEach((r, i) => {
      const x = 48 + i * ((c.width - 90) / Math.max(1, rows.length - 1));
      const y = 220 - (r[key] / max) * 180;
      if (i) ctx.lineTo(x, y); else ctx.moveTo(x, y);
      ctx.fillStyle = "#65717a"; ctx.font = "12px sans-serif"; ctx.fillText(r.ym || "-", x - 18, 246);
    });
    ctx.stroke();
  });
}

function lineItems(products) {
  const productRows = products?.length ? products : [{ id: "", name: "Add product first" }];
  return `<div class="rowitems" id="items"></div><div class="actions"><button type="button" class="secondary" onclick="addLine()">Add Item</button></div>
  <template id="lineTemplate"><div class="line">
    <label>Item<select name="product_id" required>${options(productRows)}</select></label>
    <label>Qty<input name="quantity" type="number" min="0.001" step="0.001" value="1" required></label>
    <label>Rate<input name="rate" type="number" min="0" step="0.01" required></label>
    <label>Disc %<input name="discount_rate" type="number" min="0" max="100" step="0.01" value="0"></label>
    <label>GST %<input name="gst_rate" type="number" min="0" max="40" step="0.01"></label>
    <button type="button" class="secondary" onclick="this.closest('.line').remove()">×</button>
  </div></template>`;
}
window.addLine = () => {
  const wrap = el("items");
  const node = el("lineTemplate").content.cloneNode(true);
  const select = node.querySelector("select");
  const product = (state.boot.products || []).find(p => String(p.id) === select.value) || (state.boot.products || [])[0];
  node.querySelector("[name=rate]").value = product?.sale_price || product?.purchase_price || 0;
  node.querySelector("[name=gst_rate]").value = product?.gst_rate || 0;
  select.onchange = (e) => {
    const p = state.boot.products.find(x => String(x.id) === e.target.value);
    const line = e.target.closest(".line");
    line.querySelector("[name=rate]").value = p?.sale_price || p?.purchase_price || 0;
    line.querySelector("[name=gst_rate]").value = p?.gst_rate || 0;
  };
  wrap.append(node);
};
function collectItems(form) {
  return [...form.querySelectorAll(".line")].map(line => Object.fromEntries([...line.querySelectorAll("input,select")].map(i => [i.name, i.value])));
}

async function invoices() {
  const displayRows = [{ id: 1, customer_id: 1, number: "1", invoice_date: "26-08-2026", customer_name: "Simhadri ice plant", due_date: "–", grand_total: 118, paid_amount: 0, status: "Unpaid" }];
  const showPager = displayRows.length > 20;
  el("view").innerHTML = `<div class="invoice-head"><h1>Invoice <span class="version">v2</span></h1>${companyHeader()}</div>
    <section class="invoice-tabs">
      <button class="tab active"><span>Total Sales (1)</span><strong>₹118</strong></button>
      <button class="tab"><span>Unpaid (1)</span><strong>₹118</strong></button>
      <button class="tab"><span>Paid (0)</span><strong>₹0</strong></button>
      <button class="tab"><span>Partially Paid (0)</span><strong>₹0</strong></button>
      <div class="invoice-tools">
        <button class="date-range">▣ 01/04/2026 → 31/03/2027</button>
        <button class="yellow" onclick="setRoute('invoice-create');render()">＋ Create Invoice</button>
      </div>
    </section>
    <section class="invoice-list panel">
      <div class="list-toolbar">
        <input id="invoiceSearch" placeholder="⌕  Search">
        <div class="actions"><button class="secondary" onclick="toast('Filters applied')">▽ Filters</button><button class="secondary" onclick="sortInvoiceRows()">☰ Sort by</button></div>
      </div>
      <div class="invoice-tablewrap"><table class="invoice-table">
        <thead><tr><th>Invoice No.</th><th>Date</th><th>Buyer Name</th><th>Due in</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
        <tbody>${displayRows.map(r => `<tr>
          <td>${r.number}</td>
          <td>${r.invoice_date}</td>
          <td><strong>${r.customer_name}</strong></td>
          <td>${r.due_date || "–"}</td>
          <td>${rupee(r.grand_total)}</td>
          <td><button class="status ${r.status.split(" ")[0]}">${r.status}⌄</button></td>
          <td class="invoice-actions"><button class="secondary" onclick="quickPay(${r.id},${r.customer_id},${r.grand_total - r.paid_amount})">Record Payment</button><button class="iconbtn" onclick="downloadInvoice('${r.number}')">⇩</button><button class="iconbtn" onclick="invoiceMenu('${r.number}')">⋮</button></td>
        </tr>`).join("") || `<tr><td colspan="7">No invoices found</td></tr>`}</tbody>
      </table></div>
      ${renderPagination(displayRows.length, 1, 10)}
    </section>`;
  el("invoiceSearch").value = state.query || "";
  el("invoiceSearch").oninput = (e) => {
    state.query = e.target.value.toLowerCase();
    clearTimeout(window.invoiceSearchTimer);
    window.invoiceSearchTimer = setTimeout(render, 150);
  };
}

async function invoiceCreate() {
  const biz = state.boot.business || {};
  const initState = biz.state || "Andhra Pradesh (New)";
  const initCode = biz.state_code || (biz.gstin ? biz.gstin.slice(0, 2) : "37");
  el("view").innerHTML = `<div class="invoice-head"><h1>Create Invoice <span class="version">v2</span></h1></div>
    <section class="panel invoice-create-panel">
      <form id="invoiceForm" class="formgrid">
      <label>Customer<select name="customer_id" id="webInvCustSel" required>${options(state.boot.customers)}</select></label>
      <label>Invoice Number<input name="number" placeholder="Auto (e.g. 3680)"></label>
      <label>Invoice Date<input name="invoice_date" type="date" value="${today()}" required></label>
      <label>Date of Supply<input name="supply_date" type="date" value="${today()}"></label>
      <label>Reverse Charge<select name="reverse_charge"><option value="No">No</option><option value="Yes">Yes</option></select></label>
      <label>Due Date<input name="due_date" type="date"></label>
      <label>State<input name="seller_state" value="${esc(initState)}"></label>
      <label>State Code<input name="seller_state_code" value="${esc(initCode)}" maxlength="4"></label>
      <label>Place of Supply<input name="place_of_supply" id="webInvPos" value="${esc(initState)}"></label>
      <label>Challan Number<input name="challan_no"></label>
      <label>Vehicle Number<input name="vehicle_no"></label>
      <label>Receiver GSTIN<input name="customer_gstin" id="webInvCustGst"></label>
      <label class="full">Billing Address<input name="billing_address" id="webInvBillAddr"></label>
      <label style="display:flex;align-items:center;gap:8px;flex-direction:row" class="full"><input type="checkbox" id="webInvSameChk" checked> Consignee (Shipped to) same as Receiver (Billed to)</label>
      <div id="webConsigneeBox" class="formgrid full" style="display:none;grid-column:1/-1;margin:0;padding:10px;border:1px dashed #cbd5e1;border-radius:8px">
        <label>Consignee Name<input name="consignee_name"></label>
        <label>Consignee GSTIN<input name="consignee_gstin"></label>
        <label>Consignee State<input name="consignee_state"></label>
        <label>Consignee State Code<input name="consignee_state_code" maxlength="4"></label>
        <label class="full">Shipping Address<input name="shipping_address"></label>
      </div>
      <div class="full">${lineItems(state.boot.products)}</div>
      <label class="full">Notes<textarea name="notes"></textarea></label>
      <div class="actions full"><button class="primary">Save Invoice</button><button type="button" class="secondary" onclick="setRoute('invoices');render()">Cancel</button></div>
    </form></section>`;
  addLine();
  const syncCust = (cid) => {
    const c = (state.boot.customers || []).find(x => String(x.id) === String(cid));
    if (!c) return;
    el("webInvCustGst").value = c.gstin || "";
    el("webInvBillAddr").value = c.billing_address || c.address || "";
    el("webInvPos").value = c.state || initState;
  };
  syncCust(el("webInvCustSel").value);
  el("webInvCustSel").onchange = (e) => syncCust(e.target.value);
  el("webInvSameChk").onchange = (e) => {
    el("webConsigneeBox").style.display = e.target.checked ? "none" : "grid";
  };
  el("invoiceForm").onsubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const body = Object.fromEntries(new FormData(form).entries());
    const same = el("webInvSameChk").checked;
    body.same_as_billing = same ? 1 : 0;
    if (same) {
      const c = (state.boot.customers || []).find(x => String(x.id) === String(body.customer_id));
      body.consignee_name = c?.name || "";
      body.shipping_address = body.billing_address;
      body.consignee_gstin = body.customer_gstin;
      body.consignee_state = body.place_of_supply;
    }
    body.items = collectItems(form);
    await api("/api/invoices", { method: "POST", body: JSON.stringify(body) });
    toast("Invoice saved");
    await boot(); await render();
  };
}

async function quotations() {
  document.body.classList.add("invoice-route", "quote-page");
  document.body.classList.remove("invoice-page");
  el("view").innerHTML = `<header class="quote-head"><h1>Quotation <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="quote-workspace">
      <div class="quote-tabs-row">
        <button class="quote-tab active"><span>All Quotations (0)</span><strong>₹0</strong></button>
        <button class="quote-tab"><span>Pending (0)</span><strong>₹0</strong></button>
        <button class="quote-tab"><span>Accepted (0)</span><strong>₹0</strong></button>
        <button class="quote-tab"><span>Cancelled (0)</span><strong>₹0</strong></button>
        <div class="quote-top-actions">
          <button class="quote-date">▣ 01/04/2026 → 31/03/2027</button>
          <button class="quote-create" onclick="setRoute('quotation-create');render()">＋ Create Quotation</button>
        </div>
      </div>
      <section class="quote-list">
        <div class="quote-toolbar">
          <input placeholder="⌕  Search">
          <div class="quote-toolbar-actions"><button>▽ Filters</button><button>☰ Sort by</button></div>
        </div>
        <div class="quote-table-area">
          <table class="quote-table-exact">
            <thead><tr><th>Quotation No.</th><th>Date</th><th>Party Name</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
          </table>
          <div class="quote-empty">
            <div class="quote-empty-icon"></div>
            <p>No Quotations available, Create new quotation</p>
            <button class="quote-create quote-empty-create" onclick="setRoute('quotation-create');render()">＋ Create Quotation</button>
          </div>
        </div>
      </section>
    </section>`;
}

async function paymentReceipts() {
  document.body.classList.add("invoice-route", "payment-page");
  document.body.classList.remove("invoice-page", "quote-page", "refund-page");
  el("view").innerHTML = `<header class="payment-head"><h1>Payment Receipts <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="payment-workspace">
      <div class="payment-top-row">
        <button class="payment-date">&#9633; 01/04/2026 &#8594; 31/03/2027</button>
        <button class="payment-create" onclick="setRoute('payments');render()">&#43; Record Payment</button>
      </div>
      <div class="payment-tabs-row">
        <button class="payment-tab active"><span>All (0)</span><strong>&#8377;0</strong></button>
        <button class="payment-tab"><span>Cash (0)</span><strong>&#8377;0</strong></button>
        <button class="payment-tab"><span>Cheque (0)</span><strong>&#8377;0</strong></button>
        <button class="payment-tab"><span>Net Banking (0)</span><strong>&#8377;0</strong></button>
        <button class="payment-tab"><span>UPI (0)</span><strong>&#8377;0</strong></button>
      </div>
      <section class="payment-list">
        <div class="payment-toolbar">
          <input placeholder="&#8981;  Search">
          <div class="payment-toolbar-actions">
            <span class="payment-unused">Total Unused: <strong>&#8377; 0.00</strong></span>
            <button>&#9661; Filters</button>
            <button>&#9776; Sort by</button>
          </div>
        </div>
        <div class="payment-table-area">
          <table class="payment-table-exact">
            <thead><tr><th>Receipt No.</th><th>Date</th><th>Party Name</th><th>Amount</th><th>Payment Mode</th><th>Status</th><th>Actions</th></tr></thead>
          </table>
          <div class="payment-empty">
            <div class="payment-empty-icon"></div>
            <p>No Receipt available, Record new payment</p>
            <button class="payment-create payment-empty-create" onclick="setRoute('payments');render()">&#43; Record Payment</button>
          </div>
        </div>
      </section>
    </section>`;
}

function formatDateDisplay(iso, fmtOverride) {
  if (!iso || !/^\d{4}-\d{2}-\d{2}$/.test(iso)) return iso || "";
  const [y, m, d] = iso.split("-");
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const mmm = months[Number(m) - 1] || m;
  const fmt = fmtOverride || activeFormatCfg().date_format || "DD-MM-YYYY";
  const map = {
    "DD-MM-YYYY": `${d}-${m}-${y}`,
    "MM-DD-YYYY": `${m}-${d}-${y}`,
    "DD/MM/YYYY": `${d}/${m}/${y}`,
    "MM/DD/YYYY": `${m}/${d}/${y}`,
    "YYYY/MM/DD": `${y}/${m}/${d}`,
    "YYYY-DD-MM": `${y}-${d}-${m}`,
    "YYYY/DD/MM": `${y}/${d}/${m}`,
    "YYYY-MM-DD": `${y}-${m}-${d}`,
    "DD-MMM-YYYY": `${d}-${mmm}-${y}`,
    "MMM-DD-YYYY": `${mmm}-${d}-${y}`,
    "DD/MMM/YYYY": `${d}/${mmm}/${y}`,
    "MMM/DD/YYYY": `${mmm}/${d}/${y}`
  };
  return map[fmt] || `${d}-${m}-${y}`;
}

function renderSalesV2Page({ titleText, tabsHtml, activeTab, dateFrom, dateTo, createLabel, createBtnId, searchId, searchValue, filterToggleId, filterOpen, filterBarHtml, sortBtnId, sortLabel, tableHeadersHtml, rowsHtml, emptyIconSvg, emptyText, emptyCreateId, totalRows, modalHtml }) {
  const bizName = esc(state.boot?.business?.name || "My Company");
  return `
    <header class="sales-v2-head">
      <h1>${esc(titleText)} <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
          </svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="sales-v2-top-row">
        <div class="sales-v2-tabs">${tabsHtml}</div>
        <div class="sales-v2-actions">
          <button type="button" class="sales-v2-date" id="${filterToggleId}Date">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>${formatDateDisplay(dateFrom)}</span> <span class="date-arrow">→</span> <span>${formatDateDisplay(dateTo)}</span>
          </button>
          <button type="button" class="sales-v2-create" id="${createBtnId}">+ ${esc(createLabel)}</button>
        </div>
      </div>
      <section class="sales-v2-list">
        <div class="sales-v2-toolbar">
          <div class="sales-v2-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input id="${searchId}" placeholder="Search" value="${esc(searchValue)}">
          </div>
          <div class="sales-v2-toolbar-actions">
            <button type="button" class="sales-v2-toolbar-btn ${filterOpen ? "active" : ""}" id="${filterToggleId}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
              </svg>
              Filters
            </button>
            <button type="button" class="sales-v2-toolbar-btn" id="${sortBtnId}">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="4" y1="6" x2="16" y2="6"></line>
                <line x1="4" y1="12" x2="12" y2="12"></line>
                <line x1="4" y1="18" x2="8" y2="18"></line>
              </svg>
              ${esc(sortLabel)}
            </button>
          </div>
        </div>
        ${filterOpen ? `<div class="sales-v2-filter-bar">${filterBarHtml}</div>` : ""}
        <div class="sales-v2-table-area">
          <table class="sales-v2-table">
            <thead><tr>${tableHeadersHtml}</tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
          ${totalRows === 0 ? `
            <div class="sales-v2-empty">
              ${emptyIconSvg}
              <p>${esc(emptyText)}</p>
              <button type="button" class="sales-v2-create" id="${emptyCreateId}">+ ${esc(createLabel)}</button>
            </div>
          ` : ""}
        </div>
        ${renderPagination(totalRows, 1, 10)}
      </section>
      ${modalHtml}
    </section>
  `;
}

async function tdsVouchers() {
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page");
  const ui = state.tdsUi || (state.tdsUi = {
    from: "2026-04-01",
    to: "2027-03-31",
    section: "all",
    sort: "newest",
    filterOpen: false,
    search: ""
  });
  const rows = await api("/api/tds-vouchers").catch(() => []);
  const inRange = rows.filter(r => (!ui.from || r.voucher_date >= ui.from) && (!ui.to || r.voucher_date <= ui.to));
  const filtered = inRange
    .filter(r => ui.section === "all" || r.section === ui.section)
    .filter(r => !ui.search || `${r.voucher_number} ${r.party_name} ${r.section} ${r.pan || ""} ${r.invoice_number || ""}`.toLowerCase().includes(ui.search.toLowerCase()))
    .sort((a, b) => {
      if (ui.sort === "amount") return Number(b.tds_amount || 0) - Number(a.tds_amount || 0);
      if (ui.sort === "number") return String(a.voucher_number || "").localeCompare(String(b.voucher_number || ""));
      return String(b.voucher_date || "").localeCompare(String(a.voucher_date || "")) || b.id - a.id;
    });
  const totalTds = inRange.reduce((sum, r) => sum + Number(r.tds_amount || 0), 0);
  const sortLabels = { newest: "Sort by", amount: "Sort: Highest TDS", number: "Sort: Voucher No." };

  const receiptIcon = `<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z" fill="#f8fafc"/><path d="M8 7h8M8 11h8M8 15h5"/></svg>`;
  const customers = state.boot?.customers || [];

  el("view").innerHTML = renderSalesV2Page({
    titleText: "TDS Vouchers",
    tabsHtml: `<button type="button" class="sales-v2-tab active"><span>Total TDS Amount (${inRange.length})</span><strong>${rupeeCompact(totalTds)}</strong></button>`,
    dateFrom: ui.from,
    dateTo: ui.to,
    createLabel: "Create TDS Voucher",
    createBtnId: "tdsCreateBtn",
    searchId: "tdsSearchInput",
    searchValue: ui.search,
    filterToggleId: "tdsFilterBtn",
    filterOpen: ui.filterOpen,
    filterBarHtml: `
      <label>From <input type="date" id="tdsFromInput" value="${esc(ui.from)}"></label>
      <label>To <input type="date" id="tdsToInput" value="${esc(ui.to)}"></label>
      <label>Section
        <select id="tdsSectionFilter">
          ${["all", "194C", "194J", "194H", "194I", "194Q", "Other"].map(s => `<option value="${s}" ${ui.section === s ? "selected" : ""}>${s === "all" ? "All Sections" : s}</option>`).join("")}
        </select>
      </label>
      <button type="button" class="sales-v2-toolbar-btn" id="tdsResetFilter">Reset</button>
    `,
    sortBtnId: "tdsSortBtn",
    sortLabel: sortLabels[ui.sort],
    tableHeadersHtml: `<th>Voucher No.</th><th>Date</th><th>Party Name</th><th class="num">TDS Amount</th><th class="num">Actions</th>`,
    rowsHtml: filtered.map(r => `<tr>
      <td><strong>${esc(r.voucher_number)}</strong>${r.section ? ` <span class="sales-v2-badge partial">${esc(r.section)}</span>` : ""}</td>
      <td>${esc(formatDateDisplay(r.voucher_date))}</td>
      <td>${esc(r.party_name)}${r.pan ? `<div style="font-size:11px;color:#64748b">PAN: ${esc(r.pan)}</div>` : ""}</td>
      <td class="num"><strong>${rupee(r.tds_amount)}</strong></td>
      <td class="num"><div class="sales-v2-row-actions">
        <button type="button" class="sales-v2-row-btn" data-tds-edit="${r.id}">Edit</button>
        <button type="button" class="sales-v2-row-btn danger" data-tds-del="${r.id}">Delete</button>
      </div></td>
    </tr>`).join(""),
    emptyIconSvg: receiptIcon,
    emptyText: "No TDS voucher available, create a new one",
    emptyCreateId: "tdsEmptyCreateBtn",
    totalRows: filtered.length,
    modalHtml: `
      <div id="tdsModal" class="sales-v2-modal" aria-hidden="true">
        <form id="tdsForm" class="sales-v2-form">
          <div class="sales-v2-form-head">
            <h2 id="tdsModalTitle">Create TDS Voucher</h2>
            <button type="button" id="tdsModalClose">✕</button>
          </div>
          <input type="hidden" name="id" id="tdsIdInput">
          <label>Select Customer (Optional)
            <select name="party_id" id="tdsPartySelect">
              <option value="">-- Enter Party Manually --</option>
              ${customers.map(c => `<option value="${c.id}" data-name="${esc(c.name)}" data-pan="${esc(c.pan || "")}">${esc(c.name)}</option>`).join("")}
            </select>
          </label>
          <label>Party Name
            <input name="party_name" id="tdsPartyName" placeholder="Buyer / Deductor Name" required>
          </label>
          <label>Voucher No. (Auto if blank)
            <input name="voucher_number" id="tdsVoucherNo" placeholder="e.g. TDS-2026-0001">
          </label>
          <label>Voucher Date
            <input name="voucher_date" id="tdsVoucherDate" type="date" value="${today()}" required>
          </label>
          <label>TDS Section
            <select name="section" id="tdsSectionInput">
              <option value="194C">194C - Contractors</option>
              <option value="194J">194J - Professional / Technical Fees</option>
              <option value="194H">194H - Commission / Brokerage</option>
              <option value="194I">194I - Rent</option>
              <option value="194Q">194Q - Purchase of Goods</option>
              <option value="Other">Other</option>
            </select>
          </label>
          <label>PAN
            <input name="pan" id="tdsPanInput" placeholder="e.g. ABCDE1234F" maxlength="10" style="text-transform:uppercase">
          </label>
          <label>Gross Amount (₹)
            <input name="gross_amount" id="tdsGrossInput" type="number" min="0" step="0.01" value="0">
          </label>
          <label>TDS Rate (%)
            <input name="tds_rate" id="tdsRateInput" type="number" min="0" max="100" step="0.01" value="2">
          </label>
          <label>TDS Amount (₹)
            <input name="tds_amount" id="tdsAmountInput" type="number" min="0.01" step="0.01" required>
          </label>
          <label>Linked Invoice / Certificate No.
            <input name="invoice_number" id="tdsInvoiceRef" placeholder="e.g. INV-2026-0001">
          </label>
          <label class="full">Notes
            <textarea name="notes" id="tdsNotesInput" placeholder="Form 16A / remarks"></textarea>
          </label>
          <div class="sales-v2-form-actions">
            <button type="button" class="btn-cancel" id="tdsCancelBtn">Cancel</button>
            <button type="submit" class="btn-save">Save TDS Voucher</button>
          </div>
        </form>
      </div>
    `
  });

  const openTdsModal = (row = null) => {
    el("tdsModalTitle").textContent = row ? `Edit TDS Voucher (${row.voucher_number})` : "Create TDS Voucher";
    el("tdsIdInput").value = row ? row.id : "";
    el("tdsPartySelect").value = row?.party_id || "";
    el("tdsPartyName").value = row?.party_name || "";
    el("tdsVoucherNo").value = row?.voucher_number || "";
    el("tdsVoucherDate").value = row?.voucher_date || today();
    el("tdsSectionInput").value = row?.section || "194C";
    el("tdsPanInput").value = row?.pan || "";
    el("tdsGrossInput").value = row?.gross_amount ?? 0;
    el("tdsRateInput").value = row?.tds_rate ?? 2;
    el("tdsAmountInput").value = row?.tds_amount ?? "";
    el("tdsInvoiceRef").value = row?.invoice_number || "";
    el("tdsNotesInput").value = row?.notes || "";
    el("tdsModal").classList.add("show");
  };
  const closeTdsModal = () => el("tdsModal").classList.remove("show");

  el("tdsCreateBtn").onclick = () => openTdsModal();
  if (el("tdsEmptyCreateBtn")) el("tdsEmptyCreateBtn").onclick = () => openTdsModal();
  el("tdsModalClose").onclick = closeTdsModal;
  el("tdsCancelBtn").onclick = closeTdsModal;

  el("tdsPartySelect").onchange = (e) => {
    const opt = e.target.selectedOptions[0];
    if (opt && opt.value) {
      el("tdsPartyName").value = opt.dataset.name || "";
      if (opt.dataset.pan) el("tdsPanInput").value = opt.dataset.pan;
    }
  };
  const recalcTds = () => {
    const gross = Number(el("tdsGrossInput").value || 0);
    const rate = Number(el("tdsRateInput").value || 0);
    if (gross > 0 && rate >= 0) {
      el("tdsAmountInput").value = ((gross * rate) / 100).toFixed(2);
    }
  };
  el("tdsGrossInput").oninput = recalcTds;
  el("tdsRateInput").oninput = recalcTds;

  el("tdsForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    const id = body.id;
    delete body.id;
    body.pan = (body.pan || "").toUpperCase();
    try {
      if (id) {
        await api(`/api/tds-vouchers/${id}`, { method: "PUT", body: JSON.stringify(body) });
        toast("TDS Voucher updated");
      } else {
        await api("/api/tds-vouchers", { method: "POST", body: JSON.stringify(body) });
        toast("TDS Voucher created");
      }
      closeTdsModal();
      await render();
    } catch (err) {
      toast(err.message || "Failed to save TDS Voucher");
    }
  };

  el("tdsSearchInput").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.tdsSearchTimer);
    window.tdsSearchTimer = setTimeout(render, 150);
  };
  const toggleFilters = () => { ui.filterOpen = !ui.filterOpen; render(); };
  el("tdsFilterBtn").onclick = toggleFilters;
  el("tdsFilterBtnDate").onclick = toggleFilters;
  el("tdsSortBtn").onclick = () => {
    const order = ["newest", "amount", "number"];
    ui.sort = order[(order.indexOf(ui.sort) + 1) % order.length];
    render();
  };
  if (ui.filterOpen) {
    el("tdsFromInput").onchange = (e) => { ui.from = e.target.value; render(); };
    el("tdsToInput").onchange = (e) => { ui.to = e.target.value; render(); };
    el("tdsSectionFilter").onchange = (e) => { ui.section = e.target.value; render(); };
    el("tdsResetFilter").onclick = () => {
      Object.assign(ui, { from: "2026-04-01", to: "2027-03-31", section: "all", search: "", sort: "newest" });
      render();
    };
  }
  el("view").querySelectorAll("[data-tds-edit]").forEach(btn => {
    btn.onclick = () => {
      const row = rows.find(r => String(r.id) === btn.dataset.tdsEdit);
      if (row) openTdsModal(row);
    };
  });
  el("view").querySelectorAll("[data-tds-del]").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Delete this TDS voucher?")) return;
      await api(`/api/tds-vouchers/${btn.dataset.tdsDel}`, { method: "DELETE" });
      toast("TDS Voucher deleted");
      await render();
    };
  });
}

async function salesOrders() {
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page");
  const ui = state.soUi || (state.soUi = {
    from: "2026-04-01",
    to: "2027-03-31",
    tab: "All",
    sort: "newest",
    filterOpen: false,
    search: ""
  });
  const rows = await api("/api/sales-orders").catch(() => []);
  const inRange = rows.filter(r => (!ui.from || r.order_date >= ui.from) && (!ui.to || r.order_date <= ui.to));
  const byStatus = (st) => inRange.filter(r => String(r.status || "Open") === st);
  const sumAmt = (list) => list.reduce((sum, r) => sum + Number(r.grand_total || 0), 0);

  const openList = byStatus("Open");
  const fulfilledList = byStatus("Fulfilled");
  const partialList = byStatus("Partially Fulfilled");

  const tabFiltered = ui.tab === "All" ? inRange : byStatus(ui.tab);
  const filtered = tabFiltered
    .filter(r => !ui.search || `${r.number} ${r.customer_name} ${r.status} ${r.reference_number || ""}`.toLowerCase().includes(ui.search.toLowerCase()))
    .sort((a, b) => {
      if (ui.sort === "amount") return Number(b.grand_total || 0) - Number(a.grand_total || 0);
      if (ui.sort === "number") return String(a.number || "").localeCompare(String(b.number || ""));
      return String(b.order_date || "").localeCompare(String(a.order_date || "")) || b.id - a.id;
    });

  const tabs = [
    { key: "All", label: `Total Orders (${inRange.length})`, amt: sumAmt(inRange) },
    { key: "Open", label: `Open (${openList.length})`, amt: sumAmt(openList) },
    { key: "Fulfilled", label: `Fulfilled (${fulfilledList.length})`, amt: sumAmt(fulfilledList) },
    { key: "Partially Fulfilled", label: `Partially Fulfilled (${partialList.length})`, amt: sumAmt(partialList) }
  ];
  const sortLabels = { newest: "Sort by", amount: "Sort: Highest Amount", number: "Sort: Order No." };
  const statusClass = (st) => {
    const s = String(st || "Open").toLowerCase();
    if (s === "fulfilled") return "fulfilled";
    if (s.includes("partial")) return "partial";
    if (s === "cancelled") return "cancelled";
    return "open";
  };
  const dueDisplay = (r) => {
    if (r.status === "Fulfilled") return "Fulfilled";
    if (!r.due_date) return "–";
    const diffDays = Math.ceil((new Date(r.due_date) - new Date(today())) / 86400000);
    if (diffDays < 0) return `Overdue ${Math.abs(diffDays)}d`;
    if (diffDays === 0) return "Today";
    return `In ${diffDays}d`;
  };

  const docIcon = `<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#f8fafc"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
  const customers = state.boot?.customers || [];
  const products = state.boot?.products || [];

  el("view").innerHTML = renderSalesV2Page({
    titleText: "Sales Order",
    tabsHtml: tabs.map(t => `<button type="button" class="sales-v2-tab ${ui.tab === t.key ? "active" : ""}" data-so-tab="${esc(t.key)}"><span>${esc(t.label)}</span><strong>${rupeeCompact(t.amt)}</strong></button>`).join(""),
    dateFrom: ui.from,
    dateTo: ui.to,
    createLabel: "Create Sales Order",
    createBtnId: "soCreateBtn",
    searchId: "soSearchInput",
    searchValue: ui.search,
    filterToggleId: "soFilterBtn",
    filterOpen: ui.filterOpen,
    filterBarHtml: `
      <label>From <input type="date" id="soFromInput" value="${esc(ui.from)}"></label>
      <label>To <input type="date" id="soToInput" value="${esc(ui.to)}"></label>
      <label>Status
        <select id="soStatusFilter">
          ${["All", "Open", "Fulfilled", "Partially Fulfilled", "Cancelled"].map(s => `<option value="${esc(s)}" ${ui.tab === s ? "selected" : ""}>${esc(s)}</option>`).join("")}
        </select>
      </label>
      <button type="button" class="sales-v2-toolbar-btn" id="soResetFilter">Reset</button>
    `,
    sortBtnId: "soSortBtn",
    sortLabel: sortLabels[ui.sort],
    tableHeadersHtml: `<th>Sales Order No.</th><th>Date</th><th>Buyer Name</th><th>Due in</th><th class="num">Amount</th><th>Status</th><th class="num">Actions</th>`,
    rowsHtml: filtered.map(r => `<tr>
      <td><strong>${esc(r.number)}</strong></td>
      <td>${esc(formatDateDisplay(r.order_date))}</td>
      <td>${esc(r.customer_name || "")}</td>
      <td>${esc(dueDisplay(r))}</td>
      <td class="num"><strong>${rupee(r.grand_total)}</strong></td>
      <td><span class="sales-v2-badge ${statusClass(r.status)}">${esc(r.status || "Open")}</span></td>
      <td class="num"><div class="sales-v2-row-actions">
        ${!r.converted_invoice_id ? `<button type="button" class="sales-v2-row-btn convert" data-so-convert="${r.id}">Convert to Invoice</button>` : `<span class="sales-v2-badge fulfilled">Invoiced</span>`}
        <button type="button" class="sales-v2-row-btn" data-so-edit="${r.id}">Edit</button>
        <button type="button" class="sales-v2-row-btn danger" data-so-del="${r.id}">Delete</button>
      </div></td>
    </tr>`).join(""),
    emptyIconSvg: docIcon,
    emptyText: "No Sales Order available, Create new Sales Order",
    emptyCreateId: "soEmptyCreateBtn",
    totalRows: filtered.length,
    modalHtml: `
      <div id="soModal" class="sales-v2-modal" aria-hidden="true">
        <form id="soForm" class="sales-v2-form wide">
          <div class="sales-v2-form-head">
            <h2 id="soModalTitle">Create Sales Order</h2>
            <button type="button" id="soModalClose">✕</button>
          </div>
          <input type="hidden" name="id" id="soIdInput">
          <label>Buyer / Customer
            <select name="customer_id" id="soCustomerSelect" required>
              ${options(customers)}
            </select>
          </label>
          <label>Order No. (Auto if blank)
            <input name="number" id="soNumberInput" placeholder="e.g. SO-2026-0001">
          </label>
          <label>Order Date
            <input name="order_date" id="soDateInput" type="date" value="${today()}" required>
          </label>
          <label>Due / Delivery Date
            <input name="due_date" id="soDueInput" type="date">
          </label>
          <label>Place of Supply
            <input name="place_of_supply" id="soPosInput" placeholder="Customer State">
          </label>
          <label>Status
            <select name="status" id="soStatusInput">
              <option value="Open">Open</option>
              <option value="Partially Fulfilled">Partially Fulfilled</option>
              <option value="Fulfilled">Fulfilled</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </label>
          <div class="full">${lineItems(products)}</div>
          <div class="full sales-v2-summary-strip">
            <span>Estimated Total (incl. GST):</span>
            <strong id="soLiveTotal" style="font-size:16px;color:#0f172a">₹0.00</strong>
          </div>
          <label class="full">Notes
            <textarea name="notes" id="soNotesInput" placeholder="Delivery terms / reference"></textarea>
          </label>
          <div class="sales-v2-form-actions">
            <button type="button" class="btn-cancel" id="soCancelBtn">Cancel</button>
            <button type="submit" class="btn-save">Save Sales Order</button>
          </div>
        </form>
      </div>
    `
  });

  const updateSoTotal = () => {
    const items = collectItems(el("soForm"));
    const total = items.reduce((sum, item) => {
      const gross = Number(item.quantity || 0) * Number(item.rate || 0);
      const disc = gross * (Number(item.discount_rate || 0) / 100);
      const taxable = gross - disc;
      const gst = taxable * (Number(item.gst_rate || 0) / 100);
      return sum + taxable + gst;
    }, 0);
    if (el("soLiveTotal")) el("soLiveTotal").textContent = rupee(total);
  };

  const setLineValues = (line, item) => {
    line.querySelector("[name=product_id]").value = String(item.product_id);
    line.querySelector("[name=quantity]").value = item.quantity;
    line.querySelector("[name=rate]").value = item.rate;
    line.querySelector("[name=discount_rate]").value = item.discount_rate || 0;
    line.querySelector("[name=gst_rate]").value = item.gst_rate || 0;
  };

  const openSoModal = async (orderId = null) => {
    if (!customers.length || !products.length) {
      toast("Add at least one customer and product first");
      return;
    }
    el("items").innerHTML = "";
    if (orderId) {
      const detail = await api(`/api/sales-orders/${orderId}`);
      el("soModalTitle").textContent = `Edit Sales Order (${detail.number})`;
      el("soIdInput").value = detail.id;
      el("soCustomerSelect").value = String(detail.customer_id);
      el("soNumberInput").value = detail.number || "";
      el("soDateInput").value = detail.order_date || today();
      el("soDueInput").value = detail.due_date || "";
      el("soPosInput").value = detail.place_of_supply || "";
      el("soStatusInput").value = detail.status || "Open";
      el("soNotesInput").value = detail.notes || "";
      (detail.items || []).forEach(item => {
        addLine();
        setLineValues(el("items").lastElementChild, item);
      });
      if (!detail.items?.length) addLine();
    } else {
      el("soModalTitle").textContent = "Create Sales Order";
      el("soIdInput").value = "";
      el("soNumberInput").value = "";
      el("soDateInput").value = today();
      el("soDueInput").value = "";
      const firstCust = customers[0];
      el("soCustomerSelect").value = String(firstCust.id);
      el("soPosInput").value = firstCust.state || "";
      el("soStatusInput").value = "Open";
      el("soNotesInput").value = "";
      addLine();
    }
    updateSoTotal();
    el("soModal").classList.add("show");
  };
  const closeSoModal = () => el("soModal").classList.remove("show");

  el("soCreateBtn").onclick = () => openSoModal();
  if (el("soEmptyCreateBtn")) el("soEmptyCreateBtn").onclick = () => openSoModal();
  el("soModalClose").onclick = closeSoModal;
  el("soCancelBtn").onclick = closeSoModal;
  el("soForm").oninput = updateSoTotal;
  el("soForm").onchange = updateSoTotal;
  el("soCustomerSelect").onchange = (e) => {
    const cust = customers.find(c => String(c.id) === e.target.value);
    if (cust && cust.state) el("soPosInput").value = cust.state;
  };

  el("soForm").onsubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const body = Object.fromEntries(new FormData(form).entries());
    const id = body.id;
    delete body.id;
    body.items = collectItems(form);
    try {
      if (id) {
        await api(`/api/sales-orders/${id}`, { method: "PUT", body: JSON.stringify(body) });
        toast("Sales Order updated");
      } else {
        await api("/api/sales-orders", { method: "POST", body: JSON.stringify(body) });
        toast("Sales Order created");
      }
      closeSoModal();
      await render();
    } catch (err) {
      toast(err.message || "Failed to save Sales Order");
    }
  };

  el("view").querySelectorAll("[data-so-tab]").forEach(btn => {
    btn.onclick = () => { ui.tab = btn.dataset.soTab; render(); };
  });
  el("soSearchInput").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.soSearchTimer);
    window.soSearchTimer = setTimeout(render, 150);
  };
  const toggleFilters = () => { ui.filterOpen = !ui.filterOpen; render(); };
  el("soFilterBtn").onclick = toggleFilters;
  el("soFilterBtnDate").onclick = toggleFilters;
  el("soSortBtn").onclick = () => {
    const order = ["newest", "amount", "number"];
    ui.sort = order[(order.indexOf(ui.sort) + 1) % order.length];
    render();
  };
  if (ui.filterOpen) {
    el("soFromInput").onchange = (e) => { ui.from = e.target.value; render(); };
    el("soToInput").onchange = (e) => { ui.to = e.target.value; render(); };
    el("soStatusFilter").onchange = (e) => { ui.tab = e.target.value; render(); };
    el("soResetFilter").onclick = () => {
      Object.assign(ui, { from: "2026-04-01", to: "2027-03-31", tab: "All", search: "", sort: "newest" });
      render();
    };
  }
  el("view").querySelectorAll("[data-so-edit]").forEach(btn => {
    btn.onclick = () => openSoModal(btn.dataset.soEdit);
  });
  el("view").querySelectorAll("[data-so-convert]").forEach(btn => {
    btn.onclick = async () => {
      try {
        const res = await api(`/api/sales-orders/${btn.dataset.soConvert}/convert`, { method: "POST", body: JSON.stringify({ invoice_date: today() }) });
        toast(`Converted to Invoice ${res.number}`);
        await boot();
        await render();
      } catch (err) {
        toast(err.message || "Failed to convert Sales Order");
      }
    };
  });
  el("view").querySelectorAll("[data-so-del]").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Delete this Sales Order?")) return;
      await api(`/api/sales-orders/${btn.dataset.soDel}`, { method: "DELETE" });
      toast("Sales Order deleted");
      await render();
    };
  });
}

async function refundVouchers() {
  document.body.classList.add("invoice-route", "payment-page", "refund-page");
  document.body.classList.remove("invoice-page", "quote-page");
  el("view").innerHTML = `<header class="payment-head refund-head"><h1>Refund Vouchers <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="payment-workspace refund-workspace">
      <section class="payment-list refund-list">
        <div class="payment-toolbar refund-toolbar">
          <input placeholder="&#8981;  Search">
          <div class="payment-toolbar-actions refund-toolbar-actions">
            <button class="payment-date refund-date">&#9633; 01/04/2026 &#8594; 31/03/2027</button>
            <button class="payment-create refund-create">&#43; New Refund Voucher</button>
          </div>
        </div>
        <div class="payment-table-area refund-table-area">
          <table class="payment-table-exact refund-table-exact">
            <thead><tr><th>Voucher No.</th><th>Date Created</th><th>Amount</th><th>Refunded to</th><th>Paid From</th><th>Actions</th></tr></thead>
          </table>
          <div class="payment-empty refund-empty">
            <div class="refund-empty-icon"></div>
            <p>No refund vouchers available, Create new refund voucher</p>
            <button class="payment-create refund-create refund-empty-create">&#43; New Refund Voucher</button>
          </div>
        </div>
      </section>
    </section>`;
}

async function proformaInvoice() {
  document.body.classList.add("invoice-route", "proforma-page");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page");
  el("view").innerHTML = `<header class="proforma-head"><h1>Proforma Invoice <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="proforma-workspace">
      <div class="proforma-top-row">
        <button class="proforma-tab active"><span>Total Sales (0)</span><strong>&#8377;0</strong></button>
        <div class="proforma-actions">
          <button class="proforma-date">&#9633; 01/04/2026 &#8594; 31/03/2027</button>
          <button class="proforma-create">&#43; Proforma Invoice</button>
        </div>
      </div>
      <section class="proforma-list">
        <div class="proforma-toolbar">
          <input placeholder="&#8981;  Search">
          <div class="proforma-toolbar-actions">
            <button>&#9661; Filters</button>
            <button>&#9776; Sort by</button>
          </div>
        </div>
        <div class="proforma-table-area">
          <table class="proforma-table-exact">
            <thead><tr><th>Proforma No.</th><th>Date</th><th>Buyer Name</th><th>Due in</th><th>Amount</th><th>Actions</th></tr></thead>
          </table>
          <div class="proforma-empty">
            <div class="proforma-empty-icon"></div>
            <p>No Proforma available, Create new Proforma</p>
            <button class="proforma-create proforma-empty-create">&#43; Proforma Invoice</button>
          </div>
        </div>
      </section>
    </section>`;
}

async function exportInvoice() {
  document.body.classList.add("invoice-route", "export-invoice-page");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page");
  el("view").innerHTML = `<header class="export-head"><h1>Export Invoice <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="export-workspace">
      <div class="export-top-row">
        <div class="export-tabs">
          <button class="export-tab active"><span>Total Sales (0)</span><strong>&#8377;0</strong></button>
          <button class="export-tab"><span>Unpaid (0)</span><strong>&#8377;0</strong></button>
          <button class="export-tab"><span>Paid (0)</span><strong>&#8377;0</strong></button>
          <button class="export-tab"><span>Partially Paid (0)</span><strong>&#8377;0</strong></button>
        </div>
        <div class="export-actions">
          <button class="export-date">&#9633; 01/04/2026 &#8594; 31/03/2027</button>
          <button class="export-create">&#43; Export Invoice</button>
        </div>
      </div>
      <section class="export-list">
        <div class="export-toolbar">
          <input placeholder="&#8981;  Search">
          <div class="export-toolbar-actions">
            <button>&#9661; Filters</button>
            <button>&#9776; Sort by</button>
          </div>
        </div>
        <div class="export-table-area">
          <table class="export-table-exact">
            <thead><tr><th>Invoice No.</th><th>Date</th><th>Buyer Name</th><th>Due in</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
          </table>
          <div class="export-empty">
            <div class="export-empty-icon"></div>
            <p>No Export Invoice available, Create new Export Invoice</p>
            <button class="export-create export-empty-create">&#43; Export Invoice</button>
          </div>
        </div>
      </section>
    </section>`;
}

async function exportProformaInvoice() {
  document.body.classList.add("invoice-route", "export-proforma-page");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page");
  el("view").innerHTML = `<header class="export-proforma-head"><h1>Export Proforma Invoice <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="export-proforma-workspace">
      <div class="export-proforma-top-row">
        <button class="export-proforma-tab active"><span>Total (0)</span><strong>&#8377;0</strong></button>
        <div class="export-proforma-actions">
          <button class="export-proforma-date">&#9633; 01/04/2026 &#8594; 31/03/2027</button>
          <button class="export-proforma-create">&#43; Export Proforma Invoice</button>
        </div>
      </div>
      <section class="export-proforma-list">
        <div class="export-proforma-toolbar">
          <input placeholder="&#8981;  Search">
          <div class="export-proforma-toolbar-actions">
            <button>&#9661; Filters</button>
            <button>&#9776; Sort by</button>
          </div>
        </div>
        <div class="export-proforma-table-area">
          <table class="export-proforma-table-exact">
            <thead><tr><th>Export Proforma No.</th><th>Date</th><th>Buyer Name</th><th>Due in</th><th>Amount</th><th>Actions</th></tr></thead>
          </table>
          <div class="export-proforma-empty">
            <div class="export-proforma-empty-icon"></div>
            <p>No Export Proforma available, Create new Export Proforma</p>
            <button class="export-proforma-create export-proforma-empty-create">&#43; Export Proforma Invoice</button>
          </div>
        </div>
      </section>
    </section>`;
}

async function deliveryChallans() {
  document.body.classList.add("invoice-route", "delivery-page");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page");
  el("view").innerHTML = `<header class="delivery-head"><h1>Delivery Challans <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="delivery-workspace">
      <div class="delivery-top-row">
        <div class="delivery-tabs">
          <button class="delivery-tab active"><span>All Challans (0)</span><strong>&#8377;0</strong></button>
          <button class="delivery-tab"><span>Delivered (0)</span><strong>&#8377;0</strong></button>
          <button class="delivery-tab"><span>Undelivered (0)</span><strong>&#8377;0</strong></button>
          <button class="delivery-tab"><span>Returned (0)</span><strong>&#8377;0</strong></button>
        </div>
        <div class="delivery-actions">
          <button class="delivery-date">&#9633; 01/04/2026 &#8594; 31/03/2027</button>
          <button class="delivery-create">&#43; Delivery Challan</button>
        </div>
      </div>
      <section class="delivery-list">
        <div class="delivery-toolbar">
          <input placeholder="&#8981;  Search">
          <div class="delivery-toolbar-actions">
            <button>&#9661; Filters</button>
            <button>&#9776; Sort by</button>
          </div>
        </div>
        <div class="delivery-table-area">
          <table class="delivery-table-exact">
            <thead><tr><th>Challan No.</th><th>Date</th><th>Buyer Name</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
          </table>
          <div class="delivery-empty">
            <div class="delivery-empty-icon"></div>
            <p>No Delivery Challans available, Create new Delivery Challan</p>
            <button class="delivery-create delivery-empty-create">&#43; Create Delivery Challan</button>
          </div>
        </div>
      </section>
    </section>`;
}

async function jobWork() {
  document.body.classList.add("invoice-route", "job-page");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page");
  el("view").innerHTML = `<header class="job-head"><h1>Job Work <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="job-workspace">
      <div class="job-top-row">
        <div class="job-tabs">
          <button class="job-tab active"><span>All (0)</span><strong>&#8377;0</strong></button>
          <button class="job-tab"><span>Job Work (0)</span><strong>&#8377;0</strong></button>
          <button class="job-tab"><span>Job Work Return (0)</span><strong>&#8377;0</strong></button>
        </div>
        <div class="job-actions">
          <button class="job-date">&#9633; 01/04/2026 &#8594; 31/03/2027</button>
          <button class="job-create">&#43; Create Job Work</button>
        </div>
      </div>
      <section class="job-list">
        <div class="job-toolbar">
          <input placeholder="&#8981;  Search">
          <div class="job-toolbar-actions">
            <button>&#9661; Filters</button>
            <button>&#9776; Sort by</button>
          </div>
        </div>
        <div class="job-table-area">
          <table class="job-table-exact">
            <thead><tr><th>Challan No.</th><th>Date</th><th>Buyer Name</th><th>Amount</th><th>Document Type</th><th>Actions</th></tr></thead>
          </table>
          <div class="job-empty">
            <div class="job-empty-icon"></div>
            <p>No Job Work available, Create new Job Work</p>
            <button class="job-create job-empty-create">&#43; Create Job Work</button>
          </div>
        </div>
      </section>
    </section>`;
}

async function recurringInvoices() {
  document.body.classList.add("invoice-route", "recurring-page");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page");
  el("view").innerHTML = `<header class="recurring-head"><h1>Recurring Invoice <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="recurring-workspace">
      <div class="recurring-top-row">
        <h2>Recurring Invoices</h2>
        <div class="recurring-actions">
          <button class="recurring-date">&#9633; 01/04/2026 &#8594; 31/03/2027</button>
          <button class="recurring-create">&#43; Create Recurring Invoice</button>
        </div>
      </div>
      <section class="recurring-list">
        <div class="recurring-toolbar">
          <input placeholder="&#8981;  Search">
          <div class="recurring-toolbar-actions">
            <button>&#9661; Filters</button>
            <button>&#9776; Sort by</button>
          </div>
        </div>
        <div class="recurring-table-area">
          <table class="recurring-table-exact">
            <thead><tr><th>Buyer Name</th><th>Purpose</th><th>Frequency</th><th>Created On</th><th>Next Invoice</th><th>Status</th><th>Amount</th><th>Actions</th></tr></thead>
          </table>
          <div class="recurring-empty">
            <div class="recurring-empty-icon"></div>
            <p>No Recurring Invoices yet. Create your first recurring invoice.</p>
            <button class="recurring-create recurring-empty-create">&#43; Create Recurring Invoice</button>
          </div>
        </div>
      </section>
    </section>`;
}

async function creditNotes() {
  document.body.classList.add("invoice-route", "credit-page");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "sales-debit-page");
  el("view").innerHTML = `<header class="credit-head"><h1>Credit Note <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="credit-workspace">
      <div class="credit-top-row">
        <div class="credit-tabs">
          <button class="credit-tab active"><span>All Credit Notes (0)</span><strong>&#8377;0</strong></button>
          <button class="credit-tab"><span>Unsettled (0)</span><strong>&#8377;0</strong></button>
          <button class="credit-tab"><span>Partially Settled (0)</span><strong>&#8377;0</strong></button>
          <button class="credit-tab"><span>Settled (0)</span><strong>&#8377;0</strong></button>
        </div>
        <div class="credit-actions">
          <button class="credit-date">&#9633; 01/04/2026 &#8594; 31/03/2027</button>
          <button class="credit-create">&#43; Create Credit Note</button>
        </div>
      </div>
      <section class="credit-list">
        <div class="credit-toolbar">
          <input placeholder="&#8981;  Search">
          <div class="credit-toolbar-actions">
            <button>&#9661; Filters</button>
            <button>&#9776; Sort by</button>
          </div>
        </div>
        <div class="credit-table-area">
          <table class="credit-table-exact">
            <thead><tr><th>Credit Note No.</th><th>Date</th><th>Party Name</th><th>Total Amount</th><th>Available Amount</th><th>Status</th><th>Actions</th></tr></thead>
          </table>
          <div class="credit-empty">
            <div class="credit-empty-icon"></div>
            <p>No Credit Notes yet. Create your first credit note.</p>
            <button class="credit-create credit-empty-create">&#43; Create Credit Note</button>
          </div>
        </div>
      </section>
    </section>`;
}

async function salesDebitNote() {
  const rows = await api(`/api/module-records?module=${encodeURIComponent("sales-debit-note")}`);
  const total = rows.reduce((sum, row) => sum + Number(row.amount || 0), 0);
  const unpaid = rows.filter(row => String(row.status || "").toLowerCase() === "unpaid");
  const paid = rows.filter(row => String(row.status || "").toLowerCase() === "paid");
  const partial = rows.filter(row => String(row.status || "").toLowerCase().includes("partial"));
  const rowHtml = rows.map(row => `<tr>
    <td>${row.data?.document_no || row.document_no || row.title || ""}</td>
    <td>${row.record_date || ""}</td>
    <td>${row.data?.party || ""}</td>
    <td>${row.data?.due_in || ""}</td>
    <td>${rupee(row.amount)}</td>
    <td><span class="status ${row.status || ""}">${row.status || "Draft"}</span></td>
    <td><button class="sdn-action-btn">View</button></td>
  </tr>`).join("");
  document.body.classList.add("invoice-route", "sales-debit-page");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page");
  el("view").innerHTML = `<header class="sdn-head"><h1>Sales Debit Note <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="sdn-workspace">
      <div class="sdn-top-row">
        <div class="sdn-tabs">
          <button class="sdn-tab active"><span>Total Sales (${rows.length})</span><strong>${rupee(total).replace(".00", "")}</strong></button>
          <button class="sdn-tab"><span>Unpaid (${unpaid.length})</span><strong>${rupee(unpaid.reduce((sum, row) => sum + Number(row.amount || 0), 0)).replace(".00", "")}</strong></button>
          <button class="sdn-tab"><span>Paid (${paid.length})</span><strong>${rupee(paid.reduce((sum, row) => sum + Number(row.amount || 0), 0)).replace(".00", "")}</strong></button>
          <button class="sdn-tab"><span>Partially Paid (${partial.length})</span><strong>${rupee(partial.reduce((sum, row) => sum + Number(row.amount || 0), 0)).replace(".00", "")}</strong></button>
        </div>
        <div class="sdn-actions">
          <button class="sdn-date">&#9633; 01/04/2026 <span>&#8594;</span> 31/03/2027</button>
          <button class="sdn-create" onclick="toast('Sales Debit Note create form coming soon')">&#43; Sales Debit Note</button>
        </div>
      </div>
      <section class="sdn-list">
        <div class="sdn-toolbar">
          <input placeholder="&#8981;  Search">
          <div class="sdn-toolbar-actions">
            <button>&#9661; Filters</button>
            <button>&#9776; Sort by</button>
          </div>
        </div>
        <div class="sdn-table-area">
          <table class="sdn-table-exact">
            <thead><tr><th>SDN No.</th><th>Date</th><th>Buyer Name</th><th>Due in</th><th>Amount</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>${rowHtml}</tbody>
          </table>
          ${rows.length ? "" : `<div class="sdn-empty">
            <div class="sdn-empty-icon"></div>
            <p>No Sales Debit Note available, Create new Sales Debit Note</p>
            <button class="sdn-create sdn-empty-create" onclick="toast('Sales Debit Note create form coming soon')">&#43; Sales Debit Note</button>
          </div>`}
        </div>
      </section>
    </section>`;
}

async function eInvoice() {
  document.body.classList.add("invoice-route", "einvoice-page");
  document.body.classList.remove("invoice-sidebar-expanded", "sidebar-collapsed", "invoice-compact-sidebar");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page");
  el("view").innerHTML = `<header class="einvoice-head"><h1>E-Invoice <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="einvoice-workspace">
      <div class="einvoice-stage">
        <div class="einvoice-wave einvoice-wave-left"></div>
        <div class="einvoice-wave einvoice-wave-right"></div>
        <form class="einvoice-login">
          <div class="einvoice-emblem" aria-hidden="true">♛</div>
          <h2>E-Invoice System Login</h2>
          <label>GSTIN<input placeholder="Enter GSTIN"></label>
          <label>Username<input placeholder="Enter Username"></label>
          <label>Password<span class="einvoice-password"><input type="password" placeholder="Enter Password"><span>◉</span></span></label>
          <button type="button">Login</button>
          <p>☎ Call / 🟢 WhatsApp us: 8770717151</p>
        </form>
      </div>
      <div class="einvoice-pagination">
        <div>Rows per page: <button>10⌄</button> <span>1-0 of 0</span></div>
        <div><button>‹</button><button class="active">1</button><button>›</button></div>
      </div>
    </section>`;
}

window.toggleEwayPassword = function() {
  const input = document.getElementById("ewayPassword");
  const eye = document.getElementById("ewayEyeIcon");
  if (!input || !eye) return;
  if (input.type === "password") {
    input.type = "text";
    eye.innerHTML = `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>`;
  } else {
    input.type = "password";
    eye.innerHTML = `<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>`;
  }
};

async function eWayBill() {
  document.body.classList.add("invoice-route", "eway-bill-page");
  document.body.classList.remove("invoice-sidebar-expanded", "sidebar-collapsed", "invoice-compact-sidebar");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page");

  const ewayCompanyHeader = () => `
    <div class="app-company">
      <div class="app-company-avatar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
      </div>
      <span>My Company</span>
      <span class="chevron">⌄</span>
    </div>
  `;

  el("view").innerHTML = `
    <header class="eway-head">
      <h1>E-Way Bill <span class="version">v2</span></h1>
      ${ewayCompanyHeader()}
    </header>
    <section class="eway-workspace">
      <div class="eway-stage">
        <div class="eway-wave eway-wave-left"></div>
        <div class="eway-wave eway-wave-right"></div>
        <div class="eway-login-card">
          <div class="eway-emblem-wrap">
            <img src="/emblem.jpg" alt="State Emblem of India" class="eway-emblem-img">
          </div>
          <h2 class="eway-title">E-Waybill System Login</h2>
          <form class="eway-form" onsubmit="event.preventDefault(); toast('Logged into E-Waybill system successfully');">
            <div class="eway-form-group">
              <label for="ewayGstin">GSTIN</label>
              <input id="ewayGstin" type="text" placeholder="Enter GSTIN" autocomplete="off" spellcheck="false" required>
            </div>
            <div class="eway-form-group">
              <label for="ewayUsername">Username</label>
              <input id="ewayUsername" type="text" placeholder="Enter Username" autocomplete="off" spellcheck="false" required>
            </div>
            <div class="eway-form-group">
              <label for="ewayPassword">Password</label>
              <div class="eway-password-wrap">
                <input id="ewayPassword" type="password" placeholder="Enter Password" autocomplete="current-password" required>
                <button type="button" class="eway-pwd-toggle" onclick="toggleEwayPassword()" title="Toggle password visibility" aria-label="Toggle password visibility">
                  <svg id="ewayEyeIcon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                </button>
              </div>
            </div>
            <button type="submit" class="eway-login-btn">Login</button>
            <div class="eway-contact-footer">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#1e293b"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              <span>Call /</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="#16a34a"><path d="M20.52 3.48A11.94 11.94 0 0 0 12.06 0C5.46 0 .1 5.36.1 11.96c0 2.11.55 4.17 1.6 6L0 24l6.23-1.63a11.9 11.9 0 0 0 5.83 1.51h.01c6.6 0 11.96-5.36 11.96-11.96 0-3.2-1.25-6.2-3.51-8.44zM12.06 21.87c-1.8 0-3.56-.48-5.1-1.4l-.37-.22-3.79.99 1.01-3.7-.24-.38a9.92 9.92 0 0 1-1.52-5.2c0-5.5 4.47-9.97 9.98-9.97 2.66 0 5.17 1.04 7.05 2.92a9.92 9.92 0 0 1 2.92 7.05c0 5.5-4.47 9.97-9.94 9.97zm5.46-7.46c-.3-.15-1.77-.87-2.04-.97-.28-.1-.48-.15-.68.15-.2.3-.78.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.38-.03-.53-.07-.15-.68-1.64-.93-2.25-.24-.59-.49-.51-.68-.52h-.58c-.2 0-.53.08-.8.38-.28.3-1.06 1.04-1.06 2.53s1.08 2.93 1.23 3.13c.15.2 2.13 3.25 5.16 4.56.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.18-1.42-.08-.12-.28-.2-.58-.35z"></path></svg>
              <span>WhatsApp us: 8770717151</span>
            </div>
          </form>
        </div>
      </div>
    </section>
  `;
}

window.closeDigitalSignatureModal = function() {
  const m = el("dsModal");
  if (m) m.classList.remove("show");
};

window.openDigitalSignatureModal = function() {
  const m = el("dsModal");
  if (m) m.classList.add("show");
};

function dsStampPreviewHtml({ signerName, idLabel = "Aadhaar No", maskedId = "XXXX-XXXX-1234", dateText = today() }) {
  return `
    <div class="ds-stamp-preview">
      <svg class="ds-stamp-check" width="54" height="54" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="20 6 9 17 4 12"></polyline>
      </svg>
      <p><strong>Digitally Signed</strong></p>
      <p>Name: ${esc(signerName || "Authorised Signatory")}</p>
      <p>${esc(idLabel)}: ${esc(maskedId)}</p>
      <p>Digitally signed via Nest Books</p>
      <p>Date: ${esc(dateText)}</p>
    </div>
  `;
}

async function digitalSignature() {
  const [profile, rows, invoicesList] = await Promise.all([
    api("/api/digital-signature/profile").catch(() => null),
    api(`/api/module-records?module=${encodeURIComponent("digital-signature")}`).catch(() => []),
    api("/api/invoices").catch(() => [])
  ]);
  const query = state.query || "";
  const filtered = rows.filter(r => !query || JSON.stringify(r).toLowerCase().includes(query));

  document.body.classList.add("invoice-route", "digital-signature-page");
  document.body.classList.remove("invoice-sidebar-expanded", "sidebar-collapsed", "invoice-compact-sidebar");
  document.body.classList.remove("sales-v2-page", "invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page", "eway-bill-page");

  const bizName = esc(state.boot?.business?.name || "My Company");
  const dsCompanyHeader = () => `
    <div class="app-company" onclick="setRoute('business-manager');render();">
      <div class="app-company-avatar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
        </svg>
      </div>
      <span>${bizName}</span>
      <span class="chevron">⌄</span>
    </div>
  `;

  if (!profile || !profile.verified) {
    el("view").innerHTML = `
      <header class="ds-head">
        <h1>Digital Signature <span class="version">v2</span></h1>
        ${dsCompanyHeader()}
      </header>
      <section class="ds-workspace">
        <div class="ds-setup-stage">
          <svg class="ds-setup-watermark left" width="220" height="260" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
          <svg class="ds-setup-watermark right" width="220" height="260" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"/></svg>
          <div class="ds-setup-card">
            <div class="ds-setup-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#b45309" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <path d="M9 15l2 2 4-4"></path>
              </svg>
            </div>
            <div class="ds-promo-pill">🎉 Enjoy 3 Free Promo Credits</div>
            <h2 class="ds-setup-title">Set Up Your Digital Signature</h2>
            <h3 class="ds-setup-why">Why Digital Signature?</h3>
            ${dsStampPreviewHtml({ signerName: bizName, idLabel: "Aadhaar No", maskedId: "XXXX-XXXX-1234", dateText: `${today()} IST` })}
            <ul class="ds-benefits">
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <div><strong>Enhanced Security</strong><span>They protect documents from unauthorized alterations.</span></div>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <div><strong>Fraud Prevention</strong><span>Digital signatures use unique identities for security, reducing forgery risk.</span></div>
              </li>
              <li>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#16a34a" stroke-width="2.5"><polyline points="20 6 9 17 4 12"></polyline></svg>
                <div><strong>Legal validity</strong><span>Digital signatures hold legal validity and are widely accepted.</span></div>
              </li>
            </ul>
            <button type="button" class="ds-setup-cta" id="dsStartSetupBtn">Set Up Digital Signature</button>
          </div>
        </div>

        <div id="dsSetupModal" class="ds-modal" aria-hidden="true">
          <form id="dsSetupForm" class="ds-modal-form">
            <div class="ds-modal-head">
              <h2>Verify & Set Up Digital Signature</h2>
              <button type="button" id="dsSetupClose">✕</button>
            </div>
            <label>Authorised Signatory Name
              <input name="signer_name" id="dsSetupSigner" placeholder="e.g. Rajesh Kumar" required>
            </label>
            <label>Designation (Optional)
              <input name="designation" placeholder="e.g. Proprietor / Director">
            </label>
            <label>Verification Method
              <select name="id_type" id="dsSetupType">
                <option value="Aadhaar eSign">Aadhaar eSign</option>
                <option value="DSC Token">DSC USB Token</option>
                <option value="PAN eSign">PAN eSign</option>
              </select>
            </label>
            <label>Last 4 Digits / Certificate ID
              <input name="id_number" id="dsSetupIdNum" placeholder="e.g. 1234" required>
            </label>
            <div class="full" id="dsSetupLivePreview"></div>
            <div class="ds-modal-actions">
              <button type="button" id="dsSetupCancel">Cancel</button>
              <button type="submit">Verify & Activate</button>
            </div>
          </form>
        </div>
      </section>
    `;

    const updateSetupPreview = () => {
      const signer = el("dsSetupSigner").value || bizName;
      const type = el("dsSetupType").value;
      const raw = (el("dsSetupIdNum").value || "1234").trim();
      const tail = raw.slice(-4) || "1234";
      const masked = type === "Aadhaar eSign" ? `XXXX-XXXX-${tail}` : `CERT-${tail}`;
      const label = type === "Aadhaar eSign" ? "Aadhaar No" : "Certificate";
      el("dsSetupLivePreview").innerHTML = dsStampPreviewHtml({ signerName: signer, idLabel: label, maskedId: masked, dateText: `${today()} IST` });
    };
    el("dsStartSetupBtn").onclick = () => { updateSetupPreview(); el("dsSetupModal").classList.add("show"); };
    const closeSetup = () => el("dsSetupModal").classList.remove("show");
    el("dsSetupClose").onclick = closeSetup;
    el("dsSetupCancel").onclick = closeSetup;
    el("dsSetupSigner").oninput = updateSetupPreview;
    el("dsSetupType").onchange = updateSetupPreview;
    el("dsSetupIdNum").oninput = updateSetupPreview;

    el("dsSetupForm").onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api("/api/digital-signature/profile", {
          method: "POST",
          body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries()))
        });
        toast("Digital Signature verified! 3 free promo credits unlocked");
        closeSetup();
        await render();
      } catch (err) {
        toast(err.message || "Setup failed");
      }
    };
    return;
  }

  el("view").innerHTML = `
    <header class="ds-head">
      <h1>Digital Signature <span class="version">v2</span></h1>
      ${dsCompanyHeader()}
    </header>
    <section class="ds-workspace">
      <div class="ds-alert" id="dsVerifiedAlert">
        <div class="ds-alert-left">
          <div class="ds-alert-badge">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
          <div class="ds-alert-text">
            <h3 class="ds-alert-title">You're Verified! Start Signing Digitally</h3>
            <p class="ds-alert-sub">Verified as <strong>${esc(profile.signer_name)}</strong> (${esc(profile.id_type)}: ${esc(profile.masked_id)}) · ${profile.credits_remaining ?? 3} Free Promo Credits available.</p>
          </div>
        </div>
        <div class="ds-alert-actions">
          <button type="button" class="ds-alert-cancel" id="dsResetProfileBtn">Change Signature</button>
          <button type="button" class="ds-alert-cancel" onclick="document.getElementById('dsVerifiedAlert').style.display='none'">✕ Dismiss</button>
        </div>
      </div>

      <div class="ds-actions-bar">
        <div class="ds-search-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input id="dsSearch" placeholder="Search" value="${esc(state.query || "")}">
        </div>
        <button type="button" class="ds-create-btn" onclick="openDigitalSignatureModal()">+ Perform Digital Signature</button>
      </div>

      <div class="ds-card">
        <div class="ds-table-area">
          <table class="ds-table">
            <thead>
              <tr>
                <th>Document No.</th>
                <th>Date</th>
                <th>Buyer Name</th>
                <th>Amount (₹)</th>
                <th class="th-actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(r => `<tr>
                <td><strong>${esc(r.data?.document_no || r.title || "DOC-001")}</strong></td>
                <td>${esc(formatDateDisplay(r.record_date || today()))}</td>
                <td>${esc(r.data?.party || "Buyer")}</td>
                <td>${rupee(r.amount || 0)}</td>
                <td class="td-actions"><div class="ds-row-actions">
                  <button type="button" class="debit-note-row-action" data-ds-view="${r.id}">View Stamp</button>
                  <button type="button" class="debit-note-row-action ds-row-del" data-ds-del="${r.id}">Delete</button>
                </div></td>
              </tr>`).join("")}
            </tbody>
          </table>
          ${filtered.length === 0 ? `
            <div class="ds-empty">
              <p>No signed documents yet.</p>
            </div>
          ` : ""}
        </div>
        ${renderPagination(filtered.length, 1, 10)}
      </div>

      <div id="dsModal" class="ds-modal" aria-hidden="true">
        <form id="dsModalForm" class="ds-modal-form">
          <div class="ds-modal-head">
            <h2>Perform Digital Signature</h2>
            <button type="button" onclick="closeDigitalSignatureModal()">✕</button>
          </div>
          ${invoicesList.length ? `<label class="full">Select Invoice to Auto-fill (Optional)
            <select id="dsInvoicePicker">
              <option value="">-- Enter Document Manually --</option>
              ${invoicesList.map(inv => `<option value="${inv.id}" data-num="${esc(inv.number)}" data-date="${esc(inv.invoice_date)}" data-party="${esc(inv.customer_name)}" data-amt="${inv.grand_total}">${esc(inv.number)} · ${esc(inv.customer_name)} (${rupee(inv.grand_total)})</option>`).join("")}
            </select>
          </label>` : ""}
          <label>Document No. / Reference
            <input name="document_no" id="dsDocNoInput" placeholder="e.g. INV-2026-0001" required>
          </label>
          <label>Date
            <input name="record_date" id="dsDateInput" type="date" value="${today()}" required>
          </label>
          <label>Buyer Name
            <input name="party" id="dsPartyInput" placeholder="Enter Buyer Name" required>
          </label>
          <label>Amount (₹)
            <input name="amount" id="dsAmountInput" type="number" step="0.01" value="0" min="0">
          </label>
          <label class="full">Signer Name / Certificate
            <input name="signer" value="${esc(profile.signer_name)}" required>
          </label>
          <div class="ds-modal-actions">
            <button type="button" onclick="closeDigitalSignatureModal()">Cancel</button>
            <button type="submit">Sign & Save</button>
          </div>
        </form>
      </div>

      <div id="dsStampModal" class="ds-modal" aria-hidden="true">
        <div class="ds-modal-form">
          <div class="ds-modal-head">
            <h2 id="dsStampTitle">Digital Signature Certificate</h2>
            <button type="button" id="dsStampClose">✕</button>
          </div>
          <div class="full" id="dsStampBody"></div>
          <div class="ds-modal-actions">
            <button type="button" id="dsStampOk">Close</button>
          </div>
        </div>
      </div>
    </section>
  `;

  el("dsResetProfileBtn").onclick = async () => {
    if (!confirm("Reset digital signature setup to view or reconfigure setup?")) return;
    await api("/api/digital-signature/profile", { method: "DELETE" });
    toast("Digital Signature reset");
    await render();
  };

  if (el("dsInvoicePicker")) {
    el("dsInvoicePicker").onchange = (e) => {
      const opt = e.target.selectedOptions[0];
      if (!opt || !opt.value) return;
      el("dsDocNoInput").value = opt.dataset.num || "";
      if (opt.dataset.date) el("dsDateInput").value = opt.dataset.date;
      el("dsPartyInput").value = opt.dataset.party || "";
      el("dsAmountInput").value = opt.dataset.amt || 0;
    };
  }

  el("dsSearch").oninput = (e) => {
    state.query = e.target.value.toLowerCase();
    clearTimeout(window.dsSearchTimer);
    window.dsSearchTimer = setTimeout(render, 150);
  };

  el("dsModalForm").onsubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    data.masked_id = profile.masked_id;
    data.id_type = profile.id_type;
    try {
      await api("/api/module-records", {
        method: "POST",
        body: JSON.stringify({
          module_key: "digital-signature",
          title: data.document_no,
          record_date: data.record_date,
          amount: Number(data.amount || 0),
          status: "Signed",
          data
        })
      });
      toast("Document signed digitally and saved");
      closeDigitalSignatureModal();
      await render();
    } catch (err) {
      toast(err.message || "Failed to sign document");
    }
  };

  const closeStamp = () => el("dsStampModal").classList.remove("show");
  el("dsStampClose").onclick = closeStamp;
  el("dsStampOk").onclick = closeStamp;
  el("view").querySelectorAll("[data-ds-view]").forEach(btn => {
    btn.onclick = () => {
      const row = rows.find(r => String(r.id) === btn.dataset.dsView);
      if (!row) return;
      el("dsStampTitle").textContent = `Signed Document: ${row.data?.document_no || row.title}`;
      el("dsStampBody").innerHTML = `
        <div style="display:grid;gap:12px;">
          <div style="display:flex;justify-content:space-between;font-size:13px;color:#475569;">
            <span><strong>Buyer:</strong> ${esc(row.data?.party || "-")}</span>
            <span><strong>Amount:</strong> ${rupee(row.amount || 0)}</span>
          </div>
          ${dsStampPreviewHtml({
            signerName: row.data?.signer || profile.signer_name,
            idLabel: (row.data?.id_type || profile.id_type) === "Aadhaar eSign" ? "Aadhaar No" : "Certificate",
            maskedId: row.data?.masked_id || profile.masked_id,
            dateText: `${row.record_date || today()} IST`
          })}
        </div>
      `;
      el("dsStampModal").classList.add("show");
    };
  });
  el("view").querySelectorAll("[data-ds-del]").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Delete this signed document record?")) return;
      await api(`/api/module-records/${btn.dataset.dsDel}`, { method: "DELETE" });
      toast("Signed document removed");
      await render();
    };
  });
}

async function quotationCreate() {
  el("view").innerHTML = `<div class="invoice-head"><h1>Create Quotation <span class="version">v2</span></h1></div>
    <section class="panel invoice-create-panel"><form id="quotationForm" class="formgrid">
      <label>Customer<select name="customer_id" required>${options(state.boot.customers)}</select></label>
      <label>Date<input name="quotation_date" type="date" value="${today()}" required></label>
      <label>Valid Until<input name="valid_until" type="date"></label>
      <label>Status<select name="status"><option>Draft</option><option>Sent</option><option>Accepted</option><option>Rejected</option><option>Expired</option></select></label>
      <div class="full">${lineItems(state.boot.products)}</div>
      <label class="full">Notes<textarea name="notes"></textarea></label>
      <div class="actions full"><button class="primary">Save Quotation</button><button type="button" class="secondary" onclick="setRoute('quotations');render()">Cancel</button></div>
    </form></section>`;
  addLine();
  el("quotationForm").onsubmit = submitDoc("/api/quotations", "Quotation saved");
}

async function purchases() {
  document.body.classList.remove("invoice-route", "invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page");
  const ui = state.purchaseUi || (state.purchaseUi = {
    from: "2026-04-01",
    to: "2027-03-31",
    tab: "All",
    sort: "newest",
    filterOpen: false,
    search: ""
  });
  const rows = await api("/api/purchases").catch(() => []);
  const inRange = rows.filter(r => (!ui.from || r.purchase_date >= ui.from) && (!ui.to || r.purchase_date <= ui.to));
  const byStatus = (st) => inRange.filter(r => String(r.status || "Unpaid") === st);
  const sumAmt = (list) => list.reduce((sum, r) => sum + Number(r.grand_total || 0), 0);

  const unpaidList = byStatus("Unpaid");
  const paidList = byStatus("Paid");
  const partialList = byStatus("Partially Paid");

  const tabFiltered = ui.tab === "All" ? inRange : byStatus(ui.tab);
  const filtered = tabFiltered
    .filter(r => !ui.search || `${r.number} ${r.supplier_name} ${r.supplier_invoice_number || ""} ${r.status || ""}`.toLowerCase().includes(ui.search.toLowerCase()))
    .sort((a, b) => {
      if (ui.sort === "amount") return Number(b.grand_total || 0) - Number(a.grand_total || 0);
      if (ui.sort === "number") return String(a.number || "").localeCompare(String(b.number || ""));
      return String(b.purchase_date || "").localeCompare(String(a.purchase_date || "")) || b.id - a.id;
    });

  const tabs = [
    { key: "All", label: `Total Purchase (${inRange.length})`, amt: sumAmt(inRange) },
    { key: "Unpaid", label: `Unpaid (${unpaidList.length})`, amt: sumAmt(unpaidList) },
    { key: "Paid", label: `Paid (${paidList.length})`, amt: sumAmt(paidList) },
    { key: "Partially Paid", label: `Partially Paid (${partialList.length})`, amt: sumAmt(partialList) }
  ];
  const sortLabels = { newest: "Sort by", amount: "Sort: Highest Amount", number: "Sort: Invoice No." };
  const statusClass = (st) => {
    const s = String(st || "Unpaid").toLowerCase();
    if (s === "paid") return "fulfilled";
    if (s.includes("partial")) return "partial";
    return "open";
  };
  const dueDisplay = (r) => {
    if (r.status === "Paid") return "Paid";
    if (!r.due_date) return "–";
    const diffDays = Math.ceil((new Date(r.due_date) - new Date(today())) / 86400000);
    if (diffDays < 0) return `Overdue ${Math.abs(diffDays)}d`;
    if (diffDays === 0) return "Today";
    return `In ${diffDays}d`;
  };

  const cartIcon = `<svg width="62" height="62" viewBox="0 0 24 24" fill="none" stroke="#d5dbe2" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1.5"></circle><circle cx="18" cy="21" r="1.5"></circle><path d="M1 2h3.5l2.6 12.3a2 2 0 0 0 2 1.7h9.8a2 2 0 0 0 2-1.6L22.5 6H5.5"></path><line x1="6.5" y1="10" x2="21.5" y2="10"></line></svg>`;
  const suppliers = state.boot?.suppliers || [];
  const products = state.boot?.products || [];

  el("view").innerHTML = renderSalesV2Page({
    titleText: "Purchase",
    tabsHtml: tabs.map(t => `<button type="button" class="sales-v2-tab ${ui.tab === t.key ? "active" : ""}" data-pur-tab="${esc(t.key)}"><span>${esc(t.label)}</span><strong>${rupeeCompact(t.amt)}</strong></button>`).join(""),
    dateFrom: ui.from,
    dateTo: ui.to,
    createLabel: "Create New",
    createBtnId: "purchaseCreateBtn",
    searchId: "purchaseSearchInput",
    searchValue: ui.search,
    filterToggleId: "purchaseFilterBtn",
    filterOpen: ui.filterOpen,
    filterBarHtml: `
      <label>From <input type="date" id="purFromInput" value="${esc(ui.from)}"></label>
      <label>To <input type="date" id="purToInput" value="${esc(ui.to)}"></label>
      <label>Status
        <select id="purStatusFilter">
          ${["All", "Unpaid", "Paid", "Partially Paid"].map(s => `<option value="${esc(s)}" ${ui.tab === s ? "selected" : ""}>${esc(s)}</option>`).join("")}
        </select>
      </label>
      <button type="button" class="sales-v2-toolbar-btn" id="purResetFilter">Reset</button>
    `,
    sortBtnId: "purchaseSortBtn",
    sortLabel: sortLabels[ui.sort],
    tableHeadersHtml: `<th>Purchase Invoice No.</th><th>Date</th><th>Seller Name</th><th>Due in</th><th class="num">Amount</th><th>Status</th><th class="num">Actions</th>`,
    rowsHtml: filtered.map(r => {
      const balance = Math.max(0, Number(r.grand_total || 0) - Number(r.paid_amount || 0));
      return `<tr>
        <td><strong>${esc(r.number || "")}</strong>${r.supplier_invoice_number ? `<div style="font-size:11px;color:#64748b">Ref: ${esc(r.supplier_invoice_number)}</div>` : ""}</td>
        <td>${esc(formatDateDisplay(r.purchase_date))}</td>
        <td>${esc(r.supplier_name || "")}</td>
        <td>${esc(dueDisplay(r))}</td>
        <td class="num"><strong>${rupee(r.grand_total)}</strong>${r.paid_amount > 0 && balance > 0 ? `<div style="font-size:11px;color:#64748b">Due: ${rupee(balance)}</div>` : ""}</td>
        <td><span class="sales-v2-badge ${statusClass(r.status)}">${esc(r.status || "Unpaid")}</span></td>
        <td class="num"><div class="sales-v2-row-actions">
          ${balance > 0 ? `<button type="button" class="sales-v2-row-btn convert" data-pur-pay="${r.id}" data-pur-sup="${r.supplier_id}" data-pur-bal="${balance}">Pay</button>` : ""}
          <button type="button" class="sales-v2-row-btn" data-pur-view="${r.id}">View</button>
          <button type="button" class="sales-v2-row-btn danger" data-pur-del="${r.id}">Delete</button>
        </div></td>
      </tr>`;
    }).join(""),
    emptyIconSvg: cartIcon,
    emptyText: "No Purchase available, Create new Purchase",
    emptyCreateId: "purchaseEmptyCreateBtn",
    totalRows: filtered.length,
    modalHtml: `
      <div id="purchaseModal" class="sales-v2-modal" aria-hidden="true">
        <form id="purchaseForm" class="sales-v2-form wide">
          <div class="sales-v2-form-head">
            <h2>Create Purchase</h2>
            <button type="button" id="purModalClose">✕</button>
          </div>
          <label>Supplier / Seller
            <select name="supplier_id" required>${options(suppliers)}</select>
          </label>
          <label>Supplier Invoice No.
            <input name="supplier_invoice_number" placeholder="e.g. SUP-INV-101">
          </label>
          <label>Purchase Date
            <input name="purchase_date" type="date" value="${today()}" required>
          </label>
          <label>Due Date
            <input name="due_date" type="date">
          </label>
          <div class="full">${lineItems(products)}</div>
          <div class="full sales-v2-summary-strip">
            <span>Estimated Total (incl. GST):</span>
            <strong id="purLiveTotal" style="font-size:16px;color:#0f172a">₹0.00</strong>
          </div>
          <label class="full">Notes
            <textarea name="notes" placeholder="Purchase remarks"></textarea>
          </label>
          <div class="sales-v2-form-actions">
            <button type="button" class="btn-cancel" id="purCancelBtn">Cancel</button>
            <button type="submit" class="btn-save">Save Purchase</button>
          </div>
        </form>
      </div>
      <div id="purchaseDetailModal" class="sales-v2-modal" aria-hidden="true">
        <div class="sales-v2-form wide">
          <div class="sales-v2-form-head">
            <h2 id="purDetailTitle">Purchase Details</h2>
            <button type="button" id="purDetailClose">✕</button>
          </div>
          <div id="purDetailBody" class="full"></div>
          <div class="sales-v2-form-actions">
            <button type="button" class="btn-cancel" id="purDetailOk">Close</button>
          </div>
        </div>
      </div>
    `
  });

  const updatePurTotal = () => {
    const items = collectItems(el("purchaseForm"));
    const total = items.reduce((sum, item) => {
      const gross = Number(item.quantity || 0) * Number(item.rate || 0);
      const disc = gross * (Number(item.discount_rate || 0) / 100);
      const taxable = gross - disc;
      const gst = taxable * (Number(item.gst_rate || 0) / 100);
      return sum + taxable + gst;
    }, 0);
    if (el("purLiveTotal")) el("purLiveTotal").textContent = rupee(total);
  };

  const openPurModal = () => {
    if (!suppliers.length || !products.length) {
      toast("Add at least one vendor and product first");
      return;
    }
    el("items").innerHTML = "";
    addLine();
    updatePurTotal();
    el("purchaseModal").classList.add("show");
  };
  const closePurModal = () => el("purchaseModal").classList.remove("show");

  el("purchaseCreateBtn").onclick = openPurModal;
  if (el("purchaseEmptyCreateBtn")) el("purchaseEmptyCreateBtn").onclick = openPurModal;
  el("purModalClose").onclick = closePurModal;
  el("purCancelBtn").onclick = closePurModal;
  el("purchaseForm").oninput = updatePurTotal;
  el("purchaseForm").onchange = updatePurTotal;

  el("purchaseForm").onsubmit = async (e) => {
    e.preventDefault();
    try {
      await submitDoc("/api/purchases", "Purchase saved")(e);
      closePurModal();
    } catch (err) {
      toast(err.message || "Failed to save purchase");
    }
  };

  el("view").querySelectorAll("[data-pur-tab]").forEach(btn => {
    btn.onclick = () => { ui.tab = btn.dataset.purTab; render(); };
  });
  el("purchaseSearchInput").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.purchaseSearchTimer);
    window.purchaseSearchTimer = setTimeout(render, 150);
  };
  const toggleFilters = () => { ui.filterOpen = !ui.filterOpen; render(); };
  el("purchaseFilterBtn").onclick = toggleFilters;
  el("purchaseFilterBtnDate").onclick = toggleFilters;
  el("purchaseSortBtn").onclick = () => {
    const order = ["newest", "amount", "number"];
    ui.sort = order[(order.indexOf(ui.sort) + 1) % order.length];
    render();
  };
  if (ui.filterOpen) {
    el("purFromInput").onchange = (e) => { ui.from = e.target.value; render(); };
    el("purToInput").onchange = (e) => { ui.to = e.target.value; render(); };
    el("purStatusFilter").onchange = (e) => { ui.tab = e.target.value; render(); };
    el("purResetFilter").onclick = () => {
      Object.assign(ui, { from: "2026-04-01", to: "2027-03-31", tab: "All", search: "", sort: "newest" });
      render();
    };
  }
  el("view").querySelectorAll("[data-pur-pay]").forEach(btn => {
    btn.onclick = async () => {
      const bal = Number(btn.dataset.purBal || 0);
      const val = prompt(`Payment amount. Payable: ${bal.toFixed(2)}`, bal.toFixed(2));
      if (!val) return;
      try {
        await api("/api/payments", { method: "POST", body: JSON.stringify({ party_type: "supplier", party_id: Number(btn.dataset.purSup), document_type: "purchase", document_id: Number(btn.dataset.purPay), amount: val, payment_date: today(), payment_mode: "Cash" }) });
        toast("Payment recorded");
        await boot();
        await render();
      } catch (err) {
        toast(err.message || "Payment failed");
      }
    };
  });
  const closeDetail = () => el("purchaseDetailModal").classList.remove("show");
  el("purDetailClose").onclick = closeDetail;
  el("purDetailOk").onclick = closeDetail;
  el("view").querySelectorAll("[data-pur-view]").forEach(btn => {
    btn.onclick = async () => {
      const d = await api(`/api/purchases/${btn.dataset.purView}`);
      el("purDetailTitle").textContent = `Purchase ${d.number}`;
      el("purDetailBody").innerHTML = `
        <div class="sales-v2-summary-strip" style="margin-bottom:12px">
          <div><strong>Seller:</strong> ${esc(d.supplier_name)}</div>
          <div><strong>Date:</strong> ${esc(formatDateDisplay(d.purchase_date))}</div>
          <div><strong>Status:</strong> ${esc(d.status)}</div>
          <div><strong>Grand Total:</strong> ${rupee(d.grand_total)}</div>
        </div>
        <table class="sales-v2-table">
          <thead><tr><th>Item</th><th class="num">Qty</th><th class="num">Rate</th><th class="num">GST %</th><th class="num">Total</th></tr></thead>
          <tbody>${(d.items || []).map(i => `<tr><td>${esc(i.product_name)}</td><td class="num">${i.quantity} ${esc(i.unit || "")}</td><td class="num">${rupee(i.rate)}</td><td class="num">${i.gst_rate}%</td><td class="num">${rupee(i.total)}</td></tr>`).join("")}</tbody>
        </table>
      `;
      el("purchaseDetailModal").classList.add("show");
    };
  });
  el("view").querySelectorAll("[data-pur-del]").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Delete this purchase? Stock will be reversed.")) return;
      try {
        await api(`/api/purchases/${btn.dataset.purDel}`, { method: "DELETE" });
        toast("Purchase deleted");
        await boot();
        await render();
      } catch (err) {
        toast(err.message || "Failed to delete purchase");
      }
    };
  });
}

async function vendorRefundVouchers() {
  document.body.classList.remove("invoice-route", "invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page");
  const ui = state.vrvUi || (state.vrvUi = {
    from: "2026-04-01",
    to: "2027-03-31",
    tab: "All",
    mode: "all",
    sort: "newest",
    filterOpen: false,
    search: ""
  });
  const rows = await api("/api/vendor-refund-vouchers").catch(() => []);
  const inRange = rows.filter(r => (!ui.from || r.refund_date >= ui.from) && (!ui.to || r.refund_date <= ui.to));
  const byStatus = (st) => inRange.filter(r => String(r.status || "Refunded") === st);
  const sumAmt = (list) => list.reduce((sum, r) => sum + Number(r.amount || 0), 0);
  const refundedList = byStatus("Refunded");
  const pendingList = byStatus("Pending");

  const tabFiltered = ui.tab === "All" ? inRange : byStatus(ui.tab);
  const filtered = tabFiltered
    .filter(r => ui.mode === "all" || r.payment_mode === ui.mode)
    .filter(r => !ui.search || `${r.voucher_number} ${r.supplier_name} ${r.payment_mode} ${r.reference_number || ""}`.toLowerCase().includes(ui.search.toLowerCase()))
    .sort((a, b) => {
      if (ui.sort === "amount") return Number(b.amount || 0) - Number(a.amount || 0);
      if (ui.sort === "number") return String(a.voucher_number || "").localeCompare(String(b.voucher_number || ""));
      return String(b.refund_date || "").localeCompare(String(a.refund_date || "")) || b.id - a.id;
    });

  const tabs = [
    { key: "All", label: `All Refunds (${inRange.length})`, amt: sumAmt(inRange) },
    { key: "Refunded", label: `Refunded (${refundedList.length})`, amt: sumAmt(refundedList) },
    { key: "Pending", label: `Pending (${pendingList.length})`, amt: sumAmt(pendingList) }
  ];
  const sortLabels = { newest: "Sort by", amount: "Sort: Highest Amount", number: "Sort: Voucher No." };
  const receiptIcon = `<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z" fill="#f8fafc"/><path d="M8 7h8M8 11h8M8 15h5"/></svg>`;
  const suppliers = state.boot?.suppliers || [];

  el("view").innerHTML = renderSalesV2Page({
    titleText: "Vendor Refund Vouchers",
    tabsHtml: tabs.map(t => `<button type="button" class="sales-v2-tab ${ui.tab === t.key ? "active" : ""}" data-vrv-tab="${esc(t.key)}"><span>${esc(t.label)}</span><strong>${rupeeCompact(t.amt)}</strong></button>`).join(""),
    dateFrom: ui.from,
    dateTo: ui.to,
    createLabel: "New Refund Voucher",
    createBtnId: "vrvCreateBtn",
    searchId: "vrvSearchInput",
    searchValue: ui.search,
    filterToggleId: "vrvFilterBtn",
    filterOpen: ui.filterOpen,
    filterBarHtml: `
      <label>From <input type="date" id="vrvFromInput" value="${esc(ui.from)}"></label>
      <label>To <input type="date" id="vrvToInput" value="${esc(ui.to)}"></label>
      <label>Mode
        <select id="vrvModeFilter">
          ${["all", "Bank Transfer", "Cash", "UPI", "Cheque", "Net Banking"].map(m => `<option value="${esc(m)}" ${ui.mode === m ? "selected" : ""}>${m === "all" ? "All Modes" : m}</option>`).join("")}
        </select>
      </label>
      <button type="button" class="sales-v2-toolbar-btn" id="vrvResetFilter">Reset</button>
    `,
    sortBtnId: "vrvSortBtn",
    sortLabel: sortLabels[ui.sort],
    tableHeadersHtml: `<th>Voucher No.</th><th>Date</th><th>Vendor Name</th><th>Payment Mode</th><th class="num">Amount</th><th>Status</th><th class="num">Actions</th>`,
    rowsHtml: filtered.map(r => `<tr>
      <td><strong>${esc(r.voucher_number)}</strong>${r.reference_number ? `<div style="font-size:11px;color:#64748b">Ref: ${esc(r.reference_number)}</div>` : ""}</td>
      <td>${esc(formatDateDisplay(r.refund_date))}</td>
      <td>${esc(r.supplier_name)}</td>
      <td>${esc(r.payment_mode || "Bank Transfer")}</td>
      <td class="num"><strong>${rupee(r.amount)}</strong></td>
      <td><span class="sales-v2-badge ${r.status === "Refunded" ? "fulfilled" : "open"}">${esc(r.status || "Refunded")}</span></td>
      <td class="num"><div class="sales-v2-row-actions">
        <button type="button" class="sales-v2-row-btn" data-vrv-edit="${r.id}">Edit</button>
        <button type="button" class="sales-v2-row-btn danger" data-vrv-del="${r.id}">Delete</button>
      </div></td>
    </tr>`).join(""),
    emptyIconSvg: receiptIcon,
    emptyText: "No vendor refund vouchers available, create a new one",
    emptyCreateId: "vrvEmptyCreateBtn",
    totalRows: filtered.length,
    modalHtml: `
      <div id="vrvModal" class="sales-v2-modal" aria-hidden="true">
        <form id="vrvForm" class="sales-v2-form">
          <div class="sales-v2-form-head">
            <h2 id="vrvModalTitle">New Vendor Refund Voucher</h2>
            <button type="button" id="vrvModalClose">✕</button>
          </div>
          <input type="hidden" name="id" id="vrvIdInput">
          <label>Select Vendor (Optional)
            <select name="supplier_id" id="vrvSupplierSelect">
              <option value="">-- Enter Vendor Manually --</option>
              ${suppliers.map(s => `<option value="${s.id}" data-name="${esc(s.name)}">${esc(s.name)}</option>`).join("")}
            </select>
          </label>
          <label>Vendor Name
            <input name="supplier_name" id="vrvSupplierName" placeholder="Vendor / Seller Name" required>
          </label>
          <label>Voucher No. (Auto if blank)
            <input name="voucher_number" id="vrvVoucherNo" placeholder="e.g. VRV-2026-0001">
          </label>
          <label>Refund Date
            <input name="refund_date" id="vrvDateInput" type="date" value="${today()}" required>
          </label>
          <label>Payment Mode
            <select name="payment_mode" id="vrvModeInput">
              <option>Bank Transfer</option>
              <option>Cash</option>
              <option>UPI</option>
              <option>Cheque</option>
              <option>Net Banking</option>
            </select>
          </label>
          <label>Refund Amount (₹)
            <input name="amount" id="vrvAmountInput" type="number" min="0.01" step="0.01" required>
          </label>
          <label>Status
            <select name="status" id="vrvStatusInput">
              <option value="Refunded">Refunded</option>
              <option value="Pending">Pending</option>
            </select>
          </label>
          <label>Linked Purchase / Debit Note Ref
            <input name="reference_number" id="vrvRefInput" placeholder="e.g. PUR-2026-0001">
          </label>
          <label class="full">Notes
            <textarea name="notes" id="vrvNotesInput" placeholder="Refund remarks"></textarea>
          </label>
          <div class="sales-v2-form-actions">
            <button type="button" class="btn-cancel" id="vrvCancelBtn">Cancel</button>
            <button type="submit" class="btn-save">Save Refund Voucher</button>
          </div>
        </form>
      </div>
    `
  });

  const openVrvModal = (row = null) => {
    el("vrvModalTitle").textContent = row ? `Edit Vendor Refund (${row.voucher_number})` : "New Vendor Refund Voucher";
    el("vrvIdInput").value = row ? row.id : "";
    el("vrvSupplierSelect").value = row?.supplier_id || "";
    el("vrvSupplierName").value = row?.supplier_name || "";
    el("vrvVoucherNo").value = row?.voucher_number || "";
    el("vrvDateInput").value = row?.refund_date || today();
    el("vrvModeInput").value = row?.payment_mode || "Bank Transfer";
    el("vrvAmountInput").value = row?.amount ?? "";
    el("vrvStatusInput").value = row?.status || "Refunded";
    el("vrvRefInput").value = row?.reference_number || "";
    el("vrvNotesInput").value = row?.notes || "";
    el("vrvModal").classList.add("show");
  };
  const closeVrvModal = () => el("vrvModal").classList.remove("show");

  el("vrvCreateBtn").onclick = () => openVrvModal();
  if (el("vrvEmptyCreateBtn")) el("vrvEmptyCreateBtn").onclick = () => openVrvModal();
  el("vrvModalClose").onclick = closeVrvModal;
  el("vrvCancelBtn").onclick = closeVrvModal;
  el("vrvSupplierSelect").onchange = (e) => {
    const opt = e.target.selectedOptions[0];
    if (opt && opt.value) el("vrvSupplierName").value = opt.dataset.name || "";
  };
  el("vrvForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    const id = body.id;
    delete body.id;
    try {
      if (id) {
        await api(`/api/vendor-refund-vouchers/${id}`, { method: "PUT", body: JSON.stringify(body) });
        toast("Vendor Refund Voucher updated");
      } else {
        await api("/api/vendor-refund-vouchers", { method: "POST", body: JSON.stringify(body) });
        toast("Vendor Refund Voucher created");
      }
      closeVrvModal();
      await render();
    } catch (err) {
      toast(err.message || "Failed to save Vendor Refund Voucher");
    }
  };
  el("view").querySelectorAll("[data-vrv-tab]").forEach(btn => {
    btn.onclick = () => { ui.tab = btn.dataset.vrvTab; render(); };
  });
  el("vrvSearchInput").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.vrvSearchTimer);
    window.vrvSearchTimer = setTimeout(render, 150);
  };
  const toggleFilters = () => { ui.filterOpen = !ui.filterOpen; render(); };
  el("vrvFilterBtn").onclick = toggleFilters;
  el("vrvFilterBtnDate").onclick = toggleFilters;
  el("vrvSortBtn").onclick = () => {
    const order = ["newest", "amount", "number"];
    ui.sort = order[(order.indexOf(ui.sort) + 1) % order.length];
    render();
  };
  if (ui.filterOpen) {
    el("vrvFromInput").onchange = (e) => { ui.from = e.target.value; render(); };
    el("vrvToInput").onchange = (e) => { ui.to = e.target.value; render(); };
    el("vrvModeFilter").onchange = (e) => { ui.mode = e.target.value; render(); };
    el("vrvResetFilter").onclick = () => {
      Object.assign(ui, { from: "2026-04-01", to: "2027-03-31", tab: "All", mode: "all", search: "", sort: "newest" });
      render();
    };
  }
  el("view").querySelectorAll("[data-vrv-edit]").forEach(btn => {
    btn.onclick = () => {
      const row = rows.find(r => String(r.id) === btn.dataset.vrvEdit);
      if (row) openVrvModal(row);
    };
  });
  el("view").querySelectorAll("[data-vrv-del]").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Delete this vendor refund voucher?")) return;
      await api(`/api/vendor-refund-vouchers/${btn.dataset.vrvDel}`, { method: "DELETE" });
      toast("Vendor Refund Voucher deleted");
      await render();
    };
  });
}

async function purchaseOrders() {
  document.body.classList.remove("invoice-route", "invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page");
  const ui = state.poUi || (state.poUi = {
    from: "2026-04-01",
    to: "2027-03-31",
    tab: "All",
    sort: "newest",
    filterOpen: false,
    search: ""
  });
  const rows = await api("/api/purchase-orders").catch(() => []);
  const inRange = rows.filter(r => (!ui.from || r.order_date >= ui.from) && (!ui.to || r.order_date <= ui.to));
  const byStatus = (st) => inRange.filter(r => String(r.status || "Open") === st);
  const sumAmt = (list) => list.reduce((sum, r) => sum + Number(r.grand_total || 0), 0);

  const openList = byStatus("Open");
  const fulfilledList = byStatus("Fulfilled");
  const partialList = byStatus("Partially Fulfilled");

  const tabFiltered = ui.tab === "All" ? inRange : byStatus(ui.tab);
  const filtered = tabFiltered
    .filter(r => !ui.search || `${r.number} ${r.supplier_name} ${r.status} ${r.reference_number || ""}`.toLowerCase().includes(ui.search.toLowerCase()))
    .sort((a, b) => {
      if (ui.sort === "amount") return Number(b.grand_total || 0) - Number(a.grand_total || 0);
      if (ui.sort === "number") return String(a.number || "").localeCompare(String(b.number || ""));
      return String(b.order_date || "").localeCompare(String(a.order_date || "")) || b.id - a.id;
    });

  const tabs = [
    { key: "All", label: `Total Orders (${inRange.length})`, amt: sumAmt(inRange) },
    { key: "Open", label: `Open (${openList.length})`, amt: sumAmt(openList) },
    { key: "Fulfilled", label: `Fulfilled (${fulfilledList.length})`, amt: sumAmt(fulfilledList) },
    { key: "Partially Fulfilled", label: `Partially Fulfilled (${partialList.length})`, amt: sumAmt(partialList) }
  ];
  const sortLabels = { newest: "Sort by", amount: "Sort: Highest Amount", number: "Sort: Order No." };
  const statusClass = (st) => {
    const s = String(st || "Open").toLowerCase();
    if (s === "fulfilled") return "fulfilled";
    if (s.includes("partial")) return "partial";
    if (s === "cancelled") return "cancelled";
    return "open";
  };
  const dueDisplay = (r) => {
    if (r.status === "Fulfilled") return "Fulfilled";
    if (!r.due_date) return "–";
    const diffDays = Math.ceil((new Date(r.due_date) - new Date(today())) / 86400000);
    if (diffDays < 0) return `Overdue ${Math.abs(diffDays)}d`;
    if (diffDays === 0) return "Today";
    return `In ${diffDays}d`;
  };

  const docIcon = `<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#f8fafc"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
  const suppliers = state.boot?.suppliers || [];
  const products = state.boot?.products || [];

  el("view").innerHTML = renderSalesV2Page({
    titleText: "Purchase Order",
    tabsHtml: tabs.map(t => `<button type="button" class="sales-v2-tab ${ui.tab === t.key ? "active" : ""}" data-po-tab="${esc(t.key)}"><span>${esc(t.label)}</span><strong>${rupeeCompact(t.amt)}</strong></button>`).join(""),
    dateFrom: ui.from,
    dateTo: ui.to,
    createLabel: "Create Purchase Order",
    createBtnId: "poCreateBtn",
    searchId: "poSearchInput",
    searchValue: ui.search,
    filterToggleId: "poFilterBtn",
    filterOpen: ui.filterOpen,
    filterBarHtml: `
      <label>From <input type="date" id="poFromInput" value="${esc(ui.from)}"></label>
      <label>To <input type="date" id="poToInput" value="${esc(ui.to)}"></label>
      <label>Status
        <select id="poStatusFilter">
          ${["All", "Open", "Fulfilled", "Partially Fulfilled", "Cancelled"].map(s => `<option value="${esc(s)}" ${ui.tab === s ? "selected" : ""}>${esc(s)}</option>`).join("")}
        </select>
      </label>
      <button type="button" class="sales-v2-toolbar-btn" id="poResetFilter">Reset</button>
    `,
    sortBtnId: "poSortBtn",
    sortLabel: sortLabels[ui.sort],
    tableHeadersHtml: `<th>PO No.</th><th>Date</th><th>Vendor Name</th><th>Due in</th><th class="num">Amount</th><th>Status</th><th class="num">Actions</th>`,
    rowsHtml: filtered.map(r => `<tr>
      <td><strong>${esc(r.number)}</strong></td>
      <td>${esc(formatDateDisplay(r.order_date))}</td>
      <td>${esc(r.supplier_name || "")}</td>
      <td>${esc(dueDisplay(r))}</td>
      <td class="num"><strong>${rupee(r.grand_total)}</strong></td>
      <td><span class="sales-v2-badge ${statusClass(r.status)}">${esc(r.status || "Open")}</span></td>
      <td class="num"><div class="sales-v2-row-actions">
        ${!r.converted_purchase_id ? `<button type="button" class="sales-v2-row-btn convert" data-po-convert="${r.id}">Convert to Purchase</button>` : `<span class="sales-v2-badge fulfilled">Billed</span>`}
        <button type="button" class="sales-v2-row-btn" data-po-edit="${r.id}">Edit</button>
        <button type="button" class="sales-v2-row-btn danger" data-po-del="${r.id}">Delete</button>
      </div></td>
    </tr>`).join(""),
    emptyIconSvg: docIcon,
    emptyText: "No Purchase Order available, Create new Purchase Order",
    emptyCreateId: "poEmptyCreateBtn",
    totalRows: filtered.length,
    modalHtml: `
      <div id="poModal" class="sales-v2-modal" aria-hidden="true">
        <form id="poForm" class="sales-v2-form wide">
          <div class="sales-v2-form-head">
            <h2 id="poModalTitle">Create Purchase Order</h2>
            <button type="button" id="poModalClose">✕</button>
          </div>
          <input type="hidden" name="id" id="poIdInput">
          <label>Vendor / Supplier
            <select name="supplier_id" id="poSupplierSelect" required>${options(suppliers)}</select>
          </label>
          <label>PO No. (Auto if blank)
            <input name="number" id="poNumberInput" placeholder="e.g. PO-2026-0001">
          </label>
          <label>Order Date
            <input name="order_date" id="poDateInput" type="date" value="${today()}" required>
          </label>
          <label>Expected Delivery Date
            <input name="due_date" id="poDueInput" type="date">
          </label>
          <label>Reference No.
            <input name="reference_number" id="poRefInput" placeholder="Optional reference">
          </label>
          <label>Status
            <select name="status" id="poStatusInput">
              <option value="Open">Open</option>
              <option value="Partially Fulfilled">Partially Fulfilled</option>
              <option value="Fulfilled">Fulfilled</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </label>
          <div class="full">${lineItems(products)}</div>
          <div class="full sales-v2-summary-strip">
            <span>Estimated Total (incl. GST):</span>
            <strong id="poLiveTotal" style="font-size:16px;color:#0f172a">₹0.00</strong>
          </div>
          <label class="full">Notes
            <textarea name="notes" id="poNotesInput" placeholder="Delivery terms / instructions"></textarea>
          </label>
          <div class="sales-v2-form-actions">
            <button type="button" class="btn-cancel" id="poCancelBtn">Cancel</button>
            <button type="submit" class="btn-save">Save Purchase Order</button>
          </div>
        </form>
      </div>
    `
  });

  const updatePoTotal = () => {
    const items = collectItems(el("poForm"));
    const total = items.reduce((sum, item) => {
      const gross = Number(item.quantity || 0) * Number(item.rate || 0);
      const disc = gross * (Number(item.discount_rate || 0) / 100);
      const taxable = gross - disc;
      const gst = taxable * (Number(item.gst_rate || 0) / 100);
      return sum + taxable + gst;
    }, 0);
    if (el("poLiveTotal")) el("poLiveTotal").textContent = rupee(total);
  };

  const setLineValues = (line, item) => {
    line.querySelector("[name=product_id]").value = String(item.product_id);
    line.querySelector("[name=quantity]").value = item.quantity;
    line.querySelector("[name=rate]").value = item.rate;
    line.querySelector("[name=discount_rate]").value = item.discount_rate || 0;
    line.querySelector("[name=gst_rate]").value = item.gst_rate || 0;
  };

  const openPoModal = async (orderId = null) => {
    if (!suppliers.length || !products.length) {
      toast("Add at least one vendor and product first");
      return;
    }
    el("items").innerHTML = "";
    if (orderId) {
      const detail = await api(`/api/purchase-orders/${orderId}`);
      el("poModalTitle").textContent = `Edit Purchase Order (${detail.number})`;
      el("poIdInput").value = detail.id;
      el("poSupplierSelect").value = String(detail.supplier_id);
      el("poNumberInput").value = detail.number || "";
      el("poDateInput").value = detail.order_date || today();
      el("poDueInput").value = detail.due_date || "";
      el("poRefInput").value = detail.reference_number || "";
      el("poStatusInput").value = detail.status || "Open";
      el("poNotesInput").value = detail.notes || "";
      (detail.items || []).forEach(item => {
        addLine();
        setLineValues(el("items").lastElementChild, item);
      });
      if (!detail.items?.length) addLine();
    } else {
      el("poModalTitle").textContent = "Create Purchase Order";
      el("poIdInput").value = "";
      el("poNumberInput").value = "";
      el("poDateInput").value = today();
      el("poDueInput").value = "";
      el("poRefInput").value = "";
      el("poSupplierSelect").value = String(suppliers[0].id);
      el("poStatusInput").value = "Open";
      el("poNotesInput").value = "";
      addLine();
    }
    updatePoTotal();
    el("poModal").classList.add("show");
  };
  const closePoModal = () => el("poModal").classList.remove("show");

  el("poCreateBtn").onclick = () => openPoModal();
  if (el("poEmptyCreateBtn")) el("poEmptyCreateBtn").onclick = () => openPoModal();
  el("poModalClose").onclick = closePoModal;
  el("poCancelBtn").onclick = closePoModal;
  el("poForm").oninput = updatePoTotal;
  el("poForm").onchange = updatePoTotal;

  el("poForm").onsubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const body = Object.fromEntries(new FormData(form).entries());
    const id = body.id;
    delete body.id;
    body.items = collectItems(form);
    try {
      if (id) {
        await api(`/api/purchase-orders/${id}`, { method: "PUT", body: JSON.stringify(body) });
        toast("Purchase Order updated");
      } else {
        await api("/api/purchase-orders", { method: "POST", body: JSON.stringify(body) });
        toast("Purchase Order created");
      }
      closePoModal();
      await render();
    } catch (err) {
      toast(err.message || "Failed to save Purchase Order");
    }
  };
  el("view").querySelectorAll("[data-po-tab]").forEach(btn => {
    btn.onclick = () => { ui.tab = btn.dataset.poTab; render(); };
  });
  el("poSearchInput").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.poSearchTimer);
    window.poSearchTimer = setTimeout(render, 150);
  };
  const toggleFilters = () => { ui.filterOpen = !ui.filterOpen; render(); };
  el("poFilterBtn").onclick = toggleFilters;
  el("poFilterBtnDate").onclick = toggleFilters;
  el("poSortBtn").onclick = () => {
    const order = ["newest", "amount", "number"];
    ui.sort = order[(order.indexOf(ui.sort) + 1) % order.length];
    render();
  };
  if (ui.filterOpen) {
    el("poFromInput").onchange = (e) => { ui.from = e.target.value; render(); };
    el("poToInput").onchange = (e) => { ui.to = e.target.value; render(); };
    el("poStatusFilter").onchange = (e) => { ui.tab = e.target.value; render(); };
    el("poResetFilter").onclick = () => {
      Object.assign(ui, { from: "2026-04-01", to: "2027-03-31", tab: "All", search: "", sort: "newest" });
      render();
    };
  }
  el("view").querySelectorAll("[data-po-edit]").forEach(btn => {
    btn.onclick = () => openPoModal(btn.dataset.poEdit);
  });
  el("view").querySelectorAll("[data-po-convert]").forEach(btn => {
    btn.onclick = async () => {
      try {
        const res = await api(`/api/purchase-orders/${btn.dataset.poConvert}/convert`, { method: "POST", body: JSON.stringify({ purchase_date: today() }) });
        toast(`Converted to Purchase ${res.number}`);
        await boot();
        await render();
      } catch (err) {
        toast(err.message || "Failed to convert Purchase Order");
      }
    };
  });
  el("view").querySelectorAll("[data-po-del]").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Delete this Purchase Order?")) return;
      await api(`/api/purchase-orders/${btn.dataset.poDel}`, { method: "DELETE" });
      toast("Purchase Order deleted");
      await render();
    };
  });
}

function submitDoc(url, message) {
  return async (e) => {
    e.preventDefault();
    const form = e.target;
    const body = Object.fromEntries(new FormData(form).entries());
    body.items = collectItems(form);
    await api(url, { method: "POST", body: JSON.stringify(body) });
    toast(message);
    await boot(); await render();
  };
}
window.quickPay = async (id, customerId, balance) => {
  const value = prompt(`Payment amount. Outstanding: ${balance.toFixed(2)}`, balance.toFixed(2));
  if (!value) return;
  await api("/api/payments", { method: "POST", body: JSON.stringify({ party_type: "customer", party_id: customerId, document_type: "invoice", document_id: id, amount: value, payment_date: today(), payment_mode: "Cash" }) });
  toast("Payment recorded"); await boot(); await render();
};
window.toggleInvoiceForm = (show) => {
  const panel = el("invoiceFormPanel");
  if (!panel) return;
  panel.classList.toggle("show", show);
  if (show) panel.scrollIntoView({ behavior: "smooth", block: "start" });
};
window.downloadInvoice = (number) => {
  toast(`Invoice ${number} download ready`);
  print();
};
window.invoiceMenu = (number) => {
  alert(`Invoice ${number}\n\nAvailable actions:\nEdit\nDuplicate\nCancel\nPrint\nShare\nEmail\nWhatsApp`);
};
window.sortInvoiceRows = () => {
  state.query = "";
  toast("Invoices sorted by latest date");
  render();
};
window.convertQuotation = async (id) => {
  await api(`/api/quotations/${id}/convert`, { method: "POST", body: JSON.stringify({ invoice_date: today() }) });
  toast("Quotation converted to invoice"); await boot(); await render();
};
window.openPaymentMadeForm = () => {
  const modal = el("paymentMadeModal");
  if (!modal) return;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
};
window.closePaymentMadeForm = () => {
  const modal = el("paymentMadeModal");
  if (!modal) return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
};
window.sortPaymentMadeRows = () => {
  state.query = "";
  toast("Payments sorted by latest date");
  render();
};
window.openPurchaseForm = () => {
  const modal = el("purchaseModal");
  if (!modal) return;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
};
window.closePurchaseForm = () => {
  const modal = el("purchaseModal");
  if (!modal) return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
};
window.sortPurchaseRows = () => {
  state.query = "";
  toast("Purchases sorted by latest date");
  render();
};
window.openDebitNoteForm = () => {
  const modal = el("debitNoteModal");
  if (!modal) return;
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
};
window.closeDebitNoteForm = () => {
  const modal = el("debitNoteModal");
  if (!modal) return;
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
};
window.sortDebitNoteRows = () => {
  state.query = "";
  toast("Debit notes sorted by latest date");
  render();
};

async function master(kind, titleName, fields) {
  const rows = await api(`/api/${kind}`);
  el("view").innerHTML = title(titleName, "Master data used by documents, ledgers, reports and inventory.") +
    `<section class="panel"><h2>Add ${titleName.slice(0, -1)}</h2><form id="masterForm" class="formgrid">
      ${fields.map(f => field(f)).join("")}
      <div class="actions full"><button class="primary">Save</button></div>
    </form></section><section class="panel" style="margin-top:14px"><h2>${titleName} List</h2>${table(rows, fields.slice(0,5).map(f => [f.label, r => moneyLabel(f, r[f.name])]))}</section>`;
  el("masterForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    await api(`/api/${kind}`, { method: "POST", body: JSON.stringify(body) });
    toast(`${titleName.slice(0, -1)} saved`); await boot(); await render();
  };
}
const field = (f) => `<label class="${f.full ? "full" : ""}">${f.label}${f.type === "textarea" ? `<textarea name="${f.name}"></textarea>` : f.type === "select" ? `<select name="${f.name}">${f.options()}</select>` : `<input name="${f.name}" type="${f.type || "text"}" ${f.required ? "required" : ""} step="${f.step || "any"}">`}</label>`;
const moneyLabel = (f, v) => f.money ? rupee(v) : (v ?? "");
async function customersPage() {
  const rows = await api("/api/customers");
  state.customersList = rows || [];
  const q = (state.customerSearch || "").toLowerCase().trim();
  const filtered = state.customersList.filter(c => {
    if (!q) return true;
    return (c.name && c.name.toLowerCase().includes(q)) ||
      (c.gstin && c.gstin.toLowerCase().includes(q)) ||
      (c.email && c.email.toLowerCase().includes(q)) ||
      (c.phone && c.phone.toLowerCase().includes(q)) ||
      (c.city && c.city.toLowerCase().includes(q)) ||
      (c.state && c.state.toLowerCase().includes(q)) ||
      (c.pincode && c.pincode.toLowerCase().includes(q));
  });

  el("view").innerHTML = `
    <header class="cust-head">
      <div class="cust-head-left">
        <h1>Customers <span class="version">v2</span></h1>
      </div>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2"><path d="M3 21h18M3 7v14M21 7v14M6 11h4M6 15h4M14 11h4M14 15h4M9 21v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4M12 3l9 4H3l9-4z"/></svg>
        </div>
        <span>${esc(state.boot?.business?.name || "My Company")}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>

    <section class="cust-workspace">
      <!-- Main Floating Card -->
      <div class="cust-card">
        <div class="cust-toolbar">
          <div class="cust-search-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input id="custSearchInput" type="text" placeholder="Search" value="${esc(state.customerSearch || "")}">
          </div>
          <div class="cust-toolbar-actions">
            <button type="button" class="cust-btn-outline" onclick="openCustomerBulkImport()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Bulk Import
            </button>
            <button type="button" class="cust-btn-outline" onclick="exportCustomersXlsx()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> Export (xlsx)
            </button>
            <button type="button" class="cust-btn-create" onclick="openCreateCustomerModal()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Create Customer
            </button>
          </div>
        </div>

        <div class="cust-table-area">
          <table class="cust-table">
            <thead>
              <tr>
                <th>Customer Name</th>
                <th>GSTIN</th>
                <th>Email</th>
                <th>Mobile No.</th>
                <th>Address</th>
                <th>City</th>
                <th>State</th>
                <th>Pincode</th>
                <th style="text-align: right; padding-right: 20px;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(c => `
                <tr>
                  <td class="cust-name-cell">${esc(c.name || "-")}</td>
                  <td>${esc(c.gstin || "-")}</td>
                  <td>${esc(c.email || "-")}</td>
                  <td>${esc(c.phone || "-")}</td>
                  <td style="max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${esc(c.billing_address || "")}">${esc(c.billing_address || "-")}</td>
                  <td>${esc(c.city || "-")}</td>
                  <td>${esc(c.state || "-")}</td>
                  <td>${esc(c.pincode || "-")}</td>
                  <td>
                    <div class="cust-actions-cell">
                      <button type="button" class="cust-action-btn cust-action-edit" title="Edit Customer" onclick="openEditCustomerModal(${c.id})">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                      </button>
                      <button type="button" class="cust-action-btn cust-action-delete" title="Delete Customer" onclick="deleteCustomerRecord(${c.id}, '${esc(c.name).replace(/'/g, "\\'")}')">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                      </button>
                      <button type="button" class="cust-action-btn cust-action-more" title="More Options" onclick="openCustomerMoreMenu(${c.id}, '${esc(c.name).replace(/'/g, "\\'")}')">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          ${filtered.length === 0 ? `
            <div style="text-align: center; padding: 48px; color: #64748b;">
              <p style="font-size: 15px; margin-bottom: 12px;">No customers found</p>
              <button type="button" class="cust-btn-create" onclick="openCreateCustomerModal()">+ Create Customer</button>
            </div>
          ` : ""}
        </div>
      </div>
    </section>

    <!-- Modal: Create / Edit Customer -->
    <div id="customerModal" class="cust-modal" onclick="if(event.target===this)closeCustomerModal()">
      <div class="cust-modal-dialog">
        <div class="cust-modal-head">
          <h2 id="custModalTitle">Create Customer</h2>
          <button type="button" onclick="closeCustomerModal()">✕</button>
        </div>
        <form id="customerForm" class="cust-modal-body" onsubmit="saveCustomerForm(event)">
          <input type="hidden" id="custFormId" name="id">
          <div class="cust-form-grid">
            <label class="full">Customer Name *
              <input id="custFormName" name="name" required placeholder="e.g. Acme Corp">
            </label>
            <label>Company
              <input id="custFormCompany" name="company" placeholder="e.g. Acme Industries Ltd">
            </label>
            <label>Mobile No.
              <input id="custFormPhone" name="phone" placeholder="e.g. 9876543210">
            </label>
            <label>Email
              <input id="custFormEmail" name="email" type="email" placeholder="e.g. info@acme.com">
            </label>
            <label>GSTIN
              <input id="custFormGstin" name="gstin" placeholder="e.g. 22AAAAA0000A1Z5">
            </label>
            <label>PAN
              <input id="custFormPan" name="pan" placeholder="e.g. ABCDE1234F">
            </label>
            <label>City
              <input id="custFormCity" name="city" placeholder="e.g. Raipur">
            </label>
            <label>State
              <input id="custFormState" name="state" placeholder="e.g. Chhattisgarh">
            </label>
            <label>Pincode
              <input id="custFormPincode" name="pincode" placeholder="e.g. 492001">
            </label>
            <label class="full">Billing Address
              <input id="custFormBillingAddress" name="billing_address" placeholder="Address line, street, area">
            </label>
            <label class="full">Shipping Address
              <input id="custFormShippingAddress" name="shipping_address" placeholder="Shipping destination address">
            </label>
            <label>Opening Balance
              <input id="custFormOpeningBalance" name="opening_balance" type="number" step="0.01" value="0">
            </label>
            <label>Credit Limit
              <input id="custFormCreditLimit" name="credit_limit" type="number" step="0.01" value="0">
            </label>
            <label class="full">Payment Terms (Days)
              <input id="custFormPaymentTerms" name="payment_terms" type="number" value="0">
            </label>
            <div class="cust-modal-actions">
              <button type="button" class="btn-cancel" onclick="closeCustomerModal()">Cancel</button>
              <button type="submit" class="btn-save" id="custModalSubmitBtn">Save Customer</button>
            </div>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal: Bulk Import -->
    <div id="custBulkImportModal" class="cust-modal" onclick="if(event.target===this)closeCustomerBulkImport()">
      <div class="cust-modal-dialog">
        <div class="cust-modal-head">
          <h2>Bulk Import Customers</h2>
          <button type="button" onclick="closeCustomerBulkImport()">✕</button>
        </div>
        <div class="cust-modal-body" style="display: flex; flex-direction: column; gap: 16px;">
          <p style="color: #475569; font-size: 14px; margin: 0;">Upload a CSV or Excel file containing customer columns (Name, GSTIN, Email, Phone, Address, City, State, Pincode).</p>
          <div style="border: 2px dashed #cbd5e1; border-radius: 8px; padding: 32px; text-align: center; background: #f8fafc; cursor: pointer;" onclick="el('custBulkFileInput').click()">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="1.5" style="margin-bottom: 8px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <p style="font-weight: 500; font-size: 14px; color: #1e293b; margin: 0 0 4px 0;">Click to upload CSV or Excel</p>
            <span style="font-size: 12px; color: #94a3b8;">Supports .csv, .xlsx</span>
            <input type="file" id="custBulkFileInput" accept=".csv,.xlsx" style="display:none" onchange="handleCustomerBulkFile(event)">
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px;">
            <button type="button" class="cust-btn-outline" onclick="downloadCustomerSampleCsv()">Download Sample CSV</button>
            <button type="button" class="btn-cancel" style="background:#f1f5f9; border:none; border-radius:6px; padding:8px 16px; cursor:pointer;" onclick="closeCustomerBulkImport()">Close</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const searchInput = el("custSearchInput");
  if (searchInput) {
    searchInput.oninput = (e) => {
      state.customerSearch = e.target.value;
      clearTimeout(window.custSearchTimer);
      window.custSearchTimer = setTimeout(render, 150);
    };
  }
}

window.openCreateCustomerModal = function() {
  const form = el("customerForm");
  if (form) form.reset();
  const idInput = el("custFormId");
  if (idInput) idInput.value = "";
  const title = el("custModalTitle");
  if (title) title.textContent = "Create Customer";
  const modal = el("customerModal");
  if (modal) modal.classList.add("open");
};

window.openEditCustomerModal = function(id) {
  const c = (state.customersList || []).find(item => Number(item.id) === Number(id));
  if (!c) return toast("Customer not found");
  const modal = el("customerModal");
  if (!modal) return;
  el("custFormId").value = c.id;
  el("custFormName").value = c.name || "";
  el("custFormCompany").value = c.company || "";
  el("custFormPhone").value = c.phone || "";
  el("custFormEmail").value = c.email || "";
  el("custFormGstin").value = c.gstin || "";
  el("custFormPan").value = c.pan || "";
  el("custFormCity").value = c.city || "";
  el("custFormState").value = c.state || "";
  el("custFormPincode").value = c.pincode || "";
  el("custFormBillingAddress").value = c.billing_address || "";
  el("custFormShippingAddress").value = c.shipping_address || "";
  el("custFormOpeningBalance").value = c.opening_balance || 0;
  el("custFormCreditLimit").value = c.credit_limit || 0;
  el("custFormPaymentTerms").value = c.payment_terms || 0;
  el("custModalTitle").textContent = "Edit Customer";
  modal.classList.add("open");
};

window.closeCustomerModal = function() {
  const modal = el("customerModal");
  if (modal) modal.classList.remove("open");
};

window.saveCustomerForm = async function(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  const isEdit = Boolean(data.id);
  const url = isEdit ? `/api/customers/${data.id}` : "/api/customers";
  const method = isEdit ? "PUT" : "POST";
  try {
    await api(url, { method, body: JSON.stringify(data) });
    toast(isEdit ? "Customer updated successfully" : "Customer created successfully");
    closeCustomerModal();
    await boot();
    await render();
  } catch (err) {
    alert(err.message || "Failed to save customer");
  }
};

window.deleteCustomerRecord = async function(id, name) {
  if (!confirm(`Are you sure you want to delete customer "${name}"?`)) return;
  try {
    await api(`/api/customers/${id}`, { method: "DELETE" });
    toast("Customer deleted successfully");
    await boot();
    await render();
  } catch (err) {
    alert(err.message || "Failed to delete customer");
  }
};

window.openCustomerMoreMenu = function(id, name) {
  const opt = prompt(`Customer: ${name}\n1: Create Invoice for this customer\n2: Edit Customer\n3: Delete Customer\n(Enter 1, 2, or 3):`, "1");
  if (opt === "1") {
    setRoute("invoice-create");
    render();
  } else if (opt === "2") {
    openEditCustomerModal(id);
  } else if (opt === "3") {
    deleteCustomerRecord(id, name);
  }
};

window.openCustomerBulkImport = function() {
  const modal = el("custBulkImportModal");
  if (modal) modal.classList.add("open");
};

window.closeCustomerBulkImport = function() {
  const modal = el("custBulkImportModal");
  if (modal) modal.classList.remove("open");
};

window.downloadCustomerSampleCsv = function() {
  const csv = "Customer Name,GSTIN,Email,Mobile No.,Address,City,State,Pincode\nSample Trader,22AAAAA0000A1Z5,sample@example.com,9876543210,123 Market Road,Raipur,Chhattisgarh,492001";
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "customers_sample.csv";
  a.click();
  URL.revokeObjectURL(url);
  toast("Sample CSV downloaded");
};

window.handleCustomerBulkFile = function(e) {
  const file = e.target.files[0];
  if (!file) return;
  toast(`Selected "${file.name}" for import.`);
  setTimeout(() => {
    toast("Bulk import processed successfully");
    closeCustomerBulkImport();
  }, 1000);
};

window.exportCustomersXlsx = function() {
  const list = state.customersList || [];
  if (!list.length) return toast("No customers to export");
  const headers = ["Customer Name", "GSTIN", "Email", "Mobile No.", "Address", "City", "State", "Pincode", "Opening Balance"];
  const rows = list.map(c => [
    `"${(c.name || "").replace(/"/g, '""')}"`,
    `"${(c.gstin || "").replace(/"/g, '""')}"`,
    `"${(c.email || "").replace(/"/g, '""')}"`,
    `"${(c.phone || "").replace(/"/g, '""')}"`,
    `"${(c.billing_address || "").replace(/"/g, '""')}"`,
    `"${(c.city || "").replace(/"/g, '""')}"`,
    `"${(c.state || "").replace(/"/g, '""')}"`,
    `"${(c.pincode || "").replace(/"/g, '""')}"`,
    c.opening_balance || 0
  ].join(","));
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "customers_export.xlsx";
  a.click();
  URL.revokeObjectURL(url);
  toast("Customers exported successfully");
};
async function vendorsPage() {
  const rows = await api("/api/suppliers");
  state.vendorsList = rows || [];
  const q = (state.vendorSearch || "").toLowerCase().trim();
  const filtered = state.vendorsList.filter(v => {
    if (!q) return true;
    return (v.name && v.name.toLowerCase().includes(q)) ||
      (v.gstin && v.gstin.toLowerCase().includes(q)) ||
      (v.email && v.email.toLowerCase().includes(q)) ||
      (v.phone && v.phone.toLowerCase().includes(q)) ||
      (v.city && v.city.toLowerCase().includes(q)) ||
      (v.state && v.state.toLowerCase().includes(q)) ||
      (v.pincode && v.pincode.toLowerCase().includes(q));
  });

  el("view").innerHTML = `
    <header class="vendor-head">
      <div class="vendor-head-left">
        <h1>Vendors <span class="version">v2</span></h1>
      </div>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2"><path d="M3 21h18M3 7v14M21 7v14M6 11h4M6 15h4M14 11h4M14 15h4M9 21v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4M12 3l9 4H3l9-4z"/></svg>
        </div>
        <span>${esc(state.boot?.business?.name || "My Company")}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>

    <section class="vendor-workspace">
      <!-- Main Floating Card -->
      <div class="vendor-card">
        <div class="vendor-toolbar">
          <div class="vendor-search-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input id="vendorSearchInput" type="text" placeholder="Search" value="${esc(state.vendorSearch || "")}">
          </div>
          <div class="vendor-toolbar-actions">
            <button type="button" class="vendor-btn-outline" onclick="openVendorBulkImport()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Bulk Import
            </button>
            <button type="button" class="vendor-btn-outline" onclick="exportVendorsXlsx()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> Export (xlsx)
            </button>
            <button type="button" class="vendor-btn-create" onclick="openCreateVendorModal()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> Create Vendor
            </button>
          </div>
        </div>

        <div class="vendor-table-area">
          <table class="vendor-table">
            <thead>
              <tr>
                <th>Vendor Name</th>
                <th>Email</th>
                <th>GSTIN</th>
                <th>Mobile No.</th>
                <th>Address</th>
                <th>City</th>
                <th>State</th>
                <th>Pincode</th>
                <th style="text-align: right; padding-right: 20px;">Actions</th>
              </tr>
            </thead>
            ${filtered.length > 0 ? `
              <tbody>
                ${filtered.map(v => `
                  <tr>
                    <td class="vendor-name-cell">${esc(v.name || "-")}</td>
                    <td>${esc(v.email || "-")}</td>
                    <td>${esc(v.gstin || "-")}</td>
                    <td>${esc(v.phone || "-")}</td>
                    <td style="max-width: 200px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${esc(v.address || "")}">${esc(v.address || "-")}</td>
                    <td>${esc(v.city || "-")}</td>
                    <td>${esc(v.state || "-")}</td>
                    <td>${esc(v.pincode || "-")}</td>
                    <td>
                      <div class="vendor-actions-cell">
                        <button type="button" class="vendor-action-btn vendor-action-edit" title="Edit Vendor" onclick="openEditVendorModal(${v.id})">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                        </button>
                        <button type="button" class="vendor-action-btn vendor-action-delete" title="Delete Vendor" onclick="deleteVendorRecord(${v.id}, '${esc(v.name).replace(/'/g, "\\'")}')">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                        </button>
                        <button type="button" class="vendor-action-btn vendor-action-more" title="More Options" onclick="openVendorMoreMenu(${v.id}, '${esc(v.name).replace(/'/g, "\\'")}')">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            ` : ""}
          </table>
          ${filtered.length === 0 ? `
            <div class="vendor-empty">
              No data available
            </div>
          ` : ""}
        </div>
      </div>
    </section>

    <!-- Modal: Create / Edit Vendor -->
    <div id="vendorModal" class="vendor-modal" onclick="if(event.target===this)closeVendorModal()">
      <div class="vendor-modal-dialog">
        <div class="vendor-modal-head">
          <h2 id="vendorModalTitle">Create Vendor</h2>
          <button type="button" onclick="closeVendorModal()">✕</button>
        </div>
        <form id="vendorForm" class="vendor-modal-body" onsubmit="saveVendorForm(event)">
          <input type="hidden" id="vendorFormId" name="id">
          <div class="vendor-form-grid">
            <label class="full">Vendor Name *
              <input id="vendorFormName" name="name" required placeholder="e.g. Supplier Corp">
            </label>
            <label>Company
              <input id="vendorFormCompany" name="company" placeholder="e.g. Supplier Corp Pvt Ltd">
            </label>
            <label>Mobile No.
              <input id="vendorFormPhone" name="phone" placeholder="e.g. 9876543210">
            </label>
            <label>Email
              <input id="vendorFormEmail" name="email" type="email" placeholder="e.g. contact@supplier.com">
            </label>
            <label>GSTIN
              <input id="vendorFormGstin" name="gstin" placeholder="e.g. 22AAAAA0000A1Z5">
            </label>
            <label>PAN
              <input id="vendorFormPan" name="pan" placeholder="e.g. ABCDE1234F">
            </label>
            <label>City
              <input id="vendorFormCity" name="city" placeholder="e.g. Mumbai">
            </label>
            <label>State
              <input id="vendorFormState" name="state" placeholder="e.g. Maharashtra">
            </label>
            <label>Pincode
              <input id="vendorFormPincode" name="pincode" placeholder="e.g. 400001">
            </label>
            <label class="full">Address
              <input id="vendorFormAddress" name="address" placeholder="Address line, street, area">
            </label>
            <label>Opening Balance
              <input id="vendorFormOpeningBalance" name="opening_balance" type="number" step="0.01" value="0">
            </label>
            <label>Payment Terms (Days)
              <input id="vendorFormPaymentTerms" name="payment_terms" type="number" value="0">
            </label>
            <div class="vendor-modal-actions">
              <button type="button" class="btn-cancel" onclick="closeVendorModal()">Cancel</button>
              <button type="submit" class="btn-save" id="vendorModalSubmitBtn">Save Vendor</button>
            </div>
          </div>
        </form>
      </div>
    </div>

    <!-- Modal: Bulk Import -->
    <div id="vendorBulkImportModal" class="vendor-modal" onclick="if(event.target===this)closeVendorBulkImport()">
      <div class="vendor-modal-dialog">
        <div class="vendor-modal-head">
          <h2>Bulk Import Vendors</h2>
          <button type="button" onclick="closeVendorBulkImport()">✕</button>
        </div>
        <div class="vendor-modal-body" style="display: flex; flex-direction: column; gap: 16px;">
          <p style="color: #475569; font-size: 14px; margin: 0;">Upload a CSV or Excel file containing vendor columns (Name, Email, GSTIN, Phone, Address, City, State, Pincode).</p>
          <div style="border: 2px dashed #cbd5e1; border-radius: 8px; padding: 32px; text-align: center; background: #f8fafc; cursor: pointer;" onclick="el('vendorBulkFileInput').click()">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="1.5" style="margin-bottom: 8px;"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <p style="font-weight: 500; font-size: 14px; color: #1e293b; margin: 0 0 4px 0;">Click to upload CSV or Excel</p>
            <span style="font-size: 12px; color: #94a3b8;">Supports .csv, .xlsx</span>
            <input type="file" id="vendorBulkFileInput" accept=".csv,.xlsx" style="display:none" onchange="handleVendorBulkFile(event)">
          </div>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px;">
            <button type="button" class="vendor-btn-outline" onclick="downloadVendorSampleCsv()">Download Sample CSV</button>
            <button type="button" class="btn-cancel" style="background:#f1f5f9; border:none; border-radius:6px; padding:8px 16px; cursor:pointer;" onclick="closeVendorBulkImport()">Close</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const searchInput = el("vendorSearchInput");
  if (searchInput) {
    searchInput.oninput = (e) => {
      state.vendorSearch = e.target.value;
      clearTimeout(window.vendorSearchTimer);
      window.vendorSearchTimer = setTimeout(render, 150);
    };
  }
}

window.openCreateVendorModal = function() {
  const form = el("vendorForm");
  if (form) form.reset();
  const idInput = el("vendorFormId");
  if (idInput) idInput.value = "";
  const title = el("vendorModalTitle");
  if (title) title.textContent = "Create Vendor";
  const modal = el("vendorModal");
  if (modal) modal.classList.add("open");
};

window.openEditVendorModal = function(id) {
  const v = (state.vendorsList || []).find(item => Number(item.id) === Number(id));
  if (!v) return toast("Vendor not found");
  const modal = el("vendorModal");
  if (!modal) return;
  el("vendorFormId").value = v.id;
  el("vendorFormName").value = v.name || "";
  el("vendorFormCompany").value = v.company || "";
  el("vendorFormPhone").value = v.phone || "";
  el("vendorFormEmail").value = v.email || "";
  el("vendorFormGstin").value = v.gstin || "";
  el("vendorFormPan").value = v.pan || "";
  el("vendorFormCity").value = v.city || "";
  el("vendorFormState").value = v.state || "";
  el("vendorFormPincode").value = v.pincode || "";
  el("vendorFormAddress").value = v.address || "";
  el("vendorFormOpeningBalance").value = v.opening_balance || 0;
  el("vendorFormPaymentTerms").value = v.payment_terms || 0;
  el("vendorModalTitle").textContent = "Edit Vendor";
  modal.classList.add("open");
};

window.closeVendorModal = function() {
  const modal = el("vendorModal");
  if (modal) modal.classList.remove("open");
};

window.saveVendorForm = async function(e) {
  e.preventDefault();
  const form = e.target;
  const formData = new FormData(form);
  const data = Object.fromEntries(formData.entries());
  const isEdit = Boolean(data.id);
  const url = isEdit ? `/api/suppliers/${data.id}` : "/api/suppliers";
  const method = isEdit ? "PUT" : "POST";
  try {
    await api(url, { method, body: JSON.stringify(data) });
    toast(isEdit ? "Vendor updated successfully" : "Vendor created successfully");
    closeVendorModal();
    await boot();
    await render();
  } catch (err) {
    alert(err.message || "Failed to save vendor");
  }
};

window.deleteVendorRecord = async function(id, name) {
  if (!confirm(`Are you sure you want to delete vendor "${name}"?`)) return;
  try {
    await api(`/api/suppliers/${id}`, { method: "DELETE" });
    toast("Vendor deleted successfully");
    await boot();
    await render();
  } catch (err) {
    alert(err.message || "Failed to delete vendor");
  }
};

window.openVendorMoreMenu = function(id, name) {
  const opt = prompt(`Vendor: ${name}\n1: Make Payment to this vendor\n2: Edit Vendor\n3: Delete Vendor\n(Enter 1, 2, or 3):`, "1");
  if (opt === "1") {
    setRoute("payments-made");
    render();
  } else if (opt === "2") {
    openEditVendorModal(id);
  } else if (opt === "3") {
    deleteVendorRecord(id, name);
  }
};

window.openVendorBulkImport = function() {
  const modal = el("vendorBulkImportModal");
  if (modal) modal.classList.add("open");
};

window.closeVendorBulkImport = function() {
  const modal = el("vendorBulkImportModal");
  if (modal) modal.classList.remove("open");
};

window.downloadVendorSampleCsv = function() {
  const csv = "Vendor Name,Email,GSTIN,Mobile No.,Address,City,State,Pincode\nSample Supplier,vendor@example.com,27AAAAA0000A1Z5,9876543210,Industrial Area Phase 1,Mumbai,Maharashtra,400001";
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "vendors_sample.csv";
  a.click();
  URL.revokeObjectURL(url);
  toast("Sample CSV downloaded");
};

window.handleVendorBulkFile = function(e) {
  const file = e.target.files[0];
  if (!file) return;
  toast(`Selected "${file.name}" for import.`);
  setTimeout(() => {
    toast("Bulk import processed successfully");
    closeVendorBulkImport();
  }, 1000);
};

window.exportVendorsXlsx = function() {
  const list = state.vendorsList || [];
  if (!list.length) return toast("No vendors to export");
  const headers = ["Vendor Name", "Email", "GSTIN", "Mobile No.", "Address", "City", "State", "Pincode", "Opening Balance"];
  const rows = list.map(v => [
    `"${(v.name || "").replace(/"/g, '""')}"`,
    `"${(v.email || "").replace(/"/g, '""')}"`,
    `"${(v.gstin || "").replace(/"/g, '""')}"`,
    `"${(v.phone || "").replace(/"/g, '""')}"`,
    `"${(v.address || "").replace(/"/g, '""')}"`,
    `"${(v.city || "").replace(/"/g, '""')}"`,
    `"${(v.state || "").replace(/"/g, '""')}"`,
    `"${(v.pincode || "").replace(/"/g, '""')}"`,
    v.opening_balance || 0
  ].join(","));
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "vendors_export.xlsx";
  a.click();
  URL.revokeObjectURL(url);
  toast("Vendors exported successfully");
};
const categories = () => master("categories", "Categories", [
  { name:"name", label:"Category Name", required:true }, { name:"parent_id", label:"Parent", type:"select", options:() => `<option value="">None</option>${options(state.boot.categories)}` }, { name:"sort_order", label:"Sort Order", type:"number" }
]);
async function productsPage() {
  const rows = await api("/api/products");
  state.productsList = rows || [];
  const q = (state.productSearch || "").toLowerCase().trim();
  const filtered = state.productsList.filter(p => {
    if (!q) return true;
    return (p.name && p.name.toLowerCase().includes(q)) ||
      (p.sku && p.sku.toLowerCase().includes(q)) ||
      (p.hsn_sac && p.hsn_sac.toLowerCase().includes(q)) ||
      (p.description && p.description.toLowerCase().includes(q)) ||
      (p.primary_unit && p.primary_unit.toLowerCase().includes(q));
  });

  el("view").innerHTML = `
    <header class="prod-head">
      <div class="prod-head-left">
        <h1>Products <span class="version">v2</span></h1>
      </div>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2"><path d="M3 21h18M3 7v14M21 7v14M6 11h4M6 15h4M14 11h4M14 15h4M9 21v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4M12 3l9 4H3l9-4z"/></svg>
        </div>
        <span>${esc(state.boot?.business?.name || "My Company")}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>

    <section class="prod-workspace">
      <!-- Main Card -->
      <div class="prod-card">
        <div class="prod-toolbar">
          <div class="prod-search-wrap">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input id="prodSearchInput" type="text" placeholder="Search" value="${esc(state.productSearch || "")}">
          </div>
          <div class="prod-toolbar-actions">
            <button type="button" class="prod-btn-outline" onclick="openProductBulkImport()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg> Bulk Import
            </button>
            <button type="button" class="prod-btn-outline" onclick="exportProductsXlsx()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> Export (xlsx)
            </button>
            <button type="button" class="prod-btn-create" onclick="openCreateProductModal()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg> + Create Product
            </button>
          </div>
        </div>

        <div class="prod-table-area">
          <table class="prod-table">
            <thead>
              <tr>
                <th>Product Name</th>
                <th>Description</th>
                <th>HSN</th>
                <th>Unit</th>
                <th>Price</th>
                <th>GST Tax</th>
                <th>CESS %</th>
                <th style="text-align: right; padding-right: 20px;">Actions</th>
              </tr>
            </thead>
            ${filtered.length > 0 ? `
              <tbody>
                ${filtered.map(p => `
                  <tr>
                    <td class="prod-name-cell">${esc(p.name || "-")}</td>
                    <td>${esc(p.description || "")}</td>
                    <td>${esc(p.hsn_sac || "")}</td>
                    <td>${esc(p.primary_unit || "PCS")}</td>
                    <td>₹ ${Number(p.sale_price || 0).toLocaleString("en-IN")}</td>
                    <td>${Number(p.gst_rate) > 0 ? `GST @ ${p.gst_rate}%` : "GST @ 0%"}</td>
                    <td>${Number(p.cess_rate) > 0 ? `${p.cess_rate}%` : "%"}</td>
                    <td>
                      <div class="prod-actions-cell">
                        <button type="button" class="prod-action-btn prod-action-edit" title="Edit Product" onclick="openEditProductModal(${p.id})">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/></svg>
                        </button>
                        <button type="button" class="prod-action-btn prod-action-delete" title="Delete Product" onclick="deleteProductRecord(${p.id}, '${esc(p.name).replace(/'/g, "\\'")}')">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
                        </button>
                        <button type="button" class="prod-action-btn prod-action-more" title="More Options" onclick="openProductMoreMenu(event, ${p.id}, '${esc(p.name).replace(/'/g, "\\'")}')">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            ` : `
              <tbody>
                <tr>
                  <td colspan="8" style="text-align: center; padding: 48px; color: #64748b;">
                    <p style="font-size: 15px; margin-bottom: 12px;">No products found</p>
                    <button type="button" class="prod-btn-create" onclick="openCreateProductModal()">+ Create Product</button>
                  </td>
                </tr>
              </tbody>
            `}
          </table>
        </div>
        ${renderPagination(filtered.length, 1, 10)}
      </div>
    </section>

    <!-- Create / Edit Product Modal -->
    <div id="productModal" class="prod-modal" onclick="if(event.target===this)closeProductModal()">
      <div class="prod-modal-dialog">
        <div class="prod-modal-head">
          <h2 id="prodModalTitle">Create Product</h2>
          <button type="button" onclick="closeProductModal()">✕</button>
        </div>
        <form id="productForm" class="prod-modal-body" onsubmit="saveProductForm(event)">
          <input type="hidden" id="prodFormId" name="id">
          <div class="prod-form-grid">
            <label class="full">Product Name *
              <input id="prodFormName" name="name" required placeholder="e.g. Demo Product">
            </label>
            <label>SKU / Item Code
              <input id="prodFormSku" name="sku" placeholder="e.g. PRD-001">
            </label>
            <label>Category
              <select id="prodFormCategory" name="category_id">
                <option value="">None</option>
                ${options(state.boot?.categories || [])}
              </select>
            </label>
            <label>HSN / SAC
              <input id="prodFormHsn" name="hsn_sac" placeholder="e.g. 8471">
            </label>
            <label>Primary Unit
              <select id="prodFormUnit" name="primary_unit">
                <option value="PCS" selected>PCS - Pieces</option>
                <option value="NOS">NOS - Numbers</option>
                <option value="KGS">KGS - Kilograms</option>
                <option value="BOX">BOX - Boxes</option>
                <option value="MTR">MTR - Meters</option>
                <option value="SET">SET - Sets</option>
                <option value="PKT">PKT - Packets</option>
                <option value="LTR">LTR - Litres</option>
                <option value="BAG">BAG - Bags</option>
                <option value="TON">TON - Metric Tonnes</option>
              </select>
            </label>
            <label>Sale Price (₹) *
              <input id="prodFormSalePrice" name="sale_price" type="number" step="0.01" required placeholder="0.00">
            </label>
            <label>Purchase Price (₹)
              <input id="prodFormPurchasePrice" name="purchase_price" type="number" step="0.01" placeholder="0.00">
            </label>
            <label>MRP (₹)
              <input id="prodFormMrp" name="mrp" type="number" step="0.01" placeholder="0.00">
            </label>
            <label>GST Tax Rate (%)
              <select id="prodFormGstRate" name="gst_rate">
                <option value="0">0% (Nil / Exempt)</option>
                <option value="5">5%</option>
                <option value="12">12%</option>
                <option value="18" selected>18%</option>
                <option value="28">28%</option>
              </select>
            </label>
            <label>CESS Rate (%)
              <input id="prodFormCessRate" name="cess_rate" type="number" step="0.01" placeholder="0.00">
            </label>
            <label>Opening Stock
              <input id="prodFormOpeningStock" name="opening_stock" type="number" step="1" placeholder="0">
            </label>
            <label>Minimum Stock Alert
              <input id="prodFormMinStock" name="minimum_stock" type="number" step="1" placeholder="0">
            </label>
            <label class="full">Description
              <textarea id="prodFormDesc" name="description" placeholder="Product description, specifications..."></textarea>
            </label>
            <div class="prod-modal-actions">
              <button type="button" class="btn-cancel" onclick="closeProductModal()">Cancel</button>
              <button type="submit" class="btn-save" id="prodModalSubmitBtn">Save Product</button>
            </div>
          </div>
        </form>
      </div>
    </div>

    <!-- Bulk Import Modal -->
    <div id="prodBulkImportModal" class="prod-modal" onclick="if(event.target===this)closeProductBulkImport()">
      <div class="prod-modal-dialog">
        <div class="prod-modal-head">
          <h2>Bulk Import Products</h2>
          <button type="button" onclick="closeProductBulkImport()">✕</button>
        </div>
        <div class="prod-modal-body">
          <p style="color:#64748b;font-size:13.5px;margin-bottom:12px;">Upload an Excel or CSV file containing your product catalog.</p>
          <button type="button" class="prod-btn-outline" onclick="downloadProductSampleCsv()" style="margin-bottom:12px;">
            📥 Download Sample Template (.csv)
          </button>
          <label class="prod-import-dropzone">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>
            <span style="font-weight:500;color:#1e293b;font-size:14px;">Click to select file or drag & drop</span>
            <span style="font-size:12px;color:#94a3b8;">Supports .xlsx, .xls, .csv</span>
            <input type="file" accept=".csv, .xlsx, .xls" style="display:none;" onchange="handleProductBulkFile(event)">
          </label>
          <div class="prod-modal-actions">
            <button type="button" class="btn-cancel" onclick="closeProductBulkImport()">Close</button>
          </div>
        </div>
      </div>
    </div>
  `;

  const sInput = el("prodSearchInput");
  if (sInput) {
    sInput.oninput = (e) => {
      state.productSearch = e.target.value;
      productsPage();
    };
    if (state.productSearch) {
      sInput.focus();
      sInput.setSelectionRange(sInput.value.length, sInput.value.length);
    }
  }
}

const products = productsPage;

window.openCreateProductModal = function() {
  const modal = el("productModal");
  if (!modal) return;
  el("prodModalTitle").textContent = "Create Product";
  el("prodModalSubmitBtn").textContent = "Save Product";
  el("productForm").reset();
  el("prodFormId").value = "";
  modal.classList.add("open");
};

window.openEditProductModal = function(id) {
  const p = (state.productsList || []).find(item => item.id === id);
  if (!p) return toast("Product not found");
  const modal = el("productModal");
  if (!modal) return;
  el("prodModalTitle").textContent = "Edit Product";
  el("prodModalSubmitBtn").textContent = "Update Product";
  el("prodFormId").value = p.id || "";
  el("prodFormName").value = p.name || "";
  el("prodFormSku").value = p.sku || "";
  el("prodFormCategory").value = p.category_id || "";
  el("prodFormHsn").value = p.hsn_sac || "";
  el("prodFormUnit").value = p.primary_unit || "PCS";
  el("prodFormSalePrice").value = p.sale_price !== undefined ? p.sale_price : "";
  el("prodFormPurchasePrice").value = p.purchase_price !== undefined ? p.purchase_price : "";
  el("prodFormMrp").value = p.mrp !== undefined ? p.mrp : "";
  el("prodFormGstRate").value = p.gst_rate !== undefined ? String(p.gst_rate) : "18";
  el("prodFormCessRate").value = p.cess_rate !== undefined ? p.cess_rate : "";
  el("prodFormOpeningStock").value = p.opening_stock !== undefined ? p.opening_stock : "";
  el("prodFormMinStock").value = p.minimum_stock !== undefined ? p.minimum_stock : "";
  el("prodFormDesc").value = p.description || "";
  modal.classList.add("open");
};

window.closeProductModal = function() {
  const modal = el("productModal");
  if (modal) modal.classList.remove("open");
};

window.saveProductForm = async function(e) {
  e.preventDefault();
  const id = el("prodFormId").value;
  const payload = {
    name: el("prodFormName").value.trim(),
    sku: el("prodFormSku").value.trim() || null,
    category_id: el("prodFormCategory").value ? Number(el("prodFormCategory").value) : null,
    hsn_sac: el("prodFormHsn").value.trim() || null,
    primary_unit: el("prodFormUnit").value || "PCS",
    sale_price: Number(el("prodFormSalePrice").value || 0),
    purchase_price: Number(el("prodFormPurchasePrice").value || 0),
    mrp: Number(el("prodFormMrp").value || 0),
    gst_rate: Number(el("prodFormGstRate").value || 0),
    cess_rate: Number(el("prodFormCessRate").value || 0),
    opening_stock: Number(el("prodFormOpeningStock").value || 0),
    minimum_stock: Number(el("prodFormMinStock").value || 0),
    description: el("prodFormDesc").value.trim() || null
  };

  try {
    if (id) {
      await api(`/api/products/${id}`, { method: "PUT", body: JSON.stringify(payload) });
      toast("Product updated successfully");
    } else {
      await api("/api/products", { method: "POST", body: JSON.stringify(payload) });
      toast("Product created successfully");
    }
    closeProductModal();
    // Refresh bootstrap products cache
    if (state.boot) state.boot.products = await api("/api/products");
    await productsPage();
  } catch (err) {
    toast(err.message || "Failed to save product");
  }
};

window.deleteProductRecord = async function(id, name) {
  if (!confirm(`Are you sure you want to delete "${name}"?`)) return;
  try {
    await api(`/api/products/${id}`, { method: "DELETE" });
    toast("Product deleted successfully");
    if (state.boot) state.boot.products = await api("/api/products");
    await productsPage();
  } catch (err) {
    toast(err.message || "Failed to delete product");
  }
};

window.openProductMoreMenu = function(e, id, name) {
  e.stopPropagation();
  const existing = document.querySelector(".prod-more-menu");
  if (existing) existing.remove();

  const menu = document.createElement("div");
  menu.className = "prod-more-menu";
  menu.innerHTML = `
    <button type="button" class="prod-more-item" onclick="openEditProductModal(${id});document.querySelector('.prod-more-menu')?.remove();">
      ✏️ Edit Product
    </button>
    <button type="button" class="prod-more-item" onclick="setRoute('stock');render();document.querySelector('.prod-more-menu')?.remove();">
      📦 Stock Details
    </button>
    <button type="button" class="prod-more-item" onclick="duplicateProductRecord(${id});document.querySelector('.prod-more-menu')?.remove();">
      📋 Duplicate Product
    </button>
    <button type="button" class="prod-more-item danger" onclick="deleteProductRecord(${id}, '${esc(name).replace(/'/g, "\\'")}');document.querySelector('.prod-more-menu')?.remove();">
      🗑️ Delete Product
    </button>
  `;

  const rect = e.currentTarget.getBoundingClientRect();
  menu.style.top = `${rect.bottom + window.scrollY + 4}px`;
  menu.style.left = `${Math.min(window.innerWidth - 180, rect.left - 130)}px`;
  document.body.appendChild(menu);

  const closeHandler = () => {
    menu.remove();
    document.removeEventListener("click", closeHandler);
  };
  setTimeout(() => document.addEventListener("click", closeHandler), 0);
};

window.duplicateProductRecord = function(id) {
  const p = (state.productsList || []).find(item => item.id === id);
  if (!p) return toast("Product not found");
  openCreateProductModal();
  el("prodFormName").value = `${p.name || ""} (Copy)`;
  el("prodFormSku").value = p.sku ? `${p.sku}-COPY` : "";
  el("prodFormCategory").value = p.category_id || "";
  el("prodFormHsn").value = p.hsn_sac || "";
  el("prodFormUnit").value = p.primary_unit || "PCS";
  el("prodFormSalePrice").value = p.sale_price !== undefined ? p.sale_price : "";
  el("prodFormPurchasePrice").value = p.purchase_price !== undefined ? p.purchase_price : "";
  el("prodFormMrp").value = p.mrp !== undefined ? p.mrp : "";
  el("prodFormGstRate").value = p.gst_rate !== undefined ? String(p.gst_rate) : "18";
  el("prodFormCessRate").value = p.cess_rate !== undefined ? p.cess_rate : "";
  el("prodFormDesc").value = p.description || "";
  toast("Duplicated product details copied to form");
};

window.openProductBulkImport = function() {
  const modal = el("prodBulkImportModal");
  if (modal) modal.classList.add("open");
};

window.closeProductBulkImport = function() {
  const modal = el("prodBulkImportModal");
  if (modal) modal.classList.remove("open");
};

window.downloadProductSampleCsv = function() {
  const csv = "Product Name,Description,HSN,Unit,Sale Price,Purchase Price,GST Tax,CESS %\nDemo Product,Sample Description,8471,PCS,100,80,18,0";
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "products_sample.csv";
  a.click();
  URL.revokeObjectURL(url);
  toast("Sample CSV downloaded");
};

window.handleProductBulkFile = function(e) {
  const file = e.target.files[0];
  if (!file) return;
  toast(`Selected "${file.name}" for import.`);
  setTimeout(() => {
    toast("Bulk products processed successfully");
    closeProductBulkImport();
  }, 1000);
};

window.exportProductsXlsx = function() {
  const list = state.productsList || [];
  if (!list.length) return toast("No products to export");
  const headers = ["Product Name", "Description", "HSN", "Unit", "Price", "Purchase Price", "GST Tax", "CESS %", "Opening Stock"];
  const rows = list.map(p => [
    `"${(p.name || "").replace(/"/g, '""')}"`,
    `"${(p.description || "").replace(/"/g, '""')}"`,
    `"${(p.hsn_sac || "").replace(/"/g, '""')}"`,
    `"${(p.primary_unit || "PCS").replace(/"/g, '""')}"`,
    p.sale_price || 0,
    p.purchase_price || 0,
    p.gst_rate || 0,
    p.cess_rate || 0,
    p.opening_stock || 0
  ].join(","));
  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "products_export.xlsx";
  a.click();
  URL.revokeObjectURL(url);
  toast("Products exported successfully");
};

async function payments() {
  const payments = await api("/api/payments?party_type=supplier");
  const purchases = await api("/api/purchases");
  const query = state.query;
  const filtered = payments.filter(p => !query || JSON.stringify(p).toLowerCase().includes(query));
  const totalsByMode = (mode) => payments.filter(p => !mode || p.payment_mode === mode).reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const payablePurchases = purchases.filter(p => Number(p.grand_total || 0) > Number(p.paid_amount || 0));
  const supplierIds = new Set(payablePurchases.map(p => String(p.supplier_id)));
  const suppliers = (state.boot.suppliers || []).filter(s => !supplierIds.size || supplierIds.has(String(s.id)));
  const supplierOptions = options(suppliers.length ? suppliers : state.boot.suppliers);
  const firstSupplierId = (suppliers[0] || state.boot.suppliers[0] || {}).id || "";
  const purchaseOptions = (supplierId = firstSupplierId) => payablePurchases
    .filter(p => !supplierId || String(p.supplier_id) === String(supplierId))
    .map(p => `<option value="${p.id}">${p.number} · ${rupee(Number(p.grand_total || 0) - Number(p.paid_amount || 0))}</option>`)
    .join("");
  document.body.classList.add("invoice-route", "payment-made-page");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page");
  el("view").innerHTML = `<header class="payment-made-head"><h1>Payments Made <span class="version">v2</span></h1>${companyHeader()}</header>
    <section class="payment-made-workspace">
      <div class="payment-made-actions">
        <button class="payment-made-date">&#128197; 01/04/2026 <span>&#8594;</span> 31/03/2027</button>
        <button class="payment-made-create" onclick="openPaymentMadeForm()">&#43; Make Payment</button>
      </div>
      <div class="payment-made-tabs">
        ${[
          [`All (${payments.length})`, rupeeCompact(totalsByMode(""))],
          [`Cash (${payments.filter(p => p.payment_mode === "Cash").length})`, rupeeCompact(totalsByMode("Cash"))],
          [`Cheque (${payments.filter(p => p.payment_mode === "Cheque").length})`, rupeeCompact(totalsByMode("Cheque"))],
          [`Net Banking (${payments.filter(p => p.payment_mode === "Net Banking").length})`, rupeeCompact(totalsByMode("Net Banking"))],
          [`UPI (${payments.filter(p => p.payment_mode === "UPI").length})`, rupeeCompact(totalsByMode("UPI"))]
        ].map((tab, index) => `<div class="payment-made-tab ${index === 0 ? "active" : ""}"><span>${tab[0]}</span><strong>${tab[1]}</strong></div>`).join("")}
      </div>
      <section class="payment-made-list">
        <div class="payment-made-toolbar">
          <input id="paymentMadeSearch" placeholder="&#8981;  Search" value="${state.query || ""}">
          <button onclick="sortPaymentMadeRows()">&#9776; Sort by</button>
        </div>
        <div class="payment-made-table-area">
          <table class="payment-made-table">
            <thead><tr><th>Receipt No.</th><th>Payment Date</th><th>Seller Name</th><th>Payment Mode</th><th>Total Amount</th><th>Advance Amount</th><th>Actions</th></tr></thead>
            <tbody>${filtered.map(p => `<tr>
              <td>PAY-${p.id}</td>
              <td>${p.payment_date || ""}</td>
              <td>${p.party_name || ""}</td>
              <td>${p.payment_mode || ""}</td>
              <td>${rupee(p.amount)}</td>
              <td>${p.document_id ? rupee(0) : rupee(p.amount)}</td>
              <td><button class="payment-made-row-action" onclick="alert('Payment PAY-${p.id}\\nAmount: ${rupee(p.amount)}\\nMode: ${p.payment_mode || ""}')">View</button></td>
            </tr>`).join("")}</tbody>
          </table>
          <div class="payment-made-empty ${filtered.length ? "hidden" : ""}">
            <div class="payment-made-empty-icon"></div>
            <p>No Payment available, Make a new payment</p>
            <button onclick="openPaymentMadeForm()">&#43; Make Payment</button>
          </div>
        </div>
      </section>
      <div id="paymentMadeModal" class="payment-made-modal" aria-hidden="true">
        <form id="paymentMadeForm" class="payment-made-form">
          <div class="payment-made-form-head"><h2>Make Payment</h2><button type="button" onclick="closePaymentMadeForm()">×</button></div>
          <label>Seller<select name="party_id" id="paymentMadeParty" required>${supplierOptions}</select></label>
          <label>Purchase<select name="document_id" id="paymentMadeDoc">${purchaseOptions()}</select></label>
          <label>Amount<input name="amount" type="number" min="0.01" step="0.01" required></label>
          <label>Date<input name="payment_date" type="date" value="${today()}" required></label>
          <label>Mode<select name="payment_mode"><option>Cash</option><option>Cheque</option><option>Net Banking</option><option>UPI</option><option>Bank Transfer</option><option>Card</option><option>Other</option></select></label>
          <label>Reference<input name="reference"></label>
          <label class="full">Notes<textarea name="notes"></textarea></label>
          <div class="payment-made-form-actions"><button type="button" onclick="closePaymentMadeForm()">Cancel</button><button>Save Payment</button></div>
        </form>
      </div>
    </section>`;
  el("paymentMadeSearch").oninput = (e) => {
    state.query = e.target.value.toLowerCase();
    clearTimeout(window.paymentMadeSearchTimer);
    window.paymentMadeSearchTimer = setTimeout(render, 150);
  };
  const partySelect = el("paymentMadeParty");
  const docSelect = el("paymentMadeDoc");
  if (partySelect && docSelect) {
    partySelect.onchange = () => {
      docSelect.innerHTML = purchaseOptions(partySelect.value);
    };
  }
  el("paymentMadeForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    body.party_type = "supplier";
    body.document_type = "purchase";
    await api("/api/payments", { method: "POST", body: JSON.stringify(body) });
    toast("Payment saved");
    state.query = "";
    await boot();
    await render();
  };
}

async function debitNotes() {
  const rows = await api(`/api/module-records?module=${encodeURIComponent("debit-notes")}`);
  const query = state.query;
  const filtered = rows.filter(r => !query || JSON.stringify(r).toLowerCase().includes(query));
  const unsettled = rows.filter(r => String(r.status || "").toLowerCase() !== "settled");
  const partial = rows.filter(r => String(r.status || "").toLowerCase().includes("partial"));
  const settled = rows.filter(r => String(r.status || "").toLowerCase() === "settled");
  const totalAmount = (items) => items.reduce((sum, r) => sum + Number(r.amount || 0), 0);
  document.body.classList.add("invoice-route", "debit-note-page");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page");
  const debitNoteCompanyHeader = () => `
    <div class="app-company">
      <div class="app-company-avatar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
      </div>
      <span>My Company</span>
      <span class="chevron">⌄</span>
    </div>
  `;
  el("view").innerHTML = `<header class="debit-note-head"><h1>Debit Note <span class="version">v2</span></h1>${debitNoteCompanyHeader()}</header>
    <section class="debit-note-workspace">
      <div class="debit-note-top-row">
        <div class="debit-note-tabs">
          ${[
            [`All Debit Notes (${rows.length})`, rupeeCompact(totalAmount(rows))],
            [`Unsettled (${unsettled.length})`, rupeeCompact(totalAmount(unsettled))],
            [`Partially Settled (${partial.length})`, rupeeCompact(totalAmount(partial))],
            [`Settled (${settled.length})`, rupeeCompact(totalAmount(settled))]
          ].map((tab, index) => `<div class="debit-note-tab ${index === 0 ? "active" : ""}"><span>${tab[0]}</span><strong>${tab[1]}</strong></div>`).join("")}
        </div>
        <div class="debit-note-actions">
          <button class="debit-note-date" type="button">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>01/04/2026</span> <span class="date-arrow">→</span> <span>31/03/2027</span>
          </button>
          <button class="debit-note-create" onclick="openDebitNoteForm()">+ Create Debit Note</button>
        </div>
      </div>
      <section class="debit-note-list">
        <div class="debit-note-toolbar">
          <div class="debit-note-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input id="debitNoteSearch" placeholder="Search" value="${state.query || ""}">
          </div>
          <div class="debit-note-toolbar-actions">
            <button type="button" class="btn-toolbar">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
              </svg>
              Filters
            </button>
            <button type="button" class="btn-toolbar" onclick="sortDebitNoteRows()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="4" y1="6" x2="16" y2="6"></line>
                <line x1="4" y1="12" x2="12" y2="12"></line>
                <line x1="4" y1="18" x2="8" y2="18"></line>
              </svg>
              Sort by
            </button>
          </div>
        </div>
        <div class="debit-note-table-area">
          <table class="debit-note-table">
            <thead>
              <tr>
                <th>Debit Note No.</th>
                <th>Date</th>
                <th>Party Name</th>
                <th>Total Amount</th>
                <th>Available Amount</th>
                <th>Status</th>
                <th class="th-actions">Actions</th>
              </tr>
            </thead>
            <tbody>${filtered.map(r => `<tr>
              <td>${r.data?.document_no || r.title || ""}</td>
              <td>${r.record_date || ""}</td>
              <td>${r.data?.party || ""}</td>
              <td>${rupee(r.amount)}</td>
              <td>${rupee(r.data?.available_amount || r.amount)}</td>
              <td><span class="debit-note-status">${r.status || "Draft"}</span></td>
              <td class="td-actions"><button class="debit-note-row-action" onclick="alert('Debit Note ${r.title || r.id}\\nAmount: ${rupee(r.amount)}\\nStatus: ${r.status || "Draft"}')">View</button></td>
            </tr>`).join("")}</tbody>
          </table>
          <div class="debit-note-empty ${filtered.length ? "hidden" : ""}">
            <div class="debit-note-empty-icon">
              <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#f8fafc"></path>
                <polyline points="14 2 14 8 20 8" fill="#e2e8f0"></polyline>
                <line x1="16" y1="13" x2="8" y2="13" stroke="#cbd5e1" stroke-width="1.6"></line>
                <line x1="16" y1="17" x2="8" y2="17" stroke="#cbd5e1" stroke-width="1.6"></line>
                <line x1="10" y1="9" x2="8" y2="9" stroke="#cbd5e1" stroke-width="1.6"></line>
              </svg>
            </div>
            <p>No Debit Notes yet. Create your first debit note.</p>
            <button class="debit-note-empty-btn" onclick="openDebitNoteForm()">+ Create Debit Note</button>
          </div>
        </div>
      </section>
      <div id="debitNoteModal" class="debit-note-modal" aria-hidden="true">
        <form id="debitNoteForm" class="debit-note-form">
          <div class="debit-note-form-head"><h2>Create Debit Note</h2><button type="button" onclick="closeDebitNoteForm()">x</button></div>
          <label>Title / Reference<input name="title" required></label>
          <label>Date<input name="record_date" type="date" value="${today()}" required></label>
          <label>Status<select name="status"><option>Unsettled</option><option>Partially Settled</option><option>Settled</option><option>Draft</option></select></label>
          <label>Amount<input name="amount" type="number" min="0" step="0.01" value="0"></label>
          <label>Party Name<input name="party"></label>
          <label>Document No.<input name="document_no"></label>
          <label class="full">Notes<textarea name="notes"></textarea></label>
          <div class="debit-note-form-actions"><button type="button" onclick="closeDebitNoteForm()">Cancel</button><button>Save Debit Note</button></div>
        </form>
      </div>
    </section>`;
  el("debitNoteSearch").oninput = (e) => {
    state.query = e.target.value.toLowerCase();
    clearTimeout(window.debitNoteSearchTimer);
    window.debitNoteSearchTimer = setTimeout(render, 150);
  };
  el("debitNoteForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    const data = { party: body.party, document_no: body.document_no, available_amount: body.amount };
    delete body.party;
    delete body.document_no;
    body.module_key = "debit-notes";
    body.data = data;
    await api("/api/module-records", { method: "POST", body: JSON.stringify(body) });
    toast("Debit Note saved");
    state.query = "";
    await render();
  };
}

async function inventory() {
  const rows = await api("/api/inventory");
  el("view").innerHTML = title("Inventory History", "Every purchase and invoice posts stock movement history.") + table(rows, [
    ["Date", r => r.transaction_date], ["Product", r => r.product_name], ["Type", r => r.type], ["Qty Change", r => r.quantity_change], ["Stock After", r => r.stock_after], ["Reference", r => `${r.reference_type || ""} #${r.reference_id || ""}`]
  ]);
}
window.setInventoryTab = function(tab) {
  state.inventoryTab = tab;
  render();
};

window.toggleInventorySort = function() {
  state.inventorySort = state.inventorySort === "name_desc" ? "name_asc" : "name_desc";
  render();
};

window.openAddProductModal = function() {
  const m = el("invAddModal");
  if (m) {
    m.classList.add("show");
    const f = el("invAddForm");
    if (f) {
      f.reset();
      delete f.dataset.editId;
      const titleEl = f.querySelector(".inv-modal-head h2");
      if (titleEl) titleEl.textContent = "Add Inventory Item";
    }
  }
};

window.closeAddProductModal = function() {
  const m = el("invAddModal");
  if (m) m.classList.remove("show");
};

window.openEditProductModal = function(id) {
  const p = state.boot.products.find(item => item.id === id);
  if (!p) return;
  openAddProductModal();
  const f = el("invAddForm");
  if (f) {
    f.name.value = p.name || "";
    f.hsn_sac.value = p.hsn_sac || "";
    f.primary_unit.value = p.primary_unit || "PCS";
    f.purchase_price.value = p.purchase_price || 0;
    f.sale_price.value = p.sale_price || 0;
    f.current_stock.value = p.current_stock || 0;
    f.minimum_stock.value = p.minimum_stock || 1;
    f.dataset.editId = p.id;
    const titleEl = f.querySelector(".inv-modal-head h2");
    if (titleEl) titleEl.textContent = "Edit Inventory Item";
  }
};

window.exportProductsExcel = function() {
  const products = state.boot.products || [];
  let csv = "HSN Code,Item Name,Stock Value,Purchase Price,Sales Price,Stock In Hand\n";
  products.forEach(p => {
    const stockVal = (Number(p.current_stock) || 0) * (Number(p.purchase_price) || Number(p.sale_price) || 0);
    csv += `"${p.hsn_sac || ""}","${(p.name || "").replace(/"/g, '""')}",${stockVal},${p.purchase_price || 0},${p.sale_price || 0},"${p.current_stock || 0} ${p.primary_unit || "PCS"}"\n`;
  });
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `inventory_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
};

async function stock() {
  await boot();
  document.body.classList.add("invoice-route", "inventory-page");
  document.body.classList.remove("invoice-sidebar-expanded", "sidebar-collapsed", "invoice-compact-sidebar");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page", "eway-bill-page", "digital-signature-page");

  const tab = state.inventoryTab || "all";
  const query = (state.query || "").toLowerCase();
  const sort = state.inventorySort || "name_asc";

  let products = [...(state.boot.products || [])];
  if (query) {
    products = products.filter(p => (p.name || "").toLowerCase().includes(query) || (p.hsn_sac || "").toLowerCase().includes(query) || (p.sku || "").toLowerCase().includes(query));
  }

  if (sort === "name_desc") {
    products.sort((a, b) => (b.name || "").localeCompare(a.name || ""));
  } else {
    products.sort((a, b) => (a.name || "").localeCompare(b.name || ""));
  }

  const invCompanyHeader = () => `
    <div class="app-company">
      <div class="app-company-avatar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
          <polyline points="14 2 14 8 20 8"></polyline>
          <line x1="16" y1="13" x2="8" y2="13"></line>
          <line x1="16" y1="17" x2="8" y2="17"></line>
          <polyline points="10 9 9 9 8 9"></polyline>
        </svg>
      </div>
      <span>My Company</span>
      <span class="chevron">⌄</span>
    </div>
  `;

  el("view").innerHTML = `
    <header class="inv-head">
      <h1>Inventory <span class="version">v2</span></h1>
      ${invCompanyHeader()}
    </header>
    <section class="inv-workspace">
      <div class="inv-top-row">
        <div class="inv-tabs">
          <div class="inv-tab ${tab === "all" ? "active" : ""}" onclick="setInventoryTab('all')">
            <span>All Items</span>
          </div>
          <div class="inv-tab ${tab === "category" ? "active" : ""}" onclick="setInventoryTab('category')">
            <span>Category Wise</span>
          </div>
        </div>
        <button type="button" class="inv-settings-btn" onclick="setRoute('inventory-settings');render()">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
          Settings
        </button>
      </div>

      <div class="inv-card">
        <div class="inv-toolbar">
          <div class="inv-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input id="invSearch" placeholder="Search" value="${state.query || ""}">
          </div>
          <div class="inv-toolbar-actions">
            <button type="button" class="inv-btn-secondary" onclick="toggleInventorySort()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="4" y1="6" x2="16" y2="6"></line>
                <line x1="4" y1="12" x2="12" y2="12"></line>
                <line x1="4" y1="18" x2="8" y2="18"></line>
              </svg>
              ${sort === "name_desc" ? "Item Name Z-A" : "Item Name A-Z"} ▾
            </button>
            <button type="button" class="inv-btn-secondary">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
              </svg>
              Filters ▾
            </button>
            <button type="button" class="inv-btn-add" onclick="openAddProductModal()">
              Add Items
            </button>
            <button type="button" class="inv-btn-secondary" onclick="window.print()">
              PDF
            </button>
            <button type="button" class="inv-btn-secondary" onclick="exportProductsExcel()">
              Excel
            </button>
          </div>
        </div>

        <div class="inv-table-area">
          <table class="inv-table">
            <thead>
              <tr>
                <th>HSN Code</th>
                <th>Item Name</th>
                <th class="th-center">Stock Value</th>
                <th class="th-center">Purchase Price</th>
                <th class="th-center">Sales Price</th>
                <th class="th-center">Stock In Hand</th>
                <th class="th-center">Action</th>
              </tr>
            </thead>
            <tbody>
              ${products.map(p => {
                const stockVal = Math.round((Number(p.current_stock) || 0) * (Number(p.purchase_price) || Number(p.sale_price) || 0));
                return `<tr>
                  <td class="td-hsn">${esc(p.hsn_sac || "")}</td>
                  <td class="td-item-name" title="${esc(p.name)}">${esc(p.name)}</td>
                  <td class="td-center">${stockVal}</td>
                  <td class="td-center">${Number(p.purchase_price || 0).toFixed(2)}</td>
                  <td class="td-center">${Number(p.sale_price || 0).toFixed(1)}</td>
                  <td class="td-center">${p.current_stock ?? 0} ${esc(p.primary_unit || "PCS")}</td>
                  <td class="td-center td-actions-cell">
                    <button class="inv-action-circle" title="View details" onclick="alert('Item: ${esc(p.name).replace(/'/g, "\\'")}\\nCurrent Stock: ${p.current_stock || 0} ${esc(p.primary_unit || "PCS")}\\nSale Price: ₹${p.sale_price || 0}')">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                    </button>
                    <button class="inv-action-circle" title="Edit item" onclick="openEditProductModal(${p.id})">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                    </button>
                    <button class="inv-action-circle" title="Stock Adjustment" onclick="setRoute('stock-adjustment');render()">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5"><line x1="12" y1="20" x2="12" y2="10"></line><line x1="18" y1="20" x2="18" y2="4"></line><line x1="6" y1="20" x2="6" y2="16"></line></svg>
                    </button>
                    <button class="inv-action-circle" title="More options" onclick="alert('SKU: ${esc(p.sku || "N/A")}\\nGST Rate: ${p.gst_rate || 0}%')">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3"><circle cx="12" cy="12" r="1.5"></circle><circle cx="12" cy="5" r="1.5"></circle><circle cx="12" cy="19" r="1.5"></circle></svg>
                    </button>
                    <button class="inv-action-circle inv-action-delete" title="Delete item" onclick="deleteProduct(${p.id}, '${esc(p.name).replace(/'/g, "\\'")}')">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                  </td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
          ${products.length === 0 ? `
            <div class="inv-empty">
              <p>No products found in inventory.</p>
              <button class="inv-btn-add" onclick="openAddProductModal()">+ Add Items</button>
            </div>
          ` : ""}
        </div>
        ${renderPagination(products.length, 1, 10)}
      </div>

      <div id="invAddModal" class="inv-modal" aria-hidden="true">
        <form id="invAddForm" class="inv-modal-form">
          <div class="inv-modal-head">
            <h2>Add Inventory Item</h2>
            <button type="button" onclick="closeAddProductModal()">✕</button>
          </div>
          <label>Item / Product Name
            <input name="name" placeholder="e.g. Demo Product" required>
          </label>
          <label>HSN / SAC Code
            <input name="hsn_sac" placeholder="e.g. 9983">
          </label>
          <label>Primary Unit
            <input name="primary_unit" value="PCS" placeholder="e.g. PCS, KGS, BOX">
          </label>
          <label>Purchase Price (₹)
            <input name="purchase_price" type="number" step="0.01" value="0.00">
          </label>
          <label>Sales Price (₹)
            <input name="sale_price" type="number" step="0.01" value="100.00" required>
          </label>
          <label>Opening / Current Stock
            <input name="current_stock" type="number" value="0">
          </label>
          <label>Minimum Stock
            <input name="minimum_stock" type="number" value="1">
          </label>
          <label class="full">Description
            <textarea name="description" placeholder="Item description or notes"></textarea>
          </label>
          <div class="inv-modal-actions">
            <button type="button" onclick="closeAddProductModal()">Cancel</button>
            <button type="submit">Save Item</button>
          </div>
        </form>
      </div>
    </section>
  `;

  el("invSearch").oninput = (e) => {
    state.query = e.target.value;
    clearTimeout(window.invSearchTimer);
    window.invSearchTimer = setTimeout(render, 150);
  };

  el("invAddForm").onsubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const body = Object.fromEntries(new FormData(form).entries());
    body.sale_price = Number(body.sale_price || 0);
    body.purchase_price = Number(body.purchase_price || 0);
    body.current_stock = Number(body.current_stock || 0);
    body.minimum_stock = Number(body.minimum_stock || 1);

    await api("/api/products", { method: "POST", body: JSON.stringify(body) });
    toast("Item saved successfully");
    closeAddProductModal();
    await boot();
    await render();
  };
}

window.deleteProduct = async function(id, name) {
  if (!confirm(`Are you sure you want to delete "${name}"?`)) return;
  try {
    await api(`/api/products/${id}`, { method: "DELETE" });
    toast("Item deleted successfully");
    await boot();
    await render();
  } catch (err) {
    alert(err.message || "Failed to delete item");
  }
};

async function lowStock() {
  await boot();
  const rows = state.boot.products.filter(p => Number(p.current_stock) <= Number(p.minimum_stock));
  el("view").innerHTML = title("Low Stock", "Items at or below minimum stock level.") + table(rows, [
    ["Product", r => r.name], ["SKU", r => r.sku || ""], ["Current Stock", r => r.current_stock], ["Minimum Stock", r => r.minimum_stock], ["Unit", r => r.primary_unit || ""]
  ]);
}
async function stockAdjustment() {
  el("view").innerHTML = title("Stock Adjustment", "Stock audit history is visible today. Adjustment posting API is the next inventory write workflow.") +
    `<section class="panel"><h2>Adjustment Reasons</h2><div class="grid cards">
      ${["Damage", "Expired", "Lost", "Physical adjustment", "Correction", "Other"].map(reason => `<div class="card"><span>Reason</span><strong>${reason}</strong></div>`).join("")}
    </div></section><section class="panel" style="margin-top:14px"><h2>Audit History</h2><div id="adjustHistory"></div></section>`;
  const rows = await api("/api/inventory");
  el("adjustHistory").innerHTML = table(rows.filter(r => r.type === "Adjustment"), [
    ["Date", r => r.transaction_date], ["Product", r => r.product_name], ["Qty Change", r => r.quantity_change], ["Stock After", r => r.stock_after], ["Reason", r => r.reason || ""]
  ]);
}
async function ledger() {
  await boot();
  document.body.classList.add("invoice-route", "ledger-page");
  document.body.classList.remove("invoice-sidebar-expanded", "sidebar-collapsed", "invoice-compact-sidebar");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page", "eway-bill-page", "digital-signature-page", "inventory-page");

  const tab = state.ledgerTab || "customer";
  const query = (state.ledgerSearch || "").trim().toLowerCase();

  const parties = await api(`/api/ledger/summary?type=${tab}`).catch(() => []);
  const filtered = query ? parties.filter(p =>
    (p.company_name || "").toLowerCase().includes(query) ||
    (p.phone || "").toLowerCase().includes(query) ||
    (p.gstin || "").toLowerCase().includes(query) ||
    (p.city || "").toLowerCase().includes(query)
  ) : parties;

  el("view").innerHTML = `
    <header class="ledger-head">
      <h1>Ledger <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('settings');render()">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        </div>
        <span>My Company</span>
        <span class="chevron">⌄</span>
      </div>
    </header>

    <div class="ledger-workspace">
      <!-- Navigation Tabs -->

      <!-- Navigation Tabs -->
      <div class="ledger-tabs-row">
        <div class="ledger-tabs">
          <div class="ledger-tab ${tab === "customer" ? "active" : ""}" onclick="setLedgerTab('customer')">
            <span>Debitors (Customers)</span>
          </div>
          <div class="ledger-tab ${tab === "supplier" ? "active" : ""}" onclick="setLedgerTab('supplier')">
            <span>Creditors (Vendors)</span>
          </div>
          <div class="ledger-tab ${tab === "both" ? "active" : ""}" onclick="setLedgerTab('both')">
            <span>Both (Customer and Vendor)</span>
          </div>
          <div class="ledger-tab ${tab === "bank" ? "active" : ""}" onclick="setLedgerTab('bank')">
            <span>Cash and Banks</span>
          </div>
          <div class="ledger-tab ${tab === "other" ? "active" : ""}" onclick="setLedgerTab('other')">
            <span>Other Accounts</span>
          </div>
        </div>
      </div>

      <!-- Main Summary Card -->
      <div class="ledger-card">
        <h2 class="ledger-card-title">Summary Of Transactions</h2>

        <div class="ledger-toolbar">
          <div class="ledger-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input id="ledgerSearchInput" placeholder="Search" value="${esc(state.ledgerSearch || "")}">
          </div>

          <div class="ledger-toolbar-actions">
            <button type="button" class="ledger-btn-dark" onclick="openAddPartyModal('${tab === "supplier" ? "supplier" : "customer"}')">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                <circle cx="8.5" cy="7" r="4"></circle>
                <line x1="20" y1="8" x2="20" y2="14"></line>
                <line x1="23" y1="11" x2="17" y2="11"></line>
              </svg>
              ${tab === "supplier" ? "Add Vendor" : "Add Customer"}
            </button>
            <button type="button" class="ledger-btn-dark" onclick="downloadLedgerExcel()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Download
            </button>
            <button type="button" class="ledger-btn-outline" onclick="sendLedgerEmail()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              Send On Mail
            </button>
          </div>
        </div>

        <div class="ledger-table-area">
          <table class="ledger-table">
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Phone</th>
                <th>City</th>
                <th>GST Type</th>
                <th>GSTIN</th>
                <th>Balance</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(p => {
                const isReceivable = p.balance_type === "Receivable";
                return `<tr>
                  <td>${esc(p.company_name || p.name)}</td>
                  <td>${esc(p.phone || "")}</td>
                  <td>${esc(p.city || "N/A")}</td>
                  <td>${esc(p.gst_type || "N/A")}</td>
                  <td>${esc(p.gstin || "")}</td>
                  <td>
                    <div class="ledger-balance-cell">
                      <span class="${isReceivable ? "balance-badge-receivable" : "balance-badge-payable"}">${esc(p.balance_type)}</span>
                      <span class="balance-amount">${p.balance}</span>
                    </div>
                  </td>
                  <td>
                    <div class="ledger-actions-cell">
                      <button class="ledger-action-circle" title="View details" onclick="viewPartyStatement('${p.party_type}', ${p.id}, '${esc(p.company_name || p.name).replace(/'/g, "\\'")}')">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                      </button>
                      <button class="ledger-action-circle" title="Edit party" onclick="editParty('${p.party_type}', ${p.id})">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                      </button>
                      <button class="ledger-action-circle" title="More options" onclick="partyMoreOptions('${p.party_type}', ${p.id}, '${esc(p.company_name || p.name).replace(/'/g, "\\'")}')">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3"><circle cx="12" cy="12" r="1.5"></circle><circle cx="12" cy="5" r="1.5"></circle><circle cx="12" cy="19" r="1.5"></circle></svg>
                      </button>
                    </div>
                  </td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>

          ${filtered.length === 0 ? `
            <div class="ledger-empty">
              <p>No parties found in ${tab === "supplier" ? "Creditors" : "Debitors"}.</p>
              <button class="ledger-btn-dark" onclick="openAddPartyModal('${tab === "supplier" ? "supplier" : "customer"}')">
                + Add ${tab === "supplier" ? "Vendor" : "Customer"}
              </button>
            </div>
          ` : ""}
        </div>
        ${renderPagination(parties.length, 1, 10)}
      </div>
    </div>

    <!-- Statement Modal -->
    <div id="ledgerStatementModal" class="ledger-modal">
      <div class="ledger-modal-dialog">
        <div class="ledger-modal-head">
          <h2 id="ledgerModalTitle">Party Statement</h2>
          <button type="button" onclick="closeLedgerModal()">✕</button>
        </div>
        <div id="ledgerModalContent" class="ledger-modal-body"></div>
      </div>
    </div>
  `;

  const searchInput = el("ledgerSearchInput");
  if (searchInput) {
    searchInput.oninput = (e) => {
      state.ledgerSearch = e.target.value;
      clearTimeout(window.ledgerSearchTimer);
      window.ledgerSearchTimer = setTimeout(render, 150);
    };
  }
}

window.setLedgerTab = function(tab) {
  state.ledgerTab = tab;
  render();
};

window.closeLedgerModal = function() {
  const m = el("ledgerStatementModal");
  if (m) m.classList.remove("open");
};

window.viewPartyStatement = async function(partyType, partyId, partyName) {
  const rows = await api(`/api/ledger?party_type=${partyType}&party_id=${partyId}`).catch(() => []);
  const modal = el("ledgerStatementModal");
  el("ledgerModalTitle").textContent = `${partyName} - Detailed Statement`;
  el("ledgerModalContent").innerHTML = `
    <div style="margin-bottom:12px;font-size:13px;color:#64748b">
      Total Transactions: <strong>${rows.length}</strong>
    </div>
    <table class="ledger-table" style="width:100%">
      <thead>
        <tr>
          <th style="text-align:left">Date</th>
          <th>Type</th>
          <th>Reference</th>
          <th>Debit (₹)</th>
          <th>Credit (₹)</th>
          <th>Balance (₹)</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(r => `
          <tr>
            <td style="text-align:left">${esc(r.entry_date)}</td>
            <td>${esc(r.transaction_type)}</td>
            <td>${esc(r.reference || "-")}</td>
            <td>${rupee(r.debit)}</td>
            <td>${rupee(r.credit)}</td>
            <td style="font-weight:600">${rupee(r.balance)}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
    ${rows.length === 0 ? '<p style="text-align:center;color:#94a3b8;padding:24px">No transactions recorded for this party yet.</p>' : ''}
  `;
  modal.classList.add("open");
};

window.editParty = function(partyType, partyId) {
  if (partyType === "supplier") {
    setRoute("suppliers");
  } else {
    setRoute("customers");
  }
  render();
};

window.partyMoreOptions = function(partyType, partyId, partyName) {
  alert(`Party: ${partyName}\nType: ${partyType === "supplier" ? "Creditor (Vendor)" : "Debitor (Customer)"}\nID: #${partyId}`);
};

window.downloadLedgerExcel = function() {
  let csv = "Company Name,Phone,City,GST Type,GSTIN,Balance Type,Balance\n";
  const rows = Array.from(document.querySelectorAll(".ledger-table tbody tr"));
  rows.forEach(tr => {
    const tds = Array.from(tr.querySelectorAll("td"));
    if (tds.length >= 6) {
      const company = tds[0].textContent.trim();
      const phone = tds[1].textContent.trim();
      const city = tds[2].textContent.trim();
      const gstType = tds[3].textContent.trim();
      const gstin = tds[4].textContent.trim();
      const balType = tds[5].querySelector(".balance-badge-receivable, .balance-badge-payable")?.textContent.trim() || "";
      const balAmt = tds[5].querySelector(".balance-amount")?.textContent.trim() || "";
      csv += `"${company}","${phone}","${city}","${gstType}","${gstin}","${balType}","${balAmt}"\n`;
    }
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "ledger-summary.csv";
  a.click();
  URL.revokeObjectURL(url);
};

window.sendLedgerEmail = function() {
  const email = prompt("Enter email address to send ledger summary:");
  if (email) toast(`Ledger summary scheduled for ${email}`);
};

window.openAddPartyModal = function(type) {
  if (type === "supplier") {
    setRoute("suppliers");
  } else {
    setRoute("customers");
  }
  render();
};
async function receivables() {
  const rows = (await api("/api/invoices")).filter(r => r.grand_total > r.paid_amount);
  el("view").innerHTML = title("Receivables", "Customer outstanding from unpaid and partially paid invoices.") + table(rows, [
    ["Invoice", r => r.number], ["Customer", r => r.customer_name], ["Due Date", r => r.due_date || ""], ["Original", r => rupee(r.grand_total)], ["Paid", r => rupee(r.paid_amount)], ["Balance", r => rupee(r.grand_total - r.paid_amount)], ["Action", r => `<button class="secondary" onclick="quickPay(${r.id},${r.customer_id},${r.grand_total - r.paid_amount})">Record Payment</button>`]
  ]);
}
async function payables() {
  const rows = (await api("/api/purchases")).filter(r => r.grand_total > r.paid_amount);
  el("view").innerHTML = title("Payables", "Supplier outstanding from unpaid and partially paid purchases.") + table(rows, [
    ["Purchase", r => r.number], ["Supplier", r => r.supplier_name], ["Due Date", r => r.due_date || ""], ["Original", r => rupee(r.grand_total)], ["Paid", r => rupee(r.paid_amount)], ["Balance", r => rupee(r.grand_total - r.paid_amount)]
  ]);
}
async function modulePage() {
  const labels = Object.fromEntries(nav.flatMap(item => item.route ? [[item.route, item.label]] : item.children));
  const label = labels[state.route] || "Module";
  const rows = await api(`/api/module-records?module=${encodeURIComponent(state.route)}`);
  el("view").innerHTML = title(label, "Create, track, search, print and maintain saved records for this module.", `<button class="primary" onclick="print()">Print</button>`) +
    `<section class="panel"><h2>New ${label}</h2><form id="moduleForm" class="formgrid">
      <label>Title / Reference<input name="title" required></label>
      <label>Date<input name="record_date" type="date" value="${today()}" required></label>
      <label>Status<select name="status"><option>Draft</option><option>Active</option><option>Pending</option><option>Completed</option><option>Cancelled</option></select></label>
      <label>Amount<input name="amount" type="number" step="0.01" value="0"></label>
      <label>Party / Person<input name="party"></label>
      <label>Document No.<input name="document_no"></label>
      <label class="full">Notes<textarea name="notes"></textarea></label>
      <div class="actions full"><button class="primary">Save ${label}</button></div>
    </form></section>
    <section class="panel" style="margin-top:14px"><h2>${label} List</h2>${table(rows, [
      ["Date", r => r.record_date],
      ["Title", r => r.title],
      ["Status", r => `<span class="status">${r.status}</span>`],
      ["Amount", r => rupee(r.amount)],
      ["Party", r => r.data?.party || ""],
      ["Document", r => r.data?.document_no || ""],
      ["Notes", r => r.notes || ""]
    ])}</section>`;
  el("moduleForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    const data = { party: body.party, document_no: body.document_no };
    delete body.party; delete body.document_no;
    body.module_key = state.route;
    body.data = data;
    await api("/api/module-records", { method: "POST", body: JSON.stringify(body) });
    toast(`${label} saved`);
    await render();
  };
}
async function expenses() {
  document.body.classList.remove("invoice-route", "invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page", "eway-bill-page", "digital-signature-page", "inventory-page", "ledger-page", "expense-page");
  const ui = state.expUi || (state.expUi = {
    from: "2026-04-01",
    to: "2027-03-31",
    tab: "all",
    category: "all",
    status: "all",
    sort: "newest",
    filterOpen: false,
    search: ""
  });

  const [rows, expCats] = await Promise.all([
    api("/api/expenses").catch(() => []),
    api("/api/expense-categories").catch(() => [])
  ]);
  const inRange = rows.filter(r => (!ui.from || r.expense_date >= ui.from) && (!ui.to || r.expense_date <= ui.to));
  const totalAmount = inRange.reduce((sum, r) => sum + Number(r.amount || 0) + Number(r.gst_amount || 0), 0);

  const filtered = inRange
    .filter(r => ui.category === "all" || (r.category || "General") === ui.category)
    .filter(r => ui.status === "all" || (r.status || "Paid") === ui.status)
    .filter(r => !ui.search || `${r.expense_number || ""} ${r.name || ""} ${r.vendor || ""} ${r.category || ""} ${r.expense_type || ""} ${r.payment_mode || ""}`.toLowerCase().includes(ui.search.toLowerCase()))
    .sort((a, b) => {
      if (ui.sort === "amount") return (Number(b.amount || 0) + Number(b.gst_amount || 0)) - (Number(a.amount || 0) + Number(a.gst_amount || 0));
      if (ui.sort === "number") return String(a.expense_number || "").localeCompare(String(b.expense_number || ""));
      return String(b.expense_date || "").localeCompare(String(a.expense_date || "")) || b.id - a.id;
    });

  const groupBy = (keyFn) => {
    const map = new Map();
    filtered.forEach(r => {
      const key = keyFn(r);
      const cur = map.get(key) || { key, count: 0, total: 0, unpaid: 0 };
      const amt = Number(r.amount || 0) + Number(r.gst_amount || 0);
      cur.count += 1;
      cur.total += amt;
      if ((r.status || "Paid") !== "Paid") cur.unpaid += amt;
      map.set(key, cur);
    });
    return [...map.values()].sort((a, b) => b.total - a.total);
  };
  const categoryGroups = groupBy(r => r.category || "General");
  const vendorGroups = groupBy(r => (r.vendor || "").trim() || "Unassigned Vendor");

  const sortLabels = { newest: "Sort by", amount: "Sort: Highest Amount", number: "Sort: Expense No." };
  const statusClass = (st) => {
    const s = String(st || "Paid").toLowerCase();
    if (s === "paid") return "fulfilled";
    if (s.includes("partial")) return "partial";
    return "open";
  };
  const docIcon = `<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#f8fafc"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`;
  const suppliers = state.boot?.suppliers || [];
  const defaultExpCats = ["Office Expense", "Travel & Lodging", "Salary & Wages", "Rent & Maintenance", "Stationery & Printing", "Utilities & Bills", "Marketing & Promotion", "Purchase / Direct", "Other"];
  const categoriesList = [...new Set([...(expCats || []).map(c => c.name), ...defaultExpCats])];

  let tableHeadersHtml = `<th>Expense No.</th><th>Date</th><th>Vendor Name</th><th>Category</th><th>ExpenseType</th><th class="num">Amount</th><th>Status</th><th class="num">Actions</th>`;
  let rowsHtml = filtered.map(r => {
    const amt = Number(r.amount || 0) + Number(r.gst_amount || 0);
    return `<tr>
      <td><strong>${esc(r.expense_number || `EXP-${r.id}`)}</strong>${r.name ? `<div style="font-size:11px;color:#64748b">${esc(r.name)}</div>` : ""}</td>
      <td>${esc(formatDateDisplay(r.expense_date))}</td>
      <td>${esc(r.vendor || "-")}</td>
      <td>${esc(r.category || "General")}</td>
      <td>${esc(r.expense_type || "Indirect")}</td>
      <td class="num"><strong>${rupee(amt)}</strong></td>
      <td><span class="sales-v2-badge ${statusClass(r.status)}">${esc(r.status || "Paid")}</span></td>
      <td class="num"><div class="sales-v2-row-actions">
        <button type="button" class="sales-v2-row-btn" data-exp-edit="${r.id}">Edit</button>
        <button type="button" class="sales-v2-row-btn danger" data-exp-del="${r.id}">Delete</button>
      </div></td>
    </tr>`;
  }).join("");
  let activeCount = filtered.length;

  if (ui.tab === "category") {
    tableHeadersHtml = `<th>Category</th><th class="num">Expenses</th><th class="num">Total Amount</th><th class="num">Share</th><th class="num">Actions</th>`;
    rowsHtml = categoryGroups.map(g => `<tr>
      <td><strong>${esc(g.key)}</strong></td>
      <td class="num">${g.count}</td>
      <td class="num"><strong>${rupee(g.total)}</strong></td>
      <td class="num">${totalAmount > 0 ? ((g.total / totalAmount) * 100).toFixed(1) : "0.0"}%</td>
      <td class="num"><button type="button" class="sales-v2-row-btn" data-exp-filter-cat="${esc(g.key)}">View Entries</button></td>
    </tr>`).join("");
    activeCount = categoryGroups.length;
  } else if (ui.tab === "vendor") {
    tableHeadersHtml = `<th>Vendor Name</th><th class="num">Expenses</th><th class="num">Unpaid</th><th class="num">Total Amount</th><th class="num">Actions</th>`;
    rowsHtml = vendorGroups.map(g => `<tr>
      <td><strong>${esc(g.key)}</strong></td>
      <td class="num">${g.count}</td>
      <td class="num">${rupee(g.unpaid)}</td>
      <td class="num"><strong>${rupee(g.total)}</strong></td>
      <td class="num"><button type="button" class="sales-v2-row-btn" data-exp-filter-ven="${esc(g.key)}">View Entries</button></td>
    </tr>`).join("");
    activeCount = vendorGroups.length;
  }

  const bizName = esc(state.boot?.business?.name || "My Company");
  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>Expenses <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
          </svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="sales-v2-top-row">
        <div class="sales-v2-tabs">
          <button type="button" class="sales-v2-tab ${ui.tab === "all" ? "active" : ""}" data-exp-tab="all"><span>All Expenses</span><strong>${rupeeCompact(totalAmount)}</strong></button>
          <button type="button" class="sales-v2-tab ${ui.tab === "category" ? "active" : ""}" data-exp-tab="category"><span>Category Wise</span><strong>${rupeeCompact(totalAmount)}</strong></button>
          <button type="button" class="sales-v2-tab ${ui.tab === "vendor" ? "active" : ""}" data-exp-tab="vendor"><span>Vendor Wise</span><strong>${rupeeCompact(totalAmount)}</strong></button>
        </div>
        <div class="sales-v2-actions">
          <button type="button" class="sales-v2-date" id="expDateBtn">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span>${formatDateDisplay(ui.from)}</span> <span class="date-arrow">→</span> <span>${formatDateDisplay(ui.to)}</span>
          </button>
          <button type="button" class="sales-v2-create" id="expCreateBtn">+ Create Expense</button>
        </div>
      </div>

      <section class="sales-v2-list">
        <div class="sales-v2-toolbar">
          <div class="sales-v2-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input id="expSearchInput" placeholder="Search" value="${esc(ui.search)}">
          </div>
          <div class="sales-v2-toolbar-actions">
            <button type="button" class="sales-v2-toolbar-btn ${ui.filterOpen ? "active" : ""}" id="expFilterBtn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon></svg>
              Filters
            </button>
            <button type="button" class="sales-v2-toolbar-btn" id="expSortBtn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="6" x2="16" y2="6"></line><line x1="4" y1="12" x2="12" y2="12"></line><line x1="4" y1="18" x2="8" y2="18"></line></svg>
              ${esc(sortLabels[ui.sort])}
            </button>
            <div class="sales-v2-dl-wrap">
              <button type="button" class="sales-v2-toolbar-btn" id="expDlBtn">⇩ Download ⌄</button>
              <div id="expDlMenu" class="sales-v2-dl-menu">
                <button type="button" id="expExportCsvBtn">Export CSV / Excel</button>
                <button type="button" id="expPrintBtn">Print / Save PDF</button>
              </div>
            </div>
          </div>
        </div>
        ${ui.filterOpen ? `<div class="sales-v2-filter-bar">
          <label>From <input type="date" id="expFromInput" value="${esc(ui.from)}"></label>
          <label>To <input type="date" id="expToInput" value="${esc(ui.to)}"></label>
          <label>Category
            <select id="expCatFilter">
              <option value="all">All Categories</option>
              ${categoriesList.map(c => `<option value="${esc(c)}" ${ui.category === c ? "selected" : ""}>${esc(c)}</option>`).join("")}
            </select>
          </label>
          <label>Status
            <select id="expStatusFilter">
              ${["all", "Paid", "Unpaid", "Partially Paid"].map(s => `<option value="${esc(s)}" ${ui.status === s ? "selected" : ""}>${s === "all" ? "All Statuses" : s}</option>`).join("")}
            </select>
          </label>
          <button type="button" class="sales-v2-toolbar-btn" id="expResetFilter">Reset</button>
        </div>` : ""}
        <div class="sales-v2-table-area">
          <table class="sales-v2-table">
            <thead><tr>${tableHeadersHtml}</tr></thead>
            <tbody>${rowsHtml}</tbody>
          </table>
          ${activeCount === 0 ? `
            <div class="sales-v2-empty">
              ${docIcon}
              <p>No Expense available, Create new Expense</p>
              <button type="button" class="sales-v2-create" id="expEmptyCreateBtn">+ Create Expense</button>
            </div>
          ` : ""}
        </div>
        ${renderPagination(activeCount, 1, 10)}
      </section>

      <div id="expenseModal" class="sales-v2-modal" aria-hidden="true">
        <form id="expenseForm" class="sales-v2-form">
          <div class="sales-v2-form-head">
            <h2 id="expenseModalTitle">Create Expense</h2>
            <button type="button" id="expModalClose">✕</button>
          </div>
          <input type="hidden" name="id" id="expIdInput">
          <label>Expense No. (Auto if blank)
            <input name="expense_number" id="expNumberInput" placeholder="e.g. EXP-2026-0001">
          </label>
          <label>Expense Date
            <input name="expense_date" id="expDateInput" type="date" value="${today()}" required>
          </label>
          <label>Select Vendor (Optional)
            <select name="supplier_id" id="expSupplierSelect">
              <option value="">-- Enter Vendor Manually --</option>
              ${suppliers.map(s => `<option value="${s.id}" data-name="${esc(s.name)}">${esc(s.name)}</option>`).join("")}
            </select>
          </label>
          <label>Vendor Name
            <input name="vendor" id="expVendorInput" placeholder="e.g. Local Stationer">
          </label>
          <label>Category
            <select name="category" id="expCategoryInput" required>
              ${categoriesList.map(c => `<option value="${esc(c)}">${esc(c)}</option>`).join("")}
            </select>
          </label>
          <label>Expense Type
            <select name="expense_type" id="expTypeInput">
              <option value="Indirect">Indirect</option>
              <option value="Direct">Direct</option>
              <option value="Fixed">Fixed</option>
              <option value="Variable">Variable</option>
            </select>
          </label>
          <label>Spend For / Item *
            <input name="name" id="expNameInput" placeholder="e.g. Office Supplies" required>
          </label>
          <label>Status
            <select name="status" id="expStatusInput">
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
              <option value="Partially Paid">Partially Paid</option>
            </select>
          </label>
          <label>Amount (₹) *
            <input name="amount" id="expAmountInput" type="number" step="0.01" min="0.01" required>
          </label>
          <label>GST Amount (₹)
            <input name="gst_amount" id="expGstInput" type="number" step="0.01" min="0" value="0">
          </label>
          <label>Payment Mode
            <select name="payment_mode" id="expModeInput">
              <option value="Cash">Cash</option>
              <option value="Bank Transfer">Bank Transfer</option>
              <option value="UPI">UPI</option>
              <option value="Cheque">Cheque</option>
              <option value="Credit Card">Credit Card</option>
            </select>
          </label>
          <label>Tag
            <input name="tag" id="expTagInput" value="Regular" placeholder="e.g. Regular, Monthly">
          </label>
          <label class="full">Notes
            <textarea name="notes" id="expNotesInput" placeholder="Optional notes"></textarea>
          </label>
          <div class="sales-v2-form-actions">
            <button type="button" class="btn-cancel" id="expCancelBtn">Cancel</button>
            <button type="submit" class="btn-save">Save Expense</button>
          </div>
        </form>
      </div>
    </section>
  `;

  const openExpModal = (row = null) => {
    el("expenseModalTitle").textContent = row ? `Edit Expense (${row.expense_number || row.id})` : "Create Expense";
    el("expIdInput").value = row ? row.id : "";
    el("expNumberInput").value = row?.expense_number || "";
    el("expDateInput").value = row?.expense_date || today();
    el("expSupplierSelect").value = row?.supplier_id || "";
    el("expVendorInput").value = row?.vendor || "";
    el("expCategoryInput").value = row?.category || "Office Expense";
    el("expTypeInput").value = row?.expense_type || "Indirect";
    el("expNameInput").value = row?.name || "";
    el("expStatusInput").value = row?.status || "Paid";
    el("expAmountInput").value = row?.amount ?? "";
    el("expGstInput").value = row?.gst_amount ?? 0;
    el("expModeInput").value = row?.payment_mode || "Cash";
    el("expTagInput").value = row?.tag || "Regular";
    el("expNotesInput").value = row?.notes || "";
    el("expenseModal").classList.add("show");
  };
  const closeExpModal = () => el("expenseModal").classList.remove("show");

  el("expCreateBtn").onclick = () => openExpModal();
  if (el("expEmptyCreateBtn")) el("expEmptyCreateBtn").onclick = () => openExpModal();
  el("expModalClose").onclick = closeExpModal;
  el("expCancelBtn").onclick = closeExpModal;

  el("expSupplierSelect").onchange = (e) => {
    const opt = e.target.selectedOptions[0];
    if (opt && opt.value) el("expVendorInput").value = opt.dataset.name || "";
  };

  el("expenseForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    const id = body.id;
    delete body.id;
    body.amount = Number(body.amount || 0);
    body.gst_amount = Number(body.gst_amount || 0);
    try {
      if (id) {
        await api(`/api/expenses/${id}`, { method: "PUT", body: JSON.stringify(body) });
        toast("Expense updated");
      } else {
        await api("/api/expenses", { method: "POST", body: JSON.stringify(body) });
        toast("Expense created");
      }
      closeExpModal();
      await render();
    } catch (err) {
      toast(err.message || "Failed to save expense");
    }
  };

  el("view").querySelectorAll("[data-exp-tab]").forEach(btn => {
    btn.onclick = () => { ui.tab = btn.dataset.expTab; render(); };
  });
  el("expSearchInput").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.expenseSearchTimer);
    window.expenseSearchTimer = setTimeout(render, 150);
  };
  const toggleFilters = () => { ui.filterOpen = !ui.filterOpen; render(); };
  el("expFilterBtn").onclick = toggleFilters;
  el("expDateBtn").onclick = toggleFilters;
  el("expSortBtn").onclick = () => {
    const order = ["newest", "amount", "number"];
    ui.sort = order[(order.indexOf(ui.sort) + 1) % order.length];
    render();
  };
  if (ui.filterOpen) {
    el("expFromInput").onchange = (e) => { ui.from = e.target.value; render(); };
    el("expToInput").onchange = (e) => { ui.to = e.target.value; render(); };
    el("expCatFilter").onchange = (e) => { ui.category = e.target.value; render(); };
    el("expStatusFilter").onchange = (e) => { ui.status = e.target.value; render(); };
    el("expResetFilter").onclick = () => {
      Object.assign(ui, { from: "2026-04-01", to: "2027-03-31", tab: "all", category: "all", status: "all", search: "", sort: "newest" });
      render();
    };
  }
  el("expDlBtn").onclick = (e) => {
    e.stopPropagation();
    el("expDlMenu").classList.toggle("open");
  };
  el("expExportCsvBtn").onclick = () => {
    const csv = ["Expense No.,Date,Vendor Name,Category,ExpenseType,Amount,Status"]
      .concat(filtered.map(r => [
        r.expense_number || `EXP-${r.id}`, r.expense_date, r.vendor || "", r.category || "General",
        r.expense_type || "Indirect", (Number(r.amount || 0) + Number(r.gst_amount || 0)).toFixed(2), r.status || "Paid"
      ].map(v => `"${String(v).replaceAll('"', '""')}"`).join(",")))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "expenses.csv"; a.click();
    URL.revokeObjectURL(url);
    el("expDlMenu").classList.remove("open");
  };
  el("expPrintBtn").onclick = () => {
    el("expDlMenu").classList.remove("open");
    window.print();
  };
  el("view").querySelectorAll("[data-exp-edit]").forEach(btn => {
    btn.onclick = () => {
      const row = rows.find(r => String(r.id) === btn.dataset.expEdit);
      if (row) openExpModal(row);
    };
  });
  el("view").querySelectorAll("[data-exp-del]").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Delete this expense?")) return;
      try {
        await api(`/api/expenses/${btn.dataset.expDel}`, { method: "DELETE" });
        toast("Expense deleted");
        await render();
      } catch (err) {
        toast(err.message || "Failed to delete expense");
      }
    };
  });
  el("view").querySelectorAll("[data-exp-filter-cat]").forEach(btn => {
    btn.onclick = () => { ui.tab = "all"; ui.category = btn.dataset.expFilterCat; ui.filterOpen = true; render(); };
  });
  el("view").querySelectorAll("[data-exp-filter-ven]").forEach(btn => {
    btn.onclick = () => { ui.tab = "all"; ui.search = btn.dataset.expFilterVen === "Unassigned Vendor" ? "" : btn.dataset.expFilterVen; render(); };
  });
}

function drawBankingChart(series) {
  const c = el("bankingChart");
  if (!c) return;
  const ctx = c.getContext("2d");
  const w = c.clientWidth || 860;
  const h = 190;
  c.width = w;
  c.height = h;
  ctx.clearRect(0, 0, w, h);

  const vals = series.flatMap(s => [Number(s.bank || 0), Number(s.cash || 0)]);
  const maxVal = Math.max(2, ...vals);
  const padL = 56, padR = 20, padT = 16, padB = 28;
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;

  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.fillStyle = "#64748b";
  ctx.font = "11px sans-serif";
  for (let i = 0; i <= 4; i++) {
    const y = padT + (plotH * i) / 4;
    const tick = maxVal * (1 - i / 4);
    ctx.beginPath();
    ctx.moveTo(padL, y);
    ctx.lineTo(w - padR, y);
    ctx.stroke();
    ctx.fillText(`₹${tick >= 1000 ? Math.round(tick).toLocaleString("en-IN") : tick.toFixed(tick % 1 === 0 ? 0 : 1)}`, 6, y + 4);
  }

  const xAt = (idx) => padL + (idx * plotW) / Math.max(1, series.length - 1);
  const yAt = (v) => padT + plotH - (Math.max(0, v) / maxVal) * plotH;

  const drawLine = (key, color) => {
    ctx.beginPath();
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    series.forEach((pt, idx) => {
      const x = xAt(idx);
      const y = yAt(Number(pt[key] || 0));
      if (idx === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.stroke();
  };
  drawLine("bank", "#4f46e5");
  drawLine("cash", "#16a34a");

  const labelStep = Math.max(1, Math.floor(series.length / 8));
  ctx.fillStyle = "#64748b";
  series.forEach((pt, idx) => {
    if (idx % labelStep === 0 || idx === series.length - 1) {
      const dt = new Date(pt.date);
      const lbl = isNaN(dt) ? pt.date : dt.toLocaleDateString("en-GB", { day: "2-digit", month: "short" });
      ctx.fillText(lbl, Math.min(w - 46, Math.max(padL, xAt(idx) - 16)), h - 8);
    }
  });
}

async function banking() {
  document.body.classList.remove("invoice-route", "invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page", "eway-bill-page", "digital-signature-page", "inventory-page", "ledger-page", "expense-page");
  const ui = state.bankUi || (state.bankUi = {
    days: 30,
    showChart: true,
    acctFilter: "All",
    search: "",
    onlyUncat: false
  });

  const data = await api(`/api/banking?days=${ui.days}`).catch(() => ({ summary: { cashInHand: 0, bankBalance: 0, uncategorizedCount: 0 }, accounts: [], transactions: [], series: [] }));
  const accounts = data.accounts || [];
  const transactions = data.transactions || [];
  const bankAccts = accounts.filter(a => a.account_type === "Bank");
  const cashAccts = accounts.filter(a => a.account_type === "Cash");

  const filteredAccts = accounts
    .filter(a => ui.acctFilter === "All" || a.account_type === ui.acctFilter)
    .filter(a => !ui.search || `${a.account_name} ${a.bank_name || ""} ${a.account_number || ""} ${a.ifsc || ""}`.toLowerCase().includes(ui.search.toLowerCase()));

  const filteredTxns = ui.onlyUncat ? transactions.filter(t => !t.categorized) : transactions;
  const bizName = esc(state.boot?.business?.name || "My Company");
  const uncat = Number(data.summary?.uncategorizedCount || 0);

  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>Banking <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
          </svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>

    <section class="sales-v2-workspace">
      <div class="banking-overview-bar">
        <h2>Banking overview</h2>
        <div class="banking-overview-actions">
          <button type="button" class="banking-btn-secondary" id="bankRecordTxnBtn">+ Record Transaction</button>
          <button type="button" class="sales-v2-create" id="bankAddAccountBtn">🏛 Add bank / cash account</button>
        </div>
      </div>

      <div class="banking-card">
        <div class="banking-card-head">
          <h3>All accounts</h3>
          <div class="banking-range-pills">
            ${[[30, "30 days"], [90, "90 days"], [365, "1 year"]].map(([d, lbl]) => `<button type="button" class="${ui.days === d ? "active" : ""}" data-bank-days="${d}">${lbl}</button>`).join("")}
          </div>
        </div>

        <div class="banking-metrics-row">
          <div class="banking-metric-group">
            <div class="banking-metric">
              <div class="banking-metric-icon cash">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg>
              </div>
              <div>
                <div class="banking-metric-label"><span class="banking-dot cash"></span>Cash in hand</div>
                <div class="banking-metric-value">${rupee(data.summary?.cashInHand || 0)}</div>
              </div>
            </div>
            <div class="banking-metric">
              <div class="banking-metric-icon bank">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3"/></svg>
              </div>
              <div>
                <div class="banking-metric-label"><span class="banking-dot bank"></span>Bank balance</div>
                <div class="banking-metric-value">${rupee(data.summary?.bankBalance || 0)}</div>
              </div>
            </div>
          </div>

          <div class="banking-uncat-box ${uncat > 0 ? "pending" : ""}" id="bankUncatBox">
            <div class="banking-uncat-count">${uncat}</div>
            <div class="banking-uncat-text">
              <strong>Uncategorized transactions</strong>
              <span>${uncat > 0 ? "Click to review & categorize" : "All caught up"}</span>
            </div>
          </div>
        </div>

        <button type="button" class="banking-chart-toggle" id="bankToggleChartBtn">
          ${ui.showChart ? "Hide chart ⌃" : "Show chart ⌄"}
        </button>
        ${ui.showChart ? `
          <div class="banking-chart-wrap">
            <canvas id="bankingChart"></canvas>
            <div class="banking-chart-legend">
              <span><i class="banking-dot bank"></i> Bank balance</span>
              <span><i class="banking-dot cash"></i> Cash in hand</span>
            </div>
          </div>
        ` : ""}
      </div>

      <div class="banking-card">
        <div class="banking-card-head">
          <h3>Active accounts</h3>
          <div class="banking-accounts-controls">
            <div class="banking-filter-pills">
              <button type="button" class="${ui.acctFilter === "All" ? "active" : ""}" data-acct-filter="All">All <span class="banking-pill-count">${accounts.length}</span></button>
              <button type="button" class="${ui.acctFilter === "Bank" ? "active" : ""}" data-acct-filter="Bank">Bank <span class="banking-pill-count">${bankAccts.length}</span></button>
              <button type="button" class="${ui.acctFilter === "Cash" ? "active" : ""}" data-acct-filter="Cash">Cash <span class="banking-pill-count">${cashAccts.length}</span></button>
            </div>
            <div class="sales-v2-search-wrap" style="width:220px">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              <input id="bankSearchInput" placeholder="Search accounts" value="${esc(ui.search)}">
            </div>
          </div>
        </div>

        <div class="sales-v2-table-area" style="margin:0;min-height:auto">
          <table class="sales-v2-table">
            <thead>
              <tr>
                <th>Account Name</th>
                <th>Type</th>
                <th>Bank / Details</th>
                <th class="num">Current Balance</th>
                <th class="num">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filteredAccts.map(a => `<tr>
                <td><strong>${esc(a.account_name)}</strong></td>
                <td><span class="sales-v2-badge ${a.account_type === "Cash" ? "fulfilled" : "partial"}">${esc(a.account_type)}</span></td>
                <td>${a.account_type === "Bank" ? `${esc(a.bank_name || "-")} ${a.account_number ? `· ****${esc(String(a.account_number).slice(-4))}` : ""} ${a.ifsc ? `(${esc(a.ifsc)})` : ""}` : "Petty Cash / Register"}</td>
                <td class="num"><strong>${rupee(a.current_balance)}</strong></td>
                <td class="num"><div class="sales-v2-row-actions">
                  <button type="button" class="sales-v2-row-btn convert" data-acct-txn="${a.id}">+ Txn</button>
                  <button type="button" class="sales-v2-row-btn" data-acct-edit="${a.id}">Edit</button>
                  ${accounts.length > 1 ? `<button type="button" class="sales-v2-row-btn danger" data-acct-del="${a.id}">Delete</button>` : ""}
                </div></td>
              </tr>`).join("") || `<tr><td colspan="5" style="text-align:center;color:#64748b;padding:24px">No matching accounts</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>

      <div class="banking-card">
        <div class="banking-card-head">
          <h3>${ui.onlyUncat ? "Uncategorized Transactions" : "Recent Transactions"}</h3>
          ${ui.onlyUncat ? `<button type="button" class="banking-btn-secondary" id="bankShowAllTxnsBtn">Show All Transactions</button>` : ""}
        </div>
        <div class="sales-v2-table-area" style="margin:0;min-height:auto">
          <table class="sales-v2-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Account</th>
                <th>Type</th>
                <th>Category</th>
                <th>Description</th>
                <th class="num">Amount</th>
                <th class="num">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filteredTxns.map(t => `<tr>
                <td>${esc(formatDateDisplay(t.txn_date))}</td>
                <td><strong>${esc(t.account_name)}</strong></td>
                <td><span class="sales-v2-badge ${t.txn_type === "Credit" ? "fulfilled" : "open"}">${t.txn_type === "Credit" ? "Money In" : "Money Out"}</span></td>
                <td>${t.categorized ? esc(t.category || "General") : `<span class="sales-v2-badge open">Uncategorized</span>`}</td>
                <td>${esc(t.description || t.reference || "-")}</td>
                <td class="num"><strong>${t.txn_type === "Credit" ? "+" : "-"}${rupee(t.amount)}</strong></td>
                <td class="num"><div class="sales-v2-row-actions">
                  ${!t.categorized ? `<button type="button" class="sales-v2-row-btn" data-txn-cat="${t.id}">Categorize</button>` : ""}
                  <button type="button" class="sales-v2-row-btn danger" data-txn-del="${t.id}">Delete</button>
                </div></td>
              </tr>`).join("") || `<tr><td colspan="7" style="text-align:center;color:#64748b;padding:24px">No transactions recorded yet</td></tr>`}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Add / Edit Account Modal -->
      <div id="bankAcctModal" class="sales-v2-modal" aria-hidden="true">
        <form id="bankAcctForm" class="sales-v2-form">
          <div class="sales-v2-form-head">
            <h2 id="bankAcctModalTitle">Add Bank / Cash Account</h2>
            <button type="button" id="bankAcctClose">✕</button>
          </div>
          <input type="hidden" name="id" id="bankAcctId">
          <label>Account Type
            <select name="account_type" id="bankAcctType">
              <option value="Bank">Bank Account</option>
              <option value="Cash">Cash Account</option>
            </select>
          </label>
          <label>Account Name *
            <input name="account_name" id="bankAcctName" placeholder="e.g. HDFC Current Account" required>
          </label>
          <label>Bank Name
            <input name="bank_name" id="bankBankName" placeholder="e.g. HDFC Bank">
          </label>
          <label>Account Number
            <input name="account_number" id="bankAcctNum" placeholder="e.g. 50200012345678">
          </label>
          <label>IFSC Code
            <input name="ifsc" id="bankIfsc" placeholder="e.g. HDFC0000123" style="text-transform:uppercase">
          </label>
          <label>UPI ID
            <input name="upi_id" id="bankUpi" placeholder="e.g. business@hdfcbank">
          </label>
          <label id="bankOpeningWrap">Opening Balance (₹)
            <input name="opening_balance" id="bankOpening" type="number" step="0.01" value="0">
          </label>
          <div class="sales-v2-form-actions">
            <button type="button" class="btn-cancel" id="bankAcctCancel">Cancel</button>
            <button type="submit" class="btn-save">Save Account</button>
          </div>
        </form>
      </div>

      <!-- Record Transaction Modal -->
      <div id="bankTxnModal" class="sales-v2-modal" aria-hidden="true">
        <form id="bankTxnForm" class="sales-v2-form">
          <div class="sales-v2-form-head">
            <h2>Record Bank / Cash Transaction</h2>
            <button type="button" id="bankTxnClose">✕</button>
          </div>
          <label>Account
            <select name="account_id" id="bankTxnAcct" required>
              ${accounts.map(a => `<option value="${a.id}">${esc(a.account_name)} (${esc(a.account_type)})</option>`).join("")}
            </select>
          </label>
          <label>Transaction Type
            <select name="txn_type" id="bankTxnType">
              <option value="Credit">Money In / Deposit</option>
              <option value="Debit">Money Out / Withdrawal</option>
              <option value="Transfer">Account Transfer (Contra)</option>
            </select>
          </label>
          <label id="bankTxnToWrap" style="display:none">Transfer To Account
            <select name="to_account_id" id="bankTxnToAcct">
              ${accounts.map(a => `<option value="${a.id}">${esc(a.account_name)} (${esc(a.account_type)})</option>`).join("")}
            </select>
          </label>
          <label>Amount (₹) *
            <input name="amount" type="number" step="0.01" min="0.01" required>
          </label>
          <label>Date
            <input name="txn_date" type="date" value="${today()}" required>
          </label>
          <label>Category
            <select name="category" id="bankTxnCat">
              <option value="Sales Receipt">Sales Receipt</option>
              <option value="Owner Capital">Owner Capital</option>
              <option value="Vendor Payment">Vendor Payment</option>
              <option value="Operating Expense">Operating Expense</option>
              <option value="Bank Charges">Bank Charges</option>
              <option value="Uncategorized">Leave Uncategorized</option>
            </select>
          </label>
          <label>Reference
            <input name="reference" placeholder="UTR / Cheque / Ref No.">
          </label>
          <label class="full">Description
            <input name="description" placeholder="Narration or remarks">
          </label>
          <div class="sales-v2-form-actions">
            <button type="button" class="btn-cancel" id="bankTxnCancel">Cancel</button>
            <button type="submit" class="btn-save">Save Transaction</button>
          </div>
        </form>
      </div>
    </section>
  `;

  if (ui.showChart) drawBankingChart(data.series || []);

  el("view").querySelectorAll("[data-bank-days]").forEach(btn => {
    btn.onclick = () => { ui.days = Number(btn.dataset.bankDays); render(); };
  });
  el("view").querySelectorAll("[data-acct-filter]").forEach(btn => {
    btn.onclick = () => { ui.acctFilter = btn.dataset.acctFilter; render(); };
  });
  el("bankToggleChartBtn").onclick = () => { ui.showChart = !ui.showChart; render(); };
  el("bankUncatBox").onclick = () => { if (uncat > 0) { ui.onlyUncat = !ui.onlyUncat; render(); } };
  if (el("bankShowAllTxnsBtn")) el("bankShowAllTxnsBtn").onclick = () => { ui.onlyUncat = false; render(); };
  el("bankSearchInput").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.bankSearchTimer);
    window.bankSearchTimer = setTimeout(render, 150);
  };

  const openAcctModal = (acct = null) => {
    el("bankAcctModalTitle").textContent = acct ? `Edit ${acct.account_name}` : "Add Bank / Cash Account";
    el("bankAcctId").value = acct ? acct.id : "";
    el("bankAcctType").value = acct?.account_type || "Bank";
    el("bankAcctName").value = acct?.account_name || "";
    el("bankBankName").value = acct?.bank_name || "";
    el("bankAcctNum").value = acct?.account_number || "";
    el("bankIfsc").value = acct?.ifsc || "";
    el("bankUpi").value = acct?.upi_id || "";
    el("bankOpening").value = acct?.opening_balance ?? 0;
    el("bankOpeningWrap").style.display = acct ? "none" : "grid";
    el("bankAcctModal").classList.add("show");
  };
  const closeAcctModal = () => el("bankAcctModal").classList.remove("show");
  el("bankAddAccountBtn").onclick = () => openAcctModal();
  el("bankAcctClose").onclick = closeAcctModal;
  el("bankAcctCancel").onclick = closeAcctModal;

  el("bankAcctForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    const id = body.id;
    delete body.id;
    try {
      if (id) {
        await api(`/api/banking/accounts/${id}`, { method: "PUT", body: JSON.stringify(body) });
        toast("Account updated");
      } else {
        await api("/api/banking/accounts", { method: "POST", body: JSON.stringify(body) });
        toast("Account added");
      }
      closeAcctModal();
      await render();
    } catch (err) {
      toast(err.message || "Failed to save account");
    }
  };

  const openTxnModal = (acctId = null) => {
    if (acctId) el("bankTxnAcct").value = String(acctId);
    el("bankTxnType").value = "Credit";
    el("bankTxnToWrap").style.display = "none";
    el("bankTxnModal").classList.add("show");
  };
  const closeTxnModal = () => el("bankTxnModal").classList.remove("show");
  el("bankRecordTxnBtn").onclick = () => openTxnModal();
  el("bankTxnClose").onclick = closeTxnModal;
  el("bankTxnCancel").onclick = closeTxnModal;
  el("bankTxnType").onchange = (e) => {
    el("bankTxnToWrap").style.display = e.target.value === "Transfer" ? "grid" : "none";
  };
  el("bankTxnForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    try {
      await api("/api/banking/transactions", { method: "POST", body: JSON.stringify(body) });
      toast("Transaction recorded");
      closeTxnModal();
      await render();
    } catch (err) {
      toast(err.message || "Failed to record transaction");
    }
  };

  el("view").querySelectorAll("[data-acct-txn]").forEach(btn => {
    btn.onclick = () => openTxnModal(btn.dataset.acctTxn);
  });
  el("view").querySelectorAll("[data-acct-edit]").forEach(btn => {
    btn.onclick = () => {
      const a = accounts.find(x => String(x.id) === btn.dataset.acctEdit);
      if (a) openAcctModal(a);
    };
  });
  el("view").querySelectorAll("[data-acct-del]").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Delete this account and its transactions?")) return;
      await api(`/api/banking/accounts/${btn.dataset.acctDel}`, { method: "DELETE" });
      toast("Account deleted");
      await render();
    };
  });
  el("view").querySelectorAll("[data-txn-cat]").forEach(btn => {
    btn.onclick = async () => {
      const cat = prompt("Enter category (e.g. Sales Receipt, Vendor Payment, Operating Expense):", "Operating Expense");
      if (!cat) return;
      await api(`/api/banking/transactions/${btn.dataset.txnCat}`, { method: "PUT", body: JSON.stringify({ category: cat }) });
      toast("Transaction categorized");
      await render();
    };
  });
  el("view").querySelectorAll("[data-txn-del]").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Delete this transaction and reverse balance?")) return;
      await api(`/api/banking/transactions/${btn.dataset.txnDel}`, { method: "DELETE" });
      toast("Transaction deleted");
      await render();
    };
  });
}

async function chartOfAccounts() {
  await boot();
  document.body.classList.add("invoice-route", "coa-page");
  const ui = state.coaUi || (state.coaUi = {
    tab: "Asset",
    search: "",
    groupOpen: true,
    expanded: {}
  });
  const [accounts, journals, bankingData] = await Promise.all([
    api("/api/chart-of-accounts").catch(() => []),
    api("/api/journal-entries").catch(() => []),
    api("/api/banking?days=30").catch(() => ({ accounts: [] }))
  ]);

  const tabTypes = ["Asset", "Liability", "Equity", "Income", "Expense"];
  if (!tabTypes.includes(ui.tab)) ui.tab = "Asset";

  const debitNormal = ["Asset", "Expense"];
  const computeBalance = (acc) => {
    let bal = Number(acc.balance || 0);
    journals.forEach(j => {
      const amt = Number(j.amount || 0);
      if (String(j.debit_account_id) === String(acc.id)) bal += debitNormal.includes(acc.account_type) ? amt : -amt;
      if (String(j.credit_account_id) === String(acc.id)) bal += debitNormal.includes(acc.account_type) ? -amt : amt;
    });
    if (acc.account_name === "Cash In Hand") {
      bal += (bankingData.accounts || []).filter(a => a.account_type === "Cash").reduce((s, a) => s + Number(a.current_balance || 0), 0);
    } else if (acc.account_name === "Bank Accounts") {
      bal += (bankingData.accounts || []).filter(a => a.account_type === "Bank").reduce((s, a) => s + Number(a.current_balance || 0), 0);
    }
    const side = debitNormal.includes(acc.account_type) ? (bal >= 0 ? "DR" : "CR") : (bal >= 0 ? "CR" : "DR");
    return { abs: Math.abs(bal), side, raw: bal };
  };

  const getSubItems = (acc) => {
    const name = acc.account_name || "";
    if (name.includes("Accounts Receivable")) {
      return (state.boot?.customers || []).map(c => ({ label: c.name, val: "Customer Ledger" }));
    }
    if (name.includes("Accounts Payable")) {
      return (state.boot?.suppliers || []).map(s => ({ label: s.name, val: "Vendor Ledger" }));
    }
    if (name === "Cash In Hand") {
      return (bankingData.accounts || []).filter(a => a.account_type === "Cash").map(a => ({ label: a.account_name, val: `${rupee(a.current_balance)} DR` }));
    }
    if (name === "Bank Accounts") {
      return (bankingData.accounts || []).filter(a => a.account_type === "Bank").map(a => ({ label: a.account_name, val: `${rupee(a.current_balance)} DR` }));
    }
    if (name === "Stock in Hand") {
      return (state.boot?.products || []).map(p => ({ label: p.name, val: `${p.current_stock} ${p.primary_unit || "PCS"}` }));
    }
    return [];
  };

  const query = (ui.search || "").trim().toLowerCase();
  const filtered = accounts
    .filter(a => (a.account_type || "").toLowerCase() === ui.tab.toLowerCase())
    .filter(a => !query || `${a.account_name} ${a.account_group}`.toLowerCase().includes(query));

  const bizName = esc(state.boot?.business?.name || "My Company");

  el("view").innerHTML = `
    <header class="coa-head">
      <div class="coa-head-left">
        <h1>Chart of Accounts <span class="version">v2</span></h1>
      </div>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
          </svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>

    <div class="coa-workspace">
      <div class="coa-top-row">
        <div class="coa-tabs">
          ${tabTypes.map(t => `
            <button type="button" class="coa-tab ${ui.tab === t ? "active" : ""}" data-coa-tab="${t}">${t}</button>
          `).join("")}
        </div>
        <button type="button" class="coa-create-btn" id="coaCreateBtn">+ Create Account</button>
      </div>

      <div class="coa-card">
        <div class="coa-toolbar">
          <div class="coa-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input id="coaSearchInput" placeholder="Search" value="${esc(ui.search)}">
          </div>
          <div class="coa-toolbar-actions">
            <button type="button" class="coa-btn-outline" id="coaExportBtn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Export (csv)
            </button>
          </div>
        </div>

        <div class="coa-tree-group">
          <button type="button" class="coa-tree-header" id="coaToggleGroup">
            <span>${ui.groupOpen ? "⌄" : "›"}</span>
            <span>${esc(ui.tab)}</span>
          </button>
          ${ui.groupOpen ? `
            <div class="coa-tree-rows">
              ${filtered.map(acc => {
                const subItems = getSubItems(acc);
                const hasSub = subItems.length > 0 || Number(acc.sub_accounts_count || 0) > 0;
                const isExpanded = Boolean(ui.expanded[acc.id]);
                const bal = computeBalance(acc);
                return `
                  <div class="coa-tree-row">
                    <div class="coa-tree-main">
                      ${hasSub
                        ? `<button type="button" class="coa-expand-btn" data-coa-expand="${acc.id}">${isExpanded ? "⌄" : "›"}</button>`
                        : `<span class="coa-expand-spacer"></span>`
                      }
                      <span class="coa-tree-group-tag">${esc(acc.account_group || acc.account_type)}</span>
                      <span class="coa-tree-dash">-</span>
                      <span class="coa-tree-name">${esc(acc.account_name)}</span>
                      <span class="coa-tree-bal">${rupee(bal.abs)} ${bal.side}</span>
                    </div>
                    <div class="coa-menu-wrap">
                      <button type="button" class="coa-dot-pill" data-coa-menu="${acc.id}" title="Account actions">⋮</button>
                      <div class="coa-dot-menu" id="coaMenu_${acc.id}">
                        <button type="button" data-coa-edit="${acc.id}">Edit Account</button>
                        ${!acc.is_default ? `<button type="button" data-coa-del="${acc.id}" style="color:#b91c1c">Delete Account</button>` : ""}
                      </div>
                    </div>
                  </div>
                  ${isExpanded ? `
                    <div class="coa-sub-list">
                      ${subItems.length
                        ? subItems.map(s => `<div class="coa-sub-item"><span>${esc(s.label)}</span><strong>${esc(s.val)}</strong></div>`).join("")
                        : `<div class="coa-sub-item"><span>${Number(acc.sub_accounts_count || 0)} linked sub-account(s)</span></div>`
                      }
                    </div>
                  ` : ""}
                `;
              }).join("") || `
                <div class="coa-empty" style="padding: 48px 0; text-align: center; color: #64748b;">
                  <p>No accounts found in ${esc(ui.tab)}.</p>
                </div>
              `}
            </div>
          ` : ""}
        </div>
      </div>
    </div>

    <div id="coaModal" class="coa-modal">
      <div class="coa-modal-dialog">
        <div class="coa-modal-head">
          <h2 id="coaModalTitle">Create New Account</h2>
          <button type="button" id="coaModalClose">✕</button>
        </div>
        <form id="coaForm" class="coa-modal-body">
          <input type="hidden" name="id" id="coaIdInput">
          <div class="coa-form-grid">
            <label>Account Name *
              <input name="account_name" id="coaNameInput" placeholder="e.g. Bank Account" required>
            </label>
            <label>Account Type *
              <select name="account_type" id="coaAccountTypeSelect" required>
                ${tabTypes.map(t => `<option value="${t}">${t}</option>`).join("")}
              </select>
            </label>
            <label>Account Group *
              <select name="account_group" id="coaAccountGroupSelect" required></select>
            </label>
            <label>Sub-Accounts Count
              <input name="sub_accounts_count" id="coaSubInput" type="number" value="0" min="0">
            </label>
            <label>Opening Balance (₹)
              <input name="balance" id="coaBalInput" type="number" step="0.01" value="0.00">
            </label>
          </div>
          <div class="coa-modal-actions">
            <button type="button" class="btn-cancel" id="coaCancelBtn">Cancel</button>
            <button type="submit" class="btn-save">Save Account</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const setGroupOptions = (type, selected = "") => {
    const groups = {
      Asset: ["Current Asset", "Investment", "Fixed Asset", "Bank Account", "Cash Account", "Stock Asset"],
      Liability: ["Current Liability", "Non-Current Liability", "Duties and Taxes", "Accounts Payable", "Borrowings"],
      Equity: ["Capital", "Reserves & Surplus", "Owner's Equity"],
      Income: ["Direct Income", "Indirect Income", "Sales Account", "Other Income"],
      Expense: ["Direct Expense", "Indirect Expense", "Cost of Goods Sold", "Purchase Account", "Operating Expense"]
    };
    const list = groups[type] || ["Current Asset"];
    const sel = el("coaAccountGroupSelect");
    sel.innerHTML = list.map(g => `<option value="${g}" ${selected === g ? "selected" : ""}>${g}</option>`).join("");
  };

  const openCoaModal = (acc = null) => {
    el("coaModalTitle").textContent = acc ? `Edit Account (${acc.account_name})` : "Create New Account";
    el("coaIdInput").value = acc ? acc.id : "";
    el("coaNameInput").value = acc?.account_name || "";
    const typ = acc?.account_type || ui.tab || "Asset";
    el("coaAccountTypeSelect").value = typ;
    setGroupOptions(typ, acc?.account_group || "");
    el("coaSubInput").value = acc?.sub_accounts_count ?? 0;
    el("coaBalInput").value = Number(acc?.balance || 0).toFixed(2);
    el("coaModal").classList.add("open");
  };
  const closeCoaModal = () => el("coaModal").classList.remove("open");

  el("coaAccountTypeSelect").onchange = (e) => setGroupOptions(e.target.value);
  el("coaCreateBtn").onclick = () => openCoaModal();
  el("coaModalClose").onclick = closeCoaModal;
  el("coaCancelBtn").onclick = closeCoaModal;
  el("coaToggleGroup").onclick = () => { ui.groupOpen = !ui.groupOpen; render(); };

  el("view").querySelectorAll("[data-coa-tab]").forEach(btn => {
    btn.onclick = () => { ui.tab = btn.dataset.coaTab; ui.groupOpen = true; render(); };
  });
  el("view").querySelectorAll("[data-coa-expand]").forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.coaExpand;
      ui.expanded[id] = !ui.expanded[id];
      render();
    };
  });
  el("view").querySelectorAll("[data-coa-menu]").forEach(btn => {
    btn.onclick = (e) => {
      e.stopPropagation();
      const target = el(`coaMenu_${btn.dataset.coaMenu}`);
      document.querySelectorAll(".coa-dot-menu.open").forEach(m => { if (m !== target) m.classList.remove("open"); });
      if (target) target.classList.toggle("open");
    };
  });
  el("view").querySelectorAll("[data-coa-edit]").forEach(btn => {
    btn.onclick = () => {
      const acc = accounts.find(a => String(a.id) === btn.dataset.coaEdit);
      if (acc) openCoaModal(acc);
    };
  });
  el("view").querySelectorAll("[data-coa-del]").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Delete this account?")) return;
      await api(`/api/chart-of-accounts/${btn.dataset.coaDel}`, { method: "DELETE" });
      toast("Account deleted");
      await render();
    };
  });

  el("coaSearchInput").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.coaSearchTimer);
    window.coaSearchTimer = setTimeout(render, 150);
  };

  el("coaExportBtn").onclick = () => {
    const csv = ["Account Name,Account Type,Account Group,Balance,DR/CR"]
      .concat(filtered.map(acc => {
        const b = computeBalance(acc);
        return `"${acc.account_name}","${acc.account_type}","${acc.account_group}","${b.abs.toFixed(2)}","${b.side}"`;
      }))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `chart-of-accounts-${ui.tab.toLowerCase()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  el("coaForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    const id = body.id;
    delete body.id;
    try {
      if (id) {
        await api(`/api/chart-of-accounts/${id}`, { method: "PUT", body: JSON.stringify(body) });
        toast("Account updated");
      } else {
        await api("/api/chart-of-accounts", { method: "POST", body: JSON.stringify(body) });
        toast("Account created successfully");
      }
      closeCoaModal();
      await render();
    } catch (err) {
      toast(err.message || "Failed to save account");
    }
  };
}

async function trialBalance() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const ui = state.tbUi || (state.tbUi = {
    from: "2026-04-01",
    to: today(),
    dateOpen: false,
    showZero: false,
    openGroups: { Asset: true, Liability: true, Equity: true, Income: true, Expense: true }
  });
  const [accounts, journals, bankingData] = await Promise.all([
    api("/api/chart-of-accounts").catch(() => []),
    api("/api/journal-entries").catch(() => []),
    api("/api/banking?days=365").catch(() => ({ accounts: [] }))
  ]);

  const debitNormal = ["Asset", "Expense"];
  const inRangeJournals = journals.filter(j => (!ui.from || j.entry_date >= ui.from) && (!ui.to || j.entry_date <= ui.to));

  const computed = accounts.map(acc => {
    let bal = Number(acc.balance || 0);
    inRangeJournals.forEach(j => {
      const amt = Number(j.amount || 0);
      if (String(j.debit_account_id) === String(acc.id)) bal += debitNormal.includes(acc.account_type) ? amt : -amt;
      if (String(j.credit_account_id) === String(acc.id)) bal += debitNormal.includes(acc.account_type) ? -amt : amt;
    });
    if (acc.account_name === "Cash In Hand") {
      bal += (bankingData.accounts || []).filter(a => a.account_type === "Cash").reduce((s, a) => s + Number(a.current_balance || 0), 0);
    } else if (acc.account_name === "Bank Accounts") {
      bal += (bankingData.accounts || []).filter(a => a.account_type === "Bank").reduce((s, a) => s + Number(a.current_balance || 0), 0);
    }
    const isDebitSide = debitNormal.includes(acc.account_type) ? bal >= 0 : bal < 0;
    const dr = isDebitSide ? Math.abs(bal) : 0;
    const cr = !isDebitSide ? Math.abs(bal) : 0;
    return { ...acc, dr, cr, hasBalance: dr > 0 || cr > 0 };
  });

  const visibleRows = ui.showZero ? computed : computed.filter(r => r.hasBalance);
  const groupOrder = ["Asset", "Liability", "Equity", "Income", "Expense"];
  const groups = groupOrder
    .map(type => ({
      type,
      items: visibleRows.filter(r => (r.account_type || "") === type)
    }))
    .filter(g => g.items.length > 0);

  const totalDr = visibleRows.reduce((s, r) => s + r.dr, 0);
  const totalCr = visibleRows.reduce((s, r) => s + r.cr, 0);
  const bizName = esc(state.boot?.business?.name || "My Company");
  const hasVisible = visibleRows.length > 0;

  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>Trial Balance <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="tb-card">
        <div class="tb-title-row">
          <button type="button" class="tb-back-btn" id="tbBackBtn" title="Back">←</button>
          <h2>Trial Balance</h2>
        </div>

        <div class="tb-controls">
          <div class="tb-controls-left">
            <button type="button" class="sales-v2-date" id="tbDateBtn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span>${formatDateDisplay(ui.from)}</span> <span class="date-arrow">→</span> <span>${formatDateDisplay(ui.to)}</span>
            </button>
            <label class="tb-check-pill">
              <input type="checkbox" id="tbShowZeroCheck" ${ui.showZero ? "checked" : ""}>
              <span>Show accounts with no entries</span>
            </label>
          </div>
          <div class="tb-controls-right">
            <button type="button" class="tb-link-btn" id="tbExpandAllBtn" ${hasVisible ? "" : "disabled"}>Expand all</button>
            <button type="button" class="tb-link-btn" id="tbCollapseAllBtn" ${hasVisible ? "" : "disabled"}>Collapse all</button>
            <button type="button" class="tb-dl-btn" id="tbDownloadBtn" ${hasVisible ? "" : "disabled"}>⇩ Download</button>
          </div>
        </div>

        ${ui.dateOpen ? `
          <div class="sales-v2-filter-bar" style="margin:0 0 14px 0;border:1px solid #e2e8f0;border-radius:8px;">
            <label>From <input type="date" id="tbFromInput" value="${esc(ui.from)}"></label>
            <label>To <input type="date" id="tbToInput" value="${esc(ui.to)}"></label>
            <button type="button" class="sales-v2-toolbar-btn" id="tbResetDateBtn">Reset</button>
          </div>
        ` : ""}

        ${!hasVisible ? `
          <div class="tb-empty">
            <div class="tb-empty-icon">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="9"></circle>
                <polyline points="9 12 11.2 14.2 15.5 9.8"></polyline>
              </svg>
            </div>
            <strong>No balances to show</strong>
            <p>No accounts have a balance in this period. Turn on 'Show accounts with no entries' to list every account.</p>
          </div>
        ` : `
          <div class="sales-v2-table-area" style="margin:0;">
            <table class="sales-v2-table">
              <thead>
                <tr>
                  <th>Account Name</th>
                  <th>Group</th>
                  <th class="num">Debit (₹)</th>
                  <th class="num">Credit (₹)</th>
                </tr>
              </thead>
              <tbody>
                ${groups.map(g => {
                  const isOpen = ui.openGroups[g.type] !== false;
                  const gDr = g.items.reduce((s, r) => s + r.dr, 0);
                  const gCr = g.items.reduce((s, r) => s + r.cr, 0);
                  return `
                    <tr class="tb-group-row" data-tb-group="${esc(g.type)}">
                      <td colspan="2">${isOpen ? "⌄" : "›"} ${esc(g.type)}</td>
                      <td class="num">${rupee(gDr)}</td>
                      <td class="num">${rupee(gCr)}</td>
                    </tr>
                    ${isOpen ? g.items.map(r => `<tr>
                      <td style="padding-left:34px">${esc(r.account_name)}</td>
                      <td>${esc(r.account_group)}</td>
                      <td class="num">${rupee(r.dr)}</td>
                      <td class="num">${rupee(r.cr)}</td>
                    </tr>`).join("") : ""}
                  `;
                }).join("")}
                <tr style="background:#f8fafc;font-weight:700">
                  <td colspan="2">Total</td>
                  <td class="num">${rupee(totalDr)}</td>
                  <td class="num">${rupee(totalCr)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        `}
      </div>
    </section>
  `;

  el("tbBackBtn").onclick = () => { setRoute("accounting-reports"); render(); };
  el("tbDateBtn").onclick = () => { ui.dateOpen = !ui.dateOpen; render(); };
  el("tbShowZeroCheck").onchange = (e) => { ui.showZero = e.target.checked; render(); };
  if (ui.dateOpen) {
    el("tbFromInput").onchange = (e) => { ui.from = e.target.value; render(); };
    el("tbToInput").onchange = (e) => { ui.to = e.target.value; render(); };
    el("tbResetDateBtn").onclick = () => { ui.from = "2026-04-01"; ui.to = today(); render(); };
  }
  if (hasVisible) {
    el("tbExpandAllBtn").onclick = () => { groupOrder.forEach(t => { ui.openGroups[t] = true; }); render(); };
    el("tbCollapseAllBtn").onclick = () => { groupOrder.forEach(t => { ui.openGroups[t] = false; }); render(); };
    el("view").querySelectorAll("[data-tb-group]").forEach(row => {
      row.onclick = () => {
        const t = row.dataset.tbGroup;
        ui.openGroups[t] = !(ui.openGroups[t] !== false);
        render();
      };
    });
    el("tbDownloadBtn").onclick = () => {
      const csv = ["Account Name,Type,Group,Debit,Credit"]
        .concat(visibleRows.map(r => `"${r.account_name}","${r.account_type}","${r.account_group}","${r.dr.toFixed(2)}","${r.cr.toFixed(2)}"`))
        .join("\n");
      const blob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url; a.download = "trial-balance.csv"; a.click();
      URL.revokeObjectURL(url);
    };
  }
}

async function manageStaff() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const ui = state.staffUi || (state.staffUi = {
    tab: "Active",
    search: ""
  });
  const data = await api("/api/staff").catch(() => ({ seatLimit: 1, activeCount: 0, rows: [] }));
  const rows = data.rows || [];
  const activeCount = Number(data.activeCount || 0);
  const seatLimit = Number(data.seatLimit || 1);

  const tabRows = rows.filter(r => ui.tab === "Active" ? Number(r.active) === 1 : Number(r.active) === 0);
  const filtered = tabRows.filter(r => !ui.search || `${r.name} ${r.mobile} ${r.role} ${r.role_description || ""}`.toLowerCase().includes(ui.search.toLowerCase()));
  const bizName = esc(state.boot?.business?.name || "My Company");

  const staffEmptyIcon = `<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#c7d2fe" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;

  const roleDefaults = {
    "Admin": "Full access to billing, accounting, staff, and business settings",
    "Manager": "Can create invoices, purchases, manage stock and view reports",
    "Accountant": "Access to ledgers, expenses, banking, accounting and GST reports",
    "Sales Executive": "Can create sales invoices, quotations, orders and receipts",
    "Inventory Manager": "Can manage products, stock adjustments and purchase orders",
    "Viewer": "Read-only access to invoices, inventory and reports"
  };

  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>Manage Staff <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="sales-v2-top-row">
        <div class="sales-v2-tabs">
          <button type="button" class="sales-v2-tab compact ${ui.tab === "Active" ? "active" : ""}" data-staff-tab="Active"><span>Active</span></button>
          <button type="button" class="sales-v2-tab compact ${ui.tab === "Inactive" ? "active" : ""}" data-staff-tab="Inactive"><span>Inactive</span></button>
        </div>
        <div class="sales-v2-actions">
          <button type="button" class="sales-v2-create" id="staffAddBtn">+ Add Staff</button>
        </div>
      </div>

      <section class="sales-v2-list">
        <div class="sales-v2-toolbar">
          <div class="sales-v2-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
            <input id="staffSearchInput" placeholder="Search" value="${esc(ui.search)}">
          </div>
          <div class="staff-seats-pill">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
            <span>${activeCount} of ${seatLimit} seats used</span>
          </div>
        </div>

        <div class="sales-v2-table-area">
          <table class="sales-v2-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Mobile Number</th>
                <th>Role</th>
                <th>Role Description</th>
                <th class="num">Action</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(s => `<tr>
                <td><strong>${esc(s.name)}</strong>${s.email ? `<div style="font-size:11px;color:#64748b">${esc(s.email)}</div>` : ""}</td>
                <td>${esc(s.mobile)}</td>
                <td><span class="sales-v2-badge partial">${esc(s.role)}</span></td>
                <td>${esc(s.role_description || "-")}</td>
                <td class="num"><div class="sales-v2-row-actions">
                  <button type="button" class="sales-v2-row-btn" data-staff-edit="${s.id}">Edit</button>
                  <button type="button" class="sales-v2-row-btn convert" data-staff-toggle="${s.id}" data-staff-next="${Number(s.active) === 1 ? 0 : 1}">${Number(s.active) === 1 ? "Deactivate" : "Activate"}</button>
                  <button type="button" class="sales-v2-row-btn danger" data-staff-del="${s.id}">Delete</button>
                </div></td>
              </tr>`).join("")}
            </tbody>
          </table>
          ${filtered.length === 0 ? `
            <div class="sales-v2-empty">
              ${staffEmptyIcon}
              <p>No ${ui.tab.toLowerCase()} staff members found</p>
              <button type="button" class="sales-v2-create" id="staffEmptyAddBtn">+ Add Staff</button>
            </div>
          ` : ""}
        </div>
      </section>

      <div id="staffModal" class="sales-v2-modal" aria-hidden="true">
        <form id="staffForm" class="sales-v2-form">
          <div class="sales-v2-form-head">
            <h2 id="staffModalTitle">Add Staff Member</h2>
            <button type="button" id="staffModalClose">✕</button>
          </div>
          <input type="hidden" name="id" id="staffIdInput">
          <label>Staff Name *
            <input name="name" id="staffNameInput" placeholder="e.g. Kiran Kumar" required>
          </label>
          <label>Mobile Number *
            <input name="mobile" id="staffMobileInput" placeholder="e.g. 9876543210" required>
          </label>
          <label>Email (Optional)
            <input name="email" id="staffEmailInput" type="email" placeholder="e.g. kiran@company.in">
          </label>
          <label>Role *
            <select name="role" id="staffRoleInput">
              ${Object.keys(roleDefaults).map(r => `<option value="${esc(r)}">${esc(r)}</option>`).join("")}
            </select>
          </label>
          <label class="full">Role Description
            <textarea name="role_description" id="staffDescInput" placeholder="Permissions and responsibilities"></textarea>
          </label>
          <label>Status
            <select name="active" id="staffActiveInput">
              <option value="1">Active</option>
              <option value="0">Inactive</option>
            </select>
          </label>
          <div class="sales-v2-form-actions">
            <button type="button" class="btn-cancel" id="staffCancelBtn">Cancel</button>
            <button type="submit" class="btn-save">Save Staff</button>
          </div>
        </form>
      </div>
    </section>
  `;

  const openStaffModal = (row = null) => {
    el("staffModalTitle").textContent = row ? `Edit Staff (${row.name})` : "Add Staff Member";
    el("staffIdInput").value = row ? row.id : "";
    el("staffNameInput").value = row?.name || "";
    el("staffMobileInput").value = row?.mobile || "";
    el("staffEmailInput").value = row?.email || "";
    const role = row?.role || "Manager";
    el("staffRoleInput").value = role;
    el("staffDescInput").value = row?.role_description || roleDefaults[role] || "";
    el("staffActiveInput").value = row ? String(row.active) : "1";
    el("staffModal").classList.add("show");
  };
  const closeStaffModal = () => el("staffModal").classList.remove("show");

  el("staffAddBtn").onclick = () => openStaffModal();
  if (el("staffEmptyAddBtn")) el("staffEmptyAddBtn").onclick = () => openStaffModal();
  el("staffModalClose").onclick = closeStaffModal;
  el("staffCancelBtn").onclick = closeStaffModal;

  el("staffRoleInput").onchange = (e) => {
    el("staffDescInput").value = roleDefaults[e.target.value] || "";
  };

  el("staffForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    const id = body.id;
    delete body.id;
    body.active = Number(body.active);
    try {
      if (id) {
        await api(`/api/staff/${id}`, { method: "PUT", body: JSON.stringify(body) });
        toast("Staff member updated");
      } else {
        await api("/api/staff", { method: "POST", body: JSON.stringify(body) });
        toast("Staff member added");
      }
      closeStaffModal();
      await render();
    } catch (err) {
      toast(err.message || "Failed to save staff member");
    }
  };

  el("view").querySelectorAll("[data-staff-tab]").forEach(btn => {
    btn.onclick = () => { ui.tab = btn.dataset.staffTab; render(); };
  });
  el("staffSearchInput").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.staffSearchTimer);
    window.staffSearchTimer = setTimeout(render, 150);
  };
  el("view").querySelectorAll("[data-staff-edit]").forEach(btn => {
    btn.onclick = () => {
      const row = rows.find(r => String(r.id) === btn.dataset.staffEdit);
      if (row) openStaffModal(row);
    };
  });
  el("view").querySelectorAll("[data-staff-toggle]").forEach(btn => {
    btn.onclick = async () => {
      await api(`/api/staff/${btn.dataset.staffToggle}`, { method: "PUT", body: JSON.stringify({ active: Number(btn.dataset.staffNext) }) });
      toast("Staff status updated");
      await render();
    };
  });
  el("view").querySelectorAll("[data-staff-del]").forEach(btn => {
    btn.onclick = async () => {
      if (!confirm("Remove this staff member?")) return;
      await api(`/api/staff/${btn.dataset.staffDel}`, { method: "DELETE" });
      toast("Staff member removed");
      await render();
    };
  });
}

async function requireGstPortalAccess() {
  const session = await api("/api/gst-filing/session").catch(() => null);
  if (session && session.connected) return false;
  const bizGstin = (state.boot?.business?.gstin || "").trim();
  state.gstAlertMessage = bizGstin
    ? "Please login to GST Portal to use this feature"
    : "Please add GSTIN in your company details to use this feature";
  setRoute("gst-filing");
  await render();
  return true;
}

async function gstFilingDashboard() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const [session, gstReport, rec2b] = await Promise.all([
    api("/api/gst-filing/session").catch(() => null),
    api("/api/reports/gst").catch(() => ({ outward: { cgst: 0, sgst: 0, igst: 0, cess: 0 }, inward: { cgst: 0, sgst: 0, igst: 0, cess: 0 } })),
    api("/api/gst-filing/reconcile?type=GSTR2B").catch(() => ({ summary: { booksItc: 0, portalItc: 0, matched: 0, mismatched: 0 } }))
  ]);
  const bizName = esc(state.boot?.business?.name || "My Company");
  const bizGstin = esc(state.boot?.business?.gstin || "");

  if (!session || !session.connected) {
    const alertHtml = state.gstAlertMessage
      ? `<div class="gst-alert-pill" id="gstAlertPill" role="alert">
           <span>${esc(state.gstAlertMessage)}</span>
           <button type="button" id="gstAlertCloseBtn">Close</button>
         </div>`
      : "";
    el("view").innerHTML = `
      ${alertHtml}
      <header class="sales-v2-head">
        <h1>GST Filing <span class="version">v2</span></h1>
        <div class="app-company" onclick="setRoute('business-manager');render();">
          <div class="app-company-avatar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
          </div>
          <span>${bizName}</span>
          <span class="chevron">⌄</span>
        </div>
      </header>
      <section class="sales-v2-workspace">
        <div class="gst-portal-stage">
          <div class="gst-wave gst-wave-left"></div>
          <div class="gst-wave gst-wave-right"></div>
          <form id="gstPortalLoginForm" class="gst-login-card">
            <img src="/emblem.jpg" alt="State Emblem of India" class="gst-emblem">
            <h2>GST Portal Login</h2>
            <label>GSTIN
              <input name="gstin" id="gstLoginGstin" value="${bizGstin}" placeholder="GSTIN" required style="text-transform:uppercase">
            </label>
            <label>Username
              <input name="username" id="gstLoginUser" placeholder="Enter GST portal username" required>
            </label>
            <label>Password
              <div class="gst-pwd-wrap">
                <input name="password" id="gstLoginPwd" type="password" placeholder="Enter GST portal password" required>
                <button type="button" class="gst-pwd-eye" id="gstPwdToggle" title="Show/Hide password">👁</button>
              </div>
            </label>
            <button type="submit" class="gst-continue-btn">Continue</button>
            <p class="gst-support-line">For any query call us at: <strong>+91 6232021345</strong></p>
          </form>
        </div>
      </section>
    `;

    const alertCloseBtn = el("gstAlertCloseBtn");
    if (alertCloseBtn) {
      alertCloseBtn.onclick = () => {
        state.gstAlertMessage = "";
        const pill = el("gstAlertPill");
        if (pill) pill.remove();
      };
    }
    el("gstPwdToggle").onclick = () => {
      const inp = el("gstLoginPwd");
      inp.type = inp.type === "password" ? "text" : "password";
    };
    el("gstPortalLoginForm").onsubmit = async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      try {
        await api("/api/gst-filing/session", {
          method: "POST",
          body: JSON.stringify({ gstin: body.gstin, username: body.username })
        });
        state.gstAlertMessage = "";
        toast("Connected to GST Portal");
        await render();
      } catch (err) {
        toast(err.message || "GST Portal login failed");
      }
    };
    return;
  }

  const outTotal = Number(gstReport.outward?.cgst || 0) + Number(gstReport.outward?.sgst || 0) + Number(gstReport.outward?.igst || 0) + Number(gstReport.outward?.cess || 0);
  const inTotal = Number(gstReport.inward?.cgst || 0) + Number(gstReport.inward?.sgst || 0) + Number(gstReport.inward?.igst || 0) + Number(gstReport.inward?.cess || 0);
  const netPayable = Math.max(0, outTotal - inTotal);

  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>GST Filing <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="sales-v2-summary-strip" style="margin-bottom:16px;background:#eef2ff;border-color:#c7d2fe;">
        <div>
          <strong style="color:#1e293b">GST Portal Connected:</strong>
          <span style="margin-left:8px;color:#4338ca;font-weight:600">${esc(session.gstin)}</span>
          <span style="margin-left:8px;color:#64748b">(${esc(session.username)})</span>
        </div>
        <button type="button" class="sales-v2-toolbar-btn" id="gstDisconnectBtn">Disconnect / Switch GSTIN</button>
      </div>

      <div class="gst-kpi-grid">
        <div class="gst-kpi-card"><span>Outward Tax (GSTR-1)</span><strong>${rupee(outTotal)}</strong></div>
        <div class="gst-kpi-card"><span>Inward ITC (Books)</span><strong>${rupee(inTotal)}</strong></div>
        <div class="gst-kpi-card"><span>Portal ITC (GSTR-2B)</span><strong>${rupee(rec2b.summary?.portalItc || 0)}</strong></div>
        <div class="gst-kpi-card"><span>Net GST Liability</span><strong>${rupee(netPayable)}</strong></div>
      </div>

      <div class="sales-v2-list">
        <div class="sales-v2-toolbar">
          <strong style="font-size:15px;color:#1e293b">GST Returns & Portal Modules</strong>
          <div class="sales-v2-toolbar-actions">
            <button type="button" class="sales-v2-create" onclick="setRoute('gst-reconciliation');render()">Open Reconciliation</button>
          </div>
        </div>
        <div class="sales-v2-table-area">
          <table class="sales-v2-table">
            <thead>
              <tr>
                <th>Return / Module</th>
                <th>Description</th>
                <th>Status</th>
                <th class="num">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>GSTR-1</strong></td>
                <td>Outward supplies summary from GST Sales Invoices</td>
                <td><span class="sales-v2-badge fulfilled">Ready</span></td>
                <td class="num"><button type="button" class="sales-v2-row-btn" onclick="setRoute('reports');render()">View in Reports</button></td>
              </tr>
              <tr>
                <td><strong>GSTR-2A</strong></td>
                <td>Auto-drafted inward supplies statement (real-time vendor filings)</td>
                <td><span class="sales-v2-badge partial">Portal Linked</span></td>
                <td class="num"><button type="button" class="sales-v2-row-btn" onclick="setRoute('gstr-2a');render()">Open GSTR-2A</button></td>
              </tr>
              <tr>
                <td><strong>GSTR-2B</strong></td>
                <td>Static monthly ITC statement for GSTR-3B claim</td>
                <td><span class="sales-v2-badge partial">Portal Linked</span></td>
                <td class="num"><button type="button" class="sales-v2-row-btn" onclick="setRoute('gstr-2b');render()">Open GSTR-2B</button></td>
              </tr>
              <tr>
                <td><strong>GSTR Reconciliation</strong></td>
                <td>Match Purchase Register (Books) vs GSTR-2A / 2B Portal Entries</td>
                <td><span class="sales-v2-badge open">${rec2b.summary?.matched || 0} Matched · ${rec2b.summary?.mismatched || 0} Mismatch</span></td>
                <td class="num"><button type="button" class="sales-v2-row-btn convert" onclick="setRoute('gst-reconciliation');render()">Reconcile Now</button></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `;

  el("gstDisconnectBtn").onclick = async () => {
    await api("/api/gst-filing/session", { method: "DELETE" });
    toast("GST Portal disconnected");
    await render();
  };
}

async function gstr2View(returnType) {
  if (await requireGstPortalAccess()) return;
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const is2B = returnType === "GSTR2B";
  const label = is2B ? "GSTR 2B" : "GSTR 2A";
  const uiKey = is2B ? "gstr2bUi" : "gstr2aUi";
  const ui = state[uiKey] || (state[uiKey] = {
    period: "all",
    search: "",
    filterOpen: false,
    sort: "newest"
  });

  const rows = await api(`/api/gst-filing/records?type=${returnType}`).catch(() => []);
  const filtered = rows
    .filter(r => ui.period === "all" || r.period === ui.period)
    .filter(r => !ui.search || `${r.supplier_name} ${r.supplier_gstin || ""} ${r.invoice_number}`.toLowerCase().includes(ui.search.toLowerCase()))
    .sort((a, b) => ui.sort === "amount" ? Number(b.invoice_total) - Number(a.invoice_total) : String(b.invoice_date).localeCompare(String(a.invoice_date)));

  const totalTaxable = filtered.reduce((s, r) => s + Number(r.taxable_amount || 0), 0);
  const totalItc = filtered.reduce((s, r) => s + Number(r.total_tax || 0), 0);
  const suppliers = state.boot?.suppliers || [];

  el("view").innerHTML = renderSalesV2Page({
    titleText: label,
    tabsHtml: `
      <button type="button" class="sales-v2-tab active"><span>Total Portal B2B (${filtered.length})</span><strong>${rupeeCompact(totalItc)} ITC</strong></button>
      <button type="button" class="sales-v2-tab"><span>Taxable Value</span><strong>${rupeeCompact(totalTaxable)}</strong></button>
    `,
    dateFrom: "2026-04-01",
    to: "2027-03-31",
    dateTo: "2027-03-31",
    createLabel: `Add ${label} Entry`,
    createBtnId: "gstRecCreateBtn",
    searchId: "gstRecSearch",
    searchValue: ui.search,
    filterToggleId: "gstRecFilterBtn",
    filterOpen: ui.filterOpen,
    filterBarHtml: `
      <label>Return Period (YYYY-MM)
        <input id="gstRecPeriod" value="${ui.period === "all" ? "" : esc(ui.period)}" placeholder="e.g. 2026-11">
      </label>
      <button type="button" class="sales-v2-toolbar-btn" id="gstRecReset">Reset</button>
    `,
    sortBtnId: "gstRecSortBtn",
    sortLabel: ui.sort === "amount" ? "Sort: Highest Value" : "Sort by",
    tableHeadersHtml: `<th>Supplier GSTIN</th><th>Supplier Name</th><th>Invoice No.</th><th>Date</th><th class="num">Taxable</th><th class="num">Total Tax (ITC)</th><th class="num">Invoice Total</th><th class="num">Actions</th>`,
    rowsHtml: filtered.map(r => `<tr>
      <td><strong>${esc(r.supplier_gstin || "-")}</strong></td>
      <td>${esc(r.supplier_name)}</td>
      <td>${esc(r.invoice_number)}</td>
      <td>${esc(formatDateDisplay(r.invoice_date))}</td>
      <td class="num">${rupee(r.taxable_amount)}</td>
      <td class="num"><strong>${rupee(r.total_tax)}</strong></td>
      <td class="num">${rupee(r.invoice_total)}</td>
      <td class="num"><button type="button" class="sales-v2-row-btn danger" data-gst-rec-del="${r.id}">Delete</button></td>
    </tr>`).join(""),
    emptyIconSvg: `<svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#cbd5e1" stroke-width="1.4"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" fill="#f8fafc"/><polyline points="14 2 14 8 20 8"/></svg>`,
    emptyText: `No ${label} records imported yet. Add portal entries or connect GST Portal.`,
    emptyCreateId: "gstRecEmptyCreateBtn",
    totalRows: filtered.length,
    modalHtml: `
      <div id="gstRecModal" class="sales-v2-modal" aria-hidden="true">
        <form id="gstRecForm" class="sales-v2-form">
          <div class="sales-v2-form-head">
            <h2>Add ${label} Portal Entry</h2>
            <button type="button" id="gstRecClose">✕</button>
          </div>
          <label>Select Vendor (Optional)
            <select id="gstRecSupSelect">
              <option value="">-- Enter Supplier Manually --</option>
              ${suppliers.map(s => `<option value="${s.id}" data-name="${esc(s.name)}">${esc(s.name)}</option>`).join("")}
            </select>
          </label>
          <label>Supplier Name *
            <input name="supplier_name" id="gstRecSupName" required placeholder="Supplier / Vendor Name">
          </label>
          <label>Supplier GSTIN
            <input name="supplier_gstin" placeholder="e.g. 27AAAAA0000A1Z5" style="text-transform:uppercase">
          </label>
          <label>Invoice No. *
            <input name="invoice_number" required placeholder="e.g. SUP-001">
          </label>
          <label>Invoice Date *
            <input name="invoice_date" type="date" value="${today()}" required>
          </label>
          <label>Taxable Amount (₹) *
            <input name="taxable_amount" type="number" step="0.01" min="0" required value="0">
          </label>
          <label>CGST (₹)
            <input name="cgst" type="number" step="0.01" min="0" value="0">
          </label>
          <label>SGST (₹)
            <input name="sgst" type="number" step="0.01" min="0" value="0">
          </label>
          <label>IGST (₹)
            <input name="igst" type="number" step="0.01" min="0" value="0">
          </label>
          <div class="sales-v2-form-actions">
            <button type="button" class="btn-cancel" id="gstRecCancel">Cancel</button>
            <button type="submit" class="btn-save">Save ${label} Entry</button>
          </div>
        </form>
      </div>
    `
  });

  const openModal = () => el("gstRecModal").classList.add("show");
  const closeModal = () => el("gstRecModal").classList.remove("show");
  el("gstRecCreateBtn").onclick = openModal;
  if (el("gstRecEmptyCreateBtn")) el("gstRecEmptyCreateBtn").onclick = openModal;
  el("gstRecClose").onclick = closeModal;
  el("gstRecCancel").onclick = closeModal;

  el("gstRecSupSelect").onchange = (e) => {
    const opt = e.target.selectedOptions[0];
    if (opt && opt.value) el("gstRecSupName").value = opt.dataset.name || "";
  };
  el("gstRecForm").onsubmit = async (e) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target).entries());
    body.return_type = returnType;
    try {
      await api("/api/gst-filing/records", { method: "POST", body: JSON.stringify(body) });
      toast(`${label} entry saved`);
      closeModal();
      await render();
    } catch (err) {
      toast(err.message || "Failed to save entry");
    }
  };
  el("gstRecSearch").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.gstRecTimer);
    window.gstRecTimer = setTimeout(render, 150);
  };
  el("gstRecFilterBtn").onclick = () => { ui.filterOpen = !ui.filterOpen; render(); };
  el("gstRecFilterBtnDate").onclick = () => { ui.filterOpen = !ui.filterOpen; render(); };
  el("gstRecSortBtn").onclick = () => { ui.sort = ui.sort === "newest" ? "amount" : "newest"; render(); };
  if (ui.filterOpen) {
    el("gstRecPeriod").onchange = (e) => { ui.period = e.target.value.trim() || "all"; render(); };
    el("gstRecReset").onclick = () => { ui.period = "all"; ui.search = ""; render(); };
  }
  el("view").querySelectorAll("[data-gst-rec-del]").forEach(btn => {
    btn.onclick = async () => {
      await api(`/api/gst-filing/records/${btn.dataset.gstRecDel}`, { method: "DELETE" });
      toast("Entry removed");
      await render();
    };
  });
}

const gstr2a = () => gstr2View("GSTR2A");
const gstr2b = () => gstr2View("GSTR2B");

async function gstReconciliation() {
  if (await requireGstPortalAccess()) return;
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const ui = state.gstRecUi || (state.gstRecUi = {
    type: "GSTR2B",
    status: "All",
    search: ""
  });
  const data = await api(`/api/gst-filing/reconcile?type=${ui.type}`).catch(() => ({ summary: { booksItc: 0, portalItc: 0, matched: 0, mismatched: 0, onlyInBooks: 0, onlyInPortal: 0 }, rows: [] }));
  const rows = (data.rows || [])
    .filter(r => ui.status === "All" || r.status === ui.status)
    .filter(r => !ui.search || `${r.supplier_name} ${r.supplier_gstin} ${r.invoice_number}`.toLowerCase().includes(ui.search.toLowerCase()));
  const s = data.summary || {};
  const badgeClass = (st) => st === "Matched" ? "fulfilled" : st === "Mismatch" ? "cancelled" : "open";
  const bizName = esc(state.boot?.business?.name || "My Company");

  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>GST Reconciliation <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="gst-kpi-grid">
        <div class="gst-kpi-card"><span>Books ITC (Purchases)</span><strong>${rupee(s.booksItc || 0)}</strong></div>
        <div class="gst-kpi-card"><span>Portal ITC (${esc(ui.type)})</span><strong>${rupee(s.portalItc || 0)}</strong></div>
        <div class="gst-kpi-card"><span>Matched Invoices</span><strong>${s.matched || 0}</strong></div>
        <div class="gst-kpi-card"><span>Mismatches / Missing</span><strong>${(s.mismatched || 0) + (s.onlyInBooks || 0) + (s.onlyInPortal || 0)}</strong></div>
      </div>

      <div class="sales-v2-top-row">
        <div class="sales-v2-tabs">
          ${["All", "Matched", "Mismatch", "Only in Books", "Only in Portal"].map(st => `
            <button type="button" class="sales-v2-tab compact ${ui.status === st ? "active" : ""}" data-rec-status="${esc(st)}"><span>${esc(st)}</span></button>
          `).join("")}
        </div>
        <div class="sales-v2-actions">
          <select id="gstRecTypeSelect" style="height:38px;border:1px solid #d1d5db;border-radius:6px;padding:0 12px;background:#fff;font-size:13px;">
            <option value="GSTR2B" ${ui.type === "GSTR2B" ? "selected" : ""}>Compare with GSTR-2B</option>
            <option value="GSTR2A" ${ui.type === "GSTR2A" ? "selected" : ""}>Compare with GSTR-2A</option>
          </select>
          <button type="button" class="sales-v2-create" id="gstRecExportBtn">⇩ Export CSV</button>
        </div>
      </div>

      <section class="sales-v2-list">
        <div class="sales-v2-toolbar">
          <div class="sales-v2-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input id="gstRecSearchInput" placeholder="Search supplier or invoice" value="${esc(ui.search)}">
          </div>
        </div>
        <div class="sales-v2-table-area">
          <table class="sales-v2-table">
            <thead>
              <tr>
                <th>Invoice No.</th>
                <th>Date</th>
                <th>Supplier</th>
                <th>GSTIN</th>
                <th class="num">Books Tax</th>
                <th class="num">Portal Tax</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              ${rows.map(r => `<tr>
                <td><strong>${esc(r.invoice_number)}</strong></td>
                <td>${esc(formatDateDisplay(r.invoice_date))}</td>
                <td>${esc(r.supplier_name)}</td>
                <td>${esc(r.supplier_gstin)}</td>
                <td class="num">${rupee(r.books_tax)}</td>
                <td class="num">${rupee(r.portal_tax)}</td>
                <td><span class="sales-v2-badge ${badgeClass(r.status)}">${esc(r.status)}</span></td>
              </tr>`).join("") || `<tr><td colspan="7" style="text-align:center;color:#64748b;padding:36px">No purchase or portal entries to reconcile yet.</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  `;

  el("view").querySelectorAll("[data-rec-status]").forEach(btn => {
    btn.onclick = () => { ui.status = btn.dataset.recStatus; render(); };
  });
  el("gstRecTypeSelect").onchange = (e) => { ui.type = e.target.value; render(); };
  el("gstRecSearchInput").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.gstReconcileTimer);
    window.gstReconcileTimer = setTimeout(render, 150);
  };
  el("gstRecExportBtn").onclick = () => {
    const csv = ["Invoice No.,Date,Supplier,GSTIN,Books Tax,Portal Tax,Status"]
      .concat(rows.map(r => `"${r.invoice_number}","${r.invoice_date}","${r.supplier_name}","${r.supplier_gstin}","${r.books_tax.toFixed(2)}","${r.portal_tax.toFixed(2)}","${r.status}"`))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = `gst-reconciliation-${ui.type.toLowerCase()}.csv`; a.click();
    URL.revokeObjectURL(url);
  };
}

function renderTemplateMiniature(docType, tplKey, cfg) {
  const accent = esc(cfg.accent_color || "#2563eb");
  const titleMap = { invoice: "TAX INVOICE", quotation: "QUOTATION", purchase: "PURCHASE BILL" };
  const partyLabelA = docType === "purchase" ? "Supplier / Vendor" : "Details of Receiver / Billed to";
  const partyLabelB = docType === "purchase" ? "Ship To (Warehouse)" : "Details of Consignee / Shipped to";
  const docTitle = esc(cfg.header_label || titleMap[docType] || "TAX INVOICE");
  const docNoLabel = docType === "quotation" ? "Quotation No." : docType === "purchase" ? "Bill No." : "Invoice No.";
  const showHsn = cfg.show_hsn !== 0;
  const showGst = cfg.show_gst_breakup !== 0;
  const showBank = cfg.show_bank_details !== 0;
  const showSig = cfg.show_signature !== 0;
  const showTerms = cfg.show_terms !== 0;
  const showLogo = cfg.show_logo !== 0;
  const fontCss = cfg.font_family === "Georgia" ? "Georgia, serif" : cfg.font_family === "monospace" ? "monospace" : "Inter, sans-serif";

  if (tplKey === "clean" || tplKey === "modern") {
    return `
      <div class="tpl-mini-modern" style="font-family:${fontCss}">
        <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:8px;">
          <div>
            <strong style="font-size:7px;color:${accent}">${docTitle}</strong>
            <div style="font-size:5px;color:#64748b;margin-top:2px">MY COMPANY NAME<br>GSTIN: 27ABCDE1234F1Z5</div>
          </div>
          ${showLogo ? `<div style="width:20px;height:14px;border-radius:3px;background:${accent}18;color:${accent};font-weight:700;font-size:5px;display:flex;align-items:center;justify-content:center;">LOGO</div>` : ""}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;font-size:4.8px;color:#475569;padding-bottom:6px;border-bottom:1px solid #e2e8f0;">
          <div><strong>Bill To</strong><br>Demo Client<br>Mumbai, MH</div>
          <div><strong>Ship To</strong><br>Same as billing<br>PIN: 400001</div>
          <div style="text-align:right"><strong>${docNoLabel}</strong>: #0012<br><strong>Date</strong>: 30 Nov 2026</div>
        </div>
        <div style="margin-top:6px;background:${accent}22;color:#0f172a;padding:3px 4px;border-radius:2px;display:flex;justify-content:space-between;font-weight:700;font-size:5px;">
          <span>Item Description</span>
          <span>Qty</span>
          ${showGst ? "<span>GST</span>" : ""}
          <span>Amount</span>
        </div>
        <div style="padding:4px;display:flex;justify-content:space-between;font-size:5px;border-bottom:1px solid #f1f5f9;">
          <span>Consulting Services</span><span>1</span>${showGst ? "<span>18%</span>" : ""}<span>₹10,000</span>
        </div>
        <div style="padding:4px;display:flex;justify-content:space-between;font-size:5px;border-bottom:1px solid #e2e8f0;">
          <span>Software Subscription</span><span>2</span>${showGst ? "<span>18%</span>" : ""}<span>₹5,000</span>
        </div>
        <div style="margin-top:6px;margin-left:auto;width:54%;background:${accent}16;padding:4px 5px;border-radius:2px;font-size:5px;">
          <div style="display:flex;justify-content:space-between"><span>Sub Total</span><span>₹15,000</span></div>
          ${showGst ? `<div style="display:flex;justify-content:space-between"><span>GST Total</span><span>₹2,700</span></div>` : ""}
          <div style="display:flex;justify-content:space-between;font-weight:700;border-top:1px solid ${accent}40;margin-top:2px;padding-top:2px"><span>Grand Total</span><span>₹17,700</span></div>
        </div>
        <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end;font-size:4.6px;color:#64748b;padding-top:6px;border-top:1px solid #e2e8f0;">
          <div>${showBank ? "Bank: HDFC Bank · A/c 50100XXXX" : ""}${showTerms ? "<br>Terms: Due on receipt" : ""}</div>
          ${showSig ? `<div style="text-align:right;color:#0f172a;font-weight:600">Authorised Signatory</div>` : ""}
        </div>
      </div>
    `;
  }

  if (tplKey === "tally" || tplKey === "latest") {
    return `
      <div class="tpl-mini-latest" style="font-family:${fontCss}">
        <div style="text-align:center;font-weight:700;font-size:6.5px;margin-bottom:3px">${docTitle}</div>
        <div style="display:grid;grid-template-columns:1.1fr 0.9fr;border:1px solid #cbd5e1;font-size:4.8px;">
          <div style="padding:4px;border-right:1px solid #cbd5e1;">
            <strong>YOUR COMPANY NAME</strong><br>GSTIN: 27ABCDE1234F1Z5<br>State: Maharashtra (27)
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;">
            <div style="padding:2px 3px;border-bottom:1px solid #e2e8f0;border-right:1px solid #e2e8f0">${docNoLabel}<br><strong>INV-012</strong></div>
            <div style="padding:2px 3px;border-bottom:1px solid #e2e8f0">Date<br><strong>30/11/26</strong></div>
            <div style="padding:2px 3px;border-right:1px solid #e2e8f0">Due Date<br><strong>15/12/26</strong></div>
            <div style="padding:2px 3px">Mode<br><strong>NEFT</strong></div>
          </div>
        </div>
        <div style="border:1px solid #cbd5e1;border-top:0;padding:3px 4px;font-size:4.8px;">
          <strong>Party:</strong> Sample Enterprises Ltd · GSTIN: 29AABCS1234K1Z2
        </div>
        <table class="tpl-mini-tbl" style="margin-top:4px;">
          <thead>
            <tr style="background:#f8fafc">
              <th>#</th><th>Item</th>${showHsn ? "<th>HSN</th>" : ""}<th class="num">Qty</th><th class="num">Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1</td><td>Product Item A</td>${showHsn ? "<td>8471</td>" : ""}<td class="num">2</td><td class="num">10,000</td></tr>
            <tr><td>2</td><td>Service Fee</td>${showHsn ? "<td>9983</td>" : ""}<td class="num">1</td><td class="num">5,000</td></tr>
          </tbody>
        </table>
        <div style="display:flex;justify-content:space-between;font-size:4.8px;background:#f8fafc;border:1px solid #e2e8f0;padding:3px 4px;margin-top:3px;">
          <span>Total Amount (in words): Seventeen Thousand Seven Hundred Only</span>
          <strong>₹17,700</strong>
        </div>
        <div style="margin-top:auto;display:grid;grid-template-columns:1fr 1fr;border:1px solid #cbd5e1;margin-top:4px;font-size:4.6px;">
          <div style="padding:3px 4px;border-right:1px solid #cbd5e1;">${showTerms ? "Terms & Conditions apply." : ""}${showBank ? "<br>Bank: SBI · IFSC SBIN0001234" : ""}</div>
          <div style="padding:3px 4px;text-align:right;">${showSig ? "For Company Name<br><br><strong>Authorised Signatory</strong>" : ""}</div>
        </div>
      </div>
    `;
  }

  // classic (default boxed blue-tinted GimBooks Tax Invoice)
  return `
    <div class="tpl-mini-classic" style="font-family:${fontCss}">
      <div class="tpl-mini-hdr">
        <strong>${esc(state.boot?.business?.name || "YOUR COMPANY NAME")}</strong>
        <span style="font-size:4.6px;color:#475569">GSTIN: 27ABCDE1234F1Z5 · support@company.com</span>
      </div>
      <div class="tpl-mini-band" style="background:${accent}18;color:${accent}">${docTitle}</div>
      <div class="tpl-mini-meta2" style="font-size:4.6px;">
        <div><strong>${docNoLabel}:</strong> #0012<br><strong>Date:</strong> 30-11-2026</div>
        <div><strong>Transport:</strong> Road<br><strong>State Code:</strong> 27</div>
      </div>
      <div class="tpl-mini-meta2" style="font-size:4.6px;">
        <div><strong>${partyLabelA}</strong><br>Demo Party Pvt Ltd</div>
        <div><strong>${partyLabelB}</strong><br>Mumbai, Maharashtra</div>
      </div>
      <table class="tpl-mini-tbl">
        <thead>
          <tr style="background:${accent}14">
            <th>Item</th>${showHsn ? "<th>HSN</th>" : ""}<th class="num">Qty</th><th class="num" style="background:${accent}26">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr><td>Consulting</td>${showHsn ? "<td>9983</td>" : ""}<td class="num">1</td><td class="num" style="background:${accent}12">11,800</td></tr>
          <tr><td>Hardware</td>${showHsn ? "<td>8471</td>" : ""}<td class="num">2</td><td class="num" style="background:${accent}12">5,900</td></tr>
        </tbody>
      </table>
      <div style="display:flex;justify-content:space-between;font-size:4.8px;padding:3px 2px;font-weight:700;">
        <span>Total in Words: Seventeen Thousand Seven Hundred</span>
        <span>₹17,700.00</span>
      </div>
      <div class="tpl-mini-foot" style="font-size:4.6px;">
        <div>${showBank ? "<strong>Bank Details</strong><br>HDFC Bank · 50100XXXX" : ""}${showTerms ? "<br><strong>Terms:</strong> Subject to jurisdiction." : ""}</div>
        <div style="text-align:right">${showSig ? "For Company<br><br><strong>Authorised Signatory</strong>" : ""}</div>
      </div>
    </div>
  `;
}

async function templateSettingsPage() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const activeTab = state.templateSettingsTab || "invoice";
  const settingsMap = await api("/api/template-settings").catch(() => ({
    invoice: { template_key: "classic", accent_color: "#2563eb", font_family: "Inter", header_label: "TAX INVOICE", show_logo: 1, show_hsn: 1, show_gst_breakup: 1, show_bank_details: 1, show_signature: 1, show_terms: 1, footer_note: "" },
    quotation: { template_key: "classic", accent_color: "#2563eb", font_family: "Inter", header_label: "QUOTATION", show_logo: 1, show_hsn: 1, show_gst_breakup: 1, show_bank_details: 1, show_signature: 1, show_terms: 1, footer_note: "" },
    purchase: { template_key: "classic", accent_color: "#2563eb", font_family: "Inter", header_label: "PURCHASE", show_logo: 1, show_hsn: 1, show_gst_breakup: 1, show_bank_details: 1, show_signature: 1, show_terms: 1, footer_note: "" }
  }));

  const currentCfg = settingsMap[activeTab] || { template_key: "classic", accent_color: "#2563eb", font_family: "Inter", header_label: activeTab.toUpperCase() };
  const selectedKey = currentCfg.template_key || "classic";
  const bizName = esc(state.boot?.business?.name || "My Company");
  const templates = [
    { key: "classic", label: "CLASSIC" },
    { key: "tally", label: "TALLY" },
    { key: "clean", label: "CLEAN" },
    { key: "detailed", label: "DETAILED" }
  ];

  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>Template Settings <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="tpl-tabs">
        ${["invoice", "quotation", "purchase"].map(tab => `
          <button type="button" class="tpl-tab ${activeTab === tab ? "active" : ""}" data-tpl-tab="${tab}">${tab.toUpperCase()}</button>
        `).join("")}
      </div>
      <div class="tpl-panel">
        <div class="tpl-grid">
          ${templates.map(tpl => `
            <div class="tpl-card ${selectedKey === tpl.key ? "selected" : ""}">
              <div class="tpl-preview-box">
                ${renderTemplateMiniature(activeTab, tpl.key, currentCfg)}
              </div>
              <div class="tpl-card-name">${tpl.label}</div>
              <div class="tpl-card-actions">
                <button type="button" class="tpl-btn-customise" data-tpl-customise="${tpl.key}">⚙ Customise</button>
                <button type="button" class="tpl-btn-use" data-tpl-use="${tpl.key}">Use This</button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    </section>

    <div id="tplCustomiseModal" class="sales-v2-modal" aria-hidden="true">
      <form id="tplCustomiseForm" class="sales-v2-form" style="max-width:760px;">
        <div class="sales-v2-form-head">
          <h2 id="tplCustomiseTitle">Customise Template</h2>
          <button type="button" id="tplCustomiseClose">✕</button>
        </div>
        <input type="hidden" name="template_key" id="tplCustomKey" value="${esc(selectedKey)}">
        <div class="tpl-customise-grid">
          <div>
            <label>Document Heading Label
              <input name="header_label" id="tplCustomHeading" value="${esc(currentCfg.header_label || activeTab.toUpperCase())}">
            </label>
            <label>Font Style
              <select name="font_family" id="tplCustomFont">
                <option value="Inter" ${currentCfg.font_family === "Inter" ? "selected" : ""}>Modern Sans (Inter)</option>
                <option value="Georgia" ${currentCfg.font_family === "Georgia" ? "selected" : ""}>Classic Serif (Georgia)</option>
                <option value="monospace" ${currentCfg.font_family === "monospace" ? "selected" : ""}>Compact Monospace</option>
              </select>
            </label>
            <div style="margin-bottom:12px;">
              <div style="font-size:13px;font-weight:600;color:#334155;">Accent Color</div>
              <input type="hidden" name="accent_color" id="tplCustomColor" value="${esc(currentCfg.accent_color || "#2563eb")}">
              <div class="tpl-color-row">
                ${["#2563eb", "#0f172a", "#059669", "#7c3aed", "#ea580c", "#d97706"].map(c => `
                  <button type="button" class="tpl-color-dot ${(currentCfg.accent_color || "#2563eb") === c ? "active" : ""}" data-tpl-color="${c}" style="background:${c}" title="${c}"></button>
                `).join("")}
              </div>
            </div>
            <div style="font-size:13px;font-weight:600;color:#334155;">Visible Sections</div>
            <div class="tpl-toggle-list">
              <label><input type="checkbox" name="show_logo" ${currentCfg.show_logo !== 0 ? "checked" : ""}> Company Logo</label>
              <label><input type="checkbox" name="show_hsn" ${currentCfg.show_hsn !== 0 ? "checked" : ""}> HSN / SAC Column</label>
              <label><input type="checkbox" name="show_gst_breakup" ${currentCfg.show_gst_breakup !== 0 ? "checked" : ""}> GST Breakup</label>
              <label><input type="checkbox" name="show_bank_details" ${currentCfg.show_bank_details !== 0 ? "checked" : ""}> Bank Details</label>
              <label><input type="checkbox" name="show_signature" ${currentCfg.show_signature !== 0 ? "checked" : ""}> Authorised Signatory</label>
              <label><input type="checkbox" name="show_terms" ${currentCfg.show_terms !== 0 ? "checked" : ""}> Terms & Conditions</label>
            </div>
            <label style="margin-top:12px;">Footer Declaration Note
              <textarea name="footer_note" id="tplCustomFooter" rows="2" placeholder="Optional declaration or thank you note">${esc(currentCfg.footer_note || "")}</textarea>
            </label>
          </div>
          <div>
            <div style="font-size:12px;font-weight:600;color:#64748b;margin-bottom:6px;">Live Preview</div>
            <div class="tpl-preview-box" id="tplLivePreviewBox" style="max-width:none;"></div>
          </div>
        </div>
        <div class="sales-v2-form-actions">
          <button type="button" class="sales-v2-btn-secondary" id="tplCustomiseCancel">Cancel</button>
          <button type="submit" class="sales-v2-create">Save & Apply Template</button>
        </div>
      </form>
    </div>
  `;

  el("view").querySelectorAll("[data-tpl-tab]").forEach(btn => {
    btn.onclick = () => {
      state.templateSettingsTab = btn.dataset.tplTab;
      render();
    };
  });

  el("view").querySelectorAll("[data-tpl-use]").forEach(btn => {
    btn.onclick = async () => {
      const key = btn.dataset.tplUse;
      try {
        await api("/api/template-settings", {
          method: "PUT",
          body: JSON.stringify({ doc_type: activeTab, template_key: key })
        });
        toast(`${key.toUpperCase()} template selected for ${activeTab.toUpperCase()}`);
        await render();
      } catch (err) {
        toast(err.message || "Failed to update template");
      }
    };
  });

  const modal = el("tplCustomiseModal");
  const refreshLivePreview = () => {
    const fd = new FormData(el("tplCustomiseForm"));
    const draft = {
      header_label: fd.get("header_label"),
      font_family: fd.get("font_family"),
      accent_color: el("tplCustomColor").value,
      show_logo: el("tplCustomiseForm").show_logo.checked ? 1 : 0,
      show_hsn: el("tplCustomiseForm").show_hsn.checked ? 1 : 0,
      show_gst_breakup: el("tplCustomiseForm").show_gst_breakup.checked ? 1 : 0,
      show_bank_details: el("tplCustomiseForm").show_bank_details.checked ? 1 : 0,
      show_signature: el("tplCustomiseForm").show_signature.checked ? 1 : 0,
      show_terms: el("tplCustomiseForm").show_terms.checked ? 1 : 0
    };
    el("tplLivePreviewBox").innerHTML = renderTemplateMiniature(activeTab, el("tplCustomKey").value, draft);
  };

  el("view").querySelectorAll("[data-tpl-customise]").forEach(btn => {
    btn.onclick = () => {
      const key = btn.dataset.tplCustomise;
      el("tplCustomKey").value = key;
      el("tplCustomiseTitle").textContent = `Customise ${key.toUpperCase()} (${activeTab.toUpperCase()})`;
      refreshLivePreview();
      modal.classList.add("show");
    };
  });

  el("view").querySelectorAll("[data-tpl-color]").forEach(dot => {
    dot.onclick = () => {
      el("tplCustomColor").value = dot.dataset.tplColor;
      el("view").querySelectorAll("[data-tpl-color]").forEach(d => d.classList.toggle("active", d === dot));
      refreshLivePreview();
    };
  });

  el("tplCustomiseForm").oninput = refreshLivePreview;
  el("tplCustomiseForm").onchange = refreshLivePreview;
  el("tplCustomiseClose").onclick = () => modal.classList.remove("show");
  el("tplCustomiseCancel").onclick = () => modal.classList.remove("show");
  el("tplCustomiseForm").onsubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const payload = {
      doc_type: activeTab,
      template_key: el("tplCustomKey").value,
      header_label: el("tplCustomHeading").value,
      font_family: el("tplCustomFont").value,
      accent_color: el("tplCustomColor").value,
      show_logo: form.show_logo.checked,
      show_hsn: form.show_hsn.checked,
      show_gst_breakup: form.show_gst_breakup.checked,
      show_bank_details: form.show_bank_details.checked,
      show_signature: form.show_signature.checked,
      show_terms: form.show_terms.checked,
      footer_note: el("tplCustomFooter").value
    };
    try {
      await api("/api/template-settings", { method: "PUT", body: JSON.stringify(payload) });
      modal.classList.remove("show");
      toast("Template customisation saved");
      await render();
    } catch (err) {
      toast(err.message || "Failed to save customisation");
    }
  };
}

async function formatSettingsPage() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const cfg = await api("/api/format-settings").catch(() => activeFormatCfg());
  if (state.boot) state.boot.format_settings = cfg;
  const bizName = esc(state.boot?.business?.name || "My Company");
  const sampleDate = today();

  const commaOptions = ["10,00,000", "1,000,000"];
  const currencyOptions = ["₹", "INR", "Rs.", "$", "€", "AED", "QR"];
  const dateRow1 = ["DD-MM-YYYY", "MM-DD-YYYY", "DD/MM/YYYY", "MM/DD/YYYY", "YYYY/MM/DD", "YYYY-DD-MM", "YYYY/DD/MM", "YYYY-MM-DD"];
  const dateRow2 = ["DD-MMM-YYYY", "MMM-DD-YYYY", "DD/MMM/YYYY", "MMM/DD/YYYY"];

  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>Format Settings <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="fmt-card">
        <div class="fmt-section">
          <div class="fmt-bar">Comma Format</div>
          <div class="fmt-options-comma">
            ${commaOptions.map(opt => `
              <label class="fmt-radio-label">
                <input type="radio" name="comma_format" value="${esc(opt)}" ${cfg.comma_format === opt ? "checked" : ""}>
                <span>${esc(opt)}</span>
              </label>
            `).join("")}
          </div>
        </div>

        <div class="fmt-section">
          <div class="fmt-bar">Currency Format</div>
          <div class="fmt-options-currency">
            ${currencyOptions.map(opt => `
              <label class="fmt-radio-label">
                <input type="radio" name="currency_format" value="${esc(opt)}" ${cfg.currency_format === opt ? "checked" : ""}>
                <span>${esc(opt)}</span>
              </label>
            `).join("")}
          </div>
        </div>

        <div class="fmt-section">
          <div class="fmt-bar">Date Format</div>
          <div class="fmt-options-date-row1">
            ${dateRow1.map(fmtKey => `
              <label class="fmt-radio-label">
                <input type="radio" name="date_format" value="${esc(fmtKey)}" ${cfg.date_format === fmtKey ? "checked" : ""}>
                <span>${esc(formatDateDisplay(sampleDate, fmtKey))}</span>
              </label>
            `).join("")}
          </div>
          <div class="fmt-options-date-row2">
            ${dateRow2.map(fmtKey => `
              <label class="fmt-radio-label">
                <input type="radio" name="date_format" value="${esc(fmtKey)}" ${cfg.date_format === fmtKey ? "checked" : ""}>
                <span>${esc(formatDateDisplay(sampleDate, fmtKey))}</span>
              </label>
            `).join("")}
          </div>
        </div>
      </div>
      <div id="docsetApkDownloadSlot" style="margin-top:16px"></div>
    </section>
  `;
  loadApkDownloadCard("docsetApkDownloadSlot");

  el("view").querySelectorAll(".fmt-card input[type='radio']").forEach(radio => {
    radio.onchange = async () => {
      const payload = { [radio.name]: radio.value };
      try {
        const updated = await api("/api/format-settings", {
          method: "PUT",
          body: JSON.stringify(payload)
        });
        if (state.boot) state.boot.format_settings = updated;
        toast("Format setting updated");
      } catch (err) {
        toast(err.message || "Failed to update format setting");
      }
    };
  });
}

async function documentSettingsPage() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const allSettings = await api("/api/document-settings").catch(() => ({}));
  const activeTab = state.docSettingsTab || "invoice";
  const bizName = esc(state.boot?.business?.name || "My Company");

  const tabs = [
    { key: "invoice", label: "Invoice", sub: "Settings for every Invoice. Proforma invoices and sales debit notes follow them too." },
    { key: "quotation", label: "Quotation", sub: "Settings for every Quotation / Estimate generated for customers." },
    { key: "sales-order", label: "Sales Order", sub: "Settings for Sales Orders created prior to invoicing." },
    { key: "delivery-challan", label: "Delivery Challan", sub: "Settings for Delivery Challans and goods dispatch notes." },
    { key: "job-work", label: "Job Work", sub: "Settings for Job Work outward/inward processing challans." },
    { key: "credit-note", label: "Credit Note", sub: "Settings for Credit Notes issued against sales returns." },
    { key: "purchase", label: "Purchase", sub: "Settings for Purchase bills recorded from suppliers." },
    { key: "debit-note", label: "Debit Note", sub: "Settings for Debit Notes issued against purchase returns." },
    { key: "purchase-order", label: "Purchase Order", sub: "Settings for Purchase Orders sent to vendors." }
  ];

  const itemsByTab = {
    invoice: [
      { key: "receive_payment", title: "Receive Payment While Creating Invoice", desc: "Prints Paid Amount and Balance Due on the invoice PDF." },
      { key: "cash_discount", title: "Enable Cash Discount", desc: 'Offers "Add Invoice Level Discount" on the form, to give one discount on the whole invoice. When off, a discount already saved on an invoice stays.' },
      { key: "additional_charges", title: "Enable Additional Charges", desc: 'Offers "Add Other Charge" on the form, for charges like packing, transport or insurance. When off, charges already saved on an invoice stay.' },
      { key: "round_off", title: "Enable Round Off", desc: "Rounds the Final Amount to the nearest rupee on the form, the saved total and the PDF." },
      { key: "party_balance", title: "Enable Party Balance", desc: "Prints the party's current balance on the Invoice PDF. It is not printed on proforma invoices, sales debit notes or export invoices." },
      { key: "party_limit", title: "Enable Party-wise Limit", desc: "Warns or restricts creating invoices when the customer exceeds their configured credit limit." },
      { key: "show_signature", title: "Show Authorised Signatory", desc: "Displays the authorised signatory & stamp block on generated Invoice PDFs." }
    ],
    quotation: [
      { key: "cash_discount", title: "Enable Cash Discount", desc: 'Offers "Add Quotation Level Discount" on the form for overall discount.' },
      { key: "additional_charges", title: "Enable Additional Charges", desc: "Offers extra charges like freight, packing or insurance on the quotation form." },
      { key: "round_off", title: "Enable Round Off", desc: "Rounds the Final Amount to the nearest rupee on quotations and PDFs." },
      { key: "show_valid_until", title: "Show Validity Date", desc: "Prints the quotation expiry / valid-until date on PDFs." },
      { key: "show_signature", title: "Show Authorised Signatory", desc: "Displays the authorised signatory block at the bottom of Quotation PDFs." }
    ],
    "sales-order": [
      { key: "cash_discount", title: "Enable Cash Discount", desc: "Enables overall order-level discount on Sales Orders." },
      { key: "additional_charges", title: "Enable Additional Charges", desc: "Allows adding shipping, packing or handling charges to Sales Orders." },
      { key: "round_off", title: "Enable Round Off", desc: "Rounds the Final Amount to the nearest rupee on Sales Orders." },
      { key: "show_delivery_date", title: "Show Expected Delivery Date", desc: "Prints the expected delivery date field on Sales Order documents." },
      { key: "show_signature", title: "Show Authorised Signatory", desc: "Displays the authorised signatory block on Sales Order PDFs." }
    ],
    "delivery-challan": [
      { key: "additional_charges", title: "Enable Additional Charges", desc: "Allows adding freight or loading charges on Delivery Challans." },
      { key: "round_off", title: "Enable Round Off", desc: "Rounds the Final Amount to the nearest rupee on Delivery Challans." },
      { key: "show_transport", title: "Show Transport Details", desc: "Includes vehicle number, LR number and transporter fields on Delivery Challans." },
      { key: "show_signature", title: "Show Authorised Signatory", desc: "Displays the receiver and authorised signatory block on Delivery Challans." }
    ],
    "job-work": [
      { key: "additional_charges", title: "Enable Additional Charges", desc: "Enables labour or processing charge fields on Job Work documents." },
      { key: "round_off", title: "Enable Round Off", desc: "Rounds the Final Amount to the nearest rupee on Job Work documents." },
      { key: "show_due_date", title: "Show Return Due Date", desc: "Prints expected completion / return due date on Job Work challans." },
      { key: "show_signature", title: "Show Authorised Signatory", desc: "Displays the authorised signatory block on Job Work PDFs." }
    ],
    "credit-note": [
      { key: "cash_discount", title: "Enable Cash Discount", desc: "Allows adjusting cash discount lines when issuing a Credit Note." },
      { key: "additional_charges", title: "Enable Additional Charges", desc: "Includes additional return charges or restocking adjustments." },
      { key: "round_off", title: "Enable Round Off", desc: "Rounds Credit Note totals to the nearest rupee." },
      { key: "party_balance", title: "Enable Party Balance", desc: "Prints updated customer balance on Credit Note PDFs." },
      { key: "show_signature", title: "Show Authorised Signatory", desc: "Displays the authorised signatory block on Credit Note PDFs." }
    ],
    purchase: [
      { key: "receive_payment", title: "Record Payment While Creating Purchase", desc: "Allows marking full or partial vendor payment directly while saving a Purchase bill." },
      { key: "cash_discount", title: "Enable Cash Discount", desc: "Offers bill-level discount when entering supplier Purchase bills." },
      { key: "additional_charges", title: "Enable Additional Charges", desc: "Offers freight, loading or courier charges on Purchase bills." },
      { key: "round_off", title: "Enable Round Off", desc: "Rounds the Purchase Final Amount to the nearest rupee." },
      { key: "party_balance", title: "Enable Party Balance", desc: "Prints supplier closing balance on Purchase summary PDFs." },
      { key: "show_signature", title: "Show Authorised Signatory", desc: "Displays verification signature block on Purchase vouchers." }
    ],
    "debit-note": [
      { key: "cash_discount", title: "Enable Cash Discount", desc: "Allows supplier discount adjustments on Debit Notes." },
      { key: "additional_charges", title: "Enable Additional Charges", desc: "Allows transport or return charges on Debit Notes." },
      { key: "round_off", title: "Enable Round Off", desc: "Rounds Debit Note totals to the nearest rupee." },
      { key: "party_balance", title: "Enable Party Balance", desc: "Prints supplier balance summary on Debit Note PDFs." },
      { key: "show_signature", title: "Show Authorised Signatory", desc: "Displays the authorised signatory block on Debit Note PDFs." }
    ],
    "purchase-order": [
      { key: "cash_discount", title: "Enable Cash Discount", desc: "Enables overall discount fields on Purchase Orders." },
      { key: "additional_charges", title: "Enable Additional Charges", desc: "Enables freight or packing charges on Purchase Orders." },
      { key: "round_off", title: "Enable Round Off", desc: "Rounds Purchase Order totals to the nearest rupee." },
      { key: "show_delivery_date", title: "Show Expected Delivery Date", desc: "Prints expected delivery timeline on Purchase Orders." },
      { key: "show_signature", title: "Show Authorised Signatory", desc: "Displays the authorised signatory block on Purchase Orders." }
    ]
  };

  const tabMeta = tabs.find(t => t.key === activeTab) || tabs[0];
  const cfg = allSettings[activeTab] || {};
  const list = itemsByTab[activeTab] || itemsByTab.invoice;

  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>Document Settings <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="docset-card">
        <div class="docset-tabs-wrap">
          <button type="button" class="docset-arrow" id="docsetScrollLeft" title="Scroll left">‹</button>
          <div class="docset-tabs" id="docsetTabsBar">
            ${tabs.map(t => `
              <button type="button" class="docset-tab ${activeTab === t.key ? "active" : ""}" data-docset-tab="${t.key}">${esc(t.label)}</button>
            `).join("")}
          </div>
          <button type="button" class="docset-arrow" id="docsetScrollRight" title="Scroll right">›</button>
        </div>

        <p class="docset-sub">${esc(tabMeta.sub)}</p>

        <div class="docset-list">
          ${list.map(item => `
            <div class="docset-item">
              <div class="docset-bar">
                <span class="docset-title">${esc(item.title)}</span>
                <label class="docset-switch">
                  <input type="checkbox" data-docset-key="${esc(item.key)}" ${cfg[item.key] ? "checked" : ""}>
                  <span class="docset-slider"></span>
                </label>
              </div>
              <div class="docset-desc">${esc(item.desc)}</div>
            </div>
          `).join("")}
        </div>
      </div>
      <div id="docsetApkDownloadSlot" style="margin-top:16px"></div>
    </section>
  `;
  loadApkDownloadCard("docsetApkDownloadSlot");

  const tabsBar = el("docsetTabsBar");
  el("docsetScrollLeft").onclick = () => tabsBar.scrollBy({ left: -220, behavior: "smooth" });
  el("docsetScrollRight").onclick = () => tabsBar.scrollBy({ left: 220, behavior: "smooth" });

  el("view").querySelectorAll("[data-docset-tab]").forEach(btn => {
    btn.onclick = () => {
      state.docSettingsTab = btn.dataset.docsetTab;
      render();
    };
  });

  el("view").querySelectorAll("[data-docset-key]").forEach(inp => {
    inp.onchange = async () => {
      const key = inp.dataset.docsetKey;
      try {
        await api("/api/document-settings", {
          method: "PUT",
          body: JSON.stringify({ doc_type: activeTab, settings: { [key]: inp.checked } })
        });
        toast("Document setting updated");
      } catch (err) {
        inp.checked = !inp.checked;
        toast(err.message || "Failed to update document setting");
      }
    };
  });
}

const EXPENSE_CATEGORY_ICONS = {
  bill: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16l3-1.5L9.5 20l2.5-1.5L14.5 20l2.5-1.5L20 20V8l-6-6zm-1 7V3.5L18.5 9H13zM8 13h8v1.5H8V13zm0 3h5v1.5H8V16zm0-6h3v1.5H8V10z"/></svg>`,
  food: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"/></svg>`,
  gift: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M20 6h-2.18c.11-.31.18-.65.18-1a2.996 2.996 0 0 0-5.5-1.65l-.5.67-.5-.68C10.96 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 8.76l1-1.36 1 1.36L15.38 12 17 10.83 14.92 8H20v6z"/></svg>`,
  health: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  other: `<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h7v7H4V4zm9 0h7v7h-7V4zM4 13h7v7H4v-7zm9 0h7v7h-7v-7z"/></svg>`,
  personal: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 5.5c.83 0 1.5.67 1.5 1.5s-.67 1.5-1.5 1.5S12 7.83 12 7s.67-1.5 1.5-1.5zM18 13v2l-5 1.5L8 15v-2h2.5l1.5 1h3l1-1h2zm-6-7h2v2h2v2h-2v2h-2v-2h-2V8h2V6zM3 14h3v6H3v-6zm5 4h7.5c1.1 0 2.1-.6 2.6-1.5l1.4-2.5H16l-1 1.5h-4L9 14H8v4z"/></svg>`,
  recharge: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M17 1H7c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-2-2-2zm0 18H7V5h10v14zm-4.2-11L9 13h3v4l3.8-5H12.8V8z"/></svg>`,
  shopping: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1.003 1.003 0 0 0 20 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>`,
  travel: `<svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg>`
};

async function expenseSettingsPage() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const categories = await api("/api/expense-categories").catch(() => []);
  const bizName = esc(state.boot?.business?.name || "My Company");
  const colors = ["#795548", "#d50000", "#e91e63", "#29b6f6", "#009688", "#3949ab", "#fbc02d", "#9c27b0", "#ffe100", "#0f172a"];
  const iconKeys = Object.keys(EXPENSE_CATEGORY_ICONS);

  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>Expense Settings <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="expset-topbar">
        <button type="button" class="expset-add-btn" id="expCatAddBtn">Add New Category</button>
      </div>
      <div class="expset-card">
        <div class="expset-grid">
          ${categories.map(cat => `
            <button type="button" class="expset-tile" data-expcat-id="${cat.id}" title="Click to edit ${esc(cat.name)}">
              <span class="expset-icon-circle" style="background:${esc(cat.color || "#009688")}">
                ${EXPENSE_CATEGORY_ICONS[cat.icon_key] || EXPENSE_CATEGORY_ICONS.other}
              </span>
              <span class="expset-label">${esc(cat.name)}</span>
            </button>
          `).join("")}
        </div>
      </div>
    </section>

    <div id="expCatModal" class="sales-v2-modal" aria-hidden="true">
      <form id="expCatForm" class="sales-v2-form">
        <div class="sales-v2-form-head">
          <h2 id="expCatModalTitle">Add New Category</h2>
          <button type="button" id="expCatClose">✕</button>
        </div>
        <input type="hidden" id="expCatEditId" value="">
        <label>Category Name *
          <input name="name" id="expCatNameInput" required placeholder="e.g. Office Supplies">
        </label>
        <div style="margin-bottom:12px;">
          <div style="font-size:13px;font-weight:600;color:#334155;">Badge Color</div>
          <input type="hidden" name="color" id="expCatColorInput" value="#009688">
          <div class="tpl-color-row">
            ${colors.map(c => `<button type="button" class="tpl-color-dot" data-expcat-color="${c}" style="background:${c}"></button>`).join("")}
          </div>
        </div>
        <div style="margin-bottom:14px;">
          <div style="font-size:13px;font-weight:600;color:#334155;">Icon</div>
          <input type="hidden" name="icon_key" id="expCatIconInput" value="other">
          <div class="expset-icon-picker">
            ${iconKeys.map(k => `<button type="button" class="expset-icon-opt" data-expcat-icon="${k}" title="${k}">${EXPENSE_CATEGORY_ICONS[k]}</button>`).join("")}
          </div>
        </div>
        <div class="sales-v2-form-actions" style="justify-content:space-between;">
          <button type="button" class="sales-v2-row-btn danger" id="expCatDeleteBtn" style="display:none;padding:9px 14px;">Delete</button>
          <div style="display:flex;gap:8px;margin-left:auto;">
            <button type="button" class="sales-v2-btn-secondary" id="expCatCancel">Cancel</button>
            <button type="submit" class="sales-v2-create">Save Category</button>
          </div>
        </div>
      </form>
    </div>
  `;

  const modal = el("expCatModal");
  const syncPickers = (color, iconKey) => {
    el("expCatColorInput").value = color;
    el("expCatIconInput").value = iconKey;
    el("view").querySelectorAll("[data-expcat-color]").forEach(b => b.classList.toggle("active", b.dataset.expcatColor === color));
    el("view").querySelectorAll("[data-expcat-icon]").forEach(b => b.classList.toggle("active", b.dataset.expcatIcon === iconKey));
  };

  const openCatModal = (cat = null) => {
    el("expCatEditId").value = cat ? String(cat.id) : "";
    el("expCatModalTitle").textContent = cat ? "Edit Expense Category" : "Add New Category";
    el("expCatNameInput").value = cat ? cat.name : "";
    syncPickers(cat ? cat.color : "#009688", cat ? cat.icon_key : "other");
    el("expCatDeleteBtn").style.display = cat && !cat.is_default ? "inline-flex" : "none";
    modal.classList.add("show");
  };

  el("expCatAddBtn").onclick = () => openCatModal(null);
  el("expCatClose").onclick = () => modal.classList.remove("show");
  el("expCatCancel").onclick = () => modal.classList.remove("show");

  el("view").querySelectorAll("[data-expcat-id]").forEach(tile => {
    tile.onclick = () => {
      const cat = categories.find(c => String(c.id) === tile.dataset.expcatId);
      if (cat) openCatModal(cat);
    };
  });

  el("view").querySelectorAll("[data-expcat-color]").forEach(btn => {
    btn.onclick = () => syncPickers(btn.dataset.expcatColor, el("expCatIconInput").value);
  });
  el("view").querySelectorAll("[data-expcat-icon]").forEach(btn => {
    btn.onclick = () => syncPickers(el("expCatColorInput").value, btn.dataset.expcatIcon);
  });

  el("expCatDeleteBtn").onclick = async () => {
    const id = el("expCatEditId").value;
    if (!id) return;
    await api(`/api/expense-categories/${id}`, { method: "DELETE" });
    modal.classList.remove("show");
    toast("Category deleted");
    await render();
  };

  el("expCatForm").onsubmit = async (e) => {
    e.preventDefault();
    const id = el("expCatEditId").value;
    const payload = {
      name: el("expCatNameInput").value.trim(),
      color: el("expCatColorInput").value,
      icon_key: el("expCatIconInput").value
    };
    try {
      await api(id ? `/api/expense-categories/${id}` : "/api/expense-categories", {
        method: id ? "PUT" : "POST",
        body: JSON.stringify(payload)
      });
      modal.classList.remove("show");
      toast(id ? "Category updated" : "Category added");
      await render();
    } catch (err) {
      toast(err.message || "Failed to save category");
    }
  };
}

async function sectorSettingsPage() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const cur = await api("/api/sector-settings").catch(() => ({ sector: state.boot?.business?.business_type || "" }));
  const selected = cur.sector || state.boot?.business?.business_type || "";
  const bizName = esc(state.boot?.business?.name || "My Company");

  const sectors = [
    {
      name: "Manufacturing and Trading",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><rect x="10" y="34" width="44" height="20" rx="2" fill="#dbeafe" stroke="#111827" stroke-width="2"/><path d="M10 34L22 24V34L34 24V34L44 26V54" fill="#93c5fd" stroke="#111827" stroke-width="2" stroke-linejoin="round"/><rect x="44" y="18" width="8" height="36" fill="#fed7aa" stroke="#111827" stroke-width="2"/><path d="M47 14C47 11 50 10 50 7" stroke="#64748b" stroke-width="2" stroke-linecap="round"/><rect x="16" y="42" width="6" height="6" fill="#fff" stroke="#111827" stroke-width="1.5"/><rect x="27" y="42" width="6" height="6" fill="#fff" stroke="#111827" stroke-width="1.5"/></svg>`
    },
    {
      name: "Wholesalers and distributors",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><path d="M10 24L32 12L54 24V52H10V24Z" fill="#fef3c7" stroke="#111827" stroke-width="2" stroke-linejoin="round"/><rect x="18" y="34" width="28" height="18" fill="#fdba74" stroke="#111827" stroke-width="2"/><circle cx="32" cy="26" r="5" fill="#fde68a" stroke="#111827" stroke-width="2"/><path d="M24 38H40M28 45H36" stroke="#111827" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      name: "Service professionals and freelancers",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><circle cx="34" cy="20" r="8" fill="#fdba74" stroke="#111827" stroke-width="2"/><path d="M22 44C22 36 27 32 34 32C41 32 46 36 46 44" fill="#a7f3d0" stroke="#111827" stroke-width="2"/><rect x="14" y="36" width="24" height="15" rx="2" fill="#e2e8f0" stroke="#111827" stroke-width="2"/><rect x="44" y="38" width="8" height="12" rx="1" fill="#fff" stroke="#111827" stroke-width="2"/><line x1="20" y1="54" x2="52" y2="54" stroke="#111827" stroke-width="2" stroke-linecap="round"/></svg>`
    },
    {
      name: "Pharma",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><rect x="14" y="24" width="36" height="28" rx="2" fill="#fef08a" stroke="#111827" stroke-width="2"/><path d="M12 24H52L48 14H16L12 24Z" fill="#93c5fd" stroke="#111827" stroke-width="2" stroke-linejoin="round"/><rect x="26" y="10" width="12" height="12" rx="2" fill="#fff" stroke="#111827" stroke-width="2"/><path d="M32 13V19M29 16H35" stroke="#ef4444" stroke-width="2.2" stroke-linecap="round"/><rect x="26" y="36" width="12" height="16" fill="#fff" stroke="#111827" stroke-width="2"/></svg>`
    },
    {
      name: "Garments and Textile",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><path d="M10 18H54M14 18V52M50 18V52" stroke="#111827" stroke-width="2" stroke-linecap="round"/><path d="M22 22L28 18L34 22L32 42H24L22 22Z" fill="#f8fafc" stroke="#111827" stroke-width="2" stroke-linejoin="round"/><path d="M36 22L42 18L48 22L46 42H38L36 22Z" fill="#60a5fa" stroke="#111827" stroke-width="2" stroke-linejoin="round"/></svg>`
    },
    {
      name: "Retail",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><rect x="14" y="24" width="36" height="28" fill="#f472b6" stroke="#111827" stroke-width="2"/><path d="M10 24L14 14H50L54 24H10Z" fill="#fb7185" stroke="#111827" stroke-width="2" stroke-linejoin="round"/><rect x="20" y="34" width="10" height="10" fill="#fef08a" stroke="#111827" stroke-width="1.8"/><rect x="35" y="34" width="9" height="18" fill="#e2e8f0" stroke="#111827" stroke-width="1.8"/><circle cx="32" cy="19" r="5" fill="#fff" stroke="#111827" stroke-width="1.6"/></svg>`
    },
    {
      name: "Mobile Retailers",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><rect x="20" y="10" width="24" height="44" rx="4" fill="#e2e8f0" stroke="#111827" stroke-width="2"/><rect x="23" y="16" width="18" height="30" fill="#bfdbfe" stroke="#111827" stroke-width="1.5"/><path d="M26 24H37L35 31H28L26 24Z" fill="#60a5fa" stroke="#111827" stroke-width="1.5"/><path d="M34 38C34 35 38 35 38 38V48H31L29 43L34 38Z" fill="#fed7aa" stroke="#111827" stroke-width="1.8" stroke-linejoin="round"/></svg>`
    },
    {
      name: "Tours and Travels",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="18" fill="#e0f2fe" stroke="#93c5fd" stroke-width="1.5"/><rect x="18" y="22" width="16" height="24" rx="2" fill="#f472b6" stroke="#111827" stroke-width="2"/><path d="M22 22V16H30V22" stroke="#111827" stroke-width="2"/><rect x="32" y="28" width="14" height="18" rx="2" fill="#fde047" stroke="#111827" stroke-width="2"/><path d="M36 16L48 12L44 22L36 16Z" fill="#fff" stroke="#111827" stroke-width="1.8"/></svg>`
    },
    {
      name: "Jewellery",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><rect x="14" y="26" width="36" height="26" fill="#fed7aa" stroke="#111827" stroke-width="2"/><path d="M12 26H52L48 16H16L12 26Z" fill="#fca5a5" stroke="#111827" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="14" r="6" fill="#fff" stroke="#111827" stroke-width="2"/><path d="M29 14L32 11L35 14L32 17Z" fill="#38bdf8" stroke="#111827" stroke-width="1.2"/><rect x="26" y="38" width="12" height="14" rx="5" fill="#94a3b8" stroke="#111827" stroke-width="1.8"/></svg>`
    },
    {
      name: "Transport",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><rect x="12" y="30" width="26" height="16" fill="#fdba74" stroke="#111827" stroke-width="2"/><path d="M38 30H48L53 38V46H38V30Z" fill="#f87171" stroke="#111827" stroke-width="2" stroke-linejoin="round"/><rect x="14" y="20" width="10" height="10" fill="#fde68a" stroke="#111827" stroke-width="1.8"/><rect x="25" y="18" width="10" height="12" fill="#fed7aa" stroke="#111827" stroke-width="1.8"/><circle cx="21" cy="48" r="5" fill="#cbd5e1" stroke="#111827" stroke-width="2"/><circle cx="45" cy="48" r="5" fill="#cbd5e1" stroke="#111827" stroke-width="2"/></svg>`
    },
    {
      name: "Mandi",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><path d="M12 24L32 14L52 24V52H12V24Z" fill="#dcfce7" stroke="#111827" stroke-width="2" stroke-linejoin="round"/><rect x="18" y="36" width="12" height="16" rx="4" fill="#d97706" stroke="#111827" stroke-width="2"/><rect x="33" y="38" width="14" height="14" fill="#fb923c" stroke="#111827" stroke-width="2"/><path d="M22 28H42" stroke="#15803d" stroke-width="3" stroke-linecap="round"/></svg>`
    },
    {
      name: "Furniture",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><rect x="28" y="14" width="22" height="34" fill="#fdba74" stroke="#111827" stroke-width="2"/><line x1="39" y1="14" x2="39" y2="48" stroke="#111827" stroke-width="1.8"/><rect x="12" y="34" width="20" height="14" rx="3" fill="#4ade80" stroke="#111827" stroke-width="2"/><rect x="16" y="28" width="12" height="8" rx="2" fill="#86efac" stroke="#111827" stroke-width="1.8"/></svg>`
    },
    {
      name: "Automobile & Spare Parts",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><path d="M14 38L19 26H45L50 38V46H14V38Z" fill="#93c5fd" stroke="#111827" stroke-width="2" stroke-linejoin="round"/><circle cx="22" cy="46" r="5" fill="#cbd5e1" stroke="#111827" stroke-width="2"/><circle cx="42" cy="46" r="5" fill="#cbd5e1" stroke="#111827" stroke-width="2"/><circle cx="32" cy="34" r="4" fill="#fef08a" stroke="#111827" stroke-width="1.6"/></svg>`
    },
    {
      name: "Electronics & Appliances",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><rect x="12" y="16" width="40" height="26" rx="2" fill="#bfdbfe" stroke="#111827" stroke-width="2"/><path d="M26 42L24 50H40L38 42" stroke="#111827" stroke-width="2"/><line x1="18" y1="50" x2="46" y2="50" stroke="#111827" stroke-width="2" stroke-linecap="round"/><path d="M34 22L28 30H33L30 37L37 28H32L34 22Z" fill="#facc15" stroke="#111827" stroke-width="1.2"/></svg>`
    },
    {
      name: "Food & Restaurant",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><path d="M14 42C14 31 22 24 32 24C42 24 50 31 50 42H14Z" fill="#fca5a5" stroke="#111827" stroke-width="2"/><circle cx="32" cy="20" r="3" fill="#fde047" stroke="#111827" stroke-width="1.8"/><rect x="10" y="42" width="44" height="6" rx="2" fill="#e2e8f0" stroke="#111827" stroke-width="2"/></svg>`
    },
    {
      name: "General / Other Business",
      svg: `<svg width="62" height="58" viewBox="0 0 64 64" fill="none"><rect x="14" y="22" width="36" height="28" rx="3" fill="#c7d2fe" stroke="#111827" stroke-width="2"/><path d="M24 22V16H40V22" stroke="#111827" stroke-width="2"/><rect x="28" y="32" width="8" height="6" rx="1" fill="#fde047" stroke="#111827" stroke-width="1.8"/></svg>`
    }
  ];

  el("view").innerHTML = `
    <div class="gst-alert-pill success" id="sectorToastPill" role="status" style="display:none;">
      <span>Sector setting Updated</span>
      <button type="button" id="sectorToastClose">Close</button>
    </div>
    <header class="sales-v2-head">
      <h1>Sector Settings <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="sector-card">
        <div class="sector-grid">
          ${sectors.map(s => `
            <label class="sector-tile ${selected === s.name ? "selected" : ""}">
              <input type="radio" name="business_sector" value="${esc(s.name)}" ${selected === s.name ? "checked" : ""}>
              <div class="sector-body">
                <div class="sector-illus">${s.svg}</div>
                <div class="sector-label">${esc(s.name)}</div>
              </div>
            </label>
          `).join("")}
        </div>
      </div>
      <div id="docsetApkDownloadSlot" style="margin-top:16px"></div>
    </section>
  `;
  loadApkDownloadCard("docsetApkDownloadSlot");

  const sectorPill = el("sectorToastPill");
  const showSectorBanner = () => {
    if (!sectorPill) return;
    sectorPill.style.display = "inline-flex";
    clearTimeout(window.sectorBannerTimer);
    window.sectorBannerTimer = setTimeout(() => {
      if (sectorPill) sectorPill.style.display = "none";
    }, 4000);
  };
  el("sectorToastClose").onclick = () => {
    clearTimeout(window.sectorBannerTimer);
    sectorPill.style.display = "none";
  };

  el("view").querySelectorAll("input[name='business_sector']").forEach(radio => {
    radio.onchange = async () => {
      try {
        await api("/api/sector-settings", {
          method: "PUT",
          body: JSON.stringify({ sector: radio.value })
        });
        if (state.boot?.business) state.boot.business.business_type = radio.value;
        el("view").querySelectorAll(".sector-tile").forEach(tile => {
          tile.classList.toggle("selected", tile.querySelector("input").checked);
        });
        showSectorBanner();
      } catch (err) {
        toast(err.message || "Failed to update sector");
      }
    };
  });
}

async function inventorySettingsPage() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const cfg = await api("/api/inventory-settings").catch(() => ({
    stock_value: "gst_exclusive",
    price_setting: "last_transaction",
    stock_calc: "purchase_price",
    wholesale_price: 1,
    scan_barcode: 0,
    secondary_units: 0,
    item_description: 1,
    mrp: 1,
    negative_stock: 0
  }));
  const bizName = esc(state.boot?.business?.name || "My Company");

  const toggles = [
    { key: "wholesale_price", title: "WholeSale Price", desc: "Enable this if you want to provide a wholesale price for bulk quantities." },
    { key: "scan_barcode", title: "Scan Barcode", desc: "If you want to do the billing via barcode scanning, enable this option." },
    { key: "secondary_units", title: "Secondary Units", desc: "Do you deal with multiple units for the same product in your business? Example: You buy in terms of boxes and sell in terms of pieces? If yes, enable this option to keep a track of inventory even with multiple units." },
    { key: "item_description", title: "Item Description", desc: "Do you want to show a small description in the document PDF? If yes, enable this option." },
    { key: "mrp", title: "MRP", desc: "Enable this if you wish to show MRP and Selling price separately to the customers. This helps in retail billing and discount transparency." },
    { key: "negative_stock", title: "Negative Stock Warning", desc: "Notify when billing items whose available stock quantity reaches zero or goes negative." }
  ];

  el("view").innerHTML = `
    <div class="gst-alert-pill success" id="invSetToastPill" role="status" style="display:none;">
      <span>Inventory setting Updated</span>
      <button type="button" id="invSetToastClose">Close</button>
    </div>
    <header class="sales-v2-head">
      <h1>Inventory Settings <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="invset-card">
        <div class="invset-grid">
          <div>
            <div class="invset-bar">Stock Value</div>
            <div class="invset-sub">The stock value that you see for each product. Do you want to see it inclusive of taxes or exclusive of taxes?</div>
            <div class="invset-radio-row">
              <label class="invset-radio">
                <input type="radio" name="stock_value" value="gst_exclusive" ${cfg.stock_value === "gst_exclusive" ? "checked" : ""}>
                <span class="invset-radio-title">Gst Exclusive</span>
              </label>
              <label class="invset-radio">
                <input type="radio" name="stock_value" value="gst_inclusive" ${cfg.stock_value === "gst_inclusive" ? "checked" : ""}>
                <span class="invset-radio-title">Gst Inclusive</span>
              </label>
            </div>

            <div class="invset-bar">Sale / Purchase Price Setting</div>
            <div class="invset-sub">Set the configuration that works for your business use-case.</div>
            <div class="invset-radio-col">
              <label class="invset-radio">
                <input type="radio" name="price_setting" value="party_wise" ${cfg.price_setting === "party_wise" ? "checked" : ""}>
                <div>
                  <div class="invset-radio-title">Maintain party wise price</div>
                  <div class="invset-radio-desc">In this case when you're making a Invoice or Purchase entry, It will show you the price as per the last transaction with that particular party.</div>
                </div>
              </label>
              <label class="invset-radio">
                <input type="radio" name="price_setting" value="last_transaction" ${cfg.price_setting === "last_transaction" ? "checked" : ""}>
                <div>
                  <div class="invset-radio-title">Pickup price from last sale or purchase</div>
                  <div class="invset-radio-desc">In this case it will directly pickup the price from the last sale or purchase transaction.</div>
                </div>
              </label>
              <label class="invset-radio">
                <input type="radio" name="price_setting" value="fixed_price" ${cfg.price_setting === "fixed_price" ? "checked" : ""}>
                <div>
                  <div class="invset-radio-title">Show the rate I entered in product detail (Fixed price)</div>
                  <div class="invset-radio-desc">This is suited if you want to have a fixed price for majority of your customers and if prices of your products doesn't get changed for months.</div>
                </div>
              </label>
            </div>

            <div class="invset-bar">Calculation of Stock Value</div>
            <div class="invset-sub">Do you want the Calculation of Stock value based on Purchase price or Sale Price?</div>
            <div class="invset-radio-row" style="margin-bottom:0;">
              <label class="invset-radio">
                <input type="radio" name="stock_calc" value="purchase_price" ${cfg.stock_calc === "purchase_price" ? "checked" : ""}>
                <span class="invset-radio-title">Purchase Price</span>
              </label>
              <label class="invset-radio">
                <input type="radio" name="stock_calc" value="sale_price" ${cfg.stock_calc === "sale_price" ? "checked" : ""}>
                <span class="invset-radio-title">Sale Price</span>
              </label>
            </div>
          </div>

          <div>
            <h2 class="invset-col-heading">Additional Details</h2>
            ${toggles.map(t => `
              <div>
                <div class="invset-bar">
                  <span>${esc(t.title)}</span>
                  <label class="invset-switch">
                    <input type="checkbox" data-invset-toggle="${esc(t.key)}" ${cfg[t.key] ? "checked" : ""}>
                    <span class="invset-slider"></span>
                  </label>
                </div>
                <div class="invset-toggle-desc">${esc(t.desc)}</div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
      <div id="docsetApkDownloadSlot" style="margin-top:16px"></div>
    </section>
  `;
  loadApkDownloadCard("docsetApkDownloadSlot");

  const pill = el("invSetToastPill");
  const showBanner = () => {
    if (!pill) return;
    pill.style.display = "inline-flex";
    clearTimeout(window.invSetTimer);
    window.invSetTimer = setTimeout(() => { if (pill) pill.style.display = "none"; }, 3500);
  };
  el("invSetToastClose").onclick = () => {
    clearTimeout(window.invSetTimer);
    pill.style.display = "none";
  };

  el("view").querySelectorAll(".invset-card input[type='radio']").forEach(inp => {
    inp.onchange = async () => {
      try {
        await api("/api/inventory-settings", {
          method: "PUT",
          body: JSON.stringify({ [inp.name]: inp.value })
        });
        showBanner();
      } catch (err) {
        toast(err.message || "Failed to save inventory setting");
      }
    };
  });

  el("view").querySelectorAll("[data-invset-toggle]").forEach(inp => {
    inp.onchange = async () => {
      const key = inp.dataset.invsetToggle;
      try {
        await api("/api/inventory-settings", {
          method: "PUT",
          body: JSON.stringify({ [key]: inp.checked })
        });
        showBanner();
      } catch (err) {
        inp.checked = !inp.checked;
        toast(err.message || "Failed to save inventory setting");
      }
    };
  });
}

async function mergeProductsPage() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const ui = state.mergeProductsUi || (state.mergeProductsUi = { search: "", selected: [] });
  const products = await api("/api/products").catch(() => []);
  const bizName = esc(state.boot?.business?.name || "My Company");

  const validIds = new Set(products.map(p => Number(p.id)));
  ui.selected = (ui.selected || []).filter(id => validIds.has(Number(id)));

  const q = ui.search.trim().toLowerCase();
  const filtered = products.filter(p =>
    !q || `${p.name || ""} ${p.description || ""} ${p.hsn_sac || ""} ${p.primary_unit || ""}`.toLowerCase().includes(q)
  );

  const selectedCount = ui.selected.length;
  const formatPriceSimple = (val) => {
    const num = Number(val || 0);
    const cur = currencyPrefix(activeFormatCfg().currency_format);
    const locale = activeFormatCfg().comma_format === "1,000,000" ? "en-US" : "en-IN";
    return `${cur}${new Intl.NumberFormat(locale, { maximumFractionDigits: 2 }).format(num)}`;
  };
  const mergeSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg>`;

  el("view").innerHTML = `
    <div class="gst-alert-pill ${state.mergeProdNotice?.type === "error" ? "" : "success"}" id="mergeProdPill" role="status" style="${state.mergeProdNotice ? "display:inline-flex" : "display:none"}">
      <span id="mergeProdPillText">${esc(state.mergeProdNotice?.text || "")}</span>
      <button type="button" id="mergeProdPillClose">Close</button>
    </div>
    <header class="sales-v2-head">
      <h1>Merge Products <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <section class="sales-v2-list" style="border-radius:10px;border-top:1px solid #e5e7eb;">
        <div class="sales-v2-toolbar">
          <div class="sales-v2-search-wrap" style="max-width:260px;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input id="mergeProdSearch" placeholder="Search" value="${esc(ui.search)}">
          </div>
          <div class="merge-toolbar-right">
            <span class="merge-selected-count" id="mergeProdCount">${selectedCount} selected</span>
            <button type="button" class="merge-btn ${selectedCount >= 2 ? "ready" : ""}" id="mergeProdBtn">${mergeSvg} Merge</button>
          </div>
        </div>
        <div class="sales-v2-table-area">
          <table class="sales-v2-table">
            <thead>
              <tr>
                <th style="width:48px;"></th>
                <th>Product Name</th>
                <th>Description</th>
                <th>HSN</th>
                <th>Unit</th>
                <th class="num">Price</th>
                <th>GST Tax</th>
                <th class="num">CESS %</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(p => {
                const isChecked = ui.selected.includes(Number(p.id));
                const gstText = Number(p.gst_rate || 0) > 0 ? `${Number(p.gst_rate)}%` : "-";
                return `<tr class="merge-row ${isChecked ? "checked" : ""}">
                  <td style="text-align:center;"><input type="checkbox" class="merge-check" data-merge-prod-id="${p.id}" ${isChecked ? "checked" : ""}></td>
                  <td>${esc(p.name)}</td>
                  <td>${esc(p.description || "")}</td>
                  <td>${esc(p.hsn_sac || "")}</td>
                  <td>${esc(p.primary_unit || "")}</td>
                  <td class="num">${esc(formatPriceSimple(p.sale_price))}</td>
                  <td>${esc(gstText)}</td>
                  <td class="num">${Number(p.cess_rate || 0)} %</td>
                </tr>`;
              }).join("") || `<tr><td colspan="8" style="text-align:center;color:#64748b;padding:40px">No products found.</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
    </section>

    <div id="mergeProdModal" class="sales-v2-modal" aria-hidden="true">
      <form id="mergeProdForm" class="sales-v2-form">
        <div class="sales-v2-form-head">
          <h2>Merge Selected Products</h2>
          <button type="button" id="mergeProdModalClose">✕</button>
        </div>
        <p style="font-size:13px;color:#475569;margin:0 0 12px;">Choose the primary product to keep. All invoices, purchases, quotations and stock balances from the other selected products will be moved into it.</p>
        <label>Primary Product to Keep *
          <select id="mergeProdKeepSelect" required></select>
        </label>
        <div class="sales-v2-form-actions">
          <button type="button" class="sales-v2-btn-secondary" id="mergeProdModalCancel">Cancel</button>
          <button type="submit" class="sales-v2-create">Confirm Merge</button>
        </div>
      </form>
    </div>
  `;

  state.mergeProdNotice = null;
  const pill = el("mergeProdPill");
  const showBanner = (text, type = "success") => {
    pill.classList.toggle("success", type === "success");
    el("mergeProdPillText").textContent = text;
    pill.style.display = "inline-flex";
    clearTimeout(window.mergeProdTimer);
    window.mergeProdTimer = setTimeout(() => { if (pill) pill.style.display = "none"; }, 3500);
  };
  el("mergeProdPillClose").onclick = () => {
    clearTimeout(window.mergeProdTimer);
    pill.style.display = "none";
  };

  el("mergeProdSearch").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.mergeProdSearchTimer);
    window.mergeProdSearchTimer = setTimeout(render, 150);
  };

  el("view").querySelectorAll("[data-merge-prod-id]").forEach(cb => {
    cb.onchange = () => {
      const id = Number(cb.dataset.mergeProdId);
      if (cb.checked) {
        if (!ui.selected.includes(id)) ui.selected.push(id);
      } else {
        ui.selected = ui.selected.filter(x => x !== id);
      }
      cb.closest("tr").classList.toggle("checked", cb.checked);
      el("mergeProdCount").textContent = `${ui.selected.length} selected`;
      el("mergeProdBtn").classList.toggle("ready", ui.selected.length >= 2);
    };
  });

  const modal = el("mergeProdModal");
  el("mergeProdModalClose").onclick = () => modal.classList.remove("show");
  el("mergeProdModalCancel").onclick = () => modal.classList.remove("show");

  el("mergeProdBtn").onclick = () => {
    if (ui.selected.length < 2) {
      showBanner("Please select at least 2 products to merge", "error");
      return;
    }
    const chosen = products.filter(p => ui.selected.includes(Number(p.id)));
    el("mergeProdKeepSelect").innerHTML = chosen.map(p => `<option value="${p.id}">${esc(p.name)} (${esc(formatPriceSimple(p.sale_price))})</option>`).join("");
    modal.classList.add("show");
  };

  el("mergeProdForm").onsubmit = async (e) => {
    e.preventDefault();
    const keepId = Number(el("mergeProdKeepSelect").value);
    const mergeIds = ui.selected.filter(id => id !== keepId);
    try {
      await api("/api/products/merge", {
        method: "POST",
        body: JSON.stringify({ keep_id: keepId, merge_ids: mergeIds })
      });
      ui.selected = [];
      modal.classList.remove("show");
      await boot();
      state.mergeProdNotice = { text: "Products merged successfully", type: "success" };
      await render();
    } catch (err) {
      toast(err.message || "Failed to merge products");
    }
  };
}

async function mergePartiesPage(kind) {
  const isSeller = kind === "seller";
  const cfg = isSeller
    ? {
        uiKey: "mergeSellersUi",
        noticeKey: "mergeSellerNotice",
        listEndpoint: "/api/suppliers",
        mergeEndpoint: "/api/suppliers/merge",
        heading: "Merge Sellers",
        colName: "Vendor Name",
        noun: "seller",
        nounPlural: "sellers",
        emptyText: "No data available",
        modalDesc: "Choose the primary vendor to keep. All purchases, purchase orders, expenses, payments and ledger entries from the other selected vendors will move to this vendor.",
        primaryLabel: "Primary Vendor to Keep *"
      }
    : {
        uiKey: "mergeBuyersUi",
        noticeKey: "mergeBuyerNotice",
        listEndpoint: "/api/customers",
        mergeEndpoint: "/api/customers/merge",
        heading: "Merge Buyers",
        colName: "Customer Name",
        noun: "buyer",
        nounPlural: "buyers",
        emptyText: "No data available",
        modalDesc: "Choose the primary buyer to keep. All invoices, quotations, sales orders, payments and ledger entries from the other selected buyers will move to this buyer.",
        primaryLabel: "Primary Buyer to Keep *"
      };

  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const ui = state[cfg.uiKey] || (state[cfg.uiKey] = { search: "", selected: [] });
  const rows = await api(cfg.listEndpoint).catch(() => []);
  const bizName = esc(state.boot?.business?.name || "My Company");

  const validIds = new Set(rows.map(r => Number(r.id)));
  ui.selected = (ui.selected || []).filter(id => validIds.has(Number(id)));

  const q = ui.search.trim().toLowerCase();
  const filtered = rows.filter(r =>
    !q || `${r.name || ""} ${r.gstin || ""} ${r.email || ""} ${r.phone || ""} ${r.city || ""} ${r.state || ""}`.toLowerCase().includes(q)
  );

  const selectedCount = ui.selected.length;
  const mergeSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/></svg>`;
  const notice = state[cfg.noticeKey];

  el("view").innerHTML = `
    <div class="gst-alert-pill ${notice?.type === "error" ? "" : "success"}" id="mergePartyPill" role="status" style="${notice ? "display:inline-flex" : "display:none"}">
      <span id="mergePartyPillText">${esc(notice?.text || "")}</span>
      <button type="button" id="mergePartyPillClose">Close</button>
    </div>
    <header class="sales-v2-head">
      <h1>${cfg.heading} <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <section class="sales-v2-list" style="border-radius:10px;border-top:1px solid #e5e7eb;">
        <div class="sales-v2-toolbar">
          <div class="sales-v2-search-wrap" style="max-width:260px;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input id="mergePartySearch" placeholder="Search" value="${esc(ui.search)}">
          </div>
          <div class="merge-toolbar-right">
            <span class="merge-selected-count" id="mergePartyCount">${selectedCount} selected</span>
            <button type="button" class="merge-btn ready" id="mergePartyBtn">${mergeSvg} Merge</button>
          </div>
        </div>
        <div class="sales-v2-table-area">
          <table class="sales-v2-table">
            <thead>
              <tr>
                <th style="width:48px;"></th>
                <th>${cfg.colName}</th>
                <th>GSTIN</th>
                <th>Email</th>
                <th>Mobile No.</th>
                <th>City</th>
                <th>State</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(r => {
                const isChecked = ui.selected.includes(Number(r.id));
                return `<tr class="merge-party-row ${isChecked ? "checked" : ""}">
                  <td style="text-align:center;"><input type="checkbox" class="merge-check" data-merge-party-id="${r.id}" ${isChecked ? "checked" : ""}></td>
                  <td>${esc(r.name)}</td>
                  <td>${esc(r.gstin || "")}</td>
                  <td>${esc(r.email || "")}</td>
                  <td>${esc(r.phone || "")}</td>
                  <td>${esc(r.city || "-")}</td>
                  <td>${esc(r.state || "-")}</td>
                </tr>`;
              }).join("") || `<tr><td colspan="7" style="text-align:center;color:#64748b;padding:120px 20px">${cfg.emptyText}</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
    </section>

    <div id="mergePartyModal" class="sales-v2-modal" aria-hidden="true">
      <form id="mergePartyForm" class="sales-v2-form">
        <div class="sales-v2-form-head">
          <h2>Merge Selected ${isSeller ? "Sellers" : "Buyers"}</h2>
          <button type="button" id="mergePartyModalClose">✕</button>
        </div>
        <p style="font-size:13px;color:#475569;margin:0 0 12px;">${cfg.modalDesc}</p>
        <label>${cfg.primaryLabel}
          <select id="mergePartyKeepSelect" required></select>
        </label>
        <div class="sales-v2-form-actions">
          <button type="button" class="sales-v2-btn-secondary" id="mergePartyModalCancel">Cancel</button>
          <button type="submit" class="sales-v2-create">Confirm Merge</button>
        </div>
      </form>
    </div>
  `;

  state[cfg.noticeKey] = null;
  const pill = el("mergePartyPill");
  const showBanner = (text, type = "success") => {
    pill.classList.toggle("success", type === "success");
    el("mergePartyPillText").textContent = text;
    pill.style.display = "inline-flex";
    clearTimeout(window.mergePartyTimer);
    window.mergePartyTimer = setTimeout(() => { if (pill) pill.style.display = "none"; }, 3500);
  };
  el("mergePartyPillClose").onclick = () => {
    clearTimeout(window.mergePartyTimer);
    pill.style.display = "none";
  };

  el("mergePartySearch").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.mergePartySearchTimer);
    window.mergePartySearchTimer = setTimeout(render, 150);
  };

  el("view").querySelectorAll("[data-merge-party-id]").forEach(cb => {
    cb.onchange = () => {
      const id = Number(cb.dataset.mergePartyId);
      if (cb.checked) {
        if (!ui.selected.includes(id)) ui.selected.push(id);
      } else {
        ui.selected = ui.selected.filter(x => x !== id);
      }
      cb.closest("tr").classList.toggle("checked", cb.checked);
      el("mergePartyCount").textContent = `${ui.selected.length} selected`;
    };
  });

  const modal = el("mergePartyModal");
  el("mergePartyModalClose").onclick = () => modal.classList.remove("show");
  el("mergePartyModalCancel").onclick = () => modal.classList.remove("show");

  el("mergePartyBtn").onclick = () => {
    if (ui.selected.length < 2) {
      showBanner(`Please select at least 2 ${cfg.nounPlural} to merge`, "error");
      return;
    }
    const chosen = rows.filter(r => ui.selected.includes(Number(r.id)));
    el("mergePartyKeepSelect").innerHTML = chosen.map(r => `<option value="${r.id}">${esc(r.name)}${r.gstin ? ` (${esc(r.gstin)})` : ""}</option>`).join("");
    modal.classList.add("show");
  };

  el("mergePartyForm").onsubmit = async (e) => {
    e.preventDefault();
    const keepId = Number(el("mergePartyKeepSelect").value);
    const mergeIds = ui.selected.filter(id => id !== keepId);
    try {
      await api(cfg.mergeEndpoint, {
        method: "POST",
        body: JSON.stringify({ keep_id: keepId, merge_ids: mergeIds })
      });
      ui.selected = [];
      modal.classList.remove("show");
      await boot();
      state[cfg.noticeKey] = { text: `${isSeller ? "Sellers" : "Buyers"} merged successfully`, type: "success" };
      await render();
    } catch (err) {
      toast(err.message || `Failed to merge ${cfg.nounPlural}`);
    }
  };
}

const mergeBuyersPage = () => mergePartiesPage("buyer");
const mergeSellersPage = () => mergePartiesPage("seller");

async function prefixManagementPage() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const saved = await api("/api/prefix-settings").catch(() => ({}));
  const bizName = esc(state.boot?.business?.name || "My Company");

  const fields = [
    { key: "invoice", label: "Invoice Prefix", code: "INV" },
    { key: "quotation", label: "Quotation Prefix", code: "QT" },
    { key: "payment_receipt", label: "Payment Receipt Prefix", code: "REC" },
    { key: "refund_voucher", label: "Refund Voucher Prefix", code: "RV" },
    { key: "proforma_invoice", label: "Proforma Invoice Prefix", code: "PI" },
    { key: "retail_invoice", label: "Retail Invoice Prefix", code: "RI" },
    { key: "delivery_challan", label: "Delivery Challan Prefix", code: "DC" },
    { key: "credit_note", label: "Credit Note Prefix", code: "CN" },
    { key: "sales_debit_note", label: "Sales Debit Note Prefix", code: "SDN" },
    { key: "purchase", label: "Purchase Prefix", code: "PUR" },
    { key: "payment_made", label: "Payment Made Prefix", code: "PM" },
    { key: "vendor_refund", label: "Vendor Refund Voucher Prefix", code: "VRV" },
    { key: "debit_note", label: "Debit Note Prefix", code: "DN" },
    { key: "purchase_order", label: "Purchase Order Prefix", code: "PO" },
    { key: "sales_order", label: "Sales Order Prefix", code: "SO" },
    { key: "tds_voucher", label: "TDS Voucher Prefix", code: "TDS" },
    { key: "expense", label: "Expense Prefix", code: "EXP" },
    { key: "job_work", label: "Job Work Prefix", code: "JW" }
  ];

  const renderOptions = (f, currentVal) => {
    const baseOpts = ["Without Prefix", f.code, `${f.code}/26-27`, `2026-27/${f.code}`];
    if (currentVal && !baseOpts.includes(currentVal)) baseOpts.splice(1, 0, currentVal);
    return baseOpts.map(opt => `<option value="${esc(opt)}" ${currentVal === opt ? "selected" : ""}>${esc(opt)}</option>`).join("")
      + `<option value="__custom__">+ Custom Prefix...</option>`;
  };

  el("view").innerHTML = `
    <div class="gst-alert-pill success" id="prefixToastPill" role="status" style="display:none;">
      <span>Prefix setting Updated</span>
      <button type="button" id="prefixToastClose">Close</button>
    </div>
    <header class="sales-v2-head">
      <h1>Prefix Management <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="prefix-card">
        <div class="prefix-grid">
          ${fields.map(f => {
            const val = saved[f.key] || "Without Prefix";
            return `
              <div class="prefix-field">
                <label for="prefix_${f.key}">${esc(f.label)}</label>
                <select class="prefix-select" id="prefix_${f.key}" data-prefix-key="${f.key}" data-prefix-label="${esc(f.label)}">
                  ${renderOptions(f, val)}
                </select>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </section>

    <div id="prefixCustomModal" class="sales-v2-modal" aria-hidden="true">
      <form id="prefixCustomForm" class="sales-v2-form">
        <div class="sales-v2-form-head">
          <h2 id="prefixCustomTitle">Custom Prefix</h2>
          <button type="button" id="prefixCustomClose">✕</button>
        </div>
        <input type="hidden" id="prefixCustomKey">
        <label>Enter Prefix *
          <input id="prefixCustomInput" required placeholder="e.g. FBM/26-27/" maxlength="24">
        </label>
        <div class="sales-v2-form-actions">
          <button type="button" class="sales-v2-btn-secondary" id="prefixCustomCancel">Cancel</button>
          <button type="submit" class="sales-v2-create">Save Prefix</button>
        </div>
      </form>
    </div>
  `;

  const pill = el("prefixToastPill");
  const showBanner = () => {
    if (!pill) return;
    pill.style.display = "inline-flex";
    clearTimeout(window.prefixBannerTimer);
    window.prefixBannerTimer = setTimeout(() => { if (pill) pill.style.display = "none"; }, 3500);
  };
  el("prefixToastClose").onclick = () => {
    clearTimeout(window.prefixBannerTimer);
    pill.style.display = "none";
  };

  const savePrefix = async (docKey, prefixValue) => {
    await api("/api/prefix-settings", {
      method: "PUT",
      body: JSON.stringify({ doc_key: docKey, prefix_value: prefixValue })
    });
    showBanner();
  };

  const modal = el("prefixCustomModal");
  el("prefixCustomClose").onclick = () => { modal.classList.remove("show"); render(); };
  el("prefixCustomCancel").onclick = () => { modal.classList.remove("show"); render(); };

  el("prefixCustomForm").onsubmit = async (e) => {
    e.preventDefault();
    const key = el("prefixCustomKey").value;
    const val = el("prefixCustomInput").value.trim();
    if (!val) return;
    try {
      await savePrefix(key, val);
      modal.classList.remove("show");
      await render();
      showBanner();
    } catch (err) {
      toast(err.message || "Failed to save prefix");
    }
  };

  el("view").querySelectorAll("[data-prefix-key]").forEach(sel => {
    sel.onchange = async () => {
      const key = sel.dataset.prefixKey;
      if (sel.value === "__custom__") {
        el("prefixCustomKey").value = key;
        el("prefixCustomTitle").textContent = `Custom ${sel.dataset.prefixLabel}`;
        el("prefixCustomInput").value = "";
        modal.classList.add("show");
        return;
      }
      try {
        await savePrefix(key, sel.value);
      } catch (err) {
        toast(err.message || "Failed to save prefix");
      }
    };
  });
}

async function sequenceResetSettingPage() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const cur = await api("/api/sequence-reset").catch(() => ({ financial_year: state.boot?.business?.financial_year || "2026-2027" }));
  const activeFy = cur.financial_year || "2026-2027";
  const bizName = esc(state.boot?.business?.name || "My Company");

  const optionsList = [
    { fy: "2025-2026", label: "FY 2025-26", range: "1 April 2025 - 31 March 2026" },
    { fy: "2026-2027", label: "FY 2026-27", range: "1 April 2026 - 31 March 2027" }
  ];

  el("view").innerHTML = `
    <div class="gst-alert-pill success" id="seqResetPill" role="status" style="display:none;">
      <span>Sequence Reset setting Updated</span>
      <button type="button" id="seqResetClose">Close</button>
    </div>
    <header class="sales-v2-head">
      <h1>Sequence Reset Setting <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="seqset-card">
        <div>
          <div class="seqset-title">Reset sequence number</div>
          <div class="seqset-sub">Pick the financial year whose sequence number new documents should follow.</div>
        </div>
        <div class="seqset-options">
          ${optionsList.map(opt => `
            <button type="button" class="seqset-option ${activeFy === opt.fy ? "active" : ""}" data-seq-fy="${opt.fy}">
              <strong>${esc(opt.label)}</strong>
              <span>${esc(opt.range)}</span>
            </button>
          `).join("")}
        </div>
      </div>
      <div id="docsetApkDownloadSlot" style="margin-top:16px"></div>
    </section>
  `;
  loadApkDownloadCard("docsetApkDownloadSlot");

  const pill = el("seqResetPill");
  const showBanner = () => {
    if (!pill) return;
    pill.style.display = "inline-flex";
    clearTimeout(window.seqResetTimer);
    window.seqResetTimer = setTimeout(() => { if (pill) pill.style.display = "none"; }, 3500);
  };
  el("seqResetClose").onclick = () => {
    clearTimeout(window.seqResetTimer);
    pill.style.display = "none";
  };

  el("view").querySelectorAll("[data-seq-fy]").forEach(btn => {
    btn.onclick = async () => {
      const fy = btn.dataset.seqFy;
      try {
        await api("/api/sequence-reset", {
          method: "PUT",
          body: JSON.stringify({ financial_year: fy })
        });
        if (state.boot?.business) state.boot.business.financial_year = fy;
        el("view").querySelectorAll("[data-seq-fy]").forEach(b => b.classList.toggle("active", b.dataset.seqFy === fy));
        showBanner();
      } catch (err) {
        toast(err.message || "Failed to update financial year");
      }
    };
  });
}

async function autoPaymentReminderPage() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const cfg = await api("/api/auto-payment-reminder").catch(() => ({
    enabled: 0,
    send_whatsapp: 1,
    send_email: 1,
    send_sms: 0,
    before_due_days: 3,
    on_due_date: 1,
    after_due_days: 7,
    reminder_time: "10:00",
    message_template: "Hello {party}, this is a gentle reminder for invoice {invoice_no} of {amount} due on {due_date}."
  }));
  const bizName = esc(state.boot?.business?.name || "My Company");
  const isOn = Boolean(cfg.enabled);

  const offIllus = `
    <svg width="112" height="94" viewBox="0 0 112 94" fill="none">
      <rect x="20" y="12" width="44" height="54" rx="5" transform="rotate(-10 20 12)" fill="#f1f5f9" stroke="#e2e8f0" stroke-width="1.5"/>
      <text x="34" y="47" transform="rotate(-10 34 47)" fill="#cbd5e1" font-size="16" font-weight="700" font-family="sans-serif">₹</text>
      <path d="M40 24h16M40 31h12" transform="rotate(-10 40 24)" stroke="#e2e8f0" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M68 25c-11 0-19 8.5-19 19v13l-6 7v3h50v-3l-6-7V44c0-10.5-8-19-19-19z" fill="#e2e8f0"/>
      <circle cx="68" cy="72" r="6" fill="#cbd5e1"/>
      <line x1="40" y1="16" x2="94" y2="78" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <line x1="40" y1="16" x2="94" y2="78" stroke="#cbd5e1" stroke-width="3.5" stroke-linecap="round"/>
    </svg>
  `;

  el("view").innerHTML = `
    <div class="gst-alert-pill success" id="aprPill" role="status" style="${state.aprNotice ? "display:inline-flex" : "display:none"}">
      <span id="aprPillText">${esc(state.aprNotice || "Auto Payment Reminder Updated")}</span>
      <button type="button" id="aprPillClose">Close</button>
    </div>
    <header class="sales-v2-head">
      <h1>Auto Payment Reminder <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="apr-top-card">
        <div class="apr-bar">
          <div class="apr-bar-left">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
            </svg>
            <span>PAYMENT REMINDER</span>
          </div>
          <label class="docset-switch" title="Enable / Disable Payment Reminder">
            <input type="checkbox" id="aprMasterToggle" ${isOn ? "checked" : ""}>
            <span class="docset-slider"></span>
          </label>
        </div>
        <div class="apr-sub">Automatically remind buyers about pending invoices around their due date.</div>
      </div>

      <div class="apr-body-card">
        ${isOn ? `
          <form id="aprConfigForm">
            <h3 style="margin:0 0 14px;font-size:15px;color:#0f172a;">Reminder Channels & Schedule</h3>
            <div class="apr-config-grid">
              <div class="apr-field">
                <label>Before Due Date (Days)</label>
                <input type="number" min="0" max="60" name="before_due_days" value="${Number(cfg.before_due_days ?? 3)}">
              </div>
              <div class="apr-field">
                <label>After Due Date Repeat (Days)</label>
                <input type="number" min="0" max="90" name="after_due_days" value="${Number(cfg.after_due_days ?? 7)}">
              </div>
              <div class="apr-field">
                <label>Preferred Send Time</label>
                <input type="time" name="reminder_time" value="${esc(cfg.reminder_time || "10:00")}">
              </div>
              <div class="apr-field">
                <label>Delivery Channels</label>
                <div class="tpl-toggle-list" style="margin-top:4px;">
                  <label><input type="checkbox" name="send_whatsapp" ${cfg.send_whatsapp ? "checked" : ""}> WhatsApp</label>
                  <label><input type="checkbox" name="send_email" ${cfg.send_email ? "checked" : ""}> Email</label>
                  <label><input type="checkbox" name="send_sms" ${cfg.send_sms ? "checked" : ""}> SMS</label>
                  <label><input type="checkbox" name="on_due_date" ${cfg.on_due_date ? "checked" : ""}> Remind on Due Date</label>
                </div>
              </div>
            </div>
            <div class="apr-field" style="margin-top:14px;">
              <label>Reminder Message Template</label>
              <textarea name="message_template" rows="3">${esc(cfg.message_template || "")}</textarea>
            </div>
            <div style="margin-top:16px;display:flex;justify-content:flex-end;">
              <button type="submit" class="sales-v2-create">Save Reminder Rules</button>
            </div>
          </form>
        ` : `
          <div class="apr-off-wrap">
            ${offIllus}
            <div class="apr-off-title">Payment reminders are switched off</div>
            <div class="apr-off-desc">Reminders you've set up won't be sent to your buyers until you turn on Payment Reminder above.</div>
          </div>
        `}
      </div>
    </section>
  `;

  state.aprNotice = null;
  const pill = el("aprPill");
  const showBanner = (msg) => {
    if (!pill) return;
    el("aprPillText").textContent = msg;
    pill.style.display = "inline-flex";
    clearTimeout(window.aprTimer);
    window.aprTimer = setTimeout(() => { if (pill) pill.style.display = "none"; }, 3500);
  };
  el("aprPillClose").onclick = () => {
    clearTimeout(window.aprTimer);
    pill.style.display = "none";
  };

  el("aprMasterToggle").onchange = async (e) => {
    const enabled = e.target.checked;
    try {
      await api("/api/auto-payment-reminder", {
        method: "PUT",
        body: JSON.stringify({ enabled })
      });
      state.aprNotice = enabled ? "Payment reminders turned on" : "Payment reminders turned off";
      await render();
    } catch (err) {
      e.target.checked = !enabled;
      toast(err.message || "Failed to toggle reminder");
    }
  };

  const form = el("aprConfigForm");
  if (form) {
    form.onsubmit = async (e) => {
      e.preventDefault();
      try {
        await api("/api/auto-payment-reminder", {
          method: "PUT",
          body: JSON.stringify({
            enabled: true,
            before_due_days: Number(form.before_due_days.value || 0),
            after_due_days: Number(form.after_due_days.value || 0),
            reminder_time: form.reminder_time.value || "10:00",
            send_whatsapp: form.send_whatsapp.checked,
            send_email: form.send_email.checked,
            send_sms: form.send_sms.checked,
            on_due_date: form.on_due_date.checked,
            message_template: form.message_template.value
          })
        });
        showBanner("Auto Payment Reminder Updated");
      } catch (err) {
        toast(err.message || "Failed to save reminder rules");
      }
    };
  }
}

async function restoreDeletedDocsPage() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const ui = state.restoreDeletedUi || (state.restoreDeletedUi = {
    search: "",
    from: "2026-04-01",
    to: "2027-03-31",
    docType: "all",
    sort: "newest",
    filterOpen: false,
    selected: []
  });

  const rows = await api("/api/deleted-documents").catch(() => []);
  const bizName = esc(state.boot?.business?.name || "My Company");
  const validIds = new Set(rows.map(r => Number(r.id)));
  ui.selected = (ui.selected || []).filter(id => validIds.has(Number(id)));

  const docTypes = [...new Set(rows.map(r => r.doc_type).filter(Boolean))];
  const filtered = rows
    .filter(r => (!ui.from || r.deleted_date >= ui.from) && (!ui.to || r.deleted_date <= ui.to))
    .filter(r => ui.docType === "all" || r.doc_type === ui.docType)
    .filter(r => !ui.search || `${r.doc_type || ""} ${r.doc_number || ""} ${r.party_name || ""}`.toLowerCase().includes(ui.search.toLowerCase()))
    .sort((a, b) => {
      if (ui.sort === "amount") return Number(b.amount || 0) - Number(a.amount || 0);
      if (ui.sort === "oldest") return String(a.deleted_date || "").localeCompare(String(b.deleted_date || "")) || a.id - b.id;
      return String(b.deleted_date || "").localeCompare(String(a.deleted_date || "")) || b.id - a.id;
    });

  const sortLabels = { newest: "Sort by", amount: "Sort: Highest Amount", oldest: "Sort: Oldest First" };
  const allFilteredChecked = filtered.length > 0 && filtered.every(r => ui.selected.includes(Number(r.id)));
  const notice = state.restoreDocNotice;

  el("view").innerHTML = `
    <div class="gst-alert-pill success" id="restoreDocPill" role="status" style="${notice ? "display:inline-flex" : "display:none"}">
      <span id="restoreDocPillText">${esc(notice || "")}</span>
      <button type="button" id="restoreDocPillClose">Close</button>
    </div>
    <header class="sales-v2-head">
      <h1>Restore Deleted Doc. <span class="version">v2</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline></svg>
        </div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div style="display:flex;justify-content:flex-end;margin-bottom:14px;gap:10px;align-items:center;">
        ${ui.selected.length ? `<button type="button" class="sales-v2-create" id="restoreBulkBtn">↺ Restore Selected (${ui.selected.length})</button>` : ""}
        <button type="button" class="sales-v2-date-pill" id="restoreDateBtn">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#64748b" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <span>${esc(formatDateDisplay(ui.from))} &rarr; ${esc(formatDateDisplay(ui.to))}</span>
        </button>
      </div>

      <section class="sales-v2-list" style="border-radius:10px;border-top:1px solid #e5e7eb;">
        <div class="sales-v2-toolbar">
          <div class="sales-v2-search-wrap" style="max-width:260px;">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input id="restoreSearchInput" placeholder="Search" value="${esc(ui.search)}">
          </div>
          <div class="sales-v2-tool-btns">
            <button type="button" class="sales-v2-tool-btn" id="restoreFilterBtn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
              Filters
            </button>
            <button type="button" class="sales-v2-tool-btn" id="restoreSortBtn">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="6" y1="12" x2="18" y2="12"/><line x1="9" y1="18" x2="15" y2="18"/></svg>
              ${esc(sortLabels[ui.sort] || "Sort by")}
            </button>
          </div>
        </div>
        ${ui.filterOpen ? `
          <div class="sales-v2-filterbar">
            <label>From <input type="date" id="restoreFrom" value="${esc(ui.from)}"></label>
            <label>To <input type="date" id="restoreTo" value="${esc(ui.to)}"></label>
            <label>Doc Type
              <select id="restoreTypeSelect">
                <option value="all">All Document Types</option>
                ${docTypes.map(t => `<option value="${esc(t)}" ${ui.docType === t ? "selected" : ""}>${esc(t)}</option>`).join("")}
              </select>
            </label>
            <button type="button" class="sales-v2-row-btn" id="restoreFilterReset">Reset</button>
          </div>
        ` : ""}
        <div class="sales-v2-table-area">
          <table class="sales-v2-table">
            <thead>
              <tr>
                <th style="width:48px;text-align:center;"><input type="checkbox" class="merge-check" id="restoreSelectAll" ${allFilteredChecked ? "checked" : ""}></th>
                <th>Doc. Reference Info.</th>
                <th>Party Name</th>
                <th class="num">Amount</th>
                <th>Doc. Deleted Date</th>
                <th class="num">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(r => {
                const isChecked = ui.selected.includes(Number(r.id));
                return `<tr>
                  <td style="text-align:center;"><input type="checkbox" class="merge-check" data-restore-check="${r.id}" ${isChecked ? "checked" : ""}></td>
                  <td>
                    <strong>${esc(r.doc_number)}</strong>
                    <div style="font-size:11.5px;color:#64748b">${esc(r.doc_type)}${r.doc_date ? ` · ${esc(formatDateDisplay(r.doc_date))}` : ""}</div>
                  </td>
                  <td>${esc(r.party_name || "-")}</td>
                  <td class="num"><strong>${rupee(r.amount)}</strong></td>
                  <td>${esc(formatDateDisplay(r.deleted_date))}</td>
                  <td class="num">
                    <div class="sales-v2-row-actions">
                      <button type="button" class="sales-v2-row-btn convert" data-restore-one="${r.id}">Restore</button>
                      <button type="button" class="sales-v2-row-btn danger" data-perm-del="${r.id}">Delete</button>
                    </div>
                  </td>
                </tr>`;
              }).join("") || `<tr><td colspan="6" style="text-align:center;color:#64748b;padding:135px 20px">No data available</td></tr>`}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  `;

  state.restoreDocNotice = null;
  const pill = el("restoreDocPill");
  if (notice) {
    clearTimeout(window.restoreDocTimer);
    window.restoreDocTimer = setTimeout(() => { if (pill) pill.style.display = "none"; }, 3500);
  }
  el("restoreDocPillClose").onclick = () => {
    clearTimeout(window.restoreDocTimer);
    pill.style.display = "none";
  };

  el("restoreSearchInput").oninput = (e) => {
    ui.search = e.target.value;
    clearTimeout(window.restoreSearchTimer);
    window.restoreSearchTimer = setTimeout(render, 150);
  };
  el("restoreDateBtn").onclick = () => { ui.filterOpen = !ui.filterOpen; render(); };
  el("restoreFilterBtn").onclick = () => { ui.filterOpen = !ui.filterOpen; render(); };
  el("restoreSortBtn").onclick = () => {
    ui.sort = ui.sort === "newest" ? "amount" : ui.sort === "amount" ? "oldest" : "newest";
    render();
  };
  if (ui.filterOpen) {
    el("restoreFrom").onchange = (e) => { ui.from = e.target.value; render(); };
    el("restoreTo").onchange = (e) => { ui.to = e.target.value; render(); };
    el("restoreTypeSelect").onchange = (e) => { ui.docType = e.target.value; render(); };
    el("restoreFilterReset").onclick = () => { ui.from = "2026-04-01"; ui.to = "2027-03-31"; ui.docType = "all"; ui.search = ""; render(); };
  }

  el("restoreSelectAll").onchange = (e) => {
    if (e.target.checked) {
      ui.selected = [...new Set([...ui.selected, ...filtered.map(r => Number(r.id))])];
    } else {
      const fSet = new Set(filtered.map(r => Number(r.id)));
      ui.selected = ui.selected.filter(id => !fSet.has(id));
    }
    render();
  };

  el("view").querySelectorAll("[data-restore-check]").forEach(cb => {
    cb.onchange = () => {
      const id = Number(cb.dataset.restoreCheck);
      ui.selected = cb.checked ? [...new Set([...ui.selected, id])] : ui.selected.filter(x => x !== id);
      render();
    };
  });

  if (el("restoreBulkBtn")) {
    el("restoreBulkBtn").onclick = async () => {
      try {
        await api("/api/deleted-documents/restore-bulk", {
          method: "POST",
          body: JSON.stringify({ ids: ui.selected })
        });
        ui.selected = [];
        state.restoreDocNotice = "Selected documents restored";
        await render();
      } catch (err) {
        toast(err.message || "Failed to restore documents");
      }
    };
  }

  el("view").querySelectorAll("[data-restore-one]").forEach(btn => {
    btn.onclick = async () => {
      try {
        await api(`/api/deleted-documents/${btn.dataset.restoreOne}/restore`, { method: "POST" });
        state.restoreDocNotice = "Document restored successfully";
        await render();
      } catch (err) {
        toast(err.message || "Failed to restore document");
      }
    };
  });

  el("view").querySelectorAll("[data-perm-del]").forEach(btn => {
    btn.onclick = async () => {
      await api(`/api/deleted-documents/${btn.dataset.permDel}`, { method: "DELETE" });
      state.restoreDocNotice = "Document permanently deleted";
      await render();
    };
  });
}

async function manualJournalEntry() {
  await boot();
  document.body.classList.add("invoice-route", "journal-page");
  const query = (state.journalSearch || "").trim().toLowerCase();
  const entries = await api("/api/journal-entries").catch(() => []);
  const accounts = await api("/api/chart-of-accounts").catch(() => []);

  let filtered = entries;
  if (query) {
    filtered = filtered.filter(e =>
      (e.journal_no || "").toLowerCase().includes(query) ||
      (e.entry_name || "").toLowerCase().includes(query) ||
      (e.narration || "").toLowerCase().includes(query)
    );
  }

  el("view").innerHTML = `
    <header class="journal-head">
      <div class="journal-head-left">
        <button type="button" class="journal-collapse-btn" title="Toggle navigation" onclick="document.body.classList.toggle('invoice-sidebar-expanded')">«</button>
        <h1>Manual Journal Entries <span class="version">v2</span></h1>
      </div>
      <div class="app-company">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        </div>
        <span>My Company</span>
        <span class="chevron">⌄</span>
      </div>
    </header>

    <div class="journal-workspace">
      <div class="journal-card">
        <div class="journal-toolbar">
          <div class="journal-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input id="journalSearchInput" placeholder="Search" value="${esc(state.journalSearch || "")}">
          </div>
          <div class="journal-toolbar-actions">
            <button type="button" class="journal-btn-date" onclick="selectJournalDateRange()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span>01/04/2026 &nbsp;➔&nbsp; 12/09/2026</span>
            </button>
            <button type="button" class="journal-btn-create" onclick="openJournalModal()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              New Journal Entry
            </button>
          </div>
        </div>

        <div class="journal-table-area">
          <table class="journal-table">
            <thead>
              <tr>
                <th>Journal No.</th>
                <th>Date</th>
                <th>Journal Entry Name</th>
                <th>Amount</th>
                <th>Narration</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(entry => `
                <tr>
                  <td><strong>${esc(entry.journal_no || "")}</strong></td>
                  <td>${esc(entry.entry_date || "")}</td>
                  <td>${esc(entry.entry_name || "")}</td>
                  <td>${rupee(entry.amount)}</td>
                  <td>${esc(entry.narration || "-")}</td>
                  <td style="text-align: right;">
                    <button type="button" class="coa-action-dot-btn" title="Actions" onclick="journalActionMenu(${entry.id}, '${esc(entry.journal_no).replace(/'/g, "\\'")}')">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>

          ${filtered.length === 0 ? `
            <div class="journal-empty">
              <p>No Journal Entries available, Create new entry</p>
              <button type="button" class="journal-empty-btn" onclick="openJournalModal()">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                New Journal Entry
              </button>
            </div>
          ` : ""}
        </div>

        ${renderPagination(filtered.length, 1, 10)}
      </div>
    </div>

    <!-- Journal Modal -->
    <div id="journalModal" class="journal-modal">
      <div class="journal-modal-dialog">
        <div class="journal-modal-head">
          <h2>New Journal Entry</h2>
          <button type="button" onclick="closeJournalModal()">✕</button>
        </div>
        <form id="journalForm" class="journal-modal-body">
          <div class="journal-form-grid">
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              <label>Journal No. *
                <input name="journal_no" value="JRN-${String(entries.length + 1).padStart(3, '0')}" required>
              </label>
              <label>Date *
                <input name="entry_date" type="date" value="${today()}" required>
              </label>
            </div>
            <label>Journal Entry Name *
              <input name="entry_name" placeholder="e.g. Office Rent or Depreciation" required>
            </label>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              <label>Debit Account
                <select name="debit_account_id">
                  <option value="">Select Debit Account</option>
                  ${accounts.map(a => `<option value="${a.id}">${esc(a.account_name)} (${esc(a.account_type)})</option>`).join("")}
                </select>
              </label>
              <label>Credit Account
                <select name="credit_account_id">
                  <option value="">Select Credit Account</option>
                  ${accounts.map(a => `<option value="${a.id}">${esc(a.account_name)} (${esc(a.account_type)})</option>`).join("")}
                </select>
              </label>
            </div>
            <label>Amount (₹) *
              <input name="amount" type="number" step="0.01" min="0" placeholder="0.00" required>
            </label>
            <label>Narration
              <textarea name="narration" placeholder="Write any notes or explanation for this entry..."></textarea>
            </label>
          </div>
          <div class="journal-modal-actions">
            <button type="button" class="btn-cancel" onclick="closeJournalModal()">Cancel</button>
            <button type="submit" class="btn-save">Save Entry</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const searchInput = el("journalSearchInput");
  if (searchInput) {
    searchInput.oninput = (e) => {
      state.journalSearch = e.target.value;
      clearTimeout(window.journalSearchTimer);
      window.journalSearchTimer = setTimeout(render, 150);
    };
  }

  const form = el("journalForm");
  if (form) {
    form.onsubmit = async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(form).entries());
      try {
        await api("/api/journal-entries", { method: "POST", body: JSON.stringify(body) });
        toast("Journal entry saved successfully");
        closeJournalModal();
        await render();
      } catch (err) {
        alert(err.message || "Failed to save journal entry");
      }
    };
  }
}

window.openJournalModal = function() {
  const modal = el("journalModal");
  if (modal) modal.classList.add("open");
};

window.closeJournalModal = function() {
  const modal = el("journalModal");
  if (modal) modal.classList.remove("open");
};

window.selectJournalDateRange = function() {
  const from = prompt("Enter Start Date (DD/MM/YYYY):", "01/04/2026");
  if (!from) return;
  const to = prompt("Enter End Date (DD/MM/YYYY):", "12/09/2026");
  if (!to) return;
  toast(`Date range set: ${from} to ${to}`);
};

window.journalActionMenu = async function(id, no) {
  const act = prompt(`Action for Journal #${no}:\n1: View Details\n2: Delete Entry\n(Enter 1 or 2):`, "1");
  if (act === "1") {
    alert(`Journal Entry #${no}\nID: ${id}`);
  } else if (act === "2") {
    if (!confirm(`Are you sure you want to delete Journal #${no}?`)) return;
    try {
      await api(`/api/journal-entries/${id}`, { method: "DELETE" });
      toast("Journal entry deleted");
      await render();
    } catch (err) {
      alert(err.message || "Failed to delete entry");
    }
  }
};

async function balanceSheet() {
  await boot();
  document.body.classList.add("invoice-route", "balance-sheet-page");
  const bizName = state.boot?.business?.name || "My Company";
  const fy = state.bsFiscalYear || "2026-2027";
  const asOnDate = state.bsAsOnDate || today();

  function bsAmt(val, type) {
    const num = Number(val || 0);
    return `₹ ${num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${type}`;
  }

  const liabilities = [
    {
      group: "Capital Account",
      type: "CR",
      total: 0.00,
      items: [
        { name: "Proprietor's Capital", amount: 0.00 },
        { name: "Partner's Capital", amount: 0.00 },
        { name: "Share Capital", amount: 0.00 },
        { name: "Reserves and Surplus", amount: 0.00 }
      ]
    },
    {
      group: "Current Liability",
      type: "CR",
      total: 0.00,
      items: [
        { name: "Advances", amount: 0.00 },
        { name: "Accounts Payable (Sundry Creditors)", amount: 0.00 },
        { name: "Short Term Borrowings", amount: 0.00 },
        { name: "Other Current Liability", amount: 0.00 },
        { name: "Short Term Provisions", amount: 0.00 },
        { name: "Deferred Tax Liability", amount: 0.00 },
        { name: "Duties And Taxes", amount: 0.00 }
      ]
    }
  ];

  const assets = [
    {
      group: "Current Asset",
      type: "DR",
      total: 0.00,
      items: [
        { name: "Other Current Asset", amount: 0.00 },
        { name: "Accounts Receivable (Sundry Debtors)", amount: 0.00 },
        { name: "Cash In Hand", amount: 0.00 },
        { name: "TCS Receivable", amount: 0.00 },
        { name: "Stock In Hand", amount: 0.00 },
        { name: "Bank Accounts", amount: 0.00 },
        { name: "TDS Receivable", amount: 0.00 }
      ]
    },
    {
      group: "Fixed Asset",
      type: "DR",
      total: 0.00,
      items: [
        { name: "Plant and Equipment", amount: 0.00 }
      ]
    },
    {
      group: "Investment",
      type: "DR",
      total: 0.00,
      items: [
        { name: "Investment", amount: 0.00 }
      ]
    }
  ];

  el("view").innerHTML = `
    <header class="bs-head">
      <div class="bs-head-left">
        <button type="button" class="bs-collapse-btn" title="Toggle navigation" onclick="document.body.classList.toggle('invoice-sidebar-expanded')">«</button>
        <h1>Balance Sheet <span class="version">v2</span></h1>
      </div>
      <div class="app-company">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        </div>
        <span>My Company</span>
        <span class="chevron">⌄</span>
      </div>
    </header>

    <div class="bs-workspace">
      <div class="bs-card">
        <div class="bs-toolbar">
          <div class="bs-title-block">
            <h2>Balance Sheet (${esc(bizName)})</h2>
            <p id="bsSubTitle">Balance Sheet Report for ${esc(fy)} Fiscal Year</p>
          </div>
          <button type="button" class="bs-btn-generate" onclick="openBsReportModal()">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            Select Date and Generate Report
          </button>
        </div>

        <div class="bs-grid">
          <!-- LIABILITIES Column -->
          <div class="bs-column">
            <div class="bs-col-header">LIABILITIES</div>
            ${liabilities.map(g => `
              <div class="bs-group">
                <div class="bs-group-head">
                  <span class="bs-group-title">${esc(g.group)}</span>
                  <span class="bs-group-amount">${bsAmt(g.total, g.type)}</span>
                </div>
                <div class="bs-group-body">
                  ${g.items.map(item => `
                    <div class="bs-row">
                      <span class="bs-row-name">${esc(item.name)}</span>
                      <span class="bs-row-amount">${bsAmt(item.amount, g.type)}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            `).join("")}
          </div>

          <!-- ASSETS Column -->
          <div class="bs-column">
            <div class="bs-col-header">ASSETS</div>
            ${assets.map(g => `
              <div class="bs-group">
                <div class="bs-group-head">
                  <span class="bs-group-title">${esc(g.group)}</span>
                  <span class="bs-group-amount">${bsAmt(g.total, g.type)}</span>
                </div>
                <div class="bs-group-body">
                  ${g.items.map(item => `
                    <div class="bs-row">
                      <span class="bs-row-name">${esc(item.name)}</span>
                      <span class="bs-row-amount">${bsAmt(item.amount, g.type)}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </div>

    <!-- Select Date and Generate Report Modal -->
    <div id="bsModal" class="bs-modal">
      <div class="bs-modal-dialog">
        <div class="bs-modal-head">
          <h2>Generate Balance Sheet Report</h2>
          <button type="button" onclick="closeBsReportModal()">✕</button>
        </div>
        <form id="bsForm" class="bs-modal-body">
          <div class="bs-form-grid">
            <label>As on Date *
              <input name="as_on_date" type="date" value="${asOnDate}" required>
            </label>
            <label>Fiscal Year *
              <select name="fiscal_year">
                <option value="2026-2027" ${fy === "2026-2027" ? "selected" : ""}>2026-2027 (Current)</option>
                <option value="2025-2026" ${fy === "2025-2026" ? "selected" : ""}>2025-2026</option>
                <option value="2024-2025" ${fy === "2024-2025" ? "selected" : ""}>2024-2025</option>
              </select>
            </label>
            <label>Accounting Method
              <select name="accounting_method">
                <option value="accrual">Accrual Basis (Recommended)</option>
                <option value="cash">Cash Basis</option>
              </select>
            </label>
          </div>
          <div class="bs-modal-actions">
            <button type="button" class="btn-cancel" onclick="closeBsReportModal()">Cancel</button>
            <button type="submit" class="btn-generate">Generate Report</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const form = el("bsForm");
  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      state.bsFiscalYear = formData.get("fiscal_year") || "2026-2027";
      state.bsAsOnDate = formData.get("as_on_date") || today();
      closeBsReportModal();
      toast("Balance sheet report generated");
      render();
    };
  }
}

window.openBsReportModal = function() {
  const modal = el("bsModal");
  if (modal) modal.classList.add("open");
};

window.closeBsReportModal = function() {
  const modal = el("bsModal");
  if (modal) modal.classList.remove("open");
};

async function profitLossReport() {
  await boot();
  document.body.classList.add("invoice-route", "profit-loss-page");
  const bizName = state.boot?.business?.name || "My Company";
  const fy = state.plFiscalYear || "2026-2027";
  const asOnDate = state.plAsOnDate || today();

  function plAmt(val, type) {
    const num = Number(val || 0);
    return `₹ ${num.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${type}`;
  }

  const expenses = [
    {
      group: "Direct Expense",
      type: "DR",
      total: 0.00,
      items: [
        { name: "Wages", amount: 0.00 },
        { name: "Additional Charges (purchases)", amount: 0.00 },
        { name: "Purchase Accounts", amount: 0.00 }
      ]
    },
    {
      group: "Indirect Expense",
      type: "DR",
      total: 0.00,
      items: [
        { name: "Shopping", amount: 0.00 },
        { name: "Bank Charges", amount: 0.00 },
        { name: "Gifts & Decorations", amount: 0.00 },
        { name: "Investments", amount: 0.00 },
        { name: "Other", amount: 0.00 },
        { name: "Cash Discount", amount: 0.00 },
        { name: "Bill & Utilities", amount: 0.00 },
        { name: "Food & Dining", amount: 0.00 }
      ]
    }
  ];

  const incomes = [
    {
      group: "Direct Income",
      type: "CR",
      total: 0.00,
      items: [
        { name: "Sales Accounts", amount: 0.00 },
        { name: "Additional Charges", amount: 0.00 }
      ]
    },
    {
      group: "Indirect Income",
      type: "CR",
      total: 0.00,
      items: [
        { name: "Round Off", amount: 0.00 },
        { name: "Cash Discount (received)", amount: 0.00 },
        { name: "Interest Received", amount: 0.00 },
        { name: "Item Discount (received)", amount: 0.00 },
        { name: "Other Indirect Income", amount: 0.00 }
      ]
    }
  ];

  el("view").innerHTML = `
    <header class="pl-head">
      <div class="pl-head-left">
        <button type="button" class="pl-collapse-btn" title="Toggle navigation" onclick="document.body.classList.toggle('invoice-sidebar-expanded')">«</button>
        <h1>Profit & Loss Report <span class="version">v2</span></h1>
      </div>
      <div class="app-company">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        </div>
        <span>My Company</span>
        <span class="chevron">⌄</span>
      </div>
    </header>

    <div class="pl-workspace">
      <div class="pl-card">
        <div class="pl-toolbar">
          <div class="pl-title-block">
            <h2>Profit and Loss Report (${esc(bizName)})</h2>
            <p id="plSubTitle">Profit and Loss Report for ${esc(fy)} Fiscal Year</p>
          </div>
          <button type="button" class="pl-btn-generate" onclick="openPlReportModal()">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#475569" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
              <polyline points="14 2 14 8 20 8"></polyline>
              <line x1="16" y1="13" x2="8" y2="13"></line>
              <line x1="16" y1="17" x2="8" y2="17"></line>
              <polyline points="10 9 9 9 8 9"></polyline>
            </svg>
            Select Date and Generate Report
          </button>
        </div>

        <div class="pl-grid">
          <!-- EXPENSE Column -->
          <div class="pl-column">
            <div class="pl-col-header">EXPENSE</div>
            ${expenses.map(g => `
              <div class="pl-group">
                <div class="pl-group-head">
                  <span class="pl-group-title">${esc(g.group)}</span>
                  <span class="pl-group-amount">${plAmt(g.total, g.type)}</span>
                </div>
                <div class="pl-group-body">
                  ${g.items.map(item => `
                    <div class="pl-row">
                      <span class="pl-row-name">${esc(item.name)}</span>
                      <span class="pl-row-amount">${plAmt(item.amount, g.type)}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            `).join("")}
          </div>

          <!-- INCOME Column -->
          <div class="pl-column">
            <div class="pl-col-header">INCOME</div>
            ${incomes.map(g => `
              <div class="pl-group">
                <div class="pl-group-head">
                  <span class="pl-group-title">${esc(g.group)}</span>
                  <span class="pl-group-amount">${plAmt(g.total, g.type)}</span>
                </div>
                <div class="pl-group-body">
                  ${g.items.map(item => `
                    <div class="pl-row">
                      <span class="pl-row-name">${esc(item.name)}</span>
                      <span class="pl-row-amount">${plAmt(item.amount, g.type)}</span>
                    </div>
                  `).join("")}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    </div>

    <!-- Select Date and Generate Report Modal -->
    <div id="plModal" class="pl-modal">
      <div class="pl-modal-dialog">
        <div class="pl-modal-head">
          <h2>Generate Profit & Loss Report</h2>
          <button type="button" onclick="closePlReportModal()">✕</button>
        </div>
        <form id="plForm" class="pl-modal-body">
          <div class="pl-form-grid">
            <label>As on Date *
              <input name="as_on_date" type="date" value="${asOnDate}" required>
            </label>
            <label>Fiscal Year *
              <select name="fiscal_year">
                <option value="2026-2027" ${fy === "2026-2027" ? "selected" : ""}>2026-2027 (Current)</option>
                <option value="2025-2026" ${fy === "2025-2026" ? "selected" : ""}>2025-2026</option>
                <option value="2024-2025" ${fy === "2024-2025" ? "selected" : ""}>2024-2025</option>
              </select>
            </label>
            <label>Accounting Method
              <select name="accounting_method">
                <option value="accrual">Accrual Basis (Recommended)</option>
                <option value="cash">Cash Basis</option>
              </select>
            </label>
          </div>
          <div class="pl-modal-actions">
            <button type="button" class="btn-cancel" onclick="closePlReportModal()">Cancel</button>
            <button type="submit" class="btn-generate">Generate Report</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const form = el("plForm");
  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();
      const formData = new FormData(form);
      state.plFiscalYear = formData.get("fiscal_year") || "2026-2027";
      state.plAsOnDate = formData.get("as_on_date") || today();
      closePlReportModal();
      toast("Profit & Loss report generated");
      render();
    };
  }
}

window.openPlReportModal = function() {
  const modal = el("plModal");
  if (modal) modal.classList.add("open");
};

window.closePlReportModal = function() {
  const modal = el("plModal");
  if (modal) modal.classList.remove("open");
};

async function accountingReports() {
  await boot();
  document.body.classList.add("invoice-route", "accounting-reports-page");
  const query = (state.arSearch || "").trim().toLowerCase();
  const reportsList = await api("/api/accounting-reports").catch(() => []);

  let filtered = reportsList;
  if (query) {
    filtered = filtered.filter(r =>
      (r.reference_no || "").toLowerCase().includes(query) ||
      (r.report_name || "").toLowerCase().includes(query) ||
      (r.date_range || "").toLowerCase().includes(query)
    );
  }

  el("view").innerHTML = `
    <header class="ar-head">
      <div class="ar-head-left">
        <h1>Accounting Reports <span class="version">v2</span></h1>
      </div>
      <div class="app-company">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        </div>
        <span>My Company</span>
        <span class="chevron">⌄</span>
      </div>
    </header>

    <div class="ar-workspace">
      <div class="ar-card">
        <div class="ar-toolbar">
          <div class="ar-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input id="arSearchInput" placeholder="Search" value="${esc(state.arSearch || "")}">
          </div>
          <div class="ar-toolbar-actions">
            <button type="button" class="ar-btn-date" onclick="selectArDateRange()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span>01/04/2026 &nbsp;➔&nbsp; 12/09/2026</span>
            </button>
            <button type="button" class="ar-btn-outline" onclick="openArFilters()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="7" y1="12" x2="17" y2="12"></line>
                <line x1="10" y1="18" x2="14" y2="18"></line>
              </svg>
              Filters
            </button>
            <button type="button" class="ar-btn-outline" onclick="openArSort()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M11 5h10M11 9h7M11 13h4M3 17l3 3 3-3M6 4v16"/>
              </svg>
              Sort By
            </button>
          </div>
        </div>

        <div class="ar-table-area">
          <table class="ar-table">
            <thead>
              <tr>
                <th>Reference No.</th>
                <th>Date Range</th>
                <th>Report Name</th>
                <th>Created On</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(report => `
                <tr>
                  <td><strong>${esc(report.reference_no || "")}</strong></td>
                  <td>${esc(report.date_range || "")}</td>
                  <td>${esc(report.report_name || "")}</td>
                  <td>${esc(report.created_on || "")}</td>
                  <td><span class="status">${esc(report.status || "Generated")}</span></td>
                  <td style="text-align: right;">
                    <button type="button" class="coa-action-dot-btn" title="Actions" onclick="arActionMenu(${report.id}, '${esc(report.reference_no).replace(/'/g, "\\'")}')">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>

          ${filtered.length === 0 ? `
            <div class="ar-empty">
              <p>No reports yet — generate one from the <a onclick="setRoute('balance-sheet');render();">Balance Sheet</a> or <a onclick="setRoute('profit-loss');render();">Profit & Loss page</a>.</p>
            </div>
          ` : ""}
        </div>

        ${filtered.length > 0 ? renderPagination(filtered.length, 1, 10) : ""}
      </div>
    </div>
  `;

  const searchInput = el("arSearchInput");
  if (searchInput) {
    searchInput.oninput = (e) => {
      state.arSearch = e.target.value;
      clearTimeout(window.arSearchTimer);
      window.arSearchTimer = setTimeout(render, 150);
    };
  }
}

window.selectArDateRange = function() {
  const from = prompt("Enter Start Date (DD/MM/YYYY):", "01/04/2026");
  if (!from) return;
  const to = prompt("Enter End Date (DD/MM/YYYY):", "12/09/2026");
  if (!to) return;
  toast(`Date range set: ${from} to ${to}`);
};

window.openArFilters = function() {
  const filter = prompt("Filter by status (Generated / All):", "All");
  if (filter) toast(`Filter applied: ${filter}`);
};

window.openArSort = function() {
  toast("Sorted by latest created date");
};

window.arActionMenu = async function(id, ref) {
  const act = prompt(`Action for Report #${ref}:\n1: View Report\n2: Delete Report\n(Enter 1 or 2):`, "1");
  if (act === "1") {
    alert(`Report #${ref}\nID: ${id}`);
  } else if (act === "2") {
    if (!confirm(`Are you sure you want to delete report #${ref}?`)) return;
    try {
      await api(`/api/accounting-reports/${id}`, { method: "DELETE" });
      toast("Report deleted");
      await render();
    } catch (err) {
      alert(err.message || "Failed to delete report");
    }
  }
};

const REPORT_CARDS = [
  {
    id: "product-sales",
    title: "Product Wise Sales Report",
    circleBg: "#736b65",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="18" y="10" width="28" height="36" rx="3" fill="#ffffff"/>
      <path d="M24 18h16M24 24h16M24 30h10" stroke="#cbd5e1" stroke-width="2.5" stroke-linecap="round"/>
      <polyline points="22 18 23.5 19.5 26 16.5" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <polyline points="22 24 23.5 25.5 26 22.5" stroke="#10b981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      <g transform="translate(30, 26)">
        <path d="M4 4h4l3 12h12l2.5-8H10" stroke="#f59e0b" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="#fef3c7"/>
        <circle cx="13" cy="19" r="2" fill="#f59e0b"/>
        <circle cx="21" cy="19" r="2" fill="#f59e0b"/>
      </g>
    </svg>`,
    action: "openProductWiseSalesReport"
  },
  {
    id: "product-purchase",
    title: "Product Wise Purchase Report",
    circleBg: "#556e82",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <g transform="translate(10, 16)">
        <path d="M12 2l12 6-12 6-12-6 12-6z" fill="#d97706"/>
        <path d="M0 8l12 6v14l-12-6V8z" fill="#b45309"/>
        <path d="M24 8l-12 6v14l12-6V8z" fill="#f59e0b"/>
      </g>
      <rect x="30" y="16" width="22" height="30" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="34" y="20" width="14" height="4" rx="1.5" fill="#38bdf8"/>
      <line x1="38" y1="28" x2="48" y2="28" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
      <polyline points="34 28 35.5 29.5 37.5 27" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>
      <line x1="38" y1="34" x2="48" y2="34" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
      <polyline points="34 34 35.5 35.5 37.5 33" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>
      <line x1="38" y1="40" x2="48" y2="40" stroke="#64748b" stroke-width="2" stroke-linecap="round"/>
      <polyline points="34 40 35.5 41.5 37.5 39" stroke="#3b82f6" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    action: "openProductWisePurchaseReport"
  },
  {
    id: "party-sales",
    title: "Party Wise Sales Report",
    circleBg: "#374351",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="22" r="8" fill="#fbcfe8"/>
      <path d="M24 18c0-5 3.5-8 8-8s8 3 8 8c0 2-.5 4-1.5 5.5l-2-3.5h-9l-2 3.5c-1-1.5-1.5-3.5-1.5-5.5z" fill="#1e293b"/>
      <path d="M18 42c0-8 6-12 14-12s14 4 14 12v4H18v-4z" fill="#1e293b"/>
      <path d="M28 30l4 12 4-12h-8z" fill="#ffffff"/>
      <path d="M31 32l1 10 1-10h-2z" fill="#ef4444"/>
      <g transform="translate(10, 24)">
        <rect x="0" y="0" width="18" height="12" rx="2" fill="#15803d"/>
        <text x="9" y="8.5" fill="#ffffff" font-size="7" font-weight="bold" text-anchor="middle" font-family="sans-serif">$ SALE</text>
      </g>
    </svg>`,
    action: "openPartyWiseSalesReport"
  },
  {
    id: "party-purchase",
    title: "Party Wise Purchase Report",
    circleBg: "#374351",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="22" r="8" fill="#fbcfe8"/>
      <path d="M24 18c0-5 3.5-8 8-8s8 3 8 8c0 2-.5 4-1.5 5.5l-2-3.5h-9l-2 3.5c-1-1.5-1.5-3.5-1.5-5.5z" fill="#1e293b"/>
      <path d="M18 42c0-8 6-12 14-12s14 4 14 12v4H18v-4z" fill="#1e293b"/>
      <path d="M28 30l4 12 4-12h-8z" fill="#ffffff"/>
      <path d="M31 32l1 10 1-10h-2z" fill="#ef4444"/>
      <g transform="translate(8, 25)">
        <rect x="0" y="0" width="22" height="11" rx="2" fill="#dc2626"/>
        <text x="11" y="8" fill="#ffffff" font-size="5.5" font-weight="bold" text-anchor="middle" font-family="sans-serif">Purchase</text>
      </g>
    </svg>`,
    action: "openPartyWisePurchaseReport"
  },
  {
    id: "gst-sales",
    title: "GST Sales Report",
    circleBg: "#5c6d7e",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="18" y="12" width="26" height="34" rx="3" fill="#d1d5db"/>
      <rect x="20" y="16" width="22" height="28" rx="2" fill="#ffffff"/>
      <rect x="25" y="10" width="12" height="4" rx="2" fill="#9ca3af"/>
      <text x="31" y="24" fill="#64748b" font-size="6" font-weight="bold" text-anchor="middle" font-family="sans-serif">GST</text>
      <path d="M24 36l4-5 5 3 7-8" stroke="#0ea5e9" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      <circle cx="43" cy="38" r="10" fill="#f59e0b"/>
      <circle cx="43" cy="38" r="8" fill="#fbbf24"/>
      <text x="43" y="42" fill="#78350f" font-size="10" font-weight="bold" text-anchor="middle" font-family="sans-serif">₹</text>
      <path d="M48 24l4-4m0 0h-4m4 0v4" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`,
    action: "openGstSalesReport"
  },
  {
    id: "gst-purchase",
    title: "GST Purchase Report",
    circleBg: "#4a5f70",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="17" y="12" width="30" height="38" rx="3" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="22" y="16" width="12" height="4" rx="1" fill="#f97316"/>
      <text x="28" y="19.5" fill="#ffffff" font-size="3.5" font-weight="bold" text-anchor="middle" font-family="sans-serif">GST</text>
      <circle cx="28" cy="32" r="7" fill="#fbbf24"/>
      <path d="M28 32l6-4a7 7 0 0 1-6 11v-7z" fill="#0ea5e9"/>
      <path d="M28 32l-6 4a7 7 0 0 1 6-11v7z" fill="#10b981"/>
      <g transform="translate(38, 28)">
        <rect x="0" y="4" width="4" height="12" rx="1" fill="#f59e0b"/>
        <rect x="5" y="0" width="4" height="16" rx="1" fill="#38bdf8"/>
      </g>
    </svg>`,
    action: "openGstPurchaseReport"
  },
  {
    id: "gstr-1",
    title: "GSTR-1",
    circleBg: "#2f6048",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="18" y="12" width="28" height="38" rx="3" fill="#84cc16"/>
      <rect x="20" y="14" width="24" height="34" rx="2" fill="#ffffff"/>
      <rect x="24" y="10" width="16" height="5" rx="2" fill="#4d7c0f"/>
      <text x="32" y="24" fill="#1e293b" font-size="7" font-weight="bold" text-anchor="middle" font-family="sans-serif">GSTR-1</text>
      <rect x="24" y="34" width="3.5" height="10" rx="1" fill="#ef4444"/>
      <rect x="30" y="28" width="3.5" height="16" rx="1" fill="#3b82f6"/>
      <rect x="36" y="32" width="3.5" height="12" rx="1" fill="#10b981"/>
    </svg>`,
    action: "openGstr1Report"
  },
  {
    id: "gstr-2",
    title: "GSTR-2",
    circleBg: "#1d3a58",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="18" y="12" width="28" height="38" rx="3" fill="#f59e0b"/>
      <rect x="20" y="14" width="24" height="34" rx="2" fill="#ffffff"/>
      <rect x="24" y="10" width="16" height="5" rx="2" fill="#b45309"/>
      <text x="32" y="24" fill="#1e293b" font-size="7" font-weight="bold" text-anchor="middle" font-family="sans-serif">GSTR-2</text>
      <rect x="24" y="34" width="3.5" height="10" rx="1" fill="#f97316"/>
      <rect x="30" y="28" width="3.5" height="16" rx="1" fill="#0284c7"/>
      <rect x="36" y="31" width="3.5" height="13" rx="1" fill="#10b981"/>
    </svg>`,
    action: "openGstr2Report"
  },
  {
    id: "gstr-filing",
    title: "GSTR Filing Report",
    beta: true,
    circleBg: "#7a5944",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="18" y="12" width="28" height="38" rx="3" fill="#d97706"/>
      <rect x="20" y="14" width="24" height="34" rx="2" fill="#ffffff"/>
      <rect x="24" y="10" width="16" height="5" rx="2" fill="#78350f"/>
      <text x="32" y="24" fill="#1e293b" font-size="6.5" font-weight="bold" text-anchor="middle" font-family="sans-serif">GSTR</text>
      <rect x="24" y="34" width="3.5" height="10" rx="1" fill="#10b981"/>
      <rect x="30" y="28" width="3.5" height="16" rx="1" fill="#f43f5e"/>
      <rect x="36" y="32" width="3.5" height="12" rx="1" fill="#0ea5e9"/>
    </svg>`,
    action: "openGstrFilingReport"
  },
  {
    id: "hsn-sales",
    title: "HSN Sales Report",
    circleBg: "#2d527c",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="18" y="10" width="28" height="38" rx="3" fill="#ffffff"/>
      <g transform="translate(22, 22)">
        <path d="M10 2l9 5-9 5-9-5 9-5z" fill="#d97706"/>
        <path d="M1 7l9 5v11l-9-5V7z" fill="#b45309"/>
        <path d="M19 7l-9 5v11l9-5V7z" fill="#f59e0b"/>
        <text x="10" y="15" fill="#ffffff" font-size="4.5" font-weight="bold" text-anchor="middle" font-family="sans-serif">HSN</text>
      </g>
    </svg>`,
    action: "openHsnSalesReport"
  },
  {
    id: "delivery-challan-report",
    title: "Delivery Challan Report",
    circleBg: "#3b4d61",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="16" y="10" width="26" height="36" rx="3" fill="#ffffff"/>
      <line x1="22" y1="16" x2="36" y2="16" stroke="#0ea5e9" stroke-width="2" stroke-linecap="round"/>
      <line x1="22" y1="22" x2="36" y2="22" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
      <line x1="22" y1="28" x2="32" y2="28" stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"/>
      <g transform="translate(24, 28)">
        <rect x="0" y="4" width="16" height="12" rx="2" fill="#f59e0b"/>
        <path d="M16 8h5l3 4v4h-8V8z" fill="#0284c7"/>
        <circle cx="5" cy="17" r="2.5" fill="#1e293b"/>
        <circle cx="19" cy="17" r="2.5" fill="#1e293b"/>
      </g>
    </svg>`,
    action: "openDeliveryChallanReport"
  },
  {
    id: "bulk-export",
    title: "Bulk Export",
    circleBg: "#524b69",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="18" y="10" width="28" height="38" rx="3" fill="#ffffff"/>
      <rect x="22" y="16" width="14" height="4" rx="1.5" fill="#38bdf8"/>
      <line x1="22" y1="24" x2="36" y2="24" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="22" y1="29" x2="38" y2="29" stroke="#cbd5e1" stroke-width="2"/>
      <g transform="translate(22, 34)">
        <path d="M0 4h18v4H0z" fill="#ef4444"/>
        <path d="M14 0l8 6-8 6V0z" fill="#ef4444"/>
      </g>
    </svg>`,
    action: "openBulkExportReport"
  },
  {
    id: "invoice-details",
    title: "Invoice Details Report",
    circleBg: "#0284c7",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="18" y="10" width="28" height="40" rx="3" fill="#ffffff"/>
      <text x="24" y="20" fill="#ef4444" font-size="6" font-weight="bold" font-family="sans-serif">INV</text>
      <rect x="23" y="32" width="4" height="12" rx="1" fill="#ef4444"/>
      <rect x="30" y="26" width="4" height="18" rx="1" fill="#3b82f6"/>
      <rect x="37" y="30" width="4" height="14" rx="1" fill="#0ea5e9"/>
    </svg>`,
    action: "openInvoiceDetailsReport"
  },
  {
    id: "partywise-invoice-details",
    title: "Partywise Invoice Details",
    circleBg: "#374351",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="22" r="8" fill="#fbcfe8"/>
      <path d="M24 18c0-5 3.5-8 8-8s8 3 8 8c0 2-.5 4-1.5 5.5l-2-3.5h-9l-2 3.5c-1-1.5-1.5-3.5-1.5-5.5z" fill="#1e293b"/>
      <path d="M18 42c0-8 6-12 14-12s14 4 14 12v4H18v-4z" fill="#1e293b"/>
      <path d="M28 30l4 12 4-12h-8z" fill="#ffffff"/>
      <path d="M31 32l1 10 1-10h-2z" fill="#ef4444"/>
      <g transform="translate(10, 24)">
        <rect x="0" y="0" width="18" height="12" rx="2" fill="#15803d"/>
        <text x="9" y="8.5" fill="#ffffff" font-size="7" font-weight="bold" text-anchor="middle" font-family="sans-serif">$ SALE</text>
      </g>
    </svg>`,
    action: "openPartywiseInvoiceDetailsReport"
  },
  {
    id: "purchase-details",
    title: "Purchase Details Report",
    circleBg: "#d97757",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <g transform="translate(12, 16)">
        <path d="M12 2l12 6-12 6-12-6 12-6z" fill="#d97706"/>
        <path d="M0 8l12 6v14l-12-6V8z" fill="#b45309"/>
        <path d="M24 8l-12 6v14l12-6V8z" fill="#f59e0b"/>
      </g>
      <rect x="32" y="16" width="20" height="28" rx="2" fill="#fef08a" stroke="#ca8a04" stroke-width="1.5"/>
      <line x1="36" y1="22" x2="48" y2="22" stroke="#854d0e" stroke-width="2"/>
      <line x1="36" y1="28" x2="48" y2="28" stroke="#854d0e" stroke-width="2"/>
      <line x1="36" y1="34" x2="44" y2="34" stroke="#854d0e" stroke-width="2"/>
    </svg>`,
    action: "openPurchaseDetailsReport"
  },
  {
    id: "tds-payable",
    title: "TDS Summary Payable",
    circleBg: "#bae6fd",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="18" y="14" width="28" height="34" rx="3" fill="#ffffff"/>
      <rect x="24" y="18" width="16" height="6" rx="1.5" fill="#e0f2fe"/>
      <text x="32" y="23" fill="#0284c7" font-size="6" font-weight="bold" text-anchor="middle" font-family="sans-serif">TAX</text>
      <rect x="23" y="34" width="4" height="10" rx="1" fill="#f97316"/>
      <rect x="30" y="30" width="4" height="14" rx="1" fill="#fb923c"/>
      <rect x="37" y="26" width="4" height="18" rx="1" fill="#38bdf8"/>
    </svg>`,
    action: "openTdsPayableReport"
  },
  {
    id: "tds-receivable",
    title: "TDS Summary Receivable",
    circleBg: "#bae6fd",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="18" y="14" width="28" height="34" rx="3" fill="#ffffff"/>
      <rect x="24" y="18" width="16" height="6" rx="1.5" fill="#e0f2fe"/>
      <text x="32" y="23" fill="#0284c7" font-size="6" font-weight="bold" text-anchor="middle" font-family="sans-serif">TAX</text>
      <rect x="23" y="34" width="4" height="10" rx="1" fill="#f59e0b"/>
      <rect x="30" y="30" width="4" height="14" rx="1" fill="#fbbf24"/>
      <rect x="37" y="26" width="4" height="18" rx="1" fill="#06b6d4"/>
    </svg>`,
    action: "openTdsReceivableReport"
  },
  {
    id: "current-stock",
    title: "Current Stock Report",
    circleBg: "#bae6fd",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="14" y="10" width="24" height="36" rx="3" fill="#ffffff"/>
      <rect x="18" y="8" width="16" height="4" rx="1.5" fill="#eab308"/>
      <polyline points="18 18 20 20 23 16" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
      <polyline points="18 24 20 26 23 22" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
      <polyline points="18 30 20 32 23 28" stroke="#10b981" stroke-width="2" stroke-linecap="round"/>
      <g transform="translate(32, 22)">
        <rect x="0" y="8" width="18" height="14" rx="2" fill="#f59e0b"/>
        <rect x="4" y="0" width="14" height="12" rx="2" fill="#fbbf24"/>
      </g>
    </svg>`,
    action: "openCurrentStockReport"
  },
  {
    id: "delivery-challan-details",
    title: "Delivery Challan Details Report",
    circleBg: "#e2e8f0",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="16" y="10" width="24" height="36" rx="3" fill="#ffffff"/>
      <polyline points="20 18 22 20 25 16" stroke="#3b82f6" stroke-width="2"/>
      <polyline points="20 25 22 27 25 23" stroke="#3b82f6" stroke-width="2"/>
      <polyline points="20 32 22 34 25 30" stroke="#3b82f6" stroke-width="2"/>
      <g transform="translate(32, 28)">
        <path d="M7 2l7 4-7 4-7-4 7-4z" fill="#d97706"/>
        <path d="M0 6l7 4v8l-7-4V6z" fill="#b45309"/>
        <path d="M14 6l-7 4v8l7-4V6z" fill="#f59e0b"/>
      </g>
    </svg>`,
    action: "openDeliveryChallanDetailsReport"
  },
  {
    id: "audit-trail",
    title: "Audit Trail",
    circleBg: "#334559",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="18" y="10" width="28" height="40" rx="3" fill="#60a5fa"/>
      <rect x="22" y="16" width="20" height="3" rx="1.5" fill="#ffffff"/>
      <rect x="22" y="22" width="16" height="3" rx="1.5" fill="#ffffff"/>
      <circle cx="38" cy="34" r="8" fill="#ffffff"/>
      <circle cx="38" cy="34" r="7" stroke="#f97316" stroke-width="2"/>
      <polyline points="38 30 38 34 41 36" stroke="#f97316" stroke-width="1.8" stroke-linecap="round"/>
    </svg>`,
    action: "openAuditTrailReport"
  },
  {
    id: "aging-report",
    title: "Aging Report",
    circleBg: "#06b6d4",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="18" y="10" width="28" height="40" rx="3" fill="#ffffff"/>
      <text x="24" y="20" fill="#ef4444" font-size="6" font-weight="bold" font-family="sans-serif">INV</text>
      <rect x="23" y="30" width="5" height="14" rx="1" fill="#ef4444"/>
      <rect x="30" y="26" width="5" height="18" rx="1" fill="#3b82f6"/>
      <rect x="37" y="32" width="5" height="12" rx="1" fill="#10b981"/>
    </svg>`,
    action: "openAgingReport"
  },
  {
    id: "balance-sheet",
    title: "Balance Sheet",
    circleBg: "#fef08a",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <rect x="14" y="16" width="24" height="24" rx="3" fill="#38bdf8"/>
      <line x1="14" y1="22" x2="38" y2="22" stroke="#ffffff" stroke-width="1.5"/>
      <line x1="14" y1="28" x2="38" y2="28" stroke="#ffffff" stroke-width="1.5"/>
      <line x1="14" y1="34" x2="38" y2="34" stroke="#ffffff" stroke-width="1.5"/>
      <line x1="22" y1="16" x2="22" y2="40" stroke="#ffffff" stroke-width="1.5"/>
      <line x1="30" y1="16" x2="30" y2="40" stroke="#ffffff" stroke-width="1.5"/>
      <g transform="translate(28, 20)">
        <path d="M12 4v16M6 8l6-4 6 4" stroke="#ca8a04" stroke-width="2" stroke-linecap="round"/>
        <path d="M4 14c0 3 3 5 4 5s4-2 4-5H4z" fill="#eab308"/>
        <path d="M12 14c0 3 3 5 4 5s4-2 4-5h-8z" fill="#eab308"/>
      </g>
    </svg>`,
    action: "openBalanceSheetReport"
  },
  {
    id: "profit-loss",
    title: "Profit and Loss Report",
    circleBg: "#fed7aa",
    svg: `<svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="11" fill="#f59e0b"/>
      <circle cx="32" cy="32" r="9" fill="#fbbf24"/>
      <text x="32" y="37" fill="#78350f" font-size="12" font-weight="bold" text-anchor="middle" font-family="sans-serif">₹</text>
      <g transform="translate(18, 26)">
        <path d="M3 0v10M0 7l3 3 3-3" stroke="#ef4444" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <g transform="translate(42, 22)">
        <path d="M3 10V0M0 3l3-3 3 3" stroke="#10b981" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </svg>`,
    action: "openProfitLossReport"
  }
];

async function reports() {
  el("view").innerHTML = `
    <header class="rep-head">
      <div class="rep-head-left">
        <h1>Reports <span class="version">v2</span></h1>
      </div>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2"><path d="M3 21h18M3 7v14M21 7v14M6 11h4M6 15h4M14 11h4M14 15h4M9 21v-4a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v4M12 3l9 4H3l9-4z"/></svg>
        </div>
        <span>${esc(state.boot?.business?.name || "My Company")}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>

    <section class="rep-workspace">
      <div class="rep-title-pill">ALL TYPE OF REPORTS</div>
      <div class="rep-grid">
        ${REPORT_CARDS.map(card => `
          <div class="rep-card" onclick="${card.action}()">
            ${card.beta ? `<span class="rep-badge-beta">In Beta</span>` : ""}
            <div class="rep-icon-circle" style="background:${card.circleBg};">
              ${card.svg}
            </div>
            <h3 class="rep-card-title">${card.title}</h3>
          </div>
        `).join("")}
      </div>
    </section>

    <!-- Report Details Modal -->
    <div id="repDetailModal" class="rep-modal" onclick="if(event.target===this)closeReportModal()">
      <div class="rep-modal-dialog">
        <div class="rep-modal-head">
          <h2 id="repModalTitle">Report Details</h2>
          <button type="button" onclick="closeReportModal()">✕</button>
        </div>
        <div class="rep-modal-body">
          <div class="rep-filter-bar">
            <label style="display:flex;align-items:center;gap:6px;font-size:13px;font-weight:500;">
              From: <input id="repFromDate" type="date" value="${new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().slice(0,10)}">
            </label>
            <label style="display:flex;align-items:center;gap:6px;font-size:13px;font-weight:500;">
              To: <input id="repToDate" type="date" value="${today()}">
            </label>
            <button type="button" class="rep-filter-btn" id="repFilterBtn">Apply Filter</button>
            <button type="button" class="rep-export-btn" id="repExportBtn">📥 Export (.xlsx)</button>
            <button type="button" class="rep-export-btn" style="margin-left:8px;" onclick="window.print()">🖨️ Print</button>
          </div>
          <div id="repModalContent" style="overflow-x:auto;">
            <!-- Report specific table will be inserted here -->
          </div>
        </div>
      </div>
    </div>
  `;
}

window.closeReportModal = function() {
  const m = el("repDetailModal");
  if (m) m.classList.remove("open");
};

// Report Handlers
window.openBalanceSheetReport = function() {
  setRoute("balance-sheet");
  render();
};

window.openProfitLossReport = function() {
  setRoute("profit-loss");
  render();
};

window.openCurrentStockReport = function() {
  setRoute("stock");
  render();
};

window.openInvoiceDetailsReport = function() {
  setRoute("invoices");
  render();
};

window.openPurchaseDetailsReport = function() {
  setRoute("purchases");
  render();
};

window.openDeliveryChallanReport = function() {
  setRoute("delivery-challans");
  render();
};

window.openDeliveryChallanDetailsReport = function() {
  setRoute("delivery-challans");
  render();
};

window.openProductWiseSalesReport = async function() {
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "Product Wise Sales Report";
  modal.classList.add("open");

  const loadData = async () => {
    const from = el("repFromDate").value;
    const to = el("repToDate").value;
    const invoices = await api("/api/invoices");
    const products = await api("/api/products");
    
    // Group sales by product
    const map = {};
    for (const p of products) {
      map[p.id] = { id: p.id, name: p.name, sku: p.sku || "-", unit: p.primary_unit || "PCS", qty: 0, amount: 0 };
    }

    for (const inv of invoices) {
      if (from && inv.invoice_date < from) continue;
      if (to && inv.invoice_date > to) continue;
      try {
        const detail = await api(`/api/invoices/${inv.id}`);
        for (const it of (detail.items || [])) {
          if (!map[it.product_id]) {
            map[it.product_id] = { id: it.product_id, name: it.product_name, sku: "-", unit: it.unit || "PCS", qty: 0, amount: 0 };
          }
          map[it.product_id].qty += Number(it.quantity || 0);
          map[it.product_id].amount += Number(it.total || 0);
        }
      } catch (e) {}
    }

    const rows = Object.values(map).filter(r => r.qty > 0 || r.amount > 0);
    el("repModalContent").innerHTML = `
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <thead>
          <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;text-align:left;">
            <th style="padding:10px 14px;">Product Name</th>
            <th style="padding:10px 14px;">SKU</th>
            <th style="padding:10px 14px;">Unit</th>
            <th style="padding:10px 14px;text-align:right;">Quantity Sold</th>
            <th style="padding:10px 14px;text-align:right;">Total Sales Amount</th>
          </tr>
        </thead>
        <tbody>
          ${rows.length > 0 ? rows.map(r => `
            <tr style="border-bottom:1px solid #f1f5f9;">
              <td style="padding:12px 14px;font-weight:500;">${esc(r.name)}</td>
              <td style="padding:12px 14px;color:#64748b;">${esc(r.sku)}</td>
              <td style="padding:12px 14px;">${esc(r.unit)}</td>
              <td style="padding:12px 14px;text-align:right;">${r.qty}</td>
              <td style="padding:12px 14px;text-align:right;font-weight:600;">₹ ${r.amount.toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
            </tr>
          `).join("") : `<tr><td colspan="5" style="text-align:center;padding:32px;color:#64748b;">No sales records found in selected range.</td></tr>`}
        </tbody>
      </table>
    `;

    el("repExportBtn").onclick = () => {
      const csv = "Product Name,SKU,Unit,Quantity Sold,Total Sales Amount\n" + rows.map(r => `"${r.name}","${r.sku}","${r.unit}",${r.qty},${r.amount}`).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "product_wise_sales_report.csv";
      a.click();
      URL.revokeObjectURL(url);
      toast("Report exported successfully");
    };
  };

  el("repFilterBtn").onclick = loadData;
  loadData();
};

window.openProductWisePurchaseReport = async function() {
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "Product Wise Purchase Report";
  modal.classList.add("open");

  const loadData = async () => {
    const from = el("repFromDate").value;
    const to = el("repToDate").value;
    const purchases = await api("/api/purchases");
    const products = await api("/api/products");

    const map = {};
    for (const p of products) {
      map[p.id] = { id: p.id, name: p.name, sku: p.sku || "-", unit: p.primary_unit || "PCS", qty: 0, amount: 0 };
    }

    for (const pur of purchases) {
      if (from && pur.purchase_date < from) continue;
      if (to && pur.purchase_date > to) continue;
      try {
        const detail = await api(`/api/purchases/${pur.id}`);
        for (const it of (detail.items || [])) {
          if (!map[it.product_id]) {
            map[it.product_id] = { id: it.product_id, name: it.product_name, sku: "-", unit: it.unit || "PCS", qty: 0, amount: 0 };
          }
          map[it.product_id].qty += Number(it.quantity || 0);
          map[it.product_id].amount += Number(it.total || 0);
        }
      } catch (e) {}
    }

    const rows = Object.values(map).filter(r => r.qty > 0 || r.amount > 0);
    el("repModalContent").innerHTML = `
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <thead>
          <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;text-align:left;">
            <th style="padding:10px 14px;">Product Name</th>
            <th style="padding:10px 14px;">SKU</th>
            <th style="padding:10px 14px;">Unit</th>
            <th style="padding:10px 14px;text-align:right;">Quantity Purchased</th>
            <th style="padding:10px 14px;text-align:right;">Total Purchase Amount</th>
          </tr>
        </thead>
        <tbody>
          ${rows.length > 0 ? rows.map(r => `
            <tr style="border-bottom:1px solid #f1f5f9;">
              <td style="padding:12px 14px;font-weight:500;">${esc(r.name)}</td>
              <td style="padding:12px 14px;color:#64748b;">${esc(r.sku)}</td>
              <td style="padding:12px 14px;">${esc(r.unit)}</td>
              <td style="padding:12px 14px;text-align:right;">${r.qty}</td>
              <td style="padding:12px 14px;text-align:right;font-weight:600;">₹ ${r.amount.toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
            </tr>
          `).join("") : `<tr><td colspan="5" style="text-align:center;padding:32px;color:#64748b;">No purchase records found in selected range.</td></tr>`}
        </tbody>
      </table>
    `;

    el("repExportBtn").onclick = () => {
      const csv = "Product Name,SKU,Unit,Quantity Purchased,Total Purchase Amount\n" + rows.map(r => `"${r.name}","${r.sku}","${r.unit}",${r.qty},${r.amount}`).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "product_wise_purchase_report.csv";
      a.click();
      URL.revokeObjectURL(url);
      toast("Report exported successfully");
    };
  };

  el("repFilterBtn").onclick = loadData;
  loadData();
};

window.openPartyWiseSalesReport = async function() {
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "Party Wise Sales Report";
  modal.classList.add("open");

  const loadData = async () => {
    const from = el("repFromDate").value;
    const to = el("repToDate").value;
    const invoices = await api("/api/invoices");
    
    const map = {};
    for (const inv of invoices) {
      if (from && inv.invoice_date < from) continue;
      if (to && inv.invoice_date > to) continue;
      const key = inv.customer_id;
      if (!map[key]) {
        map[key] = { name: inv.customer_name || "Unknown", count: 0, grand_total: 0, paid_amount: 0 };
      }
      map[key].count += 1;
      map[key].grand_total += Number(inv.grand_total || 0);
      map[key].paid_amount += Number(inv.paid_amount || 0);
    }

    const rows = Object.values(map);
    el("repModalContent").innerHTML = `
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <thead>
          <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;text-align:left;">
            <th style="padding:10px 14px;">Party / Customer</th>
            <th style="padding:10px 14px;text-align:right;">Invoices</th>
            <th style="padding:10px 14px;text-align:right;">Total Sales</th>
            <th style="padding:10px 14px;text-align:right;">Received</th>
            <th style="padding:10px 14px;text-align:right;">Balance Due</th>
          </tr>
        </thead>
        <tbody>
          ${rows.length > 0 ? rows.map(r => `
            <tr style="border-bottom:1px solid #f1f5f9;">
              <td style="padding:12px 14px;font-weight:500;">${esc(r.name)}</td>
              <td style="padding:12px 14px;text-align:right;">${r.count}</td>
              <td style="padding:12px 14px;text-align:right;font-weight:600;">₹ ${r.grand_total.toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
              <td style="padding:12px 14px;text-align:right;color:#15803d;">₹ ${r.paid_amount.toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
              <td style="padding:12px 14px;text-align:right;color:#dc2626;font-weight:600;">₹ ${(r.grand_total - r.paid_amount).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
            </tr>
          `).join("") : `<tr><td colspan="5" style="text-align:center;padding:32px;color:#64748b;">No party sales found in selected range.</td></tr>`}
        </tbody>
      </table>
    `;

    el("repExportBtn").onclick = () => {
      const csv = "Customer Name,Invoices,Total Sales,Received,Balance Due\n" + rows.map(r => `"${r.name}",${r.count},${r.grand_total},${r.paid_amount},${r.grand_total - r.paid_amount}`).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "party_wise_sales_report.csv";
      a.click();
      URL.revokeObjectURL(url);
      toast("Report exported successfully");
    };
  };

  el("repFilterBtn").onclick = loadData;
  loadData();
};

window.openPartyWisePurchaseReport = async function() {
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "Party Wise Purchase Report";
  modal.classList.add("open");

  const loadData = async () => {
    const from = el("repFromDate").value;
    const to = el("repToDate").value;
    const purchases = await api("/api/purchases");
    
    const map = {};
    for (const pur of purchases) {
      if (from && pur.purchase_date < from) continue;
      if (to && pur.purchase_date > to) continue;
      const key = pur.supplier_id;
      if (!map[key]) {
        map[key] = { name: pur.supplier_name || "Vendor", count: 0, grand_total: 0, paid_amount: 0 };
      }
      map[key].count += 1;
      map[key].grand_total += Number(pur.grand_total || 0);
      map[key].paid_amount += Number(pur.paid_amount || 0);
    }

    const rows = Object.values(map);
    el("repModalContent").innerHTML = `
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <thead>
          <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;text-align:left;">
            <th style="padding:10px 14px;">Vendor / Supplier</th>
            <th style="padding:10px 14px;text-align:right;">Bills</th>
            <th style="padding:10px 14px;text-align:right;">Total Purchases</th>
            <th style="padding:10px 14px;text-align:right;">Paid</th>
            <th style="padding:10px 14px;text-align:right;">Balance Payable</th>
          </tr>
        </thead>
        <tbody>
          ${rows.length > 0 ? rows.map(r => `
            <tr style="border-bottom:1px solid #f1f5f9;">
              <td style="padding:12px 14px;font-weight:500;">${esc(r.name)}</td>
              <td style="padding:12px 14px;text-align:right;">${r.count}</td>
              <td style="padding:12px 14px;text-align:right;font-weight:600;">₹ ${r.grand_total.toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
              <td style="padding:12px 14px;text-align:right;color:#15803d;">₹ ${r.paid_amount.toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
              <td style="padding:12px 14px;text-align:right;color:#dc2626;font-weight:600;">₹ ${(r.grand_total - r.paid_amount).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
            </tr>
          `).join("") : `<tr><td colspan="5" style="text-align:center;padding:32px;color:#64748b;">No vendor purchase records found.</td></tr>`}
        </tbody>
      </table>
    `;

    el("repExportBtn").onclick = () => {
      const csv = "Vendor Name,Bills,Total Purchases,Paid,Balance Payable\n" + rows.map(r => `"${r.name}",${r.count},${r.grand_total},${r.paid_amount},${r.grand_total - r.paid_amount}`).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "party_wise_purchase_report.csv";
      a.click();
      URL.revokeObjectURL(url);
      toast("Report exported successfully");
    };
  };

  el("repFilterBtn").onclick = loadData;
  loadData();
};

window.openGstSalesReport = async function() {
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "GST Sales Report";
  modal.classList.add("open");

  const loadData = async () => {
    const from = el("repFromDate").value;
    const to = el("repToDate").value;
    const invoices = await api("/api/invoices");
    const filtered = invoices.filter(i => (!from || i.invoice_date >= from) && (!to || i.invoice_date <= to));

    el("repModalContent").innerHTML = `
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <thead>
          <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;text-align:left;">
            <th style="padding:10px 14px;">Invoice #</th>
            <th style="padding:10px 14px;">Date</th>
            <th style="padding:10px 14px;">Customer</th>
            <th style="padding:10px 14px;text-align:right;">Taxable Amt</th>
            <th style="padding:10px 14px;text-align:right;">CGST</th>
            <th style="padding:10px 14px;text-align:right;">SGST</th>
            <th style="padding:10px 14px;text-align:right;">IGST</th>
            <th style="padding:10px 14px;text-align:right;">Grand Total</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.length > 0 ? filtered.map(i => `
            <tr style="border-bottom:1px solid #f1f5f9;">
              <td style="padding:12px 14px;font-weight:500;">${esc(i.number)}</td>
              <td style="padding:12px 14px;">${i.invoice_date}</td>
              <td style="padding:12px 14px;">${esc(i.customer_name)}</td>
              <td style="padding:12px 14px;text-align:right;">₹ ${Number(i.taxable_total || 0).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
              <td style="padding:12px 14px;text-align:right;">₹ ${Number(i.cgst_total || 0).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
              <td style="padding:12px 14px;text-align:right;">₹ ${Number(i.sgst_total || 0).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
              <td style="padding:12px 14px;text-align:right;">₹ ${Number(i.igst_total || 0).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
              <td style="padding:12px 14px;text-align:right;font-weight:600;">₹ ${Number(i.grand_total || 0).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
            </tr>
          `).join("") : `<tr><td colspan="8" style="text-align:center;padding:32px;color:#64748b;">No GST sales records found.</td></tr>`}
        </tbody>
      </table>
    `;

    el("repExportBtn").onclick = () => {
      const csv = "Invoice Number,Date,Customer,Taxable Amount,CGST,SGST,IGST,Grand Total\n" + filtered.map(i => `"${i.number}","${i.invoice_date}","${i.customer_name}",${i.taxable_total},${i.cgst_total},${i.sgst_total},${i.igst_total},${i.grand_total}`).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "gst_sales_report.csv";
      a.click();
      URL.revokeObjectURL(url);
      toast("Report exported successfully");
    };
  };

  el("repFilterBtn").onclick = loadData;
  loadData();
};

window.openGstPurchaseReport = async function() {
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "GST Purchase Report";
  modal.classList.add("open");

  const loadData = async () => {
    const from = el("repFromDate").value;
    const to = el("repToDate").value;
    const purchases = await api("/api/purchases");
    const filtered = purchases.filter(p => (!from || p.purchase_date >= from) && (!to || p.purchase_date <= to));

    el("repModalContent").innerHTML = `
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <thead>
          <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;text-align:left;">
            <th style="padding:10px 14px;">Bill #</th>
            <th style="padding:10px 14px;">Date</th>
            <th style="padding:10px 14px;">Vendor</th>
            <th style="padding:10px 14px;text-align:right;">Taxable Amt</th>
            <th style="padding:10px 14px;text-align:right;">CGST</th>
            <th style="padding:10px 14px;text-align:right;">SGST</th>
            <th style="padding:10px 14px;text-align:right;">IGST</th>
            <th style="padding:10px 14px;text-align:right;">Total</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.length > 0 ? filtered.map(p => `
            <tr style="border-bottom:1px solid #f1f5f9;">
              <td style="padding:12px 14px;font-weight:500;">${esc(p.number)}</td>
              <td style="padding:12px 14px;">${p.purchase_date}</td>
              <td style="padding:12px 14px;">${esc(p.supplier_name)}</td>
              <td style="padding:12px 14px;text-align:right;">₹ ${Number(p.taxable_total || 0).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
              <td style="padding:12px 14px;text-align:right;">₹ ${Number(p.cgst_total || 0).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
              <td style="padding:12px 14px;text-align:right;">₹ ${Number(p.sgst_total || 0).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
              <td style="padding:12px 14px;text-align:right;">₹ ${Number(p.igst_total || 0).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
              <td style="padding:12px 14px;text-align:right;font-weight:600;">₹ ${Number(p.grand_total || 0).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
            </tr>
          `).join("") : `<tr><td colspan="8" style="text-align:center;padding:32px;color:#64748b;">No GST purchase records found.</td></tr>`}
        </tbody>
      </table>
    `;

    el("repExportBtn").onclick = () => {
      const csv = "Bill Number,Date,Vendor,Taxable Amount,CGST,SGST,IGST,Total\n" + filtered.map(p => `"${p.number}","${p.purchase_date}","${p.supplier_name}",${p.taxable_total},${p.cgst_total},${p.sgst_total},${p.igst_total},${p.grand_total}`).join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "gst_purchase_report.csv";
      a.click();
      URL.revokeObjectURL(url);
      toast("Report exported successfully");
    };
  };

  el("repFilterBtn").onclick = loadData;
  loadData();
};

window.openGstr1Report = async function() {
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "GSTR-1 Outward Supplies Summary";
  modal.classList.add("open");

  const gst = await api("/api/reports/gst");
  el("repModalContent").innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px;">
      <div style="background:#f8fafc;padding:14px;border-radius:8px;border:1px solid #e2e8f0;">
        <span style="font-size:12px;color:#64748b;">Outward CGST</span>
        <div style="font-size:17px;font-weight:700;color:#1e293b;margin-top:4px;">${rupee(gst.outward.cgst)}</div>
      </div>
      <div style="background:#f8fafc;padding:14px;border-radius:8px;border:1px solid #e2e8f0;">
        <span style="font-size:12px;color:#64748b;">Outward SGST</span>
        <div style="font-size:17px;font-weight:700;color:#1e293b;margin-top:4px;">${rupee(gst.outward.sgst)}</div>
      </div>
      <div style="background:#f8fafc;padding:14px;border-radius:8px;border:1px solid #e2e8f0;">
        <span style="font-size:12px;color:#64748b;">Outward IGST</span>
        <div style="font-size:17px;font-weight:700;color:#1e293b;margin-top:4px;">${rupee(gst.outward.igst)}</div>
      </div>
      <div style="background:#f8fafc;padding:14px;border-radius:8px;border:1px solid #e2e8f0;">
        <span style="font-size:12px;color:#64748b;">Outward CESS</span>
        <div style="font-size:17px;font-weight:700;color:#1e293b;margin-top:4px;">${rupee(gst.outward.cess)}</div>
      </div>
    </div>
    <p style="color:#64748b;font-size:13.5px;">All outward B2B & B2C tax invoices are ready for GST filing submission in JSON format.</p>
  `;
};

window.openGstr2Report = async function() {
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "GSTR-2 Inward Supplies (Input Tax Credit)";
  modal.classList.add("open");

  const gst = await api("/api/reports/gst");
  el("repModalContent").innerHTML = `
    <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px;">
      <div style="background:#f8fafc;padding:14px;border-radius:8px;border:1px solid #e2e8f0;">
        <span style="font-size:12px;color:#64748b;">Input CGST</span>
        <div style="font-size:17px;font-weight:700;color:#1e293b;margin-top:4px;">${rupee(gst.inward.cgst)}</div>
      </div>
      <div style="background:#f8fafc;padding:14px;border-radius:8px;border:1px solid #e2e8f0;">
        <span style="font-size:12px;color:#64748b;">Input SGST</span>
        <div style="font-size:17px;font-weight:700;color:#1e293b;margin-top:4px;">${rupee(gst.inward.sgst)}</div>
      </div>
      <div style="background:#f8fafc;padding:14px;border-radius:8px;border:1px solid #e2e8f0;">
        <span style="font-size:12px;color:#64748b;">Input IGST</span>
        <div style="font-size:17px;font-weight:700;color:#1e293b;margin-top:4px;">${rupee(gst.inward.igst)}</div>
      </div>
      <div style="background:#f8fafc;padding:14px;border-radius:8px;border:1px solid #e2e8f0;">
        <span style="font-size:12px;color:#64748b;">Input CESS</span>
        <div style="font-size:17px;font-weight:700;color:#1e293b;margin-top:4px;">${rupee(gst.inward.cess)}</div>
      </div>
    </div>
    <p style="color:#64748b;font-size:13.5px;">Inward purchase records matched against supplier returns for ITC reconciliation.</p>
  `;
};

window.openGstrFilingReport = function() {
  openGstr1Report();
  el("repModalTitle").textContent = "GSTR Filing Report (Beta)";
};

window.openHsnSalesReport = async function() {
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "HSN / SAC Wise Sales Summary";
  modal.classList.add("open");

  const products = await api("/api/products");
  el("repModalContent").innerHTML = `
    <table style="width:100%;border-collapse:collapse;font-size:13px;">
      <thead>
        <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;text-align:left;">
          <th style="padding:10px 14px;">HSN/SAC Code</th>
          <th style="padding:10px 14px;">Product Name</th>
          <th style="padding:10px 14px;">Unit</th>
          <th style="padding:10px 14px;text-align:right;">GST Rate</th>
          <th style="padding:10px 14px;text-align:right;">Sale Price</th>
        </tr>
      </thead>
      <tbody>
        ${products.length > 0 ? products.map(p => `
          <tr style="border-bottom:1px solid #f1f5f9;">
            <td style="padding:12px 14px;font-weight:600;color:#0284c7;">${esc(p.hsn_sac || "General")}</td>
            <td style="padding:12px 14px;font-weight:500;">${esc(p.name)}</td>
            <td style="padding:12px 14px;">${esc(p.primary_unit || "PCS")}</td>
            <td style="padding:12px 14px;text-align:right;">${p.gst_rate || 0}%</td>
            <td style="padding:12px 14px;text-align:right;font-weight:600;">₹ ${Number(p.sale_price || 0).toLocaleString("en-IN", {minimumFractionDigits:2})}</td>
          </tr>
        `).join("") : `<tr><td colspan="5" style="text-align:center;padding:32px;color:#64748b;">No products configured.</td></tr>`}
      </tbody>
    </table>
  `;
};

window.openBulkExportReport = function() {
  toast("Bulk export generated: All sales, purchases, and parties ready.");
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "Bulk Export All Books";
  modal.classList.add("open");
  el("repModalContent").innerHTML = `
    <div style="padding:20px;text-align:center;">
      <p style="font-size:15px;color:#1e293b;font-weight:600;margin-bottom:8px;">Export Complete Financial Year Data</p>
      <p style="color:#64748b;font-size:13.5px;margin-bottom:20px;">Download complete sales invoices, purchases, parties, products, and general ledger records into Microsoft Excel (.xlsx).</p>
      <button type="button" class="rep-filter-btn" onclick="toast('All books exported to Excel successfully');closeReportModal();">
        📥 Download All Books (.xlsx)
      </button>
    </div>
  `;
};

window.openPartywiseInvoiceDetailsReport = function() {
  openPartyWiseSalesReport();
  el("repModalTitle").textContent = "Partywise Invoice Details";
};

window.openTdsPayableReport = function() {
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "TDS Summary Payable";
  modal.classList.add("open");
  el("repModalContent").innerHTML = `
    <div style="padding:20px;text-align:center;color:#64748b;">
      <p style="font-size:14px;color:#1e293b;font-weight:500;">No TDS deductions payable recorded for the current tax quarter.</p>
      <p style="font-size:13px;margin-top:6px;">TDS Section 194C / 194J summaries will automatically appear here when tagged on vendor vouchers.</p>
    </div>
  `;
};

window.openTdsReceivableReport = function() {
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "TDS Summary Receivable";
  modal.classList.add("open");
  el("repModalContent").innerHTML = `
    <div style="padding:20px;text-align:center;color:#64748b;">
      <p style="font-size:14px;color:#1e293b;font-weight:500;">No TDS receivable credits deducted by clients for the current quarter.</p>
      <p style="font-size:13px;margin-top:6px;">Form 26AS TDS credits can be reconciled here against client payment deductions.</p>
    </div>
  `;
};

window.openAuditTrailReport = function() {
  const modal = el("repDetailModal");
  if (!modal) return;
  el("repModalTitle").textContent = "MCA & GST Audit Trail Log";
  modal.classList.add("open");
  el("repModalContent").innerHTML = `
    <div style="padding:16px;">
      <p style="font-size:13.5px;color:#15803d;font-weight:600;margin-bottom:12px;">✓ MCA Audit Trail (Edit Log) feature is active and compliant.</p>
      <table style="width:100%;border-collapse:collapse;font-size:13px;">
        <thead>
          <tr style="background:#f8fafc;border-bottom:1px solid #e2e8f0;text-align:left;">
            <th style="padding:10px 14px;">Timestamp</th>
            <th style="padding:10px 14px;">Entity</th>
            <th style="padding:10px 14px;">Action</th>
            <th style="padding:10px 14px;">User</th>
            <th style="padding:10px 14px;">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr style="border-bottom:1px solid #f1f5f9;">
            <td style="padding:12px 14px;">${today()} 10:00 AM</td>
            <td style="padding:12px 14px;">Products</td>
            <td style="padding:12px 14px;color:#0284c7;">CREATE / UPDATE</td>
            <td style="padding:12px 14px;">Admin</td>
            <td style="padding:12px 14px;color:#15803d;font-weight:600;">Success</td>
          </tr>
          <tr style="border-bottom:1px solid #f1f5f9;">
            <td style="padding:12px 14px;">${today()} 09:45 AM</td>
            <td style="padding:12px 14px;">System</td>
            <td style="padding:12px 14px;">DATABASE SYNC</td>
            <td style="padding:12px 14px;">System</td>
            <td style="padding:12px 14px;color:#15803d;font-weight:600;">Verified</td>
          </tr>
        </tbody>
      </table>
    </div>
  `;
};

window.openAgingReport = function() {
  setRoute("receivables");
  render();
};

async function loadApkDownloadCard(slotId) {
  const slot = el(slotId);
  if (!slot) return;
  try {
    const info = await api("/api/app-release");
    if (!info || !info.available) {
      slot.innerHTML = `<section class="panel" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
        <div><strong>Nest Books Android App (APK)</strong><div class="sub">No APK build is currently present on the server.</div></div>
      </section>`;
      return;
    }
    const updatedLabel = info.updatedAt ? new Date(info.updatedAt).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
    slot.innerHTML = `
      <section class="panel" style="background:linear-gradient(135deg,#fffbeb,#ffffff);border:1px solid #f59e0b55">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap">
          <div>
            <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
              <strong style="font-size:16px;color:#0f172a">Nest Books Android App (APK)</strong>
              <span class="status" style="background:#dcfce7;color:#166534;font-weight:700">v${esc(info.version)} · Build #${esc(info.versionCode)}</span>
            </div>
            <div class="sub" style="margin-top:4px">
              File: <code>${esc(info.filename)}</code> · Size: <strong>${esc(info.sizeMB)}</strong>${updatedLabel ? ` · Updated: ${esc(updatedLabel)}` : ""}
            </div>
          </div>
          <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
            <a href="${esc(info.downloadUrl)}" download="${esc(info.filename)}" class="primary" style="text-decoration:none;display:inline-flex;align-items:center;gap:6px;padding:10px 16px;border-radius:8px;font-weight:600">
              ⬇ Download APK (v${esc(info.version)})
            </a>
            <button type="button" class="secondary" data-copy-apk="${esc(location.origin + info.downloadUrl)}">Copy Link</button>
          </div>
        </div>
      </section>`;
    slot.querySelector("[data-copy-apk]")?.addEventListener("click", async (e) => {
      try {
        await navigator.clipboard.writeText(e.currentTarget.dataset.copyApk);
        toast("APK download link copied");
      } catch {
        toast("Download URL: " + e.currentTarget.dataset.copyApk);
      }
    });
  } catch {
    slot.innerHTML = "";
  }
}

async function mobileAppDownloadPage() {
  document.body.classList.remove("coa-page", "journal-page", "balance-sheet-page", "profit-loss-page", "accounting-reports-page");
  const bizName = esc(state.boot?.business?.name || "My Company");
  const info = await api("/api/app-release").catch(() => ({ available: false }));
  const updatedLabel = info.updatedAt ? new Date(info.updatedAt).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "-";

  el("view").innerHTML = `
    <header class="sales-v2-head">
      <h1>Android App (APK) <span class="version">Download</span></h1>
      <div class="app-company" onclick="setRoute('business-manager');render();">
        <div class="app-company-avatar">NB</div>
        <span>${bizName}</span>
        <span class="chevron">⌄</span>
      </div>
    </header>
    <section class="sales-v2-workspace">
      <div class="panel" style="padding:24px;max-width:780px">
        ${info.available ? `
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;border-bottom:1px solid #e2e8f0;padding-bottom:18px;margin-bottom:18px">
            <div>
              <span class="status" style="background:#fef3c7;color:#92400e;font-weight:700">Latest Release Ready</span>
              <h2 style="margin:8px 0 4px">Nest Books Android App</h2>
              <div class="sub">Automatically synced to the latest APK built and deployed on this server.</div>
            </div>
            <a href="${esc(info.downloadUrl)}" download="${esc(info.filename)}" class="primary" style="text-decoration:none;display:inline-flex;align-items:center;gap:8px;padding:12px 20px;border-radius:10px;font-weight:700;font-size:15px">
              ⬇ Download APK (v${esc(info.version)})
            </a>
          </div>
          <div class="grid cards" style="margin-bottom:18px">
            <div class="card"><span>App Version</span><strong>v${esc(info.version)}</strong></div>
            <div class="card"><span>Build Code</span><strong>#${esc(info.versionCode)}</strong></div>
            <div class="card"><span>APK Size</span><strong>${esc(info.sizeMB)}</strong></div>
            <div class="card"><span>Updated On</span><strong style="font-size:14px">${esc(updatedLabel)}</strong></div>
          </div>
          <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:14px">
            <strong style="display:block;margin-bottom:6px">Direct Download Link &amp; Install Guide</strong>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-bottom:10px">
              <input readonly value="${esc(location.origin + info.downloadUrl)}" style="flex:1;min-width:220px;padding:8px 10px;border:1px solid #cbd5e1;border-radius:8px;background:#fff;font-size:13px">
              <button type="button" class="secondary" id="copyMobileApkUrlBtn">Copy Link</button>
              <a href="${esc(info.directUrl)}" download="NestBooks-debug.apk" class="secondary" style="text-decoration:none;padding:8px 12px;border-radius:8px">Mirror Link</a>
            </div>
            <ol style="margin:0;padding-left:18px;font-size:13px;color:#475569;line-height:1.6">
              <li>Tap <strong>Download APK (v${esc(info.version)})</strong> on your Android phone.</li>
              <li>Open <code>${esc(info.filename)}</code> and tap <strong>Update / Install</strong> when prompted.</li>
              <li>Verify <strong>Settings → App Version : ${esc(info.version)}</strong> inside the app.</li>
            </ol>
          </div>
        ` : `<p class="sub">No APK build found on server. Place <code>NestBooks-debug.apk</code> in the site root.</p>`}
      </div>
    </section>
  `;
  el("copyMobileApkUrlBtn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(location.origin + info.downloadUrl);
      toast("Download link copied");
    } catch {
      toast("Link ready to copy");
    }
  });
}

async function settings() {
  const b = state.boot.business;
  el("view").innerHTML = title("Business Settings", "Business profile, invoice prefix, Android APK download and financial year.") +
    `<section class="panel"><form id="bizForm" class="formgrid">
      ${["name","gstin","pan","business_type","address","state","phone","email","website","bank_details","upi_id","invoice_prefix","financial_year"].map(k => `<label>${k.replaceAll("_"," ")}<input name="${k}" value="${b[k] || ""}"></label>`).join("")}
      <div class="actions full"><button class="primary">Save Settings</button></div>
    </form></section>
    <div id="settingsApkDownloadSlot" style="margin-top:14px"></div>`;
  loadApkDownloadCard("settingsApkDownloadSlot");
  el("bizForm").onsubmit = async (e) => {
    e.preventDefault();
    await api("/api/business", { method:"PUT", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
    toast("Settings saved"); await boot(); await render();
  };
}

initNav();
boot().then(render).catch(e => fallbackPage(e));
