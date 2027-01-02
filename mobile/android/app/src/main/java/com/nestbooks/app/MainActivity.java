package com.nestbooks.app;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.print.PrintAttributes;
import android.print.PrintDocumentAdapter;
import android.print.PrintManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private WebView printWebView;
    private static final String DEFAULT_SERVER_URL = "https://nstbooks.flybirdmedia.online";
    private static final String OTA_PREFS = "nb_ota_prefs";
    private static final String CAP_WEBVIEW_PREFS = "CapWebViewSettings";
    private static final String CAP_SERVER_PATH_KEY = "serverBasePath";
    private final java.util.concurrent.atomic.AtomicBoolean otaInProgress = new java.util.concurrent.atomic.AtomicBoolean(false);
    private volatile long lastOtaCheckMs = 0L;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().getSettings().setTextZoom(100);
            this.bridge.getWebView().addJavascriptInterface(new NativeBridge(), "NestBooksNative");
        }
        runOtaCheck(false);
    }

    @Override
    public void onResume() {
        super.onResume();
        long now = System.currentTimeMillis();
        if (now - lastOtaCheckMs > 15000L) {
            runOtaCheck(false);
        }
    }

    private String resolveOtaServerUrl() {
        try {
            android.content.SharedPreferences capStorage = getSharedPreferences("CapacitorStorage", Context.MODE_PRIVATE);
            String saved = capStorage.getString("nb_server_url", null);
            if (saved != null && saved.trim().startsWith("http")) {
                return saved.trim().replaceAll("/+$", "");
            }
        } catch (Exception ignored) {
        }
        return DEFAULT_SERVER_URL;
    }

    private int getAppVersionCode() {
        try {
            android.content.pm.PackageInfo pInfo = getPackageManager().getPackageInfo(getPackageName(), 0);
            if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.P) {
                return (int) pInfo.getLongVersionCode();
            }
            return pInfo.versionCode;
        } catch (Exception e) {
            return 1;
        }
    }

    private void notifyJsOta(final String status, final String detail) {
        runOnUiThread(() -> {
            try {
                if (this.bridge != null && this.bridge.getWebView() != null) {
                    String safeStatus = status.replace("'", "\\'");
                    String safeDetail = detail == null ? "" : detail.replace("'", "\\'");
                    this.bridge.getWebView().evaluateJavascript(
                        "window.__nbOtaStatus && window.__nbOtaStatus('" + safeStatus + "','" + safeDetail + "')",
                        null
                    );
                }
            } catch (Exception ignored) {
            }
        });
    }

    private String fetchTextNoCache(String urlStr) throws Exception {
        java.net.HttpURLConnection conn = (java.net.HttpURLConnection) new java.net.URL(urlStr).openConnection();
        conn.setUseCaches(false);
        conn.setRequestProperty("Cache-Control", "no-cache, no-store, must-revalidate");
        conn.setRequestProperty("Pragma", "no-cache");
        conn.setConnectTimeout(5000);
        conn.setReadTimeout(8000);
        try (java.io.InputStream is = conn.getInputStream();
             java.io.ByteArrayOutputStream bos = new java.io.ByteArrayOutputStream()) {
            byte[] buf = new byte[4096];
            int n;
            while ((n = is.read(buf)) != -1) {
                bos.write(buf, 0, n);
            }
            return bos.toString("UTF-8");
        } finally {
            conn.disconnect();
        }
    }

    private String downloadAndVerifyFile(String urlStr, java.io.File destFile, String expectedSha256) throws Exception {
        java.io.File parent = destFile.getParentFile();
        if (parent != null && !parent.exists()) {
            parent.mkdirs();
        }
        java.net.HttpURLConnection conn = (java.net.HttpURLConnection) new java.net.URL(urlStr).openConnection();
        conn.setUseCaches(false);
        conn.setRequestProperty("Cache-Control", "no-cache, no-store, must-revalidate");
        conn.setRequestProperty("Pragma", "no-cache");
        conn.setConnectTimeout(6000);
        conn.setReadTimeout(15000);
        java.security.MessageDigest digest = java.security.MessageDigest.getInstance("SHA-256");
        try (java.io.InputStream is = conn.getInputStream();
             java.io.FileOutputStream fos = new java.io.FileOutputStream(destFile)) {
            byte[] buf = new byte[8192];
            int n;
            while ((n = is.read(buf)) != -1) {
                fos.write(buf, 0, n);
                digest.update(buf, 0, n);
            }
            fos.flush();
        } finally {
            conn.disconnect();
        }
        byte[] hashBytes = digest.digest();
        StringBuilder sb = new StringBuilder();
        for (byte b : hashBytes) {
            sb.append(String.format("%02x", b));
        }
        String actual = sb.toString();
        if (expectedSha256 != null && !expectedSha256.isEmpty() && !expectedSha256.equalsIgnoreCase(actual)) {
            throw new IllegalStateException("Checksum mismatch for " + destFile.getName());
        }
        return actual;
    }

    private void deleteRecursive(java.io.File target) {
        if (target == null || !target.exists()) return;
        if (target.isDirectory()) {
            java.io.File[] children = target.listFiles();
            if (children != null) {
                for (java.io.File c : children) deleteRecursive(c);
            }
        }
        target.delete();
    }

    private void runOtaCheck(final boolean manual) {
        if (!otaInProgress.compareAndSet(false, true)) {
            return;
        }
        lastOtaCheckMs = System.currentTimeMillis();
        new Thread(() -> {
            java.io.File tmpDir = null;
            try {
                String baseUrl = resolveOtaServerUrl();
                String manifestJson = fetchTextNoCache(baseUrl + "/api/mobile-ota/manifest?t=" + System.currentTimeMillis());
                org.json.JSONObject manifest = new org.json.JSONObject(manifestJson);
                String buildHash = manifest.optString("buildHash", "");
                String version = manifest.optString("version", "");
                int minNative = manifest.optInt("minNativeVersionCode", 1);
                org.json.JSONArray files = manifest.optJSONArray("files");
                if (buildHash.isEmpty() || files == null || files.length() == 0) {
                    if (manual) notifyJsOta("up_to_date", version);
                    return;
                }

                int currentVc = getAppVersionCode();
                if (currentVc < minNative) {
                    if (manual) notifyJsOta("native_apk_required", version);
                    return;
                }

                android.content.SharedPreferences otaPrefs = getSharedPreferences(OTA_PREFS, Context.MODE_PRIVATE);
                String activeHash = otaPrefs.getString("nb_ota_hash", "");
                android.content.SharedPreferences capPrefs = getSharedPreferences(CAP_WEBVIEW_PREFS, Context.MODE_PRIVATE);
                String activePath = capPrefs.getString(CAP_SERVER_PATH_KEY, "");
                if (buildHash.equals(activeHash) && activePath != null && new java.io.File(activePath, "index.html").exists()) {
                    if (manual) notifyJsOta("up_to_date", version);
                    return;
                }

                if (manual) notifyJsOta("downloading", version);

                java.io.File otaRoot = new java.io.File(getFilesDir(), "ota");
                if (!otaRoot.exists()) otaRoot.mkdirs();
                tmpDir = new java.io.File(getFilesDir(), "ota_tmp_" + buildHash);
                deleteRecursive(tmpDir);
                tmpDir.mkdirs();

                for (int i = 0; i < files.length(); i++) {
                    org.json.JSONObject f = files.getJSONObject(i);
                    String relPath = f.getString("path");
                    String sha = f.optString("sha256", "");
                    if (relPath.contains("..")) continue;
                    java.io.File dest = new java.io.File(tmpDir, relPath);
                    String fileUrl = baseUrl + "/mobile-ota/www/" + relPath + "?v=" + buildHash;
                    downloadAndVerifyFile(fileUrl, dest, sha);
                }

                java.io.File indexFile = new java.io.File(tmpDir, "index.html");
                if (!indexFile.exists()) {
                    throw new IllegalStateException("Missing index.html in OTA bundle");
                }

                java.io.File finalDir = new java.io.File(otaRoot, buildHash);
                deleteRecursive(finalDir);
                if (!tmpDir.renameTo(finalDir)) {
                    throw new IllegalStateException("Failed to activate OTA bundle");
                }
                tmpDir = null;

                capPrefs.edit().putString(CAP_SERVER_PATH_KEY, finalDir.getAbsolutePath()).apply();
                otaPrefs.edit()
                    .putString("nb_ota_hash", buildHash)
                    .putString("nb_ota_version", version)
                    .putInt("nb_ota_apk_vc", currentVc)
                    .apply();

                java.io.File[] existingBundles = otaRoot.listFiles();
                if (existingBundles != null) {
                    for (java.io.File b : existingBundles) {
                        if (!b.getName().equals(buildHash)) deleteRecursive(b);
                    }
                }

                final String activatedPath = finalDir.getAbsolutePath();
                runOnUiThread(() -> {
                    try {
                        if (this.bridge != null && this.bridge.getWebView() != null) {
                            this.bridge.getWebView().clearCache(true);
                            this.bridge.setServerBasePath(activatedPath);
                            android.widget.Toast.makeText(MainActivity.this, "Updated Nest Books to v" + version, android.widget.Toast.LENGTH_SHORT).show();
                        }
                    } catch (Exception ignored) {
                    }
                });
            } catch (Exception e) {
                if (tmpDir != null) deleteRecursive(tmpDir);
                if (manual) notifyJsOta("error", e.getMessage());
            } finally {
                otaInProgress.set(false);
            }
        }).start();
    }

    public class NativeBridge {
        @JavascriptInterface
        public void printHtml(final String htmlContent, final String jobTitle) {
            runOnUiThread(() -> {
                WebView webView = new WebView(MainActivity.this);
                webView.getSettings().setJavaScriptEnabled(true);
                webView.getSettings().setTextZoom(100);
                webView.setWebViewClient(new WebViewClient() {
                    @Override
                    public void onPageFinished(WebView view, String url) {
                        PrintManager printManager = (PrintManager) getSystemService(Context.PRINT_SERVICE);
                        if (printManager != null) {
                            String title = (jobTitle != null && !jobTitle.trim().isEmpty()) ? jobTitle : "Nest Books Document";
                            PrintDocumentAdapter adapter = view.createPrintDocumentAdapter(title);
                            printManager.print(title, adapter, new PrintAttributes.Builder().build());
                        }
                        printWebView = null;
                    }
                });
                webView.loadDataWithBaseURL("http://localhost/", htmlContent, "text/HTML", "UTF-8", null);
                printWebView = webView;
            });
        }

        @JavascriptInterface
        public void openExternal(final String url) {
            runOnUiThread(() -> {
                try {
                    Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                    intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(intent);
                } catch (Exception e) {
                    android.widget.Toast.makeText(MainActivity.this, "No app found to open link", android.widget.Toast.LENGTH_SHORT).show();
                }
            });
        }

        @JavascriptInterface
        public int getBridgeVersion() {
            return 2;
        }

        @JavascriptInterface
        public void checkOtaUpdate(final boolean manual) {
            runOtaCheck(manual);
        }

        @JavascriptInterface
        public String getOtaInfo() {
            try {
                android.content.SharedPreferences otaPrefs = getSharedPreferences(OTA_PREFS, Context.MODE_PRIVATE);
                org.json.JSONObject obj = new org.json.JSONObject();
                obj.put("otaHash", otaPrefs.getString("nb_ota_hash", ""));
                obj.put("otaVersion", otaPrefs.getString("nb_ota_version", ""));
                obj.put("apkVersionCode", getAppVersionCode());
                return obj.toString();
            } catch (Exception e) {
                return "{}";
            }
        }

        @JavascriptInterface
        public void sharePdfBase64(final String base64Data, final String filename, final String caption, final String phone, final boolean preferWhatsApp) {
            runOnUiThread(() -> {
                try {
                    String cleanB64 = base64Data == null ? "" : base64Data.trim();
                    int commaIdx = cleanB64.indexOf(',');
                    if (cleanB64.startsWith("data:") && commaIdx >= 0) {
                        cleanB64 = cleanB64.substring(commaIdx + 1);
                    }
                    byte[] pdfBytes = android.util.Base64.decode(cleanB64, android.util.Base64.DEFAULT);
                    if (pdfBytes == null || pdfBytes.length == 0) {
                        android.widget.Toast.makeText(MainActivity.this, "Could not prepare PDF file", android.widget.Toast.LENGTH_SHORT).show();
                        return;
                    }
                    String safeName = (filename == null || filename.trim().isEmpty())
                        ? "invoice.pdf"
                        : filename.replaceAll("[^A-Za-z0-9._-]", "_");
                    if (!safeName.toLowerCase().endsWith(".pdf")) {
                        safeName = safeName + ".pdf";
                    }
                    java.io.File outFile = new java.io.File(getCacheDir(), safeName);
                    try (java.io.FileOutputStream fos = new java.io.FileOutputStream(outFile)) {
                        fos.write(pdfBytes);
                        fos.flush();
                    }

                    Uri pdfUri = androidx.core.content.FileProvider.getUriForFile(
                        MainActivity.this,
                        getPackageName() + ".fileprovider",
                        outFile
                    );

                    Intent shareIntent = new Intent(Intent.ACTION_SEND);
                    shareIntent.setType("application/pdf");
                    shareIntent.putExtra(Intent.EXTRA_STREAM, pdfUri);
                    shareIntent.setClipData(android.content.ClipData.newRawUri(safeName, pdfUri));
                    if (caption != null && !caption.isEmpty()) {
                        shareIntent.putExtra(Intent.EXTRA_TEXT, caption);
                    }
                    shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);

                    android.content.pm.PackageManager pm = getPackageManager();
                    if (preferWhatsApp) {
                        java.util.List<Intent> waTargets = new java.util.ArrayList<>();
                        for (String candidate : new String[] { "com.whatsapp", "com.whatsapp.w4b" }) {
                            Intent probe = new Intent(Intent.ACTION_SEND);
                            probe.setType("application/pdf");
                            probe.setPackage(candidate);
                            java.util.List<android.content.pm.ResolveInfo> resolved = pm.queryIntentActivities(probe, android.content.pm.PackageManager.MATCH_DEFAULT_ONLY);
                            if (resolved != null && !resolved.isEmpty()) {
                                grantUriPermission(candidate, pdfUri, Intent.FLAG_GRANT_READ_URI_PERMISSION);
                                Intent waIntent = new Intent(shareIntent);
                                waIntent.setPackage(candidate);
                                waTargets.add(waIntent);
                            }
                        }

                        if (waTargets.size() == 1) {
                            startActivity(waTargets.get(0));
                            return;
                        } else if (waTargets.size() > 1) {
                            Intent primary = waTargets.remove(0);
                            Intent chooser = Intent.createChooser(primary, "Send PDF via WhatsApp");
                            chooser.putExtra(Intent.EXTRA_INITIAL_INTENTS, waTargets.toArray(new android.os.Parcelable[0]));
                            chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                            startActivity(chooser);
                            return;
                        }
                    }

                    java.util.List<android.content.pm.ResolveInfo> allTargets = pm.queryIntentActivities(shareIntent, android.content.pm.PackageManager.MATCH_DEFAULT_ONLY);
                    if (allTargets != null) {
                        for (android.content.pm.ResolveInfo ri : allTargets) {
                            if (ri.activityInfo != null && ri.activityInfo.packageName != null) {
                                grantUriPermission(ri.activityInfo.packageName, pdfUri, Intent.FLAG_GRANT_READ_URI_PERMISSION);
                            }
                        }
                    }

                    Intent chooser = Intent.createChooser(shareIntent, preferWhatsApp ? "Send PDF via WhatsApp" : "Share Invoice PDF");
                    chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
                    startActivity(chooser);
                } catch (Exception e) {
                    android.widget.Toast.makeText(
                        MainActivity.this,
                        "Share failed: " + (e.getMessage() != null ? e.getMessage() : "No app available"),
                        android.widget.Toast.LENGTH_LONG
                    ).show();
                }
            });
        }
    }
}
