<script>
/* ================= W5 · NPCs, seasons, HUD, travel, snapshots, loop ================= */
const NPCS=[];
function spawnNPCs(){for(const n of NPCS)scene.remove(n.av.root);NPCS.length=0;const R=rng(MAP.id.length*91+7),n=LOW?8:16,winter=ENV.season==='winter';
  const skins=['#e0b394','#d9a988','#c99876','#e8c0a0'];
  for(let i=0;i<n;i++){const rect=MAP.walk[i%MAP.walk.length];let o;
    o={skin:skins[i%4],hair:i%3?'#1d1714':'#3a2a20',track:{col:HOUSE_COL[['maple','green','yellow'][i%3]]}};   /* other students: Maple / Green / Yellow house tracksuits (user) */
    const av=makeAvatar(o);const s=MAP.id==='dps'?.82+R()*.18:.96+R()*.08;av.root.scale.setScalar(s);scene.add(av.root);
    const pt=()=>new V3(rect.x+(R()-.5)*rect.w,0,rect.z+(R()-.5)*rect.d);NPCS.push({av,pos:pt(),tgt:pt(),wait:R()*3,sp:1.1+R()*.5,pt})}}
function updateNPCs(dt){for(const n of NPCS){let sp=0;if(n.wait>0)n.wait-=dt;else{const dx=n.tgt.x-n.pos.x,dz=n.tgt.z-n.pos.z,d=Math.hypot(dx,dz);
    if(d<.4){n.tgt=n.pt();n.wait=Math.random()*5}else{sp=n.sp;n.pos.x+=dx/d*sp*dt;n.pos.z+=dz/d*sp*dt;const want=Math.atan2(dx,dz);let a=want-n.av.root.rotation.y;a=Math.atan2(Math.sin(a),Math.cos(a));n.av.root.rotation.y+=a*Math.min(1,dt*6)}}
  n.pos.y=MAP.height(n.pos.x,n.pos.z)+floorLift(n.pos.x,n.pos.z);n.av.root.position.copy(n.pos);animAvatar(n.av,sp,dt,false)}}

/* weather particles: snow in winter, chinar leaves in autumn, blossom in spring */
const PN=LOW?2500:6000;const pgeo=new T3.BufferGeometry();const parr=new Float32Array(PN*3),pseed=new Float32Array(PN);for(let i=0;i<PN;i++){parr[i*3]=(Math.random()-.5)*120;parr[i*3+1]=Math.random()*60;parr[i*3+2]=(Math.random()-.5)*120;pseed[i]=Math.random()}
pgeo.setAttribute('position',new T3.BufferAttribute(parr,3));
const dotTex=canvasTex(32,32,(g)=>{const gr=g.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,32,32)});
const pmat=new T3.PointsMaterial({size:.16,map:dotTex,transparent:true,depthWrite:false,color:'#ffffff'});const parts=new T3.Points(pgeo,pmat);parts.frustumCulled=false;scene.add(parts);
let pmode='leaf';
function setParticles(s){pmode={winter:'snow',autumn:'leaf',spring:'petal',summer:'none'}[s];parts.visible=pmode!=='none';
  if(pmode==='snow'){pmat.map=dotTex;pmat.size=.12;pmat.color.set('#ffffff');pgeo.setDrawRange(0,PN)}
  else{pmat.map=TEX.chinarLeaf;pmat.size=pmode==='leaf'?.22:.15;pmat.color.set(pmode==='leaf'?'#e8662c':'#ffd3e0');pgeo.setDrawRange(0,pmode==='leaf'?(LOW?150:320):(LOW?120:260))}pmat.alphaTest=pmode==='snow'?0:.35;pmat.needsUpdate=true}
