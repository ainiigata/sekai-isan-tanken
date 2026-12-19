// Offline checks for matching numbers across the catalogue, quizzes, map and media.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
process.chdir(__dirname);
global.window = {};
require("./scripts/places.js");
const sites = window.PLACES;
assert.equal(sites.length, 27);
assert.deepEqual(
  sites.filter((s) => s.nature).map((s) => s.id),
  [3, 4, 13, 15, 24],
);
assert.equal(new Set(sites.map((s) => s.youtube.url)).size, sites.length);
assert.equal(new Set(sites.map((s) => s.official)).size, sites.length);
const map = fs.readFileSync("scripts/map.js", "utf8");
const app = fs.readFileSync("scripts/app.js", "utf8");
for (const [n, s] of sites.entries()) {
  assert.equal(s.id, n + 1);
  for (const field of [
    "name",
    "kana",
    "where",
    "pref",
    "lead",
    "story",
    "hint",
    "question",
    "why",
  ]) {
    assert.ok(s[field].trim(), s.name + " " + field);
  }
  assert.ok(s.year >= 1993 && s.year <= 2026);
  assert.ok(s.source.startsWith("https://"));
  assert.match(
    s.youtube.url,
    /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/,
  );
  assert.ok(s.youtube.title && s.youtube.channel);
  assert.equal(new Set(s.options).size, 3);
  assert.ok(Number.isInteger(s.correct) && s.options[s.correct]);
  assert.equal(s.image, "images/" + s.id + ".webp");
  assert.equal(fs.readFileSync(s.image).toString("ascii", 8, 12), "WEBP");
  assert.ok(
    map.split("\n").some((line) => line.trimEnd().endsWith("// " + s.id)),
    s.name,
  );
}
for (const name of ["fuji", "himeji", "yakushima"]) {
  const file = path.join("movies", name);
  assert.equal(fs.readFileSync(file + ".mp4").toString("ascii", 4, 8), "ftyp");
  assert.ok(fs.readFileSync(file + ".srt", "utf8").includes("00:00:30,000"));
  assert.ok(fs.statSync(file + ".webp").size > 2000);
  assert.ok(app.includes('file: "' + name + '"'));
}
for (const m of fs
  .readFileSync("index.html", "utf8")
  .matchAll(/(?:href|src)="([^"#]+)"/g)) {
  assert.ok(fs.existsSync(m[1]), m[1]);
}
console.log(
  "27 sites, images, map entries, quizzes and YouTube references. Three local films. OK.",
);
