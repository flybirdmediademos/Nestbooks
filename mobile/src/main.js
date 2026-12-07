import "./styles/app.css";
import { App } from "@capacitor/app";
import { SplashScreen } from "@capacitor/splash-screen";
import { StatusBar, Style } from "@capacitor/status-bar";
import { api, apiState, initApiClient } from "./core/api.js";
import { store } from "./core/storage.js";
import { APP_VERSION } from "./core/config.js";
import { esc, closeSheet, toast } from "./core/utils.js";
import { SVG } from "./core/svgIcons.js";
import { renderAuthScreen } from "./screens/auth.js";
import { renderHomeScreen, renderAllModulesScreen, openCompanySwitcherSheet } from "./screens/home.js";
import { renderDashboardScreen } from "./screens/dashboard.js";
import { renderPayScreen } from "./screens/pay.js";
import { renderSettingsScreen } from "./screens/settings.js";
import { openTalkToExpertDialog, renderHelpCenterScreen } from "./screens/support.js";
import { renderInvoiceFormScreen } from "./screens/invoiceForm.js";
import { renderQuotationFormScreen } from "./screens/quotationForm.js";
import { renderEinvoiceSetupScreen, renderEwaySetupScreen, renderAutosyncSyncScreen, renderAutosyncIntegrationScreen } from "./screens/einvoiceSetup.js";
import { renderReceiptCreateScreen } from "./screens/receiptForm.js";
import { renderInvoicesListScreen, renderQuotationsScreen, renderModuleRecordScreen, renderPaymentsListScreen, renderSalesOrdersScreen } from "./screens/sales.js";
import { renderPurchasesScreen, renderPurchaseOrdersScreen, renderVendorRefundsScreen, renderExpensesScreen } from "./screens/purchases.js";
import { renderInventoryScreen, renderLedgersScreen, renderMastersScreen, renderReportsScreen, renderBankingScreen, renderAccountingScreen, renderDigitalSignatureScreen, renderStaffScreen, renderGstFilingScreen, renderTaxSettingsScreen, renderRestoreDeletedScreen } from "./screens/operations.js";

const root = document.getElementById("app");
const tabMemory = {
  home: { screen: "home", params: {} },
  pay: { screen: "pay", params: {} },
  settings: { screen: "settings", params: {} }
};

const screenStateCache = new Map();
let pendingRestoreScrollY = null;
let lastBackExitPromptMs = 0;

function closeTopOverlay() {
  const overlays = document.querySelectorAll(".ref-overlay-page");
  if (!overlays.length) return false;
  const top = overlays[overlays.length - 1];
  const closeBtn = top.querySelector("#bizOvCloseBtn, #plBackBtn, #prlBackBtn, #qsBackBtn, #isBackBtn, #abBackBtn, #draftCloseBtn, #qDraftCloseBtn, #dnDraftCloseBtn, #rbCloseBtn, [data-ov-close]");
  if (closeBtn) closeBtn.click();
  else top.remove();
  return true;
}

const appState = {
  boot: null,
  activeTab: "home",
  screen: "home",
  params: {},
  history: []
};

