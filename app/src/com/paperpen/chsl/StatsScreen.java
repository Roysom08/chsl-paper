package com.paperpen.chsl;

import android.view.View;
import android.widget.LinearLayout;
import android.widget.TextView;

import java.util.ArrayList;
import java.util.LinkedHashMap;

/** Aggregate performance across attempts. */
public class StatsScreen extends Screen {

    public StatsScreen(MainActivity a) {
        super(a);
    }

    @Override
    protected void build() {
        LinearLayout main = Views.vertical(act);
        root.addView(main, fill());
        main.addView(header("Performance"));

        LinearLayout page = page(22, 32);
        page.addView(Views.display(act, "Performance", 27));
        page.addView(Views.space(act, 9));

        ArrayList<TestResult> results = Store.get(act).results();
        ArrayList<TestResult> mocks = new ArrayList<>();
        for (TestResult r : results) if (!r.practice) mocks.add(r);

        if (mocks.isEmpty() && results.isEmpty()) {
            page.addView(Views.bodySoft(act, "No attempts yet. Scores appear here after your first test."));
            page.addView(Views.space(act, 24));
            page.addView(Views.primary(act, "Take the full mock test", new View.OnClickListener() {
                @Override public void onClick(View v) { router.reset(new HomeScreen(act)); }
            }));
            main.addView(scroll(page), new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
            return;
        }

        double best = 0, avg = 0;
        int correct = 0, wrong = 0;
        for (TestResult r : mocks) {
            best = Math.max(best, r.score);
            avg += r.score;
            correct += r.correct;
            wrong += r.wrong;
        }
        avg = mocks.isEmpty() ? 0 : avg / mocks.size();
        double accuracy = (correct + wrong) == 0 ? 0 : correct * 100.0 / (correct + wrong);

        page.addView(Views.bodySoft(act, mocks.size() + " full mock attempt"
                + (mocks.size() == 1 ? "" : "s") + " recorded on this device."));
        page.addView(Views.space(act, 20));

        LinearLayout grid = Views.vertical(act);
        grid.addView(numberRow("Best score", Fmt.marks(best) + " / 200", "Average", Fmt.marks(avg)));
        grid.addView(Views.space(act, 14));
        grid.addView(Views.hairline(act, T.RULE_SOFT));
        grid.addView(Views.space(act, 14));
        grid.addView(numberRow("Attempts", String.valueOf(mocks.size()), "Accuracy", Fmt.pct(accuracy)));
        page.addView(grid);

        page.addView(Views.space(act, 28));
        page.addView(Views.caps(act, "Section average"));
        page.addView(Views.space(act, 14));

        LinkedHashMap<String, int[]> sections = new LinkedHashMap<>();
        for (TestResult r : results) {
            LinkedHashMap<String, int[]> m = r.sectionMap();
            for (String s : m.keySet()) {
                int[] acc = sections.get(s);
                if (acc == null) {
                    acc = new int[]{0, 0};
                    sections.put(s, acc);
                }
                acc[0] += m.get(s)[0];
                acc[1] += m.get(s)[1];
            }
        }
        for (String s : sections.keySet()) {
            int[] pair = sections.get(s);
            int pct = pair[1] == 0 ? 0 : Math.round(pair[0] * 100f / pair[1]);
            page.addView(sectionBar(s, pct));
            page.addView(Views.space(act, 15));
        }

        if (!results.isEmpty()) {
            page.addView(Views.space(act, 16));
            page.addView(Views.caps(act, "Recent attempts"));
            page.addView(Views.space(act, 2));
            int shown = 0;
            for (final TestResult r : results) {
                if (shown++ >= 8) break;
                page.addView(Views.row(act, r.title,
                        Fmt.date(r.at) + "  ·  " + Fmt.duration(r.seconds),
                        r.practice ? r.correct + "/" + r.total : Fmt.marks(r.score),
                        new View.OnClickListener() {
                            @Override public void onClick(View v) {
                                router.push(new ReviewScreen(act, r));
                            }
                        }));
                rule(page);
            }
        }

        main.addView(scroll(page), new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
    }

    private View numberRow(String label1, String value1, String label2, String value2) {
        LinearLayout row = Views.horizontal(act);
        row.addView(metric(label1, value1), new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        row.addView(metric(label2, value2), new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        return row;
    }

    private View metric(String label, String value) {
        LinearLayout col = Views.vertical(act);
        col.addView(Views.tv(act, label, 12f, T.INK_FAINT, T.sans()));
        col.addView(Views.space(act, 6));
        col.addView(Views.tv(act, value, 24f, T.INK, T.serif()));
        return col;
    }

    private View sectionBar(String name, final int pct) {
        LinearLayout wrap = Views.vertical(act);
        LinearLayout line = Views.horizontal(act);
        line.addView(Views.tv(act, name, 13.5f, T.INK, T.sans()),
                new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        line.addView(Views.tv(act, pct + "%", 12.5f, T.INK_SOFT, T.mono()));
        wrap.addView(line);
        wrap.addView(Views.space(act, 9));

        LinearLayout track = Views.horizontal(act);
        if (pct > 0) track.addView(filled(), new LinearLayout.LayoutParams(0, T.dp(3), pct));
        if (pct < 100) track.addView(new View(act), new LinearLayout.LayoutParams(0, T.dp(3), Math.max(1, 100 - pct)));
        track.setBackgroundColor(T.RULE_SOFT);
        wrap.addView(track, new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, T.dp(3)));
        return wrap;
    }

    private View filled() {
        View v = new View(act);
        v.setBackgroundColor(T.INK);
        return v;
    }
}
