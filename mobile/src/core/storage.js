import { Preferences } from "@capacitor/preferences";

async function setItem(key, value) {
  const str = value === undefined || value === null ? "" : String(value);
  try {
    await Preferences.set({ key, value: str });
  } catch {
    localStorage.setItem(key, str);
  }
}

async function getItem(key, fallback = "") {
  try {
    const { value } = await Preferences.get({ key });
    return value ?? fallback;
  } catch {
    return localStorage.getItem(key) ?? fallback;
  }
}

async function removeItem(key) {
  try {
    await Preferences.remove({ key });
  } catch {
    localStorage.removeItem(key);
  }
}

export function detectDefaultServerUrl() {
  if (typeof window !== "undefined" && window.location && /^https?:\/\/(localhost|127\.0\.0\.1|192\.168\.|10\.)/.test(window.location.origin) && !window.Capacitor?.isNativePlatform?.()) {
    return window.location.origin.replace(/:\d+$/, ":4173");
  }
  return "https://nstbooks.flybirdmedia.online";
}

export const store = {
  getServerUrl: () => getItem("nb_server_url", detectDefaultServerUrl()),
  setServerUrl: (url) => setItem("nb_server_url", String(url || "").trim().replace(/\/+$/, "")),
  getToken: () => getItem("nb_auth_token", ""),
  setToken: (t) => setItem("nb_auth_token", t),
  clearToken: () => removeItem("nb_auth_token"),
  getBusinessId: () => getItem("nb_business_id", ""),
  setBusinessId: (id) => setItem("nb_business_id", id ? String(id) : ""),
  getLastIdentifier: () => getItem("nb_last_identifier", ""),
  setLastIdentifier: (id) => setItem("nb_last_identifier", id || "")
};