const ctx = {
  get boot() { return appState.boot; },
  getScreenState(key, defaults = {}) {
    if (!screenStateCache.has(key)) screenStateCache.set(key, { ...defaults });
    return screenStateCache.get(key);
  },
  setScreenState(key, patch = {}) {
    const cur = screenStateCache.get(key) || {};
    screenStateCache.set(key, { ...cur, ...patch });
  },
  navigate(screen, params = {}) {
    const sameScreen = appState.screen === screen && JSON.stringify(appState.params || {}) === JSON.stringify(params || {});
    if (!sameScreen) {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      appState.history.push({ tab: appState.activeTab, screen: appState.screen, params: appState.params, scrollY });
      if (appState.history.length > 50) appState.history.shift();
    }
    if (["home", "pay", "settings"].includes(screen)) {
      appState.activeTab = screen;
    }
    appState.screen = screen;
    appState.params = params;
    tabMemory[appState.activeTab] = { screen, params };
    pendingRestoreScrollY = 0;
    renderScreen();
  },
  switchTab(tab) {
    if (tab === "contact") {
      openTalkToExpertDialog(ctx);
      return;
    }
    const saved = tabMemory[tab] || { screen: tab, params: {} };
    if (tab !== appState.activeTab || saved.screen !== appState.screen) {
      const scrollY = window.scrollY || document.documentElement.scrollTop || 0;
      appState.history.push({ tab: appState.activeTab, screen: appState.screen, params: appState.params, scrollY });
      if (appState.history.length > 50) appState.history.shift();
    }
    appState.activeTab = tab;
    appState.screen = saved.screen;
    appState.params = saved.params;
    pendingRestoreScrollY = 0;
    renderScreen();
  },
  back(opts = {}) {
    if (drawerEl) { closeDrawerMenu(); return; }
    if (document.getElementById("nbSheetBackdrop")) { closeSheet(); return; }
    if (closeTopOverlay()) return;

    const prev = appState.history.pop();
    if (prev) {
      appState.activeTab = prev.tab;
      appState.screen = prev.screen;
      appState.params = prev.params || {};
      tabMemory[prev.tab] = { screen: prev.screen, params: prev.params || {} };
      pendingRestoreScrollY = Number(prev.scrollY || 0);
      renderScreen();
      return;
    }
    if (appState.screen !== "home") {
      appState.activeTab = "home";
      appState.screen = "home";
      appState.params = {};
      pendingRestoreScrollY = 0;
      renderScreen();
      return;
    }
    if (opts.fromHardwareBack) {
      const now = Date.now();
      if (now - lastBackExitPromptMs < 2000) {
        App.exitApp();
      } else {
        lastBackExitPromptMs = now;
        toast("Press back again to exit");
      }
    }
  },
  rerender() { renderScreen(); },
  async reloadBoot() {
    appState.boot = await api("/api/bootstrap");
  },
  openDrawer() { openDrawerMenu(); },
  async logout() {
    await api("/api/auth/logout", { method: "POST", body: "{}" }).catch(() => {});
    apiState.token = "";
    await store.clearToken();
    appState.boot = null;
    appState.history = [];
    screenStateCache.clear();
    renderAuth();
  }
};

function renderAuth() {
  closeDrawerMenu();
  closeSheet();
  renderAuthScreen(root, {
    onLoginSuccess: async () => {
      await ctx.reloadBoot();
      appState.activeTab = "home";
      appState.screen = "home";
      appState.history = [];
      renderScreen();
    }
  });
}

let drawerEl = null;
function closeDrawerMenu() {
  if (drawerEl) { drawerEl.remove(); drawerEl = null; }
}

