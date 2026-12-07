import { api } from "../core/api.js";
import { esc, rupee, formatDate, today, openSheet, closeSheet, toast } from "../core/utils.js";
import { openPartyListsOverlay } from "./invoiceForm.js";

function loadSavedAccounts(biz = {}) {
  let list = [];
  try { list = JSON.parse(localStorage.getItem("nb_bank_accounts") || "[]"); } catch { list = []; }
  if (!list.length && (biz.bank_name || biz.bank_details || biz.upi_id)) {
    list.push({
      id: "default_biz",
      bank_name: biz.bank_name || "Primary Business Account",
      account_holder: biz.name || "",
      account_no: biz.bank_account || "",
      ifsc: biz.ifsc || "",
      upi_id: biz.upi_id || "",
      branch: ""
    });
  }
  return list;
}

function saveBankAccountItem(acc, biz) {
  const list = loadSavedAccounts(biz).filter(a => a.id !== "default_biz");
  list.unshift({ id: `acc_${Date.now()}`, ...acc });
  localStorage.setItem("nb_bank_accounts", JSON.stringify(list));
  return list;
}

export function openAddBankAccountOverlay(ctx, onSaved) {
  const biz = ctx.boot?.business || {};
  const ov = document.createElement("div");
  ov.className = "ref-overlay-page";
  ov.innerHTML = `
    <div class="ref-overlay-header">
      <div style="display:flex;align-items:center;gap:12px">
        <button type="button" id="abBackBtn" style="font-size:22px;color:#111827">←</button>
        <h2 style="margin:0;font-size:19px;font-weight:500">Add Bank Account</h2>
      </div>
    </div>
    <div class="ref-overlay-body" style="padding:70px 16px 96px;background:#fff">
      <div style="font-size:15px;font-weight:600;color:#64748b;margin-bottom:14px">Account Details</div>
      <form id="addBankForm" style="display:flex;flex-direction:column;gap:14px">
        <input class="input" id="abIfsc" placeholder="IFSC Code" style="height:50px;border-radius:8px">
        <input class="input" id="abBankName" placeholder="Bank name *" style="height:50px;border-radius:8px" required>
        <input class="input" id="abHolder" value="${esc(biz.name || "")}" placeholder="Account Holder Name" style="height:50px;border-radius:8px">
        <input class="input" id="abAccNo" placeholder="Account Number" style="height:50px;border-radius:8px">
        <div>
          <input class="input" id="abUpi" placeholder="Enter UPI ID" style="height:50px;border-radius:8px">
          <div class="text-xs muted" style="margin-top:6px;line-height:1.4">
            Enter UPI ID to show UPI Payment QR Code in Invoice PDF
          </div>
        </div>
        <input class="input" id="abBranch" placeholder="Branch Name" style="height:50px;border-radius:8px">
        <div class="flex-between" style="padding:6px 0;font-size:16px;font-weight:600;color:#111827">
          <span>Additional Details</span><span>⌄</span>
        </div>
      </form>
    </div>
    <div class="ref-sticky-footer">
      <button type="button" class="btn btn-primary" id="abSaveBtn" style="width:100%;min-height:48px;font-size:16px;font-weight:700;border-radius:10px">Save</button>
    </div>`;

  document.body.appendChild(ov);

  ov.querySelector("#abBackBtn").onclick = () => ov.remove();
  ov.querySelector("#abSaveBtn").onclick = async () => {
    const bank_name = ov.querySelector("#abBankName").value.trim();
    if (!bank_name) return toast("Bank name is required");
    const acc = {
      ifsc: ov.querySelector("#abIfsc").value.trim().toUpperCase(),
      bank_name,
      account_holder: ov.querySelector("#abHolder").value.trim(),
      account_no: ov.querySelector("#abAccNo").value.trim(),
      upi_id: ov.querySelector("#abUpi").value.trim(),
      branch: ov.querySelector("#abBranch").value.trim()
    };
    saveBankAccountItem(acc, biz);
    try {
      const bankSummary = `Bank: ${acc.bank_name}${acc.account_no ? ` | A/C: ${acc.account_no}` : ""}${acc.ifsc ? ` | IFSC: ${acc.ifsc}` : ""}`;
      await api("/api/business", {
        method: "PUT",
        body: JSON.stringify({
          ...biz,
          bank_details: bankSummary,
          upi_id: acc.upi_id || biz.upi_id || ""
        })
      });
      await ctx.reloadBoot();
    } catch { /* keep local bank account saved */ }
    ov.remove();
    toast("Bank account saved");
    if (onSaved) onSaved(acc);
  };
}

