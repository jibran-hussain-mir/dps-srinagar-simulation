<script>
/* ================= W4 · people, drone, controls, cameras ================= */
/* DPS house sports tracksuit (user photo 'sports uniform.png'): hooded jacket and trousers in the house colour, two white stripes down each sleeve and trouser leg,
   DPS / SRINAGAR printed on the front, DPS on the back with the wearer's name below it (the player: JIBRAN). Textures are shared per colour. */
const TRACK_MATS=new Map();
function trackMat(col,kind,name=''){const key=col+kind+name;if(TRACK_MATS.has(key))return TRACK_MATS.get(key);let map;
  if(kind==='torso')map=canvasTex(1024,512,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.textAlign='center';c.textBaseline='middle';
    const t=(s,x,y,px)=>{c.font='800 '+px+'px Figtree, "Arial Black", sans-serif';c.lineWidth=px*.1;c.strokeStyle='rgba(15,18,40,.45)';c.strokeText(s,x,y);c.fillStyle='#f5f3f7';c.fillText(s,x,y)};
    for(const x of[0,w]){t('DPS',x,h*.36,112);t('SRINAGAR',x,h*.53,34)}
    t('DPS',w/2,h*.32,120);t(name||'SRINAGAR',w/2,h*.52,name?62:36);
    });
  else if(kind!=='plain')map=canvasTex(256,8,(c,w,h)=>{c.fillStyle=col;c.fillRect(0,0,w,h);c.fillStyle='#f4f4f4';const u=kind==='stripeL'?.16:.84;for(const d of[-.04,.04])c.fillRect((u+d)*w-6,0,12,h)});
  const m=new T3.MeshStandardMaterial(map?{map,roughness:.82}:{color:col,roughness:.82});if(kind!=='plain'&&kind!=='torso')m.userData.joint=trackMat(col,'plain');TRACK_MATS.set(key,m);return m}
function makeAvatar(o){const M=c=>new T3.MeshStandardMaterial({color:c,roughness:.78});const tk=o.track;if(tk){o=Object.assign({},o,{shirt:tk.col,pants:tk.col,tie:null,pheran:null,sleeves:null})}
  const skin=M(o.skin),shirt=M(o.shirt),pants=tk?trackMat(tk.col,'plain'):M(o.pants),shoe=M(tk?'#e9e9e6':'#1c1a19'),hair=M(o.hair||'#1d1714');
  const TOP=tk?trackMat(tk.col,'torso',tk.name||''):(o.hoodie?M(o.hoodie):shirt),SLV=tk?trackMat(tk.col,'stripeL'):(o.hoodie?M(o.hoodie):shirt),SLVR=tk?trackMat(tk.col,'stripeR'):SLV,LGL=tk?trackMat(tk.col,'stripeL'):pants,LGR=tk?trackMat(tk.col,'stripeR'):pants;
  const root=new T3.Group(),hips=new T3.Group();hips.position.y=.92;root.add(hips);const P=(g,m,x,y,z,parent)=>{const me=new T3.Mesh(g,m);me.position.set(x,y,z);me.castShadow=true;me.receiveShadow=true;(parent||hips).add(me);return me};
  const torso=new T3.Group();hips.add(torso);
  P(new T3.CylinderGeometry(.2,.16,.56,24).scale(1.12,1,.68),TOP,0,.28,0,torso);
  P(new T3.SphereGeometry(.17,14,10).scale(1.25,.6,.75),tk?shirt:(o.hoodie?M(o.hoodie):shirt),0,.52,0,torso);
  if(tk){P(new T3.SphereGeometry(.13,14,10).scale(1.25,.75,.55),shirt,0,.55,-.12,torso);P(new T3.TorusGeometry(.085,.022,8,18).scale(1.1,1,.8).rotateX(Math.PI/2),shirt,0,.6,0,torso)}
  P(new T3.CylinderGeometry(.165,.15,.16,14).scale(1.1,1,.7),pants,0,.0,0);
  if(o.tie)P(new T3.BoxGeometry(.045,.26,.01),M(o.tie),0,.38,.122,torso);
  P(new T3.CylinderGeometry(.05,.055,.1,10),skin,0,.62,0,torso);
  const head=new T3.Group();head.position.set(0,.77,0);torso.add(head);
  P(new T3.SphereGeometry(.112,20,16).scale(.95,1.12,1.02),skin,0,0,0,head);
  P(new T3.SphereGeometry(.118,20,12,0,Math.PI*2,0,Math.PI*.55).scale(.98,1.08,1.06),hair,0,.018,-.008,head);
  if(o.cap)P(new T3.SphereGeometry(.122,18,10,0,Math.PI*2,0,Math.PI*.42).scale(1,1,1.05),M(o.cap),0,.03,0,head);
  for(const s of[-1,1]){P(new T3.SphereGeometry(.014,8,6),M('#14100e'),s*.04,.01,.105,head)}
  P(new T3.SphereGeometry(.018,8,6),skin,0,-.02,.112,head);
  const limb=(x,y,parent,r0,r1,l1,r2,l2,mat1,mat2,end)=>{const a=new T3.Group();a.position.set(x,y,0);parent.add(a);P(new T3.CylinderGeometry(r0,r1,l1,10).translate(0,-l1/2,0),mat1,0,0,0,a);
    P(new T3.SphereGeometry(r1*1.02,10,8),mat1.userData.joint||mat1,0,-l1,0,a);const b=new T3.Group();b.position.y=-l1;a.add(b);P(new T3.CylinderGeometry(r1,r2,l2,10).translate(0,-l2/2,0),mat2,0,0,0,b);end(b,l2);return[a,b]};
  const [armL,elL]=limb(.25,.5,torso,.058,.046,.29,.042,.26,SLV,o.sleeves==='short'?skin:SLV,(b,l)=>P(new T3.SphereGeometry(.045,10,8),skin,0,-l-.03,0,b));
  const [armR,elR]=limb(-.25,.5,torso,.058,.046,.29,.042,.26,SLVR,o.sleeves==='short'?skin:SLVR,(b,l)=>P(new T3.SphereGeometry(.045,10,8),skin,0,-l-.03,0,b));
  const [legL,knL]=limb(.095,-.02,hips,.08,.062,.44,.058,.42,LGL,LGL,(b,l)=>P(new T3.BoxGeometry(.1,.075,.25),shoe,0,-l-.03,.045,b));
  const [legR,knR]=limb(-.095,-.02,hips,.08,.062,.44,.058,.42,LGR,LGR,(b,l)=>P(new T3.BoxGeometry(.1,.075,.25),shoe,0,-l-.03,.045,b));
  armL.rotation.z=.08;armR.rotation.z=-.08;
  if(o.bag){P(new T3.BoxGeometry(.3,.38,.15),M(o.bag),0,.3,-.18,torso);for(const s of[-1,1])P(new T3.BoxGeometry(.035,.4,.03),M('#222'),s*.11,.33,.1,torso)}
  if(o.pheran){P(new T3.CylinderGeometry(.21,.3,.75,16).scale(1.1,1,.8),M(o.pheran),0,.12,0,torso);armL.visible=armR.visible=false}
  return{root,hips,torso,head,armL,armR,elL,elR,legL,legR,knL,knR,ph:Math.random()*6}}
