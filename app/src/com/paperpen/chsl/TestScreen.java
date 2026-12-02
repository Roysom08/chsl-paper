package com.paperpen.chsl;

import android.graphics.Color;
import android.os.Handler;
import android.os.Looper;
import android.text.TextUtils;
import android.view.Gravity;
import android.view.View;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;

import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;

/** The computer-based test engine: timer, sections, palette, review marks. */
public class TestScreen extends Screen {

    private final Paper paper;
    private final List<Question> questions;
    private final String title;
    private final boolean practice;
    private final int durationMinutes;

    private final int[] ans;
    private final boolean[] marked;
    private final boolean[] visited;

    private int index = 0;
    private long endAt = 0;
    private boolean submitted = false;
    private long startedAt = System.currentTimeMillis();

    private LinearLayout page;
    private TextView timerView;
    private TextView saveNext;
    private ImageView bookmarkIcon;
    private FrameLayout palette;
    private final ArrayList<TextView> tabViews = new ArrayList<>();
    private final ArrayList<String> sections = new ArrayList<>();
    private final ArrayList<OptionRow> optionRows = new ArrayList<>();
    private final Handler handler = new Handler(Looper.getMainLooper());

    private boolean revealed = false;

    private TestScreen(MainActivity a, Paper paper, List<Question> qs, String title,
                       boolean practice, int durationMinutes) {
        super(a);
        this.paper = paper;
        this.questions = qs;
        this.title = title;
        this.practice = practice;
        this.durationMinutes = durationMinutes;
        this.ans = new int[qs.size()];
        this.marked = new boolean[qs.size()];
        this.visited = new boolean[qs.size()];
        Arrays.fill(ans, -1);
        LinkedHashSet<String> set = new LinkedHashSet<>();
        for (Question q : qs) set.add(q.section);
        sections.addAll(set);
        if (!practice) endAt = System.currentTimeMillis() + durationMinutes * 60000L;
    }

    public static TestScreen mock(MainActivity a, Paper p) {
        return new TestScreen(a, p, p.questions, p.title, false, p.minutes);
    }

    public static TestScreen sectional(MainActivity a, Paper p, List<Question> qs, String title, int minutes) {
        return new TestScreen(a, p, qs, title, false, minutes);
    }

    public static TestScreen practice(MainActivity a, List<Question> qs, String title) {
        return new TestScreen(a, null, qs, title, true, 0);
    }

    public static TestScreen resume(MainActivity a, Paper p, JSONObject saved) {
        TestScreen s = new TestScreen(a, p, p.questions, p.title, false, p.minutes);
        s.restore(saved);
        return s;
    }

    /* ---------- build ---------- */

