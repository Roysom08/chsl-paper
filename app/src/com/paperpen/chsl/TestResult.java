package com.paperpen.chsl;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.LinkedHashMap;
import java.util.List;

/** Scored outcome of a test or practice set. */
public class TestResult {

    public String title = "";
    public String paperId = "";
    public boolean practice;
    public int total;
    public int correct;
    public int wrong;
    public int skipped;
    public double score;
    public double max;
    public long seconds;
    public long at;
    public ArrayList<String> sectionNames = new ArrayList<>();
    public ArrayList<int[]> sectionStats = new ArrayList<>(); // {correct, total}
    public List<Question> questions;
    public int[] answers;
    public String[] topics;

    public double accuracy() {
        int attempted = correct + wrong;
        return attempted == 0 ? 0 : (correct * 100.0 / attempted);
    }

    public JSONObject toJson() {
        try {
            JSONObject o = new JSONObject();
            o.put("title", title);
            o.put("paperId", paperId);
            o.put("practice", practice);
            o.put("total", total);
            o.put("correct", correct);
            o.put("wrong", wrong);
            o.put("skipped", skipped);
            o.put("score", score);
            o.put("max", max);
            o.put("seconds", seconds);
            o.put("at", at);
            JSONArray sn = new JSONArray();
            JSONArray ss = new JSONArray();
            for (int i = 0; i < sectionNames.size(); i++) {
                sn.put(sectionNames.get(i));
                ss.put(new JSONArray().put(sectionStats.get(i)[0]).put(sectionStats.get(i)[1]));
            }
            o.put("sections", sn);
            o.put("stats", ss);
            return o;
        } catch (Exception e) {
            return new JSONObject();
        }
    }

    public static TestResult fromJson(JSONObject o) {
        TestResult r = new TestResult();
        r.title = o.optString("title");
        r.paperId = o.optString("paperId");
        r.practice = o.optBoolean("practice");
        r.total = o.optInt("total");
        r.correct = o.optInt("correct");
        r.wrong = o.optInt("wrong");
        r.skipped = o.optInt("skipped");
        r.score = o.optDouble("score");
        r.max = o.optDouble("max");
        r.seconds = o.optLong("seconds");
        r.at = o.optLong("at");
        try {
            JSONArray sn = o.optJSONArray("sections");
            JSONArray ss = o.optJSONArray("stats");
            if (sn != null) {
                for (int i = 0; i < sn.length(); i++) {
                    r.sectionNames.add(sn.getString(i));
                    JSONArray pair = ss == null ? null : ss.optJSONArray(i);
                    r.sectionStats.add(new int[]{
                            pair == null ? 0 : pair.optInt(0),
                            pair == null ? 0 : pair.optInt(1)});
                }
            }
        } catch (Exception ignored) {
        }
        return r;
    }

    public LinkedHashMap<String, int[]> sectionMap() {
        LinkedHashMap<String, int[]> m = new LinkedHashMap<>();
        for (int i = 0; i < sectionNames.size(); i++) m.put(sectionNames.get(i), sectionStats.get(i));
        return m;
    }
}
