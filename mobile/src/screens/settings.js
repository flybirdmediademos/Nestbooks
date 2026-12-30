import { api, resolveServerAsset } from "../core/api.js";
import { APP_VERSION, INDIAN_STATES } from "../core/config.js";
import { esc, openSheet, closeSheet, confirmDialog, pickImageAsDataUrl, toast } from "../core/utils.js";
import { resolveStateCode, validateBusinessDetails, parseStructuredBank, composeBankDetailsText, isValidIfsc } from "../core/validators.js";
import { INVOICE_TEMPLATES, getActiveTemplate, setActiveTemplate, getTemplateStorageKey } from "./invoicePrint.js";
import { ICON_IMGS, iconImageCircle } from "../core/svgIcons.js";
import { openServerConfigSheet } from "./auth.js";
import { openCompanySwitcherSheet } from "./home.js";

export async function renderSettingsScreen(container, ctx) {
  const b = ctx.boot?.business || {};
  const user = ctx.boot?.current_user || {};
  const logoSrc = resolveServerAsset(b.logo_url);

  const docTiles = [
    ["Invoices", "invoice", ICON_IMGS.invoices, ""],
    ["Quotations", "quotation", ICON_IMGS.quotation, ""],
    ["Purchases", "purchase", ICON_IMGS.purchases, ""],
    ["E-Invoices", "einvoice", ICON_IMGS.einvoice, "Setup"],
    ["eWay Bills", "ewaybill", ICON_IMGS.eway, "Setup"],
    ["Debit Note", "debit-note", ICON_IMGS.debitnote, ""],
    ["Credit Note", "credit-note", ICON_IMGS.creditnote, ""],
    ["Payment Receipts", "payment-receipt", ICON_IMGS.receipts, ""],
    ["Delivery Challan", "delivery-challan", ICON_IMGS.challan, ""]
  ];

  container.innerHTML = `
    <div class="settings-hero">
      <div class="flex-between">
        <div>
          <h1 style="margin:0;font-size:20px;font-weight:800">Settings</h1>
          <div class="text-xs" style="font-weight:600;opacity:0.85">${esc(user.name || "Owner")} · ${esc(user.role || "Owner")}</div>
        </div>
        <button type="button" class="btn btn-sm" style="background:#171022;color:#fff" id="switchCompSettingsBtn">Switch Company</button>
      </div>
    </div>

    <div class="settings-float-card">
      <div class="company-profile-top" style="justify-content:space-between">
        <div style="flex:1;min-width:0">
          <div style="font-size:17px;font-weight:800">${esc(b.name || "My Company")}</div>
          <div class="text-xs muted">${b.gstin ? `GSTIN: ${esc(b.gstin)}` : "GST Unregistered"}</div>
          <div class="text-xs muted">${esc(b.phone || "")} ${b.email ? `· ${esc(b.email)}` : ""}</div>
          <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-sm" style="background:#fef3c7;color:#92400e;min-height:30px;padding:4px 10px" id="addMoreBizBtn">+ Add More Details</button>
            <button type="button" class="btn btn-primary btn-sm" style="min-height:30px;padding:4px 10px" id="editBizProfileBtn">Edit Profile</button>
          </div>
        </div>
        <button type="button" class="company-logo-box" style="border-radius:50%;width:68px;height:68px" id="uploadLogoBtn">
          ${logoSrc ? `<img src="${esc(logoSrc)}" alt="${esc(b.name || "Logo")}">` : `<span style="text-align:center;line-height:1.15">ADD<br>LOGO</span>`}
        </button>
      </div>
      <div class="text-xs muted" style="margin-top:8px">${esc(b.address || "No business address added yet")}</div>
    </div>

    <div class="page-body">
      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Account Settings</h2>
        <button type="button" class="list-row" id="setProfileBtn"><span class="list-row-left"><span class="row-icon">👤</span><span>Profile Settings (${esc(user.email || user.mobile || "Account")})</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setPasswordBtn"><span class="list-row-left"><span class="row-icon">🔑</span><span>Change Password</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setStaffBtn"><span class="list-row-left"><span class="row-icon">👥</span><span>Manage Staff, Roles &amp; Permissions</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setCompanyBtn"><span class="list-row-left"><span class="row-icon">🏢</span><span>Company Switching</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setTemplateBtn"><span class="list-row-left"><span class="row-icon">📄</span><span>Change Template</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setPrefixBtn"><span class="list-row-left"><span class="row-icon">#</span><span>Prefix Settings</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setFyBtn"><span class="list-row-left"><span class="row-icon">📅</span><span>Financial Year &amp; Sequence Reset</span></span><span>›</span></button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:12px">Document Settings</h2>
        <div class="action-grid-3">
          ${docTiles.map(([label, key, img, badge]) => `
            <button type="button" class="action-tile doc-setting-tile" data-key="${key}" data-label="${esc(label)}">
              ${badge ? `<span class="badge-new">${badge}</span>` : ""}
              ${iconImageCircle(img, esc(label))}
              <span class="tile-label">${esc(label)}</span>
            </button>
          `).join("")}
        </div>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Additional Settings</h2>
        <button type="button" class="list-row" id="setPrintBtn"><span class="list-row-left"><span class="row-icon">🖨</span><span>Invoice Print &amp; Format Settings</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setBankBtn"><span class="list-row-left"><span class="row-icon">🏦</span><span>Bank &amp; Payment Settings (UPI)</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setSignBtn"><span class="list-row-left"><span class="row-icon">✍</span><span>Digital Signature</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setTaxBtn"><span class="list-row-left"><span class="row-icon">%</span><span>Tax Settings &amp; Invoice Auto-Sync</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setReminderBtn"><span class="list-row-left"><span class="row-icon">🔔</span><span>Auto Payment Reminders</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setRestoreBtn"><span class="list-row-left"><span class="row-icon">♻</span><span>Restore Deleted Documents</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setMergeBtn"><span class="list-row-left"><span class="row-icon">⇄</span><span>Merge Duplicate Records</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setServerBtn"><span class="list-row-left"><span class="row-icon">🌐</span><span>Server Connection URL</span></span><span>›</span></button>
      </section>

      <section class="section-card">
        <h2 class="section-title" style="margin-bottom:6px">Legal &amp; Session</h2>
        <button type="button" class="list-row" id="setPrivacyBtn"><span class="list-row-left"><span class="row-icon">🛡</span><span>Privacy Policy</span></span><span>›</span></button>
        <button type="button" class="list-row" id="setTermsBtn"><span class="list-row-left"><span class="row-icon">📜</span><span>Terms &amp; Conditions</span></span><span>›</span></button>
        <div class="list-row"><span class="list-row-left"><span class="row-icon">ℹ</span><span>App Version : ${APP_VERSION}</span></span><span class="chip chip-paid">Auto-Update</span></div>
        <button type="button" class="list-row" id="checkOtaUpdateBtn"><span class="list-row-left"><span class="row-icon">🔄</span><span>Check &amp; Refresh App Updates</span></span><span>›</span></button>
        <button type="button" class="btn btn-danger" style="width:100%;margin-top:10px" id="logoutAppBtn">Logout</button>
      </section>
    </div>`;

  document.getElementById("switchCompSettingsBtn").onclick = () => openCompanySwitcherSheet(ctx);
  document.getElementById("setCompanyBtn").onclick = () => openCompanySwitcherSheet(ctx);
  document.getElementById("editBizProfileBtn").onclick = () => openBusinessEditSheet(ctx);
  document.getElementById("addMoreBizBtn").onclick = () => openBusinessEditSheet(ctx, true);

  document.getElementById("uploadLogoBtn").onclick = async () => {
    const img = await pickImageAsDataUrl();
    if (!img) return;
    try {
      const up = await api("/api/uploads", {
        method: "POST",
        body: JSON.stringify({ dataBase64: img.dataBase64, folder: "logos", filename: img.filename })
      });
      await api("/api/business", { method: "PUT", body: JSON.stringify({ ...b, logo_url: up.url }) });
      toast("Company logo updated & synced");
      await ctx.reloadBoot();
      ctx.rerender();
    } catch (err) {
      toast(err.message);
    }
  };

  document.getElementById("setProfileBtn").onclick = () => openSheet({
    title: "Profile Settings",
    html: `
      <div class="doc-card" style="margin-bottom:12px">
        <div class="fw-700">${esc(user.name || "Nest Books Owner")}</div>
        <div class="text-sm muted">Email: ${esc(user.email || "-")}</div>
        <div class="text-sm muted">Mobile: ${esc(user.mobile || "-")}</div>
        <div class="text-sm muted">Role: ${esc(user.role || "Owner")}</div>
        <div class="text-sm muted">Active Business: ${esc(b.name || "-")}</div>
      </div>
      <button type="button" class="btn btn-primary" style="width:100%" id="profEditBiz">Edit Company Details</button>`,
    onOpen: () => {
      document.getElementById("profEditBiz").onclick = () => openBusinessEditSheet(ctx);
    }
  });

  document.getElementById("setPasswordBtn").onclick = () => openChangePasswordSheet();
  document.getElementById("setStaffBtn").onclick = () => ctx.navigate("staff");
  document.getElementById("setTemplateBtn").onclick = () => openTemplateSheet();
  document.getElementById("setPrefixBtn").onclick = () => openPrefixSheet(ctx);
  document.getElementById("setFyBtn").onclick = () => openSequenceResetSheet();
  document.getElementById("setPrintBtn").onclick = () => openFormatPrintSheet(ctx);
  document.getElementById("setBankBtn").onclick = () => openBankPaymentSheet(ctx);
  document.getElementById("setSignBtn").onclick = () => ctx.navigate("digital-signature");
  document.getElementById("setTaxBtn").onclick = () => ctx.navigate("tax-settings");
  document.getElementById("setReminderBtn").onclick = () => openAutoReminderSheet();
  document.getElementById("setRestoreBtn").onclick = () => ctx.navigate("restore-deleted");
  document.getElementById("setMergeBtn").onclick = () => openMergeDuplicatesSheet(ctx);
  document.getElementById("setServerBtn").onclick = () => openServerConfigSheet(() => ctx.rerender());
  document.getElementById("checkOtaUpdateBtn").onclick = async () => {
    toast("Checking for latest updates...");
    window.__nbOtaStatus = (status, detail) => {
      if (status === "up_to_date") toast(`Already on latest version (${detail || APP_VERSION})`);
      else if (status === "downloading") toast(`Downloading update v${detail || ""}...`);
      else if (status === "native_apk_required") toast("New APK update available on website Settings");
      else if (status === "error") toast(`Update check failed: ${detail || "offline"}`);
    };
    if (window.NestBooksNative?.checkOtaUpdate) {
      window.NestBooksNative.checkOtaUpdate(true);
    }
    try {
      await ctx.reloadBoot();
      if (!window.NestBooksNative?.checkOtaUpdate) {
        toast("Refreshed latest data");
      }
      ctx.rerender();
    } catch (e) {
      toast(e?.message || "Refresh failed");
    }
  };

  container.querySelectorAll(".doc-setting-tile").forEach((btn) => {
    btn.onclick = () => openSingleDocSettingsSheet(btn.dataset.key, btn.dataset.label, ctx);
  });

  document.getElementById("setPrivacyBtn").onclick = () => openSheet({
    title: "Privacy Policy — Nest Books",
    html: `<p class="text-sm" style="line-height:1.6;color:#374151">Nest Books stores your GST business profile, customer masters, invoices, attachments and accounting records on your configured Nest Books backend server. Passwords use salted scrypt hashing and bearer session tokens are stored securely on your device. Third-party external payment or portal integrations remain disabled until configured by your administrator.</p>`
  });

  document.getElementById("setTermsBtn").onclick = () => openSheet({
    title: "Terms & Conditions — Nest Books",
    html: `<p class="text-sm" style="line-height:1.6;color:#374151">All GST invoices, e-Way Bill data, Credit/Debit Notes and accounting reports generated by Nest Books rely on master HSN/SAC rates and state codes entered by your business. Default Invoice Terms saved on your business profile: <br><br><strong>${esc(b.terms_conditions || "Goods once sold will not be taken back. Subject to local jurisdiction.")}</strong></p>`
  });

  document.getElementById("logoutAppBtn").onclick = async () => {
    const ok = await confirmDialog({
      title: "Logout from Nest Books",
      message: "Sign out of this device? Your saved business data remains safe on the server.",
      confirmLabel: "Logout",
      danger: true
    });
    if (ok) await ctx.logout();
  };
}

