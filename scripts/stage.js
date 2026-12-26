// A single 3D stage. No timers run when it is idle.
(() => {
  "use strict";
  const T = THREE, rad = Math.PI / 180;
  const clamp = (n,l,h)=>Math.min(h,Math.max(l,n));
  // CPU rasterizer for school devices without WebGL. The same meshes and
  // transformations are used so the questions and rewards stay accessible.
  function paper(canvas, keyLight) {
    const ctx = canvas.getContext("2d"), vp = new T.Matrix4(), mvp = new T.Matrix4();
    const v = new T.Vector3(), n = new T.Vector3(), norm = new T.Matrix3();
    const sun = new T.Vector3(-.5,1,.45).normalize(), rgb = new T.Color();
    let pixels, depth, buffer;
    function setSize(w,h) {
      const scale = Math.min(1.5,850/w);
      canvas.width = Math.round(w*scale);canvas.height = Math.round(h*scale);
      buffer = ctx.createImageData(canvas.width,canvas.height);
      pixels = new Uint32Array(buffer.data.buffer);depth = new Float32Array(pixels.length);
    }
    function render(scene,camera) {
      const W=canvas.width,H=canvas.height;
      if (!buffer) return;
      depth.fill(2);pixels.fill(0);
      if(keyLight)sun.copy(keyLight.position).normalize();
      scene.updateMatrixWorld();camera.updateMatrixWorld();
      vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
      scene.traverseVisible(o=>{
        if (!o.isMesh || o.material?.opacity < .45) return;
        const g=o.geometry, pos=g.attributes.position, idx=g.index?.array, normals=g.attributes.normal;
        mvp.multiplyMatrices(vp,o.matrixWorld);norm.getNormalMatrix(o.matrixWorld);
        const xy=new Float32Array(pos.count*3);
        for(let i=0;i<pos.count;i++){
          v.fromBufferAttribute(pos,i).applyMatrix4(mvp);
          xy[3*i]=(v.x+1)*W*.5;xy[3*i+1]=(1-v.y)*H*.5;xy[3*i+2]=v.z;
        }
        const color=o.material.color;
        for(let i=0,end=idx?.length||pos.count;i<end;i+=3){
          const a=(idx?idx[i]:i)*3,b=(idx?idx[i+1]:i+1)*3,c=(idx?idx[i+2]:i+2)*3;
          const x=xy[a],y=xy[a+1],z=xy[a+2],dx=xy[b]-x,dy=xy[b+1]-y,dz=xy[b+2]-z,
            ex=xy[c]-x,ey=xy[c+1]-y,ez=xy[c+2]-z,det=dx*ey-dy*ex;
          if((o.material.side===T.DoubleSide?Math.abs(det)<.001:det>=-.001) || z< -1 || z>1)continue;
          const l=Math.max(0,Math.floor(Math.min(x,xy[b],xy[c]))),r=Math.min(W-1,Math.ceil(Math.max(x,xy[b],xy[c]))),
            top=Math.max(0,Math.floor(Math.min(y,xy[b+1],xy[c+1]))),bottom=Math.min(H-1,Math.ceil(Math.max(y,xy[b+1],xy[c+1])));
          const k=normals?n.fromBufferAttribute(normals,a/3).applyNormalMatrix(norm).dot(sun):0;
          if(o.material.vertexColors&&g.attributes.color)rgb.fromBufferAttribute(g.attributes.color,a/3);
          else rgb.copy(color);
          if(!o.material.isMeshBasicMaterial){
            const shade=Math.max(0,det>0?-k:k);
            rgb.multiplyScalar(.46+.76*shade);
            if(keyLight)rgb.multiply(keyLight.color);
          }
          rgb.convertLinearToSRGB();
          const fill=0xff000000|clamp(rgb.r*255,0,255)|(clamp(rgb.g*255,0,255)<<8)|(clamp(rgb.b*255,0,255)<<16);
          for(let j=top;j<=bottom;j++){
            let f=((l-x)*ey-(j-y)*ex)/det,q=((j-y)*dx-(l-x)*dy)/det;
            for(let u=l,ix=j*W+l;u<=r;u++,ix++,f+=ey/det,q-=dy/det){
              if(f<-.00001||q<-.00001||f+q>1.00001)continue;
              const d=z+f*dz+q*ez;
              if(d<depth[ix]){depth[ix]=d;pixels[ix]=fill}
            }
          }
        }
      });
      ctx.putImageData(buffer,0,0);
    }
    return {setSize,render,dispose(){}};
  }

  window.createStage = function(canvas,notify,{lite=false, angle=26, pitch=22, exhibit=0}={}){
    let renderer, gl, dead=false, frame=0, sceneModel, dog, session, hitSource, xrCamera, marker, floorSpace;
    let yaw=angle, tilt=pitch, zoom=1, step=0, walk=false, targetY=1.75, route=null;
    if(!lite) {
      try {gl=canvas.getContext("webgl2",{alpha:true,antialias:true,preserveDrawingBuffer:true});
        if(gl)renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true,preserveDrawingBuffer:true});
      }catch {gl=null}
    }

    const scene=new T.Scene(),room=new T.Group();
    scene.add(room);
    const eye=new T.PerspectiveCamera(68,1,.045,140);
    const ortho=new T.OrthographicCamera(-7,7,6,-6,.01,140);
    const sun=new T.DirectionalLight(0xfff0cd,2.18);
    sun.position.set(-6,12,7);
    const sky=new T.HemisphereLight(0xe7f7ff,0xffebd9,1.94);
    scene.add(sky,sun);
    if(!renderer)renderer=paper(canvas,sun);
    if(exhibit){
      const rim=new T.DirectionalLight(0xb2d6ff,1.35);
      rim.position.set(5,7,-8);scene.add(rim);
      sky.color.set(0xe0eeff);sky.groundColor.set(0xcfb49a);sky.intensity=1.55;
      sun.position.set(-7,9,9);sun.intensity=2.75;
    }
    const pixelRatio=Math.min(1.9,window.devicePixelRatio||1);
    if(gl){
      renderer.setPixelRatio(pixelRatio);
      renderer.shadowMap.enabled=true; renderer.shadowMap.type=T.PCFSoftShadowMap;
      sun.castShadow=true;
      Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.1,far:40});
      sun.shadow.mapSize.set(1024,1024);sun.shadow.normalBias=.018;sun.shadow.bias=-.00024;
    }
    let w=1,h=1;
    function camera(){
      const a=rad*yaw,b=rad*tilt;
      if(walk){
        const [x,y,z]=route?.(step)||[0,1.22,5.2-step*8.6];
        eye.position.set(x,y,z);eye.lookAt(x+Math.sin(a)*Math.cos(b),y+Math.sin(b),z-Math.cos(a)*Math.cos(b));
        eye.aspect=w/h;eye.updateProjectionMatrix();return eye;
      }
      const high=Math.abs(Math.sin(b));
      const full=exhibit===2?3.87+high*2.56:exhibit===67?2.85+high*3.65:4.60+high*1.82;
      const half=(exhibit?Math.max(full, (exhibit===67?6.12:5.94)*h/w):Math.max(5.2+high*1.22,6.4*h/w))/zoom;
      Object.assign(ortho,{left:-half*w/h,right:half*w/h,top:half,bottom:-half});
      const center=exhibit?(targetY-(exhibit===82?.69:0))*Math.cos(b):targetY;
      ortho.position.set(24*Math.sin(a)*Math.cos(b),center+24*Math.sin(b),24*Math.cos(a)*Math.cos(b));
      ortho.lookAt(0,center,0);ortho.updateProjectionMatrix();return ortho;
    }
    function paint(){
      frame=0;
      if(!dead&&!session&&sceneModel){
        renderer.render(scene,camera());
        canvas.dispatchEvent(new CustomEvent("viewchange",{detail:{yaw,tilt,walk}}));
      }
    }
    function invalidate(){if(!frame&&!dead&&!session)frame=requestAnimationFrame(paint)}
    function size(){
      w=Math.max(1,canvas.clientWidth);h=Math.max(1,canvas.clientHeight);
      if(!session){renderer.setSize(w,h,false);invalidate()}
    }
    const resize=new ResizeObserver(size);resize.observe(canvas);size();
    let drag;
    canvas.addEventListener("pointerdown",e=>{
      canvas.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,yaw,tilt];
    });
    canvas.addEventListener("pointermove",e=>{
      if(!drag||session)return;
      yaw=(drag[2]-(e.clientX-drag[0])*.55)%360;
      tilt=clamp(drag[3]+(e.clientY-drag[1])*.38,walk?-70:-3,walk?80:89.999);
      invalidate();
    });
    canvas.addEventListener("lostpointercapture",()=>drag=null);
    function move(dx,dy){yaw+=dx;tilt=clamp(tilt+dy,walk?-70:-3,walk?80:89.999);invalidate()}
    canvas.addEventListener("keydown",e=>{
      const dir={ArrowLeft:[-15,0],ArrowRight:[15,0],ArrowUp:[0,10],ArrowDown:[0,-10]}[e.key];
      if(dir){e.preventDefault();move(...dir)}
    });
    function place(model){
      if(sceneModel)Diorama.dispose(sceneModel);
      if(exhibit&&exhibit!==67){
        const y=exhibit===2?-.229:Math.min(-.13,new T.Box3().setFromObject(model).min.y);
        const stand=Diorama.build(0,0,(_,t,{cyl})=>{
          const rim=cyl(0,y-.18,0,5.73,5.73,.25,0x81542c,96);
          rim.material.metalness=.35;rim.material.roughness=.42;
          cyl(0,y-.015,0,5.72,5.75,.074,0xe5b568,96);
          cyl(0,y-.30,0,5.74,5.72,.08,0x18181e,96);
          cyl(0,y+.01,0,5.68,5.69,.04,0x262932,96);
        });
        model.add(stand);
      }
      sceneModel=model;room.add(sceneModel);invalidate();
    }
    function guide(obj){
      if(dog)Diorama.dispose(dog);
      dog=obj;
      if(dog)room.add(dog);
      invalidate();
    }
    function capture(){
      paint();
      const shot=document.createElement("canvas");
      shot.width=Math.min(1280,canvas.width);shot.height=Math.round(shot.width*h/w);
      const c=shot.getContext("2d"),bg=c.createLinearGradient(0,0,0,shot.height);
      if(exhibit===67){
        const css=getComputedStyle(canvas);
        bg.addColorStop(0,css.getPropertyValue("--sky").trim()||"#3d3548");
        bg.addColorStop(.85,css.getPropertyValue("--sunset").trim()||"#ffae61");
        bg.addColorStop(1,"#271715");
      }else if(exhibit){
        bg.addColorStop(0,"#223b50");bg.addColorStop(.86,"#08121d");bg.addColorStop(1,"#152b3e");
      }else{
        bg.addColorStop(0,"#78cfef");bg.addColorStop(.78,"#fff1c9");bg.addColorStop(1,"#f3dfad");
      }
      c.fillStyle=bg;c.fillRect(0,0,shot.width,shot.height);
      c.drawImage(canvas,0,0,shot.width,shot.height);return shot.toDataURL("image/jpeg",.90);
    }
    function endXR(){
      renderer.setAnimationLoop(null);
      hitSource=null;
      if(marker)Diorama.dispose(marker);
      if(dead){session=null;renderer.forceContextLoss();return}
      marker=null;room.visible=true;room.position.set(0,0,0);room.scale.setScalar(1);
      room.quaternion.identity();scene.background=null;sun.castShadow=true;
      renderer.xr.enabled=false;session=null;size();
    }
    async function xr(kind){
      if(!gl||!navigator.xr||session)return notify("対応する AR・VR 機器を 使ってね");
      const ar=kind==="ar";
      try{
        const active=await navigator.xr.requestSession("immersive-"+kind,ar?{requiredFeatures:["hit-test"]}:{optionalFeatures:["local-floor"]});
        if(dead){await active.end();return}
        session=active;active.addEventListener("end",endXR,{once:true});
        renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType("local");
        sun.castShadow=false;
        xrCamera=new T.PerspectiveCamera(70,w/h,.01,100);
        await renderer.xr.setSession(active);
        floorSpace=renderer.xr.getReferenceSpace();
        if(ar){
          const space=await active.requestReferenceSpace("viewer");
          hitSource=await active.requestHitTestSource({space});
          marker=new T.Mesh(new T.RingGeometry(.075,.086,48).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0x0ceebd}));
          marker.matrixAutoUpdate=false;marker.visible=false;scene.add(marker);room.visible=false;
          active.addEventListener("select",()=>{
            if(marker?.visible){
              marker.matrix.decompose(room.position,room.quaternion,room.scale);
              room.visible=true;room.scale.setScalar(.037);
            }
          });
        }else{
          scene.background=new T.Color(0xa8dbf6);
          const stops=[[0,-.52,-2.2],[0,-.27,-1.42],[0,-1.25,-1.38]];
          let i=0;
          room.position.set(...stops[0]);room.scale.setScalar(.19);
          active.addEventListener("select",()=>{
            i=(i+1)%stops.length;room.position.set(...stops[i]);room.rotation.y=i*Math.PI*.4;
          });
        }
        renderer.setAnimationLoop((time,frame)=>{
          if(!frame||!session||dead)return;
          if(ar&&hitSource){
            const hit=frame.getHitTestResults(hitSource)[0],pose=hit?.getPose(floorSpace);
            marker.visible=!!pose;
            if(pose)marker.matrix.fromArray(pose.transform.matrix);
            marker.matrixWorldNeedsUpdate=true;
          }
          renderer.render(scene,xrCamera);
        });
      }catch{
        if(session)session.end().catch(()=>{});
        notify("この機器では 始められなかったよ。画面で たんけんしよう。");
      }
    }
    return {
      place,guide,move,xr,capture,invalidate,gl:!!gl,
      // On slow GPUs the animated preview may use fewer pixels. Restore
      // full detail for a paused exhibit and for still-image captures.
      preview(slow){
        if(!gl||session||dead)return;
        const ratio=slow?Math.min(.85,480/w):pixelRatio;
        if(renderer.getPixelRatio()!==ratio){renderer.setPixelRatio(ratio);invalidate()}
      },
      view(a,b,z=1,y=1.75){walk=false;yaw=a;tilt=b;zoom=z;targetY=y;invalidate()},
      zoom(delta){zoom=clamp(zoom+delta,.65,2.35);invalidate()},
      sun(x){
        if(exhibit===67){
          const t=(x+7)/14,h=Math.sin(t*Math.PI);
          const warmth=1-Math.min(1,h*h*1.48);
          sun.position.set(-x*1.7,1.35+12*h,6-7*t);
          sun.color.set(0xfff6df).lerp(new T.Color(0xff933f),warmth);
          sun.intensity=3.28+warmth*.57;
          sky.intensity=1.82-.89*warmth;
          sky.color.set(0xd0e9ff).lerp(new T.Color(0xfebdb9),warmth);
        }else{
          sun.position.set(x*1.6,7,6);
        }
        invalidate();
      },
      walk(distance,fn){if(!walk){yaw=0;tilt=8}walk=true;step=distance;route=fn;invalidate()},
      get yaw(){return yaw},
      stop(){
        dead=true;resize.disconnect();cancelAnimationFrame(frame);
        if(session){renderer.setAnimationLoop(null);session.end().catch(()=>{})}
        Diorama.dispose(room);sun.shadow.dispose();renderer.dispose();
        if(gl&&!session)renderer.forceContextLoss();
      }
    };
  };
})();
