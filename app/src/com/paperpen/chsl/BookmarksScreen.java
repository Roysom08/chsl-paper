package com.paperpen.chsl;

import android.text.TextUtils;
import android.view.View;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.util.ArrayList;

/** Questions marked for later revision. */
public class BookmarksScreen extends Screen {

    private LinearLayout page;
    private ScrollViewHost host;

    public BookmarksScreen(MainActivity a) {
        super(a);
    }

    private static class ScrollViewHost {
        LinearLayout container;
    }

    @Override
    protected void build() {
        LinearLayout main = Views.vertical(act);
        root.addView(main, fill());
        main.addView(header("Saved questions"));

        page = page(22, 30);
        host = new ScrollViewHost();
        host.container = page;

        main.addView(scroll(page), new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
        render();
    }

    @Override
    public void onShow() {
        if (page != null) render();
    }

    private void render() {
        page.removeAllViews();
        page.addView(Views.display(act, "Saved questions", 27));
        page.addView(Views.space(act, 9));

        ArrayList<Question> list = new ArrayList<>(Bank.get().bookmarked(act, Store.get(act)));
        if (list.isEmpty()) {
            page.addView(Views.bodySoft(act,
                    "Nothing saved yet. Tap the bookmark icon while attempting a question to keep it here."));
            return;
        }
        page.addView(Views.bodySoft(act, list.size() + " question"
                + (list.size() == 1 ? "" : "s") + " marked for revision."));
        page.addView(Views.space(act, 16));

        String section = null;
        for (final Question q : list) {
            if (!q.section.equals(section)) {
                section = q.section;
                if (page.getChildCount() > 4) {
                    page.addView(Views.space(act, 10));
                    page.addView(Views.hairline(act, T.RULE));
                    page.addView(Views.space(act, 10));
                }
                page.addView(Views.caps(act, section));
                page.addView(Views.space(act, 4));
            }
            LinearLayout row = Views.vertical(act);
            row.setPadding(0, T.dp(11), 0, T.dp(11));
            row.setClickable(true);
            TextView topic = Views.tv(act, Fmt.topic(q.topic), 10f, T.INK_FAINT, T.sansMed());
            topic.setLetterSpacing(0.14f);
            row.addView(topic);
            row.addView(Views.space(act, 6));
            TextView text = Views.tv(act, q.text, 14.5f, T.INK, T.sans());
            text.setMaxLines(3);
            text.setEllipsize(TextUtils.TruncateAt.END);
            text.setLineSpacing(T.dp(4), 1f);
            row.addView(text);
            row.setOnClickListener(new View.OnClickListener() {
                @Override public void onClick(View v) {
                    router.push(new ReviewDetailScreen(act, q, -1));
                }
            });
            page.addView(row);
            page.addView(Views.hairline(act, T.RULE_SOFT));
        }
    }
}
