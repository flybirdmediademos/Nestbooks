import { api } from "../core/api.js";
import { INDIAN_STATES, GST_RATES, UNITS } from "../core/config.js";
import { esc, rupee, formatDate, today, statusChipClass, skeletonCards, openSheet, closeSheet, confirmDialog, printHtmlDocument, shareDocumentPdf, sanitizePdfFilename, buildWhatsAppCaption, pickImageAsDataUrl, toast } from "../core/utils.js";
import { buildDocumentHtml } from "./invoicePrint.js";
import { openQuickCustomerSheet, openQuickProductSheet } from "./invoiceForm.js";

const DEFAULT_INV_SETTINGS = {
  stock_tax: "exclusive",
  stock_calc: "purchase",
  price_mode: "last",
  track_from: "invoice",
  wholesale_price: true,
  scan_barcode: false,
  secondary_units: false,
  item_description: true,
  mrp: true,
  cess: true,
  show_category: true,
  module_type: "latest"
};

function getInventorySettings() {
  try {
    return { ...DEFAULT_INV_SETTINGS, ...JSON.parse(localStorage.getItem("nb_inventory_settings") || "{}") };
  } catch {
    return { ...DEFAULT_INV_SETTINGS };
  }
}

function openInventorySettingsOverlay(onSaved) {
  let cfg = getInventorySettings();
  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";

  function radioRow(name, val, label, desc = "") {
    const checked = cfg[name] === val;
    return `
      <label style="display:flex;align-items:flex-start;gap:12px;padding:8px 0;cursor:pointer">
        <input type="radio" name="is_${name}" value="${val}" ${checked ? "checked" : ""} style="width:18px;height:18px;margin-top:2px;accent-color:#111827;flex-shrink:0">
        <div>
          <div style="font-size:14.5px;color:#334155;font-weight:500">${label}</div>
          ${desc ? `<div style="font-size:12.5px;color:#64748b;margin-top:4px;line-height:1.4">${desc}</div>` : ""}
        </div>
      </label>`;
  }

  function switchRow(key, title, desc) {
    return `
      <div style="padding:12px 0;border-bottom:1px solid #f1f5f9">
        <div class="flex-between" style="gap:12px">
          <div style="font-size:15px;font-weight:500;color:#1e293b">${title}</div>
          <label class="switch"><input type="checkbox" class="inv-set-chk" data-key="${key}" ${cfg[key] ? "checked" : ""}><span class="slider"></span></label>
        </div>
        <div style="font-size:12.5px;color:#64748b;margin-top:6px;line-height:1.4">${desc}</div>
      </div>`;
  }

  ov.innerHTML = `
    <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="invSetBackBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:19px;font-weight:600">Inventory Settings</h2>
      </div>
      <button type="button" id="invSetTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827">Save</button>
    </div>
    <div class="ref-overlay-body" style="padding:68px 16px 86px;background:#fff">
      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Stock Value</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px;line-height:1.4">The stock value that you see for each product, Do you want to see it inclusive of taxes or exclusive of taxes?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${radioRow("stock_tax", "exclusive", "GST Exclusive")}
          ${radioRow("stock_tax", "inclusive", "GST Inclusive")}
        </div>
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Calculation of Stock Value</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px;line-height:1.4">Do you want the Calculation of Stock value based on Purchase price or Sale Price?</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
          ${radioRow("stock_calc", "purchase", "On Purchase Price")}
          ${radioRow("stock_calc", "sale", "On Sale Price")}
        </div>
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Sale/Purchase Price Settings</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px">Set the configuration that works for your business use-case.</div>
        ${radioRow("price_mode", "last", "Pickup price from last sale/purchase", "In this case it will directly pickup the price from the last sale or purchase transaction.")}
        ${radioRow("price_mode", "fixed", "Show the Rate I entered in Product details (Fixed Price)", "This is suited if you want to have a fixed price for majority of your customers and if prices of your products doesn't gets changes for months.")}
        ${radioRow("price_mode", "party", "Maintain Party wise Price", "In this case when you're making a Invoice or Purchase entry, It will show you the price as per the last transaction with that particular party.")}
      </div>

      <div style="padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
        <div style="font-size:16px;font-weight:600;color:#1e293b;margin-bottom:6px">Sales Inventory Settings</div>
        <div style="font-size:12.5px;color:#64748b;margin-bottom:8px">How do you want to track the Inventory?</div>
        ${radioRow("track_from", "invoice", "Track From Invoice", "Reduce stock from Inventory when I'm making a Invoice.")}
        ${radioRow("track_from", "challan", "Track From Delivery Challan", "Reduce stock from Inventory when I'm making a delivery challan.")}
      </div>

      <div style="background:#e2e8f0;margin:0 -16px 8px;padding:10px 16px;font-size:16px;font-weight:600;color:#1e293b">Additional Fields</div>
      ${switchRow("wholesale_price", "Wholesale Price", "Enable this if you want to provide a wholesale price for bulk quantities.")}
      ${switchRow("scan_barcode", "Scan Barcode", "If you want to do the billing via barcode scanning, Enable this option.")}
      ${switchRow("secondary_units", "Secondary Units", "Do you deal with multiple units for the same product in your business?")}
      ${switchRow("item_description", "Item Description", "Do you want to show a small description in the document PDF? If yes, Enable this option.")}
      ${switchRow("mrp", "MRP", "Enable this if you wish to show MRP and Selling price separately to the customers. This is best suited for ready made goods or services.")}
      ${switchRow("cess", "CESS", "Do you charge CESS from your customers? If yes, Enable this option.")}
      ${switchRow("show_category", "Show Category", "By using this feature you can categorize product.")}

      <div style="background:#e2e8f0;margin:12px -16px 12px;padding:10px 16px;font-size:16px;font-weight:600;color:#1e293b">Additional Settings</div>
      <div style="font-size:14.5px;font-weight:500;color:#1e293b;margin-bottom:8px">Select Inventory module type</div>
      ${radioRow("module_type", "old", "Use old Inventory module")}
      ${radioRow("module_type", "latest", "Use Latest Inventory module")}
    </div>
    <div class="ref-sticky-footer">
      <button type="button" class="btn btn-primary" id="invSetFootSaveBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Save</button>
    </div>`;

  document.body.appendChild(ov);
  ov.querySelector("#invSetBackBtn").onclick = () => ov.remove();

  const saveCfg = () => {
    ["stock_tax", "stock_calc", "price_mode", "track_from", "module_type"].forEach(k => {
      const checked = ov.querySelector(`input[name="is_${k}"]:checked`);
      if (checked) cfg[k] = checked.value;
    });
    ov.querySelectorAll(".inv-set-chk").forEach(chk => { cfg[chk.dataset.key] = chk.checked; });
    localStorage.setItem("nb_inventory_settings", JSON.stringify(cfg));
    toast("Inventory Settings saved");
    ov.remove();
    if (onSaved) onSaved();
  };
  ov.querySelector("#invSetTopSaveBtn").onclick = saveCfg;
  ov.querySelector("#invSetFootSaveBtn").onclick = saveCfg;
}

function openInventoryProductOverlay(ctx, existing, onSaved) {
  let tab = "basic";
  let pType = existing?.hsn_sac && String(existing.hsn_sac).startsWith("99") ? "Service" : "Product";
  const state = {
    name: existing?.name || "",
    description: existing?.description || "",
    hsn_sac: existing?.hsn_sac || "",
    sale_price: existing?.sale_price ?? "",
    primary_unit: existing?.primary_unit || "PCS",
    discount_rate: existing?.discount_rate ?? 0,
    discount_type: "Percent",
    tax_inclusive: false,
    gst_rate: existing?.gst_rate ?? 18,
    cess_rate: existing?.cess_rate ?? 0,
    purchase_price: existing?.purchase_price ?? 0,
    purchase_tax_mode: "Exclusive GST",
    wholesale_price: existing?.wholesale_price ?? 0,
    min_wholesale_qty: existing?.min_wholesale_qty ?? 0,
    maintain_stock: Number(existing?.current_stock || 0) > 0,
    opening_stock: existing?.current_stock ?? 0,
    category: existing?.category || "",
    secondary_unit: false,
    image_url: existing?.image_url || ""
  };

  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";

  function calcSummary() {
    const sp = Number(state.sale_price || 0);
    const disc = Number(state.discount_rate || 0);
    const discAmt = state.discount_type === "Percent" ? (sp * disc / 100) : disc;
    const afterDisc = Math.max(0, sp - discAmt);
    const gstPct = Number(state.gst_rate || 0);
    const cessPct = Number(state.cess_rate || 0);
    const taxable = state.tax_inclusive && gstPct > 0 ? afterDisc / (1 + gstPct / 100) : afterDisc;
    const total = taxable * (1 + (gstPct + cessPct) / 100);
    return { sp, taxable, total };
  }

  function draw() {
    const sum = calcSummary();
    ov.innerHTML = `
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="ipBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:19px;font-weight:600">${existing ? "Edit Product" : "Add Product"}</h2>
        </div>
        <button type="button" id="ipTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827">Save</button>
      </div>

      <div style="padding-top:56px;padding-bottom:76px;flex:1;overflow:auto;background:#fff">
        <div style="display:flex;align-items:center;justify-content:center;gap:32px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
          ${["Product", "Service"].map(t => `
            <label style="display:inline-flex;align-items:center;gap:10px;font-size:15px;font-weight:500;cursor:pointer">
              <input type="radio" name="ipKind" value="${t}" ${pType === t ? "checked" : ""} style="width:18px;height:18px;accent-color:#31398c">
              <span>${t}</span>
            </label>`).join("")}
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
          <button type="button" class="ip-tab-btn" data-tab="basic" style="padding:12px;font-size:14px;font-weight:${tab === "basic" ? "700" : "500"};background:${tab === "basic" ? "#fef9e7" : "#f8fafc"};border-bottom:${tab === "basic" ? "2.5px solid #eab308" : "none"};color:${tab === "basic" ? "#111827" : "#64748b"}">Basic Details</button>
          <button type="button" class="ip-tab-btn" data-tab="optional" style="padding:12px;font-size:14px;font-weight:${tab === "optional" ? "700" : "500"};background:${tab === "optional" ? "#fef9e7" : "#f8fafc"};border-bottom:${tab === "optional" ? "2.5px solid #eab308" : "none"};color:${tab === "optional" ? "#111827" : "#64748b"}">Optional Details</button>
        </div>

        ${tab === "basic" ? `
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Name</div>
            <input id="ipName" value="${esc(state.name)}" placeholder="Enter product / service name" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Description</div>
            <input id="ipDesc" value="${esc(state.description)}" placeholder="Optional description" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px;display:flex;align-items:center;justify-content:space-between">
            <div style="flex:1">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">${pType === "Service" ? "SAC" : "HSN"}</div>
              <input id="ipHsn" value="${esc(state.hsn_sac)}" placeholder="${pType === "Service" ? "SAC code" : "HSN code"}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <span style="font-size:18px;color:#94a3b8">🔍</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Sale Price</div>
              <input id="ipSale" type="number" step="0.01" value="${esc(state.sale_price)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Unit</div>
              <select id="ipUnit" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0;background:transparent">
                ${UNITS.map(u => `<option ${u === state.primary_unit ? "selected" : ""}>${u}</option>`).join("")}
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total</span><span>${rupee(sum.sp)}</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Discount</div>
              <input id="ipDisc" type="number" step="0.01" value="${esc(state.discount_rate)}" placeholder="0.0" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipDiscType" style="width:100%;border:0;outline:none;font-size:15px;padding:14px 0 4px;background:transparent">
                <option value="Percent" ${state.discount_type === "Percent" ? "selected" : ""}>Percent</option>
                <option value="Amount" ${state.discount_type === "Amount" ? "selected" : ""}>Amount</option>
              </select>
            </div>
          </div>

          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:center;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Taxable amount</span><span>${rupee(sum.taxable)}</span>
          </div>

          <div style="display:flex;align-items:center;justify-content:center;gap:16px;padding:14px 16px;border-bottom:1px solid #e2e8f0">
            <span style="font-size:14px;color:${state.tax_inclusive ? "#31398c" : "#64748b"};font-weight:${state.tax_inclusive ? "700" : "400"}">Tax Inclusive</span>
            <label class="switch"><input type="checkbox" id="ipTaxInc" ${!state.tax_inclusive ? "checked" : ""}><span class="slider"></span></label>
            <span style="font-size:14px;color:${!state.tax_inclusive ? "#31398c" : "#64748b"};font-weight:${!state.tax_inclusive ? "700" : "400"}">Tax Exclusive</span>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;padding:12px 16px;align-items:center">
            <div style="font-size:14.5px;font-weight:600;color:#111827">GST (%)</div>
            <select id="ipGst" style="width:100%;border:0;outline:none;font-size:14.5px;background:transparent">
              ${GST_RATES.map(r => `<option value="${r}" ${Number(state.gst_rate) === r ? "selected" : ""}>${r === 0 ? "Not Applicable / 0%" : `${r}%`}</option>`).join("")}
            </select>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569">CESS (%)</div>
              <input id="ipCess" type="number" step="0.01" value="${esc(state.cess_rate)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:16px;font-size:14px;color:#334155">Percent Wise</div>
          </div>
          <div style="background:#cbd5e1;padding:10px 16px;display:flex;justify-content:flex-end;gap:24px;font-size:14px;font-weight:700;color:#1e293b">
            <span>Total Amount</span><span>${rupee(sum.total)}</span>
          </div>
        ` : `
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Purchase Price</div>
              <input id="ipPurch" type="number" step="0.01" value="${esc(state.purchase_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <select id="ipPurchMode" style="width:100%;border:0;outline:none;font-size:14.5px;padding:14px 0 4px;background:transparent">
                <option ${state.purchase_tax_mode === "Exclusive GST" ? "selected" : ""}>Exclusive GST</option>
                <option ${state.purchase_tax_mode === "Inclusive GST" ? "selected" : ""}>Inclusive GST</option>
              </select>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0">
            <div style="padding:10px 16px;border-right:1px solid #e2e8f0">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Wholesale Price</div>
              <input id="ipWhole" type="number" step="0.01" value="${esc(state.wholesale_price)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
            <div style="padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Min. Wholesale Qty.</div>
              <input id="ipMinWhole" type="number" step="0.01" value="${esc(state.min_wholesale_qty)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Maintain Stock</strong>
            <label class="switch"><input type="checkbox" id="ipMaintStk" ${state.maintain_stock ? "checked" : ""}><span class="slider"></span></label>
          </div>
          ${state.maintain_stock ? `
            <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
              <div style="font-size:13px;color:#475569;margin-bottom:4px">Opening / Current Stock</div>
              <input id="ipOpenStk" type="number" step="0.01" value="${esc(state.opening_stock)}" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
            </div>
          ` : ""}
          <div style="border-bottom:1px solid #e2e8f0;padding:10px 16px">
            <div style="font-size:13px;color:#475569;margin-bottom:4px">Item Category</div>
            <input id="ipCat" value="${esc(state.category)}" placeholder="e.g. Electronics, General" style="width:100%;border:0;outline:none;font-size:15px;padding:4px 0">
          </div>
          <div style="background:#cbd5e1;padding:12px 16px;display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:15px;color:#111827">Use Secondary Unit?</strong>
            <label class="switch"><input type="checkbox" id="ipSecUnit" ${state.secondary_unit ? "checked" : ""}><span class="slider"></span></label>
          </div>
          <div style="padding:16px">
            <div style="font-size:15px;color:#475569;margin-bottom:12px">Product Photo</div>
            <button type="button" id="ipPhotoBtn" style="width:96px;height:96px;border-radius:14px;border:1px solid #cbd5e1;background:#f3f4f6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font-size:12px;color:#475569;overflow:hidden">
              ${state.image_url ? `<img src="${esc(state.image_url)}" alt="Product" style="width:100%;height:100%;object-fit:cover">` : `<span style="font-size:22px">🖼</span><span>Add Photo</span>`}
            </button>
          </div>
        `}
      </div>

      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="ipFootSaveBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Save</button>
      </div>`;

    ov.querySelector("#ipBackBtn").onclick = () => ov.remove();
    ov.querySelectorAll('input[name="ipKind"]').forEach(r => { r.onchange = () => { if (r.checked) { pType = r.value; draw(); } }; });
    ov.querySelectorAll(".ip-tab-btn").forEach(b => { b.onclick = () => { tab = b.dataset.tab; draw(); }; });

    if (tab === "basic") {
      ov.querySelector("#ipName").oninput = (e) => { state.name = e.target.value; };
      ov.querySelector("#ipDesc").oninput = (e) => { state.description = e.target.value; };
      ov.querySelector("#ipHsn").oninput = (e) => { state.hsn_sac = e.target.value; };
      ov.querySelector("#ipSale").oninput = (e) => { state.sale_price = e.target.value; };
      ov.querySelector("#ipSale").onblur = () => draw();
      ov.querySelector("#ipUnit").onchange = (e) => { state.primary_unit = e.target.value; };
      ov.querySelector("#ipDisc").oninput = (e) => { state.discount_rate = e.target.value; };
      ov.querySelector("#ipDisc").onblur = () => draw();
      ov.querySelector("#ipDiscType").onchange = (e) => { state.discount_type = e.target.value; draw(); };
      ov.querySelector("#ipTaxInc").onchange = (e) => { state.tax_inclusive = !e.target.checked; draw(); };
      ov.querySelector("#ipGst").onchange = (e) => { state.gst_rate = e.target.value; draw(); };
      ov.querySelector("#ipCess").oninput = (e) => { state.cess_rate = e.target.value; };
      ov.querySelector("#ipCess").onblur = () => draw();
    } else {
      ov.querySelector("#ipPurch").oninput = (e) => { state.purchase_price = e.target.value; };
      ov.querySelector("#ipPurchMode").onchange = (e) => { state.purchase_tax_mode = e.target.value; };
      ov.querySelector("#ipWhole").oninput = (e) => { state.wholesale_price = e.target.value; };
      ov.querySelector("#ipMinWhole").oninput = (e) => { state.min_wholesale_qty = e.target.value; };
      ov.querySelector("#ipMaintStk").onchange = (e) => { state.maintain_stock = e.target.checked; draw(); };
      const os = ov.querySelector("#ipOpenStk");
      if (os) os.oninput = (e) => { state.opening_stock = e.target.value; };
      ov.querySelector("#ipCat").oninput = (e) => { state.category = e.target.value; };
      ov.querySelector("#ipSecUnit").onchange = (e) => { state.secondary_unit = e.target.checked; };
      ov.querySelector("#ipPhotoBtn").onclick = async () => {
        const pic = await pickImageAsDataUrl();
        if (!pic) return;
        const up = await api("/api/uploads", { method: "POST", body: JSON.stringify({ dataBase64: pic.dataBase64, folder: "products", filename: pic.filename }) });
        state.image_url = up.url;
        toast("Product photo uploaded");
        draw();
      };
    }

    const doSave = async () => {
      if (!String(state.name || "").trim()) return toast("Enter Item Name");
      const payload = {
        name: state.name.trim(),
        description: state.description,
        hsn_sac: state.hsn_sac,
        sale_price: Number(state.sale_price || 0),
        purchase_price: Number(state.purchase_price || 0),
        primary_unit: state.primary_unit || "PCS",
        gst_rate: Number(state.gst_rate || 0),
        opening_stock: state.maintain_stock ? Number(state.opening_stock || 0) : 0,
        category: state.category || ""
      };
      if (existing) {
        await api(`/api/products/${existing.id}`, { method: "PUT", body: JSON.stringify(payload) });
        toast("Product updated");
      } else {
        await api("/api/products", { method: "POST", body: JSON.stringify(payload) });
        toast("Product added");
      }
      await ctx.reloadBoot();
      ov.remove();
      if (onSaved) onSaved();
    };
    ov.querySelector("#ipTopSaveBtn").onclick = doSave;
    ov.querySelector("#ipFootSaveBtn").onclick = doSave;
  }

  document.body.appendChild(ov);
  draw();
}

