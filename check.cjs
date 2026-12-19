// Run "node check.cjs" from this folder. No network access or npm packages.
"use strict";
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { createHash } = require("node:crypto");
const read = (file, encoding) => fs.readFileSync(path.join(__dirname, file), encoding);
const text = (file) => read(file, "utf8").replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
const json = (file) => JSON.parse(text(file));
const nonempty = (s) => typeof s === "string" && !!s.trim();
const failures = [];
const ids = Array.from({ length: 27 }, (_, i) => i + 1);
const allIds = (values) => assert.deepEqual([...values].sort((a, b) => a - b), ids);

function check(label, run) {
  try {
    run();
  } catch (error) {
    failures.push(label + " — " + (error.code === "ENOENT" ? "Missing file" : error.message));
  }
}

// Report all missing or damaged files in one run, including accidental copies.
const content = new Map();
function uniqueFile(file) {
  const bytes = read(file);
  const digest = createHash("sha256").update(bytes).digest("hex");
  assert.ok(!content.has(digest), "Duplicate of " + content.get(digest));
  content.set(digest, file);
  return bytes;
}

function checkImage(file, poster = false) {
  const b = uniqueFile(file);
  assert.equal(b.toString("ascii", 0, 4), "RIFF");
  assert.equal(b.readUInt32LE(4) + 8, b.length, "Truncated WebP");
  assert.equal(b.toString("ascii", 8, 12), "WEBP");
  const type = b.toString("ascii", 12, 16);
  let width, height;
  if (type === "VP8X") {
    width = b.readUIntLE(24, 3) + 1;
    height = b.readUIntLE(27, 3) + 1;
  } else if (type === "VP8 ") {
    width = b.readUInt16LE(26) & 0x3fff;
    height = b.readUInt16LE(28) & 0x3fff;
  } else {
    assert.equal(type, "VP8L");
    const size = b.readUInt32LE(21);
    width = (size & 0x3fff) + 1;
    height = ((size >>> 14) & 0x3fff) + 1;
  }
  assert.ok(width >= 300 && height >= 180 && b.length > 2000, "Image too small");
  if (poster) assert.equal(width * 9, height * 16, "Expected 16:9 poster");
}

// Inspect the ISO BMFF container, not just its extension. This is a structural
// check for our FFmpeg output, not a full audio or video decoder.
function boxes(bytes, type) {
  const found = [];
  for (let p = 0; p < bytes.length; ) {
    const size = bytes.readUInt32BE(p);
    assert.ok(size >= 8 && p + size <= bytes.length, "Invalid or incomplete MP4/M4A box");
    if (bytes.toString("ascii", p + 4, p + 8) === type) {
      found.push(bytes.subarray(p + 8, p + size));
    }
    p += size;
  }
  return found;
}
function one(bytes, name) {
  const parts = boxes(bytes, name);
  assert.equal(parts.length, 1, "Expected one " + name + " box");
  return parts[0];
}
function seconds(header) {
  const offset = header[0] === 1 ? 20 : 12;
  const scale = header.readUInt32BE(offset);
  const ticks = header[0] === 1 ? Number(header.readBigUInt64BE(offset + 4)) :
    header.readUInt32BE(offset + 4);
  assert.ok(ticks > 0 && scale > 0, "Empty track");
  return ticks / scale;
}
function checkMedia(file, title) {
  const bytes = uniqueFile(file);
  assert.equal(bytes.toString("ascii", 4, 8), "ftyp");
  assert.ok(one(bytes, "mdat").length > 10000, "Missing media payload");
  const movie = one(bytes, "moov");
  const duration = seconds(one(movie, "mvhd"));
  assert.ok(movie.includes(Buffer.from("VOICEVOX Nemo")), "Missing narration credit");
  if (title) {
    assert.ok(movie.includes(Buffer.from(title)), "Title does not match film registry");
    assert.ok(Math.abs(duration - 30) < 0.1, "Expected a 30-second film");
  } else {
    assert.ok(duration > 1, "Guide audio too short");
  }
  const codecs = boxes(movie, "trak").map((track) => {
    const media = one(track, "mdia");
    const time = seconds(one(media, "mdhd"));
    assert.ok(Math.abs(time - duration) < 0.15, "Track length mismatch");
    const table = one(one(media, "minf"), "stbl");
    const description = one(table, "stsd");
    const codec = description.toString("ascii", 12, 16);
    const samples = one(table, "stsz").readUInt32BE(8);
    assert.ok(samples > 0, "No audio or video samples");
    if (codec === "avc1") {
      assert.equal(description.readUInt16BE(40), 1280, "Incorrect video width");
      assert.equal(description.readUInt16BE(42), 720, "Incorrect video height");
      assert.equal(samples, 720, "Expected 24 frames/sec for 30 seconds");
    }
    return codec;
  });
  assert.deepEqual(codecs.sort(), title ? ["avc1", "mp4a"] : ["mp4a"]);
}

global.window = {};
require("./scripts/places.js");
require("./scripts/films.js");
const sites = window.PLACES;
const films = window.FILMS;
const guide = json("movies/src/guide.json");
const scenes = new Map();
for (const name of ["scenes", "nature", "temples", "history", "industry"]) {
  for (const [key, film] of Object.entries(json("movies/src/" + name + ".json"))) {
    assert.ok(!scenes.has(key), "Duplicate script " + key);
    scenes.set(key, film);
  }
}

