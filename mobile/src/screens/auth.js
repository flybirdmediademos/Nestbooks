import { api, apiState, pingServer } from "../core/api.js";
import { SERVER_PRESETS, APP_VERSION } from "../core/config.js";
import { store } from "../core/storage.js";
import { esc, openSheet, closeSheet, toast } from "../core/utils.js";

export function renderAuthScreen(root, { onLoginSuccess }) {
  let mode = "login";

  async function draw() {
    const savedId = await store.getLastIdentifier();
    root.innerHTML = `
      <div class="app-shell no-nav" style="background:linear-gradient(180deg,#171022 0%,#241938 42%,#f3f4f6 42%)">
        <div style="padding:calc(32px + var(--safe-top)) 18px 24px;color:#fff;text-align:center">
          <div style="width:64px;height:64px;margin:0 auto 12px;border-radius:18px;background:#f5c518;color:#171022;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:24px;box-shadow:0 8px 20px rgba(0,0,0,0.28)">NB</div>
          <h1 style="margin:0;font-size:21px;font-weight:800">Free Invoice by Nest Books</h1>
          <p style="margin:4px 0 0;font-size:13px;color:#f5c518;font-weight:600">GST Invoice Manager</p>
        </div>

        <div style="padding:0 16px 24px">
          <div class="section-card" style="padding:18px;border-radius:20px">
            <div class="flex-between" style="margin-bottom:14px">
              <div style="display:flex;gap:8px">
                <button type="button" class="filter-chip ${mode === "login" ? "active" : ""}" id="tabLoginBtn">Sign In</button>
                <button type="button" class="filter-chip ${mode === "register" ? "active" : ""}" id="tabRegBtn">Create Account</button>
              </div>
              <button type="button" id="serverCfgBtn" class="text-xs fw-700" style="color:#2563eb;padding:6px 8px">⚙ Server</button>
            </div>

            ${mode === "login" ? `
              <form id="loginForm">
                <div class="field">
                  <label>Email or Mobile</label>
                  <input class="input" name="identifier" value="${esc(savedId || "admin@nestbooks.in")}" placeholder="admin@nestbooks.in or mobile" required>
                </div>
                <div class="field">
                  <label>Password</label>
                  <input class="input" name="password" type="password" placeholder="Enter password" required>
                </div>
                <div class="text-xs muted" style="margin-bottom:14px">
                  Connected Server: <strong style="color:#111827">${esc(apiState.serverUrl)}</strong><br>
                  Default owner account: <strong>admin@nestbooks.in</strong> / <strong>NestBooks@2026</strong>
                </div>
                <button type="submit" class="btn btn-primary" style="width:100%" id="loginSubmitBtn">Sign In to Nest Books</button>
              </form>
            ` : `
              <form id="registerForm">
                <div class="field"><label>Full Name</label><input class="input" name="name" placeholder="Your name" required></div>
                <div class="field"><label>Business Name</label><input class="input" name="business_name" placeholder="Your business name" required></div>
                <div class="row-2">
                  <div class="field"><label>Email</label><input class="input" name="email" type="email" placeholder="you@company.in" required></div>
                  <div class="field"><label>Mobile</label><input class="input" name="mobile" type="tel" placeholder="9876543210" required></div>
                </div>
                <div class="field"><label>Password (min 6 chars)</label><input class="input" name="password" type="password" minlength="6" required></div>
                <button type="submit" class="btn btn-primary" style="width:100%" id="regSubmitBtn">Create Nest Books Account</button>
              </form>
            `}
          </div>

          <div style="text-align:center;margin-top:16px" class="text-xs muted">
            Free Invoice by Nest Books v${APP_VERSION} • Real-time sync with Web Dashboard
          </div>
        </div>
      </div>`;

    document.getElementById("tabLoginBtn").onclick = () => { mode = "login"; draw(); };
    document.getElementById("tabRegBtn").onclick = () => { mode = "register"; draw(); };
    document.getElementById("serverCfgBtn").onclick = () => openServerConfigSheet(draw);

    const lf = document.getElementById("loginForm");
    if (lf) {
      lf.onsubmit = async (e) => {
        e.preventDefault();
        const btn = document.getElementById("loginSubmitBtn");
        btn.disabled = true;
        btn.textContent = "Signing in...";
        try {
          const payload = Object.fromEntries(new FormData(lf).entries());
          const res = await api("/api/auth/login", {
            method: "POST",
            body: JSON.stringify(payload),
            skipAuthRedirect: true
          });
          apiState.token = res.token;
          apiState.businessId = String(res.user?.business_id || "");
          await store.setToken(res.token);
          await store.setBusinessId(apiState.businessId);
          await store.setLastIdentifier(payload.identifier);
          toast(`Welcome, ${res.user.name}`);
          await onLoginSuccess();
        } catch (err) {
          toast(err.message);
        } finally {
          btn.disabled = false;
          btn.textContent = "Sign In to Nest Books";
        }
      };
    }

    const rf = document.getElementById("registerForm");
    if (rf) {
      rf.onsubmit = async (e) => {
        e.preventDefault();
        const btn = document.getElementById("regSubmitBtn");
        btn.disabled = true;
        btn.textContent = "Creating account...";
        try {
          const payload = Object.fromEntries(new FormData(rf).entries());
          const res = await api("/api/auth/register", {
            method: "POST",
            body: JSON.stringify(payload),
            skipAuthRedirect: true
          });
          apiState.token = res.token;
          apiState.businessId = String(res.user?.business_id || "");
          await store.setToken(res.token);
          await store.setBusinessId(apiState.businessId);
          await store.setLastIdentifier(payload.email || payload.mobile);
          toast("Account created");
          await onLoginSuccess();
        } catch (err) {
          toast(err.message);
        } finally {
          btn.disabled = false;
          btn.textContent = "Create Nest Books Account";
        }
      };
    }
  }

  draw();
}

