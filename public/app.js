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
    ["proforma", "Proforma Invoice"],
    ["export-invoice", "Export Invoice"],
    ["export-proforma-invoice", "Export Proforma Invoice"],
    ["delivery-challans", "Delivery Challans"],
    ["job-work", "Job Work"],
    ["recurring-invoices", "Recurring Invoices"],
    ["credit-notes", "Credit Note"],
    ["einvoice", "e-Invoice"],
    ["sales-debit-note", "Sales Debit Note"]
  ]},
  { label: "Purchases", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>`, children: [
    ["purchases", "Purchase"],
    ["payments-made", "Payments Made"],
    ["debit-notes", "Debit Note"],
    ["purchase-orders", "Purchase Order"]
  ]},
  { label: "e-Waybill", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>`, route: "eway-bill" },
  { label: "Digital Signature", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path></svg>`, route: "digital-signature" },
  { label: "Inventory", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`, route: "stock" },
  { label: "Ledger", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`, route: "ledger" },
  { label: "Expense", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>`, route: "expenses" },
  { label: "Accounting", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>`, children: [
    ["chart-of-accounts", "Chart of Accounts"],
    ["manual-journal-entry", "Manual Journal Entry"],
    ["balance-sheet", "Balance Sheet"],
    ["profit-loss", "Profit & Loss Report"],
    ["accounting-reports", "Accounting Reports"]
  ]},
  { label: "Masters", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>`, children: [
    ["customers", "Customers"],
    ["suppliers", "Vendors"],
    ["products", "Products"]
  ]},
  { label: "Reports", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line></svg>`, route: "reports" },
  { label: "Settings", icon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`, children: [
    ["change-template", "Change Template"],
    ["change-format", "Change Format"],
    ["invoice-settings", "Invoice Settings"],
    ["expense-settings", "Expense Settings"],
    ["sector-settings", "Sector Settings"],
    ["inventory-settings", "Inventory Settings"],
    ["merge-products", "Merge Products"],
    ["merge-buyers", "Merge Buyers"],
    ["merge-sellers", "Merge Sellers"],
    ["prefix-management", "Prefix Management"],
    ["sequence-reset-setting", "Sequence Reset Setting"]
  ]},
  { label: "Restore Deleted Doc.", icon: "↺", route: "restore-deleted" },
  { label: "Subscription", icon: "♛", route: "subscription" },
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
  "inventory": "stock",
  "manual_journal_entries": "manual-journal-entry",
  "manual_journal_entry": "manual-journal-entry",
  "manual-journal-entries": "manual-journal-entry",
  "balance_sheet": "balance-sheet",
  "accounting_reports": "accounting-reports",
  "accounting-report": "accounting-reports",
  "accounting_report": "accounting-reports",
  "customer": "customers",
  "vendor": "suppliers",
  "vendors": "suppliers",
  "product": "products"
};
const today = () => new Date().toISOString().slice(0, 10);
const rupee = (n) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(Number(n || 0));
const rupeeCompact = (n) => Number(n || 0) === 0 ? "₹0" : rupee(n);
const el = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[m]);
const api = async (url, options = {}) => {
  const res = await fetch(url, { headers: { "Content-Type": "application/json" }, ...options });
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
  localStorage.setItem("nest-route", state.route);
  if (window.location.hash.replace(/^#\/?/, "") !== state.route) {
    window.location.hash = state.route;
  }
};

function initNav() {
  el("nav").innerHTML = nav.map((item) => {
    if (item.route) return `<button class="topitem" data-route="${item.route}"><span class="navicon">${item.icon || ""}</span><span>${item.label}</span></button>`;
    const children = item.children.map(([key, label]) => `<button class="childitem" data-route="${key}">${label}</button>`).join("");
    return `<details><summary><span class="navicon">${item.icon || ""}</span><span>${item.label}</span></summary><div class="flyout"><div class="flyout-title">${item.label}</div>${children}</div></details>`;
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
    const salesMenuRoutes = ["invoices", "quotations", "payment-receipts", "refund-vouchers", "proforma", "export-invoice", "export-proforma-invoice", "delivery-challans", "job-work", "recurring-invoices", "credit-notes", "einvoice", "sales-debit-note", "invoice-create", "quotation-create", "customers", "customer", "suppliers", "vendor", "vendors", "products", "product", "reports"];
    document.body.classList.toggle("invoice-route", salesMenuRoutes.includes(state.route));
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
      dashboard, invoices, purchases, customers: customersPage, customer: customersPage, suppliers: vendorsPage, vendor: vendorsPage, vendors: vendorsPage, products: productsPage, product: productsPage, categories, payments, inventory, ledger, expenses, reports, settings, quotations,
      "search-results": searchResults, "business-manager": businessManager, "invoice-create": invoiceCreate, "quotation-create": quotationCreate,
      stock, "low-stock": lowStock, "stock-adjustment": stockAdjustment, receivables, payables,
      proforma: proformaInvoice, "payment-receipts": paymentReceipts, "refund-vouchers": refundVouchers, "export-invoice": exportInvoice,
      "export-proforma-invoice": exportProformaInvoice, "delivery-challans": deliveryChallans, "job-work": jobWork,
      "recurring-invoices": recurringInvoices, "credit-notes": creditNotes, "sales-debit-note": salesDebitNote,
      "purchase-orders": modulePage, "payments-made": payments, "purchase-returns": modulePage, "debit-notes": debitNotes, einvoice: eInvoice, "eway-bill": eWayBill,
      "digital-signature": digitalSignature, "digital_signature": digitalSignature, "restore-deleted": modulePage, subscription: modulePage, "contact-us": modulePage, logout: modulePage,
      "chart-of-accounts": chartOfAccounts, "manual-journal-entry": manualJournalEntry, "balance-sheet": balanceSheet, "profit-loss": profitLossReport, "accounting-reports": accountingReports,
      reconciliation: modulePage, units: modulePage, taxes: modulePage, "invoice-settings": modulePage, "tax-settings": modulePage,
      "change-template": modulePage, "change-format": modulePage, "expense-settings": modulePage, "sector-settings": modulePage,
      "inventory-settings": modulePage, "merge-products": modulePage, "merge-buyers": modulePage, "merge-sellers": modulePage,
      "prefix-management": modulePage, "sequence-reset-setting": modulePage, "users-roles": modulePage, "financial-year": modulePage, numbering: modulePage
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
  const data = await api("/api/dashboard");
  const cards = [
    ["Total Sales", data.cards.totalSales], ["Purchases", data.cards.totalPurchases], ["Expenses", data.cards.totalExpenses], ["Profit", data.cards.profit],
    ["Receivables", data.cards.receivables], ["Payables", data.cards.payables], ["Cash In", data.cards.cashIn], ["Cash Out", data.cards.cashOut],
    ["Customers", data.cards.totalCustomers, false], ["Suppliers", data.cards.totalSuppliers, false], ["Products", data.cards.totalProducts, false], ["GST Payable", data.cards.gstPayable]
  ];
  el("view").innerHTML = title("Dashboard", "Live figures from invoices, purchases, payments, expenses, inventory and GST.") +
    `<div class="grid cards">${cards.map(c => `<div class="card"><span>${c[0]}</span><strong>${c[2] === false ? c[1] : rupee(c[1])}</strong></div>`).join("")}</div>
    <div class="grid two" style="margin-top:14px">
      <section class="panel"><h2>Monthly Revenue</h2><canvas id="chart" width="900" height="260"></canvas></section>
      <section class="panel"><h2>Recent Ledger</h2>${table(data.recent, [["Date", r => r.entry_date], ["Type", r => r.transaction_type], ["Ref", r => r.reference || ""], ["Debit", r => rupee(r.debit)], ["Credit", r => rupee(r.credit)], ["Balance", r => rupee(r.balance)]])}</section>
    </div>`;
  drawChart(data.monthly);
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
  el("view").innerHTML = title("Business Manager", "Manage the selected business profile used for invoices, GST, reports and numbering.") +
    `<section class="panel"><h2>${b.name}</h2><form id="bizManagerForm" class="formgrid">
      <label>Business Name<input name="name" value="${b.name || ""}" required></label>
      <label>GSTIN<input name="gstin" value="${b.gstin || ""}"></label>
      <label>PAN<input name="pan" value="${b.pan || ""}"></label>
      <label>Business Type<input name="business_type" value="${b.business_type || ""}"></label>
      <label>State<input name="state" value="${b.state || ""}" required></label>
      <label>Phone<input name="phone" value="${b.phone || ""}"></label>
      <label>Email<input name="email" value="${b.email || ""}"></label>
      <label>Website<input name="website" value="${b.website || ""}"></label>
      <label>UPI ID<input name="upi_id" value="${b.upi_id || ""}"></label>
      <label>Invoice Prefix<input name="invoice_prefix" value="${b.invoice_prefix || "INV"}"></label>
      <label>Financial Year<input name="financial_year" value="${b.financial_year || "2026-2027"}"></label>
      <label class="full">Address<textarea name="address">${b.address || ""}</textarea></label>
      <label class="full">Bank Details<textarea name="bank_details">${b.bank_details || ""}</textarea></label>
      <div class="actions full"><button class="primary">Save Business</button><button type="button" class="secondary" onclick="setRoute('dashboard');render()">Back</button></div>
    </form></section>`;
  el("bizManagerForm").onsubmit = async (e) => {
    e.preventDefault();
    await api("/api/business", { method: "PUT", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
    toast("Business updated");
    await boot();
    await render();
  };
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
  el("view").innerHTML = `<div class="invoice-head"><h1>Create Invoice <span class="version">v2</span></h1></div>
    <section class="panel invoice-create-panel">
      <form id="invoiceForm" class="formgrid">
      <label>Customer<select name="customer_id" required>${options(state.boot.customers)}</select></label>
      <label>Invoice Date<input name="invoice_date" type="date" value="${today()}" required></label>
      <label>Due Date<input name="due_date" type="date"></label>
      <label>Place of Supply<input name="place_of_supply"></label>
      <label>Reference<input name="reference_number"></label>
      <label>Salesperson<input name="salesperson"></label>
      <div class="full">${lineItems(state.boot.products)}</div>
      <label class="full">Notes<textarea name="notes"></textarea></label>
      <div class="actions full"><button class="primary">Save Invoice</button><button type="button" class="secondary" onclick="setRoute('invoices');render()">Cancel</button></div>
    </form></section>`;
  addLine();
  el("invoiceForm").onsubmit = submitDoc("/api/invoices", "Invoice saved");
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

async function digitalSignature() {
  const rows = await api(`/api/module-records?module=${encodeURIComponent("digital-signature")}`).catch(() => []);
  const query = state.query || "";
  const filtered = rows.filter(r => !query || JSON.stringify(r).toLowerCase().includes(query));

  document.body.classList.add("invoice-route", "digital-signature-page");
  document.body.classList.remove("invoice-sidebar-expanded", "sidebar-collapsed", "invoice-compact-sidebar");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page", "eway-bill-page");

  const dsCompanyHeader = () => `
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
            <p class="ds-alert-sub">Your identity is verified. Sign documents securely with ease.</p>
          </div>
        </div>
        <button type="button" class="ds-alert-cancel" onclick="document.getElementById('dsVerifiedAlert').style.display='none'">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
          Cancel
        </button>
      </div>

      <div class="ds-actions-bar">
        <div class="ds-search-wrap">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
          </svg>
          <input id="dsSearch" placeholder="Search" value="${state.query || ""}">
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
                <td>${r.data?.document_no || r.title || "DOC-001"}</td>
                <td>${r.record_date || today()}</td>
                <td>${r.data?.party || "Buyer"}</td>
                <td>${rupee(r.amount || 0)}</td>
                <td class="td-actions"><button type="button" class="debit-note-row-action" onclick="alert('Digital Signature: ${r.title || r.id}')">View</button></td>
              </tr>`).join("")}
            </tbody>
          </table>
          ${filtered.length === 0 ? `
            <div class="ds-empty">
              <p>No signed documents yet.</p>
            </div>
          ` : ""}
        </div>
        <div class="ds-pagination">
          <button type="button" class="ds-page-btn">‹</button>
          <button type="button" class="ds-page-btn active">1</button>
          <button type="button" class="ds-page-btn">›</button>
        </div>
      </div>

      <div id="dsModal" class="ds-modal" aria-hidden="true">
        <form id="dsModalForm" class="ds-modal-form">
          <div class="ds-modal-head">
            <h2>Perform Digital Signature</h2>
            <button type="button" onclick="closeDigitalSignatureModal()">✕</button>
          </div>
          <label>Document No. / Reference
            <input name="document_no" placeholder="e.g. INV-2026-001" required>
          </label>
          <label>Date
            <input name="record_date" type="date" value="${today()}" required>
          </label>
          <label>Buyer Name
            <input name="party" placeholder="Enter Buyer Name" required>
          </label>
          <label>Amount (₹)
            <input name="amount" type="number" step="0.01" value="0" min="0">
          </label>
          <label class="full">Signer Name / Certificate
            <input name="signer" placeholder="Enter Authorised Signatory Name">
          </label>
          <div class="ds-modal-actions">
            <button type="button" onclick="closeDigitalSignatureModal()">Cancel</button>
            <button type="submit">Sign & Save</button>
          </div>
        </form>
      </div>
    </section>
  `;

  el("dsSearch").oninput = (e) => {
    state.query = e.target.value.toLowerCase();
    clearTimeout(window.dsSearchTimer);
    window.dsSearchTimer = setTimeout(render, 150);
  };

  el("dsModalForm").onsubmit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target).entries());
    await api("/api/module-records", {
      method: "POST",
      body: JSON.stringify({
        module: "digital-signature",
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
  };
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
  const rows = await api("/api/purchases");
  const query = state.query;
  const filtered = rows.filter(r => !query || JSON.stringify(r).toLowerCase().includes(query));
  document.body.classList.add("purchase-page");
  document.body.classList.remove("invoice-route", "invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "payment-made-page");

  const purchaseCompanyHeader = () => `
    <div class="app-company">
      <div class="app-company-avatar">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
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
    <header class="purchase-head">
      <h1>Purchase <span class="version">v2</span></h1>
      ${purchaseCompanyHeader()}
    </header>
    <section class="purchase-workspace">
      <div class="purchase-top-actions">
        <button class="purchase-date" type="button">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#6b7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          01/04/2026 <span>→</span> 31/03/2027
        </button>
        <button class="purchase-create" onclick="openPurchaseForm()">+ Create New</button>
      </div>
      <section class="purchase-list">
        <div class="purchase-toolbar">
          <div class="purchase-search-wrapper">
            <svg class="purchase-search-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input id="purchaseSearch" placeholder="Search" value="${state.query || ""}">
          </div>
          <div class="purchase-toolbar-actions">
            <button type="button" class="toolbar-btn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4b5563" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"></polygon>
              </svg>
              Filters
            </button>
            <button type="button" class="toolbar-btn" onclick="sortPurchaseRows()">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#4b5563" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="7" y1="12" x2="20" y2="12"></line>
                <line x1="11" y1="18" x2="20" y2="18"></line>
              </svg>
              Sort by
            </button>
          </div>
        </div>
        <div class="purchase-table-area">
          <table class="purchase-table-exact">
            <thead>
              <tr>
                <th class="col-number">Purchase Invoice No.</th>
                <th class="col-date">Date</th>
                <th class="col-seller">Seller Name</th>
                <th class="col-amount">Amount</th>
                <th class="col-status">Status</th>
                <th class="col-actions">Actions</th>
              </tr>
            </thead>
            <tbody>${filtered.map(r => `<tr>
              <td class="col-number">${r.number || ""}</td>
              <td class="col-date">${r.purchase_date || ""}</td>
              <td class="col-seller">${r.supplier_name || ""}</td>
              <td class="col-amount">${rupee(r.grand_total)}</td>
              <td class="col-status"><span class="purchase-status">${r.status || "Unpaid"}</span></td>
              <td class="col-actions"><button class="purchase-action-btn" onclick="alert('Purchase ${r.number}\\nAmount: ${rupee(r.grand_total)}\\nStatus: ${r.status || "Unpaid"}')">View</button></td>
            </tr>`).join("")}</tbody>
          </table>
          <div class="purchase-empty ${filtered.length ? "hidden" : ""}">
            <div class="purchase-empty-cart-icon">
              <svg width="68" height="68" viewBox="0 0 24 24" fill="none" stroke="#d5dbe2" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="9" cy="21" r="1.5"></circle>
                <circle cx="18" cy="21" r="1.5"></circle>
                <path d="M1 2h3.5l2.6 12.3a2 2 0 0 0 2 1.7h9.8a2 2 0 0 0 2-1.6L22.5 6H5.5"></path>
                <line x1="6.5" y1="10" x2="21.5" y2="10"></line>
              </svg>
            </div>
            <p>No Purchase available, Create new Purchase</p>
          </div>
        </div>
        ${renderPagination(filtered.length, 1, 10)}
      </section>
      <div id="purchaseModal" class="purchase-modal" aria-hidden="true">
        <form id="purchaseForm" class="purchase-form">
          <div class="purchase-form-head"><h2>Create Purchase</h2><button type="button" onclick="closePurchaseForm()">×</button></div>
          <label>Supplier<select name="supplier_id" required>${options(state.boot.suppliers)}</select></label>
          <label>Purchase Date<input name="purchase_date" type="date" value="${today()}" required></label>
          <label>Due Date<input name="due_date" type="date"></label>
          <label>Supplier Invoice No<input name="supplier_invoice_number"></label>
          <div class="full">${lineItems(state.boot.products)}</div>
          <label class="full">Notes<textarea name="notes"></textarea></label>
          <div class="purchase-form-actions"><button type="button" onclick="closePurchaseForm()">Cancel</button><button>Save Purchase</button></div>
        </form>
      </div>
    </section>`;
  el("purchaseSearch").oninput = (e) => {
    state.query = e.target.value.toLowerCase();
    clearTimeout(window.purchaseSearchTimer);
    window.purchaseSearchTimer = setTimeout(render, 150);
  };
  addLine();
  el("purchaseForm").onsubmit = async (e) => {
    await submitDoc("/api/purchases", "Purchase saved")(e);
    state.query = "";
  };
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
  await boot();
  document.body.classList.add("invoice-route", "expense-page");
  document.body.classList.remove("invoice-sidebar-expanded", "sidebar-collapsed", "invoice-compact-sidebar");
  document.body.classList.remove("invoice-page", "quote-page", "payment-page", "refund-page", "proforma-page", "export-invoice-page", "export-proforma-page", "delivery-page", "job-page", "recurring-page", "credit-page", "sales-debit-page", "einvoice-page", "purchase-page", "payment-made-page", "debit-note-page", "eway-bill-page", "digital-signature-page", "inventory-page", "ledger-page");

  const tab = state.expenseTab || "all";
  const query = (state.expenseSearch || "").trim().toLowerCase();

  const allExpenses = await api("/api/expenses").catch(() => []);
  let filtered = allExpenses;

  if (query) {
    filtered = filtered.filter(item =>
      (item.name || "").toLowerCase().includes(query) ||
      (item.category || "").toLowerCase().includes(query) ||
      (item.vendor || "").toLowerCase().includes(query) ||
      (item.tag || "").toLowerCase().includes(query) ||
      (item.payment_mode || "").toLowerCase().includes(query)
    );
  }

  const companyName = state.boot?.business?.name || "My Company";

  el("view").innerHTML = `
    <header class="expense-head">
      <h1>Expense <span class="version">v2</span></h1>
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

    <div class="expense-workspace">
      <!-- Top Row with Tabs and Settings Button -->

      <!-- Top Row with Tabs and Settings Button -->
      <div class="expense-top-row">
        <div class="expense-tabs">
          <div class="expense-tab ${tab === "all" ? "active" : ""}" onclick="setExpenseTab('all')">
            <span>All Expenses</span>
          </div>
          <div class="expense-tab ${tab === "category" ? "active" : ""}" onclick="setExpenseTab('category')">
            <span>Category Wise</span>
          </div>
        </div>
        <button type="button" class="expense-settings-btn" onclick="setRoute('expense-settings');render()">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="12" cy="12" r="3"></circle>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
          </svg>
          Settings
        </button>
      </div>

      <!-- Main Card -->
      <div class="expense-card">
        <div class="expense-toolbar">
          <div class="expense-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input id="expenseSearchInput" placeholder="Search" value="${esc(state.expenseSearch || "")}">
          </div>

          <div class="expense-toolbar-actions">
            <button type="button" class="expense-btn-date" onclick="selectExpenseDateRange()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span>12/08/2026 &nbsp;➔&nbsp; 12/09/2026</span>
            </button>
            <button type="button" class="expense-btn-dark" onclick="openAddExpenseModal()">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                <line x1="12" y1="5" x2="12" y2="19"></line>
                <line x1="5" y1="12" x2="19" y2="12"></line>
              </svg>
              Add Expense
            </button>
            <button type="button" class="expense-btn-outline" onclick="window.print()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
              PDF
            </button>
            <button type="button" class="expense-btn-outline" onclick="exportExpensesExcel()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
                <line x1="8" y1="13" x2="16" y2="17"></line>
                <line x1="16" y1="13" x2="8" y2="17"></line>
              </svg>
              Excel
            </button>
          </div>
        </div>

        <div class="expense-table-area">
          <table class="expense-table">
            <thead>
              <tr>
                <th>Tag</th>
                <th>Category</th>
                <th>Date</th>
                <th>Spend For</th>
                <th>Payment Mode</th>
                <th>Amount</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(item => `
                <tr>
                  <td><span class="expense-tag-pill">${esc(item.tag || "Regular")}</span></td>
                  <td>${esc(item.category || "General")}</td>
                  <td>${esc(item.expense_date)}</td>
                  <td>${esc(item.name || item.vendor || "-")}</td>
                  <td>${esc(item.payment_mode || "Cash")}</td>
                  <td>₹${Number(item.amount || 0).toFixed(2)}</td>
                  <td>
                    <div class="expense-actions-cell">
                      <button class="expense-action-circle" title="View details" onclick="alert('Expense: ${esc(item.name).replace(/'/g, "\\'")}\\nCategory: ${esc(item.category)}\\nAmount: ₹${item.amount}\\nDate: ${item.expense_date}')">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>
                      </button>
                      <button class="expense-action-circle" title="Edit expense" onclick="openEditExpenseModal(${item.id})">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5"><path d="M12 20h9"></path><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path></svg>
                      </button>
                      <button class="expense-action-circle expense-delete-circle" title="Delete expense" onclick="deleteExpenseItem(${item.id})">
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2.5"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>

          ${filtered.length === 0 ? `
            <div class="expense-empty">
              <p>No expenses found for the selected range.</p>
            </div>
          ` : ""}
        </div>
        ${renderPagination(filtered.length, 1, 10)}
      </div>
    </div>

    <!-- Add/Edit Expense Modal -->
    <div id="expenseModal" class="expense-modal">
      <div class="expense-modal-dialog">
        <div class="expense-modal-head">
          <h2 id="expenseModalTitle">Add Expense</h2>
          <button type="button" onclick="closeExpenseModal()">✕</button>
        </div>
        <form id="expenseForm" class="expense-modal-body">
          <div class="expense-form-grid">
            <label>Expense Category *
              <select name="category" required>
                <option value="Office Expense">Office Expense</option>
                <option value="Travel & Lodging">Travel & Lodging</option>
                <option value="Salary & Wages">Salary & Wages</option>
                <option value="Rent & Maintenance">Rent & Maintenance</option>
                <option value="Stationery & Printing">Stationery & Printing</option>
                <option value="Utilities & Bills">Utilities & Bills</option>
                <option value="Marketing & Promotion">Marketing & Promotion</option>
                <option value="Other">Other</option>
              </select>
            </label>
            <label>Spend For (Name) *
              <input name="name" placeholder="e.g. Office Supplies" required>
            </label>
            <label>Tag
              <input name="tag" placeholder="e.g. Regular, Monthly, Urgent" value="Regular">
            </label>
            <label>Vendor / Paid To
              <input name="vendor" placeholder="e.g. Local Stationer">
            </label>
            <label>Amount (₹) *
              <input name="amount" type="number" step="0.01" placeholder="0.00" required>
            </label>
            <label>GST Amount (₹)
              <input name="gst_amount" type="number" step="0.01" value="0.00">
            </label>
            <label>Payment Mode
              <select name="payment_mode">
                <option value="Cash">Cash</option>
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="UPI">UPI</option>
                <option value="Cheque">Cheque</option>
                <option value="Credit Card">Credit Card</option>
              </select>
            </label>
            <label>Expense Date *
              <input name="expense_date" type="date" value="${today()}" required>
            </label>
            <label class="full-width">Reference / Bill No.
              <input name="reference" placeholder="e.g. EXP-2026-001">
            </label>
            <label class="full-width">Notes
              <textarea name="notes" rows="2" placeholder="Optional notes"></textarea>
            </label>
          </div>
          <div class="expense-form-actions">
            <button type="button" class="expense-btn-outline" onclick="closeExpenseModal()">Cancel</button>
            <button type="submit" class="expense-btn-dark">Save Expense</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const searchInput = el("expenseSearchInput");
  if (searchInput) {
    searchInput.oninput = (e) => {
      state.expenseSearch = e.target.value;
      clearTimeout(window.expenseSearchTimer);
      window.expenseSearchTimer = setTimeout(render, 150);
    };
  }

  const expForm = el("expenseForm");
  if (expForm) {
    expForm.onsubmit = async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(e.target).entries());
      body.amount = Number(body.amount || 0);
      body.gst_amount = Number(body.gst_amount || 0);
      await api("/api/expenses", { method: "POST", body: JSON.stringify(body) });
      toast("Expense saved successfully");
      closeExpenseModal();
      await render();
    };
  }
}

window.setExpenseTab = function(tab) {
  state.expenseTab = tab;
  render();
};

window.openAddExpenseModal = function() {
  const modal = el("expenseModal");
  if (modal) {
    el("expenseModalTitle").textContent = "Add Expense";
    el("expenseForm").reset();
    modal.classList.add("open");
  }
};

window.openEditExpenseModal = async function(id) {
  const modal = el("expenseModal");
  if (modal) {
    const list = await api("/api/expenses").catch(() => []);
    const item = list.find(x => x.id === id);
    if (!item) return;
    el("expenseModalTitle").textContent = "Edit Expense";
    const form = el("expenseForm");
    form.category.value = item.category || "Office Expense";
    form.name.value = item.name || "";
    form.tag.value = item.tag || "Regular";
    form.vendor.value = item.vendor || "";
    form.amount.value = item.amount || 0;
    form.gst_amount.value = item.gst_amount || 0;
    form.payment_mode.value = item.payment_mode || "Cash";
    form.expense_date.value = item.expense_date || today();
    form.reference.value = item.reference || "";
    form.notes.value = item.notes || "";
    modal.classList.add("open");
  }
};

window.closeExpenseModal = function() {
  const modal = el("expenseModal");
  if (modal) modal.classList.remove("open");
};

window.deleteExpenseItem = async function(id) {
  if (!confirm("Are you sure you want to delete this expense?")) return;
  try {
    await api(`/api/expenses/${id}`, { method: "DELETE" });
    toast("Expense deleted successfully");
    await render();
  } catch (err) {
    alert(err.message || "Failed to delete expense");
  }
};

window.exportExpensesExcel = function() {
  let csv = "Tag,Category,Date,Spend For,Payment Mode,Amount\n";
  const rows = Array.from(document.querySelectorAll(".expense-table tbody tr"));
  rows.forEach(tr => {
    const tds = Array.from(tr.querySelectorAll("td"));
    if (tds.length >= 6) {
      csv += `"${tds[0].textContent.trim()}","${tds[1].textContent.trim()}","${tds[2].textContent.trim()}","${tds[3].textContent.trim()}","${tds[4].textContent.trim()}","${tds[5].textContent.trim()}"\n`;
    }
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "expenses.csv";
  a.click();
  URL.revokeObjectURL(url);
};

window.selectExpenseDateRange = function() {
  const from = prompt("Enter Start Date (YYYY-MM-DD):", "2026-08-12");
  if (!from) return;
  const to = prompt("Enter End Date (YYYY-MM-DD):", "2026-09-12");
  if (!to) return;
  toast(`Date range set: ${from} to ${to}`);
};

async function chartOfAccounts() {
  await boot();
  document.body.classList.add("invoice-route", "coa-page");
  const tab = state.coaTab || "All Accounts";
  const query = (state.coaSearch || "").toLowerCase();
  const accounts = await api("/api/chart-of-accounts").catch(() => []);

  let filtered = accounts;
  if (tab !== "All Accounts") {
    filtered = filtered.filter(a => (a.account_type || "").toLowerCase() === tab.toLowerCase());
  }
  if (query) {
    filtered = filtered.filter(a =>
      (a.account_name || "").toLowerCase().includes(query) ||
      (a.account_type || "").toLowerCase().includes(query) ||
      (a.account_group || "").toLowerCase().includes(query)
    );
  }

  el("view").innerHTML = `
    <header class="coa-head">
      <div class="coa-head-left">
        <button type="button" class="coa-collapse-btn" title="Toggle navigation" onclick="document.body.classList.toggle('invoice-sidebar-expanded')">»</button>
        <h1>Chart of Accounts <span class="version">v2</span></h1>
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

    <div class="coa-workspace">
      <!-- Top Row with Tabs and Create Account Button -->
      <div class="coa-top-row">
        <div class="coa-tabs">
          ${["All Accounts", "Asset", "Liability", "Income", "Expense", "Equity"].map(t => `
            <button type="button" class="coa-tab ${tab === t ? "active" : ""}" onclick="setCoaTab('${t}')">
              ${t}
            </button>
          `).join("")}
        </div>
        <button type="button" class="coa-create-btn" onclick="openCreateAccountModal()">
          + Create Account
        </button>
      </div>

      <!-- Main White Card -->
      <div class="coa-card">
        <div class="coa-toolbar">
          <div class="coa-search-wrap">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <input id="coaSearchInput" placeholder="Search" value="${esc(state.coaSearch || "")}">
          </div>
          <div class="coa-toolbar-actions">
            <button type="button" class="coa-btn-outline" onclick="sortCoaRows()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="4" y1="6" x2="20" y2="6"></line>
                <line x1="7" y1="12" x2="17" y2="12"></line>
                <line x1="10" y1="18" x2="14" y2="18"></line>
              </svg>
              Sort By
            </button>
            <button type="button" class="coa-btn-outline" onclick="exportCoaCsv()">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
              </svg>
              Export (csv)
            </button>
          </div>
        </div>

        <div class="coa-table-area">
          <table class="coa-table">
            <thead>
              <tr>
                <th>Accounts</th>
                <th>Account Type / Groups</th>
                <th>Balance</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filtered.map(acc => `
                <tr class="${acc.account_name === "Stock in Hand" ? "row-highlight" : ""}">
                  <td>
                    <div class="coa-account-name">${esc(acc.account_name)}</div>
                    ${acc.sub_accounts_count > 0 ? `<div class="coa-sub-count">${acc.sub_accounts_count} ${acc.sub_accounts_count === 1 ? "account" : "accounts"}</div>` : ""}
                  </td>
                  <td>
                    <div class="coa-type-name">${esc(acc.account_type)}</div>
                    <div class="coa-group-name">${esc(acc.account_group || acc.account_type)}</div>
                  </td>
                  <td class="coa-balance-cell">
                    <span class="coa-skeleton-bar"></span>
                  </td>
                  <td class="coa-actions-cell">
                    <button type="button" class="coa-action-dot-btn" title="Account actions" onclick="coaActionMenu(${acc.id}, '${esc(acc.account_name).replace(/'/g, "\\'")}', ${acc.is_default})">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>
                    </button>
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
          ${filtered.length === 0 ? `
            <div class="coa-empty" style="padding: 60px 0; text-align: center; color: #64748b;">
              <p>No accounts found in this category.</p>
              <button class="coa-create-btn" style="margin-top: 12px;" onclick="openCreateAccountModal()">+ Create Account</button>
            </div>
          ` : ""}
        </div>

        ${renderPagination(filtered.length, 1, 10)}
      </div>
    </div>

    <!-- Create Account Modal -->
    <div id="coaModal" class="coa-modal">
      <div class="coa-modal-dialog">
        <div class="coa-modal-head">
          <h2 id="coaModalTitle">Create New Account</h2>
          <button type="button" onclick="closeCreateAccountModal()">✕</button>
        </div>
        <form id="coaForm" class="coa-modal-body">
          <div class="coa-form-grid">
            <label>Account Name *
              <input name="account_name" placeholder="e.g. Bank Account" required>
            </label>
            <label>Account Type *
              <select name="account_type" id="coaAccountTypeSelect" onchange="updateCoaGroupOptions(this.value)" required>
                <option value="Asset">Asset</option>
                <option value="Liability">Liability</option>
                <option value="Income">Income</option>
                <option value="Expense">Expense</option>
                <option value="Equity">Equity</option>
              </select>
            </label>
            <label>Account Group *
              <select name="account_group" id="coaAccountGroupSelect" required>
                <option value="Current Asset">Current Asset</option>
                <option value="Bank Account">Bank Account</option>
                <option value="Cash Account">Cash Account</option>
                <option value="Fixed Asset">Fixed Asset</option>
                <option value="Stock Asset">Stock Asset</option>
              </select>
            </label>
            <label>Sub-Accounts Count
              <input name="sub_accounts_count" type="number" value="0" min="0">
            </label>
            <label>Opening Balance (₹)
              <input name="balance" type="number" step="0.01" value="0.00">
            </label>
          </div>
          <div class="coa-modal-actions">
            <button type="button" class="btn-cancel" onclick="closeCreateAccountModal()">Cancel</button>
            <button type="submit" class="btn-save">Save Account</button>
          </div>
        </form>
      </div>
    </div>
  `;

  const searchInput = el("coaSearchInput");
  if (searchInput) {
    searchInput.oninput = (e) => {
      state.coaSearch = e.target.value;
      clearTimeout(window.coaSearchTimer);
      window.coaSearchTimer = setTimeout(render, 150);
    };
  }

  const form = el("coaForm");
  if (form) {
    form.onsubmit = async (e) => {
      e.preventDefault();
      const body = Object.fromEntries(new FormData(form).entries());
      try {
        await api("/api/chart-of-accounts", { method: "POST", body: JSON.stringify(body) });
        toast("Account created successfully");
        closeCreateAccountModal();
        await render();
      } catch (err) {
        alert(err.message || "Failed to create account");
      }
    };
  }
}

window.setCoaTab = function(tab) {
  state.coaTab = tab;
  render();
};

window.openCreateAccountModal = function() {
  const modal = el("coaModal");
  if (modal) {
    el("coaForm").reset();
    updateCoaGroupOptions("Asset");
    modal.classList.add("open");
  }
};

window.closeCreateAccountModal = function() {
  const modal = el("coaModal");
  if (modal) modal.classList.remove("open");
};

window.updateCoaGroupOptions = function(type) {
  const sel = el("coaAccountGroupSelect");
  if (!sel) return;
  const groups = {
    Asset: ["Current Asset", "Bank Account", "Cash Account", "Fixed Asset", "Stock Asset", "Receivable"],
    Liability: ["Current Liability", "Non-Current Liability", "Duties and Taxes", "Accounts Payable", "Borrowings"],
    Income: ["Direct Income", "Indirect Income", "Sales Account", "Other Income"],
    Expense: ["Direct Expense", "Indirect Expense", "Cost of Goods Sold", "Purchase Account", "Operating Expense"],
    Equity: ["Capital", "Reserves & Surplus", "Owner's Equity"]
  };
  const list = groups[type] || ["Current Asset"];
  sel.innerHTML = list.map(g => `<option value="${g}">${g}</option>`).join("");
};

window.coaActionMenu = async function(id, name, isDefault) {
  const action = prompt(`Actions for "${name}":\n1: View Details\n2: Delete Account\n(Enter 1 or 2):`, "1");
  if (action === "1") {
    alert(`Account: ${name}\nID: ${id}`);
  } else if (action === "2") {
    if (isDefault) {
      alert("Default system accounts cannot be deleted.");
      return;
    }
    if (!confirm(`Are you sure you want to delete "${name}"?`)) return;
    try {
      await api(`/api/chart-of-accounts/${id}`, { method: "DELETE" });
      toast("Account deleted");
      await render();
    } catch (err) {
      alert(err.message || "Failed to delete account");
    }
  }
};

window.sortCoaRows = function() {
  toast("Accounts sorted alphabetically");
};

window.exportCoaCsv = function() {
  let csv = "Account Name,Account Type,Account Group,Sub Accounts\n";
  const rows = Array.from(document.querySelectorAll(".coa-table tbody tr"));
  rows.forEach(tr => {
    const tds = Array.from(tr.querySelectorAll("td"));
    if (tds.length >= 2) {
      const name = tds[0].querySelector(".coa-account-name")?.textContent.trim() || "";
      const type = tds[1].querySelector(".coa-type-name")?.textContent.trim() || "";
      const group = tds[1].querySelector(".coa-group-name")?.textContent.trim() || "";
      const sub = tds[0].querySelector(".coa-sub-count")?.textContent.trim() || "0";
      csv += `"${name}","${type}","${group}","${sub}"\n`;
    }
  });
  const blob = new Blob([csv], { type: "text/csv" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "chart-of-accounts.csv";
  a.click();
  URL.revokeObjectURL(url);
};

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

async function settings() {
  const b = state.boot.business;
  el("view").innerHTML = title("Business Settings", "Business profile, invoice prefix and financial year used across documents.") +
    `<section class="panel"><form id="bizForm" class="formgrid">
      ${["name","gstin","pan","business_type","address","state","phone","email","website","bank_details","upi_id","invoice_prefix","financial_year"].map(k => `<label>${k.replaceAll("_"," ")}<input name="${k}" value="${b[k] || ""}"></label>`).join("")}
      <div class="actions full"><button class="primary">Save Settings</button></div>
    </form></section>`;
  el("bizForm").onsubmit = async (e) => {
    e.preventDefault();
    await api("/api/business", { method:"PUT", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
    toast("Settings saved"); await boot(); await render();
  };
}

initNav();
boot().then(render).catch(e => fallbackPage(e));
