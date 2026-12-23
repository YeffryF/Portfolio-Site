---
title: Turning lecture recordings into flashcards
date: 2026-12-21
category: Projects
tags: [react, ai, projects]
cover: /projects/recall.png
excerpt: How our team of four built Recall during the NYC Tech Talent Pipeline residency.
---

In a six-week stretch over the summer, I worked on three capstones with teams of two to four developers. One of them was Recall, a study app that takes a lecture recording all the way to a deck of flashcards.

## From audio to editable notes

My part started in the browser. I connected a React audio recorder to an Express API, then sent the recordings to Whisper through Groq for transcription. I tested that path with 15 recordings.

A transcript is one long stretch of text. To make it easier to study, I used Gemini to organize the notes into Markdown sections. We kept the notes editable so students could correct the text before turning it into questions.

## How long does a deck take?

Making a deck by hand took me five to ten minutes. With the flashcard workflow I built, it took under 30 seconds to generate a set of questions and answers from the notes.

If you want to see how the pieces fit together, the [Recall repository](https://github.com/YeffryF/Recall-) includes a local demo with sample notes.
