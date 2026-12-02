package com.paperpen.chsl;

import android.view.View;
import android.widget.LinearLayout;
import android.widget.TextView;

import org.json.JSONObject;

/** List of previous year papers. */
public class PapersScreen extends Screen {

    public PapersScreen(MainActivity a) {
        super(a);
    }

    @Override
    protected void build() {
        LinearLayout main = Views.vertical(act);
        root.addView(main, fill());
        main.addView(header("Papers and practice sets"));

        LinearLayout page = page(22, 30);
        page.addView(Views.display(act, "All papers", 27));
        page.addView(Views.space(act, 9));
        page.addView(Views.bodySoft(act,
                "Previous year papers, the 2026 expected sets and syllabus practice sets. "
                        + "Each follows the Tier-I pattern: 100 questions, 200 marks, 60 minutes, "
                        + "with 0.50 negative marking."));
        page.addView(Views.space(act, 22));

        Store store = Store.get(act);
        for (final Paper p : Bank.get().papers) {
            TestResult best = store.bestFor(p.id);
            JSONObject saved = store.sessionJson();
            boolean inProgress = saved != null && p.id.equals(saved.optString("paper"))
                    && saved.optLong("endAt", 0) > System.currentTimeMillis();
            String sub = p.subtitle + "  ·  " + p.questions.size() + " questions  ·  " + p.minutes + " min";
            if (inProgress) sub += "  ·  in progress";
            String trailing = best == null ? null : Fmt.marks(best.score);
            LinearLayout row = Views.row(act, p.title, sub, trailing, new View.OnClickListener() {
                @Override public void onClick(View v) { start(p); }
            });
            page.addView(row);
            rule(page);
        }

        page.addView(Views.space(act, 24));
        page.addView(Views.bodySoft(act,
                "Previous year sets follow the original papers; practice sets are built from the "
                        + "official syllabus and the patterns that repeat in CHSL Tier-I."));

        main.addView(scroll(page), new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
    }

    private void start(Paper p) {
        Store store = Store.get(act);
        JSONObject saved = store.sessionJson();
        if (saved != null && p.id.equals(saved.optString("paper"))
                && saved.optLong("endAt", 0) > System.currentTimeMillis()) {
            router.push(TestScreen.resume(act, p, saved));
        } else {
            store.clearSession();
            router.push(TestScreen.mock(act, p));
        }
    }
}