    @Override
    protected void build() {
        LinearLayout main = Views.vertical(act);
        root.addView(main, fill());

        LinearLayout bar = Views.horizontal(act);
        bar.setPadding(T.dp(4), T.dp(4), T.dp(4), T.dp(2));
        bar.setMinimumHeight(T.dp(54));
        bar.addView(Views.iconButton(act, R.drawable.ic_back, T.INK, 21, new View.OnClickListener() {
            @Override public void onClick(View v) { requestExit(); }
        }));

        TextView heading = Views.tv(act, title, 13.5f, T.INK, T.sansMed());
        heading.setSingleLine(true);
        heading.setEllipsize(TextUtils.TruncateAt.END);
        LinearLayout.LayoutParams hlp = new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
        hlp.leftMargin = T.dp(2);
        bar.addView(heading, hlp);

        bookmarkIcon = Views.iconButton(act, R.drawable.ic_bookmark, T.INK_SOFT, 20,
                new View.OnClickListener() {
                    @Override public void onClick(View v) {
                        Store.get(act).toggleBookmark(questions.get(index).key);
                        refreshBookmark();
                    }
                });
        bar.addView(bookmarkIcon);

        if (!practice) {
            timerView = Views.tv(act, Fmt.clock(endAt - System.currentTimeMillis()), 14.5f, T.INK, T.mono());
            timerView.setPadding(T.dp(8), 0, T.dp(4), 0);
            bar.addView(timerView);
            bar.addView(Views.iconButton(act, R.drawable.ic_grid, T.INK, 20,
                    new View.OnClickListener() {
                        @Override public void onClick(View v) { openPalette(); }
                    }));
        }
        main.addView(bar);
        main.addView(Views.hairline(act, T.RULE));

        if (!practice && sections.size() > 1) {
            main.addView(buildTabs());
            main.addView(Views.hairline(act, T.RULE_SOFT));
        }

        page = Views.vertical(act);
        page.setPadding(T.dp(20), T.dp(16), T.dp(20), T.dp(28));
        ScrollView scroller = new ScrollView(act);
        scroller.setFillViewport(true);
        scroller.setVerticalScrollBarEnabled(false);
        scroller.addView(page, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT));
        main.addView(scroller, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));

        main.addView(Views.hairline(act, T.RULE));
        main.addView(buildBottomBar());

        renderQuestion();
        refreshBookmark();
        if (!practice) startTimer();
    }

    private View buildTabs() {
        android.widget.HorizontalScrollView hs = new android.widget.HorizontalScrollView(act);
        hs.setHorizontalScrollBarEnabled(false);
        LinearLayout strip = Views.horizontal(act);
        strip.setPadding(T.dp(10), 0, T.dp(10), 0);
        for (final String s : sections) {
            TextView tab = Views.tv(act, shortName(s), 12.5f, T.INK_SOFT, T.sansMed());
            tab.setPadding(T.dp(12), T.dp(12), T.dp(12), T.dp(10));
            tab.setClickable(true);
            tab.setOnClickListener(new View.OnClickListener() {
                @Override public void onClick(View v) {
                    int target = firstIndexOf(s);
                    if (target >= 0) {
                        index = target;
                        renderQuestion();
                    }
                }
            });
            LinearLayout holder = Views.vertical(act);
            holder.addView(tab);
            View underline = new View(act);
            underline.setBackgroundColor(T.INK);
            LinearLayout.LayoutParams ulp = new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, Math.max(1, T.dp(1.6f)));
            underline.setLayoutParams(ulp);
            underline.setVisibility(View.INVISIBLE);
            holder.addView(underline);
            holder.setTag(underline);
            strip.addView(holder);
            tabViews.add(tab);
        }
        hs.addView(strip, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.WRAP_CONTENT, FrameLayout.LayoutParams.WRAP_CONTENT));
        return hs;
    }

    private View buildBottomBar() {
        LinearLayout bar = Views.horizontal(act);
        bar.setPadding(T.dp(10), T.dp(10), T.dp(12), T.dp(10));
        bar.setBackgroundColor(T.PAPER);

        if (practice) {
            saveNext = Views.primary(act, "Next question", new View.OnClickListener() {
                @Override public void onClick(View v) { next(); }
            });
            bar.addView(saveNext, new LinearLayout.LayoutParams(
                    LinearLayout.LayoutParams.MATCH_PARENT, T.dp(50)));
            return bar;
        }

        TextView clear = Views.textAction(act, "Clear", T.INK_SOFT, new View.OnClickListener() {
            @Override public void onClick(View v) {
                if (revealed) return;
                ans[index] = -1;
                paintOptions();
                refreshPaletteCounts();
            }
        });
        bar.addView(clear);

        TextView mark = Views.textAction(act, "Mark", T.INK_SOFT, new View.OnClickListener() {
            @Override public void onClick(View v) {
                marked[index] = !marked[index];
                next();
            }
        });
        bar.addView(mark);

        saveNext = Views.primary(act, "Save & next", new View.OnClickListener() {
            @Override public void onClick(View v) { next(); }
        });
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, T.dp(48), 1f);
        lp.leftMargin = T.dp(8);
        bar.addView(saveNext, lp);
        return bar;
    }

    /* ---------- question rendering ---------- */

    private void renderQuestion() {
        optionRows.clear();
        revealed = practice && ans[index] >= 0;
        visited[index] = true;
        page.removeAllViews();
        Question q = questions.get(index);

        LinearLayout meta = Views.horizontal(act);
        meta.addView(Views.caps(act, "Question " + (index + 1) + " of " + questions.size()));
        meta.addView(Views.grow(act));
        TextView topic = Views.caps(act, q.topic);
        topic.setSingleLine(true);
        topic.setEllipsize(TextUtils.TruncateAt.END);
        meta.addView(topic, new LinearLayout.LayoutParams(T.dp(150), LinearLayout.LayoutParams.WRAP_CONTENT));
        page.addView(meta);
        page.addView(Views.space(act, 14));

        TextView qt = Views.questionText(act, q.text);
        page.addView(qt);
        page.addView(Views.space(act, 20));

        for (int i = 0; i < q.options.length; i++) {
            OptionRow o = makeOption(i, q.options[i]);
            optionRows.add(o);
            page.addView(o.row);
            page.addView(Views.space(act, 10));
        }

        if (revealed) addExplanation(q);
        paintOptions();
        updateTabs();
        refreshPaletteCounts();
        if (saveNext != null) {
            boolean last = index == questions.size() - 1;
            if (practice) {
                saveNext.setText(revealed ? (last ? "See result" : "Next question") : "Skip for now");
            } else {
                saveNext.setText(last ? "Submit test" : "Save & next");
            }
        }
        scrollToTop();
    }

    private OptionRow makeOption(final int i, String label) {
        final OptionRow o = new OptionRow();
        o.i = i;
        LinearLayout row = Views.horizontal(act);
        row.setPadding(T.dp(12), T.dp(13), T.dp(16), T.dp(13));
        row.setMinimumHeight(T.dp(60));
        row.setClickable(true);
        row.setFocusable(true);
        row.setBackground(T.surface(T.CARD, T.RULE, 8, 1, 0x1A000000));
        row.setElevation(T.dp(2));

        TextView letter = Views.tv(act, String.valueOf((char) ('A' + i)), 12.5f, T.INK_SOFT, T.sansMed());
        letter.setGravity(Gravity.CENTER);
        LinearLayout.LayoutParams llp = new LinearLayout.LayoutParams(T.dp(30), T.dp(30));
        llp.rightMargin = T.dp(13);
        row.addView(letter, llp);

        TextView text = Views.tv(act, label, 14.5f, T.INK, T.sans());
        text.setLineSpacing(T.dp(4), 1f);
        row.addView(text, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

        row.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) { choose(i); }
        });
        o.row = row;
        o.letter = letter;
        o.text = text;
        return o;
    }

    private void choose(int i) {
        if (revealed) return;
        ans[index] = i;
        if (practice) {
            revealed = true;
            paintOptions();
            if (optionRows.size() > 0) {
                page.addView(Views.space(act, 6));
                addExplanation(questions.get(index));
            }
            if (saveNext != null) {
                boolean last = index == questions.size() - 1;
                saveNext.setText(last ? "See result" : "Next question");
            }
        } else {
            paintOptions();
        }
        refreshPaletteCounts();
    }

    private void paintOptions() {
        Question q = questions.get(index);
        for (OptionRow o : optionRows) {
            int bg, border, letterBg, letterBorder, letterColor, textColor;
            float borderW;
            if (practice && revealed) {
                if (o.i == q.answer) {
                    bg = T.RIGHT_WASH; border = T.RIGHT; borderW = 1.3f;
                    letterBg = T.RIGHT; letterBorder = T.RIGHT; letterColor = T.PAPER; textColor = T.INK;
                } else if (o.i == ans[index]) {
                    bg = T.WRONG_WASH; border = T.WRONG; borderW = 1.3f;
                    letterBg = T.WRONG; letterBorder = T.WRONG; letterColor = T.PAPER; textColor = T.INK;
                } else {
                    bg = T.CARD; border = T.RULE_SOFT; borderW = 1f;
                    letterBg = Color.TRANSPARENT; letterBorder = T.RULE; letterColor = T.INK_FAINT; textColor = T.INK_SOFT;
                }
            } else if (ans[index] == o.i) {
                bg = T.WASH; border = T.INK; borderW = 1.5f;
                letterBg = T.INK; letterBorder = T.INK; letterColor = T.PAPER; textColor = T.INK;
            } else {
                bg = T.CARD; border = T.RULE; borderW = 1f;
                letterBg = Color.TRANSPARENT; letterBorder = T.RULE; letterColor = T.INK_SOFT; textColor = T.INK;
            }
            o.row.setBackground(T.surface(bg, border, 8, borderW, 0x1A000000));
            o.row.setElevation(T.dp(ans[index] == o.i ? 3 : 2));
            o.letter.setBackground(T.box(letterBg, letterBorder, 15, 1));
            o.letter.setTextColor(letterColor);
            o.text.setTextColor(textColor);
        }
    }

    private void addExplanation(Question q) {
        boolean correct = ans[index] == q.answer;
        LinearLayout card = Views.vertical(act);
        card.setBackground(T.box(T.CARD, T.RULE_SOFT, 3, 1));
        card.setPadding(T.dp(15), T.dp(14), T.dp(15), T.dp(15));

        TextView verdict = Views.tv(act, correct ? "Correct" : "Incorrect", 11f,
                correct ? T.RIGHT : T.WRONG, T.sansMed());
        verdict.setLetterSpacing(0.14f);
        verdict.setText(verdict.getText().toString().toUpperCase());
        card.addView(verdict);
        card.addView(Views.space(act, 7));

        if (!correct) {
            TextView answer = Views.tv(act, "Correct answer  " + q.letter(q.answer) + ".  " + q.options[q.answer],
                    13f, T.INK, T.sansMed());
            answer.setLineSpacing(T.dp(4), 1f);
            card.addView(answer);
            card.addView(Views.space(act, 7));
        }
        if (!TextUtils.isEmpty(q.explanation)) {
            TextView e = Views.bodySoft(act, q.explanation);
            card.addView(e);
        } else {
            card.addView(Views.bodySoft(act, "See the correct option above."));
        }
        page.addView(Views.space(act, 10));
        page.addView(card);
    }

    private void scrollToTop() {
        if (page.getParent() instanceof ScrollView) ((ScrollView) page.getParent()).scrollTo(0, 0);
    }

    /* ---------- navigation ---------- */

    private void next() {
        if (practice && !revealed) {
            if (index < questions.size() - 1) {
                index++;
                renderQuestion();
            } else {
                submit(false);
            }
            return;
        }
        if (index < questions.size() - 1) {
            index++;
            renderQuestion();
        } else if (practice) {
            submit(false);
        } else {
            confirmSubmit();
        }
    }

    private int firstIndexOf(String section) {
        for (int i = 0; i < questions.size(); i++) {
            if (questions.get(i).section.equals(section)) return i;
        }
        return -1;
    }

    private String shortName(String s) {
        if (s.equals(Bank.ENGLISH)) return "English";
        if (s.equals(Bank.REASONING)) return "Reasoning";
        if (s.equals(Bank.QUANT)) return "Quant";
        if (s.equals(Bank.GA)) return "GA";
        return s;
    }

    private void updateTabs() {
        if (tabViews.isEmpty()) return;
        String cur = questions.get(index).section;
        for (int i = 0; i < sections.size(); i++) {
            boolean active = sections.get(i).equals(cur);
            TextView t = tabViews.get(i);
            t.setTextColor(active ? T.INK : T.INK_FAINT);
            View holder = (View) t.getParent();
            View underline = (View) holder.getTag();
            underline.setVisibility(active ? View.VISIBLE : View.INVISIBLE);
        }
    }

    /* ---------- timer ---------- */

    private final Runnable tick = new Runnable() {
        @Override public void run() {
            if (submitted || timerView == null) return;
            long left = endAt - System.currentTimeMillis();
            timerView.setText(Fmt.clock(left));
            timerView.setTextColor(left <= 300000 ? T.WRONG : T.INK);
            if (left <= 0) {
                submit(true);
                return;
            }
            handler.postDelayed(this, 500);
        }
    };

    private void startTimer() {
        handler.post(tick);
    }

    /* ---------- palette ---------- */

    private void openPalette() {
        if (palette != null) return;
        palette = new FrameLayout(act);
        palette.setBackgroundColor(T.PAPER);
        LinearLayout view = Views.vertical(act);

        LinearLayout bar = Views.horizontal(act);
        bar.setPadding(T.dp(6), T.dp(6), T.dp(12), T.dp(6));
        bar.addView(Views.iconButton(act, R.drawable.ic_close, T.INK, 20, new View.OnClickListener() {
            @Override public void onClick(View v) { closePalette(); }
        }));
        bar.addView(Views.tv(act, "Question palette", 14f, T.INK, T.sansMed()),
                new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        view.addView(bar);
        view.addView(Views.hairline(act, T.RULE));

        ScrollView sv = new ScrollView(act);
        LinearLayout content = Views.vertical(act);
        content.setPadding(T.dp(18), T.dp(16), T.dp(18), T.dp(20));

        int cols = 5;
        for (int i = 0; i < questions.size(); i += cols) {
            LinearLayout rowView = Views.horizontal(act);
            for (int j = i; j < Math.min(i + cols, questions.size()); j++) {
                rowView.addView(paletteCell(j), cellParams());
            }
            content.addView(rowView);
            content.addView(Views.space(act, 8));
        }

        content.addView(Views.space(act, 16));
        content.addView(Views.hairline(act, T.RULE_SOFT));
        content.addView(Views.space(act, 14));
        content.addView(legend());

        content.addView(Views.space(act, 22));
        content.addView(Views.primary(act, "Submit test", new View.OnClickListener() {
            @Override public void onClick(View v) { closePalette(); confirmSubmit(); }
        }));

        sv.addView(content, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.WRAP_CONTENT));
        view.addView(sv, new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));

        palette.addView(view, new FrameLayout.LayoutParams(
                FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT));
        root.addView(palette, fill());
        palette.setAlpha(0f);
        palette.animate().alpha(1f).setDuration(140).start();
    }

    private LinearLayout.LayoutParams cellParams() {
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, T.dp(50), 1f);
        lp.rightMargin = T.dp(8);
        return lp;
    }

    private View paletteCell(final int i) {
        TextView cell = Views.tv(act, String.valueOf(i + 1), 13f, T.INK, T.mono());
        cell.setGravity(Gravity.CENTER);
        int bg, border, color;
        float borderW = 1f;
        if (marked[i]) {
            bg = T.PAPER; border = T.INK; color = T.INK; borderW = 1.4f;
        } else if (ans[i] >= 0) {
            bg = T.INK; border = T.INK; color = T.PAPER;
        } else if (visited[i]) {
            bg = T.WASH; border = T.RULE; color = T.INK_SOFT;
        } else {
            bg = Color.TRANSPARENT; border = T.RULE_SOFT; color = T.INK_FAINT;
        }
        cell.setBackground(T.box(bg, border, 3, borderW));
        cell.setTextColor(color);
        cell.setOnClickListener(new View.OnClickListener() {
            @Override public void onClick(View v) {
                index = i;
                closePalette();
                renderQuestion();
            }
        });
        return cell;
    }

    private View legend() {
        LinearLayout wrap = Views.vertical(act);
        LinearLayout row1 = Views.horizontal(act);
        row1.addView(legendItem(T.INK, T.INK, T.PAPER, "Answered"));
        row1.addView(legendItem(T.WASH, T.RULE, T.INK_SOFT, "Not answered"));
        wrap.addView(row1);
        wrap.addView(Views.space(act, 10));
        LinearLayout row2 = Views.horizontal(act);
        row2.addView(legendItem(T.PAPER, T.INK, T.INK, "Marked"));
        row2.addView(legendItem(Color.TRANSPARENT, T.RULE_SOFT, T.INK_FAINT, "Not visited"));
        wrap.addView(row2);
        return wrap;
    }

    private View legendItem(int bg, int border, int textColor, String label) {
        LinearLayout item = Views.horizontal(act);
        View box = new View(act);
        box.setBackground(T.box(bg, border, 2, 1));
        LinearLayout.LayoutParams blp = new LinearLayout.LayoutParams(T.dp(14), T.dp(14));
        blp.rightMargin = T.dp(7);
        item.addView(box, blp);
        item.addView(Views.tv(act, label, 11.5f, textColor == T.PAPER ? T.INK_SOFT : T.INK_SOFT, T.sans()));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
        item.setLayoutParams(lp);
        return item;
    }

    private void closePalette() {
        if (palette != null) {
            root.removeView(palette);
            palette = null;
        }
    }

    private void refreshPaletteCounts() {
        // palette cells are rebuilt on open; nothing to do while hidden
    }

    /* ---------- submit / exit ---------- */

    private void confirmSubmit() {
        int answered = 0, flagged = 0;
        for (int i = 0; i < ans.length; i++) {
            if (ans[i] >= 0) answered++;
            if (marked[i]) flagged++;
        }
        int left = ans.length - answered;
        Sheet.show(act, "Before you submit",
                "Submit test?",
                answered + " answered  ·  " + left + " left  ·  " + flagged + " marked for review",
                "Submit test", new Sheet.Action() {
                    @Override public void run() { submit(false); }
                },
                "Keep answering", null);
    }

    private void submit(boolean timeUp) {
        if (submitted) return;
        submitted = true;
        handler.removeCallbacks(tick);
        closePalette();
        if (!practice) Store.get(act).clearSession();

        TestResult r = new TestResult();
        r.title = title;
        r.paperId = paper == null ? "" : paper.id;
        r.practice = practice;
        r.total = questions.size();
        r.at = System.currentTimeMillis();
        r.seconds = Math.max(1, (r.at - startedAt) / 1000);
        r.questions = questions;
        r.answers = ans.clone();

        LinkedHashMap<String, int[]> bySection = new LinkedHashMap<>();
        for (int i = 0; i < questions.size(); i++) {
            String s = questions.get(i).section;
            int[] pair = bySection.get(s);
            if (pair == null) {
                pair = new int[]{0, 0};
                bySection.put(s, pair);
            }
            pair[1]++;
            if (ans[i] < 0) r.skipped++;
            else if (ans[i] == questions.get(i).answer) {
                r.correct++;
                pair[0]++;
            } else r.wrong++;
        }
        for (String s : bySection.keySet()) {
            r.sectionNames.add(s);
            r.sectionStats.add(bySection.get(s));
        }
        r.score = r.correct * 2 - r.wrong * 0.5;
        r.max = r.total * 2;

        Store.get(act).addResult(r);
        router.replace(new ResultScreen(act, r, timeUp));
    }

    private void requestExit() {
        if (practice) {
            router.pop();
            return;
        }
        Sheet.show(act, "Test in progress", "Leave this paper?",
                "Your answers are saved. You can resume from the home screen or the papers list.",
                "Save and exit", new Sheet.Action() {
                    @Override public void run() {
                        saveSession();
                        router.pop();
                    }
                },
                "Keep going", null);
    }

    @Override
    public boolean onBackRequested() {
        if (palette != null) {
            closePalette();
            return true;
        }
        requestExit();
        return true;
    }

    @Override
    public void onPause() {
        super.onPause();
        if (!practice && !submitted) saveSession();
    }

    private void saveSession() {
        if (paper == null) return;
        try {
            JSONObject o = new JSONObject();
            o.put("paper", paper == null ? "" : paper.id);
            o.put("index", index);
            o.put("endAt", endAt);
            StringBuilder a = new StringBuilder();
            StringBuilder m = new StringBuilder();
            for (int i = 0; i < ans.length; i++) {
                if (i > 0) {
                    a.append(',');
                    m.append(',');
                }
                a.append(ans[i]);
                m.append(marked[i] ? 1 : 0);
            }
            o.put("ans", a.toString());
            o.put("marked", m.toString());
            Store.get(act).saveSession(o.toString());
        } catch (Exception ignored) {
        }
    }

    private void restore(JSONObject saved) {
        try {
            endAt = saved.optLong("endAt", endAt);
            String[] a = saved.optString("ans", "").split(",");
            String[] m = saved.optString("marked", "").split(",");
            for (int i = 0; i < ans.length && i < a.length; i++) {
                try { ans[i] = Integer.parseInt(a[i].trim()); } catch (Exception ignored) { }
                if (i < m.length) marked[i] = "1".equals(m[i].trim());
            }
            index = Math.max(0, Math.min(ans.length - 1, saved.optInt("index", 0)));
        } catch (Exception ignored) {
        }
    }

    private void refreshBookmark() {
        if (bookmarkIcon == null) return;
        boolean on = Store.get(act).isBookmarked(questions.get(index).key);
        bookmarkIcon.setImageResource(on ? R.drawable.ic_bookmark_filled : R.drawable.ic_bookmark);
        bookmarkIcon.setColorFilter(on ? T.INK : T.INK_SOFT);
    }

    private class OptionRow {
        LinearLayout row;
        TextView letter;
        TextView text;
        int i;
    }
}
