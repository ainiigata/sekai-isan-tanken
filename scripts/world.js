// Same equirectangular projection as images/land.svg.
// The selected viewport changes, never the geographic coordinates of the pins.
(() => {
  "use strict";
  const japan = { id: 0, pref: "日本", country: "JP", pin: [139.76, 35.68] };
  const travelColors = { EG: "#c0531b", FR: "#2666b6", AU: "#007961", JP: "#c53058" };
  const labelSide = { EG: "below", FR: "above", AU: "below", JP: "above" };
  const position = ({ pin: [lon, lat] }) => [10 * (lon + 180), 10 * (90 - lat)];
  const [startX, startY] = position(japan);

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

  window.showWorld = ({root, abroad, has, focusPlace, icon, title, tabs, countryCount, travelCount}) => {
    const flag = (site) => {
      const [x, y] = position(site);
      const c = site.country;
      const action = site.id ? 'data-go="site" data-id="'+site.id+'"' : 'data-go="map"';
      return `<div class="geo-marker ${labelSide[c] || 'above'} ${site.id && focusPlace===site.id ? 'here' : ''}"
        style="left:${x/36}%;top:${y/18}%;--flag:${travelColors[c] || "#065d92"}">
        <button ${action} aria-label="${site.pref}　${site.kana || 'にほんの ちず'}">
          <i aria-hidden="true"></i><span>${site.pref}</span>
        </button>
      </div>`;
    };
    const lines = abroad.map(site => {
      const [x,y] = position(site);
      const bend = Math.min(y-55, Math.abs(startX-x)*.32+155);
      const path = `M${startX} ${startY}Q${(startX+x)/2 + (x>startX?175:0)} ${(startY+y)/2 - bend} ${x} ${y}`;
      return `<path class="journey" d="${path}" fill="none" stroke="${travelColors[site.country] || "#1377ba"}" stroke-width="6" stroke-dasharray="13 17" stroke-linecap="round"/>`;
    }).join("");
    const stops = abroad.map(s=>`<button data-go="site" data-id="${s.id}" class="world-stop ${s.id===focusPlace?'selected':''}" style="--flag:${travelColors[s.country] || "#1377ba"}">
      <img src="${s.image}" alt="">
      <span><small>${icon("MapPin",16)}${s.pref}</small>
        <strong>${title(s)}</strong>
      </span>
      <i hidden data-passport="${s.id}" aria-label="スタンプ ゲット">${icon("BadgeCheck",29,"#ffcc2f")}</i>
      ${icon("ChevronRight",21)}
    </button>`).join("");
    root.innerHTML = `<section class="wrap inner world-atlas">
      ${tabs}
      <div class="world-spread">
        <div class="passport">
          <div class="travel-cover">
            <h1>せかいの たび</h1>
            <p>${countryCount}かこくへ 出ぱつ！</p>
            <div>${icon("Stamp",18)}<span>スタンプ</span><b class="world-count"></b></div>
          </div>
          <div class="stop-list">${stops}</div>
        </div>
        <div class="world-ocean" role="group" aria-label="せかいの ちず。くにの なまえを おすと ひらくよ">
          <div class="world-canvas">
            <img src="images/land.svg" alt="">
            <svg viewBox="0 0 3600 1800" preserveAspectRatio="none" aria-hidden="true">
              <path d="M0 900H3600" stroke="#ffffffa0" stroke-width="3" stroke-dasharray="18 22"/>
              ${lines}
            </svg>
            ${[japan,...abroad].map(flag).join("")}
          </div>
          <button type="button" class="world-zoom" aria-pressed="false">${icon("Globe",20)}<span>せかい ぜんたい</span></button>
        </div>
      </div>
      <div class="trip-buttons">
        <a class="btn tomato-btn" href="#world-films">${icon("CirclePlay")}がいこくの アニメ</a>
        <button class="btn sunny" data-go="round" data-key="world">${icon("CircleQuestionMark")}クイズ ${travelCount}もん</button>
      </div>
      <p class="hm-note">てんは たからものが ある ばしょだよ。日本の てんは とうきょうだよ。</p>
    </section>`;
    const zoom = root.querySelector(".world-zoom");
    const sea = root.querySelector(".world-ocean");
    function redraw(wide) {
      sea.classList.toggle("wide",wide);
      zoom.setAttribute("aria-pressed",String(wide));
      zoom.querySelector("span").textContent=wide?"近くで 見る":"せかい ぜんたい";
    }
    if (abroad.some(s=>s.pin[0] < -29 || s.pin[1]<-44 || s.pin[1]>60)) redraw(true);
    zoom.onclick = () => {
      window.TankenSound.play("travel");
      redraw(!sea.classList.contains("wide"));
    };
    window.updateWorldStamps(abroad,has);
  };
})();

