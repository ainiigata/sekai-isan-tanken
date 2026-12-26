(() => {
  "use strict";
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const { TankenMotion: fx, TankenSound: sound, PLACES: all } = window;
  const root = $("#main"),
    panel = $("#panel");
  const byId = (id) => all.find((s) => s.id === Number(id));
  const films = window.FILMS;
  // A missing or stale catalogue must not leave a blank page on a slow connection.
  if (!window.Heritage || !all || !films || !fx || !sound || !window.ICONS || !window.makeStudyBook || !window.createVoyage ||
      !window.makeTrails || !window.MEASURES || !window.tripRegions || !window.mountAtlas || !window.showWorld || all.length !== films.length ||
      films.some(({id}) => !byId(id) || !window.STUDY?.[id]?.photos?.length)) {
    root.innerHTML = `<section class="wrap inner" role="alert">
      <h1>ずかんが ひらけなかったよ</h1>
      <p>インターネットを たしかめてから、もう一ど おしてね。</p>
      <button class="btn sunny" type="button">もう一ど よみこむ</button>
    </section>`;
    root.querySelector("button").addEventListener("click", () => location.reload());
    return;
  }
  const places = films.map(({ id }) => byId(id));
  const abroad = places.filter((s) => s.country);
  const japan = places.filter((s) => !s.country);
  const countryCount = new Set(abroad.map((s) => s.country)).size;
  const travelCount = Math.min(5, abroad.length);
  // Keep v1 progress IDs stable even as more countries are added.
  const filmFor = (id) => films.find((f) => f.id === Number(id));
  const pages = ['home','adventure','map','theater','quiz','book'];
  const library=window.Heritage;
  const reader = id=>id<0 ? library.reading(-id) : byId(id);
  const quizSites=library.entries.map(s=>library.reading(s.uid));
  let profile = "0";
  try {
    const saved = localStorage.getItem("tanken-profile");
    if (/^[0-3]$/.test(saved)) profile = saved;
  } catch {}
  const localKey = "tanken.japan.v1" + (profile === "0" ? "" : "." + profile);
  let canSave = true;
  let record = { atlas:library.cleanRecord(), hearts: [], seen: [], stamps: [], films: [], wins: 0, trails: {} };
  try {
    const raw = JSON.parse(localStorage.getItem(localKey) || "{}");
    record.atlas=library.cleanRecord(raw.atlas);
    for (const k of ["hearts", "stamps", "seen", "films"]) {
      if (Array.isArray(raw[k]))
        record[k] = [
          ...new Set(raw[k].filter((i) => Number.isInteger(i) && byId(i))),
        ];
    }
    for (const { id } of all) {
      const level = raw.trails?.[id];
      if (Number.isInteger(level) && level > 0 && level <= 3) record.trails[id] = level;
    }
    if (Number.isInteger(raw.wins) && raw.wins >= 0) record.wins = raw.wins;
  } catch {
    canSave = false;
  }
  function save() {
    try {
      localStorage.setItem(localKey, JSON.stringify(record));
      return true;
    } catch {
      canSave = false;
      return false;
    }
  }
  function earn(k, id) {
    if (record[k].includes(id)) return false;
    record[k].push(id);
    save();
    return true;
  }
  const has = (k, id) => record[k].includes(id);
  const escaped = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const icon = (name, size = 22, fill = "none") =>
    `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="2.35" stroke-linecap="round" stroke-linejoin="round">${window.ICONS[name]}</svg>`;
  const ruby = (s, y) => `<ruby>${s}<rt>${y}</rt></ruby>`;
  const lessonText = (s, line) => s.uid ? library.guide(escaped(line)) : escaped(line);
  const title = (s) => s.uid ? `<span class="abroad-name wh-title${s.name.length>18?" long":""}">${lessonText(s,s.name)}</span>` : s.country && !/[一-龥]/.test(s.name)
    ? '<span class="abroad-name">' + s.name.replaceAll("・", "・<wbr>") + "</span>"
    : ruby(s.name, s.kana);
  const kind = s => s.mixed ? "mixed" : s.nature ? "nature" : "culture";
  const siteBadge = (s) => s.mixed
    ? `<span class="type mixed">${icon("Earth",15)}複合遺産</span>` :
    `<span class="type ${s.nature ? "green" : "coral"}">${icon(s.nature ? "Leaf" : "Landmark", 15)}${s.nature ? "自然遺産" : "文化遺産"}</span>`;
  const button = (action, text, symbol, cls = "primary", id = "") =>
    `<button class="btn ${cls}" data-go="${action}" data-id="${id}">${symbol ? icon(symbol) : ""}${text}</button>`;
  const heart = (s) =>
    `<button class="heart circle" data-go="heart" data-id="${s.id}" aria-label="${s.kana}を おきにいり" aria-pressed="${has("hearts", s.id)}">${icon("Heart", 22)}</button>`;
  const mascot = `<img class="guide" width="72" height="72" src="images/guide.webp" alt="しば犬のポチ">`;
  const out = (url, label) =>
    `<a class="out" href="${escaped(url)}" target="_blank" rel="noopener noreferrer">${escaped(label)} ${icon("ExternalLink", 16)}</a>`;
  const book = window.makeStudyBook({ all, escaped, title, out, icon, button, show, panel });
  for (const s of all) {
    s.art = s.image;
    s.image = window.STUDY[s.id].photos[0].file;
  }
  let page = "",
    category = "all",
    query = "",
    bookTab = "stamps",
    noticeTimer,
    dialogPage = "",
    session,
    dialogBack,
    restoreFocus;
  const atlas = library.install({record,icon,save,showPlace,escaped,siteBadge,out,sound,notify});
  const explore = window.makeTrails({
    root, places, kind, icon, showPlace, byId, title, book, escaped, shuffle,
    save, record, earn, fx, sound, canSave: () => canSave,
  });
  const explorer = window.createAdventure?.({
    root, sites: all, title, escaped, icon, save, record, recordKey:localKey,
    name:profile, earn, notify, sound, fx, book, showPlace, filmFor,
    pendingQuiz: id => session?.seeking === id && !session.answered,
    go: hash => go(hash.replace(/^#/, "")),
  });
  function notify(m) {
    const el = $("#notice");
    el.textContent = m;
    el.classList.add("visible");
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => el.classList.remove("visible"), 2300);
  }
  function renderAudio() {
    const b = $("#audio"),
      on = sound.enabled;
    b.innerHTML = icon(on ? "Volume2" : "VolumeX", 23);
    b.title = on ? "おんがくと おとを けす" : "おんがくと おとを つける";
    b.setAttribute("aria-label", b.title);
    b.setAttribute("aria-pressed", on);
  }
  $("#audio").onclick = async () => {
    try {
      await sound.toggle();
      renderAudio();
      notify(sound.enabled ? "♪ おんがく オン" : "おんがく オフ");
    } catch {
      notify("この たんまつでは おとを だせないよ");
    }
  };
  const voyage = window.createVoyage({icon,showPlace,reduced:fx.reduced});
  const header = (txt, sub, symbol, color = "blue") =>
    `<div class="heading ${color}"><h1>${icon(symbol, 36)}${txt}</h1><p>${sub}</p></div>`;
  let focusPlace = 0,
    unmountMap;
  function navigate(event) {
    explorer?.stop();
    unmountMap?.();
    unmountMap = null;
    const key = location.hash.substring(1);
    const nation = /^catalogue-([A-Z]{2})(?:-(culture|nature|mixed))?$/.exec(key);
    if (nation && library.countries[nation[1]]) {
      resetCatalogue();
      country=nation[1];
      category=nation[2] || "all";
      rankCatalogue=true;
      const previous=event?.oldURL && new URL(event.oldURL).hash;
      if (previous?.startsWith("#ranking-country")) history.replaceState({fromRanking:previous},"");
    } else if (rankCatalogue) {
      resetCatalogue();
    }
    const next = explorer?.matches(key) ? "adventure" : /^ranking(?:-|$)/.test(key) ? "ranking"
      : ["missions", "world"].includes(key) ? key
      : /^mission-[0-9]+$/.test(key) ? (byId(key.slice(8)) ? "mission" : "missions") : key === "world-films" ? "theater"
      : pages.includes(key) ? key : "home";
    if (panel.open) dismiss(true);
    else if (speaking) stopMedia();
    if (page) sound.play(["map", "world"].includes(next) ? "travel" : "page");
    page = next;
    voyage.navigation(key.startsWith("heritage-") ? "catalogue" : key || "home");
    renderAudio();
    root.innerHTML = "";
    document.body.dataset.view = page;
    sound.scene(page.startsWith("mission") ? "quiz" : ["ranking", "adventure"].includes(page) ? "world" : page);
    const view = {
      home: home,
      adventure: () => explorer ? explorer.open(key) : home(),
      map: mapView,
      world: worldView,
      theater: () => key === "world-films" ? theater("film-filter", "world") : theater(),
      quiz: quizHub,
      book: notebook,
      ranking: () => explore.ranking(key),
      missions: explore.missions,
      mission: () => explore.play(byId(key.slice(8))),
    };
    view[page]();
    window.scrollTo({ top: 0, behavior: "instant" });
    root.focus({ preventScroll: true });
    const entry = /^heritage-(\d+)$/.exec(key);
    if (entry) atlas.open(Number(entry[1]));
    const match = /^study-(\d+)$/.exec(key);
    if (match && byId(match[1])) {
      const s = byId(match[1]);
      book.study(s, () => showPlace(s.id));
    }
  }
  function go(key) {
    if (key === page && location.hash === "#" + key) navigate();
    else location.hash = key;
  }
  window.addEventListener("hashchange", navigate);
  document.querySelector("#header").addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (link?.hash === location.hash) {
      e.preventDefault();
      if (page === "home") {
        resetCatalogue();
      }
      navigate();
    }
  });

  // A page contains enough thumbnails for six desktop rows. Both pagers
  // address the same filtered set. Opening a place keeps the current page.
  const countryOptions=Object.entries(library.countries).sort((a,b)=>a[1].localeCompare(b[1],"ja"))
    .map(([c,label])=>`<option value="${c}">${escaped(label)}</option>`).join("");
  const yearOptions=[...new Set(library.entries.map(s=>s.year))].sort((a,b)=>b-a)
    .map(y=>`<option value="${y}">${y}年</option>`).join("");
  const picks=[600,75,661,320,28,88,700,394,83,488,286,829,1757,1719,1758,1742];
  const curated=picks.map(uid=>library.byUid.get(uid)).filter(Boolean);
  const shelf=curated.concat(library.entries.filter(s=>!picks.includes(s.uid)).sort((a,b)=>b.year-a.year || a.uid-b.uid));
  const pageSize=24;
  let country="",year="",mode="",currentPage=0,filtered=[],rankCatalogue=false;
  function resetCatalogue(){
    country=year=mode=query="";
    category="all";
    currentPage=0;
    rankCatalogue=false;
  }
  function home() {
    const cover = !/^#(?:catalogue(?:-|$)|heritage-)/.test(location.hash);
    const returnRoute=history.state?.fromRanking || "#ranking-country"+(category==="all"?"":"-"+category);
    root.innerHTML = `
 ${cover ? '<section class="story-cover" aria-label="ポチと旅する世界遺産"></section>' + voyage.features() : ""}
 <section class="wrap catalogue" id="list">
  ${rankCatalogue ? `<a class="tr-return" href="${escaped(returnRoute)}">${icon("ArrowLeft",18)}国別登録数ランキングへ</a>` : ""}
  ${explorer?.welcome() || ""}
  <div class="controls">
   <div class="index-head">
    <h2 class="book-title">${ruby("世界遺産", "せかいいさん")}図鑑 <small>全${library.entries.length.toLocaleString("ja-JP")}件</small></h2>
    <button class="surprise" data-go="random" aria-label="おまかせ" title="おまかせ">${icon("Dices")}<span>おまかせ</span></button>
    <button class="finder" data-go="search" aria-label="なまえで さがす">${icon("Search")}<span>検索</span></button>
   </div>
   <div class="filters" aria-label="しゅるいを えらぶ"></div>
  </div>
  <div class="searchbox" hidden>
   <label>${icon("Search")}<input type="search" maxlength="40" aria-label="なまえや ばしょを いれてね" placeholder="なまえや ばしょを いれてね" value="${escaped(query)}"></label>
   <button data-go="clear">とじる ${icon("X", 18)}</button>
  </div>
  <div class="wh-toolbar">
   <select aria-label="国・地域を選ぶ" id="wh-country"><option value="">すべての国・地域</option>${countryOptions}</select>
   <select aria-label="登録年を選ぶ" id="wh-year"><option value="">すべての登録年</option>${yearOptions}</select>
   <select aria-label="表示する教材" id="wh-mode"><option value="">すべての教材</option><option value="model">3D・動画あり</option><option value="stamp">スタンプ獲得済み</option><option value="fresh">まだ読んでいない</option></select>
   <button data-go="all" class="wh-reset">条件をクリア</button>
  </div>
  <div class="wh-status"><div class="results" aria-live="polite"></div><div class="wh-paging"></div></div>
  <div class="cards"></div>
  <div class="wh-paging wh-bottom"></div>
 </section>`;
    if (cover) voyage.mount($(".story-cover"));
    if (rankCatalogue && history.state?.fromRanking) {
      $(".tr-return").onclick=e=>{
        if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        history.back();
      };
    }
    $("#wh-country").value=country;
    $("#wh-year").value=year;
    $("#wh-mode").value=mode;
    $(".wh-toolbar").onchange=()=>{
      country=$("#wh-country").value;
      year=$("#wh-year").value;
      mode=$("#wh-mode").value;
      currentPage=0;
      list();
    };
    $(".catalogue").addEventListener("change",e=>{
      if (e.target.matches(".wh-paging select")) turnPage(Number(e.target.value));
    });
    $(".searchbox").hidden = !query;
    $(".searchbox input").addEventListener("input", (e) => {
      currentPage=0;
      query = e.target.value;
      list();
    });
    filters();
    list();
  }
  function filters() {
    $(".finder").setAttribute("aria-expanded",String(!$(".searchbox").hidden));
    const choices = [
      ["all", "すべて", "Grid2x2"],
      ["new", "追加分", "Sparkles"],
      ["japan", "日本", "Map"],
      ["world", "海外", "Earth"],
      ["culture", ruby("文化遺産", "ぶんかいさん"), "Landmark"],
      ["nature", ruby("自然遺産", "しぜんいさん"), "Leaf"],
      ["mixed", ruby("複合遺産", "ふくごういさん"), "Earth"],
      ["heart", "お気に入り", "Heart"],
    ];
    $(".filters").innerHTML =
      choices
        .map(
          ([k, label, i]) =>
            `<button data-go="filter" data-key="${k}" class="pill ${k}" aria-pressed="${category === k}">${icon(i, 19)}${label}</button>`,
        )
        .join("");
  }
  function turnPage(n){
    currentPage=n;
    list();
    $(".wh-status").scrollIntoView({block:"start"});
    $(".wh-paging select")?.focus({preventScroll:true});
  }
  function list() {
    if (location.hash.startsWith("#catalogue-") && (query || mode || year ||
        location.hash!=="#catalogue-"+country+(category==="all" ? "" : "-"+category))) {
      history.replaceState(null,"","#catalogue");
    }
    filtered = shelf.filter(s => {
      const domestic=s.codes.includes("JP");
      const match=category==="all" || (category==="new" && !s.id) ||
        (category==="japan" && domestic) || (category==="world" && !domestic) ||
        category===s.type || (category==="heart" && atlas.has("hearts",s));
      return match && (!country || s.codes.includes(country)) && (!year || s.year===Number(year))
        && (mode!=="model" || s.id) && (mode!=="stamp" || atlas.has("stamps",s))
        && (mode!=="fresh" || !atlas.has("seen",s)) && library.search(s,query);
    });
    const total=filtered.length,pages=Math.ceil(total/pageSize);
    currentPage=Math.max(0,Math.min(pages-1,currentPage));
    const start=currentPage*pageSize;
    const slice=filtered.slice(start,start+pageSize);
    $(".results").textContent=total>pageSize ? `${total.toLocaleString("ja-JP")}件中　${start+1}〜${start+slice.length}件` : `${total}件`;
    const bar = pages<2 ? "" : `<button data-go="wh-prev" aria-label="前のページ" ${currentPage?"":"disabled"}>${icon("ArrowLeft",18)}</button>
      <select aria-label="ページを選ぶ">${Array.from({length:pages},(_,i)=>`<option value="${i}" ${currentPage===i?"selected":""}>${i+1} / ${pages}</option>`).join("")}</select>
      <button data-go="wh-next" aria-label="次のページ" ${currentPage+1<pages?"":"disabled"}>${icon("ArrowRight",18)}</button>`;
    $$(".wh-paging",root).forEach(node=>node.innerHTML=bar);
    $(".cards").innerHTML = total ? slice.map((s,i)=>s.id ? card(byId(s.id),i) : atlas.card(s,i)).join("")
      : blank(category==="heart" && !query ? "ハートを おすと、ここに あつまるよ！" : "ほかの ことばや しゅるいで さがしてみよう。");
  }
  function blank(msg) {
    return `<div class="empty">${mascot}<p>${msg}</p>${button("all", "ぜんぶ 見る", "BookOpen")}</div>`;
  }
  function card(s, i) {
    const pref =
      s.pref.split("・").length > 2
        ? s.pref.split("・").slice(0, 2).join("・") + " など"
        : s.pref;
    return `<article class="card" style="--n:${Math.min(7, i)}">
 <button data-go="site" data-id="${s.id}" class="card-link">
 <div class="art${window.STUDY[s.id].photos[0].height > window.STUDY[s.id].photos[0].width ? " vertical-photo" : ""}"><img src="${s.image}" width="502" height="329" loading="${i < 8 ? "eager" : "lazy"}" alt="">${siteBadge(s)}
 ${has("stamps", s.id) ? `<span class="collected">${icon("Check", 19)} せいかい</span>` : ""}</div>
 <div class="caption">
 <span class="loc">${icon("MapPin", 17)}${pref} <small class="wh-model">3D</small></span>
 <h3 class="${s.name.length > 7 ? "long" : ""}">${title(s)}</h3>
 <span class="hook">${s.lead}</span>
 </div></button>
 ${heart(s)}</article>`;
  }
  function mapTabs() {
    return `<div class="map-tabs" role="group" aria-label="ちずを えらぶ">
      <a href="#map" ${page === "map" ? 'aria-current="page"' : ""}>${icon("Map",20)}日本の ちず</a>
      <a href="#globe">${icon("Globe",20)}地球ぎ</a>
      <a href="#world" ${page === "world" ? 'aria-current="page"' : ""}>${icon("Earth",20)}せかいの ちず</a>
    </div>`;
  }
  function worldView() {
    window.showWorld({root, abroad, has, focusPlace, icon, title, tabs: mapTabs(), countryCount, travelCount});
    focusPlace = 0;
  }
  function mapView() {
    root.innerHTML = `<section class="wrap inner">${mapTabs()}${header("日本のたんけんマップ", "行きたい ばしょを えらんでね！", "Map", "mint")}<div id="atlas"></div></section>`;
    unmountMap = window.mountAtlas(
      $("#atlas"),
      japan,
      (id) => {
        sound.play("travel");
        showPlace(id);
      },
      focusPlace,
    );
    focusPlace = 0;
  }
  function theater(action, key) {
    // The current shelf stays selected when a dialog closes. A fresh visit starts at all films.
    const previous = $(".film-hall", root)?.dataset;
    const source = action === "film-source" ? key : previous?.source || "anime";
    const local = source === "anime";
    let filter = action === "film-filter" ? key : previous?.filter || "all";
    if (!local && filter === "new") filter = "all";
    const choices = [
      ["all", "ぜんぶ", "Grid2x2"],
      ["world", "海外", "Earth"],
      ["culture", "ぶんか", "Landmark"],
      ["nature", "しぜん", "Leaf"],
      ["mixed", "ふくごう", "Earth"],
    ];
    if (local) choices.push(["new", "まだ見てない", "Eye"]);
    const shown = places.filter((s) =>
      filter === "world" ? s.country :
      filter === "new" ? !has("films", s.id) : filter === "all" || filter === kind(s),
    );
    const count = record.films.length;
    const types = [
      ["anime", "30びょう アニメ", "Clapperboard", films.length],
      ["youtube", "YouTube", "ExternalLink", places.length],
    ];
    const tabs = types.map(([value, label, symbol, total]) =>
      `<button data-go="film-source" data-key="${value}" aria-pressed="${value === source}">
        ${icon(symbol, 22)}${label}<b>${total}</b></button>`,
    ).join("");
    const pills = choices.map(([value, label, symbol]) =>
      `<button data-go="film-filter" class="pill ${value}" data-key="${value}" aria-pressed="${value === filter}">
        ${icon(symbol, 18)}${label}</button>`,
    ).join("");
    const cards = shown.map((s, i) => {
      if (!local) return `<button data-go="youtube" data-id="${s.id}">
        <img loading="lazy" src="${s.image}" alt="">
        <span>${title(s)}<small>${escaped(s.youtube.channel)}</small></span>
        ${icon("ExternalLink", 20)}</button>`;
      const f = filmFor(s.id);
      return `<article class="film-card">
        <button class="movie" data-go="watch" data-id="${s.id}">
          <span class="preview">
            <img src="movies/${f.file}.webp" loading="${i < 6 ? "eager" : "lazy"}" alt="">
            <span class="play">${icon("Play", 22, "white")}</span>
            <small>0:30</small>
          </span>
          <span class="film-name ${s.nature ? "natural" : ""}">
            ${icon(s.mixed ? "Earth" : s.nature ? "Leaf" : "Landmark", 18)}${title(s)}
            ${has("films", s.id) ? `<span class="watched">${icon("Check", 15)}見たよ</span>` : ""}
          </span>
          <h3>${escaped(f.title)}</h3>
        </button>
        ${heart(s)}
      </article>`;
    }).join("");
    const help = local
      ? "ポチと いっしょに 30びょうの たびに 出よう！"
      : "おうちの 人と いっしょに 見よう。えらぶと かくにんの がめんが 出るよ。";
    root.innerHTML = `<section class="wrap inner film-hall" data-filter="${filter}" data-source="${source}">
      ${header("どうがシアター", help, "Clapperboard", "tomato")}
      <div class="film-tabs" role="group" aria-label="どうがを えらぶ">${tabs}</div>
      <div class="film-tools">
        <div class="film-filters" role="group" aria-label="しゅるいを えらぶ">${pills}</div>
        ${local ? `<div class="film-score">${icon("CircleCheck", 20)}見たアニメ
          <b>${count} / ${films.length}</b>
          <progress aria-label="さいごまで 見たアニメ" max="${films.length}" value="${count}"></progress>
        </div>` : ""}
      </div>
      <p class="sr" aria-live="polite">${shown.length}ほんの どうが</p>
      <div class="${local ? "movie-grid" : "youtube-list"}">${cards || `
        <div class="empty">${mascot}<p>ぜんぶ 見たね！ おめでとう！</p>
          <button data-go="film-filter" data-key="all" class="btn primary">${icon("RotateCw")}もう一ど えらぶ</button>
        </div>`}</div>
    </section>`;
    if (action === "film-filter" && location.hash === "#world-films" && key !== "world") history.replaceState(null, "", "#theater");
    if (action) $(`[data-go="${action}"][data-key="${key}"]`, root)?.focus({ preventScroll: true });
  }

  function notebook() {
    const n = record.stamps.length+record.atlas.stamps.length;
    const ranks = [
      [0, "たんけん見ならい"],
      [1, "たんけんたいの なかま"],
      [5, "たんけんリーダー"],
      [10, "たんけんたいちょう"],
      [20, "たんけんはかせ"],
      [27, "世界遺産マスター"],
      [30, "せかいの たんけん王"],
      [places.length, "せかいの たんけん大王"],
      [library.entries.length, "全世界遺産マスター"],
    ];
    const rank = ranks.filter(([limit]) => n >= limit).pop()[1],
      next = ranks.find(([limit]) => n < limit);
    root.innerHTML = `<section class="wrap inner journal">
 ${header("スタンプちょう", "クイズに せいかいすると、スタンプが もらえるよ！", "Stamp", "gold")}
 <div class="status">
 ${mascot}
 <div><strong>${rank}</strong><p>${next ? `あと ${next[0] - n} こで 「${next[1]}」だよ！` : "ぜんぶ あつめたね！ おめでとう！"}</p>
 <progress max="${library.entries.length}" value="${n}" aria-label="あつめたスタンプ"></progress></div>
 <b>${n}<small> / ${library.entries.length}</small></b></div>
 ${explore.links(true)}
 <div class="book-tabs">${[
   ["stamps", "Stamp", "スタンプ"],
   ["hearts", "Heart", "おきにいり"],
   ["seen", "BookOpen", "よんだ ずかん"],
 ]
   .map(
     ([k, ic, t]) =>
       `<button class="pill" data-go="tab" data-key="${k}" aria-pressed="${k === bookTab}">${icon(ic, 19)}${t} (${record[k].length+record.atlas[k].length})</button>`,
   )
   .join("")}</div>
 <div class="collection"></div>
 <p class="fine">${canSave ? "きろくは、このブラウザの 中に のこるよ。" : "いまは きろくを のこせないよ。ページを とじると きえるよ。"}</p></section>`;
    const added=record.atlas[bookTab].slice().reverse().map(uid=>library.byUid.get(uid));
    if (bookTab === "stamps") {
      $(".collection").innerHTML = `<h2 class="wh-book-label">世界の図鑑　${added.length} / ${library.entries.length-places.length}</h2>
        <a class="wh-more" href="#catalogue">図鑑でスタンプを集めよう ${icon("ArrowRight",17)}</a>
        <div class="stamp-grid">${added.map(s=>`<button class="stamp got" data-go="heritage" data-id="${s.uid}">
          <span>${s.image?`<img src="${s.image}" loading="lazy" alt="">`:icon("Globe",30)}${icon("BadgeCheck",31,"#efa816")}</span>${escaped(s.name)}</button>`).join("")}</div>
        <h2 class="wh-book-label">3D探検　${record.stamps.length} / ${places.length}</h2>
        <div class="stamp-grid">${places
        .map(
          (
            s,
          ) => `<button class="stamp ${has("stamps", s.id) ? "got" : ""}" data-go="site" data-id="${s.id}">
  <span>${has("stamps", s.id) ? `<img src="${s.image}" alt="せいかい">${icon("BadgeCheck", 31, "#efa816")}` : icon("Stamp", 36)}</span>
  ${s.kana}</button>`,
        )
        .join("")}</div>`;
    } else {
      const seq = record[bookTab].slice().reverse().map(byId);
      $(".collection").innerHTML = seq.length || added.length
        ? `<div class="cards">${added.map(atlas.card).join("")}${seq.map(card).join("")}</div>`
        : blank(
            bookTab === "hearts"
              ? "おきにいりの えに ハートを つけてね！"
              : "ずかんを よんでみよう！",
          );
    }
  }

  // A single native modal keeps keyboard focus within the current activity.
  let speaking = null, speakerButton;
  function resetSpeaker() {
    if (!speakerButton) return;
    document.querySelector(".voice-caption")?.remove();
    speakerButton.innerHTML = icon("Volume2") + "よみあげ";
    speakerButton.removeAttribute("aria-pressed");
    speakerButton.setAttribute("aria-pressed","false");
    speakerButton = null;
  }
  function guideCaption(clip, id, button) {
    const key=id<0?"WorldCaptions":"Narration";
    const attach = () => {
      if (clip !== speaking || !window[key]?.[Math.abs(id)]) return;
      const label = document.createElement("p");
      label.className = "voice-caption";
      button.parentElement.after(label);
      const lines = window[key][Math.abs(id)];
      const update = () => {
        if (!label.isConnected) return;
        let line = 0;
        while (line + 1 < lines.length && lines[line + 1][0] <= clip.currentTime) line++;
        label.textContent = lines[line][1];
      };
      clip.addEventListener("timeupdate", update);
      update();
    };
    if (window[key]) return attach();
    let script = document.querySelector(`script[data-narration="${key}"]`);
    if (!script) {
      script = document.createElement("script");
      script.dataset.narration = key;
      script.src = id<0 ? "scripts/world-captions.js?v=14" : "scripts/narration.js?v=14";
      script.onerror = () => script.remove();
      document.head.append(script);
    }
    script.addEventListener("load", attach, { once: true });
  }
  function stopMedia() {
    const v = $("video", panel);
    if (v) {
      v.onpause = v.onplay = v.onended = null;
      v.pause();
    }
    if (speaking) {
      speaking.onended = speaking.onerror = null;
      speaking.pause();
      speaking = null;
      resetSpeaker();
    }
    sound.duck(false);
  }
  function show(kind, html, back) {
    stopMedia();
    if (!panel.open) restoreFocus = document.activeElement;
    dialogPage = kind;
    dialogBack = back;
    panel.className = "panel-" + kind;
    panel.innerHTML = `<div class="dialog-content">
 <button aria-label="とじる" autofocus data-go="close" class="circle close">${icon("X", 23)}</button>
 ${back ? `<button aria-label="もどる" data-go="back" class="circle back">${icon("ArrowLeft")}</button>` : ""}
 ${html}</div>`;
    if (["detail", "study", "zoom"].includes(kind)) {
      const controls = document.createElement("div");
      controls.className = "reader-controls";
      $(".dialog-content", panel).prepend(controls);
      controls.append(...$$(".circle.close, .circle.back", panel));
    }
    if (!panel.open) panel.showModal();
    panel.scrollTop = 0;
    $(".close", panel).focus({ preventScroll: true });
    fx.travel($(".dialog-content", panel));
  }
  function dismiss(navigating = false) {
    stopMedia();
    if (!navigating && location.hash.startsWith("#heritage-")) history.replaceState(null, "", "#catalogue");
    if (!navigating && /^#study-\d+$/.test(location.hash)) {
      history.replaceState(null, "", "#home");
      voyage.navigation("home");
    }
    panel.close();
    panel.innerHTML = "";
    dialogPage = "";
    sound.scene(page.startsWith("mission") ? "quiz" : ["ranking", "adventure"].includes(page) ? "world" : page);
    if (page === "home") list();
    if (page === "book") notebook();
    if (page === "world") window.updateWorldStamps(abroad, has);
    if (page === "theater") theater();
    if (page === "quiz") quizHub();
    if (restoreFocus?.isConnected) restoreFocus.focus({ preventScroll: true });
    else if (restoreFocus?.dataset?.id) {
      const { go, id } = restoreFocus.dataset;
      $(`[data-go="${go}"][data-id="${id}"]`, root)?.focus({
        preventScroll: true,
      });
    }
  }
  panel.addEventListener("cancel", (e) => {
    e.preventDefault();
    if (dialogPage === "zoom") {
      dialogBack?.();
      return;
    }
    if (panel.classList.contains("movie-wide")) {
      $(".play-wide", panel).click();
      return;
    }
    dismiss();
  });
  panel.addEventListener("click", (e) => {
    if (e.target !== panel) return;
    const r = panel.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dismiss();
  });
  function showPlace(id, back) {
    const s = reader(id), f = filmFor(s.id);
    if (s.uid) atlas.mark("seen",s); else earn("seen",s.id);
    sound.scene(s.nature ? "forest" : "book");
    const already = atlas.has("stamps",s);
    show(
      "detail",
      `<div class="place${s.uid?" wh-lesson":""}">
 <div class="place-art">
 ${book.gallery(s, "detail")}
 <div class="meta">${siteBadge(s)}<span>${s.year}年 とうろく</span></div>
 <h2 id="panelTitle" style="--title-length:${s.name.length}">${title(s)}</h2>
 <div class="address">${icon("MapPin", 20)}${escaped(s.where)} ${!back && !s.uid ? `<button class="on-map" data-go="locate" data-id="${s.id}">ちずで見る</button>` : ""}</div>
 <button class="open-study" data-go="study" data-id="${s.id}">
   ${icon("NotebookTabs", 28)}<span>もっと くわしく<small>${s.id === 28 ? "断面図で中の部屋を見てみよう" : "大きさ・広さ・ふしぎを しらべる"}</small></span>${icon("ChevronRight")}
 </button>
 <div class="watch-buttons">
 ${f ? button("watch", "30びょう アニメ", "CirclePlay", "tomato-btn", s.id) : ""}
 ${s.uid ? `<a class="btn outline" href="#globe-${s.uid}">${icon("Globe",18)}地球儀で見る</a>` : button("youtube", "YouTube で 見る", "ExternalLink", "outline", s.id)}
 </div>
 </div>
 <div class="place-text">
 <div class="tools">${s.uid ? atlas.favorite(s) : heart(s)}${button("speak", "よみあげ", "Volume2", "soft", s.id)}</div>
 <h3>${lessonText(s,s.lead)}</h3>
 <p class="story">${lessonText(s,s.story)}</p>
 <div class="tip">${icon("Lightbulb", 26)}<p>${lessonText(s,s.hint)}${!s.uid && /えの 中|えを 見て/.test(s.hint) ? '<small class="illustration-hint">「イラスト」を おして みよう。</small>' : ""}</p></div>
 ${back ? button("back", "クイズに もどる", "ArrowLeft", "sunny") : button("challenge", already ? "もう一ど クイズ" : "クイズに ちょうせん！", "CircleQuestionMark", "sunny", s.id)}
 ${s.uid && !back ? button("wh-facts","国・種類・登録年の クイズ","Earth","soft trail-extra",s.id) : !back && page !== "mission" ? `<a class="trail-extra" href="#mission-${s.id}">${icon("Flag",18)}ここで ミッションに ちょうせん${icon("ChevronRight",16)}</a>` : ""}
 <p class="voice-credit">よみあげ　${s.uid ? out("movies/src/MEI-LICENSE.txt","HTS Voice Mei ／ MMDAgent Project Team") : "VOICEVOX Nemo（女声6）"}</p>
 ${atlas.registration(s.uid ? s : library.byLesson.get(s.id))}
 </div>
 </div>`,
      back,
    );
  }
  function speak(id, b) {
    const initialLabel = icon("Volume2") + "よみあげ";
    if (speaking) {
      stopMedia();
      b.innerHTML = initialLabel;
      return;
    }
    // Use the same recording on phones and computers.
    const clip = new Audio(id<0 ? "voices/world/"+(-id)+".m4a" : "voices/"+id+".m4a");
    speaking = clip;
    speakerButton = b;
    b.setAttribute("aria-pressed", "true");
    guideCaption(clip, id, b);
    sound.duck(true);
    b.innerHTML = icon("Pause") + "とめる";
    const done = (failed = false) => {
      if (speaking !== clip) return;
      clip.onended = clip.onerror = null;
      speaking = null;
      sound.duck(false);
      resetSpeaker();
      b.innerHTML = failed ? icon("Volume2") + "もう一ど きく" : initialLabel;
    };
    clip.onended = () => done();
    clip.onerror = () => done(true);
    clip.play().catch(() => done(true));
  }
  // Keep the controls below the image. Even a paused frame should be readable.
  function movieControls(video) {
    const screen = video.parentElement;
    const play = $(".play-toggle", screen);
    const volume = $(".play-volume", screen);
    const wide = $(".play-wide", screen);
    const close = $(".play-close", screen);
    const slider = $("input", screen);
    const clock = $(".play-time", screen);
    const stamp = (t) => "0:" + String(Math.floor(t)).padStart(2, "0");
    const update = () => {
      const t = video.currentTime;
      slider.value = t;
      slider.setAttribute("aria-valuetext", Math.floor(t) + "びょう");
      clock.textContent = stamp(t) + " / 0:30";
    };
    const refresh = () => {
      const stopped = video.paused || video.ended;
      play.innerHTML = icon(stopped ? "Play" : "Pause", 21);
      play.setAttribute("aria-label", video.ended ? "もう一ど 見る" : stopped ? "さいせい" : "とめる");
      volume.innerHTML = icon(video.muted ? "VolumeX" : "Volume2", 21);
      volume.setAttribute("aria-label", video.muted ? "音を 出す" : "音を けす");
    };
    for (const event of ["play", "pause", "ended", "volumechange"]) {
      video.addEventListener(event, refresh);
    }
    video.ontimeupdate = update;
    play.onclick = video.onclick = () => {
      if (video.paused || video.ended) video.play().catch(refresh);
      else video.pause();
    };
    slider.oninput = () => {
      video.currentTime = Number(slider.value);
      update();
    };
    volume.onclick = () => { video.muted = !video.muted; };
    // A native fullscreen element only shows its own descendants. Keep the
    // same exits inside it for phones that expand the dialog in-page, too.
    const isWide = () => document.fullscreenElement === screen || screen.classList.contains("expanded");
    function syncSize() {
      if (!screen.isConnected) return;
      const big = isWide();
      if (big === panel.classList.contains("movie-wide")) return;
      panel.classList.toggle("movie-wide", big);
      wide.setAttribute("aria-label", big ? "小さく する" : "大きく 見る");
      panel.scrollTop = 0;
      wide.focus({ preventScroll: true });
    }
    screen.addEventListener("fullscreenchange", syncSize);
    async function shrink() {
      screen.classList.remove("expanded");
      if (document.fullscreenElement === screen) {
        try {
          await document.exitFullscreen();
        } catch {
          // The browser may already be handling an exit or a rotation.
          // The close button must still be able to dismiss this player.
        }
      }
      syncSize();
    }
    wide.onclick = async () => {
      if (isWide()) return shrink();
      if (document.fullscreenEnabled && screen.requestFullscreen) {
        try {
          await screen.requestFullscreen();
          syncSize();
          return;
        } catch {
          // The same full-viewport layout works without the Fullscreen API.
        }
      }
      if (!screen.isConnected) return;
      screen.classList.add("expanded");
      syncSize();
    };
    close.onclick = async () => {
      video.pause();
      await shrink();
      if (screen.isConnected) dismiss();
    };
    video.controls = false;
    refresh();
    update();
  }
  function watch(id, back, playNow = true) {
    const f = filmFor(id);
    const site = byId(id);
    const shelf = $$(".film-card [data-go=watch]", root).map((b) => Number(b.dataset.id));
    const order = shelf.includes(id) && shelf.length > 1 ? shelf
      : page === "world" ? abroad.map((s) => s.id) : films.map((film) => film.id);
    const nextId = order[(order.indexOf(id) + 1) % order.length];
    sound.scene("theater");
    show(
      "movie",
      `<div class="cinema">
 <h2 id="panelTitle"><span>${title(site)}</span>${escaped(f.title)}</h2>
 <div class="film-screen">
 <button type="button" class="play-close">${icon("X", 24)}とじる</button>
 <video controls playsinline preload="metadata" poster="movies/${f.file}.webp" src="movies/${f.file}.mp4?v=4" aria-label="${escaped(f.title)}">このブラウザでは さいせいできないよ。</video>
 <div class="play-strip" role="group" aria-label="アニメの そうさ">
   <button class="play-toggle" aria-label="さいせい">${icon("Play",21)}</button>
   <input type="range" min="0" max="30" step="0.1" value="0" aria-label="見る ところ">
   <span class="play-time">0:00 / 0:30</span>
   <button class="play-volume" aria-label="音を けす">${icon("Volume2",21)}</button>
   <button class="play-wide" aria-label="大きく 見る">
     <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="2.6" aria-hidden="true">
       <path class="enlarge" d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>
       <path class="reduce" d="M3 9h6V3m6 0v6h6m0 6h-6v6m-6 0v-6H3"/>
     </svg>
     <span>小さく</span>
   </button>
 </div>
 </div>
 <div class="film-details">
   <small>声　VOICEVOX Nemo</small>
   <span class="film-state" role="status">${has("films", id) ? "見たよ！" : ""}</span>
   ${heart(site)}
 </div>
 <div class="movie-after">
   ${button("open-model", "3Dで ためす", "Binoculars", "outline", id)}
   ${button("site", "ずかんで よむ", "BookOpen", "outline", id)}
   ${button("challenge", "クイズに ちょうせん", "CircleQuestionMark", "sunny", id)}
   <button class="btn tomato-btn" data-go="film-next" data-id="${nextId}" aria-label="つぎの どうが　${byId(nextId).kana}">つぎの どうが${icon("ArrowRight", 21)}</button>
 </div>
 </div>`,
      back,
    );
    const video = $("video", panel);
    movieControls(video);
    video.onplay = () => sound.duck(true);
    video.onpause = () => sound.duck(false);
    video.onended = () => {
      earn("films", id);
      sound.duck(false);
      $(".film-state", panel).textContent = "さいごまで 見たよ！";
      fx.burst($(".movie-after", panel), 14, "star");
    };
    video.onerror = () => {
      if (!video.isConnected) return;
      sound.duck(false);
      $(".film-state", panel).textContent = "どうがを よみこめなかったよ。";
    };
    if (playNow) video.play().catch(() => {
      if (video.isConnected) sound.duck(false);
    });
  }
  function youtube(id, back) {
    const s = byId(id);
    show(
      "confirm",
      `<div class="paper">
 ${mascot}
 <h2 id="panelTitle">YouTube に いくよ</h2>
 <p>おうちの 人と いっしょに 見よう！<br>こうこくや ほかの どうがも 出るよ。</p>
 <div class="source-video"><strong>${escaped(s.youtube.title)}</strong><small>${escaped(s.youtube.channel)}</small></div>
 <div class="actions">${button(back ? "back" : "close", "もどる", "ArrowLeft", "outline")}
 <a target="_blank" class="btn tomato-btn" rel="noopener noreferrer" href="${s.youtube.url}">${icon("ExternalLink", 19)}どうがをひらく</a></div></div>`,
      back,
    );
  }
  function quizHub() {
    root.innerHTML = `<section class="wrap inner">${header("たんけんクイズ", "しゃしんを よく 見て、3つの こたえから えらぼう！", "CircleQuestionMark", "purple")}
 ${explore.links(true)}
 <div class="playground"><div class="quiz-options">${[
   ["world", "Earth", `がいこくの ${travelCount}もん`, "海を こえて クイズの たびへ！"],
   ["any", "Dices", "おまかせ 5もん", "日本と せかいの たからものから 出るよ。"],
   ["nature", "Trees", "しぜんの 5もん", "森や しまの ふしぎを 見つけよう。"],
   [
     "culture",
     "Landmark",
     "ぶんかの 5もん",
     "むかしの 人の くふうが わかるかな？",
   ],
   ["mixed", "Earth", "ふくごうの 5もん", "ぶんかと しぜん、どちらも すごい！"],
   ["photo", "Camera", "しゃしんあて 5もん", "しゃしんを 見て、なまえを あてよう！"],
 ]
   .map(
     ([key, i, name, sub]) =>
       `<button class="course ${key}" data-go="round" data-key="${key}"><span>${icon(i, 32)}</span><div><h2>${name}</h2><p>${sub}</p></div>${icon("ChevronRight")}</button>`,
   )
   .join("")}</div>
 <div class="quiz-side">${mascot}<h2>スタンプ ${record.stamps.length + record.atlas.stamps.length} / ${library.entries.length}</h2><p>世界遺産図鑑では、全${library.entries.length.toLocaleString("ja-JP")}件のクイズに挑戦できるよ。</p><a class="btn soft" href="#catalogue">図鑑を開く</a>${button("book", "スタンプちょう", "Stamp", "sunny")}</div></div></section>`;
  }
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  function factRound(id) {
    const s=reader(id), labels={culture:"文化遺産",nature:"自然遺産",mixed:"複合遺産"};
    function prompt(question,answer,values,why,hint) {
      return {...s,question,why,hint,options:[answer,...shuffle([...new Set(values)].filter(v=>v!==answer)).slice(0,2)]};
    }
    const deck=[
      prompt("どの 種類の 世界遺産かな？",labels[s.type],Object.values(labels),s.story,"ずかんで、とうろくされた 年の 左に ある マークを 見てね。"),
      prompt("世界遺産に なった 年は？",s.year+"年",library.entries.map(v=>v.year+"年"),s.year+"年に 世界遺産に なったよ。","ずかんの「もっと くわしく」で 数字を 調べてみよう。")
    ];
    if(s.country!=="XX") {
      const pool=Object.keys(library.countries).filter(c=>c!=="XX" && !s.codes.includes(c));
      deck.unshift(prompt(s.codes.length>1?"いっしょに 守る 国の 一つは どこ？":"どの 国に ある？",
        library.countries[s.country],pool.map(c=>library.countries[c]),s.pref+" に あるよ。","ずかんの 地図の ピンの 横に、国の 名前が あるよ。"));
    }
    session={key:"facts",id,deck,i:0,score:0,earned:0,single:false};
    ask();
  }
  function start(key, id) {
    if (key==="facts") return factRound(id);
    const single = key === "one";
    const deck = single
      ? [reader(id)]
      : shuffle(
          quizSites.filter((s) =>
            key === "world" ? s.country : ["culture", "nature", "mixed"].includes(key) ? kind(s) === key : true,
          ),
        )
          .sort(
            (a, b) => Number(atlas.has("stamps", a)) - Number(atlas.has("stamps", b)),
          )
          .slice(0, 5);
    session = { key, deck, single, i: 0, score: 0, earned: 0 };
    ask();
  }
  function ask(resume = false) {
    sound.scene("quiz");
    session.seeking = null;
    const { deck, single, i, key } = session;
    const s = deck[i];
    const photo = key === "photo";
    if (!resume) {
      session.answered = false;
      session.wrong = [];
      const opts = photo
        ? shuffle([
            s,
            ...shuffle(quizSites.filter((o) => o.id !== s.id && o.kana!==s.kana)).slice(0, 2),
          ])
        : s.uid ? shuffle(s.options) : s.options;
      session.choices = photo ? opts.map((o) => o.kana) : opts;
      session.right = photo ? opts.indexOf(s) : s.uid ? opts.indexOf(s.options[0]) : s.correct;
    }
    const question = photo ? "この しゃしんの ばしょは どこ？" : lessonText(s,s.question);
    const cloze = !photo && s.uid && key !== "facts";
    show(
      "quiz",
      `<div class="task${s.uid?" wh-task":""}">
 <div class="step">${single ? "たんけんクイズ" : `だい ${i + 1} もん / ${deck.length} もん`}</div>
 <div class="quiz-columns">
  <div class="quiz-figure"><img src="${s.image}" alt="${photo ? "この ばしょは どこかな？" : s.kana}">
  <h3>${photo ? "どこかな？" : title(s)}</h3>
  ${button("hint", "ずかんを よむ", "BookOpen", "soft", s.id)}</div>
  <div class="qa"><h2 id="panelTitle">${cloze ? `<small>【 ？ 】に 入る ことばは？</small>${question.replace("【 ？ 】",'<span class="gap">【 ？ 】</span>')}` : question}</h2>
  <div class="options">${session.choices.map((text, k) => `<button data-go="answer" data-id="${k}"><b>${k + 1}</b><span>${lessonText(s,text)}</span></button>`).join("")}</div>
  <div class="feedback" aria-live="polite"></div></div>
 </div>
 </div>`,
      single || key==="facts" ? () => showPlace(s.id) : null,
    );
    session.wrong.forEach((k) => wrongMark(k));
  }
  function wrongMark(k) {
    const el = $$(".options button", panel)[k];
    el.disabled = true;
    el.classList.add("wrong");
    $("b", el).innerHTML = icon("X", 18);
  }
  function answer(k) {
    const { deck, single, i, key, right } = session;
    if (session.answered || session.wrong.includes(k)) return;
    const s = deck[i];
    const feedback = $(".feedback", panel);
    if (k !== right) {
      session.wrong.push(k);
      wrongMark(k);
      sound.play("retry");
      feedback.innerHTML = `<p>おしい！ ${lessonText(s,session.wrong.length === 1 || key === "facts" ? s.hint : s.lead)}</p>
        ${s.uid ? button("hint","ずかんで しらべる","BookOpen","soft",s.id) : button("open-model","3Dで しらべる","Binoculars","soft",s.id)}`;
      return;
    }
    session.answered = true;
    $(".adv-resume", root)?.remove();
    if (!session.wrong.length) session.score++;
    const fresh = s.uid ? atlas.mark("stamps",s) : earn("stamps", s.id);
    if (fresh) session.earned++;
    sound.play(fresh ? "stamp" : "correct");
    const b = $$(".options button", panel)[k];
    b.classList.add("right");
    $("b", b).innerHTML = icon("Check", 20);
    $$(".options button", panel).forEach((btn) => (btn.disabled = true));
    const caption = key === "photo" ? s.lead : s.why;
    feedback.innerHTML = `<div class="win">${icon("BadgeCheck", 24)}${fresh ? "せいかい！ スタンプ ゲット！" : "せいかい！"}</div><p>${lessonText(s,caption)}</p>
 ${single ? button("book", "スタンプを 見る", "Stamp", "sunny") : button("next", i + 1 < deck.length ? "つぎの もんだい" : "けっかを 見る", "ArrowRight", "primary")}`;
    $("[data-go=hint]", panel).hidden = true;
    fx.burst(b, s.id === 7 ? 0 : 36);
    feedback.scrollIntoView({
      block: "nearest",
      behavior: fx.reduced.matches ? "instant" : "smooth",
    });
    $("button", feedback).focus({ preventScroll: true });
  }
  function next() {
    if (!session.answered) return;
    session.i++;
    if (session.i < session.deck.length) {
      sound.play("page");
      ask();
      return;
    }
    record.wins++;
    save();
    sound.play("finish");
    show(
      "result",
      `<div class="paper"><div class="winner">${icon("Trophy", 62, "#ffdb44")}</div>
 <h2 id="panelTitle">${session.deck.length}もん クリア！</h2>
 <p>1かいで せいかいしたのは <b>${session.score}</b> もん。<br>あたらしい スタンプは <b>${session.earned}</b> こだよ！</p>
 <div class="prizes">${(session.key==="facts" ? session.deck.slice(0,1) : session.deck).map((s) => `<img src="${s.image}" alt="${s.kana}">`).join("")}</div>
 <div class="actions">${`<button class="btn outline" data-go="round" data-key="${session.key}">${icon("RotateCw")}もう一ど あそぶ</button>` + button("book", "スタンプちょう", "Stamp", "sunny")}</div></div>`,
    );
    fx.burst($(".winner", panel), 64);
  }

  function about() {
    show(
      "about",
      `<div class="paper">
 ${mascot}<h2 id="panelTitle">世界遺産って なあに？</h2>
 <p>ぼくは しば犬の ポチ！<br>せかいいさんは、せかいのみんなで みらいに のこしたい たからものの ことだよ。</p>
 <div class="two-types">
 <div>${siteBadge({ nature: false })}<h3>ぶんかいさん</h3><p>人が つくった おしろや おてら、くらしの あと など。日本には 22けん！</p></div>
 <div>${siteBadge({ nature: true })}<h3>しぜんいさん</h3><p>めずらしい 生きものが すむ 森や しま など。日本には 5けん！</p></div></div>
 <p class="about-mixed">${siteBadge({mixed:true})} ぶんか と しぜん、りょうほうが すごい ばしょを「ふくごういさん」と いうよ。ペルーの マチュ・ピチュを 見てみよう！</p>
 ${button("random", "一つ 見てみよう！", "Compass", "sunny")}</div>`,
    );
  }
  function sources() {
    show(
      "sources",
      `<div class="paper info">
 <h2 id="panelTitle">おうちの方へ</h2>
 <p>写真を見て「どこが気になる？」と聞いてみてください。「もっと くわしく」で大きさを比べ、クイズで確かめる遊び方がおすすめです。</p>
 <h3>探検の表紙と展示</h3>
 <p>旅の表紙と展示イラストは画像生成を用いた学習用の表現です。建物の細部、縮尺、部屋の位置や光の当たり方などは実物と異なります。実写写真と各地の出典は図鑑で確認できます。</p>
 <p>${out("images/planet-credits.md","地球の衛星画像")} ・ ${out("fonts/Mincho-LICENSE.txt","Noto Serif CJK JP")}</p>
 <h3>3Dたんけん</h3>
 <p>形や動きは仕組みを学ぶための模型です。地形、縮尺、歴史的な姿、音の演出は実物と異なります。資料は各図鑑の「もっと くわしく」で確認できます。AR・VRは対応機器で保護者と安全な場所で使ってください。モデル写真やメモは端末内に保存されます。共用端末のプロフィールはパスワードで保護されていません。</p>
 <p>ポチの案内は端末内で教材を検索します。対応ブラウザでは選択時だけ内蔵AIで候補を並べ替えます。配布用のコースURLやQRコードに、メモや写真は含みません。</p>
 <p>${out("panoramas/LICENSE.txt","360°写真の出典")} ・ ${out("scripts/vendor/three-LICENSE.txt","Three.js")} ・ ${out("scripts/qrcode-LICENSE.txt","QR Code Generator")}</p>
 <h3>掲載内容</h3>
 <p>ユネスコ世界遺産センターの2026年12月の一覧にある1,273件を収録。文化遺産991件、自然遺産240件、複合遺産42件です。国をまたぐ遺産は1件として数え、地球儀は代表地点を示します。エルサレムはユネスコの区分に合わせて別に表示しています。日本語名には独自の訳や略称を含みます。</p>
 <p>UNESCO, World Heritage List (CC BY-SA 4.0) を日本語に翻訳・編集。${out("heritage-sources.html","登録情報の出典と利用条件")} ・ ${out("https://whc.unesco.org/en/list/","ユネスコの一覧")}</p>
 <h3>実写写真と広さの比較</h3>
 <p>${out("photos.html","3D探検の写真246点")} ・ ${out("world-photos.html","追加した画像1,143点の出典と利用条件")}。衛星写真や歴史資料を含みます。登録範囲の面積を確認できた1,172件で広さを比べられます。</p>
 <p>画像生成やプログラムによるイラストとアニメは学習用のイメージです。建物の形、景色の組み合わせや縮尺は実際と異なります。首里城はかつての姿を描いています。</p>
 ${out("https://www.bunka.go.jp/seisaku/bunkazai/shokai/sekai_isan/ichiran/index.html", "文化庁「日本の世界遺産一覧」")}
 <h3>動画・音声・記録</h3>
 <p>追加の1,143件は Open JTalk と HTS Voice “Mei” で読み上げを作成しました。MMDAgent Project Team（名古屋工業大学）／ ${out("https://creativecommons.org/licenses/by/3.0/","CC BY 3.0")}・${out("movies/src/MEI-LICENSE.txt","ライセンス")}。話速と声の高さを調整しています。合成音声には読み違いが含まれることがあります。</p>
 <p>海外の動画には英語などの作品もあります。YouTube は確認画面から外部サイトを開きます。広告や関連動画が表示されるため、大人の方と一緒にご覧ください。図鑑全件に読み上げがあります。3D探検の${places.length}件には字幕付きの30秒アニメもあります。再生ボタンを押すと音声が流れます。図鑑の解説は、耳で聞いてわかりやすいように一部言いかえています。</p>
 <p>お気に入り、読んだ場所、スタンプ、視聴やクイズの記録、ミッションの星はこのブラウザに保存します。端末間の同期はありません。</p>
 <h3>7つのランキング</h3>
 <p>国別登録数では、複数の国がいっしょに登録した遺産を各国に1件ずつ数えます。国別の区分がないエルサレム旧市街とその城壁群は、この集計から除いています。${out("heritage-sources.html#countries","国別の数え方と出典")}</p>
 <p>図鑑の中で数値が分かるものを比べます。広さは登録面積、登録年は最初に世界遺産に登録された年です。高さ・標高・長さ・横幅は、各遺産の見どころから項目ごとに一例を選びました。写真と測定対象が異なることがあります。高さは下から上、標高は海面からの高さです。概数も含めて表示値で順位を決め、範囲や下限だけの値は除いています。</p>
 <h3>制作・クレジット</h3>
 <p>オリジナル音楽「ちいさな旅じたく」。アニメのナレーションと図鑑の読み上げには ${out("https://voicevox.hiroshiba.jp/nemo/", "VOICEVOX Nemo")}（女声6）を使用しました。</p>
 <p>地図は ${out("https://www.naturalearthdata.com/", "Natural Earth")}、書体は Zen Maru Gothic と Mochiy Pop One、アイコンは Lucide を使用しました。</p>
 </div>`,
    );
  }
  function favorite(id, b) {
    const wanted = !has("hearts", id);
    if (wanted) {
      earn("hearts", id);
      sound.play("heart");
      fx.burst(b, 12, "star");
    } else {
      record.hearts = record.hearts.filter((i) => i !== id);
      save();
      sound.play("tap");
    }
    $$(`[data-go="heart"][data-id="${id}"]`).forEach((el) =>
      el.setAttribute("aria-pressed", wanted),
    );
    if (!panel.open && page === "book") notebook();
    if (!panel.open && page === "home" && category === "heart") list();
  }
  function setSearch(open) {
    const field = $(".searchbox");
    currentPage=0;
    field.hidden = !open;
    if (open) $("input", field).focus();
    else {
      query = $("input", field).value = "";
      list();
    }
    filters();
    if (!open) $(".finder").focus();
  }
  function detailReturn(id) {
    if (dialogPage !== "detail") return null;
    const previous = dialogBack;
    return () => showPlace(id, previous);
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (!b) return;
    const { go: action, key } = b.dataset;
    const id = Number(b.dataset.id);
    if (
      !["answer", "heart", "next", "speak", "close", "map", "random"].includes(
        action,
      )
    )
      sound.play("tap");
    switch (action) {
      case "close":
        sound.play("close");
        if (dialogPage === "zoom") dialogBack?.();
        else dismiss();
        break;
      case "back":
        dialogBack?.();
        break;
      case "top":
        window.scrollTo({
          top: 0,
          behavior: fx.reduced.matches ? "instant" : "smooth",
        });
        break;
      case "book":
        bookTab = "stamps";
        go("book");
        break;
      case "world":
        go("world");
        break;
      case "locate":
        focusPlace = id;
        go(byId(id).country ? "world" : "map");
        break;
      case "map":
        go("map");
        break;
      case "wh-prev": turnPage(currentPage-1); break;
      case "wh-next": turnPage(currentPage+1); break;
      case "heritage": atlas.open(id); break;
      case "wh-heart":
        atlas.toggle(id);
        if (!panel.open && page==="book") notebook();
        if (!panel.open && page==="home" && category==="heart") list();
        break;
      case "filter":
        currentPage=0;
        category = key;
        filters();
        list();
        (b.isConnected ? b : $(".filters [aria-pressed=true]"))?.focus({ preventScroll: true });
        break;
      case "search":
        setSearch($(".searchbox").hidden);
        break;
      case "clear":
        setSearch(false);
        break;
      case "all":
        resetCatalogue();
        if (page === "home") {
          home();
          $(".book-title").scrollIntoView({block:"center"});
        } else go("catalogue");
        break;
      case "site":
        showPlace(id);
        break;
      case "random": {
        const options=panel.open ? shelf : filtered;
        if (!options.length) { notify("条件を変えて、もう一度さがそう");break; }
        const unseen=options.filter(s=>!atlas.has("seen",s));
        sound.play("travel");
        atlas.open(shuffle(unseen.length ? unseen : options)[0].uid);
        break;
      }
      case "study":
        book.study(reader(id), detailReturn(id));
        break;
      case "open-model":
        if (dialogPage === "quiz") session.seeking = id;
        if (location.hash === "#explore-"+id) {
          dismiss();
          if (session?.seeking === id) navigate();
        }
        else go("explore-"+id);
        break;
      case "photo":
        book.swap(byId(id), b);
        break;
      case "magnify":
        book.magnify(b);
        break;
      case "zoom": {
        const previous = dialogBack;
        const scroll = panel.scrollTop;
        const studying = dialogPage === "study";
        book.zoom(reader(id), () => {
          if (studying) book.study(reader(id), previous);
          else showPlace(id, previous);
          panel.scrollTop = scroll;
          $(".photo-view", panel)?.focus({ preventScroll: true });
        }, studying);
        break;
      }
      case "heart":
        favorite(id, b);
        break;
      case "tab":
        bookTab = key;
        notebook();
        break;
      case "youtube":
        youtube(id, detailReturn(id));
        break;
      case "watch":
        watch(id, detailReturn(id));
        break;
      case "film-source":
      case "film-filter":
        theater(action, key);
        break;
      case "film-next":
        watch(id, dialogBack, false);
        break;
      case "speak":
        speak(id, b);
        break;
      case "challenge":
        if (session?.seeking === id && !session.answered) ask(true);
        else start("one", id);
        break;
      case "wh-facts": factRound(id); break;
      case "round":
        start(key,session?.id);
        break;
      case "hint":
        session.seeking = id;
        showPlace(id, () => ask(true));
        break;
      case "answer":
        answer(id);
        break;
      case "next":
        next();
        break;
      case "about":
        about();
        break;
      case "sources":
        sources();
        break;
    }
  });
  document.addEventListener("keydown", (e) => {
    if (
      e.key === "Escape" &&
      !panel.open &&
      !$("#contents").open &&
      page === "home" &&
      !$(".searchbox").hidden
    )
      setSearch(false);
  });
  navigate();
})();