function updateParticles(dt,t){if(!parts.visible)return;const c=camera.position,a=pgeo.attributes.position.array,fall=pmode==='snow'?1.4:.9,n=pgeo.drawRange.count===Infinity?PN:Math.min(PN,pgeo.drawRange.count);
  for(let i=0;i<n;i++){const k=i*3;a[k+1]-=dt*fall*(.6+pseed[i]);a[k]+=Math.sin(t*.7+pseed[i]*20)*dt*(pmode==='snow'?.4:1.2);a[k+2]+=Math.cos(t*.5+pseed[i]*14)*dt*.5;
    if(a[k+1]<-5)a[k+1]+=60;}
  parts.position.set(Math.floor(c.x/120)*120,c.y-20,Math.floor(c.z/120)*120);
  for(let i=0;i<n;i++){const k=i*3;let x=a[k]+parts.position.x,z=a[k+2]+parts.position.z;if(x-c.x>60)a[k]-=120;if(x-c.x<-60)a[k]+=120;if(z-c.z>60)a[k+2]-=120;if(z-c.z<-60)a[k+2]+=120}
  pgeo.attributes.position.needsUpdate=true}

function applySeason(s){ENV.season=s;for(const f of SEASONAL)f(s);for(const m of ROOFMATS)m.color.set(s==='winter'?'#f4f6f8':m.userData.tin);setParticles(s);
  document.querySelectorAll('[data-season]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.season===s)));
  if(P.av){const pos=P.pos.clone(),yaw=P.yaw,vis=P.av.root.visible;scene.remove(P.av.root);P.av=makeAvatar(OUTFIT[MAP.id](s==='winter'));P.av.root.visible=vis;scene.add(P.av.root);P.pos.copy(pos);P.yaw=yaw;spawnNPCs()}}
document.querySelectorAll('[data-season]').forEach(b=>b.addEventListener('click',()=>{ENV.seasonPicked=true;applySeason(b.dataset.season);toast({spring:'Spring: almond blossom, fresh chinar leaves.',summer:'Summer: deep green chinars, long evenings.',autumn:'Autumn: the chinars turn red and gold.',winter:'Winter: snow on the tin roofs. Pherans out.'}[b.dataset.season])}));

/* time of day control */
const tod=document.getElementById('tod')||document.createElement('input'),todv=document.getElementById('tod-v')||document.createElement('span');   /* fallbacks keep the script safe if the slider is ever left out of the dock */let bakeT=0;
const fmt=h=>{const H=Math.floor(h),M=Math.round((h-H)*60);return`${String(H+(M===60?1:0)).padStart(2,'0')}:${String(M%60).padStart(2,'0')}`};
tod.addEventListener('input',()=>{setTime(+tod.value,false);todv.textContent=fmt(+tod.value);clearTimeout(bakeT);bakeT=setTimeout(bakeEnv,180)});

/* ---------- build / travel ---------- */
function buildMap(id){MAP=MAPS[id];newWorld();MAP.build();WORLD.traverse(o=>{if(!o.material)return;for(const m of[].concat(o.material)){if(m.isMeshStandardMaterial&&m.roughness>.55)m.envMapIntensity=m.metalness>.3?.6:.38}});applySeason(MAP.season&&!ENV.seasonPicked?MAP.season:ENV.season);setTime(ENV.hour);
  document.getElementById('place-name').textContent=MAP.name;document.getElementById('place-eyebrow').textContent=MAP.eyebrow;document.getElementById('place-sub').textContent=MAP.sub;
  spawnPlayer();spawnNPCs();labelsReset();lastPoi=null;poiEl.hidden=true}
const fade=document.getElementById('fade');
function travel(id,cb){if(MAP&&MAP.id===id){cb&&cb();return}document.getElementById('fade-t').textContent=`Travelling to ${MAPS[id].name}`;fade.style.opacity=1;fade.style.pointerEvents='auto';
  setTimeout(()=>{const keep=CAM.mode;buildMap(id);setView(keep==='drone'?'drone':keep);cb&&cb();requestAnimationFrame(()=>{fade.style.opacity=0;fade.style.pointerEvents='none'})},650)}
for(const[id,v]of[['v-third','third'],['v-drone','drone']])document.getElementById(id).addEventListener('click',()=>setView(v));

/* ---------- cinematic fly-over ---------- */
function startTour(){let t=0;const R=MAP.id==='dps'?260:300,C=MAP.center||[0,0];CAM.tour=dt=>{t+=dt;const a=t*.07+.6,h=110+Math.sin(t*.2)*35;camera.position.lerp(new V3(C[0]+Math.cos(a)*R,h,C[1]+Math.sin(a)*R),Math.min(1,dt*1.5));camera.lookAt(C[0],8,C[1])};document.body.classList.add('touring')}
function endTour(){if(!CAM.tour||!document.getElementById('intro').hidden)return;CAM.tour=null;document.body.classList.remove('touring')}
document.getElementById('tour').addEventListener('click',()=>{startTour();toast('Fly-over. Move or drag to take back control.')});

/* ---------- labels, POI card, minimap ---------- */
const labelsEl=document.getElementById('labels');let LBL=[];
function labelsReset(){labelsEl.innerHTML='';LBL=POIS.map(p=>{const d=document.createElement('div');d.className='lbl'+(p.mem?' mem':'');d.innerHTML=p.mem?`${p.year}<small>${p.memTitle}</small>`:p.name;d.style.display='none';labelsEl.appendChild(d);return d})}
const vproj=new V3();let lastPoi=null;
function updateLabels(){const ref=CAM.mode==='drone'?DRONE.pos:P.pos,maxD=CAM.mode==='drone'?520:110,W=innerWidth,H=innerHeight;
  POIS.forEach((p,i)=>{const el=LBL[i];const d=Math.hypot(p.x-ref.x,p.z-ref.z);if(d>maxD||(d<p.r*.6&&CAM.mode!=='drone')){el.style.display='none';return}
    vproj.set(p.x,MAP.height(p.x,p.z)+(p.mem?4:p.y),p.z);if(vproj.clone().applyMatrix4(camera.matrixWorldInverse).z>-1){el.style.display='none';return}vproj.project(camera);if(Math.abs(vproj.x)>1.1||Math.abs(vproj.y)>1.1){el.style.display='none';return}
    el.style.display='block';el.style.transform=`translate(${(vproj.x*.5+.5)*W}px,${(-vproj.y*.5+.5)*H}px) translate(-50%,-100%)`;el.style.opacity=String(clamp(1.3-d/maxD,.35,1))})}
const poiEl=document.getElementById('poi');
function updatePoi(){const ref=CAM.mode==='drone'?DRONE.pos:P.pos;let best=null,bd=1e9;for(const p of POIS){const d=Math.hypot(p.x-ref.x,p.z-ref.z);const lim=p.r*(CAM.mode==='drone'?1.6:1);if(d<lim&&d<bd){bd=d;best=p}}
  if(best===lastPoi)return;lastPoi=best;poiEl.hidden=true;return;   /* the 'You are at …' card at the bottom centre is switched off (user) */
  if(!best){poiEl.hidden=true;return}poiEl.hidden=false;poiEl.classList.toggle('memory',!!best.mem);
  document.getElementById('poi-e').textContent=best.mem?`Memory · ${best.year} · ${best.memTitle}`:'You are at';document.getElementById('poi-t').textContent=best.name;document.getElementById('poi-p').textContent=best.text}
const mm=document.getElementById('minimap'),mg=mm.getContext('2d');
function drawMinimap(){const W=mm.width,H=mm.height,ref=CAM.mode==='drone'?DRONE.pos:P.pos,sc=CAM.mode==='drone'?.75:1.25;mg.setTransform(1,0,0,1,0,0);mg.fillStyle='#24382c';mg.fillRect(0,0,W,H);
  mg.save();mg.translate(W/2,H/2);mg.scale(sc,sc);mg.translate(-ref.x,-ref.z);
  const col={water:'#3d6f8a',road:'#5b5f63',path:'#b9b0a0',field:'#5f8f45',track:'#a87b56',court:'#b5523a',bld:'#e8e1d2'};
  for(const f of FEAT){if(f.t==='line'){mg.strokeStyle=f.c;mg.lineWidth=Math.max(f.w,1.5/sc);mg.lineJoin='round';mg.beginPath();f.pts.forEach((q,i)=>i?mg.lineTo(q[0],q[1]):mg.moveTo(q[0],q[1]));mg.stroke();continue}
    if(f.t==='poly'){mg.fillStyle=f.c;mg.beginPath();f.pts.forEach((q,i)=>i?mg.lineTo(q[0],q[1]):mg.moveTo(q[0],q[1]));mg.closePath();mg.fill();if(f.k==='bld'){mg.strokeStyle='rgba(0,0,0,.5)';mg.lineWidth=1/sc;mg.stroke()}continue}
    mg.save();mg.translate(f.x,f.z);mg.rotate(-(f.ry||0));mg.fillStyle=f.t==='bld'?f.c:col[f.t]||'#888';if(f.t==='bld'){mg.fillRect(-f.w/2,-f.d/2,f.w,f.d);mg.strokeStyle='rgba(0,0,0,.5)';mg.lineWidth=1/sc;mg.strokeRect(-f.w/2,-f.d/2,f.w,f.d)}else mg.fillRect(-f.w/2,-f.d/2,f.w,f.d);mg.restore()}
  for(const p of POIS){mg.fillStyle=p.mem?'#eab354':'#ffffff';mg.beginPath();mg.arc(p.x,p.z,(p.mem?4:2.6)/sc,0,7);mg.fill()}
  for(const n of NPCS){mg.fillStyle='rgba(255,255,255,.55)';mg.fillRect(n.pos.x-1/sc,n.pos.z-1/sc,2/sc,2/sc)}
  mg.restore();
  // player arrow: map is north-up, world -z = north
  mg.save();mg.translate(W/2+(P.pos.x-ref.x)*sc,H/2+(P.pos.z-ref.z)*sc);mg.rotate(-P.yaw+Math.PI);mg.fillStyle='#eab354';mg.strokeStyle='#1b1307';mg.lineWidth=2;mg.beginPath();mg.moveTo(0,-11);mg.lineTo(7,8);mg.lineTo(0,4);mg.lineTo(-7,8);mg.closePath();mg.fill();mg.stroke();mg.restore();
  if(CAM.mode==='drone'){mg.save();mg.translate(W/2,H/2);mg.rotate(-CAM.yaw+Math.PI);mg.strokeStyle='#9fd0ff';mg.lineWidth=2;mg.beginPath();mg.moveTo(0,-10);mg.lineTo(6,6);mg.moveTo(0,-10);mg.lineTo(-6,6);mg.stroke();mg.restore()}
  mg.fillStyle='rgba(255,255,255,.8)';mg.font='600 16px Figtree, sans-serif';mg.fillText('N',W/2-5,18)}
function updateHUD(){const ref=CAM.mode==='drone'?DRONE.pos:P.pos;document.getElementById('m-coord').textContent=`${ref.x.toFixed(0)}, ${(-ref.z).toFixed(0)} m`;
  document.getElementById('m-zone').textContent=lastPoi?lastPoi.name:(Math.abs(ref.x)<210&&Math.abs(ref.z)<200?'On campus':'Outside campus');
  if(CAM.mode==='drone'){const gy=MAP.height(DRONE.pos.x,DRONE.pos.z);document.getElementById('d-alt').textContent=`ALT ${(DRONE.pos.y-gy).toFixed(0)} m`;document.getElementById('d-spd').textContent=`SPD ${(DRONE.vel.length()*3.6).toFixed(0)} km/h`;
    document.getElementById('d-hdg').textContent=`HDG ${String(Math.round(((Math.PI-CAM.yaw)*180/Math.PI%360+360)%360)).padStart(3,'0')}°`;document.getElementById('d-bat').textContent=`PROPANE ${DRONE.bat.toFixed(0)}%`;document.getElementById('d-burn').textContent=DRONE.burn>.05?'🔥 BURNER':(KEYS.has('KeyQ')||KEYS.has('KeyC')||TB.down?'VENT':'FLOAT')}}

/* ---------- snapshots ---------- */
const gal=document.getElementById('gallery'),viewer=document.getElementById('viewer');
function snapshot(){document.body.classList.add('photo');renderer.render(scene,camera);let url;try{url=renderer.domElement.toDataURL('image/jpeg',.92)}catch(e){toast('Snapshot failed in this browser.');document.body.classList.remove('photo');return}
  document.body.classList.remove('photo');const fl=document.getElementById('flash');fl.style.transition='none';fl.style.opacity=.85;requestAnimationFrame(()=>{fl.style.transition='opacity .5s';fl.style.opacity=0});
  const img=new Image();img.src=url;img.alt=`Snapshot of ${MAP.name}${lastPoi?', '+lastPoi.name:''}`;img.addEventListener('click',()=>{document.getElementById('viewer-img').src=url;viewer.hidden=false});
  gal.prepend(img);gal.hidden=false;while(gal.children.length>12)gal.lastChild.remove();toast('Snapshot added to the strip. Open it, then right-click or long-press to save.')}
function closeViewer(){viewer.hidden=true}viewer.addEventListener('click',closeViewer);
/* (the Snapshot and Fast buttons left the dock: P still takes a snapshot, and fast movement is always on) */
const helpEl=document.getElementById('help');function toggleHelp(v){helpEl.hidden=v===undefined?!helpEl.hidden:!v}
document.getElementById('helpbtn').addEventListener('click',()=>toggleHelp(true));document.getElementById('helpclose').addEventListener('click',()=>toggleHelp(false));
const toastEl=document.getElementById('toast');let toastT=0;function toast(m){toastEl.textContent=m;toastEl.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>toastEl.hidden=true,3800)}

