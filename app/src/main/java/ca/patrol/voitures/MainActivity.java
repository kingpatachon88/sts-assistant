package ca.patrol.voitures;

import android.app.Activity;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.webkit.*;
import android.widget.*;
import java.io.*;
import java.nio.charset.StandardCharsets;

public final class MainActivity extends Activity {
    static final String PORTAL = "https://ws.sts.qc.ca:8443/chauffeur/";
    static final String LOCAL = "voitures.sts.local";
    private WebView web;
    private ProgressBar progress;
    private TextView status;
    private String script;
    private boolean failed;

    static boolean portal(Uri u) {
        return "https".equals(u.getScheme()) && "ws.sts.qc.ca".equalsIgnoreCase(u.getHost())
                && u.getPort()==8443 && u.getPath()!=null && u.getPath().startsWith("/chauffeur/");
    }
    private int dp(float v) { return (int)(v * getResources().getDisplayMetrics().density + .5f); }
    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        try (InputStream in=getAssets().open("enhance.js")) {
            ByteArrayOutputStream data=new ByteArrayOutputStream();
            byte[] buffer=new byte[8192]; int n;
            while((n=in.read(buffer))!=-1) data.write(buffer,0,n);
            script=new String(data.toByteArray(), StandardCharsets.UTF_8);
        } catch(IOException e) {
            Toast.makeText(this,"Le module des voitures est introuvable.",Toast.LENGTH_LONG).show();
            script="";
        }

        LinearLayout root=new LinearLayout(this); root.setOrientation(LinearLayout.VERTICAL);
        LinearLayout top=new LinearLayout(this); top.setGravity(Gravity.CENTER_VERTICAL);
        top.setPadding(dp(12),dp(4),dp(6),dp(4)); top.setBackgroundColor(0xff103d32);
        TextView title=new TextView(this); title.setText("Voitures STS"); title.setTextColor(Color.WHITE);
        title.setTextSize(19); title.setGravity(Gravity.CENTER_VERTICAL);
        top.addView(title,new LinearLayout.LayoutParams(0,dp(48),1));
        Button reload=new Button(this); reload.setText("Actualiser"); reload.setAllCaps(false);
        reload.setOnClickListener(v->refresh()); top.addView(reload);
        root.addView(top,new LinearLayout.LayoutParams(-1,-2));
        progress=new ProgressBar(this,null,android.R.attr.progressBarStyleHorizontal);
        root.addView(progress,new LinearLayout.LayoutParams(-1,dp(3)));
        status=new TextView(this); status.setPadding(dp(10),dp(5),dp(10),dp(5));
        status.setTextColor(0xff103d32); status.setText("Connexion au portail officiel…");
        root.addView(status,new LinearLayout.LayoutParams(-1,-2));
        web=new WebView(this); root.addView(web,new LinearLayout.LayoutParams(-1,0,1));
        setContentView(root);
        WebSettings settings=web.getSettings();
        settings.setJavaScriptEnabled(true); settings.setDomStorageEnabled(true);
        settings.setAllowFileAccess(false); settings.setAllowContentAccess(false);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);
        settings.setSupportMultipleWindows(false);
        settings.setBuiltInZoomControls(true); settings.setDisplayZoomControls(false);
        settings.setUseWideViewPort(true); settings.setLoadWithOverviewMode(true);
        web.setWebChromeClient(new WebChromeClient(){
            @Override public void onProgressChanged(WebView view,int value){
                progress.setProgress(value); progress.setVisibility(value>=100?View.GONE:View.VISIBLE);
            }
        });
        web.setWebViewClient(new WebViewClient(){
            @Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r) {
                if (!r.isForMainFrame()) return false;
                Uri u=r.getUrl();
                if ("https".equals(u.getScheme()) && LOCAL.equals(u.getHost())) {
                    if (portal(Uri.parse(v.getUrl()==null?"":v.getUrl())) && r.hasGesture()) {
                        String path=u.getPath();
                        if (path!=null && path.matches("/fiche/[0-9]{1,3}")) openCar(path.substring(7));
                    }
                    return true;
                }
                if (portal(u)) return false;
                // Ne pas naviguer hors du portail dans la WebView.
                if (r.hasGesture() && "https".equals(u.getScheme())) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW,u)); } catch(Exception ignored){}
                }
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v,WebResourceRequest r){
                if (LOCAL.equals(r.getUrl().getHost())) return new WebResourceResponse(
                    "text/plain","UTF-8",new ByteArrayInputStream(new byte[0]));
                return null;
            }
            @Override public void onPageStarted(WebView v, String url, android.graphics.Bitmap favicon) {
                failed=false;
            }
            @Override public void onPageFinished(WebView v,String url) {
                if (!failed && portal(Uri.parse(url))) {
                    status.setText("Hiver 2027 · Portail STS");
                    v.evaluateJavascript(script,null);
                }
            }
            @Override public void onReceivedError(WebView v,WebResourceRequest r,WebResourceError e){
                if(r.isForMainFrame()) { failed=true; status.setText("Connexion impossible. Appuie sur Actualiser pour réessayer."); }
            }
        });
        web.loadUrl(PORTAL);
    }
    @Override protected void onNewIntent(Intent intent){
        super.onNewIntent(intent);
        refresh();
    }
    private void refresh(){
        status.setText("Actualisation…");
        String url=web.getUrl();
        if(url!=null && portal(Uri.parse(url))) web.reload(); else web.loadUrl(PORTAL);
    }
    private void openCar(String id){
        try (InputStream ignore=getAssets().open("cars/"+id+".pdf")){
            Intent i=new Intent(this,PdfActivity.class);
            i.putExtra("car",id); startActivity(i);
        }catch(IOException ex){
            Toast.makeText(this,"Cette fiche n’est pas incluse.",Toast.LENGTH_SHORT).show();
        }
    }
    @Override public void onBackPressed(){
        if(web!=null && web.canGoBack()) web.goBack(); else super.onBackPressed();
    }
    @Override protected void onDestroy(){
        if(web!=null){ web.stopLoading(); web.destroy(); }
        super.onDestroy();
    }
}