export async function renderInventoryScreen(container, ctx) {
  let q = "";
  let viewTab = "all"; // "all" | "category"
  let sortBy = "az"; // "az" | "za" | "qty_asc" | "qty_desc"
  let stockFilter = "all"; // "all" | "in" | "out"

  async function load() {
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("invtBackBtn").onclick = () => ctx.back();
    const products = await api("/api/products").catch(() => ctx.boot?.products || []);
    draw(Array.isArray(products) ? products : []);
  }

  function openSortFilterSheet(products) {
    let draftSort = sortBy;
    let draftStock = stockFilter;
    openSheet({
      title: "",
      html: `
        <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px">
          <strong style="font-size:18px;color:#1e293b">Sort &amp; Filters</strong>
          <button type="button" id="isfClearBtn" style="font-size:14px;color:#dc2626;font-weight:500">Clear all</button>
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:8px">Sort Items by</div>
        <div style="display:flex;flex-direction:column;gap:8px;padding-bottom:14px;border-bottom:1px solid #e2e8f0;margin-bottom:14px">
          ${[
            ["az", "Item name - A to Z"],
            ["za", "Item name - Z to A"],
            ["qty_asc", "Quantity - Low to High"],
            ["qty_desc", "Quantity - High to Low"]
          ].map(([id, lbl]) => `
            <label style="display:flex;align-items:center;gap:12px;font-size:15px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfSort" value="${id}" ${draftSort === id ? "checked" : ""} style="width:18px;height:18px;accent-color:#111827">
              <span>${lbl}</span>
            </label>`).join("")}
        </div>
        <div style="font-size:14px;font-weight:600;color:#475569;margin-bottom:10px">Filter Items by</div>
        <div style="display:flex;align-items:center;gap:18px;margin-bottom:18px">
          ${[
            ["all", "All"],
            ["in", "In Stock"],
            ["out", "Out of Stock"]
          ].map(([id, lbl]) => `
            <label style="display:inline-flex;align-items:center;gap:8px;font-size:14.5px;color:#1e293b;cursor:pointer">
              <input type="radio" name="isfStock" value="${id}" ${draftStock === id ? "checked" : ""} style="width:18px;height:18px;accent-color:#111827">
              <span>${lbl}</span>
            </label>`).join("")}
        </div>
        <button type="button" class="btn btn-primary" id="isfApplyBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Apply</button>`,
      onOpen: () => {
        document.querySelectorAll('input[name="isfSort"]').forEach(r => { r.onchange = () => { if (r.checked) draftSort = r.value; }; });
        document.querySelectorAll('input[name="isfStock"]').forEach(r => { r.onchange = () => { if (r.checked) draftStock = r.value; }; });
        document.getElementById("isfClearBtn").onclick = () => {
          sortBy = "az";
          stockFilter = "all";
          closeSheet();
          draw(products);
        };
        document.getElementById("isfApplyBtn").onclick = () => {
          sortBy = draftSort;
          stockFilter = draftStock;
          closeSheet();
          draw(products);
        };
      }
    });
  }

  function calcStockVal(p, cfg) {
    const qty = Math.max(0, Number(p.current_stock || 0));
    const base = cfg.stock_calc === "sale" ? Number(p.sale_price || 0) : Number(p.purchase_price || 0);
    const mult = cfg.stock_tax === "inclusive" ? (1 + Number(p.gst_rate || 0) / 100) : 1;
    return qty * base * mult;
  }

  function renderProductRow(p, cfg) {
    const qty = Number(p.current_stock || 0);
    const sv = calcStockVal(p, cfg);
    return `
      <div style="padding:14px 4px;border-bottom:1px solid #e2e8f0">
        <div class="flex-between" style="margin-bottom:10px">
          <div style="font-size:16px;font-weight:500;color:#1e293b">${esc(p.name)}</div>
          <button type="button" class="invt-more-btn" data-id="${p.id}" style="background:#f1f5f9;border-radius:8px;padding:4px 10px;font-size:16px;color:#334155">•••</button>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px 16px">
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Qty</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${qty.toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Stock Value</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${sv === 0 ? "0" : sv.toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Purchase Price</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${Number(p.purchase_price || 0).toFixed(1)}</div>
          </div>
          <div>
            <div style="font-size:12.5px;color:#64748b">Sales Price</div>
            <div style="font-size:15px;color:#111827;margin-top:2px">${Number(p.sale_price || 0).toFixed(1)}</div>
          </div>
        </div>
      </div>`;
  }

  function draw(products) {
    const cfg = getInventorySettings();
    let list = products.filter(p => {
      const qty = Number(p.current_stock || 0);
      if (stockFilter === "in" && qty <= 0) return false;
      if (stockFilter === "out" && qty > 0) return false;
      if (q && !String((p.name || "") + (p.sku || "") + (p.hsn_sac || "") + (p.category || "")).toLowerCase().includes(q.toLowerCase())) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      if (sortBy === "za") return String(b.name || "").localeCompare(String(a.name || ""));
      if (sortBy === "qty_asc") return Number(a.current_stock || 0) - Number(b.current_stock || 0);
      if (sortBy === "qty_desc") return Number(b.current_stock || 0) - Number(a.current_stock || 0);
      return String(a.name || "").localeCompare(String(b.name || ""));
    });

    let itemsHtml = "";
    if (!list.length) {
      itemsHtml = `<div class="section-card muted" style="text-align:center;margin-top:16px">No products found. Tap <strong>+</strong> to add an item.</div>`;
    } else if (viewTab === "category") {
      const groups = {};
      list.forEach(p => {
        const cat = (p.category || "").trim() || "Uncategorized";
        if (!groups[cat]) groups[cat] = [];
        groups[cat].push(p);
      });
      itemsHtml = Object.entries(groups).map(([cat, rows]) => `
        <div style="margin-top:12px">
          <div style="background:#f1f5f9;padding:8px 12px;border-radius:8px;font-size:13px;font-weight:700;color:#334155;display:flex;justify-content:space-between">
            <span>${esc(cat)}</span><span>${rows.length}</span>
          </div>
          ${rows.map(p => renderProductRow(p, cfg)).join("")}
        </div>`).join("");
    } else {
      itemsHtml = list.map(p => renderProductRow(p, cfg)).join("");
    }

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="invtBackBtn">←</button><h1>Inventory</h1></div>
        <button type="button" id="invtGearBtn" style="font-size:20px;color:#111827;padding:4px 6px" aria-label="Inventory Settings">⚙</button>
      </div>
      <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px);padding-bottom:96px">
        <div class="ref-search-row">
          <div class="ref-search-box" style="width:100%;height:44px;border-radius:22px">
            <span>🔍</span>
            <input id="invtSearch" value="${esc(q)}" placeholder="Search">
          </div>
          <button type="button" class="ref-filter-icon-btn" id="invtFilterBtn" title="Sort & Filters" style="font-size:20px;color:#334155">⏷</button>
        </div>

        <div style="display:flex;justify-content:center;margin:12px 0 6px">
          <div style="display:inline-grid;grid-template-columns:1fr 1fr;border:1px solid #334155;border-radius:4px;overflow:hidden">
            <button type="button" class="invt-seg-btn" data-vtab="all" style="padding:7px 20px;font-size:13px;font-weight:500;background:${viewTab === "all" ? "#262626" : "#fff"};color:${viewTab === "all" ? "#fff" : "#334155"}">All Items</button>
            <button type="button" class="invt-seg-btn" data-vtab="category" style="padding:7px 20px;font-size:13px;font-weight:500;background:${viewTab === "category" ? "#262626" : "#fff"};color:${viewTab === "category" ? "#fff" : "#334155"}">Category Wise</button>
          </div>
        </div>

        ${itemsHtml}
      </div>
      <button type="button" id="invtFabBtn" style="position:fixed;right:20px;bottom:76px;width:54px;height:54px;border-radius:50%;background:#f5d04c;color:#111827;font-size:28px;font-weight:500;box-shadow:0 6px 18px rgba(0,0,0,0.2);display:flex;align-items:center;justify-content:center;z-index:20" aria-label="Add Product">+</button>`;

    document.getElementById("invtBackBtn").onclick = () => ctx.back();
    document.getElementById("invtGearBtn").onclick = () => openInventorySettingsOverlay(() => draw(products));
    document.getElementById("invtFilterBtn").onclick = () => openSortFilterSheet(products);
    document.getElementById("invtSearch").oninput = (e) => { q = e.target.value; draw(products); };
    container.querySelectorAll(".invt-seg-btn").forEach(b => { b.onclick = () => { viewTab = b.dataset.vtab; draw(products); }; });
    document.getElementById("invtFabBtn").onclick = () => openInventoryProductOverlay(ctx, null, load);

    container.querySelectorAll(".invt-more-btn").forEach(btn => {
      btn.onclick = () => {
        const prod = products.find(x => String(x.id) === btn.dataset.id);
        if (!prod) return;
        openSheet({
          title: prod.name,
          html: `
            <div style="display:flex;flex-direction:column;gap:8px">
              <button type="button" class="btn btn-outline" id="pmEditBtn">Edit Product</button>
              <button type="button" class="btn btn-outline" id="pmAdjBtn">Adjust Stock</button>
              <button type="button" class="btn btn-danger" id="pmDelBtn">Delete Product</button>
            </div>`,
          onOpen: () => {
            document.getElementById("pmEditBtn").onclick = () => {
              closeSheet();
              openInventoryProductOverlay(ctx, prod, load);
            };
            document.getElementById("pmAdjBtn").onclick = () => {
              closeSheet();
              openSheet({
                title: `Adjust Stock — ${prod.name}`,
                html: `<form id="adjForm">
                  <div class="field"><label>Quantity (+ Add / - Reduce)</label><input class="input" type="number" step="0.01" name="qty" required placeholder="e.g. 10 or -2"></div>
                  <div class="field"><label>Reason</label><input class="input" name="reason" value="Manual Stock Adjustment"></div>
                  <button type="submit" class="btn btn-primary" style="width:100%">Apply Adjustment</button>
                </form>`,
                onOpen: () => {
                  document.getElementById("adjForm").onsubmit = async (e) => {
                    e.preventDefault();
                    const f = Object.fromEntries(new FormData(e.target).entries());
                    await api("/api/inventory/adjust", { method: "POST", body: JSON.stringify({ product_id: Number(prod.id), quantity_change: Number(f.qty), notes: f.reason }) });
                    closeSheet();
                    toast("Stock updated");
                    await ctx.reloadBoot();
                    load();
                  };
                }
              });
            };
            document.getElementById("pmDelBtn").onclick = async () => {
              const ok = await confirmDialog({ title: "Delete Product", message: `Delete ${prod.name}?`, confirmLabel: "Delete", danger: true });
              if (!ok) return;
              await api(`/api/products/${prod.id}`, { method: "DELETE" });
              closeSheet();
              toast("Product deleted");
              await ctx.reloadBoot();
              load();
            };
          }
        });
      };
    });
  }
  load();
}

function loadLedgerAccounts(biz) {
  let accs = [];
  try { accs = JSON.parse(localStorage.getItem("nb_ledger_accounts") || "[]"); } catch { accs = []; }
  if (!Array.isArray(accs) || !accs.length) {
    accs = [{ id: "cash_default", name: "Cash", type: "CASH", group: "cash_bank", balance: 0 }];
    try {
      const banks = JSON.parse(localStorage.getItem("nb_bank_accounts") || "[]");
      banks.forEach((b, i) => {
        accs.push({
          id: `bank_${i}_${b.account_no || i}`,
          name: b.bank_name || "Bank Account",
          type: b.account_no ? `A/C ••••${String(b.account_no).slice(-4)}` : "BANK",
          group: "cash_bank",
          balance: 0
        });
      });
    } catch {}
    if (biz?.bank_details && accs.length === 1) {
      accs.push({ id: "bank_biz", name: String(biz.bank_details).split("\n")[0].slice(0, 28) || "Bank Account", type: "BANK", group: "cash_bank", balance: 0 });
    }
    localStorage.setItem("nb_ledger_accounts", JSON.stringify(accs));
  }
  return accs;
}

function saveLedgerAccounts(accs) {
  localStorage.setItem("nb_ledger_accounts", JSON.stringify(accs));
}

export async function renderLedgersScreen(container, ctx) {
  let mainTab = "parties"; // "parties" | "account"
  let partySub = "debtors"; // "debtors" | "creditors" | "both"
  let accSub = "cash_bank"; // "cash_bank" | "other"
  let q = "";
  let invoices = [];
  let purchases = [];
  let voucherSeq = Number(localStorage.getItem("nb_ledger_vseq") || "1");

  async function fetchData() {
    const [invs, purs] = await Promise.all([
      api("/api/invoices").catch(() => []),
      api("/api/purchases").catch(() => [])
    ]);
    invoices = Array.isArray(invs) ? invs : [];
    purchases = Array.isArray(purs) ? purs : [];
  }

  function getPartyRows() {
    const custs = (ctx.boot?.customers || []).map(c => {
      const bal = invoices
        .filter(i => String(i.customer_id) === String(c.id) && i.status !== "Cancelled")
        .reduce((s, i) => s + Math.max(0, Number(i.grand_total || 0) - Number(i.paid_amount || 0)), 0);
      return { id: c.id, partyType: "customer", name: c.name, roleLabel: "Receivable", balance: bal };
    });
    const sups = (ctx.boot?.suppliers || []).map(s => {
      const bal = purchases
        .filter(p => String(p.supplier_id) === String(s.id) && p.status !== "Cancelled")
        .reduce((sum, p) => sum + Math.max(0, Number(p.grand_total || 0) - Number(p.paid_amount || 0)), 0);
      return { id: s.id, partyType: "supplier", name: s.name, roleLabel: "Payable", balance: bal };
    });
    const pool = partySub === "debtors" ? custs : partySub === "creditors" ? sups : [...custs, ...sups];
    return pool.filter(r => !q || String(r.name || "").toLowerCase().includes(q.toLowerCase()));
  }

  function openPartyDetailOverlay(row) {
    const ov = document.createElement("div");
    ov.className = "ref-overlay-page";
    ov.innerHTML = `
      <div class="ref-overlay-header" style="background:#f5c518;border-bottom:1px solid #e5b714">
        <div style="display:flex;align-items:center;gap:12px">
          <button type="button" id="pldBackBtn" style="font-size:22px;color:#111827">←</button>
          <h2 style="margin:0;font-size:18px;font-weight:600">${esc(row.name)}</h2>
        </div>
        <button type="button" id="pldPrintBtn" class="btn btn-sm btn-dark">Print</button>
      </div>
      <div id="pldBody" class="ref-overlay-body" style="padding:68px 14px 24px">${skeletonCards(2)}</div>`;
    document.body.appendChild(ov);
    ov.querySelector("#pldBackBtn").onclick = () => ov.remove();

    api(`/api/ledger?party_type=${row.partyType}&party_id=${row.id}`).catch(() => ({ entries: [] })).then(res => {
      const entries = res.entries || res.rows || (Array.isArray(res) ? res : []);
      const totalDr = entries.reduce((s, e) => s + Number(e.debit_amount ?? e.debit ?? 0), 0);
      const totalCr = entries.reduce((s, e) => s + Number(e.credit_amount ?? e.credit ?? 0), 0);
      const closing = res.closing_balance ?? row.balance ?? 0;
      const bodyEl = ov.querySelector("#pldBody");
      bodyEl.innerHTML = `
        <section class="section-card" style="background:#171022;color:#fff;padding:12px 14px;margin-bottom:12px">
          <div class="flex-between text-xs" style="color:#cbd5e1"><span>Total Debit</span><span>Total Credit</span><span>${row.roleLabel}</span></div>
          <div class="flex-between" style="margin-top:4px">
            <strong>${rupee(totalDr)}</strong>
            <strong>${rupee(totalCr)}</strong>
            <strong style="color:#f5c518">${rupee(closing)}</strong>
          </div>
        </section>
        ${entries.length ? entries.map(e => {
          const dr = Number(e.debit_amount ?? e.debit ?? 0);
          const cr = Number(e.credit_amount ?? e.credit ?? 0);
          return `
            <div class="doc-card" style="margin-bottom:8px">
              <div class="doc-card-top">
                <div><div class="fw-700">${esc(e.transaction_type || e.particulars || "Entry")}</div><div class="text-xs muted">${formatDate(e.entry_date || e.date)} ${e.voucher_no ? `· ${esc(e.voucher_no)}` : ""}</div></div>
                <div style="text-align:right">
                  ${dr ? `<div class="text-xs" style="color:#16a34a">Dr ${rupee(dr)}</div>` : ""}
                  ${cr ? `<div class="text-xs" style="color:#dc2626">Cr ${rupee(cr)}</div>` : ""}
                  ${e.balance !== undefined ? `<div class="fw-700 text-xs">Bal ${rupee(e.balance)}</div>` : ""}
                </div>
              </div>
            </div>`;
        }).join("") : `<div class="section-card muted" style="text-align:center">No ledger entries yet for ${esc(row.name)}.</div>`}`;

      ov.querySelector("#pldPrintBtn").onclick = () => {
        const doc = {
          number: `LEDGER-${row.id}`, invoice_date: today(), customer_name: row.name,
          taxable_total: closing, grand_total: closing,
          items: entries.length ? entries.map(e => ({
            product_name: `${formatDate(e.entry_date || e.date)} · ${e.transaction_type || e.particulars || "Entry"}`,
            quantity: 1, unit: "-",
            rate: Number(e.debit_amount ?? e.debit ?? 0) || Number(e.credit_amount ?? e.credit ?? 0),
            total: Number(e.balance ?? 0)
          })) : [{ product_name: `${row.roleLabel} Balance`, quantity: 1, unit: "-", rate: closing, total: closing }]
        };
        printHtmlDocument(buildDocumentHtml(doc, ctx.boot?.business, "Party Ledger Statement"), `Ledger-${row.name}`);
      };
    });
  }

  function openAccountTxnOverlay(kind) {
    const accounts = loadLedgerAccounts(ctx.boot?.business);
    const title = kind === "add" ? "Add Money" : kind === "withdraw" ? "Withdraw Money" : "Contra Entry (Bank/Cash Transfer)";
    const btnLabel = kind === "add" ? "Add Money" : kind === "withdraw" ? "Withdraw Money" : "Transfer";
    const btnIcon = kind === "add" ? "₹↙" : kind === "withdraw" ? "₹↗" : "⇄";
    const vNo = String(voucherSeq);
    const ov = document.createElement("div");
    ov.className = "ref-overlay-page";
    ov.innerHTML = `
      <div class="ref-overlay-header" style="background:#fff;border-bottom:1px solid #e2e8f0">
        <div style="display:flex;align-items:center;gap:14px">
          <button type="button" id="atCloseBtn" style="font-size:22px;color:#111827">✕</button>
          <h2 style="margin:0;font-size:18px;font-weight:500">${title}</h2>
        </div>
      </div>
      <div class="ref-overlay-body" style="padding:68px 16px 86px;background:#f1f3f6">
        <div style="background:#fff;border-radius:10px;padding:12px 14px;display:flex;justify-content:space-between;margin-bottom:12px">
          <div><div style="font-size:12px;color:#64748b">Voucher Number</div><div style="font-size:15px;font-weight:600;margin-top:4px">${vNo}</div></div>
          <div style="text-align:right"><div style="font-size:12px;color:#64748b">Date</div><div style="font-size:15px;font-weight:600;margin-top:4px">📅 ${formatDate(today())}</div></div>
        </div>
        <div style="background:#fff;border-radius:10px;padding:14px;display:flex;flex-direction:column;gap:14px;margin-bottom:12px">
          <div class="ref-outline-field">
            <label>${kind === "add" ? "Add Money In" : kind === "withdraw" ? "Withdraw Money From" : "Transfer Money from"}</label>
            <select id="atAccFrom"><option value="">Select Account</option>${accounts.map(a => `<option value="${a.id}">${esc(a.name)} (${rupee(a.balance)})</option>`).join("")}</select>
          </div>
          ${kind === "contra" ? `
            <div class="ref-outline-field">
              <label>Transfer Money to</label>
              <select id="atAccTo"><option value="">Select Account</option>${accounts.map(a => `<option value="${a.id}">${esc(a.name)} (${rupee(a.balance)})</option>`).join("")}</select>
            </div>` : ""}
          <div class="ref-outline-field">
            <label>${kind === "add" ? "Add Amount" : kind === "withdraw" ? "Withdrawal Amount" : "Transfer Amount"}</label>
            <input id="atAmt" type="number" step="0.01" min="0" placeholder="Enter Amount">
          </div>
        </div>
        <div style="background:#fff;border-radius:10px;padding:14px">
          <div class="ref-outline-field">
            <label>Remark</label>
            <input id="atRemark" placeholder="Add Remarks">
          </div>
        </div>
      </div>
      <div class="ref-sticky-footer">
        <button type="button" class="btn btn-primary" id="atSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px;display:inline-flex;align-items:center;justify-content:center;gap:8px">
          <span>${btnIcon}</span><span>${btnLabel}</span>
        </button>
      </div>`;
    document.body.appendChild(ov);
    ov.querySelector("#atCloseBtn").onclick = () => ov.remove();
    ov.querySelector("#atSaveBtn").onclick = () => {
      const fromId = ov.querySelector("#atAccFrom").value;
      const toId = kind === "contra" ? ov.querySelector("#atAccTo").value : "";
      const amt = Number(ov.querySelector("#atAmt").value || 0);
      if (!fromId) return toast("Select an account");
      if (kind === "contra" && (!toId || toId === fromId)) return toast("Select a different destination account");
      if (!(amt > 0)) return toast("Enter valid amount");
      const list = loadLedgerAccounts(ctx.boot?.business);
      const fromAcc = list.find(a => a.id === fromId);
      if (!fromAcc) return;
      if (kind === "add") {
        fromAcc.balance = Number(fromAcc.balance || 0) + amt;
      } else if (kind === "withdraw") {
        fromAcc.balance = Number(fromAcc.balance || 0) - amt;
      } else {
        const toAcc = list.find(a => a.id === toId);
        if (!toAcc) return;
        fromAcc.balance = Number(fromAcc.balance || 0) - amt;
        toAcc.balance = Number(toAcc.balance || 0) + amt;
      }
      saveLedgerAccounts(list);
      voucherSeq += 1;
      localStorage.setItem("nb_ledger_vseq", String(voucherSeq));
      ov.remove();
      toast(`${btnLabel} recorded`);
      render();
    };
  }

  function openAddAccountTypeSheet() {
    openSheet({
      title: "",
      html: `
        <div style="text-align:center;font-size:15px;color:#475569;margin-bottom:14px">Select the Account Type you want to add</div>
        <button type="button" id="addBankAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;margin-bottom:10px">
          <span>🏛</span><span>Add Bank Account</span>
        </button>
        <button type="button" id="addCashAccOptBtn" style="width:100%;border:1px solid #cbd5e1;border-radius:12px;padding:14px;background:#fff;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500">
          <span>💵</span><span>Add Cash Account</span>
        </button>`,
      onOpen: () => {
        const addAccountForm = (accKind) => {
          openSheet({
            title: accKind === "bank" ? "Add Bank Account" : "Add Cash Account",
            html: `<form id="newAccForm">
              <div class="field"><label>${accKind === "bank" ? "Bank Name" : "Cash Account Name"}</label><input class="input" name="name" required placeholder="${accKind === "bank" ? "e.g. HDFC Bank" : "e.g. Petty Cash"}"></div>
              ${accKind === "bank" ? `<div class="field"><label>Account Number</label><input class="input" name="acc_no" placeholder="Optional"></div>` : ""}
              <div class="field"><label>Opening Balance (₹)</label><input class="input" name="balance" type="number" step="0.01" value="0"></div>
              <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
            </form>`,
            onOpen: () => {
              document.getElementById("newAccForm").onsubmit = (e) => {
                e.preventDefault();
                const d = Object.fromEntries(new FormData(e.target).entries());
                const list = loadLedgerAccounts(ctx.boot?.business);
                list.push({
                  id: `${accKind}_${Date.now()}`,
                  name: d.name.trim(),
                  type: accKind === "bank" ? (d.acc_no ? `A/C ••••${d.acc_no.slice(-4)}` : "BANK") : "CASH",
                  group: accSub,
                  balance: Number(d.balance || 0)
                });
                saveLedgerAccounts(list);
                closeSheet();
                toast("Account added");
                render();
              };
            }
          });
        };
        document.getElementById("addBankAccOptBtn").onclick = () => { closeSheet(); addAccountForm("bank"); };
        document.getElementById("addCashAccOptBtn").onclick = () => { closeSheet(); addAccountForm("cash"); };
      }
    });
  }

  function exportLedger(format, includeZero, recipientEmail = "") {
    const rows = getPartyRows().filter(r => includeZero || r.balance !== 0);
    if (format === "csv") {
      const csv = ["Party Name,Type,Balance", ...rows.map(r => `"${String(r.name).replace(/"/g, '""')}",${r.roleLabel},${r.balance.toFixed(2)}`)].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `nestbooks_ledger_${today()}.csv`;
      a.click();
      toast(recipientEmail ? `CSV ready for ${recipientEmail}` : "Ledger CSV downloaded");
      return;
    }
    const doc = {
      number: `LEDGER-${today()}`,
      invoice_date: today(),
      customer_name: recipientEmail ? `Ledger Report (${recipientEmail})` : "Party Ledger Summary",
      taxable_total: rows.reduce((s, r) => s + r.balance, 0),
      grand_total: rows.reduce((s, r) => s + r.balance, 0),
      items: rows.length ? rows.map(r => ({ product_name: `${r.name} (${r.roleLabel})`, quantity: 1, unit: "-", rate: r.balance, total: r.balance })) : [{ product_name: "No parties", quantity: 1, unit: "-", rate: 0, total: 0 }]
    };
    printHtmlDocument(buildDocumentHtml(doc, ctx.boot?.business, "Ledger Summary"), `Ledger_${today()}`);
  }

  function openSendOrDownloadSheet(mode) {
    let fmt = "pdf";
    let includeZero = true;
    openSheet({
      title: "",
      html: `
        <div class="flex-between" style="margin-bottom:14px">
          <strong style="font-size:19px;color:#111827">${mode === "send" ? "Send Ledger" : "Download Ledger"}</strong>
          <button type="button" id="ldShCloseBtn" style="background:#f1f5f9;width:30px;height:30px;border-radius:50%;font-size:16px">✕</button>
        </div>
        ${mode === "send" ? `
          <div style="margin-bottom:14px">
            <div style="font-size:14px;font-weight:600;color:#1e293b;margin-bottom:6px">Recipient email</div>
            <input class="input" id="ldRecEmail" type="email" placeholder="Enter email address">
          </div>` : ""}
        <div style="font-size:11.5px;font-weight:700;letter-spacing:0.5px;color:#64748b;margin-bottom:8px">FILE FORMAT</div>
        <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:16px">
          <button type="button" class="ld-fmt-card" data-fmt="pdf" style="border:1.5px solid #31398c;border-radius:12px;padding:12px;display:flex;align-items:center;justify-content:space-between;background:#fff;text-align:left">
            <div style="display:flex;align-items:center;gap:12px">
              <span style="background:#ef4444;color:#fff;font-size:11px;font-weight:800;width:40px;height:40px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center">PDF</span>
              <div><div style="font-weight:700;font-size:15px">PDF</div><div class="text-xs muted">Best for printing and sharing</div></div>
            </div>
            <span class="ld-fmt-dot" style="width:18px;height:18px;border-radius:50%;border:2px solid #31398c;display:inline-flex;align-items:center;justify-content:center"><span style="width:10px;height:10px;border-radius:50%;background:#31398c"></span></span>
          </button>
          <button type="button" class="ld-fmt-card" data-fmt="csv" style="border:1px solid #e2e8f0;border-radius:12px;padding:12px;display:flex;align-items:center;justify-content:space-between;background:#fff;text-align:left">
            <div style="display:flex;align-items:center;gap:12px">
              <span style="background:#16a34a;color:#fff;font-size:11px;font-weight:800;width:40px;height:40px;border-radius:8px;display:inline-flex;align-items:center;justify-content:center">CSV</span>
              <div><div style="font-weight:700;font-size:15px">CSV</div><div class="text-xs muted">Best for spreadsheets and imports</div></div>
            </div>
            <span class="ld-fmt-dot" style="width:18px;height:18px;border-radius:50%;border:2px solid #94a3b8;display:inline-flex;align-items:center;justify-content:center"></span>
          </button>
        </div>
        ${mode === "download" ? `
          <div class="flex-between" style="margin-bottom:16px;gap:12px">
            <div>
              <div style="font-size:14.5px;font-weight:600;color:#111827">Include zero balance parties</div>
              <div class="text-xs muted">Parties with no outstanding amount will be added</div>
            </div>
            <label class="switch"><input type="checkbox" id="ldZeroChk" checked><span class="slider"></span></label>
          </div>` : ""}
        <button type="button" class="btn btn-primary" id="ldGoBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">${mode === "send" ? "Send" : "Download"}</button>`,
      onOpen: () => {
        document.getElementById("ldShCloseBtn").onclick = () => closeSheet();
        document.querySelectorAll(".ld-fmt-card").forEach(c => {
          c.onclick = () => {
            fmt = c.dataset.fmt;
            document.querySelectorAll(".ld-fmt-card").forEach(x => {
              const active = x.dataset.fmt === fmt;
              x.style.border = active ? "1.5px solid #31398c" : "1px solid #e2e8f0";
              const dot = x.querySelector(".ld-fmt-dot");
              dot.style.borderColor = active ? "#31398c" : "#94a3b8";
              dot.innerHTML = active ? `<span style="width:10px;height:10px;border-radius:50%;background:#31398c"></span>` : "";
            });
          };
        });
        document.getElementById("ldGoBtn").onclick = () => {
          const email = document.getElementById("ldRecEmail")?.value?.trim() || "";
          const z = document.getElementById("ldZeroChk") ? document.getElementById("ldZeroChk").checked : true;
          closeSheet();
          exportLedger(fmt, z, email);
        };
      }
    });
  }

  function render() {
    const partyRows = getPartyRows();
    const accounts = loadLedgerAccounts(ctx.boot?.business).filter(a => a.group === accSub && (!q || String(a.name).toLowerCase().includes(q.toLowerCase())));

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div>
        <button type="button" id="ledMenuBtn" style="font-size:22px;color:#111827;padding:4px 8px" aria-label="Ledger options">⋮</button>
      </div>
      <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px);padding:12px 0 96px">
        <div style="padding:0 16px 12px">
          <div class="ref-search-box" style="width:100%">
            <span>🔍</span>
            <input id="ledSearchInp" value="${esc(q)}" placeholder="Search">
          </div>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;padding:0 16px 12px">
          <button type="button" class="led-main-tab" data-mtab="parties" style="padding:10px;border-radius:999px;font-size:15px;font-weight:600;background:${mainTab === "parties" ? "#31398c" : "#e2e8f0"};color:${mainTab === "parties" ? "#fff" : "#111827"}">Parties</button>
          <button type="button" class="led-main-tab" data-mtab="account" style="padding:10px;border-radius:999px;font-size:15px;font-weight:600;background:${mainTab === "account" ? "#31398c" : "#e2e8f0"};color:${mainTab === "account" ? "#fff" : "#111827"}">Account</button>
        </div>

        ${mainTab === "parties" ? `
          <div style="display:grid;grid-template-columns:repeat(3,1fr);border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["debtors", "Debtors"], ["creditors", "Creditors"], ["both", "Both"]].map(([id, lbl]) => `
              <button type="button" class="led-psub-btn" data-psub="${id}" style="padding:12px 6px;font-size:14.5px;font-weight:${partySub === id ? "700" : "500"};color:${partySub === id ? "#111827" : "#64748b"};border-bottom:${partySub === id ? "3px solid #eab308" : "3px solid transparent"}">${lbl}</button>
            `).join("")}
          </div>
          ${partyRows.length ? partyRows.map(r => `
            <button type="button" class="led-party-row" data-id="${r.id}" data-ptype="${r.partyType}" style="width:100%;display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff;text-align:left">
              <div style="font-size:15px;font-weight:500;color:#111827">${esc(r.name)}</div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">${r.roleLabel}</div>
                <div style="font-size:14.5px;font-weight:600;color:${r.roleLabel === "Receivable" ? "#22c55e" : "#dc2626"};margin-top:2px">${rupee(r.balance)}</div>
              </div>
            </button>
          `).join("") : `
            <div style="padding:120px 16px;text-align:center;color:#475569;font-size:15px">
              ${partySub === "creditors" ? "No Creditors created" : partySub === "debtors" ? "No Debtors created" : "No Parties created"}
            </div>
          `}
        ` : `
          <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #e2e8f0;background:#f8fafc">
            ${[["cash_bank", "Cash And Bank"], ["other", "Other Accounts"]].map(([id, lbl]) => `
              <button type="button" class="led-asub-btn" data-asub="${id}" style="padding:12px 6px;font-size:14.5px;font-weight:${accSub === id ? "700" : "500"};color:${accSub === id ? "#111827" : "#64748b"};border-bottom:${accSub === id ? "3px solid #eab308" : "3px solid transparent"}">${lbl}</button>
            `).join("")}
          </div>
          ${accounts.length ? accounts.map(a => `
            <div style="display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid #e2e8f0;background:#fff">
              <div>
                <div style="font-size:15.5px;font-weight:500;color:#111827">${esc(a.name)}</div>
                <div style="font-size:12px;color:#22c55e;font-weight:600;margin-top:3px">${esc(a.type)}</div>
              </div>
              <div style="text-align:right">
                <div style="font-size:12px;color:#64748b">Balance</div>
                <div style="font-size:15px;font-weight:600;color:#111827;margin-top:2px">${rupee(a.balance)}</div>
              </div>
            </div>
          `).join("") : `<div style="padding:90px 16px;text-align:center;color:#475569;font-size:15px">No accounts in this tab yet.</div>`}
        `}
      </div>

      ${mainTab === "parties" ? `
        <button type="button" id="ledAddPartyFab" style="position:fixed;right:18px;bottom:20px;background:#f5d04c;color:#111827;padding:12px 20px;border-radius:999px;font-size:14.5px;font-weight:600;box-shadow:0 6px 18px rgba(0,0,0,0.2);display:inline-flex;align-items:center;gap:8px;z-index:20">
          <span style="font-size:18px">+</span><span>Add New Party</span>
        </button>
      ` : `
        <div class="ref-sticky-footer" style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;padding:10px 8px;text-align:center">
          <button type="button" id="ledAddMoneyBtn" style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;color:#111827">
            <span style="width:42px;height:42px;border-radius:50%;border:1px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:15px;color:#16a34a">₹↙</span>
            <span>Add Money</span>
          </button>
          <button type="button" id="ledWithMoneyBtn" style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;color:#111827">
            <span style="width:42px;height:42px;border-radius:50%;border:1px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:15px;color:#dc2626">₹↗</span>
            <span>Withdraw Money</span>
          </button>
          <button type="button" id="ledContraBtn" style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;color:#111827">
            <span style="width:42px;height:42px;border-radius:50%;border:1px solid #cbd5e1;display:flex;align-items:center;justify-content:center;font-size:16px">↗</span>
            <span>Contra Entry<br><span style="font-size:10px;color:#64748b">(Bank/Cash Transfer)</span></span>
          </button>
          <button type="button" id="ledAddAccBtn" style="display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;color:#111827">
            <span style="width:42px;height:42px;border-radius:50%;background:#f5d04c;display:flex;align-items:center;justify-content:center;font-size:22px;font-weight:500">+</span>
            <span>Add Account</span>
          </button>
        </div>
      `}`;

    document.getElementById("ledBackBtn").onclick = () => ctx.back();
    document.getElementById("ledMenuBtn").onclick = () => {
      openSheet({
        title: "Ledger Options",
        html: `
          <div style="display:flex;flex-direction:column;gap:8px">
            <button type="button" class="btn btn-outline" id="ledOptSendBtn">Send Ledger</button>
            <button type="button" class="btn btn-outline" id="ledOptDownBtn">Download Ledger</button>
          </div>`,
        onOpen: () => {
          document.getElementById("ledOptSendBtn").onclick = () => { closeSheet(); openSendOrDownloadSheet("send"); };
          document.getElementById("ledOptDownBtn").onclick = () => { closeSheet(); openSendOrDownloadSheet("download"); };
        }
      });
    };
    document.getElementById("ledSearchInp").oninput = (e) => { q = e.target.value; render(); };
    container.querySelectorAll(".led-main-tab").forEach(b => { b.onclick = () => { mainTab = b.dataset.mtab; render(); }; });
    container.querySelectorAll(".led-psub-btn").forEach(b => { b.onclick = () => { partySub = b.dataset.psub; render(); }; });
    container.querySelectorAll(".led-asub-btn").forEach(b => { b.onclick = () => { accSub = b.dataset.asub; render(); }; });
    container.querySelectorAll(".led-party-row").forEach(b => {
      b.onclick = () => {
        const row = partyRows.find(x => String(x.id) === b.dataset.id && x.partyType === b.dataset.ptype);
        if (row) openPartyDetailOverlay(row);
      };
    });

    const addPartyFab = document.getElementById("ledAddPartyFab");
    if (addPartyFab) {
      addPartyFab.onclick = () => openQuickCustomerSheet(ctx, () => render(), { mode: partySub === "creditors" ? "seller" : "buyer" });
    }
    const amBtn = document.getElementById("ledAddMoneyBtn");
    if (amBtn) amBtn.onclick = () => openAccountTxnOverlay("add");
    const wmBtn = document.getElementById("ledWithMoneyBtn");
    if (wmBtn) wmBtn.onclick = () => openAccountTxnOverlay("withdraw");
    const ctBtn = document.getElementById("ledContraBtn");
    if (ctBtn) ctBtn.onclick = () => openAccountTxnOverlay("contra");
    const aaBtn = document.getElementById("ledAddAccBtn");
    if (aaBtn) aaBtn.onclick = openAddAccountTypeSheet;
  }

  container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="ledBackBtn">←</button><h1>Ledger</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
  document.getElementById("ledBackBtn").onclick = () => ctx.back();
  await fetchData();
  render();
}

export async function renderMastersScreen(container, ctx) {
  let tab = "customers";
  let q = "";
  async function draw() {
    const raw = tab === "customers" ? (ctx.boot?.customers || []) : tab === "suppliers" ? (ctx.boot?.suppliers || []) : (ctx.boot?.products || []);
    const rows = raw.filter(r => !q || String((r.name || "") + (r.phone || "") + (r.gstin || "") + (r.hsn_sac || "")).toLowerCase().includes(q.toLowerCase()));
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="masBackBtn">←</button><h1>Masters</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="masAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${tab === "customers" ? "active" : ""}" data-mtab="customers">Customers (${(ctx.boot?.customers || []).length})</button>
          <button type="button" class="filter-chip ${tab === "suppliers" ? "active" : ""}" data-mtab="suppliers">Vendors (${(ctx.boot?.suppliers || []).length})</button>
          <button type="button" class="filter-chip ${tab === "products" ? "active" : ""}" data-mtab="products">Products (${(ctx.boot?.products || []).length})</button>
        </div>
        <input class="input" id="masSearchInp" value="${esc(q)}" placeholder="Search ${tab}...">
        ${rows.length ? rows.map(r => `
          <div class="doc-card mas-row-card" data-id="${r.id}">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.name)}</div><div class="text-xs muted">${esc(r.gstin || r.hsn_sac || r.state || "-")}</div></div>
              ${tab === "products" ? `<div style="text-align:right"><strong>${rupee(r.sale_price)}</strong><div class="text-xs muted">Stock ${Number(r.current_stock ?? 0)}</div></div>` : `<span class="text-xs muted">${esc(r.phone || "")}</span>`}
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No ${tab} match search.</div>`}
      </div>`;
    document.getElementById("masBackBtn").onclick = () => ctx.back();
    document.getElementById("masSearchInp").oninput = (e) => { q = e.target.value; draw(); };
    container.querySelectorAll("[data-mtab]").forEach(b => { b.onclick = () => { tab = b.dataset.mtab; q = ""; draw(); }; });
    container.querySelectorAll(".mas-row-card").forEach(el => {
      el.onclick = () => {
        const rec = raw.find(x => String(x.id) === el.dataset.id);
        if (rec) openMasterEditSheet(tab, rec, ctx, draw);
      };
    });
    document.getElementById("masAddBtn").onclick = () => {
      if (tab === "customers") return openQuickCustomerSheet(ctx, draw);
      if (tab === "products") return openQuickProductSheet(ctx, draw);
      openMasterEditSheet("suppliers", null, ctx, draw);
    };
  }
  draw();
}

