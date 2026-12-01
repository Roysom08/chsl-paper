package com.paperpen.chsl;

import android.content.Context;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStream;
import java.io.InputStreamReader;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;

/** Offline question bank loaded from assets/questions/*.json. */
public final class Bank {

    public static final String ENGLISH = "English Language";
    public static final String REASONING = "General Intelligence";
    public static final String QUANT = "Quantitative Aptitude";
    public static final String GA = "General Awareness";
    public static final String[] SECTIONS = {ENGLISH, REASONING, QUANT, GA};

    private static Bank instance;

    public static Bank get() {
        if (instance == null) instance = new Bank();
        return instance;
    }

    public final ArrayList<Paper> papers = new ArrayList<>();
    private final LinkedHashMap<String, LinkedHashMap<String, ArrayList<Question>>> topics = new LinkedHashMap<>();
    private boolean loaded = false;

    private Bank() {}

    public void load(Context c) {
        if (loaded) return;
        loaded = true;
        for (String s : SECTIONS) topics.put(s, new LinkedHashMap<String, ArrayList<Question>>());
        try {
            String[] files = c.getAssets().list("questions");
            if (files == null) return;
            Arrays.sort(files, Collections.reverseOrder());
            for (String f : files) {
                if (!f.endsWith(".json")) continue;
                Paper p = parsePaper(read(c, "questions/" + f));
                if (p != null && !p.questions.isEmpty()) papers.add(p);
            }
        } catch (Exception ignored) {
        }
        Collections.sort(papers, new Comparator<Paper>() {
            @Override public int compare(Paper a, Paper b) { return b.id.compareTo(a.id); }
        });
        for (Paper p : papers) {
            for (int i = 0; i < p.questions.size(); i++) {
                Question q = p.questions.get(i);
                q.paperId = p.id;
                q.index = i;
                q.key = p.id + ":" + i;
                LinkedHashMap<String, ArrayList<Question>> byTopic = topics.get(q.section);
                if (byTopic == null) {
                    byTopic = new LinkedHashMap<>();
                    topics.put(q.section, byTopic);
                }
                ArrayList<Question> list = byTopic.get(q.topic);
                if (list == null) {
                    list = new ArrayList<>();
                    byTopic.put(q.topic, list);
                }
                list.add(q);
            }
        }
    }

    private static String read(Context c, String path) throws Exception {
        StringBuilder sb = new StringBuilder();
        InputStream is = c.getAssets().open(path);
        BufferedReader br = new BufferedReader(new InputStreamReader(is, "UTF-8"));
        String line;
        while ((line = br.readLine()) != null) sb.append(line).append('\n');
        br.close();
        return sb.toString();
    }

    private static Paper parsePaper(String json) {
        try {
            JSONObject o = new JSONObject(json);
            Paper p = new Paper();
            p.id = o.getString("id");
            p.title = o.getString("title");
            p.subtitle = o.optString("subtitle", "");
            p.minutes = o.optInt("minutes", 60);
            JSONArray arr = o.getJSONArray("questions");
            for (int i = 0; i < arr.length(); i++) {
                JSONObject qo = arr.getJSONObject(i);
                Question q = new Question();
                q.section = qo.getString("s");
                q.topic = qo.getString("t");
                q.text = qo.getString("q");
                JSONArray opts = qo.getJSONArray("o");
                q.options = new String[opts.length()];
                for (int k = 0; k < opts.length(); k++) q.options[k] = opts.getString(k);
                q.answer = qo.getInt("a");
                q.explanation = qo.optString("e", "");
                p.questions.add(q);
            }
            return p;
        } catch (Exception e) {
            return null;
        }
    }

    public Paper paper(String id) {
        for (Paper p : papers) if (p.id.equals(id)) return p;
        return null;
    }

    public ArrayList<Question> section(String name) {
        ArrayList<Question> out = new ArrayList<>();
        LinkedHashMap<String, ArrayList<Question>> byTopic = topics.get(name);
        if (byTopic == null) return out;
        for (ArrayList<Question> l : byTopic.values()) out.addAll(l);
        return out;
    }

    public LinkedHashMap<String, ArrayList<Question>> topicsOf(String section) {
        LinkedHashMap<String, ArrayList<Question>> m = topics.get(section);
        return m == null ? new LinkedHashMap<String, ArrayList<Question>>() : m;
    }

    public int count(String section) {
        return section(section).size();
    }

    public int total() {
        int n = 0;
        for (Paper p : papers) n += p.questions.size();
        return n;
    }

    public Question byKey(String key) {
        for (Paper p : papers) {
            for (Question q : p.questions) if (q.key.equals(key)) return q;
        }
        return null;
    }

    public Paper paperOf(String key) {
        if (key == null || !key.contains(":")) return null;
        return paper(key.substring(0, key.indexOf(':')));
    }

    public List<Question> bookmarked(Context c, Store store) {
        ArrayList<Question> out = new ArrayList<>();
        for (String k : store.bookmarks()) {
            Question q = byKey(k);
            if (q != null) out.add(q);
        }
        return out;
    }
}