function openDrawerMenu() {
  closeDrawerMenu();
  const biz = appState.boot?.business || {};
  const user = appState.boot?.current_user || {};
  const phoneDisplay = biz.phone || user.mobile || user.phone || "";
  const rowStyle = "width:100%;display:flex;align-items:center;justify-content:space-between;padding:13px 18px;background:#fff;color:#334155;font-size:15px;font-weight:400;text-align:left;border:0";
  const secHdr = (lbl) => `<div style="padding:14px 18px 6px;font-size:13px;font-weight:500;letter-spacing:0.6px;color:#64748b">${lbl}</div>`;
  const divLine = `<div style="height:1px;background:#e5e7eb;margin:6px 0"></div>`;
  const rowBtn = (idAttr, ico, lbl, badgeHtml = "") => `
    <button type="button" ${idAttr} style="${rowStyle}">
      <span style="display:inline-flex;align-items:center;gap:16px">
        <span style="width:22px;text-align:center;font-size:17px;color:#334155">${ico}</span>
        <span>${lbl}</span>
      </span>
      ${badgeHtml}
    </button>`;

  drawerEl = document.createElement("div");
  drawerEl.className = "drawer-backdrop";
  drawerEl.innerHTML = `
    <aside class="drawer-panel" style="background:#fff;color:#111827;width:78%;max-width:312px;padding:0 0 24px;overflow-y:auto;box-shadow:4px 0 24px rgba(0,0,0,0.18)">
      <button type="button" id="drawerSwitchBiz" style="width:100%;padding:22px 16px 18px;border-bottom:1px solid #e5e7eb;display:flex;align-items:center;justify-content:space-between;background:#fff;text-align:left">
        <div style="display:flex;align-items:center;gap:14px">
          <div style="width:54px;height:54px;border-radius:50%;background:#e6c23a;border:1.5px solid #475569;display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0">🧾</div>
          <div>
            ${phoneDisplay ? `<div style="font-size:15px;font-weight:500;color:#1e293b">${esc(phoneDisplay)}</div>` : ""}
            <div style="font-size:15px;font-weight:500;color:#475569;margin-top:2px">${esc((!biz.name || biz.name === "Nest Books") ? "Free Invoice by Nest Books" : biz.name)}</div>
          </div>
        </div>
        <span style="font-size:16px;color:#334155">⌄</span>
      </button>

      <div style="padding-top:6px">
        ${rowBtn('data-dn="home"', "🏠", "Home")}
        ${rowBtn('data-dn="dashboard"', "📊", "Dashboard", `<span style="background:#ef4444;color:#fff;font-size:10px;font-weight:700;padding:3px 9px;border-radius:6px">New</span>`)}
        ${rowBtn('id="drStickersBtn"', "💬", "Whatsapp Stickers")}
        ${rowBtn('data-dn="settings"', "👑", "Subscription")}
        ${rowBtn('id="drReferBtn"', "👥", "Refer &amp; Earn")}
        ${rowBtn('data-dn="settings"', "📝", "Profile Information")}
      </div>

      ${divLine}
      ${secHdr("MASTERS")}
      ${rowBtn('data-dn="inventory"', "📦", "Product List")}
      ${rowBtn('data-dn="masters"', "👤", "Buyer List")}
      ${rowBtn('data-dn="masters"', "📦", "Seller List")}

      ${divLine}
      ${secHdr("HELP CENTER")}
      ${rowBtn('id="drTutorialBtn"', "▶", "Tutorial Videos")}
      ${rowBtn('data-dn="contact"', "📞", "Contact Us")}
      ${rowBtn('data-dn="contact"', "💬", "Help Center")}

      ${divLine}
      ${secHdr("GENERAL")}
      ${rowBtn('data-dn="ledgers"', "👥", "Manage Accounts")}
      ${rowBtn('id="drLangBtn"', "文", "Change Language")}
      ${rowBtn('id="drWebBtn"', "🌐", "Our Web Panel")}
      ${rowBtn('id="drRateBtn"', "☆", "Rate App")}
      ${rowBtn('id="drUpdateBtn"', "⬇", "Update App", `<span style="border:1.5px solid #eab308;color:#334155;font-size:11px;font-weight:600;padding:3px 10px;border-radius:999px">Up to Date</span>`)}
      ${rowBtn('data-dn="restore-deleted"', "↺", "Restore Deleted Documents")}
      ${rowBtn('id="drawerLogout"', "↪", "Logout")}
      ${rowBtn('id="drawerLogoutAll"', "🌐", "Logout From All Device")}
    </aside>`;

  drawerEl.onclick = (e) => { if (e.target === drawerEl) closeDrawerMenu(); };
  document.body.appendChild(drawerEl);
  drawerEl.querySelectorAll("[data-dn]").forEach(b => {
    b.onclick = () => { closeDrawerMenu(); ctx.navigate(b.dataset.dn); };
  });
  drawerEl.querySelector("#drawerSwitchBiz").onclick = () => { closeDrawerMenu(); openCompanySwitcherSheet(ctx); };
  drawerEl.querySelector("#drStickersBtn").onclick = () => { closeDrawerMenu(); toast("Business WhatsApp Stickers ready in Share"); };
  drawerEl.querySelector("#drReferBtn").onclick = () => {
    closeDrawerMenu();
    openSheet({
      title: "Refer & Earn",
      html: `<p class="text-sm" style="line-height:1.5;color:#334155">Invite fellow business owners to Nest Books and earn promo credits on every signup.</p>
        <button type="button" class="btn btn-primary" style="width:100%" onclick="navigator.clipboard?.writeText('https://nestbooks.in');document.querySelector('.sheet-backdrop')?.remove()">Copy Referral Link</button>`
    });
  };
  drawerEl.querySelector("#drTutorialBtn").onclick = () => { closeDrawerMenu(); openTalkToExpertDialog(ctx); };
  drawerEl.querySelector("#drLangBtn").onclick = () => {
    closeDrawerMenu();
    openSheet({
      title: "Select Language",
      html: ["English", "తెలుగు (Telugu)", "हिन्दी (Hindi)", "தமிழ் (Tamil)"].map(l => `
        <button type="button" class="btn btn-outline dr-lang-opt" data-lang="${l}" style="width:100%;margin-bottom:8px">${l}</button>`).join(""),
      onOpen: () => {
        document.querySelectorAll(".dr-lang-opt").forEach(b => {
          b.onclick = () => { closeSheet(); toast(`Language set to ${b.dataset.lang}`); };
        });
      }
    });
  };
  drawerEl.querySelector("#drWebBtn").onclick = () => { closeDrawerMenu(); window.open("https://nestbooks.in", "_blank"); };
  drawerEl.querySelector("#drRateBtn").onclick = () => { closeDrawerMenu(); toast("Thank you for rating Free Invoice by Nest Books!"); };
  drawerEl.querySelector("#drUpdateBtn").onclick = () => { closeDrawerMenu(); toast(`Free Invoice by Nest Books is up to date (v${APP_VERSION})`); };
  drawerEl.querySelector("#drawerLogout").onclick = () => { closeDrawerMenu(); ctx.logout(); };
  drawerEl.querySelector("#drawerLogoutAll").onclick = () => { closeDrawerMenu(); ctx.logout(); };
}

