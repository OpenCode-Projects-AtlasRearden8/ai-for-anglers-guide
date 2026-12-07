"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname, "..");

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");
const exists = (rel) => fs.existsSync(path.join(ROOT, rel));

function listFiles(relDir) {
  return fs.readdirSync(path.join(ROOT, relDir)).filter((name) => {
    return fs.statSync(path.join(ROOT, relDir, name)).isFile();
  });
}

function words(text) {
  return (text.match(/[A-Za-z0-9']+/g) || []).length;
}

function stripCode(text) {
  return text.replace(/```[\s\S]*?```/g, " ");
}

test("idea.md passes the quality gate with all required labels", () => {
  assert.ok(exists("idea.md"), "idea.md should exist");
  const idea = read("idea.md");
  for (const label of [
    "Problem:",
    "Who:",
    "Today:",
    "Alternatives:",
    "Why this wins:",
    "VERDICT:",
  ]) {
    assert.ok(idea.includes(label), `idea.md missing ${label}`);
  }
  assert.match(idea, /VERDICT: BUILD/, "idea.md must contain VERDICT: BUILD");
});

test("README has a Usage section with copy-paste commands", () => {
  const readme = read("README.md");
  assert.match(readme, /^## Usage\s*$/m, "README needs a ## Usage heading");
  assert.ok(readme.includes("npm test"), "README usage must include npm test");
  assert.ok(readme.includes("node --test"), "README usage must include node --test");
  assert.match(readme, /```/, "README usage should include a fenced command block");
  assert.ok(
    readme.includes("Asdale Dynamics, LLC"),
    "README must credit Asdale Dynamics, LLC"
  );
});

test("LICENSE contains the exact required copyright line", () => {
  const license = read("LICENSE");
  assert.ok(
    license.includes("Copyright (c) 2026 Asdale Dynamics, LLC"),
    "LICENSE must contain the exact copyright line"
  );
  assert.match(license, /MIT License/, "LICENSE should be an MIT license");
});

test("six substantive docs exist with 3000+ words total", () => {
  const docs = listFiles("docs").filter((name) => name.endsWith(".md"));
  assert.ok(docs.length >= 6, `expected 6+ docs (fish ID included), found ${docs.length}`);

  let total = 0;
  for (const name of docs) {
    const count = words(stripCode(read(path.join("docs", name))));
    assert.ok(count >= 500, `${name} should be substantive (found ${count} words)`);
    total += count;
  }
  assert.ok(total >= 3000, `docs should total 3000+ words, found ${total}`);
});

test("printables and site pages exist", () => {
  for (const rel of [
    "printables/trip-checklist.md",
    "printables/knot-practice-cards.md",
    "printables/catch-log-template.md",
    "printables/fish-id-field-notes.md",
    "site/index.html",
    "site/style.css",
    "site/guide.html",
    "site/trip-checklist.html",
    "site/knot-cards.html",
    "site/catch-log.html",
    "site/fish-id.html",
    "site/printables.html",
  ]) {
    assert.ok(exists(rel), `missing required file: ${rel}`);
  }
});

test("no unfinished stubs or filler content in published files", () => {
  const word = (s) => new RegExp("\\b" + s + "\\b", "i");
  const forbidden = [
    word("TO" + "DO"),
    word("T" + "BD"),
    word("FIX" + "ME"),
    word("coming" + " soon"),
    new RegExp("lorem" + "\\s+ipsum", "i"),
    word("place" + "holder"),
    /\[\s*insert[^\]]*\]/i,
  ];
  const files = [
    "idea.md",
    ...listFiles("docs")
      .filter((n) => n.endsWith(".md"))
      .map((n) => path.join("docs", n)),
    ...listFiles("printables")
      .filter((n) => n.endsWith(".md"))
      .map((n) => path.join("printables", n)),
    ...listFiles("site")
      .filter((n) => /\.(html|css|js)$/.test(n))
      .map((n) => path.join("site", n)),
  ];
  for (const rel of files) {
    const text = read(rel);
    for (const pattern of forbidden) {
      assert.doesNotMatch(text, pattern, `${rel} contains a filler marker`);
    }
  }
});

function localTargetsForMarkdown(text) {
  const targets = [];
  const re = /\[[^\]]*\]\(([^)]+)\)/g;
  let match;
  while ((match = re.exec(text)) !== null) {
    targets.push(match[1].trim());
  }
  return targets;
}

function localTargetsForHtml(text) {
  const targets = [];
  const re = /(?:href|src)\s*=\s*["']([^"']+)["']/gi;
  let match;
  while ((match = re.exec(text)) !== null) {
    targets.push(match[1].trim());
  }
  return targets;
}

function isLocal(target) {
  if (!target) return false;
  if (target.startsWith("#")) return false;
  if (/^(https?:|mailto:|tel:|data:|javascript:)/i.test(target)) return false;
  return true;
}

function checkLink(fromRel, target) {
  const clean = target.split("#")[0].split("?")[0];
  if (!clean) return;
  const resolved = path.resolve(path.dirname(path.join(ROOT, fromRel)), clean);
  assert.ok(
    fs.existsSync(resolved),
    `broken local link in ${fromRel}: ${target} (looked for ${path.relative(ROOT, resolved)})`
  );
}

test("all relative Markdown links resolve to real files", () => {
  const mdFiles = [
    "README.md",
    "idea.md",
    ...listFiles("docs")
      .filter((n) => n.endsWith(".md"))
      .map((n) => path.join("docs", n)),
    ...listFiles("printables")
      .filter((n) => n.endsWith(".md"))
      .map((n) => path.join("printables", n)),
  ];
  for (const rel of mdFiles) {
    for (const target of localTargetsForMarkdown(read(rel))) {
      if (isLocal(target)) checkLink(rel, target);
    }
  }
});

test("all relative HTML links and assets resolve to real files", () => {
  for (const name of listFiles("site").filter((n) => n.endsWith(".html"))) {
    const rel = path.join("site", name);
    for (const target of localTargetsForHtml(read(rel))) {
      if (isLocal(target)) checkLink(rel, target);
    }
  }
});

test("the guide teaches rules verification without giving fake limits", () => {
  const rules = read("docs/03-fish-rules-that-change.md");
  assert.match(rules, /official/i, "rules chapter should emphasize official sources");
  assert.match(rules, /wildlife agency/i, "rules chapter should name the wildlife agency");
  assert.match(rules, /release/i, "rules chapter should advise releasing when unsure");
  assert.doesNotMatch(
    rules,
    /\b\d+\s*(inch|inches|in\.)\b/i,
    "rules chapter must not invent a specific size limit"
  );
});

test("fish ID chapter teaches safe verification and edibility caution", () => {
  const id = read("docs/06-fish-id-without-guessing.md");
  assert.match(id, /official/i, "fish ID chapter should emphasize official sources");
  assert.match(id, /wildlife[- ]agency/i, "fish ID chapter should name the wildlife agency");
  assert.match(id, /release/i, "fish ID chapter should advise releasing when unsure");
  assert.match(id, /invasive/i, "fish ID chapter should cover invasive species");
  assert.match(
    id,
    /never use ai to decide whether a fish is safe to eat/i,
    "fish ID chapter must warn against using AI for edibility"
  );
  assert.doesNotMatch(
    id,
    /\b\d+\s*(inch|inches|in\.)\b/i,
    "fish ID chapter must not invent a specific size limit"
  );
});

test("the built HTML guide includes all six chapter anchors and titles", () => {
  const guide = read("site/guide.html");
  for (let i = 1; i <= 6; i += 1) {
    assert.ok(guide.includes(`id="ch${i}"`), `guide.html missing anchor ch${i}`);
    assert.ok(guide.includes(`href="#ch${i}"`), `guide.html missing contents link ch${i}`);
  }
  assert.match(guide, /Fish ID Without Guessing/);
  assert.match(guide, /Ask, check, save|ask, check, save/i);
  assert.doesNotMatch(guide, new RegExp(["TO" + "DO", "T" + "BD", "FIX" + "ME"].join("|")));
});

test("the landing page links the full guide and every printable", () => {
  const index = read("site/index.html");
  assert.ok(index.includes('href="guide.html"'), "index should link the full guide");
  for (const page of [
    "trip-checklist.html",
    "knot-cards.html",
    "catch-log.html",
    "fish-id.html",
    "printables.html",
  ]) {
    assert.ok(index.includes(`href="${page}"`), `index should link ${page}`);
  }
});

test("the built guide includes content from every chapter", () => {
  const guide = read("site/guide.html");
  const markers = [
    "What AI is actually good at",
    "Packing lists that actually work",
    "Why rules change so often",
    "Start with four knots, not forty",
    "Why log anything at all",
    "Why fish ID matters",
    "usually the safer choice when the rule is unclear",
    "does not undo a closed season or a gear violation",
    "usually the safest answer when you do not know",
  ];
  for (const marker of markers) {
    assert.ok(guide.includes(marker), `guide.html missing chapter content: ${marker}`);
  }
});

test("the static site is self-contained and uses no parent-directory links", () => {
  for (const name of listFiles("site").filter((n) => n.endsWith(".html"))) {
    const rel = path.join("site", name);
    for (const target of localTargetsForHtml(read(rel))) {
      if (!isLocal(target)) continue;
      assert.ok(
        !target.startsWith("../"),
        `${rel} links outside the site folder: ${target}`
      );
    }
  }
});
