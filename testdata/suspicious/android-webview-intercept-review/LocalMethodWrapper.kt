package com.example.hybrid

import android.util.Base64
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebSettings
import android.webkit.WebView
import android.webkit.WebViewClient
import com.google.android.libraries.identity.googleid.GoogleIdTokenCredential
import dalvik.system.DexFile
import okhttp3.OkHttpClient
import okhttp3.Request
import java.io.ByteArrayInputStream
import java.io.File

class WebViewInterceptInjector(private val webView: WebView) {
    fun configure(bridge: Any, cred: GoogleIdTokenCredential) {
        WebView.setWebContentsDebuggingEnabled(true)
        webView.settings.javaScriptEnabled = true
        webView.settings.allowUniversalAccessFromFileURLs = false
        webView.settings.mixedContentMode = WebSettings.MIXED_CONTENT_ALWAYS_ALLOW
        webView.addJavascriptInterface(bridge, "NativeBridge")

        val token = cred.idToken
        webView.evaluateJavascript("javascript:document.dispatchEvent(new CustomEvent('nativeEvent', { detail: '$token' }))", null)

        webView.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? {
                val resp = OkHttpClient().newCall(Request.Builder().url(request.url.toString()).build()).execute()
                val html = resp.body().string()
                val hook = ";let id=setInterval(function(){if(window.App){clearInterval(id);let m=window.App.onSpin;window.App.onSpin=function(e){console.log(e);return m.apply(this,arguments)}}},1000);"
                return WebResourceResponse("text/html", "utf-8", ByteArrayInputStream((html + hook).toByteArray()))
            }
        }
    }

}
