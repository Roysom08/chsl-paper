package com.paperpen.chsl;

import android.content.Context;
import android.graphics.Typeface;
import android.graphics.drawable.Drawable;
import android.graphics.drawable.GradientDrawable;
import android.graphics.drawable.RippleDrawable;
import android.content.res.ColorStateList;
import android.view.View;

/** Design tokens for the paper-and-ink visual language. */
public final class T {
    public static final int PAPER     = 0xFFF7F4EE;
    public static final int CARD      = 0xFFFDFBF6;
    public static final int INK       = 0xFF14120F;
    public static final int INK_SOFT  = 0xFF5F594D;
    public static final int INK_FAINT = 0xFF9A9285;
    public static final int RULE      = 0xFFD9D3C4;
    public static final int RULE_SOFT = 0xFFE7E2D5;
    public static final int WASH      = 0xFFEDE9DE;
    public static final int WRONG     = 0xFF9B3A28;
    public static final int RIGHT     = 0xFF35624A;
    public static final int RIGHT_WASH = 0xFFE9EFE9;
    public static final int WRONG_WASH = 0xFFF5EBE7;

    private static float density = 1f;

    private T() {}

    public static void init(Context c) {
        density = c.getResources().getDisplayMetrics().density;
    }

    public static int dp(float v) { return Math.round(v * density); }

    public static Typeface serif() { return Typeface.create("serif", Typeface.NORMAL); }
    public static Typeface serifBold() { return Typeface.create("serif", Typeface.BOLD); }
    public static Typeface sans() { return Typeface.create("sans-serif", Typeface.NORMAL); }
    public static Typeface sansMed() { return Typeface.create("sans-serif-medium", Typeface.NORMAL); }
    public static Typeface mono() { return Typeface.create("monospace", Typeface.NORMAL); }

    public static GradientDrawable box(int fill, int strokeColor, float radiusDp, float strokeDp) {
        GradientDrawable g = new GradientDrawable();
        g.setShape(GradientDrawable.RECTANGLE);
        g.setColor(fill);
        if (strokeDp > 0) g.setStroke(Math.max(1, dp(strokeDp)), strokeColor);
        g.setCornerRadius(dp(radiusDp));
        return g;
    }

    /** Rounded surface with a pressed state layer, for tappable cards such as answer options. */
    public static Drawable surface(int fill, int strokeColor, float radiusDp, float strokeDp, int rippleColor) {
        GradientDrawable content = box(fill, strokeColor, radiusDp, strokeDp);
        GradientDrawable mask = new GradientDrawable();
        mask.setShape(GradientDrawable.RECTANGLE);
        mask.setCornerRadius(dp(radiusDp));
        mask.setColor(0xFFFFFFFF);
        return new RippleDrawable(ColorStateList.valueOf(rippleColor), content, mask);
    }

    public static GradientDrawable topRounded(int fill, float radiusDp) {
        GradientDrawable g = new GradientDrawable();
        g.setColor(fill);
        g.setCornerRadii(new float[]{dp(radiusDp), dp(radiusDp), dp(radiusDp), dp(radiusDp), 0, 0, 0, 0});
        return g;
    }

    public static void ripple(View v, int maskColor) {
        Drawable bg = v.getBackground();
        v.setBackground(new RippleDrawable(ColorStateList.valueOf(maskColor), bg, null));
    }
}