function animAvatar(a,speed,dt,air){const k=clamp(speed/2,0,1),run=clamp((speed-2.4)/3.5,0,1);a.ph+=dt*(4+Math.min(speed,9)*1.6);const s=Math.sin(a.ph);
  const sw=s*(.55+run*.35)*k;a.legL.rotation.x=-sw;a.legR.rotation.x=sw;a.knL.rotation.x=Math.max(0,Math.sin(a.ph-1.3))*(.9+run*.6)*k+.05;a.knR.rotation.x=Math.max(0,Math.sin(a.ph+Math.PI-1.3))*(.9+run*.6)*k+.05;
  a.armL.rotation.x=sw*.85;a.armR.rotation.x=-sw*.85;a.elL.rotation.x=-.25-run*.9;a.elR.rotation.x=-.25-run*.9;
  a.hips.position.y=.92+Math.abs(Math.cos(a.ph))*.045*k-run*.04;a.torso.rotation.x=.06*k+run*.14;a.torso.rotation.y=-s*.08*k;
  if(k<.05){const b=Math.sin(performance.now()*.002)*.01;a.torso.rotation.x=b;a.hips.position.y=.92}
  if(air){a.legL.rotation.x=-.6;a.legR.rotation.x=.2;a.knL.rotation.x=1.1;a.knR.rotation.x=.7;a.armL.rotation.x=-.5;a.armR.rotation.x=-.5}}
const HOUSE_COL={oak:'#2347a6',maple:'#a8222c',green:'#1f7a3c',yellow:'#d9a514'};
/* the player: Oak House tracksuit with JIBRAN on the back (user) */
const OUTFIT={dps:(winter)=>({skin:'#d9a988',hair:'#1d1714',track:{col:HOUSE_COL.oak,name:'JIBRAN'}})};

/* ---------- player ---------- */
const P={pos:new V3(),yaw:0,vy:0,ground:true,speed:0,run:false,av:null,fast:true};   /* fast movement is the default, with no toggle (user, Dec 2026) */
function spawnPlayer(){if(P.av)scene.remove(P.av.root);const o=OUTFIT[MAP.id](ENV.season==='winter');P.av=makeAvatar(o);scene.add(P.av.root);
  P.pos.set(MAP.spawn.x,MAP.height(MAP.spawn.x,MAP.spawn.z),MAP.spawn.z);P.yaw=MAP.spawn.yaw;CAM.yaw=P.yaw;CAM.pitch=.28;CAM.dist=5.5;P.vy=0;P.av.root.position.copy(P.pos);
  DRONE.obj.visible=false;camera.position.copy(P.pos).add(new V3(-Math.sin(P.yaw)*6,3,-Math.cos(P.yaw)*6))}
function pushFromSeg(p,r,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,L2=dx*dx+dz*dz||1;const t=clamp(((p.x-ax)*dx+(p.z-az)*dz)/L2,0,1);const cx=ax+dx*t,cz=az+dz*t,ex=p.x-cx,ez=p.z-cz,d=Math.hypot(ex,ez);if(d<r&&d>1e-5){p.x=cx+ex/d*r;p.z=cz+ez/d*r;return true}return false}
function collidePoly(p,r,P){let inside=pip(p.x,p.z,P);if(inside){let best=1e9,bi=0;for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];const d=segDist(p.x,p.z,a,b);if(d<best){best=d;bi=i}}
    const a=P[bi],b=P[(bi+1)%P.length],dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz||1,t=clamp(((p.x-a[0])*dx+(p.z-a[1])*dz)/L2,0,1),cx=a[0]+dx*t,cz=a[1]+dz*t;let nx=cx-p.x,nz=cz-p.z;const d=Math.hypot(nx,nz)||1;p.x=cx+nx/d*r;p.z=cz+nz/d*r;return}
  for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length];pushFromSeg(p,r,a[0],a[1],b[0],b[1])}}
