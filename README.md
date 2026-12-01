# Presentation decks

Three 16:9 decks about building and running software with a team of Claude Code agents. Each one runs in the browser (arrow keys, F for fullscreen) and also comes as a PDF.

Open the list: [index.html](index.html), or on GitHub Pages: https://chunandika90.github.io/presentation-decks/

| Deck | Slides | Present | PDF |
|---|---|---|---|
| Running a software team of 22 AI agents: roles, rules, release flow, trade-offs, cost | 9 | [01-ai-agent-team/](01-ai-agent-team/index.html) | [PDF](01-ai-agent-team/01-ai-agent-team.pdf) |
| Case study: media production website, from business problem to result | 8 | [02-media-production-website/](02-media-production-website/index.html) | [PDF](02-media-production-website/02-media-production-website.pdf) |
| A 30-post content plan with daily drafts from an agent | 7 | [03-content-plan-automation/](03-content-plan-automation/index.html) | [PDF](03-content-plan-automation/03-content-plan-automation.pdf) |

Every deck folder has a README with its purpose, audience, slide list and the source of each number.

## Controls

Right arrow, Space or PageDown: next slide. Left arrow or PageUp: previous. Home/End: first/last. F: fullscreen. `index.html#5` opens slide 5.

## Layout

```
index.html                 list of decks
01-ai-agent-team/          index.html (deck), PDF, slides/slide-NN.png, README.md
02-media-production-website/
03-content-plan-automation/
build/                     deck.css, present.js (browser controls), build.py (renders PNG + PDF)
test-screenshots/          browser test screenshots, 1 Dec 2026
links.md                   links and descriptions for the application form, test status
```

To rebuild the PNGs and PDF of a deck: `python3 build/build.py 01-ai-agent-team` (needs Google Chrome). No other dependencies.
