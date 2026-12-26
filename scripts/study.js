"use strict";
// The book and the research page share one photograph selection.
window.makeStudyBook = ({ all, escaped, title, out, icon, button, show, panel }) => {
  const data = Object.create(window.STUDY);
  // The same layout renders both sets. Keep the 3D registry unchanged.
  const extras = window.Heritage?.entries.filter(s=>!s.id).map(s=>window.Heritage.reading(s.uid)) || [];
  for (const s of extras) data[s.id] = window.Heritage.studyData(s);
  const numberOf = s=>s.uid ? "UNESCO "+s.uid : "No. "+exhibitNumber(s);
  const credits = s=>s.uid ? "world-photos.html#p"+s.uid : "photos.html#p"+s.id+"-0";
  const format = new Intl.NumberFormat("ja-JP", { maximumFractionDigits: 8 });
  const number = (x) => format.format(x);
  const clean = (line) => escaped(line).replace(/\([ぁ-ゖァ-ヶー]+\)/gu, "");
  const read = (line, s) => s?.uid && !line.includes("(") ? window.Heritage.guide(escaped(line)) : escaped(line).replace(
    /([一-龥々〇ヶノ]+)\(([ぁ-ゖァ-ヶー]+)\)/gu, "<ruby>$1<rt>$2</rt></ruby>",
  );
  const current = new Map();
  const options = (s, withArt) => {
    const list = data[s.id].photos;
    return withArt && !s.uid ? [...list, {
      art: true, file: s.art, caption: "イラストで えがいた " + s.kana,
    }] : list;
  };
  const exhibitNumber = s => String(s.id).padStart(3,"0");
  function gallery(s, mode, updating = false) {
    const list = options(s, !mode.startsWith("study"));
    const special = s.id === 2 && !mode.startsWith("study");
    if (special) list.push({
      art: true, exhibit: true, file: "images/exhibit-himeji.webp",
      caption: "姫路城(ひめじじょう)の 大天守(だいてんしゅ)と 石垣(いしがき)",
    });
    // Keep original photograph numbers stable for quizzes and photo credits.
    const initial = special ? list.length - 1 : 0;
    const index = Math.min(current.get(s.id) ?? initial, list.length - 1);
    const p = list[index];
    const caption = read(p.caption);
    const credit = s.uid ? out(p.credit,"画像の作者・出典・利用条件") : p.exhibit ? "展示模型のイメージ図。実物とは形や縮尺が異なります。" :
      p.art ? "学習用のイラストです" :
      `<a href="photos.html#p${s.id}-${index}" target="_blank" rel="noopener">写真　${escaped(p.artist)} ／ ${escaped(p.license)}</a>`;
    const image = `<img src="${p.file}" alt="${clean(s.uid && p.caption===s.en ? s.name : p.caption)}" decoding="async" ${p.exhibit ? 'data-exhibit="2"' : ""}>`;
    const expanded = mode === "zoom" || mode === "studyZoom";
    const zoomButton = expanded ? `<button type="button" data-go="magnify" aria-pressed="false">${icon("ZoomIn", 18)}2ばい</button>` : "";
    const choices = `<div class="photo-switch" role="group" aria-label="えらんで 見くらべる">
      ${zoomButton}${list.length === 1 ? "" : list.map((photo, i) => `<button type="button" data-go="photo" data-id="${s.id}" data-key="${i}" aria-pressed="${index === i}" ${photo.exhibit ? 'class="exhibit-choice"' : ""}>${icon(photo.exhibit ? "Landmark" : photo.art ? "Pencil" : "Camera", 16)}${photo.exhibit ? "展示模型" : photo.art ? "イラスト" : "写真" + (data[s.id].photos.length > 1 ? " " + (i + 1) : "")}</button>`).join("")}
      ${expanded || s.uid ? "" : `<button type="button" class="try3d" data-go="open-model" data-id="${s.id}">${icon("Binoculars",16)}3D</button>`}
    </div>`;
    const view = expanded ? `<div class="photo-full" tabindex="0" aria-label="大きくしたら ゆびで うごかそう">${image}</div>` :
      `<button class="photo-view" data-go="zoom" data-id="${s.id}" aria-label="${p.art ? "イラスト" : "しゃしん"}を 大きくする">
        <span aria-hidden="true" class="photo-haze" style="background-image:url('${p.file}')"></span>
        ${image}<span class="circle">${icon("ZoomIn", 20)}</span></button>`;
    const heading = mode === "detail" && !updating ?
      `<div class="exhibit-locator"><span>${s.country ? "" : "日本　"}${escaped(s.uid ? s.region : s.pref)}</span><small>${numberOf(s)}</small></div>
       <p class="exhibit-question">${s.id === 2 ? "外からは五重。中は何階？" : read(data[s.id].lessons[0][0],s)}</p>` : "";
    return `${heading}<figure class="photo-book${p.exhibit ? " exhibit-image" : ""}" data-mode="${mode}">
      ${view}${choices}
      <figcaption aria-live="polite">${caption}</figcaption>
      <small class="photo-credit">${credit}</small>
    </figure>`;
  }
  function swap(s, b) {
    const figure = b.closest(".photo-book");
    current.set(s.id, Number(b.dataset.key));
    figure.outerHTML = gallery(s, figure.dataset.mode, true);
    panel.querySelector('.photo-switch [aria-pressed="true"]').focus({ preventScroll: true });
  }
  panel.addEventListener("error", event => {
    const img = event.target;
    if (img.matches?.("img[data-exhibit]")) {
      const figure = img.closest(".photo-book");
      current.set(2,0);
      figure.outerHTML = gallery(all.find(s=>s.id===2), figure.dataset.mode, true);
    } else if (img.matches?.(".plate-frame img")) {
      const section = img.closest(".plate-section");
      const mode = img.closest(".plate-frame").dataset.drawing;
      section.querySelector(`[data-plate-view="${mode}"]`).disabled = true;
      chooseView(section, section.dataset.view);
    }
  }, true);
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
      <div class="analogy">${icon("Lightbulb", 25)}<p>${read(d.compare,s)}</p></div>
    </div>`;
  }
  const sites = [...all,...extras].filter((s) => data[s.id].area);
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
          `<option value="${item.id}" ${item.id === choices[0].id ? "selected" : ""}>${escaped(item.uid ? item.name : item.kana)}</option>`).join("")}</select>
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
      <p>${escaped(s.official)}<br>${escaped(s.pref)} ・ ${s.year}年登録${d.point ? "<br>"+escaped(d.point) : ""}</p>
      <ul>${[...unique.entries()].map(([url, label]) => `<li>${out(url, label)}</li>`).join("")}
      <li>${out(credits(s), "写真の作者・出典・利用条件")}</li></ul>
    </details>`;
  }
  // The Egyptian Ministry of Tourism and Antiquities describes the three
  // chambers and the ascending Grand Gallery in STUDY[28].sources[0].
  // Leader lines are anchored to the illustration, not survey coordinates.
  const points = [
    ["王(おう)の間(ま)", "今も石のひつぎが残る部屋だよ。実は「王の間」より下にも、積み上げた石の中にもう一つ部屋があるんだ。この図では省いているよ。", 23,28,42,49],
    ["大回廊(だいかいろう)", "王の間へ向かう、上り坂の長い通り道。左右の壁の石は、上にいくほど少しずつ内側にせり出しているよ。", 85,38,65,55],
    ["地下(ちか)の部屋(へや)", "この部屋は、ピラミッドの下にある岩をほってつくったよ。石を積んでつくった「王の間」と見くらべてみよう。", 25,76,38,87],
  ];
  function plate(s) {
    const p = data[s.id].photos[0];
    return `<section class="plate-section" data-view="cut" data-step="1">
      <div class="plate-art">
        <div class="plate-frame" data-drawing="cut">
          <img src="images/plate-giza.webp" alt="クフ王のピラミッド内部を表した学習用の断面図">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            ${points.map(([, ,x,y,a,b],i)=>`<g data-leader="${i+1}"><path d="M${x} ${y} L${a} ${b}"/><circle cx="${a}" cy="${b}" r=".75"/></g>`).join("")}
          </svg>
          ${points.map(([name,,x,y],i)=>`<button style="left:${x}%;top:${y}%" data-room="${i+1}" aria-label="${i+1}　${clean(name)}" aria-pressed="${!i}">${i+1}</button>`).join("")}
        </div>
        <div class="plate-frame" data-drawing="photo" hidden><img src="${p.file}" alt="${clean(p.caption)}"></div>
        <div class="plate-frame" data-drawing="plan" hidden>
          <svg viewBox="0 0 540 370" role="img" aria-label="ピラミッドを上から見た模式図。四角い底面と中央の頂点">
            <defs><pattern id="stone-hatch" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M0 7L7 0" stroke="#63482b" stroke-width=".8"/></pattern></defs>
            <path d="M270 0V370M0 185H540" stroke="#977245" stroke-dasharray="6 5"/>
            <g stroke="#473124" stroke-width="1.6"><path fill="#ecd6aa" d="M120 35H420V335H120Z"/>
            <path fill="#d6b274" d="M120 335L270 185L420 335Z"/>
            <path fill="url(#stone-hatch)" d="M420 35L270 185L420 335Z"/>
            <path fill="#fdf2d4" d="M120 35L270 185L420 35Z"/></g>
            <circle cx="270" cy="185" r="6" fill="#123e97"/>
          </svg>
        </div>
        <div class="plate-views" role="group" aria-label="見る方向">
          ${[["photo","外観"],["cut","断面"],["plan","真上"]].map(([mode,label]) =>
            `<button data-plate-view="${mode}" aria-pressed="${mode==="cut"}">${label}</button>`).join("")}
        </div>
        <p class="plate-caption" data-note="cut">クフ王のピラミッドの断面イメージ図。部屋の位置や大きさ、通路の形は実際と異なります。</p>
        <p class="plate-caption" data-note="photo" hidden>${read(p.caption)}　${out("photos.html#p28-0", p.artist+" ／ "+p.license)}</p>
        <p class="plate-caption" data-note="plan" hidden>復元した形を真上から見た模式図。四角い底の四すみから、頂点へ線が集まるよ。</p>
        <p class="plate-load" hidden>断面の画像を読み込めませんでした。番号から解説を読めます。</p>
      </div>
      <div class="plate-copy">
        <header><span>${escaped(s.pref)}</span><h2 id="panelTitle">ギザの<wbr>ピラミッド</h2></header>
        <div class="plate-list" role="group" aria-label="断面図の解説">
          ${points.map(([name],i)=>`<button data-room="${i+1}" aria-pressed="${!i}"><b>${i+1}</b><span>${read(name)}</span></button>`).join("")}
        </div>
        <p class="plate-reading" aria-live="polite">${read(points[0][1])}</p>
        <button class="plate-next" data-room="2">次の番号へ ${icon("ArrowRight",20)}</button>
      </div>
    </section>`;
  }
  function chooseView(section, view) {
    const missing = section.querySelector("[data-plate-view=cut]").disabled;
    if (missing && view==="cut") view="photo";
    if (view==="photo" && section.querySelector("[data-plate-view=photo]").disabled) view="plan";
    section.dataset.view = view;
    for (const el of section.querySelectorAll("[data-drawing],[data-note]")) {
      el.hidden = (el.dataset.drawing || el.dataset.note) !== view;
    }
    for (const el of section.querySelectorAll("[data-plate-view]")) {
      el.setAttribute("aria-pressed", String(el.dataset.plateView === view));
    }
    section.querySelector(".plate-load").hidden = !missing;
  }
  panel.addEventListener("click", event => {
    const control = event.target.closest("[data-room],[data-plate-view],[data-jump]");
    if (!control) return;
    if (control.dataset.jump) {
      const article = control.closest(".research");
      const section = article.querySelector("."+control.dataset.jump);
      if (!section) return;
      if (section.matches("details")) section.open = true;
      section.tabIndex = -1;
      section.focus({preventScroll:true});
      section.scrollIntoView({block:"start"});
      return;
    }
    const section = control.closest(".plate-section");
    const id = Number(control.dataset.room);
    if (!id) return chooseView(section,control.dataset.plateView);
    chooseView(section,"cut");
    section.dataset.step = id;
    for (const el of section.querySelectorAll("[data-room][aria-pressed]")) {
      el.setAttribute("aria-pressed", String(+el.dataset.room === id));
    }
    section.querySelector(".plate-reading").innerHTML = read(points[id-1][1]);
    section.querySelector(".plate-next").dataset.room = id%points.length+1;
  });

  function study(s, back) {
    const d = data[s.id];
    if (current.get(s.id) >= d.photos.length) current.set(s.id, 0);
    const jumps = [
      ...(s.id===28 ? [["plate-section","断面図"]] : []),
      ["study-lead","数字"],["discoveries","なぞ"],["field-note","観察"],
      ...(d.area || s.id===34 ? [["area","広さ"]] : []),["study-sources","出典"],
    ];
    show("study", `<article class="research">
      <div class="study-rule"><span>世界遺産図鑑　${numberOf(s)}</span>
        <div role="group" aria-label="見出しに移動">${jumps.map(([key,label],i) =>
        `<button data-jump="${key}"><b>0${i+1}</b>${label}</button>`).join("")}</div>
      </div>
      ${s.id===28 ? plate(s) : `<header><span>${escaped(s.pref)}</span><h2 id="panelTitle" style="--title-length:${s.name.length}">${title(s)}</h2></header>`}
      <div class="study-lead">${gallery(s, "study")}${facts(s)}</div>
      <div class="discoveries">${d.lessons.map(([q, answer], i) => `<section>
        <h3><span>${i + 1}</span>${read(q,s)}</h3>
        <p>${read(answer,s)}</p>
      </section>`).join("")}</div>
      <div class="field-note">${icon("Binoculars", 29)}<div><h3>きみも たんけん！</h3><p>${read(d.tryIt,s)}</p></div></div>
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
