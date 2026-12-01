package com.paperpen.chsl;

import android.content.Context;
import android.content.SharedPreferences;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Collections;
import java.util.HashSet;
import java.util.Set;

/** Local persistence: bookmarks, attempt history, one resumable test. */
public final class Store {

    private static Store instance;
    private final SharedPreferences sp;

    private Store(Context c) {
        sp = c.getSharedPreferences("chsl_paper", Context.MODE_PRIVATE);
    }

    public static Store get(Context c) {
        if (instance == null) instance = new Store(c.getApplicationContext());
        return instance;
    }

    /* ---------- bookmarks ---------- */

    private Set<String> markSet() {
        return new HashSet<>(sp.getStringSet("bookmarks", new HashSet<String>()));
    }

    public boolean isBookmarked(String key) {
        return markSet().contains(key);
    }

    public void toggleBookmark(String key) {
        Set<String> s = markSet();
        if (!s.remove(key)) s.add(key);
        sp.edit().putStringSet("bookmarks", s).apply();
    }

    public void removeBookmark(String key) {
        Set<String> s = markSet();
        s.remove(key);
        sp.edit().putStringSet("bookmarks", s).apply();
    }

    public ArrayList<String> bookmarks() {
        ArrayList<String> l = new ArrayList<>(markSet());
        Collections.sort(l);
        return l;
    }

    public int bookmarkCount() {
        return markSet().size();
    }

    /* ---------- results ---------- */

    public void addResult(TestResult r) {
        try {
            JSONArray arr = new JSONArray(sp.getString("results", "[]"));
            arr.put(r.toJson());
            JSONArray trimmed = new JSONArray();
            int start = Math.max(0, arr.length() - 60);
            for (int i = start; i < arr.length(); i++) trimmed.put(arr.getJSONObject(i));
            sp.edit().putString("results", trimmed.toString()).apply();
        } catch (Exception ignored) {
        }
    }

    public ArrayList<TestResult> results() {
        ArrayList<TestResult> out = new ArrayList<>();
        try {
            JSONArray arr = new JSONArray(sp.getString("results", "[]"));
            for (int i = arr.length() - 1; i >= 0; i--) out.add(TestResult.fromJson(arr.getJSONObject(i)));
        } catch (Exception ignored) {
        }
        return out;
    }

    public TestResult bestFor(String paperId) {
        TestResult best = null;
        for (TestResult r : results()) {
            if (paperId.equals(r.paperId) && !r.practice) {
                if (best == null || r.score > best.score) best = r;
            }
        }
        return best;
    }

    public boolean hasResultFor(String paperId) {
        for (TestResult r : results()) if (paperId.equals(r.paperId) && !r.practice) return true;
        return false;
    }

    /* ---------- resumable session ---------- */

    public String session() {
        return sp.getString("session", null);
    }

    public void saveSession(String json) {
        sp.edit().putString("session", json).apply();
    }

    public void clearSession() {
        sp.edit().remove("session").apply();
    }

    public JSONObject sessionJson() {
        try {
            String s = session();
            return s == null ? null : new JSONObject(s);
        } catch (Exception e) {
            return null;
        }
    }
}