function openBusinessEditSheet(ctx, focusMore = false) {
  const b = ctx.boot?.business || {};
  const initState = b.state || "Andhra Pradesh (New)";
  const initCode = b.state_code || resolveStateCode(initState, b.gstin || "") || "37";
  openSheet({
    title: focusMore ? "Additional Business Details" : "Company Settings",
    html: `
      <form id="editBizSheetForm">
        <div class="field"><label>Company Name *</label><input class="input" name="name" value="${esc(b.name || "")}" required></div>
        <div class="field"><label>Address</label><textarea class="textarea" name="address" style="min-height:56px">${esc(b.address || "")}</textarea></div>
        <div class="row-2">
          <div class="field"><label>City / District</label><input class="input" name="city" value="${esc(b.city || "")}" placeholder="Anakapalli"></div>
          <div class="field"><label>Pincode</label><input class="input" name="pincode" value="${esc(b.pincode || "")}" placeholder="531033" maxlength="6"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state" id="setBizState">${INDIAN_STATES.map(s => `<option value="${esc(s)}" ${s === initState ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
          <div class="field"><label>State Code</label><input class="input" name="state_code" id="setBizStateCode" value="${esc(initCode)}" placeholder="37" maxlength="4"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Mobile Number</label><input class="input" type="tel" name="phone" value="${esc(b.phone || "")}"></div>
          <div class="field"><label>Email Address</label><input class="input" type="email" name="email" value="${esc(b.email || "")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" id="setBizGstin" value="${esc(b.gstin || "")}" placeholder="37EHFPK1342K1Z9" style="text-transform:uppercase"></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${esc(b.pan || "")}" style="text-transform:uppercase"></div>
        </div>
        <div class="field"><label>Website</label><input class="input" name="website" value="${esc(b.website || "")}"></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${esc(b.terms_conditions || "")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("editBizSheetForm");
      const stEl = document.getElementById("setBizState");
      const scEl = document.getElementById("setBizStateCode");
      const gsEl = document.getElementById("setBizGstin");
      stEl.onchange = () => {
        const c = resolveStateCode(stEl.value, gsEl.value);
        if (c) scEl.value = c;
      };
      gsEl.oninput = () => {
        const c = resolveStateCode("", gsEl.value);
        if (c) scEl.value = c;
      };
      form.onsubmit = async (e) => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(form).entries());
        const payload = {
          ...b,
          ...fd,
          gstin: (fd.gstin || "").trim().toUpperCase(),
          pan: (fd.pan || "").trim().toUpperCase(),
          state_code: (fd.state_code || "").trim() || resolveStateCode(fd.state, fd.gstin)
        };
        const errs = validateBusinessDetails(payload);
        if (errs.length) {
          toast(errs[0]);
          return;
        }
        await api("/api/business", { method: "PUT", body: JSON.stringify(payload) });
        closeSheet();
        toast("Company profile synced");
        await ctx.reloadBoot();
        ctx.rerender();
      };
    }
  });
}

