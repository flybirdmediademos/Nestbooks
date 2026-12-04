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

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        if (this.bridge != null && this.bridge.getWebView() != null) {
            this.bridge.getWebView().addJavascriptInterface(new NativeBridge(), "NestBooksNative");
        }
    }

    public class NativeBridge {
        @JavascriptInterface
        public void printHtml(final String htmlContent, final String jobTitle) {
            runOnUiThread(() -> {
                WebView webView = new WebView(MainActivity.this);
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
                    startActivity(intent);
                } catch (Exception ignored) {
                }
            });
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
                    if (caption != null && !caption.isEmpty()) {
                        shareIntent.putExtra(Intent.EXTRA_TEXT, caption);
                    }
                    shareIntent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);

                    if (preferWhatsApp) {
                        android.content.pm.PackageManager pm = getPackageManager();
                        String waPkg = null;
                        for (String candidate : new String[] { "com.whatsapp", "com.whatsapp.w4b" }) {
                            try {
                                pm.getPackageInfo(candidate, 0);
                                waPkg = candidate;
                                break;
                            } catch (Exception ignored) {
                            }
                        }
                        if (waPkg != null) {
                            shareIntent.setPackage(waPkg);
                            String digits = phone == null ? "" : phone.replaceAll("[^0-9]", "");
                            if (digits.length() == 10) {
                                digits = "91" + digits;
                            }
                            if (digits.length() >= 10) {
                                shareIntent.putExtra("jid", digits + "@s.whatsapp.net");
                            }
                            try {
                                startActivity(shareIntent);
                                return;
                            } catch (Exception ignored) {
                                shareIntent.setPackage(null);
                                shareIntent.removeExtra("jid");
                            }
                        }
                    }

                    Intent chooser = Intent.createChooser(shareIntent, preferWhatsApp ? "Send PDF via WhatsApp" : "Share Invoice PDF");
                    chooser.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                    startActivity(chooser);
                } catch (Exception ignored) {
                }
            });
        }
    }
}
