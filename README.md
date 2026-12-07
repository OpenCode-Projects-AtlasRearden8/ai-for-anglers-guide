# AI for Anglers — A Beginner's Field Guide

A calm, plain-English manual for casual anglers who piece together trip plans, rules, knots, and fish handling from forums. It teaches a simple habit: use AI to plan and explain, then verify every rule against your official wildlife agency before you fish.

**Published by [Asdale Dynamics, LLC](https://dylanasdale.github.io).** Written to be read like a friend explaining things, not like a regulation booklet. Free, local-first, and safe to keep on your phone or print for the tackle bag.

> **Safety and legal note:** This project is educational and organizational. It is not legal advice and not a substitute for your state's current fishing regulations. AI can be confidently wrong. Always confirm limits, seasons, licenses, and gear rules on the official wildlife-agency page for the water you plan to fish. When unsure, release the fish.

## What's inside

- **`docs/`** — the five-chapter manual, from using AI safely to planning trips, checking rules, learning knots, and keeping a catch log.
- **`printables/`** — a trip checklist, knot-practice cards, and a catch-log template in Markdown.
- **`site/`** — a small static HTML site with printable versions of the tools and a guided reading path.
- **`test/`** — offline checks for local links, word counts, required files, and placeholder text.

Start with [Chapter 1: How to Use AI Like a Friend](docs/01-how-to-use-ai-like-a-friend.md), or open the site at `site/index.html`.

## Usage

No build step and no dependencies. Everything is plain Markdown and static HTML. From the project root:

```bash
# Run the offline checks (local links, word counts, required files, no placeholders)
npm test
```

```bash
# Or run the same checks without npm
node --test
```

```bash
# Open the static site directly in your browser (Linux example)
xdg-open site/index.html
```

```bash
# Prefer a local web server? Any static server works, for example:
python3 -m http.server 8000 --directory site
# Then visit http://localhost:8000
```

```bash
# Print a checklist, knot card, or catch log from the command line
pandoc printables/trip-checklist.md -o trip-checklist.pdf
```

The Markdown docs use relative links, so they work on GitHub, in a local editor preview, and in the printed HTML site.

## Reading order

1. [How to Use AI Like a Friend](docs/01-how-to-use-ai-like-a-friend.md) — what AI is good at, what it is not, and the ask-check-save habit.
2. [Plan a Trip Without Forgetting Things](docs/02-plan-a-trip.md) — schedules, packing lists, weather go/no-go checks, safety, and kid-friendly days.
3. [Fish Rules That Change](docs/03-fish-rules-that-change.md) — license, season, size, bag, gear, and how to confirm each on an official source.
4. [Knots, Technique Notes, and Practice](docs/04-knots-and-technique-notes.md) — four knots, a practice routine, and clean technique notes.
5. [Catch Logs and Learning Over Time](docs/05-catch-logs-and-learning.md) — a five-line log, honest data, and pattern finding without invented facts.

## Printable tools

- [Trip checklist](printables/trip-checklist.md) — one page, grouped by where gear lives.
- [Knot-practice cards](printables/knot-practice-cards.md) — clinch, Palomar, loop, and double uni.
- [Catch-log template](printables/catch-log-template.md) — conditions, rules confirmed, presentations, and a five-line log.

The `site/` folder has HTML versions of all three: [site/trip-checklist.html](site/trip-checklist.html), [site/knot-cards.html](site/knot-cards.html), and [site/catch-log.html](site/catch-log.html).

## Principles

- **Agency beats chatbot.** AI organizes; the official wildlife agency decides what is legal.
- **Safe and simple.** Life jackets in small boats, no thunder, cut the line instead of taking a risk.
- **Honest notes.** Log the skunks and never let AI add fish you did not catch.
- **Local-first and private.** No accounts, no trackers, no secrets in this repo.
- **Warm and plain.** No jargon walls, no condescension, no overclaiming.

## Verification

The test suite runs offline with Node's built-in test runner and checks that:

- every relative link in `docs/`, `printables/`, `site/`, and the README resolves to a real file;
- the three main documentation files exist and total at least 3,000 words;
- the README has a Usage section with copy-paste commands;
- the LICENSE contains the exact required copyright line;
- no stubs, TODOs, or placeholder text remain.

Run it with `npm test` or `node --test`.

## License

MIT. Copyright (c) 2026 Asdale Dynamics, LLC. See [LICENSE](LICENSE).

Built by **Asdale Dynamics, LLC** — beginner-friendly AI education, books, and practical tools. More at [dylanasdale.github.io](https://dylanasdale.github.io).
