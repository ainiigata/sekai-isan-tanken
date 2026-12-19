// Natural Earth, equirectangular projection. The callouts are separate from
// the geographic points. [x,y] pairs in this list are for the labels only.
(() => {
  "use strict";
  const japan = { id:0, pref:"日本", country:"JP", pin:[139.76,35.68] };
  const areas = [
    ["ぜんぶ", "#0c75b9", [-144, 88, 324, 165], {}],
    ["アジア", "#91503b", [5, 65, 165, 84], {
      JO:[15,28], IN:[38,67], KH:[67,82], CN:[60,17], JP:[87,46],
    }],
    ["ヨーロッパ", "#7854b6", [-32, 66, 76, 39], {
      FR:[25,24], IT:[74,75],
    }],
    ["アフリカ", "#b3520c", [-29, 51, 121, 63], {
      EG:[35,22], TZ:[65,69],
    }],
    ["南北アメリカ", "#007864", [-153, 68, 192, 117], {
      US:[54,21], EC:[21,42], PE:[27,83], AR:[72,73],
    }],
    ["オセアニア", "#006ab6", [94, 6, 86, 48], {
      AU:[45,24],
    }],
  ];
  // Spread neighbouring labels apart on the overview, including Petra and Giza.
  const overview = {
    US:[19,19], EC:[10,49], PE:[18,72], AR:[34,84],
    FR:[35,14], IT:[49,10], EG:[40,41], JO:[56,32], TZ:[53,68],
    IN:[68.5,46], CN:[74,14], KH:[81,61], JP:[92,28], AU:[89,82],
  };
  const groupOf = s => areas.findIndex(([, , ,labels]) => labels[s.country]);
  const color = s => s.id ? areas[groupOf(s)]?.[1] || "#116596" : "#bb3758";
  let area = 0;

  window.updateWorldStamps = (abroad, has) => {
    let count = 0;
    for (const s of abroad) {
      const got = has("stamps", s.id);
      if (got) count++;
      const stamp = document.querySelector(`[data-passport="${s.id}"]`);
      if (stamp) stamp.hidden = !got;
    }
    const counter = document.querySelector(".world-count");
    if (counter) counter.textContent = count + " / " + abroad.length;
  };

  window.showWorld = ({root,abroad,has,focusPlace,icon,title,tabs,countryCount,travelCount}) => {
    const focussed = abroad.find(s=>s.id===focusPlace);
    if (focussed) area = Math.max(0,groupOf(focussed));
    const numbers = new Map(abroad.map((s,index)=>[s.id,index+1]));
    root.innerHTML = `<section class="wrap inner world-atlas">
      ${tabs}
      <div class="world-spread">
        <div class="passport">
          <div class="travel-cover">
            <h1>せかいの たび</h1>
            <p>${countryCount}かこくへ 出ぱつ！</p>
            <div>${icon("Stamp",18)}スタンプ <b class="world-count"></b></div>
          </div>
          <div class="trip-buttons">
            <a class="btn tomato-btn" href="#world-films">${icon("CirclePlay")}がいこくの アニメ</a>
            <button class="btn sunny" data-go="round" data-key="world">${icon("CircleQuestionMark")}クイズ ${travelCount}もん</button>
          </div>
        </div>
        <div class="ocean-frame">
          <div class="world-ocean" role="group" aria-label="せかいの ちず。ばんごうを おしてね"></div>
        </div>
      </div>
      <div class="zoom-areas" role="group" aria-label="ちいきを えらんで ちずを 大きく">
        ${areas.map(([name,hue],n)=>`<button data-area="${n}" style="--hue:${hue}">${name}</button>`).join("")}
      </div>
      <div class="stop-list" aria-live="polite"></div>
      <p class="hm-note">ちずの 小さな てんが たからものの ばしょだよ。日本の てんは とうきょうだよ。</p>
    </section>`;
    const sea = root.querySelector(".world-ocean");
    const stops = root.querySelector(".stop-list");
    const controls = root.querySelectorAll("[data-area]");
    function draw(){
      const [,,[west,north,w,h],labels] = areas[area];
      const list = area ? abroad.filter(site=>groupOf(site)===area) : abroad;
      const sites = area===0 || area===1 ? [japan,...list] : list;
      const lines=[], markers=[];
      for (const s of sites) {
        const x=(s.pin[0]-west)/w*100, y=(north-s.pin[1])/h*100;
        const [ax,ay]=labels[s.country] || overview[s.country] || [x,y];
        lines.push(`<line x1="${x}%" y1="${y}%" x2="${ax}%" y2="${ay}%" stroke="${color(s)}" stroke-width="1.75"/>
          <circle cx="${x}%" cy="${y}%" r="4.4" fill="${color(s)}" stroke="white" stroke-width="1.8"/>`);
        const action=s.id?'data-go="site" data-id="'+s.id+'"':'data-go="map"';
        const current=s.id && focusPlace===s.id;
        markers.push(`<button ${action} class="atlas-pin ${current?'here':''}" style="left:${ax}%;top:${ay}%;--pin:${color(s)}" aria-label="${s.pref}　${s.kana || 'にほんの ちず'}">
           <b>${s.id?numbers.get(s.id):"日"}</b><span>${s.pref}</span>
         </button>`);
      }
      controls.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===area)));
      sea.classList.toggle("detailed",!!area);
      sea.innerHTML = `<img src="images/land.svg" alt="" style="width:${36000/w}%;height:${18000/h}%;left:${-(west+180)/w*100}%;top:${-(90-north)/h*100}%">
        <svg class="pin-lines" aria-hidden="true">${lines.join("")}</svg>
        ${markers.join("")}`;
      stops.innerHTML = list.map(s=>`<button data-go="site" data-id="${s.id}" class="world-stop ${s.id===focusPlace?'selected':''}" style="--flag:${color(s)}">
          <img src="${s.image}" alt="">
          <span><small><b>${numbers.get(s.id)}</b>${s.pref}</small><strong>${title(s)}</strong></span>
          <i hidden data-passport="${s.id}" aria-label="スタンプ ゲット">${icon("BadgeCheck",29,"#ffcc2f")}</i>
          ${icon("ChevronRight",21)}
        </button>`).join("");
      window.updateWorldStamps(abroad,has);
    }
    controls.forEach((button,index)=>{
      button.onclick=()=>{
        if(area===index)return;
        area=index;
        window.TankenSound.play("travel");
        draw();
      };
    });
    draw();
  };
})();
