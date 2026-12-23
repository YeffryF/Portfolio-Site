# Writing a blog post

Create a lowercase, hyphenated Markdown file in `content/journal/`. For example, `my-first-post.md` becomes `/journal/my-first-post`. Start with this template.

```markdown
---
title: "My first post"
date: 2026-12-21
category: College
tags: [college, personal]
excerpt: "One sentence about what I learned."
cover: /journal/evening.svg
draft: true
---

Write the story here.

## A section heading

Add a [project link](/projects) or a photo.

![Description of the photo](/journal/photo.jpg)
```

Remove `draft: true` to see the entry in the local preview and include it in builds. Run `npm run dev` and refresh the journal after saving. Dates control display order, not scheduled publication. Only commit drafts you are comfortable sharing in a public repository.

Tags are optional. The feed uses the category if you omit them. The cover is optional. Put images and MP4s in `public/journal/`. Use the same image syntax for a local MP4. Fenced code blocks support syntax highlighting. Posts appear newest first.

To link a post from Experience, add `journalUrl: "/journal/my-first-post"` to the matching entry in `app/data/experience.ts`. Remove the link if you hide or rename that post.
