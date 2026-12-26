// Geometry for the educational dioramas. Each scene owns its resources.
(() => {
  "use strict";
  const T = THREE;
  function build(id, t = .5, draw = id <= 43 ? window.firstModel : window.worldModel) {
    const root = new T.Group(), materials = new Map(), shapes = new Map();
    function mesh(x, y, z, type, args, color) {
      const key = type + ':' + args.join(',');
      if (!shapes.has(key)) shapes.set(key, new T[type + 'Geometry'](...args));
      if (!materials.has(color)) materials.set(color, new T.MeshStandardMaterial({color, roughness:.82}));
      const m = new T.Mesh(shapes.get(key), materials.get(color));
      m.position.set(x, y, z);
      m.castShadow = m.receiveShadow = true;
      root.add(m);
      return m;
    }
    const box = (x,y,z,w,h,d,c) => mesh(x,y,z,'Box',[w,h,d],c);
    const cyl = (x,y,z,r,R,h,c,n=16) => mesh(x,y,z,'Cylinder',[r,R,h,n],c);
    const cone = (x,y,z,r,h,c,n=16) => cyl(x,y,z,0,r,h,c,n);
    const ball = (x,y,z,w,h,d,c) => {
      const m = mesh(x,y,z,'Sphere',[1,12,8],c);
      m.scale.set(w,h,d); return m;
    };
    const torus = (x,y,z,r,t,c) => mesh(x,y,z,'Torus',[r,t,8,32],c);
    const rock = (x,y,z,r,c=0x867669) => mesh(x,y,z,'Dodecahedron',[r],c);
    const land = (y=0,c=0x86bb50) => cyl(0,y-.26,0,5.6,5.48,.52,c,64);
    const sea = (y=0,c=0x37bfcb) => cyl(0,y-.28,0,5.62,5.52,.56,c,64);
    const group = (...objs) => {
      const g = new T.Group();
      for (const o of objs) if(o) g.add(o);
      root.add(g);return g;
    };
    function line(x,y,z,X,Y,Z,r,c) {
      const v = new T.Vector3(X-x,Y-y,Z-z);
      const m = cyl((x+X)/2,(y+Y)/2,(z+Z)/2,r,r,v.length()||.001,c,9);
      if (v.lengthSq()) m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),v.normalize());
      return m;
    }
    function tree(x,y,z,s=1,c=0x32965f) {
      const m = group(cyl(0,.27,0,.05,.07,.54,0x955735,7),
        cone(0,.56,0,.31,.55,c,9),cone(0,.775,0,.24,.52,c,9));
      m.position.set(x,y,z);m.scale.setScalar(s);return m;
    }
    function house(x,y,z,s=1,c=0xc44d2c) {
      const roof = cone(0,.805,0,.78,.39,c,4);
      roof.rotation.y = Math.PI/4;
      const m = group(box(0,.32,0,.92,.64,.88,0xffedc7),roof,
        box(0,.2,.45,.22,.4,.04,0x704133),box(.28,.39,.45,.18,.18,.04,0x347497));
      m.position.set(x,y,z);m.scale.setScalar(s);return m;
    }
    draw(id,t,{root,mesh,box,cyl,ball,line,cone,tree,house,rock,sea,land,group,torus});
    return root;
  }
  function dispose(obj) {
    const resources = new Set();
    obj.traverse(m=>{
      if (m.geometry) resources.add(m.geometry);
      if (m.material) for(const mat of [].concat(m.material)) resources.add(mat);
    });
    resources.forEach(r=>r.dispose());
    obj.removeFromParent();
  }
  window.Diorama = {build,dispose};
})();