/* ---------- main loop ---------- */
let last=performance.now(),TT=0,frameN=0;const focus=new V3();
function frame(now){const dt=Math.min(.1,(now-last)/1000);last=now;TT+=dt;frameN++;skyU.time.value=TT;
  if(MAP){if(CAM.tour&&document.getElementById('intro').hidden&&inputVec().l>0)endTour();
    updatePlayer(dt);updateDrone(dt);updateNPCs(dt);for(const f of ANIM)f(dt,TT);updateCamera(dt);
    focus.copy(CAM.mode==='drone'&&!CAM.tour?DRONE.pos:(CAM.tour?new V3(0,0,0):P.pos));focus.set(Math.round(focus.x/4)*4,MAP.height(focus.x,focus.z),Math.round(focus.z/4)*4);
    const sd=skyU.sunDir.value;sun.target.position.copy(focus);sun.position.copy(focus).addScaledVector(sd,420);
    const span=CAM.tour||CAM.mode==='drone'?220:95;if(SC.right!==span){SC.left=-span;SC.right=span;SC.top=span;SC.bottom=-span;SC.updateProjectionMatrix()}
    waterMat.normalMap.offset.x+=dt*.012;waterMat.normalMap.offset.y+=dt*.007;glowMat.opacity=ENV.lightsOn?.9*ENV.night+.2:0;
    updateParticles(dt,TT);if(frameN%2===0){updateLabels();updatePoi();updateHUD()}if(frameN%4===0)drawMinimap()}
  sky.position.copy(camera.position);renderer.render(scene,camera);requestAnimationFrame(frame)}

