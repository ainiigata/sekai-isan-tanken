// Natural Earth, equirectangular projection. The callouts are separate from
// the geographic points. [x,y] pairs in this list are for the labels only.
(() => {
  "use strict";
  const japan = { id:0, pref:"日本", country:"JP", pin:[139.76,35.68] };
  const areas = [
    ["ぜんぶ", "#0c75b9", [-148,85,336,164], {}],
    ["アジア", "#9b4831", [4,70,160,103], {
      TR:[9,10],GE:[25,14],UZ:[41,10],MN:[58,10],CN:[73,16],KR:[88,10],
      IL:[9,29],NP:[48,29],BD:[61,39],VN:[77,43],JP:[92,29],
      JO:[9,49],IR:[22,49],IN:[44,52],PH:[91,54],
      PK:[30,69],TH:[51,71],KH:[78,78],MY:[92,73],
      AE:[15,84],LK:[30,89],SG:[51,90],ID:[65,88],
    }],
    ["ヨーロッパ", "#7049ab", [-29,74,71,49], {
      IS:[15,10],NO:[42,10],DK:[57,14],SE:[72,15],FI:[88,13],
      GB:[18,30],NL:[34,30],DE:[49,34],CZ:[72,37],PL:[91,34],
      BE:[26,49],RO:[91,53],
      FR:[18,68],CH:[43,62],AT:[57,75],HU:[85,72],
      PT:[12,87],ES:[28,90],IT:[42,82],HR:[71,85],GR:[88,91],
    }],
    ["アフリカ", "#a34b08", [-28,54,104,99], {
      MA:[10,21],TN:[27,17],EG:[62,13],ET:[72,34],
      UG:[50,45],KE:[75,55],TZ:[61,70],MG:[80,75],
      ZM:[45,64],BW:[37,91],NA:[30,72],ZA:[55,91],
    }],
    ["南北アメリカ", "#007864", [-145,75,133,128], {
      CA:[14,26],US:[47,10],CU:[61,19],MX:[38,30],
      GT:[32,49],BZ:[58,39],CO:[72,45],VE:[86,57],
      EC:[28,69],PE:[44,71],BO:[66,66],BR:[87,79],AR:[59,85],CL:[19,88],
    }],
    ["オセアニア", "#0064a8", [101,24,82,80], {
      PW:[23,19],AU:[34,64],NZ:[73,86],FJ:[77,33],
    }],
  ];
  const overview = [null, [77,32],[44,14],[48,65],[19,42],[81,81]];
  window.tripRegions = areas.slice(1).map(([name,color,,labels]) => ({ name,color,codes:Object.keys(labels) }));
  const groupOf = s => areas.findIndex(([, , ,labels]) => labels[s.country]);
  const color = s => s.id ? areas[groupOf(s)]?.[1] || "#116596" : "#bb3758";
  // Passport numbering predates catalogue ordering. The first 13 keep their original order.
  const firstStops = [31,32,33,34,35,36,37,38,39,40,28,29,30];
  const travelOrder = ({id}) => id <= 40 ? firstStops.indexOf(id) : id;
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
    const sequence = [...abroad].sort((a,b)=>travelOrder(a)-travelOrder(b));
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
        lines.push(`<g><line x1="${x}%" y1="${y}%" x2="${ax}%" y2="${ay}%" stroke="${color(s)}" stroke-width="1.75"/>
          <circle cx="${x}%" cy="${y}%" r="4.4" fill="${color(s)}" stroke="white" stroke-width="1.8"/></g>`);
        const action=s.id?'data-go="site" data-id="'+s.id+'"':'data-go="map"';
        const current=s.id && focusPlace===s.id;
        markers.push(`<button ${action} class="atlas-pin ${current?'here':''}" style="left:${ax}%;top:${ay}%;--pin:${color(s)}" aria-label="${s.pref}　${s.kana || 'にほんの ちず'}${s.id ? '、'+numbers.get(s.id)+'ばん' : ''}">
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
      sea.classList.toggle("many-pins",area !== 0 && sites.length > 20);
      // Leave room for Fiji's dot near the date line and continue the land to the east.
      const land = offset => `<img src="images/land.svg" alt="" style="width:${36000/w}%;height:${18000/h}%;left:${(offset-west-180)/w*100}%;top:${-(90-north)/h*100}%">`;
      sea.innerHTML = `${land(0)}${west+w>180 ? land(360) : ""}
        <svg class="pin-lines" aria-hidden="true">${lines.join("")}</svg>
        ${markers.join("")}`;
      const traces = sea.querySelectorAll(".pin-lines g");
      sea.querySelectorAll(".atlas-pin").forEach((button,i)=>{
        const highlight = () => {
          const active = button.matches(":hover, :focus-visible, .here");
          traces[i].classList.toggle("tracing",active);
          if (active) traces[i].parentNode.append(traces[i]);
        };
        button.onmouseenter = button.onmouseleave = button.onfocus = button.onblur = highlight;
        if (button.classList.contains("here")) highlight();
      });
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
