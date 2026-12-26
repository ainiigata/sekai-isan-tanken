// Run "node check.cjs" from this folder. No network access or npm packages.
// While rendering, --content-only skips generated media and subtitle files.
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
const contentOnly = process.argv.includes("--content-only");
const noArea = [34, 41, 45, 47, 62, 67, 83];
const voyageCountries = "MN MY SG BD PK IR GE IL AE FJ CH NO DK FI SE RO PL HU HR BE TN KE UG MG ZM VE CO BO CU GT".split(" ");
const horizonCountries = "LA MM KZ KG BH OM QA SA LB AM IE MT EE LV LT SK SI BG ME BA DZ SN RW ZW MU SC CR PA UY HN".split(" ");
const horizonNatural = [117, 122, 123, 126, 127];
// Domestic IDs are the original Japan map indices. New international entries
// are detected from the catalogue and must precede this block in the UI.
const japanOrder = [
  17, 2, 3, 8, 13, 6, 5, 26, 15, 10, 23, 1, 24, 9, 4, 7, 27, 18, 19, 11, 25,
  20, 12, 14, 16, 21, 22,
];
const ascending = (values) => [...values].sort((a, b) => a - b);
const japanIds = ascending(japanOrder);
// Regression checks for the international pins, including swapped coordinates.
// Further sites automatically get the country, pin, order and full asset checks.
const worldExamples = new Map([
  [28, { country: "EG", nature: false, year: 1979, lon: 31.13, lat: 29.98, radius: 0.15 }],
  [29, { country: "FR", nature: false, year: 1979, lon: -1.51, lat: 48.64, radius: 0.15 }],
  [30, { country: "AU", nature: true, year: 1981, lon: 146.8, lat: -18.3, radius: 6 }],
  [31, { country: "CN", nature: false, year: 1987, lon: 116.01, lat: 40.35, radius: 0.15 }],
  [32, { country: "PE", nature: false, year: 1983, lon: -72.53, lat: -13.18, radius: 0.15 }],
  [33, { country: "US", nature: false, year: 1984, lon: -74.04, lat: 40.69, radius: 0.15 }],
  [34, { country: "IN", nature: false, year: 1983, lon: 78.04, lat: 27.18, radius: 0.15 }],
  [35, { country: "KH", nature: false, year: 1992, lon: 103.87, lat: 13.41, radius: 0.15 }],
  [36, { country: "JO", nature: false, year: 1985, lon: 35.45, lat: 30.32, radius: 0.15 }],
  [37, { country: "TZ", nature: true, year: 1981, lon: 34.57, lat: -2.33, radius: 0.15 }],
  [38, { country: "AR", nature: true, year: 1984, lon: -54.44, lat: -25.70, radius: 0.15 }],
  [39, { country: "EC", nature: true, year: 1978, lon: -90.50, lat: -0.69, radius: 0.15 }],
  [40, { country: "IT", nature: false, year: 1987, lon: 12.34, lat: 45.44, radius: 0.15 }],
]);