/* ---------- boot ---------- */
async function boot(){try{await Promise.race([Promise.all([document.fonts.load('80px "Young Serif"'),document.fonts.load('500 40px Figtree'),...[...document.querySelectorAll('#loader img')].map(i=>i.decode().catch(()=>0))]),new Promise(r=>setTimeout(r,2000))]);await new Promise(r=>requestAnimationFrame(()=>setTimeout(r,60)))}catch(e){}   /* the loading scene's images are decoded and on screen before the build blocks */
  bakeEnv();buildMap('dps');todv.textContent=fmt(ENV.hour);if(location.hash.startsWith('#shot'))startTour();else{intro.hidden=true;setView('third');window.onLoaderGone=()=>begin('dps')}requestAnimationFrame(frame);requestAnimationFrame(()=>requestAnimationFrame(()=>window.loaderDone?loaderDone():window.onLoaderGone&&onLoaderGone()));   /* user: no campus picker, straight in as the student at the main gate once the balloon has landed */   /* lift the loading balloon once the first frame is drawn */
  document.getElementById('loading').textContent='Choose DPS Srinagar to begin.';if(location.hash.startsWith('#shot'))shotMode()}
/* ---------- dev: #shot;p=x,y,z;t=x,y,z;hfov=deg[;hour=h] opens DPS straight at a fixed camera with the HUD hidden (for camera-matched renders) ---------- */
function shotMode(){const q={};for(const kv of location.hash.slice(1).split(';')){const[k,v]=kv.split('=');if(v)q[k]=v.split(',').map(Number)}
  document.getElementById('intro').hidden=true;if(CAM.tour)endTour();document.body.classList.remove('touring');setView('third');
  if(q.hour){ENV.hour=q.hour[0];todv.textContent=fmt(ENV.hour)}document.querySelectorAll('.hud,#poi,#toast,.toast').forEach(e=>e.style.visibility='hidden');
  CAM.fixed={name:'shot',p:q.p||[94,1.6,-6],t:q.t||[94,4,30],hfov:(q.hfov||[70])[0]};let n=0;const tick=()=>{if(++n>30){document.title='SHOT-READY';return}requestAnimationFrame(tick)};requestAnimationFrame(tick)}
