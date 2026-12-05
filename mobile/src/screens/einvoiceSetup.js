import { api } from "../core/api.js";
import { esc, openSheet, closeSheet, openExternalUrl, toast } from "../core/utils.js";
import { SUPPORT_CONTACT } from "../core/config.js";
import { ICON_IMGS } from "../core/svgIcons.js";

function portalStorageKey(ctx, kind = "einvoice") {
  const bid = ctx.boot?.business?.id || "1";
  return kind === "eway" ? `nb_eway_linked_${bid}` : `nb_einvoice_linked_${bid}`;
}

export function isEinvoiceLinked(ctx) {
  try {
    return Boolean(localStorage.getItem(portalStorageKey(ctx, "einvoice")));
  } catch {
    return false;
  }
}

export function isEwayLinked(ctx) {
  try {
    return Boolean(localStorage.getItem(portalStorageKey(ctx, "eway")));
  } catch {
    return false;
  }
}

export function openPortalHelpSheet() {
  openSheet({
    html: `
      <div style="padding:6px 2px 10px;text-align:center">
        <h3 style="margin:0 0 18px;font-size:19px;font-weight:600;color:#475569">Get help From Nest Books</h3>
        <div style="display:flex;flex-direction:column;gap:12px">
          <button type="button" id="portalHelpCallBtn" style="display:flex;align-items:center;gap:14px;width:100%;padding:14px 16px;border:1px solid #e2e8f0;border-radius:10px;background:#fff;font-size:16px;font-weight:700;color:#111827">
            <span style="font-size:20px">📞</span><span>Call Us</span>
          </button>
          <button type="button" id="portalHelpWaBtn" style="display:flex;align-items:center;gap:14px;width:100%;padding:14px 16px;border:1px solid #e2e8f0;border-radius:10px;background:#fff;font-size:16px;font-weight:700;color:#111827">
            <span style="width:26px;height:26px;border-radius:50%;background:#22c55e;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:15px">💬</span>
            <span>WhatsApp Us</span>
          </button>
        </div>
      </div>`,
    onOpen: () => {
      document.getElementById("portalHelpCallBtn").onclick = () => {
        closeSheet();
        openExternalUrl(SUPPORT_CONTACT.phoneHref);
      };
      document.getElementById("portalHelpWaBtn").onclick = () => {
        closeSheet();
        openExternalUrl(SUPPORT_CONTACT.whatsappUrl);
      };
    }
  });
}