function check(label, run) {
  try {
    run();
  } catch (error) {
    failures.push(label + " — " + (error.code === "ENOENT" ?
      "Missing " + path.relative(__dirname, error.path) : error.message));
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
  // The world register includes tall towers and very wide panoramas.
  const largeEnough = file.startsWith("photos/world/") ?
    Math.min(width,height)>=100 && Math.max(width,height)>=300 : width>=300 && height>=180;
  assert.ok(largeEnough && b.length > 2000, "Image too small: "+file);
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
function checkMedia(file, title, credit = "VOICEVOX Nemo") {
  const bytes = uniqueFile(file);
  assert.equal(bytes.toString("ascii", 4, 8), "ftyp");
  assert.ok(one(bytes, "mdat").length > 10000, "Missing media payload");
  const movie = one(bytes, "moov");
  const duration = seconds(one(movie, "mvhd"));
  assert.ok(movie.includes(Buffer.from(credit)), "Missing narration credit: " + credit);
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
  return duration;
}

global.window = {};
require("./scripts/places.js");
require("./scripts/films.js");
const sites = window.PLACES;
const films = window.FILMS;
const ids = Array.from({ length: 130 }, (_, i) => i + 1);
const worldIds = ids.slice(japanIds.length);
const guide = json("movies/src/guide.json");
const scenes = new Map();
// Use the renderer's pack list directly so new films require no test changes.
function packNames(file, pattern) {
  const match = text(file).match(pattern);
  assert.ok(match, "Missing scene packs in " + file);
  return [...match[1].matchAll(/['"]([\w-]+)['"]/g)].map((m) => m[1]);
}
const packs = ["scenes", ...packNames("movies/src/film.cjs", /const\s+packs\s*=\s*\[([^\]]+)\]/)];
check("Scene packs", () => {
  const audioPacks = packNames("movies/src/sound.py", /for\s+pack\s+in\s*\[([^\]]+)\]/);
  assert.deepEqual(audioPacks.sort(), [...packs].sort(), "Audio and video source packs differ");
  assert.equal(new Set(packs).size, packs.length, "Duplicate scene pack");
  for (const pack of ["voyage", "horizon"]) assert.ok(packs.includes(pack), "Missing pack " + pack);
});
for (const [pack, offset] of [["voyage", 70], ["horizon", 100]]) check(pack + " scripts and drawing functions", () => {
  const keys = ids.slice(offset, offset + 30).map((id) => "site" + id).sort();
  const scripts = json("movies/src/" + pack + ".json");
  const drawings = require("./movies/src/" + pack + ".cjs")({});
  assert.deepEqual(Object.keys(scripts).sort(), keys);
  assert.deepEqual(Object.keys(drawings).sort(), keys);
  for (const key of keys) assert.equal(typeof drawings[key], "function", key);
});
for (const name of packs) {
  check("Script " + name, () => {
    const src = "movies/src/" + name;
    const entries = Object.entries(json(src + ".json"));
    assert.ok(entries.length, "Empty script");
    if (name !== "scenes") assert.ok(text(src + ".cjs").trim(), "Empty drawing module");
    for (const [key, film] of entries) {
      assert.ok(!scenes.has(key), "Duplicate script " + key);
      scenes.set(key, film);
    }
  });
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
    const file = m[1].split("?")[0];
    check("HTML asset " + file, () => {
      const stat = fs.statSync(path.join(__dirname, file));
      assert.ok(stat.isFile() && stat.size > 0, "Empty file or directory");
    });
  }
  const scripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1].split("?")[0]);
  for (const script of ["scripts/places.js", "scripts/films.js", "scripts/world.js",
    "scripts/study-data.js", "scripts/study.js", "scripts/measures.js", "scripts/trails.js",
    "scripts/heritage-data.js", "scripts/stories.js", "scripts/heritage.js",
    "scripts/questions.js", "scripts/adventure.js", "scripts/offline.js", "scripts/learning.js", "scripts/voyage.js"]) {
    assert.ok(scripts.includes(script) && scripts.indexOf(script) < scripts.indexOf("scripts/app.js"),
      script + " must load before app.js");
  }
  for (const name of ["places", "study-data", "heritage-data", "stories"]) {
    assert.ok(scripts.indexOf("scripts/" + name + ".js") < scripts.indexOf("scripts/heritage.js"),
      name + " must load before heritage.js");
  }
  assert.match(app, /window\.FILMS/);
});
check("Edition 15 assets", () => {
  const refs = [...html.matchAll(/(?:href|src)="([^"#]+)"/g)].map((m) => m[1]);
  const versioned = ["styles/main.css", "styles/study.css",
    "scripts/films.js", "scripts/sound.js", "scripts/measures.js"];
  for (const file of versioned) {
    assert.ok(refs.includes(file + "?v=10.1"), "Missing or stale " + file);
  }
  const updated = ["scripts/map.js",
    "fonts/Mincho.woff2", "styles/folio.css", "styles/reader.css", "styles/exhibit.css",
    "scripts/questions.js", "styles/adventure.css", "styles/learning.css", "styles/panorama.css", "styles/offline.css"];
  for (const file of updated) {
    assert.ok(refs.includes(file + "?v=12"), "Missing or stale " + file);
  }
  for (const file of ["scripts/places.js", "scripts/study-data.js", "scripts/heritage-data.js",
    "scripts/world.js", "styles/world.css", "styles/planet.css"]) {
    assert.ok(refs.includes(file + "?v=13"),"Missing or stale "+file);
  }
  for (const file of ["scripts/study.js", "scripts/stories.js", "scripts/adventure.js", "scripts/learning.js",
    "styles/heritage.css"]) {
    assert.ok(refs.includes(file + "?v=14"), "Missing or stale " + file);
  }
  for (const file of ["scripts/trails.js", "styles/trails.css", "scripts/heritage.js", "scripts/app.js",
    "scripts/voyage.js", "scripts/offline.js"]) {
    assert.ok(refs.includes(file + "?v=15"), "Missing or stale " + file);
  }
  for (const name of ["narration", "world-captions"]) {
    assert.ok(app.includes("scripts/" + name + ".js?v=14"), "Stale caption loader: " + name);
  }
  assert.ok(text("styles/folio.css").includes("../fonts/Mincho.woff2?v=12"));
  assert.equal(read("fonts/Mincho.woff2").toString("ascii",0,4), "wOF2");
  const offline = text("scripts/offline.js");
  for (const key of ["voyage-venice","voyage-portrait","voyage-giza","voyage-andes",
    "plate-giza","exhibit-himeji","solstice","planet-day","planet-night"]) {
    const file = "images/" + key + ".webp";
    assert.equal(read(file).toString("ascii",8,12), "WEBP");
    assert.ok(offline.includes(file), file+" missing from offline package");
  }
  assert.ok(offline.includes("images/pochi.svg"));
  const chapters = [...text("scripts/voyage.js").matchAll(/\{id:(\d+), image:"(\w+)"/g)];
  assert.deepEqual(chapters.map(([,id,key])=>[sites.find(s=>s.id===Number(id))?.name,key]),
    [["ベネチア","venice"],["ギザのピラミッド","giza"],["マチュ・ピチュ","andes"]]);
  for (const script of ["vendor/three.min", "model-kit", "models-first", "models-world",
      "stage", "planet", "expedition", "panorama", "qrcode", "narration", "world-captions"]) {
    if (!contentOnly || script !== "world-captions") assert.ok(text("scripts/"+script+".js").length);
    assert.ok(offline.includes('"'+script+'"'), script+" missing from offline package");
  }
  for (const [,key] of text("scripts/panorama.js").matchAll(/key:"([a-z0-9_]+)"/g)) {
    assert.equal(read("panoramas/"+key+".webp").toString("ascii",8,12), "WEBP");
    assert.ok(text("panoramas/LICENSE.txt").includes(key+".webp"));
  }
  const css = text("styles/main.css");
  for (const font of ["Maru", "Pop"]) {
    assert.ok(css.includes("../fonts/" + font + ".woff2?v=10.1"), "Stale font " + font);
    assert.equal(read("fonts/" + font + ".woff2").toString("ascii", 0, 4), "wOF2");
  }
});
check("Narration lines match the recorded scripts", () => {
  require("./scripts/narration.js");
  for (const id of ids) {
    const lines = window.Narration[id];
    assert.deepEqual(lines.map(line => line[1]), guide[id], "Guide text mismatch for " + id);
    assert.equal(lines[0][0], 0);
    assert.ok(lines.every(([t], i) => Number.isFinite(t) && (!i || lines[i-1][0] < t)));
  }
});
check("Catalogue", () => {
  assert.deepEqual(sites.map((s) => s.id), ids);
  assert.deepEqual(sites.slice(70,100).map((s) => s.country), voyageCountries);
  assert.deepEqual(sites.slice(100).map((s) => s.country), horizonCountries);
  assert.deepEqual(sites.slice(100).filter((s) => s.nature).map((s) => s.id), horizonNatural);
  assert.deepEqual(sites.filter((s) => s.mixed).map((s) => s.id), [32, 49, 50, 60, 100]);
  const domestic = sites.filter((s) => !Object.hasOwn(s, "country"));
  assert.deepEqual(domestic.map((s) => s.id), japanIds, "Japan catalogue and map IDs differ");
  assert.deepEqual(domestic.filter((s) => s.nature).map((s) => s.id), [3, 4, 13, 15, 24]);
  assert.equal(new Set(sites.map((s) => s.youtube.url)).size, ids.length);
  assert.equal(new Set(sites.map((s) => s.official)).size, ids.length);
  assert.deepEqual(ascending(Object.keys(guide).map(Number)), ids);
});
check("Film registry", () => {
  const order = films.map((f) => f.id);
  assert.deepEqual(ascending(order), ids);
  assert.deepEqual(order.slice(0, 30), ids.slice(100), "The newest 30 sites must appear first");
  assert.deepEqual(ascending(order.slice(0, worldIds.length)), worldIds, "International sites must come first");
  assert.deepEqual(order.slice(worldIds.length), japanOrder, "Japan display order changed");
  assert.match(app, /const\s+places\s*=\s*films\.map\(\s*\(\s*\{\s*id\s*\}\s*\)\s*=>\s*byId\(id\)\s*,?\s*\)/,
    "The 3D lessons must follow the film registry");
  assert.equal(new Set(films.map((f) => f.file)).size, ids.length);
  assert.deepEqual([...scenes.keys()].sort(), films.map((f) => f.file).sort());
});
check("Japan map", () => {
  const points = dataArray(map, "landmarks");
  const regions = dataArray(map, "areas").slice(1);
  assert.equal(points.length, japanIds.length + 1);
  assert.deepEqual(ascending(regions.flatMap((area) => area[5].map(([id]) => id))), japanIds);
  for (const id of japanIds) {
    const [lon, lat, name] = points[id];
    assert.ok(nonempty(name) && [lon, lat].every(Number.isFinite) &&
      lon >= 122 && lon <= 154 && lat >= 20 && lat <= 46, "Pin " + id);
  }
});
check("World regions and label positions", () => {
  // Region records are a literal array with two-letter country keys.
  const source = text("scripts/world.js").replace(/\b([A-Z]{2}):\s*\[/g, '"$1":[')
    .replace(/,\s*}/g, "}");
  const regions = dataArray(source, "areas");
  const overview = dataArray(source, "overview");
  require("./scripts/world.js");
  assert.deepEqual(window.tripRegions, regions.slice(1).map(([name, color, , labels]) =>
    ({ name, color, codes: Object.keys(labels) })), "Country missions and map must use the same regions");
  assert.deepEqual(window.tripRegions.map((region) => region.codes.length), [33, 31, 18, 18, 4]);
  assert.equal(regions.length, overview.length);
  for (const [region, start, end] of [[0,0,10], [1,10,20], [2,20,26], [3,26,30]]) {
    for (const code of horizonCountries.slice(start,end))
      assert.ok(window.tripRegions[region].codes.includes(code), "New country in wrong region: " + code);
  }
  const countries = sites.filter(s => s.country);
  const codes = regions.flatMap(([, , , labels]) => Object.keys(labels));
  assert.deepEqual(codes.sort(), ["JP", ...countries.map(s => s.country)].sort());
  assert.ok(regions[1][3].JP, "Japan must be on the Asia map");
  for (const [i, [, , [west,north,width,height], labels]] of regions.entries()) {
    const pins = i ? Object.entries(labels) : overview.slice(1).map((pin, k) => [regions[k+1][0], pin]);
    for (const [index, [code, [x,y]]] of pins.entries()) {
      assert.ok(x > 0 && x < 100 && y > 0 && y < 100, "Label outside region " + i);
      for (const [other, [u,v]] of pins.slice(index+1)) {
        const dx = Math.abs(x-u), dy = Math.abs(y-v);
        assert.ok(dx >= (i ? 12 : 32) || dy >= (i ? 18 : 23), "Crowded map " + i + " " + code + "/" + other);
      }
    }
    for (const {country, pin:[lon,lat]} of countries) {
      if (i && !labels[country]) continue;
      assert.ok(lon >= west && lon <= west+width && lat <= north && lat >= north-height, country);
    }
  }
});
for (const id of worldIds) {
  check("World pin " + id, () => {
    const site = sites.find((s) => s.id === id);
    assert.match(site.country, /^[A-Z]{2}$/, "Expected a two-letter country code");
    assert.notEqual(site.country, "JP");
    assert.ok(Array.isArray(site.pin) && site.pin.length === 2 && site.pin.every(Number.isFinite),
      "Expected numeric [longitude, latitude]");
    const [lon, lat] = site.pin;
    assert.ok(Math.abs(lon) <= 180 && Math.abs(lat) <= 90, "Coordinate out of range");
    if (id === 32) assert.equal(site.mixed, true, "Machu Picchu is mixed heritage");
    const expected = worldExamples.get(id);
    if (!expected) return;
    for (const field of ["country", "year", "nature"]) assert.equal(site[field], expected[field], field);
    assert.ok(Math.abs(lon - expected.lon) <= expected.radius && Math.abs(lat - expected.lat) <= expected.radius,
      "Pin outside expected region");
  });
}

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
    assert.ok(Number.isInteger(s.year) && s.year >= (s.country ? 1978 : 1993) &&
      s.year <= new Date().getFullYear(), "Invalid inscription year");
    assert.equal(new URL(s.source).protocol, "https:");
    assert.match(s.youtube.url, /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/);
    assert.ok(nonempty(s.youtube.title) && nonempty(s.youtube.channel));
    assert.equal(s.image, "images/" + id + ".webp");
    assert.ok(Array.isArray(s.options) && s.options.length === 3 && s.options.every(nonempty));
    assert.equal(new Set(s.options.map((v) => v.trim())).size, 3, "Repeated quiz option");
    assert.ok(Number.isInteger(s.correct) && s.correct >= 0 && s.correct < 3, "Invalid quiz answer");
    assert.ok(Array.isArray(guide[id]) && guide[id].length > 1 && guide[id].every(nonempty), "Missing guide text");
  });
  if (!contentOnly) {
    check("images/" + id + ".webp", () => checkImage("images/" + id + ".webp"));
    check("voices/" + id + ".m4a", () => checkMedia("voices/" + id + ".m4a"));
    check(base + ".webp", () => checkImage(base + ".webp", true));
    check(base + ".mp4", () => checkMedia(base + ".mp4", film.title));
  }
  check(contentOnly ? "Captions " + key : base + ".srt", () => {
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
    if (!contentOnly) assert.equal(text(base + ".srt").trim(), expected, "Subtitle text or timing differs from script");
  });
}

