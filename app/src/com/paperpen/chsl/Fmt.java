package com.paperpen.chsl;

import android.content.Context;

import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

/** Number, clock and date formatting. */
public final class Fmt {

    private Fmt() {}

    /** ms remaining -> m:ss or mm:ss */
    public static String clock(long millis) {
        long total = Math.max(0, millis) / 1000;
        long m = total / 60;
        long s = total % 60;
        return String.format(Locale.ENGLISH, "%02d:%02d", m, s);
    }

    public static String duration(long seconds) {
        long h = seconds / 3600;
        long m = (seconds % 3600) / 60;
        long s = seconds % 60;
        if (h > 0) return String.format(Locale.ENGLISH, "%d:%02d:%02d", h, m, s);
        return String.format(Locale.ENGLISH, "%02d:%02d", m, s);
    }

    /** 128.0 -> "128", 127.5 -> "127.5" */
    public static String marks(double v) {
        if (Math.abs(v - Math.rint(v)) < 0.001) return String.valueOf((long) Math.rint(v));
        return String.format(Locale.ENGLISH, "%.1f", v);
    }

    public static String pct(double v) {
        return String.format(Locale.ENGLISH, "%.0f%%", v);
    }

    public static String date(long millis) {
        return new SimpleDateFormat("d MMM yyyy", Locale.ENGLISH).format(new Date(millis));
    }

    public static String shortDate(long millis) {
        return new SimpleDateFormat("d MMM", Locale.ENGLISH).format(new Date(millis));
    }

    public static String topic(String t) {
        return t == null ? "" : t.toUpperCase(Locale.ENGLISH);
    }
}
