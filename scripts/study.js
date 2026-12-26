"use strict";
// The book and the research page share one photograph selection.
window.makeStudyBook = ({ all, escaped, title, out, icon, button, show, panel }) => {
  const data = window.STUDY;
  const format = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 8 });
  const number = (x) => format.format(x);
  const clean = (line) => escaped(line).replace(/\([ぁ-ゖァ-ヶー]+\)/gu, "");
  const read = (line) => escaped(line).replace(
    /([一-龥々〇ヶノ]+)\(([ぁ-ゖァ-ヶー]+)\)/gu, "<ruby>$1<rt>$2</rt></ruby>",
  );
  const current = new Map();
  const options = (s, withArt) => {
    const list = data[s.id].photos;
    return withArt ? [...list, {
      art: true, file: s.art, caption: "イラストで えがいた " + s.kana,
    }] : list;
  };
  function gallery(s, mode) {
    const list = options(s, !mode.startsWith("study"));
    const index = Math.min(current.get(s.id) || 0, list.length - 1);
    const p = list[index];
    const caption = read(p.caption);
    const credit = p.art ? "学習用のイラストです" :
      `<a href="photos.html#p${s.id}-${index}" target="_blank" rel="noopener">写真　${escaped(p.artist)} ／ ${escaped(p.license)}</a>`;
    const image = `<img src="${p.file}" alt="${clean(p.caption)}" decoding="async">`;
    const expanded = mode === "zoom" || mode === "studyZoom";
    const zoomButton = expanded ? `<button type="button" data-go="magnify" aria-pressed="false">${icon("ZoomIn", 18)}2ばい</button>` : "";
    const choices = `<div class="photo-switch" role="group" aria-label="えらんで 見くらべる">
      ${zoomButton}${list.length === 1 ? "" : list.map((photo, i) => `<button type="button" data-go="photo" data-id="${s.id}" data-key="${i}" aria-pressed="${index === i}">${icon(photo.art ? "Pencil" : "Camera", 16)}${photo.art ? "イラスト" : "しゃしん" + (data[s.id].photos.length > 1 ? " " + (i + 1) : "")}</button>`).join("")}
      ${expanded ? "" : `<button type="button" class="try3d" data-go="open-model" data-id="${s.id}">${icon("Binoculars",16)}3D</button>`}
    </div>`;
    const view = expanded ? `<div class="photo-full" tabindex="0" aria-label="大きくしたら ゆびで うごかそう">${image}</div>` :
      `<button class="photo-view" data-go="zoom" data-id="${s.id}" aria-label="${p.art ? "イラスト" : "しゃしん"}を 大きくする">
        <span aria-hidden="true" class="photo-haze" style="background-image:url('${p.file}')"></span>
        ${image}<span class="circle">${icon("ZoomIn", 20)}</span></button>`;
    return `<figure class="photo-book" data-mode="${mode}">
      ${view}${choices}
      <figcaption aria-live="polite">${caption}</figcaption>
      <small class="photo-credit">${credit}</small>
    </figure>`;
  }
  function swap(s, b) {
    const figure = b.closest(".photo-book");
    current.set(s.id, Number(b.dataset.key));
    figure.outerHTML = gallery(s, figure.dataset.mode);
    panel.querySelector('.photo-switch [aria-pressed="true"]').focus({ preventScroll: true });
  }
  function magnify(b) {
    const frame = panel.querySelector(".photo-full");
    const enabled = frame.classList.toggle("closer");
    b.setAttribute("aria-pressed", enabled);
    frame.scrollLeft = (frame.scrollWidth - frame.clientWidth) / 2;
    frame.scrollTop = (frame.scrollHeight - frame.clientHeight) / 2;
    b.innerHTML = enabled ? "もとの 大きさ" : icon("ZoomIn", 18) + "2ばい";
    if (enabled) frame.focus({ preventScroll: true });
  }
  function zoom(s, back, studying) {
    show("zoom", `<h2 class="sr" id="panelTitle">${s.kana}</h2>
      ${gallery(s, studying ? "studyZoom" : "zoom")}`, back);
  }
  function facts(s) {
    const d = data[s.id];
    return `<div class="facts">
      <h3>${icon("Search")} <span>${read("数字(すうじ)で 見てみよう")}</span></h3>
      <dl>${d.stats.map(([name, value]) =>
        `<div><dt>${read(name)}</dt><dd>${read(value)}</dd></div>`).join("")}</dl>
      <div class="analogy">${icon("Lightbulb", 25)}<p>${read(d.compare)}</p></div>
    </div>`;
  }
  const sites = all.filter((s) => data[s.id].area);
  function comparison(s, other) {
    const pairs = [s, other].sort((a, b) => data[b.id].area.ha - data[a.id].area.ha);
    const [large, small] = pairs;
    const ratio = data[large.id].area.ha / data[small.id].area.ha;
    const rounded = Number(ratio.toPrecision(3));
    const tiny = ratio > 1600;
    const message = rounded === 1 ? "ほとんど 同じ 広さだよ。" :
      `${escaped(large.kana)}は、${escaped(small.kana)}の ${ratio === rounded ? "" : "およそ "}${number(rounded)}ばいの 広さだよ。`;
    // Square sides scale with the square root of area. Never round a tiny
    // site up to a misleading minimum size.
    return `<div class="area-diagram">${[s, other].map((place) => {
      const ha = data[place.id].area.ha;
      return `<div><div class="square-space" aria-hidden="true"><span style="width:${100 * Math.sqrt(ha / data[large.id].area.ha)}%"></span></div>
        <b>${escaped(place.kana)}</b><span>${number(ha)} ha</span></div>`;
    }).join("")}</div>
      <p>${message}</p><small>同じ 広さの 四角に して くらべたよ。${tiny ? "小さい ほうは、見えない くらい 小さく なるよ。" : ""}</small>`;
  }
  function area(s) {
    const a = data[s.id].area;
    if (!a && s.id !== 34) return "";
    const hectares = a?.ha ?? 17;
    const label = a ? "世界遺産(せかいいさん)に とうろくされた 広さ" : "タージ・マハルの 庭園(ていえん)の 広さ";
    const size = hectares >= 100 ? number(hectares / 100) + " km²" : number(hectares * 10000) + " m²";
    const convert = `<div class="area-readout"><strong>${!a ? "およそ " : ""}${number(hectares)} ha</strong><span>＝ ${size}</span></div>`;
    const description = a ? a.label + "。周囲の緩衝地帯を除きます。" :
      "ユネスコの紹介文にあるムガル庭園の概数です。登録面積は掲載されていません。";
    const choices = sites.filter((item) => s.id !== item.id).sort((x, y) =>
      Math.abs(Math.log(data[x.id].area.ha / hectares) - 0.85) -
      Math.abs(Math.log(data[y.id].area.ha / hectares) - 0.85));
    const select = a ? `<details class="compare">
      <summary>${icon("Grid2x2", 19)}ほかの ばしょと くらべる ${icon("ChevronDown", 19)}</summary>
      <label>くらべる あいて
        <select data-select="${s.id}">${sites.map((item) => item.id === s.id ? "" :
          `<option value="${item.id}" ${item.id === choices[0].id ? "selected" : ""}>${escaped(item.kana)}</option>`).join("")}</select>
      </label>
      <div class="area-result" aria-live="polite">${comparison(s, choices[0])}</div>
    </details>` : "";
    return `<section class="area">
      <h3>${icon("Map")}<span>${read(label)}</span></h3>
      ${convert}
      <p>${escaped(description)}</p>
      <div class="hectare"><span aria-hidden="true">1 ha</span><p>1 ha（ヘクタール）は、たて 100 m、よこ 100 m の ${read("正方形(せいほうけい)")}の 広さだよ。<br>1 ha ＝ 10,000 m²</p></div>
      ${select}</section>`;
  }
  panel.addEventListener("change", (event) => {
    const select = event.target.closest("[data-select]");
    if (!select) return;
    const site = sites.find((item) => item.id === Number(select.dataset.select));
    const other = sites.find((item) => item.id === Number(select.value));
    if (site && other) panel.querySelector(".area-result").innerHTML = comparison(site, other);
  });
  function sources(s) {
    const d = data[s.id];
    const unique = new Map(d.sources.map(([label, url]) => [url, label]));
    if (d.area && s.id !== 65) unique.set(d.area.url, "ユネスコ世界遺産センター（登録面積）");
    if (!unique.has(s.source)) unique.set(s.source, "世界遺産の登録情報");
    return `<details class="study-sources">
      <summary>正式な 名前と しらべた しりょう ${icon("ChevronDown", 18)}</summary>
      <p>${escaped(s.official)}<br>${escaped(s.pref)} ・ ${s.year}年登録</p>
      <ul>${[...unique.entries()].map(([url, label]) => `<li>${out(url, label)}</li>`).join("")}
      <li>${out("photos.html#p" + s.id + "-0", "写真の作者・出典・利用条件")}</li></ul>
    </details>`;
  }
  function study(s, back) {
    const d = data[s.id];
    if (current.get(s.id) >= d.photos.length) current.set(s.id, 0);
    show("study", `<article class="research">
      <header><span>${icon("NotebookTabs", 19)}もっと くわしく</span>
        <h2 id="panelTitle">${title(s)}</h2></header>
      <div class="study-lead">${gallery(s, "study")}${facts(s)}</div>
      <div class="discoveries">${d.lessons.map(([q, answer], i) => `<section>
        <h3><span>${i + 1}</span>${read(q)}</h3>
        <p>${read(answer)}</p>
      </section>`).join("")}</div>
      <div class="field-note">${icon("Binoculars", 29)}<div><h3>きみも たんけん！</h3><p>${read(d.tryIt)}</p></div></div>
      ${area(s)}${sources(s)}
      ${button("back", "おはなしに もどる", "ArrowLeft", "primary")}
    </article>`, back);
  }
  function photograph(id, index) {
    if (data[id].photos[index]) current.set(id, index);
    return data[id].photos[current.get(id)] ? current.get(id) : 0;
  }
  return { gallery, swap, study, zoom, magnify, read, photograph };
};
