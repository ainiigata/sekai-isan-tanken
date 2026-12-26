"use strict";
// The cover and the index share the existing hash router and the same site IDs.
window.createVoyage = ({icon, showPlace, reduced}) => {
  const chapters = [
    {id:40, image:"venice", name:"水の都", place:"イタリア　／　ベネチア", lines:["この町の道は、","水でできている。"], alt:"ポチと運河を渡るゴンドラを眺める"},
    {id:28, image:"giza", name:"砂漠の遺跡", place:"エジプト　／　ギザ", lines:["石の山には、","秘密の部屋がある。"], alt:"ポチと砂漠のピラミッドを眺める"},
    {id:32, image:"andes", name:"天空の町", place:"ペルー　／　マチュ・ピチュ", lines:["雲の上に、","町を築いた人々。"], alt:"ポチとアンデスの高い山に広がる町を眺める"},
  ];
  const menu = [
    ["探検する", [
      ["home","House","旅の表紙"], ["catalogue","BookOpen","世界遺産図鑑"],
      ["globe","Globe","3D地球儀"], ["adventure","Binoculars","3D探検"],
      ["map","Map","日本の地図"], ["world","Earth","世界の地図"],
      ["theater","CirclePlay","動画シアター"], ["panorama","Eye","360°写真"]
    ]],
    ["たしかめる", [
      ["quiz","CircleQuestionMark","クイズ"],["missions","Flag","国別ミッション"],
      ["courses","Compass","冒険コース"],["guide","PawPrint","ポチに聞く"],
      ["compare3d","Grid2x2","大きさくらべ"], ["ranking","Trophy","ランキング"],
      ["ranking-country","Earth","国別登録数ランキング"]
    ]],
    ["旅の記録", [
      ["passport","BookHeart","発見帳"],["museum","Landmark","3D博物館"],
      ["book","Stamp","スタンプ帳"],["profiles","Settings","隊員と記録"]
    ]],
    ["家や学校で", [
      ["offline","Backpack","おでかけ教材"],["courses-class","NotebookTabs","授業のコース"],
      ["courses-pair","Compass","親子で探検"],["passport-craft","Puzzle","紙の工作"]
    ]],
  ];
  const primary = [["catalogue","BookOpen","図鑑"],["globe","Globe","地図"],["adventure","Binoculars","3D探検"],["passport","BookHeart","発見帳"]];
  const cover = document.querySelector("#contents");
  const trigger = document.querySelector("#contents-toggle");
  const row = ([key,symbol,text])=>`<a href="#${key}">${icon(symbol,21)}${text}</a>`;
  document.querySelector("#header nav").innerHTML=primary.map(row).join("");
  cover.innerHTML=`<div class="toc-top"><h2 id="contents-title">探検メニュー</h2><button type="button" aria-label="メニューを閉じる" autofocus>${icon("X",26)}</button></div>
    ${menu.map(([title,entries])=>`<section><h3>${title}</h3><div>${entries.map(row).join("")}</div></section>`).join("")}`;
  trigger.onclick=()=>{
    cover.showModal();
    trigger.setAttribute("aria-expanded","true");
    cover.scrollTop=0;
  };
  cover.addEventListener("close",()=>trigger.setAttribute("aria-expanded","false"));
  cover.addEventListener("click",e=>{
    if(e.target.closest("a,button") || (e.target===cover&&e.clientX<cover.getBoundingClientRect().left))cover.close();
  });
  const mark=(a,current)=>{
    if(a.hash==="#"+current)a.setAttribute("aria-current","page");
    else a.removeAttribute("aria-current");
  };
  function navigation(key){
    if(cover.open)cover.close();
    const section=key.split("-")[0];
    const current=({world:"globe",map:"globe",panorama:"globe",museum:"adventure",explore:"adventure",
      compare3d:"adventure",book:"passport",profiles:"passport",study:"catalogue"})[section]||section;
    document.querySelectorAll("#header nav a").forEach(a=>mark(a,current));
    cover.querySelectorAll("a").forEach(a=>mark(a,key.startsWith("ranking-country") ? "ranking-country" : section==="ranking" ? section : key));
    document.body.dataset.route=section;
  }
  let current=0;
  function mount(section){
    const $=s=>section.querySelector(s);
    section.innerHTML=`<div class="story-views"></div>
      <div class="story-lead" aria-live="polite" aria-atomic="true">
        <p></p><h1></h1>
        <button type="button" class="depart">${icon("Compass",36)}ポチと出発 ${icon("ArrowRight",32)}</button>
      </div>
      <div class="story-foot">
        <div class="chapters" role="group" aria-label="旅を選ぶ">
        ${chapters.map(({name},i)=>`<button type="button" data-chapter="${i}"><span>0${i+1}</span>${name}</button>`).join("")}
        </div>
        <button class="scroll-index" aria-label="下の探検を見る">${icon("ChevronDown",24)}</button>
      </div>`;
    const buttons=[...section.querySelectorAll("[data-chapter]")];
    const views=$(".story-views");
    function change(n){
      current=(n+chapters.length)%chapters.length;
      const c=chapters[current];
      if(!views.children[current].hasChildNodes()){
        views.children[current].innerHTML=`${current===0?'<source media="(max-aspect-ratio: 4/5)" srcset="images/voyage-portrait.webp">':""}
          <img fetchpriority="high" alt="${c.alt}" src="images/voyage-${c.image}.webp">`;
      }
      section.dataset.story=c.image;
      buttons.forEach((b,i)=>{
        b.setAttribute("aria-pressed",String(i===current));
        views.children[i].setAttribute("aria-hidden",String(i!==current));
      });
      $(".story-lead p").textContent=c.place;
      $(".story-lead h1").innerHTML=c.lines.join("<br>");
      if(!reduced.matches&&section.isConnected)$(".story-lead").animate(
        [{opacity:.35,transform:"translateY(5px)"},{opacity:1,transform:"none"}],{duration:280});
    }
    buttons.forEach((b,i)=>{
      views.append(document.createElement("picture"));
      b.onclick=()=>{if(i!==current)change(i)};
      b.onkeydown=e=>{
        if(!["ArrowLeft","ArrowRight"].includes(e.key))return;
        e.preventDefault();
        change(i+(e.key==="ArrowLeft"?-1:1));
        buttons[current].focus({preventScroll:true});
      };
    });
    $(".depart").onclick=()=>showPlace(chapters[current].id);
    $(".scroll-index").onclick=()=>section.nextElementSibling.scrollIntoView({behavior:reduced.matches?"instant":"smooth"});
    let origin;
    section.addEventListener("touchstart",e=>{
      origin=e.touches.length===1&&!e.target.closest("button")?e.touches[0]:null;
    },{passive:true});
    section.addEventListener("touchcancel",()=>{origin=null},{passive:true});
    section.addEventListener("touchend",e=>{
      if(!origin)return;
      const delta=origin.clientX-e.changedTouches[0].clientX;
      if(Math.abs(delta)>54&&Math.abs(delta)>1.6*Math.abs(origin.clientY-e.changedTouches[0].clientY))change(current+Math.sign(delta));
      origin=null;
    },{passive:true});
    change(current);
  }
  function features(){
    return `<section class="story-index wrap" aria-labelledby="feature-title">
      <div class="story-heading"><h2 id="feature-title">今日の探検</h2>
        <a href="#adventure">3D探検の一覧 ${icon("ArrowRight",18)}</a></div>
      <div class="features">
        <a href="#explore-2"><img loading="lazy" src="images/exhibit-himeji.webp" alt=""><span>日本　／　姫路城</span>
          <strong>外からは五重。中は何階？</strong>${icon("ArrowRight")}</a>
        <a href="#study-28"><img loading="lazy" src="images/plate-giza.webp" alt=""><span>エジプト　／　ギザ</span>
          <strong>ピラミッドの内部をたどる</strong>${icon("ArrowRight")}</a>
        <a href="#explore-67"><img loading="lazy" src="images/solstice.webp" alt=""><span>メキシコ　／　チチェン・イッツァ</span>
          <strong>光のヘビは、いつ現れる？</strong>${icon("ArrowRight")}</a>
      </div>
      <div class="story-tools">${[["theater","CirclePlay","動画"],["quiz","CircleQuestionMark","クイズ"],["book","Stamp","スタンプ帳"],["ranking","Trophy","ランキング"],["missions","Flag","国別ミッション"],["museum","Landmark","3D博物館"]].map(row).join("")}</div>
    </section>`;
  }
  return {navigation,mount,features};
};
