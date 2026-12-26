// Route the 3D and field notebook pages without starting WebGL on the home page.
window.createAdventure = api => {
  "use strict";
  const {root,icon,sites,title,name}=api;
  const prefix="tanken3."+name+".";
  function read(key,fallback){
    try {return JSON.parse(localStorage.getItem(prefix+key))??fallback} catch {return fallback}
  }
  function write(key,value){
    try {localStorage.setItem(prefix+key,JSON.stringify(value));return true}
    catch {return false}
  }
  const visited=()=>{const a=read("explored",[]);return Array.isArray(a)?a.filter(i=>sites.some(s=>i===s.id)):[]};
  const last=()=>sites.find(s=>s.id===read("last3d",0)) || sites.find(s=>s.id===2);
  Object.assign(api,{read,write,model:(id,t)=>window.Diorama.build(id,t)});
  const files=new Map();
  function load(file){
    if(!files.has(file))files.set(file,new Promise((resolve,reject)=>{
      const tag=document.createElement("script");
      tag.src="scripts/"+file+".js?v=13";
      tag.onload=resolve;
      tag.onerror=()=>{tag.remove();files.delete(file);reject(Error(file+" の読み込みに失敗"))};
      document.head.append(tag);
    }));
    return files.get(file);
  }
  const browse=[["globe","Globe","3D地球儀","日本から空の旅へ"],["museum","Landmark","3D博物館","集めた模型をかざる"],
    ["courses","Compass","冒険コース","なぞを解いて世界を一周"],["passport","BookHeart","発見帳","写真と旅のパスポート"]];
  const options=[["compare3d","Grid2x2","大きさくらべ"],["panorama","Eye","360°で 見る"],["courses-pair","PawPrint","親子で 交代"],["courses-class","Flag","先生の コース"],
    ["passport-craft","Puzzle","工作"],["offline","Backpack","おでかけ保存"],["profiles","Settings","たんけん隊員"]];
  const link=([hash,symbol,text,sub])=>`<a href="#${hash}">${icon(symbol,sub?30:20)}<span>${text}${sub?`<small>${sub}</small>`:""}</span></a>`;
  function welcome(){
    const resume=visited().length ? link(["explore-"+last().id,"Binoculars","3Dの続き　"+last().name]) : "";
    const postcard=window.Learning?.postcard(api)||"";
    return resume || postcard ? `<div class="index-tools">${resume}${postcard}</div>` : "";
  }
  function directory(){
    const seen=new Set(visited()),q=window.TankenQuestions;
    const first=[2,67,28,8,17,26];
    const exhibits={2:"exhibit-himeji",28:"plate-giza",67:"solstice",40:"voyage-venice",32:"voyage-andes"};
    const art=s=>exhibits[s.id] ? "images/"+exhibits[s.id]+".webp" : s.image;
    const sorted=[...first.map(i=>sites.find(s=>s.id===i)),...sites.filter(s=>!first.includes(s.id))];
    root.innerHTML=`<section class="wrap adv">
      <div class="adv-head"><h1>3D探検</h1><a href="#profiles">${["いぬ","ねこ","うさぎ","ペンギン"][name]}の旅　${seen.size} / ${sites.length} ${icon("ChevronRight",18)}</a></div>
      <div class="adv-banner" data-stop="${last().id}"><div><p>${seen.size?"旅のつづき":"はじめての探検"}　／　${last().name}</p>
        <h2>${last().id === 2 ? "お城のかくれた階をさがそう" : q[last().id][1]}</h2><a class="btn sunny" href="#explore-${last().id}">${last().name}へ ${icon("ArrowRight",21)}</a>
        </div><img src="${art(last())}" alt=""></div>
      <div class="adv-entry">${browse.map(link).join("")}</div>
      <div class="adv-nav">${[["guide-"+last().id,"PawPrint","ポチに きく"],...options].map(link).join("")}</div>
      ${window.Learning?.resume(api)||""}
      <div class="adv-pickers"><h2>模型をさがす</h2>
      <input type="search" placeholder="ばしょ・なまえ" aria-label="3Dの ばしょを さがす" maxlength="40">
      <select aria-label="たんけんの しゅるい"><option value="">ぜんぶ</option>${[...new Set(Object.values(q).map(v=>v[0]))].map(c=>`<option>${c}</option>`).join("")}</select>
      <label><input type="checkbox">まだの ところ</label>
      <button class="adv-btn" id="adv-random">${icon("Dices")}おまかせ</button></div>
      <output class="adv-count" aria-live="polite"></output><div class="adv-grid"></div></section>`;
    const $=s=>root.querySelector(s),norm=t=>t.normalize("NFKC").toLowerCase().replace(/[ァ-ヶ]/g,c=>String.fromCharCode(c.charCodeAt(0)-96)).replace(/[・ 　]/g,"");
    let pool;
    function filter(){
      const key=norm($("input[type=search]").value),type=$("select").value;
      pool=sorted.filter(s=>(!type||q[s.id][0]===type)&&(!seen.has(s.id)||!$("input[type=checkbox]").checked)&&norm(s.name+s.pref+s.kana+q[s.id][1]).includes(key));
      $(".adv-count").textContent=pool.length+"けん"+(!pool.length?"　ほかの ことばで さがそう":"");
      $("#adv-random").disabled=!pool.length;
      $(".adv-grid").innerHTML=pool.map(s=>`<a href="#explore-${s.id}"><div><img loading="lazy" src="${art(s)}" alt=""><small>${seen.has(s.id)?"✓ ":""}${q[s.id][0]}</small></div>
        <h3>${title(s)}</h3><p>${q[s.id][1]}</p></a>`).join("");
    }
    $(".adv-pickers").oninput=filter;
    $("#adv-random").onclick=()=>{const fresh=pool.filter(s=>!seen.has(s.id)),a=fresh.length?fresh:pool;if(a.length)api.go("#explore-"+a[Math.floor(Math.random()*a.length)].id)};
    filter();
  }
  let active=0,cleanup;
  function stop(){
    active++;
    if(typeof cleanup==="function")cleanup();
    cleanup=null;
  }
  function matches(k){
    return /^(adventure|globe|museum|profiles|compare3d|passport|courses|explore|guide|offline|panorama)(-|$)/.test(k);
  }
  async function open(k){
    const ticket=active, [page,n]=k.split("-"),s=sites.find(s=>s.id===+n);
    try{
      if(page==="adventure")return directory();
      if(["passport","profiles","courses"].includes(page)){cleanup=Learning.hub(root,api);return}
      if(page==="guide"){cleanup=Learning.guide(root,api,(s||last()).id);return}
      if(page==="offline"){cleanup=OfflineTrip.open(root,api);return}
      if(page==="explore"&&!s)return directory();
      root.innerHTML=`<div class="adv-busy" role="status"><img src="images/guide.webp" width="76" alt="ポチ">たんけんの じゅんび中…</div>`;
      await load("vendor/three.min");
      if(ticket!==active)return;
      if(page==="panorama"){
        await load("panorama");
        if(ticket===active)cleanup=Panorama.open(root,api);
        return;
      }
      await Promise.all(["model-kit","models-first","models-world","planet","stage","expedition"].map(load));
      if(ticket!==active)return;
      if(["globe","museum"].includes(page))cleanup=Planet[page](root,api);
      else if(page==="compare3d")cleanup=Expedition.compare(root,api);
      else if(s)cleanup=Expedition.explore(root,api,s);
      else directory();
    }catch(error){
      if(ticket!==active)return;
      console.error(error);
      root.innerHTML=`<div class="adv-busy" role="alert"><p>たんけんの じゅんびが できなかったよ。</p><button class="btn sunny">もう一ど</button><a href="#catalogue">ずかんに もどる</a></div>`;
      root.querySelector("button").onclick=()=>{stop();open(k)};
    }
  }
  return {open,matches,stop,welcome};
};
