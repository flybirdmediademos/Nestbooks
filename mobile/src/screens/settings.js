import { api, resolveServerAsset } from "../core/api.js";
import { APP_VERSION, INDIAN_STATES } from "../core/config.js";
import { esc, openSheet, closeSheet, confirmDialog, pickImageAsDataUrl, toast } from "../core/utils.js";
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
    ["Debit Note", "debit_note", ICON_IMGS.debitnote, ""],
    ["Credit Note", "credit_note", ICON_IMGS.creditnote, ""],
    ["Payment Receipts", "payment_receipt", ICON_IMGS.receipts, ""],
    ["Delivery Challan", "delivery_challan", ICON_IMGS.challan, ""]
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
        <div class="list-row"><span class="list-row-left"><span class="row-icon">ℹ</span><span>App Version : ${APP_VERSION}</span></span><span class="chip chip-paid">Production</span></div>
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
  openSheet({
    title: focusMore ? "Additional Business Details" : "Edit Company Profile",
    html: `
      <form id="editBizSheetForm">
        <div class="field"><label>Business Name</label><input class="input" name="name" value="${esc(b.name || "")}" required></div>
        <div class="row-2">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${esc(b.gstin || "")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${esc(b.pan || "")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>State</label><select class="select" name="state">${INDIAN_STATES.map(s => `<option ${s === b.state ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
          <div class="field"><label>Phone</label><input class="input" name="phone" value="${esc(b.phone || "")}"></div>
        </div>
        <div class="row-2">
          <div class="field"><label>Email</label><input class="input" name="email" value="${esc(b.email || "")}"></div>
          <div class="field"><label>Website</label><input class="input" name="website" value="${esc(b.website || "")}"></div>
        </div>
        <div class="field"><label>Business Address</label><textarea class="textarea" name="address">${esc(b.address || "")}</textarea></div>
        <div class="field"><label>Default Invoice Terms &amp; Conditions</label><textarea class="textarea" name="terms_conditions">${esc(b.terms_conditions || "")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Company Profile</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("editBizSheetForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        const payload = { ...b, ...Object.fromEntries(new FormData(form).entries()) };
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
  const cur = await api("/api/template-settings");
  const templates = ["Standard Classic", "Modern Clean", "GST Compact", "Retail Thermal 80mm", "Thermal 58mm"];
  openSheet({
    title: "Invoice & Document Template",
    html: `
      <form id="tplForm">
        <div class="field"><label>Select Template</label>
          <select class="select" name="template_name">
            ${templates.map(t => `<option ${cur.template_name === t ? "selected" : ""}>${esc(t)}</option>`).join("")}
          </select>
        </div>
        <div class="field"><label>Accent Color</label><input class="input" type="color" name="accent_color" value="${esc(cur.accent_color || "#171022")}" style="height:44px;padding:4px"></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Template</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("tplForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        await api("/api/template-settings", { method: "PUT", body: JSON.stringify({ ...cur, ...Object.fromEntries(new FormData(form).entries()) }) });
        closeSheet();
        toast("Template saved & synced");
      };
    }
  });
}

async function openPrefixSheet(ctx) {
  const cur = await api("/api/prefix-settings");
  const fields = [
    ["invoice_prefix", "Invoice Prefix", "INV"],
    ["retail_prefix", "Retail Prefix", "RET"],
    ["quotation_prefix", "Quotation Prefix", "QTN"],
    ["proforma_prefix", "Proforma Prefix", "PI"],
    ["delivery_challan_prefix", "Delivery Challan Prefix", "DC"],
    ["credit_note_prefix", "Credit Note Prefix", "CN"],
    ["debit_note_prefix", "Debit Note Prefix", "DN"],
    ["purchase_prefix", "Purchase Prefix", "PUR"],
    ["payment_receipt_prefix", "Receipt Prefix", "RCPT"]
  ];
  openSheet({
    title: "Prefix Settings",
    html: `
      <form id="pfxForm">
        ${fields.map(([k, lbl, ph]) => `<div class="field"><label>${esc(lbl)}</label><input class="input" name="${k}" value="${esc(cur[k] ?? "")}" placeholder="${ph}"></div>`).join("")}
        <button type="submit" class="btn btn-primary" style="width:100%">Save Prefixes</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("pfxForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        await api("/api/prefix-settings", { method: "PUT", body: JSON.stringify({ ...cur, ...Object.fromEntries(new FormData(form).entries()) }) });
        closeSheet();
        toast("Prefix settings synced");
        await ctx.reloadBoot();
      };
    }
  });
}

async function openSequenceResetSheet() {
  const cur = await api("/api/sequence-reset");
  openSheet({
    title: "Financial Year & Sequence Reset",
    html: `
      <form id="seqResetForm">
        <p class="text-xs muted" style="margin:0 0 12px">Pick the financial year whose sequence number new documents should follow.</p>
        <div class="field"><label>Active Financial Year</label>
          <select class="select" name="financial_year">
            <option value="FY 2025-26" ${cur.financial_year === "FY 2025-26" ? "selected" : ""}>FY 2025-26 (1 Apr 2025 - 31 Mar 2026)</option>
            <option value="FY 2026-27" ${!cur.financial_year || cur.financial_year === "FY 2026-27" ? "selected" : ""}>FY 2026-27 (1 Apr 2026 - 31 Mar 2027)</option>
            <option value="FY 2027-28" ${cur.financial_year === "FY 2027-28" ? "selected" : ""}>FY 2027-28 (1 Apr 2027 - 31 Mar 2028)</option>
          </select>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Financial Year</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("seqResetForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        await api("/api/sequence-reset", { method: "PUT", body: JSON.stringify(Object.fromEntries(new FormData(form).entries())) });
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
  openSheet({
    title: "Bank Details & UPI Payment Settings",
    html: `
      <form id="bankSetForm">
        <div class="field"><label>UPI ID (for Invoice QR &amp; Payment Links)</label><input class="input" name="upi_id" value="${esc(b.upi_id || "")}" placeholder="business@okaxis"></div>
        <div class="field"><label>Bank Account Details</label><textarea class="textarea" name="bank_details" placeholder="Account Name, Bank, A/C No., IFSC">${esc(b.bank_details || "")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Bank &amp; Payment Settings</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("bankSetForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        await api("/api/business", { method: "PUT", body: JSON.stringify({ ...b, ...Object.fromEntries(new FormData(form).entries()) }) });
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
          <div class="field"><label>Remind Before Due (Days)</label><input class="input" type="number" name="days_before" value="${esc(cur.days_before ?? 3)}"></div>
          <div class="field"><label>Repeat Every (Days Overdue)</label><input class="input" type="number" name="repeat_days" value="${esc(cur.repeat_days ?? 7)}"></div>
        </div>
        <div class="field"><label>Preferred Channel</label>
          <select class="select" name="channel"><option ${cur.channel === "WhatsApp" ? "selected" : ""}>WhatsApp</option><option ${cur.channel === "Email" ? "selected" : ""}>Email</option><option ${cur.channel === "Both" ? "selected" : ""}>Both</option></select>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save Reminder Settings</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("remForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        await api("/api/auto-payment-reminder", {
          method: "PUT",
          body: JSON.stringify({
            ...cur,
            enabled: form.enabled.checked ? 1 : 0,
            days_before: Number(form.days_before.value || 3),
            repeat_days: Number(form.repeat_days.value || 7),
            channel: form.channel.value
          })
        });
        closeSheet();
        toast("Reminder settings saved");
      };
    }
  });
}

async function openSingleDocSettingsSheet(key, label) {
  const cur = await api("/api/document-settings");
  const showHsnKey = `${key}_show_hsn`;
  const roundOffKey = `${key}_round_off`;
  const termsKey = `${key}_terms`;
  openSheet({
    title: `${label} Settings`,
    html: `
      <form id="singleDocSetForm">
        <div class="list-row"><span>Show HSN / SAC Column</span><label class="switch"><input type="checkbox" name="show_hsn" ${cur[showHsnKey] !== 0 ? "checked" : ""}><span class="slider"></span></label></div>
        <div class="list-row"><span>Auto Round-Off Total</span><label class="switch"><input type="checkbox" name="round_off" ${cur[roundOffKey] ? "checked" : ""}><span class="slider"></span></label></div>
        <div class="field" style="margin-top:12px"><label>Default Terms for ${esc(label)}</label><textarea class="textarea" name="terms">${esc(cur[termsKey] || "")}</textarea></div>
        <button type="submit" class="btn btn-primary" style="width:100%">Save ${esc(label)} Settings</button>
      </form>`,
    onOpen: () => {
      const form = document.getElementById("singleDocSetForm");
      form.onsubmit = async (e) => {
        e.preventDefault();
        await api("/api/document-settings", {
          method: "PUT",
          body: JSON.stringify({
            ...cur,
            [showHsnKey]: form.show_hsn.checked ? 1 : 0,
            [roundOffKey]: form.round_off.checked ? 1 : 0,
            [termsKey]: form.terms.value
          })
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
