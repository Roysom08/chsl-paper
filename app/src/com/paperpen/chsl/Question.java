package com.paperpen.chsl;

/** One multiple-choice question. */
public class Question {
    public String section;
    public String topic;
    public String text;
    public String[] options;
    public int answer;
    public String explanation;
    public String paperId;
    public int index;
    public String key;

    public String letter(int i) { return String.valueOf((char) ('A' + i)); }
}
