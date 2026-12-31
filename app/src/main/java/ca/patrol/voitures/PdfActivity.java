package ca.patrol.voitures;

import android.app.Activity;
import android.graphics.*;
import android.graphics.pdf.PdfRenderer;
import android.os.*;
import android.view.*;
import android.widget.*;
import java.io.*;

public final class PdfActivity extends Activity {
    private PdfRenderer renderer;
    private ParcelFileDescriptor descriptor;
    private File temporary;
    private ImageView image;
    private TextView current;
    private Button prev,next,plus,minus;
    private Bitmap displayed;
    private ScrollView vertical;
    private HorizontalScrollView horizontal;
    private int page=0;
    private float zoom=1;
    private String car;
    private int dp(float v){return (int)(v*getResources().getDisplayMetrics().density+.5f);}
    @Override public void onCreate(Bundle state){
        super.onCreate(state);
        car=getIntent().getStringExtra("car");
        if(car==null || !car.matches("[0-9]{1,3}")){finish();return;}
        LinearLayout root=new LinearLayout(this); root.setOrientation(LinearLayout.VERTICAL);
        root.setBackgroundColor(0xffe8eeeb);
        LinearLayout bar=new LinearLayout(this); bar.setGravity(Gravity.CENTER_VERTICAL);
        bar.setBackgroundColor(0xff103d32);
        Button back=new Button(this);back.setText("Retour");back.setAllCaps(false);
        back.setOnClickListener(v->finish());bar.addView(back);
        TextView title=new TextView(this);title.setText("Voiture "+car+" · Hiver 2027");
        title.setTextSize(17);title.setTextColor(Color.WHITE);
        bar.addView(title,new LinearLayout.LayoutParams(0,dp(52),1));root.addView(bar);
        LinearLayout controls=new LinearLayout(this);controls.setGravity(Gravity.CENTER);
        prev=new Button(this);prev.setText("‹");prev.setContentDescription("Page précédente");prev.setMinWidth(dp(44));prev.setMinimumWidth(dp(44));
        next=new Button(this);next.setText("›");next.setContentDescription("Page suivante");next.setMinWidth(dp(44));next.setMinimumWidth(dp(44));
        minus=new Button(this);minus.setText("−");minus.setContentDescription("Réduire");minus.setMinWidth(dp(44));minus.setMinimumWidth(dp(44));
        plus=new Button(this);plus.setText("+");plus.setContentDescription("Agrandir");plus.setMinWidth(dp(44));plus.setMinimumWidth(dp(44));
        current=new TextView(this);current.setGravity(Gravity.CENTER);
        controls.addView(prev);controls.addView(current,new LinearLayout.LayoutParams(0,-2,1));
        controls.addView(next);controls.addView(minus);controls.addView(plus);root.addView(controls);
        vertical=new ScrollView(this);horizontal=new HorizontalScrollView(this);
        image=new ImageView(this);image.setScaleType(ImageView.ScaleType.FIT_XY);image.setBackgroundColor(Color.WHITE);
        horizontal.addView(image,new HorizontalScrollView.LayoutParams(-2,-2));
        vertical.addView(horizontal,new ScrollView.LayoutParams(-1,-2));
        root.addView(vertical,new LinearLayout.LayoutParams(-1,0,1));setContentView(root);
        prev.setOnClickListener(v->{if(page>0){page--;draw();}});
        next.setOnClickListener(v->{if(renderer!=null && page+1<renderer.getPageCount()){page++;draw();}});
        plus.setOnClickListener(v->{zoom=Math.min(3,zoom+.5f);draw();});
        minus.setOnClickListener(v->{zoom=Math.max(1,zoom-.5f);draw();});
        try{
            temporary=File.createTempFile("voiture-"+car+"-", ".pdf",getCacheDir());
            try(InputStream in=getAssets().open("cars/"+car+".pdf");OutputStream out=new FileOutputStream(temporary)){
                byte[] buf=new byte[8192];int n;while((n=in.read(buf))!=-1)out.write(buf,0,n);
            }
            descriptor=ParcelFileDescriptor.open(temporary,ParcelFileDescriptor.MODE_READ_ONLY);
            renderer=new PdfRenderer(descriptor);
            vertical.post(this::draw);
        }catch(Exception e){current.setText("Fiche indisponible");Toast.makeText(this,"Impossible d’ouvrir la fiche.",Toast.LENGTH_LONG).show();}
    }
    private void draw(){
        if(renderer==null || isFinishing())return;
        try(PdfRenderer.Page item=renderer.openPage(page)){
            int viewWidth=Math.max(dp(240),vertical.getWidth());
            int w=Math.max(1,Math.round(viewWidth*zoom));
            int h=Math.max(1,Math.round(w*(float)item.getHeight()/item.getWidth()));
            int renderW=Math.min(w,2800);
            int renderH=Math.max(1,Math.round(renderW*(float)item.getHeight()/item.getWidth()));
            Bitmap newBitmap=Bitmap.createBitmap(renderW,renderH,Bitmap.Config.ARGB_8888);newBitmap.eraseColor(Color.WHITE);
            item.render(newBitmap,null,null,PdfRenderer.Page.RENDER_MODE_FOR_DISPLAY);
            Bitmap old=displayed;displayed=newBitmap;
            image.setImageBitmap(displayed);
            image.setLayoutParams(new HorizontalScrollView.LayoutParams(w,h));
            if(old!=null)old.recycle();
            current.setText((page+1)+" / "+renderer.getPageCount());
            prev.setEnabled(page>0);next.setEnabled(page+1<renderer.getPageCount());
            minus.setEnabled(zoom>1);plus.setEnabled(zoom<3);
            vertical.scrollTo(0,0);horizontal.scrollTo(0,0);
        }catch(Exception e){Toast.makeText(this,"Impossible d’afficher la page.",Toast.LENGTH_SHORT).show();}
    }
    @Override protected void onDestroy(){
        if(image!=null)image.setImageDrawable(null);
        if(displayed!=null)displayed.recycle();
        if(renderer!=null)renderer.close();else if(descriptor!=null)try{descriptor.close();}catch(IOException ignored){}
        if(temporary!=null)temporary.delete();
        super.onDestroy();
    }
}