// Check the learner-facing HTML as well as the source records.
require("./scripts/study-data.js");
require("./scripts/study.js");
const credits = text("photos.html");
const studies = window.STUDY;
require("./scripts/measures.js");
check("Six site measurements and separate heritage types", () => {
  const totals = { culture:0, nature:0, mixed:0 };
  for (const s of sites) {
    totals[s.mixed ? "mixed" : s.nature ? "nature" : "culture"]++;
    assert.ok(Number.isInteger(s.year), "Missing registration year " + s.id);
  }
  assert.deepEqual(totals, {culture:93,nature:32,mixed:5});
  for (const [key,count] of Object.entries({height:35,altitude:11,length:45,width:23})) {
    const entries = Object.entries(window.MEASURES[key]);
    assert.equal(entries.length,count,key);
    for (const [id,[index,metres]] of entries) {
      const [label,display] = studies[id].stats[index];
      const value = display.replaceAll(",", "").match(/([\d.]+) (km|cm|m)$/);
      const at = key + " " + id + " " + label;
      assert.ok(value && metres > 0 && Number.isFinite(metres),at);
      assert.doesNotMatch(display, /[〜～]|以上|以下|こえる|より|ちょっと/,at);
      const n = Number(value[1]);
      assert.equal(metres,value[2]==="km" ? n*1000 : value[2]==="cm" ? n/100 : n,at);
    }
  }
  assert.equal(window.MEASURES.altitude[17][1],3776);
  assert.equal(window.MEASURES.height[17][1],20);
  assert.equal(window.MEASURES.length[31][1],21196180);
});
const photos = Object.values(studies).flatMap((d) => d.photos);
let htmlOut = "";
const makeBook = () => window.makeStudyBook({
  all: sites, escaped: String, title: (s) => s.name,
  out: (url, label) => label + url, icon: () => "", button: () => "",
  show: (kind, html) => { htmlOut = html; }, panel: { addEventListener() {} },
});
const studyBook = makeBook();
check("study registry", () => {
  assert.deepEqual(Object.keys(studies).map(Number), ids);
  assert.equal(new Set(sites.filter((s) => s.country).map((s) => s.country)).size, worldIds.length);
  assert.equal(Object.values(studies).flatMap((s) => s.stats).length, 392);
  assert.equal(Object.values(studies).filter((s) => s.area).length, 123);
  assert.deepEqual(Object.values(studies).filter((s) => !s.area).map((s) => s.id), noArea);
  assert.equal(photos.length, 246);
  assert.equal(photos.length, fs.readdirSync(path.join(__dirname, "photos"),{withFileTypes:true}).filter(f=>f.isFile()).length);
  assert.equal(photos.length, (credits.match(/<article id=/g) || []).length);
});
for (const site of sites) check("study " + site.id, () => {
  const d = studies[site.id];
  assert.equal(d.id, site.id);
  assert.ok(d.stats.length >= 3 && d.lessons.length >= 2);
  assert.ok(new Set(d.stats.map(([, value]) => value)).size >= 3, "Need three distinct values for the number quiz");
  if (site.id >= 101) {
    assert.ok(d.sources.length >= 2 && d.sources.some(([,url]) => url === site.source), "Study references");
    assert.equal(d.photos.length, 2, "Two photographs per newly added site");
  }
  assert.ok([d.compare, d.tryIt, ...d.stats.flat(), ...d.lessons.flat()].every(nonempty));
  assert.ok(d.sources.length && d.sources.every(([name,url]) => name && url.startsWith("https://")));
  if (noArea.includes(site.id)) assert.ok(!d.area);
  else {
    assert.ok(Number.isFinite(d.area.ha) && d.area.ha > 0 && d.area.label);
    assert.match(d.area.url, /^https:\/\/whc\.unesco\.org\/en\/list\/\d+\/?$/);
  }
  assert.equal(d.photos[0].file, "photos/" + site.id + ".webp");
  if (site.id >= 71) assert.equal(d.photos[1].file, "photos/" + site.id + "b.webp");
  d.photos.forEach((p, i) => {
    checkImage(p.file);
    assert.ok([p.artist, p.name, p.license, p.terms, p.caption].every(nonempty));
    assert.ok(p.url.startsWith("https://commons.wikimedia.org/"));
    assert.ok(credits.includes('id="p' + site.id + '-' + i + '"'));
    assert.ok(credits.includes('src="' + p.file + '"'));
    assert.ok(credits.includes(p.url.replaceAll("&", "&amp;").replaceAll("'", "&#x27;")));
  });
  studyBook.study(site, () => {});
  assert.ok(htmlOut.includes(d.photos[0].file));
  assert.ok(!/undefined|NaN|\([ぁ-ゖァ-ヶー]+\)/u.test(htmlOut), "Incomplete text or ruby");
  assert.equal((htmlOut.match(/<dd>/g) || []).length, d.stats.length);
  assert.equal((htmlOut.match(/<option /g) || []).length, d.area ? Object.values(studies).filter((d) => d.area).length - 1 : 0);
});
if (!failures.length) console.log("OK:", ids.length, "study pages,", photos.length, "credited photos, 392 stats, 123 area records and sources.");


