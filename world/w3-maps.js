<script>
/* ================= W3 · map helpers and the base DPS Srinagar map (artistic reconstruction) ================= */
function ringMountains(x,z,near,far,amp,seed){const r=Math.hypot(x,z);if(r<near*.8)return 0;return sstep(near,far,r)*(amp*.35+amp*ridged(x*.00032,z*.00032,seed,6))}
/* low-rise neighbourhood houses with tin roofs (instanced) */
function houses(rects,n,seed){const R=rng(seed);const roofs=['#3f6d55','#7a2f28','#2f5f8a','#6b6f73','#3f6d55'];const walls=[[.89,.84,.74],[.78,.52,.4],[.92,.9,.86],[.82,.72,.6]];
  const geos=roofs.map((rc,i)=>{const c=new T3.Color(rc);const w=walls[i%walls.length];return merge([{g:new T3.BoxGeometry(9,6.4,8).translate(0,3.2,0),c:w},{g:gableGeo(9,8,2.8,.7).translate(0,6.4,0),c:[c.r,c.g,c.b]},{g:gableEnds(9,8,2.8,.7).translate(0,6.4,0),c:w}])});
  const mat=new T3.MeshStandardMaterial({vertexColors:true,roughness:.8,side:T3.DoubleSide});const per=Math.ceil(n/geos.length);const d=new T3.Object3D();const area=rects.reduce((a,r)=>a+r.w*r.d,0);
  geos.forEach((g,gi)=>{const im=new T3.InstancedMesh(g,mat,per);let k=0;for(const r of rects){const m=Math.round(per*r.w*r.d/area);for(let i=0;i<m&&k<per;i++){const x=r.x+(R()-.5)*r.w,z=r.z+(R()-.5)*r.d;d.position.set(x,MAP.height(x,z)-.1,z);d.rotation.y=Math.round(R()*4)*Math.PI/2+(R()-.5)*.2;const s=.8+R()*.5;d.scale.set(s,s*(R()<.3?1.4:1),s);d.updateMatrix();im.setMatrixAt(k++,d.matrix)}}im.count=k;add(im,true,true)});
  SEASONAL.push(s=>mat.color.set(s==='winter'?'#ffffff':'#ffffff'))}
function poi(x,z,name,text,o={}){POIS.push(Object.assign({x,z,r:o.r||16,name,text,y:o.y||8},o));
  if(o.mem){const y=MAP.height(x,z);const ring=new T3.Mesh(new T3.TorusGeometry(1.6,.07,8,48),new T3.MeshBasicMaterial({color:'#eab354'}));ring.rotation.x=Math.PI/2;ring.position.set(x,y+.15,z);WORLD.add(ring);
    const beam=new T3.Mesh(new T3.CylinderGeometry(.6,1.5,26,24,1,true),new T3.MeshBasicMaterial({color:'#ffcf73',transparent:true,opacity:.16,blending:T3.AdditiveBlending,depthWrite:false,side:T3.DoubleSide}));beam.position.set(x,y+13,z);WORLD.add(beam);
    const orb=new T3.Mesh(new T3.SphereGeometry(.35,16,12),new T3.MeshBasicMaterial({color:'#fff1c9'}));WORLD.add(orb);
    ANIM.push((dt,t)=>{ring.visible=beam.visible=orb.visible=!CAM.fixed;ring.rotation.z=t*.6;ring.scale.setScalar(1+.08*Math.sin(t*2));orb.position.set(x,y+2.2+Math.sin(t*1.6)*.3,z);beam.material.opacity=.1+.06*Math.sin(t*1.3)})}}

