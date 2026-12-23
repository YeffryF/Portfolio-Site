---
title: Two languages, one phone
date: 2026-12-21
category: Personal
tags: [translation, accessibility, projects]
cover: /projects/bridge.png
excerpt: I built Bridge for a family member who speaks Spanish. The most important button turned out to be the one that lets the other person reply.
---

I wanted a family member to be able to have a conversation with someone who only speaks English. My starting point was simple. Both people should be able to use the same phone.

## Taking turns

The first person picks a language and taps the microphone. Bridge records their voice, translates the recording, and lets the other person read or hear the translation.

Then there’s a button labeled **Responder**. It switches the speaking language for the next turn. The other person can answer without going back through the settings.

## Building it a piece at a time

I used Codex as a pair programmer. Splitting recording, translation, and playback into separate tasks made it easier to figure out which part needed attention when something went wrong.

You can [try Bridge](https://bridge-kgco.onrender.com/) or [look through the code](https://github.com/YeffryF/Bridge).
