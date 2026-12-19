// Natural Earth, equirectangular projection. The callouts are separate from
// the geographic points. [x,y] pairs in this list are for the labels only.
(() => {
  "use strict";
  const japan = { id:0, pref:"日本", country:"JP", pin:[139.76,35.68] };
  const areas = [
    ["ぜんぶ", "#0c75b9", [-148, 85, 328, 164], {}],
    ["アジア", "#9b4831", [10,66,155,91], {
      TR:[12,14],UZ:[33,14],CN:[59,13],KR:[76,14],JO:[12,42],NP:[46,38],
      JP:[91,36],VN:[64,40],IN:[32,59],TH:[51,64],PH:[82,62],LK:[34,87],ID:[70,88],KH:[66,64],
    }],
    ["ヨーロッパ", "#7049ab", [-31,71,69,46], {
      GB:[29,29],IS:[12,13],NL:[52,14],DE:[66,31],CZ:[83,40],AT:[68,55],
      GR:[85,80],IT:[54,80],FR:[38,52],PT:[14,65],ES:[32,83],
    }],
    ["アフリカ", "#a34b08", [-25,48,102,88], {
      MA:[13,15],EG:[51,15],ET:[78,37],TZ:[74,62],BW:[57,65],NA:[24,70],ZA:[42,87],
    }],
    ["南北アメリカ", "#007864", [-145,70,132,120], {
      CA:[17,15],US:[64,16],MX:[24,36],BZ:[48,37],EC:[30,58],PE:[52,66],
      AR:[68,84],BR:[83,57],CL:[14,79],
    }],
    ["オセアニア", "#0064a8", [99,18,81,71], {
      PW:[21,25],AU:[40,64],NZ:[77,84],
    }],
  ];
  const overview = [null, [77,32],[44,14],[48,65],[19,42],[81,81]];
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
    // Keep the first 13 passport numbers stable when new films lead the catalogue.
    const sequence = [...abroad.filter(s=>s.id<=40), ...abroad.filter(s=>s.id>40)];
    const numbers = new Map(sequence.map((s,index)=>[s.id,index+1]));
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
          <div class="world-ocean" role="group" aria-label="せかいの ちず。ちいきを えらんで、ばんごうを おしてね"></div>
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
      const list = area ? sequence.filter(site=>groupOf(site)===area) : sequence;
      const sites = area===0 || area===1 ? [japan,...list] : list;
      const lines=[], markers=[];
      for (const s of sites) {
        const x=(s.pin[0]-west)/w*100, y=(north-s.pin[1])/h*100;
        if(!area) {
          lines.push(`<circle cx="${x}%" cy="${y}%" r="3.5" fill="${color(s)}" stroke="white" stroke-width="1.3"/>`);
          continue;
        }
        const [ax,ay]=labels[s.country];
        lines.push(`<line x1="${x}%" y1="${y}%" x2="${ax}%" y2="${ay}%" stroke="${color(s)}" stroke-width="1.75"/>
          <circle cx="${x}%" cy="${y}%" r="4.4" fill="${color(s)}" stroke="white" stroke-width="1.8"/>`);
        const action=s.id?'data-go="site" data-id="'+s.id+'"':'data-go="map"';
        const current=s.id && focusPlace===s.id;
        markers.push(`<button ${action} class="atlas-pin ${current?'here':''}" style="left:${ax}%;top:${ay}%;--pin:${color(s)}" aria-label="${s.pref}　${s.kana || 'にほんの ちず'}">
           <b>${s.id?numbers.get(s.id):"日"}</b><span>${s.pref}</span>
         </button>`);
      }
      if(!area) {
        areas.forEach(([name,hue],i)=>{
          if(!i) return;
          const [x,y]=overview[i];
          const size=sequence.filter(s=>groupOf(s)===i).length;
          markers.push(`<button class="atlas-region" style="left:${x}%;top:${y}%;--pin:${hue}" data-region="${i}" aria-label="${name}の ちずを ひらく、${size}けん">${name}<b>${size}</b></button>`);
        });
      }
      controls.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===area)));
      sea.classList.toggle("detailed",!!area);
      sea.innerHTML = `<img src="images/land.svg" alt="" style="width:${36000/w}%;height:${18000/h}%;left:${-(west+180)/w*100}%;top:${-(90-north)/h*100}%">
        <svg class="pin-lines" aria-hidden="true">${lines.join("")}</svg>
        ${markers.join("")}`;
      sea.querySelectorAll("[data-region]").forEach(button=>{
        button.onclick=()=>{
          const index=Number(button.dataset.region);
          controls[index].click();
          sea.querySelector("button")?.focus({preventScroll:true});
        };
      });
      stops.innerHTML = list.map(s=>`<button data-go="site" data-id="${s.id}" class="world-stop ${s.id===focusPlace?'selected':''}" style="--flag:${color(s)}">
          <img loading="lazy" src="${s.image}" alt="">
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