const MAPS={};
/* ---------------- DPS Srinagar · Athwajan ---------------- */
MAPS.dps={id:'dps',name:'DPS Srinagar',eyebrow:'Athwajan · Srinagar',sub:'34.05° N · 74.86° E · 1,590 m',spawn:{x:-112,z:2,yaw:Math.PI/2},
 height(x,z){const inC=Math.abs(x)<150&&Math.abs(z)<130;let h=inC?0:(fbm(x*.01,z*.01,3,3)-.5)*3*sstep(150,220,Math.max(Math.abs(x),Math.abs(z)));
  h+=sstep(175,1100,x)*(200+480*ridged(z*.0011,x*.0011,4,5))*(1-sstep(1800,2600,Math.abs(z))*.4);
  const river=Math.abs(x+340);if(river<70)h=lerp(-5,h,sstep(35,70,river));if(Math.abs(x+178)<10)h=0;
  return h+ringMountains(x,z,2200,6500,1250,7)},
 build(){terrain();
  water(-340,0,72,6000,0,-2.2);
  flat(-178,0,14,6000,MAT.asphalt,0,.06,'road');traffic(-178,-1400,-178,1400,LOW?6:10);
  const pop=[];for(let z=-1200;z<=1200;z+=11){pop.push({x:-188,z,s:.9+Math.random()*.25,k:'poplar'});pop.push({x:-168,z:z+5,s:.9+Math.random()*.25,k:'poplar'})}
  houses([{x:-260,z:-500,w:120,d:700},{x:-260,z:520,w:120,d:700},{x:0,z:420,w:300,d:400},{x:0,z:-430,w:300,d:400},{x:-520,z:0,w:300,d:1800}],LOW?160:320,3);
  // campus walls and gate
  wall(-130,-110,-130,110,2.4,[[102,118]]);wall(-130,110,130,110);wall(130,110,130,-110);wall(130,-110,-130,-110);
  gate(-130,0,Math.PI/2,['DELHI PUBLIC SCHOOL','Srinagar · Athwajan']);
  // drives, quad, paths
  flat(-75,0,110,9,MAT.paving,0,.05,'path');flat(-20,-20,9,40,MAT.paving,0,.05,'path');flat(0,-35,64,26,MAT.paving,0,.05,'path');flat(70,-35,9,70,MAT.paving,0,.05,'path');flat(-90,30,9,50,MAT.paving,0,.05,'path');
  // buildings
  building({name:'Administration Block',x:-95,z:-35,w:30,d:14,floors:2,style:'cream',roof:'#3f6d55',sign:'ADMINISTRATION'});
  building({name:'Primary Wing',x:-40,z:-60,w:50,d:16,floors:2,style:'pink',roof:'#7a2f28',sign:'PRIMARY WING'});
  building({name:'Senior Block',x:40,z:-72,w:90,d:18,floors:3,style:'cream',roof:'#3f6d55',sign:'SENIOR BLOCK'});
  building({name:'Science & Computer Labs',x:108,z:-20,w:60,d:16,floors:3,style:'brick',roof:'#2f5f8a',ry:-Math.PI/2,sign:'SCIENCE & COMPUTER LABS'});
  building({name:'Auditorium',x:100,z:72,w:40,d:28,floors:3,style:'white',roof:'#7a2f28',ry:-Math.PI/2,pitch:.22,sign:'AUDITORIUM'});
  building({name:'Nursery & KG',x:-92,z:62,w:34,d:14,floors:1,style:'kids',roof:'#2f5f8a',ry:Math.PI,sign:'NURSERY · KG'});
  building({name:'Canteen',x:-62,z:-24,w:16,d:9,floors:1,style:'cream',roof:'#6b6f73',sign:'CANTEEN'});
  // sports
  const fld=new T3.MeshStandardMaterial({map:surfaceTex(92,56,'football'),roughness:.95,polygonOffset:true,polygonOffsetFactor:-2});
  flat(8,50,112,74,MAT.dirt,0,.03,'track');flat(8,50,92,56,fld,0,.06,'field');SEASONAL.push(x=>{fld.color.set(x==='winter'?'#f2f6f8':'#ffffff');MAT.dirt.color.set(x==='winter'?'#eef2f4':'#ffffff')});goalPosts(8,50,0,92);
  court(55,-22,0);
  // play area at the nursery: swings frame
  for(const k of[0,1]){const sw=add(new T3.Mesh(new T3.BoxGeometry(5,.12,.12),MAT.darkMetal));sw.position.set(-102+k*14,2.6,40);for(const s of[-1,1]){const l=add(new T3.Mesh(new T3.CylinderGeometry(.05,.05,2.8),MAT.darkMetal));l.position.set(-102+k*14+s*2.4,1.3,40);l.rotation.x=.25*s}}
  for(let i=0;i<8;i++)bench(-40+i*6,-46,0);for(let i=0;i<6;i++)bench(-50,30+i*7,Math.PI/2);
  lamps([...Array(8)].map((_,i)=>[-120+i*13,-6]).concat([...Array(6)].map((_,i)=>[-30+i*12,-50])).concat([[60,10],[60,90],[-40,90],[-40,10]]));
  // trees
  const T=[];for(let x=-122;x<=-40;x+=7){T.push({x,z:-7,s:.95,k:'poplar'},{x,z:7,s:.95,k:'poplar'})}
  const edge=(x0,z0,x1,z1,step,off)=>{const L=Math.hypot(x1-x0,z1-z0);for(let s=step/2;s<L;s+=step){const x=x0+(x1-x0)*s/L,z=z0+(z1-z0)*s/L;T.push({x:x+off[0]+(Math.random()-.5)*3,z:z+off[1]+(Math.random()-.5)*3,s:1+Math.random()*.35,k:'chinar'})}};
  edge(-120,103,120,103,22,[0,-1]);edge(122,100,122,-100,24,[0,0]);edge(-120,-103,120,-103,22,[0,1]);
  T.push({x:-8,z:-38,s:1.55,k:'chinar'},{x:22,z:-30,s:1.2,k:'chinar'},{x:-55,z:85,s:1.25,k:'chinar'},{x:-70,z:22,s:1.2,k:'chinar'},{x:-110,z:-75,s:1.3,k:'chinar'},{x:-110,z:-95,s:1.1,k:'chinar'},{x:72,z:-50,s:1.1,k:'chinar'});
  for(let i=0;i<10;i++)T.push({x:-115+(i%5)*6,z:85+Math.floor(i/5)*8,s:.8,k:'pine'});
  forest(T.concat(pop));
  scatter([{x:-95,z:25,w:40,d:30},{x:-60,z:60,w:30,d:50},{x:-15,z:95,w:200,d:12},{x:-110,z:-80,w:30,d:50},{x:75,z:-5,w:20,d:30},{x:-25,z:-90,w:150,d:20}],LOW?5000:14000,TEX.grassBlade,.3,s=>({spring:'#d2f59a',summer:'#a6d97a',autumn:'#e2dc8c',winter:null})[s]);
  // memories and places
  poi(-124,0,'Main Gate','The way in from the Srinagar–Jammu road at Athwajan. Fifteen years of mornings started here.');
  poi(-92,46,'Nursery & KG','Where it all began in 2005: bright walls, little desks, swings outside.',{mem:true,year:'2005–07',memTitle:'Nursery, LKG, UKG'});
  poi(-95,-22,'Administration Block','Reception, the principal\'s office, and the notice boards everyone crowded around on result day.');
  poi(-40,-46,'Primary Wing','Classes 1 to 5. Chalk dust, tiffin boxes, and the first proper report cards.');
  poi(0,-35,'Assembly Quad','Morning assembly beneath the big chinar: prayer, news, and announcements.',{r:20});
  poi(40,-56,'Senior Block','Classes 6 to 12. The corridors of the board-exam years.',{mem:true,year:'2017 · 2019',memTitle:'Class 10 and Class 12 boards'});
  poi(94,-20,'Science & Computer Labs','Physics, chemistry and biology labs, and the computer lab.');
  poi(8,50,'The Ground','Sports day, cricket in the lunch break, football in the first snow.',{r:30});
  poi(55,-22,'Basketball Court','Free periods and after-school games.');
  poi(84,72,'Auditorium','Annual days, prize distributions, and the Class 12 farewell.',{mem:true,year:'2019',memTitle:'Farewell'});
  poi(-62,-14,'Canteen','Samosas, chai, and the queue at break.');
  poi(-178,40,'NH44 · Srinagar–Jammu road','The highway past the school gate, lined with Kashmiri poplars.',{r:14});
  poi(-305,0,'River Jhelum','The Jhelum, flowing north towards the city.',{r:30});
 }};

/* open ground for NPC wandering */
MAPS.dps.walk=[{x:-75,z:0,w:100,d:6},{x:0,z:-35,w:58,d:22},{x:8,z:50,w:100,d:62},{x:-90,z:30,w:6,d:44},{x:70,z:-35,w:6,d:60}];
</script>
