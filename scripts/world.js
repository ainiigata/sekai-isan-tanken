// Natural Earth, equirectangular projection. The callouts are separate from
// the geographic points. [x,y] pairs in this list are for the labels only.
(() => {
  "use strict";
  const japan = { id:0, pref:"日本", country:"JP", pin:[139.76,35.68] };
  const areas = [
    ["ぜんぶ", "#0c75b9", [-148,85,336,164], {}],
    ["アジア", "#9b4831", [11.6,57.9,156.9,81.6], {
      TR:[8.1,9.8],GE:[23.1,10.4],KZ:[37,9.5],KG:[50.9,9.7],MN:[64.8,9.7],CN:[78.5,9.7],KR:[92.3,12.6],
      LB:[7.8,29.4],AM:[21.6,29.5],UZ:[39.6,29.8],IN:[54.2,29.7],NP:[69.3,33.4],JP:[90.7,33.3],
      IL:[7.9,49.4],BH:[21.8,49],IR:[35.8,49.3],BD:[49.7,52.9],PH:[77.5,52.6],VN:[91.7,52.4],
      JO:[7.8,69.7],QA:[21.8,69.1],OM:[35.8,71.2],PK:[50,71.7],KH:[64.9,71.7],MM:[78.6,71.4],LA:[92.3,71.3],
      SA:[7.9,88.9],AE:[21.9,90.2],LK:[35.8,90.3],TH:[49.7,90.4],SG:[63.9,90.4],ID:[78.2,90.4],MY:[92.2,90.4],
    }],
    ["ヨーロッパ", "#7049ab", [-30.8,74.6,77.6,59.2], {
      IS:[7.9,10],CZ:[22.2,9.6],NO:[36.3,9.6],DK:[50.5,10.3],SE:[64.4,9.7],FI:[78.3,9.8],EE:[92.2,10.2],
      IE:[7.8,30.7],NL:[21.6,30.4],AT:[35.4,28.4],PL:[49.2,30.2],LV:[78.3,28.8],LT:[92.2,29.2],
      GB:[8.4,50.3],BE:[22.6,49.2],DE:[36.6,53],SK:[85.6,48.4],
      FR:[8.4,69.9],PT:[22.6,69.4],IT:[37.1,71.8],HR:[51,69.9],ME:[64.7,71],BG:[78.5,67.4],RO:[92.3,68.9],
      ES:[8,90],CH:[23,89],SI:[36.9,90.5],MT:[51,89.8],BA:[64.8,89.8],HU:[78.6,88.2],GR:[92.3,88.7],
    }],
    ["アフリカ", "#a34b08", [-26.3,49.1,95.6,94.8], {
      MA:[9.6,16.9],DZ:[27.2,9.8],TN:[44.9,24.2],EG:[61.8,11.2],
      SN:[10.4,48],UG:[45.7,43.1],TZ:[61,38.8],ET:[77.9,29],SC:[91.8,47.3],
      NA:[29.2,69.2],BW:[44.1,61.9],RW:[60.6,63.3],KE:[75.8,57.9],MU:[92.1,66.1],
      ZA:[36.3,90],ZM:[54.1,82.2],ZW:[68.4,84.9],MG:[85.9,87.2],
    }],
    ["南北アメリカ", "#007864", [-141.8,66.4,119.3,110.1], {
      CA:[11.3,19],US:[52.4,11.2],CU:[66.4,27.1],MX:[34.7,22.1],
      GT:[18.9,38.9],BZ:[50.9,30.2],CO:[66,45.9],VE:[83.2,46],
      HN:[11.6,61.8],CR:[28.7,58.2],PA:[52.1,61.8],BO:[73.1,65.6],BR:[91.8,66.9],
      CL:[16,86.4],EC:[35.2,87.7],PE:[49.8,86.1],UY:[63.8,87.8],AR:[86.2,90.2],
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
      <div class="world-switcher">
        ${tabs}
        <div class="world-all" role="navigation" aria-label="世界遺産をすべて見る">
          <span>全${window.Heritage.entries.length.toLocaleString("ja-JP")}件から探す</span>
          <a href="#catalogue">${icon("BookOpen",19)}図鑑</a>
        </div>
      </div>
      <div class="world-spread">
        <div class="passport">
          <div class="travel-cover">
            <h1>海外の3D模型</h1>
            <p>${countryCount}か国・${abroad.length}件</p>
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
    // Keep the shared globe link, grouped with the other full-catalogue view.
    const globe = root.querySelector('.map-tabs a[href="#globe"]');
    if (globe) root.querySelector(".world-all a").before(globe);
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
        const number=numbers.get(s.id);
        markers.push(`<button ${action} class="atlas-pin ${current?'here':''}${number>=100?' three-digits':''}" style="left:${ax}%;top:${ay}%;--pin:${color(s)}" title="${s.pref}　${s.name || 'にほんの ちず'}" aria-label="${s.pref}　${s.kana || 'にほんの ちず'}${s.id ? '、'+number+'ばん' : ''}">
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
      sea.classList.toggle("many-pins",area !== 0 && sites.length > 16);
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
