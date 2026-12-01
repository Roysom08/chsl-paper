package com.paperpen.chsl;

import android.graphics.Color;
import android.graphics.Typeface;
import android.view.Gravity;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;

/** Paper-styled bottom sheet for confirmations. */
public final class Sheet {

    private Sheet() {}

    public interface Action { void run(); }

    /** Two actions + dismiss-on-backdrop. */
    public static void show(MainActivity act, String caps, String title, String message,
                            String primaryLabel, final Action onPrimary,
                            String secondaryLabel, final Action onSecondary) {
        final FrameLayout host = act.overlay();
        final FrameLayout overlay = new FrameLayout(act);
        overlay.setLayoutParams(new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        overlay.setBackgroundColor(0x6614120F);
        overlay.setClickable(true);
        overlay.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) { dismiss(host, overlay); }
        });

        LinearLayout sheet = Views.vertical(act);
        sheet.setBackground(T.topRounded(T.PAPER, 8));
        sheet.setPadding(T.dp(22), T.dp(22), T.dp(22), T.dp(18));
        sheet.setClickable(true);
        sheet.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) { /* swallow */ }
        });

        if (caps != null) {
            TextView c = Views.caps(act, caps);
            sheet.addView(c);
            sheet.addView(Views.space(act, 10));
        }
        TextView t = Views.display(act, title, 21f);
        sheet.addView(t);
        if (message != null) {
            sheet.addView(Views.space(act, 8));
            TextView m = Views.bodySoft(act, message);
            m.setLineSpacing(T.dp(5), 1f);
            sheet.addView(m);
        }
        if (primaryLabel != null) {
            sheet.addView(Views.space(act, 20));
            TextView p = Views.primary(act, primaryLabel, new View.OnClickListener() {
                @Override public void onClick(View v) {
                    dismiss(host, overlay);
                    if (onPrimary != null) onPrimary.run();
                }
            });
            sheet.addView(p);
        }
        if (secondaryLabel != null) {
            sheet.addView(Views.space(act, 10));
            TextView s = Views.outline(act, secondaryLabel, new View.OnClickListener() {
                @Override public void onClick(View v) {
                    dismiss(host, overlay);
                    if (onSecondary != null) onSecondary.run();
                }
            });
            sheet.addView(s);
        }

        FrameLayout.LayoutParams sp = new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT);
        sp.gravity = Gravity.BOTTOM;
        overlay.addView(sheet, sp);
        host.addView(overlay);

        sheet.setTranslationY(T.dp(40));
        sheet.setAlpha(0f);
        sheet.animate().translationY(0).alpha(1f).setDuration(180).start();
    }

    private static void dismiss(FrameLayout host, FrameLayout overlay) {
        overlay.animate().alpha(0f).setDuration(120).withEndAction(new Runnable() {
            @Override public void run() {
                host.removeView(overlay);
            }
        }).start();
    }
}