function collide(p,r){for(const b of COLL){if(b.seg){if(p.y<b.h)pushFromSeg(p,r+b.r,b.seg[0],b.seg[1],b.seg[2],b.seg[3]);continue}
    if(b.poly){if(p.y>b.h)continue;if(b.bb===undefined){const xs=b.poly.map(q=>q[0]),zs=b.poly.map(q=>q[1]);b.bb=[Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs)]}
      if(p.x<b.bb[0]-r||p.x>b.bb[1]+r||p.z<b.bb[2]-r||p.z>b.bb[3]+r)continue;collidePoly(p,r,b.poly);continue}
    if(b.r!==undefined){const dx=p.x-b.cx,dz=p.z-b.cz,d=Math.hypot(dx,dz),m=b.r+r;if(d<m&&d>1e-4){p.x=b.cx+dx/d*m;p.z=b.cz+dz/d*m}continue}
    if(p.y>b.h)continue;const cx=clamp(p.x,b.x0,b.x1),cz=clamp(p.z,b.z0,b.z1),dx=p.x-cx,dz=p.z-cz,d2=dx*dx+dz*dz;
    if(d2<r*r){if(d2>1e-8){const d=Math.sqrt(d2);p.x=cx+dx/d*r;p.z=cz+dz/d*r}else{const l=p.x-b.x0,rr=b.x1-p.x,t=p.z-b.z0,bb=b.z1-p.z,m=Math.min(l,rr,t,bb);if(m===l)p.x=b.x0-r;else if(m===rr)p.x=b.x1+r;else if(m===t)p.z=b.z0-r;else p.z=b.z1+r}}}}
function insideSolid(x,y,z){for(const b of COLL){if(b.seg)continue;if(b.poly){if(y<b.h&&(!b.bb||(x>b.bb[0]&&x<b.bb[1]&&z>b.bb[2]&&z<b.bb[3]))&&pip(x,z,b.poly))return true;continue}if(b.r!==undefined)continue;if(x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&y<b.h)return true}return y<MAP.height(x,z)+.25}

/* ---------- the DPS hot air balloon (replaces the drone; user: the balloon kept on the campus in 2014, students went up in it).
   Envelope gores as in the photo, repeating sky blue | grey | red | black; wicker basket with a DPS banner, propane tanks, twin burner, a pilot and two students.
   It inflates on the ground, then flies: Space burner (flame, sparks, roar, light), Q vent, WASD drift, Shift big burn, B view from the basket. Glows at night when the burner fires. ---------- */