export function openServerConfigSheet(onSaved = null) {
  openSheet({
    title: "Backend Server Connection",
    html: `
      <p class="text-sm muted" style="margin:0 0 12px">Point the app to your running Nest Books backend server so all invoices, customers, stock and settings stay synced with the website.</p>
      <div class="field">
        <label>Server Base URL</label>
        <input class="input" id="srvUrlInput" value="${esc(apiState.serverUrl)}" placeholder="https://nstbooks.flybirdmedia.online">
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px">
        ${SERVER_PRESETS.map(p => `<button type="button" class="filter-chip srv-preset" data-url="${esc(p.url)}">${esc(p.label)}</button>`).join("")}
      </div>
      <div id="srvPingStatus" class="text-xs muted" style="margin-bottom:12px"></div>
      <div class="row-2">
        <button type="button" class="btn btn-outline" id="srvTestBtn">Test Connection</button>
        <button type="button" class="btn btn-primary" id="srvSaveBtn">Save & Apply</button>
      </div>`,
    onOpen: () => {
      const input = document.getElementById("srvUrlInput");
      const status = document.getElementById("srvPingStatus");
      document.querySelectorAll(".srv-preset").forEach((b) => {
        b.onclick = () => { input.value = b.dataset.url; };
      });
      document.getElementById("srvTestBtn").onclick = async () => {
        status.textContent = "Testing...";
        try {
          const h = await pingServer(input.value);
          status.innerHTML = `<span style="color:#16a34a;font-weight:700">✓ Connected (Nest Books Server v${esc(h.version || "1.0.0")})</span>`;
        } catch (err) {
          status.innerHTML = `<span style="color:#dc2626;font-weight:700">✕ Failed: ${esc(err.message)}</span>`;
        }
      };
      document.getElementById("srvSaveBtn").onclick = async () => {
        const clean = input.value.trim().replace(/\/+$/, "");
        if (!/^https?:\/\//i.test(clean)) return toast("Enter a valid http:// or https:// URL");
        apiState.serverUrl = clean;
        await store.setServerUrl(clean);
        closeSheet();
        toast("Server URL saved");
        if (onSaved) onSaved();
      };
    }
  });
}
