# A 30-post content plan with daily drafts from an agent

7-slide deck (16:9). Present in the browser: [index.html](index.html) (arrow keys, Space, Home/End, F for fullscreen). PDF: [03-content-plan-automation.pdf](03-content-plan-automation.pdf). Slide images: [slides/](slides/).

## Purpose

Shows a small content operation run with an AI agent: a six-week LinkedIn plan, a scheduled Claude Code task that researches and drafts each post before 08:00, and a person who checks and posts. It covers planning, automation and the guardrails that keep a human in charge.

## Audience

Teams that want to see how a candidate plans content, automates the repetitive part, and keeps quality and approval with people.

## What is in it

1. Cover: 30 posts in 6 weeks, 7 pillars, draft ready by 08:00 Mon–Fri.
2. Goal: one message for profile visitors; schedule and formats.
3. Seven content pillars with the planned share, and how the final calendar drifted from it.
4. The six-week calendar, one post per weekday.
5. The daily pipeline the agent runs, and its sourcing rules.
6. Guardrails written into the task.
7. Human in the loop: the local posting page with a confirm step; status on 1 Dec 2026.

## Data sources

| Number or claim | Source |
|---|---|
| 30 posts, 30 Nov 2026 – 8 Jan 2027, 7 pillars and planned share, 17 images / 9 carousels / 4 text posts, calendar topics | the content plan (`plan.md`) |
| 07:00 start, Mon–Fri, pipeline steps, guardrails | the scheduled task's instructions |
| Confirm screen, local-only server, English part posted | README of the local posting tool |
| 3 drafts ready by 1 Dec 2026 | the draft folders |

Calendar topics on slide 4 are short English versions of the plan's titles, with project and client names removed.

## Build

The deck is [index.html](index.html); it uses `../build/deck.css` and `../build/present.js` and runs as a static page (GitHub Pages or any file server). To regenerate the PNGs and the PDF, run `python3 build/build.py 03-content-plan-automation` from the repo root (needs Google Chrome).

Browser test screenshots: [../test-screenshots/03-content-plan-automation/](../test-screenshots/03-content-plan-automation/).
