import { Network } from "@capacitor/network";
import { store, detectDefaultServerUrl } from "./storage.js";

export const apiState = {
  serverUrl: detectDefaultServerUrl(),
  token: "",
  businessId: "",
  online: true,
  onUnauthorized: null,
  onNetworkChange: null
};

export async function initApiClient() {
  apiState.serverUrl = await store.getServerUrl();
  apiState.token = await store.getToken();
  apiState.businessId = await store.getBusinessId();
  try {
    const status = await Network.getStatus();
    apiState.online = Boolean(status.connected);
    Network.addListener("networkStatusChange", (st) => {
      apiState.online = Boolean(st.connected);
      if (apiState.onNetworkChange) apiState.onNetworkChange(apiState.online);
    });
  } catch {
    apiState.online = typeof navigator !== "undefined" ? navigator.onLine : true;
  }
}

export function resolveServerAsset(urlPath) {
  if (!urlPath) return "";
  if (/^https?:\/\/|^data:/i.test(urlPath)) return urlPath;
  return `${apiState.serverUrl}${urlPath.startsWith("/") ? "" : "/"}${urlPath}`;
}

export async function api(path, options = {}) {
  const base = apiState.serverUrl || detectDefaultServerUrl();
  const headers = {
    "Content-Type": "application/json",
    "X-Client-Platform": "android",
    ...(options.headers || {})
  };
  if (apiState.token) headers.Authorization = `Bearer ${apiState.token}`;
  if (apiState.businessId) headers["X-Business-Id"] = String(apiState.businessId);

  let res;
  try {
    res = await fetch(`${base}${path}`, { ...options, headers });
  } catch {
    throw new Error(`Unable to reach Nest Books server (${base}). Check Wi-Fi or Server URL.`);
  }

  const data = await res.json().catch(() => ({}));
  if (res.status === 401 && !options.skipAuthRedirect) {
    apiState.token = "";
    await store.clearToken();
    if (apiState.onUnauthorized) apiState.onUnauthorized();
    throw new Error(data.error || "Session expired. Please sign in again.");
  }
  if (!res.ok) throw new Error(data.error || `Request failed (${res.status})`);
  return data;
}

export async function pingServer(url) {
  const clean = String(url || "").trim().replace(/\/+$/, "");
  const res = await fetch(`${clean}/api/health`, {
    headers: { "X-Client-Platform": "android" }
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}