/* ---------- Go to: pick a spot on the campus map (or a named place) and the student, or the drone, is there at once ---------- */
const gomap=document.getElementById('gomap'),gcv=document.getElementById('gomap-c'),gctx=gcv.getContext('2d');let GV={cx:0,cz:0,sc:1,dpr:1};
function teleportTo(x,z,label){if(CAM.tour)endTour();let px=x,pz=z;
  // never drop into a wall or building: search outwards for the nearest free spot
  const free=(a,b)=>!insideSolid(a,MAP.height(a,b)+floorLift(a,b)+.9,b);
  if(!free(px,pz)){search:for(let r=.8;r<45;r+=.8)for(let k=0;k<20;k++){const a=k/20*Math.PI*2,qx=x+Math.cos(a)*r,qz=z+Math.sin(a)*r;if(free(qx,qz)){px=qx;pz=qz;break search}}}
  P.pos.set(px,MAP.height(px,pz)+floorLift(px,pz),pz);P.vy=0;P.speed=0;P.ground=true;
  if(CAM.mode==='drone'){const alt=Math.max(12,DRONE.pos.y-MAP.height(DRONE.pos.x,DRONE.pos.z));DRONE.pos.set(x,MAP.height(x,z)+alt,z);DRONE.vel.set(0,0,0)}
  updateCamera(1);lastPoi=null;toast(label?`You are at ${label}.`:'You are at the spot you picked.')}
