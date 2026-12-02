package com.paperpen.chsl;

import android.content.Context;
import android.graphics.Color;
import android.graphics.Typeface;
import android.graphics.drawable.GradientDrawable;
import android.text.TextUtils;
import android.view.Gravity;
import android.view.View;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

/** Small factory of the app's typographic primitives. */
public final class Views {

    private Views() {}

    public static LinearLayout vertical(Context c) {
        LinearLayout l = new LinearLayout(c);
        l.setOrientation(LinearLayout.VERTICAL);
        return l;
    }

    public static LinearLayout horizontal(Context c) {
        LinearLayout l = new LinearLayout(c);
        l.setOrientation(LinearLayout.HORIZONTAL);
        l.setGravity(Gravity.CENTER_VERTICAL);
        return l;
    }

    public static TextView tv(Context c, CharSequence s, float sp, int color, Typeface tf) {
        TextView t = new TextView(c);
        t.setText(s);
        t.setTextSize(sp);
        t.setTextColor(color);
        t.setTypeface(tf);
        t.setIncludeFontPadding(false);
        return t;
    }

    /** Small uppercase label used above groups and around metadata. */
    public static TextView caps(Context c, String s) {
        TextView t = tv(c, s == null ? "" : s.toUpperCase(), 10.5f, T.INK_FAINT, T.sansMed());
        t.setLetterSpacing(0.17f);
        return t;
    }

    public static TextView capsInk(Context c, String s) {
        TextView t = tv(c, s == null ? "" : s.toUpperCase(), 10.5f, T.INK, T.sansMed());
        t.setLetterSpacing(0.17f);
        return t;
    }

    public static TextView display(Context c, String s, float sp) {
        TextView t = tv(c, s, sp, T.INK, T.serif());
        t.setLineSpacing(T.dp(2), 1f);
        return t;
    }

    public static TextView body(Context c, String s) {
        TextView t = tv(c, s, 15f, T.INK, T.sans());
        t.setLineSpacing(T.dp(5), 1f);
        return t;
    }

    public static TextView bodySoft(Context c, String s) {
        TextView t = tv(c, s, 13.5f, T.INK_SOFT, T.sans());
        t.setLineSpacing(T.dp(4), 1f);
        return t;
    }

    public static TextView questionText(Context c, String s) {
        TextView t = tv(c, s, 17f, T.INK, T.sans());
        t.setLineSpacing(T.dp(7), 1f);
        return t;
    }