export async function renderReceiptCreateScreen(container, ctx, opts = {}) {
  const partyType = opts.partyType || "customer";
  const isSeller = partyType === "supplier";
  const biz = ctx.boot?.business || {};
  let existingPayments = [];
  let docsList = [];
  try {
    const [pays, docs] = await Promise.all([
      api(`/api/payments?party_type=${partyType}`),
      api(isSeller ? "/api/purchases" : "/api/invoices")
    ]);
    existingPayments = pays || [];
    docsList = docs || [];
  } catch { /* fallback */ }

  const nextNo = String((existingPayments.length || 0) + 1);
  const state = {
    prefix: "",
    number: nextNo,
    payment_date: today(),
    customer_id: "",
    amount: "",
    mode: "Cash",
    account: "",
    notes: ""
  };
  let saving = false;

  function getPartyBalance(partyId) {
    if (!partyId) return 0;
    return docsList
      .filter(d => String(isSeller ? d.supplier_id : d.customer_id) === String(partyId) && d.status !== "Cancelled")
      .reduce((sum, d) => sum + Math.max(0, Number(d.grand_total || 0) - Number(d.paid_amount || 0)), 0);
  }

  function render() {
    const curBiz = ctx.boot?.business || biz;
    const parties = isSeller ? (ctx.boot?.suppliers || []) : (ctx.boot?.customers || []);
    const selBuyer = parties.find(c => String(c.id) === String(state.customer_id));
    const partyBal = getPartyBalance(state.customer_id);
    const collected = Math.max(0, Number(state.amount || 0));
    const advanceAmt = Math.max(0, collected - partyBal);
    const newPartyBal = partyBal - collected;
    const accounts = loadSavedAccounts(curBiz);
    const voucherNoDisplay = `${state.prefix || ""}${state.number || "1"}`;
    const modes = [
      ["Cash", "💵"],
      ["Cheque", "🏛"],
      ["Net Banking", "🏛"],
      ["UPI", "📱"],
      ["Card", "💳"]
    ];

    container.innerHTML = `
      <div class="sub-header yellow-top" style="justify-content:space-between">
        <div class="sub-header-left">
          <button type="button" class="icon-btn-circle" id="recBackBtn">←</button>
          <h1>${isSeller ? "Create Payment Made" : "Create Receipt"}</h1>
        </div>
        ${selBuyer && collected > 0 ? `<button type="button" id="recTopSaveBtn" style="font-size:15px;font-weight:700;color:#111827;padding:4px 8px">Save</button>` : ""}
      </div>

      <div class="ref-create-scroll" style="padding-bottom:128px">
        <!-- Voucher No & Date -->
        <div class="ref-block">
          <button type="button" class="flex-between" id="recMetaBtn" style="width:100%;text-align:left">
            <div>
              <div style="font-weight:700;color:#1e3a8a;font-size:15px">${esc(voucherNoDisplay)}</div>
              <div class="text-xs muted" style="display:flex;align-items:center;gap:6px;margin-top:4px">
                <span>📅</span><span>${formatDate(state.payment_date)}</span>
              </div>
            </div>
            <span style="font-size:20px;color:#475569">›</span>
          </button>
        </div>

        <!-- Buyer Details -->
        <div class="ref-block">
          <div class="flex-between">
            <div style="display:flex;align-items:center;gap:8px;font-size:15px;font-weight:500;color:#111827">
              <span>👤</span><span>${isSeller ? "Seller Details" : "Buyer Details"}</span>
            </div>
            ${selBuyer ? `<button type="button" class="btn-pill-indigo" id="recPickBuyerBtn">🔄 Change</button>` : ""}
          </div>
          ${selBuyer ? `
            <div style="margin-top:4px">
              <div class="fw-700" style="font-size:16px;color:#111827">${esc(selBuyer.name)}</div>
              <div class="text-sm muted" style="margin-top:4px">
                Party Balance: <strong style="color:#15803d">↙ ${rupee(partyBal)}</strong>
              </div>
            </div>
          ` : `
            <button type="button" class="btn-soft-yellow" id="recPickBuyerBtn" style="width:100%">+ &nbsp; ${isSeller ? "Add Seller" : "Select Buyer"}</button>
          `}
        </div>

        <!-- Amount Collected & Mode -->
        <div class="ref-block">
          <div style="position:relative">
            <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:16px;font-weight:700;color:#111827">₹</span>
            <input class="input" id="recAmountInp" type="number" step="0.01" min="0" value="${esc(state.amount)}" placeholder="Amount Collected" style="height:50px;padding-left:34px;border-radius:8px;border-color:#94a3b8;font-size:15px;font-weight:600">
          </div>

          <div style="display:flex;gap:10px;overflow-x:auto;padding:4px 0">
            ${modes.map(([m, ico]) => {
              const active = state.mode === m;
              return `
                <button type="button" class="rec-mode-pill" data-mode="${m}" style="display:inline-flex;align-items:center;gap:6px;padding:8px 14px;border-radius:999px;border:1.5px solid ${active ? "#31398c" : "#cbd5e1"};background:${active ? "#eef2ff" : "#fff"};color:#111827;font-weight:${active ? "700" : "500"};font-size:13px;white-space:nowrap;flex-shrink:0">
                  <span>${ico}</span><span>${m}</span>
                </button>`;
            }).join("")}
          </div>

          <select class="select" id="recAccountSel" style="height:50px;border-radius:8px;border-color:#94a3b8;font-size:15px">
            <option value="">Account</option>
            ${accounts.map(a => {
              const label = `${a.bank_name}${a.account_no ? ` (${a.account_no.slice(-4)})` : ""}`;
              return `<option value="${esc(label)}" ${state.account === label ? "selected" : ""}>${esc(label)}</option>`;
            }).join("")}
            <option value="__ADD_NEW__">+ Add Bank Account</option>
          </select>
        </div>

        <!-- Totals & Notes -->
        <div style="padding:8px 16px;display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${collected > 0 ? `
            ${advanceAmt > 0 ? `<div style="display:flex;gap:18px;font-size:14px;color:#475569"><span>Advance Amount:</span><span>${rupee(advanceAmt)}</span></div>` : ""}
            <div style="display:flex;gap:18px;font-size:15px;font-weight:700;color:#111827"><span>Total Payment:</span><span>${rupee(collected)}</span></div>
          ` : ""}
          <button type="button" id="recAddNotesBtn" style="color:#31398c;font-weight:600;font-size:14px;margin-top:4px">
            ${state.notes ? `📝 ${esc(state.notes)}` : "+ Add Notes/Remarks"}
          </button>
        </div>
      </div>

      ${selBuyer || collected > 0 ? `
        <div class="ref-sticky-footer">
          <div style="display:flex;justify-content:center;align-items:center;gap:8px;margin-bottom:8px;font-size:14px">
            <span style="color:#475569">New Party Balance</span>
            <strong style="color:${newPartyBal < 0 ? "#dc2626" : "#15803d"}">${newPartyBal < 0 ? "↗" : "↙"} ${rupee(Math.abs(newPartyBal))}</strong>
          </div>
          <button type="button" class="btn btn-primary" id="recSaveBtn" style="width:100%;min-height:48px;font-size:15px;font-weight:600;border-radius:10px">
            ${isSeller ? "Save Payment Made" : "Save Receipt"}
          </button>
        </div>
      ` : ""}
    `;

    document.getElementById("recBackBtn").onclick = () => ctx.back();
    document.getElementById("recPickBuyerBtn").onclick = () => openPartyListsOverlay(ctx, (c) => {
      state.customer_id = c.id;
      render();
    }, { mode: isSeller ? "seller" : "buyer" });

    document.getElementById("recMetaBtn").onclick = () => openSheet({
      title: "Voucher Details",
      html: `
        <form id="recMetaForm">
          <div style="font-size:13px;font-weight:600;color:#475569;margin-bottom:6px">${isSeller ? "Payment Number" : "Receipt Number"}</div>
          <div class="row-2" style="margin-bottom:12px">
            <select class="select" id="rmPrefix">
              <option value="" ${!state.prefix ? "selected" : ""}>${isSeller ? "Ex: PM" : "Ex: REC"}</option>
              <option value="${isSeller ? "PM-" : "REC-"}" ${state.prefix === (isSeller ? "PM-" : "REC-") ? "selected" : ""}>${isSeller ? "PM-" : "REC-"}</option>
              <option value="${isSeller ? "PV-" : "PR-"}" ${state.prefix === (isSeller ? "PV-" : "PR-") ? "selected" : ""}>${isSeller ? "PV-" : "PR-"}</option>
            </select>
            <input class="input" id="rmNum" value="${esc(state.number)}" required>
          </div>
          <div class="field">
            <label>${isSeller ? "Payment Date" : "Receipt Date"}</label>
            <input class="input" type="date" id="rmDate" value="${esc(state.payment_date)}" required>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;min-height:46px;font-size:15px;border-radius:10px">Save</button>
        </form>`,
      onOpen: () => {
        document.getElementById("recMetaForm").onsubmit = (e) => {
          e.preventDefault();
          state.prefix = document.getElementById("rmPrefix").value;
          state.number = document.getElementById("rmNum").value.trim() || state.number;
          state.payment_date = document.getElementById("rmDate").value || state.payment_date;
          closeSheet();
          render();
        };
      }
    });

    document.getElementById("recAmountInp").oninput = (e) => {
      state.amount = e.target.value;
    };
    document.getElementById("recAmountInp").onblur = () => render();

    container.querySelectorAll(".rec-mode-pill").forEach(btn => {
      btn.onclick = () => { state.mode = btn.dataset.mode; render(); };
    });

    document.getElementById("recAccountSel").onchange = (e) => {
      if (e.target.value === "__ADD_NEW__") {
        e.target.value = state.account;
        openAddBankAccountOverlay(ctx, (acc) => {
          state.account = `${acc.bank_name}${acc.account_no ? ` (${acc.account_no.slice(-4)})` : ""}`;
          render();
        });
        return;
      }
      state.account = e.target.value;
    };

    document.getElementById("recAddNotesBtn").onclick = () => openSheet({
      title: "Notes / Remarks",
      html: `
        <form id="recNoteForm">
          <div class="field"><textarea class="input" id="recNoteInp" rows="3" placeholder="Cheque no, transaction ID, remarks...">${esc(state.notes)}</textarea></div>
          <button type="submit" class="btn btn-primary" style="width:100%">Save Notes</button>
        </form>`,
      onOpen: () => {
        document.getElementById("recNoteForm").onsubmit = (e) => {
          e.preventDefault();
          state.notes = document.getElementById("recNoteInp").value.trim();
          closeSheet();
          render();
        };
      }
    });

    const handleSave = async () => {
      if (saving) return;
      if (!state.customer_id) return toast(isSeller ? "Select a Seller first" : "Select a Buyer first");
      const amt = Number(document.getElementById("recAmountInp")?.value || state.amount || 0);
      if (!(amt > 0)) return toast("Enter Amount");
      saving = true;
      try {
        const unpaidDoc = docsList.find(d => String(isSeller ? d.supplier_id : d.customer_id) === String(state.customer_id) && (Number(d.grand_total || 0) - Number(d.paid_amount || 0)) > 0);
        const payload = {
          party_type: partyType,
          party_id: Number(state.customer_id),
          amount: amt,
          payment_date: state.payment_date,
          mode: state.mode,
          reference: `${state.prefix || ""}${state.number || "1"}`,
          notes: [state.notes, state.account ? `Account: ${state.account}` : ""].filter(Boolean).join(" | "),
          document_id: unpaidDoc ? Number(unpaidDoc.id) : undefined
        };
        await api("/api/payments", { method: "POST", body: JSON.stringify(payload) });
        await ctx.reloadBoot();
        toast(isSeller ? "Payment Made saved" : "Payment Receipt saved");
        ctx.navigate(isSeller ? "payments-made" : "payment-receipts");
      } catch (err) {
        toast(err.message || "Could not save receipt");
      } finally {
        saving = false;
      }
    };

    const topSave = document.getElementById("recTopSaveBtn");
    if (topSave) topSave.onclick = handleSave;
    const footSave = document.getElementById("recSaveBtn");
    if (footSave) footSave.onclick = handleSave;
  }

  render();
}
