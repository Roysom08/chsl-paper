package com.paperpen.chsl;

import android.view.View;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import org.json.JSONObject;

/** Landing screen: full mock, section practice, and reference material. */
public class HomeScreen extends Screen {

    private LinearLayout page;

    public HomeScreen(MainActivity a) {
        super(a);
    }

    @Override
    protected void build() {
        ScrollView sv = new ScrollView(act);
        sv.setFillViewport(true);
        sv.setVerticalScrollBarEnabled(false);
        page = Views.vertical(act);
        page.setPadding(T.dp(22), T.dp(14), T.dp(22), T.dp(34));
        sv.addView(page, new android.widget.FrameLayout.LayoutParams(
                android.widget.FrameLayout.LayoutParams.MATCH_PARENT,
                android.widget.FrameLayout.LayoutParams.WRAP_CONTENT));
        root.addView(sv, fill());
        render();
    }

    @Override
    public void onShow() {
        if (page != null) render();
    }

    private void render() {
        page.removeAllViews();
        Store store = Store.get(act);
        Bank bank = Bank.get();

        page.addView(Views.caps(act, "SSC CHSL  ·  Tier I"));
        page.addView(Views.space(act, 12));
        page.addView(Views.display(act, "CHSL Paper", 32));
        page.addView(Views.space(act, 9));
        page.addView(Views.bodySoft(act,
                "Computer-based test practice built on previous year papers and the official syllabus."));
        page.addView(Views.space(act, 24));

        page.addView(mockCard(store));
        page.addView(Views.space(act, 26));

        page.addView(Views.caps(act, "Practice by section"));
        page.addView(Views.space(act, 12));
        for (final String section : Bank.SECTIONS) {
            page.addView(Views.cardRow(act, section, null,
                    String.valueOf(bank.count(section)), new View.OnClickListener() {
                        @Override public void onClick(View v) { router.push(new TopicsScreen(act, section)); }
                    }));
            page.addView(Views.space(act, 10));
        }

        page.addView(Views.space(act, 18));
        page.addView(Views.caps(act, "More"));
        page.addView(Views.space(act, 12));

        page.addView(Views.cardRow(act, "Papers and practice sets", "Full length, 100 questions each",
                String.valueOf(bank.papers.size()), new View.OnClickListener() {
                    @Override public void onClick(View v) { router.push(new PapersScreen(act)); }
                }));
        page.addView(Views.space(act, 10));
        page.addView(Views.cardRow(act, "Syllabus and pattern", "Official Tier-I outline", null,
                new View.OnClickListener() {
                    @Override public void onClick(View v) { router.push(new SyllabusScreen(act)); }
                }));
        page.addView(Views.space(act, 10));
        page.addView(Views.cardRow(act, "Saved questions", "Marked for later revision",
                String.valueOf(store.bookmarkCount()), new View.OnClickListener() {
                    @Override public void onClick(View v) { router.push(new BookmarksScreen(act)); }
                }));
        page.addView(Views.space(act, 10));
        page.addView(Views.cardRow(act, "Performance", "Scores and section averages", null,
                new View.OnClickListener() {
                    @Override public void onClick(View v) { router.push(new StatsScreen(act)); }
                }));

        page.addView(Views.space(act, 30));
        TextView note = Views.tv(act, "Works offline.  No sign-in required.", 11.5f, T.INK_FAINT, T.sans());
        note.setLetterSpacing(0.02f);
        page.addView(note);
    }

    private View mockCard(final Store store) {
        Bank bank = Bank.get();
        final Paper paper = bank.papers.isEmpty() ? null : bank.papers.get(0);
        JSONObject saved = store.sessionJson();
        final boolean resumable = paper != null && saved != null
                && paper.id.equals(saved.optString("paper"))
                && saved.optLong("endAt", 0) > System.currentTimeMillis();

        LinearLayout card = Views.card(act, 18);
        card.addView(Views.caps(act, "Full mock test"));
        card.addView(Views.space(act, 12));

        if (paper == null) {
            card.addView(Views.bodySoft(act, "Question bank not found."));
            return card;
        }

        card.addView(Views.display(act, paper.title, 22));
        TextView sub = Views.tv(act, paper.subtitle + "  ·  100 questions", 12.5f, T.INK_FAINT, T.sans());
        sub.setPadding(0, T.dp(5), 0, 0);
        card.addView(sub);
        card.addView(Views.space(act, 18));

        LinearLayout stats = Views.horizontal(act);
        addStat(stats, "100", "Questions");
        addDivider(stats);
        addStat(stats, "200", "Marks");
        addDivider(stats);
        addStat(stats, "60", "Minutes");
        card.addView(stats);
        card.addView(Views.space(act, 18));

        TextView go = Views.primary(act, resumable ? "Resume test" : "Start test",
                new View.OnClickListener() {
                    @Override public void onClick(View v) { startPaper(paper, store); }
                });
        card.addView(go);

        if (resumable) {
            TextView fresh = Views.textAction(act, "Start a new attempt instead", T.INK_SOFT,
                    new View.OnClickListener() {
                        @Override public void onClick(View v) {
                            store.clearSession();
                            router.push(TestScreen.mock(act, paper));
                        }
                    });
            fresh.setPadding(0, T.dp(10), 0, 0);
            card.addView(fresh);
        } else {
            TextView mark = Views.tv(act, "\u22120.50 for every wrong answer", 11.5f, T.INK_FAINT, T.sans());
            mark.setPadding(0, T.dp(10), 0, 0);
            card.addView(mark);
        }
        return card;
    }

    private void startPaper(Paper p, Store store) {
        JSONObject saved = store.sessionJson();
        if (saved != null && p.id.equals(saved.optString("paper"))
                && saved.optLong("endAt", 0) > System.currentTimeMillis()) {
            router.push(TestScreen.resume(act, p, saved));
        } else {
            store.clearSession();
            router.push(TestScreen.mock(act, p));
        }
    }

    private void addStat(LinearLayout parent, String value, String label) {
        LinearLayout col = Views.vertical(act);
        TextView v = Views.tv(act, value, 19f, T.INK, T.mono());
        col.addView(v);
        TextView l = Views.tv(act, label.toUpperCase(), 9f, T.INK_FAINT, T.sansMed());
        l.setLetterSpacing(0.14f);
        l.setPadding(0, T.dp(3), 0, 0);
        col.addView(l);
        parent.addView(col, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
    }

    private void addDivider(LinearLayout parent) {
        View v = new View(act);
        v.setBackgroundColor(T.RULE_SOFT);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(Math.max(1, T.dp(0.7f)), T.dp(30));
        lp.rightMargin = T.dp(12);
        parent.addView(v, lp);
    }
}
