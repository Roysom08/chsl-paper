package com.paperpen.chsl;

import android.text.TextUtils;
import android.view.View;
import android.widget.LinearLayout;
import android.widget.TextView;

/** Scrollable list of all questions in an attempt, with outcomes. */
public class ReviewScreen extends Screen {

    private final TestResult r;

    public ReviewScreen(MainActivity a, TestResult r) {
        super(a);
        this.r = r;
    }

    @Override
    protected void build() {
        LinearLayout main = Views.vertical(act);
        root.addView(main, fill());
        main.addView(header("Solutions"));

        LinearLayout page = page(22, 30);
        page.addView(Views.display(act, "Solutions", 27));
        page.addView(Views.space(act, 9));
        page.addView(Views.bodySoft(act, r.title + "  ·  tap a question to see the answer and explanation."));
        page.addView(Views.space(act, 18));

        String current = null;
        for (int i = 0; i < r.questions.size(); i++) {
            final Question q = r.questions.get(i);
            if (!q.section.equals(current)) {
                current = q.section;
                page.addView(Views.space(act, i == 0 ? 0 : 14));
                page.addView(Views.caps(act, current));
                page.addView(Views.space(act, 6));
                page.addView(Views.hairline(act, T.RULE));
            }
            page.addView(row(i, q));
        }

        main.addView(scroll(page), new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
    }

    private View row(final int i, final Question q) {
        final int given = r.answers == null ? -1 : r.answers[i];
        LinearLayout row = Views.vertical(act);
        row.setPadding(0, T.dp(14), 0, T.dp(14));
        row.setClickable(true);

        LinearLayout top = Views.horizontal(act);
        TextView num = Views.tv(act, "Q " + (i + 1), 11f, T.INK_FAINT, T.mono());
        top.addView(num);
        top.addView(Views.grow(act));

        int markColor = given < 0 ? T.INK_FAINT : (given == q.answer ? T.RIGHT : T.WRONG);
        View dot = new View(act);
        dot.setBackground(T.box(markColor, 0, 1, 0));
        top.addView(dot, new LinearLayout.LayoutParams(T.dp(7), T.dp(7)));
        row.addView(top);
        row.addView(Views.space(act, 7));

        TextView text = Views.tv(act, q.text, 14.5f, T.INK, T.sans());
        text.setMaxLines(3);
        text.setEllipsize(TextUtils.TruncateAt.END);
        text.setLineSpacing(T.dp(4), 1f);
        row.addView(text);

        row.addView(Views.space(act, 6));
        String label;
        if (given < 0) label = "Not attempted  ·  correct answer " + q.letter(q.answer);
        else if (given == q.answer) label = "Correct  ·  " + q.letter(q.answer);
        else label = "Your answer " + q.letter(given) + "  ·  correct " + q.letter(q.answer);
        row.addView(Views.tv(act, label, 11.5f, T.INK_FAINT, T.sans()));

        row.setBackground(new android.graphics.drawable.RippleDrawable(
                android.content.res.ColorStateList.valueOf(0x0F000000), null, null));
        row.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) {
                router.push(new ReviewDetailScreen(act, q, given));
            }
        });
        LinearLayout wrap = Views.vertical(act);
        wrap.addView(row);
        wrap.addView(Views.hairline(act, T.RULE_SOFT));
        return wrap;
    }
}