function openGoMap(on){gomap.hidden=!on;if(!on)return;const dpr=Math.min(2,devicePixelRatio||1),r=gcv.getBoundingClientRect();gcv.width=Math.max(200,r.width*dpr|0);gcv.height=Math.max(200,r.height*dpr|0);
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const p of POIS){x0=Math.min(x0,p.x);x1=Math.max(x1,p.x);z0=Math.min(z0,p.z);z1=Math.max(z1,p.z)}x0-=40;x1+=40;z0-=40;z1+=40;
  GV={cx:(x0+x1)/2,cz:(z0+z1)/2,sc:Math.min(gcv.width/(x1-x0),gcv.height/(z1-z0)),dpr};drawGoMap();
  const list=document.getElementById('gomap-list');list.innerHTML='';POIS.forEach(p=>{const b=document.createElement('button');b.type='button';b.className='btn';b.textContent=(p.mem?'★ ':'')+p.name;
    b.addEventListener('click',()=>{openGoMap(false);teleportTo(p.x,p.z,p.name)});list.appendChild(b)})}
function drawGoMap(hover){const g=gctx,W=gcv.width,H=gcv.height,sc=GV.sc,d=GV.dpr;g.setTransform(1,0,0,1,0,0);g.fillStyle='#24382c';g.fillRect(0,0,W,H);
  g.save();g.translate(W/2,H/2);g.scale(sc,sc);g.translate(-GV.cx,-GV.cz);
  const col={water:'#3d6f8a',road:'#5b5f63',path:'#b9b0a0',field:'#5f8f45',track:'#a87b56',court:'#b5523a',bld:'#e8e1d2'};
  for(const f of FEAT){if(f.t==='line'){g.strokeStyle=f.c;g.lineWidth=Math.max(f.w,1.2*d/sc);g.lineJoin='round';g.beginPath();f.pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.stroke();continue}
    if(f.t==='poly'){g.fillStyle=f.c;g.beginPath();f.pts.forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();if(f.k==='bld'){g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=d/sc;g.stroke()}continue}
    g.save();g.translate(f.x,f.z);g.rotate(-(f.ry||0));g.fillStyle=f.t==='bld'?f.c:col[f.t]||'#888';g.fillRect(-f.w/2,-f.d/2,f.w,f.d);if(f.t==='bld'){g.strokeStyle='rgba(0,0,0,.5)';g.lineWidth=d/sc;g.strokeRect(-f.w/2,-f.d/2,f.w,f.d)}g.restore()}
  for(const p of POIS){g.fillStyle=p.mem?'#eab354':'#ffffff';g.beginPath();g.arc(p.x,p.z,(p.mem?5:3.5)*d/sc,0,7);g.fill()}
  g.restore();
  g.font=`600 ${11*d}px Figtree, sans-serif`;g.textAlign='center';g.lineJoin='round';
  for(const p of POIS){const sx=W/2+(p.x-GV.cx)*sc,sy=H/2+(p.z-GV.cz)*sc-8*d;g.lineWidth=3*d;g.strokeStyle='rgba(10,16,20,.85)';g.strokeText(p.name,sx,sy);g.fillStyle=p.mem?'#f3c46e':'#ffffff';g.fillText(p.name,sx,sy)}
  const ref=CAM.mode==='drone'?DRONE.pos:P.pos,ax=W/2+(ref.x-GV.cx)*sc,az=H/2+(ref.z-GV.cz)*sc;g.save();g.translate(ax,az);g.rotate(-(CAM.mode==='drone'?CAM.yaw:P.yaw)+Math.PI);g.scale(d*1.2,d*1.2);
  g.fillStyle=CAM.mode==='drone'?'#9fd0ff':'#eab354';g.strokeStyle='#1b1307';g.lineWidth=2;g.beginPath();g.moveTo(0,-11);g.lineTo(7,8);g.lineTo(0,4);g.lineTo(-7,8);g.closePath();g.fill();g.stroke();g.restore();
  g.textAlign='left';g.font=`600 ${12*d}px Figtree, sans-serif`;g.fillStyle='rgba(255,255,255,.85)';g.fillText('N ↑',10*d,20*d);
  if(hover){g.strokeStyle='#eab354';g.lineWidth=2*d;g.beginPath();g.arc(hover[0],hover[1],9*d,0,7);g.moveTo(hover[0]-14*d,hover[1]);g.lineTo(hover[0]+14*d,hover[1]);g.moveTo(hover[0],hover[1]-14*d);g.lineTo(hover[0],hover[1]+14*d);g.stroke()}}
