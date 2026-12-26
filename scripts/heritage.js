"use strict";
// uid is the UNESCO reference. id is reserved for the 130 full lessons.
// Keeping these namespaces apart preserves stamps even when numbers coincide.
window.Heritage = (() => {
  const {countries,regions,entries} = window.HeritageData;
  const lessons = new Map(window.PLACES.map(s=>[s.id,s]));
  const byUid = new Map(), byLesson = new Map();
  const normalize = str => String(str).normalize("NFKC").toLowerCase()
    .replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96))
    .normalize("NFD").replace(/[\u0300-\u036f]/g,"").normalize("NFC")
    .replace(/[\s・、。’'()（）\-]/g,"");
  const labels = {culture:"文化遺産",nature:"自然遺産",mixed:"複合遺産"};
  const aliases = {US:"米国 アメリカ USA",GB:"英国 イギリス UK",CN:"ちゅうごく 中国",KR:"かんこく 韓国",JP:"にほん にっぽん",EG:"えじぷと",IT:"いたりあ",DE:"独 ドイツ",IN:"いんど"};
  const index = new Map();
  const keywords = {
    91:"コロッセオ コロッセウム フォロ・ロマーノ パンテオン",
    307:"リバティ島 ニューヨーク",320:"サグラダ・ファミリア グエル公園 カサ・ミラ バルセロナ",
    600:"エッフェル塔 えっふぇるとう ノートルダム大聖堂 ルーヴル美術館 ルーブル美術館",
    527:"キエフ",852:"ヴェクリガ",1321:"国立西洋美術館 上野 サヴォア邸",1418:"ふじさん 富士山",
    1468:"クリスチャンスフェルド",769:"ウブス湖"
  };
  const scenes = {
    10:"国際宇宙ステーションから見たアワシュ川流域",
    887:"衛星から見たクック遺跡周辺",
    1511:"かつての王都を描いた1745年の図版",
    1759:"1924〜25年のノイン・ウラの古写真",
    1602:"国際宇宙ステーションから見た遺跡周辺の地形",
    1606:"登録地の一つ、南大港湿地",
    1745:"遺跡のあるマンダラ山地の風景",
    1808:"国際宇宙ステーションから見たボマ国立公園周辺"
  };
  for (const s of entries) {
    byUid.set(s.uid,s);
    const legacy = lessons.get(s.id);
    if (legacy) byLesson.set(legacy.id,s);
    s.country = s.codes[0];
    s.pref = s.codes.map(c=>countries[c]).join("・");
    s.region = regions[s.country];
    s.nature = s.type === "nature";
    s.mixed = s.type === "mixed";
    s.area = window.STUDY[s.id]?.area?.ha || s.area;
    s.image = legacy ? window.STUDY[s.id].photos[0].file : s.photo ? "photos/world/"+s.uid+".webp" : "";
    index.set(s.uid,normalize([s.name,s.kana,s.en,s.pref,keywords[s.uid],s.note,s.region,labels[s.type],
      ...s.codes.map(c=>aliases[c]),legacy?.name,legacy?.kana,legacy?.pref,legacy?.where,
      legacy?.official,legacy?.lead,legacy?.story].filter(Boolean).join("|")));
  }
  let previous,terms;
  function search(s,query) {
    if (!query) return true;
    if (query!==previous) {
      previous=query;
      terms=query.normalize("NFKC").trim().split(/\s+/).map(normalize);
    }
    return terms.every(term=>{
      if (/^#?\d+$/.test(term)) return Number(term.replace("#",""))===s.uid || String(s.year)===term;
      return index.get(s.uid).includes(term) || s.codes.includes(term.toUpperCase());
    });
  }
  const cleanRecord = raw => Object.fromEntries(["hearts","stamps","seen"].map(key=>{
    const ids = Array.isArray(raw?.[key]) ? raw[key] : [];
    return [key,[...new Set(ids.filter(n=>byUid.get(n)?.id===0))]];
  }));
  const coordinates = ([lon,lat])=> (lat<0?"南緯":"北緯")+Math.abs(lat).toFixed(2)+"°　"+(lon<0?"西経":"東経")+Math.abs(lon).toFixed(2)+"°";
  const map = s=>`<span class="wh-map" role="img" aria-label="${coordinates(s.pin)}の地図"><img src="images/land.svg" alt=""><i style="left:${(s.pin[0]+180)/3.6}%;top:${(90-s.pin[1])/1.8}%"></i></span>`;
  const labelsByCriterion = [
    "人間の創造力が生んだ傑作である",
    "人々の交流から建築や町づくりの技術が広がった",
    "ある時代の文化や文明を伝える貴重な証拠が残る",
    "歴史の大切な時代を示す建物や景観がある",
    "自然に合わせた暮らし方や土地・海の使い方を伝える",
    "世界の歴史に残る出来事や信仰、芸術などと深く結びつく",
    "特別な自然現象や、きわめて美しい景色が見られる",
    "地球の歴史や大地ができるしくみを伝える",
    "生き物が進化し、自然のつながりが変わる様子を示す",
    "絶滅のおそれがある種など、多様な生き物の大切なすみかである"
  ];
  const digits = ["i","ii","iii","iv","v","vi","vii","viii","ix","x"];
  const formatArea = n=>n.toLocaleString("ja-JP",{maximumFractionDigits:7});
  function reason(s) {
    return `<details class="wh-criteria"><summary>なぜ世界遺産になったの？ <small>登録基準 ${s.criteria.map(i=>"("+digits[i-1]+")").join(" ")}</small></summary>
      <ul>${s.criteria.map(i=>`<li><b>(${digits[i-1]})</b> ${labelsByCriterion[i-1]}。</li>`).join("")}</ul></details>`;
  }
  function install(api) {
    const {record,icon,save,show,showPlace,escaped,siteBadge,out,sound,fx,panel,notify,shuffle}=api;
    const has = (k,s)=>s.id ? record[k].includes(s.id) : record.atlas[k].includes(s.uid);
    const mark = (key,s)=>{
      if (has(key,s)) return true;
      record.atlas[key].push(s.uid);
      return save();
    };
    const favorite = s=>`<button class="heart circle" data-go="wh-heart" data-id="${s.uid}" aria-label="${escaped(s.name)}をお気に入り" aria-pressed="${has("hearts",s)}">${icon("Heart",22)}</button>`;
    function toggle(uid) {
      const s=byUid.get(uid);
      if (!s || s.id) return;
      const now=!has("hearts",s);
      if (now) record.atlas.hearts.push(uid);
      else record.atlas.hearts=record.atlas.hearts.filter(n=>n!==uid);
      if (!save()) notify("このブラウザでは記録を保存できません");
      sound.play(now?"heart":"tap");
      document.querySelectorAll(`[data-go=wh-heart][data-id="${uid}"]`).forEach(b=>b.setAttribute("aria-pressed",String(now)));
    }
    function thumb(s) {
      return s.image ? `<img src="${s.image}" loading="lazy" decoding="async" alt="">` : map(s);
    }
    function card(s,i) {
      return `<article class="card wh-card" style="--n:${Math.min(7,i)}">
        <button class="card-link" data-go="heritage" data-id="${s.uid}">
          <div class="art">${thumb(s)}${siteBadge(s)}
            ${has("stamps",s)?`<span class="collected">${icon("Check",17)}せいかい</span>`:""}</div>
          <div class="caption"><span class="loc">${icon("MapPin",16)}${escaped(countries[s.country])}${s.codes.length>1?" ほか":""}<small>${s.year}年</small></span>
          <h3 class="${s.name.length>9?"long":""}">${escaped(s.name)}</h3><span class="hook">${escaped(s.note)}</span></div>
        </button>${favorite(s)}</article>`;
    }
    function quiz(s){
      const question = panel.querySelector(".wh-question");
      let step=0;
      const countriesPool=Object.keys(countries).filter(c=>c!=="XX" && !s.codes.includes(c));
      const near=countriesPool.filter(c=>regions[c]===s.region);
      const distractors=shuffle(near.length>1?near:countriesPool).slice(0,2);
      const years=[...new Set(entries.map(e=>e.year))].filter(y=>y!==s.year);
      const prompts=[
        ["どの種類の世界遺産かな？",labels[s.type],Object.values(labels)],
        ["何年に世界遺産になった？",s.year+"年",[s.year,...shuffle(years).slice(0,2)].map(y=>y+"年")]
      ];
      if (s.country!=="XX") prompts.unshift([s.codes.length>1?"登録に関わる国はどこ？":"どの国にある？",countries[s.country],[s.country,...distractors].map(c=>countries[c])]);
      const questions=shuffle(prompts);
      function render(){
        const [text,answer,choices]=questions[step];
        question.innerHTML=`<h3>${icon("CircleQuestionMark",22)} ${text}</h3>
          <div>${shuffle(choices).map(c=>`<button>${escaped(c)}</button>`).join("")}</div>
          <p role="status"></p>`;
        question.querySelectorAll("button").forEach(b=>b.onclick=()=>{
          const status=question.querySelector("p");
          if (b.textContent!==answer) {
            b.disabled=true;
            status.textContent="上の解説を見て、もう一度考えてみよう。";
            sound.play("retry");
            return;
          }
          question.querySelectorAll("button").forEach(btn=>btn.disabled=true);
          b.classList.add("right");
          const earned=!has("stamps",s);
          const stored=mark("stamps",s);
          sound.play(earned?"stamp":"correct");
          fx.burst(b,16);
          status.textContent="正解！ "+(stored?(earned?"スタンプをもらったよ！":"スタンプ獲得済み"):"このブラウザでは記録を保存できません");
          if (step+1<questions.length){
            const next=document.createElement("button");
            next.textContent="もう1問 →";
            next.onclick=()=>{step++;render();question.querySelector("button").focus();};
            status.append(next);
          }
        });
      }
      render();
    }
    function open(uid) {
      const s=byUid.get(uid);
      if (!s) return;
      if (s.id) return showPlace(s.id);
      mark("seen",s);
      const place=s.uid===148?"エルサレム（ヨルダンが推薦）":s.pref;
      const details=s.area?`<dt>登録面積</dt><dd>${formatArea(s.area)} ha</dd>`:"";
      const point=s.uid===1567?"ティエプヴァル記念碑付近":s.uid===868?"ル・ピュイ大聖堂付近":"代表地点";
      show("heritage",`<article class="wh-entry">
        <header><span>${siteBadge(s)}　${s.year}年登録</span>${favorite(s)}</header>
        <div class="wh-spread">
          <div class="wh-heading"><p>${escaped(place)}</p><h2 id="panelTitle">${escaped(s.name)}</h2><small lang="en">${escaped(s.en)}</small></div>
          <figure>${s.image?`<img class="wh-scene" src="${s.image}" alt="${escaped(scenes[s.uid] || s.name)}"><figcaption>${scenes[s.uid] || ""}${out("world-photos.html#p"+s.uid,"画像の出典・利用条件")}</figcaption>`:map(s)}</figure>
          <div class="wh-info">
            <p>${escaped(s.note)}</p>
            <dl>${details}<dt>${point}</dt><dd>${coordinates(s.pin)}</dd></dl>
            <a class="wh-depart" href="#globe-${uid}">${icon("Globe",22)}地球儀で見る ${icon("ArrowRight",19)}</a>
          </div>
        </div>
        ${reason(s)}
        <section class="wh-question" aria-label="確認クイズ"></section>
        <footer>${out("https://whc.unesco.org/en/list/"+s.uid+"/","ユネスコの登録情報　No. "+s.uid)}
          <a href="#book">${icon("Stamp",17)}スタンプ帳</a></footer>
      </article>`);
      quiz(s);
    }
    function registration(s) {
      return `<div class="wh-registration">${reason(s)}
        <div>${escaped(s.name)}　／　${escaped(s.pref)}<br><span lang="en">${escaped(s.en)}</span></div>
        <div class="wh-reg-links"><a href="#globe-${s.uid}">${icon("Globe",17)}地球儀で見る</a>
        ${out("https://whc.unesco.org/en/list/"+s.uid+"/","ユネスコの登録情報　No. "+s.uid)}</div></div>`;
    }
    return {has,card,open,toggle,registration};
  }
  return {entries,byUid,byLesson,countries,regions,search,cleanRecord,install,map};
})();