const html = text("index.html");
const app = text("scripts/app.js");
const map = text("scripts/map.js");
function dataArray(source, name) {
  const begin = source.indexOf("const " + name + " =");
  assert.notEqual(begin, -1, "Missing array " + name);
  const list = source.slice(source.indexOf("[", begin), source.indexOf(";", begin));
  return JSON.parse(list.slice(0, list.lastIndexOf("]") + 1)
    .replace(/\/\/[^\n]*/g, "").replace(/,\s*\]/g, "]"));
}
check("HTML", () => {
  for (const m of html.matchAll(/(?:href|src)="([^"#]+)"/g)) {
    assert.ok(fs.statSync(path.join(__dirname, m[1].split("?")[0])).isFile(), m[1]);
  }
  const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1].split("?")[0]);
  for (const script of ["scripts/places.js", "scripts/films.js"]) {
    assert.ok(scripts.includes(script) && scripts.indexOf(script) < scripts.indexOf("scripts/app.js"),
      script + " must load before app.js");
  }
  assert.match(app, /window\.FILMS/);
});
check("Catalogue", () => {
  assert.deepEqual(sites.map((s) => s.id), ids);
  assert.deepEqual(sites.filter((s) => s.nature).map((s) => s.id), [3, 4, 13, 15, 24]);
  assert.equal(new Set(sites.map((s) => s.youtube.url)).size, ids.length);
  assert.equal(new Set(sites.map((s) => s.official)).size, ids.length);
  allIds(Object.keys(guide).map(Number));
});
check("Film registry", () => {
  const order = films.map((f) => f.id);
  allIds(order);
  assert.deepEqual(order, dataArray(app, "places"), "Film and catalogue order differ");
  assert.equal(new Set(films.map((f) => f.file)).size, ids.length);
  assert.deepEqual([...scenes.keys()].sort(), films.map((f) => f.file).sort());
});
check("Map", () => {
  const points = dataArray(map, "landmarks");
  const regions = dataArray(map, "areas").slice(1);
  assert.equal(points.length, ids.length + 1);
  allIds(regions.flatMap((area) => area[5].map(([id]) => id)));
  for (const id of ids) {
    const [lon, lat, name] = points[id];
    assert.ok(nonempty(name) && lon >= 122 && lon <= 154 && lat >= 20 && lat <= 46, "Pin " + id);
  }
});

for (const id of ids) {
  const s = sites.find((entry) => entry.id === id);
  const film = films.find((entry) => entry.id === id);
  const key = { 2: "himeji", 3: "yakushima", 17: "fuji" }[id] || "site" + id;
  const base = "movies/" + key;
  check("Site " + id, () => {
    for (const field of ["name", "kana", "official", "where", "pref", "lead", "story", "hint", "question", "why"]) {
      assert.ok(nonempty(s[field]), field);
    }
    assert.equal(typeof s.nature, "boolean");
    assert.ok(Number.isInteger(s.year) && s.year >= 1993 && s.year <= 2026);
    assert.equal(new URL(s.source).protocol, "https:");
    assert.match(s.youtube.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
    assert.ok(nonempty(s.youtube.title) && nonempty(s.youtube.channel));
    assert.equal(s.image, "images/" + id + ".webp");
    assert.ok(Array.isArray(s.options) && s.options.length === 3 && s.options.every(nonempty));
    assert.equal(new Set(s.options.map((v) => v.trim())).size, 3, "Repeated quiz option");
    assert.ok(Number.isInteger(s.correct) && s.correct >= 0 && s.correct < 3, "Invalid quiz answer");
    assert.ok(Array.isArray(guide[id]) && guide[id].length > 1 && guide[id].every(nonempty), "Missing guide text");
  });
  check("images/" + id + ".webp", () => checkImage("images/" + id + ".webp"));
  check("voices/" + id + ".m4a", () => checkMedia("voices/" + id + ".m4a"));
  check(base + ".webp", () => checkImage(base + ".webp", true));
  check(base + ".mp4", () => checkMedia(base + ".mp4", film.title));
  check(base + ".srt", () => {
    assert.equal(film.file, key);
    const { captions, place } = scenes.get(key);
    assert.ok(nonempty(place));
    assert.equal(captions.length, 6);
    assert.equal(film.title, captions[0][0]);
    const stamp = (n) => "00:00:" + String(n * 5).padStart(2, "0") + ",000";
    const expected = captions.map(([caption, narration], i) => {
      assert.ok(nonempty(caption) && nonempty(narration), "Empty scene " + (i + 1));
      assert.equal(caption.split("\n").length, i === 0 ? 1 : 2);
      return [i + 1, stamp(i) + " --> " + stamp(i + 1), caption].join("\n");
    }).join("\n\n");
    assert.equal(text(base + ".srt").trim(), expected, "Subtitle text or timing differs from script");
  });
}

if (failures.length) {
  console.error("Failed checks (" + failures.length + ")\n" + failures.join("\n"));
  process.exitCode = 1;
} else {
  console.log("OK: 27 sites, map pins, illustrations, quizzes, YouTube references and audio guides.");
  console.log("OK: 27 film registrations, 30-second videos, posters and 162 timed captions.");
}