const DRONE={obj:new T3.Group(),pos:new V3(),vel:new V3(),bat:100,burn:0,inflate:1,launchT:0,basketCam:false,yaw:0,av:[],env:null,inflatable:[],flame:null,core:null,light:null,sp:null,snd:null,empty:false,EY:4.6};
(function(){const D=DRONE,g=D.obj,M=(c,o={})=>new T3.MeshStandardMaterial(Object.assign({color:c,roughness:.8},o)),EY=D.EY;
  const add=(m,p=g)=>{m.castShadow=true;m.receiveShadow=true;p.add(m);return m};
  const rod=(a,b,r,mat,p=g)=>{const d=new V3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),m=new T3.Mesh(new T3.CylinderGeometry(r,r,L,6),mat);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.quaternion.setFromUnitVectors(new V3(0,1,0),d.normalize());return add(m,p)};
  // envelope: 16 gores, dark load tapes on every seam, faint horizontal panel seams
  const GC=['#1f9fe6','#8d9399','#d01b25','#18191c'];
  const envT=canvasTex(1024,512,(c,w,h)=>{const n=16,gw=w/n;for(let k=0;k<n;k++){c.fillStyle=GC[k%4];c.fillRect(k*gw,0,gw+1,h);
      const gr=c.createLinearGradient(k*gw,0,(k+1)*gw,0);gr.addColorStop(0,'rgba(0,0,0,.18)');gr.addColorStop(.5,'rgba(255,255,255,.08)');gr.addColorStop(1,'rgba(0,0,0,.18)');c.fillStyle=gr;c.fillRect(k*gw,0,gw,h)}
    c.fillStyle='rgba(18,18,20,.9)';for(let k=0;k<=n;k++)c.fillRect(k*gw-2,0,4,h);c.fillStyle='rgba(0,0,0,.13)';for(let y=h*.07;y<h;y+=h/14)c.fillRect(0,y,w,2)});
  const prof=[[1.7,0],[2.5,1.1],[3.7,2.7],[5.2,4.7],[6.5,7.0],[7.3,9.3],[7.7,11.4],[7.6,13.2],[7.0,14.8],[5.9,16.1],[4.3,17.0],[2.4,17.5],[.05,17.7]].map(([x,y])=>new T3.Vector2(x,y));
  const envM=new T3.MeshStandardMaterial({map:envT,emissiveMap:envT,emissive:COL('#ff8a3c'),emissiveIntensity:0,roughness:.62,side:T3.DoubleSide});
  const env=new T3.Group();env.position.y=EY;g.add(env);D.env=envM;D.inflatable.push(env);
  add(new T3.Mesh(new T3.LatheGeometry(prof,64),envM),env);
  {const cr=add(new T3.Mesh(new T3.CylinderGeometry(1.1,1.5,.25,24),M('#18191c',{roughness:.6})),env);cr.position.y=17.62}            // crown ring
  {const sk=add(new T3.Mesh(new T3.CylinderGeometry(1.7,1.9,1.1,32,1,true),M('#25272a',{side:T3.DoubleSide})),env);sk.position.y=-.55}  // the fire-proof skirt under the mouth
  // basket: woven wicker walls, padded leather rim, floor
  const wick=canvasTex(256,256,(c,w,h)=>{const R=rng(41);c.fillStyle='#6e4a26';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=8)for(let x=-8;x<w;x+=16){const o=(y/8)%2?8:0;c.fillStyle=`rgb(${150+R()*35|0},${102+R()*24|0},${56+R()*16|0})`;c.fillRect(x+o+1,y+1,14,6)}
    c.fillStyle='rgba(60,34,14,.55)';for(let x=0;x<w;x+=16)c.fillRect(x,0,2,h)},{rep:[2,1.4]});
  const BW=1.5,BH=1.1,wm=M('#ffffff',{map:wick,roughness:.95,side:T3.DoubleSide}),lea=M('#3b2416',{roughness:.55});
  for(const[x,z,ry]of[[0,BW/2,0],[0,-BW/2,0],[BW/2,0,Math.PI/2],[-BW/2,0,Math.PI/2]]){const w=add(new T3.Mesh(new T3.BoxGeometry(BW,BH,.06),wm));w.position.set(x,BH/2,z);w.rotation.y=ry;
    const r=add(new T3.Mesh(new T3.BoxGeometry(BW+.14,.13,.16),lea));r.position.set(x,BH,z);r.rotation.y=ry}
  {const f=add(new T3.Mesh(new T3.BoxGeometry(BW,.06,BW),M('#5a3b1f')));f.position.y=.03}
  // DPS banner front and back
  {const bt=canvasTex(512,128,(c,w,h)=>{c.fillStyle='#12806a';c.fillRect(0,0,w,h);c.strokeStyle='#e9d98e';c.lineWidth=6;c.strokeRect(5,5,w-10,h-10);if(typeof drawDPSCrest==='function')drawDPSCrest(c,64,h/2+2,.82);
      c.fillStyle='#fff';c.font='bold 50px Arial';c.textAlign='center';c.textBaseline='middle';c.fillText('DPS SRINAGAR',w/2+44,h/2+3)});
    for(const s of[1,-1]){const b=new T3.Mesh(new T3.PlaneGeometry(1.25,.31),new T3.MeshStandardMaterial({map:bt,roughness:.6,side:T3.DoubleSide}));b.position.set(0,.62,s*(BW/2+.04));b.rotation.y=s>0?0:Math.PI;g.add(b)}}
  // propane tanks in two corners, uprights to the burner frame, the twin burner
  const steel=M('#c9cdd1',{roughness:.3,metalness:.85}),blk=M('#202224',{roughness:.5});
  for(const[x,z]of[[.5,-.5],[-.5,-.5]]){const t=add(new T3.Mesh(new T3.CylinderGeometry(.17,.17,.95,14),M('#dfe2e4',{roughness:.4,metalness:.4})));t.position.set(x,.5,z)}
  const FY=2.75;for(const sx of[-1,1])for(const sz of[-1,1]){rod([sx*.7,BH,sz*.7],[sx*.42,FY,sz*.42],.035,blk);rod([sx*.42,FY,sz*.42],[sx*1.2,EY-.05,sz*1.2],.012,blk)}
  for(const[a,b]of[[[-.42,FY,-.42],[.42,FY,-.42]],[[.42,FY,-.42],[.42,FY,.42]],[[.42,FY,.42],[-.42,FY,.42]],[[-.42,FY,.42],[-.42,FY,-.42]]])rod(a,b,.03,steel);
  for(let k=0;k<8;k++){const a=k*Math.PI/4+Math.PI/8;rod([Math.cos(a)*.45,FY,Math.sin(a)*.45],[Math.cos(a)*1.65,EY,Math.sin(a)*1.65],.01,blk)}   // flying wires up to the mouth
  for(const x of[-.14,.14]){const b=add(new T3.Mesh(new T3.CylinderGeometry(.13,.15,.34,16),steel));b.position.set(x,FY+.2,0);for(let k=0;k<3;k++){const c=add(new T3.Mesh(new T3.TorusGeometry(.15,.025,6,18),steel));c.rotation.x=Math.PI/2;c.position.set(x,FY+.08+k*.12,0)}}
  // flame (outer orange, inner blue-white), sparks, and the burner's light
  const fm=(c,o)=>new T3.MeshBasicMaterial({color:c,transparent:true,opacity:o,blending:T3.AdditiveBlending,depthWrite:false});
  D.flame=new T3.Mesh(new T3.ConeGeometry(.3,2.3,16,1,true).translate(0,1.15,0),fm('#ffa43a',.9));D.flame.position.y=FY+.37;g.add(D.flame);
  D.core=new T3.Mesh(new T3.ConeGeometry(.13,1.3,12,1,true).translate(0,.65,0),fm('#bfe2ff',.95));D.core.position.y=FY+.37;g.add(D.core);
  D.light=new T3.PointLight('#ff9a40',0,45,2);D.light.position.y=FY+1.4;g.add(D.light);
  {const n=70,pos=new Float32Array(n*3),geo=new T3.BufferGeometry();geo.setAttribute('position',new T3.BufferAttribute(pos,3));
    const pts=new T3.Points(geo,new T3.PointsMaterial({color:'#ffcf6a',size:.13,transparent:true,opacity:.95,blending:T3.AdditiveBlending,depthWrite:false}));pts.frustumCulled=false;g.add(pts);
    D.sp={pts,pos,v:new Float32Array(n*3),life:new Float32Array(n).fill(0),n,FY}}
  // sandbags on the basket sides
  for(const[x,z]of[[BW/2+.12,.4],[BW/2+.12,-.4],[-BW/2-.12,.4],[-BW/2-.12,-.4]]){const s=add(new T3.Mesh(new T3.SphereGeometry(.13,8,6).scale(1,1.3,1),M('#b49a6a',{roughness:1})));s.position.set(x,.55,z)}
  // aboard: the pilot and two students (one waving)
  for(const[o,x,z,ry]of[[{skin:'#d9a988',shirt:'#b3232c',pants:'#2a2b30',hair:'#1d1714'},-.36,-.34,Math.PI*.8],[{skin:'#e3b896',shirt:'#f2f2ee',pants:'#5a5d63',hair:'#1d1714',tie:'#7a1f2b'},.36,-.36,-Math.PI*.75],[{skin:'#d8a682',shirt:'#f2f2ee',pants:'#5a5d63',hair:'#2a1d14',tie:'#7a1f2b'},-.38,.36,Math.PI*.15]]){
    const a=makeAvatar(o);a.root.scale.setScalar(.92);a.root.position.set(x,.06,z);a.root.rotation.y=ry;g.add(a.root);D.av.push(a)}
  g.visible=false;scene.add(g)})();
