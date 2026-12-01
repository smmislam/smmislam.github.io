# smmislam.github.io

Personal academic website of SM Mazharul Islam, built with Jekyll on the
[Academic Pages](https://academicpages.github.io/) template and hosted on GitHub Pages.

## Preview locally

```
bundle install
bundle exec jekyll serve --livereload
```

Open http://localhost:4000. Restart the server after editing `_config.yml`.

## Where things live

| To change | Edit |
|---|---|
| Name, bio line, links, theme | `_config.yml` |
| Home page text | `_pages/about.md` |
| Teaching page | `_pages/teaching.md` |
| Header menu | `_data/navigation.yml` |
| CV | replace `files/cv.pdf` (keep the file name) |
| Profile photo | `images/profile.jpg` |

## Blog

The blog lives at `/blog/` and can be sorted by date or title, filtered by tag, and searched.

To add a post, create a file in `_posts/` named `YYYY-MM-DD-short-title.md`:

```
---
title: 'Your post title'
date: 2026-12-01
permalink: /posts/2026/12/short-title/
tags:
  - research
  - teaching
---

First paragraph. It becomes the summary shown on the blog page.

The rest of the post.
```

Reuse the same tag spellings across posts so the tag filter groups them. The three posts
currently in `_posts/` are samples; delete or replace them.
