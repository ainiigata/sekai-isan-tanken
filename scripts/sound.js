/* 「ちいさな旅じたく」 この図鑑のためのオリジナル曲。音源もブラウザ内で合成。 */
(() => {
  "use strict";
  if (window.TankenSound) return;

  // 1文字は8分音符。1 がド、8 が高いド、a が高いミ、- は伸ばす、. は休み。
  const songs = {
    D: [
      "1-35-658", "5--32-..", "36-8a-85", "6--.5-3-",
      "2-45-642", "3--56-8-", "a-865-32", "1---....",
    ],
    A: [
      "3-565--3",
      "2-5--.23",
      "6-8-a98-",
      "6--54-..",
      "234-6-4-",
      "3-5--.35",
      "6-467-9-",
      "8---....",
    ],
    B: [
      "..5-3-1-",
      "2--35---",
      "..6-8-3-",
      "4--36---",
      "4-2-..46",
      "5---3---",
      "4-6-5-2-",
      "3-1---..",
    ],
    C: [
      ".358--53",
      "2--.5-57",
      "8-6-3-56",
      "8--.6-..",
      "2-446--4",
      "35-73-..",
      "4-685-79",
      "8--53-..",
    ],
  };
  // 速さ、主音のMIDI番号、旋律、楽器、はずみ、リズムの強さ
  const scenes = {
    world: [108, 65, "DBDA", "pluck", 0.1, 0.55],
    home: [106, 62, "ABCA", "wood", 0.14, 0.85],
    map: [98, 60, "BACA", "flute", 0.08, 0.55],
    quiz: [116, 64, "CABA", "pluck", 0.16, 1.0],
    book: [86, 60, "BABC", "bell", 0.03, 0.18],
    theater: [92, 58, "BACB", "wood", 0.1, 0.4],
    forest: [80, 57, "BBAB", "flute", 0.02, 0.0],
  };
  const chords = [
    [1, 3, 5],
    [5, 7, 9],
    [6, 8, 10],
    [4, 6, 8],
    [2, 4, 6],
    [3, 5, 7],
    [4, 6, 8],
    [1, 3, 5],
  ];
  const scale = [0, 2, 4, 5, 7, 9, 11, 12, 14, 16];
  const hz = (note) => 440 * Math.pow(2, (note - 69) / 12);
  let ctx, master, fx, noise, waves, band;
  let on = false,
    ducked = false,
    hidden = document.hidden,
    place = "home",
    step = 0;

  function gain(to, volume) {
    const g = ctx.createGain();
    g.gain.value = volume;
    g.connect(to);
    return g;
  }

  function fade(node, target, duration) {
    const t = ctx.currentTime,
      v = node.gain;
    if (v.cancelAndHoldAtTime) v.cancelAndHoldAtTime(t);
    else {
      const now = v.value;
      v.cancelScheduledValues(t);
      v.setValueAtTime(now, t);
    }
    v.linearRampToValueAtTime(target, t + duration);
  }

  function init() {
    const Audio = window.AudioContext || window.webkitAudioContext;
    ctx = new Audio();
    master = gain(ctx.destination, 0);
    fx = gain(master, 0.62);
    waves = {};
    for (const [name, harmonics] of Object.entries({
      wood: [0, 1, 0.12, 0.04, 0.17, 0.025],
      bell: [0, 1, 0.33, 0, 0.09, 0, 0.03],
      pluck: [0, 1, 0.4, 0.24, 0.09, 0.03],
      flute: [0, 1, 0.035, 0.12, 0.012, 0.016],
      bass: [0, 1, 0.35, 0.08],
    })) {
      waves[name] = ctx.createPeriodicWave(
        new Float32Array(harmonics.length),
        new Float32Array(harmonics),
      );
    }
    noise = ctx.createBuffer(
      1,
      Math.ceil(ctx.sampleRate * 0.4),
      ctx.sampleRate,
    );
    const samples = noise.getChannelData(0);
    for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
  }

  function note(out, time, pitch, duration, volume, voice, slide = 0) {
    const osc = ctx.createOscillator(),
      env = gain(out, 0);
    if (waves[voice]) osc.setPeriodicWave(waves[voice]);
    osc.frequency.setValueAtTime(hz(pitch), time);
    if (slide)
      osc.frequency.exponentialRampToValueAtTime(
        hz(pitch + slide),
        time + duration * 0.65,
      );
    const wind = voice === "flute";
    const attack = wind ? 0.037 : voice === "bass" ? 0.014 : 0.006;
    const end = time + duration;
    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(volume, time + attack);
    if (wind) {
      env.gain.linearRampToValueAtTime(volume * 0.7, time + duration * 0.74);
      osc.detune.setValueAtTime(-10, time);
      osc.detune.linearRampToValueAtTime(2, time + 0.075);
    }
    env.gain.exponentialRampToValueAtTime(0.0001, end);
    osc.connect(env);
    osc.start(time);
    osc.stop(end + 0.01);
  }

  function brush(out, time, cutoff, duration, volume) {
    const src = ctx.createBufferSource(),
      filter = ctx.createBiquadFilter(),
      env = gain(out, 0);
    src.buffer = noise;
    filter.type = "bandpass";
    filter.frequency.value = cutoff;
    filter.Q.value = 0.6;
    env.gain.setValueAtTime(0, time);
    env.gain.linearRampToValueAtTime(volume, time + duration * 0.14);
    env.gain.exponentialRampToValueAtTime(0.0001, time + duration);
    src.connect(filter);
    filter.connect(env);
    src.start(time);
    src.stop(time + duration);
  }

  function beat(out, time, n) {
    const [bpm, key, form, voice, swing, drums] = scenes[place];
    const eighth = 30 / bpm,
      bar = (n >> 3) % 8,
      i = n % 8,
      part = Math.floor(n / 64) % form.length;
    const line = songs[form[part]][bar],
      chord = bar === 6 && i >= 4 ? chords[1] : chords[bar];
    const degree = (d) => key + scale[d - 1];
    const d = parseInt(line[i], 11);
    if (d) {
      let length = 1;
      while (line[i + length] === "-") length++;
      const lead = part === 2 && voice !== "bell" ? "bell" : voice;
      const sustain = lead === "flute" ? 1.05 : 1.65;
      note(
        out,
        time,
        degree(d),
        eighth * length * sustain + 0.08,
        (i % 2 ? 0.097 : 0.118) * (lead === "flute" ? 0.44 : 1),
        lead,
      );
    }
    // 低音の足どりと、裏拍のピチカート。静かな場面では分散和音に。
    if (i === 0 || i === 4) {
      const root = chord[i && bar !== 6 ? 2 : 0];
      note(
        out,
        time,
        degree(root) - (root >= 5 ? 24 : 12),
        eighth * 4.7,
        0.105,
        "bass",
      );
      if (drums > 0.3) note(out, time, 47, 0.14, 0.069 * drums, "sine", -14);
    }
    if (drums > 0.5 && (i === 2 || i === 6)) {
      chord.forEach((tone, j) =>
        note(out, time + 0.013 * j, degree(tone) - 12, 0.44, 0.045, "pluck"),
      );
      brush(out, time, 2900, 0.13, 0.038 * drums);
    } else if (drums <= 0.5 && (i === 1 || i === 3 || i === 5 || i === 7)) {
      note(
        out,
        time,
        degree(chord[[0, 1, 2, 1][(i - 1) / 2]]) - 12,
        0.86,
        0.052,
        "wood",
      );
    }
    if (drums > 0 && i % 2 && bar !== 7)
      brush(out, time, 5300, 0.065, 0.012 * drums);
    return eighth * (i % 2 ? 1 - swing : 1 + swing);
  }

  function stopMusic() {
    if (!band) return;
    const old = band;
    band = null;
    clearInterval(old.timer);
    fade(old.out, 0, 0.16);
    setTimeout(() => old.out.disconnect(), 250);
  }

  function mix() {
    if (!ctx) return;
    const audible = on && !hidden;
    fade(master, audible ? 0.86 : 0, hidden ? 0 : 0.05);
    if (!audible || ducked) return stopMusic();
    if (band) return;
    const out = gain(master, 0);
    fade(out, 0.63, 0.38);
    const echo = ctx.createDelay();
    echo.delayTime.value = 45 / scenes[place][0];
    const dry = gain(out, 1);
    dry.connect(echo);
    echo.connect(gain(out, 0.14));
    let next = ctx.currentTime + 0.04;
    const schedule = () => {
      if (next < ctx.currentTime - 0.05) next = ctx.currentTime + 0.02;
      while (next < ctx.currentTime + 0.32) next += beat(dry, next, step++);
    };
    band = { out, timer: setInterval(schedule, 90) };
    schedule();
  }

  // 短い音の合図。各行は開始秒、音高、長さ、終わりまでの音程差。
  const cues = {
    tap: [[0, 77, 0.1, 2]],
    open: [
      [0, 69, 0.16, 3],
      [0.085, 76, 0.24],
    ],
    close: [
      [0, 74, 0.13],
      [0.065, 69, 0.16, -2],
    ],
    heart: [
      [0, 76, 0.22],
      [0.085, 81, 0.35],
      [0.17, 85, 0.42],
    ],
    stamp: [
      [0, 54, 0.15, -13],
      [0.085, 65, 0.16],
      [0.13, 77, 0.27],
    ],
    correct: [
      [0, 69, 0.25],
      [0.09, 73, 0.25],
      [0.18, 76, 0.26],
      [0.31, 81, 0.6],
    ],
    retry: [
      [0, 72, 0.25, -2],
      [0.17, 67, 0.32],
    ],
    finish: [
      [0, 62, 0.34],
      [0.1, 66, 0.33],
      [0.2, 69, 0.38],
      [0.32, 74, 0.38],
      [0.55, 71, 0.29],
      [0.7, 74, 0.72],
      [0.73, 78, 0.74],
      [0.76, 81, 0.78],
    ],
    travel: [
      [0, 62, 0.24, 5],
      [0.13, 71, 0.2],
      [0.2, 74, 0.35],
    ],
    page: [],
  };
  function play(name) {
    if (!on || hidden || !ctx || !Array.isArray(cues[name])) return;
    const t = ctx.currentTime + 0.008;
    for (const [offset, pitch, duration, slide] of cues[name]) {
      note(
        fx,
        t + offset,
        pitch,
        duration,
        name === "tap" ? 0.1 : 0.15,
        "wood",
        slide,
      );
    }
    if (name === "page") {
      brush(fx, t, 1200, 0.23, 0.11);
      brush(fx, t + 0.07, 2850, 0.18, 0.07);
    }
    if (name === "stamp") brush(fx, t, 640, 0.16, 0.22);
  }

  async function toggle() {
    on = !on;
    try {
      if (!ctx) init();
      if (on && ctx.state !== "running") await ctx.resume();
      mix();
    } catch {
      on = false;
      stopMusic();
    }
    return on;
  }
  function scene(name) {
    if (!Array.isArray(scenes[name]) || place === name) return;
    place = name;
    step = 0;
    stopMusic();
    mix();
  }
  function duck(value) {
    if (ducked === !!value) return;
    ducked = !!value;
    mix();
  }
  function visibility(hide) {
    hidden = hide;
    mix();
    if (on && !hide && ctx && ctx.state !== "running")
      ctx.resume().catch(() => {});
  }
  document.addEventListener("visibilitychange", () =>
    visibility(document.hidden),
  );
  window.addEventListener("pagehide", () => visibility(true));
  window.addEventListener("pageshow", () => visibility(document.hidden));
  window.TankenSound = {
    toggle,
    play,
    scene,
    duck,
    get enabled() {
      return on;
    },
  };
})();