require("./scripts/heritage-data.js");
require("./scripts/stories.js");
require("./scripts/heritage.js");
if (!contentOnly) require("./scripts/world-captions.js");
const {entries,byUid,byLesson,countries,regions,search,cleanRecord} = window.Heritage;
const worldCredits = text("world-photos.html");
check("World Heritage List, December 2026", () => {
  assert.equal(entries.length,1273);
  assert.equal(byUid.size,entries.length);
  assert.deepEqual(ascending(byLesson.keys()),ids);
  assert.equal(new Set(entries.map(s=>s.name)).size,entries.length);
  assert.equal(new Set(entries.filter(s=>!s.id).map(s=>s.note)).size,1143);
  assert.equal(new Set(entries.flatMap(s=>s.codes).filter(c=>c!=="XX")).size,173);
  assert.equal(entries.filter(s=>s.codes.length>1).length,51);
  assert.equal(entries.filter(s=>s.codes.includes("JP")).length,27);
  assert.equal(entries.filter(s=>s.year===2026).length,25);
  assert.equal(entries.filter(s=>s.area).length,1172);
  assert.deepEqual(["culture","nature","mixed"].map(t=>entries.filter(s=>s.type===t).length),[991,240,42]);
  assert.equal(fs.readdirSync(path.join(__dirname,"photos/world")).length,1143);
  assert.equal((worldCredits.match(/<article id=/g)||[]).length,1143);
  for (const [uid,term] of [[600,"ぱり"],[320,"サグラダ・ファミリア"],[1418,"ふじさん"],[1,"Galapagos"],[1321,"フランス"],[2,"Ｑｕｉｔｏ"]])
    assert.ok(search(byUid.get(uid),term),term);
  assert.deepEqual(cleanRecord({stamps:[1,28,28,99999,"hello"]}),{hearts:[],seen:[],stamps:[28]});
});
check("Country rankings across all 173 countries", () => {
  // Count a shared site once for each participating country, even when that
  // country is not the first code. XX is not a country.
  const codes = [...new Set(entries.flatMap(s => s.codes))].filter(code => code !== "XX");
  const counts = new Map(codes.map(code => {
    const sites = entries.filter(s => s.codes.includes(code));
    const count = type => sites.filter(s => s.type === type).length;
    return [code, {all:sites.length, culture:count("culture"), nature:count("nature"), mixed:count("mixed")}];
  }));
  assert.equal(counts.size, 173);
  assert.deepEqual(counts.get("JP"), {all:27, culture:22, nature:5, mixed:0});
  const {countryRanks} = window.Heritage;
  assert.deepEqual(countryRanks(), countryRanks("all", false));
  for (const [type, size, leaders, top, japanRank] of [
    ["all", 173, ["IT"], 62, 11],
    ["culture", 153, ["IT"], 56, 10],
    ["nature", 111, ["CN"], 15, 11],
    ["mixed", 32, ["AU", "CN"], 4, undefined],
  ]) {
    const eligible = codes.filter(code => counts.get(code)[type] > 0);
    const values = eligible.map(code => counts.get(code)[type]);
    for (const reverse of [false, true]) {
      const label = type + (reverse ? " ascending" : " descending");
      const rows = countryRanks(type, reverse);
      assert.equal(rows.length, size, label);
      assert.deepEqual(rows.map(r => r.code).sort(), eligible.slice().sort(), label);
      const ordered = ascending(values);
      if (!reverse) ordered.reverse();
      assert.deepEqual(rows.map(r => r.value), ordered, label);
      for (const {code, rank, value, all, culture, nature, mixed} of rows) {
        const at = label + " " + code;
        const expected = counts.get(code);
        assert.deepEqual({all, culture, nature, mixed}, expected, at);
        assert.equal(value, expected[type], at);
        // Competition ranks are the first position of each value (1, 1, 3).
        assert.equal(rank, ordered.indexOf(value) + 1, at);
      }
      if (!reverse) {
        assert.equal(rows[0].value, top, label);
        assert.deepEqual(rows.filter(r => r.rank === 1).map(r => r.code).sort(), leaders, label);
        assert.equal(rows.find(r => r.code === "JP")?.rank, japanRank, label + " JP");
      }
    }
  }
});
for (const s of entries) check("UNESCO "+s.uid,()=>{
  assert.ok(Number.isInteger(s.uid) && s.uid>0 && nonempty(s.name) && nonempty(s.en));
  assert.ok(Number.isInteger(s.year) && s.year>=1978 && s.year<=2026);
  assert.ok(s.codes.length && s.codes.every(c=>countries[c] && regions[c]));
  assert.ok(s.criteria.length && s.criteria.every(n=>Number.isInteger(n) && n>=1 && n<=10));
  assert.ok(s.pin.length===2 && s.pin.every(Number.isFinite) && Math.abs(s.pin[0])<=180 && Math.abs(s.pin[1])<=90);
  if (s.area!==undefined) assert.ok(Number.isFinite(s.area) && s.area>0);
  if (s.id) {
    const lesson = sites.find(item=>item.id===s.id);
    assert.equal(s.year,lesson.year);
    assert.equal(s.type,lesson.mixed?"mixed":lesson.nature?"nature":"culture");
    assert.equal(s.country,lesson.country||"JP");
    if (lesson.country) assert.ok(lesson.source.includes("/list/"+s.uid+"/"));
    assert.equal(s.image,studies[s.id].photos[0].file);
  } else {
    assert.ok(nonempty(s.note) && s.note.endsWith("。"));
    assert.equal(s.image,"photos/world/"+s.uid+".webp");
    assert.ok(worldCredits.includes(`<article id="p${s.uid}"><img src="${s.image}"`));
    if (!contentOnly) checkImage(s.image);
  }
});
if (!failures.length) console.log("OK: 1,273 UNESCO properties, 1,143 new descriptions and photo credits, 1,172 reported areas, 173 country rankings by type and order.");