function navIconSvg(d) {
  return `<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
}

const MODULE_MAP = {
  "module-einvoice": { moduleKey: "einvoice", title: "e-Invoices" },
  "module-eway-bill": { moduleKey: "eway-bill", title: "e-Way Bills" },
  "module-proforma": { moduleKey: "proforma", title: "Proforma Invoices" },
  "module-debit-notes": { moduleKey: "debit-notes", title: "Debit Notes" },
  "module-credit-notes": { moduleKey: "credit-notes", title: "Credit Notes" },
  "module-delivery-challans": { moduleKey: "delivery-challans", title: "Delivery Challans" },
  "module-job-work": { moduleKey: "job-work", title: "Job Work" },
  "module-sales-debit-note": { moduleKey: "sales-debit-note", title: "Sales Debit Notes" },
  "module-export-invoice": { moduleKey: "export-invoice", title: "Export Invoices" },
  "module-recurring-invoices": { moduleKey: "recurring-invoices", title: "Recurring Invoices" },
  "module-refund-vouchers": { moduleKey: "refund-vouchers", title: "Refund Vouchers" }
};

function renderScreen() {
  const hideBottomNav = appState.screen === "invoice-create" || appState.screen === "quotation-create" || appState.screen === "receipt-create" || appState.screen === "payment-made-create" || appState.screen === "digital-signature" || appState.screen === "ledgers" || appState.screen === "reports" || appState.screen === "module-job-work" || appState.screen === "einvoice-setup" || appState.screen === "eway-setup" || appState.screen === "autosync-sync" || appState.screen === "autosync-integration";
  root.innerHTML = `
    <div class="app-shell ${hideBottomNav ? "no-nav" : ""}">
      ${!apiState.online ? `<div class="offline-banner"><span>Offline — Cannot reach Nest Books server</span><button type="button" id="retryNetBtn" style="text-decoration:underline;font-weight:800">Retry</button></div>` : ""}
      <main id="screenContent"></main>
      ${hideBottomNav ? "" : `
        <nav class="bottom-nav" aria-label="Primary navigation">
          <button type="button" class="nav-item ${appState.activeTab === "home" ? "active" : ""}" data-tab="home">${navIconSvg(SVG.home)}<span>Home</span></button>
          <button type="button" class="nav-item ${appState.activeTab === "pay" ? "active" : ""}" data-tab="pay">${navIconSvg(SVG.wallet)}<span>Nest Books Pay</span></button>
          <button type="button" class="nav-item ${appState.activeTab === "settings" ? "active" : ""}" data-tab="settings">${navIconSvg(SVG.settings)}<span>Settings</span></button>
          <button type="button" class="nav-item" data-tab="contact">${navIconSvg(SVG.headset)}<span>Contact Us</span></button>
        </nav>
      `}
    </div>`;

  const retryBtn = document.getElementById("retryNetBtn");
  if (retryBtn) retryBtn.onclick = () => ctx.rerender();

  document.querySelectorAll(".bottom-nav [data-tab]").forEach(btn => {
    btn.onclick = () => ctx.switchTab(btn.dataset.tab);
  });

  const view = document.getElementById("screenContent");
  const s = appState.screen;
  const runScreen = () => {
    if (s === "home") return renderHomeScreen(view, ctx);
    if (s === "all-modules") return renderAllModulesScreen(view, ctx);
    if (s === "dashboard") return renderDashboardScreen(view, ctx);
    if (s === "pay") return renderPayScreen(view, ctx);
    if (s === "settings") return renderSettingsScreen(view, ctx);
    if (s === "help-center") return renderHelpCenterScreen(view, ctx);
    if (s === "invoice-create") return renderInvoiceFormScreen(view, ctx, appState.params);
    if (s === "invoices") return renderInvoicesListScreen(view, ctx, "all");
    if (s === "retail") return renderInvoicesListScreen(view, ctx, "retail");
    if (s === "quotations") return renderQuotationsScreen(view, ctx);
    if (s === "quotation-create") return renderQuotationFormScreen(view, ctx, appState.params);
    if (s === "einvoice-setup") return renderEinvoiceSetupScreen(view, ctx);
    if (s === "eway-setup") return renderEwaySetupScreen(view, ctx);
    if (s === "autosync-sync") return renderAutosyncSyncScreen(view, ctx);
    if (s === "autosync-integration") return renderAutosyncIntegrationScreen(view, ctx);
    if (s === "payment-receipts") return renderPaymentsListScreen(view, ctx, "customer", "Payment Receipts");
    if (s === "receipt-create") return renderReceiptCreateScreen(view, ctx);
    if (s === "payment-made-create") return renderReceiptCreateScreen(view, ctx, { partyType: "supplier" });
    if (s === "payments-made") return renderPaymentsListScreen(view, ctx, "supplier", "Payment Made");
    if (s === "sales-orders") return renderSalesOrdersScreen(view, ctx);
    if (s === "purchases") return renderPurchasesScreen(view, ctx);
    if (s === "purchase-orders") return renderPurchaseOrdersScreen(view, ctx);
    if (s === "vendor-refund-vouchers") return renderVendorRefundsScreen(view, ctx);
    if (s === "expenses") return renderExpensesScreen(view, ctx);
    if (s === "inventory") return renderInventoryScreen(view, ctx);
    if (s === "ledgers") return renderLedgersScreen(view, ctx);
    if (s === "masters") return renderMastersScreen(view, ctx);
    if (s === "reports") return renderReportsScreen(view, ctx);
    if (s === "banking") return renderBankingScreen(view, ctx);
    if (s === "accounting") return renderAccountingScreen(view, ctx);
    if (s === "digital-signature") return renderDigitalSignatureScreen(view, ctx);
    if (s === "staff") return renderStaffScreen(view, ctx);
    if (s === "gst-filing") return renderGstFilingScreen(view, ctx);
    if (s === "tax-settings") return renderTaxSettingsScreen(view, ctx);
    if (s === "restore-deleted") return renderRestoreDeletedScreen(view, ctx);
    if (MODULE_MAP[s]) return renderModuleRecordScreen(view, ctx, MODULE_MAP[s]);
    return renderHomeScreen(view, ctx);
  };

  const restoreY = pendingRestoreScrollY;
  pendingRestoreScrollY = null;

  Promise.resolve(runScreen()).then(() => {
    if (restoreY !== null) {
      window.scrollTo(0, restoreY);
      setTimeout(() => window.scrollTo(0, restoreY), 120);
    }
  }).catch((err) => {
    toast(err?.message || "Failed to load screen");
    if (!view) return;
    view.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="errBackBtn">←</button>
          <h1>Could Not Load</h1>
        </div>
      </div>
      <div class="page-body">
        <section class="section-card" style="text-align:center;padding:22px">
          <div class="fw-700" style="color:#dc2626;margin-bottom:6px">${esc(err?.message || "Connection error")}</div>
          <p class="text-xs muted" style="margin:0 0 14px">Server: ${esc(apiState.serverUrl)}</p>
          <div class="row-2">
            <button type="button" class="btn btn-outline btn-sm" id="errBack2Btn">Go Back</button>
            <button type="button" class="btn btn-primary btn-sm" id="errRetryBtn">Retry</button>
          </div>
        </section>
      </div>`;
    const b1 = document.getElementById("errBackBtn");
    const b2 = document.getElementById("errBack2Btn");
    const rbtn = document.getElementById("errRetryBtn");
    if (b1) b1.onclick = () => ctx.back();
    if (b2) b2.onclick = () => ctx.back();
    if (rbtn) rbtn.onclick = () => renderScreen();
  });
}

