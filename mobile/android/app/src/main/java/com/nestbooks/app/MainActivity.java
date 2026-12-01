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
    }
}
