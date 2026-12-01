package com.paperpen.chsl;

import android.app.Activity;
import android.os.Bundle;
import android.widget.FrameLayout;

public class MainActivity extends Activity {

    private FrameLayout container;
    private FrameLayout overlay;
    private Router router;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        T.init(this);
        Bank.get().load(this);

        // Root view: screen content first, dialogs on top of it.
        FrameLayout rootView = new FrameLayout(this);
        rootView.setBackgroundColor(T.PAPER);

        container = new FrameLayout(this);
        container.setLayoutParams(new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        rootView.addView(container);

        overlay = new FrameLayout(this);
        overlay.setLayoutParams(new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        rootView.addView(overlay);

        setContentView(rootView);

        router = new Router(this, container);
        router.reset(new HomeScreen(this));
    }

    public Router router() {
        return router;
    }

    public FrameLayout overlay() {
        return overlay;
    }

    @Override
    public void onBackPressed() {
        if (overlay != null && overlay.getChildCount() > 0) {
            overlay.removeAllViews();
            return;
        }
        if (!router.back()) super.onBackPressed();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (router.current() != null) router.current().onPause();
    }
}
