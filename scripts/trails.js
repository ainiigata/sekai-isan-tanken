"use strict";
/* ミッションは地図の代表国で、国別登録数は図鑑のすべての登録国で集計する。 */
window.makeTrails = function ({
  root, places, kind, icon, showPlace, byId, title, book, escaped, shuffle,
  save, record, earn, fx, sound, canSave,
}) {

  const details = s => window.STUDY[s.id];
  const register = window.Heritage;
  const rankedSites = [...places,...register.entries.filter(s=>!s.id)];
  const area = s => s.uid ? s.area : details(s).area?.ha;
  const rankName = s => s.uid ? escaped(s.name) : title(s);
  const destination = s => s.uid ? `data-go="heritage" data-id="${s.uid}"` : `data-go="site" data-id="${s.id}"`;
  const code = s => s.country || "JP";
  const country = s => s.uid ? escaped(register.countries[s.country])+(s.codes.length>1 ? " ほか" : "") : s.country ? escaped(s.pref) : "日本";
  const flag = s => s.country==="XX" ? "" : `<span aria-hidden="true" class="tr-flag">${String.fromCodePoint(
    ...[...code(s)].map(c => 127397 + c.charCodeAt(0)),
  )}</span>`;
  const amount = n => n.toLocaleString("ja-JP", { maximumFractionDigits: 8 });
  const pic = (s, eager = false) => s.image ? `<img ${eager ? "" : 'loading="lazy"'} decoding="async" src="${s.image}" alt="">` : register.map(s);
  const back = (to, label) => `<a class="tr-back" href="#${to}">${icon("ArrowLeft",18)}${label}</a>`;
  const home = back("catalogue", "図鑑へ");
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
        <div>ランキング<small>国別の 数や 広さなど 7つで くらべよう！</small></div>${icon("ChevronRight",20)}</a>`}
      <a href="#missions"><span>${icon("Compass",30,"#91f5d5")}</span>
        <div>国べつミッション<small>星を あつめよう！　${total()} / ${places.length*3}</small></div>${icon("ChevronRight",20)}</a>
    </div>`;
  }
  const chips = (action, labels, active) => labels.map((label,i) =>
    `<button data-tr="${action}" data-n="${i}" aria-pressed="${i===active}">${label}</button>`
  ).join("");

  // Fields refer to a single named feature per site, never to an inferred site maximum.
  const metrics = [
    { key:"area", name:"広さ", order:["広い じゅん","せまい じゅん"],
      hint:"世界遺産(せかいいさん)に なった 土地や 海の 広さだよ。1 ha は たて 100 m、よこ 100 m の ひろばだよ。" },
    { key:"height", name:"高さ", order:["高い じゅん","ひくい じゅん"],
      hint:"とうや たきの 下から 上までの 高さだよ。富士山(ふじさん)の てっぺんは「標高(ひょうこう)」で 見よう！" },
    { key:"altitude", name:"標高(ひょうこう)", order:["高い じゅん","ひくい じゅん"],
      hint:"海の 水の 高さを 0 m と した とき、山の てっぺんや 町は どれくらい 高い ところに あるかな？" },
    { key:"length", name:"長さ", order:["長い じゅん","みじかい じゅん"],
      hint:"かべや はし、サンゴしょうが どこまで つづくか くらべよう。1 km は 1,000 m だよ。" },
    { key:"width", name:"横幅(よこはば)", order:["広い じゅん","せまい じゅん"],
      hint:"はしから はしまでの はばを くらべよう。まるい ものは、まん中を とおる はばだよ。" },
    { key:"year", name:"登録年(とうろくねん)", order:["早い じゅん","おそい じゅん"],
      hint:"世界遺産(せかいいさん)の なかまに 入った 年だよ。たてものが できた 年とは ちがうよ。" },
    { key:"country", name:"国別登録数(くにべつとうろくすう)", order:["多い じゅん","少ない じゅん"],
      hint:"国の 名前を おすと 図鑑(ずかん)が 開くよ。いっしょに 守る 遺産(いさん)は、それぞれの 国で 1件と 数えるよ。" },
  ];
  const groups = [
    ["all", "ぜんぶ","Grid2x2"], ["culture","文化遺産(ぶんかいさん)","Landmark"],
    ["nature","自然遺産(しぜんいさん)","Leaf"], ["mixed","複合遺産(ふくごういさん)","Earth"],
  ];
  const scopes = [["all","せかい中"],["japan","日本"],["world","がいこく"]];
  const typeIndex = s => groups.findIndex(([key]) => key === kind(s));
  const inScope = (s,i) => !i || (i===1 ? !s.country : !!s.country);
  const baseRanks = metrics.map(({key}) => key==="country" ? null : (key==="area" || key==="year" ? rankedSites : places).flatMap(s => {
    const [index, metres] = window.MEASURES?.[key]?.[s.id] || [];
    const value = key==="area" ? area(s) : key==="year" ? s.year : metres;
    if (!Number.isFinite(value) || value<=0) return [];
    const [label, original] = details(s)?.stats[index] || [];
    return [{ s, value, label, original, group:typeIndex(s) }];
  }));
  const missingAreas = rankedSites.filter(s => !area(s));

  // Tiny landscape diagrams also show which direction is being measured.
  function metricPicture(key) {
    const arrows = d => `<path d="${d}" stroke="#213e55" stroke-width="3" fill="none"/>`;
    const sea = '<path fill="#60ccec" d="M1 41q6-4 12 0t12 0t12 0t12 0t13 0v7H1Z"/>';
    const sun = '<circle cx="12" cy="10" r="7" fill="#ffbc31"/>';
    const art = {
      country: `<circle cx="23" cy="23" r="21" fill="#42a4d3"/>
        <path fill="#82cb76" d="M5 12 16 4l11-2-4 7-9 1 3 5-3 5 9 4-4 8-5 3-2-10-8-5Zm26-8 9 7-7 7-6-3-5 3-4-5 8-3Z"/>
        <path fill="#213e55" stroke="#fff6de" stroke-width="2" d="M26 46V29h11V18h12v16h11v12Z"/>
        <path fill="#ffba2c" d="m43 0 3 6 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1Z"/>`,
      area: `<path fill="#c48a49" d="M2 27 29 13 62 24V31L35 47 2 35Z"/>
        <path fill="#8bcd63" d="M2 27 29 10 62 22 35 39Z"/>
        <path d="m13 31 26-17m-15 21 27-17M12 21l32 12M20 16l33 12" stroke="#fff9cb" stroke-width="2"/>
        <path fill="#805b36" d="M16 12h4v13h-4z"/><path fill="#138958" d="M18 1 8 17h20Z"/>`,
      height: `<path fill="#e8653e" d="M13 14h21v28H13z"/><path fill="#ffd173" d="M17 18h13v24H17z"/>
        <path fill="#365976" d="m23 4 19 13H4Zm0 11 21 14H2ZM21 1h4v10h-4zM20 34h7v8h-7z"/>
        <path d="M4 43h38" stroke="#419675" stroke-width="5"/>${arrows("M54 4v39M48 10l6-6 6 6M48 37l6 6 6-6")}`,
      altitude: `${sun}<path fill="#368b8c" d="M0 43 26 5 51 43Z"/><path fill="#6db592" d="M26 5 51 43H36Z"/>
        <path fill="#fff" d="m15 21 11-16 11 16-7-3-4 6-5-6Z"/>${sea}
        <path stroke="#456682" stroke-dasharray="3 3" stroke-width="2" d="M27 5h24"/>${arrows("M56 5v36M50 11l6-6 6 6M50 35l6 6 6-6")}`,
      length: `<path fill="#f8ad37" d="M4 13h56v22H4Z"/><path fill="#ffdb72" d="M4 13h56v12H4Z"/>
        <path stroke="#7a4920" stroke-width="2.2" d="M10 13v10m7-10v6m7-6v10m8-10v6m8-6v10m7-10v6m7-6v10"/>
        ${arrows("M4 41h56M9 36l-5 5 5 5M55 36l5 5-5 5")}`,
      width: `<path fill="#62c5ed" d="M6 6h52v36H6z"/><path fill="#71bb65" d="M1 3h24L11 25l5 20H1ZM63 3H41l12 22-6 20h16Z"/>
        <path stroke="#fff" stroke-width="2" d="M26 11h7m-2 26h8"/>${arrows("M11 24h42M17 18l-6 6 6 6M47 18l6 6-6 6")}`,
      year: `<rect x="8" y="7" width="48" height="38" rx="6" fill="#fff" stroke="#415d75" stroke-width="3"/>
        <path d="M8 17V9q0-4 6-4h36q6 0 6 5v7Z" fill="#ed6042"/>
        <path d="M19 2v7m26-7v7" stroke="#344e67" stroke-width="4"/>
        <path fill="#ffb01c" d="m32 18 4 8 9 1-7 6 2 8-8-4-8 4 2-8-7-6 9-1Z"/>`,
    };
    return `<svg aria-hidden="true" width="64" height="48" viewBox="0 0 64 48" stroke-linecap="round" stroke-linejoin="round">${art[key]}</svg>`;
  }

  function displayValue({value,original},key) {
    if (key==="area") return `${amount(value)} <small>ha</small><small>${amount(value/100)} km²</small>`;
    if (key==="year") return `${value} 年`;
    const units = / (km|cm)$/.test(original) ? `${amount(value)} m`
      : value>=1000 ? `${amount(value/1000)} km` : "";
    const approx = original.includes("約") ? "約 " : "";
    return book.read(original) + (units ? `<small>${approx||"＝ "}${units}</small>` : "");
  }
  function rankList(list,key,start=0,end=list.length) {
    let rank = 0;
    return list.slice(0,end).map((entry,i)=>{
      const {s,value,label,group}=entry;
      if (!i || list[i-1].value!==value) rank=i+1;
      if (i<start) return "";
      const badge=groups[group];
      return `<li class="tr-ranked ${i<3?"tr-best":""}" data-value="${value}">
        <button ${destination(s)}>
          <span class="tr-rank" data-rank="${rank}">${rank<=3 ? icon("Crown",17,"currentColor") : ""}${rank}<small>位</small></span>
          ${pic(s,i<3)}
          <span class="tr-name"><small>${flag(s)}${country(s)}<span class="tr-tag ${badge[0]}">${icon(badge[2],13)}${badge[1].split("(")[0]}</span></small>${rankName(s)}
          ${label ? `<span class="tr-measured">${book.read(label)}</span>` : ""}</span>
          <span class="tr-amount">${displayValue(entry,key)}</span>
          ${icon("ChevronRight",19)}
        </button>
      </li>`;
    }).join("");
  }
  function criteriaNote(key) {
    if (key==="year") return "";
    if (key==="area") return `<details class="tr-note">
      <summary>広さを くらべなかった ${missingAreas.length}けんは？</summary>
      <p>たてものや にわだけの 広さを まぜないように、世界遺産に なった はんいの 広さが わかる ところを えらんだよ。</p>
      <div>${missingAreas.map(s => `<button ${destination(s)}>${rankName(s)} ${icon("ChevronRight",14)}</button>`).join("")}</div>
    </details>`;
    return `<details class="tr-note"><summary>どうやって くらべたの？</summary>
      <p>ずかんの「もっと くわしく」から、すうじを 一つずつ えらんだよ。しゃしんに うつって いない ものも あるよ。</p>
      <p>ぜんぶ メートルに そろえて ならべたよ。「やく」は だいたいの 大きさだよ。「5〜10 m」や「10 mより 長い」など、すうじが 一つに きまらない ものは 入れて いないよ。</p>
    </details>`;
  }
  const types = groups.slice(1).map(([type,label])=>[type,label.slice(0,2)]);
  function countryResults(list, group, order, orders) {
    const [type,label]=groups[group];
    const peak=Math.max(...list.map(row=>row.value));
    const japan=list.find(row=>row.code==="JP");
    const options=[...list].sort((a,b)=>register.countries[a.code].localeCompare(register.countries[b.code],"ja"))
      .map(({code,rank})=>`<option value="${code}">${escaped(register.countries[code])}　${rank}位</option>`).join("");
    const category=group ? label.split("(")[0] : "世界遺産";
    const segments=group ? types.filter(([t])=>t===type) : types;
    return `<div class="tr-country-tools">
      <select aria-label="国をえらんで順位を見る"><option value="">国をさがす</option><option value="top">先頭にもどる</option>${options}</select>
      <button type="button" class="tr-japan" ${japan ? "" : "disabled"}>${flag({country:"JP"})}日本 ${japan ? japan.rank+"位 "+icon("ChevronDown",16) : "0件"}</button>
      <div role="group" aria-label="ならべかた">${chips("order",orders,order)}</div>
    </div>
    <h2 class="tr-results" aria-live="polite">${category}の登録数<span>${list.length}か国</span>
      <small>2026年12月</small></h2>
    <details class="tr-count-method">
      <summary>数え方と 出典</summary>
      <p>えらんだ 種類の 世界遺産が 1件以上ある 国を ならべたよ。同じ 数なら 同じ 順位だよ。</p>
      <p>たとえば、日本にある 国立西洋美術館は、ル・コルビュジエが 設計した 建物の 一つ。7か国が いっしょに 登録しているので、7か国の それぞれに 1件ずつ 入るよ。</p>
      <p>国別に 分けていない エルサレム旧市街と その城壁群は、この ランキングには 入れていないよ。<a href="heritage-sources.html#countries" target="_blank" rel="noopener">図鑑の出典を見る ${icon("ExternalLink",15)}</a></p>
    </details>
    <ol class="tr-countries" aria-label="国別登録数ランキング">
      ${list.map(row=>{
        const {code,rank,value}=row;
        const nation=escaped(register.countries[code]);
        const split=group ? "" : types.map(([t,name])=>`<span class="${t}">${name} <b>${row[t]}</b></span>`).join("");
        const description=group ? "" : types.map(([t,name])=>name+row[t]+"件").join("、");
        return `<li data-rank="${rank}" data-value="${value}">
          <a data-country="${code}" href="#catalogue-${code}${group?"-"+type:""}" aria-label="${rank}位　${nation}　${category}${value}件　${description}　図鑑で見る">
            <span class="tr-position">${rank<=3 ? icon("Crown",16,"currentColor") : ""}${rank}<small>位</small></span>
            <span class="tr-nation">${flag({country:code})}<strong>${nation}</strong></span>
            <span class="tr-chart" aria-hidden="true">${segments.map(([t])=>`<i class="${t}" style="width:${100*row[t]/peak}%"></i>`).join("")}</span>
            ${split ? `<span class="tr-split">${split}</span>` : ""}
            <strong class="tr-count">${value}<small>件</small></strong>${icon("ChevronRight",18)}
          </a>
        </li>`;
      }).join("")}
    </ol>`;
  }
  function countryControls() {
    const select=root.querySelector(".tr-country-tools select");
    const jump=code=>{
      if (code==="top") return top();
      if (!/^[A-Z]{2}$/.test(code)) return;
      const link=root.querySelector(`.tr-countries [data-country="${code}"]`);
      if (!link) return;
      link.focus({preventScroll:true});
      link.scrollIntoView({block:"center",behavior:"instant"});
    };
    select.onchange=()=>{ jump(select.value); select.value=""; };
    root.querySelector(".tr-japan").onclick=()=>jump("JP");
    root.querySelector(".tr-countries").onclick=e=>{
      const target=e.target.closest("[data-country]");
      if (target) history.replaceState({rankCode:target.dataset.country},"");
    };
    const lastCode=history.state?.rankCode;
    if (lastCode) requestAnimationFrame(()=>jump(lastCode));
  }
  const rankChoice = { metric:0, group:0, scope:0, order:0 };
  function ranking(route="ranking") {
    const [,key,group,scope,order] = route.split("-");
    rankChoice.metric=Math.max(0, metrics.findIndex(m=>m.key===key));
    rankChoice.group=Math.max(0, groups.findIndex(g=>g[0]===group));
    rankChoice.scope=key==="country" ? 0 : Math.max(0, scopes.findIndex(g=>g[0]===scope));
    rankChoice.order=Number(order==="reverse");
    drawRanks();
  }
  function drawRanks() {
    const {metric, group, scope, order}=rankChoice;
    const {key, name, hint, order:orders}=metrics[metric];
    const byCountry=key==="country";
    const pool=byCountry ? register.countryRanks() : baseRanks[metric].filter(e=>inScope(e.s,scope));
    const direction=(key==="year" ? 1 : -1)*(order ? -1 : 1);
    const list=byCountry ? register.countryRanks(groups[group][0],order) : pool.filter(e=>!group || group===e.group)
      .sort((a,b)=>direction*(a.value-b.value)||(a.s.uid||a.s.id)-(b.s.uid||b.s.id));
    const batch=48;
    let shown=batch;
    const moreLabel=()=>`次の${Math.min(batch,list.length-shown)}件を見る（残り${list.length-shown}件）`;
    const empty=`<div class="tr-empty"><b>この くみあわせは まだ ないよ。</b>
      <button data-tr="all-ranks">${icon("RotateCw",19)}この ランキングを ぜんぶ 見る</button></div>`;
    root.innerHTML=`<section class="wrap inner tr-page tr-gold tr-compare${byCountry?" tr-by-country":""}">
      ${byCountry ? back("ranking","ほかの順位") : home}
      <div class="tr-heading"><span>${icon("Trophy",32,"#ffe177")}</span><h1>${byCountry ? "国別登録数ランキング" : "くらべて ランキング"}</h1></div>
      ${byCountry ? "" : `<a href="#compare3d" class="btn soft scale-link">${icon("Landmark",19)}3Dで 大きさくらべ</a>`}
      <div class="tr-metrics" role="group" aria-label="何を くらべる？">
        ${metrics.map((m,i)=>`<button class="tr-${m.key}" data-tr="metric" data-n="${i}" aria-pressed="${metric===i}">${metricPicture(m.key)}<span>${book.read(m.name)}</span></button>`).join("")}
      </div>
      <div class="tr-scale">${icon("Lightbulb",22,"#ffe07a")}<span>${book.read(hint)}</span></div>
      <div class="tr-by-kind" role="group" aria-label="世界遺産の しゅるい">
        ${groups.map(([cls,label,symbol],i)=>{
          const count=pool.filter(e=>byCountry ? e[cls]>0 : !i || e.group===i).length;
          return `<button class="${cls}" data-tr="group" data-n="${i}" aria-pressed="${i===group}">${icon(symbol,21)}<span>${book.read(label)}</span><small>${count}${byCountry?"か国":"けん"}</small></button>`;
        }).join("")}
      </div>
      ${byCountry ? countryResults(list,group,order,orders) : `<div class="tr-order">
        <div role="group" aria-label="ばしょ">${chips("scope",scopes.map(g=>g[1]),scope)}</div>
        <div role="group" aria-label="ならべかた">${chips("order",orders,order)}</div>
      </div>
      <h2 class="tr-results" aria-live="polite">${book.read(name)}<span>${list.length}けん</span>
        <small>${key==="area" ? "とうろくされた はんい" : key==="year" ? "同じ 年なら 同じ じゅんい" : "ばしょごとに 一つずつ えらんだよ"}</small></h2>
      <ol class="tr-ranking">${rankList(list,key,0,shown)}</ol>
      ${list.length>shown ? `<button class="wh-rank-more btn soft">${moreLabel()}</button>` : ""}
      ${list.length ? "" : empty}
      ${criteriaNote(key)}`}
      ${links(true)}
    </section>`;
    if (byCountry) return countryControls();
    const more=root.querySelector(".wh-rank-more");
    if (more) more.onclick=()=>{
      const rows=root.querySelector(".tr-ranking");
      rows.insertAdjacentHTML("beforeend",rankList(list,key,shown,shown+batch));
      rows.children[shown].querySelector("button").focus({preventScroll:true});
      shown+=batch;
      if (shown>=list.length) more.remove();
      else more.textContent=moreLabel();
    };
  }
  function changeRanking(action,index) {
    if (action==="all-ranks") {
      rankChoice.group=0;
      rankChoice.scope=0;
      action="group";
      index=0;
    } else {
      if (rankChoice[action]===index) return;
      rankChoice[action]=index;
      if (action==="metric") {
        rankChoice.order=0;
        if (metrics[index].key==="country") rankChoice.scope=0;
      }
    }
    const {metric,group,scope,order}=rankChoice;
    let hash="#ranking";
    if (metric||group||scope||order) hash+="-"+metrics[metric].key;
    if (group||scope||order) hash+="-"+groups[group][0];
    if (scope||order) hash+="-"+scopes[scope][0];
    if (order) hash+="-reverse";
    try { window.history.replaceState(null,"",hash); } catch { /* Local file preview */ }
    drawRanks();
    if (action==="metric") top();
    if (metrics[metric].key==="country" && action==="order") {
      const tools=root.querySelector(".tr-country-tools");
      const delta=root.querySelector(".tr-results").getBoundingClientRect().top-tools.offsetHeight-8;
      if (delta<0) window.scrollBy({top:delta,behavior:"instant"});
    }
    const pressed=root.querySelector(`[data-tr="${action}"][data-n="${index}"]`);
    if (pressed?.offsetWidth) pressed.focus({preventScroll:true});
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
          <a href="#museum">${icon("Landmark",18)}はくぶつかんに かざる</a>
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
    if (Object.hasOwn(rankChoice,tr) || tr==="all-ranks") return changeRanking(tr,i);
    if (tr==="region") {
      for(const choice of b.parentElement.querySelectorAll("button"))
        choice.setAttribute("aria-pressed", String(choice === b));
    }
    switch(tr){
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