function openMasterEditSheet(tab, existing, ctx, onDone) {
  if (tab === "products") {
    openSheet({
      title: existing ? `Edit ${existing.name}` : "Add Product",
      html: `<form id="masProdForm">
        <div class="field"><label>Name</label><input class="input" name="name" value="${esc(existing?.name || "")}" required></div>
        <div class="row-2"><div class="field"><label>Sale Price</label><input class="input" type="number" step="0.01" name="sale_price" value="${Number(existing?.sale_price || 0)}" required></div><div class="field"><label>Purchase Price</label><input class="input" type="number" step="0.01" name="purchase_price" value="${Number(existing?.purchase_price || 0)}"></div></div>
        <div class="row-2"><div class="field"><label>GST %</label><select class="select" name="gst_rate">${GST_RATES.map(r => `<option value="${r}" ${Number(existing?.gst_rate ?? 18) === r ? "selected" : ""}>${r}%</option>`).join("")}</select></div><div class="field"><label>Unit</label><select class="select" name="primary_unit">${UNITS.map(u => `<option ${existing?.primary_unit === u ? "selected" : ""}>${u}</option>`).join("")}</select></div></div>
        <div class="field"><label>HSN / SAC</label><input class="input" name="hsn_sac" value="${esc(existing?.hsn_sac || "")}"></div>
        <div class="row-2">
          ${existing ? `<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>` : `<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>`}
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>`,
      onOpen: () => {
        const cb = document.getElementById("masCanBtn"); if (cb) cb.onclick = closeSheet;
        const db = document.getElementById("masDelBtn");
        if (db) db.onclick = async () => { await api(`/api/products/${existing.id}`, { method: "DELETE" }); await ctx.reloadBoot(); closeSheet(); toast("Product deleted"); onDone(); };
        document.getElementById("masProdForm").onsubmit = async (e) => {
          e.preventDefault();
          const body = JSON.stringify(Object.fromEntries(new FormData(e.target).entries()));
          if (existing) await api(`/api/products/${existing.id}`, { method: "PUT", body });
          else await api("/api/products", { method: "POST", body });
          await ctx.reloadBoot(); closeSheet(); toast("Product saved"); onDone();
        };
      }
    });
    return;
  }
  const ep = tab === "customers" ? "/api/customers" : "/api/suppliers";
  const label = tab === "customers" ? "Customer" : "Vendor";
  openSheet({
    title: existing ? `Edit ${label}` : `Add New ${label}`,
    html: `<form id="masPartyForm">
      <div class="field"><label>Name</label><input class="input" name="name" value="${esc(existing?.name || "")}" required></div>
      <div class="row-2"><div class="field"><label>Phone</label><input class="input" name="phone" value="${esc(existing?.phone || "")}"></div><div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${esc(existing?.gstin || "")}"></div></div>
      <div class="field"><label>Email</label><input class="input" type="email" name="email" value="${esc(existing?.email || "")}"></div>
      <div class="field"><label>State</label><select class="select" name="state">${INDIAN_STATES.map(s => `<option ${s === (existing?.state || ctx.boot?.business?.state || "Maharashtra") ? "selected" : ""}>${esc(s)}</option>`).join("")}</select></div>
      <div class="field"><label>Billing Address</label><input class="input" name="billing_address" value="${esc(existing?.billing_address || "")}"></div>
      <div class="row-2">
        ${existing ? `<button type="button" class="btn btn-danger" id="masDelBtn">Delete</button>` : `<button type="button" class="btn btn-outline" id="masCanBtn">Cancel</button>`}
        <button type="submit" class="btn btn-primary">Save</button>
      </div>
    </form>`,
    onOpen: () => {
      const cb = document.getElementById("masCanBtn"); if (cb) cb.onclick = closeSheet;
      const db = document.getElementById("masDelBtn");
      if (db) db.onclick = async () => { await api(`${ep}/${existing.id}`, { method: "DELETE" }); await ctx.reloadBoot(); closeSheet(); toast(`${label} deleted`); onDone(); };
      document.getElementById("masPartyForm").onsubmit = async (e) => {
        e.preventDefault();
        const body = JSON.stringify(Object.fromEntries(new FormData(e.target).entries()));
        if (existing) await api(`${ep}/${existing.id}`, { method: "PUT", body });
        else await api(ep, { method: "POST", body });
        await ctx.reloadBoot(); closeSheet(); toast(`${label} saved`); onDone();
      };
    }
  });
}