function balloonClearSpot(p){const ok=(x,z)=>{const y=MAP.height(x,z);for(const[dx,dy,dz]of[[0,1,0],[0,8,0],[0,15,0],[6,12,0],[-6,12,0],[0,12,6],[0,12,-6],[1.2,1,1.2],[-1.2,1,-1.2]])if(insideSolid(x+dx,y+dy,z+dz))return false;return true};
  if(ok(p.x,p.z))return[p.x,p.z];for(let r=4;r<=80;r+=4)for(let k=0;k<16;k++){const a=k*Math.PI/8,x=p.x+Math.cos(a)*r,z=p.z+Math.sin(a)*r;if(ok(x,z))return[x,z]}return[p.x,p.z]}
function balloonSound(on){const D=DRONE;if(on&&!D.snd){try{const ac=new(window.AudioContext||window.webkitAudioContext)(),n=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate),d=n.getChannelData(0);let l=0;
      for(let i=0;i<d.length;i++){l=(l+.02*(Math.random()*2-1))/1.02;d[i]=l*3.5}const s=ac.createBufferSource();s.buffer=n;s.loop=true;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=650;
      const gn=ac.createGain();gn.gain.value=0;s.connect(f);f.connect(gn);gn.connect(ac.destination);s.start();D.snd={ac,gn}}catch(e){D.snd={}}}
  if(D.snd&&D.snd.gn){if(D.snd.ac.state==='suspended')D.snd.ac.resume();D.snd.gn.gain.value=on?D.burn*.16*(D.basketCam?1.5:1):0}}
