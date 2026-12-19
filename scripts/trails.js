"use strict";
/* 同じ図鑑の写真・クイズ・資料を使う。国境をまたぐ遺産は地図と同じ代表国で数える。 */
window.makeTrails = function ({
  root, places, icon, showPlace, byId, title, book, escaped, shuffle,
  save, record, earn, fx, sound, canSave,
}) {

  const details = s => window.STUDY[s.id];
  const area = s => details(s).area?.ha;
  const code = s => s.country || "JP";
  const country = s => s.country ? escaped(s.pref) : "日本";
  const flag = s => `<span aria-hidden="true" class="tr-flag">${String.fromCodePoint(
    ...[...code(s)].map(c => 127397 + c.charCodeAt(0)),
  )}</span>`;
  const amount = n => n.toLocaleString("ja-JP", { maximumFractionDigits: 8 });
  const pic = (s, eager = false) => `<img ${eager ? "" : 'loading="lazy"'} decoding="async" src="${s.image}" alt="">`;
  const back = (to, label) => `<a class="tr-back" href="#${to}">${icon("ArrowLeft",18)}${label}</a>`;
  const home = back("home", "ずかんへ");
  const stage = s => record.trails[s.id] || 0;
  const done = s => stage(s) === 3;
  const total = () => places.reduce((sum,s) => sum + stage(s),0);
  const nations = [...new Set(places.map(code))];
  const stamps = () => nations.filter(c => places.filter(s => code(s) === c).every(done)).length;
  const stars = (n) => `<span class="tr-stars" aria-label="星 ${n}こ">${[1,2,3].map(i =>
    `<i class="${i <= n ? "lit" : ""}">${icon("Star",19,i <= n ? "#ffd836" : "#fff")}</i>`
  ).join("")}</span>`;
  function links(single = false) {
    return `<div class="tr-links ${single ? "tr-single" : ""}">
      ${single ? "" : `<a href="#ranking"><span>${icon("Trophy",30,"#ffe271")}</span>
        <div>広さランキング<small>いちばん 広いのは どこ？</small></div>${icon("ChevronRight",20)}</a>`}
      <a href="#missions"><span>${icon("Compass",30,"#91f5d5")}</span>
        <div>国べつミッション<small>星を あつめよう！　${total()} / ${places.length*3}</small></div>${icon("ChevronRight",20)}</a>
    </div>`;
  }
  const chips = (action, labels, active) => labels.map((label,i) =>
    `<button data-tr="${action}" data-n="${i}" aria-pressed="${i===active}">${label}</button>`
  ).join("");

  // Use numeric hectares. An unknown area is never ranked as zero.
  const groups = [
    ["ぜんぶ", () => true], ["日本", s => !s.country], ["がいこく", s => !!s.country],
    ["しぜん", s => s.nature || s.mixed], ["ぶんか", s => !s.nature || s.mixed],
    ["ふくごう", s => s.mixed],
  ];
  let filter = 0, reverse = 0;
  const comparable = places.filter(s => Number.isFinite(area(s)) && area(s)>0);
  const missing = places.filter(s => !comparable.includes(s));
  const omission = `<details class="tr-note">
    <summary>どうして ${missing.length}けんは 入っていないの？</summary>
    <p>世界遺産に とうろくした はんいの 広さが たしかめられなかったよ。たてものや にわだけの 広さとは、くらべられないんだ。</p>
    <div>${missing.map(s => `<button data-go="site" data-id="${s.id}">${title(s)} ${icon("ChevronRight",14)}</button>`).join("")}</div>
  </details>`;
  function rankList() {
    const list = comparable.filter(groups[filter][1])
      .sort((a,b) => (area(b)-area(a))*(reverse ? -1 : 1) || a.id-b.id);
    let rank = 0;
    return list.map((s, i) => {
      if (!i || area(list[i-1]) !== area(s)) rank = i+1;
      const unit = area(s) / 100;
      return `<li class="tr-ranked ${i<3 ? "tr-best" : ""}">
        <button data-go="site" data-id="${s.id}">
          <span class="tr-rank" data-rank="${rank}">${rank<=3 ? icon("Crown",17,"currentColor") : ""}${rank}<small>位</small></span>
          ${pic(s,i<3)}
          <span class="tr-name"><small>${flag(s)}${country(s)}</small>${title(s)}</span>
          <span class="tr-amount">${amount(area(s))} <small>ha</small><small>${amount(unit)} km²</small></span>
          ${icon("ChevronRight",19)}
        </button>
      </li>`;
    });
  }
  function ranking() {
    root.innerHTML = `<section class="wrap inner tr-page tr-gold">
      ${home}
      <div class="tr-heading"><span>${icon("Trophy",35,"#ffe177")}</span>
        <h1>広さランキング</h1>
        <p>ずかんの ${places.length}けんの うち、${comparable.length}けんの<br>世界遺産に なった 土地や 海の 広さを くらべよう。</p>
      </div>
      <div class="tr-scale">${icon("Grid2x2",25)}<span><b>1 ha（ヘクタール）</b>は、たて 100 m、よこ 100 m の 正方形の 広さ。100 ha で 1 km² だよ。</span></div>
      <div class="tr-chips" role="group" aria-label="くらべる グループ">${chips("group",groups.map(g=>g[0]),filter)}</div>
      <div class="tr-order"><b aria-live="polite"></b><div role="group" aria-label="ならべかた">${chips("order",["広い じゅん","せまい じゅん"],reverse)}</div></div>
      <ol class="tr-ranking"></ol>
      ${omission}
      ${links(true)}
    </section>`;
    updateRanks();
  }
  function updateRanks() {
    const rows = rankList();
    root.querySelector(".tr-order b").textContent = rows.length+"けん";
    root.querySelector(".tr-ranking").innerHTML=rows.join("");
  }
  let region = 0, unfinished = false, query = "", round;
  const regions = ["ぜんぶ","日本",...window.tripRegions.map(r=>r.name)];
  function inRegion(s) {
    if (!region) return true;
    if (region === 1) return !s.country;
    return window.tripRegions[region-2].codes.includes(code(s));
  }
  const search = t => t.normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c =>
    String.fromCharCode(c.charCodeAt(0)-96)).replace(/[・\s]/g,"");
  function selected() {
    const q = search(query);
    return places.filter(s => (!unfinished || !done(s)) && inRegion(s)
      && search([country(s),s.pref,s.name,s.kana].join(" ")).includes(q));
  }
  function missions() {
    const count = places.filter(done).length;
    const n = total();
    root.innerHTML = `<section class="wrap inner tr-page tr-green">
      ${home}
      <div class="tr-heading"><span>${icon("Compass",35,"#91f5d5")}</span>
        <h1>国べつミッション</h1>
        <p>しゃしん・クイズ・すうじの 3もん！<br>星を 3つ あつめて、つぎの たびへ。</p>
      </div>
      <div class="tr-pass">
        <div><strong>${icon("Star",23,"#ffdb37")}${n} / ${places.length*3}</strong>
          <small>クリア　${count}けん ・ ${stamps()} / ${nations.length}か国</small>
          <progress aria-label="あつめた 星" value="${n}" max="${places.length*3}"></progress></div>
        ${n === places.length*3 ? `<b>${icon("Trophy")}ぜんぶ クリア！</b>` :
          `<a class="btn sunny" href="#mission-${(places.find(s=>stage(s)>0 && !done(s)) || places.find(s=>!done(s))).id}">${icon("Flag",19)}${n ? "たびを つづける" : "たびを はじめる"}</a>`}
      </div>
      <div class="tr-chips" role="group" aria-label="ちいき">${chips("region",regions,region)}</div>
      <div class="tr-finder"><label>${icon("Search",20)}<input type="search" maxlength="40" value="${escaped(query)}" aria-label="国や なまえを さがす" placeholder="国や なまえを さがす"></label>
      <button data-tr="todo" aria-pressed="${unfinished}">${icon("Check",18)}まだの ところ</button></div>
      <div class="tr-count" aria-live="polite"></div>
      <div class="tr-grid"></div>
      <p class="tr-small">国を またぐ ところは、ちずの 国から 入るよ。日本は 27けんで コンプリート！</p>
    </section>`;
    root.querySelector(".tr-finder input").addEventListener("input",e=>{
      query=e.currentTarget.value;
      updateTrips();
    });
    updateTrips();
  }
  function updateTrips() {
    const list = selected(), count = new Set(list.map(code)).size;
    root.querySelector(".tr-count").textContent = list.length ?
      `${count}か国の ${list.length}ミッション` : "見つからないよ。さがし方を かえてみよう！";
    root.querySelector(".tr-grid").innerHTML = list.length ? list.map((s,i) =>
      `<a class="tr-card" href="#mission-${s.id}">
        <div>${pic(s,i<4)}<b>${flag(s)}${country(s)}</b></div>
        <h2>${title(s)}</h2>
        <div class="tr-foot">${stars(stage(s))}<span>${done(s) ? icon("BadgeCheck",22,"#bdf6d7") : icon("ChevronRight",20)}</span></div>
      </a>`
    ).join("") : `<button class="btn soft" data-tr="reset">ぜんぶ 見る</button>`;
  }

  function questions(s) {
    // The numeric choices are all real observations for this site.
    const facts = shuffle(details(s).stats);
    const numbers = [...new Map(facts.map(pair => [pair[1],pair])).values()].slice(0,3);
    const [label, value] = numbers[0];
    const other = shuffle(places.filter(p=>p.id!==s.id && p.image!==s.image)).slice(0,2);
    return [
      { text: `${title(s)}は どの しゃしん？`,
        choices: shuffle([s,...other]).map(p => ({html:pic(p,true), correct:p.id===s.id})),
        note: book.read(details(s).photos[0].caption) },
      { text: escaped(s.question),
        choices: shuffle(s.options.map((opt,i) => ({html:escaped(opt),correct:i===s.correct}))),
        note: escaped(s.why) },
      { text: `${book.read(label)}は どれかな？`,
        choices: shuffle(numbers.map(([,v]) => ({html:book.read(v),correct:v===value}))),
        note: `${book.read(label)}は、${book.read(value)} だよ。` },
    ];
  }
  const topics = [["Camera","しゃしん"],["Lightbulb","クイズ"],["NotebookTabs","すうじ"]];
  function play(s) {
    round = {site:s, step:done(s) ? 0 : stage(s), questions:questions(s), solved:false};
    draw();
  }
  function draw() {
    const {site:s,step,questions} = round;
    const q = questions[step];
    const trail = `<div class="tr-path">${topics.map(([symbol,name],i)=>
      `<span class="${i===step ? "here" : i<step ? "passed" : ""}">${icon(i<step?"Check":symbol,18)}${name}</span>`).join("")}</div>`;
    root.innerHTML = `<section class="wrap inner tr-page tr-green tr-play">
      ${back("missions","ミッションへ")}
      <div class="tr-location">${flag(s)}${country(s)}<span>${stage(s)===3 ? "クリアずみ" : `${step+1} / 3 もん`}</span></div>
      <h1>${title(s)}</h1>
      ${trail}
      <div class="tr-board">
        <h2>${q.text}</h2>
        <div class="tr-choices ${step===0 ? "tr-snaps" : ""}">${q.choices.map(({html},i) =>
          `<button data-tr="answer" data-n="${i}" ${step===0 ? `aria-label="しゃしん ${i+1}"` : ""}>
            <b>${i+1}</b>${html}</button>`
        ).join("")}</div>
        <div class="tr-reply" role="status"></div>
        <div class="tr-actions"><button data-tr="hint">${icon("BookOpen",19)}${step===2?"すうじを しらべる":"ずかんで ヒント"}</button></div>
      </div>
      ${!canSave() ? "<p>この ブラウザでは 星を ほぞんできないよ。</p>" : ""}
    </section>`;
  }
  function answer(b,i) {
    const { site:s, step, questions, solved } = round;
    if (solved) return;
    const q=questions[step];
    const result=root.querySelector(".tr-reply");
    if (!q.choices[i].correct) {
      b.classList.add("miss");
      b.disabled = true;
      sound.play("retry");
      result.innerHTML = "おしい！ ヒントを 見て、もう一ど！";
      return;
    }
    round.solved = true;
    record.trails[s.id] = Math.max(stage(s),step+1);
    const stamp = step===1 && earn("stamps",s.id);
    save();
    b.classList.add("right");
    root.querySelectorAll(".tr-choices button").forEach(el=>el.disabled=true);
    sound.play(stamp?"stamp":"correct");
    fx.burst(b,28);
    result.innerHTML = `<strong>${icon("Star",22,"#ffde34")}せいかい！${stamp ? " スタンプも ゲット！" : ""}</strong>${q.note}`;
    const actions = root.querySelector(".tr-actions");
    actions.insertAdjacentHTML("afterbegin",`<button class="btn sunny" data-tr="next">${step===2?"ゴールへ":"つぎへ"}${icon("ArrowRight",19)}</button>`);
    actions.firstElementChild.focus({preventScroll:true});
    actions.scrollIntoView({block:"nearest"});
  }
  function finish() {
    const s = round.site;
    const pool = selected().filter(p=>!done(p));
    const next = pool[0] || places.find(p=>!done(p));
    const allDone = !next;
    root.innerHTML = `<section class="wrap inner tr-page tr-green tr-play">
      ${back("missions","ミッションへ")}
      <div class="tr-board tr-finish">
        <div>${pic(s,true)}<span>${icon("Trophy",44,"#ffdd38")}</span></div>
        ${stars(3)}
        <h1>${allDone ? "ぜんぶ クリア！":"ミッション クリア！"}</h1>
        <h2>${flag(s)}${country(s)}　${title(s)}</h2>
        <p>${allDone ? `${nations.length}か国で 星を ${total()}こ あつめたよ！` : `これで 星は ${total()}こ だよ！`}</p>
        <div class="tr-actions">
          ${next ? `<a class="btn sunny" href="#mission-${next.id}">つぎは ${country(next)}へ${icon("ArrowRight",18)}</a>` :
            `<a class="btn sunny" href="#book">${icon("Stamp",20)}スタンプを見る</a>`}
          <button data-tr="again">${icon("RotateCw",18)}もう一ど</button>
          <a href="#missions">えらびなおす</a>
        </div>
      </div>
    </section>`;
    fx.burst(root.querySelector(".tr-finish .tr-stars"),64);
    sound.play("finish");
  }
  function top() {
    root.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:"instant"});
  }
  root.addEventListener("click",e=>{
    const b=e.target.closest("[data-tr]");
    if (!b || !root.contains(b)) return;
    const {tr}=b.dataset, i=Number(b.dataset.n);
    if (tr === "answer") return answer(b,i);
    sound.play("tap");
    if (["group","order","region"].includes(tr)) {
      for(const choice of b.parentElement.querySelectorAll("button"))
        choice.setAttribute("aria-pressed", String(choice === b));
    }
    switch(tr){
      case "group": filter = i; updateRanks(); break;
      case "order": reverse = i; updateRanks(); break;
      case "region": region = i; updateTrips(); break;
      case "todo":
        unfinished = !unfinished;
        b.setAttribute("aria-pressed",String(unfinished));
        updateTrips();
        break;
      case "reset": query=""; region=0; unfinished=false; missions(); top(); break;
      case "hint":
        if (round.step===2) book.study(round.site,()=> showPlace(round.site.id));
        else showPlace(round.site.id);
        break;
      case "next":
        if (!round.solved) return;
        round.solved=false;
        if (++round.step===3) finish();
        else draw();
        top();
        break;
      case "again": play(round.site); top(); break;
    }
  });
  return { links, ranking, missions, play };
};
