# Running a software team of 22 AI agents

9-slide deck (16:9). Present in the browser: [index.html](index.html) (arrow keys, Space, Home/End, F for fullscreen). PDF: [01-ai-agent-team.pdf](01-ai-agent-team.pdf). Slide images: [slides/](slides/).

## Purpose

Shows how one IT and product manager organised 22 Claude Code agents into a working software team, and what controls kept that team from breaking production.

## Audience

Hiring managers and leads who want to see how a candidate structures AI agents, handles risk and talks about cost.

## What is in it

1. Cover: 22 role briefs, 374 commits in 14 days, 2 apps in production, $200 a month.
2. The problem: about 10 parallel sessions, 30 deploys in two days, stale branches, conflicting answers, a 17-minute outage.
3. The team: 22 roles in 5 groups; no agent can start another agent.
4. Separation of duties: what each role must not do.
5. Eight rules of work: one door, status flow, decision log, four lanes, one lane per file, contract first, release windows, owner's own yes.
6. Release flow from request to live, with stop rule, rollback and audit trail.
7. Decisions and what each one costs.
8. Cost: a flat $200/month subscription; about $4,600 at API list prices for 14–27 Nov, shown for comparison only.
9. Results: commits, request board status, audit trail.

## Data sources

All numbers come from the project's own files and were counted on 1 Dec 2026 unless stated.

| Number | Source |
|---|---|
| 22 roles, 1,494 lines of briefs | the 22 agent definition files |
| 374 commits (main app, 14–27 Nov), 59 commits (hub, 19–27 Nov) | `git log` of both repositories, author date |
| ~10 sessions, 21 + 9 deploys, stale branches, conflicting answers | work-system plan written 25 Nov 2026 |
| 17-minute 502 outage (22 Nov) | incident notes in the team rules |
| 55 requests: 35 live, 12 received, 2 in progress, 1 ready, 2 cancelled, 3 pulled back, switched off or partly live | request board |
| 567 reports, 36 request files | report and request folders |
| $200/month | the owner's flat Claude subscription |
| ~$4,600, 11.4 B tokens, 49,452 replies, 93% Opus 5.5 | local Claude Code transcripts for 14–27 Nov (all projects on the machine), priced with Anthropic's list prices per model, including cache reads and writes; never billed |

## Build

The deck is [index.html](index.html); it uses `../build/deck.css` and `../build/present.js` and runs as a static page (GitHub Pages or any file server). To regenerate the PNGs and the PDF, run `python3 build/build.py 01-ai-agent-team` from the repo root (needs Google Chrome).

Browser test screenshots: [../test-screenshots/01-ai-agent-team/](../test-screenshots/01-ai-agent-team/).