function updateDrone(dt){if(CAM.mode!=='drone')return;const D=DRONE,iv=inputVec(),boost=KEYS.has('ShiftLeft')||KEYS.has('ShiftRight')||P.run,fx=Math.sin(CAM.yaw),fz=Math.cos(CAM.yaw),t=performance.now()*.001;
  let fire=(KEYS.has('Space')||KEYS.has('KeyE')||TB.up)?1:0;const vent=(KEYS.has('KeyQ')||KEYS.has('KeyC')||KEYS.has('ControlLeft')||TB.down)?1:0;
  if(D.inflate<1){D.inflate=Math.min(1,D.inflate+dt/3.4);fire=1}else if(D.launchT>0){D.launchT-=dt;fire=1}
  if(D.bat<=0){if(fire&&!D.empty){D.empty=true;toast('Propane is out! Vent (Q) down and land to refuel.')}fire=0}
  D.burn=lerp(D.burn,fire?(boost?1.45:1):0,Math.min(1,dt*(fire?10:5)));
  const gy=MAP.height(D.pos.x,D.pos.z),agl=D.pos.y-gy,landed=agl<.25&&!fire&&D.vel.y<=.05;
  // vertical: the burner heats the air (climb), the vent spills it (sink); left alone it floats level
  const vyT=D.inflate<1?0:fire?(boost?8:4.2):vent?(boost?-7.5:-3.4):0;
  // horizontal: you steer the drift, with a gentle breeze once off the ground
  const maxS=boost?22:7.5,bz=agl>6?1:0;let wx=(fx*iv.f-fz*iv.s)*maxS+Math.sin(t*.13)*.7*bz,wz=(fz*iv.f+fx*iv.s)*maxS+Math.cos(t*.11)*.5*bz;if(D.inflate<1||landed){wx=0;wz=0}
  D.vel.x=lerp(D.vel.x,wx,Math.min(1,dt*.75));D.vel.z=lerp(D.vel.z,wz,Math.min(1,dt*.75));D.vel.y=lerp(D.vel.y,vyT,Math.min(1,dt*(vyT>D.vel.y?.95:1.35)));
  D.pos.addScaledVector(D.vel,dt);
  {const g2=MAP.height(D.pos.x,D.pos.z);if(D.pos.y<g2){D.pos.y=g2;if(D.vel.y<0)D.vel.y=0;D.vel.x*=.9;D.vel.z*=.9}if(D.pos.y>g2+900)D.pos.y=g2+900}
  // never through a building: the basket and the envelope push up and back out
  if(D.inflate>=1){const c=Math.cos(D.yaw),s=Math.sin(D.yaw);let hit=false;for(const[dx,dy,dz]of[[0,.6,0],[0,D.EY+2,0],[0,D.EY+9,0],[0,D.EY+16,0],[6.8,D.EY+9,0],[-6.8,D.EY+9,0],[0,D.EY+9,6.8],[0,D.EY+9,-6.8],[4,D.EY+3,0],[-4,D.EY+3,0],[0,D.EY+3,4],[0,D.EY+3,-4]])
      if(insideSolid(D.pos.x+dx*c+dz*s,D.pos.y+dy,D.pos.z-dx*s+dz*c)){hit=true;break}
    if(hit){D.pos.y+=dt*10;D.vel.y=Math.max(D.vel.y,2.5);D.vel.x*=.92;D.vel.z*=.92}}
  {const r=Math.hypot(D.pos.x,D.pos.z);if(r>2600){D.pos.x*=2600/r;D.pos.z*=2600/r}}
  // fuel: burning uses propane, standing on the ground refuels
  D.bat=Math.max(0,D.bat-D.burn*dt*.55);if(landed&&D.inflate>=1){D.bat=Math.min(100,D.bat+dt*12);if(D.bat>20)D.empty=false}
  // the look: slow spin, gentle pendulum sway, the inflation, flame, sparks, light, night glow, roar
  D.yaw+=dt*.035;const sw=agl>.5?1:0;
  D.obj.position.copy(D.pos).add(new V3(0,sw*Math.sin(t*.9)*.12,0));
  D.obj.rotation.set(sw*(clamp(D.vel.z*.008,-.1,.1)+Math.sin(t*.7)*.018),D.yaw,sw*(clamp(-D.vel.x*.008,-.1,.1)+Math.cos(t*.63)*.018));
  {const e=1-Math.pow(1-D.inflate,3);for(const o of D.inflatable){o.scale.set(.22+.78*e,.08+.92*e,.22+.78*e)}}
  const fl=D.burn>.03;D.flame.visible=D.core.visible=fl;if(fl){const k=D.burn*(.78+.38*Math.random());D.flame.scale.set(.9+.2*Math.random(),k,.9+.2*Math.random());D.core.scale.set(1,k*(.9+.2*Math.random()),1)}
  D.light.intensity=D.burn*(ENV.lightsOn?14:4);D.env.emissiveIntensity=D.burn*(ENV.lightsOn?.75:.12);for(const a of D.av)a.root.visible=!D.basketCam;
  {const S=D.sp;for(let i=0;i<S.n;i++){S.life[i]-=dt;if(S.life[i]<=0){if(fl&&Math.random()<.6){S.life[i]=.35+Math.random()*.45;S.pos[3*i]=(Math.random()-.5)*.3;S.pos[3*i+1]=S.FY+.6;S.pos[3*i+2]=(Math.random()-.5)*.3;
        S.v[3*i]=(Math.random()-.5)*1.6;S.v[3*i+1]=7+Math.random()*5;S.v[3*i+2]=(Math.random()-.5)*1.6}else{S.pos[3*i+1]=-999;continue}}
      for(let k=0;k<3;k++)S.pos[3*i+k]+=S.v[3*i+k]*dt}S.pts.geometry.attributes.position.needsUpdate=true}
  {const a=D.av[1];if(a){a.armR.rotation.z=-2.7+Math.sin(t*7)*.35;a.armR.rotation.x=0}}
  balloonSound(true)}

/* ---------- camera rig ---------- */
const CAM={mode:'third',yaw:0,pitch:.28,dist:5.5,pos:new V3(),drag:false,idle:0,tour:null};
const KEYS=new Set(),JOY={x:0,y:0,on:false},TB={up:false,down:false};
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT'&&e.target.type!=='range')return;const c=e.code;
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(c)&&e.target.tagName!=='INPUT'){e.preventDefault()}
  if(e.target.tagName==='INPUT'&&c.startsWith('Arrow'))return;KEYS.add(c);
  if(!e.repeat){if(c==='Digit1')setView('third');if(c==='Digit2'||c==='Digit3')setView('drone');if(c==='KeyB'&&CAM.mode==='drone'){DRONE.basketCam=!DRONE.basketCam;toast(DRONE.basketCam?'In the basket with the students. Drag to look around, B to step back out.':'Watching the balloon from outside.')}if(c==='KeyV')setView(CAM.mode==='drone'?'third':'drone');
    if(c==='KeyM')openGoMap(gomap.hidden);if(c==='KeyP')snapshot();if(c==='KeyH')toggleHelp();if(c==='Space'&&CAM.mode!=='drone'&&P.ground){P.vy=5.2;P.ground=false}if(c==='Escape'){toggleHelp(false);closeViewer()}}});
