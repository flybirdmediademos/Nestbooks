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

export function sanitizePdfFilename(prefix = "invoice", number = "", partyName = "") {
  const parts = [prefix, number, partyName]
    .map(v => String(v || "").trim().replace(/[^a-zA-Z0-9]+/g, "_").replace(/^_+|_+$/g, ""))
    .filter(Boolean);
  const base = (parts.join("_") || "invoice").slice(0, 64);
  return `${base}.pdf`;
}

export function buildWhatsAppCaption(partyName = "", bizName = "") {
  const toName = String(partyName || bizName || "Customer").trim();
  const brand = String(bizName || "Nest Books").trim();
  return `Hello ${toName},\n\nHere's the recent document you created with ${brand} - GST Invoice Manager.`;
}

export async function htmlToPdfBase64(html) {
  const [{ jsPDF }, html2canvasMod] = await Promise.all([
    import("jspdf"),
    import("html2canvas")
  ]);
  const html2canvas = html2canvasMod.default || html2canvasMod;

  const iframe = document.createElement("iframe");
  iframe.style.cssText = "position:fixed;left:-10000px;top:0;width:794px;height:1123px;border:0;opacity:0;pointer-events:none;background:#ffffff;";
  document.body.appendChild(iframe);

  try {
    await new Promise((resolve) => {
      let done = false;
      const finish = () => { if (!done) { done = true; resolve(); } };
      iframe.onload = finish;
      const doc = iframe.contentDocument;
      if (doc) {
        doc.open();
        doc.write(html);
        doc.close();
      }
      setTimeout(finish, 180);
    });

    const idoc = iframe.contentDocument;
    const imgs = Array.from(idoc?.images || []);
    if (imgs.length) {
      await Promise.race([
        Promise.all(imgs.map(img => (
          img.complete
            ? Promise.resolve()
            : new Promise(res => { img.onload = res; img.onerror = res; })
        ))),
        new Promise(res => setTimeout(res, 1500))
      ]);
    }
    await new Promise(res => setTimeout(res, 60));

    const target = idoc?.querySelector(".sheet") || idoc?.body;
    const fullH = Math.max(target?.scrollHeight || 1123, idoc?.body?.scrollHeight || 1123);
    iframe.style.height = `${fullH + 40}px`;

    const canvas = await html2canvas(target, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: "#ffffff",
      windowWidth: 794,
      windowHeight: fullH + 40
    });

    const pdf = new jsPDF({ orientation: "portrait", unit: "pt", format: "a4" });
    const pageW = pdf.internal.pageSize.getWidth();
    const pageH = pdf.internal.pageSize.getHeight();
    const margin = 16;
    const drawW = pageW - margin * 2;
    const drawH = pageH - margin * 2;
    const pagePxH = Math.floor((canvas.width * drawH) / drawW);

    let y = 0;
    let pageIdx = 0;
    while (y < canvas.height) {
      const sliceH = Math.min(pagePxH, canvas.height - y);
      const sliceCanvas = document.createElement("canvas");
      sliceCanvas.width = canvas.width;
      sliceCanvas.height = sliceH;
      const sctx = sliceCanvas.getContext("2d");
      sctx.fillStyle = "#ffffff";
      sctx.fillRect(0, 0, sliceCanvas.width, sliceCanvas.height);
      sctx.drawImage(canvas, 0, y, canvas.width, sliceH, 0, 0, canvas.width, sliceH);

      if (pageIdx > 0) pdf.addPage();
      const renderedH = (sliceH * drawW) / canvas.width;
      pdf.addImage(sliceCanvas.toDataURL("image/jpeg", 0.94), "JPEG", margin, margin, drawW, renderedH, undefined, "FAST");
      y += sliceH;
      pageIdx += 1;
    }

    const dataUri = pdf.output("datauristring");
    return String(dataUri || "").split(",")[1] || "";
  } finally {
    iframe.remove();
  }
}

export async function shareDocumentPdf({
  html,
  filename = "invoice.pdf",
  title = "Invoice PDF",
  text = "",
  phone = "",
  preferWhatsApp = false
}) {
  try {
    toast("Generating PDF...");
    const safeName = filename.replace(/[^a-zA-Z0-9._-]/g, "_").replace(/(\.pdf)?$/i, ".pdf");
    const base64 = await htmlToPdfBase64(html);
    if (!base64) throw new Error("Empty PDF output");

    if (window.NestBooksNative?.sharePdfBase64) {
      window.NestBooksNative.sharePdfBase64(base64, safeName, text || "", phone || "", Boolean(preferWhatsApp));
      return;
    }

    try {
      const res = await Filesystem.writeFile({
        path: safeName,
        data: base64,
        directory: Directory.Cache
      });
      await Share.share({
        title,
        text,
        url: res.uri,
        dialogTitle: preferWhatsApp ? "Send PDF via WhatsApp" : title
      });
      return;
    } catch {
      const bin = atob(base64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) bytes[i] = bin.charCodeAt(i);
      const blob = new Blob([bytes], { type: "application/pdf" });
      const blobUrl = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = blobUrl;
      a.download = safeName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
      if (preferWhatsApp) {
        shareTextWhatsApp(text || title, phone);
      } else {
        toast(`Saved ${safeName}`);
      }
    }
  } catch (err) {
    toast(err?.message || "Could not create PDF, sharing text instead");
    if (preferWhatsApp) shareTextWhatsApp(text || title, phone);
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
