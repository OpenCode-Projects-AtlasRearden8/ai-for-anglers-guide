# AI for Anglers — A Beginner's Field Guide

A calm, plain-English manual for casual anglers who piece together trip plans, regulations, knots, and fish ID from forums. It teaches one durable habit: **use AI to plan and explain, then verify every limit, season, license, and species against your official wildlife agency before you act.**

Published by **[Asdale Dynamics, LLC](https://dylanasdale.github.io)**. Free, local-first, dependency-free to read, and pleasant to print for the tackle bag.

> **Safety and legal note:** This project is educational and organizational. It is not legal advice, health advice, or a substitute for your state's current fishing regulations. AI can be confidently wrong. Always confirm limits, seasons, licenses, gear rules, and fish identification on the official wildlife-agency page for the water you plan to fish. Never use AI to decide whether a fish is safe to eat. When unsure, release the fish.

**At a glance:** 6 chapters (8,600+ words) · 4 printable field tools · a self-contained static HTML guide · 14 offline tests.

## Who this is for

- Casual and returning anglers who fish a few weekends a year, often from the bank or a kayak.
- Parents and mentors taking a kid fishing for the first time.
- Anyone who already uses a chatbot and wants to do it without getting a fine, wasting a drive, or trusting a made-up number.
- No technical background needed. If you can send a text message, you can use this guide.

## What you'll learn

1. How to talk to AI like a friend — and where its confidence is not knowledge.
2. How to plan a trip with real packing lists, weather go/no-go checks, and a kid-friendly schedule.
3. How to confirm license, season, size, bag, and gear rules on an official source in about five minutes.
4. Four knots worth learning, a two-minute practice routine, and clean technique notes.
5. A five-line catch log that turns trips into progress without invented facts.
6. How to identify fish safely, handle look-alikes, protected and invasive species, and the edibility line you never cross.

## What's in the box

| Path | What it is |
|------|------------|
| `idea.md` | The quality-gate statement: problem, audience, alternatives, and why this earns a build. |
| `docs/` | The six-chapter manual in Markdown — the source of truth. |
| `printables/` | Trip checklist, knot-practice cards, catch-log template, and fish ID field notes. |
| `site/` | A static HTML field guide (`guide.html`), printable pages, and styling. No JavaScript, no tracking. |
| `tools/build-guide.js` | Optional rebuild of `site/guide.html` from `docs/`. Requires `pandoc`. |
| `test/verify.test.js` | Offline checks for links, word counts, required files, and filler text. |
| `README.md`, `LICENSE`, `STATUS.md` | Project docs, MIT license, and build/verification status. |

## Usage

No build step is needed to read or print anything. The site pages are committed as plain HTML. From the project root:

```bash
# Run the offline checks: links, word counts, required files, no filler content
npm test
```

```bash
# Same checks without npm (uses Node's built-in test runner)
node --test
```

```bash
# Open the static field guide directly in your browser (Linux example)
xdg-open site/guide.html
```

```bash
# Or serve the site locally with any static server
python3 -m http.server 8000 --directory site
# Then visit http://localhost:8000
```

```bash
# Print a checklist, knot card, catch log, or fish ID card
pandoc printables/trip-checklist.md -o trip-checklist.pdf
```

```bash
# Optional: rebuild site/guide.html after editing docs/ (requires pandoc)
npm run build:guide
```

The Markdown docs use relative links, so they work on GitHub and in a local editor preview. The generated HTML guide rewrites chapter links to in-page anchors and printable links to the site's HTML pages.

## Reading order

1. [How to Use AI Like a Friend](docs/01-how-to-use-ai-like-a-friend.md) — what AI is good at, what it is not, and the ask-check-save habit.
2. [Plan a Trip Without Forgetting Things](docs/02-plan-a-trip.md) — schedules, packing lists, weather checks, safety, and kid-friendly days.
3. [Fish Rules That Change](docs/03-fish-rules-that-change.md) — license, season, size, bag, gear, and how to confirm each on an official source.
4. [Knots, Technique Notes, and Practice](docs/04-knots-and-technique-notes.md) — four knots, a practice routine, and clean technique notes.
5. [Catch Logs and Learning Over Time](docs/05-catch-logs-and-learning.md) — a five-line log, honest data, and pattern finding without invented facts.
6. [Fish ID Without Guessing](docs/06-fish-id-without-guessing.md) — photos, features, look-alikes, protected and invasive species, and edibility safety.

Prefer a single page? Open the full HTML manual: [site/guide.html](site/guide.html).

## Printable tools

- [Trip checklist](printables/trip-checklist.md) — one page, grouped by where gear lives.
- [Knot-practice cards](printables/knot-practice-cards.md) — clinch, Palomar, loop, and double uni.
- [Catch-log template](printables/catch-log-template.md) — conditions, rules confirmed, presentations, and a five-line log.
- [Fish ID field notes](printables/fish-id-field-notes.md) — photos to take, features to check, official verification.

HTML versions live in `site/`: browse the [printables index](site/printables.html), or open the [trip checklist](site/trip-checklist.html), [knot cards](site/knot-cards.html), [catch log](site/catch-log.html), and [fish ID](site/fish-id.html) directly.

## The one habit: ask, check, save

1. **Ask.** Write the question the way you would text a friend. Be specific about where and when.
2. **Check.** Confirm every rule, season, license, and ID on an official source. The agency always beats the chatbot.
3. **Save.** Put the useful parts into your notes or a printable, so next weekend starts from a plan instead of a blank page.

A prompt that sets the tone:

```text
You are helping a casual angler plan a day trip. Keep answers short and
practical. Do not state any fishing regulation, season, or license rule
as fact. Instead, tell me which official wildlife agency page I should
check and what to look for. Ask me one question at a time if you need
more information.
```

## Principles

- **Agency beats chatbot.** AI organizes; the official wildlife agency decides what is legal.
- **Safe and simple.** Life jackets in small boats, no thunder, cut the line instead of taking a risk.
- **Honest notes.** Log the skunks and never let AI add fish you did not catch.
- **No overclaiming.** Probabilities and adjustments, not promises. "Very strong knot" is not "cannot fail."
- **Local-first and private.** No accounts, no trackers, no secrets, no personal data in this repo.
- **Warm and plain.** No jargon walls, no condescension.

## Verification

The offline suite runs with Node's built-in test runner and checks that:

- every relative link in `docs/`, `printables/`, `site/`, and the README resolves to a real file;
- the documentation chapters exist and total well over 3,000 words;
- every chapter has a corresponding section in the built HTML guide;
- the README has a Usage section with copy-paste commands;
- the LICENSE contains the exact required copyright line;
- the fish ID chapter avoids fake limits and points readers to official sources;
- no unfinished stubs or filler text remain in published files.

Run it with `npm test` or `node --test`.

## License

MIT. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).

Built by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, guides, and practical local-first tools. More at [dylanasdale.github.io](https://dylanasdale.github.io).