const newUids = ascending(entries.filter(s => !s.id).map(s => s.uid));
check("Atlas lesson registry", () => {
  assert.deepEqual(ascending(Object.keys(window.WorldStories).map(Number)), newUids);
  assert.equal(new Set(newUids.map(uid => window.WorldStories[uid][1])).size, 1143);
  if (!contentOnly) {
    assert.deepEqual(ascending(Object.keys(window.WorldCaptions).map(Number)), newUids);
    const voices = fs.readdirSync(path.join(__dirname, "voices/world")).sort();
    assert.deepEqual(voices, newUids.map(uid => uid + ".m4a").sort());
  }
});
for (const uid of newUids) {
  check("Atlas story " + uid, () => {
    const s = window.Heritage.reading(uid);
    assert.equal(s.uid, uid);
    assert.equal(s.id, -uid);
    assert.ok([s.lead, s.story, s.hint, s.question, s.why, s.whyQuestion, s.whyAnswer].every(nonempty),
      "Missing reading, hint, quiz or follow-up");
    assert.match(s.hint, /？$/);
    assert.match(s.whyQuestion, /？$/);
    assert.match(s.whyAnswer, /[。！]$/);
    assert.doesNotMatch(s.story, /[\[\]]/u, "Unresolved quiz options");
    assert.equal(s.options.length, 3);
    assert.ok(s.options.every(nonempty));
    assert.equal(new Set(s.options.map(option => option.trim())).size, 3, "Duplicate options");
    assert.ok(Number.isInteger(s.correct) && s.correct >= 0 && s.correct < s.options.length);
    assert.equal(s.question.split("【 ？ 】").length, 2, "Expected one quiz gap");
    const filled = s.question.replace("【 ？ 】", s.options[s.correct]);
    assert.ok(s.story.includes(filled) && filled.endsWith(s.why), "Answer differs from story");
    const data = window.Heritage.studyData(s);
    assert.deepEqual(data.lessons[0], [s.whyQuestion, s.whyAnswer]);
    assert.equal(data.tryIt, s.hint);
    assert.equal(data.photos[0].file, byUid.get(uid).image);
  });
  if (!contentOnly) check("Atlas reading " + uid, () => {
    const s = window.Heritage.reading(uid);
    const lines = window.WorldCaptions[uid];
    const duration = checkMedia("voices/world/" + uid + ".m4a", null,
      "HTS Voice Mei - MMDAgent Project Team (CC BY 3.0)");
    // Match the complete sentence clips synthesized by movies/src/read_world.py.
    assert.deepEqual(lines.map(line => line[1]), [s.lead, ...s.story.match(/[^。！？]+[。！？]?/gu)]);
    assert.equal(lines[0][0], 0);
    assert.ok(lines.every(([t], i) =>
      Number.isFinite(t) && t < duration && (!i || t > lines[i - 1][0])), "Invalid caption time");
  });
}
// Rebuild with Heritage loaded. Negative UNESCO keys share the book with the
// original 130 positive lesson IDs, including the unrelated Giza lesson 28.
check("Combined study book", () => {
  const book = makeBook();
  for (const id of [-28, -600, 28]) {
    const s = id < 0 ? window.Heritage.reading(-id) : sites.find(site => site.id === id);
    book.study(s, () => {});
    assert.ok(!/undefined|NaN/.test(htmlOut), "Incomplete page for " + id);
    assert.equal((htmlOut.match(/<option /g) || []).length, entries.filter(s => s.area).length - 1);
    assert.equal(htmlOut.includes('class="plate-section"'), id === 28);
    if (id < 0) {
      for (const value of ["UNESCO " + s.uid, s.image, "world-photos.html#p" + s.uid, s.source,
        book.read(s.hint,s), book.read(s.whyQuestion,s), book.read(s.whyAnswer,s)]) {
        assert.ok(htmlOut.includes(value), "Missing " + value + " on page " + id);
      }
      assert.ok(htmlOut.includes('<option value="28"'));
    } else {
      assert.ok(htmlOut.includes('<option value="-28"'));
    }
  }
});
if (!failures.length) console.log("OK: 1,143 atlas stories, quizzes, observation hints, follow-ups and integrated study book.");
if (!failures.length && !contentOnly) console.log("OK: 1,143 atlas audio guides and timed sentence captions.");
if (failures.length) {
  console.error("Failed checks (" + failures.length + ")\n" + failures.join("\n"));
  process.exitCode = 1;
} else if (contentOnly) {
  console.log("OK: 27 Japanese and 103 international sites, maps, quizzes, YouTube references, guide and film scripts.");
  console.log("Skipped generated media and subtitle files (--content-only). Run node check.cjs for the full check.");
} else {
  console.log(`OK: ${ids.length} sites (${japanIds.length} Japan, ${worldIds.length} international), map pins, illustrations, quizzes, YouTube references and audio guides.`);
  console.log(`OK: ${films.length} film registrations, 30-second videos, posters and ${films.length * 6} timed captions.`);
}