async function ensureToastHost() {
  if (!document.getElementById("nbToast")) {
    const t = document.createElement("div");
    t.id = "nbToast";
    t.className = "toast";
    document.body.appendChild(t);
  }
}

async function bootstrapMobileApp() {
  if (root && !root.innerHTML.trim()) {
    root.innerHTML = `<div style="min-height:100vh;background:#171022;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:24px;text-align:center"><div style="width:68px;height:68px;border-radius:18px;background:#f5c518;color:#171022;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:26px;margin-bottom:14px">NB</div><div style="font-size:20px;font-weight:800">Free Invoice by Nest Books</div><div style="font-size:12.5px;color:#f5c518;margin-top:4px;font-weight:600">GST Invoice Manager</div></div>`;
  }
  await ensureToastHost();
  await initApiClient();
  // Auto-fix old unreachable LAN preset if stored unintentionally
  if (/^http:\/\/192\.168\.1\.16:4173$/i.test(apiState.serverUrl || "")) {
    apiState.serverUrl = "https://nstbooks.flybirdmedia.online";
    await store.setServerUrl(apiState.serverUrl);
  }
  apiState.onUnauthorized = () => {
    toast("Session expired — sign in again");
    renderAuth();
  };
  apiState.onNetworkChange = () => {
    if (appState.boot) renderScreen();
  };

  try {
    await StatusBar.setStyle({ style: Style.Light });
    await StatusBar.setBackgroundColor({ color: "#F5C518" });
  } catch { /* ignore on web preview */ }

  try {
    App.addListener("appStateChange", async ({ isActive }) => {
      if (isActive && apiState.token && appState.boot) {
        try {
          appState.boot = await api("/api/bootstrap", { timeoutMs: 8000 });
          renderScreen();
        } catch { /* ignore background refresh errors */ }
      }
    });
    App.addListener("backButton", () => {
      ctx.back({ fromHardwareBack: true });
    });
  } catch { /* ignore on web preview */ }

  // Hide splash promptly even before network round-trip completes
  setTimeout(() => { SplashScreen.hide().catch(() => {}); }, 350);

  if (apiState.token) {
    try {
      appState.boot = await api("/api/bootstrap", { timeoutMs: 8000 });
      renderScreen();
    } catch (err) {
      toast(err?.message || "Please sign in");
      renderAuth();
    }
  } else {
    renderAuth();
  }

  try {
    await SplashScreen.hide();
  } catch { /* ignore */ }
}

bootstrapMobileApp();
