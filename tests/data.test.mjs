import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { DIAGRAM_TYPES, renderDiagram } from "../scripts/diagram-renderer.mjs";

const { groups, frameworks } = JSON.parse(fs.readFileSync("data/frameworks.json", "utf8"));

test("six groups in cycle order", () => {
  assert.deepEqual(
    groups.map((g) => g.id),
    ["diag", "dec", "plan", "exec", "ppl", "think"],
  );
  for (const g of groups) assert.ok(g.title && g.question && g.why, g.id);
});

test("every framework is complete and uniquely addressable", () => {
  assert.ok(frameworks.length >= 51, `expected at least 51 frameworks, got ${frameworks.length}`);
  const slugs = new Set();
  for (const f of frameworks) {
    assert.match(f.slug, /^[a-z0-9]+(-[a-z0-9]+)*$/, f.name);
    assert.ok(!slugs.has(f.slug), `duplicate slug ${f.slug}`);
    slugs.add(f.slug);
    assert.ok(groups.some((g) => g.id === f.group), `${f.name} has unknown group`);
    for (const k of ["name", "when", "how", "example", "origin"]) assert.ok(f[k], `${f.name} missing ${k}`);
    assert.equal(f.steps.length, 5, `${f.name} should have 5 steps`);
  }
});

// Search, the AI advisor, WebMCP and the clip brief read the plain `example`; the page shows `exampleSteps` when present.
const flattenExample = (steps) =>
  steps.map((s) => `${s.q ? `${s.q} ` : ""}${s.k ? `${s.k}: ` : ""}${s.t}${s.note ? ` (${s.note})` : ""}`).join(" → ");

test("step-by-step examples are well formed and match the plain-text example", () => {
  for (const f of frameworks) {
    if (f.exampleSteps === undefined) continue;
    assert.ok(Array.isArray(f.exampleSteps) && f.exampleSteps.length >= 2, `${f.slug}: exampleSteps needs at least 2 rows`);
    for (const s of f.exampleSteps) {
      assert.ok(typeof s.t === "string" && s.t.trim(), `${f.slug}: every example row needs text (t)`);
      for (const k of Object.keys(s)) assert.ok(["q", "k", "t", "note", "hl"].includes(k), `${f.slug}: unknown example row key ${k}`);
    }
    assert.equal(f.example, flattenExample(f.exampleSteps), `${f.slug}: "example" must equal the flattened exampleSteps`);
  }
});

test("every framework has a diagram spec that renders cleanly", () => {
  for (const f of frameworks) {
    assert.ok(DIAGRAM_TYPES.includes(f.diagram?.type), `${f.slug} has unknown diagram type`);
    const svg = renderDiagram(f.diagram.type, f.diagram.spec);
    assert.ok(svg.startsWith("<svg"), `${f.slug} did not render`);
    assert.ok(!/undefined|NaN/.test(svg), `${f.slug} svg has undefined/NaN`);
    assert.ok(!/<script|on\w+=/i.test(svg), `${f.slug} svg contains script/handlers`);
  }
});

test("phone cards are only used for a labelled 2×2 matrix and match its axes", () => {
  for (const f of frameworks.filter((x) => x.mobileDiagram)) {
    const { type, spec } = f.diagram;
    assert.equal(f.mobileDiagram, "cards", `${f.slug}: unknown mobileDiagram`);
    assert.equal(type, "matrix", `${f.slug}: cards need a matrix`);
    assert.equal(spec.q.length, 4, `${f.slug}: needs four cells`);
    assert.deepEqual(spec.q.map((c) => parseInt(c.t, 10)).sort(), [1, 2, 3, 4], `${f.slug}: cells must be numbered 1 to 4`);
    // The cards label each cell from the axes, so the cell's own heading must say the same.
    spec.q.forEach((c, i) => assert.ok(c.t.includes(spec.xl[i % 2]) && c.t.includes(spec.yl[i < 2 ? 1 : 0]), `${f.slug}: cell ${i + 1} does not match its axes`));
  }
});

test("every use case names its event and cites a source", () => {
  const cases = JSON.parse(fs.readFileSync("data/use-cases.json", "utf8"));
  const slugs = new Set(frameworks.map((f) => f.slug));
  for (const [slug, list] of Object.entries(cases)) {
    assert.ok(slugs.has(slug), `use cases for unknown framework ${slug}`);
    for (const c of list) {
      for (const k of ["who", "event", "problem", "how", "result", "searchPhrase"]) assert.ok(c[k], `${slug} / ${c.who} missing ${k}`);
      assert.ok(c.sources.length > 0, `${slug} / ${c.who} has no source`);
      for (const s of c.sources) assert.match(s.url, /^https?:\/\//, `${slug} / ${c.who} source url`);
    }
  }
});

test("history log is valid and newest first", () => {
  const log = JSON.parse(fs.readFileSync("data/changelog.json", "utf8"));
  assert.ok(log.length > 0);
  let prev = "9999-12-31";
  for (const c of log) {
    assert.match(c.date, /^\d{4}-\d{2}-\d{2}$/, c.title);
    assert.ok(c.date <= prev, `${c.title} is out of order`);
    prev = c.date;
    assert.ok(["launch", "content", "feature", "fix"].includes(c.kind), `${c.title} kind`);
    assert.ok(c.title && c.items.length > 0, `${c.date} needs a title and items`);
    for (const l of c.links ?? []) assert.match(l.href, /^\//, `${c.title} links must be site paths`);
  }
});

test("related frameworks point at real, different frameworks", () => {
  const slugs = new Set(frameworks.map((f) => f.slug));
  for (const f of frameworks) {
    const rel = f.related ?? {};
    assert.ok(Object.values(rel).flat().length > 0, `${f.slug} has no related frameworks`);
    for (const [kind, list] of Object.entries(rel)) {
      assert.ok(["before", "with", "after"].includes(kind), `${f.slug} related.${kind}`);
      assert.ok(list.length <= 3, `${f.slug} related.${kind} has more than 3`);
      for (const s of list) {
        assert.ok(slugs.has(s), `${f.slug} relates to unknown ${s}`);
        assert.notEqual(s, f.slug, `${f.slug} relates to itself`);
      }
    }
  }
});

test("the clip series lists every clip once, in episode order, and announces a framework without one", () => {
  const series = JSON.parse(fs.readFileSync("data/series.json", "utf8"));
  const videos = JSON.parse(fs.readFileSync("data/videos.json", "utf8"));
  const slugs = new Set(frameworks.map((f) => f.slug));
  assert.equal(new Set(series.episodes).size, series.episodes.length, "an episode is listed twice");
  for (const s of series.episodes) assert.ok(videos[s], `episode ${s} has no clip in data/videos.json`);
  for (const s of Object.keys(videos)) assert.ok(series.episodes.includes(s), `clip ${s} is missing from data/series.json`);
  for (const x of series.next) {
    assert.ok(slugs.has(x.slug) && !videos[x.slug] && x.teaser, `next episode ${x.slug} must be a framework without a clip, with a teaser`);
  }
});
