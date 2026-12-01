# Case study: media production website

8-slide deck (16:9). Present in the browser: [index.html](index.html) (arrow keys, Space, Home/End, F for fullscreen). PDF: [02-media-production-website.pdf](02-media-production-website.pdf). Slide images: [slides/](slides/).

## Purpose

Tells one product story from business problem to result: a web app that takes a content team from a written dialogue to a posted short video, with spending checked before any paid render. The code is private, so the deck describes it.

## Audience

Hiring managers looking for someone who can turn a business problem into a working internal tool and explain the trade-offs.

## What is in it

1. Cover: 21 menu modules, 4 user roles, 374 commits in 14 days, every feature also an MCP tool.
2. Business problem: $0.50–1.75 model cost per 10-second video, mistakes caught only after paying, research done by hand ($44 of a $65 budget).
3. Goals: right on the first try; research ready every morning.
4. The pipeline from characters and dialogues to posting and reports.
5. Spend control: pre-flight check, duplicate protection, per-user limits, research caps, worst-case reservation, cheaper paths.
6. Content research tool: from a rising reel to a planned calendar slot.
7. Technical decisions and their trade-offs.
8. Results in the repository, and what is still open.

## Data sources

| Number or claim | Source |
|---|---|
| $0.50–1.75 per 10-second video (estimate, Nov 2026) | infrastructure document in the app repository, "model API cost" |
| Wrong-language example, hand-made check scripts | product backlog, item 1 (pre-flight check) |
| $44 of $65, rate-limited twice, ~1 account per 30 s | project brief of the research tool |
| 21 menu modules, 4 roles, pipeline steps, spend brakes, research caps, technical decisions | technical documentation and project rules in the app repository |
| 374 commits, 14–27 Nov 2026 | `git log`, author date, counted 1 Dec 2026 |
| 59 server modules, 24 scripts, 127 e2e specs, 72 unit test files, 3 smoke tests | file counts in the repository, 27 Nov 2026 (tests counted, not re-run) |
| 59 remote MCP tools on 27 Nov, 68 on 1 Dec | MCP server tool list and tool reference page |

## Build

The deck is [index.html](index.html); it uses `../build/deck.css` and `../build/present.js` and runs as a static page (GitHub Pages or any file server). To regenerate the PNGs and the PDF, run `python3 build/build.py 02-media-production-website` from the repo root (needs Google Chrome).

Browser test screenshots: [../test-screenshots/02-media-production-website/](../test-screenshots/02-media-production-website/).
