package com.paperpen.chsl;

import android.view.View;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.ScrollView;

/** Screens are plain views managed by the router. */
public abstract class Screen {

    protected final MainActivity act;
    protected final Router router;
    protected FrameLayout root;

    protected Screen(MainActivity a) {
        this.act = a;
        this.router = a.router();
    }

    public final View view() {
        if (root == null) {
            root = new FrameLayout(act);
            root.setBackgroundColor(T.PAPER);
            build();
        }
        return root;
    }

    protected abstract void build();

    /** Called when the screen is revealed again after a pop. */
    public void onShow() {}

    /** Called when the screen is covered or the app pauses. */
    public void onPause() {}

    /** Return true to consume the back press (e.g. show a dialog). */
    public boolean onBackRequested() { return false; }

    protected FrameLayout.LayoutParams fill() {
        return new FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT,
                FrameLayout.LayoutParams.MATCH_PARENT);
    }

    protected LinearLayout page(int sidePadDp, int bottomPadDp) {
        LinearLayout l = Views.vertical(act);
        l.setPadding(T.dp(sidePadDp), 0, T.dp(sidePadDp), T.dp(bottomPadDp));
        return l;
    }

    protected ScrollView scroll(View content) {
        ScrollView sv = new ScrollView(act);
        sv.setFillViewport(true);
        sv.setVerticalScrollBarEnabled(false);
        sv.setClipToPadding(false);
        sv.addView(content, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT));
        return sv;
    }

    /** Bar with a back arrow, then the screen title. */
    protected LinearLayout header(String title) {
        LinearLayout bar = Views.horizontal(act);
        bar.setPadding(T.dp(6), T.dp(6), T.dp(14), T.dp(6));
        bar.setMinimumHeight(T.dp(54));
        bar.addView(Views.iconButton(act, R.drawable.ic_back, T.INK, 21, new View.OnClickListener() {
            @Override public void onClick(View v) { router.back(); }
        }));
        android.widget.TextView t = Views.tv(act, title, 13f, T.INK_SOFT, T.sansMed());
        t.setSingleLine(true);
        t.setEllipsize(android.text.TextUtils.TruncateAt.END);
        bar.addView(t, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        return bar;
    }

    /** Full-width vertical content inside a scroll view. */
    protected ScrollView body(LinearLayout content) {
        return scroll(content);
    }

    protected void rule(LinearLayout parent) {
        parent.addView(Views.hairline(act, T.RULE_SOFT));
    }
}
