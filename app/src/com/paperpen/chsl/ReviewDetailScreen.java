package com.paperpen.chsl;

import android.graphics.Color;
import android.text.TextUtils;
import android.view.Gravity;
import android.view.View;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;

/** One question with the correct option, the given option and the explanation. */
public class ReviewDetailScreen extends Screen {

    private final Question q;
    private final int given;
    private ImageView bookmarkIcon;

    public ReviewDetailScreen(MainActivity a, Question q, int given) {
        super(a);
        this.q = q;
        this.given = given;
    }

    @Override
    protected void build() {
        LinearLayout main = Views.vertical(act);
        root.addView(main, fill());

        LinearLayout bar = Views.horizontal(act);
        bar.setPadding(T.dp(6), T.dp(6), T.dp(6), T.dp(6));
        bar.addView(Views.iconButton(act, R.drawable.ic_back, T.INK, 21, new View.OnClickListener() {
            @Override public void onClick(View v) { router.back(); }
        }));
        TextView t = Views.tv(act, q.section, 13f, T.INK_SOFT, T.sansMed());
        t.setSingleLine(true);
        t.setEllipsize(TextUtils.TruncateAt.END);
        bar.addView(t, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        bookmarkIcon = Views.iconButton(act, R.drawable.ic_bookmark, T.INK_SOFT, 20,
                new View.OnClickListener() {
                    @Override public void onClick(View v) {
                        Store.get(act).toggleBookmark(q.key);
                        refreshBookmark();
                    }
                });
        bar.addView(bookmarkIcon);
        main.addView(bar);
        main.addView(Views.hairline(act, T.RULE));

        LinearLayout page = page(22, 30);
        page.addView(Views.caps(act, q.topic));
        page.addView(Views.space(act, 14));
        page.addView(Views.questionText(act, q.text));
        page.addView(Views.space(act, 20));

        for (int i = 0; i < q.options.length; i++) {
            page.addView(option(i));
            page.addView(Views.space(act, 10));
        }

        page.addView(Views.space(act, 10));
        LinearLayout card = Views.vertical(act);
        card.setBackground(T.box(T.CARD, T.RULE_SOFT, 3, 1));
        card.setPadding(T.dp(15), T.dp(14), T.dp(15), T.dp(15));
        card.addView(Views.caps(act, "Explanation"));
        card.addView(Views.space(act, 8));
        card.addView(Views.bodySoft(act, TextUtils.isEmpty(q.explanation)
                ? "The correct option is " + q.letter(q.answer) + "."
                : q.explanation));
        page.addView(card);

        if (given < 0) {
            page.addView(Views.space(act, 12));
            page.addView(Views.tv(act, "Not attempted", 12f, T.INK_FAINT, T.sans()));
        }

        main.addView(scroll(page), new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
        refreshBookmark();
    }

    private View option(int i) {
        boolean correct = i == q.answer;
        boolean chosenWrong = i == given && given != q.answer;

        LinearLayout row = Views.horizontal(act);
        row.setPadding(T.dp(12), T.dp(13), T.dp(16), T.dp(13));
        int bg = T.CARD, border = T.RULE, letterBg = Color.TRANSPARENT,
                letterBorder = T.RULE, letterColor = T.INK_SOFT;
        float borderW = 1f;
        if (correct) {
            bg = T.RIGHT_WASH; border = T.RIGHT; letterBg = T.RIGHT; letterBorder = T.RIGHT;
            letterColor = T.PAPER; borderW = 1.3f;
        } else if (chosenWrong) {
            bg = T.WRONG_WASH; border = T.WRONG; letterBg = T.WRONG; letterBorder = T.WRONG;
            letterColor = T.PAPER; borderW = 1.3f;
        }
        row.setBackground(T.box(bg, border, 8, borderW));
        row.setElevation(T.dp(2));

        TextView letter = Views.tv(act, q.letter(i), 12.5f, letterColor, T.sansMed());
        letter.setGravity(Gravity.CENTER);
        letter.setBackground(T.box(letterBg, letterBorder, 15, 1));
        LinearLayout.LayoutParams llp = new LinearLayout.LayoutParams(T.dp(30), T.dp(30));
        llp.rightMargin = T.dp(13);
        row.addView(letter, llp);

        TextView text = Views.tv(act, q.options[i], 14.5f, T.INK, correct ? T.sansMed() : T.sans());
        text.setLineSpacing(T.dp(4), 1f);
        row.addView(text, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        return row;
    }

    private void refreshBookmark() {
        boolean on = Store.get(act).isBookmarked(q.key);
        bookmarkIcon.setImageResource(on ? R.drawable.ic_bookmark_filled : R.drawable.ic_bookmark);
        bookmarkIcon.setColorFilter(on ? T.INK : T.INK_SOFT);
    }
}
