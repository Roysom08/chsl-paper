package com.paperpen.chsl;

import android.view.View;
import android.widget.FrameLayout;

import java.util.ArrayList;

/** Tiny stack router; screens keep their views so back is instant. */
public class Router {

    private final MainActivity act;
    private final FrameLayout host;
    private final ArrayList<Screen> stack = new ArrayList<>();

    Router(MainActivity a, FrameLayout h) {
        this.act = a;
        this.host = h;
    }

    public Screen current() {
        return stack.isEmpty() ? null : stack.get(stack.size() - 1);
    }

    public void reset(Screen s) {
        if (current() != null) current().onPause();
        stack.clear();
        stack.add(s);
        show(s, false);
    }

    public void push(Screen s) {
        if (current() != null) current().onPause();
        stack.add(s);
        show(s, true);
    }

    public void replace(Screen s) {
        if (!stack.isEmpty()) {
            current().onPause();
            stack.remove(stack.size() - 1);
        }
        stack.add(s);
        show(s, false);
    }

    /** Back press: the screen may consume it (for example to confirm). */
    public boolean back() {
        return back(false);
    }

    /** Pops a screen without asking it to handle the back press. */
    public boolean pop() {
        return back(true);
    }

    private boolean back(boolean force) {
        Screen c = current();
        if (!force && c != null && c.onBackRequested()) return true;
        if (stack.size() <= 1) return false;
        c.onPause();
        stack.remove(stack.size() - 1);
        Screen prev = current();
        host.removeAllViews();
        View v = prev.view();
        host.addView(v);
        prev.onShow();
        animateIn(v, true);
        return true;
    }

    private void show(final Screen s, boolean animate) {
        host.removeAllViews();
        View v = s.view();
        host.addView(v);
        s.onShow();
        if (animate) animateIn(v, false);
    }

    private void animateIn(View v, boolean fromLeft) {
        int w = act.getResources().getDisplayMetrics().widthPixels;
        float start = (fromLeft ? -1 : 1) * Math.min(w * 0.06f, T.dp(26));
        v.setTranslationX(start);
        v.setAlpha(0.4f);
        v.animate().translationX(0).alpha(1f).setDuration(170).start();
    }
}