const gmAt=e=>{const r=gcv.getBoundingClientRect(),px=(e.clientX-r.left)*GV.dpr,py=(e.clientY-r.top)*GV.dpr;return[px,py,GV.cx+(px-gcv.width/2)/GV.sc,GV.cz+(py-gcv.height/2)/GV.sc]};
gcv.addEventListener('pointermove',e=>{const[px,py]=gmAt(e);drawGoMap([px,py])});
gcv.addEventListener('click',e=>{const[,,x,z]=gmAt(e);let near=null,nd=12*GV.dpr/GV.sc;for(const p of POIS){const dd=Math.hypot(p.x-x,p.z-z);if(dd<nd){nd=dd;near=p}}openGoMap(false);near?teleportTo(near.x,near.z,near.name):teleportTo(x,z,null)});
document.getElementById('gobtn').addEventListener('click',()=>openGoMap(true));
for(const[id,k]of[['povbtn',0],['povroad',1]])document.getElementById(id)?.addEventListener('click',()=>{const v=MAP.views&&MAP.views[k];if(!v){toast('This viewpoint is on the DPS Srinagar campus.');return}if(CAM.mode==='drone')setView('third');CAM.fixed=v;toast(v.name+' — press any movement key to walk on.')});document.getElementById('gomap-x').addEventListener('click',()=>openGoMap(false));
gomap.addEventListener('click',e=>{if(e.target===gomap)openGoMap(false)});mm.addEventListener('click',()=>openGoMap(true));mm.style.cursor='pointer';
addEventListener('keydown',e=>{if(e.code==='Escape'&&!gomap.hidden)openGoMap(false)});
const intro=document.getElementById('intro');
function begin(id){travel(id,()=>{intro.hidden=true;CAM.tour=null;document.body.classList.remove('touring');setView('third');toast(IS_TOUCH?'Left stick to walk, drag to look. Try the hot air balloon.':'WASD to walk, Shift to run, drag to look. Press 3 for the hot air balloon.')})}
document.getElementById('start-dps').addEventListener('click',()=>begin('dps'));
boot();
</script>