    public static View hairline(Context c, int color) {
        View v = new View(c);
        v.setBackgroundColor(color);
        v.setLayoutParams(new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, Math.max(1, T.dp(0.7f))));
        return v;
    }

    public static View space(Context c, int dp) {
        View v = new View(c);
        v.setLayoutParams(new LinearLayout.LayoutParams(1, T.dp(dp)));
        return v;
    }

    public static View grow(Context c) {
        View v = new View(c);
        v.setLayoutParams(new LinearLayout.LayoutParams(0, 1, 1f));
        return v;
    }

    public static LinearLayout card(Context c, int padDp) {
        LinearLayout l = vertical(c);
        l.setBackground(T.box(T.CARD, T.RULE_SOFT, 4, 1));
        l.setPadding(T.dp(padDp), T.dp(padDp), T.dp(padDp), T.dp(padDp));
        return l;
    }

    /** Filled ink button. */
    public static TextView primary(Context c, String s, View.OnClickListener l) {
        TextView t = tv(c, s, 15f, T.PAPER, T.sansMed());
        t.setGravity(Gravity.CENTER);
        t.setLetterSpacing(0.01f);
        t.setBackground(T.box(T.INK, 0, 3, 0));
        t.setClickable(true);
        t.setFocusable(true);
        T.ripple(t, 0x33FFFFFF);
        t.setLayoutParams(new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, T.dp(52)));
        if (l != null) t.setOnClickListener(l);
        return t;
    }

    public static TextView outline(Context c, String s, View.OnClickListener l) {
        TextView t = tv(c, s, 14.5f, T.INK, T.sansMed());
        t.setGravity(Gravity.CENTER);
        t.setBackground(T.box(Color.TRANSPARENT, T.INK, 3, 1.2f));
        t.setClickable(true);
        t.setFocusable(true);
        T.ripple(t, 0x1A000000);
        t.setLayoutParams(new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, T.dp(50)));
        if (l != null) t.setOnClickListener(l);
        return t;
    }

    /** Borderless text action. */
    public static TextView textAction(Context c, String s, int color, View.OnClickListener l) {
        TextView t = tv(c, s, 13.5f, color, T.sansMed());
        t.setGravity(Gravity.CENTER);
        t.setPadding(T.dp(10), T.dp(10), T.dp(10), T.dp(10));
        t.setClickable(true);
        t.setFocusable(true);
        if (l != null) t.setOnClickListener(l);
        return t;
    }

    public static ImageView icon(Context c, int res, int color, int sizeDp) {
        ImageView iv = new ImageView(c);
        iv.setImageResource(res);
        iv.setColorFilter(color);
        iv.setScaleType(ImageView.ScaleType.FIT_CENTER);
        int s = T.dp(sizeDp);
        iv.setLayoutParams(new LinearLayout.LayoutParams(s, s));
        return iv;
    }

    /** 44dp square tap target with a softly tinted round ripple. */
    public static ImageView iconButton(Context c, int res, int color, int sizeDp, View.OnClickListener l) {
        ImageView iv = new ImageView(c);
        iv.setImageResource(res);
        iv.setColorFilter(color);
        iv.setScaleType(ImageView.ScaleType.FIT_CENTER);
        int box = T.dp(44);
        iv.setLayoutParams(new LinearLayout.LayoutParams(box, box));
        int p = T.dp((44 - sizeDp) / 2);
        iv.setPadding(p, p, p, p);
        GradientDrawable g = new GradientDrawable();
        g.setShape(GradientDrawable.OVAL);
        g.setColor(Color.TRANSPARENT);
        iv.setBackground(new android.graphics.drawable.RippleDrawable(
                android.content.res.ColorStateList.valueOf(0x14000000), g, null));
        iv.setClickable(true);
        iv.setFocusable(true);
        if (l != null) iv.setOnClickListener(l);
        return iv;
    }

    /** Boxed navigation row for the home screen: title, optional subtitle, trailing value, chevron. */
    public static LinearLayout cardRow(Context c, String title, String sub, String trailing, View.OnClickListener l) {
        LinearLayout row = horizontal(c);
        row.setPadding(T.dp(16), T.dp(15), T.dp(14), T.dp(15));
        row.setMinimumHeight(T.dp(62));
        row.setClickable(true);
        row.setFocusable(true);
        row.setBackground(T.surface(T.CARD, T.RULE, 10, 1, 0x14000000));
        row.setElevation(T.dp(2));
        if (l != null) row.setOnClickListener(l);

        LinearLayout textCol = vertical(c);
        textCol.addView(tv(c, title, 15.5f, T.INK, T.sansMed()));
        if (!TextUtils.isEmpty(sub)) {
            TextView s = tv(c, sub, 12.5f, T.INK_FAINT, T.sans());
            s.setPadding(0, T.dp(4), 0, 0);
            textCol.addView(s);
        }
        row.addView(textCol, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

        if (!TextUtils.isEmpty(trailing)) {
            TextView tr = tv(c, trailing, 12.5f, T.INK_SOFT, T.mono());
            tr.setPadding(0, 0, T.dp(8), 0);
            row.addView(tr);
        }
        row.addView(icon(c, R.drawable.ic_chevron, T.INK_FAINT, 15));
        return row;
    }

    /** Standard list row: title, optional subtitle, trailing value, chevron. */
    public static LinearLayout row(Context c, String title, String sub, String trailing, View.OnClickListener l) {
        LinearLayout row = horizontal(c);
        row.setPadding(0, T.dp(15), 0, T.dp(15));
        row.setMinimumHeight(T.dp(56));
        row.setClickable(l != null);
        int rippleMask = 0x0F000000;
        if (l != null) row.setOnClickListener(l);

        LinearLayout textCol = vertical(c);
        TextView t = tv(c, title, 15.5f, T.INK, T.sansMed());
        textCol.addView(t);
        if (!TextUtils.isEmpty(sub)) {
            TextView s = tv(c, sub, 12.5f, T.INK_FAINT, T.sans());
            s.setPadding(0, T.dp(4), 0, 0);
            textCol.addView(s);
        }
        row.addView(textCol, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

        if (!TextUtils.isEmpty(trailing)) {
            TextView tr = tv(c, trailing, 12.5f, T.INK_SOFT, T.mono());
            tr.setGravity(Gravity.CENTER_VERTICAL | Gravity.END);
            LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.WRAP_CONTENT, LinearLayout.LayoutParams.WRAP_CONTENT);
            lp.rightMargin = T.dp(8);
            row.addView(tr, lp);
        }
        ImageView chev = icon(c, R.drawable.ic_chevron, T.INK_FAINT, 15);
        row.addView(chev);

        GradientDrawable bg = new GradientDrawable();
        bg.setColor(Color.TRANSPARENT);
        if (l != null) {
            row.setBackground(new android.graphics.drawable.RippleDrawable(
                    android.content.res.ColorStateList.valueOf(rippleMask), bg, null));
        }
        return row;
    }

}
