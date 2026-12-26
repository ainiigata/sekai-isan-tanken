/* 2:1 equirectangular photos from Poly Haven, CC0 1.0. See
   panoramas/LICENSE.txt. Local photographs stay in this tab. */
(() => {
  "use strict";
  const scenes = [
    {id:40, key:"san_giuseppe_bridge", title:"San Giuseppe Bridge", label:"運河の橋",
      u:.315, v:.523, point:[.271,.631], cue:"運河に うかぶ、白いカバーの 船を 画面の まん中に 合わせよう。",
      focus:"運河の 船", lesson:"この船は 橋の下を 通れるかな？　模型では 別の橋、リアルト橋を くぐる船を 動かせるよ。橋の上の お店と 船の道を くらべよう。"},
    {id:40, key:"piazza_san_marco", title:"Piazza San Marco", label:"サン・マルコ広場",
      u:.535, v:.433, point:[.644,.328], cue:"広場の まわりを 見上げよう。赤い 高い塔の てっぺんは どんな形？"},
    {id:40, key:"venice_sunset", title:"Venice Sunset", label:"夕方の水辺",
      u:.59,v:.505,point:[.60,.58],cue:"夕日を 見つけよう。水に うつる 光は どっちに のびている？"},
    {id:65, key:"table_mountain_1", title:"Table Mountain 1", label:"テーブルマウンテン",
      u:.657,v:.517,point:[.28,.639],cue:"岩のあいだで 育つ こんもりした 緑の草木を 画面の まん中に 合わせよう。",
      focus:"山の 植物", lesson:"岩のあいだにも 草木が 育っているね。つぎは ケープ地方に さく花の 模型で、鳥が 花粉を はこぶ しくみを 見よう。"},
  ];
  const tau = Math.PI*2;
  const clamp = (n,a,b) => Math.max(a,Math.min(n,b));
  function makeViewer(canvas) {
    const T = window.THREE;
    let renderer, camera, mesh, scene, pixels;
    let ctx, photo, output, width, height;
    const fallback = canvas.parentElement.querySelector(".pano-strip");
    try {
      const gl = canvas.getContext("webgl2") || canvas.getContext("webgl");
      if (gl) {
        renderer = new T.WebGLRenderer({canvas,context:gl});
        scene = new T.Scene();
        camera = new T.PerspectiveCamera(68,1,.1,8);
        const sphere = new T.SphereGeometry(2,80,50);
        sphere.scale(-1,1,1);
        mesh = new T.Mesh(sphere,new T.MeshBasicMaterial());
        scene.add(mesh);
      }
    } catch { renderer?.dispose(); renderer = null; }
    // Software projection uses the same u/v orientation as the inside of
    // the sphere. Only redraw when the view or display size has changed.
    function raster(yaw,pitch,fov) {
      const data = output.data;
      const dx = 2*Math.tan(fov*Math.PI/360)/height;
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      for (let y=0,i=0;y<height;y++) {
        const r = (height/2-y-.5)*dx;
        const forward = cp-r*sp, up = sp+r*cp;
        for (let x=0;x<width;x++,i+=4) {
          const right = (x+.5-width/2)*dx;
          const az = yaw+Math.atan2(right,forward);
          const el = Math.atan2(up,Math.sqrt(right*right+forward*forward));
          const px = Math.floor((az/tau+2)%1*photo.width);
          const py = Math.min(photo.height-1,Math.floor((.5-el/Math.PI)*photo.height));
          const offset = 4*(py*photo.width+px);
          data[i]=pixels[offset]; data[i+1]=pixels[offset+1];
          data[i+2]=pixels[offset+2]; data[i+3]=255;
        }
      }
      ctx.putImageData(output,0,0);
    }
    function setImage(img) {
      const max = renderer ? Math.min(renderer.capabilities.maxTextureSize,4096) : 2048;
      photo = img;
      if (!renderer || img.naturalWidth > max) {
        photo = document.createElement("canvas");
        photo.width = Math.min(max,img.naturalWidth);
        photo.height = Math.round(photo.width/2);
        photo.getContext("2d").drawImage(img,0,0,photo.width,photo.height);
      }
      try {
        if (renderer) {
          const map = new T.Texture(photo);
          map.colorSpace = T.SRGBColorSpace;
          map.needsUpdate = true;
          mesh.material.map?.dispose();
          mesh.material.map = map;
          mesh.material.needsUpdate = true;
        } else {
          ctx = canvas.getContext("2d");
          if (!ctx) throw new Error("canvas");
          pixels = photo.getContext("2d").getImageData(0,0,photo.width,photo.height).data;
        }
        canvas.hidden = false;
        fallback.hidden = true;
      } catch {
        // Some browsers restrict texture reads on local file:// pages.
        canvas.hidden = true;
        fallback.hidden = false;
        fallback.style.backgroundImage = `url("${img.src}")`;
      }
    }
    function draw(yaw,pitch,fov) {
      if (!photo) return;
      const w = canvas.parentElement.clientWidth || 1;
      const h = canvas.parentElement.clientHeight || 1;
      if (canvas.hidden) {
        const scale = Math.max(h*180/fov,w/2);
        fallback.style.backgroundSize = `${scale*2}px ${scale}px`;
        fallback.style.backgroundPosition = `${w/2-yaw/tau*scale*2}px ${clamp(h/2-(.5-pitch/Math.PI)*scale,h-scale,0)}px`;
        return;
      }
      const density = renderer ? Math.min(2,devicePixelRatio || 1) : Math.min(1.15,740/w);
      const nextW = Math.max(1,Math.round(w*density));
      const nextH = Math.max(1,Math.round(h*density));
      if (width!==nextW || height!==nextH) {
        width=nextW; height=nextH;
        if (renderer) renderer.setSize(width,height,false);
        else {
          canvas.width=width; canvas.height=height;
          output=ctx.createImageData(width,height);
        }
      }
      if (renderer) {
        camera.aspect = width/height;
        camera.fov = fov;
        camera.lookAt(Math.cos(yaw)*Math.cos(pitch),Math.sin(pitch),Math.sin(yaw)*Math.cos(pitch));
        camera.updateProjectionMatrix();
        renderer.render(scene,camera);
      } else raster(yaw,pitch,fov);
    }
    function destroy() {
      mesh?.geometry.dispose();
      mesh?.material.map?.dispose();
      mesh?.material.dispose();
      renderer?.dispose();
      pixels=output=photo=null;
    }
    return {setImage,draw,destroy};
  }
  function open(root,api) {
    const targetId = Number(location.hash.split("-")[1]);
    const site = api.sites.find(s=>s.id===targetId);
    const first = scenes.find(s=>s.id===targetId) || (site ? null : scenes[0]);
    const control = (name,label,content) => `<button data-pan="${name}" aria-label="${label}" title="${label}">${content || label}</button>`;
    root.innerHTML = `<section class="pano wrap">
      <div class="pano-head"><h1>${api.icon("Eye",30)} 360° 見わたそう</h1>
        <a href="#adventure">← たんけんへ</a></div>
      <div class="pano-tabs" aria-label="見る場所">
        ${scenes.map((item,i)=>`<button data-index="${i}"><small>${i===3?"南アフリカ":"イタリア"}</small>${item.label}</button>`).join("")}
      </div>
      <div class="pano-frame">
        <div class="pano-camera" tabindex="0" role="group" aria-label="360度写真。指や矢印キーで見わたせるよ。">
          <canvas aria-hidden="true"></canvas>
          <div class="pano-strip" hidden></div>
          <div class="pano-message" role="status"></div>
          <div class="pano-compass" aria-hidden="true" hidden>↑</div>
          <div class="pano-aim" aria-hidden="true" hidden></div>
          <div class="pano-match" hidden></div>
        </div>
        <div class="pano-controls">
          ${control("left","左をみる","←")}${control("up","上をみる","↑")}${control("down","下をみる","↓")}${control("right","右をみる","→")}
          ${control("zoomIn","大きく","＋")}${control("zoomOut","小さく","−")}
          ${control("home","もとの 向き")}${control("screen","大きい 画面")}
        </div>
      </div>
      <div class="pano-info">
        <div class="pano-prompt" aria-live="polite"></div>
        <label class="pano-local">
          <strong>じぶんの 360°写真を ひらく</strong>
          <input type="file" accept="image/jpeg,image/png,image/webp">
          <small>横と縦が２対１の 正距円筒図法の写真（JPEG・PNG・WebP、32 MBまで）。写真はこの画面だけで使い、送信や保存はしません。</small>
          <span role="alert"></span>
        </label>
      </div>
      <div class="pano-credit"></div>
    </section>`;
    const area = root.querySelector(".pano");
    const $ = selector => area.querySelector(selector);
    const frame = $(".pano-frame"), camera = $(".pano-camera"), canvas = $("canvas");
    const msg = $(".pano-message"), compass = $(".pano-compass");
    const aim = $(".pano-aim"), match = $(".pano-match");
    const tabs = [...area.querySelectorAll("[data-index]")];
    const controls = [...area.querySelectorAll(".pano-controls button")];
    const viewer = makeViewer(canvas);
    const error = $("[role=alert]");
    let active, serial=0, disposed=false, dragging, yaw=0, pitch=0, fov=68, next=0, local;
    const redraw = () => {
      yaw = ((yaw%tau)+tau)%tau;
      pitch = clamp(pitch,-Math.PI*.485,Math.PI*.485);
      fov = clamp(fov,34,90);
      if (!next) next = requestAnimationFrame(() => {
        next = 0;
        if (disposed || !active) return;
        viewer.draw(yaw,pitch,fov);
        compass.style.transform = `rotate(${(active.u*tau-yaw)}rad)`;
        if (active.focus) {
          const [u,v] = active.point;
          const delta = Math.acos(clamp(Math.cos(yaw-u*tau)*Math.cos(pitch)*Math.cos((.5-v)*Math.PI)
            + Math.sin(pitch)*Math.sin((.5-v)*Math.PI),-1,1));
          const aligned = delta < fov*Math.PI/180*.075;
          if (match.hidden === aligned) {
            match.hidden = !aligned;
            aim.classList.toggle("pano-locked",aligned);
            if (aligned) $(".pano-lesson").hidden = false;
          }
        }
      });
    };
    const reset = () => {
      yaw = active.u*tau; pitch = (.5-active.v)*Math.PI; fov=68;
      redraw();
    };
    const full = $("[data-pan=screen]");
    if (!frame.requestFullscreen || !document.fullscreenEnabled) full.hidden = true;
    function fullscreen() {
      const label = document.fullscreenElement===frame ? "小さい 画面" : "大きい 画面";
      full.textContent = full.title = label;
      full.setAttribute("aria-label",label);
      redraw();
    }
    async function load(item, file) {
      const ticket = ++serial;
      const src = file ? URL.createObjectURL(file) : "panoramas/"+item.key+".webp";
      const image = new Image();
      error.textContent = "";
      msg.hidden = false;
      msg.textContent = "写真を ひらいているよ…";
      try {
        image.src = src;
        await image.decode();
        if (disposed || ticket!==serial) return;
        if (Math.abs(image.naturalWidth/image.naturalHeight-2)>.02 || image.naturalWidth>16384)
          throw new Error("ratio");
        viewer.setImage(image);
        if (local) URL.revokeObjectURL(local);
        local = file && src;
        active = item;
        match.hidden = true;
        aim.hidden = !item.focus;
        aim.classList.remove("pano-locked");
        match.innerHTML = item.focus ? `<span>${item.focus}を 見つけた！</span>
          <a href="#explore-${item.id}-pano">模型でも見る →</a>` : "";
        const s = api.sites.find(x=>x.id===item.id);
        const caption = file ? "じぶんの 360°写真" : api.title(s)+"　"+item.label;
        $(".pano-prompt").innerHTML = `<h2>${caption}</h2>
          <p>${file ? "指で なぞったり、矢印キーで 見わたそう。" : item.cue}</p>
          <div>${file ? "" : control("hint",item.focus ? item.focus+"に 合わせる" : "ヒントの 向きへ")}
          ${s ? `<a href="#explore-${s.id}">模型と くらべる</a> <a href="#study-${s.id}">ずかんへ</a>` : ""}</div>
          ${item.focus ? `<div class="pano-lesson" hidden><p>${item.lesson}</p>
            <small>模型の 金色のしるしに 注目！　写真と 模型の 向きや 形は ちがうよ。</small>
            <a href="#explore-${item.id}-pano">模型でも見る →</a></div>` : ""}`;
        $(".pano-credit").innerHTML = file ? "" : `写真　<a href="https://polyhaven.com/a/${item.key}" target="_blank" rel="noopener noreferrer">${item.title} ↗</a>　Greg Zaal
          ${item.key==="venice_sunset"?"":"（関連素材　Rico Cilliers）"}／ Poly Haven
          <a href="https://creativecommons.org/publicdomain/zero/1.0/" target="_blank" rel="noopener noreferrer">CC0 1.0 ↗</a>　縮小・WebP変換`;
        msg.hidden = true;
        compass.hidden = false;
        tabs.forEach((t,i)=>t.setAttribute("aria-pressed",String(scenes[i]===item)));
        controls.forEach(t=>t.disabled=false);
        reset();
      } catch (ex) {
        if (disposed || ticket!==serial) return;
        const text = file ? "横が縦の２倍の写真を選んでね。横幅は16,384画素までだよ。" :
          "写真を 読みこめなかったよ。通信を たしかめて もう一ど 選んでね。";
        msg.hidden = !!active;
        if (active) error.textContent = text;
        else msg.textContent = text;
      } finally {
        if (file && local !== src) URL.revokeObjectURL(src);
      }
    }
    function move(action) {
      if (!active) return;
      switch(action) {
        case "left": yaw-=Math.PI/6; break;
        case "right": yaw+=Math.PI/6; break;
        case "up": pitch+=Math.PI/9; break;
        case "down": pitch-=Math.PI/9; break;
        case "zoomIn": fov-=9; break;
        case "zoomOut": fov+=9; break;
        case "home": reset(); break;
        case "hint": {
          const [u,v] = active.point;
          yaw=u*tau; pitch=(.5-v)*Math.PI; fov=50; break;
        }
        case "screen": {
          const change = document.fullscreenElement ? document.exitFullscreen() : frame.requestFullscreen();
          change.catch(()=>{error.textContent = "この端末では 画面を 大きくできないよ。";});
          break;
        }
      }
      redraw();
    }
    area.onclick = event => {
      const button = event.target.closest("button");
      if (!button) return;
      if (button.dataset.index !== undefined) load(scenes[+button.dataset.index]);
      else move(button.dataset.pan);
    };
    camera.onkeydown = e => {
      const k = {ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",
        "+":"zoomIn","=":"zoomIn","-":"zoomOut",Home:"home"}[e.key];
      if (k) { e.preventDefault(); move(k); }
    };
    camera.onpointerdown = e => {
      if (!active || e.target.closest("a") || e.button!==0 || !e.isPrimary) return;
      camera.setPointerCapture(e.pointerId);
      dragging = {x:e.clientX,y:e.clientY,pitch,yaw};
    };
    camera.onpointermove = e => {
      if (!dragging || !e.isPrimary) return;
      const ratio = Math.PI*fov/(180*camera.clientHeight);
      yaw = dragging.yaw - (e.clientX-dragging.x)*ratio;
      pitch = dragging.pitch + (e.clientY-dragging.y)*ratio;
      redraw();
    };
    camera.onpointerup = camera.onpointercancel = camera.onlostpointercapture = () => { dragging=null; };
    $("input").onchange = e => {
      const file = e.target.files[0];
      e.target.value = "";
      if (!file) return;
      if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size>32*1024*1024) {
        error.textContent = "32 MBまでの JPEG・PNG・WebPを 選んでね。"; return;
      }
      load({id:site?.id,u:.5,v:.5},file);
    };
    controls.forEach(t=>t.disabled=true);
    if (first) load(first);
    else {
      msg.textContent = site.name+"の 360°写真は まだないよ。上から 場所を 選ぶか、自分の 写真を ひらこう。";
      $(".pano-prompt").innerHTML = `<h2>${api.title(site)}</h2><a href="#explore-${site.id}">模型を 見る</a>`;
    }
    const observer = new ResizeObserver(redraw);
    observer.observe(camera);
    document.addEventListener("fullscreenchange",fullscreen);
    return () => {
      disposed = true;
      serial++;
      observer.disconnect();
      document.removeEventListener("fullscreenchange",fullscreen);
      if (next) cancelAnimationFrame(next);
      if (local) URL.revokeObjectURL(local);
      viewer.destroy();
    };
  }
  window.Panorama = {open};
})();