addEventListener('keyup',e=>KEYS.delete(e.code));addEventListener('blur',()=>KEYS.clear());
const cv=renderer.domElement;let lastP=null;
cv.addEventListener('pointerdown',e=>{CAM.drag=true;lastP={x:e.clientX,y:e.clientY,id:e.pointerId};cv.setPointerCapture(e.pointerId);if(CAM.tour)endTour()});
cv.addEventListener('pointermove',e=>{if(!CAM.drag||!lastP||e.pointerId!==lastP.id)return;const dx=e.clientX-lastP.x,dy=e.clientY-lastP.y;lastP.x=e.clientX;lastP.y=e.clientY;const k=IS_TOUCH?.007:.005;
  CAM.yaw-=dx*k;CAM.pitch=clamp(CAM.pitch+dy*k*(CAM.mode==='first'?-.8:1)*(CAM.mode==='first'?-1:1),CAM.mode==='third'?-.2:-1.2,CAM.mode==='drone'?1.45:1.25);CAM.idle=0});
const endDrag=e=>{if(lastP&&e.pointerId===lastP.id){CAM.drag=false;lastP=null}};cv.addEventListener('pointerup',endDrag);cv.addEventListener('pointercancel',endDrag);
cv.addEventListener('wheel',e=>{e.preventDefault();CAM.dist=clamp(CAM.dist*Math.exp(e.deltaY*.0012),CAM.mode==='drone'?14:1.8,CAM.mode==='drone'?160:16)},{passive:false});
/* touch joystick and buttons */
(function(){const st=document.getElementById('stick'),kn=document.getElementById('knob');let id=null;const R=52;
  const mv=e=>{const r=st.getBoundingClientRect();let x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;const d=Math.hypot(x,y);if(d>R){x*=R/d;y*=R/d}kn.style.transform=`translate(${x}px,${y}px)`;JOY.x=x/R;JOY.y=y/R};
  st.addEventListener('pointerdown',e=>{id=e.pointerId;st.setPointerCapture(id);JOY.on=true;mv(e);e.stopPropagation()});st.addEventListener('pointermove',e=>{if(e.pointerId===id)mv(e)});
  const up=e=>{if(e.pointerId!==id)return;id=null;JOY.on=false;JOY.x=JOY.y=0;kn.style.transform=''};st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
  const run=document.getElementById('t-run');run.addEventListener('click',()=>{P.run=!P.run;run.setAttribute('aria-pressed',String(P.run))});
  document.getElementById('t-jump').addEventListener('pointerdown',()=>{if(CAM.mode==='drone')TB.up=true;else if(P.ground){P.vy=5.2;P.ground=false}});
  document.getElementById('t-jump').addEventListener('pointerup',()=>TB.up=false);
  for(const[idn,k]of[['t-up','up'],['t-down','down']]){const b=document.getElementById(idn);b.addEventListener('pointerdown',()=>TB[k]=true);b.addEventListener('pointerup',()=>TB[k]=false);b.addEventListener('pointerleave',()=>TB[k]=false)}})();
function inputVec(){let f=0,s=0;if(KEYS.has('KeyW')||KEYS.has('ArrowUp'))f+=1;if(KEYS.has('KeyS')||KEYS.has('ArrowDown'))f-=1;if(KEYS.has('KeyD')||KEYS.has('ArrowRight'))s+=1;if(KEYS.has('KeyA')||KEYS.has('ArrowLeft'))s-=1;
  if(JOY.on){f-=JOY.y;s+=JOY.x}const l=Math.hypot(f,s);if(l>1){f/=l;s/=l}return{f,s,l:Math.min(1,l)}}

function setFast(on){P.fast=on;const b=document.getElementById('fastbtn');if(b){b.setAttribute('aria-pressed',String(on));b.textContent=on?'⚡ Fast: on':'⚡ Fast: off'}
  const t=document.getElementById('t-run');if(t)t.textContent=on&&P.run?'FAST':'RUN';toast(on?'Fast mode on: walk 4.2 m/s, run (Shift) 26 m/s.':'Fast mode off: walk 2.3 m/s, run (Shift) 12.4 m/s.')}
function setView(m){if(CAM.tour)endTour();if(CAM.fixed){CAM.fixed=null;if(CAM.fov0)camera.fov=CAM.fov0;camera.updateProjectionMatrix()}const prev=CAM.mode;CAM.mode=m;document.body.classList.toggle('drone',m==='drone');
  for(const[id,v]of[['v-third','third'],['v-drone','drone']]){const b=document.getElementById(id);if(b)b.setAttribute('aria-pressed',String(v===m||(id==='v-third'&&m==='first')))}
  if(m==='drone'&&prev!=='drone'){const D=DRONE,c=balloonClearSpot(P.pos);D.pos.set(c[0],MAP.height(c[0],c[1]),c[1]);D.vel.set(0,0,0);D.obj.visible=true;D.inflate=0;D.launchT=3.2;D.burn=0;D.basketCam=false;D.bat=100;D.empty=false;D.yaw=P.yaw;
    CAM.pitch=.1;CAM.dist=36;CAM.yaw=P.yaw;toast('The DPS hot air balloon is inflating! Space = burner (climb), Q = vent (down), WASD = drift, Shift = big burn, B = view from the basket.')}
  if(m!=='drone'){DRONE.obj.visible=false;DRONE.basketCam=false;balloonSound(false);if(prev==='drone'){CAM.dist=5.5;CAM.pitch=.28}}
  if(m==='first'){CAM.pitch=0;CAM.yaw=P.yaw}P.av&&(P.av.root.visible=m!=='first'&&m!=='drone')}

