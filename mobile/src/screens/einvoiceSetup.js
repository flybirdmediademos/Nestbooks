import { esc, openSheet, closeSheet, toast } from "../core/utils.js";
import { ICON_IMGS } from "../core/svgIcons.js";

function einvoiceStorageKey(ctx) {
  const bid = ctx.boot?.business?.id || "1";
  return `nb_einvoice_linked_${bid}`;
}

export function isEinvoiceLinked(ctx) {
  try {
    return Boolean(localStorage.getItem(einvoiceStorageKey(ctx)));
  } catch {
    return false;
  }
}

export function openEinvoiceOneTimeSetupSheet(ctx) {
  openSheet({
    html: `
      <div style="position:relative;padding:18px 4px 8px;text-align:center">
        <div style="position:absolute;top:-34px;left:50%;transform:translateX(-50%);background:#f87171;color:#fff;font-weight:700;font-size:15px;padding:7px 20px;border-radius:10px;box-shadow:0 4px 12px rgba(248,113,113,0.35);white-space:nowrap">
          One-time setup
        </div>

        <h3 style="margin:6px 0 22px;font-size:19px;font-weight:600;color:#111827;line-height:1.35">
          Link your E-invoice account with<br>Nest Books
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

        <button type="button" class="btn btn-primary" id="einvSetupNowBtn" style="width:100%;font-size:16px;font-weight:600;border-radius:10px;min-height:48px">
          Setup Now
        </button>
      </div>`,
    onOpen: () => {
      document.getElementById("einvSetupNowBtn").onclick = () => {
        closeSheet();
        ctx.navigate("einvoice-setup");
      };
    }
  });
}

export function renderEinvoiceSetupScreen(container, ctx) {
  const biz = ctx.boot?.business || {};
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(einvoiceStorageKey(ctx)) || "{}"); } catch { saved = {}; }

  container.innerHTML = `
    <div style="min-height:100vh;background:linear-gradient(180deg,#ffffff 0%,#fef3c7 18%,#fde047 58%,#eab308 100%);display:flex;flex-direction:column">
      <div style="background:#fff;height:54px;padding:0 14px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #f1f5f9">
        <button type="button" id="einvBackBtn" style="font-size:22px;color:#111827;padding:4px 8px">←</button>
        <button type="button" id="einvHelpBtn" style="display:flex;flex-direction:column;align-items:center;font-size:11px;font-weight:600;color:#111827;line-height:1.1">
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

      <div style="padding:8px 22px 28px;flex:1;display:flex;align-items:flex-start;justify-content:center">
        <form id="einvLoginForm" style="width:100%;max-width:400px;background:#fff;border-radius:18px;padding:22px 18px 20px;box-shadow:0 10px 28px rgba(0,0,0,0.12);text-align:center">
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

          <h2 style="margin:0 0 18px;font-size:20px;font-weight:800;color:#1f2937">E-Invoice System Login</h2>

          <div class="field" style="text-align:left;margin-bottom:14px">
            <input class="input" id="einvGstin" value="${esc(saved.gstin || biz.gstin || "")}" placeholder="GSTIN" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
          </div>

          <div class="field" style="text-align:left;margin-bottom:14px">
            <input class="input" id="einvUser" value="${esc(saved.username || "")}" placeholder="Username" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px" required>
          </div>

          <div class="field" style="text-align:left;margin-bottom:18px;position:relative">
            <input class="input" id="einvPass" type="password" placeholder="Password" style="height:48px;border-radius:8px;border-color:#cbd5e1;font-size:15px;padding-right:44px" required>
            <button type="button" id="einvTogglePassBtn" style="position:absolute;right:12px;top:50%;transform:translateY(-50%);font-size:18px;color:#31398c" aria-label="Show password">👁</button>
          </div>

          <button type="submit" class="btn" style="width:100%;height:48px;border-radius:10px;background:#3b3896;color:#fff;font-size:17px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:12px">
            <span>Login</span><span style="font-size:20px">⇒</span>
          </button>

          <button type="button" id="einvCallHelpBtn" style="margin:16px auto 0;display:inline-flex;align-items:center;gap:8px;font-size:15px;font-weight:600;color:#111827;text-decoration:underline">
            <span>📞</span><span>Call Us for any help</span>
          </button>
        </form>
      </div>
    </div>`;

  document.getElementById("einvBackBtn").onclick = () => ctx.back();
  document.getElementById("einvHelpBtn").onclick = () => ctx.navigate("help-center");
  document.getElementById("einvCallHelpBtn").onclick = () => ctx.navigate("help-center");

  const passInp = document.getElementById("einvPass");
  document.getElementById("einvTogglePassBtn").onclick = () => {
    passInp.type = passInp.type === "password" ? "text" : "password";
  };

  document.getElementById("einvLoginForm").onsubmit = (e) => {
    e.preventDefault();
    const gstin = document.getElementById("einvGstin").value.trim().toUpperCase();
    const username = document.getElementById("einvUser").value.trim();
    const password = passInp.value;
    if (gstin.length < 15) {
      return toast("Enter a valid 15-character GSTIN");
    }
    if (!username || !password) {
      return toast("Enter Username and Password");
    }
    localStorage.setItem(einvoiceStorageKey(ctx), JSON.stringify({
      gstin,
      username,
      linkedAt: new Date().toISOString()
    }));
    toast("E-Invoice account linked with Nest Books");
    ctx.navigate("module-einvoice");
  };
}