const REPORT_CARDS = [
  { id: "party_sales", title: "Party Wise", sub: "(Sales)", header: "Party Report", colLabel: "Party Name", icon: "🧑‍💼", bg: "#645f59" },
  { id: "prod_sales", title: "Product Wise", sub: "(Sales)", header: "Product Sales Report", colLabel: "Product Name", icon: "📋", bg: "#78716c" },
  { id: "party_purch", title: "Party Wise", sub: "(Purchase)", header: "Party Purchase Report", colLabel: "Party Name", icon: "🏪", bg: "#64748b" },
  { id: "prod_purch", title: "Product Wise", sub: "(Purchase)", header: "Product Purchase Report", colLabel: "Product Name", icon: "📦", bg: "#a16207" },
  { id: "gst_sales", title: "GST Sales Report", sub: "", header: "GST Sales Report", colLabel: "Invoice / Party", icon: "📈", bg: "#78716c" },
  { id: "gst_purch", title: "Gst Purchase Report", sub: "", header: "GST Purchase Report", colLabel: "Purchase / Party", icon: "📊", bg: "#64748b" },
  { id: "gstr1", title: "GSTR-1", sub: "", header: "GSTR-1 Report", colLabel: "Section", icon: "🟢", bg: "#15803d" },
  { id: "gstr2", title: "GSTR-2", sub: "", header: "GSTR-2 Report", colLabel: "Section", icon: "🔵", bg: "#1e3a8a" },
  { id: "gstr3b", title: "GSTR-3B", sub: "(Coming Soon)", header: "GSTR-3B Summary", colLabel: "Particulars", icon: "📋", bg: "#a16207", soon: true },
  { id: "gstr_filing", title: "GSTR Filing Report", sub: "", header: "GSTR Filing Report", colLabel: "Particulars", icon: "📑", bg: "#a16207", badge: "BETA" },
  { id: "dc_report", title: "Delivery Challan Report", sub: "", header: "Delivery Challan Report", colLabel: "Party / Challan", icon: "🚚", bg: "#475569" },
  { id: "hsn_sales", title: "HSN Wise Sales Report", sub: "", header: "HSN Wise Sales Report", colLabel: "HSN / SAC", icon: "🏷", bg: "#1d4ed8" },
  { id: "bulk_export", title: "Bulk Export", sub: "", header: "Bulk Export", colLabel: "Document", icon: "📤", bg: "#5b21b6" },
  { id: "inv_details", title: "Invoice Details Report", sub: "", header: "Invoice Details Report", colLabel: "Invoice", icon: "🧾", bg: "#0d9488" },
  { id: "party_inv_det", title: "Partywise Invoice Details", sub: "", header: "Partywise Invoice Details", colLabel: "Party / Invoice", icon: "👤", bg: "#78716c" },
  { id: "purch_details", title: "Purchase Details Report", sub: "", header: "Purchase Details Report", colLabel: "Purchase", icon: "📥", bg: "#fef2f2" },
  { id: "dc_details", title: "Delivery Challan Details Report", sub: "", header: "Delivery Challan Details", colLabel: "Challan", icon: "📦", bg: "#f3f4f6" },
  { id: "cur_stock", title: "Current Stock Report", sub: "", header: "Current Stock Report", colLabel: "Item Name", icon: "📋", bg: "#fef9c3" },
  { id: "tds_pay", title: "TDS Summary Payable", sub: "", header: "TDS Summary Payable", colLabel: "Party / Bill", icon: "💹", bg: "#e0f2fe" },
  { id: "tds_rec", title: "TDS Summary Receivable", sub: "", header: "TDS Summary Receivable", colLabel: "Party / Invoice", icon: "💹", bg: "#e0f2fe" },
  { id: "gst_tds", title: "GST TDS Report", sub: "", header: "GST TDS Report", colLabel: "Party / Doc", icon: "🧾", bg: "#e0f2fe", full: true }
];