function updatePlayer(dt){const iv=inputVec();const running=KEYS.has('ShiftLeft')||KEYS.has('ShiftRight')||P.run;
  if(CAM.mode==='drone'||CAM.tour){P.speed=lerp(P.speed,0,dt*8);animAvatar(P.av,P.speed,dt,false);return}
  const fy=CAM.yaw;const fx=Math.sin(fy),fz=Math.cos(fy),rx=-fz,rz=fx;let mx=fx*iv.f+rx*iv.s,mz=fz*iv.f+rz*iv.s;const ml=Math.hypot(mx,mz);
  const target=ml>.01?(running?(P.fast?26:12.4):(P.fast?4.2:2.3))*iv.l:0;P.speed=lerp(P.speed,target,dt*(target>P.speed?6:9));
  if(ml>.01){mx/=ml;mz/=ml;const want=CAM.mode==='first'?CAM.yaw:Math.atan2(mx,mz);let d=want-P.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));P.yaw+=d*Math.min(1,dt*10);P.dir=[mx,mz]}
  const dir=P.dir||[0,0];{const dist=P.speed*dt,n=Math.max(1,Math.ceil(dist/.25));for(let i=0;i<n;i++){P.pos.x+=dir[0]*dist/n;P.pos.z+=dir[1]*dist/n;collide(P.pos,.38)}}
  P.vy-=15*dt;P.pos.y+=P.vy*dt;const gy=MAP.height(P.pos.x,P.pos.z)+floorLift(P.pos.x,P.pos.z);if(P.pos.y<=gy){P.pos.y=gy;P.vy=0;P.ground=true}
  collide(P.pos,.38);const r=Math.hypot(P.pos.x,P.pos.z);if(r>1400){P.pos.x*=1400/r;P.pos.z*=1400/r}
  P.av.root.position.copy(P.pos);P.av.root.rotation.y=P.yaw;animAvatar(P.av,P.speed,dt,!P.ground);
  if(ml>.01&&!CAM.drag&&CAM.mode==='third'){CAM.idle+=dt;if(CAM.idle>.6&&iv.f>-.2){let d=P.yaw-CAM.yaw;d=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(d)<2.4)CAM.yaw+=d*dt*1.2}}else if(ml<.01)CAM.idle=0}



const tmpL=new V3();
function updateCamera(dt){if(CAM.tour){CAM.tour(dt);return}
  if(CAM.fixed){if(KEYS.size||JOY.on){CAM.fixed=null;camera.fov=CAM.fov0||camera.fov;camera.updateProjectionMatrix()}else{if(CAM.fov0===undefined)CAM.fov0=camera.fov;camera.fov=CAM.fixed.hfov?Math.max(CAM.fixed.vmin||0,2*Math.atan(Math.tan(CAM.fixed.hfov*Math.PI/360)/camera.aspect)*180/Math.PI):CAM.fixed.fov;camera.updateProjectionMatrix();camera.position.set(...CAM.fixed.p);camera.lookAt(...CAM.fixed.t);return}}
  const L=tmpL.set(Math.sin(CAM.yaw)*Math.cos(CAM.pitch),-Math.sin(CAM.pitch),Math.cos(CAM.yaw)*Math.cos(CAM.pitch));
  if(CAM.mode==='first'){const h=P.pos.clone().add(new V3(0,1.62+Math.abs(Math.cos(P.av.ph))*.03*clamp(P.speed/2,0,1),0));camera.position.copy(h);camera.lookAt(h.clone().addScaledVector(new V3(L.x,-L.y*-1,L.z).set(Math.sin(CAM.yaw)*Math.cos(CAM.pitch),Math.sin(CAM.pitch),Math.cos(CAM.yaw)*Math.cos(CAM.pitch)),10));return}
  if(CAM.mode==='drone'&&DRONE.basketCam){const D=DRONE,c=Math.cos(D.yaw),s2=Math.sin(D.yaw),q=new V3(D.obj.position.x+.36*c+.38*s2,D.obj.position.y+1.62,D.obj.position.z-.36*s2+.38*c);camera.position.copy(q);camera.lookAt(q.clone().add(L));return}
  let target,dist=CAM.dist;if(CAM.mode==='drone'){target=DRONE.pos.clone().add(new V3(0,6.5,0))}else target=P.pos.clone().add(new V3(0,1.55,0));
  let d=dist;if(CAM.mode==='third'){for(let s=.4;s<=dist;s+=.3){const q=target.clone().addScaledVector(L,-s);if(insideSolid(q.x,q.y,q.z)){d=Math.max(.8,s-.4);break}}}
  const want=target.clone().addScaledVector(L,-d);const gy=MAP.height(want.x,want.z)+.4;if(want.y<gy)want.y=gy;
  camera.position.lerp(want,Math.min(1,dt*(CAM.mode==='drone'?6:12)));camera.lookAt(target)}
</script>
