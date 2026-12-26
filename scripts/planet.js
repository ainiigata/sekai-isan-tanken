(() => {
  "use strict";
  const DEG = Math.PI/180;
  const clamp = (value, lo, hi) => Math.max(lo, Math.min(hi, value));
  const esc = value => String(value).replace(/[&<>"']/g,c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"})[c]);
  const photo = site => window.STUDY[site.id].photos[0].file;
  const photoAlt = site => window.STUDY[site.id].photos[0].caption;
  const prefersStill = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
  const outfits = ["たんけん","パイロット","ガイド"];
  const outfitOf = api => [0,1,2].includes(api.read("outfit",0)) ? api.read("outfit",0) : 0;
  const awarded = (api,id) => api.record.trails[id] === 3;
  const choice = (list, value) => list.map((s,i) => `<option value="${i}"${value === i ? " selected" : ""}>${esc(s)}</option>`).join("");
  const nav = (title,other,url) => `<div class="pg-head"><h1>${title}</h1><div><a href="${url}">${other}</a><a href="#passport">パスポート</a></div></div>`;
  const cover = site => `<img loading="lazy" src="${esc(photo(site))}" alt="${esc(photoAlt(site))}">`;
  const local = root => selector => root.querySelector(selector);
  function disposeTree(node) {
    const disposables = new Set();
    node.traverse(object => {
      if (object.geometry) disposables.add(object.geometry);
      if (!object.material) return;
      for (const material of [].concat(object.material)) {
        disposables.add(material);
        for (const value of Object.values(material)) if (value?.isTexture) disposables.add(value);
      }
    });
    node.removeFromParent();
    for (const item of disposables) item.dispose();
  }
  function setup(container) {
    const canvas = container.querySelector(".pg-render");
    if (!window.THREE) return null;
    const gl = canvas.getContext("webgl2",{antialias:true,alpha:true}) || canvas.getContext("webgl",{antialias:true,alpha:true});
    if (!gl) return null;
    const T = window.THREE, scene = new T.Scene();
    let renderer;
    try { renderer = new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:true}); }
    catch { return null; }
    const sky = new T.HemisphereLight(0xfffdf1,0xd9eaff,1.75);
    const sun = new T.DirectionalLight(0xfff6df,2);
    sun.position.set(-3,5,4);
    scene.add(sky,sun);
    return {renderer,scene,sun,sky};
  }
  // Stop rendering as soon as the scene scrolls out of view, including the
  // lower part of the museum where children edit their guide notes.
  function run(container, world, resize, paint, animate) {
    let frame = 0, dirty = true, last = 0, paused = false, ended = false;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function queue() {
      if (!ended && !paused && !frame && !document.hidden) frame = requestAnimationFrame(draw);
    }
    function refresh() { dirty = true; queue(); }
    function draw(now) {
      frame = 0;
      if (paused || ended || document.hidden) return;
      if (dirty || now-last > 32) {
        dirty = false;
        paint(now,media.matches);
        last = now;
      }
      if (animate(media.matches)) queue();
    }
    function fit() {
      const w = container.clientWidth || 1, h = container.clientHeight || 1;
      const ratio = Math.min(devicePixelRatio || 1,1.65);
      if (world) {
        world.renderer.setPixelRatio(ratio);
        world.renderer.setSize(w,h,false);
      }
      resize(w,h,ratio);
      refresh();
    }
    const observer = new ResizeObserver(fit);
    const visible = new IntersectionObserver(([entry]) => { paused = !entry.isIntersecting; refresh(); });
    observer.observe(container);
    visible.observe(container);
    document.addEventListener("visibilitychange",refresh);
    media.addEventListener?.("change",refresh);
    fit();
    return {
      refresh,
      stop() {
        ended = true;
        cancelAnimationFrame(frame);
        observer.disconnect();
        visible.disconnect();
        document.removeEventListener("visibilitychange",refresh);
        media.removeEventListener?.("change",refresh);
        if (world) {
          disposeTree(world.scene);
          world.renderer.dispose();
          world.renderer.forceContextLoss();
        }
      }
    };
  }
  // Pochi faces +Z, with paws at y=0. Animate only the moving parts so the
  // caller can place, scale or rotate the whole dog in any scene.
  function dog(outfit = 0) {
    const T = window.THREE, pup = new T.Group(), head = new T.Group(), tail = new T.Group();
    const fur = 0xf29439, snow = 0xfff5d8, ink = 0x322023;
    const colors = new Map(), sphere = new T.SphereGeometry(1, 20, 14);
    function add(group, geometry, color, x, y, z) {
      if (!colors.has(color)) colors.set(color, new T.MeshStandardMaterial({color,roughness:0.78}));
      const m = new T.Mesh(geometry, colors.get(color));
      m.position.set(x,y,z);
      group.add(m);
      return m;
    }
    function ball(group,color,x,y,z,w,h,d) {
      const b = add(group,sphere,color,x,y,z);
      b.scale.set(w,h,d);
      return b;
    }
    function line(group, color, coords, r) {
      const curve = new T.CatmullRomCurve3(coords.map(p => new T.Vector3(...p)));
      add(group, new T.TubeGeometry(curve, 14, r, 8), color,0,0,0);
    }
    pup.add(head,tail);
    head.position.set(0,1.29,0.14);
    tail.position.set(0,0.62,-0.37);
    line(tail,fur,[[0,0,0],[0.36,0.04,-0.22],[0.55,0.31,-0.20],[0.38,0.51,-0.17],[0.21,0.36,-0.18]],0.104);
    ball(tail,snow,0.21,0.36,-0.18,0.11,0.12,0.11);
    ball(pup,fur,0,0.62,0,0.38,0.49,0.45);
    ball(pup,snow,0,0.62,0.2,0.315,0.405,0.31);
    const eyes = [];
    for (const side of [-1,1]) {
      for (const z of [-0.23,0.27]) {
        ball(pup,fur,side*0.202,0.28,z,0.129,0.225,0.14);
        ball(pup,snow,side*0.202,0.105,z+0.026,0.135,0.105,0.16);
      }
      const ear = add(head,new T.ConeGeometry(0.227,0.45,12),fur,side*0.34,0.44,0);
      ear.rotation.z = -side*0.32;
      ear.scale.z = 0.72;
      const inside = add(head,new T.ConeGeometry(0.132,0.28,10),0xffab91,side*0.348,0.45,0.078);
      inside.rotation.z = ear.rotation.z;
      inside.scale.z = 0.56;
      ball(head,snow,side*0.178,-0.147,0.274,0.30,0.205,0.18);
      ball(head,snow,side*0.197,0.188,0.388,0.082,0.046,0.047).rotation.z = -side*0.15;
      const eye = new T.Group();
      head.add(eye);
      eye.position.set(side*0.215,0.042,0.431);
      eyes.push(eye);
      ball(eye,ink,0,0,0,0.061,0.077,0.044);
      ball(eye,0xffffff,-0.016,0.025,0.032,0.018,0.02,0.014);
      ball(head,0xffa295,side*0.342,-0.075,0.421,0.06,0.031,0.019);
    }
    ball(head,fur,0,0,0,0.558,0.456,0.456);
    ball(head,snow,0,-0.114,0.412,0.218,0.166,0.13);
    ball(head,ink,0,-0.052,0.54,0.087,0.06,0.049);
    line(head,ink,[[-0.114,-0.133,0.524],[-0.062,-0.17,0.544],[0,-0.138,0.544],[0.062,-0.17,0.544],[0.114,-0.133,0.524]],0.012);
    line(head,ink,[[0,-0.09,0.544],[0,-0.143,0.544]],0.011);
    ball(head,0xed5365,0,-0.202,0.521,0.053,0.065,0.027);
    const cloth = outfit === 1 ? 0x188fc9 : outfit === 2 ? 0x107760 : 0xeb4433;
    ball(pup,cloth,0,0.906,0,0.397,0.122,0.471);
    ball(pup,0xffcf22,0,0.786,0.483,0.085,0.085,0.037);
    if (outfit === 1) {
      for (const s of [-1,1]) {
        ball(head,0x623422,0.55*s,0,0,0.075,0.163,0.15);
        ball(head,0x542b23,0.166*s,0.316,0.313,0.166,0.132,0.068);
        ball(head,0x40ccee,0.166*s,0.32,0.343,0.134,0.101,0.062);
        ball(head,snow,0.166*s-0.04,0.35,0.396,0.025,0.022,0.012);
      }
    } else if (outfit === 2) {
      ball(head,0x166950,0.012,0.425,0.031,0.394,0.107,0.374).rotation.z=0.14;
      ball(head,0x25b189,0,0.52,0.048,0.053,0.051,0.058);
      ball(pup,0x764424,-0.39,0.53,0,0.13,0.24,0.27);
      ball(pup,0xebac4d,-0.40,0.63,0.02,0.139,0.149,0.27);
    } else {
      ball(head,0xf2ac43,0,0.34,0.024,0.438,0.15,0.437);
      ball(head,0xffd169,0,0.314,0.038,0.59,0.044,0.566);
      ball(head,0x93502d,0,0.359,0.02,0.448,0.049,0.44);
      ball(head,0x28c190,0,0.36,0.457,0.049,0.048,0.025);
    }
    pup.userData.tick = t => {
      tail.rotation.y = Math.sin(t*6)*0.49;
      head.rotation.z = Math.sin(t*1.84)*0.065;
      head.rotation.y = Math.sin(t*1.08)*0.17;
      head.position.y = 1.29+Math.sin(t*3)*0.015;
      for (const eye of eyes) eye.scale.y = t%3.8 > 3.63 ? 0.12 : 1;
    };
    return pup;
  }

  // World data is equirectangular. Keep the source [longitude, latitude]
  // and project the *points*, never the offset callouts from the flat map.
  const tokyo = [139.76,35.68];
  const regions = [
    ["世界",94,25,1], ["日本",137,36,7], ["アジア",93,28,1.7],
    ["ヨーロッパ",16,49,2.45], ["アフリカ",19,4,1.55],
    ["北アメリカ",-97,31,1.55], ["南アメリカ",-62,-16,1.7], ["オセアニア",154,-22,1.65]
  ];
  const xyz = ([x,y]) => [Math.cos(y*DEG)*Math.sin(x*DEG), Math.sin(y*DEG), Math.cos(y*DEG)*Math.cos(x*DEG)];
  function greatCircle(from,to) {
    const a = xyz(from), b = xyz(to);
    const arc = Math.acos(clamp(a.reduce((n,k,i) => n+k*b[i],0),-1,1));
    return {
      km: Math.round(arc*6371),
      at(t) {
        if (arc < 0.000001) return to;
        const [x,y,z] = a.map((val,i) => (val*Math.sin((1-t)*arc)+b[i]*Math.sin(t*arc))/Math.sin(arc));
        return [Math.atan2(x,z)/DEG, Math.asin(clamp(y,-1,1))/DEG];
      }
    };
  }
  function globe(root, api) {
    const $ = local(root);
    // UNESCO numbers and teaching material IDs overlap. Only the latter
    // can address a model, an entry in STUDY or a saved 3D visit.
    const {entries:sites,byUid,byLesson,search} = window.Heritage;
    const lessons = new Map(api.sites.map(s=>[s.id,s]));
    const models = [...byLesson.values()];
    const byId = id=>byLesson.get(id);
    const explored = api.read("explored",[]);
    const visited = new Set(Array.isArray(explored) ? explored.filter(id=>byId(id)) : []);
    const kind = s => s.mixed ? "複合遺産" : s.nature ? "自然遺産" : "文化遺産";
    const isJapan = s=>s.codes.includes("JP");
    const region = s=>isJapan(s) ? 1 : regions.findIndex(([name])=>name===s.region);
    const groups = regions.map((_,i)=>i ? sites.filter(s=>region(s)===i) : sites);
    const destination = s=>s.id ? "#explore-"+s.id : "#heritage-"+s.uid;
    const title = s=>lessons.get(s.id)?.name || s.name;
    const place = s=>isJapan(s) ? lessons.get(s.id)?.pref || s.pref : s.pref;
    const marker = s=>`<i aria-hidden="true" class="pg-marker pg-${s.type}">
      <svg viewBox="0 0 32 40" fill="none"><path d="M16 38C13 33 2 23 2 16a14 14 0 0 1 28 0c0 7-11 17-14 22Z" stroke="currentColor" stroke-width="2.6"/><circle cx="16" cy="16" r="5" fill="currentColor"/></svg></i>`;
    const thumbnail = s=>s.id ? cover(s) : s.image ? `<img loading="lazy" src="${esc(s.image)}" alt="">` : marker(s);
    const linked = byUid.get(Number(location.hash.match(/^#globe-(\d+)$/)?.[1]));
    const fuji = byId(17);
    let selected = linked || fuji, opener = true;
    let area = 0, list = sites, night = false, cloudy = true, flying = null, route = null;
    const pageSize = 36;
    let page = 0;
    let lon = 136, lat = 4, zoom = 1;
    const rail = [
      ["globe","地球儀","M12 2a10 10 0 1 0 .01 0 M12 2c-7 5-7 15 0 20 7-5 7-15 0-20 M2 12h20 M4 6.5h16 M4 17.5h16"],
      ["catalogue","図鑑","M12 5Q8 2 1 4v16q6-2 11 1 5-3 11-1V4Q16 2 12 5v16"],
      ["adventure","3D","M2 6.5 12 1l10 5.5v11L12 23 2 17.5z M2 6.5 12 12l10-5.5 M12 12v11"],
      ["quiz","クイズ","M12 2a10 10 0 1 0 .01 0 M9 9c.4-4 6-4 6 0 0 2-3 2.5-3 5 M12 17v.1"],
      ["passport","記録","M2 21h20 M4 17v-6h3v6z M11 17V7h3v10z M18 17V3h3v14z"]
    ];
    root.innerHTML = `<section class="pg-wrap pg-earth pg-intro">
      <div class="pg-sky pg-stage">
        <div class="pg-stars"></div>
        <div class="pg-aura"></div>
        <canvas class="pg-render" aria-hidden="true"></canvas>
        <canvas class="pg-pins" aria-label="地球儀。矢印キーで回し、プラスとマイナスで拡大・縮小。下の一覧からも選べます。" tabindex="0"></canvas>
        <div class="pg-haze"></div><div class="pg-sun"></div>
        <div class="pg-rail">${rail.map(([hash,name,path])=>`<a href="#${hash}" ${hash==="globe"?'aria-current="page"':""}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${path}"/></svg>${name}</a>`).join("")}</div>
        <div class="pg-hero">
          <h1>地球を回して、<br>旅に出よう。</h1><p>世界遺産&ensp;${sites.length.toLocaleString("ja-JP")}件</p>
          <button data-pg="start"><svg viewBox="0 0 32 24" fill="currentColor" aria-hidden="true"><path d="M1 5 5 4l12 3 9-5q5-2 5 1.5C30 6 24 8 21 11l-2 11-3 1-3-9-7 3-4-1 3-3-4-4 3-1 5 2 2-1z"/></svg>日本から出発</button>
          <button class="pg-search-link" data-pg="directory"><svg viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 7 7"/></svg>世界から探す</button>
        </div>
        <div class="pg-preview"></div>
        <div class="pg-zoom"><button data-pg="plus" aria-label="拡大">＋</button><button data-pg="minus" aria-label="縮小">−</button></div>
        <button class="pg-skip" data-pg="skip" hidden>飛ばす ≫</button>
        <button data-pg="overview" class="pg-back">← 最初の景色</button>
        <button data-pg="directory" class="pg-directory-button">行き先を探す ↓</button>
        <div class="pg-nearby" hidden>
          <div><strong></strong><button data-pg="closeNearby" aria-label="近くの遺産を閉じる">×</button></div>
          <div class="pg-nearby-list"></div>
        </div>
      </div>
      <div class="wrap pg-directory">
      <div class="pg-strip">
        <span>⚑ 3Dで行った場所 ${visited.size} / ${models.length}</span>
        <div class="pg-weather"><button data-pg="night" aria-pressed="false">☀ 昼</button><button data-pg="cloud" aria-pressed="true">☁ 雲</button><button data-pg="reset">全体</button></div>
        <div><a href="#map">日本の地図</a><a href="#world">世界の地図</a><a href="#museum">3D博物館</a></div>
      </div>
      <div class="pg-regions" role="group" aria-label="地域">
        ${regions.map(([label],i) => `<button type="button" data-region="${i}">${i ? label : "ぜんぶ"}<b></b></button>`).join("")}
      </div>
      <div class="pg-layout">
        <div class="pg-left">
          <div class="pg-arrival" aria-live="polite"></div>
          <div class="pg-jump">
            <button data-pg="tokyo">東京から出発</button><button data-pg="next">まだの3Dへ</button>
            <button data-pg="last">つづきから</button>
          </div>
        </div>
        <aside class="pg-travel">
          <div class="pg-find">
            <input type="search" aria-label="名前・国・県・登録番号で探す" placeholder="名前・国・県・登録番号" maxlength="180">
            <select aria-label="しぼりこみ">${choice(["すべて","3D未訪問","3D訪問ずみ","お気に入り","文化遺産","自然遺産","複合遺産","3D探検あり"],0)}</select>
          </div>
          <div class="pg-matches"><p class="pg-count" role="status"></p><button data-pg="clear" hidden>条件をクリア</button></div>
          <div class="pg-list"></div>
          <div class="pg-pages"><button data-pg="prevPage">← 前へ</button><span aria-live="polite"></span><button data-pg="nextPage">次へ →</button></div>
        </aside>
      </div>
      <p class="pg-note">地図の点は世界遺産の代表地点。数字を押して拡大し、近くの遺産から選ぼう。3Dの模型は縮尺を変えてあるよ。距離は東京から地球の表面にそって測ったおよその長さ。昼と夜や雲、航路はイメージだよ。<br>地表・夜景画像　NASA Earth Observatory / Blue Marble・Black Marble</p></div>
    </section>`;
    const stage = $(".pg-stage"), overlay = $(".pg-pins"), ctx = overlay.getContext("2d");
    const world = setup(stage), T = window.THREE;
    const texture = document.createElement("canvas");
    texture.width = world ? Math.min(stage.clientWidth<700?2048:4096,world.renderer.capabilities.maxTextureSize) : 2048;
    texture.height = texture.width/2;
    const mapContext = texture.getContext("2d");
    const land = new Image(), daylight = new Image(), cities = new Image();
    let camera, earth, map, nightMap, uniforms, exhibit, terrain, painted, rendered, width, height, hits = [], radius, centerX, centerY;
    function drawTexture() {
      const w=texture.width,h=texture.height;
      mapContext.fillStyle="#062347";
      mapContext.fillRect(0,0,w,h);
      if (daylight.naturalWidth>500) {
        mapContext.drawImage(daylight,0,0,w,h);
        if (!world) {
          mapContext.fillStyle=night?"#000919e0":"#02163466";
          mapContext.fillRect(0,0,w,h);
          if (cities.naturalWidth>500) {
            mapContext.globalCompositeOperation="screen";
            mapContext.drawImage(cities,0,0,w,h);
            mapContext.globalCompositeOperation="source-over";
          }
        }
      } else if (land.naturalWidth) mapContext.drawImage(land,0,0,w,h);
      if (map) {
        map.needsUpdate=true;
        if (cities.naturalWidth>500 && !nightMap.image) {
          const bitmap=document.createElement("canvas");
          bitmap.width=w; bitmap.height=h;
          bitmap.getContext("2d").drawImage(cities,0,0,w,h);
          nightMap.image=bitmap; nightMap.needsUpdate=true;
        }
        uniforms.lights.value=cities.naturalWidth>500 ? 1 : 0;
      } else {
        try { terrain=mapContext.getImageData(0,0,w,h).data; } catch { terrain=null; }
        painted=null;
      }
      rendered=null;
    }
    if (world) {
      camera = new T.OrthographicCamera(-1,1,1,-1,0.1,20);
      camera.position.z = 5;
      earth = new T.Group();
      world.scene.add(earth);
      map = new T.CanvasTexture(texture);
      nightMap = new T.Texture();
      uniforms = {dayTex:{value:map},cityTex:{value:nightMap},lights:{value:0},dark:{value:0},vapor:{value:1}};
      const material = new T.ShaderMaterial({
        uniforms,
        vertexShader:`
          varying vec2 st;
          varying vec3 n;
          void main(){
            st=uv;
            n=normalize(normalMatrix*normal);
            gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
          }`,
        fragmentShader:`
          varying vec2 st;
          varying vec3 n;
          uniform sampler2D dayTex;
          uniform sampler2D cityTex;
          uniform float lights,dark,vapor;
          float hash(vec2 p){
            vec3 p3=fract(vec3(p.xyx)*.1031);
            p3+=dot(p3,p3.yzx+33.33);
            return fract((p3.x+p3.y)*p3.z);
          }
          float noise(vec2 p){
            vec2 u=fract(p),i=floor(p);
            u=u*u*(3.-2.*u);
            return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+1.),u.x),u.y);
          }
          float fbm(vec2 p) {
            float sum=0.,a=.52;
            for(int i=0;i<6;i++){
              sum+=noise(p)*a;
              p=mat2(1.68,1.31,-1.31,1.68)*p;
              a*=.52;
            }
            return sum;
          }
          void main(){
            vec3 normal=normalize(n);
            vec3 day=texture2D(dayTex,st).rgb;
            vec3 city=texture2D(cityTex,st).rgb*lights;
            float sun=smoothstep(-.48,.78,dot(normal,vec3(.78,.69,-.17)));
            float land=smoothstep(-.08,.04,day.g-day.b);
            float lamp=max(0.,city.r-.092)*1.51;
            vec3 color=mix(vec3(.002,.081,.235)+day*vec3(.28,.85,1.18),day*vec3(1.03,1.1,.92),land);
            color*=mix(.26,1.26,sun)*(1.-dark*.78);
            color+=city*vec3(.2,.29,.52);
            color+=lamp*vec3(1.58,1.02,.23)*(1.06-.28*sun);
            if(vapor>.5) {
              vec2 p=st*vec2(66.,49.);
              float base=fbm(p*.47);
              float cloud=fbm(p*vec2(1.9,3.4)+base*6.);
              float mask=smoothstep(.545,.82,cloud*.78+base*.39);
              float coverage=mask*mix(1.,.31,land)*(.20+.67*sun)*(1.-.83*dark);
              color=mix(color,vec3(.83,.91,1.),coverage);
            }
            float edge=1.-max(0.,normal.z);
            color+=vec3(.015,.17,.51)*pow(edge,3.);
            color+=vec3(.33,.74,.99)*pow(edge,15.)*(.55+sun);
            gl_FragColor=vec4(color,1.);
          }`
      });
      const ocean=new T.Mesh(new T.SphereGeometry(1,192,128),material);
      ocean.rotation.y=-Math.PI/2;
      earth.add(ocean);
    } else $(".pg-note").insertAdjacentText("afterbegin","軽量版を表示中。");
    drawTexture();
    for (const [img,path] of [[land,"land.svg"],[daylight,"planet-day.webp"],[cities,"planet-night.webp"]]) {
      img.onload=()=>{drawTexture();loop.refresh();};
      img.src="images/"+path;
    }
    function resize(w,h,dpr) {
      rendered=null;
      width = w; height = h;
      centerX = w/2; centerY = h/2;
      overlay.width = Math.round(w*dpr);
      overlay.height = Math.round(h*dpr);
      ctx.scale(dpr,dpr);
    }
    // Orthographic software rendering also lets older classroom devices spin
    // and zoom the map without WebGL. Repaint terrain only on camera changes.
    const flat = document.createElement("canvas"), flatCtx = flat.getContext("2d");
    function paintFlat() {
      const key = [width,height,lon,lat,zoom,night,cloudy,opener].join();
      if (key !== painted) {
        const scale = Math.min(1, (opener?1040:540)/Math.max(width,height));
        const w = flat.width = Math.ceil(width*scale), h = flat.height = Math.ceil(height*scale);
        const out = flatCtx.createImageData(w,h), pixels = out.data;
        const c = Math.cos(lat*DEG), s = Math.sin(lat*DEG);
        const tw = texture.width, th = texture.height;
        for (let j=0; j<h; j++) {
          const y = (centerY*scale-j)/(radius*scale);
          for (let i=0; i<w; i++) {
            const x = (i-centerX*scale)/(radius*scale), d = 1-x*x-y*y;
            if (d<0) continue;
            const z = Math.sqrt(d);
            const u = (0.5+(Math.atan2(x,c*z-s*y)/DEG+lon)/360)%1;
            const v = 0.5-Math.asin(clamp(y*c+z*s,-1,1))/Math.PI;
            const ti = 4*(Math.floor(((u+1)%1)*tw)+Math.min(th-1,Math.floor(v*th))*tw);
            const bright = clamp((night ? 0.72 : 0.8)+0.26*z+0.32*x+0.19*y,0.2,1.18);
            const pi = 4*(j*w+i);
            const haze=(1-z)**3;
            const air=cloudy?Math.max(0, Math.sin(v*190+Math.sin(u*68)*2.5)+Math.sin(u*103+v*268)+Math.sin(u*412+v*511)-1.25)*32:0;
            pixels[pi] = (terrain?.[ti] ?? 20)*bright+air;
            pixels[pi+1] = (terrain?.[ti+1] ?? 146)*bright+haze*53+air;
            pixels[pi+2] = (terrain?.[ti+2] ?? 210)*bright+haze*147+air;
            pixels[pi+3] = 255;
          }
        }
        flatCtx.putImageData(out,0,0);
        painted = key;
      }
      ctx.drawImage(flat,0,0,width,height);
    }
    function project([lng,latitude],scale=1) {
      const [x,y,z] = xyz([lng-lon,latitude]);
      const s = Math.sin(lat*DEG), c = Math.cos(lat*DEG);
      return {x:centerX+radius*x*scale,y:centerY-radius*(y*c-z*s)*scale,z:z*c+y*s};
    }
    function setExhibit() {
      if (!world) return;
      rendered=null;
      if (exhibit) { disposeTree(exhibit); exhibit = null; }
      if (!selected?.id || !list.includes(selected)) return;
      const model = api.model(selected.id,0.5);
      if (!model) return;
      exhibit = new T.Group();
      // A little pop-up diorama is anchored to the exact pin. Keep its
      // horizon level as the globe turns, including at the poles.
      exhibit.rotation.set(0.50,-0.25,0);
      exhibit.add(model);
      world.scene.add(exhibit);
    }
    function ellipse(x,y,rx,ry,color) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
      ctx.fill();
    }
    function drawOpener() {
      hits=[];
      const origin=project(fuji.pin);
      const s=clamp(width/1360,.62,1.3);
      ctx.save();
      ctx.strokeStyle="#fff";ctx.lineWidth=1.1;
      for (const id of [31,42,71,101,48]) {
        const site=byId(id);
        const p=project(site.pin);
        if (p.z<=0 || p.x<width*.17 || p.x>width-14) continue;
        const r=Math.hypot(origin.x-p.x,origin.y-p.y);
        if (p.x<width*.33 && p.y<height*.59) continue;
        ctx.beginPath();
        ctx.moveTo(origin.x,origin.y);
        ctx.quadraticCurveTo((p.x+origin.x)/2,(p.y+origin.y)/2-r*.45,p.x,p.y);
        ctx.strokeStyle="#ffffffbc"; ctx.stroke();
        ctx.shadowColor="#ffb018";ctx.shadowBlur=17;
        ellipse(p.x,p.y,6*s,6*s,"#ffae19");
        ellipse(p.x,p.y,3.8*s,3.8*s,"#fffecc");
        ctx.shadowBlur=0;
        hits.push({x:p.x-16,y:p.y-16,w:32,h:32,ids:[site.uid]});
      }
      ctx.translate(origin.x,origin.y);ctx.scale(s,s);
      ctx.beginPath();ctx.moveTo(0,-22);ctx.lineTo(37,-42);ctx.lineTo(160,-42);
      ctx.strokeStyle="white";ctx.lineWidth=1.7;ctx.stroke();
      ctx.fillStyle="#fff";ctx.shadowColor="#000";ctx.shadowBlur=5;
      ctx.font='bold 26px sans-serif';ctx.fillText("富士山",55,-52);
      ctx.shadowBlur=22;ctx.shadowColor="#ff9100";ctx.fillStyle="#ffad05";
      ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-5,-10,-15,-16,-15,-26);
      ctx.arc(0,-26,15,Math.PI,Math.PI*2);
      ctx.bezierCurveTo(15,-16,5,-10,0,0);
      ctx.fill();ctx.stroke();
      ellipse(0,-26,6.5,6.5,"white");
      ctx.restore();
      hits.push({x:origin.x-18,y:origin.y-68*s,w:172*s,h:68*s,ids:[fuji.uid]});
    }
    function plane(t) {
      if (!route) return;
      let prev;
      ctx.lineWidth = 2.5;
      ctx.setLineDash([4,4]);
      ctx.strokeStyle = "#fffb91";
      ctx.beginPath();
      for (let i=0; i<=90; i++) {
        const k=i*t/90, p=project(route.at(k),1+Math.sin(k*Math.PI)*0.08);
        if (p.z>0) prev?.z>0 ? ctx.lineTo(p.x,p.y) : ctx.moveTo(p.x,p.y);
        prev = p;
      }
      ctx.stroke();
      ctx.setLineDash([]);
      if (!flying) return;
      const next = project(route.at(Math.min(1,t+0.02)),1+Math.sin((t+0.02)*Math.PI)*0.08);
      ctx.save();
      ctx.translate(prev.x,prev.y);
      ctx.rotate(Math.atan2(next.y-prev.y,next.x-prev.x));
      ctx.lineJoin="round"; ctx.lineWidth=2; ctx.fillStyle="#fffcf5"; ctx.strokeStyle="#095189";
      ctx.beginPath();
      ctx.moveTo(21,0);
      for (const [x,y] of [[16,-3],[4,-3],[-4,-17],[-9,-17],[-5,-3],[-15,-2],[-20,-7],[-22,-7],[-21,0],[-22,7],[-20,7],[-15,2],[-5,3],[-9,17],[-4,17],[4,3],[16,3]]) ctx.lineTo(x,y);
      ctx.closePath(); ctx.stroke(); ctx.fill();
      ellipse(13,0,3,2,"#ff703e");
      ctx.restore();
    }

    function pin(p,seen=false,active=false) {
      const r=active ? 7 : 4.2;
      ellipse(p.x,p.y+1,r+3,r+3,"#072c4966");
      ellipse(p.x,p.y,r+1.7,r+1.7,"white");
      ellipse(p.x,p.y,r,r, active ? "#f64c32" : seen ? "#078363" : "#044d9c");
      if (seen) {
        ctx.fillStyle="#ffdc4d";
        ctx.strokeStyle="#794415";
        ctx.lineWidth=1.3;
        ctx.beginPath(); ctx.moveTo(p.x,p.y-3); ctx.lineTo(p.x,p.y-21);
        ctx.lineTo(p.x+14,p.y-17); ctx.lineTo(p.x,p.y-12); ctx.stroke(); ctx.fill();
      }
    }
    function label(p,text,active,hit) {
      const h=30;
      ctx.font = 'bold '+(width<400 ? 12 : 14)+'px Maru,sans-serif';
      const limit = Math.min(380,width-26);
      while (text.length>2 && ctx.measureText(text).width>limit) text=text.slice(0,-2)+"…";
      const w=Math.min(width-12,ctx.measureText(text).width+21);
      const x=clamp(p.x-w/2,5,width-w-5);
      const y=clamp(p.y+12,6,height-h-32);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x,y,w,h,h/2);
      else ctx.rect(x,y,w,h);
      ctx.fillStyle=active ? "#ffdb43" : "#fffffff2";
      ctx.lineWidth = 2;
      ctx.strokeStyle=active ? "#fffdf4" : "#0d497f";
      ctx.stroke();
      ctx.fill();
      ctx.fillStyle=active ? "#633413" : "#12486e";
      ctx.textAlign="center";
      ctx.textBaseline="middle";
      ctx.fillText(text,x+w/2,y+h/2,w-12);
      hits.push({x,y,w,h,...hit});
    }
    function pins() {
      hits = [];
      const showRegions = !area && zoom<1.25 && list.length===sites.length;
      if (showRegions) {
        for (const [i,[title,x,y]] of regions.entries()) {
          if (!i) continue;
          const p = project([x,y]);
          if (p.z<0.08) continue;
          const members = groups[i];
          pin(p,members.some(s=>visited.has(s.id)));
          label(p,title+" "+members.length,false,{area:i});
        }
        return;
      }
      // Group pins in screen space. Only inspect adjacent cells as the
      // globe rotates, irrespective of the number of sites in the catalogue.
      const size = 27, stride=Math.ceil(width/size)+2, grid=new Map();
      let current;
      for (const site of list) {
        const p = project(site.pin);
        if (p.z<0.01 || p.x < 0 || p.x>width || p.y<0 || p.y>height) continue;
        if (site===selected) { current = p; continue; }
        const key=Math.floor(p.x/size)+Math.floor(p.y/size)*stride;
        let close=grid.get(key);
        for (let j=-1;j<=1 && !close;j++) {
          for (let i=-1;i<=1;i++) {
            const q=grid.get(key+i+j*stride);
            if (q && Math.hypot(q.x-p.x,q.y-p.y)<size) { close=q; break; }
          }
        }
        if (close) close.ids.push(site.uid);
        else grid.set(key,{...p,ids:[site.uid]});
      }
      for (const p of grid.values()) {
        const seen = p.ids.some(uid=>visited.has(byUid.get(uid).id));
        if (current && Math.hypot(current.x-p.x,current.y-p.y)<22) {
          p.x=current.x+(current.x<width-42?28:-28);
          p.y=current.y;
        }
        pin(p,seen);
        if (p.ids.length>1) {
          const r=p.ids.length<100 ? 11 : 13;
          ellipse(p.x,p.y,r+1.5,r+1.5,"white");
          ellipse(p.x,p.y,r,r,seen ? "#078363" : "#095495");
          ctx.font="bold 12px sans-serif";
          ctx.fillStyle="white"; ctx.textAlign="center";ctx.textBaseline="middle";
          ctx.fillText(String(p.ids.length),p.x,p.y,r*2-4);
        }
        hits.push({x:p.x-15,y:p.y-15,w:30,h:30,ids:p.ids});
      }
      if (current) {
        pin(current,visited.has(selected.id),true);
        label(current,title(selected),true,{ids:[selected.uid]});
        hits.push({x:current.x-10,y:current.y-10,w:20,h:20,ids:[selected.uid]});
      }
    }
    function paint(now,still) {
      const progress = flying ? (still ? 1 : clamp((now-flying.start)/2100,0,1)) : 1;
      if (flying) {
        const k = progress*progress*(3-2*progress);
        [lon,lat]=route.at(k);
        zoom=1+Math.pow(k,6)*1.4;
        if (progress===1) stopFlight();
      }
      const mobile=width<770;
      if (opener) {
        radius=mobile ? Math.min(width*.9,height*.56) : Math.max(width*.53,height*.90);
        centerX=width*(mobile ? .625 : .685);
        centerY=(mobile?height*.295:height*.04)+radius;
      } else {
        radius=Math.min(width*.442,height*.412)*zoom;
        centerX=width*(mobile ? .5 : .527); centerY=height*.486;
      }
      stage.style.setProperty("--pg-radius",radius+"px");
      stage.style.setProperty("--pg-x",centerX+"px");
      stage.style.setProperty("--pg-y",centerY+"px");
      ctx.clearRect(0,0,width,height);
      if (world) {
        camera.left = -centerX/radius; camera.right=(width-centerX)/radius;
        camera.bottom = (centerY-height)/radius; camera.top=centerY/radius;
        camera.updateProjectionMatrix();
        earth.rotation.set(lat*DEG,-lon*DEG,0);
        if (exhibit) {
          const p = project(selected.pin);
          const factor = Math.min(1,width/420);
          exhibit.visible = !flying && zoom>=1.25 && p.z>0.06 && p.y>80*factor;
          exhibit.position.set((p.x-centerX)/radius,(centerY-p.y+43*factor)/radius,1.76);
          exhibit.scale.setScalar(10.2*factor/radius);
        }
        uniforms.dark.value=night?1:0;
        uniforms.vapor.value=cloudy?1:0;
        world.sky.intensity = night ? 0.38 : 1.85;
        world.sun.intensity = night ? 1 : 1.98;
        world.sun.position.set(-3,4,night ? -1 : 4);
        // Leave the GPU idle on a still view and redraw only changed terrain.
        const state=[opener,cloudy,lon,lat,zoom,night,map.version,!!flying].join();
        if (state!==rendered) {
          world.renderer.render(world.scene,camera);
          rendered=state;
        }
      } else paintFlat();
      if (opener) {drawOpener(); return;}
      plane(progress*progress*(3-2*progress));
      if (!flying) pins();
    }
    const loop = run(stage,world,resize,paint,()=>!!flying);
    function stopFlight() {
      $(".pg-nearby").hidden = true;
      flying = null;
      $(".pg-skip").hidden = true;
      overlay.style.cursor = "grab";
      loop.refresh();
    }
    function openMap() {
      if (!opener) return;
      opener=false;
      $(".pg-earth").classList.remove("pg-intro");
      lon=138;lat=35;zoom=2.2;
      loop.refresh();
    }
    function scale(factor) {
      openMap();
      stopFlight();
      zoom=clamp(zoom*factor,1,24);
      loop.refresh();
    }
    function focus(x,y,size) {
      openMap();
      stopFlight();
      lon=x; lat=y;
      zoom = clamp(size,1,24);
      loop.refresh();
    }
    function details() {
      const s = selected;
      const name = esc(title(s)), country=esc(isJapan(s)?"日本":s.pref);
      const intro=opener && s===fuji;
      const open=esc(title(s)+(s.id?"の3D探検":"の詳細")+"を開く");
      $(".pg-preview").innerHTML=`<a href="${destination(s)}" aria-label="${open}" title="${open}">
        ${thumbnail(s)}<span><small>${country}</small><b ${title(s).length>6?'class="long"':""}>${name}</b>${intro?"":`<em>${s.id?"3Dで探検":"詳しく見る"}</em>`}</span>
        <svg width="28" height="38" viewBox="0 0 28 38" aria-hidden="true"><path d="M6 4 21 19 6 34" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg></a>`;
      const distance = greatCircle(tokyo,s.pin).km.toLocaleString("ja-JP");
      $(".pg-arrival").innerHTML = `<div class="pg-feature">
        ${thumbnail(s)}<div><small>${esc(place(s))} ・ ${kind(s)}</small><h2>${name}</h2>
        <span>${s.year}年登録 ・ 東京から 約${distance} km</span></div>
        </div>${s.note?`<p>${esc(window.Heritage.reading(s.uid).story)}</p>`:""}<div class="pg-play">
          <button class="pg-main" data-pg="fly">✈ 飛んでみる</button>
          ${s.id?`<a class="pg-gold" href="#explore-${s.id}">3Dでたんけん</a><a href="#study-${s.id}">図鑑</a>`:""}
          <a ${s.id?"":'class="pg-gold"'} href="#heritage-${s.uid}">詳しく見る</a>
        </div>`;
    }
    function showPage(n) {
      page=n;
      const start=n*pageSize,end=Math.min(start+pageSize,list.length);
      $(".pg-list").innerHTML = list.slice(start,end).map(s=>`<button data-uid="${s.uid}" data-site="${s.id}" aria-pressed="${s===selected}">
        ${thumbnail(s)}<span><small>${esc(place(s))}${s.id?" ・ 3D":""}</small>${esc(title(s))}</span>
        ${visited.has(s.id)?'<em aria-label="訪問ずみ">⚑</em>':""}
      </button>`).join("");
      $(".pg-list").scrollTop=0;
      $(".pg-pages").hidden=list.length<=pageSize;
      $(".pg-pages span").textContent=(start+1)+" – "+end+" 件";
      $('[data-pg="prevPage"]').disabled=page===0;
      $('[data-pg="nextPage"]').disabled=end===list.length;
    }
    function renderList() {
      const query=$(".pg-find input").value.trim();
      const filter=Number($(".pg-find select").value);
      const favorites = s=>s.id ? api.record.hearts.includes(s.id) : api.record.atlas?.hearts?.includes(s.uid);
      const criteria=[()=>true,s=>s.id && !visited.has(s.id),s=>visited.has(s.id),favorites,
        ...["文化遺産","自然遺産","複合遺産"].map(k=>s=>kind(s)===k),s=>!!s.id];
      const candidates=new Set(sites.filter(s=>criteria[filter](s) && search(s,query)));
      root.querySelectorAll(".pg-regions button").forEach((btn,i)=>{
        const count = groups[i].filter(s=>candidates.has(s)).length;
        btn.querySelector("b").textContent = count;
        btn.setAttribute("aria-pressed",String(i===area));
      });
      list = groups[area].filter(s=>candidates.has(s));
      $(".pg-count").textContent = list.length ? "行き先　"+list.length+" 件" : "見つからなかったよ。";
      $('[data-pg="clear"]').hidden=!query && !filter && !area;
      if (list.length && !list.includes(selected)) selected = list[0];
      showPage(0);
      $(".pg-preview").hidden = $(".pg-arrival").hidden = !list.length;
      if (list.length) details();
      setExhibit();
      loop.refresh();
    }
    function choose(s,fly=true) {
      openMap();
      stopFlight();
      selected=s;
      if (!list.includes(s)) {
        clearFilters();
        renderList();
      } else {
        details();
        setExhibit();
      }
      const target=Math.floor(list.indexOf(s)/pageSize);
      if (target!==page) showPage(target);
      const results=$(".pg-list");
      const previous=results.querySelector('[aria-pressed="true"]');
      const row=results.querySelector(`[data-uid="${s.uid}"]`);
      previous?.setAttribute("aria-pressed","false");
      row.setAttribute("aria-pressed","true");
      // Reveal a selection made on the globe within its own results pane.
      // scrollIntoView() would move the viewport away from the destination.
      const pane=results.getBoundingClientRect(), item=row.getBoundingClientRect();
      if (item.top<pane.top || item.bottom>pane.bottom) results.scrollTop+=item.top-pane.top-4;
      route = greatCircle(tokyo,s.pin);
      if (!prefersStill() && fly && route.km>25) {
        flying={start:performance.now()};
        hits=[];
        $(".pg-skip").hidden=false;
      } else focus(...s.pin,2.4);
      if (s.id) api.write("lastFlight",s.id);
      if (stage.getBoundingClientRect().top < -60) stage.scrollIntoView({block:"start",behavior:"instant"});
      loop.refresh();
    }
    function clearFilters() {
      area=0;
      $(".pg-find input").value="";
      $(".pg-find select").value="0";
    }
    function chooseRegion(i) {
      area=i;
      route=null;
      const [,x,y,size]=regions[i];
      focus(x,y,size);
      renderList();
      if (list.length && i && project(selected.pin).z<0.5) choose(selected,false);
    }
    const actions = {
      directory(){
        $(".pg-travel").scrollIntoView({block:"center",behavior:prefersStill()?"instant":"smooth"});
        $(".pg-find input").focus({preventScroll:true});
      },
      start(){ clearFilters(); selected=fuji; chooseRegion(1); },
      clear(){ clearFilters(); filter(); },
      prevPage(){ showPage(page-1); },
      nextPage(){ showPage(page+1); },
      closeNearby(){ $(".pg-nearby").hidden=true; overlay.focus({preventScroll:true}); },
      overview(){
        stopFlight();clearFilters();route=null;opener=true;lon=136;lat=4;zoom=1;
        selected=byId(17);$(".pg-earth").classList.add("pg-intro");
        renderList();
      },
      plus:()=>scale(1.55),minus:()=>scale(1/1.55),
      reset(){ clearFilters(); chooseRegion(0); },
      night(){
        night=!night;
        if (!world) drawTexture();
        $(".pg-weather button").textContent=night?"☾ 夜":"☀ 昼";
        $(".pg-weather button").setAttribute("aria-pressed",String(night));
        stage.classList.toggle("pg-night",night);
        loop.refresh();
      },
      cloud(){
        cloudy=!cloudy;
        $('[data-pg="cloud"]').setAttribute("aria-pressed",String(cloudy));
        loop.refresh();
      },
      fly:()=>choose(selected),skip:()=>choose(selected,false),
      tokyo(){
        clearFilters(); renderList(); route=null;
        focus(...tokyo,6);
      },
      next(){
        const pool=models.filter(s=>!visited.has(s.id));
        if (pool.length) choose(pool[Math.floor(Math.random()*pool.length)]);
      },
      last(){ choose(byId(api.read("last3d",null)) || byId(api.read("lastFlight",null)) || byId([...visited].pop()) || selected); }
    };
    $('.pg-jump [data-pg="next"]').disabled = !models.some(s=>!visited.has(s.id));
    $(".pg-wrap").addEventListener("click",e=>{
      const b=e.target.closest("button");
      if (!b) return;
      if (b.dataset.pg) actions[b.dataset.pg]?.();
      else if (b.dataset.region) chooseRegion(+b.dataset.region);
      else if (b.dataset.uid) choose(byUid.get(+b.dataset.uid));
    });
    function filter() {
      openMap();
      route=null; stopFlight(); renderList();
      if (list.length && (list.length<16 || $(".pg-find input").value.trim())) focus(...selected.pin,2.4);
    }
    $(".pg-find input").oninput=filter;
    $(".pg-find input").onkeydown=e=>{
      if (e.key==="Enter" && !e.isComposing && list.length) choose(list[0]);
    };
    $(".pg-find select").onchange=filter;
    function tap(x,y) {
      const distance = h=>Math.hypot(h.x+h.w/2-x,h.y+h.h/2-y);
      const hit=hits.filter(h=>x>=h.x && x<=h.x+h.w && y>=h.y && y<=h.y+h.h).sort((a,b)=>distance(a)-distance(b))[0];
      if (!hit) return;
      if (hit.area) return chooseRegion(hit.area);
      const site=byUid.get(hit.ids[0]);
      if (hit.ids.length===1) {
        if (site===selected) api.go(destination(site));
        else choose(site);
        return;
      }
      const near=zoom>=6;
      focus(...site.pin,near ? zoom : zoom*2.7);
      if (near) {
        $(".pg-nearby strong").textContent="近くの世界遺産 ・ "+hit.ids.length+"件";
        $(".pg-nearby-list").innerHTML=hit.ids.map(uid=>{
          const s=byUid.get(uid);
          return `<button data-uid="${uid}"><small>${esc(place(s))}</small>${esc(title(s))}</button>`;
        }).join("");
        $(".pg-nearby").hidden=false;
        $(".pg-nearby-list").scrollTop=0;
        $('[data-pg="closeNearby"]').focus({preventScroll:true});
      }
    }
    $(".pg-nearby").onkeydown=e=>{
      if (e.key==="Escape") actions.closeNearby();
    };
    const fingers=new Map();
    let moved=false;
    const span=()=>{
      const [a,b]=[...fingers.values()];
      return a && b ? Math.hypot(a.x-b.x,a.y-b.y) : 0;
    };
    function turn(dx,dy) {
      openMap();
      stopFlight();
      lon-=dx/radius/DEG;
      lat=clamp(lat+dy/radius/DEG,-89,89);
      loop.refresh();
    }
    overlay.onpointerdown=e=>{
      if (e.button!==0) return;
      overlay.setPointerCapture(e.pointerId);
      fingers.set(e.pointerId,{x:e.clientX,y:e.clientY,startX:e.clientX,startY:e.clientY});
      moved=fingers.size>1;
    };
    overlay.onpointermove=e=>{
      const f=fingers.get(e.pointerId);
      if (!f) return;
      const before=span(), dx=e.clientX-f.x, dy=e.clientY-f.y;
      f.x=e.clientX; f.y=e.clientY;
      if (before>2) scale(span()/before);
      else if (fingers.size===1) {
        if (Math.hypot(f.x-f.startX,f.y-f.startY)>4) moved=true;
        if (moved) turn(dx,dy);
      }
    };
    overlay.onpointerup=e=>{
      if (!fingers.delete(e.pointerId) || moved || fingers.size || flying) return;
      const r=overlay.getBoundingClientRect();
      tap(e.clientX-r.left,e.clientY-r.top);
    };
    overlay.onlostpointercapture = overlay.onpointercancel = e=>fingers.delete(e.pointerId);
    overlay.addEventListener("wheel",e=>{
      if (e.ctrlKey) return;
      e.preventDefault();
      scale(Math.exp(clamp(-e.deltaY*0.002,-0.7,0.7)));
    },{passive:false});
    overlay.onkeydown=e=>{
      const keys={ArrowUp:[0,40],ArrowDown:[0,-40],ArrowLeft:[40,0],ArrowRight:[-40,0]};
      if (keys[e.key]) turn(...keys[e.key]);
      else if (e.key==="+"||e.key==="=") scale(1.55);
      else if (e.key==="-") scale(1/1.55);
      else return;
      e.preventDefault();
    };
    renderList();
    if (linked) choose(linked,false);
    return () => {
      land.onload=daylight.onload=cities.onload=null;
      map?.dispose();nightMap?.dispose();
      loop.stop();
    };
  }

  function museum(root,api) {
    const $=local(root);
    const {sites}=api;
    const byId = id => sites.find(s=>s.id===id);
    const earned = sites.filter(s=>awarded(api,s.id));
    const saved = api.read("museum",{ids:[],notes:{}});
    const notes = saved?.notes && typeof saved.notes==="object" ? {...saved.notes} : {};
    const arrangement = [...new Set(Array.isArray(saved?.ids) ? saved.ids : [])].filter(id=>byId(id)&&awarded(api,id));
    let ids = [...new Set([...arrangement,...earned.map(s=>s.id)])].slice(0,3);
    let outfit = outfitOf(api), focus = -1, tour=false, examples=!earned.length;
    const display = ()=>examples ? [8,28,17] : ids;
    root.innerHTML = `<section class="wrap pg-wrap pg-museum">
      ${nav("わたしの 3D博物館","3D地球ぎ","#globe")}
      <div class="pg-gallery">
        <div class="pg-room pg-stage">
          <canvas class="pg-render" aria-label="ポチと展示を見よう"></canvas>
          <div class="pg-examples" hidden>おためし展示</div>
          <div class="pg-wall" hidden></div>
        </div>
        <div class="pg-tour" hidden role="status"></div>
        <div class="pg-walk">
          <button class="pg-main" data-act="tour">ツアーをはじめる</button>
          <button data-act="overview">全体を見る</button>
          <button data-act="spin">回してみる</button>
          <button data-act="jump">ポチ、ジャンプ！</button>
          <label>衣装 <select aria-label="ポチの衣装">${choice(outfits,outfit)}</select></label>
        </div>
        <div class="pg-exhibit-line"></div>
      </div>
      <div class="pg-muse-edit">
        <section class="pg-memo"></section>
        <section>
          <h2>あつめた模型 <span>${earned.length} / ${sites.length}</span></h2>
          <p>国別ミッションで星を3つ集めると、ここの展示に使えるよ。お気に入りの3つを選ぼう。</p>
          <div class="pg-shelf"></div>
          <a class="pg-main pg-mission" href="#missions">国別ミッションへ</a>
          <small role="status" class="pg-save"></small>
        </section>
      </div>
    </section>`;
    const stage = $(".pg-stage"), world=setup(stage), T=window.THREE;
    let camera, dogModel, dogShadow, targets = [], ratio=1, center=0, zoom=1, pupX=-2.6;
    let jump=-5000, yaw=0, turnLeft=0;
    const positions = [-5.4,0,5.4];
    function homeFor(index) { return positions[index]||0; }
    function statue() {
      if (!world) return;
      if (dogModel) disposeTree(dogModel);
      dogModel=dog(outfit);
      dogModel.scale.setScalar(1.52);
      world.scene.add(dogModel);
    }
    if (world) {
      camera = new T.PerspectiveCamera(38,1,0.1,100);
      const {scene}=world;
      const materials=new Map();
      function object(geometry,color,x,y,z) {
        if (!materials.has(color)) materials.set(color,new T.MeshStandardMaterial({color}));
        const m=new T.Mesh(geometry,materials.get(color));
        m.position.set(x,y,z);
        scene.add(m);
        return m;
      }
      const box=(x,y,z,w,h,d,color)=>object(new T.BoxGeometry(w,h,d),color,x,y,z);
      const disc=(x,y,z,r,h,color)=>object(new T.CylinderGeometry(r,r,h,48),color,x,y,z);
      const gold=0xd39c50;
      world.sky.intensity=1.2;
      world.sun.position.set(-3,7,3);
      world.sun.intensity=1.8;
      // A broad slate floor and a soft contact shadow under each exhibit.
      const floor=box(0,-.18,0,200,.28,94,0x111c29);
      floor.material.roughness=.52;
      floor.material.metalness=.28;
      scene.fog = new T.FogExp2(0x07121d,.015);
      const shade=document.createElement("canvas");
      shade.width=shade.height=96;
      const context=shade.getContext("2d");
      const shadow=context.createRadialGradient(48,48,0,48,48,48);
      shadow.addColorStop(0,"#000e");
      shadow.addColorStop(.48,"#0009");
      shadow.addColorStop(1,"#0000");
      context.fillStyle=shadow;context.fillRect(0,0,96,96);
      const shadowMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false});
      function groundShadow(x,z,w,d) {
        const m=new T.Mesh(new T.PlaneGeometry(w,d),shadowMat);
        m.position.set(x,-.025,z);m.rotation.x=-Math.PI/2;scene.add(m);return m;
      }
      dogShadow=groundShadow(0,2.76,2.45,1.9);
      for (const x of positions) {
        groundShadow(x,-.73,6.4,6.4);
        const lamp=new T.SpotLight(0xfff1dd,64,16,0.70,0.8);
        lamp.position.set(x,8,1);
        lamp.target.position.set(x,0,-.73);
        scene.add(lamp,lamp.target);
        disc(x,.08,-.73,2.43,.15,0x211d1b);
        disc(x,.18,-.73,2.42,.05,gold);
        disc(x,.74,-.73,2.3,1.1,0x142332);
        disc(x,1.26,-.73,2.32,.08,gold);
        disc(x,1.36,-.73,2.42,.16,0x252c36);
        disc(x,1.45,-.73,2.38,.028,0x493b2b);
      }
      statue();
    } else {
      $(".pg-wall").hidden=false;
      $('[data-act="spin"]').hidden=true;
    }
    function install() {
      $(".pg-examples").hidden=!examples;
      if (world) {
        targets.forEach(disposeTree);
        targets=display().map((id,i)=>{
          const model=api.model(id,0.5);
          model.scale.setScalar(0.384);
          model.position.set(positions[i],1.65,-0.73);
          world.scene.add(model);
          return model;
        });
      } else showPhotos();
    }
    function showPhotos() {
      $(".pg-wall").innerHTML = display().map((id,i)=>`<figure ${focus>=0 && focus!==i ? "hidden" : ""}>${cover(byId(id))}<figcaption>${esc(byId(id).name)}</figcaption></figure>`).join("")+
        `<div class="pg-dog2d"><img src="images/guide.webp" alt="ポチ"><b>${outfits[outfit]}</b></div>`;
    }
    function paint(now,still) {
      if (!world) return;
      const x=homeFor(focus), scale=focus<0?1:2;
      const targetX=focus<0 ? -2.65 : x+(x>0?-2.52:2.52);
      const blend=still ? 1 : 0.18;
      center+=(x-center)*blend;
      zoom+=(scale-zoom)*blend;
      pupX+=(targetX-pupX)*blend;
      const distance = Math.max(13.1/Math.pow(zoom,0.34),26/(ratio*zoom));
      camera.position.set(center,2.28+distance*0.27,distance);
      camera.lookAt(center,1.77,0);
      const phase=clamp((now-jump)/720,0,1);
      dogShadow.position.x=pupX;
      dogShadow.scale.setScalar(1-Math.sin(phase*Math.PI)*(still?0:.4));
      dogModel.position.set(pupX,0.05+Math.sin(phase*Math.PI)*(still?0:1.18),2.76);
      dogModel.userData.tick(still?0:now/1000);
      dogModel.rotation.y = focus<0 ? 0.23 : (targetX<x?0.55:-0.55);
      dogModel.rotation.z = still?0:Math.sin(phase*Math.PI*2)*0.17;
      if (turnLeft>0) {
        const step=still?turnLeft:Math.min(0.07,turnLeft);
        yaw+=step;turnLeft-=step;
      }
      targets.forEach((m,i)=>m.rotation.y = i===focus || focus<0 ? yaw : 0);
      world.renderer.render(world.scene,camera);
    }
    function resize(w,h) {
      if (world) {
        ratio = w/h;
        camera.aspect=ratio;
        camera.updateProjectionMatrix();
      }
    }
    const loop=run(stage,world,resize,paint,still=>world && !still);
    function save() {
      if (examples) return;
      const ok=api.write("museum",{ids:[...ids],notes});
      $(".pg-save").textContent=ok===false ? "いまは記録を保存できないよ。" : "このブラウザに保存したよ。";
    }
    function speak() {
      const panel=$(".pg-tour");
      panel.hidden=!tour;
      if (!tour) {panel.innerHTML="";return;}
      const id=display()[focus], s=byId(id);
      panel.innerHTML = `<div><b>${focus+1} / ${display().length}　${esc(s.name)}</b>
        <p>${esc(!examples && notes[id] || s.lead)}</p></div>
        <button data-act="next">${focus+1===display().length?"おわり":"つぎへ"}</button>`;
    }
    function update() {
      $(".pg-exhibit-line").innerHTML = positions.map((x,i)=>{
        const s=byId(display()[i]);
        return s ? `<button data-look="${i}" aria-pressed="${focus===i}"><b>${i+1}</b>${esc(s.name)}</button>` :
          `<a href="#missions">${i+1}　星を3つ集めよう</a>`;
      }).join("");
      const pos=Math.max(0,focus), current=byId(display()[pos]);
      $(".pg-memo").innerHTML= `<h2>${examples?"おためし展示":"わたしが館長"}</h2>
        <div class="pg-sample">${cover(current)}<div><b>${pos+1}　${esc(current.name)}</b>
        <div class="pg-play"><a class="pg-gold" href="#explore-${current.id}">3Dたんけん</a>
        <a href="#mission-${current.id}">ミッション</a></div></div></div>
        ${examples?`<p>まだ自分の模型はないよ。まず好きな展示を一つ選んで、ミッションに挑戦！</p>`:
        `<div class="pg-reorder"><button data-act="prev" ${pos===0?"disabled":""}>← 前に移す</button>
          <button data-act="after" ${pos===ids.length-1?"disabled":""}>後ろに移す →</button></div>
          <label>ツアーで伝えたいこと（80文字まで）
          <textarea rows="2" maxlength="80" placeholder="見つけたことを書こう。名前などは入れないでね。">${esc(notes[current.id]||"")}</textarea></label>`}`;
      const input=$(".pg-memo textarea");
      if (input) input.oninput=()=>{
        notes[current.id]=input.value.slice(0,80);
        save();speak();
      };
      $(".pg-shelf").innerHTML=earned.map(s=>
        `<button data-place="${s.id}" aria-pressed="${ids.includes(s.id)}">${cover(s)}<span>${esc(s.name)}</span>
         <small>${ids.includes(s.id)?(ids.indexOf(s.id)+1)+" 番に展示中":(pos+1)+" 番に飾る"}</small></button>`).join("");
      $('[data-act="tour"]').textContent=tour?"ツアーをやめる":"ツアーをはじめる";
      speak();loop.refresh();
      if (!world) showPhotos();
    }
    function select(i,playing=false) {
      focus=i; tour=playing; yaw=0; turnLeft=0;
      update();
    }
    function swap(change) {
      const index=Math.max(focus,0), to=index+change;
      if (examples || !ids[to]) return;
      [ids[index],ids[to]]=[ids[to],ids[index]];
      save(); install(); select(to);
    }
    function arrange(id) {
      if (ids.includes(id)) { select(ids.indexOf(id)); return; }
      if (!awarded(api,id)) return;
      const index=Math.max(focus,0);
      ids[index]=id;
      save();install();select(index);
    }
    const actions = {
      tour(){ tour?select(-1):select(0,true); },
      next(){ focus+1===display().length ? select(-1) : select(focus+1,true); },
      overview(){select(-1);},
      prev(){swap(-1);}, after(){swap(1);},
      spin(){turnLeft+=prefersStill()?Math.PI/3:Math.PI*2;loop.refresh();},
      jump(){
        jump=performance.now();
        if (!world || prefersStill()) {
          const btn=$('[data-act="jump"]');
          btn.textContent="ワン！";
          if (!world && !prefersStill()) $(".pg-dog2d").animate?.([{transform:"translateY(0)"},{transform:"translateY(-38px)"},{transform:"translateY(0)"}],530);
          setTimeout(()=>{btn.textContent="ポチ、ジャンプ！";},1000);
        }
        loop.refresh();
      }
    };
    $(".pg-wrap").onclick=e=>{
      const b=e.target.closest("button");
      if (!b) return;
      if (b.dataset.look) select(+b.dataset.look);
      else if (b.dataset.place) arrange(+b.dataset.place);
      else actions[b.dataset.act]?.();
    };
    $(".pg-walk select").onchange=e=>{
      outfit=+e.target.value;
      api.write("outfit",outfit);
      statue(); if (!world) showPhotos(); loop.refresh();
    };
    install();update();
    return loop.stop;
  }
  window.Planet={globe,museum,dog};
})();