export async function renderReportsScreen(container, ctx) {
  let activeReport = null; // null = grid, or card obj
  let viewMode = "grid"; // "grid" | "detail" | "generate" | "previous"
  let q = "";
  const nowDt = new Date();
  const prevMo = new Date(nowDt.getFullYear(), nowDt.getMonth() - 1, nowDt.getDate());
  let fromDate = prevMo.toISOString().slice(0, 10);
  let toDate = today();

  let invoices = [];
  let purchases = [];
  let challans = [];
  let products = [];
  let gstSummary = null;

  async function loadAllData() {
    const [invs, purs, chals, prods, gst] = await Promise.all([
      api("/api/invoices").catch(() => []),
      api("/api/purchases").catch(() => []),
      api("/api/module-records?module=delivery-challans").catch(() => []),
      api("/api/products").catch(() => ctx.boot?.products || []),
      api("/api/reports/gst").catch(() => null)
    ]);
    invoices = Array.isArray(invs) ? invs : [];
    purchases = Array.isArray(purs) ? purs : [];
    challans = Array.isArray(chals) ? chals : [];
    products = Array.isArray(prods) ? prods : [];
    gstSummary = gst;
  }

  function inRange(dtStr) {
    if (!dtStr) return true;
    const d = String(dtStr).slice(0, 10);
    if (fromDate && d < fromDate) return false;
    if (toDate && d > toDate) return false;
    return true;
  }

  function computeRows(card) {
    const invs = invoices.filter(i => i.status !== "Cancelled" && inRange(i.invoice_date));
    const purs = purchases.filter(p => p.status !== "Cancelled" && inRange(p.purchase_date));
    const chals = challans.filter(c => inRange(c.record_date));
    let rows = [];

    if (card.id === "party_sales" || card.id === "party_inv_det") {
      const map = {};
      invs.forEach(i => {
        const k = i.customer_name || "Cash Sale";
        map[k] = (map[k] || 0) + Number(i.grand_total || 0);
      });
      rows = Object.entries(map).map(([label, amount]) => ({ label, amount }));
    } else if (card.id === "party_purch") {
      const map = {};
      purs.forEach(p => {
        const k = p.supplier_name || "Supplier";
        map[k] = (map[k] || 0) + Number(p.grand_total || 0);
      });
      rows = Object.entries(map).map(([label, amount]) => ({ label, amount }));
    } else if (card.id === "prod_sales" || card.id === "hsn_sales") {
      const map = {};
      invs.forEach(i => {
        const k = i.number || i.customer_name || "Sale";
        map[k] = (map[k] || 0) + Number(i.grand_total || 0);
      });
      rows = Object.entries(map).map(([label, amount]) => ({ label, amount }));
    } else if (card.id === "prod_purch" || card.id === "purch_details" || card.id === "gst_purch") {
      rows = purs.map(p => ({ label: `${p.supplier_name || "Supplier"} (${p.number || ""})`, amount: Number(p.grand_total || 0) }));
    } else if (card.id === "dc_report" || card.id === "dc_details") {
      rows = chals.map(c => ({ label: `${c.party_name || "Party"} (#${c.doc_number || c.id})`, amount: Number(c.amount || 0) }));
    } else if (card.id === "cur_stock") {
      rows = products.map(p => ({
        label: `${p.name} (${Number(p.current_stock || 0)} ${p.primary_unit || "PCS"})`,
        amount: Math.max(0, Number(p.current_stock || 0)) * Number(p.purchase_price || p.sale_price || 0)
      }));
    } else if (card.id === "gstr1" || card.id === "gstr2" || card.id === "gstr3b" || card.id === "gstr_filing") {
      const o = gstSummary?.outward || {};
      const i = gstSummary?.inward || {};
      const outTot = Number(o.cgst || 0) + Number(o.sgst || 0) + Number(o.igst || 0);
      const inTot = Number(i.cgst || 0) + Number(i.sgst || 0) + Number(i.igst || 0);
      rows = [
        { label: "Outward CGST (Sales)", amount: Number(o.cgst || 0) },
        { label: "Outward SGST (Sales)", amount: Number(o.sgst || 0) },
        { label: "Outward IGST (Sales)", amount: Number(o.igst || 0) },
        { label: "Inward CGST (Purchases)", amount: Number(i.cgst || 0) },
        { label: "Inward SGST (Purchases)", amount: Number(i.sgst || 0) },
        { label: "Inward IGST (Purchases)", amount: Number(i.igst || 0) },
        { label: "Net GST Payable", amount: Number((outTot - inTot).toFixed(2)) }
      ];
    } else if (card.id === "tds_pay" || card.id === "tds_rec" || card.id === "gst_tds") {
      const src = card.id === "tds_pay" ? purs : invs;
      rows = src.map(r => ({
        label: r.customer_name || r.supplier_name || r.number || "Doc",
        amount: Number((Number(r.taxable_total || r.grand_total || 0) * 0.02).toFixed(2))
      }));
    } else {
      rows = invs.map(i => ({ label: `${i.customer_name || "Party"} (${i.number || ""})`, amount: Number(i.grand_total || 0) }));
    }
    return rows.filter(r => !q || String(r.label).toLowerCase().includes(q.toLowerCase()));
  }

  function loadPrevReports() {
    try { return JSON.parse(localStorage.getItem("nb_prev_reports") || "[]"); } catch { return []; }
  }

  function savePrevReport(entry) {
    const list = loadPrevReports();
    list.unshift(entry);
    localStorage.setItem("nb_prev_reports", JSON.stringify(list.slice(0, 30)));
  }

  function buildAndDeliverReport(card, datePreset, fmt, sendWa) {
    const rows = computeRows(card);
    const total = rows.reduce((s, r) => s + Number(r.amount || 0), 0);
    savePrevReport({ id: Date.now(), title: card.header, datePreset, fmt, count: rows.length, total, createdAt: today() });

    if (fmt === "excel") {
      const csv = [`"${card.colLabel}","Amount"`, ...rows.map(r => `"${String(r.label).replace(/"/g, '""')}",${Number(r.amount || 0).toFixed(1)}`)].join("\n");
      const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `${card.id}_${today()}.csv`;
      a.click();
      toast("Excel / CSV Report downloaded");
      return;
    }

    const doc = {
      number: `${card.id.toUpperCase()}-${today()}`,
      invoice_date: today(),
      customer_name: `${card.header} (${datePreset})`,
      taxable_total: total,
      grand_total: total,
      items: rows.length ? rows.map(r => ({ product_name: r.label, quantity: 1, unit: "-", rate: r.amount, total: r.amount })) : [{ product_name: "No entries", quantity: 1, unit: "-", rate: 0, total: 0 }]
    };
    const html = buildDocumentHtml(doc, ctx.boot?.business, card.header);
    if (sendWa) {
      shareDocumentPdf({
        html,
        filename: sanitizePdfFilename("report", card.id, ctx.boot?.business?.name || "NestBooks"),
        title: card.header,
        text: buildWhatsAppCaption(card.header, ctx.boot?.business?.name || "Nest Books"),
        preferWhatsApp: true
      });
    } else {
      printHtmlDocument(html, card.header);
    }
  }

  function render() {
    const prevList = loadPrevReports();

    if (viewMode === "previous") {
      container.innerHTML = `
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Previous Reports</h1></div>
        </div>
        <div class="page-body" style="background:#fff;min-height:calc(100vh - 56px)">
          ${prevList.length ? prevList.map(r => `
            <div class="ref-inv-card" style="margin-bottom:10px">
              <div class="flex-between">
                <div>
                  <div class="fw-700" style="font-size:15px">${esc(r.title)}</div>
                  <div class="text-xs muted" style="margin-top:3px">${esc(r.datePreset)} · ${esc(String(r.fmt).toUpperCase())} · ${formatDate(r.createdAt)}</div>
                </div>
                <div style="text-align:right">
                  <div class="fw-700">${rupee(r.total)}</div>
                  <div class="text-xs muted">${r.count} rows</div>
                </div>
              </div>
            </div>`).join("") : `<div style="padding:120px 16px;text-align:center;color:#64748b;font-size:16px">No reports</div>`}
        </div>`;
      document.getElementById("repBackBtn").onclick = () => { viewMode = "grid"; render(); };
      return;
    }

    if (viewMode === "generate" && activeReport) {
      let fmt = "pdf";
      let preset = "Previous Financial Year";
      let sendWa = false;
      container.innerHTML = `
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>${esc(activeReport.header)}</h1></div>
        </div>
        <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:16px">
          <h2 style="margin:0 0 14px;font-size:20px;font-weight:700;color:#111827">Generate Report</h2>
          <div class="ref-outline-field" style="background:#fff;margin-bottom:16px">
            <label>Date Range</label>
            <select id="repDatePreset">
              ${["This Month", "Last 30 Days", "Current Financial Year", "Previous Financial Year", "All Time"].map(o => `<option ${o === preset ? "selected" : ""}>${o}</option>`).join("")}
            </select>
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:18px">
            <button type="button" class="rep-fmt-btn" data-fmt="pdf" style="background:#fde68a;border:1.5px solid #eab308;border-radius:10px;padding:12px 14px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:600;color:#111827">
              <span class="rep-fmt-dot" style="width:16px;height:16px;border-radius:50%;border:2px solid #111827;display:inline-flex;align-items:center;justify-content:center"><span style="width:8px;height:8px;border-radius:50%;background:#111827"></span></span>
              <span style="background:#dc2626;color:#fff;font-size:9px;font-weight:800;padding:3px 5px;border-radius:4px">PDF</span>
              <span>PDF</span>
            </button>
            <button type="button" class="rep-fmt-btn" data-fmt="excel" style="background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:12px 14px;display:flex;align-items:center;justify-content:center;gap:10px;font-size:15px;font-weight:500;color:#111827">
              <span class="rep-fmt-dot" style="width:16px;height:16px;border-radius:50%;border:2px solid #64748b;display:inline-flex;align-items:center;justify-content:center"></span>
              <span style="background:#16a34a;color:#fff;font-size:9px;font-weight:800;padding:3px 5px;border-radius:4px">XLS</span>
              <span>Excel</span>
            </button>
          </div>

          <label style="display:flex;align-items:center;gap:10px;font-size:15px;color:#111827;margin-bottom:20px;cursor:pointer">
            <input type="checkbox" id="repWaChk" style="width:18px;height:18px;accent-color:#16a34a">
            <span style="color:#16a34a;font-size:18px">💬</span>
            <span>Send PDF in WhatsApp</span>
          </label>

          <button type="button" class="btn btn-primary" id="repGetReportBtn" style="width:100%;min-height:48px;font-size:16px;font-weight:600;border-radius:10px;box-shadow:0 4px 12px rgba(245,197,24,0.35)">Get Report</button>

          <div style="margin-top:24px;border-top:1px solid #e2e8f0;padding-top:16px">
            <div style="font-size:15px;font-weight:600;color:#64748b;margin-bottom:12px">Previous Reports</div>
            ${prevList.length ? prevList.slice(0, 5).map(r => `
              <div style="background:#fff;border-radius:10px;padding:12px;margin-bottom:8px;border:1px solid #e2e8f0;display:flex;justify-content:space-between">
                <div><div class="fw-700 text-sm">${esc(r.title)}</div><div class="text-xs muted">${esc(r.datePreset)} · ${esc(String(r.fmt).toUpperCase())}</div></div>
                <div class="fw-700 text-sm">${rupee(r.total)}</div>
              </div>`).join("") : `<div style="padding:70px 16px;text-align:center;color:#64748b;font-size:15px">No reports</div>`}
          </div>
        </div>`;

      document.getElementById("repBackBtn").onclick = () => { viewMode = "detail"; render(); };
      document.getElementById("repDatePreset").onchange = (e) => { preset = e.target.value; };
      document.getElementById("repWaChk").onchange = (e) => { sendWa = e.target.checked; };
      container.querySelectorAll(".rep-fmt-btn").forEach(b => {
        b.onclick = () => {
          fmt = b.dataset.fmt;
          container.querySelectorAll(".rep-fmt-btn").forEach(x => {
            const act = x.dataset.fmt === fmt;
            x.style.background = act ? "#fde68a" : "#fff";
            x.style.border = act ? "1.5px solid #eab308" : "1px solid #e2e8f0";
            const dot = x.querySelector(".rep-fmt-dot");
            dot.style.borderColor = act ? "#111827" : "#64748b";
            dot.innerHTML = act ? `<span style="width:8px;height:8px;border-radius:50%;background:#111827"></span>` : "";
          });
        };
      });
      document.getElementById("repGetReportBtn").onclick = () => {
        buildAndDeliverReport(activeReport, preset, fmt, sendWa);
        render();
      };
      return;
    }

    if (viewMode === "detail" && activeReport) {
      const rows = computeRows(activeReport);
      container.innerHTML = `
        <div class="sub-header yellow-top">
          <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>${esc(activeReport.header)}</h1></div>
        </div>
        <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:12px 14px 88px">
          <div style="background:#8c8c8c;border-radius:10px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;color:#fff;margin-bottom:14px">
            <span style="font-size:13px;font-weight:700;white-space:nowrap">FROM :</span>
            <input type="date" id="repFromInp" value="${esc(fromDate)}" style="border:1.5px solid #fff;border-radius:6px;background:transparent;color:#eab308;font-weight:700;font-size:12px;padding:5px 6px;width:126px">
            <span style="font-size:13px;font-weight:700">TO:</span>
            <input type="date" id="repToInp" value="${esc(toDate)}" style="border:1.5px solid #fff;border-radius:6px;background:transparent;color:#eab308;font-weight:700;font-size:12px;padding:5px 6px;width:126px">
          </div>

          <div class="ref-search-box" style="width:100%;height:44px;border-radius:22px;margin-bottom:14px;background:#fff;flex:none">
            <span>🔍</span>
            <input id="repDetSearch" value="${esc(q)}" placeholder="Search">
          </div>

          <div style="display:flex;justify-content:space-between;padding:6px 12px;font-size:14px;font-weight:500;color:#111827">
            <span>${esc(activeReport.colLabel)}</span>
            <span>Amount</span>
          </div>

          <div style="display:flex;flex-direction:column;gap:8px">
            ${rows.length ? rows.map(r => `
              <div style="background:#fff;border-radius:10px;padding:16px 14px;box-shadow:0 2px 6px rgba(0,0,0,0.05);display:flex;align-items:center;justify-content:space-between;gap:12px">
                <div style="font-size:15px;font-weight:500;color:#111827">${esc(r.label)}</div>
                <div style="font-size:15px;font-weight:500;color:#111827;white-space:nowrap">${Number(r.amount || 0).toFixed(1)}</div>
              </div>
            `).join("") : `<div class="section-card muted" style="text-align:center">No records in selected date range.</div>`}
          </div>
        </div>
        <div class="ref-sticky-footer">
          <button type="button" class="btn btn-primary" id="repGenBtn" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:8px">Generate Report</button>
        </div>`;

      document.getElementById("repBackBtn").onclick = () => { viewMode = "grid"; activeReport = null; q = ""; render(); };
      document.getElementById("repFromInp").onchange = (e) => { fromDate = e.target.value; render(); };
      document.getElementById("repToInp").onchange = (e) => { toDate = e.target.value; render(); };
      document.getElementById("repDetSearch").oninput = (e) => { q = e.target.value; render(); };
      document.getElementById("repGenBtn").onclick = () => { viewMode = "generate"; render(); };
      return;
    }

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div>
        <button type="button" id="repPrevTopBtn" style="font-size:13.5px;font-weight:600;color:#111827;display:inline-flex;align-items:center;gap:6px"><span>🕒</span><span>Previous Reports</span></button>
      </div>
      <div class="page-body" style="background:#f8fafc;min-height:calc(100vh - 56px);padding:14px 12px 28px">
        <div style="text-align:center;color:#31398c;font-size:15px;font-weight:500;margin-bottom:14px">Please select the report type</div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          ${REPORT_CARDS.map(c => `
            <button type="button" class="rep-grid-card" data-rid="${c.id}" style="position:relative;${c.full ? "grid-column:1 / -1;max-width:52%;margin:0 auto;width:100%;" : ""}background:#fff;border-radius:10px;padding:16px 10px;box-shadow:0 2px 8px rgba(15,23,42,0.08);display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center">
              ${c.badge ? `<span style="position:absolute;top:8px;right:8px;background:#ef4444;color:#fff;font-size:9px;font-weight:800;padding:2px 6px;border-radius:4px">${c.badge}</span>` : ""}
              <div style="width:52px;height:52px;border-radius:50%;background:${c.bg};display:flex;align-items:center;justify-content:center;font-size:24px">${c.icon}</div>
              <div style="font-size:15px;font-weight:500;color:#1e293b;line-height:1.25">${esc(c.title)}</div>
              ${c.sub ? `<div style="font-size:13px;color:#475569;margin-top:-4px">${esc(c.sub)}</div>` : ""}
            </button>
          `).join("")}
        </div>
      </div>`;

    document.getElementById("repBackBtn").onclick = () => ctx.back();
    document.getElementById("repPrevTopBtn").onclick = () => { viewMode = "previous"; render(); };
    container.querySelectorAll(".rep-grid-card").forEach(b => {
      b.onclick = () => {
        const card = REPORT_CARDS.find(x => x.id === b.dataset.rid);
        if (!card) return;
        if (card.soon) return toast("GSTR-3B report coming soon");
        activeReport = card;
        q = "";
        viewMode = "detail";
        render();
      };
    });
  }

  container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="repBackBtn">←</button><h1>Reports</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
  document.getElementById("repBackBtn").onclick = () => ctx.back();
  await loadAllData();
  render();
}

export async function renderBankingScreen(container, ctx) {
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div><button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("bnkBackBtn").onclick = () => ctx.back();
    const res = await api("/api/banking");
    const accounts = res.accounts || [];
    const txns = res.transactions || [];
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="bnkBackBtn">←</button><h1>Banking &amp; Cash</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="bnkAddBtn">+ Account</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <h2 class="section-title" style="margin-bottom:8px">Accounts (${accounts.length})</h2>
          ${accounts.map(a => `
            <div class="list-row">
              <div><div class="fw-700">${esc(a.account_name || a.bank_name)}</div><div class="text-xs muted">${esc(a.account_type || "Bank")} ${a.ifsc ? `· ${esc(a.ifsc)}` : ""}</div></div>
              <strong>${rupee(a.current_balance ?? a.opening_balance ?? 0)}</strong>
            </div>
          `).join("")}
        </section>
        <section class="section-card">
          <div class="flex-between" style="margin-bottom:8px"><h2 class="section-title">Recent Transactions (${txns.length})</h2><button type="button" class="section-link" id="bnkTxnBtn">+ Add Entry</button></div>
          ${txns.slice(0, 20).map(t => `
            <div class="list-row">
              <div><div class="fw-700">${esc(t.party_name || t.description || t.txn_type)}</div><div class="text-xs muted">${formatDate(t.txn_date)} · ${esc(t.txn_type)}</div></div>
              <strong style="color:${t.txn_type === "Deposit" ? "#16a34a" : "#dc2626"}">${rupee(t.amount)}</strong>
            </div>
          `).join("")}
        </section>
      </div>`;
    document.getElementById("bnkBackBtn").onclick = () => ctx.back();
    document.getElementById("bnkAddBtn").onclick = () => {
      openSheet({
        title: "Add Bank / Cash Account",
        html: `<form id="bnkAccForm">
          <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
          <div class="row-2"><div class="field"><label>Bank Name</label><input class="input" name="bank_name"></div><div class="field"><label>Opening Balance</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div></div>
          <div class="row-2"><div class="field"><label>Account Number</label><input class="input" name="account_number"></div><div class="field"><label>IFSC</label><input class="input" name="ifsc"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Account</button>
        </form>`,
        onOpen: () => {
          document.getElementById("bnkAccForm").onsubmit = async (e) => {
            e.preventDefault();
            await api("/api/banking/accounts", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
            closeSheet(); toast("Account saved"); load();
          };
        }
      });
    };
    document.getElementById("bnkTxnBtn").onclick = () => {
      if (!accounts.length) return toast("Add an account first");
      openSheet({
        title: "Record Bank Transaction",
        html: `<form id="bnkTxnForm">
          <div class="field"><label>Account</label><select class="select" name="account_id">${accounts.map(a => `<option value="${a.id}">${esc(a.account_name || a.bank_name)}</option>`).join("")}</select></div>
          <div class="row-2"><div class="field"><label>Type</label><select class="select" name="txn_type"><option>Deposit</option><option>Withdrawal</option></select></div><div class="field"><label>Amount</label><input class="input" type="number" step="0.01" name="amount" required></div></div>
          <div class="row-2"><div class="field"><label>Date</label><input class="input" type="date" name="txn_date" value="${today()}"></div><div class="field"><label>Description</label><input class="input" name="description"></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Transaction</button>
        </form>`,
        onOpen: () => {
          document.getElementById("bnkTxnForm").onsubmit = async (e) => {
            e.preventDefault();
            await api("/api/banking/transactions", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
            closeSheet(); toast("Transaction saved"); load();
          };
        }
      });
    };
  }
  load();
}

export async function renderAccountingScreen(container, ctx) {
  let tab = "coa";
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("accBackBtn").onclick = () => ctx.back();
    const [coa, journals, savedReports, profitRows] = await Promise.all([
      api("/api/chart-of-accounts").catch(() => []),
      api("/api/journal-entries").catch(() => []),
      api("/api/accounting-reports").catch(() => []),
      api("/api/reports/profit").catch(() => [])
    ]);
    draw(
      Array.isArray(coa) ? coa : (coa.rows || []),
      Array.isArray(journals) ? journals : (journals.rows || []),
      Array.isArray(savedReports) ? savedReports : [],
      Array.isArray(profitRows) ? profitRows : []
    );
  }

  function draw(coa, journals, savedReports, profitRows) {
    const sumByType = (t) => coa.filter(a => String(a.account_type || a.type || "").toLowerCase() === t).reduce((s, a) => s + Number(a.closing_balance ?? a.balance ?? 0), 0);
    const assets = sumByType("asset");
    const liabilities = sumByType("liability") + sumByType("equity");
    const income = sumByType("income");
    const expense = sumByType("expense");
    const profitNet = profitRows.reduce((s, r) => s + Number(r.profit || 0), 0) || (income - expense);

    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="accBackBtn">←</button><h1>Accounting</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="accTopAddBtn">${tab === "journal" ? "+ Journal" : tab === "coa" ? "+ Account" : "+ Snapshot"}</button>
      </div>
      <div class="page-body">
        <div class="filter-chips">
          <button type="button" class="filter-chip ${tab === "coa" ? "active" : ""}" data-at="coa">Chart of Accounts (${coa.length})</button>
          <button type="button" class="filter-chip ${tab === "journal" ? "active" : ""}" data-at="journal">Journal (${journals.length})</button>
          <button type="button" class="filter-chip ${tab === "summary" ? "active" : ""}" data-at="summary">P&amp;L / Balance Sheet</button>
        </div>
        ${tab === "coa" ? (coa.length ? coa.slice(0, 60).map(a => `
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${esc(a.account_name || a.name)}</div><div class="text-xs muted">${esc(a.account_group || a.type || "")} · ${esc(a.account_type || "")}</div></div><strong>${rupee(a.closing_balance ?? a.balance ?? 0)}</strong></div></div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No ledger accounts yet. Tap + Account to create one.</div>`) : ""}
        ${tab === "journal" ? (journals.length ? journals.slice(0, 50).map(j => `
          <div class="doc-card"><div class="flex-between"><div><div class="fw-700">${esc(j.entry_name || j.journal_no || j.narration || "Journal")}</div><div class="text-xs muted">${esc(j.journal_no || "")} · ${formatDate(j.entry_date)}${j.debit_account_name ? ` · ${esc(j.debit_account_name)} → ${esc(j.credit_account_name || "")}` : ""}</div></div><strong>${rupee(j.amount || j.total_debit || 0)}</strong></div></div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No journal entries yet. Tap + Journal to post one.</div>`) : ""}
        ${tab === "summary" ? `
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Balance Sheet &amp; P&amp;L Overview</h2>
            <div class="list-row"><span>Total Assets</span><strong>${rupee(assets)}</strong></div>
            <div class="list-row"><span>Liabilities &amp; Capital</span><strong>${rupee(liabilities)}</strong></div>
            <div class="list-row"><span>Total Income</span><strong style="color:#16a34a">${rupee(income)}</strong></div>
            <div class="list-row"><span>Total Expenses</span><strong style="color:#dc2626">${rupee(expense)}</strong></div>
            <div class="list-row"><span>Net Profit (Invoices - Expenses)</span><strong style="color:${profitNet >= 0 ? "#16a34a" : "#dc2626"}">${rupee(profitNet)}</strong></div>
          </section>
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">Saved Report Snapshots (${savedReports.length})</h2>
            ${savedReports.length ? savedReports.map(r => `
              <div class="list-row">
                <div><div class="fw-700">${esc(r.report_name)}</div><div class="text-xs muted">${esc(r.reference_no)} · ${esc(r.date_range)}</div></div>
                <span class="chip chip-paid">${esc(r.status || "Generated")}</span>
              </div>
            `).join("") : `<div class="muted text-sm">No snapshots generated yet. Tap + Snapshot above.</div>`}
          </section>
        ` : ""}
      </div>`;
    document.getElementById("accBackBtn").onclick = () => ctx.back();
    container.querySelectorAll("[data-at]").forEach(b => { b.onclick = () => { tab = b.dataset.at; draw(coa, journals, savedReports, profitRows); }; });
    document.getElementById("accTopAddBtn").onclick = async () => {
      if (tab === "coa") {
        openSheet({
          title: "New Ledger Account",
          html: `<form id="coaAddForm">
            <div class="field"><label>Account Name</label><input class="input" name="account_name" required></div>
            <div class="row-2">
              <div class="field"><label>Type</label><select class="select" name="account_type"><option>Asset</option><option>Liability</option><option>Equity</option><option>Income</option><option>Expense</option></select></div>
              <div class="field"><label>Group</label><input class="input" name="account_group" value="General"></div>
            </div>
            <div class="field"><label>Opening Balance (₹)</label><input class="input" type="number" step="0.01" name="opening_balance" value="0"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Create Account</button>
          </form>`,
          onOpen: () => {
            document.getElementById("coaAddForm").onsubmit = async (e) => {
              e.preventDefault();
              await api("/api/chart-of-accounts", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
              closeSheet(); toast("Account added"); load();
            };
          }
        });
      } else if (tab === "journal") {
        openSheet({
          title: "Post Journal Entry",
          html: `<form id="jvAddForm">
            <div class="field"><label>Entry Title</label><input class="input" name="entry_name" value="Adjustment Entry" required></div>
            <div class="row-2">
              <div class="field"><label>Debit Account</label><select class="select" name="debit_account_id">${coa.map(a => `<option value="${a.id}">${esc(a.account_name || a.name)}</option>`).join("")}</select></div>
              <div class="field"><label>Credit Account</label><select class="select" name="credit_account_id">${coa.map(a => `<option value="${a.id}">${esc(a.account_name || a.name)}</option>`).join("")}</select></div>
            </div>
            <div class="row-2">
              <div class="field"><label>Amount (₹)</label><input class="input" type="number" step="0.01" min="0.01" name="amount" required></div>
              <div class="field"><label>Date</label><input class="input" type="date" name="entry_date" value="${today()}"></div>
            </div>
            <div class="field"><label>Narration</label><input class="input" name="narration"></div>
            <button type="submit" class="btn btn-primary" style="width:100%">Post Journal Entry</button>
          </form>`,
          onOpen: () => {
            document.getElementById("jvAddForm").onsubmit = async (e) => {
              e.preventDefault();
              await api("/api/journal-entries", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
              closeSheet(); toast("Journal posted"); load();
            };
          }
        });
      } else {
        await api("/api/accounting-reports", {
          method: "POST",
          body: JSON.stringify({
            report_name: `Financial Statement (${today()})`,
            date_range: `${today()} to ${today()}`,
            data: { assets, liabilities, income, expense, profitNet }
          })
        });
        toast("Accounting snapshot saved");
        load();
      }
    };
  }
  load();
}

export async function renderDigitalSignatureScreen(container, ctx) {
  const b = ctx.boot?.business || {};
  let prof = await api("/api/digital-signature/profile").catch(() => ({}));
  let step = "intro"; // "intro" | "verify"

  function openSignVerifySheet() {
    openSheet({
      title: "Perform Digital Signature",
      html: `
        <form id="dsVerifyForm">
          <div class="field"><label>Authorised Signatory Name (as per Aadhaar)</label><input class="input" name="signer_name" value="${esc(prof.signer_name || b.name || "")}" required></div>
          <div class="row-2">
            <div class="field"><label>Designation</label><input class="input" name="designation" value="${esc(prof.designation || "Proprietor / Director")}"></div>
            <div class="field"><label>Verification Type</label><select class="select" name="id_type"><option ${(prof.id_type || "Aadhaar eSign") === "Aadhaar eSign" ? "selected" : ""}>Aadhaar eSign</option><option ${prof.id_type === "Class-3 USB DSC" ? "selected" : ""}>Class-3 USB DSC</option><option ${prof.id_type === "Authorised Stamp" ? "selected" : ""}>Authorised Stamp</option></select></div>
          </div>
          <div class="field"><label>Aadhaar Last 4 Digits / Masked ID</label><input class="input" name="masked_id" value="${esc(prof.masked_id || "************ 1234")}" placeholder="************ 1234" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;font-weight:600;border-radius:10px">Verify &amp; Sign Demo Invoice</button>
        </form>`,
      onOpen: () => {
        document.getElementById("dsVerifyForm").onsubmit = async (e) => {
          e.preventDefault();
          const data = Object.fromEntries(new FormData(e.target).entries());
          await api("/api/digital-signature/profile", { method: "POST", body: JSON.stringify(data) });
          prof = { ...prof, ...data };
          closeSheet();
          toast("Digital Signature verified & saved");
          step = "intro";
          render();
        };
      }
    });
  }

  function render() {
    const signerDisplay = prof.signer_name || b.name || "Nest Books User";
    const maskedDisplay = prof.masked_id || "************ 1234";
    const stampDate = new Date().toString().replace(/\s*\(.*\)$/, "");

    if (step === "verify") {
      container.innerHTML = `
        <div style="min-height:100vh;background:#fff;display:flex;flex-direction:column">
          <div style="display:flex;align-items:center;justify-content:space-between;padding:12px 16px;background:#fff">
            <button type="button" id="dsVerBackBtn" style="font-size:22px;color:#111827;padding:4px 6px">←</button>
            <button type="button" id="dsVerHelpBtn" style="display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;font-weight:600;color:#111827">
              <span style="background:#f5d061;color:#854d0e;width:20px;height:20px;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;font-weight:800">?</span>
              <span>Help</span>
            </button>
          </div>

          <div style="flex:1;padding:8px 20px 104px;overflow:auto">
            <h1 style="margin:0 0 10px;font-size:24px;line-height:1.25;font-weight:700;color:#111827">Verify Your Name with a Free Digital Signature</h1>
            <p style="margin:0 0 22px;font-size:14.5px;line-height:1.5;color:#4b5563">
              To ensure your Aadhaar name is captured accurately, sign a demo document digitally—quick, secure, and completely free. This helps us verify your details with confidence.
            </p>

            <div style="position:relative;max-width:270px;margin:12px auto 0">
              <div style="position:absolute;inset:6px;background:#e5e7eb;border-radius:4px;transform:rotate(-5deg);box-shadow:0 4px 12px rgba(0,0,0,0.08)"></div>
              <div style="position:absolute;inset:4px;background:#f3f4f6;border-radius:4px;transform:rotate(4deg);box-shadow:0 4px 12px rgba(0,0,0,0.08)"></div>
              <div style="position:relative;background:#fff;border:1px solid #cbd5e1;padding:10px;border-radius:3px;box-shadow:0 10px 24px rgba(15,23,42,0.12);font-size:7.5px;color:#111827;line-height:1.35">
                <div style="text-align:center;font-size:6px;color:#64748b;margin-bottom:4px">Thank you for doing business with us</div>
                <div style="border:1px solid #1e293b">
                  <div style="padding:5px 6px;border-bottom:1px solid #1e293b">
                    <div style="font-weight:800;font-size:9px">${esc(b.name || "Demo")}</div>
                    <div style="color:#475569">${esc(b.state || "Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;text-align:center;font-weight:800;padding:3px;border-bottom:1px solid #1e293b;font-size:8.5px">TAX INVOICE</div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b;padding:4px 6px;gap:4px">
                    <div><div>Invoice Number : INV1</div><div>Invoice Date : 07-12-2026</div><div>State : ${esc(b.state || "Andhra Pradesh")}</div></div>
                    <div><div>Date Of Supply : 07-12-2026</div><div>Reverse Charge : NO</div></div>
                  </div>
                  <div style="display:grid;grid-template-columns:1fr 1fr;border-bottom:1px solid #1e293b">
                    <div style="padding:4px 6px;border-right:1px solid #1e293b"><strong>Details of Receiver | Billed to:</strong><br>Name : Demo<br>State : ${esc(b.state || "Andhra Pradesh")}</div>
                    <div style="padding:4px 6px"><strong>Details of Consignee | Shipped to:</strong><br>Name : Demo<br>State : ${esc(b.state || "Andhra Pradesh")}</div>
                  </div>
                  <div style="background:#dbeafe;display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;font-weight:700;border-bottom:1px solid #1e293b;padding:3px 4px">
                    <span>Sr.</span><span>Name of Product</span><span>QTY</span><span>Unit</span><span>Rate</span><span style="text-align:right">Total</span>
                  </div>
                  <div style="display:grid;grid-template-columns:22px 1fr 28px 28px 34px 36px;padding:4px;min-height:90px;border-bottom:1px solid #1e293b">
                    <span>1</span><span>Demo Product</span><span>1</span><span>PCS</span><span>0.00</span><span style="text-align:right">₹0.00</span>
                  </div>
                  <div style="display:grid;grid-template-columns:1.2fr 1fr;padding:5px 6px">
                    <div><strong>Terms And Conditions</strong><br>1. Demo terms<br>2. Subject to jurisdiction</div>
                    <div style="text-align:right"><strong>Total : ₹0.00</strong><div style="margin-top:14px">For, ${esc(b.name || "Nest Books")}</div><div style="margin-top:10px;color:#475569">Authorised Signatory</div></div>
                  </div>
                </div>
                <div style="text-align:center;font-size:6px;color:#475569;margin-top:4px">Document Made From <strong>Nest Books</strong></div>
              </div>
            </div>
          </div>

          <div class="ref-sticky-footer">
            <button type="button" class="btn btn-primary" id="dsPerformBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">Perform Digital Signature</button>
          </div>
        </div>`;

      document.getElementById("dsVerBackBtn").onclick = () => { step = "intro"; render(); };
      document.getElementById("dsVerHelpBtn").onclick = () => {
        openSheet({
          title: "Digital Signature Help",
          html: `<p class="text-sm" style="line-height:1.6;color:#334155">Use your own Aadhaar / Authorised Signatory details to verify your name on a demo document. Once verified, your digital signature details automatically appear on invoice PDFs when Signature is enabled.</p>`
        });
      };
      document.getElementById("dsPerformBtn").onclick = openSignVerifySheet;
      return;
    }

    container.innerHTML = `
      <div style="min-height:100vh;background:#f8f7f2;display:flex;flex-direction:column">
        <div style="background:linear-gradient(180deg,#d4bc70 0%,#e9dcb3 65%,#f8f7f2 100%);padding:14px 16px 18px;position:relative">
          <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px">
            <button type="button" id="dsBackBtn" style="font-size:22px;color:#111827;width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.45);display:inline-flex;align-items:center;justify-content:center">←</button>
            ${prof.signer_name ? `<span style="background:#dcfce7;color:#166534;font-size:11px;font-weight:700;padding:4px 10px;border-radius:999px">✓ Verified</span>` : ""}
          </div>
          <div style="display:flex;justify-content:center;margin:6px 0 14px">
            <div style="width:68px;height:68px;border-radius:14px;background:#fefce8;border:1px solid rgba(255,255,255,0.8);box-shadow:0 8px 20px rgba(0,0,0,0.08);display:flex;align-items:center;justify-content:center;font-size:34px">📜</div>
          </div>
          <div style="display:flex;align-items:center;gap:8px;font-size:15px;color:#3f3f46;margin-bottom:8px">
            <span style="font-size:20px">🎉</span>
            <span>Enjoy 3 Free Promo Credits!</span>
          </div>
          <h1 style="margin:0;font-size:25px;font-weight:500;color:#27272a">Set Up Digital Signature</h1>
        </div>

        <div style="padding:4px 16px 132px;flex:1">
          <div style="background:#fff;border-radius:16px;padding:18px 16px;box-shadow:0 4px 16px rgba(15,23,42,0.05)">
            <div style="font-size:16px;font-weight:700;color:#111827;margin-bottom:14px">Why Digital Signature?</div>

            <div style="background:#fef3c7;border:1.5px dashed #eab308;border-radius:14px;padding:18px 16px;margin-bottom:18px;display:flex;justify-content:center">
              <div style="background:#fff;padding:14px 16px;border-radius:6px;position:relative;overflow:hidden;min-width:210px;box-shadow:0 2px 8px rgba(0,0,0,0.05)">
                <svg viewBox="0 0 100 100" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:96px;height:96px;opacity:0.85;pointer-events:none">
                  <path d="M22 54 L42 74 L78 24" fill="none" stroke="#22c55e" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                <div style="position:relative;z-index:1;font-family:Georgia,serif;font-style:italic;font-size:11px;line-height:1.45;color:#111827">
                  <div>Digitally Signed by</div>
                  <div>Name : ${esc(signerDisplay)}</div>
                  <div>Aadhaar No : ${esc(maskedDisplay)}</div>
                  <div>Digitally signed via Nest Books</div>
                  <div>Date : ${esc(prof.signer_name ? stampDate : "Fri Jul 23 11:45:30 IST 2025")}</div>
                </div>
              </div>
            </div>

            <div style="display:flex;flex-direction:column;gap:14px">
              ${[
                ["Enhanced Security", "They protect documents from unauthorized alterations."],
                ["Fraud Prevention", "Digital signatures are backed by unique digital identities, making them highly secure and reducing the risk of forgery."],
                ["Legal Validity", "Digital signatures hold legal validity and are widely accepted."]
              ].map(([t, d]) => `
                <div style="display:flex;align-items:flex-start;gap:10px">
                  <span style="color:#64748b;font-weight:700;font-size:14px;margin-top:1px">✓</span>
                  <div>
                    <div style="font-size:15px;font-weight:700;color:#1e293b">${t}</div>
                    <div style="font-size:13.5px;color:#64748b;margin-top:3px;line-height:1.45">${d}</div>
                  </div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>

        <div class="ref-sticky-footer" style="padding:12px 16px 14px">
          <button type="button" class="btn btn-primary" id="dsSetupStartBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${prof.signer_name ? "Update Digital Signature" : "Set Up Digital Signature"}
          </button>
          <div style="display:flex;align-items:center;gap:10px;margin-top:10px;font-size:12px;color:#475569;line-height:1.35">
            <span style="width:20px;height:20px;border-radius:50%;background:#6b7280;color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">i</span>
            <span>Always use your own Aadhaar details when performing a digital signature.</span>
          </div>
        </div>
      </div>`;

    document.getElementById("dsBackBtn").onclick = () => ctx.back();
    document.getElementById("dsSetupStartBtn").onclick = () => { step = "verify"; render(); };
  }

  render();
}

export async function renderStaffScreen(container, ctx) {
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff</h1></div><button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("stfBackBtn").onclick = () => ctx.back();
    const res = await api("/api/staff");
    const rows = res.rows || [];
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="stfBackBtn">←</button><h1>Manage Staff (${rows.length})</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="stfAddBtn">+ Add</button>
      </div>
      <div class="page-body">
        ${rows.length ? rows.map(s => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(s.name)}</div><div class="text-xs muted">${esc(s.mobile)} ${s.email ? `· ${esc(s.email)}` : ""}</div></div>
              <div style="text-align:right"><span class="chip chip-paid">${esc(s.role)}</span></div>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-outline btn-sm stf-edit-btn" data-id="${s.id}">Edit / Role</button>
              <button type="button" class="btn btn-danger btn-sm stf-del-btn" data-id="${s.id}">Remove</button>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No staff members added yet.</div>`}
      </div>`;
    document.getElementById("stfBackBtn").onclick = () => ctx.back();
    const openStaffForm = (existing = null) => {
      openSheet({
        title: existing ? `Edit ${existing.name}` : "Add Staff & Login Access",
        html: `<form id="stfForm">
          <div class="field"><label>Name</label><input class="input" name="name" value="${esc(existing?.name || "")}" required></div>
          <div class="row-2"><div class="field"><label>Mobile</label><input class="input" name="mobile" value="${esc(existing?.mobile || "")}" required></div><div class="field"><label>Email</label><input class="input" name="email" type="email" value="${esc(existing?.email || "")}"></div></div>
          <div class="field"><label>Role</label><select class="select" name="role">${["Staff", "Accountant", "Manager", "Viewer", "Owner"].map(r => `<option ${(existing?.role || "Staff") === r ? "selected" : ""}>${r}</option>`).join("")}</select></div>
          <div class="field"><label>${existing ? "New Password (Optional)" : "App Login Password (Optional, min 6 chars)"}</label><input class="input" name="password" type="password" minlength="6" placeholder="Leave blank to keep unchanged"></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Staff Member</button>
        </form>`,
        onOpen: () => {
          document.getElementById("stfForm").onsubmit = async (e) => {
            e.preventDefault();
            const body = Object.fromEntries(new FormData(e.target).entries());
            if (!body.password) delete body.password;
            if (existing) await api(`/api/staff/${existing.id}`, { method: "PUT", body: JSON.stringify(body) });
            else await api("/api/staff", { method: "POST", body: JSON.stringify(body) });
            closeSheet(); toast("Staff saved"); load();
          };
        }
      });
    };
    document.getElementById("stfAddBtn").onclick = () => openStaffForm(null);
    container.querySelectorAll(".stf-edit-btn").forEach(b => {
      b.onclick = () => {
        const s = rows.find(x => String(x.id) === b.dataset.id);
        if (s) openStaffForm(s);
      };
    });
    container.querySelectorAll(".stf-del-btn").forEach(b => {
      b.onclick = async () => { await api(`/api/staff/${b.dataset.id}`, { method: "DELETE" }); toast("Staff removed"); load(); };
    });
  }
  load();
}

export async function renderGstFilingScreen(container, ctx) {
  let tab = "records";
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("gstBackBtn").onclick = () => ctx.back();
    const [session, records, rec] = await Promise.all([
      api("/api/gst-filing/session").catch(() => null),
      api("/api/gst-filing/records").catch(() => []),
      api("/api/gst-filing/reconcile").catch(() => ({ summary: {}, rows: [] }))
    ]);
    draw(session, Array.isArray(records) ? records : [], rec);
  }

  function draw(session, records, rec) {
    const recRows = rec.rows || [];
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="gstBackBtn">←</button><h1>GST Filing &amp; Reconciliation</h1></div>
        <button type="button" class="btn btn-sm btn-dark" id="gstAddRecBtn">+ GSTR Row</button>
      </div>
      <div class="page-body">
        <section class="section-card">
          <div class="flex-between">
            <div><div class="fw-700">GST Portal Session</div><div class="text-xs muted">${session?.gstin ? `GSTIN ${esc(session.gstin)} · User: ${esc(session.username)}` : "Connect GST Portal Credentials"}</div></div>
            <button type="button" class="btn btn-outline btn-sm" id="gstConnBtn">${session?.connected ? "Connected ✓" : "Link Portal"}</button>
          </div>
          <p class="text-xs muted" style="margin:6px 0 0">Note: Live GSTN OTP API requires an authorized GSP provider credential. Local GSTR-2A/2B records reconcile directly against your Purchases.</p>
        </section>
        <div class="filter-chips">
          <button type="button" class="filter-chip ${tab === "records" ? "active" : ""}" data-gt="records">GSTR-2A / 2B (${records.length})</button>
          <button type="button" class="filter-chip ${tab === "reconcile" ? "active" : ""}" data-gt="reconcile">Reconciliation (${recRows.length})</button>
        </div>
        ${tab === "records" ? (records.length ? records.map(r => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.supplier_name || r.supplier_gstin)}</div><div class="text-xs muted">${esc(r.return_type)} · ${esc(r.invoice_number)} · ${formatDate(r.invoice_date)}</div></div>
              <div style="text-align:right"><strong>${rupee(r.taxable_amount ?? r.taxable_value ?? 0)}</strong><div class="text-xs muted">Tax ${rupee(r.total_tax ?? 0)}</div></div>
            </div>
            <div style="text-align:right"><button type="button" class="text-xs fw-700 gst-del-rec" data-id="${r.id}" style="color:#dc2626">Remove</button></div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">No GSTR-2A/2B portal rows saved yet. Tap + GSTR Row to add.</div>`) : `
          <section class="section-card">
            <h2 class="section-title" style="margin-bottom:8px">ITC Match Summary</h2>
            <div class="list-row"><span>Matched Bills</span><strong style="color:#16a34a">${rec.summary?.matched ?? 0}</strong></div>
            <div class="list-row"><span>Mismatch / Review</span><strong style="color:#d97706">${rec.summary?.mismatch ?? rec.summary?.mismatched ?? 0}</strong></div>
            <div class="list-row"><span>Missing in Books / Portal</span><strong style="color:#dc2626">${rec.summary?.missing ?? ((rec.summary?.missing_in_books ?? 0) + (rec.summary?.missing_in_portal ?? 0))}</strong></div>
          </section>
          ${recRows.slice(0, 40).map(r => `
            <div class="doc-card">
              <div class="doc-card-top">
                <div><div class="fw-700">${esc(r.supplier_name || r.supplier_gstin || "-")}</div><div class="text-xs muted">${esc(r.invoice_number)} · Portal ${rupee(r.portal_tax || 0)} vs Books ${rupee(r.books_tax || 0)}</div></div>
                <span class="${statusChipClass(r.status === "Matched" ? "Paid" : "Cancelled")}">${esc(r.status)}</span>
              </div>
            </div>`).join("")}
        `}
      </div>`;
    document.getElementById("gstBackBtn").onclick = () => ctx.back();
    container.querySelectorAll("[data-gt]").forEach(b => { b.onclick = () => { tab = b.dataset.gt; draw(session, records, rec); }; });
    document.getElementById("gstConnBtn").onclick = () => {
      openSheet({
        title: "GST Portal Session Details",
        html: `<form id="gstSessForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${esc(session?.gstin || ctx.boot?.business?.gstin || "")}" required></div>
          <div class="field"><label>GST Portal Username</label><input class="input" name="username" value="${esc(session?.username || "")}" required></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Portal Session</button>
        </form>`,
        onOpen: () => {
          document.getElementById("gstSessForm").onsubmit = async (e) => {
            e.preventDefault();
            await api("/api/gst-filing/session", { method: "POST", body: JSON.stringify({ ...Object.fromEntries(new FormData(e.target).entries()), connected: true }) });
            closeSheet(); toast("GST session saved"); load();
          };
        }
      });
    };
    document.getElementById("gstAddRecBtn").onclick = () => {
      openSheet({
        title: "Add GSTR-2A / 2B Record",
        html: `<form id="gstRecForm">
          <div class="row-2"><div class="field"><label>Return Type</label><select class="select" name="return_type"><option>GSTR2B</option><option>GSTR2A</option></select></div><div class="field"><label>Period (YYYY-MM)</label><input class="input" name="period" value="${today().slice(0, 7)}"></div></div>
          <div class="row-2"><div class="field"><label>Supplier Name</label><input class="input" name="supplier_name" required></div><div class="field"><label>Supplier GSTIN</label><input class="input" name="supplier_gstin"></div></div>
          <div class="row-2"><div class="field"><label>Invoice Number</label><input class="input" name="invoice_number" required></div><div class="field"><label>Invoice Date</label><input class="input" type="date" name="invoice_date" value="${today()}"></div></div>
          <div class="row-2"><div class="field"><label>Taxable Amount</label><input class="input" type="number" step="0.01" name="taxable_amount" required></div><div class="field"><label>Total Tax (ITC)</label><input class="input" type="number" step="0.01" name="total_tax" required></div></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Record &amp; Reconcile</button>
        </form>`,
        onOpen: () => {
          document.getElementById("gstRecForm").onsubmit = async (e) => {
            e.preventDefault();
            await api("/api/gst-filing/records", { method: "POST", body: JSON.stringify(Object.fromEntries(new FormData(e.target).entries())) });
            closeSheet(); toast("Record added"); load();
          };
        }
      });
    };
    container.querySelectorAll(".gst-del-rec").forEach(b => {
      b.onclick = async () => { await api(`/api/gst-filing/records/${b.dataset.id}`, { method: "DELETE" }); toast("Removed"); load(); };
    });
  }
  load();
}

export async function renderTaxSettingsScreen(container, ctx) {
  const cfg = await api("/api/tax-settings");
  container.innerHTML = `
    <div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="taxBackBtn">←</button><h1>Tax &amp; Auto-Sync Settings</h1></div></div>
    <div class="page-body">
      <section class="section-card">
        <form id="mobTaxForm">
          <div class="field"><label>GSTIN</label><input class="input" name="gstin" value="${esc(cfg.gstin || "")}" placeholder="27AAB..."></div>
          <div class="field"><label>PAN</label><input class="input" name="pan" value="${esc(cfg.pan || "")}"></div>
          <div class="list-row"><span>Tax-Inclusive Pricing Default</span><label class="switch"><input type="checkbox" name="tax_inclusive_default" ${Number(cfg.tax_inclusive_default) ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="list-row"><span>Invoice Auto-Sync Enabled</span><label class="switch"><input type="checkbox" name="invoice_autosync" ${Number(cfg.invoice_autosync) ? "checked" : ""}><span class="slider"></span></label></div>
          <div class="field" style="margin-top:10px"><label>Default Invoice Terms</label><textarea class="textarea" name="terms_conditions">${esc(cfg.terms_conditions || "")}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Tax Settings</button>
        </form>
      </section>
    </div>`;
  document.getElementById("taxBackBtn").onclick = () => ctx.back();
  document.getElementById("mobTaxForm").onsubmit = async (e) => {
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
    toast("Tax settings synced");
    await ctx.reloadBoot();
  };
}

export async function renderRestoreDeletedScreen(container, ctx) {
  async function load() {
    container.innerHTML = `<div class="sub-header yellow-top"><div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs</h1></div></div><div class="page-body">${skeletonCards(3)}</div>`;
    document.getElementById("resBackBtn").onclick = () => ctx.back();
    const rows = await api("/api/deleted-documents");
    container.innerHTML = `
      <div class="sub-header yellow-top">
        <div class="sub-header-left"><button type="button" class="icon-btn-circle" id="resBackBtn">←</button><h1>Restore Deleted Docs (${rows.length})</h1></div>
        ${rows.length ? `<button type="button" class="btn btn-sm btn-dark" id="resAllBtn">Restore All</button>` : ""}
      </div>
      <div class="page-body">
        ${rows.length ? rows.map(r => `
          <div class="doc-card">
            <div class="doc-card-top">
              <div><div class="fw-700">${esc(r.doc_type)} · ${esc(r.doc_number)}</div><div class="text-xs muted">${esc(r.party_name || "-")} · Deleted ${formatDate(r.deleted_date)}</div></div>
              <strong>${rupee(r.amount || 0)}</strong>
            </div>
            <div class="doc-actions-row">
              <button type="button" class="btn btn-primary btn-sm res-ok-btn" data-id="${r.id}">Restore</button>
              <button type="button" class="btn btn-danger btn-sm res-perm-btn" data-id="${r.id}">Delete Forever</button>
            </div>
          </div>
        `).join("") : `<div class="section-card muted" style="text-align:center">Trash is empty. Deleted invoices, purchases and quotations appear here.</div>`}
      </div>`;
    document.getElementById("resBackBtn").onclick = () => ctx.back();
    const ra = document.getElementById("resAllBtn");
    if (ra) {
      ra.onclick = async () => {
        await api("/api/deleted-documents/restore-bulk", { method: "POST", body: JSON.stringify({ ids: rows.map(r => r.id) }) });
        toast("All documents restored");
        await ctx.reloadBoot();
        load();
      };
    }
    container.querySelectorAll(".res-ok-btn").forEach(b => {
      b.onclick = async () => { await api(`/api/deleted-documents/${b.dataset.id}/restore`, { method: "POST", body: "{}" }); toast("Document restored & synced"); await ctx.reloadBoot(); load(); };
    });
    container.querySelectorAll(".res-perm-btn").forEach(b => {
      b.onclick = async () => { await api(`/api/deleted-documents/${b.dataset.id}`, { method: "DELETE" }); toast("Removed permanently"); load(); };
    });
  }
  load();
}
