package com.paperpen.chsl;

import android.view.View;
import android.widget.LinearLayout;

import java.util.ArrayList;

/** Topics inside one section, plus a sectional test. */
public class TopicsScreen extends Screen {

    private final String section;

    public TopicsScreen(MainActivity a, String section) {
        super(a);
        this.section = section;
    }

    @Override
    protected void build() {
        LinearLayout main = Views.vertical(act);
        root.addView(main, fill());
        main.addView(header(section));

        LinearLayout page = page(22, 30);
        page.addView(Views.caps(act, "Practice"));
        page.addView(Views.space(act, 12));
        page.addView(Views.display(act, section, 27));
        page.addView(Views.space(act, 9));
        page.addView(Views.bodySoft(act,
                "Answer one question at a time. Each answer is marked instantly with an explanation."));
        page.addView(Views.space(act, 22));

        final ArrayList<Question> all = Bank.get().section(section);
        final ArrayList<Question> sectional = spread(all, 25);
        if (all.isEmpty()) {
            page.addView(Views.bodySoft(act, "No questions available for this section yet."));
        } else {
            LinearLayout card = Views.card(act, 18);
            card.addView(Views.caps(act, "Sectional test"));
            card.addView(Views.space(act, 10));
            card.addView(Views.display(act, sectional.size() + " questions", 21));
            card.addView(Views.space(act, 5));
            card.addView(Views.bodySoft(act,
                    "15 minutes  ·  0.50 negative marking  ·  scored at the end"));
            card.addView(Views.space(act, 16));
            card.addView(Views.primary(act, "Start sectional test", new View.OnClickListener() {
                @Override public void onClick(View v) {
                    router.push(TestScreen.sectional(act, null, new ArrayList<>(sectional),
                            section + "  ·  Sectional test", 15));
                }
            }));
            page.addView(card);
            page.addView(Views.space(act, 26));
        }

        page.addView(Views.caps(act, "Topics"));
        page.addView(Views.space(act, 2));
        for (final String topic : Bank.get().topicsOf(section).keySet()) {
            final ArrayList<Question> qs = Bank.get().topicsOf(section).get(topic);
            page.addView(Views.row(act, topic, null, String.valueOf(qs.size()),
                    new View.OnClickListener() {
                        @Override public void onClick(View v) {
                            router.push(TestScreen.practice(act, new ArrayList<>(qs), topic));
                        }
                    }));
            rule(page);
        }

        main.addView(scroll(page), new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
    }

    /** Picks count questions spread evenly across the whole section. */
    private static ArrayList<Question> spread(ArrayList<Question> src, int count) {
        ArrayList<Question> out = new ArrayList<>();
        if (src.size() <= count) {
            out.addAll(src);
            return out;
        }
        double step = src.size() / (double) count;
        for (int i = 0; i < count; i++) {
            out.add(src.get((int) Math.floor(i * step)));
        }
        return out;
    }
}
