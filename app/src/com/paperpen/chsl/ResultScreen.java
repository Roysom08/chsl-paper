package com.paperpen.chsl;

import android.view.View;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.util.LinkedHashMap;

/** Score summary with section breakdown. */
public class ResultScreen extends Screen {

    private final TestResult r;
    private final boolean timeUp;

    public ResultScreen(MainActivity a, TestResult r, boolean timeUp) {
        super(a);
        this.r = r;
        this.timeUp = timeUp;
    }

    @Override
    protected void build() {
        LinearLayout main = Views.vertical(act);
        root.addView(main, fill());
        main.addView(header(r.title));

        LinearLayout page = page(22, 32);

        if (timeUp) {
            TextView t = Views.caps(act, "Time up");
            t.setTextColor(T.WRONG);
            page.addView(t);
            page.addView(Views.space(act, 12));
        } else {
            page.addView(Views.caps(act, r.practice ? "Practice complete" : "Test complete"));
            page.addView(Views.space(act, 12));
        }

        String scoreText = r.practice
                ? r.correct + " / " + r.total
                : Fmt.marks(r.score) + " / " + Fmt.marks(r.max);
        page.addView(Views.display(act, scoreText, 43));
        page.addView(Views.space(act, 8));

        String caption = r.practice
                ? "correct answers  ·  " + Fmt.pct(r.accuracy()) + " accuracy"
                : "marks  ·  " + Fmt.pct(r.accuracy()) + " accuracy  ·  " + Fmt.duration(r.seconds);
        page.addView(Views.bodySoft(act, caption));
        page.addView(Views.space(act, 22));
        page.addView(Views.hairline(act, T.RULE));
        page.addView(Views.space(act, 18));

        LinearLayout stats = Views.horizontal(act);
        addStat(stats, String.valueOf(r.correct), "Correct", T.RIGHT);
        addStat(stats, String.valueOf(r.wrong), "Wrong", T.WRONG);
        addStat(stats, String.valueOf(r.skipped), "Skipped", T.INK_FAINT);
        addStat(stats, Fmt.duration(r.seconds), "Time", T.INK);
        page.addView(stats);

        page.addView(Views.space(act, 24));
        page.addView(Views.caps(act, "Section breakdown"));
        page.addView(Views.space(act, 12));

        LinkedHashMap<String, int[]> map = r.sectionMap();
        for (String s : map.keySet()) {
            int[] pair = map.get(s);
            page.addView(sectionRow(s, pair[0], pair[1]));
            page.addView(Views.space(act, 16));
        }

        if (!r.practice) {
            page.addView(Views.space(act, 6));
            page.addView(Views.bodySoft(act,
                    "Scoring: +2 per correct answer, \u22120.50 per wrong answer."));
        }

        page.addView(Views.space(act, 26));
        page.addView(Views.primary(act, "Review solutions", new View.OnClickListener() {
            @Override public void onClick(View v) { router.push(new ReviewScreen(act, r)); }
        }));

        final Paper p = Bank.get().paper(r.paperId);
        if (!r.practice && p != null) {
            page.addView(Views.space(act, 10));
            page.addView(Views.outline(act, "Retake this paper", new View.OnClickListener() {
                @Override public void onClick(View v) { router.replace(TestScreen.mock(act, p)); }
            }));
        }

        page.addView(Views.space(act, 6));
        TextView home = Views.textAction(act, "Back to home", T.INK_SOFT, new View.OnClickListener() {
            @Override public void onClick(View v) { router.reset(new HomeScreen(act)); }
        });
        page.addView(home);

        main.addView(scroll(page), new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
    }

    private void addStat(LinearLayout parent, String value, String label, int valueColor) {
        LinearLayout col = Views.vertical(act);
        TextView v = Views.tv(act, value, 20f, valueColor, T.mono());
        col.addView(v);
        TextView l = Views.tv(act, label.toUpperCase(), 9f, T.INK_FAINT, T.sansMed());
        l.setLetterSpacing(0.14f);
        l.setPadding(0, T.dp(4), 0, 0);
        col.addView(l);
        parent.addView(col, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
    }

    private View sectionRow(String name, int correct, int total) {
        LinearLayout wrap = Views.vertical(act);
        LinearLayout line = Views.horizontal(act);
        line.addView(Views.tv(act, name, 13.5f, T.INK, T.sans()),
                new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        TextView val = Views.tv(act, correct + " / " + total, 12.5f, T.INK_SOFT, T.mono());
        line.addView(val);
        wrap.addView(line);
        wrap.addView(Views.space(act, 9));

        LinearLayout track = Views.horizontal(act);
        track.setBackgroundColor(T.RULE_SOFT);
        View filled = new View(act);
        filled.setBackgroundColor(T.INK);
        int w = total == 0 ? 0 : Math.max(0, correct);
        if (w > 0) {
            track.addView(filled, new LinearLayout.LayoutParams(0, T.dp(3), w));
        }
        int rest = Math.max(0, total - correct);
        if (rest > 0) {
            track.addView(new View(act), new LinearLayout.LayoutParams(0, T.dp(3), rest));
        }
        wrap.addView(track, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, T.dp(3)));
        return wrap;
    }
}