function openChangePasswordSheet() {
  openSheet({
    title: "Change Password",
    html: `
      <form id="chgPwForm">
        <div class="field"><label>Current Password</label><input class="input" name="current_password" type="password" required></div>
        <div class="field"><label>New Password (min 6 chars)</label><input class="input" name="new_password" type="password" minlength="6" required></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Update Password</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("chgPwForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        try {
          await api("/api/auth/change-password", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(form).entries())) });
          closeSheet();
          toast("Password updated");
        } catch (err) {
          toast(err.message);
        }
      };
    }
  });
}

async function openTemplateSheet() {
  const allTpl = await api("/api/template-settings");
  let docType = "invoice";
  const docKinds = [
    ["invoice", "Invoices (Tax / Retail / Proforma)"],
    ["quotation", "Quotation"],
    ["purchase", "Purchase Invoice"],
    ["debit-note", "Debit Note"],
    ["credit-note", "Credit Note"],
    ["delivery-challan", "Delivery Challan"]
  ];

  function drawSheet() {
    const apiDocKey = docType === "quotation" ? "quotation" : docType === "purchase" ? "purchase" : "invoice";
    const cur = allTpl[apiDocKey] || {};
    const kindName = docType === "quotation" ? "Quotation" : docType === "purchase" ? "Purchase Invoice" : docType === "debit-note" ? "Debit Note" : docType === "credit-note" ? "Credit Note" : docType === "delivery-challan" ? "Delivery Challan" : "Tax Invoice";
    const activeTpl = getActiveTemplate(kindName);
    const templates = INVOICE_TEMPLATES.map(t => [t.key, t.key === "Classic" ? "Classic (Reference PDF Layout)" : t.key === "Clean" ? "Clean (Minimal Split Header)" : t.key === "Tally" ? "Tally (Compact Accounting Grid)" : "Detailed (Blue Box Header)"]);

    openSheet({
      title: "Invoice & Document Template",
      html: `
        <form id="tplForm">
          <div class="field"><label>Document Type</label>
            <select class="select" id="tplDocSel" name="doc_type">
              ${docKinds.map(([k, l]) => `<option value="${k}" ${docType === k ? "selected" : ""}>${esc(l)}</option>`).join("")}
            </select>
          </div>
          <div class="row-2">
            <div class="field"><label>Template Style</label>
              <select class="select" name="template_key">
                ${templates.map(([k, l]) => `<option value="${k}" ${activeTpl === k ? "selected" : ""}>${esc(l)}</option>`).join("")}
              </select>
            </div>
            <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${esc(cur.accent_color || "#1d4ed8")}" style="height:42px;padding:4px"></div>
          </div>
          <div class="field"><label>Header Title Override</label><input class="input" name="header_label" value="${esc(cur.header_label || "")}" placeholder="Optional custom heading"></div>
          <div class="list-row"><span>Show Logo</span><label class="switch"><input type="checkbox" name="show_logo" ${cur.show_logo !== 0 ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show HSN / SAC</span><label class="switch"><input type="checkbox" name="show_hsn" ${cur.show_hsn !== 0 ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show GST Breakup</span><label class="switch"><input type="checkbox" name="show_gst_breakup" ${cur.show_gst_breakup !== 0 ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Bank Details</span><label class="switch"><input type="checkbox" name="show_bank_details" ${cur.show_bank_details !== 0 ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${cur.show_signature !== 0 ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:8px"><label>Footer Note</label><input class="input" name="footer_note" value="${esc(cur.footer_note || "")}" placeholder="Thank you for your business!"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
        </form>`,
      onOpen: () => {
        document.getElementById("tplDocSel").onchange = (e) => { docType = e.target.value; drawSheet(); };
        const form = document.getElementById("tplForm");
        form.onsubmit = async (e) => {
          e.preventDefault();
          const chosen = form.template_key.value;
          setActiveTemplate(kindName, chosen);
          if (docType === "invoice") {
            localStorage.setItem(getTemplateStorageKey("Tax Invoice"), chosen);
          }
          const payload = {
            doc_type: apiDocKey,
            template_key: chosen.toLowerCase(),
            accent_color: form.accent_color.value,
            header_label: form.header_label.value,
            footer_note: form.footer_note.value,
            show_logo: form.show_logo.checked,
            show_hsn: form.show_hsn.checked,
            show_gst_breakup: form.show_gst_breakup.checked,
            show_bank_details: form.show_bank_details.checked,
            show_signature: form.show_signature.checked,
            show_terms: true
          };
          await api("/api/template-settings", { method: "PUT", body: JSON.stringify(payload) });
          closeSheet();
          toast(`${chosen} template saved & synced`);
        };
      }
    });
  }
  drawSheet();
}

async function openPrefixSheet(ctx) {
  const cur = await api("/api/prefix-settings");
  const fields = [
    ["invoice", "Invoice Prefix", "INV"],
    ["quotation", "Quotation Prefix", "QTN"],
    ["purchase", "Purchase Prefix", "PUR"],
    ["payment_receipt", "Payment Receipt Prefix", "RCPT"],
    ["expense", "Expense Prefix", "EXP"],
    ["sales_order", "Sales Order Prefix", "SO"],
    ["purchase_order", "Purchase Order Prefix", "PO"],
    ["proforma", "Proforma Invoice Prefix", "PI"],
    ["delivery_challan", "Delivery Challan Prefix", "DC"],
    ["credit_note", "Credit Note Prefix", "CN"],
    ["debit_note", "Debit Note Prefix", "DN"]
  ];
  openSheet({
    title: "Prefix Settings",
    html: `
      <form id="pfxForm">
        ${fields.map(([k, lbl, ph]) => `<div class="field"><label>${esc(lbl)}</label><input class="input" name="${k}" value="${esc(cur[k] ?? ph)}" placeholder="${ph}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("pfxForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        await api("/api/prefix-settings", { method: "PUT", body: JSON.stringify(Object.fromEntries(new FormData(form).entries())) });
        closeSheet();
        toast("Prefix settings synced");
        await ctx.reloadBoot();
      };
    }
  });
}

async function openSequenceResetSheet() {
  const cur = await api("/api/sequence-reset");
  const fyCur = String(cur.financial_year || "2026-2027").replace(/^FY\s+/i, "");
  openSheet({
    title: "Financial Year & Sequence Reset",
    html: `
      <form id="seqResetForm">
        <p class="text-xs muted" style="margin:0 0 12px">Pick the financial year whose sequence number new documents should follow.</p>
        <div class="field"><label>Active Financial Year</label>
          <select class="select" name="financial_year">
            <option value="2025-2026" ${fyCur.startsWith("2025") ? "selected" : ""}>FY 2025-26 (1 Apr 2025 - 31 Mar 2026)</option>
            <option value="2026-2027" ${fyCur.startsWith("2026") ? "selected" : ""}>FY 2026-27 (1 Apr 2026 - 31 Mar 2027)</option>
            <option value="2027-2028" ${fyCur.startsWith("2027") ? "selected" : ""}>FY 2027-28 (1 Apr 2027 - 31 Mar 2028)</option>
          </select>
        </div>
        <div class="list-row" style="margin-bottom:12px"><span>Reset document counters to 1</span><label class="switch"><input type="checkbox" name="reset_counters"><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Financial Year</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("seqResetForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        await api("/api/sequence-reset", {
          method: "PUT",
          body: JSON.stringify({
            financial_year: form.financial_year.value,
            reset_counters: form.reset_counters.checked
          })
        });
        closeSheet();
        toast("Sequence reset setting saved");
      };
    }
  });
}

async function openFormatPrintSheet(ctx) {
  const cur = await api("/api/format-settings");
  openSheet({
    title: "Invoice Print & Format Settings",
    html: `
      <form id="fmtForm">
        <div class="row-2">
          <div class="field"><label>Currency Symbol</label><select class="select" name="currency_format">${["₹", "INR", "Rs.", "$", "€"].map(c => `<option ${cur.currency_format === c ? "selected" : ""}>${c}</option>`).join("")}</select></div>
          <div class="field"><label>Comma Format</label><select class="select" name="comma_format"><option value="10,00,000" ${cur.comma_format !== "1,000,000" ? "selected" : ""}>10,00,000 (Indian)</option><option value="1,000,000" ${cur.comma_format === "1,000,000" ? "selected" : ""}>1,000,000 (Intl)</option></select></div>
        </div>
        <div class="field"><label>Date Format</label><select class="select" name="date_format">${["DD-MM-YYYY", "YYYY-MM-DD", "MM-DD-YYYY"].map(d => `<option ${cur.date_format === d ? "selected" : ""}>${d}</option>`).join("")}</select></div>
        <div class="list-row"><span>Show Company Bank Details</span><label class="switch"><input type="checkbox" name="show_bank" ${cur.show_bank !== 0 ? "checked" : ""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Signature Block</span><label class="switch"><input type="checkbox" name="show_signature" ${cur.show_signature !== 0 ? "checked" : ""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%;margin-top:12px">Save Print Settings</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("fmtForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        await api("/api/format-settings", {
          method: "PUT",
          body: JSON.stringify({
            ...cur,
            currency_format: form.currency_format.value,
            comma_format: form.comma_format.value,
            date_format: form.date_format.value,
            show_bank: form.show_bank.checked ? 1 : 0,
            show_signature: form.show_signature.checked ? 1 : 0
          })
        });
        closeSheet();
        toast("Print format saved");
        await ctx.reloadBoot();
      };
    }
  });
}

function openBankPaymentSheet(ctx) {
  const b = ctx.boot?.business || {};
  const sb = parseStructuredBank(b);
  openSheet({
    title: "Bank Details & UPI Payment Settings",
    html: `
      <form id="bankSetForm">
        <div class="field"><label>Account Holder Name</label><input class="input" name="bank_account_holder" value="${esc(sb.bank_account_holder)}" placeholder="M/s Simhadri Ice Plant"></div>
        <div class="row-2">
          <div class="field"><label>Account Number</label><input class="input" name="bank_account_number" value="${esc(sb.bank_account_number)}" placeholder="922020039990790"></div>
          <div class="field"><label>IFSC Code</label><input class="input" name="bank_ifsc" value="${esc(sb.bank_ifsc)}" placeholder="UTIB0001888" style="text-transform:uppercase"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Bank Name</label><input class="input" name="bank_name" value="${esc(sb.bank_name)}" placeholder="Axis Bank"></div>
          <div class="field"><label>Bank Branch Name</label><input class="input" name="bank_branch" value="${esc(sb.bank_branch)}" placeholder="ATCHUTAPURAM"></div>
        </div>
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${esc(b.upi_id || "")}" placeholder="business@okaxis"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("bankSetForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        const fd = Object.fromEntries(new FormData(form).entries());
        const ifsc = (fd.bank_ifsc || "").trim().toUpperCase();
        if (ifsc && !isValidIfsc(ifsc)) {
          toast("Invalid IFSC Code (format: e.g. UTIB0001888)");
          return;
        }
        const bankPayload = {
          bank_account_holder: (fd.bank_account_holder || "").trim(),
          bank_account_number: (fd.bank_account_number || "").trim(),
          bank_ifsc: ifsc,
          bank_name: (fd.bank_name || "").trim(),
          bank_branch: (fd.bank_branch || "").trim(),
          upi_id: (fd.upi_id || "").trim()
        };
        await api("/api/business", {
          method: "PUT",
          body: JSON.stringify({ ...b, ...bankPayload, bank_details: composeBankDetailsText(bankPayload) })
        });
        closeSheet();
        toast("Bank details synced");
        await ctx.reloadBoot();
      };
    }
  });
}

async function openAutoReminderSheet() {
  const cur = await api("/api/auto-payment-reminder");
  openSheet({
    title: "Auto Payment Reminders & Notifications",
    html: `
      <form id="remForm">
        <div class="list-row">
          <div><div class="fw-700">Enable Auto Payment Reminders</div><div class="text-xs muted">Remind buyers about pending invoices around due date</div></div>
          <label class="switch"><input type="checkbox" name="enabled" ${Number(cur.enabled) ? "checked" : ""}><span class="slider"></span></label>
        </div>
        <div class="row-2" style="margin-top:12px">
          <div class="field"><label>Remind Before Due (Days)</label><input class="input" type="number" name="before_due_days" value="${esc(cur.before_due_days ?? 3)}"></div>
          <div class="field"><label>Follow-up Overdue (Days)</label><input class="input" type="number" name="after_due_days" value="${esc(cur.after_due_days ?? 7)}"></div>
        </div>
        <div class="list-row"><span>Remind on WhatsApp</span><label class="switch"><input type="checkbox" name="send_whatsapp" ${Number(cur.send_whatsapp ?? 1) ? "checked" : ""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Email</span><label class="switch"><input type="checkbox" name="send_email" ${Number(cur.send_email ?? 1) ? "checked" : ""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Remind on Due Date</span><label class="switch"><input type="checkbox" name="on_due_date" ${Number(cur.on_due_date ?? 1) ? "checked" : ""}><span class="slider"></span></label></div>
        <div class="field" style="margin-top:10px"><label>Message Template</label><textarea class="textarea" name="message_template">${esc(cur.message_template || "")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Reminder Settings</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("remForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        await api("/api/auto-payment-reminder", {
          method: "PUT",
          body: JSON.stringify({
            enabled: form.enabled.checked,
            send_whatsapp: form.send_whatsapp.checked,
            send_email: form.send_email.checked,
            on_due_date: form.on_due_date.checked,
            before_due_days: Number(form.before_due_days.value || 3),
            after_due_days: Number(form.after_due_days.value || 7),
            message_template: form.message_template.value
          })
        });
        closeSheet();
        toast("Reminder settings saved");
      };
    }
  });
}

async function openSingleDocSettingsSheet(key, label) {
  const allCfg = await api("/api/document-settings");
  const cur = allCfg[key] || {};
  openSheet({
    title: `${label} Settings`,
    html: `
      <form id="singleDocSetForm">
        ${key === "invoice" ? `
          <div class="list-row"><span>Show Receive Payment Now</span><label class="switch"><input type="checkbox" name="receive_payment" ${cur.receive_payment !== false ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Show Party Balance Alert</span><label class="switch"><input type="checkbox" name="party_balance" ${cur.party_balance !== false ? "checked" : ""}><span class="slider"></span></label></div>
        ` : ""}
        <div class="list-row"><span>Show Cash Discount</span><label class="switch"><input type="checkbox" name="cash_discount" ${cur.cash_discount ? "checked" : ""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Show Additional Charges</span><label class="switch"><input type="checkbox" name="additional_charges" ${cur.additional_charges !== false ? "checked" : ""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${cur.round_off !== false ? "checked" : ""}><span class="slider"></span></label></div>
        <div class="list-row" style="margin-bottom:12px"><span>Include Authorised Signature</span><label class="switch"><input type="checkbox" name="show_signature" ${cur.show_signature !== false ? "checked" : ""}><span class="slider"></span></label></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${esc(label)} Settings</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("singleDocSetForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        const nextSettings = {
          ...cur,
          cash_discount: form.cash_discount.checked,
          additional_charges: form.additional_charges.checked,
          round_off: form.round_off.checked,
          show_signature: form.show_signature.checked
        };
        if (form.receive_payment) nextSettings.receive_payment = form.receive_payment.checked;
        if (form.party_balance) nextSettings.party_balance = form.party_balance.checked;
        await api("/api/document-settings", {
          method: "PUT",
          body: JSON.stringify({ doc_type: key, settings: nextSettings })
        });
        closeSheet();
        toast(`${label} settings synced`);
      };
    }
  });
}

function openMergeDuplicatesSheet(ctx) {
  let type = "customers";
  function renderMergeForm() {
    const list = type === "customers" ? (ctx.boot?.customers || []) : type === "suppliers" ? (ctx.boot?.suppliers || []) : (ctx.boot?.products || []);
    const opts = list.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join("");
    openSheet({
      title: "Merge Duplicate Records",
      html: `
        <div class="filter-chips" style="margin-bottom:12px">
          <button type="button" class="filter-chip ${type === "customers" ? "active" : ""}" data-mt="customers">Buyers</button>
          <button type="button" class="filter-chip ${type === "suppliers" ? "active" : ""}" data-mt="suppliers">Sellers</button>
          <button type="button" class="filter-chip ${type === "products" ? "active" : ""}" data-mt="products">Products</button>
        </div>
        <form id="mergeForm">
          <div class="field"><label>Duplicate Record (Will be Merged &amp; Removed)</label><select class="select" name="source_id" required>${opts}</select></div>
          <div class="field"><label>Primary Record (Keep &amp; Transfer Transactions)</label><select class="select" name="target_id" required>${opts}</select></div>
          <p class="text-xs muted">All existing invoices/purchases linked to the duplicate record will be reassigned cleanly to the primary record.</p>
          <button type="submit" class="btn btn-danger" style="width:100%">Confirm &amp; Merge</button>
        </form>`,
      onOpen: () => {
        document.querySelectorAll("[data-mt]").forEach(b => {
          b.onclick = () => { type = b.dataset.mt; renderMergeForm(); };
        });
        const form = document.getElementById("mergeForm");
        form.onsubmit = async (e) => {
          e.preventDefault();
          const source_id = Number(form.source_id.value);
          const target_id = Number(form.target_id.value);
          if (!source_id || !target_id || source_id === target_id) return toast("Select two different records to merge");
          const ok = await confirmDialog({
            title: "Confirm Merge",
            message: "This moves all linked documents to the primary record and removes the duplicate. Continue?",
            confirmLabel: "Merge Now",
            danger: true
          });
          if (!ok) return;
          await api(`/api/${type}/merge`, { method: "POST", body: JSON.stringify({ source_id, target_id, duplicate_id: source_id, primary_id: target_id }) });
          closeSheet();
          toast("Records merged & synced");
          await ctx.reloadBoot();
        };
      }
    });
  }
  renderMergeForm();
}
