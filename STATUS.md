# STATUS

## What was built

**AI for Anglers — A Beginner's Field Guide**, a free, local-first manual for casual anglers published by Asdale Dynamics, LLC. The project is a Markdown manual plus a matching static HTML site, with printable field tools and an offline verification suite.

### Manual (source of truth: `docs/`)

Six substantive chapters, **8,647 words total**:

1. **How to Use AI Like a Friend** — what AI is good at, what it is not, the ask/check/save habit, privacy, and handling disagreements with an agency.
2. **Plan a Trip Without Forgetting Things** — schedules, grouped packing lists, weather go/no-go checks, safety, and a kid-friendly day plan.
3. **Fish Rules That Change** — license, season, size, bag, and gear checks; how to read an agency site and special-rules table; red flags; invasive-species transport rules.
4. **Knots, Technique Notes, and Practice** — four knots, AI coaching prompts, a two-minute practice routine, casting/presentation basics, and fish handling.
5. **Catch Logs and Learning Over Time** — a five-line log, honest data rules, privacy, and pattern finding without invented facts.
6. **Fish ID Without Guessing** — why ID matters, safe photo/feature workflow, official verification, look-alikes, protected/invasive species, and the edibility line you never cross.

All rule and ID guidance points readers back to current official wildlife-agency sources. No specific state limits, seasons, or license prices are invented.

### Printables (`printables/`)

- Trip checklist (one page, grouped by where gear lives).
- Four knot-practice cards (clinch, Palomar, loop, double uni).
- Catch-log template (conditions, rules confirmed, presentations, results, five-line log).
- Fish ID field notes (photos to take, feature checklist, official verification, protected/invasive and edibility checks).

HTML printable versions live in `site/`.

### Static site (`site/`)

- `index.html` — landing page, reading path, prompt, safety notes, printable links.
- `guide.html` — the complete six-chapter manual on one page, with a table of contents and working chapter anchors.
- `printables.html` — printable-tools index.
- `trip-checklist.html`, `knot-cards.html`, `catch-log.html`, `fish-id.html` — printable pages.
- `style.css` — warm, responsive, accessible styling with print rules and reduced-motion support.
- No JavaScript, no trackers, no external assets.

### Project files

- `idea.md` — quality gate (problem, audience, current coping, alternatives, differentiation; verdict BUILD).
- `README.md` — pitch, audience, contents, reading order, Usage commands, habit, principles, verification, license.
- `LICENSE` — MIT with the exact line `Copyright (c) 2026 Asdale Dynamics, LLC`.
- `package.json` — `test` and optional `build:guide` scripts.
- `tools/build-guide.js` — optional rebuild of `site/guide.html` from `docs/` using pandoc.
- `test/verify.test.js` — offline checks.
- `STATUS.md` — this file.

No unfinished stubs, filler content, secrets, API keys, personal data, or CI workflow files.

## How to run it

Read or print immediately; no build step is required.

```bash
# Offline verification (14 tests)
npm test
```

```bash
# Same checks without npm
node --test
```

```bash
# Open the static full guide (Linux example)
xdg-open site/guide.html
```

```bash
# Or serve the site locally
python3 -m http.server 8000 --directory site
# visit http://localhost:8000
```

```bash
# Print a field tool
pandoc printables/trip-checklist.md -o trip-checklist.pdf
```

```bash
# Optional: regenerate site/guide.html after editing docs/ (requires pandoc)
npm run build:guide
```

## Verification results

- **`npm test` / `node --test`: 14 tests, 14 passed, 0 failed**, fully offline.
- Documentation: 6 chapters, 8,647 words (gate requires 3+ docs and 3,000+ words).
- Served `site/` locally and confirmed the index, full guide, printables index, four printable pages, and stylesheet all return HTTP 200.
- All relative Markdown and HTML links resolve to real files, including the generated guide and printable pages.
- The HTML guide contains anchors and contents links for all six chapters.
- README has a `## Usage` section with copy-paste commands and credits Asdale Dynamics, LLC.
- LICENSE contains exactly `Copyright (c) 2026 Asdale Dynamics, LLC`.
- No unfinished or filler markers in published files.
- Rules chapter and fish ID chapter contain no invented size/limit numbers.
- Fish ID chapter explicitly warns against using AI for edibility decisions.
- The site build was re-run after content edits; `site/guide.html` is current.

## Known gaps

- **No diagrams or photos.** Knot steps and fish-ID features are text only. Adding simple line art would help visual learners.
- **No state-specific rules, by design.** Naming limits would go stale and risk being wrong. Readers must use their own agency page; the guide teaches the verification habit instead.
- **The HTML guide is generated.** After editing `docs/`, run `npm run build:guide` (pandoc required) to refresh `site/guide.html`; the committed copy is current as of this STATUS.
- **Link checking is local only.** The suite verifies local file links, not whether third-party agency pages stay live, because the project is offline-first.
- **No committed PDFs.** Printing uses the browser print stylesheet or an optional local pandoc step.
- **Fish ID content is educational.** It cannot replace an agency fish key, a biologist, or a health advisory; it deliberately refuses to make edibility or legality calls.
- **US-oriented tone.** The advice is written for North American agency structures, though most of the habit transfers.