function openPortalOneTimeSetupSheet(ctx, { title, targetScreen }) {
  openSheet({
    html: `
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          ${title}
        </h3>

        <div style="display:flex;align-items:center;justify-content:center;gap:0;margin:0 auto 24px;max-width:290px">
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${ICON_IMGS.invoices}" alt="Nest Books" style="width:36px;height:36px;border-radius:50%;object-fit:cover">
            <span style="font-size:9px;font-weight:700;color:#92400e;margin-top:2px">Nest Books</span>
          </div>
          <div style="flex:1;height:2px;background:linear-gradient(90deg,#f5c518 55%,#e2e8f0 55%)"></div>
          <div style="width:76px;height:76px;border-radius:50%;border:1px solid #e2e8f0;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.05);flex-shrink:0">
            <img src="${ICON_IMGS.eway}" alt="eWay Bills" style="width:44px;height:44px;border-radius:50%;object-fit:cover">
          </div>
        </div>

        <button type="button" class="btn btn-primary" id="portalSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,
    onOpen: () => {
      document.getElementById("portalSetupNowBtn").onclick = () => {
        closeSheet();
        ctx.navigate(targetScreen);
      };
    }
  });
}

export function openEinvoiceOneTimeSetupSheet(ctx) {
  openPortalOneTimeSetupSheet(ctx, {
    title: "Link your E-invoice account with<br>Nest Books",
    targetScreen: "einvoice-setup"
  });
}

export function openEwayOneTimeSetupSheet(ctx) {
  openPortalOneTimeSetupSheet(ctx, {
    title: "Link your E-waybill account with<br>Nest Books",
    targetScreen: "eway-setup"
  });
}

function buildLoginCardHtml(suffix, title, savedGstin, savedUser) {
  return `
    <form class="portal-login-form" data-suffix="${suffix}" style="width:100%;max-width:400px;background:#fff;border-radius:18px;padding:22px 18px 20px;box-shadow:0 10px 28px rgba(0,0,0,0.12);text-align:center;margin:0 auto">
      <div style="margin:0 auto 10px;width:54px;height:60px;display:grid;place-items:center">
        <svg width="46" height="54" viewBox="0 0 64 76" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <path d="M32 6C26 6 22 11 22 17V28H42V17C42 11 38 6 32 6Z" fill="#475569"/>
          <circle cx="24" cy="18" r="5" fill="#64748B"/>
          <circle cx="40" cy="18" r="5" fill="#64748B"/>
          <circle cx="32" cy="15" r="6" fill="#334155"/>
          <rect x="16" y="30" width="32" height="6" rx="2" fill="#475569"/>
          <rect x="20" y="38" width="24" height="6" rx="2" fill="#64748B"/>
          <circle cx="32" cy="49" r="5" stroke="#334155" stroke-width="2" fill="#E2E8F0"/>
          <path d="M18 62H46L43 68H21L18 62Z" fill="#334155"/>
          <text x="32" y="74" text-anchor="middle" font-size="6.5" fill="#475569" font-weight="700">सत्यमेव जयते</text>
        </svg>
      </div>

      <h2 style="margin:0 0 18px;font-size:20px;font-weight:800;color:#1f2937">${esc(title)}</h2>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-gstin" value="${esc(savedGstin)}" placeholder="GSTIN" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
      </div>

      <div class="field" style="text-align:left;margin-bottom:14px">
        <input class="input p-user" value="${esc(savedUser)}" placeholder="Username" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
      </div>

      <div class="field" style="text-align:left;margin-bottom:18px;position:relative">
        <input class="input p-pass" type="password" placeholder="Password" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px;padding-right:44px" required>
        <button type="button" class="p-toggle-pass" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:18px;color:#31398c" aria-label="Show password">👁</button>
      </div>

      <button type="submit" class="btn" style="width:100%;height:48px;border-radius:10px;background:#3b3896;color:#fff;font-size:17px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:12px">
        <span>Login</span><span style="font-size:20px">⇒</span>
      </button>

      <button type="button" class="p-call-help" style="margin:16px auto 0;display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#111827;text-decoration:underline">
        <span>📞</span><span>Call Us for any help</span>
      </button>
    </form>`;
}

function wirePortalLoginForms(container, ctx, kind, nextScreen, successMessage) {
  document.getElementById("portalBackBtn").onclick = () => ctx.back();
  document.getElementById("portalHelpBtn").onclick = () => openPortalHelpSheet();

  container.querySelectorAll(".p-call-help").forEach(btn => {
    btn.onclick = () => openPortalHelpSheet();
  });

  container.querySelectorAll(".p-toggle-pass").forEach(btn => {
    btn.onclick = () => {
      const inp = btn.parentElement.querySelector(".p-pass");
      if (inp) inp.type = inp.type === "password" ? "text" : "password";
    };
  });

  container.querySelectorAll(".portal-login-form").forEach(form => {
    form.onsubmit = (e) => {
      e.preventDefault();
      const gstin = form.querySelector(".p-gstin").value.trim().toUpperCase();
      const username = form.querySelector(".p-user").value.trim();
      const password = form.querySelector(".p-pass").value;
      if (gstin.length < 15) return toast("Enter a valid 15-character GSTIN");
      if (!username || !password) return toast("Enter Username and Password");
      localStorage.setItem(portalStorageKey(ctx, kind), JSON.stringify({
        gstin,
        username,
        linkedAt: new Date().toISOString()
      }));
      toast(successMessage);
      ctx.navigate(nextScreen);
    };
  });
}

export function renderEinvoiceSetupScreen(container, ctx) {
  const biz = ctx.boot?.business || {};
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(portalStorageKey(ctx, "einvoice")) || "{}"); } catch { saved = {}; }

  container.innerHTML = `
    <div style="min-height:100vh;background:linear-gradient(180deg,#ffffff 0%,#fef3c7 18%,#fde047 58%,#eab308 100%);display:flex;flex-direction:column">
      <div style="background:#fff;height:54px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #f1f5f9">
        <button type="button" id="portalBackBtn" style="font-size:22px;color:#111827;padding:4px 8px">←</button>
        <button type="button" id="portalHelpBtn" style="display:flex;flex-direction:column;align-items:center;font-size:11px;font-weight:600;color:#111827;line-height:1.1">
          <span style="background:#f5c518;color:#fff;width:20px;height:20px;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;margin-bottom:2px">?</span>
          <span>Help</span>
        </button>
      </div>

      <div style="padding:18px 20px 14px;text-align:center">
        <h1 style="margin:0 0 8px;font-size:22px;font-weight:800;color:#111827">Turnover above Rs.5Cr?</h1>
        <p style="margin:0;font-size:14px;color:#334155;line-height:1.45">
          Start E-Invoicing to avoid the penalties.<br>
          Login with your eWay bill credentials to<br>
          start using E-Invoices with Nest Books
        </p>
      </div>

      <div style="padding:8px 22px 28px;flex:1">
        ${buildLoginCardHtml("einv", "E-Invoice System Login", saved.gstin || biz.gstin || "", saved.username || "")}
      </div>
    </div>`;

  wirePortalLoginForms(container, ctx, "einvoice", "module-einvoice", "E-Invoice account linked with Nest Books");
}

export function renderEwaySetupScreen(container, ctx) {
  const biz = ctx.boot?.business || {};
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(portalStorageKey(ctx, "eway")) || "{}"); } catch { saved = {}; }

  const whyCards = [
    ["🚚", "Create E-Waybill Instantly", "#eff6ff"],
    ["🔄", "Easy Connect with E-Invoice & E-Way Bill", "#eef2ff"],
    ["✅", "Smart Error Validations E-waybill", "#ecfdf5"],
    ["🚘", "Easily Update Part B", "#f1f5f9", "CG 04 RE 8292"],
    ["📅", "Easily Extend Validity", "#fef3c7"]
  ];

  container.innerHTML = `
    <div style="min-height:100vh;background:#faf8f0;display:flex;flex-direction:column">
      <div style="position:sticky;top:0;z-index:20;background:#fff;height:54px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #f1f5f9">
        <button type="button" id="portalBackBtn" style="font-size:22px;color:#111827;padding:4px 8px">←</button>
        <button type="button" id="portalHelpBtn" style="display:flex;flex-direction:column;align-items:center;font-size:11px;font-weight:600;color:#111827;line-height:1.1">
          <span style="background:#f5c518;color:#fff;width:20px;height:20px;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-weight:800;font-size:13px;margin-bottom:2px">?</span>
          <span>Help</span>
        </button>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:18px 20px 26px;text-align:center">
        <h1 style="margin:0 0 10px;font-size:24px;font-weight:800;color:#111827;line-height:1.35">
          Create E-Waybill in just<br>one click
        </h1>
        <p style="margin:0 0 18px;font-size:14px;color:#334155;line-height:1.45">
          Login with your eWay bill credentials<br>
          to start using E-Waybill with Nest Books
        </p>
        ${buildLoginCardHtml("ewb1", "E-way Bill System Login", saved.gstin || biz.gstin || "", saved.username || "")}
      </div>

      <div style="padding:22px 18px 14px;text-align:center">
        <h2 style="margin:0 0 10px;font-size:23px;font-weight:700;color:#1e293b;border-bottom:1.5px solid #cbd5e1;padding-bottom:8px;display:inline-block">
          Demo E-Waybill
        </h2>
        <div style="font-size:15px;color:#475569;margin-bottom:12px">Authentic Portal E-Waybill</div>
        <div style="background:#fff;border:6px solid #e2e8f0;border-radius:14px;padding:12px;text-align:left;font-size:10px;color:#1e293b;box-shadow:0 4px 16px rgba(0,0,0,0.06);max-width:340px;margin:0 auto">
          <div class="flex-between" style="border-bottom:1px solid #cbd5e1;padding-bottom:6px;margin-bottom:6px">
            <div>
              <div style="font-weight:800">${esc(biz.gstin || "22AQRPA5730G1Z4")}</div>
              <div style="font-weight:700">${esc(biz.name || "NEST BOOKS ENTERPRISES")}</div>
            </div>
            <div style="width:42px;height:42px;border:1px solid #94a3b8;display:grid;place-items:center;font-size:8px;font-weight:700;background:#f8fafc">QR CODE</div>
          </div>
          <div style="font-weight:700;margin-bottom:3px">1. E-Waybill Details</div>
          <div style="color:#475569;margin-bottom:6px">E-Way Bill No: 851264643759 · Valid Till: Tomorrow</div>
          <div style="font-weight:700;margin-bottom:3px">2. Party &amp; Goods Details</div>
          <table style="width:100%;border-collapse:collapse;font-size:9px;margin-bottom:8px">
            <tr style="background:#f1f5f9"><th style="border:1px solid #cbd5e1;padding:3px;text-align:left">Product</th><th style="border:1px solid #cbd5e1;padding:3px">Qty</th><th style="border:1px solid #cbd5e1;padding:3px;text-align:right">Total</th></tr>
            <tr><td style="border:1px solid #cbd5e1;padding:3px">Standard Supply Item</td><td style="border:1px solid #cbd5e1;padding:3px;text-align:center">1</td><td style="border:1px solid #cbd5e1;padding:3px;text-align:right">₹1,180.00</td></tr>
          </table>
          <div style="text-align:center;letter-spacing:2px;font-family:monospace;font-size:11px;border-top:1px solid #cbd5e1;padding-top:4px">||||||||||||||||||||||</div>
        </div>
      </div>

      <div style="padding:18px 18px 24px;text-align:center">
        <h2 style="margin:0 0 16px;font-size:23px;font-weight:700;color:#1e293b;border-bottom:1.5px solid #cbd5e1;padding-bottom:8px">
          Why Create E-Waybill with<br>Nest Books?
        </h2>
        <div style="display:flex;flex-direction:column;gap:14px;max-width:360px;margin:0 auto">
          ${whyCards.map(([ico, text, bg, plate]) => `
            <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 3px 12px rgba(0,0,0,0.06);display:flex;flex-direction:column;align-items:center;gap:10px">
              ${plate
                ? `<div style="border:1px solid #cbd5e1;border-radius:8px;padding:6px 14px;font-weight:800;font-size:13px;background:#f8fafc;color:#111827"><span style="background:#1e3a8a;color:#fff;padding:2px 5px;border-radius:3px;font-size:9px;margin-right:6px">IND</span>${plate}</div>`
                : `<div style="width:54px;height:54px;border-radius:14px;background:${bg};display:grid;place-items:center;font-size:28px">${ico}</div>`}
              <div style="font-size:16px;font-weight:500;color:#334155">${text}</div>
            </div>
          `).join("")}
        </div>
      </div>

      <div style="background:linear-gradient(180deg,#fef3c7 0%,#fde047 52%,#eab308 100%);padding:22px 20px 28px">
        ${buildLoginCardHtml("ewb2", "E-way Bill System Login", saved.gstin || biz.gstin || "", saved.username || "")}
      </div>
    </div>`;

  wirePortalLoginForms(container, ctx, "eway", "module-eway-bill", "E-Waybill account linked with Nest Books");
}

function bharatConnectLogoHtml(sub = "") {
  return `
    <div style="display:flex;align-items:center;gap:8px;margin-bottom:10px">
      <div style="width:26px;height:28px;border-radius:6px;background:linear-gradient(135deg,#1d4ed8,#2563eb);color:#fff;display:grid;place-items:center;font-weight:900;font-size:15px">B</div>
      <div style="line-height:1.05">
        <div style="font-size:15px;font-weight:800;color:#ea580c"><span style="color:#1e3a8a">Bharat</span> Connect</div>
        ${sub ? `<div style="font-size:11px;font-weight:600;color:#334155;margin-top:2px">${esc(sub)}</div>` : ""}
      </div>
    </div>`;
}

export function renderAutosyncSyncScreen(container, ctx) {
  const features = [
    ["✈", "One-Click Invoice Sync", "Share Invoices Instantly With Businesses On The Bharat Connect Network"],
    ["🔄", "Real-Time Status Updates", "Track Delivery, Views, And Payment Status Automatically"],
    ["🛡", "Secure GST-Based Exchange", "Verified GST Network Ensures Authentic Transactions"]
  ];

  container.innerHTML = `
    <div style="min-height:100vh;background:#f4f5f7;display:flex;flex-direction:column">
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="bcSyncBackBtn">←</button>
          <h1>Bharat Connect Sync</h1>
        </div>
        <button type="button" id="bcSyncHelpBtn" style="font-size:21px;color:#111827;padding:4px 8px">📞</button>
      </div>

      <div style="padding:16px;flex:1">
        <div style="background:#fff;border-radius:14px;padding:18px 16px;box-shadow:0 4px 14px rgba(0,0,0,0.06)">
          ${bharatConnectLogoHtml()}
          <h2 style="margin:6px 0 6px;font-size:18px;font-weight:700;color:#111827">Bharat Connect Sync</h2>
          <p class="text-sm muted" style="margin:0 0 18px;line-height:1.45">
            Send Invoices Instantly and Sync Real-Time Status Updates
          </p>

          <div style="display:flex;flex-direction:column;gap:18px">
            ${features.map(([ico, title, desc]) => `
              <div style="display:flex;align-items:flex-start;gap:14px">
                <div style="width:42px;height:42px;border-radius:50%;background:#fef9c3;border:1px solid #fde68a;display:grid;place-items:center;font-size:18px;flex-shrink:0">${ico}</div>
                <div>
                  <div style="font-size:15px;font-weight:700;color:#111827;margin-bottom:3px">${title}</div>
                  <div class="text-sm muted" style="line-height:1.4">${desc}</div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>

      <div style="padding:12px 16px 20px;background:#f4f5f7">
        <button type="button" class="btn btn-primary" id="bcSetupNowBtn" style="width:100%;min-height:48px;font-size:16px;font-weight:600;border-radius:10px">
          Set-Up Now
        </button>
      </div>
    </div>`;

  document.getElementById("bcSyncBackBtn").onclick = () => ctx.back();
  document.getElementById("bcSyncHelpBtn").onclick = () => openPortalHelpSheet();
  document.getElementById("bcSetupNowBtn").onclick = () => ctx.navigate("autosync-integration");
}

export function renderAutosyncIntegrationScreen(container, ctx) {
  const biz = ctx.boot?.business || {};
  const user = ctx.boot?.current_user || {};
  const phoneOrEmail = biz.phone || user.mobile || user.email || "Business Account";

  container.innerHTML = `
    <div style="min-height:100vh;background:#f4f5f7;display:flex;flex-direction:column">
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="bcIntBackBtn">←</button>
          <h1>Bharat Connect Integration</h1>
        </div>
        <button type="button" id="bcIntHelpBtn" style="font-size:21px;color:#111827;padding:4px 8px">📞</button>
      </div>

      <div style="padding:16px;flex:1">
        <div style="background:#fff;border-radius:14px;padding:18px 16px;box-shadow:0 4px 14px rgba(0,0,0,0.06)">
          ${bharatConnectLogoHtml("For Business")}
          <div style="font-size:16px;font-weight:700;color:#111827;line-height:1.35;margin-bottom:10px">
            Before You Set Up<br>Bharat Connect Sync
          </div>
          <p class="text-sm muted" style="margin:0 0 12px;line-height:1.45">
            Ensure You are Either <strong style="color:#334155">The Business Owner Or An Authorised Person</strong> To Enable Invoice Exchange For This Business
          </p>
          <p class="text-sm muted" style="margin:0 0 18px;line-height:1.45">
            If You're Not The Right Person, Please Ask Someone Responsible For Compliance And Business Operations To Continue
          </p>

          <div style="font-size:15px;font-weight:700;color:#334155;margin-bottom:10px">Business Account</div>
          <div style="border:1px solid #cbd5e1;border-radius:10px;padding:14px;display:flex;align-items:center;gap:14px;margin-bottom:16px">
            <div style="width:44px;height:44px;border-radius:50%;background:#111827;color:#f5c518;display:grid;place-items:center;font-weight:800;font-size:16px;flex-shrink:0">
              ${esc((biz.name || "NB").slice(0, 2).toUpperCase())}
            </div>
            <div>
              <div style="font-size:15px;font-weight:700;color:#111827">${esc(phoneOrEmail)}</div>
              <div class="text-sm muted">${esc(biz.name || "Nest Books Business")}</div>
            </div>
          </div>

          <label style="background:#eef0f3;border-radius:10px;padding:14px;display:flex;align-items:center;gap:12px;cursor:pointer">
            <input type="checkbox" id="bcAgreeChk" style="width:20px;height:20px;flex-shrink:0">
            <span style="font-size:13px;font-weight:600;color:#111827;line-height:1.4">
              By Clicking Proceed, You Agree To Set-Up Bharat Connect And Accept The
              <span id="bcTermsLink" style="color:#eab308;text-decoration:underline">Terms &amp; Conditions</span>
            </span>
          </label>
        </div>
      </div>

      <div style="padding:12px 16px 20px;background:#f4f5f7">
        <button type="button" class="btn btn-primary" id="bcProceedBtn" disabled style="width:100%;min-height:48px;font-size:16px;font-weight:600;border-radius:10px;opacity:0.55">
          Proceed
        </button>
      </div>
    </div>`;

  document.getElementById("bcIntBackBtn").onclick = () => ctx.back();
  document.getElementById("bcIntHelpBtn").onclick = () => openPortalHelpSheet();
  document.getElementById("bcTermsLink").onclick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    openSheet({
      title: "Bharat Connect Terms & Conditions",
      html: `<p class="text-sm muted" style="line-height:1.55">By enabling Bharat Connect Autosync, Nest Books exchanges invoice metadata and real-time status updates securely for your GSTIN/business account. You can disable Autosync anytime in Tax Settings.</p><button type="button" class="btn btn-primary" style="width:100%" id="bcTermsOkBtn">Close</button>`,
      onOpen: () => { document.getElementById("bcTermsOkBtn").onclick = () => closeSheet(); }
    });
  };

  const chk = document.getElementById("bcAgreeChk");
  const proceedBtn = document.getElementById("bcProceedBtn");
  chk.onchange = () => {
    proceedBtn.disabled = !chk.checked;
    proceedBtn.style.opacity = chk.checked ? "1" : "0.55";
  };

  proceedBtn.onclick = async () => {
    if (!chk.checked) return;
    proceedBtn.disabled = true;
    proceedBtn.textContent = "Connecting...";
    try {
      await api("/api/tax-settings", {
        method: "PUT",
        body: JSON.stringify({ invoice_autosync: true })
      });
      await ctx.reloadBoot();
      toast("Bharat Connect Autosync enabled");
      ctx.navigate("tax-settings");
    } catch (err) {
      toast(err.message || "Could not enable Autosync");
      proceedBtn.disabled = false;
      proceedBtn.textContent = "Proceed";
    }
  };
}

