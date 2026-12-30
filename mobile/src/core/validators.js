export const STATE_CODE_MAP = {
  "Jammu and Kashmir": "01",
  "Himachal Pradesh": "02",
  "Punjab": "03",
  "Chandigarh": "04",
  "Uttarakhand": "05",
  "Haryana": "06",
  "Delhi": "07",
  "Rajasthan": "08",
  "Uttar Pradesh": "09",
  "Bihar": "10",
  "Sikkim": "11",
  "Arunachal Pradesh": "12",
  "Nagaland": "13",
  "Manipur": "14",
  "Mizoram": "15",
  "Tripura": "16",
  "Meghalaya": "17",
  "Assam": "18",
  "West Bengal": "19",
  "Jharkhand": "20",
  "Odisha": "21",
  "Chhattisgarh": "22",
  "Madhya Pradesh": "23",
  "Gujarat": "24",
  "Dadra and Nagar Haveli and Daman and Diu": "26",
  "Maharashtra": "27",
  "Karnataka": "29",
  "Goa": "30",
  "Lakshadweep": "31",
  "Kerala": "32",
  "Tamil Nadu": "33",
  "Puducherry": "34",
  "Andaman and Nicobar Islands": "35",
  "Telangana": "36",
  "Andhra Pradesh": "37",
  "Andhra Pradesh (New)": "37",
  "Ladakh": "38"
};

export function resolveStateCode(stateName = "", gstin = "") {
  const cleanGstin = String(gstin || "").trim().toUpperCase();
  if (/^\d{2}[A-Z0-9]{13}$/i.test(cleanGstin) || /^\d{2}[A-Z]{5}/.test(cleanGstin)) {
    return cleanGstin.slice(0, 2);
  }
  const clean = String(stateName || "").trim();
  if (!clean) return "";
  if (STATE_CODE_MAP[clean]) return STATE_CODE_MAP[clean];
  const noNew = clean.replace(/\s*\(New\)$/i, "").trim();
  const key = Object.keys(STATE_CODE_MAP).find(
    (k) => k.toLowerCase() === clean.toLowerCase() || k.toLowerCase() === noNew.toLowerCase()
  );
  return key ? STATE_CODE_MAP[key] : "";
}

export function isValidGstin(gstin = "") {
  const s = String(gstin || "").trim().toUpperCase();
  if (!s) return true;
  if (/^(URP|UNREGISTERED)$/i.test(s)) return true;
  return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(s);
}

export function isValidEmail(email = "") {
  const s = String(email || "").trim();
  if (!s) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
}

export function isValidPhone(phone = "") {
  const digits = String(phone || "").replace(/\D/g, "");
  if (!digits) return true;
  return digits.length >= 9 && digits.length <= 15;
}

export function isValidPincode(pin = "") {
  const s = String(pin || "").trim();
  if (!s) return true;
  return /^\d{6}$/.test(s);
}

export function isValidIfsc(ifsc = "") {
  const s = String(ifsc || "").trim().toUpperCase();
  if (!s) return true;
  return /^[A-Z]{4}0[A-Z0-9]{6}$/.test(s);
}

export function validateBusinessDetails(b = {}) {
  const errs = [];
  if (!String(b.name || "").trim()) errs.push("Company Name is required");
  if (!isValidEmail(b.email)) errs.push("Enter a valid Email address");
  if (!isValidPhone(b.phone)) errs.push("Enter a valid Mobile Number");
  if (!isValidPincode(b.pincode)) errs.push("Pincode must be 6 digits");
  if (!isValidGstin(b.gstin)) errs.push("GSTIN format looks invalid (15 characters, e.g. 37EHFPK1342K1Z9)");
  if (!isValidIfsc(b.bank_ifsc)) errs.push("IFSC format looks invalid (11 characters, e.g. UTIB0004121)");
  return errs;
}

export function composeBankDetailsText({ bank_account_holder = "", bank_account_number = "", bank_ifsc = "", bank_name = "", bank_branch = "" } = {}) {
  const lines = [];
  if (bank_account_holder) lines.push(`Holder: ${bank_account_holder.trim()}`);
  if (bank_account_number) lines.push(`Account: ${bank_account_number.trim()}`);
  if (bank_ifsc) lines.push(`IFSC: ${bank_ifsc.trim().toUpperCase()}`);
  if (bank_name) lines.push(`Bank: ${bank_name.trim()}`);
  if (bank_branch) lines.push(`Branch: ${bank_branch.trim()}`);
  return lines.join("\n");
}

export function parseStructuredBank(bizOrDoc = {}) {
  const raw = bizOrDoc.bank_details || bizOrDoc.bank || "";
  const str = typeof raw === "object" ? "" : String(raw || "");
  const match = (re) => {
    const m = str.match(re);
    return m ? m[1].trim() : "";
  };
  return {
    bank_account_holder: bizOrDoc.bank_account_holder || (typeof raw === "object" ? (raw.holder || "") : match(/(?:Account\s*)?Holder(?:\s*Name)?[:\s-]+([^\n,|]+)/i)) || bizOrDoc.name || "",
    bank_account_number: bizOrDoc.bank_account_number || (typeof raw === "object" ? (raw.account_no || raw.acc || "") : match(/(?:Bank\s*)?(?:A\/C|Account(?:\s*No\.?| Number)?|Acc)[:\s-]+([A-Z0-9]+)/i)) || "",
    bank_ifsc: bizOrDoc.bank_ifsc || (typeof raw === "object" ? (raw.ifsc || "") : match(/(?:Bank\s*)?IFSC(?:\s*Code)?[:\s-]+([A-Z0-9]{11})/i)) || "",
    bank_name: bizOrDoc.bank_name || (typeof raw === "object" ? (raw.bank_name || raw.bank || "") : match(/Bank(?:\s*Name)?[:\s-]+([^\n,|]+)/i)) || "",
    bank_branch: bizOrDoc.bank_branch || (typeof raw === "object" ? (raw.branch || "") : match(/(?:Bank\s*)?Branch(?:\s*Name)?[:\s-]+([^\n,|]+)/i)) || ""
  };
}
