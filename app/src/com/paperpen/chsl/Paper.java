package com.paperpen.chsl;

import java.util.ArrayList;

/** A full-length question set (one previous-year paper). */
public class Paper {
    public String id;
    public String title;
    public String subtitle;
    public int minutes = 60;
    public final ArrayList<Question> questions = new ArrayList<>();

    public int countIn(String section) {
        int n = 0;
        for (Question q : questions) if (q.section.equals(section)) n++;
        return n;
    }
}
