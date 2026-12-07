"use strict";

// Builds site/guide.html from the Markdown chapters in docs/.
// Requires pandoc (https://pandoc.org) on your PATH to regenerate.
// The generated file is committed, so readers never need pandoc.

const fs = require("node:fs");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const ROOT = path.resolve(__dirname, "..");
const DOCS = path.join(ROOT, "docs");
const OUT = path.join(ROOT, "site", "guide.html");

const chapterFiles = fs
  .readdirSync(DOCS)
  .filter((name) => name.endsWith(".md"))
  .sort();

if (chapterFiles.length === 0) {
  console.error("No Markdown chapters found in docs/.");
  process.exit(1);
}

const chapterAnchors = new Map(
  chapterFiles.map((name, index) => [name, `#ch${index + 1}`])
);

const printableTargets = new Map([
  ["trip-checklist.md", "trip-checklist.html"],
  ["knot-practice-cards.md", "knot-cards.html"],
  ["catch-log-template.md", "catch-log.html"],
  ["fish-id-field-notes.md", "fish-id.html"],
]);

function preprocess(markdown, index) {
  let text = markdown;
  for (const [mdName, htmlName] of printableTargets) {
    text = text.split(`../printables/${mdName}`).join(htmlName);
  }
  text = text.split("../README.md").join("index.html");
  for (const [mdName, anchor] of chapterAnchors) {
    text = text.split(`](${mdName})`).join(`](${anchor})`);
  }
  text = text.replace(/^# (.+)$/m, `# $1 {#ch${index + 1}}`);
  return text.trim();
}

const chapters = chapterFiles.map((name, index) => {
  const raw = fs.readFileSync(path.join(DOCS, name), "utf8");
  const titleMatch = raw.match(/^# (.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : name;
  return { name, title, index, markdown: preprocess(raw, index) };
});

const combined = chapters
  .map((chapter) => chapter.markdown)
  .join("\n\n---\n\n");

const pandoc = spawnSync(
  "pandoc",
  [
    "-f",
    "markdown",
    "-t",
    "html5",
    "--shift-heading-level-by=1",
    "--wrap=none",
  ],
  { input: combined, encoding: "utf8" }
);

if (pandoc.error || pandoc.status !== 0) {
  console.error("pandoc failed. Install pandoc to rebuild the guide page.");
  if (pandoc.error) console.error(pandoc.error.message);
  if (pandoc.stderr) console.error(pandoc.stderr);
  process.exit(1);
}

const toc = chapters
  .map(
    (chapter) =>
      `      <li><a href="#ch${chapter.index + 1}">${chapter.title}</a></li>`
  )
  .join("\n");

const page = `<!DOCTYPE html>
<!-- Generated from docs/ by tools/build-guide.js. Edit docs/, then run npm run build:guide. -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The AI for Anglers Field Guide</title>
<meta name="description" content="The complete beginner manual: use AI for trip plans, official fishing rules, knots, fish ID, and catch logs without overclaiming.">
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="index.html">AI for Anglers</a>
    <nav class="site-nav" aria-label="Main">
      <a href="index.html">Home</a>
      <a href="guide.html" aria-current="page">Guide</a>
      <a href="trip-checklist.html">Trip Checklist</a>
      <a href="knot-cards.html">Knot Cards</a>
      <a href="catch-log.html">Catch Log</a>
      <a href="fish-id.html">Fish ID</a>
    </nav>
  </div>
</header>

<main id="main">
  <h1 style="font-family:var(--font);margin-bottom:0.2em">The AI for Anglers Field Guide</h1>
  <p class="lede">The complete manual, in one page. Use AI for planning, explanations, and notes. Confirm every limit, season, license, and fish ID on an official wildlife-agency source.</p>

  <div class="note">
    <strong>Read this first:</strong> this guide is educational and organizational help, not legal advice or health advice. AI can be confidently wrong. The current official wildlife-agency page wins every disagreement. When unsure, release the fish.
  </div>

  <nav class="toc" aria-label="Contents">
    <h2>Contents</h2>
    <ol>
${toc}
    </ol>
  </nav>

  <div class="guide-body">
${pandoc.stdout}
  </div>

  <p><a href="index.html">Back to the field-guide home</a> · <a href="printables.html">Printable tools</a></p>
</main>

<footer class="site-footer">
  <div class="footer-inner">
    <p>AI for Anglers — by <strong>Asdale Dynamics, LLC</strong>. Copyright (c) 2026 Asdale Dynamics, LLC. MIT License.</p>
    <p>Always verify limits, seasons, licenses, and fish identification with your official wildlife agency. When unsure, release the fish.</p>
    <p><a href="index.html">Home</a> · <a href="printables.html">Printables</a> · <a href="trip-checklist.html">Checklist</a> · <a href="knot-cards.html">Knots</a> · <a href="catch-log.html">Catch log</a> · <a href="fish-id.html">Fish ID</a></p>
  </div>
</footer>
</body>
</html>
`;

fs.writeFileSync(OUT, page);
console.log(`Wrote ${path.relative(ROOT, OUT)} (${chapters.length} chapters).`);
