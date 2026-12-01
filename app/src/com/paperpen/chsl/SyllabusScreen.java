package com.paperpen.chsl;

import android.view.View;
import android.widget.LinearLayout;
import android.widget.TextView;

/** Official Tier-I pattern and section-wise syllabus outline. */
public class SyllabusScreen extends Screen {

    private static final String[] ENGLISH = {
            "Spot the Error", "Fill in the Blanks", "Synonyms", "Antonyms",
            "Spellings / Detecting mis-spelt words", "Idioms and Phrases",
            "One word substitution", "Improvement of Sentences",
            "Active / Passive Voice of Verbs", "Conversion into Direct / Indirect narration",
            "Shuffling of Sentence parts", "Shuffling of Sentences in a passage",
            "Cloze Passage", "Comprehension Passage"
    };

    private static final String[] REASONING = {
            "Semantic analogy", "Symbolic / number analogy", "Figural analogy",
            "Semantic classification", "Symbolic / number classification", "Figural classification",
            "Semantic series", "Number series", "Figural series",
            "Problem solving", "Word building", "Coding and de-coding",
            "Numerical operations", "Symbolic operations", "Trends",
            "Space orientation", "Space visualisation", "Venn diagrams",
            "Drawing inferences", "Punched hole / pattern folding and unfolding",
            "Figural pattern folding and completion", "Indexing", "Address matching",
            "Date and city matching", "Classification of centre codes / roll numbers",
            "Small and capital letters / numbers coding, decoding and classification",
            "Embedded figures", "Critical thinking", "Emotional intelligence", "Social intelligence"
    };

    private static final String[] QUANT = {
            "Number systems", "Computation of whole numbers", "Decimals and fractions",
            "Relationship between numbers", "Fundamental arithmetical operations",
            "Percentages", "Ratio and proportion", "Square roots", "Averages", "Interest",
            "Profit and loss", "Discount", "Partnership business", "Mixture and alligation",
            "Time and distance", "Time and work", "Basic algebraic identities", "Elementary surds",
            "Graphs of linear equations", "Triangle and its centres", "Congruence and similarity of triangles",
            "Circle, chords, tangents and angles subtended", "Common tangents to two or more circles",
            "Quadrilaterals", "Regular polygons", "Right prism", "Right circular cone",
            "Right circular cylinder", "Sphere and hemispheres", "Rectangular parallelepiped",
            "Regular right pyramid with triangular or square base", "Trigonometric ratios",
            "Degree and radian measures", "Standard identities", "Complementary angles",
            "Heights and distances", "Histogram", "Frequency polygon", "Bar diagram and pie chart"
    };

    private static final String[] GA = {
            "Static general knowledge", "Science", "Current affairs", "Sports",
            "Books and authors", "Important schemes", "Portfolios", "People in the news",
            "History", "Culture", "Geography", "Economics", "Awards and honours",
            "India and its neighbouring countries: history, culture, geography, economic scene, "
                    + "general policy and scientific research"
    };

    public SyllabusScreen(MainActivity a) {
        super(a);
    }

    @Override
    protected void build() {
        LinearLayout main = Views.vertical(act);
        root.addView(main, fill());
        main.addView(header("Syllabus"));

        LinearLayout page = page(22, 34);
        page.addView(Views.display(act, "Syllabus and pattern", 27));
        page.addView(Views.space(act, 9));
        page.addView(Views.bodySoft(act,
                "Tier-I of SSC CHSL is a computer-based objective test. All four sections carry equal weight."));
        page.addView(Views.space(act, 22));

        page.addView(Views.caps(act, "Exam pattern"));
        page.addView(Views.space(act, 10));

        tableHeader(page);
        tableRow(page, "English Language", "25", "50", false);
        tableRow(page, "General Intelligence", "25", "50", false);
        tableRow(page, "Quantitative Aptitude", "25", "50", false);
        tableRow(page, "General Awareness", "25", "50", false);
        tableRow(page, "Total", "100", "200", true);

        page.addView(Views.space(act, 20));
        page.addView(Views.bodySoft(act,
                "Duration: 60 minutes for all four parts (80 minutes for candidates eligible for a scribe).  "
                        + "Each correct answer gives +2; each wrong answer deducts 0.50."));
        page.addView(Views.space(act, 26));

        section(page, Bank.ENGLISH, ENGLISH);
        section(page, Bank.REASONING, REASONING);
        section(page, Bank.QUANT, QUANT);
        section(page, Bank.GA, GA);

        page.addView(Views.space(act, 12));
        page.addView(Views.hairline(act, T.RULE_SOFT));
        page.addView(Views.space(act, 12));
        page.addView(Views.bodySoft(act,
                "Outline taken from the SSC CHSL Tier-I scheme of examination. Tier-II and the skill tests "
                        + "follow for shortlisted candidates."));

        main.addView(scroll(page), new LinearLayout.LayoutParams(
                LinearLayout.LayoutParams.MATCH_PARENT, 0, 1f));
    }

    private void tableHeader(LinearLayout page) {
        LinearLayout row = Views.horizontal(act);
        row.setPadding(0, 0, 0, T.dp(8));
        row.addView(headerCell("Section", 1f, false));
        row.addView(headerCell("Questions", 0.42f, true));
        row.addView(headerCell("Marks", 0.36f, true));
        page.addView(row);
        page.addView(Views.hairline(act, T.RULE));
    }

    private View headerCell(String text, float weight, boolean end) {
        TextView t = Views.tv(act, text.toUpperCase(), 9.5f, T.INK_FAINT, T.sansMed());
        t.setLetterSpacing(0.12f);
        if (end) t.setGravity(android.view.Gravity.END);
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, weight);
        t.setLayoutParams(lp);
        return t;
    }

    private void tableRow(LinearLayout page, String name, String q, String marks, boolean strong) {
        LinearLayout row = Views.horizontal(act);
        row.setPadding(0, T.dp(11), 0, T.dp(11));
        TextView t = Views.tv(act, name, 13.5f, T.INK, strong ? T.sansMed() : T.sans());
        row.addView(t, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));
        TextView qv = Views.tv(act, q, 12.5f, T.INK_SOFT, T.mono());
        qv.setGravity(android.view.Gravity.END);
        row.addView(qv, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 0.42f));
        TextView mv = Views.tv(act, marks, 12.5f, T.INK_SOFT, T.mono());
        mv.setGravity(android.view.Gravity.END);
        row.addView(mv, new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 0.36f));
        page.addView(row);
        page.addView(Views.hairline(act, T.RULE_SOFT));
    }

    private void section(LinearLayout page, String title, String[] items) {
        page.addView(Views.caps(act, title));
        page.addView(Views.space(act, 10));
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < items.length; i++) {
            if (i > 0) sb.append("  ·  ");
            sb.append(items[i]);
        }
        TextView body = Views.bodySoft(act, sb.toString());
        body.setLineSpacing(T.dp(6), 1f);
        page.addView(body);
        page.addView(Views.space(act, 24));
    }
}
