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
    index.set(s.uid,normalize([s.name,s.kana,s.en,s.pref,keywords[s.uid],s.note,window.WorldStories[s.uid]?.[0],s.region,labels[s.type],
      ...s.codes.map(c=>aliases[c]),legacy?.name,legacy?.kana,legacy?.pref,legacy?.where,
      legacy?.official,legacy?.lead,legacy?.story].filter(Boolean).join("|")));
  }
  // Count the same UNESCO records as the catalogue's country filter. The
  // marker XX (Jerusalem) has no country assignment in the register.
  const totals = new Map();
  for (const s of entries) {
    for (const code of new Set(s.codes)) {
      if (code==="XX") continue;
      if (!totals.has(code)) totals.set(code,{code,all:0,culture:0,nature:0,mixed:0});
      const row=totals.get(code);
      row.all++;
      row[s.type]++;
    }
  }
  function countryRanks(type="all", reverse=false) {
    const rows=[...totals.values()].filter(row=>row[type]>0)
      .sort((a,b)=>(reverse ? 1 : -1)*(a[type]-b[type]) || countries[a.code].localeCompare(countries[b.code],"ja"));
    let rank=0;
    return rows.map((row,i)=>{
      if (!i || rows[i-1][type]!==row[type]) rank=i+1;
      return {...row,rank,value:row[type]};
    });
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
  // Add readings at display time so the spoken text and quiz answers stay identical.
  const kana = {
    宮殿:"きゅうでん",修道院:"しゅうどういん",大聖堂:"だいせいどう",聖堂:"せいどう",教会:"きょうかい",
    神殿:"しんでん",寺院:"じいん",城壁:"じょうへき",要塞:"ようさい",塔:"とう",彫刻:"ちょうこく",
    建築:"けんちく",建物:"たてもの",天井:"てんじょう",屋根:"やね",劇場:"げきじょう",階段:"かいだん",
    広場:"ひろば",中庭:"なかにわ",庭園:"ていえん",部屋:"へや",倉庫:"そうこ",井戸:"いど",
    運河:"うんが",水路:"すいろ",港町:"みなとまち",鉄道:"てつどう",鉱山:"こうざん",石炭:"せきたん",
    景観:"けいかん",歴史:"れきし",地区:"ちく",旧市街:"きゅうしがい",地域:"ちいき",集落:"しゅうらく",
    遺跡:"いせき",世界遺産:"せかいいさん",王国:"おうこく",帝国:"ていこく",文明:"ぶんめい",文化:"ぶんか",
    古代:"こだい",中世:"ちゅうせい",時代:"じだい",世紀:"せいき",皇帝:"こうてい",兵士:"へいし",
    商人:"しょうにん",職人:"しょくにん",貿易:"ぼうえき",先住民:"せんじゅうみん",人類:"じんるい",
    仏教:"ぶっきょう",信仰:"しんこう",宗教:"しゅうきょう",儀式:"ぎしき",芸術:"げいじゅつ",壁画:"へきが",
    砂丘:"さきゅう",砂漠:"さばく",渓谷:"けいこく",火山:"かざん",氷河:"ひょうが",高原:"こうげん",
    山脈:"さんみゃく",山地:"さんち",岩山:"いわやま",地層:"ちそう",地下:"ちか",地面:"じめん",地球:"ちきゅう",
    石灰岩:"せっかいがん",大理石:"だいりせき",化石:"かせき",海岸:"かいがん",河岸:"かがん",半島:"はんとう",
    太陽:"たいよう",島々:"しまじま",熱帯:"ねったい",草原:"そうげん",森林:"しんりん",国立公園:"こくりつこうえん",
    保護区:"ほごく",植物:"しょくぶつ",動物:"どうぶつ",家畜:"かちく",種類:"しゅるい",絶滅:"ぜつめつ",
    進化:"しんか",自然:"しぜん",季節:"きせつ",景色:"けしき",様子:"ようす",場所:"ばしょ",想像:"そうぞう",
    大切:"たいせつ",材料:"ざいりょう",工夫:"くふう",道具:"どうぐ",荷物:"にもつ",仲間:"なかま",人々:"ひとびと"
  };
  const words = new RegExp(Object.keys(kana).sort((a,b)=>b.length-a.length).join("|"),"gu");
  const guide = escapedText => escapedText.replace(words,w=>`<ruby>${w}<rt>${kana[w]}</rt></ruby>`);
  const labelsByCriterion = [
    "人の すばらしい 発想や 技から 生まれた 傑作だよ",
    "人々が 出会い、建築や 町づくりの 技を 伝え合った ことが わかるよ",
    "ある 時代の 文化や 文明を 知る 大切な 手がかりが 残っているよ",
    "歴史が 大きく 動いた 時代の ことを、建物や 景色が 伝えているよ",
    "自然に 合わせた 暮らし方や、土地や 海の 使い方が わかるよ",
    "世界の 歴史に 残る 出来事や 信仰、芸術などと 深く 結びついているよ",
    "おどろくような 自然の 力や、とくに 美しい 景色が 見られるよ",
    "地球の 歴史や 大地が できる しくみを 知ることが できるよ",
    "生き物が 進化したり、自然の つながりが 変わったりする 様子が わかるよ",
    "絶滅しそうな 生き物など、さまざまな 生き物の 大切な すみかだよ"
  ];
  const digits = ["i","ii","iii","iv","v","vi","vii","viii","ix","x"];
  // Only the reading and study controls use negative keys. Saved atlas data
  // and direct links always refer to the positive UNESCO reference.
  const readings = new Map();
  function reading(uid) {
    if (readings.has(uid)) return readings.get(uid);
    const s = byUid.get(uid);
    if (!s) return;
    if (s.id) return lessons.get(s.id);
    const [lead, original, hint, whyQuestion, whyAnswer, parts] = window.WorldStories[uid];
    const tag = original.match(/\[([^\]]+)\]/);
    const options = tag[1].split("/");
    const story = original.replace(tag[0], options[0]);
    const sentences = original.match(/[^。！？]+[。！？]?/gu);
    const index = sentences.findIndex(v=>v.includes(tag[0]));
    const gap = sentences[index].replace(tag[0], "【 ？ 】");
    const question = (gap.length<19 && index ? sentences[index-1] : "") + gap;
    const why = sentences[index].replace(tag[0],options[0]);
    const place=s.uid===148 ? "エルサレム（ヨルダンが推薦）" : s.pref;
    const item = {...s, id:-uid, kana:s.name, where:place, official:s.name+" ／ "+s.en,
      lead, story, hint, question, why, options, correct:0, whyQuestion, whyAnswer, parts,
      source:"https://whc.unesco.org/en/list/"+s.uid+"/"};
    readings.set(uid,item);
    return item;
  }
  function studyData(s) {
    const [lon,lat]=s.pin;
    const rad=Math.PI/180;
    const hav=Math.sin((lat-35.68)*rad/2)**2 +
      Math.cos(35.68*rad)*Math.cos(lat*rad)*Math.sin((lon-139.76)*rad/2)**2;
    const km=Math.round(12742*Math.asin(Math.min(1,Math.sqrt(hav))));
    const stats=[
      ["世界遺産(せかいいさん)に なった 年",s.year+"年"],
      ["東京(とうきょう)からの きょり","約(やく)"+km.toLocaleString("ja-JP")+" km"],
      ...(s.parts>1 ? [["登録(とうろく)された 場所(ばしょ)の 数",s.parts+"か所"]] : []),
      ...(s.codes.length>1 ? [["いっしょに 守る 国",s.codes.length+"か国"]] : []),
      ["登録基準(とうろくきじゅん)の 数",s.criteria.length+"項目(こうもく)"]
    ];
    const point=s.uid===1567?"ティエプヴァル記念碑付近":s.uid===868?"ル・ピュイ大聖堂付近":"代表地点";
    const compare="地球を ぐるりと 一周すると 約4万 km。東京から ここまでは、地球の 表面に そって 一番 短い 道を 行くと、一周の 約"+Number((km/400).toFixed(1))+"％だよ。";
    const goals=s.criteria.map(i=>labelsByCriterion[i-1]).join("。")+"。";
    const lessons=[[s.whyQuestion,s.whyAnswer],["世界遺産(せかいいさん)に えらばれた ポイントは？",goals]];
    const sources=[["ユネスコ世界遺産センター（英語）",s.source],["登録基準の読み方と図鑑の出典","heritage-sources.html"]];
    const area=s.area ? {ha:s.area,url:s.source,label:"この世界遺産として登録された範囲の合計"} : null;
    return {stats,compare,lessons,tryIt:s.hint,sources,area,point:point+"　"+coordinates(s.pin),
      photos:[{file:s.image,caption:scenes[s.uid]||s.en,credit:"world-photos.html#p"+s.uid}]};
  }
  function reason(s) {
    return `<details class="wh-criteria"><summary>なぜ世界遺産になったの？ <small>登録基準 ${s.criteria.map(i=>"("+digits[i-1]+")").join(" ")}</small></summary>
      <ul>${s.criteria.map(i=>`<li><b>(${digits[i-1]})</b> ${guide(labelsByCriterion[i-1])}。</li>`).join("")}</ul></details>`;
  }
  function install(api) {
    const {record,icon,save,showPlace,escaped,siteBadge,out,sound,notify}=api;
    const has = (k,s)=>s.id>0 ? record[k].includes(s.id) : record.atlas[k].includes(s.uid);
    const mark = (key,s)=>{
      if (has(key,s)) return false;
      record.atlas[key].push(s.uid);
      if (!save()) notify("このブラウザでは記録を保存できません");
      return true;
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
          <h3 class="${s.name.length>9?"long":""}">${escaped(s.name)}</h3><span class="hook">${escaped(window.WorldStories[s.uid][0])}</span></div>
        </button>${favorite(s)}</article>`;
    }
    function open(uid) {
      const item=reading(uid);
      if (item) showPlace(item.id);
    }
    function registration(s) {
      return `<div class="wh-registration">${reason(s)}
        <div>${escaped(s.name)}　／　${escaped(s.pref)}<br><span lang="en">${escaped(s.en)}</span></div>
        <div class="wh-reg-links"><a href="#globe-${s.uid}">${icon("Globe",17)}地球儀で見る</a>
        ${out("https://whc.unesco.org/en/list/"+s.uid+"/","ユネスコの登録情報　No. "+s.uid)}</div></div>`;
    }
    return {has,mark,card,open,toggle,favorite,registration};
  }
  return {entries,byUid,byLesson,countries,regions,countryRanks,search,reading,studyData,cleanRecord,install,map,guide};
})();
