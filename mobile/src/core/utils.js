import { Browser } from "@capacitor/browser";
import { Share } from "@capacitor/share";
import { Filesystem, Directory, Encoding } from "@capacitor/filesystem";
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";

export const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (m) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[m]));

export const today = () => new Date().toISOString().slice(0, 10);

export function addDays(dateStr, days) {
  const d = new Date(dateStr || today());
  d.setDate(d.getDate() + Number(days || 0));
  return d.toISOString().slice(0, 10);
}

export function rupee(n, symbol = "₹") {
  const val = Number(n || 0);
  const sign = val < 0 ? "-" : "";
  const formatted = new Intl.NumberFormat("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(Math.abs(val));
  return `${sign}${symbol}${formatted}`;
}

export function rupeeCompact(n, symbol = "₹") {
  const val = Number(n || 0);
  if (val === 0) return `${symbol}0`;
  return rupee(val, symbol);
}

export function formatDate(d) {
  if (!d) return "-";
  const m = String(d).match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : String(d);
}

export function statusChipClass(status) {
  const s = String(status || "").toLowerCase();
  if (["paid", "active", "accepted", "completed", "filed", "synced", "generated"].includes(s)) return "chip chip-paid";
  if (["cancelled", "overdue", "rejected", "void"].includes(s)) return "chip chip-cancelled";
  if (["draft"].includes(s)) return "chip chip-draft";
  return "chip chip-unpaid";
}

let toastTimer;
export function toast(msg) {
  const el = document.getElementById("nbToast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

export function skeletonCards(count = 3) {
  return Array.from({ length: count })
    .map(() => `<div class="skeleton" style="height:86px;margin-bottom:10px"></div>`)
    .join("");
}

export function openSheet({ title = "", html = "", center = false, onOpen = null }) {
  closeSheet();
  const backdrop = document.createElement("div");
  backdrop.id = "nbSheetBackdrop";
  backdrop.className = `sheet-backdrop ${center ? "center" : ""}`;
  backdrop.innerHTML = `
    <div class="sheet-panel" role="dialog" aria-modal="true">
      ${center ? "" : '<div class="sheet-handle"></div>'}
      ${title ? `<div class="flex-between" style="margin-bottom:12px"><h2 style="margin:0;font-size:17px">${esc(title)}</h2><button type="button" id="nbSheetCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button></div>` : ""}
      <div id="nbSheetBody">${html}</div>
    </div>`;
  backdrop.addEventListener("click", (e) => {
    if (e.target === backdrop) closeSheet();
  });
  document.body.appendChild(backdrop);
  const cbtn = document.getElementById("nbSheetCloseBtn");
  if (cbtn) cbtn.onclick = closeSheet;
  if (onOpen) onOpen(backdrop);
  return backdrop;
}

export function closeSheet() {
  const el = document.getElementById("nbSheetBackdrop");
  if (el) el.remove();
}

export function confirmDialog({ title, message, confirmLabel = "Confirm", danger = false }) {
  return new Promise((resolve) => {
    openSheet({
      title,
      center: true,
      html: `
        <p style="margin:0 0 16px;color:#374151;line-height:1.5">${esc(message)}</p>
        <div class="row-2">
          <button type="button" class="btn btn-outline" id="nbConfirmCancel">Cancel</button>
          <button type="button" class="btn ${danger ? "btn-danger" : "btn-dark"}" id="nbConfirmOk">${esc(confirmLabel)}</button>
        </div>`,
      onOpen: () => {
        document.getElementById("nbConfirmCancel").onclick = () => { closeSheet(); resolve(false); };
        document.getElementById("nbConfirmOk").onclick = () => { closeSheet(); resolve(true); };
      }
    });
  });
}

export async function openExternalUrl(url) {
  if (!url) return;
  try {
    if (/^(tel:|mailto:|upi:)/i.test(url)) {
      if (window.NestBooksNative?.openExternal) {
        window.NestBooksNative.openExternal(url);
        return;
      }
      window.location.href = url;
      return;
    }
    await Browser.open({ url });
  } catch {
    window.open(url, "_blank");
  }
}

export function printHtmlDocument(html, title = "Nest Books Document") {
  if (window.NestBooksNative?.printHtml) {
    window.NestBooksNative.printHtml(html, title);
    return;
  }
  const win = window.open("", "_blank");
  if (win) {
    win.document.write(html);
    win.document.close();
    setTimeout(() => win.print(), 300);
  } else {
    toast("Print preview opened");
  }
}

export async function shareDocumentHtml({ html, filename = "invoice.html", title = "Invoice", text = "" }) {
  try {
    const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, "_");
    const res = await Filesystem.writeFile({
      path: safeName,
      data: html,
      directory: Directory.Cache,
      encoding: Encoding.UTF8
    });
    await Share.share({
      title,
      text,
      url: res.uri,
      dialogTitle: title
    });
  } catch {
    try {
      await Share.share({ title, text });
    } catch {
      openExternalUrl(`https://wa.me/?text=${encodeURIComponent(text || title)}`);
    }
  }
}

export function shareTextWhatsApp(text, phone = "") {
  const cleanPhone = String(phone || "").replace(/\D/g, "");
  const prefix = cleanPhone.length === 10 ? `91${cleanPhone}` : cleanPhone;
  const url = prefix
    ? `https://wa.me/${prefix}?text=${encodeURIComponent(text)}`
    : `https://wa.me/?text=${encodeURIComponent(text)}`;
  openExternalUrl(url);
}

export function shareEmail({ to = "", subject = "", body = "" }) {
  const url = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  openExternalUrl(url);
}

export async function pickImageAsDataUrl() {
  try {
    const photo = await Camera.getPhoto({
      quality: 75,
      allowEditing: false,
      resultType: CameraResultType.DataUrl,
      source: CameraSource.Prompt
    });
    return { dataBase64: photo.dataUrl, filename: `photo_${Date.now()}.${photo.format || "jpeg"}` };
  } catch {
    return new Promise((resolve) => {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = "image/*";
      input.onchange = () => {
        const f = input.files?.[0];
        if (!f) return resolve(null);
        const reader = new FileReader();
        reader.onload = () => resolve({ dataBase64: reader.result, filename: f.name });
        reader.readAsDataURL(f);
      };
      input.click();
    });
  }
}

export function matchesDateFilter(dateStr, range) {
  if (!range || range === "all") return true;
  if (!dateStr) return false;
  const d = String(dateStr).slice(0, 10);
  const nowStr = today();
  if (range === "today") return d === nowStr;
  if (range === "month") return d.slice(0, 7) === nowStr.slice(0, 7);
  if (range === "30d") return d >= addDays(nowStr, -30);
  return true;
}

export function openSearchPicker({ title = "Select", items = [], labelFn = (x) => x.name || "", subFn = () => "", placeholder = "Type to search...", onSelect }) {
  const existing = document.getElementById("nbPickerBackdrop");
  if (existing) existing.remove();
  const backdrop = document.createElement("div");
  backdrop.id = "nbPickerBackdrop";
  backdrop.className = "sheet-backdrop";
  backdrop.style.zIndex = "10002";
  backdrop.innerHTML = `
    <div class="sheet-panel" role="dialog" aria-modal="true" style="max-height:82vh;display:flex;flex-direction:column">
      <div class="sheet-handle"></div>
      <div class="flex-between" style="margin-bottom:10px">
        <h2 style="margin:0;font-size:17px">${esc(title)}</h2>
        <button type="button" id="nbPickerCloseBtn" style="font-size:20px;padding:4px 8px;color:#64748b">✕</button>
      </div>
      <input class="input" id="nbPickerQuery" placeholder="${esc(placeholder)}" style="margin-bottom:10px" autofocus>
      <div id="nbPickerList" style="overflow-y:auto;max-height:55vh;display:flex;flex-direction:column;gap:6px"></div>
    </div>`;
  document.body.appendChild(backdrop);

  const close = () => backdrop.remove();
  backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(); });
  document.getElementById("nbPickerCloseBtn").onclick = close;

  const listEl = document.getElementById("nbPickerList");
  const qEl = document.getElementById("nbPickerQuery");

  function renderList(q = "") {
    const query = q.trim().toLowerCase();
    const matches = items.filter((item) => {
      if (!query) return true;
      return `${labelFn(item)} ${subFn(item)}`.toLowerCase().includes(query);
    }).slice(0, 60);

    listEl.innerHTML = matches.length
      ? matches.map((item, idx) => `
        <button type="button" class="doc-card nb-pick-item" data-idx="${idx}" style="text-align:left;padding:10px 12px;margin:0;cursor:pointer">
          <div class="fw-700" style="font-size:14px">${esc(labelFn(item))}</div>
          ${subFn(item) ? `<div class="text-xs muted">${esc(subFn(item))}</div>` : ""}
        </button>`).join("")
      : `<div class="muted text-sm" style="padding:18px;text-align:center">No matching records found.</div>`;

    listEl.querySelectorAll(".nb-pick-item").forEach((btn) => {
      btn.onclick = () => {
        const chosen = matches[Number(btn.dataset.idx)];
        close();
        if (chosen && onSelect) onSelect(chosen);
      };
    });
  }

  qEl.oninput = (e) => renderList(e.target.value);
  renderList("");
  setTimeout(() => qEl.focus(), 50);
}
