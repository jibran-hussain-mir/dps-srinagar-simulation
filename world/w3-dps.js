<script>
/* one campus colour (user): plain painted walls use the DPS brick's own maroon - the brick texture's average colour through the same tint/emissive
   as dpsBrickMat - so plaster and brick read as one maroon everywhere. k darkens it (plinths, shaded bands). */
function dpsMaroon(k=1){const b=COL('#bd6756');return new T3.MeshStandardMaterial({color:b.clone().multiply(COL(DPS_PAL.tint)).multiplyScalar(k),emissive:b.clone().multiply(COL(DPS_PAL.em)).multiplyScalar(k),roughness:.95,envMapIntensity:.25})}
/* DPS Srinagar crest as painted on the gate boards (2023 vlog 2:10): a shield whose top edge rises to a peak in the middle, double outline;
   inside, the motto curved across the top, a lamp with its flame between two laurel sprigs, DELHI PUBLIC SCHOOL curved below, SRINAGAR at the point. */
function drawDPSCrest(g,cx,cy,s,ink='#fff'){g.save();g.translate(cx,cy);g.scale(s,s);g.strokeStyle=ink;g.fillStyle=ink;g.lineJoin='round';g.lineCap='round';
  const shield=k=>{g.beginPath();g.moveTo(-50*k,-50*k);g.quadraticCurveTo(-26*k,-54*k,-12*k,-52*k);g.quadraticCurveTo(-4*k,-52*k,0,-62*k);g.quadraticCurveTo(4*k,-52*k,12*k,-52*k);g.quadraticCurveTo(26*k,-54*k,50*k,-50*k);
    g.lineTo(50*k,6*k);g.quadraticCurveTo(49*k,46*k,0,70*k);g.quadraticCurveTo(-49*k,46*k,-50*k,6*k);g.closePath()};
  g.lineWidth=4.5;shield(1);g.stroke();g.lineWidth=1.6;shield(.88);g.stroke();
  const arcText=(t,r,a0,a1,size,oy,flip)=>{g.font=`800 ${size}px Figtree, Arial, sans-serif`;g.textAlign='center';g.textBaseline='middle';const n=t.length;
    for(let i=0;i<n;i++){const a=a0+(a1-a0)*(i+.5)/n;g.save();g.translate(Math.cos(a)*r,oy+Math.sin(a)*r);g.rotate(a+(flip?-Math.PI/2:Math.PI/2));g.fillText(t[i],0,0);g.restore()}};
  // motto band across the top
  g.lineWidth=1.4;g.beginPath();g.arc(0,4,44,Math.PI*1.17,Math.PI*1.83);g.stroke();g.beginPath();g.arc(0,4,32,Math.PI*1.2,Math.PI*1.8);g.stroke();
  arcText('SERVICE BEFORE SELF',38,Math.PI*1.2,Math.PI*1.8,6.4,4,false);
  // the lamp: flame with rays, bowl, stem and foot
  g.beginPath();g.moveTo(0,-24);g.quadraticCurveTo(7,-12,4,-6);g.quadraticCurveTo(0,-2,-4,-6);g.quadraticCurveTo(-7,-12,0,-24);g.fill();
  g.lineWidth=1.2;for(const a of[-.9,-.45,.45,.9]){g.beginPath();g.moveTo(Math.sin(a)*12,-12-Math.cos(a)*12);g.lineTo(Math.sin(a)*17,-12-Math.cos(a)*17);g.stroke()}
  g.beginPath();g.moveTo(-15,-1);g.quadraticCurveTo(0,12,15,-1);g.closePath();g.fill();g.fillRect(-2.5,4,5,15);g.beginPath();g.ellipse(0,20,9,3,0,0,7);g.fill();
  // laurel sprigs either side
  for(const sx of[-1,1]){g.lineWidth=1.4;g.beginPath();g.moveTo(sx*10,26);g.quadraticCurveTo(sx*27,16,sx*25,-14);g.stroke();
    for(let k=0;k<6;k++){const t=k/5,x=sx*(10+t*(17-t*2)),y=26-t*38;g.save();g.translate(x,y);g.rotate(sx*(.9-t*.7));g.beginPath();g.ellipse(sx*3.6,0,4.2,1.8,0,0,7);g.fill();g.restore()}}
  // school name curved below, branch at the point
  g.lineWidth=1.4;g.beginPath();g.arc(0,4,44,Math.PI*.15,Math.PI*.85);g.stroke();
  arcText('DELHI PUBLIC SCHOOL',38,Math.PI*.83,Math.PI*.17,6.2,4,true);
  g.font='800 7px Figtree, Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('SRINAGAR',0,51.5);g.restore()}
/* DPS Srinagar entrance at Athwajan Crossing, rebuilt from Street View (Nov 2025) and the Sep 2021 / Jun 2024 photos.
   Facing it from the crossing, left to right: brown wicket gate | GATE 1 red sheet gate | sign block (green board over kite mural) | GATE 2 maroon gate | wall + ATM sign. */
const ENT_MURAL=canvasTex(1024,320,(g,w,h)=>{const sky=g.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#5bb8e8');sky.addColorStop(.7,'#bfe6f6');g.fillStyle=sky;g.fillRect(0,0,w,h);
  g.fillStyle='#ffffff';for(const[x,y,s]of[[640,70,1],[820,50,.8],[900,90,.7],[120,60,.9]]){for(let k=0;k<4;k++){g.beginPath();g.arc(x+k*22*s,y+(k%2)*6,20*s,0,7);g.fill()}}
  g.fillStyle='#6db04f';g.beginPath();g.moveTo(0,h*.62);for(let x=0;x<=w;x+=40)g.lineTo(x,h*.6-Math.sin(x*.012)*22);g.lineTo(w,h);g.lineTo(0,h);g.fill();g.fillStyle='#4f9a3c';g.fillRect(0,h*.82,w,h*.18);
  const kite=(x,y,s,c1,c2)=>{g.save();g.translate(x,y);g.rotate(-.15);g.fillStyle=c1;g.beginPath();g.moveTo(0,-38*s);g.lineTo(28*s,0);g.lineTo(0,46*s);g.lineTo(-28*s,0);g.closePath();g.fill();g.fillStyle=c2;g.beginPath();g.moveTo(0,-38*s);g.lineTo(28*s,0);g.lineTo(0,0);g.fill();
    g.strokeStyle='#333';g.lineWidth=2;g.beginPath();g.moveTo(0,46*s);g.quadraticCurveTo(14*s,80*s,-4*s,110*s);g.stroke();g.restore()};
  kite(250,70,1.2,'#f2d234','#e8a21e');kite(420,80,1.1,'#d8342a','#2d8a3e');kite(345,50,.7,'#7a4ad0','#f2d234');
  const kid=(x,c,arm)=>{g.fillStyle='#3a2a20';g.beginPath();g.arc(x,h*.5,16,Math.PI,0);g.fill();g.fillStyle='#e8bf9a';g.beginPath();g.arc(x,h*.53,14,0,7);g.fill();g.fillStyle=c;g.fillRect(x-17,h*.58,34,58);g.fillStyle='#3b3f58';g.fillRect(x-14,h*.58+58,12,34);g.fillRect(x+2,h*.58+58,12,34);
    g.strokeStyle=c;g.lineWidth=10;g.lineCap='round';g.beginPath();g.moveTo(x+14,h*.6);g.lineTo(x+30,h*.6-arm);g.stroke()};
  kid(205,'#2f7fd0',38);kid(300,'#9a5bd0',55);
  g.fillStyle='#fff';for(const[x,y]of[[150,268],[180,280],[470,272],[880,276],[930,262]]){for(let k=0;k<6;k++){g.beginPath();g.ellipse(x+Math.cos(k)*8,y+Math.sin(k)*8,6,3,k,0,7);g.fill()}g.fillStyle='#f2c14a';g.beginPath();g.arc(x,y,4,0,7);g.fill();g.fillStyle='#fff'}
  const bal=['#e94f86','#f2c14a','#2f9fd0','#e4602f','#7cc06a'];bal.forEach((c,i)=>{g.fillStyle=c;g.beginPath();g.ellipse(700+(i%3)*22,70+Math.floor(i/3)*24,13,16,0,0,7);g.fill()});
  g.strokeStyle='#555';g.lineWidth=1.5;g.beginPath();g.moveTo(722,110);g.lineTo(735,170);g.stroke();g.fillStyle='#d8342a';g.fillRect(728,170,14,28);g.fillStyle='#e8bf9a';g.beginPath();g.arc(735,164,8,0,7);g.fill();
  const bk=['#d8342a','#2f6fb8','#f2c14a','#3fa36b','#9a5bd0'];bk.forEach((c,i)=>{g.fillStyle=c;g.fillRect(800-i*6,h*.86-i*16,120+i*10,15)});g.fillStyle='#e94f86';g.fillRect(830,h*.86-100,20,30);g.fillStyle='#e8bf9a';g.beginPath();g.arc(840,h*.86-108,8,0,7);g.fill()});
const ENT_SIGN=canvasTex(1400,420,(g,w,h)=>{g.fillStyle='#27a35a';g.fillRect(0,0,w,h);const sh=g.createLinearGradient(0,0,0,h);sh.addColorStop(0,'rgba(255,255,255,.08)');sh.addColorStop(1,'rgba(0,0,0,.1)');g.fillStyle=sh;g.fillRect(0,0,w,h);
  drawDPSCrest(g,170,196,1.95);
  g.fillStyle='#fff';g.font='700 132px Figtree, Arial, sans-serif';g.textBaseline='alphabetic';g.fillText('Delhi Public School',300,180,1060);g.fillText('Srinagar',300,320,1060);
  g.font='600 30px Figtree, Arial, sans-serif';g.fillStyle='#f2c14a';g.fillText('P',300,392);g.fillStyle='#fff';g.fillText('0194 2467286, 2467550',330,392);g.fillStyle='#f2c14a';g.fillText('W',820,392);g.fillStyle='#fff';g.fillText('www.dpssrinagar.com',858,392)});
function dpsEntrance(ax,az,bx,bz){
  // local frame: u along the wall from west end (B) to east end (A); v outward toward the crossing
  const L=Math.hypot(ax-bx,az-bz),ux=(ax-bx)/L,uz=(az-bz)/L,vx=-uz,vz=ux;const g=new T3.Group();g.position.set(bx,MAP.height(bx,bz),bz);g.rotation.y=-Math.atan2(uz,ux);WORLD.add(g);
  const at=(u,v)=>[bx+ux*u+vx*v,bz+uz*u+vz*v];const M=(c,r=.7,m=0)=>new T3.MeshStandardMaterial({color:c,roughness:r,metalness:m});
  const box=(w,h,d,mat,u,y,v,uvs)=>{const m=new T3.Mesh(uvs?boxUV(new T3.BoxGeometry(w,h,d),w,h,d,3.2,3.2):new T3.BoxGeometry(w,h,d),mat);m.position.set(u,y,v);g.add(m);return m};
  // the group's local -z is outward (v); helper flips sign so 'v' reads as outward
  const pillar=(u,h=2.6)=>{box(.75,h,.75,MAT.brick,u,h/2,0,1);box(.95,.18,.95,M('#bdb6aa',.9),u,h+.09,0);COLL.push({poly:[at(u-.4,-.4),at(u+.4,-.4),at(u+.4,.4),at(u-.4,.4)],h:g.position.y+3})};
  const sheetGate=(u0,u1,h,color,open,ribs)=>{const w=u1-u0,mat=M(color,.45,.35);const leaf=(hinge,sign)=>{const lg=new T3.Group();lg.position.set(hinge,0,0);lg.rotation.y=sign*open;g.add(lg);
      const pw=w/2-.05;const p=new T3.Mesh(new T3.BoxGeometry(pw,h-.2,.06),mat);p.position.set(sign>0?pw/2:-pw/2,h/2+.05,0);lg.add(p);
      for(let k=0;k<ribs;k++){const r=new T3.Mesh(new T3.BoxGeometry(pw,.05,.1),M(color,.5,.3));r.position.set(sign>0?pw/2:-pw/2,.35+k*(h-.6)/(ribs-1),0);lg.add(r)}
      const top=new T3.Mesh(new T3.BoxGeometry(pw,.08,.12),M('#2a2a2a',.5,.5));top.position.set(sign>0?pw/2:-pw/2,h,0);lg.add(top)};
    leaf(u0+.02,1);leaf(u1-.02,-1)};
  // build left to right; the layout is scaled to the OSM wall edge
  const s=Math.min(1,(L-4.0)/21.3);let u=0;
  box(.9*s,2.2,.38,MAT.brick,u+.45*s,1.1,0,1);u+=.9*s;
  pillar(u+.3);u+=.6;
  {const w=2.2*s,h=2.1;const wk=new T3.Mesh(new T3.BoxGeometry(w-.1,h,.06),M('#6b4a35',.6,.2));wk.position.set(u+w/2,h/2,0);wk.rotation.y=0;g.add(wk);for(let k=1;k<6;k++){const r=new T3.Mesh(new T3.BoxGeometry(.04,h,.08),M('#4a3222',.6));r.position.set(u+k*w/6,h/2,0);g.add(r)}
    COLL.push({poly:[at(u,-.1),at(u+w,-.1),at(u+w,.1),at(u,.1)],h:g.position.y+2.2});u+=w}
  pillar(u+.3);u+=.6;
  const g1=[u,u+4.6*s];sheetGate(g1[0],g1[1],2.05,'#c4312a',0,4);COLL.push({poly:[at(g1[0],-.15),at(g1[1],-.15),at(g1[1],.15),at(g1[0],.15)],h:g.position.y+2.2});u=g1[1];
  pillar(u+.35,3);u+=.7;
  // sign block: brick piers, kite mural, green board, grey slab roof
  const sw=8.4*s,s0=u,sc=s0+sw/2;box(sw,.45,4.2,M('#9a958c',.9),sc,.22,-1.6);
  box(.7,5.5,3.8,MAT.brick,s0+.35,2.75,-1.75,1);box(.7,5.5,3.8,MAT.brick,s0+sw-.35,2.75,-1.75,1);box(sw,5.5,.3,MAT.brick,sc,2.75,-3.4,1);
  box(sw-1.4,3.1,.35,MAT.brick,sc,1.95,.05,1);const mur=new T3.Mesh(new T3.PlaneGeometry(sw-1.8,2.5),new T3.MeshStandardMaterial({map:ENT_MURAL,roughness:.85}));mur.position.set(sc,1.95,.24);g.add(mur);
  box(sw-1.4,.22,.5,M('#8a3b2c',.8),sc,.42,.1);
  const board=new T3.Mesh(new T3.PlaneGeometry(sw,2.45),new T3.MeshStandardMaterial({map:ENT_SIGN,roughness:.5}));board.position.set(sc,4.45,.32);g.add(board);box(sw+.1,2.6,.2,M('#1d7a44',.6),sc,4.45,.2);
  const roofM=M('#b9b6ae',.6,.2);box(sw+1.2,.18,5,roofM,sc,5.62,-1.3);box(sw+1.2,.5,.12,M('#e8e6e0',.6),sc,5.42,1.15);
  for(const k of[0,1]){const cor=new T3.Mesh(new T3.BoxGeometry(sw+1.1,.05,4.6),tinMat('#a9aaa6'));cor.position.set(sc,5.75+k*.01,-1.5);g.add(cor)}
  COLL.push({poly:[at(s0,-3.6),at(s0+sw,-3.6),at(s0+sw,.4),at(s0,.4)],h:g.position.y+6.5});u=s0+sw;
  pillar(u+.35,3);u+=.7;
  const g2=[u,u+5.2*s];sheetGate(g2[0],g2[1],2.55,'#7c1f1f',1.15,6);u=g2[1];
  pillar(u+.35,3.1);u+=.7;
  if(u<L){const w=L-u;box(w,2.6,.4,MAT.brick,u+w/2,1.3,0,1);COLL.push({seg:[...at(u,0),...at(L,0)],r:.3,h:g.position.y+2.6})}
  const atm=new T3.Mesh(new T3.PlaneGeometry(1.8,.55),new T3.MeshStandardMaterial({map:textTex('ATM',{w:256,h:80,size:56,bg:'#2fa35a',fg:'#ffffff',font:'Figtree',border:null}),roughness:.5}));atm.position.set(Math.min(L-1,u+1.2),2.95,.25);g.add(atm);
  g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});
  FEAT.push({t:'poly',pts:[at(s0,-3.6),at(s0+sw,-3.6),at(s0+sw,.4),at(s0,.4)],c:'#27a35a',k:'bld'});
  // two galvanised steel electric poles on the road side, between the centres of the two gates, 15 ft (4.57 m) out from the gate wall (user, Google Maps photo):
  //   the pair centred on the green DPS Srinagar board (user), 1.8 m apart (user: closer); the first carries junction boxes and a coil of black cable; cross-arms, insulators, wires
  {const PG=M('#a9adb0',.45,.6),DK=M('#2b2d2f',.6,.3),IN=M('#d8d4cc',.4,.1),VP=.2+4.57,HP=11.5,P=[sc-.9,sc+.9];
   for(const[k,pu]of P.entries()){const pole=new T3.Mesh(new T3.CylinderGeometry(.09,.16,HP,12),PG);pole.position.set(pu,HP/2,VP);pole.castShadow=true;g.add(pole);
     box(1.4,.1,.1,PG,pu,HP-.6,VP);box(1.0,.08,.08,PG,pu,HP-1.6,VP);for(const du of[-.62,-.22,.22,.62])box(.09,.18,.09,IN,pu+du,HP-.45,VP);for(const du of[-.42,.42])box(.08,.16,.08,IN,pu+du,HP-1.47,VP);
     if(k===0){box(.32,.45,.2,M('#8d9296',.5,.4),pu,3.4,VP+.2);box(.26,.36,.18,DK,pu,5.1,VP+.2);const cl=new T3.Mesh(new T3.TorusGeometry(.32,.07,8,18),DK);cl.position.set(pu,5.9,VP+.22);g.add(cl);   /* junction boxes and the cable coil */
       const dn=new T3.Mesh(new T3.CylinderGeometry(.03,.03,HP-6.2,6),DK);dn.position.set(pu+.12,(HP+6.2)/2-.4,VP+.12);g.add(dn)}
     const w=at(pu,VP);COLL.push({cx:w[0],cz:w[1],r:.22})}
   for(const[du,y]of[[-.85,HP-.37],[-.3,HP-.37],[.3,HP-.37],[.85,HP-.37],[-.55,HP-1.4],[.55,HP-1.4]]){const x0=P[0]-14,x1=P[1]+14,wl=new T3.Mesh(new T3.CylinderGeometry(.012,.012,x1-x0,4),DK);wl.rotation.z=Math.PI/2;wl.position.set((x0+x1)/2+du*0,y-.15,VP+du*.0+(du>0?.04:-.04));g.add(wl)}}   /* wires along the road */
  return{gate1:at((g1[0]+g1[1])/2,0),gate2:at((g2[0]+g2[1])/2,0),sign:at(sc,0),out:[vx,vz]}}

const RAIL_TEX=canvasTex(256,64,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(0,2,w,5);g.fillRect(0,h-9,w,5);for(let x=4;x<w;x+=21){g.fillRect(x,0,4,h);g.beginPath();g.moveTo(x-3,4);g.lineTo(x+2,-4);g.lineTo(x+7,4);g.fill()}});

/* Athwajan Crossing street furniture seen in Street View: signal poles, STOP sign, green barricades */
function crossingProps(){const grey=new T3.MeshStandardMaterial({color:'#8d9196',roughness:.4,metalness:.6}),blk=new T3.MeshStandardMaterial({color:'#15171a',roughness:.5});
  const red=new T3.MeshStandardMaterial({color:'#ff3b30',emissive:COL('#ff2a1a'),emissiveIntensity:1.2}),amb=new T3.MeshStandardMaterial({color:'#3a2a10'}),grn=new T3.MeshStandardMaterial({color:'#1a3a20'});
  const signal=(x,z,ry)=>{const g=new T3.Group();g.position.set(x,MAP.height(x,z),z);g.rotation.y=ry;WORLD.add(g);const p=new T3.Mesh(new T3.CylinderGeometry(.09,.12,5.6,10),grey);p.position.y=2.8;g.add(p);
    const arm=new T3.Mesh(new T3.CylinderGeometry(.06,.06,3.2,8),grey);arm.rotation.z=Math.PI/2;arm.position.set(1.6,5.3,0);g.add(arm);
    for(const hx of[.2,3]){const h=new T3.Mesh(new T3.BoxGeometry(.38,1.05,.3),blk);h.position.set(hx,4.6,.2);g.add(h);[red,amb,grn].forEach((m,i)=>{const l=new T3.Mesh(new T3.CircleGeometry(.11,14),m);l.position.set(hx,4.92-i*.32,.36);g.add(l)})}
    g.traverse(m=>{if(m.isMesh)m.castShadow=true});COLL.push({cx:x,cz:z,r:.3})};
  signal(-176,97,2.6);signal(-147,99,-2.2);signal(-187,72,1.0);   /* (the fourth signal at -142,70 removed - user: it stood inside the right entrance by the 2nd bench) */
  const st=new T3.Group();st.position.set(-158,MAP.height(-158,100),100);st.rotation.y=2.6;WORLD.add(st);const sp=new T3.Mesh(new T3.CylinderGeometry(.04,.04,2.6,8),grey);sp.position.y=1.3;st.add(sp);
  const oct=new T3.Mesh(new T3.CircleGeometry(.42,8),new T3.MeshStandardMaterial({map:textTex('STOP',{w:256,h:256,size:84,bg:'#c8281e',fg:'#ffffff',font:'Figtree',border:'#ffffff'}),roughness:.5}));oct.rotation.z=Math.PI/8;oct.position.set(0,2.6,.05);st.add(oct);
  const gm=new T3.MeshStandardMaterial({color:'#2f8a55',roughness:.6,metalness:.3});
  for(const[x,z,ry]of[[-166,104,.53],[-160,107,.53],[-154,110,.53],[-180,88,-1.0],[-184,82,-1.0]]){const b=new T3.Group();b.position.set(x,MAP.height(x,z),z);b.rotation.y=ry;WORLD.add(b);
    for(const[w,h,y]of[[2,.06,1.2],[2,.06,.15]]){const r=new T3.Mesh(new T3.BoxGeometry(w,h,.05),gm);r.position.y=y;b.add(r)}for(let k=0;k<=8;k++){const r=new T3.Mesh(new T3.BoxGeometry(.03,1.05,.03),gm);r.position.set(-1+k*.25,.68,0);b.add(r)}COLL.push({cx:x,cz:z,r:1})}}
/* Outside the main gate (user, Dec 2026), from OpenStreetMap + Esri satellite: plain plastered compound walls continue the gate line on both sides.
   Left: a small roadside general store against the wall, the wall stops at the grey block and carries on past it round the corner onto the Srinagar road.
   Right: the J&K Bank ATM (OSM node, also in the user's Google Maps photo) at the gate's east end, then the wall in front of the overgrown plot.
   On every road leaving the Athwajan crossing (7 exits, radius 70 m from the crossing) a closed-road barricade with a billboard telling explorers to turn back. */
function dpsFrontage(){
  const M=(c,r=.85,m=0)=>new T3.MeshStandardMaterial({color:c,roughness:r,metalness:m});
  const G=(x,z,ry)=>{const g=new T3.Group();g.position.set(x,MAP.height(x,z),z);g.rotation.y=ry;WORLD.add(g);return g};
  const bx=(g,w,h,d,mat,x,y,z)=>{const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;g.add(m);return m};
  const pl=(g,w,h,mat,x,y,z)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),mat);m.position.set(x,y,z);g.add(m);return m};
  const PL=M('#d3c9b5',.92),CP=M('#9c968b',.8),PR=M('#c4baa5',.92);
  const wall=(pts,h=2.1)=>{for(let i=0;i+1<pts.length;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),g=G((a[0]+b[0])/2,(a[1]+b[1])/2,-Math.atan2(b[1]-a[1],b[0]-a[0]));
    bx(g,L,h+.4,.25,PL,0,(h-.4)/2,0);bx(g,L+.1,.08,.38,CP,0,h+.04,0);const n=Math.max(1,Math.round(L/3));for(let k=0;k<=n;k++)bx(g,.42,h+.6,.42,PR,-L/2+k*L/n,(h-.2)/2+.1,0);
    COLL.push({seg:[a[0],a[1],b[0],b[1]],r:.2,h:g.position.y+h+.2})}};
  const u=[.874,.487],v=[-.487,.874],RY=-Math.atan2(u[1],u[0]);
  const Lp=(t,o=0)=>[-171.4-u[0]*t+v[0]*o,73.6-u[1]*t+v[1]*o],Rp=(t,o=0)=>[-147+u[0]*t+v[0]*o,87.2+u[1]*t+v[1]*o];
  wall([Lp(.2),Lp(43.1)]);wall([Lp(60.6),Lp(74),[-257.1,24.2]]);wall([Rp(.2),Rp(22.8)]);
  /* left: roadside general store, back against the wall */
  {const c=Lp(13.3,1.6),g=G(c[0],c[1],RY);bx(g,4,3,3,M('#e2d8c2',.9),0,1.4,0);bx(g,4.6,.18,3.7,M('#7d7f80',.8),0,3.0,.25);
   bx(g,3.3,2.35,.06,M('#3d6f8f',.55,.4),0,1.2,1.52);for(let k=0;k<9;k++)bx(g,3.3,.03,.08,M('#2f5872',.5,.4),0,.15+k*.27,1.55);
   pl(g,3.7,.55,new T3.MeshStandardMaterial({map:textTex('GENERAL STORE',{w:1024,h:150,bg:'#b3261e',fg:'#ffffff',font:'Figtree',size:92,border:null}),roughness:.6}),0,2.68,1.56);
   COLL.push({poly:[Lp(11.3,.1),Lp(15.3,.1),Lp(15.3,3.1),Lp(11.3,3.1)],h:g.position.y+3.1})}
  /* right: the J&K Bank ATM kiosk at the gate's east end */
  {const c=Rp(5.5,1.6),g=G(c[0],c[1],RY);bx(g,3.4,3,3,M('#ece9e2',.8),0,1.4,0);bx(g,3.8,.16,3.4,M('#8b8e90',.7),0,2.98,.15);
   bx(g,1.25,2.25,.05,M('#1d2c3a',.15,.6),-.75,1.15,1.51);bx(g,.06,2.3,.07,M('#c9ccce',.4,.7),-.12,1.15,1.53);bx(g,1.2,1.5,.05,M('#2a3e52',.15,.6),.85,1.3,1.51);
   const T=canvasTex(1024,200,(q,w,h)=>{q.fillStyle='#ffffff';q.fillRect(0,0,w,h);q.textBaseline='middle';q.fillStyle='#0f4c97';q.font='500 112px Figtree, Arial, sans-serif';q.fillText('J&K Bank',40,h/2+6);
     q.fillStyle='#1e8b3c';q.fillRect(w-330,22,300,h-44);q.fillStyle='#ffffff';q.textAlign='center';q.fillText('ATM',w-180,h/2+6)});
   pl(g,3.4,.66,new T3.MeshStandardMaterial({map:T,roughness:.5,emissive:COL('#ffffff'),emissiveMap:T,emissiveIntensity:.25}),0,2.55,1.53);
   COLL.push({poly:[Rp(3.8,.1),Rp(7.2,.1),Rp(7.2,3.1),Rp(3.8,3.1)],h:g.position.y+3.1})}
  /* turn-back billboards */
  const SIGN=canvasTex(2048,1024,(c,w,h)=>{c.fillStyle='#fbfaf6';c.fillRect(0,0,w,h);
    const stripes=(y0,y1)=>{c.fillStyle='#161616';c.fillRect(0,y0,w,y1-y0);c.fillStyle='#f2b705';for(let x=-120;x<w+120;x+=120){c.beginPath();c.moveTo(x,y1);c.lineTo(x+60,y0);c.lineTo(x+120,y0);c.lineTo(x+60,y1);c.fill()}};
    stripes(0,78);stripes(h-78,h);c.textAlign='center';c.textBaseline='middle';
    const txt=(s,y,px,col,wt=500)=>{let z=px;do{c.font=wt+' '+z+'px Figtree, Arial, sans-serif';z-=4}while(c.measureText(s).width>w-180&&z>20);c.fillStyle=col;c.fillText(s,w/2,y)};
    txt('TURN BACK, EXPLORER!',225,180,'#c62828',700);
    txt('The world beyond this sign hasn\u2019t been built yet.',405,80,'#1d1d1d');
    txt('Keep going and you\u2019ll only end up lost \u2014',497,80,'#1d1d1d');
    txt('the real adventure is back through the school gate.',589,80,'#1d1d1d');
    c.fillStyle='#c9c4b8';c.fillRect(260,682,w-520,5);
    txt('Designed & built by Jibran Hussain Mir',782,74,'#14263f');
    txt('Instagram  @jibran_hussain_mir',872,66,'#b1306f')});
  const SM=new T3.MeshStandardMaterial({map:SIGN,roughness:.55,emissive:COL('#ffffff'),emissiveMap:SIGN,emissiveIntensity:.22}),ST=M('#6c7175',.45,.6),FR=M('#3a3d40',.6,.4),WH=M('#f2f2f0',.6);
  const SP=[[-200.1,160.1,-0.956,0.293,13.0],[-224.5,63.7,-0.837,-0.547,22.1],[-212.6,151.3,-0.775,0.632,13.0],[-229.4,127.3,-0.821,0.57,5.0],[-101.8,129.7,0.924,0.382,17.4],[-140.3,165.5,0.999,-0.039,8.0],[-181.6,167.2,-0.999,0.048,8.0]];
  for(const[x,z,ux,uz,span]of SP){const ry=Math.atan2(-ux,-uz),g=G(x,z,ry),pw=Math.min(10,Math.max(6.5,span-1.5)),ph=pw/2,y0=2.7,cs=Math.cos(ry),sn=Math.sin(ry),W=(lx,lz)=>[x+cs*lx+sn*lz,z-sn*lx+cs*lz];
    for(const s of[-1,1]){bx(g,.3,y0+ph+.3,.3,ST,s*(pw/2-.7),(y0+ph+.3)/2,-.25);const p=W(s*(pw/2-.7),-.25);COLL.push({cx:p[0],cz:p[1],r:.25})}
    bx(g,pw+.24,ph+.24,.14,FR,0,y0+ph/2,0);pl(g,pw,ph,SM,0,y0+ph/2,.08);
    const sp=Math.max(span,pw),RT=canvasTex(128,32,(q,w,h)=>{q.fillStyle='#ffffff';q.fillRect(0,0,w,h);q.fillStyle='#d32f2f';for(let i=-1;i<3;i++){q.beginPath();q.moveTo(i*64,h);q.lineTo(i*64+32,0);q.lineTo(i*64+64,0);q.lineTo(i*64+32,h);q.fill()}},{rep:[Math.round(sp/1.2),1]}),RM=M('#ffffff',.6);RM.map=RT;
    for(const y of[1.0,.55])bx(g,sp,.22,.08,RM,0,y,.6);const n=Math.ceil(sp/3);for(let k=0;k<=n;k++)bx(g,.12,1.15,.12,WH,-sp/2+k*sp/n,.575,.6);
    const a=W(-sp/2,.6),b=W(sp/2,.6);COLL.push({seg:[a[0],a[1],b[0],b[1]],r:.3,h:g.position.y+3})}}
/* Entrance boulevard (the OSM lobe), verified on Google satellite (2026) and a 2023 ride-in vlog:
   a planted median starts behind the sign block and splits the drive into two carriageways, one from each gate;
   cars park along both kerbs, big trees line the walls, a green panel fence with DPS signs closes the top, benches flank the entrance. */
function parkedCar(x,z,yaw,col){const g=new T3.Group();g.position.set(x,MAP.height(x,z),z);g.rotation.y=yaw;WORLD.add(g);const bm=new T3.MeshStandardMaterial({color:col,roughness:.25,metalness:.6});
  const b=new T3.Mesh(new T3.BoxGeometry(1.75,.7,4.1),bm);b.position.y=.62;g.add(b);const c=new T3.Mesh(new T3.BoxGeometry(1.6,.6,2.2),new T3.MeshStandardMaterial({color:'#1a2228',roughness:.1,metalness:.5}));c.position.set(0,1.22,-.15);g.add(c);
  for(const[wx,wz]of[[.82,1.3],[-.82,1.3],[.82,-1.3],[-.82,-1.3]]){const w=new T3.Mesh(new T3.CylinderGeometry(.32,.32,.22,12),MAT.tank);w.rotation.z=Math.PI/2;w.position.set(wx,.32,wz);g.add(w)}
  g.traverse(m=>{if(m.isMesh)m.castShadow=true});const cc=Math.cos(yaw),ss=Math.sin(yaw);const P=(u,v)=>[x+u*cc+v*ss,z-u*ss+v*cc];COLL.push({poly:[P(-.95,-2.1),P(.95,-2.1),P(.95,2.1),P(-.95,2.1)],h:MAP.height(x,z)+1.6})}
const DPS_FENCE_TEX=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#1f7a4a';g.fillRect(0,0,w,h);g.strokeStyle='#17633b';g.lineWidth=6;for(let x=0;x<=w;x+=128){g.beginPath();g.moveTo(x,0);g.lineTo(x,h);g.stroke()}g.fillStyle='#ffffff';
  g.fillRect(150,40,212,170);g.fillStyle='#1f7a4a';g.font='700 30px Figtree, Arial, sans-serif';g.textAlign='center';g.fillText('Delhi Public School',256,175);g.fillText('Srinagar',256,200);
  g.strokeStyle='#1f7a4a';g.lineWidth=5;g.beginPath();g.moveTo(226,58);g.lineTo(286,58);g.lineTo(286,110);g.quadraticCurveTo(286,140,256,152);g.quadraticCurveTo(226,140,226,110);g.closePath();g.stroke();
  g.fillStyle='#fff';g.beginPath();g.arc(450,128,34,0,7);g.fill();g.strokeStyle='#d8342a';g.lineWidth=8;g.beginPath();g.arc(450,128,30,0,7);g.stroke();g.beginPath();g.moveTo(429,107);g.lineTo(471,149);g.stroke();g.fillStyle='#333';g.fillRect(432,124,30,8);
  g.fillStyle='#fff';g.beginPath();g.arc(62,128,34,0,7);g.fill();g.strokeStyle='#d8342a';g.lineWidth=8;g.beginPath();g.arc(62,128,30,0,7);g.stroke();g.beginPath();g.moveTo(41,107);g.lineTo(83,149);g.stroke()});
/* Entrance boulevard, matched to two visitor photos taken inside the gates (May 2021 west side, Aug 2023 looking up the drive),
   the 2026 satellite view and a 2023 ride-in vlog.
   Cross-section, metres from the median axis (west negative):
     west wall -14.4 | amenity strip -14.3..-12.5 | cement walkway -12.5..-8.5 | brick-on-edge kerb + grass strip -8.5..-7.9 |
     west carriageway -7.9..-1.3 | brick-edged median -1.3..1.3 | east carriageway 1.3..7.9 | concrete kerb | walkway 7.9..10.9 |
     amenity strip 10.9..12.2 | east wall 12.3   (footpaths raised FH = 0.36 m above the road)
   Amenity strip, repeating every 8.6 m from the gates: covered bench (yellow / maroon / dark blue) -> flower patch ->
   raised red-brick platform with a tree growing inside -> flower patch -> next bench. Benches face the road. */
const BV_SLAB=canvasTex(256,256,(g,w,h)=>{speckle(g,w,h,'#b9b5ac',.14,7000,31,1.5);g.strokeStyle='rgba(80,76,70,.45)';g.lineWidth=2;g.beginPath();g.moveTo(0,1);g.lineTo(w,1);g.stroke();g.strokeStyle='rgba(80,76,70,.2)';g.beginPath();g.moveTo(w/2,0);g.lineTo(w/2,h);g.stroke()});
const BV_SOIL=canvasTex(256,256,(g,w,h)=>{speckle(g,w,h,'#5e4c38',.3,9000,32,2);const R=rng(33);for(let i=0;i<500;i++){g.strokeStyle=`rgba(${70+R()*40|0},${110+R()*50|0},${40+R()*20|0},.8)`;g.lineWidth=1.5;const x=R()*w,y=R()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*4,y-4-R()*6);g.stroke()}});
const BV_INLAY=canvasTex(512,256,(g,w,h)=>{g.fillStyle='#b8b3a9';g.fillRect(0,0,w,h);g.fillStyle='#dcd8cf';g.fillRect(8,8,w-16,h-16);
  const tw=34,th=22;for(let x=20;x<w-20-tw;x+=tw+4){for(const y of[20,h-20-th]){g.fillStyle=((x/38|0)%2)?'#b0563f':'#e6e2d9';g.fillRect(x,y,tw,th)}}
  for(let y=46;y<h-46-tw;y+=tw+4){for(const x of[20,w-20-th]){g.fillStyle=((y/38|0)%2)?'#b0563f':'#e6e2d9';g.fillRect(x,y,th,tw)}}
  g.fillStyle='#c4bfb5';g.fillRect(50,50,w-100,h-100);g.strokeStyle='rgba(90,85,78,.5)';g.lineWidth=2;g.strokeRect(50,50,w-100,h-100);
  g.strokeStyle='#f4f2ec';g.lineWidth=6;g.beginPath();g.ellipse(w/2,h/2,34,20,0,0,7);g.stroke()});
function dpsBoulevard(ENT){
  const d=[.396,-.918],e=[.918,.396],SGN=ENT.sign;
  // footpaths match the fenced footpath: 1.4 m amenity strip + 4.2 m walkway on each side; both carriageways share the rest equally, so the median axis O sits between them
  const latS=q=>(q[0]-SGN[0])*e[0]+(q[1]-SGN[1])*e[1],WFIX=.12+1.4+4.2+.6+1.3,EFIX=.11+1.4+4.2+1.3,LWS=latS([-171.4,73.6]),ROADW=(latS(EAST_GATE)-LWS-WFIX-EFIX)/2,MC=LWS+WFIX+ROADW,O=[SGN[0]+e[0]*MC,SGN[1]+e[1]*MC];const P=(lat,a)=>[O[0]+e[0]*lat+d[0]*a,O[1]+e[1]*lat+d[1]*a];
  const ang=-Math.atan2(d[1],d[0]),yawUp=Math.atan2(d[0],d[1]),faceE=Math.atan2(e[0],e[1]),faceW=Math.atan2(-e[0],-e[1]);
  const quad=(l0,l1,a0,a1)=>[P(l0,a0),P(l1,a0),P(l1,a1),P(l0,a1)];
  const M=(c,r=.85,o={})=>new T3.MeshStandardMaterial(Object.assign({color:c,roughness:r},o));
  const strip=(l0,l1,a0,a1,mat,lift,feat,col)=>polyFlat(quad(l0,l1,a0,a1),mat,lift,1,feat,col);
  const box=(lat,a0,a1,w,h,mat,y0=0)=>{const m=add(new T3.Mesh(new T3.BoxGeometry(a1-a0,h,w),mat));const c=P(lat,(a0+a1)/2);m.position.set(c[0],MAP.height(c[0],c[1])+y0+h/2,c[1]);m.rotation.y=ang;return m};
  const brick=MAT.brick,slabM=new T3.MeshStandardMaterial({map:BV_SLAB,roughness:.9,polygonOffset:true,polygonOffsetFactor:-3}),soilM=new T3.MeshStandardMaterial({map:BV_SOIL,roughness:1,polygonOffset:true,polygonOffsetFactor:-3});
  BV_SLAB.repeat.set(1,1);
  const latOf=q=>(q[0]-O[0])*e[0]+(q[1]-O[1])*e[1];const WW=latOf([-171.4,73.6])+.12,WA=WW+1.4,WK=WA+4.2,WC=WK+.6,MH=1.3,EW=latOf(EAST_GATE)-.11,EA=EW-1.4,EC=EA-4.2,topW=102.3,topE=82,medEnd=78;
  // ---------- carriageways + markings ----------
  strip(WC,-MH,0,topW,MAT.asphalt,.1,'path','#5b5f63');strip(MH,EC,0,topE+6,MAT.asphalt,.1,'path','#5b5f63');
  const lineM=M('#f4f4f0',.6,{polygonOffset:true,polygonOffsetFactor:-6});
  strip(WC+.2,WC+.35,1,topW-2,lineM,.13);strip(EC-.35,EC-.2,1,topE,lineM,.13);
  for(const c of[(WC-MH)/2,(EC+MH)/2])for(let a=3;a<(c<0?topW:topE)-3;a+=6)strip(c-.07,c+.07,a,a+3,lineM,.13);
  // ---------- west footpath (May 2021 photo) ---------- (starts at a=1.3, behind the gate line: at .5 its slab edge and kerb poked out under the left gate - user)
  strip(WK,WC,1.3,topW,soilM,.14);                                   // grass/soil strip next to the road
  box(WK+.06,1.3,topW,.12,FH+.02,brick);                                 // red brick-on-edge kerb
  strip(WA,WK,1.3,topW,slabM,FH,'path','#c9c4b8');addFloor(quad(WW,WK,1.3,topW),FH);   // cement walkway, raised
  strip(WW,WA,1.3,topW,slabM,FH);                                   // amenity strip base
  {const inM=new T3.MeshStandardMaterial({map:BV_INLAY,roughness:.85,polygonOffset:true,polygonOffsetFactor:-5});const rw=WK-WA-.5;for(let a=7;a<topW-4;a+=12.9){const c=P((WA+WK)/2,a+.9);const rug=add(new T3.Mesh(new T3.PlaneGeometry(1.8,rw),inM),false,true);rug.rotation.set(-Math.PI/2,0,ang);rug.position.set(c[0],MAP.height(c[0],c[1])+FH+.015,c[1])}}
  for(let a=10;a<topW;a+=22){const p=P((WK+WC)/2,a);const bin=add(new T3.Mesh(new T3.CylinderGeometry(.24,.2,.75,12),M('#2f8a4a',.5)));bin.position.set(p[0],MAP.height(p[0],p[1])+.52,p[1])}
  // ---------- east footpath (Aug 2023 photo) ----------
  box(EC+.08,.5,topE,.16,FH+.02,M('#cfcac0'));                         // light concrete kerb
  strip(EC+.16,EA,.5,topE,slabM,FH,'path','#c9c4b8');strip(EA,EW,.5,topE,slabM,FH);addFloor(quad(EC+.16,EW,.5,topE),FH);
  {const km=M('#cfcac0');/* (west footpath's gate-end kerb face removed - user: it showed as a grey slab under the left gate from outside) */box((EC+EW)/2,.42,.5,EW-EC,FH+.02,km);box((WW+WK)/2,topW,topW+.08,WK-WW,FH+.02,km);box((EC+EW)/2,topE,topE+.08,EW-EC,FH+.02,km)}   // kerb faces at the footpath ends
  // ---------- amenity strips: bench -> flowers -> raised brick tree platform -> flowers -> bench ----------
  const benchCols=['#e2b32a','#7a1f2b','#1f3a6b'];let bi=0;const T=[],flowers=[];const MOD=8.6;
  const coveredBench=(lat,a,face,col)=>{const c=P(lat,a);const g=new T3.Group();g.position.set(c[0],MAP.height(c[0],c[1])+FH+.02,c[1]);g.rotation.y=face;WORLD.add(g);
    const paint=M(col,.45,{metalness:.25}),slat=M(col,.6),roofM=M(col,.5,{metalness:.2});
    for(const[x,z]of[[-1.3,-.32],[1.3,-.32],[-1.3,.28],[1.3,.28]]){const p=new T3.Mesh(new T3.BoxGeometry(.08,2.05,.08),paint);p.position.set(x,1.02,z);g.add(p)}
    for(let k=0;k<4;k++){const s=new T3.Mesh(new T3.BoxGeometry(2.6,.04,.11),slat);s.position.set(0,.46,-.18+k*.13);g.add(s)}
    for(let k=0;k<3;k++){const s=new T3.Mesh(new T3.BoxGeometry(2.6,.1,.035),slat);s.position.set(0,.62+k*.15,-.3);s.rotation.x=-.12;g.add(s)}
    for(const x of[-1.3,1.3]){const arm=new T3.Mesh(new T3.BoxGeometry(.06,.05,.6),paint);arm.position.set(x,.68,-.02);g.add(arm)}
    const roof=new T3.Mesh(new T3.BoxGeometry(2.9,.06,1.05),roofM);roof.position.set(0,2.1,-.02);roof.rotation.x=-.16;g.add(roof);
    const fascia=new T3.Mesh(new T3.BoxGeometry(2.9,.16,.04),paint);fascia.position.set(0,2.03,.48);g.add(fascia);
    g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});const bb=(u,v)=>[c[0]+d[0]*u+e[0]*v*(face===faceE?1:-1),c[1]+d[1]*u+e[1]*v*(face===faceE?1:-1)];COLL.push({poly:[bb(-1.4,-.45),bb(1.4,-.45),bb(1.4,.4),bb(-1.4,.4)],h:MAP.height(c[0],c[1])+2.3})};
  const platform=(lat,a,w,kind,s)=>{const b=box(lat,a-.7,a+.7,w,.58,brick,FH);
    const c=P(lat,a);const top=add(new T3.Mesh(new T3.PlaneGeometry(1.25,w-.2),soilM),false,true);top.rotation.set(-Math.PI/2,0,ang);top.position.set(c[0],MAP.height(c[0],c[1])+FH+.59,c[1]);
    T.push({x:c[0],z:c[1],s,k:kind});COLL.push({cx:c[0],cz:c[1],r:Math.max(.9,w/2)})};
  const HEADS=[],MOUNDS=[];const headCol=k=>k<.42?'#c8237f':k<.62?'#e866a6':k<.9?'#f2c21c':'#d8342a';
  const patch=(lat,a,len,w)=>{box(lat,a,a+len,w,.42,brick,FH);box(lat,a-.02,a+len+.02,w+.04,.05,M('#9d5a46',.9),FH+.42);
    const c=P(lat,a+len/2);const soil=add(new T3.Mesh(new T3.PlaneGeometry(len-.12,w-.12),soilM),false,true);soil.rotation.set(-Math.PI/2,0,ang);soil.position.set(c[0],MAP.height(c[0],c[1])+FH+.43,c[1]);
    MOUNDS.push({c,len,w,y:MAP.height(c[0],c[1])+FH+.43});
    // flowers grouped in drifts: magenta/pink dominant with a yellow mass and a few red, dense (~140 heads per square metre)
    const n=Math.round(len*w*140);for(let k=0;k<n;k++){const u=(hash2(k,a*10|0,11)-.5),v=(hash2(k,a*10|0,12)-.5);const r=Math.hypot(u*2,v*2);if(r>1.04)continue;
      const drift=(u+.5)<.38?'y':(u+.5)>.9?'r':'m';const pick=drift==='y'?.75:drift==='r'?(hash2(k,3,3)<.6?.95:.3):hash2(k,4,4)*.6;
      const hgt=.26*(1-r*r)+.05+hash2(k,5,5)*.05;const spill=r>.85?-.06:0;
      HEADS.push({p:P(lat+v*(w+.12),a+len/2+u*(len+.1)),y:MAP.height(c[0],c[1])+FH+.43+hgt+spill,col:headCol(pick)})}};
  // module (8.6 m): tree platform | bench (2.9 m) | tree platform | flower patch
  const runStrip=(lat,w,a0,a1,face,treeKind,treeS)=>{const pw=Math.min(1.5,w-.1);for(let a=a0;a+MOD<=a1+.1;a+=MOD){platform(lat,a+.75,pw,treeKind,treeS);coveredBench(lat,a+3.1,face,benchCols[bi++%3]);platform(lat,a+5.45,pw,treeKind,treeS);patch(lat,a+6.35,2.1,w-.25)}};
  runStrip((WW+WA)/2,WA-WW,1.2,topW-2,faceE,'plum',.4);
  runStrip((EA+EW)/2,EW-EA,1.2,topE-1,faceW,'chinar',.36);
  // ---------- top of the boulevard, along the campus boundary wall (single wall, no second wall in front of it) ----------
  // Part A, west corner -> green gate (2023 vlog 1:50-2:25): the footpath pattern (tree platform | bench | tree platform | flower bed) under
  //   maroon sheet roofs on green steel posts, two steel pipes on the wall top, cars parked nose-in across the yard.
  // Part B, the gated footpath from the green gate eastwards (2025 guest vlog 1:00-1:40 + Apr 2021 photo): an ID-check post (green sheet-metal
  //   guard cabin with a window, red stool) and a green sliding door at its start; then a high roof on green posts with orange-yellow trusses and
  //   ceiling fans, chain-link fence on the wall top, murals, red benches, flower beds and brick planters against the wall, grey concrete floor with
  //   black-and-white checker panels and stepping-stone circles, low railing on the bus side, green bins; at its end the white barred gate under a
  //   blue board, beside the Administration Block, whose counter windows open onto the footpath.
  {const S0=[-129.9,-22.7],sd=[.965,.263],fn=[-.263,.965];const SF=(u,v)=>[S0[0]+sd[0]*u+fn[0]*v,S0[1]+sd[1]*u+fn[1]*v];const sang=-Math.atan2(sd[1],sd[0]);
   const sFace=(Math.abs(fn[0]+sd[1])<1e-6&&Math.abs(fn[1]-sd[0])<1e-6)?sang:sang+Math.PI;const gy=MAP.height(S0[0],S0[1]);
   const faceTo=(dx,dz)=>Math.atan2(dx,dz),faceMinusU=faceTo(-sd[0],-sd[1]),facePlusV=faceTo(fn[0],fn[1]);
   const ET=EAST_TOP;const den=sd[0]*(-d[1])-sd[1]*(-d[0]);const Lw=((ET[0]-S0[0])*(-d[1])-(ET[1]-S0[1])*(-d[0]))/den;const tF=((ET[0]-S0[0])*sd[1]-(ET[1]-S0[1])*sd[0])/(sd[0]*d[1]-sd[1]*d[0]);
   const PW=2.0,TW=1.2,BW=2.2,SEQ=3*PW+3*(2*TW+2*BW),LB=2.5+SEQ+11,WV=5.8;   // gated footpath: check post + door, 3 x (patch | tree | bench | bench | tree), then the 11 m window stretch
   const FA=FH,FB=.3,H=3.3;        // floor heights (part A matches the boulevard footpaths), roof post height in part B
   const sbox=(u0,u1,v0,v1,h,mat,y0=0)=>{const c=SF((u0+u1)/2,(v0+v1)/2);const m=add(new T3.Mesh(new T3.BoxGeometry(u1-u0,h,Math.abs(v1-v0)),mat));m.position.set(c[0],MAP.height(c[0],c[1])+y0+h/2,c[1]);m.rotation.y=sang;return m};
   const plane=(u,v,y,w,h,mat,face)=>{const c=SF(u,v);const m=add(new T3.Mesh(new T3.PlaneGeometry(w,h),mat),false,true);m.position.set(c[0],gy+y,c[1]);m.rotation.y=face;return m};
   const flat=(u,v,w,dpt,mat,y)=>{const c=SF(u,v);const m=add(new T3.Mesh(new T3.PlaneGeometry(w,dpt),mat),false,true);m.rotation.set(-Math.PI/2,0,sang);m.position.set(c[0],MAP.height(c[0],c[1])+y,c[1]);return m};
   const B0=Lw,B1=Lw+LB,ADM=B1-11;   // the Administration Block forms the wall side from ADM to the end
   // two steel pipes along the top of the boundary wall over part A (part B has the chain-link fence)
   const pipeM=M('#c9ccd0',.35,{metalness:.8});for(const h of[2.5,2.8]){const c=SF(Lw/2,0);const p=add(new T3.Mesh(new T3.CylinderGeometry(.03,.03,Lw,8),pipeM));p.rotation.set(0,sang,Math.PI/2);p.position.set(c[0],gy+h,c[1])}
   for(let u=0;u<=Lw;u+=2.4){const c=SF(u,0);const p=add(new T3.Mesh(new T3.CylinderGeometry(.025,.025,.6,6),pipeM));p.position.set(c[0],gy+2.6,c[1])}
   // flower bed (raised brick, green mound, dense heads), shared by both parts
   const bed=(u0,u1,v0,v1,y0)=>{sbox(u0,u1,v0,v1,.42,brick,y0);sbox(u0-.02,u1+.02,v0-.02,v1+.02,.05,M('#9d5a46',.9),y0+.42);const c=SF((u0+u1)/2,(v0+v1)/2);const len=u1-u0,w=v1-v0;
     flat((u0+u1)/2,(v0+v1)/2,len-.12,w-.12,soilM,y0+.43);MOUNDS.push({c,len,w,y:MAP.height(c[0],c[1])+y0+.43,rot:sang});const n=Math.round(len*w*140);
     for(let k=0;k<n;k++){const uu=hash2(k,u0*10|0,51)-.5,vv=hash2(k,u0*10|0,52)-.5,r=Math.hypot(uu*2,vv*2);if(r>1.04)continue;const pick=(uu+.5)<.38?.75:(uu+.5)>.9?(hash2(k,3,53)<.6?.95:.3):hash2(k,4,54)*.6;
       const p=SF((u0+u1)/2+uu*(len+.1),(v0+v1)/2+vv*(w+.12));HEADS.push({p,y:MAP.height(c[0],c[1])+y0+.43+.26*(1-r*r)+.05+hash2(k,5,55)*.05+(r>.85?-.06:0),col:headCol(pick)})}};
   const bench=(uc,v,y0,len,slatM,frameM)=>{const c=SF(uc,v);const g=new T3.Group();g.position.set(c[0],MAP.height(c[0],c[1])+y0,c[1]);g.rotation.y=sFace;WORLD.add(g);const hl=len/2-.05;
     for(const x of[-hl,hl])for(const z of[-.25,.22]){const l=new T3.Mesh(new T3.BoxGeometry(.06,.46,.06),frameM);l.position.set(x,.23,z);g.add(l)}
     for(let k=0;k<4;k++){const s=new T3.Mesh(new T3.BoxGeometry(len,.04,.11),slatM);s.position.set(0,.46,-.18+k*.13);g.add(s)}
     for(let k=0;k<3;k++){const s=new T3.Mesh(new T3.BoxGeometry(len,.1,.035),slatM);s.position.set(0,.62+k*.15,-.3);s.rotation.x=-.12;g.add(s)}
     for(const x of[-hl,hl]){const b=new T3.Mesh(new T3.BoxGeometry(.06,.55,.06),frameM);b.position.set(x,.72,-.3);g.add(b);const a=new T3.Mesh(new T3.BoxGeometry(.06,.05,.55),frameM);a.position.set(x,.68,-.02);g.add(a)}
     g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});COLL.push({poly:[SF(uc-len/2-.05,v-.4),SF(uc+len/2+.05,v-.4),SF(uc+len/2+.05,v+.4),SF(uc-len/2-.05,v+.4)],h:MAP.height(c[0],c[1])+1.2})};

   // ===== Part A: west corner -> green gate =====
   const A1=Lw-.4,kerbM=M('#cfcac0'),WA2=WV;   /* footpath as wide as the fenced footpath after the ID check (user): 3.55 -> WV; the parking bays moved out with it */
   polyFlat([SF(0,.2),SF(A1,.2),SF(A1,WA2),SF(0,WA2)],slabM,FA);addFloor([SF(0,.2),SF(A1,.2),SF(A1,WA2),SF(0,WA2)],FA);
   sbox(0,A1,WA2-.08,WA2+.08,FA+.04,kerbM);sbox(A1-.08,A1+.02,.2,WA2+.08,FA+.04,kerbM);
   const splat=(uc)=>{sbox(uc-.7,uc+.7,.3,1.7,.58,brick,FA);flat(uc,1.0,1.25,1.2,soilM,FA+.59);const c=SF(uc,1.0);T.push({x:c[0],z:c[1],s:.4,k:'plum'});COLL.push({cx:c[0],cz:c[1],r:.85})};
   const roofA=tinMat('#7a2630'),postA=M('#1d6b4e',.5,{metalness:.4});
   const sroof=(u0,u1)=>{const c=SF((u0+u1)/2,1.8);const g=new T3.Group();g.position.set(c[0],MAP.height(c[0],c[1])+FA-.22,c[1]);g.rotation.y=sFace;WORLD.add(g);
     const r=new T3.Mesh(new T3.BoxGeometry(u1-u0,.06,3.9),roofA);r.position.set(0,2.62,0);r.rotation.x=.08;g.add(r);const fas=new T3.Mesh(new T3.BoxGeometry(u1-u0,.18,.05),M('#7a2630',.6));fas.position.set(0,2.5,1.95);g.add(fas);
     for(const x of[-(u1-u0)/2+.1,(u1-u0)/2-.1]){const p=new T3.Mesh(new T3.BoxGeometry(.1,2.5,.1),postA);p.position.set(x,1.25,1.7);g.add(p)}
     g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});for(const x of[(u0+.1),(u1-.1)]){const pc=SF(x,3.5);COLL.push({cx:pc[0],cz:pc[1],r:.12})}};
   const colsA=['#7a1f2b','#e2b32a','#1f3a6b'];let kA=0;const benchA=(uc)=>{const col=colsA[kA++%3];const paint=M(col,.45,{metalness:.25});bench(uc,1.0,FA+.02,2.6,paint,paint)};
   for(let u=.5;u+8.6<=A1-.3;u+=8.6){splat(u+.75);benchA(u+3.1);splat(u+5.45);bed(u+6.35,u+8.45,.3,1.6,FA)}
   {const u=.5+8.6*Math.floor((A1-.8)/8.6);if(A1-u>4.5){splat(u+.75);benchA(u+3.1)}}
   // one continuous maroon roof over the whole widened footpath (user): from the wall out to its new outer edge, green steel posts along that edge every ~3 m
   {const u0=.3,u1=A1-.05,L=u1-u0,v0=.1,v1=WA2+.2,cv=(v0+v1)/2,D=v1-v0,SL=.05,c=SF((u0+u1)/2,cv),RY=.22+2.4*1.6;const g=new T3.Group();g.position.set(c[0],MAP.height(c[0],c[1])+FA-.22,c[1]);g.rotation.y=sFace;WORLD.add(g);   /* RY: clearance over the footpath 2.4 -> 3.84 m (+60%, user) */
    const r=new T3.Mesh(new T3.BoxGeometry(L,.06,D),roofA);r.position.set(0,RY,0);r.rotation.x=SL;g.add(r);
    const fas=new T3.Mesh(new T3.BoxGeometry(L,.18,.05),M('#7a2630',.6));fas.position.set(0,RY-D/2*SL-.08,D/2);g.add(fas);
    const pz=(WA2-.15)-cv,ph=RY-pz*SL-.02,n=Math.ceil(L/3);for(let k=0;k<=n;k++){const x=-L/2+.1+k*(L-.2)/n;const p=new T3.Mesh(new T3.BoxGeometry(.1,ph,.1),postA);p.position.set(x,ph/2,pz);g.add(p);
      const w=new T3.Vector3(x,0,pz).applyMatrix4(new T3.Matrix4().makeRotationY(sFace));COLL.push({cx:c[0]+w.x,cz:c[1]+w.z,r:.12})}
    const bm=new T3.Mesh(new T3.BoxGeometry(L,.12,.08),postA);bm.position.set(0,ph-.06,pz);g.add(bm);
    g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}})}
   // concrete yard in front with nose-in parking bays
   polyFlat([SF(-1,WA2+.08),SF(Lw-.2,WA2+.08),SF(Lw-.2,16),SF(-1,16)],MAT.paving,.13);const ym=M('#e8c22e',.6,{polygonOffset:true,polygonOffsetFactor:-6});
   for(let u=1.5;u<Lw-2;u+=2.7)polyFlat([SF(u,3.9+WA2-3.55),SF(u+.12,3.9+WA2-3.55),SF(u+.12,8.6+WA2-3.55),SF(u,8.6+WA2-3.55)],ym,.15);
   const ccols=['#f0f0ee','#c9ccd0','#e8e8e8','#9aa0a6','#f2f2f2','#2b2f33'];for(let i=0;i*2.7+4<Lw-2;i++){if(i===3)continue;const pc=SF(2.85+i*2.7,6.3+WA2-3.55);parkedCar(pc[0],pc[1],Math.atan2(-fn[0],-fn[1]),ccols[i%ccols.length])}

   // ===== Part B: the gated footpath =====
   const concTex=canvasTex(256,256,(g,w,h)=>{speckle(g,w,h,'#bdb7ad',.26,20000,61,2.2);const R=rng(64);for(let i=0;i<2200;i++){const l=110+R()*100|0;g.fillStyle=`rgb(${l},${l-3},${l-7})`;g.beginPath();g.arc(R()*w,R()*h,1+R()*2,0,7);g.fill()}});
   const concM=new T3.MeshStandardMaterial({map:concTex,roughness:.92,polygonOffset:true,polygonOffsetFactor:-3});
   polyFlat([SF(B0,.2),SF(B1,.2),SF(B1,WV),SF(B0,WV)],concM,FB);addFloor([SF(B0,.2),SF(B1,.2),SF(B1,WV),SF(B0,WV)],FB);
   sbox(B0,B1,WV-.06,WV+.1,FB+.04,kerbM);
   // black-and-white checker panels and stepping-stone circles set into the floor (vlog 1:26, 1:37)
   const chkTex=canvasTex(240,240,(g,w,h)=>{for(let i=0;i<6;i++)for(let j=0;j<6;j++){g.fillStyle=(i+j)%2?'#46484c':'#efeee9';g.fillRect(i*40,j*40,40,40);g.strokeStyle='rgba(120,118,112,.5)';g.lineWidth=1.5;g.strokeRect(i*40,j*40,40,40)}});
   const chkM=new T3.MeshStandardMaterial({map:chkTex,roughness:.5,polygonOffset:true,polygonOffsetFactor:-5});
   flat(ADM-6.4,(1.6+WV)/2,2.6,2.5,chkM,FB+.006);   // chessboard tiles, a few metres before the numbered tiles
   {const stM=new T3.MeshStandardMaterial({color:'#3b3d40',roughness:.8,polygonOffset:true,polygonOffsetFactor:-5});const sg=new T3.CircleGeometry(.22,18);const uc=B0+LB*.18;
     for(let k=0;k<7;k++)for(const v of[(1.6+WV)/2-.33,(1.6+WV)/2+.33]){const c=SF(uc-1.8+k*.6+(v>(1.6+WV)/2?.3:0),v);const s=add(new T3.Mesh(sg,stM),false,true);s.rotation.x=-Math.PI/2;s.position.set(c[0],MAP.height(c[0],c[1])+FB+.006,c[1])}}
   /* (the ID-check cabin and sliding door that stood 2 m in along the footpath moved onto the short green gate's line - user; built with the gate below) */
   const uD=B0+2.3;   /* layout anchor for the rest of the gated footpath (where the old sliding door stood) */
   // wall side: murals, red benches, flower beds, brick planters (repeating), wall-top chain-link fence
   const muralTex=(k)=>canvasTex(768,384,(g,w,h)=>{const sky=g.createLinearGradient(0,0,0,h*.6);sky.addColorStop(0,k?'#7fb3d8':'#9cc8e6');sky.addColorStop(1,'#e6eef0');g.fillStyle=sky;g.fillRect(0,0,w,h);
     g.fillStyle=k?'#7b8f9e':'#8a9aa8';g.beginPath();g.moveTo(0,h*.45);for(let x=0;x<=w;x+=48)g.lineTo(x,h*.42-Math.abs(Math.sin(x*.011+k))*70);g.lineTo(w,h*.5);g.lineTo(0,h*.5);g.fill();
     g.fillStyle='#f4f6f8';g.beginPath();for(let x=0;x<=w;x+=48){const y=h*.42-Math.abs(Math.sin(x*.011+k))*70;if(y<h*.3){g.moveTo(x-14,y+14);g.lineTo(x,y);g.lineTo(x+14,y+14)}}g.fill();
     g.fillStyle='#2f5f3a';for(let x=-20;x<w;x+=34){g.beginPath();g.ellipse(x,h*.5,26,18+((x*7)%13),0,0,7);g.fill()}
     const wat=g.createLinearGradient(0,h*.52,0,h);wat.addColorStop(0,'#4f86a8');wat.addColorStop(1,'#2d5a78');g.fillStyle=wat;g.fillRect(0,h*.52,w,h*.48);
     g.strokeStyle='rgba(255,255,255,.25)';g.lineWidth=2;for(let y=h*.58;y<h;y+=14){g.beginPath();g.moveTo(0,y);g.lineTo(w,y+4);g.stroke()}
     if(!k){// houseboat
       g.fillStyle='#6b3e22';g.fillRect(90,h*.6,330,40);g.fillStyle='#c98a4a';g.fillRect(110,h*.47,290,52);g.fillStyle='#8a5a32';g.beginPath();g.moveTo(100,h*.47);g.lineTo(255,h*.36);g.lineTo(410,h*.47);g.fill();
       g.fillStyle='#f2e3c4';for(let x=125;x<390;x+=36)g.fillRect(x,h*.5,22,26);g.fillStyle='#d8342a';g.fillRect(110,h*.47+50,290,6)}
     // shikaras with boatmen
     const shik=(x,y,s,c)=>{g.fillStyle='#5a3218';g.beginPath();g.moveTo(x-90*s,y);g.quadraticCurveTo(x,y+26*s,x+90*s,y-14*s);g.lineTo(x+70*s,y);g.quadraticCurveTo(x,y+12*s,x-90*s,y);g.fill();
       g.fillStyle=c;g.fillRect(x-40*s,y-46*s,70*s,40*s);g.fillStyle='#f2c14a';g.fillRect(x-44*s,y-50*s,78*s,8*s);g.fillStyle='#2a2a2a';g.beginPath();g.arc(x+58*s,y-34*s,8*s,0,7);g.fill();g.fillRect(x+52*s,y-26*s,12*s,24*s);
       g.strokeStyle='#3a2a1a';g.lineWidth=4*s;g.beginPath();g.moveTo(x+66*s,y-24*s);g.lineTo(x+86*s,y+18*s);g.stroke()};
     if(k){shik(220,h*.72,1.3,'#d8342a');shik(540,h*.8,1.1,'#2f7fd0');g.fillStyle='#3a6a2a';g.fillRect(600,h*.2,18,h*.32);g.fillStyle='#4f8a3a';g.beginPath();g.ellipse(609,h*.2,60,46,0,0,7);g.fill()}else shik(600,h*.78,1.1,'#e46a2a');
     g.strokeStyle='#6b4a2a';g.lineWidth=14;g.strokeRect(0,0,w,h)});
   const murals=[new T3.MeshStandardMaterial({map:muralTex(0),roughness:.75}),new T3.MeshStandardMaterial({map:muralTex(1),roughness:.75})];
   const redM=M('#b3262c',.5,{metalness:.2}),redF=M('#7a1a1e',.45,{metalness:.35}),shrub=M('#3f7a34',.95);let mk=0;
   // wall side (2025 guest vlog 1:10-1:40). Entering past the ID check, on the left: fenced flower patch | tree in a raised brick platform | bench |
   //   bench | tree in a raised brick platform | fenced flower patch | ... three pairs of benches in all (yellow, maroon, maroon), a big photo mural above each pair,
   //   a bracket fan on the wall, and the old trees' trunks twisting up the posts that stand in the tree platforms
   const yelS=M('#e9b41d',.55),yelF=M('#d9a514',.45,{metalness:.3}),marS=M('#7a1f2b',.55),marF=M('#5e1620',.45,{metalness:.3}),greenR=M('#2f8a5e',.4,{metalness:.5}),postW=M('#24345e',.45,{metalness:.4}),beamM=M('#e09a2a',.45,{metalness:.35});
   const TREEU=[],WALL_END=ADM-.05;
   const sportsTex=canvasTex(1024,384,(g,w,h)=>{const sky=g.createLinearGradient(0,0,0,h*.45);sky.addColorStop(0,'#c9d9e2');sky.addColorStop(1,'#eef2ee');g.fillStyle=sky;g.fillRect(0,0,w,h);
     g.fillStyle='#4f7a4a';for(let x=0;x<w;x+=40){g.beginPath();g.ellipse(x,h*.38,34,30+(x*13)%20,0,0,7);g.fill()}g.fillStyle='#6f9a5e';g.fillRect(0,h*.42,w,h*.58);
     g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=5;for(const k of[0,1]){g.beginPath();g.moveTo(w*.15+k*90,h);g.quadraticCurveTo(w*.5+k*60,h*.55,w,h*.5+k*30);g.stroke()}
     const R=rng(91);const kit=['#f4f4f4','#d8342a','#2f5fb8','#1d1d1d','#f2c14a'];
     for(let i=0;i<22;i++){const x=40+R()*w*.92,yb=h*.55+R()*h*.4,s=.55+(yb/h)*.9;g.fillStyle='#e8bf9a';g.beginPath();g.arc(x,yb-118*s,11*s,0,7);g.fill();g.fillStyle='#2a1c14';g.beginPath();g.arc(x,yb-123*s,11*s,Math.PI,0);g.fill();
       g.fillStyle=kit[i%kit.length];g.fillRect(x-14*s,yb-106*s,28*s,46*s);g.fillStyle=i%3?'#f4f4f4':'#1f2a44';g.fillRect(x-13*s,yb-60*s,11*s,52*s);g.fillRect(x+2*s,yb-60*s,11*s,48*s);
       g.strokeStyle=kit[i%kit.length];g.lineWidth=7*s;g.lineCap='round';g.beginPath();g.moveTo(x-12*s,yb-100*s);g.lineTo(x-24*s,yb-74*s);g.moveTo(x+12*s,yb-100*s);g.lineTo(x+22*s,yb-80*s);g.stroke()}
     g.fillStyle='#f2c21c';g.fillRect(0,0,330,56);g.fillStyle='#1d1d1d';g.font='700 38px Figtree, Arial, sans-serif';g.fillText('Cross Country Run',14,42);g.strokeStyle='#f4f4f0';g.lineWidth=10;g.strokeRect(0,0,w,h)});
   const muralMats=[new T3.MeshStandardMaterial({map:sportsTex,roughness:.7}),murals[0],murals[1]];
   const fencedPatch=(u0,u1)=>{const len=u1-u0,w=1.25;sbox(u0,u1,.3,1.6,.18,brick,FB);flat((u0+u1)/2,.95,len-.1,w-.05,soilM,FB+.185);
     const n=Math.round(len*w*60);for(let k=0;k<n;k++){const uu=hash2(k,u0*10|0,85),vv=hash2(k,u0*10|0,86);const p=SF(u0+.1+uu*(len-.2),.38+vv*(w-.1));HEADS.push({p,y:gy+FB+.3+hash2(k,u0*10|0,87)*.22,col:headCol(hash2(k,u0*10|0,88))})}
     for(let k=0;k<Math.round(len*2.5);k++){const p=SF(u0+.25+hash2(k,u0*10|0,89)*(len-.5),.5+hash2(k,u0*10|0,90)*.9);const m=add(new T3.Mesh(new T3.SphereGeometry(.2,9,7),shrub));m.scale.set(1.2,.7,1.2);m.position.set(p[0],gy+FB+.27,p[1])}
     const c=SF((u0+u1)/2,1.66);for(const y of[.38,.68]){const r=add(new T3.Mesh(new T3.CylinderGeometry(.018,.018,len-.06,6),greenR));r.rotation.set(0,sang,Math.PI/2);r.position.set(c[0],gy+FB+y,c[1])}
     const np=Math.max(2,Math.round(len/.8)+1);for(let k=0;k<np;k++){const p=SF(u0+.03+(len-.06)*k/(np-1),1.66);const m=add(new T3.Mesh(new T3.CylinderGeometry(.018,.018,.7,6),greenR));m.position.set(p[0],gy+FB+.35,p[1])}
     COLL.push({poly:[SF(u0,.3),SF(u1,.3),SF(u1,1.7),SF(u0,1.7)],h:gy+FB+.75})};
   const treePlat=(u0,u1,corner)=>{const uc=(u0+u1)/2;sbox(u0,u1,.3,1.6,.58,brick,FB);flat(uc,.95,u1-u0-.15,1.15,soilM,FB+.59);COLL.push({poly:[SF(u0,.3),SF(u1,.3),SF(u1,1.6),SF(u0,1.6)],h:gy+FB+.6});
     if(corner){TREEU.push({u:u1-.28,v:1.3,post:false});return}const pc=SF(uc,.55);const post=add(new T3.Mesh(new T3.BoxGeometry(.1,H,.1),postW));post.position.set(pc[0],gy+FB+H/2,pc[1]);post.castShadow=true;TREEU.push({u:uc,v:.55,post:true})};
   const wallFan=(u)=>{const c=SF(u,.4);const g=new T3.Group();g.position.set(c[0],gy+FB+H-.55,c[1]);g.rotation.y=facePlusV;g.scale.setScalar(1.35);WORLD.add(g);const wm=M('#ecebe6',.5);
     const br=new T3.Mesh(new T3.BoxGeometry(.08,.08,.22),M('#9aa0a6',.4,{metalness:.6}));br.position.z=-.11;g.add(br);const mo=new T3.Mesh(new T3.CylinderGeometry(.09,.1,.16,14),wm);mo.rotation.x=Math.PI/2;mo.position.z=.02;g.add(mo);
     const head=new T3.Group();head.position.z=.12;head.rotation.x=.4;g.add(head);for(const z of[0,.06]){const grl=new T3.Mesh(new T3.TorusGeometry(.24,.012,6,24),wm);grl.position.z=z;head.add(grl)}
     for(let k=0;k<8;k++){const sp=new T3.Mesh(new T3.BoxGeometry(.008,.48,.008),wm);sp.rotation.z=k*Math.PI/8;sp.position.z=.065;head.add(sp)}
     for(let k=0;k<3;k++){const b=new T3.Mesh(new T3.BoxGeometry(.2,.08,.01),M('#d8d6cf',.5));const a=k*2.094;b.position.set(Math.cos(a)*.11,Math.sin(a)*.11,.03);b.rotation.z=a;head.add(b)}};
   {let u=uD+.2;for(let p=0;p<3;p++){fencedPatch(u,u+PW);u+=PW;treePlat(u,u+TW);u+=TW;const b0=u,[bS,bF]=p===0?[yelS,yelF]:[marS,marF];bench(u+BW/2,.95,FB+.02,BW,bS,bF);u+=BW;bench(u+BW/2,.95,FB+.02,BW,bS,bF);u+=BW;   // pairs: yellow, maroon, maroon
       if(p===2)TREEU.push({u:b0+BW,v:1.62,post:false,base:0});   // last pair only: an old twisted tree growing from the floor in front of the benches, right between them (photo)
       const mc=b0+BW,mw=Math.min(4.2,2*(WALL_END-mc));if(mw>1)plane(mc,.215,FB+2.1,mw,1.6,muralMats[p%3],facePlusV);wallFan(b0+.35);treePlat(u,u+TW);u+=TW}}
   sbox(uD,ADM,.5,.6,.1,beamM,FB+H-.1);   // wall-side beam carrying the trusses between the posts
   {const u0=54.55,u1=ADM+.1;const bw=new T3.MeshStandardMaterial({map:TEX.brick,roughness:.9});const m=sbox(u0,u1,-.2,.2,2.3,bw,0);const uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(u1-u0)/1.2,uv.getY(i)*2.3/.9);
    sbox(u0,u1,-.22,.22,.06,MAT.white,2.3);COLL.push({seg:[...SF(u0,0),...SF(u1,0)],r:.25,h:gy+2.4})}   // wall continues from the boundary corner to the block, no gap
   {const clTex=canvasTex(128,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.strokeStyle='#fff';g.lineWidth=5;for(let i=-w;i<w*2;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i+h,h);g.stroke();g.beginPath();g.moveTo(i,h);g.lineTo(i+h,0);g.stroke()}});
     const clM=new T3.MeshStandardMaterial({color:'#6f8a78',map:clTex,alphaTest:.45,side:T3.DoubleSide,roughness:.6,metalness:.5});const L=ADM-B0,hh=FB+H-2.35;const cg=new T3.PlaneGeometry(L,hh);{const uv=cg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*L/.45,uv.getY(i)*hh/.45)}
     const c=SF((B0+ADM)/2,0);const cl=add(new T3.Mesh(cg,clM),false,false);cl.position.set(c[0],gy+2.33+hh/2,c[1]);cl.rotation.y=sang;
     const pm=M('#2f6b4a',.5,{metalness:.5});for(let u=B0;u<=ADM+.01;u+=2.5){const p=SF(u,0);const m=add(new T3.Mesh(new T3.CylinderGeometry(.03,.03,hh,6),pm));m.position.set(p[0],gy+2.33+hh/2,p[1])}}
   // high roof: green posts both sides, orange-yellow trusses, sheets green then red, ceiling fans
   const postR=M('#7a2230',.45,{metalness:.35}),postM=M('#1f7a55',.45,{metalness:.4}),steel=M('#e09a2a',.45,{metalness:.35});
   for(let u=B0;u<=B1+.01;u+=3){for(const v of[WV-.25]){const pc=SF(u,v);const post=add(new T3.Mesh(new T3.BoxGeometry(.1,H,.1),v>1&&u>ADM-9?postR:postM));post.position.set(pc[0],gy+FB+H/2,pc[1]);COLL.push({cx:pc[0],cz:pc[1],r:.09})}
     const g=new T3.Group();const tc=SF(u,WV/2-.05);g.position.set(tc[0],gy+FB,tc[1]);g.rotation.y=sFace+Math.PI/2;WORLD.add(g);const span=WV+.2;
     const bot=new T3.Mesh(new T3.BoxGeometry(span,.06,.06),steel);bot.position.set(0,H-.05,0);g.add(bot);const top=new T3.Mesh(new T3.BoxGeometry(span+.3,.07,.07),steel);top.position.set(0,H+.25,0);top.rotation.z=-.07;g.add(top);
     for(let k=-2;k<=2;k++){const di=new T3.Mesh(new T3.BoxGeometry(.04,.32,.04),steel);di.position.set(k*span/5,H+.1,0);di.rotation.z=(k%2?.5:-.5);g.add(di)}g.traverse(m=>{if(m.isMesh)m.castShadow=true})}
   // old creeper trunks twisted around the wall-side posts (2025 vlog frame): two or three woody stems spiral up each post from the bed by the wall,
   //   thin aerial strands hang down, and the foliage spreads along the roof edge and over the chain-link fence
   {const bark=M('#5b3e2c',.95),barkL=M('#6f4d36',.95),leafM=M('#4c7a38',.9),leafD=M('#3b6530',.9);const leafG=new T3.IcosahedronGeometry(.32,1);
     for(const TT of TREEU){const u=TT.u,pc=SF(u,TT.v),y0=gy+FB,yb=y0+(TT.base!==undefined?TT.base:.6),seed=Math.round(u*10);
       const nS=2+(hash2(seed,1,71)<.5?1:0);
       for(let k=0;k<nS;k++){const ph=hash2(seed,k,72)*6.28,turns=1.6+hash2(seed,k,73)*1.4,dir=k%2?1:-1,r0=TT.post?.09+k*.03:.03+k*.012,thick=.078-k*.016;const pts=[];
         // the stem starts in the soil by the wall a little away from the post, wraps the post, and leans onto the truss at the top
         const spr=TT.post?.6:.14,sx=pc[0]+fn[0]*(-.05)+sd[0]*(hash2(seed,k,74)-.5)*spr,sz=pc[1]+fn[1]*(-.05)+sd[1]*(hash2(seed,k,74)-.5)*spr;pts.push(new V3(sx,yb-.05,sz));
         for(let i=1;i<=24;i++){const t=i/24,a=ph+dir*t*turns*6.28,rr=r0+.02*Math.sin(t*9+k);pts.push(new V3(pc[0]+Math.cos(a)*rr,yb+.1+t*(H-.8),pc[1]+Math.sin(a)*rr))}
         const top=SF(u+(hash2(seed,k,75)-.5)*1.6,.6+hash2(seed,k,76)*1.2);pts.push(new V3(top[0],y0+H+.05,top[1]));
         const tube=add(new T3.Mesh(new T3.TubeGeometry(new T3.CatmullRomCurve3(pts),90,thick,7,false),k?barkL:bark));tube.castShadow=true}
       // a side branch arching off along the wall, and hanging aerial strands
       {const a=SF(u,.35),b=SF(u+1.3*(hash2(seed,3,77)<.5?1:-1),.25);const cur=new T3.QuadraticBezierCurve3(new V3(a[0],y0+1.9,a[1]),new V3((a[0]+b[0])/2,y0+2.6,(a[1]+b[1])/2),new V3(b[0],y0+2.25,b[1]));
         add(new T3.Mesh(new T3.TubeGeometry(cur,20,.03,6,false),bark))}
       for(let j=0;j<3;j++){const h0=SF(u+(hash2(seed,j,78)-.5)*1.8,.4+hash2(seed,j,79)*.9),len=.6+hash2(seed,j,80)*1.1;const st=add(new T3.Mesh(new T3.CylinderGeometry(.006,.008,len,4),barkL));st.position.set(h0[0],y0+H-.05-len/2,h0[1])}
       // foliage along the roof edge above the wall and spilling over the chain-link
       for(let j=0;j<5;j++){const lp=SF(u+(hash2(seed,j,81)-.5)*2.6,-.25+hash2(seed,j,82)*.9);const m=add(new T3.Mesh(leafG,j%2?leafM:leafD));const s=.8+hash2(seed,j,83)*.7;m.scale.set(s*1.3,s*.75,s);m.position.set(lp[0],y0+H+.35+hash2(seed,j,84)*.5,lp[1]);m.castShadow=true}
       COLL.push({cx:pc[0],cz:pc[1],r:.2})}}
   const roofCols=['#2f7a6a','#2f7a6a','#a8322c'];
   for(let i=0;i<3;i++){const u0=B0+i*LB/3,u1=B0+(i+1)*LB/3;const c=SF((u0+u1)/2,WV/2-.05);const g=new T3.Group();g.position.set(c[0],gy+FB,c[1]);g.rotation.y=sFace;WORLD.add(g);
     const r=new T3.Mesh(new T3.BoxGeometry(u1-u0+.02,.05,WV+.7),tinMat(roofCols[i]));r.position.set(0,H+.36,0);r.rotation.x=.07;r.castShadow=true;r.receiveShadow=true;g.add(r);
     for(let j=0;j<Math.floor(u1-u0);j++){const pl=new T3.Mesh(new T3.BoxGeometry(.05,.05,WV+.5),steel);pl.position.set(-(u1-u0)/2+j+.5,H+.3,0);pl.rotation.x=.07;g.add(pl)}}
   {const fanM=M('#f2f2ee',.5),bladeM=M('#e8e6de',.55);for(let u=B0+4.5;u<B0;u+=6){const fc=SF(u,WV/2);const g=new T3.Group();g.position.set(fc[0],gy+FB+H-.05,fc[1]);WORLD.add(g);
     const rod=new T3.Mesh(new T3.CylinderGeometry(.015,.015,.4,6),fanM);rod.position.y=-.2;g.add(rod);const mo=new T3.Mesh(new T3.CylinderGeometry(.13,.13,.12,14),fanM);mo.position.y=-.45;g.add(mo);
     for(let k=0;k<3;k++){const b=new T3.Mesh(new T3.BoxGeometry(.6,.012,.11),bladeM);const a=k*2.094+u;b.position.set(Math.cos(a)*.38,-.47,Math.sin(a)*.38);b.rotation.y=-a;g.add(b)}}}
   // low railing on the bus side: maroon bars between green rails, one opening to the buses; green bins
   // railing on the bus side: three horizontal green pipes on green posts (photos), one opening to the buses
   const grail=M('#2f8a5e',.4,{metalness:.5});const gap=B0+6;
   for(const[u0,u1]of[[uD+.15,gap-.8],[gap+.8,B1]]){const c=SF((u0+u1)/2,WV-.02);
     for(const y of[.38,.72,1.06]){const m=add(new T3.Mesh(new T3.CylinderGeometry(.026,.026,u1-u0,8),grail));m.rotation.set(0,sang,Math.PI/2);m.position.set(c[0],gy+FB+y,c[1])}
     const n=Math.max(1,Math.round((u1-u0)/1.5));for(let k=0;k<=n;k++){const p=SF(u0+(u1-u0)*k/n,WV-.02);const m=add(new T3.Mesh(new T3.CylinderGeometry(.025,.025,1.08,6),grail));m.position.set(p[0],gy+FB+.54,p[1])}
     COLL.push({seg:[...SF(u0,WV),...SF(u1,WV)],r:.08,h:gy+FB+1.2})}
   for(let u=uD+3.5;u<B1-2;u+=9){const p=SF(u,WV-.45);const bin=add(new T3.Mesh(new T3.CylinderGeometry(.24,.2,.75,12),M('#2f8a4a',.5)));bin.position.set(p[0],gy+FB+.38,p[1]);COLL.push({cx:p[0],cz:p[1],r:.26})}
   // the end, matched to a March 2020 photo looking along it: the Administration Block forms the wall side for the last 11 m. Its ground floor is a
   //   red-brick dado with a grey sill under a continuous band of brown wooden many-paned windows (the counter windows onto the footpath), yellow
   //   wooden benches below them, a yellow post where the band starts, exposed-aggregate floor with a smooth panel stencilled 10 / 20, and at the end a
   //   red-brick pillar and a tall maroon vertical-bar fence across the footpath, with a wall fan and a TV screen up under the roof.
   {const vF=.25,vB=.45;polyBuilding({name:'Administration Block',poly:[SF(ADM,-8),SF(B1+3,-8),SF(B1+3,vF),SF(ADM,vF)],floors:2,style:'dpsmain',roof:DPS_PAL.pink,simplify:false,inset:3});   // red sheet roof (satellite)
     const bk=dpsBrickMat(1.2,.9);const brickBox=(u0,u1,v0,v1,y0,h)=>{const m=sbox(u0,u1,v0,v1,h,bk,y0);const g=m.geometry,uv=g.attributes.uv;
       const sx=(u1-u0)/1.2,sy=h/.9;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*sx,uv.getY(i)*sy);return m};
     const U0=ADM,U1=B1-.5,yS=1.0,yT=2.75;
     brickBox(U0,U1,vF,vB,FB,yS);brickBox(U0,U1,vF,vB-.05,FB+yT,FB+H-yT+.2-FB);
          // window band, drawn from the front elevation the user supplied (wooden_windows_front_elevation_v7): wooden posts between alternating units —
     //   an opening window (two small top lights, a transom, two columns of framed sashes split by a mid rail, brass handles) and a narrower fixed
     //   glass section (top lights, transom, four tall panes) — ending with an opening window: three opening windows and two glass sections across the band. In every opening window the lower-left sash stands open
     //   outward, showing a desk inside with a computer monitor turned towards the side wall. Dark-wood sill strip and a cream concrete sill below.
     const wa=U0+.14,wb=U1-.04,L=wb-wa,hB=yT-yS-.07,pxM=hB/152;const kU=3,PXW=132*kU-48,sxM=L/PXW;   // exactly three opening windows with two fixed glass sections between them, across the whole band
     const winTex=canvasTex(Math.min(4096,Math.round(L/hB*456)),456,(g,w,h)=>{g.scale(w/PXW,h/152);const R=(x,y,ww,hh,c)=>{g.fillStyle=c;g.fillRect(x,y,ww,hh)};const GL='rgba(150,175,185,.16)';const SR=(x,y,ww,hh,c,s,lw)=>{if(c===GL)g.clearRect(x,y,ww,hh);R(x,y,ww,hh,c);g.strokeStyle=s;g.lineWidth=lw;g.strokeRect(x,y,ww,hh)};
       const refl=(pts,c)=>{g.globalAlpha=.32;g.fillStyle=c;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();g.globalAlpha=1};
       const openL=(x,y)=>{R(x,y,32,51,'#1F1A16');R(x,y,32,3,'#120F0C');g.globalAlpha=.2;g.fillStyle='#3E86C2';g.beginPath();g.moveTo(x+19,y+9);g.lineTo(x,y+4);g.lineTo(x,y+36);g.lineTo(x+19,y+31);g.fill();g.globalAlpha=1;
         R(x,y+38,32,13,'#4A3322');R(x,y+37,32,2,'#6B4A30');g.fillStyle='#2E2E2E';g.beginPath();g.moveTo(x+20.5,y+13);g.lineTo(x+26,y+15.5);g.lineTo(x+26,y+26);g.lineTo(x+20.5,y+28.5);g.fill();
         R(x+18.5,y+9,2.5,23,'#121212');g.globalAlpha=.8;R(x+17.8,y+10,.8,21,'#4F92CC');g.globalAlpha=1;R(x+23.5,y+24,2,10,'#3A3A3A');R(x+16,y+34,13,3,'#2A2A2A');
         g.fillStyle='#D8D8D2';g.beginPath();g.moveTo(x+5,y+37);g.lineTo(x+14,y+37);g.lineTo(x+14,y+35.6);g.lineTo(x+5,y+36.4);g.fill();R(x+2,y+35.6,2.5,1.4,'#D8D8D2')};
       const wp=x=>{R(x,0,72,152,'#B37B43');R(x,28,72,8,'#9A6634');for(const xx of[4,38])SR(x+xx,4,30,22,GL,'#7A4C22',1);
         for(const[xx,yy,hh]of[[2,38,50],[38,38,50],[2,98,51],[38,98,51]])SR(x+xx,yy,32,hh,'#B37B43','#7A4C22',1.5);
         for(const[xx,yy,hh]of[[6,42,42],[42,42,42],[6,102,43],[42,102,43]])SR(x+xx,yy,24,hh,GL,'#7A4C22',1);
         R(x+34,36,4,116,'#7A4C22');R(x,89,72,8,'#8A5829');R(x,95,72,2,'#6E4520');for(const[xx,yy]of[[29,58],[40.5,58],[40.5,119]])R(x+xx,yy,2.5,9,'#E2C98F');
         refl([[x+7,80],[x+16,44],[x+20,44],[x+11,80]],'#5C6569');refl([[x+43,141],[x+52,104],[x+56,104],[x+47,141]],'#5C6569');refl([[x+6,24],[x+14,6],[x+18,6],[x+10,24]],'#5C6569');openL(x+2,98)};
       const gf=x=>{R(x,0,48,152,'#B37B43');R(x,28,48,8,'#9A6634');for(const[xx,yy,ww,hh]of[[4,4,18,22],[26,4,18,22],[4,40,18,47],[26,40,18,47],[4,100,18,48],[26,100,18,48]])SR(x+xx,yy,ww,hh,GL,'#7A4C22',1);
         R(x+22,36,4,116,'#8E5C2D');R(x,89,48,8,'#8A5829');R(x,95,48,2,'#6E4520');refl([[x+6,82],[x+14,42],[x+18,42],[x+10,82]],'#646E72');refl([[x+28,144],[x+36,102],[x+40,102],[x+32,144]],'#646E72');refl([[x+28,24],[x+34,6],[x+38,6],[x+32,24]],'#646E72')};
       let x=0;for(let i=0;i<2*kU-1;i++){R(x,0,6,152,'#8A5829');x+=6;if(i%2===0){wp(x);x+=72}else{gf(x);x+=48}}R(x,0,6,152,'#8A5829')});
     winTex.repeat.set(1,1);
     plane((wa+wb)/2,vB-.1,FB+yS+.07+hB/2,L,hB,new T3.MeshStandardMaterial({map:winTex,roughness:.3,metalness:.1,transparent:true}),facePlusV);
     // the office seen through the glass: cream walls, tube lights, cupboards and notice boards, desks with computers and staff at work
     {const ofTex=canvasTex(Math.min(4096,Math.round(L/hB*456)),456,(g,w,h)=>{const wg=g.createLinearGradient(0,0,0,h);wg.addColorStop(0,'#f1ece0');wg.addColorStop(1,'#d9d0bb');g.fillStyle=wg;g.fillRect(0,0,w,h);
       g.fillStyle='#f8f7f2';g.fillRect(0,0,w,46);g.fillStyle='#c9c2b0';g.fillRect(0,44,w,4);const R=rng(97);
       for(let x=60;x<w;x+=240){g.fillStyle='rgba(255,255,240,.95)';g.fillRect(x,14,150,12);g.fillStyle='rgba(255,255,230,.25)';g.fillRect(x-20,26,190,30)}
       for(let x=30;x<w-160;x+=420+R()*160){if(R()<.5){g.fillStyle='#7a4f2c';g.fillRect(x,96,150,250);g.strokeStyle='#5b3920';g.lineWidth=4;g.strokeRect(x,96,75,250);g.strokeRect(x+75,96,75,250);g.fillStyle='#d9c08a';g.fillRect(x+66,210,6,24);g.fillRect(x+80,210,6,24)}
         else{g.fillStyle='#b58a5a';g.fillRect(x,110,180,120);g.fillStyle='#8a6038';g.lineWidth=6;g.strokeStyle='#8a6038';g.strokeRect(x,110,180,120);for(let k=0;k<6;k++){g.fillStyle=['#fff','#f6e58d','#c7ecee','#fab1a0'][k%4];g.fillRect(x+12+(k%3)*56,124+Math.floor(k/3)*52,40,40)}}}
       g.fillStyle='#ffffff';g.beginPath();g.arc(w*.47,82,22,0,7);g.fill();g.strokeStyle='#333';g.lineWidth=3;g.stroke();g.beginPath();g.moveTo(w*.47,82);g.lineTo(w*.47,68);g.moveTo(w*.47,82);g.lineTo(w*.47+11,86);g.stroke();
       for(let x=20;x<w;x+=300){const dx=x+R()*40;g.fillStyle='#6b4a30';g.fillRect(dx,360,250,16);g.fillStyle='#4a3322';g.fillRect(dx,376,250,80);
         g.fillStyle='#1b1d20';g.fillRect(dx+40,280,90,62);g.fillStyle='#3f86c4';g.fillRect(dx+45,285,80,52);g.fillStyle='#2a2a2a';g.fillRect(dx+80,342,10,18);g.fillRect(dx+62,356,46,5);g.fillStyle='#d8d8d2';g.fillRect(dx+150,352,70,8);
         if(R()<.6){g.fillStyle='#e0b48e';g.beginPath();g.arc(dx+175,300,17,0,7);g.fill();g.fillStyle='#2a1c14';g.beginPath();g.arc(dx+175,294,17,Math.PI,0);g.fill();g.fillStyle=['#2f4f7a','#7a2f3a','#3d6b4a','#555'][Math.floor(R()*4)];g.fillRect(dx+152,318,46,44)}
         g.fillStyle='#222';g.fillRect(dx+170,380,40,8)}});
       plane((wa+wb)/2,vF+.03,FB+yS+.07+hB/2,L,hB,new T3.MeshStandardMaterial({map:ofTex,roughness:.8,emissive:COL('#3a3528'),emissiveIntensity:.35}),facePlusV)}
     const woodH=M('#8A5829',.6),woodS=M('#7A4C22',.6),creamS=M('#EDE7D8',.8);
     sbox(wa-.02,wb,vB-.12,vB+.01,.21,woodH,FB+yT);sbox(wa-.02,wb,vB-.12,vB+.01,.07,woodS,FB+yS);sbox(wa-.04,wb+.02,vF,vB+.13,.09,creamS,FB+yS-.06);
     // the open lower-left sash of every opening window, swung outward past square as in the drawing
     {const sashM=M('#A06C38',.6),gl=M('#9fb4be',.1,{metalness:.3,transparent:true,opacity:.28});for(let i=0;i<kU;i++){const px0=6+i*132+2;const uH=wa+px0*sxM,w=32*sxM,hS=51*pxM,yTop=FB+yT-98*pxM;
       const c=SF(uH,vB-.1);const g=new T3.Group();g.position.set(c[0],gy+yTop-hS,c[1]);g.rotation.y=sang-2.05;WORLD.add(g);
       for(const[x,y,ww,hh]of[[w/2,.025,w,.05],[w/2,hS-.025,w,.05],[.025,hS/2,.05,hS],[w-.025,hS/2,.05,hS]]){const b=new T3.Mesh(new T3.BoxGeometry(ww,hh,.035),sashM);b.position.set(x,y,0);g.add(b)}
       const p=new T3.Mesh(new T3.PlaneGeometry(w-.1,hS-.1),gl);p.position.set(w/2,hS/2,.002);g.add(p);const p2=p.clone();p2.rotation.y=Math.PI;p2.position.z=-.002;g.add(p2);
       const hd=new T3.Mesh(new T3.BoxGeometry(.02,.1,.02),M('#E2C98F',.3,{metalness:.7}));hd.position.set(w-.06,hS/2,.03);g.add(hd)}}
     // yellow post where the window band starts; green notice board on the wall just before it
     {const p=SF(U0+.05,vB+.12);const m=add(new T3.Mesh(new T3.BoxGeometry(.16,H,.16),M('#f2c21c',.5,{metalness:.3})));m.position.set(p[0],gy+FB+H/2,p[1]);COLL.push({cx:p[0],cz:p[1],r:.1})}
     // red-brick pillar at the end, then the exit gate across the footpath (photo): maroon posts and rails with white vertical bars — a narrow left
     //   sliding leaf the full width of the footpath (pedestrian sign on it), slid partly into the brick pillar to leave a gap at the right end;
     //   hand-sanitiser stand and the TV at the left
     //   for one person, where a security guard checks students' ID cards and visitors' passes
     brickBox(U1,B1,vF,1.0,FB,H);COLL.push({poly:[SF(U1,vF),SF(B1,vF),SF(B1,1.0),SF(U1,1.0)],h:gy+FB+H});
     const gv0=1.0,gv1=WV-.05,gvL=2.45,gvG=gv1-.95;
     {const mar=M('#7a1f2b',.5,{metalness:.35}),wht=M('#f1efe8',.5,{metalness:.2});const uG=B1-.2;
       const post=(v,h=2.55)=>{const p=SF(uG,v);const m=add(new T3.Mesh(new T3.BoxGeometry(.12,h,.12),mar));m.position.set(p[0],gy+FB+h/2,p[1])};
       const panel=(u,a,b)=>{for(const y of[.1,1.2,2.3])sbox(u-.05,u+.05,a,b,.07,mar,FB+y);for(let v=a+.09;v<b-.04;v+=.13){const p=SF(u,v);const m=add(new T3.Mesh(new T3.BoxGeometry(.04,2.2,.06),wht));m.position.set(p[0],gy+FB+1.22,p[1])}};
       post(gv1-.06);sbox(uG-.06,uG+.06,gv0-.2,gv1,.1,mar,FB+2.5);   // receiving post at the railing end and the top guide across the whole width
       const la=gv0-(gv1-gvG),lb=gvG-.04;panel(uG,la,lb);for(const v of[la+.04,lb-.04])post(v,2.42);   // ONE sliding leaf as wide as the footpath, slid into the brick pillar to leave a gap at the right
       sbox(uG-.06,uG+.06,la,gv1-.06,.03,M('#5d6266',.4,{metalness:.8}),FB);   // sliding track
       COLL.push({seg:[...SF(uG,gv0),...SF(uG,gvG)],r:.1,h:gy+FB+2.6});
       const signT=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#ffffff';g.fillRect(0,0,w,h);g.strokeStyle='#222';g.lineWidth=8;g.strokeRect(10,10,w-20,h-20);g.fillStyle='#222';g.beginPath();g.arc(140,52,20,0,7);g.fill();
         g.lineCap='round';g.strokeStyle='#222';g.lineWidth=22;g.beginPath();g.moveTo(132,86);g.lineTo(118,150);g.moveTo(118,150);g.lineTo(150,200);g.moveTo(118,150);g.lineTo(88,206);g.moveTo(128,100);g.lineTo(170,130);g.moveTo(128,100);g.lineTo(92,128);g.stroke()});
       plane(uG-.05,(gv0+lb)/2+.4,FB+1.75,.42,.42,new T3.MeshStandardMaterial({map:signT,roughness:.5}),faceMinusU);
       // hand-sanitiser stand in front of the left section
       {const p=SF(uG-.45,gv0+.55),y=gy+FB;const pole=add(new T3.Mesh(new T3.CylinderGeometry(.025,.025,1.1,8),M('#d8d8d4',.4,{metalness:.6})));pole.position.set(p[0],y+.55,p[1]);
         const base=add(new T3.Mesh(new T3.CylinderGeometry(.18,.2,.04,14),M('#d8d8d4',.4,{metalness:.6})));base.position.set(p[0],y+.02,p[1]);
         const box=add(new T3.Mesh(new T3.BoxGeometry(.2,.3,.14),M('#f4f4f2',.4)));box.position.set(p[0],y+1.2,p[1]);box.rotation.y=sang;
         const bt=add(new T3.Mesh(new T3.CylinderGeometry(.05,.05,.18,12),M('#2f8ad6',.2,{transparent:true,opacity:.8})));bt.position.set(p[0],y+1.12,p[1]);COLL.push({cx:p[0],cz:p[1],r:.2})}
       // security guard beside the gap, facing people coming down the footpath
       {const av=makeAvatar({skin:'#d9a988',shirt:'#1e2026',pants:'#2a2b30',hair:'#1d1714'});const p=SF(uG-.75,gvG-.55);av.root.position.set(p[0],gy+FB,p[1]);av.root.rotation.y=faceMinusU;WORLD.add(av.root);
         const ly=new T3.Mesh(new T3.BoxGeometry(.03,.32,.01),M('#2f5fb8',.6));ly.position.set(0,1.28,.16);av.root.add(ly);const card=new T3.Mesh(new T3.BoxGeometry(.07,.1,.01),M('#f4f4f2',.5));card.position.set(0,1.08,.17);av.root.add(card);
         COLL.push({cx:p[0],cz:p[1],r:.32})}}
     // wall fan bracketed high on the window wall near the pillar, and a TV screen hung under the roof
     {const c=SF(U1-.6,vB+.28);const g=new T3.Group();g.position.set(c[0],gy+FB+3.0,c[1]);g.rotation.y=facePlusV;g.scale.setScalar(1.4);WORLD.add(g);const wm=M('#ecebe6',.5);
       const br=new T3.Mesh(new T3.BoxGeometry(.08,.08,.22),M('#9aa0a6',.4,{metalness:.6}));br.position.z=-.11;g.add(br);const mo=new T3.Mesh(new T3.CylinderGeometry(.09,.1,.16,14),wm);mo.rotation.x=Math.PI/2;mo.position.z=.02;g.add(mo);
       g.rotation.x=0;const head=new T3.Group();head.position.z=.12;head.rotation.x=.35;g.add(head);
       for(const z of[0,.06]){const grl=new T3.Mesh(new T3.TorusGeometry(.24,.012,6,24),wm);grl.position.z=z;head.add(grl)}for(let k=0;k<8;k++){const sp=new T3.Mesh(new T3.BoxGeometry(.008,.48,.008),wm);sp.rotation.z=k*Math.PI/8;sp.position.z=.065;head.add(sp)}
       for(let k=0;k<3;k++){const b=new T3.Mesh(new T3.BoxGeometry(.2,.08,.01),M('#d8d6cf',.5));const a=k*2.094;b.position.set(Math.cos(a)*.11,Math.sin(a)*.11,.03);b.rotation.z=a;head.add(b)}}
     {const c=SF(B1-.5,(gv0+gvL)/2);const tv=add(new T3.Mesh(new T3.BoxGeometry(.06,.72,1.25),M('#121416',.3,{metalness:.4})));tv.position.set(c[0],gy+FB+2.85,c[1]);tv.rotation.y=sang;
       const sc=plane(B1-.54,(gv0+gvL)/2,FB+2.85,1.15,.64,M('#1c2228',.15,{metalness:.5}),faceMinusU);for(const dv of[-.4,.4]){const r=SF(B1-.5,(gv0+gvL)/2+dv);const m=add(new T3.Mesh(new T3.CylinderGeometry(.012,.012,.5,5),M('#333',.5)));m.position.set(r[0],gy+FB+3.45,r[1])}}
     // exposed-aggregate floor along the block, and the smooth panel stencilled with numbers
     const aggTex=canvasTex(256,256,(g,w,h)=>{speckle(g,w,h,'#b3ada3',.3,22000,61,2.4);const R=rng(62);for(let i=0;i<2600;i++){const l=105+R()*100|0;g.fillStyle=`rgb(${l},${l-3},${l-7})`;g.beginPath();g.arc(R()*w,R()*h,1+R()*2.3,0,7);g.fill()}});
     const aggM=new T3.MeshStandardMaterial({map:concTex,color:'#ffffff',roughness:.95,polygonOffset:true,polygonOffsetFactor:-4});const AL=B1-ADM,AW=WV-vB-.06;
     const ag=new T3.PlaneGeometry(AL,AW);{const uv=ag.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*AL/1.6,uv.getY(i)*AW/1.6)}aggTex.wrapS=aggTex.wrapT=T3.RepeatWrapping;
     {const c=SF((ADM+B1)/2,(vB+WV)/2);const m=add(new T3.Mesh(ag,aggM),false,true);m.rotation.set(-Math.PI/2,0,sang);m.position.set(c[0],gy+FB+.004,c[1])}
     const numTex=canvasTex(640,640,(g,w,h)=>{speckle(g,w,h,'#dcd7cd',.08,6000,63,1.2);g.strokeStyle='rgba(95,90,82,.7)';g.lineWidth=3;for(let k=0;k<=5;k++){g.beginPath();g.moveTo(k*128,0);g.lineTo(k*128,h);g.stroke();g.beginPath();g.moveTo(0,k*128);g.lineTo(w,k*128);g.stroke()}
       g.fillStyle='#232323';g.font='700 54px Arial, sans-serif';g.textAlign='center';g.textBaseline='middle';for(let r=0;r<5;r++)for(let c=0;c<5;c++){g.save();g.translate(c*128+64,r*128+64);g.rotate(Math.PI/2);g.fillText(String((r*5+c+1)*10),0,2);g.restore()}});
     {const m=flat(U0-1.35,(1.6+WV)/2,2.5,2.5,new T3.MeshStandardMaterial({map:numTex,roughness:.85,polygonOffset:true,polygonOffsetFactor:-6}),FB+.008);m.rotation.z=sang+Math.PI/2}}

   // ===== the short green gate and fence (2023 vlog 2:09): continues the east wall from its end ET up to the footpath, where the ID check is.
   //   Dark-green solid lower panels with dark-green vertical slats above, and on every panel a light-green board with a thin white border.
   //   From the boulevard end: crest | smoking prohibited | crest | no vehicles | no weapons | small crest | CCTV | no horn | CCTV. Buses only beyond.
   const E0=ET,fd2=[d[0],d[1]],fl2=tF-WV-.3;const fn2=[-e[0],-e[1]];const F2=(u,v)=>[E0[0]+fd2[0]*u+fn2[0]*v,E0[1]+fd2[1]*u+fn2[1]*v];const fang2=-Math.atan2(fd2[1],fd2[0]);
   const fFace=(Math.abs(fn2[0]+fd2[1])<1e-6&&Math.abs(fn2[1]-fd2[0])<1e-6)?fang2:fang2+Math.PI;
   const green=M('#17664a',.55,{metalness:.3}),greenD=M('#125a40',.55,{metalness:.3});
   const LG='#1f9a3e';
   const signTex=(kind)=>canvasTex(352,320,(g,w,h)=>{g.fillStyle=LG;g.fillRect(0,0,w,h);g.strokeStyle='#ffffff';g.lineWidth=5;g.strokeRect(12,12,w-24,h-24);g.textAlign='center';g.textBaseline='alphabetic';
     const lines=(L,y0,sz)=>{g.fillStyle='#fff';g.font=`800 ${sz}px Figtree, Arial, sans-serif`;L.forEach((t,i)=>g.fillText(t,w/2,y0+i*(sz+6),w-44))};
     const ban=(cx,cy,r,draw)=>{g.fillStyle='#fff';g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.save();draw();g.restore();g.strokeStyle='#d8342a';g.lineWidth=r*.2;g.beginPath();g.arc(cx,cy,r*.9,0,7);g.stroke();
       g.beginPath();g.moveTo(cx-r*.64,cy-r*.64);g.lineTo(cx+r*.64,cy+r*.64);g.stroke()};
     const crest=(cx,cy,s)=>drawDPSCrest(g,cx,cy-6*s,s*.95);
     if(kind==='crest'||kind==='crestS'){const s=kind==='crest'?1.25:.95;crest(w/2,108,s);lines(['Delhi Public School','Srinagar'],kind==='crest'?232:212,kind==='crest'?32:26)}
     else if(kind==='smoke'){ban(w/2,100,72,()=>{g.fillStyle='#333';g.fillRect(w/2-46,92,74,16);g.fillStyle='#e8a050';g.fillRect(w/2+28,92,18,16);g.strokeStyle='#999';g.lineWidth=3;g.beginPath();g.moveTo(w/2+40,86);g.quadraticCurveTo(w/2+52,70,w/2+42,56);g.stroke()});lines(['SMOKING IS STRICTLY','PROHIBITED IN THE','CAMPUS'],212,24)}
     else if(kind==='car'){ban(w/2,100,72,()=>{g.fillStyle='#333';g.fillRect(w/2-36,92,72,26);g.beginPath();g.moveTo(w/2-26,92);g.lineTo(w/2-16,70);g.lineTo(w/2+16,70);g.lineTo(w/2+26,92);g.fill();g.fillStyle='#fff';g.fillRect(w/2-12,76,24,12);g.fillStyle='#333';g.beginPath();g.arc(w/2-22,120,9,0,7);g.arc(w/2+22,120,9,0,7);g.fill()});lines(['NO VEHICLES ALLOWED','BEYOND THIS POINT'],220,25)}
     else if(kind==='weapon'){ban(w/2,96,68,()=>{g.fillStyle='#333';g.fillRect(w/2-42,84,70,14);g.fillRect(w/2+18,84,10,30);g.fillRect(w/2-46,82,8,6)});lines(['NO WEAPONS, DANGEROUS','INSTRUMENTS ALLOWED','BEYOND THIS POINT'],204,21)}
     else if(kind==='horn'){ban(w/2,100,72,()=>{g.fillStyle='#333';g.beginPath();g.moveTo(w/2-40,90);g.lineTo(w/2-16,90);g.lineTo(w/2+26,64);g.lineTo(w/2+26,136);g.lineTo(w/2-16,110);g.lineTo(w/2-40,110);g.closePath();g.fill();
         g.strokeStyle='#333';g.lineWidth=4;for(const r of[14,26]){g.beginPath();g.arc(w/2+30,100,r,-.7,.7);g.stroke()}});lines(['NO HORN','PLEASE'],222,30)}
     else{// CCTV camera
       g.fillStyle='#fff';g.save();g.translate(w/2,100);g.rotate(-.25);g.fillRect(-58,-20,92,40);g.beginPath();g.moveTo(34,-14);g.lineTo(58,-26);g.lineTo(58,26);g.lineTo(34,14);g.fill();g.fillStyle=LG;g.beginPath();g.arc(-30,0,8,0,7);g.fill();g.restore();
       g.fillStyle='#fff';g.fillRect(w/2-44,124,10,34);g.fillRect(w/2-58,156,38,8);lines(['YOU ARE UNDER','CCTV SURVEILLANCE'],222,26)}});
   const SIGNS=['crest','smoke','crest','car','weapon','crestS','cctv','horn','cctv'],sm={};for(const k of new Set(SIGNS))sm[k]=new T3.MeshStandardMaterial({map:signTex(k),roughness:.5});
   const barTex=canvasTex(256,128,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';g.fillRect(0,0,w,10);g.fillRect(0,h-8,w,8);for(let x=4;x<w;x+=22)g.fillRect(x,0,15,h)});
   const barM=new T3.MeshStandardMaterial({color:'#17664a',map:barTex,alphaTest:.5,side:T3.DoubleSide,roughness:.55,metalness:.3});
   const nb=SIGNS.length,bay=fl2/nb;
   for(let i=0;i<nb;i++){const uc=i*bay+bay/2,c=F2(uc,0),y=MAP.height(c[0],c[1]);const pnl=add(new T3.Mesh(new T3.BoxGeometry(bay-.1,2.05,.06),green));pnl.position.set(c[0],y+1.08,c[1]);pnl.rotation.y=fang2;
     for(const yy of[.08,2.1])  {const r=add(new T3.Mesh(new T3.BoxGeometry(bay-.08,.08,.1),greenD));r.position.set(c[0],y+yy,c[1]);r.rotation.y=fang2}
     const bars=add(new T3.Mesh(new T3.PlaneGeometry(bay-.1,1.15),barM),false,true);bars.position.set(c[0],y+2.72,c[1]);bars.rotation.y=fang2;bars.customDepthMaterial=new T3.MeshDepthMaterial({depthPacking:T3.RGBADepthPacking,map:barTex,alphaTest:.5});
     const sw=Math.min(bay-.24,1.9),sc=F2(uc,.045);const sg=add(new T3.Mesh(new T3.PlaneGeometry(sw,sw*320/352),sm[SIGNS[i]]),false,true);sg.position.set(sc[0],y+1.1,sc[1]);sg.rotation.y=fFace;
     const pc=F2(i*bay,0);const post=add(new T3.Mesh(new T3.BoxGeometry(.14,3.35,.14),greenD));post.position.set(pc[0],MAP.height(pc[0],pc[1])+1.67,pc[1])}
   {const pc=F2(nb*bay,0);const post=add(new T3.Mesh(new T3.BoxGeometry(.14,3.35,.14),greenD));post.position.set(pc[0],MAP.height(pc[0],pc[1])+1.67,pc[1])}
   {const r0=F2(0,-.5),r1=F2(Math.min(4,nb)*bay,-.5),rc=[(r0[0]+r1[0])/2,(r0[1]+r1[1])/2];const rail=add(new T3.Mesh(new T3.BoxGeometry(Math.min(4,nb)*bay,.04,.08),M('#5d6266',.4,{metalness:.8})),false,true);rail.position.set(rc[0],MAP.height(rc[0],rc[1])+.03,rc[1]);rail.rotation.y=fang2}
   const fe2=F2(fl2,0);COLL.push({seg:[E0[0],E0[1],fe2[0],fe2[1]],r:.2,h:gy+3.4});FEAT.push({t:'line',pts:[E0,fe2],w:.6,c:'#17664a'});
   // ===== the ID-check cabin and the green sliding grill (user): both on the SAME line as the short gate, closing the gap between its end and the boundary wall.
   //   On the left (wall end) the guard cabin, attached to the wall, its window and ID CHECK sign facing the yard; between the cabin and the gate's last post a
   //   green sliding grill gate the full height of the gate (3.3 m), on a ground track, touching the cabin with no gap.
   {const fb=(u0,u1,v0,v1,y0,h,mat)=>{const c=F2((u0+u1)/2,(v0+v1)/2),y=MAP.height(c[0],c[1]);const m=add(new T3.Mesh(new T3.BoxGeometry(Math.abs(u1-u0),h,Math.abs(v1-v0)),mat));m.position.set(c[0],y+y0+h/2,c[1]);m.rotation.y=fang2;return m};
    const fp=(u,v,y0,w,h,mat,face)=>{const c=F2(u,v);const m=add(new T3.Mesh(new T3.PlaneGeometry(w,h),mat),false,true);m.position.set(c[0],MAP.height(c[0],c[1])+y0,c[1]);m.rotation.y=face;return m};
    const tW=tF-.25,b0=tW-1.8,b1=tW,BV=.85,BY=FB,bm=(b0+b1)/2;
    fb(b0,b1,-BV,BV,BY,2.4,tinMat('#1f7a55'));fb(b0-.12,b1+.05,-BV-.15,BV+.15,BY+2.4,.08,M('#165a40',.6,{metalness:.3}));
    COLL.push({poly:[F2(b0,-BV),F2(b1,-BV),F2(b1,BV),F2(b0,BV)],h:gy+FB+2.6});
    fp(bm,BV+.012,BY+1.35,.9,.7,M('#26323a',.15,{metalness:.6}),fFace);fb(bm-.5,bm+.5,BV,BV+.06,BY+.97,.06,M('#e8e8e4',.5));fb(bm-.5,bm+.5,BV,BV+.3,BY+.95,.04,M('#9aa0a6',.4,{metalness:.6}));
    fp(bm,BV+.012,BY+2.0,.7,.42,new T3.MeshStandardMaterial({map:textTex('ID CHECK',{w:256,h:154,size:46,bg:'#f2c14a',fg:'#1d1d1d',font:'Figtree',border:'#1d1d1d'}),roughness:.6}),fFace);
    fb(bm-.3,bm+.3,-BV-.04,-BV,BY,1.9,M('#196b4a',.5,{metalness:.3}));   /* cabin door on the footpath side */
    {const st=F2(bm+.25,BV+.75),sy=MAP.height(st[0],st[1]);const red=M('#c8281e',.5);const seat=add(new T3.Mesh(new T3.CylinderGeometry(.17,.17,.04,14),red));seat.position.set(st[0],sy+.48,st[1]);
     for(let k=0;k<4;k++){const a=k*Math.PI/2+.4;const l=add(new T3.Mesh(new T3.CylinderGeometry(.015,.015,.48,5),red));l.position.set(st[0]+Math.cos(a)*.12,sy+.24,st[1]+Math.sin(a)*.12)}}
    const gT=fl2+.07,g1=b0,OPN=(g1-gT)*.5,g0=gT+OPN,GL=g1-g0,GH=3.3;   /* the grill slid 50% open (user): the opening is half the span, between the gate's last post and the grill's end */
    const grT=canvasTex(128,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';for(let x=6;x<w;x+=32)g.fillRect(x,0,10,h);g.fillRect(0,h*.5-4,w,8)},{rep:[Math.max(1,Math.round(GL/.5)),1]});
    const grM=new T3.MeshStandardMaterial({color:'#1d6b4e',map:grT,alphaTest:.5,side:T3.DoubleSide,roughness:.5,metalness:.35});
    const gp=fp((g0+g1)/2,0,GH/2,GL-.1,GH-.1,grM,fang2);gp.customDepthMaterial=new T3.MeshDepthMaterial({depthPacking:T3.RGBADepthPacking,map:grT,alphaTest:.5});
    const fr=M('#1d6b4e',.5,{metalness:.35});for(const y of[.04,GH-.1])fb(g0,g1,-.05,.05,y,.1,fr);fb(g0,g0+.1,-.05,.05,0,GH,fr);fb(g1-.1,g1,-.05,.05,0,GH,fr);
    fb(gT,g1,-.04,.04,0,.03,M('#5d6266',.4,{metalness:.8}));for(const u of[g0+.4,g1-.4]){const w=F2(u,0),wm=add(new T3.Mesh(new T3.CylinderGeometry(.07,.07,.05,12).rotateX(Math.PI/2),M('#2a2c2e',.5,{metalness:.6})));wm.position.set(w[0],MAP.height(w[0],w[1])+.07,w[1]);wm.rotation.y=fang2}
    const ga=F2(g0,0),gb=F2(g1,0);COLL.push({seg:[ga[0],ga[1],gb[0],gb[1]],r:.08,h:gy+GH+.1})}}
  // the big maroon sliding gate across the drive (user photo, vlog 2:01; user: 30 ft tall, 6 ft before the gated footpath ends at the Administration
  //   Block's barred gate where the guard stands, running across to the boundary wall). Two barred leaves on a ground track (one slides past the
  //   other), square maroon end posts, a tall lamp pole at the middle on the Main Block side.
  {const G0=[-67.30,.38],G1=[-73.06,21.51],fl2=Math.hypot(G1[0]-G0[0],G1[1]-G0[1]),fd=[(G1[0]-G0[0])/fl2,(G1[1]-G0[1])/fl2],fn=[-fd[1],fd[0]],F2=(u,v)=>[G0[0]+fd[0]*u+fn[0]*v,G0[1]+fd[1]*u+fn[1]*v],fang2=-Math.atan2(fd[1],fd[0]);
   const GH=9.14,MR=M('#8a2f36',.55,{metalness:.35}),MRD=M('#6e2228',.55,{metalness:.35}),RAIL=M('#6f7478',.4,{metalness:.8}),BLK=M('#2a2a2a',.6);
   const gTex=canvasTex(256,1024,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#fff';for(let x=6;x<w;x+=21)g.fillRect(x,0,7,h);g.fillRect(0,0,w,22);g.fillRect(0,h-18,w,18);for(const f of[.11,.4,.7])g.fillRect(0,h*(1-f)-7,w,14);g.fillRect(0,0,10,h);g.fillRect(w-10,0,10,h)});
   const LW=fl2/2+.25;gTex.repeat.set(Math.max(1,Math.round(LW/1.55)),1);
   const gM=new T3.MeshStandardMaterial({color:'#8a2f36',map:gTex,alphaTest:.5,side:T3.DoubleSide,roughness:.55,metalness:.35}),gD=new T3.MeshDepthMaterial({depthPacking:T3.RGBADepthPacking,map:gTex,alphaTest:.5});
   const fbox=(u,v,y,lu,h,lv,mat)=>{const c=F2(u,v);const m=add(new T3.Mesh(new T3.BoxGeometry(lu,h,lv),mat));m.position.set(c[0],MAP.height(c[0],c[1])+y,c[1]);m.rotation.y=fang2;return m};
   const OPEN=1.524;   /* user: slid open 5 ft for students - the admin-side leaf has run along its track over the other leaf, leaving a 5 ft gap at the admin-side post */
   for(const[u0,vv]of[[.275+OPEN,-.11],[fl2-.3-LW,.11]]){const uc=u0+LW/2,c=F2(uc,vv),y=MAP.height(c[0],c[1])+.14;
     const p=add(new T3.Mesh(new T3.PlaneGeometry(LW,GH-.14),gM));p.position.set(c[0],y+(GH-.14)/2,c[1]);p.rotation.y=fang2;p.customDepthMaterial=gD;
     fbox(uc,vv,.22,LW,.16,.1,MRD);fbox(uc,vv,GH-.08,LW,.16,.1,MRD);fbox(u0+.06,vv,GH/2+.07,.12,GH-.14,.1,MRD);fbox(u0+LW-.06,vv,GH/2+.07,.12,GH-.14,.1,MRD);
     for(const du of[.6,LW-.6])fbox(u0+du,vv,.12,.24,.22,.14,BLK);fbox(fl2/2,vv,.03,fl2,.06,.08,RAIL)}
   for(const u of[0,fl2]){fbox(u,0,(GH+.4)/2,.55,GH+.4,.55,MR);fbox(u,0,GH+.45,.7,.1,.7,MRD)}
   {const c=F2(fl2/2,-1.3),y=MAP.height(c[0],c[1]),pm=M('#8d9396',.4,{metalness:.7});const pole=add(new T3.Mesh(new T3.CylinderGeometry(.08,.12,12.6,10),pm));pole.position.set(c[0],y+6.3,c[1]);
     fbox(fl2/2,-1.3,12.65,.5,.16,.5,pm);fbox(fl2/2,-1.3,12.52,.4,.06,.4,M('#fff7d6',.3,{emissive:COL('#fff2c0')}))}
   {const a=F2(.275+OPEN+.3,0),h=MAP.height(G0[0],G0[1])+GH;COLL.push({cx:G0[0],cz:G0[1],r:.3},{seg:[a[0],a[1],G1[0],G1[1]],r:.3,h})}   /* the 5 ft gap stays walkable */FEAT.push({t:'line',pts:[G0,G1],w:.6,c:'#8a2f36'})}




  // flower beds: green foliage mounds + instanced flower heads (hidden in winter, when the beds are bare)
  const mkF=(list,col)=>{const im=new T3.InstancedMesh(new T3.PlaneGeometry(.26,.26).translate(0,.13,0),new T3.MeshStandardMaterial({map:TEX.flower,alphaTest:.4,side:T3.DoubleSide,color:col}),list.length);const dm=new T3.Object3D();
    list.forEach((f,i)=>{dm.position.set(f.p[0],MAP.height(f.p[0],f.p[1])+.34,f.p[1]);dm.rotation.set(0,hash2(i,7,7)*6,0);dm.scale.setScalar(.8+hash2(i,8,8)*.7);dm.updateMatrix();im.setMatrixAt(i,dm.matrix)});add(im,false,true);return im};
  const moundM=M('#2f5a28',.95),mounds=[];for(const m of MOUNDS){const g=new T3.Mesh(new T3.SphereGeometry(.5,16,8,0,Math.PI*2,0,Math.PI/2),moundM);g.scale.set(m.len-.05,.62,m.w-.02);g.position.set(m.c[0],m.y-.02,m.c[1]);g.rotation.y=m.rot!==undefined?m.rot:ang;add(g,false,true);mounds.push(g)}
  const headGeo=new T3.SphereGeometry(.036,7,5).scale(1,.55,1);const heads=new T3.InstancedMesh(headGeo,M('#ffffff',.6),HEADS.length);{const dm=new T3.Object3D(),cc=new T3.Color();
    HEADS.forEach((h,i)=>{dm.position.set(h.p[0],h.y,h.p[1]);dm.rotation.set(0,hash2(i,9,9)*6,0);dm.scale.setScalar(.75+hash2(i,10,10)*.6);dm.updateMatrix();heads.setMatrixAt(i,dm.matrix);heads.setColorAt(i,cc.set(h.col))});heads.instanceColor.needsUpdate=true}
  add(heads,false,true);SEASONAL.push(s=>{heads.visible=s!=='winter';for(const m of mounds)m.visible=s!=='winter'});
  // lamps between modules on both footpaths
  const LP=[];for(let a=1.2+7.4;a<topW-2;a+=MOD*2)LP.push(P(WA-.15,a));for(let a=1.2+7.4+MOD;a<topE-1;a+=MOD*2)LP.push(P(EA+.15,a));
  // ---------- median: magnolia in a round brick planter, then brick-edged bed of roses + marigolds ----------
  // crossings: [gap 2.2 m | circular tree planter r 1.25 | gap 2.2 m] so people can walk across between the two roads
  const CX=[19,35,51,67],HALF=1.25+2.2;const MSEG=[];{let a0=6;for(const c of CX){MSEG.push([a0,c-HALF]);a0=c+HALF}MSEG.push([a0,medEnd])}
  const inSeg=a=>MSEG.some(([s0,s1])=>a>s0+.55&&a<s1-.55);const grassM=new T3.MeshStandardMaterial({map:TEX.grass,color:'#7fa45a',roughness:1,polygonOffset:true,polygonOffsetFactor:-3});
  const capEnd=(a,dir)=>{const c=P(0,a);const e2=add(new T3.Mesh(new T3.CylinderGeometry(MH,MH,.34,20,1,true,0,Math.PI),brick));e2.position.set(c[0],MAP.height(c[0],c[1])+.17,c[1]);e2.rotation.y=ang+(dir<0?Math.PI/2:-Math.PI/2);
    const g2=add(new T3.Mesh(new T3.CircleGeometry(MH-.15,16,0,Math.PI),grassM),false,true);g2.rotation.set(-Math.PI/2,0,ang+(dir<0?Math.PI/2:-Math.PI/2));g2.position.set(c[0],MAP.height(c[0],c[1])+.3,c[1])};
  for(const[s0,s1]of MSEG){box(-MH+.13,s0,s1,.26,.34,brick);box(MH-.13,s0,s1,.26,.34,brick);strip(-MH+.2,MH-.2,s0,s1,grassM,.3);capEnd(s0,-1);capEnd(s1,1);
    COLL.push({seg:[...P(0,s0),...P(0,s1)],r:MH,h:MAP.height(O[0],O[1])+.6});FEAT.push({t:'line',pts:[P(0,s0-MH),P(0,s1+MH)],w:2.6,c:'#5f8f45'})}
  for(const c of CX){const p=P(0,c),y=MAP.height(p[0],p[1]);const rg=add(new T3.Mesh(new T3.CylinderGeometry(1.25,1.28,.32,30,1,true),brick));rg.position.set(p[0],y+.16,p[1]);
    const cp=add(new T3.Mesh(new T3.RingGeometry(1.1,1.3,30),M('#9d5a46',.9)),false,true);cp.rotation.x=-Math.PI/2;cp.position.set(p[0],y+.33,p[1]);
    const sl=add(new T3.Mesh(new T3.CircleGeometry(1.12,26),soilM),false,true);sl.rotation.x=-Math.PI/2;sl.position.set(p[0],y+.3,p[1]);T.push({x:p[0],z:p[1],s:.34,k:'chinar'});COLL.push({cx:p[0],cz:p[1],r:1.3})}
  const hc=P(0,4.2);const ring=add(new T3.Mesh(new T3.CylinderGeometry(1.7,1.75,.32,28,1,true),brick));ring.position.set(hc[0],MAP.height(hc[0],hc[1])+.16,hc[1]);
  const rs=add(new T3.Mesh(new T3.CircleGeometry(1.65,28),soilM),false,true);rs.rotation.x=-Math.PI/2;rs.position.set(hc[0],MAP.height(hc[0],hc[1])+.3,hc[1]);
  {const g=new T3.Group();g.position.set(hc[0],MAP.height(hc[0],hc[1])+.3,hc[1]);WORLD.add(g);const tr=new T3.Mesh(new T3.CylinderGeometry(.12,.18,2.4,8),MAT.bark);tr.position.y=1.2;g.add(tr);
    const lm=M('#24502c',.55,{metalness:.1});for(let i=0;i<9;i++){const b=new T3.Mesh(new T3.IcosahedronGeometry(.9+hash2(i,2,2)*.5,1),lm);const a=i/9*6.28;b.position.set(Math.cos(a)*1.1*hash2(i,3,3),2.4+hash2(i,4,4)*2.2,Math.sin(a)*1.1*hash2(i,5,5));g.add(b)}
    g.traverse(m=>{if(m.isMesh)m.castShadow=true});COLL.push({cx:hc[0],cz:hc[1],r:1.8})}
  const roseCols=['#f2868a','#ff7a66','#e0457a','#f6b3c6','#e85d8a'];const RB=[],RH=[],RMG=[];
  for(let a=7;a<medEnd-.8;a+=.85)for(const l of[-.55,.55]){if(!inSeg(a))continue;const jl=l+(hash2(a*10|0,l*10|0,21)-.5)*.25,ja=a+(hash2(a*10|0,l*10|0,22)-.5)*.35;if(a<17&&hash2(a*10|0,l*10|0,23)<.55){RMG.push(P(jl,ja));continue}
    const p=P(jl,ja),hb=.7+hash2(a*10|0,l*10|0,24)*.45;RB.push({p,h:hb});const col=roseCols[(hash2(a*10|0,l*10|0,25)*roseCols.length)|0];
    for(let k=0;k<10;k++){const t=hash2(a*10|0,k,26)*6.28,rr=.08+hash2(a*10|0,k,27)*.26;RH.push({x:p[0]+Math.cos(t)*rr,z:p[1]+Math.sin(t)*rr,y:MAP.height(p[0],p[1])+.3+hb-.05+hash2(a*10|0,k,28)*.18,col:hash2(a*10|0,k,29)<.8?col:roseCols[k%roseCols.length]})}}
  {const dm=new T3.Object3D(),cc=new T3.Color();const stem=new T3.InstancedMesh(new T3.CylinderGeometry(.012,.018,1,5).translate(0,.5,0),M('#3d5a2a',.8),RB.length*3);
    const leaf=new T3.InstancedMesh(new T3.IcosahedronGeometry(.15,0),M('#3c6b2e',.9),RB.length*5);let si=0,li=0;
    RB.forEach((b,i)=>{const y0=MAP.height(b.p[0],b.p[1])+.3;for(let k=0;k<3;k++){dm.position.set(b.p[0]+(k-1)*.06,y0,b.p[1]+(hash2(i,k,30)-.5)*.1);dm.rotation.set((hash2(i,k,31)-.5)*.3,0,(hash2(i,k,32)-.5)*.3);dm.scale.set(1,b.h,1);dm.updateMatrix();stem.setMatrixAt(si++,dm.matrix)}
      for(let k=0;k<5;k++){dm.position.set(b.p[0]+(hash2(i,k,33)-.5)*.42,y0+b.h*(.3+hash2(i,k,39)*.62),b.p[1]+(hash2(i,k,34)-.5)*.42);dm.rotation.set(hash2(i,k,40)*3,hash2(i,k,41)*3,0);const sc=.7+hash2(i,k,42)*.6;dm.scale.set(sc,sc*.7,sc);dm.updateMatrix();leaf.setMatrixAt(li++,dm.matrix)}});
    add(stem,false,true);add(leaf,true,true);
    const rose=new T3.InstancedMesh(new T3.SphereGeometry(.065,8,6),M('#ffffff',.55),RH.length);RH.forEach((h,i)=>{dm.position.set(h.x,h.y,h.z);dm.rotation.set(0,0,0);dm.scale.set(1,.8,1);dm.updateMatrix();rose.setMatrixAt(i,dm.matrix);rose.setColorAt(i,cc.set(h.col))});rose.instanceColor.needsUpdate=true;add(rose,false,true);
    const mg=new T3.InstancedMesh(new T3.SphereGeometry(.05,7,5).scale(1,.6,1),M('#ffffff',.6),RMG.length*14);let mi=0;RMG.forEach((p,i)=>{for(let k=0;k<14;k++){dm.position.set(p[0]+(hash2(i,k,35)-.5)*.5,MAP.height(p[0],p[1])+.36+hash2(i,k,36)*.22,p[1]+(hash2(i,k,37)-.5)*.5);dm.updateMatrix();mg.setMatrixAt(mi,dm.matrix);mg.setColorAt(mi++,cc.set(hash2(i,k,38)<.6?'#ff9a1f':'#f2c21c'))}});mg.instanceColor.needsUpdate=true;add(mg,false,true);
    const mgLeaf=new T3.InstancedMesh(new T3.SphereGeometry(.28,10,6,0,Math.PI*2,0,Math.PI/2),M('#3f6b2a',.95),RMG.length);RMG.forEach((p,i)=>{dm.position.set(p[0],MAP.height(p[0],p[1])+.3,p[1]);dm.scale.set(1,.8,1);dm.updateMatrix();mgLeaf.setMatrixAt(i,dm.matrix)});add(mgLeaf,false,true);
    SEASONAL.push(s=>{rose.visible=mg.visible=s!=='winter';leaf.visible=mgLeaf.visible=s!=='winter'})}
  for(const[s0,s1]of MSEG)if(s1-s0>5)LP.push(P(0,(s0+s1)/2));lamps(LP.map(p=>[p[0],p[1]]));
  // tall trees just behind both walls (photos)
  for(let a=14;a<topW;a+=22){const p=P(-19,a);T.push({x:p[0],z:p[1],s:.8,k:'chinar'})}
  // ---------- buses at the top by the inner fence (May 2021 photo); a few cars on the east kerb (2023 vlog) ----------
  
  const cols=['#e8e8e8','#c9ccd0','#7a1f1f','#2b4a7a'];for(let i=0;i<4;i++){const p=P(EC-1.2,46+i*6.5);parkedCar(p[0],p[1],yawUp,cols[i])}


  return T}



function ironFence(p){const P=p.concat([p[0]]),posts=[];for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(L/3.2));for(let k=0;k<n;k++)posts.push([lerp(a[0],b[0],(k+.5)/n),lerp(a[1],b[1],(k+.5)/n),Math.atan2(b[1]-a[1],b[0]-a[0]),L/n])}
  const stone=new T3.InstancedMesh(new T3.BoxGeometry(.6,1.5,.6),new T3.MeshStandardMaterial({color:'#a9a49a',roughness:.9}),posts.length),rail=new T3.InstancedMesh(new T3.BoxGeometry(1,1,1),new T3.MeshStandardMaterial({color:'#1b1d20',roughness:.5,metalness:.6,map:RAIL_TEX,alphaTest:.5,side:T3.DoubleSide}),posts.length);rail.customDepthMaterial=new T3.MeshDepthMaterial({depthPacking:T3.RGBADepthPacking,map:RAIL_TEX,alphaTest:.5});const d=new T3.Object3D();
  posts.forEach(([x,z,a,l],i)=>{const y=MAP.height(x,z);d.position.set(x,y+.75,z);d.rotation.set(0,-a,0);d.scale.set(1,1,1);d.updateMatrix();stone.setMatrixAt(i,d.matrix);d.position.y=y+1.1;d.scale.set(l,1.3,.05);d.updateMatrix();rail.setMatrixAt(i,d.matrix)});add(stone);add(rail,false,true)}
function stoneArch(x,z,ry){const g=new T3.Group();g.position.set(x,MAP.height(x,z),z);g.rotation.y=ry;WORLD.add(g);const st=new T3.MeshStandardMaterial({color:'#9d988e',roughness:.9,map:TEX.paving});
  for(const s of[-1,1]){const p=new T3.Mesh(new T3.BoxGeometry(1.2,6,1.4),st);p.position.set(s*2.4,3,0);g.add(p)}const top=new T3.Mesh(new T3.TorusGeometry(2.4,.6,10,24,Math.PI),st);top.position.set(0,6,0);g.add(top);
  const slab=new T3.Mesh(new T3.BoxGeometry(2.2,5.5,.3),new T3.MeshStandardMaterial({color:'#20262c',roughness:.15,metalness:.6}));slab.position.set(.9,2.75,-.3);slab.rotation.y=.3;g.add(slab);g.traverse(m=>{if(m.isMesh)m.castShadow=true});COLL.push({cx:x,cz:z,r:3.2})}

/* ================= W3-DPS · Delhi Public School Srinagar, rebuilt from OSM + satellite tracing ================= */
const DPSB=DPS_OSM.bld;
const DPS_PARKS=[[[-197.7, 136.9], [-179.7, 133.7], [-165.8, 130.0], [-155.2, 124.3], [-150.2, 120.1], [-195.2, 94.1], [-193.5, 105.5], [-195.7, 121.1], [-199.4, 133.2], [-200.2, 135.7], [-197.7, 136.9]], [[-194.3, 161.4], [-156.2, 151.5], [-145.0, 142.9], [-137.6, 132.5], [-134.9, 126.5], [-30.5, 166.4], [-32.7, 170.1], [-65.4, 164.2], [-111.6, 159.7], [-147.0, 159.2], [-176.7, 161.2], [-194.3, 161.4]]];
const DPS_SHIFT_E=5.6,EAST_GATE=[-152.1+.918*DPS_SHIFT_E,85+.396*DPS_SHIFT_E],EAST_TOP=[-118.2+.918*DPS_SHIFT_E,7+.396*DPS_SHIFT_E],FH=.36;  // boulevard widened: east wall 4.5 m out from the OSM line; raised footpath height
const DPS_POND=[[-104,-128],[-50,-127],[-58,-100],[-66,-78],[-75,-52],[-86,-24],[-108,-26],[-118,-70]];
/* the Main Block's glazed wooden doors (entrance porch opposite the Administration Block), shared so other blocks use the same style: on canvas c of height h,
   paint(x0,x1) draws one bank of four leaves between x0 and x1 - a wooden surround, a glass fanlight over each leaf, a glazed upper panel, a darker lower panel,
   a brass handle - its top 410 px above the bottom edge. */
function dpsGlazedDoors(c,h){
  const wood=(x,y,ww,hh)=>{const gr=c.createLinearGradient(x,0,x+ww,0);gr.addColorStop(0,'#a95f2c');gr.addColorStop(.3,'#cf8a4d');gr.addColorStop(.55,'#b56a33');gr.addColorStop(1,'#9b5426');c.fillStyle=gr;c.fillRect(x,y,ww,hh)};
  const glass=(x,y,ww,hh)=>{const gr=c.createLinearGradient(x,y,x+ww*.5,y+hh);gr.addColorStop(0,'#aebcc0');gr.addColorStop(.45,'#6c7a7e');gr.addColorStop(1,'#2f2a26');c.fillStyle=gr;c.fillRect(x,y,ww,hh);
    c.fillStyle='rgba(255,255,255,.18)';c.beginPath();c.moveTo(x+ww*.15,y);c.lineTo(x+ww*.4,y);c.lineTo(x+ww*.1,y+hh);c.lineTo(x,y+hh*.8);c.fill()};
  return(x0,x1)=>{const top=h-410;wood(x0-14,top-14,x1-x0+28,h-top+14);const tw=(x1-x0)/4;
    for(let k=0;k<4;k++){const lx=x0+k*tw;glass(lx+10,top+8,tw-20,64);   // fanlights
      const dy=top+90;wood(lx+4,dy,tw-8,h-dy);glass(lx+18,dy+14,tw-36,(h-dy)*.62);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(lx+18,dy+(h-dy)*.62+30,tw-36,(h-dy)*.3-40);
      c.fillStyle='#d9b35a';c.fillRect(k%2?lx+10:lx+tw-16,dy+(h-dy)*.55,6,40)}}}
function rotRect(cx,cz,w,d,a=0){const c=Math.cos(a),s=Math.sin(a);return[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]].map(([u,v])=>[cx+u*c-v*s,cz+u*s+v*c])}
function riverDistDPS(x,z){const R=DPS_OSM.river;let m=1e9;for(let i=0;i<R.length-1;i++){const d=segDist(x,z,R[i],R[i+1]);if(d<m)m=d}return m}
const FIELD_TEX=(()=>{const t=canvasTex(1024,1024,(g,w,h)=>{const id=g.createImageData(w,h),BARE=[[13,-7,7,1],[19,-3,5,1],[72,-48,15,.45],[105,-46,9,.9],[70,-80,6,.85],[90,-70,5,.8],[96,-56,13,.55],[58,-30,4,.7],[120,-20,5,.7],[45,-60,3.5,.6],[80,-95,4,.7]];
  const R=rng(331);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const wx=x/w*150,wz=(.25-y/h)*150,n=fbm(x/150,y/150,21,4),m=fbm(x/22,y/22,22,3),cl=fbm(x/7,y/7,24,2),t=clamp((n-.45)*2.6,0,1);
    let bare=clamp((fbm(x/70+7,y/70+3,23,4)-.7)*10,0,1);const sc=fbm(x/12+3,y/12+9,25,3);if(sc>.75)bare=Math.max(bare,clamp((sc-.75)*12,0,.85));for(const[bx,bz,r,k]of BARE){const d=Math.hypot(wx-bx,wz-bz)/r+(m-.5)*.9;if(d<1)bare=Math.max(bare,k*clamp((1-d)*6,0,1))}
    let c=[lerp(78,130,t)+(m-.5)*26,lerp(126,134,t)+(m-.5)*22,lerp(38,54,t)+(m-.5)*12];if(cl<.42){c[0]*=.72;c[1]*=.8;c[2]*=.72}if(R()<.012){c[0]*=.55;c[1]*=.62;c[2]*=.5}
    const r=R()*14-7;c=[lerp(c[0],124,bare)+r,lerp(c[1],98,bare)+r,lerp(c[2],64,bare)+r*.6];const p=(y*w+x)*4;id.data[p]=c[0];id.data[p+1]=c[1];id.data[p+2]=c[2];id.data[p+3]=255}g.putImageData(id,0,0)});
  t.wrapS=t.wrapT=T3.ClampToEdgeWrapping;t.offset.set(0,.75);return t})();
const PLAY_TEX=canvasTex(256,256,(g)=>{g.fillStyle='#5f7f96';g.fillRect(0,0,256,256);g.strokeStyle='#e6c25a';g.lineWidth=10;g.beginPath();g.arc(128,128,80,0,7);g.stroke();g.fillStyle='#c0503a';g.beginPath();g.arc(128,128,34,0,7);g.fill()});

// the campus is kept flat; the hills (real elevations) come in over 45 m outside its box
function campusFadeDPS(x,z,r=45){const bd=(x0,x1,z0,z1)=>Math.hypot(Math.max(x0-x,x-x1,0),Math.max(z0-z,z-z1,0));return sstep(0,r,Math.min(bd(-185,250,-150,125),bd(-45,222,-212,-150)))}   /* 2nd box: the dirt yard behind the Sports hall and the school's north corner */
function demWDPS(x,z){const D=DPS_DEM,x1=D.X0+(D.nx-1)*D.S,z1=D.Z0+(D.nz-1)*D.S;return sstep(D.X0,D.X0+400,x)*sstep(x1,x1-400,x)*sstep(D.Z0,D.Z0+400,z)*sstep(z1,z1-400,z)}
function demDPS(x,z){const D=DPS_DEM,u=clamp((x-D.X0)/D.S,0,D.nx-1.001),v=clamp((z-D.Z0)/D.S,0,D.nz-1.001),i=u|0,j=v|0,fu=u-i,fv=v-j;
  const at=(a,b)=>D.e[clamp(b,0,D.nz-1)*D.nx+clamp(a,0,D.nx-1)],cr=(p0,p1,p2,p3,t)=>p1+.5*t*(p2-p0+t*(2*p0-5*p1+4*p2-p3+t*(3*(p1-p2)+p3-p0)));
  const row=b=>cr(at(i-1,b),at(i,b),at(i+1,b),at(i+2,b),fu);return cr(row(j-1),row(j),row(j+1),row(j+2),fv)}
function demHillDPS(x,z){let m=Math.max(0,demDPS(x,z)-4)*campusFadeDPS(x,z);if(m>6)m+=(ridged(x*.009,z*.012,31,3)-.45)*Math.min(m*.13,24)+(ridged(x*.024,z*.02,33,2)-.45)*Math.min(m*.05,9)+(fbm(x*.045,z*.045,37,2)-.5)*Math.min(m*.03,4);return Math.max(0,m)}
MAPS.dps={id:'dps',season:'summer',views:[{name:'From junior pool',p:[107.2,6.5,4.8],t:[31.1,-3.1,-59.3],hfov:44,vmin:26},{name:'Along the road branch',p:[-23,1.7,-76],t:[-25.5,3.2,-112],fov:60}],terrNR:250,terrNA:400,name:'DPS Srinagar',eyebrow:'Athwajan · Srinagar',sub:'34.041° N · 74.879° E · 1,585 m · OSM way 255872980',dry:true,center:[55,-25],
 spawn:{x:-166.8,z:88.5,yaw:2.61},
 height(x,z){let h=0;const inC=x>-185&&x<250&&z>-150&&z<125;if(!inC)h=(fbm(x*.004,z*.004,3,3)-.5)*.5;
  // the hills: real elevations (DPS_DEM) over the grid, the old procedural ridges outside it; the campus itself stays flat
  let mo=0;{const e=x+.35*z;mo=sstep(258,860,e)*(55+560*ridged(x*.0011,z*.0011,4,5))*(1-sstep(2500,3400,Math.abs(z)))}
  {const nn=-.5*x-.86*z;if(nn>190){const lt=.86*x-.5*z;mo+=sstep(210,620,nn)*(1-sstep(1300,2100,Math.abs(lt)))*sstep(-640,-420,lt)*lerp(.35,1,sstep(-350,-60,lt))*(150+250*fbm(x*.0016,z*.0016,9,3)+110*ridged(x*.004,z*.004,13,5)*sstep(330,640,nn))}}
  const w=demWDPS(x,z);h+=lerp(mo,w>0?demHillDPS(x,z):0,w);
  if(Math.abs(x)<4700&&Math.abs(z)<4700){const dr=riverDistDPS(x,z);if(dr<62)h=lerp(-4.6,h,sstep(30,62,dr))}
  if(x>-122&&x<-44&&z>-132&&z<-20&&pip(x,z,DPS_POND))h=-1.4;
  {const r=Math.hypot(x,z)||1,dn=(-.77*x-.64*z)/r;return h+ringMountains(x,z,2600,7200,1300,7)*(1-.85*sstep(.35,.7,dn))*(1-w)}},
 tint(x,z,y){const fc=campusFadeDPS(x,z),f8=campusFadeDPS(x,z,8);if(f8<=0)return null;const dz=sstep(235,275,x)*(1-sstep(650,760,x))*sstep(-560,-470,z)*(1-sstep(110,170,z));if(y<1&&dz<=0)return null;   /* dz: the bare ground between the campus's east side and the hill (satellite) */
   // the bare hills behind the school (vlog 9:59-10:01, 16:05-16:24): tan-brown earth and scrub low down, streaky grey-brown rock above,
   //   the pale scar and debris fan of the Pantha Chowk stone quarry on the spur NE of the campus, some green only on the far NW hills
   const n=fbm(x*.012,z*.012,23,3),st=fbm(x*.05+z*.025,z*.007-x*.004,41,3),rk=sstep(45,150,y+(fbm(x*.008,z*.008,51,3)-.5)*100);
   let c=[lerp(.36+n*.08,.22+st*.17,rk),lerp(.29+n*.07,.205+st*.15,rk),lerp(.21+n*.05,.195+st*.13,rk)];
   const q=(1-sstep(110,240,Math.hypot(x-420,(z+330)/1.3)))*(.75+.25*fbm(x*.03,z*.03,61,2));c=c.map((v,k)=>lerp(v,[.5,.47,.42][k],q));
   const veg=(1-sstep(-1000,-560,x+.25*z))*.75;c=c.map((v,k)=>lerp(v,[.30,.38,.24][k],veg));
   return[c[0],c[1],c[2],Math.max(sstep(1,7,y)*fc,dz*.85*f8)*.95]},
 build(){const TERR=terrain();MAT.paving.color.set('#b3ada2');
  // the Jhelum along its real course, ~390 m south of the school
  ribbon(DPS_OSM.river,64,waterMat,-2.6,'#3d6f8a');
  const pondMat=waterMat.clone();pondMat.color.set('#33452c');pondMat.roughness=.25;polyFlat(DPS_POND,pondMat,.75,1,'water','#33522f');
  // real road network
  const rc={trunk:'#4a4d51',trunk_link:'#4a4d51',secondary:'#56595d',secondary_link:'#56595d',tertiary:'#5c5f62',residential:'#6a6c6e',unclassified:'#6a6c6e',service:'#6f7173',track:'#8a7a62'};
  const RL=DPS_OSM.roads.map(r=>r.k==='service'&&r.p[0][0]===-161.6?{...r,w:r.w*1.2,p:r.p.map(q=>q[0]===-103.6&&q[1]===.6?[-102.81,-1.98]:q)}:r).filter(r=>!['footway','path','pedestrian'].includes(r.k)).map(r=>({...r,p:r.p.filter(q=>MAP.height(q[0],q[1])<6)})).filter(r=>r.p.length>1).map(r=>({p:r.p,w:r.w,lift:.16+(r.w>8?.02:0),feat:rc[r.k]||'#666',k:r.k}));ribbons(RL.filter(r=>r.k!=='track'),MAT.asphalt);ribbons(RL.filter(r=>r.k==='track'),MAT.dirt);
  const big=DPS_OSM.roads.filter(r=>r.k==='trunk'&&r.p.length>3).sort((a,b)=>b.p.length-a.p.length)[0];if(big)traffic(big.p[0][0],big.p[0][1],big.p[big.p.length-1][0],big.p[big.p.length-1][1],LOW?5:8);
  // campus surfaces
  const school=ringClean(DPS_OSM.school.map(p=>p[0]===-152.1&&p[1]===85?EAST_GATE:p[0]===-118.2&&p[1]===7?EAST_TOP:p).flatMap(p=>p[0]===-33.3&&p[1]===-121.9?[p,LRC_Q(72,-25)]:p[0]===88.2&&p[1]===-112.8?[[28.98,-139.67],[82,-127.1]]:p[0]===95.4&&p[1]===-126.5?[]:p[0]===172.4&&p[1]===-119.3?[[172.4,-125.77]]:[p]));   /* north side re-run along the walls on the user's satellite back road.png (Dec 2026) */   // campus carried on north past the North Block to take in the two Learning Resource Centre blocks (user's short AEQWNOCDZ_g; OSM stops short)
  polyFlat(school,MAT.paving,.05,1,'campus','#cfc8b8');
  const field=[[44.6,-104.3],[143.7,-94.6],[129.8,-31.7],[116.2,9.1],[3.7,-2.9]];
  polyFlat([field[0],...[[49.39, -103.77], [50.87, -103.62], [52.01, -103.5], [53.05, -103.39], [57.3, -102.99], [58.71, -102.82], [61.54, -102.58], [62.95, -102.42], [67.2, -102.01], [68.59, -101.75], [69.98, -101.48], [71.37, -101.22], [72.76, -100.95], [74.14, -100.69], [75.53, -100.43], [76.92, -100.16], [78.31, -99.9], [79.56, -99.66], [80.69, -99.4], [81.97, -99.1], [83.24, -98.81], [84.52, -98.51], [85.79, -98.22], [85.95, -98.28], [86.01, -98.13], [87.12, -97.46], [88.23, -96.78], [89.34, -96.11], [90.45, -95.43], [93.45, -93.94], [96.73, -93.66], [98.17, -93.64], [99.62, -93.62], [101.07, -93.6], [102.51, -93.58], [103.96, -93.56], [105.41, -93.54], [106.85, -93.51], [108.3, -93.49], [109.75, -93.47], [111.19, -93.45], [112.64, -93.43], [114.08, -93.41], [115.53, -93.39], [116.98, -93.37], [118.42, -93.35], [119.87, -93.33], [121.32, -93.31], [122.76, -93.29], [124.21, -93.26], [125.66, -93.24], [127.1, -93.22], [128.55, -93.2], [129.99, -93.18], [131.06, -93.18], [131.98, -93.05], [133.3, -92.89], [134.62, -92.73], [135.94, -92.57], [137.26, -92.41], [138.58, -92.25], [140.2, -92.06], [141.81, -91.99]],...field.slice(1)],new T3.MeshStandardMaterial({map:FIELD_TEX,roughness:1,polygonOffset:true,polygonOffsetFactor:-4}),.2,150,'ground','#6f9a3e');
  flat(72,-48,9,24.5,new T3.MeshStandardMaterial({map:canvasTex(128,320,(g,w,h)=>{const id=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=fbm(x/9,y/9,41,3),bd=Math.min(x,w-1-x,y*.4,(h-1-y)*.4)<5,v=(n-.5)*22-(bd?18:0);const p=(y*w+x)*4;id.data[p]=150+v;id.data[p+1]=128+v;id.data[p+2]=88+v*.7;id.data[p+3]=255}g.putImageData(id,0,0)}),transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-5}),-.244,.25);   // worn tan cricket strip with soft edges
  // courts (vlog 4:18-5:56): plain cracked cement with yellow keys, arcs and centre circles and white boundary lines; cantilever hoops on white-and-green poles with
  //   clear white-framed boards and orange rims; between the courts and the bus road a grass strip with medium boulders spaced along it; a tall chain-link fence
  //   on the north side with the buses beyond
  {const CR=Math.PI/2-.21,U=[Math.cos(CR),-Math.sin(CR)],V=[Math.sin(CR),Math.cos(CR)],C0=[169,-71.4],P=(u,v)=>[C0[0]+U[0]*u+V[0]*v,C0[1]+U[1]*u+V[1]*v],gy=(x,z)=>MAP.height(x,z);
    const Ms=(c,r=.8,o={})=>new T3.MeshStandardMaterial(Object.assign({color:c,roughness:r},o));
    const cem=canvasTex(512,512,(g,w,h)=>{speckle(g,w,h,'#b6b4ad',.14,22000,71,1.6);const R9=rng(72);g.strokeStyle='rgba(70,68,64,.38)';for(let k=0;k<26;k++){g.lineWidth=.8+R9()*1.4;let x=R9()*w,y=R9()*h;g.beginPath();g.moveTo(x,y);for(let q=0;q<8;q++){x+=(R9()-.5)*40;y+=(R9()-.5)*40;g.lineTo(x,y)}g.stroke()}
      g.strokeStyle='rgba(90,88,84,.25)';g.lineWidth=2;for(let k=0;k<=4;k++){g.beginPath();g.moveTo(k*w/4,0);g.lineTo(k*w/4,h);g.stroke();g.beginPath();g.moveTo(0,k*h/4);g.lineTo(w,k*h/4);g.stroke()}},{rep:[36/9,53/9]});
    const cemM=Ms('#ffffff',.95,{map:cem,polygonOffset:true,polygonOffsetFactor:-4});
    flat(C0[0],C0[1],36,53,cemM,CR,.14,'court');
    const lines=(w,d,small)=>new T3.MeshStandardMaterial({transparent:true,depthWrite:false,roughness:.8,polygonOffset:true,polygonOffsetFactor:-6,map:canvasTex(Math.round(d*14),Math.round(w*14),(g,Wc,Hc)=>{g.clearRect(0,0,Wc,Hc);const m=14;g.lineWidth=6;g.strokeStyle='#f1f1ec';
        g.strokeRect(m,m,Wc-2*m,Hc-2*m);g.beginPath();g.moveTo(Wc/2,m);g.lineTo(Wc/2,Hc-m);g.stroke();if(small){g.beginPath();g.moveTo(m,Hc/2);g.lineTo(Wc-m,Hc/2);g.stroke();return}
        g.strokeStyle='#e8c22a';g.beginPath();g.arc(Wc/2,Hc/2,Hc*.1,0,7);g.stroke();
        for(const sd of[0,1]){const x0=sd?Wc-m-Wc*.19:m;g.strokeRect(x0,Hc*.36,Wc*.19,Hc*.28);g.beginPath();g.arc(sd?Wc-m-Wc*.19:m+Wc*.19,Hc/2,Hc*.1,sd?Math.PI/2:-Math.PI/2,sd?Math.PI*1.5:Math.PI/2);g.stroke();
          g.beginPath();g.arc(sd?Wc-m:m,Hc/2,Wc*.21,sd?Math.PI/2:-Math.PI/2,sd?Math.PI*1.5:Math.PI/2);g.stroke()}})});
    for(const c of[[153.1,-75.1],[174.5,-75.1]])flat(c[0],c[1],32,19,lines(19,32),CR,.2);
    flat(190.5,-72,17,9,lines(9,17,1),CR,.2);flat(186.6,-54,17,9,lines(9,17,1),CR,.2);
    flat(168.6,-38,18,10,cemM,CR,.15,'court');flat(168.6,-38,18,10,lines(10,18,1),CR,.21);
    // hoops at both ends of the two main courts
    const WHT=Ms('#f2f2ee',.5),GRN=Ms('#2f8a5a',.5,{metalness:.3}),ORG=Ms('#e0601e',.4,{metalness:.4}),BRD=Ms('#ffffff',.2,{transparent:true,opacity:.32,side:T3.DoubleSide});
    for(const c of[[153.1,-75.1],[174.5,-75.1]])for(const sd of[-1,1]){const px=c[0]+U[0]*sd*17.3,pz=c[1]+U[1]*sd*17.3,g=new T3.Group();g.position.set(px,gy(px,pz),pz);g.rotation.y=Math.atan2(sd*U[1],-sd*U[0]);WORLD.add(g);
      const bx=(w,h,d,m,x,y,z)=>{const q=new T3.Mesh(new T3.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.castShadow=true;g.add(q);return q};
      bx(.16,1.4,.16,WHT,0,.7,0);bx(.16,1.7,.16,GRN,0,2.25,0);{const a=bx(1.3,.12,.12,GRN,.5,2.85,0);a.rotation.z=.62;const b2=bx(1.05,.1,.1,GRN,.55,3.55,0)}
      {const b3=new T3.Mesh(new T3.PlaneGeometry(1.8,1.05),BRD);b3.rotation.y=Math.PI/2;b3.position.set(1.1,3.45,0);g.add(b3)}for(const[y,h]of[[2.93,.05],[3.97,.05]])bx(.05,h,1.8,WHT,1.1,y,0);for(const z of[-.9,.9])bx(.05,1.05,.05,WHT,1.1,3.45,z);bx(.05,.45,.6,WHT,1.11,3.2,0).material=WHT;
      {const r=new T3.Mesh(new T3.TorusGeometry(.23,.02,6,18),ORG);r.rotation.x=Math.PI/2;r.position.set(1.38,3.05,0);g.add(r);const nt=new T3.Mesh(new T3.CylinderGeometry(.23,.15,.4,12,1,true),Ms('#f4f4f0',.8,{wireframe:true}));nt.position.set(1.38,2.84,0);g.add(nt)}
      COLL.push({cx:px,cz:pz,r:.3})}
    // the grass strip between the courts and the bus road, with medium boulders spaced along it
    flat(...P(18.9,0),53,1.4,Ms('#6e9548',1,{polygonOffset:true,polygonOffsetFactor:-3}),CR-Math.PI/2,.15);
    {const R9=rng(404),RK=[Ms('#8b8780',.95,{flatShading:true}),Ms('#9a958b',.95,{flatShading:true}),Ms('#7c7871',.95,{flatShading:true})];const SPOTS=[];for(let v=-24.5;v<=24.6;v+=3.8)SPOTS.push([18.9,v]);
      {const SI=[[45.45,-109.04],[46.93,-108.88],[48.42,-108.72],[49.9,-108.56],[51.39,-108.4],[52.71,-108.26],[53.94,-108.03],[55.33,-107.76],[56.72,-107.49],[58.11,-107.23],[59.5,-106.96],[60.89,-106.7],[62.28,-106.43],[63.67,-106.16],[65.06,-105.9],[66.45,-105.63],[67.84,-105.37],[69.23,-105.1],[70.62,-104.84],[72.01,-104.57],[73.39,-104.31],[74.78,-104.04],[76.17,-103.78],[77.56,-103.52],[78.95,-103.25],[80.26,-103],[81.46,-102.72],[82.74,-102.43],[84.01,-102.13],[85.29,-101.84],[86.56,-101.54],[87.24,-101.44],[87.78,-101.05],[88.89,-100.37],[90,-99.7],[91.11,-99.02],[92.22,-98.35],[94.35,-97.23],[96.78,-97.08],[98.22,-97.05],[99.67,-97.03],[101.12,-97.01],[102.56,-96.99],[104.01,-96.97],[105.45,-96.95],[106.9,-96.93],[108.35,-96.91],[109.79,-96.89],[111.24,-96.87],[112.69,-96.85],[114.13,-96.83],[115.58,-96.8],[117.03,-96.78],[118.47,-96.76],[119.92,-96.74],[121.37,-96.72],[122.81,-96.7],[124.26,-96.68],[125.7,-96.66],[127.15,-96.64],[128.6,-96.62],[130.04,-96.6],[131.29,-96.58],[132.39,-96.44],[133.71,-96.28],[135.03,-96.12],[136.35,-95.96],[137.67,-95.8],[138.99,-95.64],[140.48,-95.46],[141.94,-95.4],[143.24,-95.35]],SO=[[44.93,-104.25],[46.42,-104.09],[47.9,-103.93],[49.39,-103.77],[50.87,-103.62],[52.01,-103.5],[53.05,-103.39],[54.48,-103.33],[55.89,-103.16],[57.3,-102.99],[58.71,-102.82],[60.13,-102.75],[61.54,-102.58],[62.95,-102.42],[64.38,-102.35],[65.79,-102.18],[67.2,-102.01],[68.59,-101.75],[69.98,-101.48],[71.37,-101.22],[72.76,-100.95],[74.14,-100.69],[75.53,-100.43],[76.92,-100.16],[78.31,-99.9],[79.56,-99.66],[80.69,-99.4],[81.97,-99.1],[83.24,-98.81],[84.52,-98.51],[85.79,-98.22],[85.95,-98.28],[86.01,-98.13],[87.12,-97.46],[88.23,-96.78],[89.34,-96.11],[90.45,-95.43],[93.45,-93.94],[96.73,-93.66],[98.17,-93.64],[99.62,-93.62],[101.07,-93.6],[102.51,-93.58],[103.96,-93.56],[105.41,-93.54],[106.85,-93.51],[108.3,-93.49],[109.75,-93.47],[111.19,-93.45],[112.64,-93.43],[114.08,-93.41],[115.53,-93.39],[116.98,-93.37],[118.42,-93.35],[119.87,-93.33],[121.32,-93.31],[122.76,-93.29],[124.21,-93.26],[125.66,-93.24],[127.1,-93.22],[128.55,-93.2],[129.99,-93.18],[131.06,-93.18],[131.98,-93.05],[133.3,-92.89],[134.62,-92.73],[135.94,-92.57],[137.26,-92.41],[138.58,-92.25],[140.2,-92.06],[141.81,-91.99],[143.11,-91.94]],SR=[[45.01,-104.95],[46.49,-104.79],[47.98,-104.63],[49.46,-104.47],[50.95,-104.31],[52.11,-104.19],[53.18,-104.08],[54.61,-104.01],[56.02,-103.84],[57.43,-103.68],[58.84,-103.51],[60.26,-103.44],[61.67,-103.27],[63.08,-103.1],[64.51,-103.03],[65.92,-102.87],[67.33,-102.7],[68.72,-102.43],[70.11,-102.17],[71.5,-101.91],[72.89,-101.64],[74.27,-101.38],[75.66,-101.11],[77.05,-100.85],[78.44,-100.58],[79.71,-100.34],[80.85,-100.08],[82.13,-99.78],[83.4,-99.49],[84.68,-99.19],[85.95,-98.9],[86.22,-98.92],[86.37,-98.73],[87.48,-98.05],[88.59,-97.38],[89.7,-96.7],[90.81,-96.03],[93.64,-94.61],[96.74,-94.36],[98.18,-94.34],[99.63,-94.32],[101.08,-94.3],[102.52,-94.28],[103.97,-94.26],[105.42,-94.24],[106.86,-94.21],[108.31,-94.19],[109.76,-94.17],[111.2,-94.15],[112.65,-94.13],[114.09,-94.11],[115.54,-94.09],[116.99,-94.07],[118.43,-94.05],[119.88,-94.03],[121.33,-94.01],[122.77,-93.99],[124.22,-93.96],[125.67,-93.94],[127.11,-93.92],[128.56,-93.9],[130,-93.88],[131.11,-93.87],[132.06,-93.75],[133.38,-93.59],[134.7,-93.43],[136.02,-93.27],[137.35,-93.1],[138.67,-92.94],[140.26,-92.76],[141.83,-92.69],[143.13,-92.64]];   /* the back edge of the ground (user photo road rocks.png): road, a strip of mixed soil and grass (the trees stand in it), a row of rocks, then the ground */
        const TR=[[49.41,-107.86],[61.52,-105.81],[73.48,-103.53],[86.3,-100.84],[97.83,-96.31],[111.3,-96.12],[118.89,-96.01],[126.74,-95.69],[133.81,-95.51],[141.33,-94.58]];
        const st=canvasTex(256,256,(c,w,h)=>{const id=c.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=fbm(x/26,y/26,91,4),m=fbm(x/4,y/4,92,2),v=(m-.5)*44,p=(y*w+x)*4,gr=n>.5+(m-.5)*.3;
          if(gr){id.data[p]=96+v*.7;id.data[p+1]=124+v;id.data[p+2]=62+v*.5}else{id.data[p]=146+v;id.data[p+1]=124+v;id.data[p+2]=94+v*.8}id.data[p+3]=255}c.putImageData(id,0,0)});
        {const pos=[],uv=[],idx=[];let s2=0;for(let i=0;i<SI.length;i++){if(i)s2+=Math.hypot(SI[i][0]-SI[i-1][0],SI[i][1]-SI[i-1][1]);const w=Math.hypot(SO[i][0]-SI[i][0],SO[i][1]-SI[i][1]);
          pos.push(SI[i][0],gy(SI[i][0],SI[i][1])+.24,SI[i][1],SO[i][0],gy(SO[i][0],SO[i][1])+.24,SO[i][1]);uv.push(s2/7,0,s2/7,w/7);if(i)idx.push(2*i-2,2*i-1,2*i,2*i-1,2*i+1,2*i)}
          const geo=new T3.BufferGeometry();geo.setAttribute('position',new T3.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
          const m=add(new T3.Mesh(geo,new T3.MeshStandardMaterial({map:st,roughness:1,side:T3.DoubleSide,polygonOffset:true,polygonOffsetFactor:-7})),false,true);m.receiveShadow=true}   // above the field (lift .2)
        {let nx=2.5,cum=0;for(let i=1;i<SR.length;i++){const a=SR[i-1],b=SR[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]),dx=(b[0]-a[0])/L,dz=(b[1]-a[1])/L;   // one size of rock, about 3 m long (user: 3x the earlier 1 m ones), with a good gap between them
          for(;nx<cum+L;nx+=6+R9()*2){const q=nx-cum,o=-.8+(R9()-.5)*.3,x=a[0]+dx*q-dz*o,z=a[1]+dz*q+dx*o;if(TR.some(t2=>Math.hypot(t2[0]-x,t2[1]-z)<2.6))continue;const r=1.02+R9()*.21,m=add(new T3.Mesh(new T3.DodecahedronGeometry(r,0),RK[R9()*3|0]));
            m.scale.set(1.25+R9()*.2,.72+R9()*.12,1.05+R9()*.15);m.position.set(x,gy(x,z)+.2+r*.42,z);m.rotation.set(R9()*.3,R9()*6,R9()*.3);m.castShadow=true;COLL.push({cx:x,cz:z,r:r*1.2})}
          cum+=L}}}   // along the ground's north boundary up to the North Block
      for(const[su,sv]of SPOTS){const p=P(su+(R9()-.5)*.6,sv+(R9()-.5)*.5),r=.5+R9()*.25,m=add(new T3.Mesh(new T3.DodecahedronGeometry(r,0),RK[R9()*3|0]));
      m.scale.set(1.25+R9()*.3,.72+R9()*.2,1+R9()*.3);m.position.set(p[0],gy(p[0],p[1])+r*.45,p[1]);m.rotation.set(R9()*.4,R9()*6,R9()*.4);COLL.push({cx:p[0],cz:p[1],r:r*1.1})}}
}
  // bus park on the hill side, and the kids' play circle
  polyFlat([[205.7,-100],[206,-100],[240,-30],[232,-14],[188.7,-20]],MAT.asphalt,.14,1,'park','#5b5f63');
  // the junior play row (user aerial swings.png + written description, Dec 2026): ONE row just outside the pergola on the ground side, parallel to the pool,
  //   running from the indoor-stadium end to the main-block end: stepping stools, pull-up bars, the rope/tyre climbing frame, the ring traverse, the rope net bridge,
  //   3-4 m between pieces, all on worn dirt with patchy grass. (Replaces the old yellow single-ring arches, red net frame and tyre frame.)
  {const gy2=(x,z)=>MAP.height(x,z),NP=[[70.94,11.72],[44.21,9.62],[23.68,3.54]],ORW=4.0;   // pergola north posts east->west (from the built posts); the row line runs ORW m north of them
   const segN=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);return[-(b[1]-a[1])/L,(b[0]-a[0])/L]};   // north side of a west-going segment
   const RL=NP.map((p,i)=>{const ns=[];if(i>0)ns.push(segN(NP[i-1],p));if(i<NP.length-1)ns.push(segN(p,NP[i+1]));const nx=ns.reduce((s,n)=>s+n[0],0)/ns.length,nz=ns.reduce((s,n)=>s+n[1],0)/ns.length,k=ORW/(nx*nx+nz*nz);return[p[0]+nx*k,p[1]+nz*k]});
   const rowAt=s=>{let i=0,acc=0;for(;i<RL.length-2;i++){const L=Math.hypot(RL[i+1][0]-RL[i][0],RL[i+1][1]-RL[i][1]);if(s<acc+L)break;acc+=L}const a=RL[i],b=RL[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L];return{p:[a[0]+d[0]*(s-acc),a[1]+d[1]*(s-acc)],d}};
   const S0=(RL[0][0]-73.2)/.9963;   // row starts at the stadium end (x 73.2, where the grass strip meets the stadium forecourt) and runs straight along the pool side of the walk (user: pushed toward the stadium, parallel to the pool)
   const piece=(s,name)=>{const r=rowAt(S0+s),g=new T3.Group();g.name=name;g.position.set(r.p[0],gy2(r.p[0],r.p[1])+.2,r.p[1]);g.rotation.y=Math.atan2(-r.d[1],r.d[0]);WORLD.add(g);g.updateMatrixWorld(true);return g};   // local +x = along the row toward the main block, local +z = out toward the ground
   const wp=(g,x,z)=>{const v=new T3.Vector3(x,0,z).applyMatrix4(g.matrixWorld);return[v.x,v.z]};
   const sh=m=>{m.castShadow=m.receiveShadow=true;return m};
   const pipe=(g,a,b,r,mat,seg=10)=>{const v=new T3.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=v.length(),m=sh(new T3.Mesh(new T3.CylinderGeometry(r,r,L,seg),mat));m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.quaternion.setFromUnitVectors(new T3.Vector3(0,1,0),v.normalize());g.add(m);return m};
   const poly=(g,P,r,mat)=>{for(let i=1;i<P.length;i++)pipe(g,P[i-1],P[i],r,mat)};
   const M4=(x,y,z,ry=0,rx=0,sx=1,sy=1,sz=1)=>new T3.Matrix4().compose(new T3.Vector3(x,y,z),new T3.Quaternion().setFromEuler(new T3.Euler(rx,ry,0,'YXZ')),new T3.Vector3(sx,sy,sz));
   const inst=(g,geo,mat,mats)=>{const im=new T3.InstancedMesh(geo,mat,mats.length);mats.forEach((m,i)=>im.setMatrixAt(i,m));im.instanceMatrix.needsUpdate=true;im.castShadow=im.receiveShadow=true;im.frustumCulled=false;g.add(im);return im};
   const collPt=(g,x,z,r)=>{const p=wp(g,x,z);COLL.push({cx:p[0],cz:p[1],r})},collSeg=(g,a,b,r,h)=>{const A=wp(g,a[0],a[1]),B=wp(g,b[0],b[1]);COLL.push({seg:[A[0],A[1],B[0],B[1]],r,h:g.position.y+h})};
   const MS=(c,r,m)=>new T3.MeshStandardMaterial({color:c,roughness:r,metalness:m});
   const YEL=MS('#f2c21b',.45,.3),NAV=MS('#1f2b57',.45,.4),ORD=MS('#bf3a2d',.65,.2),STL=MS('#9aa0a4',.4,.6),STM=MS('#4f5458',.5,.5),RED=MS('#d3262d',.5,.1),TYR=MS('#171717',.9,0),CHN=MS('#5d6166',.5,.6),GRN=MS('#2f7a3a',1,0);
   // worn dirt with patchy grass under the whole row (a ribbon along the row line, ragged outer edge, tapered ends)
   {const st=canvasTex(256,256,(c,w,h)=>{const id=c.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const n=fbm(x/24,y/24,61,4),m=fbm(x/4,y/4,62,2),v=(m-.5)*42,p=(y*w+x)*4,gr=n>.56+(m-.5)*.25;
      if(gr){id.data[p]=98+v*.7;id.data[p+1]=128+v;id.data[p+2]=62+v*.5}else{id.data[p]=152+v;id.data[p+1]=130+v;id.data[p+2]=100+v*.8}id.data[p+3]=255}c.putImageData(id,0,0)});
    const N=40,s0=S0-1.8,s1=S0+33.3,C=[],pos=[],uv=[],idx=[];for(let i=0;i<=N;i++)C.push(rowAt(s0+(s1-s0)*i/N).p);
    for(let i=0;i<=N;i++){const a=C[Math.max(0,i-1)],b=C[Math.min(N,i+1)],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L,(b[0]-a[0])/L],f=Math.min(1,i/4,(N-i)/4),
      oi=-2.1*(.5+.5*f),oo=(2.05+Math.sin(i*.9)*.15+Math.sin(i*2.3+1)*.1)*(.6+.4*f),s=(s1-s0)*i/N;
      for(const o of[oi,oo]){const x=C[i][0]+n[0]*o,z=C[i][1]+n[1]*o;pos.push(x,gy2(x,z)+.23,z);uv.push(s/6,o/6)}if(i)idx.push(2*i-2,2*i-1,2*i,2*i-1,2*i+1,2*i)}
    const geo=new T3.BufferGeometry();geo.setAttribute('position',new T3.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
    const m=add(new T3.Mesh(geo,new T3.MeshStandardMaterial({map:st,roughness:1,side:T3.DoubleSide,polygonOffset:true,polygonOffsetFactor:-9})),false,true);m.receiveShadow=true}
   const ropeNet=(g,F,NU,NV,r,mat)=>{const segs=[],knots=[],K=3,seg=(a,b)=>{const v=new T3.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=v.length();segs.push(new T3.Matrix4().compose(new T3.Vector3((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),new T3.Quaternion().setFromUnitVectors(new T3.Vector3(0,1,0),v.normalize()),new T3.Vector3(1,L,1)))};   // a knotted rope net as real strands (instanced), F(u,v) -> [x,y,z]
     for(let i=0;i<=NU;i++)for(let j=0;j<NV*K;j++)seg(F(i/NU,j/(NV*K)),F(i/NU,(j+1)/(NV*K)));for(let j=0;j<=NV;j++)for(let i=0;i<NU*K;i++)seg(F(i/(NU*K),j/NV),F((i+1)/(NU*K),j/NV));
     for(let i=0;i<=NU;i++)for(let j=0;j<=NV;j++){const q=F(i/NU,j/NV);knots.push(M4(q[0],q[1],q[2]))}
     inst(g,new T3.CylinderGeometry(r,r,1,5),mat,segs);inst(g,new T3.SphereGeometry(r*2,6,4),mat,knots)};
   // 1. stepping stools: five red mushroom stools, ~35 cm domed tops, each 15 cm higher than the last (0.45 m at the west end -> 1.05 m at the stadium end), 50 cm tops, ~0.8 m apart (instanced)
   {const g=piece(1.55,'steppingStools'),P5=[[-1.5,.1,1.05],[-.7,-.3,.9],[.1,.12,.75],[.85,-.26,.6],[1.6,.18,.45]];   /* user: taller, rising step by step - lowest at the right (west) end seen from the ground, 0.45 -> 1.05 m toward the stadium */
    inst(g,new T3.CylinderGeometry(.04,.05,1,10),STM,P5.map(([x,z,h])=>M4(x,h/2,z,0,0,1,h,1)));
    inst(g,new T3.CylinderGeometry(.25,.24,.07,24),RED,P5.map(([x,z,h])=>M4(x,h-.06,z)));   /* thick rim under a low dome, as in the photo */
    inst(g,new T3.SphereGeometry(.245,22,8,0,Math.PI*2,0,Math.PI/2),RED,P5.map(([x,z,h])=>M4(x,h-.03,z,0,0,1.03,.4,1.03)));
    P5.forEach(([x,z])=>collPt(g,x,z,.26))}
   // 2. pull-up bars: three yellow posts in a short line, two ~1 m bars sharing the middle post, the stadium-side one low (1.5 m), the other tall (2.2 m) (posts instanced)
   {const g=piece(7.6,'pullUpBars'),PX=[[-1,1.5],[0,2.2],[1,2.2]];
    inst(g,new T3.CylinderGeometry(.038,.038,1,12),YEL,PX.map(([x,h])=>M4(x,(h+.06)/2,0,0,0,1,h+.06,1)));
    inst(g,new T3.SphereGeometry(.05,10,6),YEL,PX.map(([x,h])=>M4(x,h+.06,0)));
    pipe(g,[-1,1.5,0],[0,1.5,0],.017,STL);pipe(g,[0,2.2,0],[1,2.2,0],.017,STL);
    PX.forEach(([x])=>collPt(g,x,0,.08))}
   // 3. rope / tyre climbing frame (user photo u-rope.png): faded orange-red 6 cm pipe, three parts joined at shared posts in a zig-zag (plan measured from the photo):
   //    the tyre gallows square to the row (2 m, 1.2 m wide, its top bar overhanging the outer post) with three tyres on short chains - the top two upright and turned
   //    across each other, the bottom one facing out, nearly on the ground; the net frame along the row (top bar 2.4 -> 2.6 m, rungs every 31 cm to 1.4 m) whose green
   //    cargo net hangs from the top bar steeply down to the ground on the pergola side; the ladder wall from the tall corner post back toward the pergola
   //    (top bar rising 2.1 -> 2.6 m, rungs every 30 cm to 1.5 m)
   {const g=piece(12.1,'ropeTyreClimbingFrame'),OR=MS('#bf4429',.65,.2),R=.032,RR=.022,T0=[0,1.6],A=[.09,.4],S=[2.17,.56],B=[2.6,-1.28];
    const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],post=(p,h)=>pipe(g,[p[0],0,p[1]],[p[0],h,p[1]],R,OR),bar=(a,ha,b,hb,r=R)=>pipe(g,[a[0],ha,a[1]],[b[0],hb,b[1]],r,OR,r===R?10:6);
    post(T0,2.0);post(A,2.4);post(S,2.6);post(B,2.63);
    bar(lerp(A,T0,1+.3/Math.hypot(T0[0]-A[0],T0[1]-A[1])),2.0,A,2.0);   // gallows top bar, overhanging the outer post
    bar(A,2.4,S,2.58);for(const h of[.16,.47,.78,1.09,1.4])bar(A,h,S,h,RR);   // net frame
    bar(S,2.08,B,2.6);for(const h of[.3,.6,.9,1.2,1.5])bar(S,h,B,h,RR);       // ladder wall
    {const M=lerp(T0,A,.47);   // tyres: [centre height, tread radius, tube, turn]
     for(const[y,r,tb,ph]of[[1.52,.2,.055,.35],[.93,.2,.055,2.32],[.33,.23,.06,.75]]){const t=sh(new T3.Mesh(new T3.TorusGeometry(r,tb,10,22),TYR));t.position.set(M[0],y,M[1]);t.rotation.y=ph;t.scale.z=1.8;g.add(t)}
     for(const[a,b]of[[2.0,1.775],[1.265,1.185],[.675,.62]])pipe(g,[M[0],a,M[1]],[M[0],b,M[1]],.01,CHN,5);collPt(g,M[0],M[1],.32)}
    {const TL=[A[0],2.38,A[1]],TR=[S[0],2.56,S[1]],BL=[.95,.04,.27],BR=[1.88,.04,-.22],wid=Math.hypot(S[0]-A[0],S[1]-A[1]);   // green cargo net from the net frame's top bar steeply down to the ground on the pergola side
     ropeNet(g,(u,v)=>{const P=[0,1,2].map(k=>(TL[k]*(1-u)+TR[k]*u)*(1-v)+(BL[k]*(1-u)+BR[k]*u)*v),bel=Math.sin(Math.PI*v)*.12;return[P[0]-.05*bel,P[1],P[2]-bel]},Math.round(wid/.3),8,.013,MS('#24573c',.95,0))}
    for(const[p,r]of[[T0,.08],[A,.08],[B,.08]])collPt(g,p[0],p[1],r);collSeg(g,A,S,.1,2.5);collSeg(g,S,B,.1,2.5)}
   // 4. ring traverse, ~6 m along the row: thick bright-yellow 10 cm end pipes rising ~2.4 m and curving inward over the top, a ~1 m yellow grab loop inside
   //    each foot, a navy overhead pipe dipping slightly to the middle, small navy rings close under it every ~45 cm (rings and straps instanced)
   {const g=piece(21.2,'ringTraverse'),RY=.05,A=3.0,RA=.85,Y0=2.4-RA,TOPY=x=>2.4-.09*(1-(x/(A-RA))**2);
    for(const s of[-1,1]){const P=[[s*A,0,0],[s*A,Y0,0]];for(let k=1;k<=10;k++){const an=k/10*Math.PI/2;P.push([s*(A-RA+RA*Math.cos(an)),Y0+RA*Math.sin(an),0])}poly(g,P,RY,YEL);
      const xo=s*(A-.42),L=[[xo-.15*s,0,0],[xo-.15*s,.85,0]];for(let k=1;k<=8;k++){const an=k/8*Math.PI;L.push([xo-.15*s*Math.cos(an),.85+.15*Math.sin(an),0])}L.push([xo+.15*s,0,0]);poly(g,L,.025,YEL);
      collPt(g,s*A,0,.1);collPt(g,xo,0,.2)}
    {const P=[];for(let k=0;k<=12;k++){const x=-(A-RA)+2*(A-RA)*k/12;P.push([x,TOPY(x),0])}poly(g,P,.04,NAV)}
    const xs=[];for(let x=-(A-RA)+.25;x<=A-RA-.24;x+=.45)xs.push(x);
    inst(g,new T3.CylinderGeometry(.012,.012,.1,5),NAV,xs.map(x=>M4(x,TOPY(x)-.09,0)));
    inst(g,new T3.TorusGeometry(.085,.014,8,16),NAV,xs.map(x=>M4(x,TOPY(x)-.22,0)))}
   // 5. the rope net bridge at the podium end (user photo top-swign.png, taken looking west along the row; the red frame ~3 m past the ring traverse in swings.png):
   //    a red box frame - ladder panels at its east and west ends, square to the row, 2.4 m wide in two 1.2 m bays with rungs every 30 cm to 1.6 m
   //    (east panel posts 2.0 / 1.8 / 2.13 m south -> north, west panel 2.39 / 2.07 / 2.42 m), side top rails 4.2 m long rising to the west,
   //    and a teal-green rope net slung between the two side rails, sagging to ~1.3 m down the middle
   {const g=piece(27.4,'ropeNetBridge'),RD2=MS('#b9393a',.6,.2),R=.032,RR=.022,L2=4.2,ZS=-1.2,ZN=1.2,ZM=[ZS,0,ZN],HE=[2.0,1.8,2.13],HW=[2.39,2.07,2.42];
    for(const[x,H]of[[0,HE],[L2,HW]]){for(let k=0;k<3;k++)pipe(g,[x,0,ZM[k]],[x,H[k],ZM[k]],R,RD2);
      for(let k=0;k<2;k++)for(const h of[.1,.4,.7,1.0,1.3,1.6])pipe(g,[x,h,ZM[k]],[x,h,ZM[k+1]],RR,RD2,6);collSeg(g,[x,ZS],[x,ZN],.1,2.2)}
    pipe(g,[0,HE[0],ZS],[L2,HW[0],ZS],R,RD2);pipe(g,[0,HE[2],ZN],[L2,HW[2],ZN],R,RD2);   // side top rails (south, north)
    ropeNet(g,(u,v)=>{const x=v*L2,z=ZS+(ZN-ZS)*u,hS=HE[0]+(HW[0]-HE[0])*v,hN=HE[2]+(HW[2]-HE[2])*v,D=(hS+hN)/2-1.3;return[x,hS+(hN-hS)*u-D*4*u*(1-u)*(.7+.3*Math.sin(Math.PI*v)),z]},7,12,.016,MS('#2e9a7a',.9,0))}}   /* teal net slung between the side rails */
  // ---- school buildings: real OSM footprints (A–G) + traced from imagery ----
  /* North Block front frame (shared with the facade skins below): e = m from the north end of the field front toward the lane, o = m out from the OSM wall toward
     the field. User, Dec 2026 (left-north-face.png + corrections): 10.5 m along the lane face from the field corner the face steps out 1.5 m (a step, not
     a wing) and runs on so to the footbridge; under that stretch the ground floor is recessed - grey pillars on the stepped-out line, the door wall 6 m behind
     them. NBV: lane wall e1, stepped-out line eo, door wall eb, turn oT, end at the footbridge oF. */
  const NBA=[36.8,-100.1],NBB=[22.8,-65.4],NBD=(()=>{const l=Math.hypot(NBB[0]-NBA[0],NBB[1]-NBA[1]);return[(NBB[0]-NBA[0])/l,(NBB[1]-NBA[1])/l]})(),NBE=(e,o)=>[NBA[0]+NBD[0]*e+.928*o,NBA[1]+NBD[1]*e+.374*o],NBV={e1:37.4,eo:38.9,eb:32.3,oT:-9.5,oF:-30.6};
  {const NBK=polyBuilding({name:'North Block',pitch:.62,over:1.6,inset:6,poly:DPSB['459638503'],floors:3,style:'dpsmain',roof:DPS_PAL.pink,tol:1,
     gfCut:p=>{const M=NBE(NBV.e1,(NBV.oT+NBV.oF)/2);let bi=0,bd=1e9,bt=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],ex=b[0]-a[0],ez=b[1]-a[1],t=Math.max(0,Math.min(1,((M[0]-a[0])*ex+(M[1]-a[1])*ez)/(ex*ex+ez*ez))),d=Math.hypot(a[0]+ex*t-M[0],a[1]+ez*t-M[1]);if(d<bd){bd=d;bi=i}}
       const a=p[bi],b=p[(bi+1)%p.length],ex=b[0]-a[0],ez=b[1]-a[1],pr=q=>{const t=((q[0]-a[0])*ex+(q[1]-a[1])*ez)/(ex*ex+ez*ez);return[a[0]+ex*t,a[1]+ez*t]},
         X1=pr(NBE(NBV.e1,NBV.oT)),X2=pr(NBE(NBV.e1,NBV.oF)),ins=[X1,NBE(NBV.eb,NBV.oT),NBE(NBV.eb,NBV.oF),X2];if(Math.hypot(X1[0]-a[0],X1[1]-a[1])>Math.hypot(X2[0]-a[0],X2[1]-a[1]))ins.reverse();
       return p.slice(0,bi+1).concat(ins,p.slice(bi+1))}});
   let d=6,inner=null;for(let k=0;k<5;k++){const q=offsetRing(NBK.p,-d);if(ringOK(NBK.p,q)){inner=q;break}d*=.6}
   if(inner){const cy=NBK.top+(d+1.6)*.62;const t=add(new T3.Mesh(polyGeo(inner,cy+.04,2),new T3.MeshStandardMaterial({color:'#b5b7b4',roughness:.9})));
     let iq=offsetRing(inner,-2.2);if(!ringOK(inner,iq))iq=offsetRing(inner,-.8);if(!ringOK(inner,iq))iq=inner;{const r=hipRoof(iq,cy+.06,.1,2.6,.45),rm=roofMat('#6e7275');   /* the courtyard roof reads grey on the satellite, not red */add(new T3.Mesh(r.slopes,rm));add(new T3.Mesh(r.cap,rm));
       const xs=iq.map(q=>q[0]),zs=iq.map(q=>q[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cz=(Math.min(...zs)+Math.max(...zs))/2;for(const o of[-3,3]){const sk=add(new T3.Mesh(new T3.PlaneGeometry(10,1.0),new T3.MeshStandardMaterial({color:'#9ea4a8',roughness:.4,metalness:.3})));sk.rotation.x=-Math.PI/2;sk.rotation.z=.38;sk.position.set(cx+o*.37,cy+.06+r.top-cy-.4,cz-o*.93)}}
     const xs=inner.map(q=>q[0]),zs=inner.map(q=>q[1]);const wb=add(new T3.Mesh(new T3.BoxGeometry(2.2,1.6,2.2),new T3.MeshStandardMaterial({color:'#eeeeea',roughness:.6})));wb.position.set(Math.min(...xs)+3,cy+.8,Math.min(...zs)+3)}}
  // Main Block: its west front faces the gated-footpath exit. The front is set back 8 m from the OSM line so there is room between the gate and the
  //   foot of the entrance stairs; the outline is cut along the new front line.
  const MBF=(()=>{const P0=simplifyRing(DPSB['459638504'].filter(q=>Math.hypot(q[0]+23.7,q[1]+33.4)>.6&&Math.hypot(q[0]+18.1,q[1]+31.2)>.6&&Math.hypot(q[0]+12.7,q[1]+44.7)>.6).map(q=>(Math.hypot(q[0]+17.1,q[1]+24.6)<.6||Math.hypot(q[0]+7.6,q[1]+2.4)<.6)?[q[0]-5.51,q[1]+2.36]:Math.hypot(q[0]-.3,q[1]+39.5)<.6?[1.419,-42.299]:Math.hypot(q[0]+26.3,q[1]+26.8)<.6?[-25.304,-36.813]:q),1.6),T0=[-37.4,-2.35];let bi=0,bd=1e9;for(let i=0;i<P0.length;i++){const a=P0[i],b=P0[(i+1)%P0.length],dd=Math.hypot((a[0]+b[0])/2-T0[0],(a[1]+b[1])/2-T0[1]);if(dd<bd){bd=dd;bi=i}}
    let A=P0[bi],Bq=P0[(bi+1)%P0.length];const cen=P0.reduce((s,q)=>[s[0]+q[0]/P0.length,s[1]+q[1]/P0.length],[0,0]);
    {const e0=[Bq[0]-A[0],Bq[1]-A[1]],mm=[(A[0]+Bq[0])/2,(A[1]+Bq[1])/2];if(-e0[1]*(mm[0]-cen[0])+e0[0]*(mm[1]-cen[1])<0){const t=A;A=Bq;Bq=t}}
    const L0=Math.hypot(Bq[0]-A[0],Bq[1]-A[1]),ex0=[(Bq[0]-A[0])/L0,(Bq[1]-A[1])/L0],nz0=[-ex0[1],ex0[0]],SET=8,mid=[(A[0]+Bq[0])/2-nz0[0]*SET,(A[1]+Bq[1])/2-nz0[1]*SET];
    const RT=13.73*Math.PI/180,   // user (zebra.png): the entrance turned to face the Administration Block's barred gate (where the guard stands) square on, 17.4 m across
      ex=[ex0[0]*Math.cos(RT)-ex0[1]*Math.sin(RT),ex0[0]*Math.sin(RT)+ex0[1]*Math.cos(RT)],nz=[-ex[1],ex[0]];
    const fz=q=>(q[0]-mid[0])*nz[0]+(q[1]-mid[1])*nz[1],poly=[];for(let i=0;i<P0.length;i++){const a=P0[i],b=P0[(i+1)%P0.length],fa=fz(a),fb=fz(b);if(fa<=0)poly.push(a);if((fa<=0)!==(fb<=0)){const t=fa/(fa-fb);poly.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}
    return{mid,ex,nz,L0,poly,ex0,nz0}})();
  // ...and a recess is cut out of its west wall by the drive for the side entrance (stairs between the bridge and the front platform)
  window.SIDE_ST={TH:.45,O:[25.0,14.0],W2:2.4,NS:17,TR:.3};   // side stairs by the bridge: turn off square to the road, foot of the flight, half-width, steps, tread
  let MBE=null;{const GA=[-60.5,-9.6],gx=[.3726,-.9278],gz=[.9278,.3726],Gx=q=>(q[0]-GA[0])*gx[0]+(q[1]-GA[1])*gx[1],Gz=q=>(q[0]-GA[0])*gz[0]+(q[1]-GA[1])*gz[1];
    const clipHP=(poly,f)=>{const out=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],fa=f(a),fb=f(b);if(fa<=0)out.push(a);if((fa<=0)!==(fb<=0)){const t=fa/(fa-fb);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out};
    const P=MBF.poly,S=window.SIDE_ST,sc=Math.cos(S.TH),ss=Math.sin(S.TH),Su=q=>(Gx(q)-S.O[0])*sc-(Gz(q)-S.O[1])*ss,Sv=q=>(Gx(q)-S.O[0])*ss+(Gz(q)-S.O[1])*sc;
    const cutR=(pcs,U,V,u0,u1,v0,v1)=>pcs.flatMap(pc=>[clipHP(pc,q=>U(q)-u0),clipHP(pc,q=>u1-U(q)),clipHP(clipHP(clipHP(pc,q=>u0-U(q)),q=>U(q)-u1),q=>v1-V(q)),clipHP(clipHP(clipHP(pc,q=>u0-U(q)),q=>U(q)-u1),q=>V(q)-v0)]).filter(pc=>pc.length>=3&&Math.abs(polyArea(pc))>1);
    const pieces=cutR(cutR([P],Gx,Gz,22.5,30.8,9.5,15.3),Su,Sv,-S.W2-.3,S.W2+1.2,-1.5,S.NS*S.TR+1.2)
      .flatMap(pc=>{const M=MBF,Fx=q=>(q[0]-M.mid[0])*M.ex[0]+(q[1]-M.mid[1])*M.ex[1],Fz=q=>(q[0]-M.mid[0])*M.nz[0]+(q[1]-M.mid[1])*M.nz[1];   // the porch recess behind the entrance
        return [clipHP(pc,q=>Fx(q)+7.2),clipHP(pc,q=>7.2-Fx(q)),clipHP(clipHP(clipHP(pc,q=>-7.2-Fx(q)),q=>Fx(q)-7.2),q=>Fz(q)+1.2)]})
      .filter(pc=>pc.length>=3&&Math.abs(polyArea(pc))>4).sort((a,b)=>Math.abs(polyArea(b))-Math.abs(polyArea(a)));
    const TW=[-27.6,-24.2];const MFz=q=>(q[0]-MBF.mid[0])*MBF.nz[0]+(q[1]-MBF.mid[1])*MBF.nz[1];
    // roofs per the Google satellite: the north half (behind the lane) is brown-red clay tile; the south half is red sheet with big solar arrays over its front (west) 10 m
    pieces.forEach((pc,i)=>{const north=pc.reduce((s,q)=>s+q[1],0)/pc.length<-30;
      const r=polyBuilding(Object.assign({name:'Main Block',pitch:north?.3:.04,over:.35,poly:pc,simplify:false,floors:4,style:'dpsmain',roof:north?DPS_TILE:DPS_PAL.pink,tile:north,mapc:north?DPS_TILE:DPS_PAL.pink,towers:[],inset:3},
        north?{}:{solarPatch:p=>{const c=clipHP(p,q=>-10-MFz(q));if(c.length<3||polyArea(c)<6)return[];const s=offsetRing(c,-.35);return ringOK(c,s)?[s]:[]}}));if(i===0)MBE=r})}
  const MB=polyBuilding({name:'South Block',poly:[[-15.1,21.3],[-8.99,5.39],[4.81,10.69],[8.3,1.6],[21.66,6.80],[14.87,24.57],[38.21,33.49],[36.57,37.79],[51.38,43.55],[55.85,43.91],[55.85,54.95],[24.86,43.10],[24.6,43.8],[-3.8,32.9],[-1.4,26.6],[-15.1,21.3]],floors:5,roof:DPS_PAL.pink,style:'dpsmain',pitch:.5,over:.5,inset:5.5,tol:1.2,solarSlopes:[{at:[10.4,38.4],f0:.06,f1:.94,v0:.1,v1:.9}]});   // satellite: a solar array along the south slope of the middle range
  // ---------- the recessed link block filling the gap between the Main Block's south-east corner and the South Block's north-west corner (user photo actual-gap.png):
  //   red brick with grey floor bands, 4 floors like the Main Block, set 2.5 m back from the courtyard faces, narrow windows, a ground-floor doorway
  //   under a small flat canopy on one grey pillar, the footpath brought up to it. Local frame: u along the South Block's north face, v back (away from the courtyard).
  {const O=[-13.02,3.86],du=[.934,.358],dv=[-.358,.934],LQ=(u,v)=>[O[0]+du[0]*u+dv[0]*v,O[1]+du[1]*u+dv[1]*v];
   const U0=.4,U1=4.6,SB=2.5,DEP=3.5,FH=3.5,NF=4,H=FH*NF,W=U1-U0,cu=(U0+U1)/2,base=MAP.height(...LQ(cu,SB));
   const g=new T3.Group();g.position.set(O[0],base,O[1]);g.rotation.y=Math.atan2(-du[1],du[0]);WORLD.add(g);
   const GREY=dpsGrey(),bx=(w,h,d,mat,x,y,z)=>{const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);g.add(m);return m};
   const pl=(w,h,mat,x,y,z,ry)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=ry;g.add(m);return m};
   bx(W,H,DEP,dpsBrickMat(W,H),cu,H/2,SB+DEP/2);   /* brick body */
   bx(W+.3,.35,DEP+.3,GREY,cu,H+.17,SB+DEP/2);   /* flat roof coping */
   for(const z of[SB,SB+DEP])for(let f=1;f<NF;f++)bx(W,.3,.24,GREY,cu,f*FH,z);   /* grey floor bands, front and back */
   for(const u of[U0+.25,U1-.25])bx(.42,H,.3,GREY,u,H/2,SB-.05);   /* grey corner pilasters */
   for(const[z,ry]of[[SB-.02,Math.PI],[SB+DEP+.02,0]])for(let f=0;f<NF;f++)for(const k of[-1,1]){if(f===0&&z<SB+1&&k<0)continue;
     const x=f===0&&z<SB+1?cu+1.15:cu+k*.85,y=f*FH+1.05+.9;pl(.62,1.8,dpsWinMat(1,1,31+f*2+(k>0)),x,y,z,ry);bx(.74,.07,.18,GREY,x,y-.94,z+(ry?-.08:.08))}   /* narrow windows */
   {const dx=cu-.35;pl(1.5,2.45,new T3.MeshStandardMaterial({color:'#3b2a20',roughness:.8}),dx,1.23,SB-.03,Math.PI);pl(1.2,2.2,new T3.MeshStandardMaterial({color:'#20262b',roughness:.3,metalness:.3}),dx,1.12,SB-.05,Math.PI);
    bx(2.6,.16,1.9,GREY,dx,2.95,SB-.95);bx(.26,2.9,.26,GREY,dx+1.05,1.45,SB-1.7)}   /* entrance doorway, small flat canopy, one pillar */
   g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});
   const fp=[LQ(U0,SB),LQ(U1,SB),LQ(U1,SB+DEP),LQ(U0,SB+DEP)];COLL.push({poly:fp,h:base+H});FEAT.push({t:'poly',pts:fp,c:'#c3c7ca',k:'bld',name:'Link block'});
   {const fx=cu-.35;polyFlat([LQ(fx-1.1,-3),LQ(fx+1.1,-3),LQ(fx+1.1,SB-.02),LQ(fx-1.1,SB-.02)],new T3.MeshStandardMaterial({color:'#d6d3cc',roughness:.9}),.05)}   /* footpath up to the doorway */
   COLL.push({cx:LQ(cu+.7,SB-1.7)[0],cz:LQ(cu+.7,SB-1.7)[1],r:.2})}
  // ---------- Main Block entrance (Apr 2021 visitor photo): the building you face after the gated footpath. A central block stands forward of the
  //   entrance face, the teal DELHI PUBLIC SCHOOL SRINAGAR band over the glazed wooden doors, a landing and wide grey steps; a weeping tree and
  //   rounded clipped bushes on a raised bed to the left, a tall clipped column topiary and a bush against the forward wing on the right, maroon railing.
  // the entrance is on the west face of the Main Block, which looks straight back at you as you come out of the gated footpath (about 27 m ahead)
  {const {mid,ex,nz,L0}=MBF;window.MB_ENT={mid,ex,nz,L0};
   const LF=(x,z)=>[mid[0]+ex[0]*x+nz[0]*z,mid[1]+ex[1]*x+nz[1]*z];const base=MBE.g.position.y;const g=new T3.Group();g.position.set(mid[0],base,mid[1]);g.rotation.y=Math.atan2(-ex[1],ex[0]);WORLD.add(g);
   const Mm=(c,r=.85,o={})=>new T3.MeshStandardMaterial(Object.assign({color:c,roughness:r},o));const bx=(w,h,d,mat,x,y,z)=>{const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);g.add(m);return m};
   // ===== The Main Block front, built piece by piece from the 2025 photo (main-building.png). Local frame: x along the front (to the viewer's right),
   //   z out of the front, y up from the drive. P = the raised entrance platform level (1.5 m). Everything below is measured off that photo.
   const P=4.2,TOP=13.4;   // facade heights are measured from the platform level
   const GREY=dpsGrey(),GREYD=dpsGreyD(),brickMat=dpsBrickMat;   // the Main Block palette (w1-core DPS_PAL) — every campus building uses these
   const plane=(w,h,mat,x,y,z,ry=0)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=ry;g.add(m);return m};
   const brickPlane=(x0,x1,y0,y1,z)=>plane(x1-x0,y1-y0,brickMat(x1-x0,y1-y0),(x0+x1)/2,P+(y0+y1)/2,z);
   // wooden window groups: teak-brown frames, a row of small fanlights over tall casements, glass with net curtains and reflections
   const winMat=dpsWinMat;
   const win=(x0,x1,y0,y1,z,n,fan,seed)=>{plane(x1-x0,y1-y0,winMat(n,fan,seed),(x0+x1)/2,P+(y0+y1)/2,z+.015);bx(x1-x0+.14,.07,.22,GREYD,(x0+x1)/2,P+y0-.03,z+.1)};
   const band=(x0,x1,y0,y1,z,d=.26)=>bx(x1-x0,y1-y0,d,GREY,(x0+x1)/2,P+(y0+y1)/2,z+d/2-.02);
   const column=(x,z,y0=-P+.02,y1=TOP+.2,w=.42)=>bx(w,y1-y0,.34,GREY,x,P+(y0+y1)/2,z+.15);
   const ac=(x,y,z)=>{bx(.8,.55,.32,Mm('#e9e9e6',.5),x,P+y,z+.17);const f=plane(.42,.42,Mm('#6c7072',.6),x-.12,P+y,z+.335)};
   // ---- the three parts of the front: left wing | central block (2 wide bays, the sign, the open porch) | right wing; then the right wing returns back
   const CX0=-7.2,CX1=7.2,CZ=3.0,LX0=-19,RX1=14.4;
   for(const[x0,x1,name]of[[LX0,CX0,'L'],[CX1,RX1,'R']])polyBuilding({name:'Main Block',poly:[LF(x0,0),LF(x1,0),LF(x1,-8),LF(x0,-8)],floors:4,style:'dpsmain',roof:DPS_PAL.pink,pitch:.04,over:.35,inset:3,simplify:false,y:base+P-.7,mapc:DPS_PAL.pink,solarPatch:p=>{const s=offsetRing(p,-.7);return ringOK(p,s)?[s]:[]}});   // red sheet + solar (satellite)
   {const bm=Mm('#8a4a3c',.9);bx(CX1-CX0,TOP-4.15,CZ+1.4,bm,0,P+(4.15+TOP)/2,(CZ-1.4)/2)}   // central block body over the open porch
   // left wing: two bays, four storeys (ground floor at platform level), AC units on the top two floors of the outer bay
   brickPlane(LX0,CX0,-.0,TOP,.02);const LB=[[LX0,-13.0],[-13.0,CX0]];
   for(const[y0,y1]of[[.75,1.0],[4.3,4.7],[7.7,8.1],[10.8,11.25]])band(LX0,CX0,y0,y1,.02);band(LX0-.2,CX0,TOP-.45,TOP+.15,.02,.6);
   for(const x of[LX0+.2,-13.0])column(x,.02);
   LB.forEach(([a,b],i)=>{const m=.55;win(a+m,b-m,1.0,2.75,.02,5,true,11+i);win(a+m,b-m,4.7,6.45,.02,5,true,13+i);win(a+m,b-m,8.1,10.1,.02,5,true,15+i);win(a+m+.4,b-m-.4,11.25,12.1,.02,5,false,17+i)});
   ac(-17.6,10.55,.02);ac(-17.6,12.55,.02);
   // right wing: a narrow bay with two-light windows, then a bay of low strip windows; the building turns back at its far end
   brickPlane(CX1,RX1,0,TOP,.02);for(const[y0,y1]of[[.75,1.0],[4.3,4.7],[7.7,8.1],[10.8,11.25]])band(CX1,RX1,y0,y1,.02);band(CX1,RX1+.2,TOP-.45,TOP+.15,.02,.6);
   column(10.35,.02);column(RX1-.2,.02);
   for(const[y0,y1]of[[1.0,2.75],[4.7,6.45],[8.1,10.1],[11.25,12.1]]){win(8.25,10.0,y0,y1,.02,2,true,21);win(10.9,13.9,y1-.62,y1,.02,6,false,22)}
   // central block: projects CZ in front of the wings; its upper floors carry on over a deep open porch (doors recessed 6 m behind the top step)
   const PX=5.3,DZ=-1.2,PH4=4.15,Z1=CZ+.3;   // porch half-width, the door line behind the wing face, porch clear height
   brickPlane(CX0,CX1,PH4,TOP,CZ);
   for(const x of[CX0+.21,CX1-.21])column(x,CZ);column(0,CZ,5.45,TOP+.2);
   for(const[y0,y1]of[[5.4,5.55],[8.5,8.9],[9.95,10.1]])band(CX0,CX1,y0,y1,CZ);band(CX0-.3,CX1+.3,TOP-.5,TOP+.25,CZ,.8);
   win(-6.5,-.45,5.55,8.0,CZ,8,true,31);win(.45,6.5,5.55,8.0,CZ,8,true,32);win(-6.5,-.45,10.1,12.4,CZ,8,true,33);win(.45,6.5,10.1,12.4,CZ,8,true,34);
   for(const s of[-1,1])plane(CZ,TOP-PH4,brickMat(CZ,TOP-PH4),s*CX1,P+(PH4+TOP)/2,CZ/2,s*Math.PI/2);   // side returns of the projecting bay
   // ---- the porch: ceiling under the projecting bay, brick side walls, ONE square grey pillar in the middle under the sign, wooden glazed doors either side of it
   {const ceil=Mm('#d6d4cd',.85,{emissive:COL('#3a3936')});bx(2*CX1,.25,CZ-DZ,ceil,0,P+PH4-.12,(CZ+DZ)/2);
     {const mr=Mm('#6e1f2a',.45,{metalness:.4}),GH=1.05,Zg0=DZ+.05,Zg1=Z1-.05;   // maroon grilles along both sides of the porch path: vertical bars, three rails along the top
       for(const s of[-1,1]){const x=s*PX;for(const y of[GH,GH-.12,GH-.24])bx(.05,.05,Zg1-Zg0,mr,x,P+y,(Zg0+Zg1)/2);for(let z=Zg0;z<=Zg1+.001;z+=.12)bx(.025,GH,.025,mr,x,P+GH/2,z);for(const z of[Zg0,Zg1])bx(.07,GH+.05,.07,mr,x,P+(GH+.05)/2,z);
         COLL.push({seg:[...LF(x,Zg0),...LF(x,Zg1)],r:.08,h:base+P+GH+.3})}}
     const doorT=canvasTex(1400,548,(c,w,h)=>{c.fillStyle='#c4594b';c.fillRect(0,0,w,h);const R=rng(55);for(let i=0;i<2500;i++){c.fillStyle=`rgba(0,0,0,${R()*.05})`;c.fillRect(R()*w,R()*h,3,3)}
       const grp=dpsGlazedDoors(c,h);
       grp(60,640);grp(760,1340);c.fillStyle='#f2efe6';c.fillRect(672,250,56,74);c.fillStyle='#2a2a2a';for(const y of[262,276,290])c.fillRect(680,y,40,4)});
     brickPlane(-CX1,-PX,0,PH4,DZ+.02);brickPlane(PX,CX1,0,PH4,DZ+.02);plane(2*PX,PH4,new T3.MeshStandardMaterial({map:doorT,roughness:.45,color:'#9a9a9a',emissive:COL('#3a3a3a'),emissiveMap:doorT}),0,P+PH4/2,DZ+.02);
     bx(.62,PH4,.62,GREY,0,P+PH4/2,CZ-.6);{const p=LF(0,CZ-.6);COLL.push({cx:p[0],cz:p[1],r:.42})}
     COLL.push({seg:[...LF(-CX1,DZ+.1),...LF(CX1,DZ+.1)],r:.12,h:base+20})}
   // the teal sign band across the central bay, just above the porch, crest at each end
   {const st=canvasTex(2600,240,(c,w,h)=>{c.fillStyle='#12806a';c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.07)';c.fillRect(0,0,w,h*.4);c.fillStyle='#fff';c.font='bold 150px Arial';c.textAlign='center';c.textBaseline='middle';
       c.fillText('DELHI PUBLIC SCHOOL SRINAGAR',w/2,h/2+6,w-420);drawDPSCrest(c,150,h/2+4,1.2);drawDPSCrest(c,w-150,h/2+4,1.2)});
     bx(14.2,1.2,.25,Mm('#12806a',.6),0,P+4.8,CZ+.14);plane(14.15,1.15,new T3.MeshStandardMaterial({map:st,roughness:.6,color:'#9a9a9a',envMapIntensity:.3,emissive:COL('#555555'),emissiveMap:st}),0,P+4.8,CZ+.27)}
   // ---- steps: porch/platform level P -> upper flight (6 risers, central-bay width) -> wide deep landing at P/2 -> lower flight (6 risers, very wide) -> drive.
   //   The bottom step stays where it was, so the distance from the gate to the stairs is unchanged.
   const stoneA=Mm('#8f8c86',.95,{emissive:COL('#2e2d2a')}),stoneB=Mm('#85827c',.95,{emissive:COL('#2a2926')}),nose=Mm('#a9a69f',.85,{emissive:COL('#333230')}),RS=P/12,TD=.44;
   const brickS=new T3.MeshStandardMaterial({map:TEX.brick,roughness:.9,color:'#b8b8b8'});
   const Z2=Z1+5*TD,Z4=18.66,Z3=Z4-5*TD,UX0=-6.5,UX1=6.5,LX=-6.6,LXR=12.5,ZRT=4.6,TL=P/2+.3;
   const quad=(x0,x1,z0,z1)=>[LF(x0,z0),LF(x1,z0),LF(x1,z1),LF(x0,z1)];
   bx(CX1-CX0,P,Z1+.6,stoneB,0,P/2,(Z1-.6)/2);addFloor(quad(CX0,CX1,-.6,Z1),P);                 // the front slab at porch level
   bx(2*CX1,P,-.6-DZ,stoneB,0,P/2,(DZ-.6)/2);addFloor(quad(-CX1,CX1,DZ,-.6),P);                    // the porch floor, back to the doors
   bx(RX1-UX1,P,ZRT+.6,brickS,(UX1+RX1)/2,P/2,(ZRT-.6)/2);addFloor(quad(UX1,RX1,-.6,ZRT),P);    // right-hand terrace in front of the right wing
   bx(LXR-LX,P/2,Z3-Z1,stoneB,(LX+LXR)/2,P/4,(Z1+Z3)/2);addFloor(quad(LX,LXR,Z2,Z3),P/2);         // the landing (runs under the upper flight)
   for(let k=0;k<5;k++){const h=P-(k+1)*RS,z0=Z1+k*TD;bx(UX1-UX0,h-P/2,TD,k%2?stoneA:stoneB,0,P/2+(h-P/2)/2,z0+TD/2);bx(UX1-UX0,.03,.05,nose,0,h,z0+.02);addFloor(quad(UX0,UX1,z0,z0+TD),h)}
   bx(UX1-UX0,.03,.05,nose,0,P/2,Z2+.02);
   for(let k=0;k<5;k++){const h=P/2-(k+1)*RS,z0=Z3+k*TD;bx(LXR-LX,h,TD,k%2?stoneA:stoneB,(LX+LXR)/2,h/2,z0+TD/2);bx(LXR-LX,.03,.05,nose,(LX+LXR)/2,h,z0+.02);addFloor(quad(LX,LXR,z0,z0+TD),h)}
   bx(LXR-LX,.03,.05,nose,(LX+LXR)/2,P/2,Z3+.02);
   {const zy=Mm('#e9d98e',.8,{polygonOffset:true,polygonOffsetFactor:-6}),zw=Mm('#eeeeea',.8,{polygonOffset:true,polygonOffsetFactor:-6});for(let k=0;k<20;k++){const s=new T3.Mesh(new T3.PlaneGeometry(13,.55),k%2?zw:zy);s.rotation.x=-Math.PI/2;const zk=Z4+.6+k*.8,hy=Math.max(...[-5,1.5,8].map(x=>{const q=LF(x,zk);return MAP.height(q[0],q[1])}))-base;s.position.set(1.5,Math.max(.02,hy)+.13,zk);s.renderOrder=2;g.add(s)}}   // yellow and white alternately from the foot of the stairs to the barred gate (user, zebra.png)
   // ---- left veranda: only slightly raised (just above the landing), red-brick sides, its outer edge cut back on the diagonal so the drive keeps its full width
   const zr=(()=>{const{ex0,nz0}=MBF,K=x=>{const z=(4.49+.706*(x-LX0))/.708;return[mid[0]+ex0[0]*x+nz0[0]*z,mid[1]+ex0[1]*x+nz0[1]*z]},toL=q=>[(q[0]-mid[0])*ex[0]+(q[1]-mid[1])*ex[1],(q[0]-mid[0])*nz[0]+(q[1]-mid[1])*nz[1]],k1=toL(K(LX0-10)),k2=toL(K(LX0+30));
     return x=>k1[1]+(x-k1[0])*(k2[1]-k1[1])/(k2[0]-k1[0])})();   // the kerb line is fixed in the world; re-expressed in the turned frame   // local z of the drive's kerb line (from the gallery-frame road edge)
   const LT=[[LX0,-.6],[LX,-.6],[LX,zr(LX)-2.7],[LX0,zr(LX0)-2.7]];
   brickPlane(LX0,CX0,-P,0,.02);band(LX0,CX0,-.3,0,.02);   // brick below the left wing's ground floor, down to the veranda
   // ---- planting: clipped rounded hedges, two weeping trees flanking the entrance, the two round clipped bushes, red railings
   const LEAF=[],leafCols=['#465f27','#526d2d','#3b5222','#5f7a33','#425a25','#32481f'];const R=rng(707);
   const blob=(cx,cy,cz,rx,ry,rz,n,s=.26)=>{for(let k=0;k<n;k++){const u=R()*2-1,a=R()*6.283,r=Math.cbrt(.35+R()*.65);const q=Math.sqrt(1-u*u);LEAF.push([cx+Math.cos(a)*q*rx*r,cy+u*ry*r,cz+Math.sin(a)*q*rz*r,s*(.7+R()*.6)])}};
   const hedge=(x0,x1,z0,z1,y0,h,n)=>{for(let k=0;k<n;k++){const t=R(),f=Math.min(1,4*t*(1-t)+.35);LEAF.push([x0+R()*(x1-x0),y0+h*(.15+.85*R()*f),z0+R()*(z1-z0),.24*(.7+R()*.6)])}bx(x1-x0-.2,h-.25,z1-z0-.2,Mm('#4a672c',.95),(x0+x1)/2,y0+(h-.25)/2,(z0+z1)/2);
     COLL.push({poly:quad(x0,x1,z0,z1),h:base+y0+h})};
   const weep=(cx,cz,y0,H)=>{bx(.22,H*.75,.22,Mm('#5b4532',.9),cx,y0+H*.375,cz);for(let k=0;k<2600;k++){const a=R()*6.283,rr=Math.sqrt(R()),top=y0+H-rr*rr*H*.5;const y=top-Math.pow(R(),.7)*(top-y0-.1);LEAF.push([cx+Math.cos(a)*(.3+rr*1.6),y,cz+Math.sin(a)*(.25+rr*1.1),.11+R()*.06])}
     const p=LF(cx,cz);COLL.push({cx:p[0],cz:p[1],r:1.5})};
   weep(-9.0,2.6,0,9.8);weep(8.9,2.6,P,5.6);
   blob(-13.4,2.0,1.7,2.0,2.1,1.9,2200,.2);{const p=LF(-13.4,1.7);COLL.push({cx:p[0],cz:p[1],r:1.9})}
   blob(13.4,P+2.0,2.0,2.4,1.9,1.9,2400,.2);{const p=LF(13.4,2.0);COLL.push({cx:p[0],cz:p[1],r:2.0})}
   hedge(-8.3,CX0-.05,-.5,Z1+.1,0,2.4,500);hedge(LX-1.1,LX-.05,Z1,Z3,0,2.4,800);   // along the sides of the platform and landing, at ground level
   plane(Z1+.6,P,brickMat(Z1+.6,P),CX0-.01,P/2,(Z1-.6)/2,-Math.PI/2);plane(Z3-Z1,P/2,brickMat(Z3-Z1,P/2),LX-.01,P/4,(Z1+Z3)/2,-Math.PI/2);
   hedge(UX1+.1,LXR-.1,ZRT+.1,Z2+1.0,P/2,1.8,900);       // right of the upper flight, on the landing
   hedge(LXR+.1,15.0,ZRT+.1,Z4-.2,0,2.6,1500);           // right of the landing and the lower flight, at ground level
   for(let x=LX0;x<LX-.01;x+=1.0){const x1=Math.min(LX,x+1.0),z=zr((x+x1)/2);hedge(x,x1+.05,z-2.6,z-.2,0,2.75,240)}   // along the veranda's diagonal front, down to the drive
   {const geo=new T3.SphereGeometry(1,7,5),im=new T3.InstancedMesh(geo,new T3.MeshStandardMaterial({roughness:.9,emissive:COL('#1c2812')}),LEAF.length),dm=new T3.Object3D(),cc=new T3.Color();
     LEAF.forEach(([x,y,z,s],i)=>{dm.position.set(x,y,z);dm.rotation.set(R()*3,R()*3,R()*3);dm.scale.set(s,s*.8,s);dm.updateMatrix();im.setMatrixAt(i,dm.matrix);im.setColorAt(i,cc.set(leafCols[(R()*leafCols.length)|0]))});
     im.instanceColor.needsUpdate=true;im.castShadow=true;im.receiveShadow=true;g.add(im)}
   // low red metal railings: along the veranda's diagonal edge and its end, and along the right terrace
   {const rr=Mm('#b3232c',.5,{metalness:.3});const rail=(x0,z0,x1,z1,y,H=1.05)=>{const L=Math.hypot(x1-x0,z1-z0),ang=Math.atan2(-(z1-z0),x1-x0),xc=(x0+x1)/2,zc=(z0+z1)/2;
       for(const yy of[.06,H])bx(L,.06,.06,rr,xc,y+yy,zc).rotation.y=ang;const n=Math.round(L/.2);for(let k=0;k<=n;k++){const t=k/n;bx(.035,H,.035,rr,x0+(x1-x0)*t,y+H/2,z0+(z1-z0)*t)}
       COLL.push({seg:[...LF(x0,z0),...LF(x1,z1)],r:.08,h:base+y+H+.2})};
     rail(UX1+.15,ZRT-.15,RX1,ZRT-.15,P)}
   g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}})}

  // ---------- the long gallery block on the left of the drive as you come out of the gated footpath (2023 vlog 5:58-6:50 + satellite) ----------
  //   ~79 m x 12.6 m (OSM way 459638502), three storeys under a grey pitched sheet roof. Its front faces the drive (east); see left-building.png:
  //   a plain ground floor, ONE cantilevered veranda on the middle floor, a solid top floor out over it; at ground level a strip of
  //   calla lilies behind a low green railing. A teal covered footbridge crosses the drive at first-floor level to the Main Block, with a zebra crossing
  //   under it; school buses stand along the drive.
  {const A=[-60.5,-9.6],B=[-31.1,-82.8],LEN=Math.hypot(B[0]-A[0],B[1]-A[1]),ex=[(B[0]-A[0])/LEN,(B[1]-A[1])/LEN],nz=[-ex[1],ex[0]],DEP=12.6,GD=2.3,FH=3.5,NF=3;
   const LG=(x,z)=>[A[0]+ex[0]*x+nz[0]*z,A[1]+ex[1]*x+nz[1]*z];const base=Math.min(...[[0,0],[LEN,0],[LEN,-DEP],[0,-DEP]].map(([x,z])=>{const p=LG(x,z);return MAP.height(p[0],p[1])}));
   const g=new T3.Group();g.position.set(A[0],base,A[1]);g.rotation.y=Math.atan2(-ex[1],ex[0]);WORLD.add(g);
   const Mm=(c,r=.85,o={})=>new T3.MeshStandardMaterial(Object.assign({color:c,roughness:r},o));const bx=(w,h,d,mat,x,y,z)=>{const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);g.add(m);return m};
   // rebuilt from the drive-side photo (left-building.png), all in the Main Block palette:
   //   ground floor — a plain brick wall with big multi-pane wooden windows set straight into it (no columns, no corridor);
   //   middle floor — the ONLY veranda: its slab cantilevers GD out on angled light-grey concrete brackets, a teal vertical-bar railing along the
   //     edge, wooden windows set back behind it;
   //   top floor — a solid wall flush with the veranda edge with a row of smaller wooden windows; its floor slab is the veranda's ceiling;
   //   a sloped grey sheet roof with an overhang, a gutter and drain pipes down the front.
   const GREY=dpsGrey(),GREYD=dpsGreyD(),TEAL=Mm('#2b8a7c',.45,{metalness:.35}),ceil=Mm(DPS_PAL.ceil,.85,{emissive:COL('#3a3936')}),bodyM=dpsMaroon();
   const plane=(w,h,mat,x,y,z,ry=0)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=ry;g.add(m);return m};
   const soffit=(y,z0,z1)=>{const m=new T3.Mesh(new T3.PlaneGeometry(LEN,z1-z0),ceil);m.rotation.x=Math.PI/2;m.position.set(LEN/2,y,(z0+z1)/2);g.add(m)};
   const inst=(geo,mat,list)=>{const im=new T3.InstancedMesh(geo,mat,list.length),d=new T3.Object3D();list.forEach(([x,y,z],i)=>{d.position.set(x,y,z);d.updateMatrix();im.setMatrixAt(i,d.matrix)});g.add(im);return im};
   const facP=(w,h,x,y,z,ry)=>{const geo=new T3.PlaneGeometry(w,h),uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/FACADE_TILE.w,uv.getY(i)*h/FACADE_TILE.h);const m=new T3.Mesh(geo,facadeMat('dpsmain'));m.position.set(x,y,z);m.rotation.y=ry;g.add(m)};
   const Y1=.45,Y2=Y1+FH,Y3=Y2+FH,H=Y1+NF*FH,SL=.25,XB=.41*LEN;   // ground / veranda / top floor levels, roof plate, slab thickness; the footbridge lands at XB
   const NB=Math.round(LEN/3.6),BAY=LEN/NB,bays=[...Array(NB).keys()].map(k=>(k+.5)*BAY);
   // closed volumes: the body behind the ground-floor wall, the top floor out over the veranda to the front line, a grey plinth
   bx(LEN,H,DEP-GD,bodyM,LEN/2,H/2,-(DEP+GD)/2);
   bx(LEN,H-(Y3-SL),GD,bodyM,LEN/2,(H+Y3-SL)/2,-GD/2);
   bx(LEN+.1,Y1,DEP-GD+.1,GREY,LEN/2,Y1/2,-(DEP+GD)/2);
   facP(LEN,H-Y1,LEN/2,(Y1+H)/2,-DEP-.01,Math.PI);   // the back (west) wall
   for(const s of[0,1]){const x=s?LEN+.01:-.01,ry=s?Math.PI/2:-Math.PI/2;facP(DEP-GD,H-Y1,x,(Y1+H)/2,-(DEP+GD)/2,ry);
     plane(GD,H-Y2,dpsBrickMat(GD,H-Y2),x,(Y2+H)/2,-GD/2,ry);bx(.25,Y3-SL-Y2,GD,bodyM,s?LEN-.125:.125,(Y2+Y3-SL)/2,-GD/2)}   // veranda end walls + top-floor ends
   COLL.push({poly:[LG(0,-GD),LG(LEN,-GD),LG(LEN,-DEP),LG(0,-DEP)],h:base+H+4});
   // ground floor: plain brick wall, one big 4 x 4-pane wooden window per bay, grey sills
   plane(LEN,Y2-SL-Y1,dpsBrickMat(LEN,Y2-SL-Y1),LEN/2,(Y1+Y2-SL)/2,-GD+.01);
   inst(new T3.PlaneGeometry(2.7,2.3),dpsGridMat(4,4,31),bays.map(x=>[x,Y1+1.75,-GD+.025]));
   inst(new T3.BoxGeometry(2.84,.07,.22),GREYD,bays.map(x=>[x,Y1+.57,-GD+.1]));
   // middle floor: the veranda slab (grey edge, pale soffit) on angled brackets, the set-back wall with wooden windows, a door where the bridge lands
   bx(LEN,SL,GD,GREY,LEN/2,Y2-SL/2,-GD/2);soffit(Y2-SL-.005,-GD,0);
   plane(LEN,Y3-SL-Y2,dpsBrickMat(LEN,Y3-SL-Y2),LEN/2,(Y2+Y3-SL)/2,-GD+.01);
   const nearB=x=>Math.abs(x-XB)<BAY/2;
   inst(new T3.PlaneGeometry(2.6,2.1),dpsGridMat(4,3,33),bays.filter(x=>!nearB(x)).map(x=>[x,Y2+1.75,-GD+.025]));
   inst(new T3.BoxGeometry(2.74,.07,.22),GREYD,bays.filter(x=>!nearB(x)).map(x=>[x,Y2+.67,-GD+.1]));
   plane(1.9,2.55,dpsGridMat(2,4,35),XB,Y2+1.28,-GD+.025);
   {const sh=new T3.Shape();sh.moveTo(.1,0);sh.lineTo(GD,0);sh.lineTo(GD,-1.0);sh.lineTo(.1,-.24);sh.closePath();   // bracket profile: deep at the wall, thin at the edge
     const bg=new T3.ExtrudeGeometry(sh,{depth:.3,bevelEnabled:false});bg.rotateY(Math.PI/2);bg.translate(-.15,0,0);
     const xs=[...Array(NB+1).keys()].map(k=>Math.min(LEN-.35,Math.max(.35,k*BAY)));
     const xk=xs.filter(x=>Math.abs(x-XB)>1.75);inst(bg,GREY,[...xk.map(x=>[x,Y2-SL,0]),...xk.map(x=>[x,Y3-SL,0])])}
   {const barT=canvasTex(256,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,6);c.fillRect(0,h-5,w,5);for(let x=3;x<w;x+=16)c.fillRect(x,0,4,h)});
     const seg=(x0,x1)=>{const L=x1-x0,geo=new T3.PlaneGeometry(L,1.0),uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*L/1.6);
       const m=new T3.Mesh(geo,new T3.MeshStandardMaterial({color:'#2b8a7c',map:barT,alphaTest:.5,side:T3.DoubleSide,roughness:.45,metalness:.3}));m.position.set((x0+x1)/2,Y2+.5,-.08);g.add(m);
       bx(L,.06,.08,TEAL,(x0+x1)/2,Y2+1.02,-.08);for(let k=0;k<=Math.round(L/BAY);k++)bx(.06,1.05,.06,TEAL,x0+k*L/Math.round(L/BAY),Y2+.52,-.08)};
     seg(.25,XB-1.4);seg(XB+1.4,LEN-.25)}
   // top floor: flush with the veranda edge, grey slab edge and top band, a row of smaller wooden windows; its underside is the veranda ceiling
   soffit(Y3-SL-.005,-GD,0);
   bx(LEN+.02,SL+.12,.08,GREY,LEN/2,Y3-SL/2+.06,.03);
   plane(LEN,H-.45-(Y3+.12),dpsBrickMat(LEN,H-.45-(Y3+.12)),LEN/2,(H-.45+Y3+.12)/2,.012);
   bx(LEN+.3,.45,.3,GREY,LEN/2,H-.225,0);
   inst(new T3.PlaneGeometry(1.9,1.3),dpsGridMat(3,2,37),bays.map(x=>[x,Y3+1.65,.026]));
   inst(new T3.BoxGeometry(2.04,.07,.2),GREYD,bays.map(x=>[x,Y3+.97,.1]));
   // sloped grey sheet roof with an overhang (eaves meet the wall tops), brick gables, a gutter along the front and drain pipes down the facade
   {const rm=roofMat(DPS_PAL.roof),OV=.8,rw=DEP+2*OV,rise=1.9,Hr=H-rise*OV/(rw/2),rg=Hr+rise-H;
     for(const s of[-1,1]){const sl=Math.hypot(rw/2,rise);const r=new T3.Mesh(new T3.BoxGeometry(LEN+2*OV,.06,sl),rm);r.position.set(LEN/2,Hr+rise/2,-DEP/2+s*rw/4);r.rotation.x=s*Math.atan2(rise,rw/2);g.add(r)}
     const gm=dpsBrickMat(1,1);gm.side=T3.DoubleSide;for(const x of[-.01,LEN+.01]){const sh=new T3.Shape();sh.moveTo(-DEP/2,0);sh.lineTo(DEP/2,0);sh.lineTo(0,rg);sh.closePath();const m=new T3.Mesh(new T3.ShapeGeometry(sh),gm);m.position.set(x,H,-DEP/2);m.rotation.y=Math.PI/2;g.add(m)}
     const pm=Mm('#c9cbcb',.5,{metalness:.2});bx(LEN+2*OV,.13,.13,pm,LEN/2,Hr-.05,OV-.05);
     for(const k of[1,6,15,20]){const x=k*BAY;const p=new T3.Mesh(new T3.CylinderGeometry(.055,.055,Hr-.1,8),pm);p.position.set(x,(Hr-.1)/2,.21);g.add(p);bx(.11,.11,OV-.21,pm,x,Hr-.15,(OV+.21)/2);
       const q=LG(x,.21);COLL.push({cx:q[0],cz:q[1],r:.1})}}
   // the dispensary's raised path (user, dispensary-path.png + sen-entrance.png): a 5 ft (1.52 m) maroon walk at ground-floor level under the veranda, the whole
   //   length of the block, a green grill along its edge, steps up from the drive at each end (the north steps sit at the corner, where the fenced lawn's
   //   walk carries straight on at the same level); flower beds outside the grill in places only, not all along
   {const PW=1.52,ZP=-GD+PW,PH=Y1,SW=2.4,GRN=Mm('#2f8a4e',.5,{metalness:.35}),side=dpsMaroon(),kerb=Mm('#a19e97',.9);
     const tileT=canvasTex(128,128,(c,w,h)=>{c.fillStyle='#7e2f2b';c.fillRect(0,0,w,h);const R=rng(77);for(let y=0;y<2;y++)for(let x=0;x<2;x++){const v=R()*14-7;c.fillStyle=`rgb(${128+v|0},${50+v*.5|0},${44+v*.4|0})`;c.fillRect(x*64+2,y*64+2,60,60)}},{rep:[LEN/.6,PW/.6]});
     bx(LEN+.32,PH,PW,side,(LEN+.32)/2,PH/2,-GD+PW/2);   // (+.32 m past the corner, meeting the fenced lawn's walk)                                                         // the raised maroon body
     {const t=new T3.Mesh(new T3.PlaneGeometry(LEN+.32,PW),Mm('#9a9a9a',.8,{map:tileT,polygonOffset:true,polygonOffsetFactor:-2}));t.rotation.x=-Math.PI/2;t.position.set((LEN+.32)/2,PH+.005,-GD+PW/2);t.receiveShadow=true;g.add(t)}
     bx(LEN,.08,1.3-ZP,kerb,LEN/2,.04,(ZP+1.3)/2);                                                   // paved edge out to the drive apron
     addFloor([LG(0,-GD),LG(LEN+.32,-GD),LG(LEN+.32,ZP),LG(0,ZP)],PH);
     const steps=x0=>{for(let k=0;k<2;k++){const hh=PH*(2-k)/3,z0=ZP+k*.36;bx(SW,hh,.36,Mm('#a9a69e',.9),x0+SW/2,hh/2,z0+.18);addFloor([LG(x0,z0),LG(x0+SW,z0),LG(x0+SW,z0+.36),LG(x0,z0+.36)],hh)}};
     steps(.1);steps(LEN-SW-.1);
     // the green grill: square vertical bars between a top and bottom rail, posts every ~2.4 m; open over the steps
     const G0=SW+.2,G1=LEN-SW-.2,GL=G1-G0,GH=1.0,zr=ZP-.05,bars=[];for(let x=G0+.06;x<G1;x+=.12)bars.push([x,PH+GH/2,zr]);inst(new T3.BoxGeometry(.025,GH,.025),GRN,bars);
     for(const y of[.06,GH-.02])bx(GL,.05,.05,GRN,(G0+G1)/2,PH+y,zr);
     {const np=Math.round(GL/2.4);for(let k=0;k<=np;k++)bx(.06,GH+.08,.06,GRN,G0+GL*k/np,PH+(GH+.08)/2,zr)}
     COLL.push({seg:[...LG(G0,zr),...LG(G1,zr)],r:.12,h:base+PH+GH});
     // flower beds outside the grill, only in stretches: by the north steps, either side of the footbridge landing, one near the south end
     const R=rng(86),lv=[],fl=[];
     for(const[x0,x1]of[[LEN-15,G1-.2],[XB+2.2,XB+10],[XB-9,XB-2.2],[6,13]]){const L=x1-x0;bx(L,.18,.08,kerb,(x0+x1)/2,.09,ZP+.72);bx(L,.12,.7,Mm('#4a3a2a',1),(x0+x1)/2,.06,ZP+.36);
       for(let i=0;i<L*14;i++)lv.push([x0+.1+R()*(L-.2),.2+R()*.45,ZP+.08+R()*.56]);for(let i=0;i<L*2.2;i++)fl.push([x0+.2+R()*(L-.4),.62+R()*.2,ZP+.12+R()*.48])}
     {const im=new T3.InstancedMesh(new T3.IcosahedronGeometry(.17,0),Mm('#3f6e2c',.9,{flatShading:true,emissive:COL('#13240c')}),lv.length),d=new T3.Object3D();
       lv.forEach((q,i)=>{d.position.set(q[0],q[1],q[2]);d.rotation.set(R()*3,R()*6,R()*3);d.scale.set(1,1.5,.8);d.updateMatrix();im.setMatrixAt(i,d.matrix)});im.castShadow=true;g.add(im)}
     {const im=new T3.InstancedMesh(new T3.IcosahedronGeometry(.07,0),Mm('#e8598a',.6,{emissive:COL('#3a0c1c')}),fl.length),d=new T3.Object3D();
       fl.forEach((q,i)=>{d.position.set(q[0],q[1],q[2]);d.updateMatrix();im.setMatrixAt(i,d.matrix)});g.add(im)}}
   // the paved strip in front, gallery front to the Main Block side (10.6 m): a pale bus apron; the 20 ft (6.1 m) asphalt lane on it is laid in w3-lrc.js
   //   (user's satellite two-gates.png: at the south end the buses park along the gallery block, the lane runs on its east side by the hedge)
   {const RW=10.6;const as=new T3.Mesh(new T3.PlaneGeometry(LEN,RW),new T3.MeshStandardMaterial({map:TEX.asphalt,color:'#b3b2ac',roughness:.92,polygonOffset:true,polygonOffsetFactor:-3}));as.rotation.x=-Math.PI/2;as.position.set(LEN/2,.09,1.3+RW/2);g.add(as);
     FEAT.push({t:'poly',pts:[LG(0,1.3),LG(LEN,1.3),LG(LEN,1.3+RW),LG(0,1.3+RW)],c:'#8a8d90'})}
   // teal covered footbridge across the drive at first-floor level, about 41% of the way along from the south end, with a zebra crossing under it
   {const xb=.41*LEN,BW=2.6,L0=1.3,L1=11.6,LB=L1+3.8,y=.45+FH;   /* user: the deck, rails and roof run on 3.8 m to meet the North Block's wall across the drive; the posts stay at L1 */
     bx(BW,.35,LB+GD,Mm('#c9b8a0',.85),xb,y-.18,(LB-GD)/2);   // deck (the orange-sheet soffit shows from below)
     {const so=new T3.Mesh(new T3.PlaneGeometry(BW-.1,LB+GD),tinMat('#c4733a'));so.rotation.x=Math.PI/2;so.position.set(xb,y-.37,(LB-GD)/2);g.add(so)}
     for(const s of[-1,1]){bx(.1,.3,LB+GD,TEAL,xb+s*BW/2,y-.35,(LB-GD)/2);const geo=new T3.PlaneGeometry(LB+GD,1.05);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*(LB+GD)/1.6);
       const m=new T3.Mesh(geo,new T3.MeshStandardMaterial({color:'#2b8a7c',map:canvasTex(256,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#fff';c.fillRect(0,0,w,6);c.fillRect(0,h-5,w,5);for(let x=3;x<w;x+=16)c.fillRect(x,0,4,h)}),alphaTest:.5,side:T3.DoubleSide,roughness:.45}));
       m.position.set(xb+s*BW/2,y+.52,(LB-GD)/2);m.rotation.y=Math.PI/2;g.add(m);for(let z=-GD;z<=LB+.01;z+=2.4)bx(.09,2.6,.09,TEAL,xb+s*BW/2,y+1.3,z)}
     {const rm=tinMat('#b9bec1');for(const s of[-1,1]){const r=new T3.Mesh(new T3.BoxGeometry(BW/2+.35,.05,LB+GD+.6),rm);r.position.set(xb+s*(BW/4+.1),y+2.75,(LB-GD)/2);r.rotation.z=-s*.28;g.add(r)}}
     for(const z of[L0+.4,L1-.4])for(const s of[-1,1]){const c=bx(.45,y,.45,TEAL,xb+s*(BW/2-.2),y/2,z);const p=LG(xb+s*(BW/2-.2),z);COLL.push({cx:p[0],cz:p[1],r:.32})}
     const zy=Mm('#eeeeea',.8,{polygonOffset:true,polygonOffsetFactor:-6});for(let k=0;k<6;k++){const s=new T3.Mesh(new T3.PlaneGeometry(.5,9.6),zy);s.rotation.x=-Math.PI/2;s.position.set(xb-2.6+k*1.0,.105,L0+5.3);g.add(s)}
     // the side entrance into the Main Block between the bridge and the end of the front veranda (road photo stais-to-3rd): a low terracotta plinth along
     //   the road edge with two steps up from the road, then ONE wide flight of 17 steps, turned clearly off square to the road, up to glazed
     //   orange-framed wooden doors; red handrail on the right of the flight, a small planter with bushes on its left; nothing sticks out into the road
     {const terra=Mm('#c4604f',.85,{emissive:COL('#2e1310')}),stepR=Mm('#cc5a4c',.85,{emissive:COL('#331411')}),nose=Mm('#de7c6e',.8),redRail=Mm('#b3232c',.45,{metalness:.35});
       // the plinth (square to the road): step 1 from the road, then the platform
       const PX0=22.6,PX1=30.75,ZF=11.9,ZP=12.25,ZB=15.2,H1=.17,H2=.34;
       bx(PX1-PX0,H1,ZP-ZF,stepR,(PX0+PX1)/2,H1/2,(ZF+ZP)/2);bx(PX1-PX0,.03,.05,nose,(PX0+PX1)/2,H1,ZF+.02);addFloor([LG(PX0,ZF),LG(PX1,ZF),LG(PX1,ZP),LG(PX0,ZP)],H1);
       bx(PX1-PX0,H2,ZB-ZP,terra,(PX0+PX1)/2,H2/2,(ZP+ZB)/2);bx(PX1-PX0,.03,.05,nose,(PX0+PX1)/2,H2,ZP+.02);addFloor([LG(PX0,ZP),LG(PX1,ZP),LG(PX1,ZB),LG(PX0,ZB)],H2);
       // the flight, in its own frame turned TH off square: u across the flight, v up it (v=0 is the bottom edge, on the plinth)
       const S=window.SIDE_ST,TH=S.TH,O=S.O,NS=S.NS,RISE=.17,TR=S.TR,W2=S.W2,VL=NS*TR,VD=VL+1.2,TOPH=H2+NS*RISE;
       const LS=(u,v)=>LG(O[0]+u*Math.cos(TH)+v*Math.sin(TH),O[1]-u*Math.sin(TH)+v*Math.cos(TH));const sq=(u0,u1,v0,v1)=>[LS(u0,v0),LS(u1,v0),LS(u1,v1),LS(u0,v1)];
       const sg=new T3.Group();sg.position.set(O[0],0,O[1]);sg.rotation.y=TH;g.add(sg);const sb=(w,h,d,m,x,y,z)=>{const b=new T3.Mesh(new T3.BoxGeometry(w,h,d),m);b.position.set(x,y,z);sg.add(b);return b};
       for(let k=0;k<NS;k++){const h=H2+RISE*(k+1),v0=k*TR;sb(2*W2,h,TR,stepR,0,h/2,v0+TR/2);sb(2*W2,.03,.05,nose,0,h,v0+.02);addFloor(sq(-W2,W2,v0,v0+TR),h)}
       sb(2*W2,TOPH,VD-VL,stepR,0,TOPH/2,(VL+VD)/2);addFloor(sq(-W2,W2,VL,VD),TOPH);   // top landing at the doors
       // the right-hand (south) side: a low red cheek wall rising with the steps, the red handrail on top of it
       {const L=VL,ang=Math.atan2(NS*RISE,L),len=Math.hypot(NS*RISE,L);const ch=new T3.Mesh(new T3.BoxGeometry(.3,.6,len),terra);ch.position.set(-W2-.15,H2+NS*RISE/2+.15,L/2);ch.rotation.x=-ang;sg.add(ch);
         sb(.3,TOPH+.45,VD-VL,terra,-W2-.15,(TOPH+.45)/2,(VL+VD)/2);
         for(const dy of[1.0,.55]){const r=new T3.Mesh(new T3.BoxGeometry(.05,.05,len),redRail);r.position.set(-W2-.15,H2+NS*RISE/2+.45+dy,L/2);r.rotation.x=-ang;sg.add(r)}
         for(let k=0;k<=NS;k+=2)sb(.05,1.0,.05,redRail,-W2-.15,H2+RISE*k+.95,k*TR);sb(.05,.05,VD-VL,redRail,-W2-.15,TOPH+1.45,(VL+VD)/2);
         COLL.push({seg:[...LS(-W2-.15,0),...LS(-W2-.15,VD)],r:.18,h:base+TOPH+1.5})}
       // the entrance block behind the landing: red wall with windows above, white columns either side of the wooden glazed doors, a white canopy slab
       {const fT=canvasTex(780,1090,(c,w,h)=>{dpsBrickCourse(c,w,h,rng(97),8,26);
           c.fillStyle=DPS_PAL.trim;for(const y of[h-178,h-528,h-878])c.fillRect(0,y,w,22);
           const glass=(x,y,ww,hh)=>{const gr=c.createLinearGradient(x,y,x+ww*.5,y+hh);gr.addColorStop(0,'#aebcc0');gr.addColorStop(.45,'#6c7a7e');gr.addColorStop(1,'#2f2a26');c.fillStyle=gr;c.fillRect(x,y,ww,hh)};
           const wood=(x,y,ww,hh)=>{const gr=c.createLinearGradient(x,0,x+ww,0);gr.addColorStop(0,DPS_PAL.frameD);gr.addColorStop(.35,DPS_PAL.frame);gr.addColorStop(1,DPS_PAL.frameD);c.fillStyle=gr;c.fillRect(x,y,ww,hh)};
           const win=(x,y,ww,hh)=>{wood(x,y,ww,hh);const n=Math.round(ww/60);for(let k=0;k<n;k++){const gx=x+8+k*(ww-16)/n,gw=(ww-16)/n-8;glass(gx,y+8,gw,hh*.28);glass(gx,y+hh*.28+16,gw,hh*.72-24)}};
           win(150,h-830,480,230);win(150,h-480,480,230);
           const dt=h-178-260;wood(220,dt,340,260);for(let k=0;k<4;k++){const lx=228+k*81;glass(lx+6,dt+10,69,40);wood(lx+2,dt+58,77,202);glass(lx+12,dt+70,57,120);c.fillStyle='#d9b35a';c.fillRect(k%2?lx+8:lx+68,dt+170,4,22)}});
         const D=sb(2*W2+2,10.9,3.2,dpsMaroon(),0,TOPH-1.78+5.45,VD+1.6);
         const fm=new T3.Mesh(new T3.PlaneGeometry(2*W2+2,10.9),new T3.MeshStandardMaterial({map:fT,roughness:.95,color:DPS_PAL.tint,envMapIntensity:.25,emissive:COL(DPS_PAL.em),emissiveMap:fT}));fm.position.set(0,TOPH-1.78+5.45,VD-.01);fm.rotation.y=Math.PI;sg.add(fm);
         {const gp=dpsGrey();for(const x of[-W2+.3,W2-.3])sb(.5,10.9,.5,gp,x,TOPH-1.78+5.45,VD-.15)}
         sb(2*W2+1.0,.3,VD-VL+.6,Mm('#e8e6df',.7),0,TOPH+2.75,(VL+VD)/2-.3);
         COLL.push({seg:[...LS(-W2-1,VD+.05),...LS(W2+1,VD+.05)],r:.15,h:base+20})}
       // small planter with bushes on the left (north) of the flight, between it and the bridge
       {const x0=29.35,x1=30.7,z0=12.45,z1=17.0,hh=.95;bx(x1-x0,hh,z1-z0,terra,(x0+x1)/2,hh/2,(z0+z1)/2);
         const R=rng(313),leaf=new T3.InstancedMesh(new T3.SphereGeometry(1,7,5),Mm('#4f7a2e',.9,{emissive:COL('#16240c')}),520),dm=new T3.Object3D(),cc=new T3.Color(),cols=['#4f7a2e','#5d8a36','#3f6527','#6b9640'];
         for(let i=0;i<520;i++){const t=R();dm.position.set(x0+.2+R()*(x1-x0-.4),hh+.15+R()*(t<.3?2.2:1.1),z0+.3+t*(z1-z0-.6));const s=.2+R()*.16;dm.scale.set(s,s*.85,s);dm.updateMatrix();leaf.setMatrixAt(i,dm.matrix);leaf.setColorAt(i,cc.set(cols[(R()*4)|0]))}
         leaf.instanceColor.needsUpdate=true;g.add(leaf);COLL.push({poly:[LG(x0,z0),LG(x1,z0),LG(x1,z1),LG(x0,z1)],h:base+hh+1})}}
     {const E=window.MB_ENT,S=window.SIDE_ST,GA=[-60.5,-9.6],gzv=[.9278,.3726],Gzf=q=>(q[0]-GA[0])*gzv[0]+(q[1]-GA[1])*gzv[1];
       const C0=[E.mid[0]-19*E.ex[0],E.mid[1]-19*E.ex[1]],t=(12.6-Gzf(C0))/(E.nz[0]*gzv[0]+E.nz[1]*gzv[1]),A1=[C0[0]+E.nz[0]*t,C0[1]+E.nz[1]*t];   // left wing's front corner; its end line run out to the plinth line
       const LSg=(u,v)=>LG(S.O[0]+u*Math.cos(S.TH)+v*Math.sin(S.TH),S.O[1]-u*Math.sin(S.TH)+v*Math.cos(S.TH)),VD=S.NS*S.TR+1.2,xs=S.O[0]-(S.W2+.3)*Math.cos(S.TH);
       polyBuilding({name:'Main Block',poly:[A1,LG(xs,12.6),LSg(-S.W2-.3,0),LSg(-S.W2-.3,VD),C0],simplify:false,floors:5,style:'dpsmain',roof:DPS_PAL.pink,pitch:.04,over:.35,inset:3,mapc:DPS_PAL.pink});   // red sheet (satellite)
       const lg=dpsGrey();bx(.6,18.4,.6,lg,xs-.25,9.2,12.55);   // light grey pillar at the junction with the stairs
       }   // (the 4-storey piece that stood across the narrow road is gone: vlog 7:24 shows trees and sky behind the junior block)
     // raised red-brick planter terrace with shrubs and small trees along the east side north of the stair (6:20), with a short flight of brick steps
     {const x0=xb+BW/2+7.3,x1=x0+14,z0=8.6,z1=11.2,hh=.9;const brickS=new T3.MeshStandardMaterial({map:TEX.brick,roughness:.9});
       bx(x1-x0,hh,z1-z0,brickS,(x0+x1)/2,hh/2,(z0+z1)/2);bx(x1-x0+.1,.08,z1-z0+.1,Mm('#9d5a46',.9),(x0+x1)/2,hh+.04,(z0+z1)/2);
       {const s=new T3.Mesh(new T3.PlaneGeometry(x1-x0-.2,z1-z0-.2),Mm('#4a3a2a',1));s.rotation.x=-Math.PI/2;s.position.set((x0+x1)/2,hh+.09,(z0+z1)/2);g.add(s)}
       for(let k=0;k<3;k++)bx(1.6,.3*(k+1),.35,brickS,x0+2.2,.15*(k+1),z0-.35*(3-k)-.0);
       const R=rng(311),leaf=new T3.InstancedMesh(new T3.SphereGeometry(1,7,5),Mm('#4f7a2e',.9,{emissive:COL('#16240c')}),900),dm=new T3.Object3D(),cc=new T3.Color(),cols=['#4f7a2e','#5d8a36','#3f6527','#6b9640'];
       for(let i=0;i<900;i++){const t=R();const cx=x0+.6+t*(x1-x0-1.2);const tall=(Math.floor(t*5)%2===0);dm.position.set(cx+(R()-.5)*.8,hh+.3+R()*(tall?2.6:1.0),z0+.4+R()*(z1-z0-.8));const s=.22+R()*.18;dm.scale.set(s,s*.85,s);dm.updateMatrix();leaf.setMatrixAt(i,dm.matrix);leaf.setColorAt(i,cc.set(cols[(R()*4)|0]))}
       leaf.instanceColor.needsUpdate=true;g.add(leaf);COLL.push({poly:[LG(x0,z0),LG(x1,z0),LG(x1,z1),LG(x0,z1)],h:base+hh+.1})}}
   g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});FEAT.push({t:'poly',pts:[LG(0,0),LG(LEN,0),LG(LEN,-DEP),LG(0,-DEP)],c:'#c3c7ca',k:'bld',name:'Gallery Block'})}
  polyBuilding({name:'East Block (west)',poly:[[56,43.96],[76.4,45.57],[76.4,64],[56,64]],floors:4,style:'dpsmain',roof:'flat',solar:true,simplify:false});   // solar flat roof behind the pavilion's west half (SAT, P6)
  polyBuilding({name:'Court-side Block',pitch:.5,over:2.9,poly:[[115.6,-27.8],[137.7,-25.9],[134.7,8.9],[112.6,7]],roofPoly:[[112.91,-28.03],[137.7,-25.9],[134.7,8.9],[109.91,6.77]],floors:2,style:'dpsmain',roof:DPS_PAL.pink,inset:9,simplify:false});   // roof carried out over the 5.4 m veranda   // two storeys (vlog)
  polyBuilding({name:'Teal house',poly:rotRect(146.5,-10,13,11,.09),floors:4,style:'dpsmain',roof:'#2f7d6b',pitch:.8,over:.5,inset:3.2,simplify:false,mapc:'#2f7d6b'});   // the small teal-roofed shed at its north end
  polyBuilding({name:'South-east Block',poly:DPSB['459638500'],floors:5,style:'dpsmain',roof:'#9a8068',pitch:.15,tol:1,inset:3});
  polyBuilding({name:'Rear block',poly:rotRect(60,78,32,28,0),floors:3,style:'dpsmain',roof:'#8a3a40',solar:true,inset:5,pitch:.3,simplify:false,solarSlopes:[[60,60],[60,96],[40,78],[80,78]].map(at=>({at,f0:.03,f1:.97,v0:.06,v1:.97}))});   // satellite: panels over nearly the whole roof
  polyBuilding({name:'Staff quarters',poly:rotRect(158,-24.5,38,9,.08),floors:1,style:'dpsmain',roof:'#8f4a3a',simplify:false,inset:2.5});
  // neighbours visible from campus

  polyBuilding({name:'Central Veterinary Hospital',poly:rotRect(-96.6+.918*(DPS_SHIFT_E+1.6),31.4+.396*(DPS_SHIFT_E+1.6),51,28,.297),floors:2,roof:'#3d5a6a',style:'dpsblue',simplify:false,mapc:'#3d6f9e',inset:6,pitch:.35});
  polyBuilding({name:'Central Veterinary Hospital (wing)',poly:rotRect(-122.4+.918*(DPS_SHIFT_E+3.1),25.6+.396*(DPS_SHIFT_E+3.1),7,27,.297),floors:2,roof:'#9aa0a6',style:'dpsblue',simplify:false,mapc:'#9aa0a6',inset:2.5});
  const VET=[[-133+.918*(DPS_SHIFT_E+1.6),40+.396*(DPS_SHIFT_E+1.6)],[-80,57],[-96,104],[-146+.918*(DPS_SHIFT_E+1.6),92+.396*(DPS_SHIFT_E+1.6)]];polyFlat(VET,MAT.dirt,.06,1,'ground','#a8865c');
  polyBuilding({name:'Shed',poly:rotRect(-118,72,6,5,.3),floors:1,roof:'#2f8a6a',style:'cream',simplify:false,inset:2});polyBuilding({name:'Shed',poly:rotRect(-92,88,6,6,.3),floors:1,roof:'#6f7fae',style:'cream',simplify:false,inset:2});
  for(const id of['497656000','497656001','821303853','821303878','1573627366'])polyBuilding({poly:DPSB[id],floors:2,roof:'#6b6f73',style:'cream',inset:2.5,simplify:false});
  // boundary wall on the real OSM line, with the main gate (SW) and the bus gate (E)
  segWall(school,2.3,true,[[(-171.4+EAST_GATE[0])/2,(73.6+EAST_GATE[1])/2,Math.hypot(EAST_GATE[0]+171.4,EAST_GATE[1]-73.6)/2+1.2],[236.5,-16.9,7],[127,-126.43,44.9],[55.45,-133.4,27.2]]);
  const ENT=dpsEntrance(EAST_GATE[0],EAST_GATE[1],-171.4,73.6);crossingProps();dpsFrontage();const BT=dpsBoulevard(ENT);
  // Athwajan Crossing surroundings seen in Street View (Nov 2025)
  polyBuilding({name:'Showroom',poly:rotRect(-206,40,34,20,-.52),floors:2,roof:'flat',style:'glass',simplify:false,mapc:'#3a4048'});
  for(const pk of DPS_PARKS){polyFlat(pk,new T3.MeshStandardMaterial({color:'#8fa65c',map:TEX.grass,roughness:1,polygonOffset:true,polygonOffsetFactor:-2}),.12,6,'park','#5f8f45');ironFence(pk)}
  stoneArch(-168,117,.6);
  // the internal drive: gate -> through the lobe -> east to the Main Block entrance (OSM service way)
  const drive=DPS_OSM.roads.find(r=>r.k==='service'&&r.p[0][0]===-161.6);
  // buses (counted off the satellite image)
  const B=[];for(let i=0;i<7;i++)for(const zc of[-58,-43,-28])if(hash2(i,zc,3)<.85&&!(zc===-58&&i<5))B.push([187+i*3.6,zc,0]);   // the court row starts past the grass strip and road (vlog 5:43)
  B.push(...busLine([207.92,-77.67],[229,-30],12,Math.PI/2-.6),...(()=>{const W0=[-113.06,9.22],rd=[.956,.293],nn=[.293,-.956],yaw=Math.atan2(nn[0],nn[1]);   // user's satellite (two-gates.png): perpendicular to the wall, side by side, noses to the drive
     return[3.0,6.0,14.5,20.1,23.2,26.4,29.6,32.7,35.7,38.6,   /* between the green fence and the big gate (s 41.84) */  43.6,49.5,52.6,55.7,58.9,62.1,68.7,72.0,75.4,78.7,82.1,85.4,88.6].map(s=>[W0[0]+rd[0]*s+nn[0]*5.7,W0[1]+rd[1]*s+nn[1]*5.7,yaw])})(),
    );
  {const E=window.MB_ENT;const LFb=(x,z)=>[E.mid[0]+E.ex[0]*x+E.nz[0]*z,E.mid[1]+E.ex[1]*x+E.nz[1]*z];const zone=[LFb(-24,-2),LFb(22,-2),LFb(22,27),LFb(-24,27)];   // keep the entrance stairs, path and crossing clear of parked buses
   const GA=[-60.5,-9.6],GB=[-31.1,-82.8],gl=Math.hypot(GB[0]-GA[0],GB[1]-GA[1]),gx=[(GB[0]-GA[0])/gl,(GB[1]-GA[1])/gl],gz=[-gx[1],gx[0]],LGb=(x,z)=>[GA[0]+gx[0]*x+gz[0]*z,GA[1]+gx[1]*x+gz[1]*z];
   const zone2=[LGb(12,1),LGb(58,1),LGb(58,12),LGb(12,12)];   // leave the stretch by the footbridge, its staircase and the brick planter open
   const zone3=[LGb(gl-21,1),LGb(gl+70,1),LGb(gl+70,14),LGb(gl-21,14)];   // the north end of the drive has cars, not buses (user's short AEQWNOCDZ_g; cars in w3-lrc.js)
   buses(B.filter(b=>!pip(b[0],b[1],zone)&&!pip(b[0],b[1],zone2)&&!pip(b[0],b[1],zone3)).concat(busLine([-56.83,-9.21],[-52.96,-18.86],1),   /* + the buses along the back road, on its north half (satellite back road.png): by the lawn fence, the hall, past the courts */
     [[30.09,-116.79,1.56],[40.81,-116.04,1.46],[51.35,-114.91,1.46],[61.92,-113.08,1.38],[72.33,-111.09,1.38],[82.79,-109.05,1.34],[103.03,-103.05,1.56],[113.83,-102.89,1.56],[124.63,-102.74,1.56],
      [145.39,-100.84,1.33],[155.7,-98.15,1.3],[165.9,-95.6,1.35],[176.26,-93.17,1.32],[186.53,-90.87,1.37]]))}   /* + the bus parked along the gallery block's front at the south end, west of the 20 ft lane (two-gates.png) */
  // big chinars flanking the gate (Street View)
  const GT=[];const LOBE=[[-171.4,73.6],EAST_GATE,EAST_TOP,[-121,-6],[-129.9,-22.7]];
  // trees from the imagery: north row, west band by the wetland, hedge row by the main block, stadium garden
  const T=[];for(const[x,z,s0]of[[86.3,-100.84,.7],[97.83,-96.31,.66],[111.3,-96.12,.72],[118.89,-96.01,.64],[126.74,-95.69,.7],[133.81,-95.51,.66],[141.33,-94.58,.72]])T.push({x,z,s:s0,k:'chinar'});   // the row along the back road's south edge (satellite back road.png)
  for(let t=0;t<=1;t+=.06){const x=lerp(-42,-82,t)-5,z=lerp(-124,-14,t);T.push({x,z,s:.75+hash2(t*99|0,2,2)*.3,k:t*17%2<1?'chinar':'poplar'})}
  [[52,100],[62,104],[72,99],[46,96],[100,80],[110,92],[142,30],[150,45],[-40,40],[-55,48],[200,-110],[215,-95],[-130,-10],[-140,30]].forEach(([x,z],i)=>T.push({x,z,s:.8+(i%3)*.12,k:i%4?'chinar':'poplar'}));
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2;T.push({x:-80+Math.cos(a)*30,z:-75+Math.sin(a)*48,s:.7,k:'poplar'})}
  // ===== the main ground and everything around it, from the approved spec (Google Maps photos P1-P6, vlog 3:07-3:09, satellite traced + measured) =====
  {const PINK=DPS_PAL.pink,M=(c,r=.8,o={})=>new T3.MeshStandardMaterial(Object.assign({color:c,roughness:r},o)),gy=(x,z)=>MAP.height(x,z);
   const box=(w,h,d,mat,x,y,z,ry=0)=>{const m=add(new T3.Mesh(new T3.BoxGeometry(w,h,d),mat));m.position.set(x,y,z);m.rotation.y=ry;return m};
   const cyl=(r0,r1,h,mat,x,y,z,seg=8)=>{const m=add(new T3.Mesh(new T3.CylinderGeometry(r0,r1,h,seg),mat));m.position.set(x,y,z);return m};
   const grp=(x,z,ry,y)=>{const g=new T3.Group();g.position.set(x,y===undefined?gy(x,z):y,z);g.rotation.y=ry;WORLD.add(g);return g};
   const gbox=(g,w,h,d,mat,x,y,z)=>{const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m};
   const yawX=(dx,dz)=>Math.atan2(-dz,dx);   // group yaw that turns local +x onto the direction (dx,dz)
   const loc=(g,x,z)=>{const c=Math.cos(g.rotation.y),s=Math.sin(g.rotation.y);return[g.position.x+x*c+z*s,g.position.z-x*s+z*c]};
   const unit=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);return[(b[0]-a[0])/L,(b[1]-a[1])/L,L]};
   const conc=M('#bdbab1',.9,{polygonOffset:true,polygonOffsetFactor:-6});
   const strip=(a,b,w)=>{const[dx,dz,L]=unit(a,b);flat((a[0]+b[0])/2,(a[1]+b[1])/2,L+w*.5,w,conc,yawX(dx,dz),.17)};
   const YEL=M('#e3bd1c',.5,{metalness:.3}),BLU=M('#2a4fb8',.5,{metalness:.3}),RED=M('#c4262b',.5,{metalness:.3}),BRN=M('#6b3f24',.8),WOOD=M('#94633a',.8),WHT=M('#f4f4f0',.4,{metalness:.2});
   const GRD={SW:[3.7,-2.9],NW:[44.6,-104.3],NE:[143.7,-94.6],EB:[129.8,-31.7],SE:[116.2,9.1]};
   {const LT=canvasTex(256,256,(g,w,h)=>{const id=g.createImageData(w,h),R=rng(77);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const m=fbm(x/26,y/26,61,3),r=R()*16-8;const p=(y*w+x)*4;id.data[p]=78+(m-.5)*30+r;id.data[p+1]=126+(m-.5)*26+r;id.data[p+2]=44+(m-.5)*12+r*.5;id.data[p+3]=255}g.putImageData(id,0,0)});
     const lm=new T3.MeshStandardMaterial({map:LT,roughness:1,polygonOffset:true,polygonOffsetFactor:-3});
     polyFlat([[-23.01,-23.14],[-12.7,-44.7],[0.3,-39.5],[6.7,-55.4],[20.5,-55],[0.4,-3.4],[5.5,1.2],[-6.4,1.2],[-13.11,-0.04]],lm,.1,8);
     polyFlat([[3.2,-1.4],[62,4.8],[73.6,6.0],[73.6,12.2],[62,11.3],[62,20],[36.6,12.5],[8.3,1.6],[6.5,6.3],[2,2.5]],lm,.1,8);/* the lawn runs up to the pergola walk along the pool (user: only one path there) */polyFlat([[133,-60],[150,-62],[166,-22],[140,-22]],lm,.1,8)}
   T.push({x:144.3,z:-42,s:.6,k:'chinar'},{x:156,z:-28,s:.55,k:'chinar'});
   for(const[x,z,r]of[[144.3,-42,2.0],[156,-28,1.6]]){const y=gy(x,z);cyl(r,r+.05,.85,M('#9c9a94',.9),x,y+.425,z);cyl(r+.08,r+.08,.08,M('#b5b2aa',.85),x,y+.85,z);const top=add(new T3.Mesh(new T3.CircleGeometry(r-.12,24),M('#5d4a36',1)),false,true);top.rotation.x=-Math.PI/2;top.position.set(x,y+.9,z);COLL.push({cx:x,cz:z,r:r+.1})}   // round raised platforms under the trees (vlog 5:03, 5:31)
   // (the old drive ribbon and the unverified dashed link behind the North Block removed: the road now runs round LRC 2 to the ground, built in w3-lrc.js)
   // ---- concrete paths: along the west edge, the Y at the south-west corner (one arm on along the south edge, the stem to the round-tower block), along the east edge
   strip([1.8,-3.6],[42.7,-105.0],2);strip([1.0,4.8],[2.4,-2.2],2);strip([2.4,-2.2],[14.8,-.6],2);strip([145.2,-94.3],[131.3,-31.4],2);
   flat(6.2,-14,.8,.8,M('#7d7c78',.6,{polygonOffset:true,polygonOffsetFactor:-7}),0,.18);   // manhole cover beside the path (P3)
   bench(8.6,-21,Math.atan2(.928,.374)+Math.PI);
   // ---- along the south edge: a creeper-covered arbour on posts with a low blue-and-white panel railing in front, a small red/yellow kiosk (P3, vlog 3:09.7)
   /* user: only ONE fenced road here (the pergola walk along the pool) - this ground-side arbour removed */ if(0){const[dx,dz]=unit(GRD.SW,GRD.SE),nx=-dz,nz=dx,at=(s,o)=>[GRD.SW[0]+dx*s+nx*o,GRD.SW[1]+dz*s+nz*o],ry=yawX(dx,dz),pm=M('#5e4a36',.8),S0=22,S1=44;   /* verifier: trimmed from S1=62, the east part stood in the pergola walk's view (absent in v3 10:54, 11:14) */
     for(let s=S0;s<=S1+.01;s+=3)for(const o of[3.2,5.4]){const p=at(s,o);box(.12,2.5,.12,pm,p[0],gy(p[0],p[1])+1.25,p[1])}
     for(const o of[3.2,5.4]){const a=at(S0,o),b=at(S1,o);box(S1-S0,.1,.1,pm,(a[0]+b[0])/2,gy(a[0],a[1])+2.5,(a[1]+b[1])/2,ry)}
     const R2=rng(515),N=1100,lf=new T3.InstancedMesh(new T3.SphereGeometry(1,6,4),M('#4a7a2e',.9,{emissive:COL('#12220b')}),N),dm=new T3.Object3D(),cc=new T3.Color(),cols=['#6b7a3a','#5a6b30','#7d8a45','#62723a'];
     for(let i=0;i<N;i++){const s=S0+R2()*(S1-S0),side=R2(),o=side<.88?2.9+R2()*2.8:5.5,y=side<.88?2.55+R2()*.3:1.3+R2()*1.0,p=at(s,o);dm.position.set(p[0],gy(p[0],p[1])+y,p[1]);const k=.36+R2()*.3;dm.scale.set(k,k*.45,k);dm.updateMatrix();lf.setMatrixAt(i,dm.matrix);lf.setColorAt(i,cc.set(cols[(R2()*4)|0]))}
     lf.instanceColor.needsUpdate=true;add(lf);
     const bl=M('#2f5fb5',.6),wh=M('#eef0f0',.6),rp=M('#1d1f21',.5,{metalness:.5});for(let s=S0;s<S1;s+=1.5){const p=at(s+.75,2.25);box(1.3,.55,.03,((s-S0)/1.5|0)%2?wh:bl,p[0],gy(p[0],p[1])+.62,p[1],ry);box(.05,1.1,.05,rp,p[0],gy(p[0],p[1])+.55,p[1])}
     for(let s=S0+4;s<S1-3;s+=9){const p=at(s,4.3);const u=new T3.Mesh(new T3.TorusGeometry(.8,.05,6,12,Math.PI),M('#e3bd1c',.5));u.position.set(p[0],gy(p[0],p[1]),p[1]);u.rotation.y=ry;add(u);const q=at(s+4,4.4);box(1.6,1.6,.05,M('#7a2430',.6),q[0],gy(q[0],q[1])+.8,q[1],ry)}
     {const a=at(S0,2.3),b=at(S1,2.3);box(S1-S0,.04,.04,rp,(a[0]+b[0])/2,gy(a[0],a[1])+1.08,(a[1]+b[1])/2,ry);box(S1-S0,.04,.04,rp,(a[0]+b[0])/2,gy(a[0],a[1])+.3,(a[1]+b[1])/2,ry);COLL.push({seg:[...a,...b],r:.15,h:1.2})}
     /* kiosk ~(68,8) off: absent in v3 10:54, 11:14, v2 7:30 (verifier) */ if(0){const p=at(S1+3,3.8);box(2,2.3,2,M('#c4262b',.6),p[0],gy(p[0],p[1])+1.15,p[1],ry);box(2.5,.15,2.5,M('#e3bd1c',.6),p[0],gy(p[0],p[1])+2.4,p[1],ry);COLL.push({cx:p[0],cz:p[1],r:1.3})}}
   /* chinars at (30,7.4),(36,8.6),(41,9.4) removed: the play items stand on bare dirt there (short zu6NmQ-fP9Y) */
   // small trees on the lawn in front of the Main Block's back face (P2)
   /* (leafy trees removed - video 20:44 shows the swing set on bare dirt here, one bare tree by the tower) */   // moved with the shifted back face; the two nearest the new swings dropped
   // ---- two white football goals facing each other down the ground (user, Dec 2026): one at the middle of the back edge toward the mountains
   //      (just inside the soil-and-rock strip), the other at the pool end (level with the swimming pool, just short of the path)
   {const netT=canvasTex(128,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=3;for(let i=0;i<=w;i+=16){c.beginPath();c.moveTo(i,0);c.lineTo(i,h);c.stroke();c.beginPath();c.moveTo(0,i);c.lineTo(w,i);c.stroke()}});
     const netM=new T3.MeshStandardMaterial({map:netT,transparent:true,alphaTest:.3,side:T3.DoubleSide,roughness:.9});
     const A=[94,-91.5],B=[58,-1.2],[fx,fz]=unit(A,B);
     for(const[P,s]of[[A,1],[B,-1]]){const g=grp(P[0],P[1],Math.atan2(s*fx,s*fz)),W=3.66,H=2.44,D=1.8,pr=.075;   // a box goal: four posts at the four corners (user), top and ground bars round it, net on back, sides and top
       for(const x of[-W,W])for(const z of[0,-D]){gbox(g,pr*2,H,pr*2,WHT,x,H/2,z);const p=loc(g,x,z);COLL.push({cx:p[0],cz:p[1],r:.12})}
       for(const y of[H,pr]){gbox(g,2*W+pr*2,pr*2,pr*2,WHT,0,y,0);gbox(g,2*W+pr*2,pr*1.6,pr*1.6,WHT,0,y,-D);for(const x of[-W,W])gbox(g,pr*1.6,pr*1.6,D,WHT,x,y,-D/2)}
       const net=(w,h,x,y,z,rx,ry)=>{const geo=new T3.PlaneGeometry(w,h),uv=geo.attributes.uv;for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)*w/.96,uv.getY(k)*h/.96);const m=new T3.Mesh(geo,netM);m.position.set(x,y,z);m.rotation.set(rx,ry,0);g.add(m)};
       net(2*W,H,0,H/2,-D+.02,0,0);for(const x of[-W,W])net(D,H,x*.997,H/2,-D/2,0,Math.PI/2);net(2*W,D,0,H-.02,-D/2,-Math.PI/2,0)}}
   // ---- the play area at the south-west corner, by the round-tower block (P4, P5)
   // (old swing set removed - replaced by the video 20:40 swing set built with the centre stage below)

   {const pp=[12.0,-3.6];cyl(.15,.22,25.5,BRN,pp[0],gy(pp[0],pp[1])+12.75,pp[1]);{const fr=box(3.2,1.7,.25,M('#4b5054',.5,{metalness:.5}),pp[0],gy(pp[0],pp[1])+26.1,pp[1],Math.atan2(80-pp[0],-50-pp[1]));for(let i=0;i<4;i++)for(let j=0;j<2;j++){const l=new T3.Mesh(new T3.BoxGeometry(.6,.6,.1),MAT.bulb);l.position.set(-1.2+i*.8,-.4+j*.8,.15);fr.add(l)}}for(let k=0;k<37;k++){const y=1.2+k*.45;box(.55,.04,.04,BRN,pp[0],gy(pp[0],pp[1])+y,pp[1],k%2?0:Math.PI/2)}COLL.push({cx:pp[0],cz:pp[1],r:.25})}   // the tall brown pole with step rungs, between the swings and the platform
   {// monkey bars x2 (yellow ladder ends, blue ladder top), red climbing-net frame, small straw-roofed yellow gazebo, on the lawn west of the path
     const[dx,dz]=unit(GRD.SW,GRD.NW);
     // (old monkey bars x2 and red net frame removed - user: only the video's equipment here)
     /* (straw-roofed gazebo removed - it stood in front of the yellow rose shed) */}
   // (red-post play hut with the slide removed - user: nothing in front of the yellow rose shed)
   /* (the ground opposite the indoor stadium kept clear - user: the red creeper arches, blue railing, marigold bed and walkway strip there all removed) */
   {const R7=rng(57),roofs=['#8f9294','#a49a88','#7d8081','#3f6a55','#9a9c9a','#6b6e70'],walls=[[.72,.72,.7],[.84,.78,.66],[.62,.63,.62],[.86,.84,.8],[.78,.74,.66],[.68,.66,.62]],hm=new T3.MeshStandardMaterial({vertexColors:true,roughness:.85,emissive:COL('#2a2826')}),d7=new T3.Object3D();
     const spot=(nn,lt)=>[-.5*nn+.86*lt,-.86*nn-.5*lt],clusters=[];for(let i=0;i<(LOW?12:20);i++)clusters.push([205+R7()*80,-380+R7()*620,16+R7()*14]);
     const geos=roofs.map((rc,i)=>{const c=COL(rc),w=walls[i%walls.length];return i===3?merge([{g:new T3.BoxGeometry(10,12,8.5),c:w},{g:gableGeo(10,8.5,1.6,.6).translate(0,6,0),c:[c.r,c.g,c.b]},{g:gableEnds(10,8.5,1.6,.6).translate(0,6,0),c:w}]):merge([{g:new T3.BoxGeometry(10,12,8.5),c:w},{g:new T3.BoxGeometry(10.5,.45,9).translate(0,6.2,0),c:[c.r,c.g,c.b]},{g:new T3.BoxGeometry(10.08,.95,8.58).translate(0,3.3,0),c:[.24,.26,.27]},{g:new T3.BoxGeometry(10.08,.95,8.58).translate(0,.1,0),c:[.24,.26,.27]},{g:new T3.BoxGeometry(10.08,.95,8.58).translate(0,-3.1,0),c:[.24,.26,.27]}])});
     const per=LOW?16:28;geos.forEach((g,i)=>{const im=new T3.InstancedMesh(g,hm,per);let k=0;for(let t=0;t<per*6&&k<per;t++){const cl=clusters[(R7()*clusters.length)|0],a=R7()*6.28,r=Math.sqrt(R7())*cl[2]*3,p=spot(cl[0]+Math.cos(a)*r*.3,cl[1]+Math.sin(a)*r);
         const h=Math.min(MAP.height(p[0]-5,p[1]-5),MAP.height(p[0]+5,p[1]-5),MAP.height(p[0]-5,p[1]+5),MAP.height(p[0]+5,p[1]+5));if(h<4)continue;
         d7.position.set(p[0],h-.6,p[1]);d7.rotation.y=.52+(R7()<.5?0:Math.PI/2)+(R7()-.5)*.25;const sc=.85+R7()*.4;d7.scale.set(sc,sc*(1+R7()*.9),sc);d7.updateMatrix();im.setMatrixAt(k++,d7.matrix)}
       im.count=k;add(im,false,true)});
     }   // houses and trees climbing the spur (canteen photo, vlog 7:40)
   // ---- worn sandy area round the centre of the ground and a worn patch near the east path (canteen photo)
   {const wt=canvasTex(256,192,(g,w,h)=>{const id=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=(x-w/2)/(w/2),dy=(y-h/2)/(h/2),r=Math.hypot(dx,dy*.9),n=fbm(x/22,y/22,47,4),a=clamp((1-r)*1.6+(n-.5)*1.8,0,1),p=(y*w+x)*4,v=(n-.5)*30;id.data[p]=168+v;id.data[p+1]=146+v;id.data[p+2]=106+v*.7;id.data[p+3]=a*235}g.putImageData(id,0,0)});
     const wm=new T3.MeshStandardMaterial({map:wt,transparent:true,depthWrite:false,roughness:1,polygonOffset:true,polygonOffsetFactor:-5});for(const[x,z,w2,d2,ry]of[[84,-29,30,17,.55],[99,-16,12,8,.3],[70,-22,10,7,-.2]])flat(x,z,w2,d2,wm,ry,.235)}
   // ---- floodlight masts: behind the round tower (P3), on the south side (P2, vlog); a plain tall pole out in the east of the field (P6)
   for(const[x,z,H]of[[107,15,21]]){const y0=gy(x,z);cyl(.18,.38,H,M('#7c8286',.5,{metalness:.5}),x,y0+H/2,z);const fr=box(3.2,1.7,.25,M('#4b5054',.5,{metalness:.5}),x,y0+H+.6,z,Math.atan2(80-x,-50-z));
     for(let i=0;i<4;i++)for(let j=0;j<2;j++){const l=new T3.Mesh(new T3.BoxGeometry(.6,.6,.1),MAT.bulb);l.position.set(-1.2+i*.8,-.4+j*.8,.15);fr.add(l)}COLL.push({cx:x,cz:z,r:.45})}
   {const x=128,z=-78;cyl(.08,.13,12,M('#3a3d40',.5,{metalness:.5}),x,gy(x,z)+6,z);box(1.4,.08,.08,M('#3a3d40',.5,{metalness:.5}),x,gy(x,z)+11.4,z);COLL.push({cx:x,cz:z,r:.25})}
   T.push({x:113,z:12,s:1.45,k:'chinar'});
   {const G6=dpsGrey();for(const[a,b]of[[[56,43.96],[76.4,45.57]],[[56,64],[56,43.96]]]){const[dx,dz,L]=unit(a,b),nx=dz,nz=-dx,fy=Math.atan2(nx,nz),ry=yawX(dx,dz),y0=gy(a[0],a[1]);
     {const c=[(a[0]+b[0])/2+nx*.08,(a[1]+b[1])/2+nz*.08],m=add(new T3.Mesh(new T3.PlaneGeometry(L,14),dpsBrickMat(L,14)));m.position.set(c[0],y0+.7+7,c[1]);m.rotation.y=fy}
     for(let f=0;f<=4;f++){const c=[(a[0]+b[0])/2+nx*.16,(a[1]+b[1])/2+nz*.16];box(L,.3,.2,G6,c[0],y0+.7+f*3.5,c[1],ry)}
     const nw=Math.round(L/3.2);for(let k=0;k<nw;k++)for(let f=0;f<4;f++){const t=(k+.5)/nw,p=[a[0]+dx*L*t+nx*.12,a[1]+dz*L*t+nz*.12],m=add(new T3.Mesh(new T3.PlaneGeometry(L/nw-.8,1.6),dpsGridMat(4,2,79)));m.position.set(p[0],y0+.7+f*3.5+1.95,p[1]);m.rotation.y=fy}}}
   {const G2=dpsGrey();for(const[a,b]of[[[123.7,12.5],[127.2,43.9]],[[133.5,11.5],[123.7,12.5]]]){const[dx,dz,L]=unit(a,b),nx=-dz,nz=dx,ry=yawX(dx,dz);   // outward = left of a->b
       for(let f=1;f<=4;f++){const y=gy(a[0],a[1])+.7+f*3.5,c=[(a[0]+b[0])/2+nx*1.0,(a[1]+b[1])/2+nz*1.0];box(L,.24,2.0,G2,c[0],y-.12,c[1],ry);const pc=[(a[0]+b[0])/2+nx*1.95,(a[1]+b[1])/2+nz*1.95];box(L,.95,.2,dpsBrickMat(L,.95),pc[0],y+.47,pc[1],ry)}
       for(let k=0;k<=Math.round(L/4);k++){const t=k/Math.round(L/4),p=[a[0]+dx*L*t+nx*1.95,a[1]+dz*L*t+nz*1.95];box(.45,18.2,.45,dpsMaroon(),p[0],gy(p[0],p[1])+9.1,p[1])}}}
   // ---- green "Delhi Public School Srinagar" boards (P2, P3)
   const signT=canvasTex(512,160,(c,w,h)=>{c.fillStyle='#17804a';c.fillRect(0,0,w,h);c.strokeStyle='#e9f3ec';c.lineWidth=6;c.strokeRect(8,8,w-16,h-16);c.fillStyle='#fff';c.beginPath();c.arc(80,80,46,0,7);c.fill();c.fillStyle='#17804a';c.beginPath();c.arc(80,80,36,0,7);c.fill();
     c.fillStyle='#fff';c.beginPath();c.moveTo(80,58);c.lineTo(100,68);c.lineTo(96,96);c.lineTo(80,106);c.lineTo(64,96);c.lineTo(60,68);c.closePath();c.fill();c.font='bold 27px sans-serif';c.fillText('DELHI PUBLIC SCHOOL',134,76);c.font='bold 28px sans-serif';c.fillText('SRINAGAR',140,118)});
   const signM=new T3.MeshStandardMaterial({map:signT,roughness:.6,emissive:COL('#0a2a18')});
   const board=(x,z,y,nx,nz,w=4.2,h=1.3)=>{const m=add(new T3.Mesh(new T3.PlaneGeometry(w,h),signM));m.position.set(x+nx*.12,gy(x,z)+y,z+nz*.12);m.rotation.y=Math.atan2(nx,nz);return m};
   board(2.763,-45.639,8.4,.928,.373,5.8,2.6);   // Main Block back face (ground floor) and the gable-ended wing facing the field
   // facade skin on a wall segment p->q, outward normal o.n: brick, grey pilasters and floor bands, framed windows; o.dark = open dark ground floor
   const dpsSkin=(p,q,o)=>{const[ux,uz,LL]=unit(p,q),mx=o.n[0],mz=o.n[1],f2=Math.atan2(mx,mz),r2=yawX(ux,uz),P=(t,off)=>[p[0]+ux*LL*t+mx*off,p[1]+uz*LL*t+mz*off],H=o.H||11.2,nb=o.bays,Y0=o.y0,G=dpsGrey();
     {const c=P(.5,.06),m=add(new T3.Mesh(new T3.PlaneGeometry(LL,H-.7),dpsBrickMat(LL,H-.7)));m.position.set(c[0],Y0+.7+(H-.7)/2,c[1]);m.rotation.y=f2}
     for(let k=0;k<=nb;k++){const c=P(k/nb,.2);box(.55,H-.7,.4,G,c[0],Y0+.7+(H-.7)/2,c[1],r2)}
     for(let f=1;f<=o.fl;f++){const c=P(.5,.18);box(LL,.32,.3,G,c[0],Y0+.7+f*3.5-.16,c[1],r2)}
     for(let k=0;k<nb;k++)for(let f=o.dark?1:0;f<o.fl;f++){if(o.skip&&o.skip(k,f))continue;const c=P((k+.5)/nb,.1),m=add(new T3.Mesh(new T3.PlaneGeometry(LL/nb-1.0,2.2),dpsGridMat(o.cols||6,3,65+k%3)));m.position.set(c[0],Y0+.7+f*3.5+1.75,c[1]);m.rotation.y=f2}
     if(o.dark){const c=P(.5,.12),m=add(new T3.Mesh(new T3.PlaneGeometry(LL-.6,3.0),M('#1d1a18',.95)));m.position.set(c[0],Y0+.7+1.5,c[1]);m.rotation.y=f2}};
   // painted facade (canteen photo, user): smooth red plaster, white pilasters and floor bands, one wide white-framed window of 6 large panes per bay per floor
   const PAINT=dpsMaroon(),WHTP=M('#efefeb',.6,{emissive:COL('#3a3a38')});
   const wWin=(()=>{const t=canvasTex(240,150,(c,w,h)=>{c.fillStyle='#f2f2ee';c.fillRect(0,0,w,h);const cols=3,rows=2,fw=12,pw=(w-fw)/cols,ph=(h-fw)/rows;
       for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const x=fw+i*pw,y=fw+j*ph,g=c.createLinearGradient(x,y,x+pw*.7,y+ph);g.addColorStop(0,'#7d8b92');g.addColorStop(.5,'#3a454b');g.addColorStop(1,'#1f272b');c.fillStyle=g;c.fillRect(x,y,pw-fw,ph-fw);c.fillStyle='rgba(255,255,255,.12)';c.fillRect(x+pw*.15,y,pw*.18,ph-fw)}});
     return new T3.MeshStandardMaterial({map:t,roughness:.4,metalness:.05,color:'#9a9a9a',emissive:COL('#3a3a3a'),emissiveMap:t})})();
   const DKW=M('#2a3034',.5,{emissive:COL('#0e1214')});
   const paintSkin=(p,q,o)=>{const[ux,uz,LL]=unit(p,q),mx=o.n[0],mz=o.n[1],f2=Math.atan2(mx,mz),r2=yawX(ux,uz),P=(t,off)=>[p[0]+ux*LL*t+mx*off,p[1]+uz*LL*t+mz*off],H=o.H||11.2,Y0=o.y0,TR=o.trim||WHTP,WM=o.win||wWin,PM=o.paint||PAINT;
     const bw=o.bw||Array(o.bays).fill(LL/o.bays),tot=bw.reduce((a,b)=>a+b,0),ed=[0];for(const w2 of bw)ed.push(ed[ed.length-1]+w2*LL/tot);
     {const c=P(.5,.06),m=add(new T3.Mesh(new T3.PlaneGeometry(LL,H-.7),PM));m.position.set(c[0],Y0+.7+(H-.7)/2,c[1]);m.rotation.y=f2}
     for(const e of ed){const c=P(e/LL,.18);box(.5,H-.7,.36,TR,c[0],Y0+.7+(H-.7)/2,c[1],r2)}
     for(let f=0;f<=o.fl;f++){const top=f===o.fl,c=P(.5,.16);box(LL,top?.45:.3,.32,TR,c[0],Y0+.7+f*3.5-(top?.22:0),c[1],r2)}
     for(let k=0;k<bw.length;k++)for(let f=0;f<o.fl;f++){if(o.skip&&o.skip(k,f))continue;const e0=ed[k],e1=ed[k+1],c=P((e0+e1)/2/LL,.1),ww=Math.max(.6,e1-e0-1.1),m=add(new T3.Mesh(new T3.PlaneGeometry(ww,1.9),o.dark&&o.dark(k)?DKW:WM));m.position.set(c[0],Y0+.7+f*3.5+1.85,c[1]);m.rotation.y=f2}
     return ed};
   {const A=[36.8,-100.1],B=[22.8,-65.4],[dx,dz]=unit(A,B),nx=.928,nz=.374,y0=gy(B[0],B[1]),FO=1.0,E=(e,o)=>[A[0]+dx*e+nx*o,A[1]+dz*e+nz*o];   // e: m from the north end along the front, o: m out from the OSM wall
     const redTex=(base,seed)=>canvasTex(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);const R9=rng(seed);for(let i=0;i<5000;i++){const v=R9();g.fillStyle=v<.5?'rgba(0,0,0,.05)':'rgba(255,235,225,.05)';g.fillRect(R9()*w,R9()*h,2+R9()*6,2+R9()*4)}for(let i=0;i<40;i++){g.fillStyle=`rgba(${R9()<.5?'60,10,8':'255,200,190'},.05)`;g.fillRect(R9()*w,R9()*h,30+R9()*80,20+R9()*60)}},{rep:[3,3]});
     const PV=dpsMaroon(),PMA=dpsMaroon(.8);   // was a brighter painted red: now the campus maroon (user)
     const BAND=M('#d8dad6',.7,{emissive:COL('#303130')}),COLG=M('#9c9e9c',.8,{emissive:COL('#262726')}),WFR=M('#f1f1ec',.6,{emissive:COL('#3a3a38')});
     const STRIP=(()=>{const t=canvasTex(512,128,(c,w,h)=>{c.fillStyle='#5a3620';c.fillRect(0,0,w,h);const n=8,fw=8,pw=(w-fw)/n,tr=h*.3;
         for(let i=0;i<n;i++){for(const[y0b,y1b]of[[fw,tr-fw/2],[tr+fw/2,h-fw]]){const x=fw+i*pw,gr=c.createLinearGradient(x,y0b,x+pw*.8,y1b);gr.addColorStop(0,'#6f7c82');gr.addColorStop(.5,'#323a3e');gr.addColorStop(1,'#1d2427');c.fillStyle=gr;c.fillRect(x,y0b,pw-fw,y1b-y0b);if((i*7)%5===1){c.fillStyle='rgba(225,215,195,.5)';c.fillRect(x,y0b,pw-fw,y1b-y0b)}}}
         c.strokeStyle='#4a2c1a';c.lineWidth=10;c.strokeRect(5,5,w-10,h-10)});return new T3.MeshStandardMaterial({map:t,roughness:.5,color:'#a0a0a0',emissive:COL('#363636'),emissiveMap:t})})();
     // a face on segment p->q (outward normal nm): wall, grey-white band above and below each window row, thin pilasters, brown-framed strip windows
     const fac=(p,q,nm,o)=>{const[ux,uz,L]=unit(p,q),f2=Math.atan2(nm[0],nm[1]),r2=yawX(ux,uz),P=(m,off)=>[p[0]+ux*m+nm[0]*off,p[1]+uz*m+nm[1]*off],H=11.2,ed=o.edges||[0,L],PM=o.paint||PV,G0=o.colon?3.5:0;   /* o.colon: the ground floor is an open colonnade - the skin starts at the first floor */
       {const c=P(L/2,.04),m=add(new T3.Mesh(new T3.PlaneGeometry(L,H-.7-G0),PM));m.position.set(c[0],y0+.7+G0+(H-.7-G0)/2,c[1]);m.rotation.y=f2}
       for(let f=0;f<3;f++){if((o.open||o.colon)&&f===0)continue;for(const dy of[.58,2.84]){const b=P(L/2,.12);box(L,.22,.18,BAND,b[0],y0+.7+f*3.5+dy,b[1],r2)}}
       {const b=P(L/2,.14);box(L,.42,.22,BAND,b[0],y0+H-.21,b[1],r2);if(!o.open&&!o.colon)box(L,.25,.2,BAND,b[0],y0+.82,b[1],r2)}
       for(const m0 of ed){if(o.nop0&&m0===0)continue;const b=P(m0,.14);box(.32,H-.7-G0,.24,BAND,b[0],y0+.7+G0+(H-.7-G0)/2,b[1],r2)}
       for(let k=0;k<ed.length-1;k++)for(let f=0;f<3;f++){if((o.open||o.colon)&&f===0)continue;if(o.win&&!o.win(k,f))continue;const a=ed[k],b2=ed[k+1],ww=Math.max(.6,(b2-a-.7)*(o.wf||1)),c=P((a+b2)/2,.09),m=add(new T3.Mesh(new T3.PlaneGeometry(ww,2.0),STRIP));m.position.set(c[0],y0+.7+f*3.5+1.71,c[1]);m.rotation.y=f2}
       if(o.open){const c=P(L/2,.07),m=add(new T3.Mesh(new T3.PlaneGeometry(L-.2,3.45),M('#3a3532',.95,{emissive:COL('#1a1715')})));m.position.set(c[0],y0+.7+1.72,c[1]);m.rotation.y=f2;for(const m0 of ed){const b=P(m0,.5);box(.5,3.5,.5,COLG,b[0],y0+.7+1.75,b[1],r2);COLL.push({cx:b[0],cz:b[1],r:.35})}}};
     // D: main block, 5 bays (D5 at the north end with the sign, D4 narrower stair bay in a white frame, D3-D1 wide bays)
     fac(E(0,FO),E(24.2,FO),[nx,nz],{edges:[0,4.6,8.6,13.8,19.0,24.2],win:(k,f)=>!(k===0&&f===1)});
     {const c=E(2.3,FO+.35);board(c[0],c[1],5.9,nx,nz,3.8,1.5)}
     for(const e of[4.85,8.35]){const c=E(e,FO+.32);box(.26,10.2,.2,WFR,c[0],y0+.7+5.25,c[1],yawX(dx,dz))}for(const y of[.95,10.95]){const c=E(6.6,FO+.32);box(3.76,.26,.2,WFR,c[0],y0+y,c[1],yawX(dx,dz))}
     fac(E(0,0),E(0,FO),[-dx,-dz],{edges:[0,FO],win:()=>false});   // the north end edge of the front skin
     // C: narrow recessed stair slot, dark, an entrance at ground level
     {const c=E(25.6,.05),m=add(new T3.Mesh(new T3.PlaneGeometry(2.8,10.5),M('#3a3533',.95,{emissive:COL('#161413')})));m.position.set(c[0],y0+.7+5.25,c[1]);m.rotation.y=Math.atan2(nx,nz);
       for(const[e,sg]of[[24.2,1],[27.0,-1]]){const p=E(e,(FO+.05)/2),w2=add(new T3.Mesh(new T3.PlaneGeometry(FO-.05,10.5),M('#a8463e',.9,{emissive:COL('#2a0f0d')})));w2.position.set(p[0],y0+.7+5.25,p[1]);w2.rotation.y=Math.atan2(sg*dx,sg*dz)}
       const dr=E(25.6,.08),dm=add(new T3.Mesh(new T3.PlaneGeometry(1.6,2.4),M('#3a2a20',.8)));dm.position.set(dr[0],y0+.7+1.2,dr[1]);dm.rotation.y=Math.atan2(nx,nz);const st=E(25.6,.5);box(2.2,.2,1,COLG,st[0],y0+.8,st[1],yawX(dx,dz))}
     // B: front hipped block, 2 bays, flush with D; its own hipped roof (hip end to the ground, ridge about level with the main roof); mostly blank wall, strip windows on the top floor only
     // (user, Dec 2026: one continuous building bent into an L at this corner, not a separate wing - the separate hipped block that stood here is gone and
     //   the North Block's own roof turns the corner; the field face keeps the board and the vine)
     fac(E(27.0,FO),E(37.4,FO),[nx,nz],{edges:[0,5.2,10.4],win:(k,f)=>f===2});
     {const c=E(29.6,FO+.35);board(c[0],c[1],5.9,nx,nz,4.4,1.7)}
     const WL=NBV.oT-NBV.oF,WD=NBV.eo-NBV.eb,CPK=5,CPE=Array.from({length:CPK+1},(_,k)=>.3+k*(WL-.6)/CPK);   // recessed stretch: length along the lane, depth to the door wall, bays, pillar centres (m from the turn)
     fac(E(37.4,FO),E(37.4,NBV.oT),[dx,dz],{edges:[0,3.5,7,10.5]});   // the first 10.5 m from the field corner: solid, a normal ground floor
     fac(E(37.4,NBV.oT),E(NBV.eo,NBV.oT),[nx,nz],{edges:[0,NBV.eo-37.4],colon:true,win:()=>false});   // the 1.5 m step out at the turn
     fac(E(NBV.eo,NBV.oT),E(NBV.eo,NBV.oF),[dx,dz],{edges:CPE,colon:true,nop0:true});   // the stepped-out lane face over the pillars
     fac(E(NBV.eo,NBV.oF),E(37.4,NBV.oF),[-nx,-nz],{edges:[0,NBV.eo-37.4],colon:true,nop0:true,win:()=>false});   // its end at the footbridge
     // trumpet vine over B's face (spring/summer)
     {const vg=new T3.Group(),R9=rng(919),lv=new T3.InstancedMesh(new T3.IcosahedronGeometry(.32,0),M('#3d6a2c',.9,{flatShading:true}),900),fl=new T3.InstancedMesh(new T3.IcosahedronGeometry(.17,0),M('#f0742a',.6,{emissive:COL('#5a2008')}),340),d9=new T3.Object3D();let a=0,b=0;
       const spotV=()=>{const t=R9();if(t<.62){const e=32.6+R9()*4.6,y=.6+Math.pow(R9(),.7)*10;return[e,y]}const e=27.4+R9()*5.2,y=R9()<.5?3.9+R9()*1.0:6.9+R9()*.9;return[e,y]};
       for(let i=0;i<1240;i++){const[e,y]=spotV(),p=E(e,FO+.35+R9()*.35);d9.position.set(p[0],y0+y,p[1]);d9.rotation.set(R9()*6,R9()*6,0);const sc=.7+R9()*.7;d9.scale.set(sc,sc,sc);d9.updateMatrix();if(i%4===3&&b<340)fl.setMatrixAt(b++,d9.matrix);else if(a<900)lv.setMatrixAt(a++,d9.matrix)}
       lv.count=a;fl.count=b;vg.add(lv);vg.add(fl);WORLD.add(vg);SEASONAL.push(se=>{vg.visible=se==='summer'||se==='spring'})}
     fac(E(37.4,NBV.oF),E(37.4,-34.2),[dx,dz],{edges:[0,3.6]});   // the old lane wall beyond, by the footbridge
     // the recessed ground floor (user, Dec 2026): from the turn to the footbridge, 0.6 m square grey concrete pillars ~4.2 m apart on the stepped-out line carry the
     //   floors above; the door wall stands 6 m behind them (cut into the block), the Main Block's glazed wooden doors in it; a deep grey edge beam, cross beams, a plastered
     //   ceiling, brick end walls. The main roof's eave covers the 1.5 m step. Walkable: pillars collide, the verandah floor and a step up from the lane lift the player.
     {const G=dpsGrey(),FL=y0+.7,CH=3.5,eb=NBV.eb,eo=NBV.eo,oT=NBV.oT,oF=NBV.oF,ryL=yawX(nx,nz),ryE=yawX(dx,dz),fyE=Math.atan2(dx,dz),CONC=M('#bdbab3',.9),Q=m=>oT-m;
       {const c=E((eb+eo+.05)/2,oT-WL/2);box(WL,.72,WD+.05,CONC,c[0],FL-.34,c[1],ryL)}   /* verandah floor slab */
       {const c=E(eo+.27,oT-WL/2);box(WL,.65,.45,CONC,c[0],y0+.35-.325,c[1],ryL)}   /* one step up from the lane along the front */
       addFloor([E(eb,oT),E(eo+.05,oT),E(eo+.05,oF),E(eb,oF)],.7);addFloor([E(eo+.05,oT),E(eo+.5,oT),E(eo+.5,oF),E(eo+.05,oF)],.35);
       for(const m0 of CPE){const c=E(eo-.3,Q(m0));box(.6,CH,.6,G,c[0],FL+CH/2,c[1],ryL);COLL.push({cx:c[0],cz:c[1],r:.42})}   /* pillars on the stepped-out line */
       {const c=E(eo-.28,oT-WL/2);box(WL,.62,.56,G,c[0],FL+CH-.31,c[1],ryL)}   /* deep edge beam */
       for(const m0 of CPE.slice(1,-1)){const c=E((eb+eo)/2,Q(m0));box(WD-.3,.48,.36,G,c[0],FL+CH-.34,c[1],ryE)}   /* cross beams to the door wall */
       add(new T3.Mesh(polyGeo([E(eb,oT),E(eo,oT),E(eo,oF),E(eb,oF)],FL+CH-.1),M('#dcdad4',.95,{side:T3.DoubleSide,emissive:COL('#55534e')})),false,true);   /* ceiling */
       {const c=E(eb+.06,oT-WL/2),m=add(new T3.Mesh(new T3.PlaneGeometry(WL,CH),dpsBrickMat(WL,CH)));m.position.set(c[0],FL+CH/2,c[1]);m.rotation.y=fyE}   /* the door wall */
       {const c=E(eb+.14,oT-WL/2);box(WL,.3,.16,G,c[0],FL+.15,c[1],ryL)}   /* grey skirting */
       for(const[o,sg]of[[oT-.06,-1],[oF+.06,1]]){const c=E((eb+eo)/2,o),m=add(new T3.Mesh(new T3.PlaneGeometry(WD,CH),dpsBrickMat(WD,CH)));m.position.set(c[0],FL+CH/2,c[1]);m.rotation.y=Math.atan2(sg*nx,sg*nz)}   /* brick end walls */
       const DT=canvasTex(440,424,(c,w,h)=>{dpsGlazedDoors(c,h)(14,w-14)}),DOOR=new T3.MeshStandardMaterial({map:DT,roughness:.45,color:'#9a9a9a',emissive:COL('#3a3a3a'),emissiveMap:DT});
       for(let k=0;k<CPK;k++){const m0=(CPE[k]+CPE[k+1])/2,dr=E(eb+.09,Q(m0)),m=add(new T3.Mesh(new T3.PlaneGeometry(3.0,2.9),DOOR));m.position.set(dr[0],FL+1.45,dr[1]);m.rotation.y=fyE}}   /* the Main Block's glazed wooden doors, a bank of four in each bay */
     // deep eaves: rafter ends under the eave along B and D
     {const rm=M('#5a2a22',.8);for(let e=.4;e<37.2;e+=1.1){if(e>24.1&&e<27.1)continue;const c=E(e,FO+.75);box(.1,.16,1.3,rm,c[0],y0+11.25,c[1],yawX(nx,nz))}}
     // past the north end (ground frame): a fenced play area with metal swing frames, a tall floodlight, trees
     {const fm=M('#5d6b5f',.6,{metalness:.4}),sm=M('#8a8f93',.5,{metalness:.5}),ch=M('#2f3235',.5,{metalness:.5}),cr=[E(-1.5,-3),E(-10,-3),E(-10,6),E(-1.5,6)];
       for(let i=0;i<4;i++){const a2=cr[i],b2=cr[(i+1)%4],[ux,uz,L]=unit(a2,b2),n2=Math.ceil(L/2);for(let k=0;k<=n2;k++){const x=a2[0]+ux*L*k/n2,z=a2[1]+uz*L*k/n2;box(.06,1.4,.06,fm,x,gy(x,z)+.7,z)}const c=[(a2[0]+b2[0])/2,(a2[1]+b2[1])/2];for(const y of[.15,1.38])box(L,.05,.05,fm,c[0],gy(c[0],c[1])+y,c[1],yawX(ux,uz));COLL.push({seg:[a2[0],a2[1],b2[0],b2[1]],r:.15,h:gy(c[0],c[1])+1.4})}
       for(const e of[-4.2,-7.6]){const c=E(e,2.2),g=grp(c[0],c[1],yawX(-dx,-dz));gbox(g,3.0,.08,.08,sm,0,2.3,0);for(const x of[-1.5,1.5])for(const sz of[-1,1]){const l=gbox(g,.07,2.45,.07,sm,x,1.15,sz*.42);l.rotation.x=-sz*.36}
         for(const sx of[-.65,.65]){for(const cx of[-.18,.18])gbox(g,.02,1.7,.02,ch,sx+cx,1.45,0);gbox(g,.45,.05,.2,ch,sx,.6,0)}COLL.push({cx:c[0],cz:c[1],r:1.6})}
       {const c=E(-16,-1),y1=gy(c[0],c[1]);cyl(.12,.22,17,M('#6d7276',.5,{metalness:.5}),c[0],y1+8.5,c[1]);const hd=box(1.8,.9,.25,M('#4b5054',.5,{metalness:.5}),c[0],y1+17.2,c[1],yawX(nx,nz));for(let i=0;i<3;i++){const l=new T3.Mesh(new T3.BoxGeometry(.45,.5,.08),MAT.bulb);l.position.set(-.55+i*.55,0,.15);hd.add(l)}COLL.push({cx:c[0],cz:c[1],r:.3})}
       for(const[x,z,sc]of[[49.41,-107.86,1.1],[61.52,-105.81,1.25],[73.48,-103.53,1.0]])T.push({x,z,s:sc,k:'chinar'})}}
   board(20.59,9.6,5.6,.934,.357);   // the round-bay block's wing, 2nd-3rd floor (P3, P2)
   {const T0=MBE.top,y0=T0-14.7,G=dpsGrey(),rl=M('#4a5258',.5,{metalness:.5});
     {const A=[-22.61,-22.24],B=[-13.11,-0.04],[dx,dz,L]=unit(B,A),g=grp(B[0],B[1],yawX(dx,dz),y0);   // local +z = outward (east-north-east)
       for(let f=1;f<=4;f++){const y=.7+f*3.5;gbox(g,L,.26,2.3,G,L/2,y-.13,1.15)}
       for(let k=0;k<=4;k++){const x=.3+k*(L-.6)/4;gbox(g,.55,14.7,.55,G,x,7.35,2.1);const p=loc(g,x,2.1);COLL.push({cx:p[0],cz:p[1],r:.4})}
       const ochre=M('#a07850',.7);
       for(let f=1;f<=3;f++){const y=.7+f*3.5,x1=f===3?L*2/3:0;if(L-x1>.1){const w=L-x1,m=new T3.Mesh(new T3.BoxGeometry(w,1.0,.22),dpsBrickMat(w,1));m.position.set(x1+w/2,y+.5,2.2);g.add(m)}
         if(f===3){gbox(g,x1,.07,.07,ochre,x1/2,y+1.0,2.25);for(let x=.2;x<x1;x+=.25)gbox(g,.04,1.0,.04,ochre,x,y+.5,2.25)}}
       gbox(g,L*2/3,.45,.35,G,L/3,.7+3*3.5-.2,2.4);   // the heavy grey slab band of the projecting part
       {const nw=Math.max(1,Math.round(L/3.1));for(let k=0;k<nw;k++)for(let f=0;f<4;f++){const m=new T3.Mesh(new T3.PlaneGeometry(L/nw-.7,1.6),dpsGridMat(4,2,75));m.position.set(L*(k+.5)/nw,.7+f*3.5+1.95,.12);g.add(m)}}   // video 20:43: brown wooden multi-pane windows on this back face
       for(let f=0;f<4;f++){const x0=f===3?L*2/3:0,w=L-x0,yb=.7+f*3.5+(f===0?0:1.0),yt=.7+(f+1)*3.5-.14,h=yt-yb;if(h<.5||w<.5)continue;   // the projecting part is solid (video): brick infill with wooden windows, the top-floor balcony left open
         const bm=new T3.Mesh(new T3.PlaneGeometry(w,h),dpsBrickMat(w,h));bm.position.set(x0+w/2,yb+h/2,2.26);g.add(bm);
         const nw=Math.max(1,Math.round(w/3.1));for(let k=0;k<nw;k++){const m=new T3.Mesh(new T3.PlaneGeometry(w/nw-.7,Math.min(1.7,h-.45)),dpsGridMat(4,2,75));m.position.set(x0+w*(k+.5)/nw,yb+h/2+.05,2.31);g.add(m)}}
       {const z0=-9,y1=18.0,z1=3.0,y2=14.8,len=Math.hypot(z1-z0,y1-y2),a=Math.atan2(y1-y2,z1-z0);const r=new T3.Mesh(new T3.BoxGeometry(L+.8,.08,len),tileRoofMat(DPS_TILE,(L+.8)/4.8,len/4.8));   /* clay tile (satellite) */r.position.set(L/2,(y1+y2)/2,(z0+z1)/2);r.rotation.x=a;r.castShadow=true;g.add(r);
         for(const x of[L*.3,L*.7]){const sk=new T3.Mesh(new T3.PlaneGeometry(2.4,1.8),M('#e3e9ec',.3,{emissive:COL('#3a3e40')}));sk.position.set(x,(y1+y2)/2+.08,(z0+z1)/2);sk.rotation.x=-Math.PI/2+a;g.add(sk)}
         for(const x of[-.02,L+.02]){const sh=new T3.Shape();sh.moveTo(z0,14.7);sh.lineTo(z1-.3,14.7);sh.lineTo(z1-.3,y2+.05);sh.lineTo(z0,y1);sh.closePath();const m=new T3.Mesh(new T3.ShapeGeometry(sh),dpsBrickMat(1,1));m.material.side=T3.DoubleSide;m.rotation.y=-Math.PI/2;m.position.set(x,0,0);g.add(m)}}
       COLL.push({seg:[...loc(g,0,2.3),...loc(g,L,2.3)],r:.2,h:y0+3})}
     {const E1=[6.7,-55.4],E2=[1.419,-42.299],[dx,dz,L]=unit(E2,E1),g=grp(E2[0],E2[1],yawX(dx,dz),y0),bw=6.85;   // local x from the south corner, +z out to the field
       const pl=(w,h,x,y,mat)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),mat);m.position.set(x,y,.06);g.add(m)};
       pl(L,14,L/2,7.7,dpsBrickMat(L,14));for(const x of[.25,bw,L-bw,L-.25])gbox(g,.5,14.7,.32,G,x,7.35,.16);for(let f=1;f<=4;f++)gbox(g,L,.3,.28,G,L/2,.7+f*3.5-.15,.14);
       for(let f=0;f<4;f++){const m=new T3.Mesh(new T3.PlaneGeometry(1.3,1.7),dpsGridMat(2,2,59));m.position.set(L/2,.7+f*3.5+1.7,.09);g.add(m);for(const x of[bw/2,L-bw/2]){const st=new T3.Mesh(new T3.PlaneGeometry(bw-1.3,.5),dpsGridMat(8,1,71));st.position.set(x,.7+f*3.5+2.75,.09);g.add(st)}}
       {const m=new T3.Mesh(new T3.PlaneGeometry(1.3,1.5),dpsGridMat(2,2,59));m.position.set(L/2,14.7+1.3,.09);g.add(m);for(const x of[bw*.62,L-bw*.62]){const st=new T3.Mesh(new T3.PlaneGeometry(bw*.55,.45),dpsGridMat(6,1,71));st.position.set(x,14.7+.65,.09);g.add(st)}}
       const RISE=3.4,D=30,rm=tileRoofMat(DPS_TILE,Math.hypot(L/2+.4,RISE)/4.8,D/4.8,Math.PI/2),   /* clay tile (satellite) */sl=Math.hypot(L/2+.4,RISE),ang=Math.atan2(RISE,L/2+.4);
       for(const s2 of[-1,1]){const r=new T3.Mesh(new T3.BoxGeometry(sl,.07,D),rm);r.position.set(L/2+s2*(L/2+.4)/2,14.7+RISE/2,-D/2+.3);r.rotation.z=-s2*ang;g.add(r)}
       {const sh=new T3.Shape();sh.moveTo(0,0);sh.lineTo(L,0);sh.lineTo(L/2,RISE);sh.closePath();const m=new T3.Mesh(new T3.ShapeGeometry(sh),dpsBrickMat(1,1));m.material.side=T3.DoubleSide;m.position.set(0,14.7,.05);g.add(m);
         for(const s2 of[-1,1]){const e=gbox(g,sl,.3,.35,G,L/2+s2*(L/2+.4)/2,14.7+RISE/2+.1,.2);e.rotation.z=-s2*ang}const b=new T3.Mesh(new T3.ShapeGeometry(sh),dpsBrickMat(1,1));b.material.side=T3.DoubleSide;b.position.set(0,14.7,-D+.3);g.add(b)}}
     // the octagonal bay on the Main Block's back corner: it runs forward towards the lawn three times as far as a plain octagon would (user, video 20:44 / field photo) -
     //   a back half-octagon on the wall, two long straight sides, a half-octagon front; brick, grey floor bands, tall narrow windows, dark parapet
     {const PH=-.2224,c=[-20.746,-20.139],y=y0,H=11.4,R=3.2,E=15.5,fw=[.9855,-.1695],c2=[c[0]+fw[0]*E,c[1]+fw[1]*E],V=(cc,k)=>[cc[0]+Math.sin(k*Math.PI/4+PH)*R,cc[1]+Math.cos(k*Math.PI/4+PH)*R];   // 20% less tilted (23.2 -> 18.6 deg off east), pivoted on its corner at the end of the lane
       const ring=[V(c,4),V(c,5),V(c,6),V(c,7),V(c,0),V(c,1),V(c2,1),V(c2,2),V(c2,3),V(c2,4)],cm=[(c[0]+c2[0])/2,(c[1]+c2[1])/2],PAR=M('#2e2b29',.8);
       for(let i=0;i<ring.length;i++){const a=ring[i],b=ring[(i+1)%ring.length],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,ry=-Math.atan2(dz,dx);
         let nx=-dz/L,nz=dx/L;if(nx*(mx-cm[0])+nz*(mz-cm[1])<0){nx=-nx;nz=-nz}
         const w=add(new T3.Mesh(new T3.BoxGeometry(L+.12,H,.3),dpsBrickMat(L,H)));w.position.set(mx-nx*.15,y+H/2,mz-nz*.15);w.rotation.y=ry;
         for(let f=1;f<=3;f++){const b2=add(new T3.Mesh(new T3.BoxGeometry(L+.2,.28,.24),G));b2.position.set(mx+nx*.04,y+.7+f*3.5-.14,mz+nz*.04);b2.rotation.y=ry}
         const pp=add(new T3.Mesh(new T3.BoxGeometry(L+.12,.7,.12),PAR));pp.position.set(mx,y+H+.35,mz);pp.rotation.y=ry;
         const nw=Math.max(1,Math.round(L/2.6));for(let f=0;f<3;f++)for(let k=0;k<nw;k++){const t=(k+.5)/nw-.5,m=add(new T3.Mesh(new T3.PlaneGeometry(.32,1.6),dpsGridMat(1,3,61)));m.position.set(mx+dx*t+nx*.03,y+.7+f*3.5+1.7,mz+dz*t+nz*.03);m.rotation.y=Math.atan2(nx,nz)}}
       {const sh=new T3.Shape();ring.forEach((p,i)=>i?sh.lineTo(p[0],-p[1]):sh.moveTo(p[0],-p[1]));const tp=add(new T3.Mesh(new T3.ShapeGeometry(sh),M('#5a5c5c',.9,{side:T3.DoubleSide})));tp.rotation.x=-Math.PI/2;tp.position.y=y+H+.05}
       for(let t=0;t<=E+.01;t+=E/4)COLL.push({cx:c[0]+fw[0]*t,cz:c[1]+fw[1]*t,r:R})
       {const a=[-25.304,-36.813],b=[1.419,-42.299],n=[.2011,.9796],of=.3;dpsSkin([a[0]+n[0]*of,a[1]+n[1]*of],[b[0]+n[0]*of,b[1]+n[1]*of],{n,H:14.7,bays:9,y0:y,fl:4})}}}   // the lane's straight right-hand wall: same DPS skin as the other blocks (user). User, Dec 2026: the gable-ended wing 30% less tilted (16.6 -> 11.6 deg off east, turned on its field corner) and the lane 30% wider (mean 7.9 -> 10.2 m), then 40% wider again (-> 14.4 m): the wall slid 6.3 m north along the field face in all
   // video 20:44 (user screenshot of this corner): in front of the Main Block's back face, beside the octagonal tower, on bare dirt -
   //   one combined set: two yellow A-frames under a navy beam with two black seats and a trapeze bar, a yellow ladder monkey bar beside it;
   //   the long straight roller slide with a yellow ladder and platform (spread ~4-5 m apart); a bare tree by the tower (the red rope-net frame of 20:45 is the one by the round tower, already built)
   {const O=[-22.61,-22.24],g=grp(O[0],O[1],yawX(-.393,-.919)),X=s=>-s,NAV=M('#1f3a7a',.5,{metalness:.4}),DK=M('#1d1d1d',.6),CH=M('#8a8a8a',.4,{metalness:.7}),HB=2.7,SP=1.7,OZ=5.2;   // local -x runs south along the face (s), +z out from it (o)
     for(const s of[14.5,18.7]){for(const so of[-1,1]){const l=gbox(g,.1,Math.hypot(HB,SP/2)+.05,.1,YEL,X(s),HB/2,OZ+so*SP/4);l.rotation.x=-so*Math.atan2(SP/2,HB)}gbox(g,.07,.07,SP*(1-.8/HB),YEL,X(s),.8,OZ);const p=loc(g,X(s),OZ);COLL.push({cx:p[0],cz:p[1],r:.55})}
     gbox(g,4.5,.12,.12,NAV,X(16.6),HB,OZ);
     for(const s of[15.4,16.6]){for(const dz of[-.2,.2])gbox(g,.02,HB-.55,.02,CH,X(s),HB-(HB-.55)/2,OZ+dz);gbox(g,.5,.05,.24,DK,X(s),.52,OZ)}
     {const s=17.75;for(const dx of[-.25,.25])gbox(g,.02,1.2,.02,CH,X(s)+dx,HB-.6,OZ);gbox(g,.6,.05,.05,DK,X(s),HB-1.22,OZ)}   // trapeze bar
     {const s=23.0,o0=4.3,o1=7.8;for(const o of[o0,o1]){for(const dx of[-.33,.33]){gbox(g,.08,2.3,.08,YEL,X(s)+dx,1.15,o);const p=loc(g,X(s)+dx,o);COLL.push({cx:p[0],cz:p[1],r:.1})}for(let k=1;k<7;k++)gbox(g,.66,.05,.05,YEL,X(s),k*.32,o)}
       for(const dx of[-.33,.33])gbox(g,.07,.07,o1-o0,NAV,X(s)+dx,2.3,(o0+o1)/2);for(let k=0;k<9;k++){const o=o0+.3+k*(o1-o0-.6)/8;gbox(g,.66,.04,.04,NAV,X(s),2.3,o);const h=new T3.Mesh(new T3.TorusGeometry(.12,.025,5,10,Math.PI),DK);h.rotation.set(0,Math.PI/2,Math.PI);h.position.set(X(s),2.25,o);g.add(h)}}
     // the long straight roller slide (video 20:44, right of the swings): ~3.6 m bed from 1.8 m down to the ground at ~28 deg, packed cream rollers,
     //   low navy side rails, a small platform on yellow posts with two curved yellow handrails at the entry, a yellow ladder up the back
     {const s=9.8,oT=5.0,PH=1.8,RUN=3.2,ang=Math.atan2(PH-.1,RUN),L=Math.hypot(PH-.1,RUN),W=.56,CR=M('#efe8d6',.45),PL=M('#d9d6cc',.6);
       const sg=new T3.Group();sg.position.set(X(s),PH,oT);sg.rotation.x=ang;g.add(sg);
       gbox(sg,W+.04,.04,L,PL,0,-.05,L/2);
       const rg=new T3.CylinderGeometry(.034,.034,W,6);for(let k=0,n=Math.floor(L/.075);k<n;k++){const r=new T3.Mesh(rg,CR);r.rotation.z=Math.PI/2;r.position.set(0,.02,.04+k*.075);sg.add(r)}
       for(const sx of[-1,1])gbox(sg,.05,.17,L,NAV,sx*(W/2+.03),.06,L/2);
       gbox(g,.82,.06,.8,PL,X(s),PH,oT-.4);for(const dx of[-.37,.37])for(const o of[oT-.78,oT-.02])gbox(g,.07,PH,.07,YEL,X(s)+dx,PH/2,o);
       for(const dx of[-.37,.37]){const h=new T3.Mesh(new T3.TorusGeometry(.3,.028,6,12,Math.PI),YEL);h.rotation.y=Math.PI/2;h.position.set(X(s)+dx,PH+.03,oT-.35);g.add(h)}
       const lb=oT-.8-.55,lr=Math.hypot(PH,.55);for(const dx of[-.28,.28]){const l=gbox(g,.06,lr,.06,YEL,X(s)+dx,PH/2,lb+.275);l.rotation.x=Math.atan2(.55,PH)}
       for(let h=.3;h<PH;h+=.3)gbox(g,.56,.04,.04,YEL,X(s),h,lb+h/PH*.55);
       {const mz=oT+RUN*.5,mh=PH-(PH-.1)*.5;for(const dx of[-.3,.3])gbox(g,.06,mh-.05,.06,YEL,X(s)+dx,(mh-.05)/2,mz)}
       for(const o of[oT-.4,lb])for(const dx of[-.3,.3]){const p=loc(g,X(s)+dx,o);COLL.push({cx:p[0],cz:p[1],r:.15})}}
     // G (user's satellite view): the paved entrance court between the long bay and the gabled building, ~8 m wide, out to the field path,
     //   small square planters and round shrubs, the building's door at the back
     {const PV=M('#c9c4b8',.9,{polygonOffset:true,polygonOffsetFactor:-10}),BR=M('#9c4a35',.85),SO=M('#4d3a2a',1),SH=M('#3f6b2b',.9);
       polyFlat([[-25.304,-36.813],[1.419,-42.299],[-4.764,-25.887],[-20.04,-23.26],[-22.61,-22.24],[-24.1,-21.6]],PV,.12);
       const TH=.1536,RT=(s,o,ps,po)=>[ps+(s-ps)*Math.cos(TH)+(o-po)*Math.sin(TH),po-(s-ps)*Math.sin(TH)+(o-po)*Math.cos(TH)];   // lane 8.8 deg less tilted (user)
       for(const[s,o]of[[-3.6,3.0],[-3.6,6.6],[-3.6,10.2],[-4.9,4.8]].map(([s,o])=>RT(s,o,-3.8,0)).map(([s,o],i)=>[s+[-3.218,-3.065,-2.911,-3.130][i],o+[2.224,2.193,2.163,2.264][i]])){   /* kept mid-lane after the widening (half the wall's move) */gbox(g,1.1,.42,1.1,BR,X(s),.33,o);gbox(g,.9,.04,.9,SO,X(s),.55,o);const sh=new T3.Mesh(new T3.IcosahedronGeometry(.42,1),SH);sh.position.set(X(s),.85,o);sh.scale.y=.8;g.add(sh);const p=loc(g,X(s),o);COLL.push({cx:p[0],cz:p[1],r:.6})}
       for(const[s1,o]of[14.0,16.8,19.6].map(o=>RT(-1.3,o,.07,2.76))){const sh=new T3.Mesh(new T3.IcosahedronGeometry(.75,1),SH);sh.position.set(X(s1),.7,o);sh.scale.y=.85;g.add(sh);const p=loc(g,X(s1),o);COLL.push({cx:p[0],cz:p[1],r:.7})}
       {const DR=M('#4a2e1e',.7),FR=M('#9aa0a5',.6);gbox(g,2.0,2.7,.12,FR,X(-2.8),1.35+.12,-1.5);gbox(g,1.6,2.4,.14,DR,X(-2.8),1.2+.12,-1.46);gbox(g,2.6,.12,1.0,FR,X(-2.8),2.9,-1.0)}}   // the entrance door at the back of the court
     // S: the yellow shed against the gable-ended wing's field wall, under the green DPS Srinagar board, at the corner by the lane (user, satellite S), among trees, its roof grown over with climbing roses on twisted stems (built like the blue shed)
     {const sc=[-9.350,35.383],g2=new T3.Group();g2.position.set(X(sc[0]),0,sc[1]);g2.rotation.y=-.786;g.add(g2);const LN=6.44,WD=7.0,HT=2.6,YL=M('#e8b818',.45,{metalness:.35}),ST=M('#5a4030',.9),RS=rng(818);
       for(const x of[-LN/2,0,LN/2])for(const z of[-WD/2,0,WD/2]){if(x===0&&z===0)continue;gbox(g2,.1,HT,.1,YL,x,HT/2,z);const wp=new T3.Vector3(x,0,z);g2.updateMatrixWorld(true);g2.localToWorld(wp);COLL.push({cx:wp.x,cz:wp.z,r:.15});
         for(let k=0;k<16;k++){const a=k*.9,yy=.08+k*(HT/16),r=.09,sg=gbox(g2,.045,HT/16+.06,.045,ST,x+Math.cos(a)*r,yy+HT/32,z+Math.sin(a)*r);sg.rotation.set(Math.sin(a)*.5,0,Math.cos(a)*.5)}}
       for(const x of[-LN/2,LN/2])gbox(g2,.1,.1,WD,YL,x,HT,0);for(const z of[-WD/2,WD/2])gbox(g2,LN,.1,.1,YL,0,HT,z);
       const r=(WD/2+.3)/Math.cos(.5),yo=HT-r*Math.sin(.5);
       for(const x of[-LN/2,-LN/4,0,LN/4,LN/2])for(let k=0;k<8;k++){const t0=.5+k*(Math.PI-1)/8,t1=t0+(Math.PI-1)/8,za=r*Math.cos(t0),zb=r*Math.cos(t1),ya=yo+r*Math.sin(t0),yb=yo+r*Math.sin(t1),m=gbox(g2,.06,.06,Math.hypot(zb-za,yb-ya),YL,x,(ya+yb)/2,(za+zb)/2);m.rotation.x=-Math.atan2(yb-ya,zb-za)}
       for(const x of[-LN/2,LN/2])for(const yy of[.35,.75])gbox(g2,.05,.05,WD,YL,x,yy,0);for(const yy of[.35,.75]){gbox(g2,LN,.05,.05,YL,0,yy,-WD/2);for(const sx of[-1,1])gbox(g2,LN/2-.7,.05,.05,YL,sx*(LN/4+.35),yy,WD/2)}   // low yellow railing, open towards the field
       const dm=new T3.Object3D(),LF=[],FL=[];for(let k=0;k<2000;k++){const th=.3+RS()*(Math.PI-.6),rr=r+.05+RS()*.45,x=(RS()-.5)*(LN+.7);(RS()<.38?FL:LF).push([x,yo+rr*Math.sin(th),rr*Math.cos(th),.12+RS()*.12])}
       for(let u=-LN/2;u<=LN/2+.01;u+=.7)for(const z of[-WD/2+.4,WD/2+.35])for(let k=0;k<26;k++){const a=RS()*6.28,rr=RS()*.45;(RS()<.42?FL:LF).push([u+Math.cos(a)*rr,.15+RS()*.95,z+Math.sin(a)*rr*.6,.11+RS()*.09])}   // rose bushes along the back wall and the open front
       for(let w=-WD/2+.8;w<=WD/2-.6;w+=.75)for(const x of[-LN/2-.3,LN/2+.3])for(let k=0;k<22;k++){const a=RS()*6.28,rr=RS()*.4;(RS()<.42?FL:LF).push([x+Math.cos(a)*rr*.6,.15+RS()*.9,w+Math.sin(a)*rr,.11+RS()*.09])}   // ...and down both ends
       for(const z of[-WD/2,0,WD/2])for(const x of[-LN/2,0,LN/2])for(let k=0;k<70;k++){const yy=RS()*HT,a=RS()*6.28,rr=.15+RS()*.25;(RS()<.35?FL:LF).push([x+Math.cos(a)*rr,yy,z+Math.sin(a)*rr,.1+RS()*.08])}
       for(const[arr,col,gm]of[[LF,'#3a6526',new T3.IcosahedronGeometry(1,0)],[FL,'#d8456e',new T3.IcosahedronGeometry(.7,0)]]){const im=new T3.InstancedMesh(gm,M(col,.85),arr.length);arr.forEach((p,i)=>{dm.position.set(p[0],p[1],p[2]);dm.rotation.set(RS()*3,RS()*3,0);dm.scale.setScalar(p[3]);dm.updateMatrix();im.setMatrixAt(i,dm.matrix)});im.castShadow=true;g2.add(im)}
       for(const[s,o]of[[-14.833,37.919]]){const p=loc(g,X(s),o);T.push({x:p[0],z:p[1],s:.4,k:'chinar'})}}   // the trees round the shed (dark green patch S)
     {const BT=M('#5d4a3c',.9),s=9.8,o=11.0;gbox(g,.16,2.4,.16,BT,X(s),1.2,o);for(const[a,b,l]of[[.5,0,1.3],[-.6,.8,1.2],[.3,2.2,1.1],[-.4,3.6,1.0],[.6,5.0,.9]]){const br=gbox(g,.06,l,.06,BT,X(s)+Math.cos(b)*l*.3,2.2+l*.35,o+Math.sin(b)*l*.3);br.rotation.set(Math.sin(b)*a,0,Math.cos(b)*a)}COLL.push({...(()=>{const p=loc(g,X(s),o);return{cx:p[0],cz:p[1]}})(),r:.2})}   // bare tree by the tower
   }
   {const q=[[1.419,-42.299],[-12.7,-44.7],[-9.2,-53.5],[3.8,-48.3]],y=MBE.top+.02,r=hipRoof(q,y,.4,3,.55),rm=roofMat(DPS_PAL.pink);add(new T3.Mesh(r.slopes,rm));add(new T3.Mesh(r.cap,rm))}
   {const a=[-25.4,-68.3],b=[6.7,-55.4],[dx,dz,L]=unit(a,b),nx=dz,nz=-dx,fy=Math.atan2(nx,nz),ry=yawX(dx,dz),y0=MBE.top-14.7,G4=dpsGrey();   // the wing's north side: brick, grey pilasters, windows set back in grey frames
     {const c=[(a[0]+b[0])/2+nx*.08,(a[1]+b[1])/2+nz*.08],m=add(new T3.Mesh(new T3.PlaneGeometry(L,14),dpsBrickMat(L,14)));m.position.set(c[0],y0+.7+7,c[1]);m.rotation.y=fy}
     const np=Math.round(L/5);for(let k=0;k<=np;k++){const p=[a[0]+dx*L*k/np+nx*.2,a[1]+dz*L*k/np+nz*.2];box(.5,14,.3,G4,p[0],y0+.7+7,p[1],ry)}
     for(let k=0;k<np;k++)for(let f=0;f<4;f++){const t=(k+.5)/np,p=[a[0]+dx*L*t+nx*.12,a[1]+dz*L*t+nz*.12],m=add(new T3.Mesh(new T3.PlaneGeometry(L/np-.75,1.75),dpsWinMat(7,false,77+k)));m.position.set(p[0],y0+.7+f*3.5+1.6,p[1]);m.rotation.y=fy}
     for(let f=0;f<4;f++){const c=[(a[0]+b[0])/2+nx*.2,(a[1]+b[1])/2+nz*.2];box(L,.55,.16,G4,c[0],y0+.7+f*3.5+2.82,c[1],ry)}}
   // ---- the lane left of the North Block, from the ground to the drive (user photos lkg-road-dispensary-view + road-from-ground; vlog 7:13-7:36; satellite strip):
   //      a cemented path down the middle, soil-and-grass ground either side with the play things; by the gable building's brick wall (green pipe at its foot) a
   //      standalone yellow slide and a yellow merry-go-round; a play tower with a dark hexagonal canopy and yellow slides; a green steel footbridge with a red
   //      corrugated roof crossing between the North Block and the gable building on green posts; yellow A-frame swings either side of the path; at the far end a
   //      brown double gate (opening outward) in a stepped red brick wall with black railing, hedges and roses outside it; paving out to the drive
   {const d=[.928,.373],n=[.373,-.928],Gp=(s2,o)=>[6.7-d[0]*s2+n[0]*o,-55.4-d[1]*s2+n[1]*o],E2=Gp,ryG=yawX(-d[0],-d[1]),ryN=yawX(n[0],n[1]),y0=gy(0,-65),
       YEL=M('#e8b818',.45,{metalness:.35}),BLU=M('#2d4f9a',.45,{metalness:.4}),BLK=M('#26282a',.5,{metalness:.5}),GRN=M('#2f8a5a',.5,{metalness:.35}),CON=M('#b9b6ae',.9),RB=M('#9c3a32',.9);
     const SOIL=(w,h,seed)=>new T3.MeshStandardMaterial({roughness:1,polygonOffset:true,polygonOffsetFactor:-3,map:canvasTex(Math.round(w*20),Math.round(h*20),(g,W2,H2)=>{const id=g.createImageData(W2,H2);
         for(let y=0;y<H2;y++)for(let x=0;x<W2;x++){const nn=fbm(x/26,y/26,seed,4),gr=clamp((nn-.47)*6,0,1),v=(fbm(x/5,y/5,seed+7,2)-.5)*40,p=(y*W2+x)*4;
           id.data[p]=lerp(108+v,70+v*.6,gr);id.data[p+1]=lerp(88+v,104+v,gr);id.data[p+2]=lerp(66+v*.8,44+v*.5,gr);id.data[p+3]=255}g.putImageData(id,0,0)})});
     const holeTest=m=>{m.stencilWrite=true;m.stencilWriteMask=0;m.stencilFunc=T3.NotEqualStencilFunc;m.stencilRef=1;m.stencilFail=m.stencilZFail=m.stencilZPass=T3.KeepStencilOp;return m};holeTest(TERR.material);holeTest(MAT.paving);
     {const c=Gp(10.4,3.2);flat(c[0],c[1],45,5.8,holeTest(SOIL(45,5.8,61)),ryG,.22)}{const c=Gp(10.4,11.85);flat(c[0],c[1],45,5.5,holeTest(SOIL(45,5.5,62)),ryG,.22)}
     {const a=Gp(-12.5,7.6),b=Gp(38.5,7.6),[dx2,dz2,L2]=unit(a,b);flat((a[0]+b[0])/2,(a[1]+b[1])/2,L2,4.5,MAT.paving,yawX(dx2,dz2),.26,'path')}   // cemented path   // cemented path
     {const c=Gp(35.8,7.65);flat(c[0],c[1],5.4,15,MAT.paving,ryG,.25)}   // paving outside the gate, to the drive
     for(const[s0,s1]of[[-1,20.4],[23.6,32.6]]){const a=Gp(s0,.45),b=Gp(s1,.45),[dx2,dz2,L2]=unit(a,b);box(L2,.12,.12,GRN,(a[0]+b[0])/2,y0+.2,(a[1]+b[1])/2,yawX(dx2,dz2))}   // green pipe along the gable building's wall
     {const R8=rng(88);for(let i=0;i<120;i++){const ls=-11+R8()*43;if(ls>-2.2&&ls<23.8)continue;   /* none in front of the pillars or under the bridge */const p=Gp(ls,14.65+R8()*.4),b2=add(new T3.Mesh(new T3.SphereGeometry(.22,5,4),M(i%4?'#3f6a2a':'#f2f2ea',.9)));b2.position.set(p[0],y0+.45+R8()*.35,p[1])}}
     // standalone yellow slide by the wall: ladder, small railed platform, chute down toward the ground end, blue support pole
     for(const sS of[16.8]){const c=Gp(sS,1.8),g=grp(c[0],c[1],yawX(-n[0],-n[1])),PH=2.1;for(const z of[-.32,.32]){const r=gbox(g,.06,2.75,.06,YEL,.95,1.3,z);r.rotation.z=.42;for(const x of[.3,-.25])gbox(g,.06,.9,.06,YEL,x,PH+.45,z);gbox(g,.6,.05,.05,YEL,.02,PH+.88,z)}gbox(g,.08,PH,.08,BLU,0,PH/2,0);
       for(let k=1;k<8;k++){const t=k/8;gbox(g,.06,.04,.64,YEL,1.52-t*1.15,t*(PH+.2),0)}gbox(g,.6,.06,.7,YEL,0,PH,0);
       const L3=Math.hypot(2.8,PH-.35),an=Math.atan2(PH-.35,2.8),ch=new T3.Group();ch.position.set(-.3,PH,0);ch.rotation.z=an;g.add(ch);
       for(const[w,h,dz,yy]of[[L3,.04,.62,-.02],[L3,.22,.04,.1]]){if(dz>.1){const m=new T3.Mesh(new T3.BoxGeometry(w,h,dz),YEL);m.position.set(-L3/2,yy,0);ch.add(m)}else for(const zz of[-.31,.31]){const m=new T3.Mesh(new T3.BoxGeometry(w,h,dz),YEL);m.position.set(-L3/2,yy,zz);ch.add(m)}}
       {const ex=-.3-Math.cos(Math.atan2(PH-.35,2.8))*Math.hypot(2.8,PH-.35),ey=PH-Math.sin(Math.atan2(PH-.35,2.8))*Math.hypot(2.8,PH-.35);gbox(g,.5,.04,.62,YEL,ex-.25,ey-.02,0);for(const z of[-.31,.31])gbox(g,.5,.18,.04,YEL,ex-.25,ey+.07,z);for(const z of[-.25,.25])gbox(g,.05,ey,.05,BLU,ex-.42,ey/2,z)}const p=loc(g,0,0);COLL.push({cx:p[0],cz:p[1],r:1.2})}
     // merry-go-round: grey disc, four radial U-shaped yellow handles
     {const c=Gp(12.5,3.8),yy=gy(c[0],c[1]);cyl(.92,.92,.09,M('#c4beb2',.8),c[0],yy+.62,c[1]);cyl(.07,.07,.64,BLK,c[0],yy+.31,c[1]);
       for(let k=0;k<4;k++){const a=k*Math.PI/2+.5,ca=Math.cos(a),sa=Math.sin(a);for(const r of[.22,.82])cyl(.03,.03,.8,YEL,c[0]+ca*r,yy+1.06,c[1]+sa*r);const b=box(.62,.05,.05,YEL,c[0]+ca*.52,yy+1.46,c[1]+sa*.52);b.rotation.y=-a}COLL.push({cx:c[0],cz:c[1],r:1})}
     // yellow A-frame swings either side of the path near the gate: top bar, splayed legs, a brace, two seats on chains
     for(const o of[3.4,11.8]){const c=Gp(29.5,o),g=grp(c[0],c[1],ryG);gbox(g,3.3,.1,.1,M('#34466a',.5,{metalness:.4}),0,2.45,0);
       for(const x of[-1.6,1.6]){for(const sz of[-1,1]){const l=gbox(g,.08,2.62,.08,YEL,x,1.22,sz*.47);l.rotation.x=-sz*.37}gbox(g,.06,.06,1.14,YEL,x,1.0,0)}
       for(const sx of[-.75,.75]){for(const cx of[-.2,.2])gbox(g,.02,1.85,.02,M('#c8642a',.5,{metalness:.4}),sx+cx,1.5,0);gbox(g,.5,.05,.22,BLK,sx,.57,0)}COLL.push({cx:c[0],cz:c[1],r:1.7})}
     // the footbridge between the North Block and the gable building (user, vlog 7:19-7:21, footbridge-border.png, lkg-road-dispensary-view): grey deck at first floor
     //   on green steel, green-and-white railings, red corrugated roof on green posts; its gate-side edge ~15 ft short of the swings.
     //   Base on the gable-building side: two long low stone-clad borders run under the bridge's two edges from the wall out to the path, a green post at each end;
     //   between them a slightly raised platform at the path end, then five steps down to the gable building's door. The same door at road level in the North Block.
     {const BS=22,DY=4.15,O0=.2,O1=15.25,SP=O1-O0,HW=1.5,c=Gp(BS,(O0+O1)/2),g=grp(c[0],c[1],ryN),WH=M('#d9dbd8',.6),STN=M('#5d6265',.8),CAP=M('#8a8f90',.7),CONC=M('#a9aaa6',.85),PIT=M('#8e9092',.9);
       gbox(g,SP,.22,2*HW,CONC,0,DY,0);for(const z of[-HW,HW])gbox(g,SP,.38,.14,GRN,0,DY-.05,z);
       for(const z of[-HW+.05,HW-.05]){gbox(g,SP,.07,.07,GRN,0,DY+1.05,z);gbox(g,SP,.05,.05,GRN,0,DY+.2,z);for(let x=-SP/2;x<=SP/2+.01;x+=SP/7)gbox(g,.08,1.0,.08,GRN,x,DY+.6,z);for(let x=-SP/2+.12;x<SP/2;x+=.15)gbox(g,.025,.85,.025,WH,x,DY+.62,z)}
       for(let x=-SP/2+.4;x<=SP/2;x+=2.5)for(const z of[-HW,HW])gbox(g,.09,2.55,.09,GRN,x,DY+1.37,z);
       for(const z of[-HW,HW])gbox(g,SP,.12,.1,GRN,0,DY+2.65,z);
       for(const sz of[-1,1]){const r=gbox(g,SP+.6,.06,HW+.9,roofMat('#b8453a'),0,DY+2.9,sz*(HW/2+.3));r.rotation.x=-sz*.17}
       const door=(p,fy,yb)=>{const fr=add(new T3.Mesh(new T3.PlaneGeometry(1.9,2.6),M('#e8e8e4',.6)));fr.position.set(p[0],yb+1.3,p[1]);fr.rotation.y=fy;const dm=add(new T3.Mesh(new T3.PlaneGeometry(1.5,2.3),dpsGridMat(2,4,57)));
         dm.position.set(p[0]+Math.sin(fy)*.02,yb+1.15,p[1]+Math.cos(fy)*.02);dm.rotation.y=fy};
       // the two raised borders under the bridge edges, from the wall out to the path; green posts at both ends
       for(const sz of[-1,1]){const sB=BS+sz*1.45,q=Gp(sB,2.75);box(5.0,.55,.7,STN,q[0],y0+.27,q[1],ryN);box(5.1,.06,.8,CAP,q[0],y0+.57,q[1],ryN);
         const a=Gp(sB,.25),b=Gp(sB,5.25);COLL.push({seg:[a[0],a[1],b[0],b[1]],r:.4,h:y0+.6});
         for(const o of[.8,4.8]){const p=Gp(sB,o);cyl(.13,.13,DY-.1,GRN,p[0],y0+(DY-.1)/2,p[1])}}
       // between them: a slightly raised platform at the path end, then five steps down to the door (the ground is masked over the stairwell)
       {const IW=2.2,P0=3.9;{const q=Gp(BS,(P0+5.25)/2);box(5.25-P0,.38,IW,CONC,q[0],y0+.19,q[1],ryN)}
         const g3=grp(...Gp(BS,0),ryN),mask=new T3.Mesh(new T3.PlaneGeometry(P0-.2,IW),new T3.MeshBasicMaterial({colorWrite:false,depthWrite:false,stencilWrite:true,stencilRef:1,stencilFunc:T3.AlwaysStencilFunc,stencilZPass:T3.ReplaceStencilOp}));
         mask.rotation.x=-Math.PI/2;mask.position.set((P0+.2)/2,.24,0);mask.renderOrder=-3;g3.add(mask);
         for(let k=1;k<=5;k++){const top=.38-k*.246;gbox(g3,.3,1.1+top,IW,PIT,P0-(k-.5)*.3,(top-1.1)/2,0)}gbox(g3,P0-1.5-.2,.2,IW,PIT,(P0-1.5+.2)/2,-.95,0);
         for(const sz of[-1,1])gbox(g3,P0-.2,1.1,.1,PIT,(P0+.2)/2,-.55,sz*(IW/2+.05));
         door(Gp(BS,.5),Math.atan2(n[0],n[1]),y0-.85);{const q=Gp(BS,.35);box(.3,2.7,IW,CON,q[0],y0-.85+1.35,q[1],ryN)}}
       // the North Block's door at the foot of the bridge, the same design
       for(const sz of[-1,1]){const sB=BS+sz*1.45,q=Gp(sB,12.5);box(5.0,.55,.7,STN,q[0],y0+.27,q[1],ryN);box(5.1,.06,.8,CAP,q[0],y0+.57,q[1],ryN);
         const a=Gp(sB,10.0),b=Gp(sB,15.0);COLL.push({seg:[a[0],a[1],b[0],b[1]],r:.4,h:y0+.6});for(const o of[10.5,14.5]){const p=Gp(sB,o);cyl(.13,.13,DY-.1,GRN,p[0],y0+(DY-.1)/2,p[1])}}
       {const fy=Math.atan2(-n[0],-n[1]),q=Gp(BS,15.06);box(2.5,3.0,.5,M('#e8e8e4',.6),q[0],y0+1.5,q[1],ryG);const p=Gp(BS,14.8),dm=add(new T3.Mesh(new T3.PlaneGeometry(2.1,2.7),dpsGridMat(4,5,57)));dm.position.set(p[0],y0+1.35,p[1]);dm.rotation.y=fy;
         const mb=Gp(BS,14.79);box(.08,2.7,.04,M('#5a3a26',.7),mb[0],y0+1.35,mb[1],ryG)}}
     // the gate wall at the far end: two red brick tiers, black railing, brick pillars, a brown double gate opening outward; hedges and roses outside
     for(const[o0,o1]of[[.3,5.2],[10.0,15.0]]){const c=Gp(33,(o0+o1)/2),L2=o1-o0;box(L2,.5,.6,RB,c[0],y0+.25,c[1],ryN);box(L2,.42,.42,RB,c[0],y0+.71,c[1],ryN);
       for(const y of[1.0,1.9])box(L2,.05,.05,BLK,c[0],y0+y,c[1],ryN);for(let o=o0+.08;o<o1;o+=.14){const p=Gp(33,o);box(.025,.9,.025,BLK,p[0],y0+1.45,p[1])}
       const s0=Gp(33,o0),s1=Gp(33,o1);COLL.push({seg:[s0[0],s0[1],s1[0],s1[1]],r:.35,h:y0+2});
       const R9=rng(o0*10|0),HG=[M('#3d6428',.95),M('#4f7a33',.95),M('#5f8a3c',.95),M('#c2456a',.8)];for(let i=0;i<Math.round(L2*34);i++){const p=Gp(33.6+R9()*1.3,o0+R9()*L2),b2=add(new T3.Mesh(new T3.IcosahedronGeometry(.24+R9()*.16,0),HG[R9()<.07?3:(R9()*3|0)]),false,false);b2.position.set(p[0],y0+.4+Math.pow(R9(),.8)*2.9,p[1]);b2.rotation.set(R9()*3,R9()*3,0)}}
     for(const o of[5.2,10.0]){const p=Gp(33,o);box(.36,2.16,.4,M('#7e3a30',.9),p[0],y0+1.08,p[1],ryN)}
     {const BR=M('#6b3b2a',.6,{metalness:.35});for(const[o,sg]of[[5.45,1],[9.75,-1]]){const h=Gp(33,o),g=grp(h[0],h[1],ryN);g.rotation.y=ryN+sg*1.15;const W3=2.1;
         for(const y of[.18,2.1])gbox(g,W3,.07,.05,BR,sg*W3/2,y,0);for(const x of[0,W3])gbox(g,.06,1.98,.05,BR,sg*x,1.14,0);for(let k=0;k<4;k++)gbox(g,W3,.12,.03,BR,sg*W3/2,1.56+k*.144,0);for(let x=.12;x<W3;x+=.11)gbox(g,.04,1.32,.03,BR,sg*x,.86,0)}}
     {const gp=Gp(-1.6,2.9),g=grp(gp[0],gp[1],ryG),LN=4.6,WD=5.0,HT=2.6,BL=M('#2f6fd0',.45,{metalness:.45}),BRF=M('#173a75',.65,{side:T3.DoubleSide});   // local x east-west (the arch axis), z north-south
       for(const x of[-LN/2,LN/2])for(const z of[-WD/2,0,WD/2])gbox(g,.1,HT,.1,BL,x,HT/2,z);for(const x of[-LN/2,LN/2])gbox(g,.1,.1,WD,BL,x,HT,0);for(const z of[-WD/2,WD/2])gbox(g,LN,.1,.1,BL,0,HT,z);
       const r=(WD/2+.3)/Math.cos(.5),yo=HT-r*Math.sin(.5);{const rf=new T3.Mesh(new T3.CylinderGeometry(r,r,LN+.5,20,1,true,.5,Math.PI-1),BRF);rf.rotation.z=Math.PI/2;rf.position.set(0,yo,0);g.add(rf)}
       const seg=(x,z0,y1,z1,y2,t)=>{const L=Math.hypot(z1-z0,y2-y1),m=gbox(g,t,t,L,BL,x,(y1+y2)/2,(z0+z1)/2);m.rotation.x=-Math.atan2(y2-y1,z1-z0)};
       for(const x of[-LN/2,0,LN/2]){const th=[.5,.8,1.1,1.35,Math.PI/2,Math.PI-1.35,Math.PI-1.1,Math.PI-.8,Math.PI-.5];for(let k=0;k<th.length-1;k++)seg(x,r*Math.cos(th[k]),yo+r*Math.sin(th[k])-.04,r*Math.cos(th[k+1]),yo+r*Math.sin(th[k+1])-.04,.06);
         for(const sz of[-1,1]){seg(x,sz*WD/2,HT,sz*.55,yo+r*.96,.05);for(const zz of[1.0,1.9]){const z=sz*zz;seg(x,z,HT,z+.001,yo+Math.sqrt(r*r-z*z)-.06,.05)}}}
       for(const z of[-WD/2,WD/2])for(const y of[.35,.75])gbox(g,LN,.05,.05,BL,0,y,z);
       for(const y of[.35,.75]){gbox(g,.05,.05,WD,BL,LN/2,y,0);for(const sz of[-1,1])gbox(g,.05,.05,WD/2-.7,BL,-LN/2,y,sz*(WD/4+.35))}
       for(let x=-LN/2;x<=LN/2+.01;x+=.45)for(const z of[-WD/2,WD/2])gbox(g,.03,.8,.03,BL,x,.4,z);for(let z=-WD/2;z<=WD/2+.01;z+=.45){gbox(g,.03,.8,.03,BL,LN/2,.4,z);if(Math.abs(z)>.7)gbox(g,.03,.8,.03,BL,-LN/2,.4,z)}
       
       {const bench=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0),b=new T3.Group();b.position.set((x0+x1)/2,0,(z0+z1)/2);b.rotation.y=-Math.atan2(z1-z0,x1-x0);g.add(b);
           const m=(w,h,d,x,y,z)=>{const q=new T3.Mesh(new T3.BoxGeometry(w,h,d),BL);q.position.set(x,y,z);b.add(q)};m(L,.05,.36,0,.45,0);m(L,.05,.05,0,.42,.16);for(const t of L>2?[-L/2+.15,0,L/2-.15]:[-L/2+.15,L/2-.15])m(.05,.45,.3,t,.225,0)};
         const e=.33;bench(-LN/2+.3,-WD/2+e,LN/2-.3,-WD/2+e);bench(LN/2-.3,WD/2-e,-LN/2+.3,WD/2-e);bench(LN/2-e,-WD/2+.7,LN/2-e,WD/2-.7);for(const sz of[-1,1])bench(-LN/2+e,sz*.9,-LN/2+e,sz*(WD/2-.7))}   // blue benches round the inside
       const p=loc(g,0,0);COLL.push({cx:p[0],cz:p[1],r:2.6});
       {const sp=Gp(7.5,2.9),g2=grp(sp[0],sp[1],ryG),SB=M('#2f3f66',.5,{metalness:.4}),CHN=M('#c8642a',.5,{metalness:.4});gbox(g2,3.4,.1,.1,SB,0,2.45,0);   // the swing beside the shelter: bar runs out from the building
         for(const x of[-1.7,1.7]){for(const sz of[-1,1]){const l=gbox(g2,.08,2.66,.08,YEL,x,1.22,sz*.5);l.rotation.x=-sz*.39}gbox(g2,.06,.06,1.26,YEL,x,.9,0)}
         for(const sx of[-.8,.8]){for(const cx of[-.2,.2])gbox(g2,.02,1.9,.02,CHN,sx+cx,1.5,0);gbox(g2,.5,.05,.22,BLK,sx,.55,0)}COLL.push({cx:sp[0],cz:sp[1],r:1.8})}
       const RS=rng(717),LV=[M('#2c4f1e',.95),M('#365e24',.95),M('#41702c',.95)],FLW=[M('#c8304e',.75),M('#e05a7e',.75),M('#b0283f',.75)];
       for(const[cs,co,rr,hh]of[[-4.9,1.3,.8,2.8],[-5.0,3.0,.85,3.1],[-4.9,4.6,.75,2.7],[5.4,.9,.6,2.3]]){const cc=Gp(cs,co);for(let k=0;k<(rr>.8?260:110);k++){const a2=RS()*6.28,u=Math.sqrt(RS()),yy=.45+RS()*(hh-.45),w=rr*(.5+.5*Math.sin(Math.PI*(yy-.2)/hh)),fl=RS()<.28,m=add(new T3.Mesh(new T3.IcosahedronGeometry(fl?.11:.15+RS()*.1,0),fl?FLW[RS()*3|0]:LV[RS()*3|0]),false,false);
         m.position.set(cc[0]+Math.cos(a2)*u*w,y0+yy,cc[1]+Math.sin(a2)*u*w);m.rotation.set(RS()*3,RS()*3,0)}cyl(.06,.09,1.2,M('#5a4030',.9),cc[0],y0+.6,cc[1])}}}   // small blue-roofed shed at the ground end, beside the lane
   {const G3=dpsGrey();for(const[a,b]of[[[-8.99,5.39],[4.81,10.69]],[[4.81,10.69],[8.3,1.6]],[[8.3,1.6],[21.66,6.80]],[[21.66,6.80],[14.87,24.57]],[[14.87,24.57],[38.21,33.49]],[[38.21,33.49],[36.57,37.79]],[[36.57,37.79],[51.38,43.55]],[[51.38,43.55],[55.85,43.91]]]){const[dx,dz,L]=unit(a,b),nx=dz,nz=-dx,fy=Math.atan2(nx,nz),ry=yawX(dx,dz),y0=gy(a[0],a[1]);
       {const c=[(a[0]+b[0])/2+nx*.08,(a[1]+b[1])/2+nz*.08],m=add(new T3.Mesh(new T3.PlaneGeometry(L,17.5),dpsBrickMat(L,17.5)));m.position.set(c[0],y0+.7+8.75,c[1]);m.rotation.y=fy}
       for(let f=0;f<=5;f++){const c=[(a[0]+b[0])/2+nx*.16,(a[1]+b[1])/2+nz*.16];box(L,.3,.2,G3,c[0],y0+.7+f*3.5,c[1],ry)}
       const np=Math.max(1,Math.round(L/8));for(let k=0;k<=np;k++){const p=[a[0]+dx*L*k/np+nx*.2,a[1]+dz*L*k/np+nz*.2];box(.5,17.5,.3,G3,p[0],y0+.7+8.75,p[1],ry)}
       const nw=Math.max(1,Math.round(L/3.1));for(let k=0;k<nw;k++)for(let f=0;f<5;f++){const t=(k+.5)/nw,p=[a[0]+dx*L*t+nx*.12,a[1]+dz*L*t+nz*.12],m=add(new T3.Mesh(new T3.PlaneGeometry(L/nw-.7,1.6),dpsGridMat(4,2,75)));m.position.set(p[0],y0+.7+f*3.5+1.95,p[1]);m.rotation.y=fy}}}
   // ---- the round-tower block: a big semicircular bay on the South Block's north face, flags and a dish on top, the wooden stage in front (P3, P5, satellite)
   {const C=[15.14,6.84],n=[.359,-.933],R=6.4,HT=18.2,y0=gy(C[0],C[1]),g=grp(C[0],C[1],Math.atan2(n[0],n[1]),y0);
     const geo=new T3.CylinderGeometry(R,R,HT-.7,28,1,true,-Math.PI/2,Math.PI),uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*Math.PI*R/FACADE_TILE.w,uv.getY(i)*(HT-.7)/FACADE_TILE.h);
     const w=new T3.Mesh(geo,(()=>{const m=dpsBrickMat(1,1);m.map.repeat.set(Math.PI*R/1.1,(HT-.7)/.37);m.color.set('#6f6262');return m})());{const bk=new T3.Mesh(new T3.BoxGeometry(2*R,HT,9),dpsMaroon());bk.position.set(0,HT/2,-4.5);g.add(bk);const tp=new T3.Mesh(new T3.BoxGeometry(2*R+.6,.4,9.3),dpsGreyD());tp.position.set(0,HT+.17,-4.5);g.add(tp)}w.position.y=.7+(HT-.7)/2;w.castShadow=w.receiveShadow=true;g.add(w);
     const pl=new T3.Mesh(new T3.CylinderGeometry(R+.35,R+.35,.7,28,1,false,-Math.PI/2,Math.PI),MAT.concrete);pl.position.y=.35;g.add(pl);
     const cap=new T3.Mesh(new T3.CylinderGeometry(R+.6,R+.6,.4,28,1,false,-Math.PI/2,Math.PI),dpsGrey());cap.position.y=HT+.17;cap.castShadow=true;g.add(cap);
     const par=new T3.Mesh(new T3.CylinderGeometry(R+.25,R+.25,.9,28,1,true,-Math.PI/2,Math.PI),Object.assign(dpsMaroon(),{side:T3.DoubleSide}));par.position.y=HT+.8;g.add(par);
     for(let f=1;f<=5;f++){const b=new T3.Mesh(new T3.CylinderGeometry(R+.45,R+.45,.28,28,1,false,-Math.PI/2,Math.PI),dpsGreyD());b.position.y=.7+f*3.5-.14;b.castShadow=true;g.add(b)}
     {const wm=dpsGridMat(2,4,57);for(let f=0;f<5;f++)for(const a of[-.62,0,.62]){const m=new T3.Mesh(new T3.PlaneGeometry(1.9,1.9),wm);m.position.set((R+.03)*Math.sin(a),.7+f*3.5+1.65,(R+.03)*Math.cos(a));m.rotation.y=a;g.add(m)}}
     const flagT=canvasTex(96,64,(c,w,h)=>{c.fillStyle='#f29a33';c.fillRect(0,0,w,h/3);c.fillStyle='#fff';c.fillRect(0,h/3,w,h/3);c.fillStyle='#14883a';c.fillRect(0,2*h/3,w,h/3);c.strokeStyle='#1d3a8a';c.lineWidth=2;c.beginPath();c.arc(w/2,h/2,8,0,7);c.stroke()});
     for(const x of[-2.4,0,2.4]){gbox(g,.07,3.2,.07,M('#d8d8d8',.4,{metalness:.6}),x,HT+.35+1.6,R-1.2);const fl=new T3.Mesh(new T3.PlaneGeometry(1.3,.85),new T3.MeshStandardMaterial({map:flagT,side:T3.DoubleSide,roughness:.8}));fl.position.set(x+.67,HT+.35+2.75,R-1.2);g.add(fl)}
     gbox(g,.08,1.8,.08,M('#d8d8d8',.4,{metalness:.6}),4.4,HT+1.25,R-2.4);for(const x of[-5.4,-4.2,-1.6,1.4,4.6,5.6])gbox(g,.05,4.2,.05,M('#d8d8d8',.4,{metalness:.6}),x,HT+2.4,R-3.2);const dish=new T3.Mesh(new T3.SphereGeometry(1.5,14,6,0,Math.PI*2,0,Math.PI/2.6),M('#e9e9e6',.5,{side:T3.DoubleSide}));dish.rotation.x=-1.1;dish.position.set(4.4,HT+2.3,R-2.4);g.add(dish);
     const ring=[];for(let k=0;k<=12;k++){const a=-Math.PI/2+k*Math.PI/12;ring.push(loc(g,R*Math.sin(a),R*Math.cos(a)))}COLL.push({poly:ring,h:y0+HT+2});FEAT.push({t:'poly',pts:ring,c:PINK,k:'bld',name:'Round tower'});
     // local +x points west (toward the swings), local +z out from the bay
     const DH=2.0,X0=-4.5,X1=4.5,Z0=R+.4,Z1=R+4.4,GB=M('#3e2c1e',.85);
     gbox(g,X1-X0,.18,Z1-Z0,WOOD,(X0+X1)/2,DH,(Z0+Z1)/2);addFloor([loc(g,X0,Z0),loc(g,X1,Z0),loc(g,X1,Z1),loc(g,X0,Z1)],DH+.09);
     const DP=M('#2e2620',.8);gbox(g,X1-X0+3.4,.12,Z1-Z0+1.4,MAT.concrete,(X0+X1)/2,.06,(Z0+Z1)/2);for(const x of[X0,-1.5,1.5,X1])for(const z of[Z0,Z1]){gbox(g,.18,z===Z0?4.6:4.0,.18,DP,x,(z===Z0?4.6:4.0)/2,z);const p=loc(g,x,z);COLL.push({cx:p[0],cz:p[1],r:.18})}
     {const rf=gbox(g,X1-X0+1.4,.08,Z1-Z0+1.4,GB,(X0+X1)/2,4.3,(Z0+Z1)/2);rf.rotation.x=.24}
     const rail=(x0,z0,x1,z1)=>{const L=Math.hypot(x1-x0,z1-z0);gbox(g,Math.abs(x1-x0)+.06,.06,Math.abs(z1-z0)+.06,YEL,(x0+x1)/2,DH+1.0,(z0+z1)/2);const n=Math.max(2,Math.round(L/.4));for(let k=0;k<=n;k++)gbox(g,.05,.95,.05,YEL,x0+(x1-x0)*k/n,DH+.5,z0+(z1-z0)*k/n)};
     // photo center-stage + video 20:40: yellow railing all round, NO steps at the front; steps and a slide off the west end, a slide off the east end
     const ZS=Z1-.95,LX1=X1+3.6,LZ1=Z0+1.2,SX0=LX1-1.2,SX1=LX1,NST=10,RUN=3.0;
     rail(X0,Z1,X1,Z1);rail(X0,Z0,X1,Z0);rail(X0,Z0,X0,ZS-.6);rail(X0,ZS+.6,X0,Z1);rail(X1,LZ1,X1,ZS-.6);rail(X1,ZS+.6,X1,Z1);
     // video 20:40: the steps are PERPENDICULAR to the west slide - a small landing off the deck's west-back corner, then one flight running along the building, down toward it
     gbox(g,LX1-X1,.16,LZ1-Z0,WOOD,(X1+LX1)/2,DH,(Z0+LZ1)/2);addFloor([loc(g,X1,Z0),loc(g,LX1,Z0),loc(g,LX1,LZ1),loc(g,X1,LZ1)],DH+.08);
     for(const[x,z]of[[LX1,Z0],[LX1,LZ1],[X1+1.8,LZ1]]){gbox(g,.16,DH,.16,DP,x,DH/2,z);const p=loc(g,x,z);COLL.push({cx:p[0],cz:p[1],r:.15})}
     rail(X1,LZ1,LX1,LZ1);rail(LX1,Z0,LX1,LZ1);rail(X1,Z0,SX0,Z0);
     {const NB=M('#26304a',.7,{metalness:.3});for(let k=0;k<NST;k++){const h=DH-(k+1)*DH/(NST+1),z=Z0-(k+.5)*RUN/NST;gbox(g,SX1-SX0,.07,RUN/NST+.02,DP,(SX0+SX1)/2,h,z);addFloor([loc(g,SX0,z-RUN/NST/2),loc(g,SX1,z-RUN/NST/2),loc(g,SX1,z+RUN/NST/2),loc(g,SX0,z+RUN/NST/2)],h+.04)}
      const th=-Math.atan2(DH,RUN),L=Math.hypot(DH,RUN);for(const x of[SX0,SX1]){const sd=gbox(g,.07,.3,L,NB,x,DH/2-.05,Z0-RUN/2);sd.rotation.x=th;const hr=gbox(g,.06,.06,L,YEL,x,DH/2+.95,Z0-RUN/2);hr.rotation.x=th;
        for(let k=0;k<=8;k++){const t=k/8;gbox(g,.05,.95,.05,YEL,x,DH*(1-t)+.47,Z0-t*RUN)}gbox(g,.08,1.0,.08,YEL,x,.5,Z0-RUN)}}
     for(const s of[-1,1]){const xe=s<0?X0:X1,xc=xe+s*1.75,th=-s*Math.atan2(DH,3.3);const sl=gbox(g,3.6,.08,1.0,YEL,xc,DH/2+.02,ZS);sl.rotation.z=th;
       for(const dz of[-.5,.5]){const e=gbox(g,3.6,.28,.06,YEL,xc,DH/2+.16,ZS+dz);e.rotation.z=th}const p=loc(g,xe+s*3.4,ZS);COLL.push({cx:p[0],cz:p[1],r:.5})}
     // video 20:40 (right side of the stage): yellow A-frame swing set, dark-blue top beam, 3 A-frames, 4 black seats on chains, parallel to the building
     {const SX=16.0,SZ=4.0,NAV=M('#1f3f8f',.5,{metalness:.4}),SEAT=M('#1d1d1d',.7),CH=M('#8a8a8a',.4,{metalness:.7}),HB=2.75,SPL=1.7;{const dm=gbox(g,9.4,.05,2.8,M('#a08463',1,{polygonOffset:true,polygonOffsetFactor:-8}),SX,.13,SZ+.3);dm.receiveShadow=true}
      for(const x of[-3.3,0,3.3]){for(const s of[-1,1]){const l=gbox(g,.11,Math.hypot(HB,SPL/2)+.05,.11,YEL,SX+x,HB/2,SZ+s*SPL/4);l.rotation.x=-s*Math.atan2(SPL/2,HB)}gbox(g,.08,.08,SPL*(1-.85/HB),YEL,SX+x,.85,SZ);const p=loc(g,SX+x,SZ);COLL.push({cx:p[0],cz:p[1],r:.55})}
      gbox(g,6.9,.13,.13,NAV,SX,HB,SZ);for(const x of[-2.45,-.85,.85,2.45]){const sh=x===-.85||x===2.45?.12:0;for(const dz of[-.2,.2])gbox(g,.02,HB-.55-sh,.02,CH,SX+x,HB-(HB-.55-sh)/2,SZ+dz);gbox(g,.5,.05,.24,SEAT,SX+x,.52+sh,SZ)}}
     // cemented path between the swings and the jungle gym (video), then the open pipe jungle gym directly behind the swings (20 ft gap, path between) near the building - the wall there was pushed back for it, and three short yellow posts
     {const pm=gbox(g,19.7,.04,1.2,M('#bdb8ae',.9,{polygonOffset:true,polygonOffsetFactor:-6}),18.15,.1,0.0);pm.receiveShadow=true;
      function buildJungleGym(g, cx, cz, T3, M) { const W = 2.5, D = 2.5, H = 1.8, PEAK = 2.5, R = 0.022; const red = M('#9e1f2a', 0.6), yel = M('#f2c218', 0.6), pur = M('#3a2f6e', 0.6); const grass = M('#6f9a45', 1, { polygonOffset: true, polygonOffsetFactor: -4 }); const geo = new T3.CylinderGeometry(R, R, 1, 6); const up = new T3.Vector3(0, 1, 0); function pipe(a, b, mat) { const A = new T3.Vector3(a[0], a[1], a[2]), B = new T3.Vector3(b[0], b[1], b[2]); const d = B.clone().sub(A), len = d.length(); const m = new T3.Mesh(geo, mat); m.scale.set(1, len, 1); m.position.copy(A).add(B).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(up, d.normalize()); m.castShadow = true; g.add(m); return m; } const x0 = cx - W / 2, x1 = cx + W / 2, z0 = cz - D / 2, z1 = cz + D / 2; const pl = new T3.Mesh(new T3.PlaneGeometry(3.2, 3.2), grass); pl.rotation.x = -Math.PI / 2; pl.position.set(cx, 0.06, cz); pl.receiveShadow = true; g.add(pl); const posts = [[x0, z0], [x1, z0], [x0, z1], [x1, z1], [cx, z0], [cx, z1], [x0, cz], [x1, cz]]; posts.forEach(p => pipe([p[0], 0, p[1]], [p[0], H, p[1]], (p[0] === cx && p[1] === z1) ? yel : red)); pipe([x0, H, z0], [x1, H, z0], red); pipe([x0, H, z1], [x1, H, z1], red); pipe([x0, H, z0], [x0, H, z1], red); pipe([x1, H, z0], [x1, H, z1], red); pipe([x0, PEAK, cz], [x1, PEAK, cz], red); [z0, z1].forEach(z => [x0, cx, x1].forEach(x => pipe([x, PEAK, cz], [x, H, z], red))); [x0, x1].forEach(x => { pipe([x, PEAK, cz], [x, H, z0], red); pipe([x, PEAK, cz], [x, H, z1], red); }); for (let y = 0.3; y <= H + 0.001; y += 0.3) { pipe([x0, y, z1], [x1, y, z1], yel); pipe([x0, y, z0], [x1, y, z0], pur); pipe([x0, y, z0], [x0, y, z1], pur); pipe([x1, y, z0], [x1, y, z1], pur); } return posts.map(p => [p[0], p[1]]); }
      {const JG=new T3.Group(),JS=1.35,JX=14.4,JZ=-4.64;JG.position.set(JX,0,JZ);JG.scale.setScalar(JS);g.add(JG);   // user: every dimension +35%, still directly behind the swings, 20 ft gap
       for(const[x,z]of buildJungleGym(JG,0,0,T3,M)){const p=loc(g,JX+x*JS,JZ+z*JS);COLL.push({cx:p[0],cz:p[1],r:.08})}}
      for(let k=0;k<3;k++){gbox(g,.08,1.25,.08,YEL,9.6+k*.45,.62,-5.6);const p=loc(g,9.6+k*.45,-5.6);COLL.push({cx:p[0],cz:p[1],r:.1})}}
     // (separate ring swing + monkey bar removed - the video's set is one combined unit in the corner by the octagonal tower, built there)
     // (grey slide ramp moved to the octagonal tower's wall, video 20:44)
     // (the wooden balcony in the video belongs to the Main Block's back face - it is built there)
     {const zb=(Z0+Z1)/2,gm=M('#6c7073',.6,{metalness:.4}),bx0=-2.4;for(const x of[-2.6,2.6])gbox(g,.14,3.6,.14,gm,bx0+x,4.4+1.6,zb);gbox(g,5.8,2.8,.1,M('#8e9396',.7,{metalness:.2}),bx0,6.1,zb);
       for(const s2 of[-1,1]){const br=gbox(g,.08,3.4,.08,gm,bx0+s2*1.4,6.1,zb-.12);br.rotation.z=s2*.75}
       const sf=new T3.Mesh(new T3.PlaneGeometry(5.6,2.6),signM);sf.position.set(bx0,6.1,zb+.07);g.add(sf)}}
   // ---- the sports hall north of the ground (the P6 version; SAT, P4, V): one tall storey, pale brick infill in a grey concrete frame (columns and tie beams),
   //   no windows, two short doors on the south side; a gable roof with the solar field on the south slope running from the east gable; dark gables with
   //   blue steel trusses; a deep lean-to porch at the west end sloping down away from the hall
   {const C=[123,-115.4],a=.015,L=54.8,D=21,EH=9,RISE=2.4,y0=gy(C[0],C[1]),g=grp(C[0],C[1],-a,y0),G=dpsGrey();
     gbox(g,L,EH,D,dpsMaroon(),0,EH/2,0);gbox(g,L+.3,.5,D+.3,G,0,.25,0);
     const pl=(w,h,x,y,z,ry,mat)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=ry;g.add(m);return m};
     const pb=(w,h)=>{const m=dpsBrickMat(w,h);m.color.set('#c9b1aa');return m};
     for(const s of[-1,1]){pl(L,EH-.5,0,(EH+.5)/2,s*(D/2+.01),s>0?0:Math.PI,pb(L,EH-.5));pl(D,EH-.5,s*(L/2+.01),(EH+.5)/2,0,s*Math.PI/2,pb(D,EH-.5))}
     const nb=Math.round(L/5.1);for(let k=0;k<=nb;k++){const x=-L/2+k*L/nb;for(const s of[-1,1])gbox(g,.5,EH,.3,G,x,EH/2,s*(D/2+.12))}
     for(const y of[EH/3,2*EH/3]){for(const s of[-1,1]){gbox(g,L+.3,.3,.3,G,0,y,s*(D/2+.12));gbox(g,.3,.3,D+.3,G,s*(L/2+.12),y,0)}}
     for(const s of[-1,1])gbox(g,.3,EH,.3,G,s*L/2,EH/2,s*(D/2+.12));gbox(g,L+.4,.35,D+.4,G,0,EH-.17,0);
     for(const x of[-L/2+1.5*L/nb,L/2-.5*L/nb])pl(3.6,3.0,x,1.5+.5,D/2+.04,0,M('#2a2522',.9));
     const rm=roofMat(PINK),OV=.7,rw=D+2*OV,sl=Math.hypot(rw/2,RISE),ang=Math.atan2(RISE,rw/2),Hr=EH-RISE*OV/(rw/2);
     for(const s of[-1,1]){const r=new T3.Mesh(new T3.BoxGeometry(L+2*OV,.07,sl),rm);r.position.set(0,Hr+RISE/2,s*rw/4);r.rotation.x=s*ang;r.castShadow=true;g.add(r)}
     {const sp=new T3.Mesh(new T3.PlaneGeometry(L*.84,sl*.85),MAT_SOLAR);const d=sl*.47;sp.position.set(L*.08,Hr+RISE-Math.sin(ang)*d+.06,Math.cos(ang)*d);sp.rotation.x=-Math.PI/2+ang;g.add(sp)}   // south slope, from the east gable
     const rg=Hr+RISE-EH,blue=M('#2f5fa8',.5,{metalness:.4});
     for(const x of[-L/2-.03,L/2+.03]){const sh=new T3.Shape();sh.moveTo(-D/2,0);sh.lineTo(D/2,0);sh.lineTo(0,rg);sh.closePath();const m=new T3.Mesh(new T3.ShapeGeometry(sh),M('#2a2c30',.9,{side:T3.DoubleSide}));m.position.set(x,EH,0);m.rotation.y=Math.PI/2;g.add(m);
       const ox=x+(x<0?-.06:.06);for(let k=-3;k<=3;k++){const z=k*D/8,h=rg*(1-Math.abs(z)/(D/2));if(h>.2)gbox(g,.08,h,.08,blue,ox,EH+h/2,z)}
       for(const s2 of[-1,1]){const c=gbox(g,.1,.1,Math.hypot(D/2,rg),blue,ox,EH+rg/2,s2*D/4);c.rotation.x=s2*Math.atan2(rg,D/2)}
       for(let k=-3;k<3;k++){const z0=k*D/8,z1=(k+1)*D/8,h0=rg*(1-Math.abs(z0)/(D/2)),h1=rg*(1-Math.abs(z1)/(D/2)),dg=gbox(g,.06,.06,Math.hypot(D/8,Math.max(h0,h1)),blue,ox,EH+Math.max(h0,h1)/2,(z0+z1)/2);dg.rotation.x=(k<0?-1:1)*Math.atan2(Math.max(h0,h1),D/8)}}
     {const PD=7.5,ph=5.4,po=4.1,PZ=D-5,pz=(PZ-D)/2,pm=M('#9a9ea1',.5,{metalness:.4});for(let z=-D/2+.4;z<=-D/2+PZ-.39;z+=(PZ-.8)/5){   /* porch 7.5 m wide, stopping 5 m short of the hall's south wall (satellite back road.png) */gbox(g,.14,po,.14,pm,-L/2-PD+.3,po/2,z);const p=loc(g,-L/2-PD+.3,z);COLL.push({cx:p[0],cz:p[1],r:.14})}
       const pr=gbox(g,Math.hypot(PD+.6,ph-po)+.2,.08,PZ+.6,roofMat('#6e2f45'),-L/2-PD/2,(ph+po)/2+.05,pz);pr.rotation.z=Math.atan2(ph-po,PD);gbox(g,PD,.15,PZ,M('#9b988f',.9),-L/2-PD/2,.08,pz);
       pl(4.2,3.8,-L/2-.04,1.9+.5,0,-Math.PI/2,M('#2a2522',.9));const dkw=M('#2e2b2a',.9);gbox(g,PD,po,.25,dkw,-L/2-PD/2,po/2,-D/2+.3);gbox(g,.25,po,PZ-.6,dkw,-L/2-PD+.3,po/2,pz)}
     const P=[loc(g,-L/2-7.5,-D/2),loc(g,L/2,-D/2),loc(g,L/2,D/2),loc(g,-L/2,D/2),loc(g,-L/2,D/2-5),loc(g,-L/2-7.5,D/2-5)];COLL.push({poly:[loc(g,-L/2,-D/2),loc(g,L/2,-D/2),loc(g,L/2,D/2),loc(g,-L/2,D/2)],h:y0+EH+RISE+2});FEAT.push({t:'poly',pts:P,c:PINK,k:'bld',name:'Sports hall'})}
   // open rocky hillside north of the hall wall (P6, SAT): brown ground, boulders, a footpath between two low walls with railings, a dirt track to the NE
   {polyFlat([[80,-127.75],[172.4,-126.4],[215,-127.5],[215,-205],[80,-205]],new T3.MeshStandardMaterial({color:'#8c775c',roughness:1,polygonOffset:true,polygonOffsetFactor:-2}),.07,1,'ground','#8c775c');
     const R6=rng(1201),N=300,bm=new T3.InstancedMesh(new T3.DodecahedronGeometry(1,0),M('#8f877b',.95),N),d=new T3.Object3D();
     for(let i=0;i<N;i++){const x=82+R6()*132,z=-140-R6()*63,k=.25+R6()*R6()*1.4;d.position.set(x,gy(x,z)+k*.4,z);d.rotation.set(R6()*3,R6()*3,R6()*3);d.scale.set(k,k*.7,k);d.updateMatrix();bm.setMatrixAt(i,d.matrix)}add(bm);
     const wl=M('#9a9c9a',.9),rl2=M('#3a3d40',.5,{metalness:.5}),PTH=[[92,-143],[135,-151],[172,-161],[208,-180]];
     for(let i=0;i<PTH.length-1;i++){const a=PTH[i],b=PTH[i+1],[dx,dz,L]=unit(a,b),ry=yawX(dx,dz);for(const o of[-7,6]){const c=[(a[0]+b[0])/2-dz*o,(a[1]+b[1])/2+dx*o];box(L,.6,.25,o<0?M('#8a4a3c',.9):wl,c[0],gy(c[0],c[1])+.3,c[1],ry);box(L,.05,.05,rl2,c[0],gy(c[0],c[1])+1.55,c[1],ry);for(let s3=0;s3<=L;s3+=2){const p=[a[0]+dx*s3-dz*o,a[1]+dz*s3+dx*o];box(.04,1.0,.04,rl2,p[0],gy(p[0],p[1])+1.05,p[1])}}
}
     {const a=[82,-127.1],b=[28.98,-139.67],[dx,dz,L]=unit(a,b),c=[(a[0]+b[0])/2,(a[1]+b[1])/2];box(L,2.6,.3,M('#a3a5a3',.9),c[0],gy(c[0],c[1])+1.3,c[1],yawX(dx,dz));COLL.push({seg:[...a,...b],r:.3,h:2.8})}
     for(const[a,b]of[[[168,-141],[190,-160]],[[190,-160],[214,-196]]]){const[dx,dz,L]=unit(a,b);flat((a[0]+b[0])/2,(a[1]+b[1])/2,L+2,3.4,M('#a8916c',1,{polygonOffset:true,polygonOffsetFactor:-4}),yawX(dx,dz),.1)}}
   {const F=[[33.11,-118.36],[37.4,-118.01],[41.38,-117.58],[45.35,-117.16],[49.33,-116.73],[53.31,-116.3],[57.5,-115.55],[61.43,-114.8],[65.36,-114.05],[69.29,-113.3],[73.22,-112.55],[77.15,-111.8],[81.08,-111.05],[85.1,-110.16],[87.05,-109.71]];   // the grass lawn between the back road and the north wall, behind a low wall with a railing (satellite back road.png)
     polyFlat(F.slice(1).concat([[87.8,-110.3],[87.8,-126.9],[82,-127.1],[37.5,-137.65]]),new T3.MeshStandardMaterial({color:'#9aa86a',map:TEX.grass,roughness:1,polygonOffset:true,polygonOffsetFactor:-2}),.12,6,'park','#7f9a55');
     const lw=M('#a3a5a3',.9),lr=M('#5d6266',.5,{metalness:.5});for(let i=1;i<F.length;i++){const a2=F[i-1],b2=F[i],[dx,dz,L]=unit(a2,b2),c=[(a2[0]+b2[0])/2,(a2[1]+b2[1])/2],ry=yawX(dx,dz);box(L+.05,1.0,.25,lw,c[0],gy(c[0],c[1])+.5,c[1],ry);box(L+.05,.05,.05,lr,c[0],gy(c[0],c[1])+1.75,c[1],ry);
       for(let q=0;q<L;q+=2){const x=a2[0]+dx*q,z=a2[1]+dz*q;box(.05,.8,.05,lr,x,gy(x,z)+1.38,z)}COLL.push({seg:[...a2,...b2],r:.2,h:1.8})}}
   {const a=[82,-127.1],b=[172,-125.77],[dx,dz,L]=unit(a,b),c=[(a[0]+b[0])/2,(a[1]+b[1])/2],ry=yawX(dx,dz),rl=M('#8e959a',.5,{metalness:.5});
     box(L,2.6,.3,M('#9a9c9a',.9),c[0],gy(c[0],c[1])+1.3,c[1],ry);box(L+.1,.12,.4,M('#86888a',.9),c[0],gy(c[0],c[1])+2.66,c[1],ry);
     COLL.push({seg:[...a,...b],r:.3,h:2.8})}
   {const C=[169,-71.4],W2=18,D2=26.5,ca=Math.cos(Math.PI/2-.21),sa=Math.sin(Math.PI/2-.21),P=(u,v)=>[C[0]+u*ca+v*sa,C[1]-u*sa+v*ca],ckT=canvasTex(64,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.strokeStyle='rgba(128,136,142,.95)';c.lineWidth=2.4;for(let i=-w;i<2*w;i+=10){c.beginPath();c.moveTo(i,0);c.lineTo(i+w,h);c.stroke();c.beginPath();c.moveTo(i+w,0);c.lineTo(i,h);c.stroke()}}),pm=M('#f2f3f1',.4,{metalness:.3});
     const side=(a,b,gap)=>{const[dx,dz,L]=unit(a,b);const segs=gap?[[0,L/2-2],[L/2+2,L]]:[[0,L]];for(const[s0,s1]of segs){const l=s1-s0,c=[a[0]+dx*(s0+l/2),a[1]+dz*(s0+l/2)],t=ckT.clone();t.needsUpdate=true;t.repeat.set(l/1.5,2);
       const m=add(new T3.Mesh(new T3.PlaneGeometry(l,3),new T3.MeshStandardMaterial({map:t,transparent:true,alphaTest:.2,side:T3.DoubleSide,roughness:.5,metalness:.4})),false,false);m.position.set(c[0],gy(c[0],c[1])+1.5,c[1]);m.rotation.y=yawX(dx,dz);for(const y of[.06,1.5,3.0])box(l,.06,.06,pm,c[0],gy(c[0],c[1])+y,c[1],yawX(dx,dz));
       for(let s=s0;s<=s1+.01;s+=3){const p=[a[0]+dx*s,a[1]+dz*s];box(.09,3.15,.09,pm,p[0],gy(p[0],p[1])+1.57,p[1])}COLL.push({seg:[a[0]+dx*s0,a[1]+dz*s0,a[0]+dx*s1,a[1]+dz*s1],r:.1,h:3})}};
     side(P(W2,D2),P(-W2,D2),1)}   // the courts are fenced only on the bus-park side (east), with an opening (user, vlog 4:24, 5:31)
   {const gw=M('#a3a5a3',.9);for(const[a,b]of[[[172,-118.6],[200.6,-87.6]],[[200.6,-87.6],[228,-37.9]],[[228,-37.9],[239.6,-7.4]]]){const[dx,dz,L]=unit(a,b),c=[(a[0]+b[0])/2-dz*.7,(a[1]+b[1])/2+dx*.7];box(L,3.0,.3,gw,c[0],gy(c[0],c[1])+1.5,c[1],yawX(dx,dz))}}
   // ---- open white steel lattice canopy, near-flat translucent roof with a visible member grid, as deep as the hall, just east of it (P6, SAT)
   {const C=[160,-114.85],a=.015,L=19,D=21,H=4.4,y0=gy(C[0],C[1]),g=grp(C[0],C[1],-a,y0),fm=M('#eef0ef',.4,{metalness:.4});
     for(let x=-L/2;x<=L/2+.01;x+=L/5)for(let z=-D/2;z<=D/2+.01;z+=D/7){if(Math.abs(x)<L/2-.1&&Math.abs(z)<D/2-.1)continue;gbox(g,.14,H,.14,fm,x,H/2,z);const p=loc(g,x,z);COLL.push({cx:p[0],cz:p[1],r:.15})}
     for(const z of[-D/2,D/2])gbox(g,L,.14,.14,fm,0,H,z);for(const x of[-L/2,L/2])gbox(g,.14,.14,D,fm,x,H,0);
     const tr=M('#f2f4f4',.3,{transparent:true,opacity:.5,side:T3.DoubleSide,metalness:.1});for(const s2 of[-1,1]){const r=new T3.Mesh(new T3.BoxGeometry(L+.4,.04,D/2+.3),tr);r.position.set(0,H+.3,s2*D/4);r.rotation.x=s2*.045;g.add(r)}
     for(const[w,x,z,ry]of[[D,-L/2,0,Math.PI/2],[D,L/2,0,Math.PI/2],[L,0,D/2,0],[L,0,-D/2,0]]){const n=Math.round(w/3.6);for(let k=0;k<n;k++){const cx=-w/2+(k+.5)*w/n,len=Math.hypot(w/n,H-.3),a=Math.atan2(H-.3,w/n);for(const s3 of[-1,1]){const b=new T3.Mesh(new T3.BoxGeometry(len,.05,.05),fm);b.rotation.z=s3*a;const p=new T3.Group();p.position.set(x,0,z);p.rotation.y=ry;b.position.set(cx,(H-.3)/2+.15,0);p.add(b);g.add(p)}}}
     for(let x=-L/2;x<=L/2+.01;x+=1.8)gbox(g,.07,.1,D,fm,x,H+.3,0);for(let z=-D/2;z<=D/2+.01;z+=1.8)gbox(g,L,.1,.07,fm,0,H+.3,z);
     for(const[w,x,z,ry]of[[D,-L/2,0,Math.PI/2],[D,L/2,0,Math.PI/2],[L,0,D/2,0],[L,0,-D/2,0]]){const b=gbox(g,w,.06,.06,fm,x,1.1,z);b.rotation.y=ry}}
   // ---- Court-side Block (south-east corner): the colonnade in front of the recessed ground floor (vlog 3:07-3:09). The polyBuilding's west wall stands on the
   //   building face; in front of it the upper floor carries on out to the column line over the colonnade: pale back wall with grey shutters, ceiling, lettered green band
   {const A=[115.6,-27.8],B=[112.6,7],[dx,dz,L]=unit(A,B),OFF=5.4,   /* veranda doubled to 5.4 m (user) */y0=gy((A[0]+B[0])/2,(A[1]+B[1])/2);
     const g=grp(A[0],A[1],yawX(dx,dz),y0),cw=M('#f3f1ea',.6,{emissive:COL('#2e2d2a')});   // local x along the face (A->B), local +z points west, out to the field
     const bandT=canvasTex(1024,64,(c,w,h)=>{c.fillStyle='#1f8a6a';c.fillRect(0,0,w,h);c.fillStyle='#fff';c.font='bold 34px sans-serif';c.fillText('DELHI PUBLIC SCHOOL SRINAGAR',40,45)});
     const nc=9;
     // the open veranda (user photo se-swimgin.png): white square pillars on the outer line; a plain white back wall with a white pilaster opposite each pillar
     //   that flares into a steel-blue corbel under a steel-blue cross beam; steel-blue outer beam and ceiling; grey crazy-paving floor; along the foot of the
     //   back wall a knee-high grey-green rubble-stone plinth capped with a maroon ledge
     const BLU=M('#86b6d8',.75),WHT=M('#f1f0eb',.7,{emissive:COL('#2e2d2a')}),FL=.7,CB=3.72,CT=4.17,PS=2.7,tx=(t,rx,ry)=>{const q=t.clone();q.needsUpdate=true;q.repeat.set(rx,ry);return q};
     const flagT=canvasTex(512,512,(c,w,h)=>{c.fillStyle='#55534f';c.fillRect(0,0,w,h);const R=rng(311),N=7,s=w/N,J=[];for(let i=0;i<=N;i++){J[i]=[];for(let j=0;j<=N;j++)J[i][j]=[i*s+(i%N?(R()-.5)*s*.7:0),j*s+(j%N?(R()-.5)*s*.7:0)]}
       for(let i=0;i<N;i++)for(let j=0;j<N;j++){const P=[J[i][j],J[i+1][j],J[i+1][j+1],J[i][j+1]],cx=P.reduce((a,p)=>a+p[0]/4,0),cy=P.reduce((a,p)=>a+p[1]/4,0),v=140+R()*50|0;c.fillStyle=`rgb(${v},${v-2},${v-7})`;c.beginPath();P.forEach((p,k)=>{const x=p[0]+(cx-p[0])*.06,y=p[1]+(cy-p[1])*.06;k?c.lineTo(x,y):c.moveTo(x,y)});c.fill()}});
     const stoneT=canvasTex(512,128,(c,w,h)=>{c.fillStyle='#3f4640';c.fillRect(0,0,w,h);const R=rng(312);for(let k=0;k<300;k++){const x=R()*w,y=R()*h,v=R();c.fillStyle=`rgb(${96+v*55|0},${112+v*50|0},${102+v*42|0})`;c.beginPath();c.ellipse(x,y,9+R()*15,6+R()*9,R()*3,0,7);c.fill()}});
     gbox(g,L+.2,.7,OFF+.3,MAT.concrete,L/2,.35,OFF/2+.15);addFloor([loc(g,-.1,0),loc(g,L+.1,0),loc(g,L+.1,OFF),loc(g,-.1,OFF)],.7);
     {const f=new T3.Mesh(new T3.PlaneGeometry(L+.2,OFF+.3),new T3.MeshStandardMaterial({map:tx(flagT,(L+.2)/4.2,(OFF+.3)/4.2),color:'#857f76',roughness:.92}));f.rotation.x=-Math.PI/2;f.position.set(L/2,FL+.006,(OFF+.3)/2);f.receiveShadow=true;g.add(f)}
     {const w=new T3.Mesh(new T3.PlaneGeometry(L,CT-FL),WHT);w.position.set(L/2,(FL+CT)/2,.02);g.add(w)}   // the plain white back wall
     gbox(g,L,.42,.32,new T3.MeshStandardMaterial({map:tx(stoneT,L/2.4,1),roughness:.95}),L/2,FL+.21,.18);   // rubble-stone plinth
     gbox(g,L,.09,.42,M('#561a10',.7),L/2,FL+.465,.23);   // its maroon ledge
     gbox(g,L,.06,OFF,BLU,L/2,CT,OFF/2);   // steel-blue ceiling
     {const sh=new T3.Shape();sh.moveTo(0,PS);sh.lineTo(.22,PS);sh.lineTo(.78,CB);sh.lineTo(0,CB);sh.closePath();const cg=new T3.ExtrudeGeometry(sh,{depth:.42,bevelEnabled:false});cg.rotateY(-Math.PI/2);
       for(let k=0;k<=nc;k++){const x=.3+k*(L-.6)/nc;gbox(g,.42,PS-FL-.51,.22,WHT,x,(FL+.51+PS)/2,.13);   // pilaster on the ledge
         const c=new T3.Mesh(cg,BLU);c.position.set(x+.21,0,.02);c.castShadow=true;g.add(c);   // the flared corbel
         gbox(g,.42,CT-CB,OFF-.2,BLU,x,(CB+CT)/2,(OFF-.2)/2)}}   // cross beam to the pillar
     gbox(g,L+.2,CT-CB,.42,BLU,L/2,(CB+CT)/2,OFF-.2);{const o=new T3.Mesh(new T3.PlaneGeometry(L+.2,CT-CB),WHT);o.position.set(L/2,(CB+CT)/2,OFF+.015);g.add(o)}   // outer beam, white outside
     gbox(g,L,3.5,OFF,dpsMaroon(),L/2,4.2+1.75,OFF/2);{const fp=new T3.Mesh(new T3.PlaneGeometry(L,3.5),dpsBrickMat(L,3.5));fp.position.set(L/2,4.2+1.75,OFF+.01);g.add(fp)}
     for(let k=0;k<8;k++){const x=.3+(k+.5)*(L-.6)/8,w=new T3.Mesh(new T3.PlaneGeometry((L-.6)/8-.8,1.8),dpsGridMat(5,2,63));w.position.set(x,4.2+1.55,OFF+.03);g.add(w)}
     
     for(let k=0;k<=nc;k++){const x=.3+k*(L-.6)/nc;gbox(g,.4,CB-FL,.4,WHT,x,(FL+CB)/2,OFF-.2);const p=loc(g,x,OFF-.2);COLL.push({cx:p[0],cz:p[1],r:.28})}   // white square pillars
     {const pT=canvasTex(512,96,(c,w,h)=>{c.fillStyle='#1d9a52';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=4;c.strokeRect(4,4,w-8,h-8);c.fillStyle='#fff';c.font='bold 40px sans-serif';c.fillText('DELHI PUBLIC SCHOOL',28,62)}),pm=new T3.MeshStandardMaterial({map:pT,roughness:.6,emissive:COL('#0a2a14')});
       for(let k=0;k<4;k++){const w=(L-.8)/4,p=new T3.Mesh(new T3.PlaneGeometry(w-.08,.85),pm);p.position.set(.4+(k+.5)*w,4.2,OFF+.17);g.add(p)}}}
   {const a=[115.6,-27.8],b=[135.3,-26.1],[dx,dz,L]=unit(a,b),c=[(a[0]+b[0])/2+dz*.06,(a[1]+b[1])/2-dx*.06],m=add(new T3.Mesh(new T3.PlaneGeometry(L,7),dpsBrickMat(L,7)));m.position.set(c[0],gy(c[0],c[1])+.7+3.5,c[1]);m.rotation.y=Math.atan2(dz,-dx);m.material.side=T3.DoubleSide;
     for(let f=0;f<2;f++)for(const t of[.3,.7]){const w=add(new T3.Mesh(new T3.PlaneGeometry(1.6,1.5),dpsGridMat(3,2,73)));const q=[a[0]+dx*L*t+dz*.1,a[1]+dz*L*t-dx*.1];w.position.set(q[0],gy(q[0],q[1])+.7+f*3.5+1.9,q[1]);w.rotation.y=Math.atan2(dz,-dx)}}
   // the spectators' shed at the Court-side Block's north end, facing west onto the ground (video pI-wULkiE6E 16:05-16:24, user): a long low lean-to of green
   //   corrugated sheet on slim maroon posts with dark purlins and rafters under it; a raised platform with three long stone-faced steps along its front onto a
   //   concrete apron; rows of grey steel benches on the platform looking out at the ground; its south end against the block's brick north wall
   {const P1=[115.6,-27.8],e=[.9963,.0857],U0=-.55,DEP=11.05,LEN=18.6,   /* depth 6.5 -> 11.05 m (+70%, user), grown toward the ground: the back edge (u 10.5) stays by the walkway */
     Z0=-.35,PH=.9,NS=3,TR=.45,H0=3.0,H1=3.6,
      cx=P1[0]+e[0]*(U0+DEP/2)+e[1]*(Z0-LEN/2)*-1,cz=P1[1]+e[1]*(U0+DEP/2)+e[0]*(Z0-LEN/2),y0=gy(cx,cz)+.2,g=grp(P1[0],P1[1],yawX(e[0],e[1]),y0);   /* +.2: the ground's grass sheet lies 20 cm above the terrain here */
    const stoneT=canvasTex(512,128,(c,w,h)=>{c.fillStyle='#3f4640';c.fillRect(0,0,w,h);const R=rng(412);for(let k=0;k<300;k++){const x=R()*w,y=R()*h,v=R();c.fillStyle=`rgb(${96+v*55|0},${108+v*50|0},${102+v*42|0})`;c.beginPath();c.ellipse(x,y,9+R()*15,6+R()*9,R()*3,0,7);c.fill()}});
    const stone=(rx,ry)=>{const t=stoneT.clone();t.needsUpdate=true;t.repeat.set(rx,ry);return new T3.MeshStandardMaterial({map:t,roughness:.95})};
    const POST=M('#6a2020',.7),CONC=M('#a39f97',.95),DK=M('#2a2522',.85),STL=M('#8d9396',.45,{metalness:.5}),ZC=Z0-LEN/2;
    const fl=(x0,x1,z0,z1,h)=>{const q=[loc(g,x0,z0),loc(g,x1,z0),loc(g,x1,z1),loc(g,x0,z1)],c=q.reduce((a,p)=>[a[0]+p[0]/4,a[1]+p[1]/4],[0,0]);addFloor(q,y0+h-gy(c[0],c[1]))};
    // platform and the two steps below it (three risers in all), stone faces, concrete treads; the apron in front
    gbox(g,DEP,PH,LEN,stone(LEN/2.4,1),U0+DEP/2,PH/2,ZC);gbox(g,DEP+.04,.05,LEN+.04,CONC,U0+DEP/2,PH+.02,ZC);fl(U0,U0+DEP,Z0-LEN,Z0,PH);
    for(let k=0;k<NS-1;k++){const h=(k+1)*PH/NS,x0=U0-(NS-1-k)*TR;gbox(g,U0-x0,h,LEN,stone(LEN/2.4,1),(x0+U0)/2,h/2,ZC);gbox(g,U0-x0+.02,.05,LEN+.02,CONC,(x0+U0)/2,h+.02,ZC);fl(x0,U0,Z0-LEN,Z0,h)}
    {const xa=U0-(NS-1)*TR;gbox(g,2.8,.5,LEN+3.5,CONC,xa-1.4,-.12,ZC-1.2)}   /* the concrete apron, its top 13 cm proud of the grass */
    // posts: a front row on the platform edge and a back row, six each
    const yr=x=>PH+H0+(x-U0)/DEP*(H1-H0),PZ=[];for(let k=0;k<6;k++)PZ.push(Z0-.3-k*(LEN-.6)/5);
    for(const x of[U0+.2,U0+DEP/2,U0+DEP-.2])for(const z of PZ){gbox(g,.16,yr(x)-PH,.16,POST,x,(PH+yr(x))/2,z);const p=loc(g,x,z);COLL.push({cx:p[0],cz:p[1],r:.14})}
    // rafters across over each post pair, purlins along, then the green corrugated roof rising to the back, a dark fascia on the front edge
    const ang=Math.atan2(H1-H0,DEP);
    for(const z of PZ){const b=gbox(g,Math.hypot(DEP+.6,H1-H0),.16,.1,DK,U0+DEP/2,(yr(U0)+yr(U0+DEP))/2-.02,z);b.rotation.z=ang}
    for(let k=0;k<=5;k++){const x=U0-.2+k*(DEP+.4)/5;gbox(g,.08,.1,LEN+.6,DK,x,yr(x)+.1,ZC)}
    {const rl=Math.hypot(DEP+1.0,H1-H0),geo=boxUV(new T3.BoxGeometry(rl,.06,LEN+1.0),rl,.06,LEN+1.0,3.2,3.2),r=new T3.Mesh(geo,roofMat('#3f7d5c'));r.position.set(U0+DEP/2,(yr(U0)+yr(U0+DEP))/2+.2,ZC);r.rotation.z=ang;r.castShadow=r.receiveShadow=true;g.add(r)}
    {const f=gbox(g,.05,.2,LEN+1.0,M('#24432f',.7),U0-.5,yr(U0)+.12-(.5*Math.tan(ang)),ZC)}
    // grey steel benches in two rows, facing the ground: seat, backrest of upright bars between two rails, two leg frames
    for(const bx of[U0+1.4,U0+3.4,U0+6.4,U0+8.4]){const n=8,bl=(LEN-1.2)/n-.25;for(let k=0;k<n;k++){const z=Z0-.6-(k+.5)*(LEN-1.2)/n;
      gbox(g,.42,.05,bl,STL,bx,PH+.45,z);for(const zz of[z-bl/2+.1,z+bl/2-.1]){gbox(g,.42,.04,.04,STL,bx,PH+.2,zz);gbox(g,.04,.45,.04,STL,bx-.18,PH+.225,zz);gbox(g,.04,.95,.04,STL,bx+.2,PH+.475,zz)}
      for(const y of[PH+.62,PH+.95])gbox(g,.04,.04,bl,STL,bx+.2,y,z);for(let b=1;b<8;b++)gbox(g,.025,.33,.025,STL,bx+.2,PH+.785,z-bl/2+b*bl/8)}}}
   dpsIndoorStadium();   // the indoor stadium on the south side of the ground (w3-stadium.js)
   dpsPergolaWalk();     // the vine-covered pergola walk from the junior play area to the stadium (w3-pergola.js)
   dpsJuniorPool();      // the raised junior swimming pool beside the stadium (w3-pool.js)
   dpsLrcCorner();       // past the dispensary end: the covered walk, the fenced lawn and the two Learning Resource Centre blocks (w3-lrc.js)
   {
     // the lattice telecom mast on the 4-storey South-east Block's north-south leg
     const tp=[124.2,40],ty=gy(124.2,40)+18.6,tm=M('#9aa0a5',.5,{metalness:.6}),TH=24;
     for(const[sx,sz]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const lg=new T3.Mesh(new T3.CylinderGeometry(.06,.09,TH,5),tm);lg.position.set(tp[0]+sx*.95,ty+TH/2,tp[1]+sz*.95);lg.rotation.set(sz*.055,0,-sx*.055);add(lg)}
     box(2.6,.12,2.6,tm,tp[0],ty+TH-3,tp[1]);for(const a of[0,1.57,3.14,4.71])box(.4,1.8,.14,M('#f0f0ee',.5),tp[0]+Math.sin(a)*1.1,ty+TH-2,tp[1]+Math.cos(a)*1.1,a);
     for(let k=0;k<12;k++){const y=ty+1+k*2,s3=1.75-k*.11;for(const[w,d,ox,oz]of[[2*s3,.04,0,-s3],[2*s3,.04,0,s3],[.04,2*s3,-s3,0],[.04,2*s3,s3,0]])box(w,.04,d,tm,tp[0]+ox,y,tp[1]+oz)}
     for(const a of[0,2.1,4.2])box(.35,1.4,.12,M('#f0f0ee',.5),tp[0]+Math.sin(a)*.5,ty+TH-1,tp[1]+Math.cos(a)*.5,a)}
  }
  forest(T.concat(GT).filter(t=>!pip(t.x,t.z,DPS_POND)&&!pip(t.x,t.z,LOBE)).concat(BT));
  scatter([{x:-12,z:44,w:14,d:12},{x:56,z:100,w:40,d:14},{x:120,z:80,w:40,d:30},{x:-60,z:45,w:40,d:16}],LOW?2500:7000,TEX.grassBlade,.3,s=>({spring:'#d2f59a',summer:'#a6d97a',autumn:'#e2dc8c',winter:null})[s]);
  scatter([{x:-84,z:-75,w:60,d:100}],LOW?3000:9000,TEX.grassBlade,.9,s=>({spring:'#9fcf6a',summer:'#7fb052',autumn:'#c8b26a',winter:'#d9d4c4'})[s]);
  lamps([[-30,40],[-4,40],[-20,28],[10,30],[180,-60],[200,-30]]);
  // neighbourhood: houses along the real streets
  const bbs=COLL.filter(b=>b.poly&&b.h>5).map(b=>{const xs=b.poly.map(q=>q[0]),zs=b.poly.map(q=>q[1]);return[Math.min(...xs)-7,Math.max(...xs)+7,Math.min(...zs)-7,Math.max(...zs)+7]});bbs.push([78,215,-200,-127]);
  const schoolOut=offsetRing(school,8);
  housesAlong(DPS_OSM.roads,(x,z)=>pip(x,z,schoolOut)||pip(x,z,VET)||pip(x,z,DPS_POND)||riverDistDPS(x,z)<44||MAP.height(x,z)>14||bbs.some(b=>x>b[0]&&x<b[1]&&z>b[2]&&z<b[3])||(x>184&&x<245&&z>-105&&z<-10),17);
  // places and memories
  poi(-153,93,'Main entrance','Two gates at Athwajan Crossing: the red gate and the maroon gate, either side of the green Delhi Public School Srinagar board above the kite mural. Rebuilt from Street View (Nov 2025) and visitor photos.',{r:12});
  poi(-168,117,'Athwajan Crossing park','The fenced park with the stone arch across the junction.',{r:18});
  poi(-142,38,'Entrance boulevard','Two carriageways, one from each gate, split by a brick-edged median of roses and marigolds that starts with a magnolia in a round planter.',{r:16});
  poi(-160,66,'Footpaths and benches','Cement footpaths along both walls. Along each wall: covered benches in yellow, maroon and dark blue, flower patches of petunias, and trees growing in raised red-brick platforms between them.',{r:8});
  poi(-121,-15,'Shelter opposite the gates','Against the boundary wall facing the entrance: benches, flower beds and trees in raised brick platforms under maroon roofs on green posts, with cars parked nose-in across the yard.',{r:11});
  poi(-112,-15,'ID check post','On the line of the short green gate: the guard cabin where ID cards are checked, against the boundary wall, and the full-height green sliding grill from it to the gate.',{r:6});
  poi(-92,-11,'Gated footpath','From the check post east along the boundary wall: murals, red benches, flower beds and planters under a high roof on green posts and orange-yellow trusses with ceiling fans, checker panels in the floor, buses beyond the railing. It ends at the white gate by the Administration Block.',{r:12});
  poi(-69,-8.7,'Administration Block','The last stretch of the gated footpath runs along it: a brick base, a cream sill and a band of wooden windows alternating with fixed glass, their lower sashes swung open onto the footpath with computers inside, and a wall fan high up near the end. A maroon barred fence closes the end.',{r:10});
  poi(-112,-4,'Gated fence','The tall green gated fence: a straight continuation of the east wall of the boulevard, with signboards and a sliding gate. Behind it, the drive with the school buses.',{r:9});
  poi(-80,9,'The drive','The internal road from the gate to the Main Block, lined with school buses.',{r:14});
  poi(-43,-.5,'Main Block entrance','The green DELHI PUBLIC SCHOOL SRINAGAR sign with the crest at each end over the open porch and glazed doors; a raised platform, five steps, a flat path, five more steps down to the zebra crossing; the big round bush on the left, the ivy and the drooping shrub on the right.',{r:10});
  poi(-16,-35,'Main Block','The building straight ahead after the gated footpath: four storeys of deep-red brick crossed by white floor bands and pilasters, with big brown wooden windows.',{mem:true,year:'2017 · 2019',memTitle:'Class 10 and Class 12 board years',r:18});
  poi(8,-88,'North Block','The big block at the north end, built around a skylit centre.',{r:20});
  poi(22,22,'South Block','Four storeys of deep-red brick with white bands and a round brick stair tower, its long front facing the drive.',{r:16});
  poi(-44,-46,'Gallery Block','The long three-storey block on the left of the drive: open corridors on every floor with teal railings, red walls, calla lilies along the front, and the teal footbridge across the drive to the Main Block.',{r:16});
  poi(90,40,'East Block','Classrooms by the play area, solar panels on the roof.',{r:16});
  poi(59,6.3,'Junior play area','One row along the pool side of the pergola walk, from the stadium end: red mushroom stepping stools, yellow pull-up bars, the orange-red rope and tyre climbing frame, the yellow-and-navy ring traverse and the red rope net bridge.',{r:8});
  poi(94,40,'DPS Indoor Stadium','The indoor stadium on the south side of the main ground: broad maroon stairs at both ends up to an open gallery under the green DELHI PUBLIC SCHOOL, SRINAGAR band, the hall behind it under one big corrugated roof.',{r:20});
  poi(82,-58,'Main Ground','Assembly, sports day, cricket on the centre pitch.',{mem:true,year:'2005–2019',memTitle:'Sports days on the ground',r:34});
  poi(160,-77,'Basketball courts','Two full courts and two smaller ones beside the ground.',{r:22});
  poi(205,-55,'Bus park','Rows of yellow school buses by the hill road.',{r:26});
  poi(-82,-75,'Wetland','The reed-filled wetland west of the campus wall.',{r:30});
  poi(-104,40,'Central Veterinary Hospital Srinagar','On your right as you enter: the large blue-roofed building right behind the east wall of the boulevard, with its open compound to the south (named from the Google Maps label).',{r:22});
  poi(330,-60,'Zabarwan foothills','Dry slopes rising east of the hill road.',{r:60});
  poi(165,349,'River Jhelum','The Jhelum, about 400 m south of the school.',{r:50});
 }};
MAPS.dps.walk=[{x:-80,z:6,w:36,d:3},{x:-155,z:58,w:3,d:14},{x:-133,z:10,w:3,d:14},{x:85,z:-62,w:70,d:60},{x:96,z:-100,w:80,d:4},{x:-45,z:-28,w:5,d:16},{x:165,z:-58,w:40,d:6}];
</script>
