<script>
/* ================= W3po · DPS the junior swimming pool: a raised brick platform with blue railings, splash pool, mushroom umbrellas and slides, beside the stadium ================= */
/* shared layout contract (read by w3-pergola.js): the raised junior-pool platform footprint (world x,z, clockwise from the north-west corner) and its deck height above the path.
   Camera-matched to v3 11:34 / 11:14 / 11:06 / 11:02 and v2 7:30: a long, narrow deck, 16.6 x 6.2 m. The north face heads ~4.5 deg south of east
   (the walk looks ESE at the stadium's west gable in v3 11:14; the pergola agent's 11:14 camera puts the wall 5 -> 21+ m ahead), the NE corner 4 m west of the
   stadium's west wall (the paved passage) and level with the stadium front, the walk passing north of it to the foot of the west stairs; the SW corner stops
   just short of the South Block's east wing. */
const DPS_POOL={poly:[[53.60,16.70],[72.94,18.22],[70.84,44.93],[51.50,43.41]],h:1.1};   // the deck runs back to the buildings' base (photo: no gap)   // user aerial photo + RQFDuHAtRA0: ~19.4 x 19 m, a 10 ft road left between it and the stadium, the north face in line with the stadium's stair foot (user)   // verifier: moved 4.5 m north (v2 7:30: north wall ~2 m beyond the west stair foot; v3 11:14 sees the stair risers; v3 11:30 rail close)
function dpsJuniorPool(){
  const M=(c,r=.8,o={})=>new T3.MeshStandardMaterial(Object.assign({color:c,roughness:r},o)),gy=(x,z)=>MAP.height(x,z);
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
  // ---- frame: local x runs along the north face (west -> east), local z southwards, origin at the north-west corner on the path
  const P=DPS_POOL.poly,H=DPS_POOL.h,[ux,uz,W]=unit(P[0],P[1]),D=Math.hypot(P[3][0]-P[0][0],P[3][1]-P[0][1]);
  const y0=gy((P[0][0]+P[2][0])/2,(P[0][1]+P[2][1])/2),g=grp(P[0][0],P[0][1],yawX(ux,uz),y0),L_=(x,z)=>loc(g,x,z),V=T3.Vector3;
  const BRK=canvasTex(240,240,(c,w,h)=>{const R=rng(717);c.fillStyle='#c39a89';c.fillRect(0,0,w,h);   // 0.96 m tile: four courses of big orange-red bricks with white lime streaks (v3 11:34)
    for(let r=0;r<4;r++)for(let k=-1;k<6;k++){const x=k*48+(r%2)*24,v=R();c.fillStyle=`rgb(${166+v*34|0},${64+v*20|0},${46+v*14|0})`;c.fillRect(x+1.5,r*60+1.5,45,57)}
    for(let i=0;i<22;i++){const x=R()*w,y=R()*h*.5,l=25+R()*120;c.fillStyle=`rgba(236,230,220,${.12+R()*.28})`;c.fillRect(x,y,1+R()*2,l)}});
  const brick=new T3.MeshStandardMaterial({map:BRK,roughness:.95}),cop=M('#a8a39a',.9),stepM=M('#b9654f',.9),RB=M('#1f6fd6',.42,{metalness:.35});
  const ubox=(w,h,d,mat,x,y,z)=>{const geo=new T3.BoxGeometry(w,h,d),uv=geo.attributes.uv,S=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];   // world-scaled UVs (0.96 m brick tile)
    for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*S[f][0]/.96,uv.getY(i)*S[f][1]/.96)}const m=new T3.Mesh(geo,mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m};
  const BAL=[],PST=[],RAIL=[],vbar=(a,x,z,y1,y2)=>a.push([x,z,y1,y2]),rail=(a,b,t=.045)=>RAIL.push([a,b,t]);   // all the blue steel, in local coords, instanced at the end
  // ==== the big junior pool, rebuilt from the user's aerial photo ("swimming pool upper view"), the splash video RQFDuHAtRA0 (0:08 aerial, 0:25 straight-down,
  //   1:35 from the west end) and the vlog 8:08-8:54: a raised brick platform from the stadium's west stair to the block on the west, with a big capsule-shaped
  //   pool; an L-shaped pink covered walkway along the east and south sides, a small pink-roofed kiosk on the south side; in the water the play tower with a
  //   yellow and a red square roof and three slides side by side (red, green, yellow), a small blue tower south of it, a yellow barrel, a green dotted mushroom at
  //   the west end and a yellow dotted mushroom at the north-east edge; the big yellow slide from a blue-stair tower at the north-east corner; a teal mushroom and
  //   blue entry steps on the north deck; blue railings round the deck; a paved plaza with round two-tier brick planters and trees south of it (vlog 8:10-8:50).
  const WT=.3,HC=.07;
  ubox(W,H-HC,WT,brick,W/2,(H-HC)/2,WT/2);ubox(W,H-HC,WT,brick,W/2,(H-HC)/2,D-WT/2);ubox(WT,H-HC,D-2*WT,brick,WT/2,(H-HC)/2,D/2);ubox(WT,H-HC,D-2*WT,brick,W-WT/2,(H-HC)/2,D/2);
  gbox(g,W+.1,HC,WT+.1,cop,W/2,H-HC/2,WT/2-.05);gbox(g,W+.1,HC,WT+.1,cop,W/2,H-HC/2,D-WT/2+.05);gbox(g,WT+.1,HC,D-2*WT,cop,WT/2-.05,H-HC/2,D/2);gbox(g,WT+.1,HC,D-2*WT,cop,W-WT/2+.05,H-HC/2,D/2);
  // the capsule pool: long axis west-east, straight sides, round ends (RQFDuHAtRA0 0:25)
  const CX0=1.0,CX1=18.4,CZ=9.0,CR=6.0,PD=.65,PC=[(CX0+CX1)/2,CZ],BC=[11.6,1.6],BR=1.15;   // BC/BR: the round splash basin of the teal mushroom on the front deck
  const capsule=(off=0)=>{const r=CR+off,pts=[],arc=(cx,a0)=>{for(let k=0;k<=24;k++){const a=a0+k*Math.PI/24;pts.push([cx+r*Math.cos(a),CZ+r*Math.sin(a)])}};
    arc(CX1-CR,-Math.PI/2);for(let x=CX1-CR-.5;x>CX0+CR+.2;x-=.5)pts.push([x,CZ+r]);arc(CX0+CR,Math.PI/2);for(let x=CX0+CR+.5;x<CX1-CR-.2;x+=.5)pts.push([x,CZ-r]);
    return pts.map(([x,z])=>[x,z>CZ?z-2.0*Math.exp(-(((x-9.5)/3.2)**2)):z])};   // kidney: the back edge pinched in behind the play tower (photo)
  const OUT=capsule(),shp=(pts)=>{const s=new T3.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],-p[1]):s.moveTo(p[0],-p[1]));s.closePath();return s};
  {const tt=canvasTex(128,128,(c,w,h)=>{c.fillStyle='#ddd3c0';c.fillRect(0,0,w,h);const R=rng(41);for(let i=0;i<700;i++){c.fillStyle=`rgba(120,80,60,${R()*.12})`;c.fillRect(R()*w,R()*h,3,3)}c.fillStyle='rgba(150,115,95,.35)';c.fillRect(0,0,w,1.5);c.fillRect(0,0,1.5,h);c.fillRect(0,h/2,w,1);c.fillRect(w/2,0,1,h)});
   tt.repeat&&tt.repeat.set(.5,.5);
   const sh=new T3.Shape();sh.moveTo(WT,-WT);sh.lineTo(W-WT,-WT);sh.lineTo(W-WT,-(D-WT));sh.lineTo(WT,-(D-WT));sh.closePath();const ho=new T3.Path();OUT.slice().reverse().forEach((p,i)=>i?ho.lineTo(p[0],-p[1]):ho.moveTo(p[0],-p[1]));sh.holes.push(ho);{const hb=new T3.Path();hb.absarc(BC[0],-BC[1],BR,0,Math.PI*2,true);sh.holes.push(hb)}
   const dk=new T3.Mesh(new T3.ShapeGeometry(sh),M('#e2d6bf',.9,{map:tt}));dk.rotation.x=-Math.PI/2;dk.position.y=H-.005;dk.receiveShadow=true;g.add(dk);
   const mos=canvasTex(128,128,(c,w,h)=>{const R=rng(43),cs=['#cfe6ee','#e9f3f5','#a9d3e3','#bcdde8','#f4f7f7','#8fc3d8'];for(let y=0;y<h;y+=8)for(let x=0;x<w;x+=8){c.fillStyle=cs[R()*6|0];c.fillRect(x,y,7,7)}});
   // pool wall (mosaic) as one strip of quads round the outline
   const pos=[],uvs=[];let acc=0;for(let i=0;i<OUT.length;i++){const a=OUT[i],b=OUT[(i+1)%OUT.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]);
     pos.push(a[0],H,a[1], b[0],H,b[1], b[0],H-PD,b[1], a[0],H,a[1], b[0],H-PD,b[1], a[0],H-PD,a[1]);uvs.push(acc,1,acc+l,1,acc+l,0,acc,1,acc+l,0,acc,0);acc+=l}
   const wg=new T3.BufferGeometry();wg.setAttribute('position',new T3.Float32BufferAttribute(pos,3));wg.setAttribute('uv',new T3.Float32BufferAttribute(uvs,2));wg.computeVertexNormals();
   mos.wrapS=mos.wrapT=T3.RepeatWrapping;g.add(new T3.Mesh(wg,M('#ffffff',.5,{map:mos,side:T3.DoubleSide})));
   const fl=new T3.Mesh(new T3.ShapeGeometry(shp(OUT)),M('#8fd6d6',.6));fl.rotation.x=-Math.PI/2;fl.position.y=H-PD;g.add(fl);
   const wa=new T3.Mesh(new T3.ShapeGeometry(shp(OUT)),M('#5cc4c8',.08,{transparent:true,opacity:.8,metalness:.15}));wa.rotation.x=-Math.PI/2;wa.position.y=H-.14;g.add(wa);
   const rim=new T3.Shape();capsule(.28).forEach((p,i)=>i?rim.lineTo(p[0],-p[1]):rim.moveTo(p[0],-p[1]));const rh=new T3.Path();OUT.slice().reverse().forEach((p,i)=>i?rh.lineTo(p[0],-p[1]):rh.moveTo(p[0],-p[1]));rim.holes.push(rh);
   const rm=new T3.Mesh(new T3.ShapeGeometry(rim),M('#5c87b8',.6));rm.rotation.x=-Math.PI/2;rm.position.y=H+.006;g.add(rm);
   {const bw=new T3.Mesh(new T3.CylinderGeometry(BR,BR,.35,40,1,true),M('#ffffff',.5,{map:mos,side:T3.BackSide}));bw.position.set(BC[0],H-.175,BC[1]);g.add(bw);
    const bf=new T3.Mesh(new T3.CircleGeometry(BR,40),M('#5fb3c9',.6));bf.rotation.x=-Math.PI/2;bf.position.set(BC[0],H-.35,BC[1]);g.add(bf);
    const bwa=new T3.Mesh(new T3.CircleGeometry(BR,40),M('#2f9fbe',.08,{transparent:true,opacity:.75}));bwa.rotation.x=-Math.PI/2;bwa.position.set(BC[0],H-.1,BC[1]);g.add(bwa);
    const br=new T3.Mesh(new T3.RingGeometry(BR,BR+.22,40),M('#5c87b8',.6));br.rotation.x=-Math.PI/2;br.position.set(BC[0],H+.006,BC[1]);g.add(br)}}   // blue tiled coping (RQFDuHAtRA0 1:10)
  // ---- blue railing (posts ~2 m apart, three rails, close balusters)
  const run=(x0,z0,x1,z1)=>{const Lr=Math.hypot(x1-x0,z1-z0);if(Lr<.25)return;const dx=(x1-x0)/Lr,dz=(z1-z0)/Lr,np=Math.max(1,Math.ceil(Lr/2.1)),nb=Math.round(Lr/.13);
    for(const hh of[.08,.86,1.05])rail([x0,H+hh,z0],[x1,H+hh,z1]);for(let k=0;k<=np;k++){const t=k*Lr/np;vbar(PST,x0+dx*t,z0+dz*t,H,H+1.07)}
    for(let k=1;k<nb;k++){const t=k*Lr/nb;vbar(BAL,x0+dx*t,z0+dz*t,H+.08,H+.86)}const a=L_(x0,z0),b=L_(x1,z1);COLL.push({seg:[a[0],a[1],b[0],b[1]],r:.06,h:y0+H+1.06})};
  const flight=(sx,sz,ox,oz,w,n,rn,base)=>{const rise=(H-base)/n,px=-oz,pz=ox,te=(n-1)*rn,ax=Math.abs(ox)>.5;
    for(let k=0;k<n-1;k++){const h=H-(k+1)*rise,c=(k+.5)*rn;gbox(g,ax?rn+.01:w,h,ax?w:rn+.01,stepM,sx+ox*c,h/2,sz+oz*c);
      addFloor([[0,-w/2],[0,w/2],[1,w/2],[1,-w/2]].map(([t,s])=>L_(sx+ox*(k+t)*rn+px*s,sz+oz*(k+t)*rn+pz*s)),h)}
    for(const s of[-1,1]){const q=t=>[sx+ox*t+px*s*(w/2-.06),sz+oz*t+pz*s*(w/2-.06)],yy=t=>H-t*rise/rn,a=q(0),b=q(te);
      for(const hh of[.1,.72,.95])rail([a[0],yy(0)+hh,a[1]],[b[0],yy(te)+hh,b[1]]);vbar(PST,a[0],a[1],H,H+.97);vbar(PST,b[0],b[1],base,yy(te)+.97);
      const nb=Math.round(te/.13);for(let k=1;k<nb;k++){const t=k*te/nb,p=q(t);vbar(BAL,p[0],p[1],yy(t)+.1,yy(t)+.72)}}
    return te};
  // red brick flights down: north-west to the pergola walk, south to the planter plaza (vlog 8:20 "steps up to the pool with blue rails")
  flight(0,7.3,-1,0,2.6,5,.3,0);   // the only stairs: down westwards from the deck's west end to the plaza (user; aerial photo: the deck opens on that side)
  run(.15,.15,W-.15,.15);run(.15,.15,.15,6.0);run(.15,8.6,.15,D-.15);run(.15,D-.15,W-.15,D-.15);run(W-.15,2.8,W-.15,D-.15);
  // the fenced walkway along the top (south) of the pool under the pink roof: a blue railing between it and the pool deck, with two openings (aerial photo)
  run(9.6,D-4.4,12.2,D-4.4);run(14.2,D-4.4,W-.3,D-4.4);
  // ---- pink corrugated covered walkway along the south side, green steel posts (aerial photo, RQFDuHAtRA0 0:25, 1:35)
  {const RM=(typeof roofMat==='function')?roofMat('#b8473f'):M('#b8473f',.7),PM=M('#3d6b4a',.5,{metalness:.4}),PH=2.7;
   const roofBox=(x0,x1,z0,z1,tiltX,tiltZ)=>{const r=gbox(g,x1-x0,.06,z1-z0,RM,(x0+x1)/2,H+PH+.25,(z0+z1)/2);r.rotation.x=tiltX;r.rotation.z=tiltZ;r.castShadow=true};
   roofBox(9.3,W+.3,D-4.7,D+.1,.14,0);
   for(let x=9.8;x<=W;x+=3.2){for(const z of[D-4.4,D-.3]){vbar(PST,x,z,H,H+PH);const w=L_(x,z);COLL.push({cx:w[0],cz:w[1],r:.1})}}
   for(const z of[D-4.4,D-.3])gbox(g,W-9.4,.12,.1,PM,(W+9.4)/2,H+PH,z)}
  // the small kiosk on the south side: brick walls, a door, a pink hipped roof
  {const kx=6.6,kz=D-1.6,kw=2.6,kd=2.6,kh=2.4;ubox(kw,kh,kd,brick,kx+kw/2,H+kh/2,kz-.05);gbox(g,.9,1.9,.04,M('#5b4636',.8),kx+kw/2,H+.95,kz-kd/2-.08);
   const r=new T3.Mesh(new T3.ConeGeometry(1.95,.9,4),(typeof roofMat==='function')?roofMat('#b8473f'):M('#b8473f',.7));r.rotation.y=Math.PI/4;r.scale.z=1.3;r.scale.x=1.25;r.position.set(kx+kw/2,H+kh+.45,kz-.05);r.castShadow=true;g.add(r);
   const w=L_(kx+kw/2,kz);COLL.push({cx:w[0],cz:w[1],r:1.5})}
  const g_OUT=g,L_OUT=L_;
  {const gq=new T3.Group();gq.position.x=1.0-1.6*1.09;gq.position.z=1.0;gq.scale.x=1.09;g_OUT.add(gq);const g=gq,TX=x=>1.0+(x-1.6)*1.09,L_=(x,z)=>L_OUT(TX(x),z+1.0),
     rail=(a,b,t)=>RAIL.push([[TX(a[0]),a[1],a[2]+1.0],[TX(b[0]),b[1],b[2]+1.0],t===undefined?.045:t]),vbar=(arr,x,z,y1,y2)=>arr.push([TX(x),z+1.0,y1,y2]);
  // ---- play equipment
  const mush=(x,z,yb,ph,r,mat,dots)=>{const p=new T3.Mesh(new T3.CylinderGeometry(.11,.13,ph,10),mat);p.position.set(x,yb+ph/2,z);g.add(p);
    const cap=new T3.Mesh(new T3.SphereGeometry(r,28,10,0,Math.PI*2,0,Math.PI/2),mat);cap.scale.y=.45;cap.position.set(x,yb+ph,z);g.add(cap);
    const lip=new T3.Mesh(new T3.CylinderGeometry(r,r*.96,.12,28),mat);lip.position.set(x,yb+ph-.06,z);g.add(lip);
    const un=new T3.Mesh(new T3.CircleGeometry(r*.96,28),mat);un.rotation.x=Math.PI/2;un.position.set(x,yb+ph-.12,z);g.add(un);[p,cap,lip].forEach(m=>m.castShadow=true);
    if(dots){const R=rng(Math.round(x*31+z*7));for(let k=0;k<11;k++){const th=R()*Math.PI*2,ph2=.25+R()*1.1,d=new T3.Mesh(new T3.CircleGeometry(.09+R()*.05,10),M(dots[k%dots.length],.6,{side:T3.DoubleSide}));
      const nx=Math.sin(ph2)*Math.cos(th),ny=Math.cos(ph2),nz=Math.sin(ph2)*Math.sin(th);d.position.set(x+nx*r*1.005,yb+ph+ny*r*.45*1.01,z+nz*r*1.005);d.lookAt(x+nx*r*2,yb+ph+ny*r*.9,z+nz*r*2);g.add(d)}}
    const w=L_(x,z);COLL.push({cx:w[0],cz:w[1],r:.18})};
  mush(3.0,9.05,H-PD,2.3,.95,M('#2f9a92',.5,{metalness:.15}),['#e8c22a','#d8402c','#f2f2ee']);   // teal dotted mushroom on the right (west)
  mush(10.4,11.9,H-PD,1.9,.85,M('#e9b62a',.5,{metalness:.15}),['#d8402c','#2f8a4a','#2a5fbf']);   // yellow dotted mushroom on the left, by the big slide's exit
  mush(11.32,.6,H-.35,2.45,.95,M('#3a9a9a',.5,{metalness:.15}),['#2f6f70']);                       // teal mushroom standing in its round splash basin on the front deck (exact photo)
  // a chute from a to b (local 3D points), width w
  const chute=(a,b,w,mat)=>{const s=new T3.Group(),dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],hz=Math.hypot(dx,dz),Lc=Math.hypot(hz,dy);s.position.set(a[0],a[1],a[2]);s.rotation.order='YZX';s.rotation.y=yawX(dx,dz);s.rotation.z=Math.atan2(dy,hz);g.add(s);
    gbox(s,Lc,.05,w,mat,Lc/2,0,0);for(const k of[-1,1])gbox(s,Lc,.34,.05,mat,Lc/2,.15,k*w/2);gbox(s,.7,.05,w,mat,Lc+.32,-.0,0).rotation.z=Math.atan2(-dy,hz)*.9};
  const yel=M('#f0c419',.45,{metalness:.25}),SLR=M('#c8262b',.45,{metalness:.2}),SLG=M('#1f7a46',.45,{metalness:.2}),SLY=M('#f0b81a',.45,{metalness:.2});
  const pipe=(a,b,r=.09,mat=yel)=>{const d=new V(b[0]-a[0],b[1]-a[1],b[2]-a[2]),m=new T3.Mesh(new T3.CylinderGeometry(r,r,d.length(),10),mat);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());m.castShadow=true;g.add(m)};
  // the play tower in the water: two linked square towers, the yellow-roofed one (south) and the red-roofed one (north), with three slides side by side
  //   (red, green, yellow) running down north-east into the pool (RQFDuHAtRA0 0:25 straight-down view, 1:35)
  {const yb=H-PD,tw=(tx,tz,ty,roof,hs=1.0)=>{for(const[sx,sz]of[[-1,-1],[1,-1],[-1,1],[1,1]]){pipe([tx+sx*hs,yb,tz+sz*hs],[tx+sx*hs,yb+ty,tz+sz*hs],.09);const w=L_(tx+sx*hs,tz+sz*hs);COLL.push({cx:w[0],cz:w[1],r:.12})}
      for(const y of[1.7,ty-.05])for(const[a,b]of[[[-1,-1],[1,-1]],[[1,-1],[1,1]],[[1,1],[-1,1]],[[-1,1],[-1,-1]]])pipe([tx+a[0]*hs,yb+y,tz+a[1]*hs],[tx+b[0]*hs,yb+y,tz+b[1]*hs],.06);
      gbox(g,2*hs,.1,2*hs,M('#2a67c9',.5),tx,yb+1.7,tz);const r1=new T3.Mesh(new T3.ConeGeometry(hs*1.65,.75,4),roof);r1.rotation.y=Math.PI/4;r1.position.set(tx,yb+ty+.37,tz);r1.castShadow=true;g.add(r1);
      gbox(g,2*hs+.25,.1,2*hs+.25,roof,tx,yb+ty,tz)};
   tw(6.9,9.1,3.6,M('#f2c01e',.5));tw(5.0,6.9,3.4,M('#c8302a',.5));pipe([6.9,yb+1.7,8.1],[5.0,yb+1.7,7.9],.07);gbox(g,1.0,.08,1.2,M('#2a67c9',.5),6.0,yb+1.7,8.0);
   const org=M('#e8862a',.5),wn=M('#f6f6f2',.25);for(const[ox,mt]of[[-.4,M('#2a5fbf',.5)],[.4,org]]){gbox(g,.7,.7,.6,mt,5.0+ox,yb+2.2,6.9-1.0+.2);for(const dx of[-.17,.17]){const n=new T3.Mesh(new T3.CylinderGeometry(.13,.13,.05,18),wn);n.rotation.x=Math.PI/2;n.position.set(5.0+ox+dx,yb+2.2,5.78);g.add(n)}}
   {const RD=M('#b8282a',.5);const r2=new T3.Mesh(new T3.ConeGeometry(1.05,.6,4),RD);r2.rotation.y=Math.PI/4;r2.position.set(5.0,yb+3.4+1.0,6.9);r2.castShadow=true;g.add(r2);gbox(g,.55,.35,.55,RD,5.0,yb+3.4+.72,6.9);
    const fin=new T3.Mesh(new T3.SphereGeometry(.12,10,8),yel);fin.position.set(5.0,yb+3.4+1.38,6.9);g.add(fin);gbox(g,2.7,.06,2.7,RD,5.0,yb+3.4+.05,6.9)}   // two-tier red pagoda roof (exact photo)
   {const fish=canvasTex(128,160,(c,w,h)=>{c.fillStyle='#bfe0ee';c.fillRect(0,0,w,h);const R=rng(9);for(let i=0;i<400;i++){c.fillStyle=`rgba(255,255,255,${R()*.35})`;c.fillRect(R()*w,R()*h,4,4)}
      c.fillStyle='#f2c230';c.beginPath();c.ellipse(60,80,34,22,0,0,7);c.fill();c.beginPath();c.moveTo(92,80);c.lineTo(118,58);c.lineTo(118,102);c.closePath();c.fill();
      c.strokeStyle='#1c1c1c';c.lineWidth=5;for(const x of[48,64,78]){c.beginPath();c.moveTo(x,60);c.lineTo(x,100);c.stroke()}c.fillStyle='#1c1c1c';c.beginPath();c.arc(38,74,4,0,7);c.fill();c.strokeStyle='#3a6fa8';c.lineWidth=3;c.strokeRect(4,4,w-8,h-8)});
    const fp=new T3.Mesh(new T3.PlaneGeometry(1.4,1.6),M('#ffffff',.6,{map:fish}));fp.rotation.y=Math.PI;fp.position.set(5.0,yb+.95,5.88);g.add(fp)}   // the fish mosaic panel (exact photo)
   {const ar=M('#2a67c9',.45,{metalness:.3});for(const z of[4.3,4.9]){const t=new T3.Mesh(new T3.TorusGeometry(.95,.035,6,22,Math.PI),ar);t.position.set(7.6,yb+.1,z);g.add(t)}
    for(let k=0;k<=10;k++){const a=k*Math.PI/10,x=7.6+.95*Math.cos(a),y=yb+.1+.95*Math.sin(a);pipe([x,y,4.3],[x,y,4.9],.025,ar);if(k%2===0)pipe([x,yb,4.3],[x,y,4.3],.02,ar)}}   // the blue arched grille in the water (exact photo)
   chute([6.0,yb+1.75,6.4],[9.8,yb+.25,6.2],.62,SLY);chute([7.9,yb+1.75,9.4],[10.3,yb+.25,10.4],.62,SLY);chute([4.0,yb+1.75,6.6],[2.7,yb+.25,5.2],.62,SLG);
   // pipes with spray rings and the tipping bucket on the play tower
   pipe([6.9,yb+3.6,10.1],[6.9,yb+4.1,10.1]);{const bk=new T3.Mesh(new T3.CylinderGeometry(.3,.22,.45,14),yel);bk.position.set(6.9,yb+4.3,10.1);g.add(bk)}
   pipe([4.0,yb+1.7,7.6],[2.4,yb+1.7,7.6]);pipe([2.4,yb+1.7,7.6],[2.4,yb+.4,7.6])}
  // the yellow barrel float in the middle of the pool
  {const b=new T3.Mesh(new T3.CylinderGeometry(.45,.45,1.7,18),M('#efbf22',.45));b.rotation.z=Math.PI/2;b.position.set(13.9,H-PD+.45,5.6);b.castShadow=true;g.add(b);const w=L_(13.9,5.6);COLL.push({cx:w[0],cz:w[1],r:.8})}
  // the big yellow slide (photo): a tall blue stair climbing south along the east deck edge to a platform in the back-left (south-east) corner, about first-floor
  //   high; from it a long, wide open yellow trough sweeps west then curves north and down into the water beside the yellow mushroom
  {const HP=4.6,x0=15.91,x1=17.75,z0=15.5,z1=17.6,BL=M('#2457c9',.42,{metalness:.35}),SY=M('#f2b51c',.38,{metalness:.2});
   gbox(g,x1-x0,.1,z1-z0,BL,(x0+x1)/2,H+HP-.05,(z0+z1)/2);
   for(const[x,z]of[[x0,z0],[x1,z0],[x0,z1],[x1,z1]]){vbar(PST,x,z,H,H+HP+1.05);const w=L_(x,z);COLL.push({cx:w[0],cz:w[1],r:.1})}
   for(const hh of[.5,1.0]){rail([x0,H+HP+hh,z1],[x1,H+HP+hh,z1]);rail([x1,H+HP+hh,z0],[x1,H+HP+hh,z1])}for(let x=x0+.12;x<x1;x+=.12)vbar(BAL,x,z1,H+HP,H+HP+1.0);for(let z=z0+.13;z<z1;z+=.13)vbar(BAL,x1,z,H+HP,H+HP+1.0);
   {const n=17,zs=11.0,run_=(z0-zs)/n,xc=17.33,w=.87;for(let k=0;k<n;k++){const y=H+(k+1)*HP/n;gbox(g,w,.06,run_+.03,BL,xc,y-.03,zs+(k+.5)*run_);gbox(g,w,HP/n,.03,BL,xc,y-HP/n/2,zs+k*run_)}
    for(const sx of[-1,1]){const x=xc+sx*(w/2+.04),L=Math.hypot(z0-zs,HP),st=gbox(g,.05,.3,L,BL,x,H+HP/2-.1,(zs+z0)/2);st.rotation.x=-Math.atan2(HP,z0-zs);rail([x,H+.95,zs],[x,H+HP+.95,z0],.06);for(let k=0;k<=8;k++){const z=zs+k*(z0-zs)/8;vbar(PST,x,z,H+k*HP/8,H+k*HP/8+.95)}}
    for(let k=1;k<4;k++){const z=zs+k*(z0-zs)/4;vbar(PST,xc,z,H,H+k*HP/4-.05)}}
   for(const hh of[.5,1.0])rail([x0,H+HP+hh,z0+.9],[x0,H+HP+hh,z1]);}
  // the trough: STRAIGHT, wide, open yellow slide from the platform's north edge straight down (north-west) into the water (user frame 1:33), built in the
  //   true pool frame (the equipment group is stretched in x)
  {const SY=M('#f0a000',.36,{metalness:.1}),SJ=M('#c98400',.5),BL=M('#2457c9',.42,{metalness:.35}),P0=[16.75,H+4.55,16.45],P1=[13.65,H-.08,10.0],Wd=1.8;
   const pipe0=(a,b,r,mat)=>{const d=new V(b[0]-a[0],b[1]-a[1],b[2]-a[2]),m=new T3.Mesh(new T3.CylinderGeometry(r,r,d.length(),10),mat);m.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);m.quaternion.setFromUnitVectors(new V(0,1,0),d.normalize());m.castShadow=true;g_OUT.add(m)};
   const dx=P1[0]-P0[0],dy=P1[1]-P0[1],dz=P1[2]-P0[2],hz=Math.hypot(dx,dz),L=Math.hypot(hz,dy),s2=new T3.Group();s2.position.set(...P0);s2.rotation.order='YZX';s2.rotation.y=yawX(dx,dz);s2.rotation.z=Math.atan2(dy,hz);g_OUT.add(s2);
   gbox(s2,L+.3,.09,Wd,SY,L/2,0,0);for(const k of[-1,1]){const sd=gbox(s2,L+.3,.6,.08,SY,L/2,.26,k*(Wd/2+.04));sd.rotation.x=k*.32;const lip=new T3.Mesh(new T3.CylinderGeometry(.07,.07,L+.3,8),SY);lip.rotation.z=Math.PI/2;lip.position.set(L/2,.55,k*(Wd/2+.14));s2.add(lip)}
   for(let t=1.25;t<L;t+=1.25)gbox(s2,.04,.1,Wd+.02,SJ,t,.01,0);   // moulded section joints
   {const ro=gbox(s2,.9,.09,Wd,SY,L+.7,0,0);ro.rotation.z=-Math.atan2(dy,hz)*.85}   // the run-out lip at the water
   for(const t of[.3,.62]){const px=P0[0]+dx*t,pz=P0[2]+dz*t,py=P0[1]+dy*t,ux=-dz/hz,uz=dx/hz;for(const k of[-.55,.55]){const qx=px+ux*k,qz=pz+uz*k;pipe0([qx,H-PD,qz],[qx,py-.12,qz],.07,BL);const w=L_OUT(qx,qz);COLL.push({cx:w[0],cz:w[1],r:.1})}}}
  {
  const lad=(x,z,dz)=>{for(const s of[-.38,.38]){pipe([x+s,H,z-dz*.35],[x+s,H+.85,z-dz*.35],.035,RB);pipe([x+s,H+.85,z-dz*.35],[x+s,H+.85,z+dz*.15],.035,RB);pipe([x+s,H+.85,z+dz*.15],[x+s,H-.45,z+dz*.3],.035,RB)}};
   lad(13.4,2.3,1);lad(4.2,13.0,-1)}   // pool ladders
  // blue entry steps from the north deck into the water, with handrails (RQFDuHAtRA0 1:10)
  {const sz=8.0,sx0=1.6;for(let k=0;k<3;k++)gbox(g,.37,.06,1.6,RB,sx0+.18+k*.37,H-.2-k*.2,sz);for(const s of[-1,1]){const z=sz+s*.85;pipe([sx0-.28,H,z],[sx0-.28,H+.9,z],.04,RB);pipe([sx0-.28,H+.9,z],[sx0+.73,H+.7,z],.04,RB);pipe([sx0+.73,H+.7,z],[sx0+1.2,H-.5,z],.04,RB)}}   // entry steps on the right side (photo)
  }
  // a bench on the walkway
  const bench=(x,z,yb,ry,G=g)=>{const s=new T3.Group();s.position.set(x,yb,z);s.rotation.y=ry;G.add(s);const dm=M('#2f3133',.6,{metalness:.4});
    for(const k of[-.6,.6]){gbox(s,.05,.45,.45,dm,k,.22,0);gbox(s,.05,.5,.05,dm,k,.7,.2)}for(let i=0;i<3;i++)gbox(s,1.5,.04,.11,WOOD,0,.46,-.15+i*.14);for(let i=0;i<2;i++)gbox(s,1.5,.1,.04,WOOD,0,.66+i*.17,.22);return s};
  bench(13.0,D-.8,H,Math.PI);
  {const potM=M('#b8613f',.85),bushM=M('#4f7d34',.85,{flatShading:true});for(const[x,z]of[[.9,D-.75],[2.5,D-.75],[4.1,D-.75],[.75,D-2.6],[.75,D-4.4]]){const p=new T3.Mesh(new T3.CylinderGeometry(.42,.32,.55,14),potM);p.position.set(x,H+.275,z);p.castShadow=true;g.add(p);
    const b=new T3.Mesh(new T3.IcosahedronGeometry(.45,0),bushM);b.position.set(x,H+.85,z);b.castShadow=true;g.add(b);const w=L_(x,z);COLL.push({cx:w[0],cz:w[1],r:.45})}}   // planter pots along the building wall (photo)
  // ---- the paved plaza beside the deck's west end (where its stairs come down) and along its back, in front of the building: round two-tier red-brick planters with a tree in each (vlog 8:10-8:50, aerial photo)
  {const plM=new T3.MeshStandardMaterial({map:BRK,roughness:.95,color:'#e39a7e'}),soil=M('#5a4330',1);
   const plantAt=(w,k=1)=>{const yy=gy(w[0],w[1]);for(const[r,h]of[[1.75*k,.32],[1.3*k,.7]]){const c=new T3.Mesh(new T3.CylinderGeometry(r,r,h,28),plM);c.position.set(w[0],yy+h/2,w[1]);c.castShadow=c.receiveShadow=true;WORLD.add(c);
       const cp=new T3.Mesh(new T3.CylinderGeometry(r+.04,r+.04,.06,28),M('#c96f55',.9));cp.position.set(w[0],yy+h+.02,w[1]);WORLD.add(cp)}
     const s=new T3.Mesh(new T3.CircleGeometry(1.2*k,24),soil);s.rotation.x=-Math.PI/2;s.position.set(w[0],yy+.73,w[1]);WORLD.add(s);COLL.push({cx:w[0],cz:w[1],r:1.8*k});
     const tr=new T3.Mesh(new T3.CylinderGeometry(.12,.18,2.6,8),M('#5a4632',.9));tr.position.set(w[0],yy+.7+1.3,w[1]);tr.castShadow=true;WORLD.add(tr);const lv=M('#4f7d34',.85,{flatShading:true}),R=rng(Math.round(w[0]*13+w[1]));for(let k=0;k<9;k++){const b=new T3.Mesh(new T3.IcosahedronGeometry(.75+R()*.45,0),lv);b.position.set(w[0]+(R()-.5)*1.8,yy+3.0+R()*1.6,w[1]+(R()-.5)*1.8);b.castShadow=true;WORLD.add(b)}};
   // the plaza west of the pool: a frame on the South Block's pushed-back east-wing face (u along it, v out from it towards the pergola), three staggered rows
   const F=(u,v)=>[31.59+.934*u+.357*v,25.61+.357*u-.934*v];
   //   the plaza runs from the main block's side wall (u=-12) to the pool deck; the right part's wall at v=-5, the part beside the pool 15 ft further back at v=-9.6 (u 9-21.8); the pergola's
   //   low rail at v~10.7. Planters ~2.9 m across with ~4.5 m clear between them (photo: wide gaps), in three staggered rows
   for(const[u,v]of[[-9,-2.3],[-1.6,-2.3],[5.4,-2.3],[12.8,-2.3],[-5.3,2.8],[2.1,2.8],[9.5,2.8],[16.9,2.8],[-9,8.0],[-1.6,8.0],[5.8,8.0],[17.2,-6.6]])plantAt(F(u,v),.83);
   // two wooden doors onto the plaza: one in the projecting block near the inner corner, one further along the back wall to the right (photo)
   {const ry=Math.atan2(.357,-.934),FR=M('#b9b6ae',.8),LF=M('#6e4a2c',.7),DK=M('#2b2118',.9);
    const door=(u,v)=>{const p=F(u,v),yy=gy(p[0],p[1]),bx=(w,h,dd,m,y,o)=>{const q=new T3.Mesh(new T3.BoxGeometry(w,h,dd),m);q.position.set(p[0]+.357*o,yy+y,p[1]-.934*o);q.rotation.y=ry;q.castShadow=true;WORLD.add(q)};
      bx(1.9,2.65,.3,FR,1.32,.15);bx(1.5,2.35,.3,LF,1.2,.22);bx(.04,2.3,.32,DK,1.2,.23);for(const o of[-.35,.35]){const q=new T3.Mesh(new T3.BoxGeometry(.5,.9,.32),M('#3c3a36',.4));q.position.set(p[0]+.357*.24+.934*o,yy+1.75,p[1]-.934*.24+.357*o);q.rotation.y=ry;WORLD.add(q)}
      bx(2.4,.14,1.1,FR,.07,.55)};
    door(10.8,-9.6);door(-6,-5)}}   // first door on the pool-side part (set 4.6 m back) by the corner, second on the right part
  // ---- instanced blue steel, walkable deck, solid walls, minimap
  const inst=(geo,list,fn)=>{if(!list.length)return;const im=new T3.InstancedMesh(geo,RB,list.length),o=new T3.Object3D();list.forEach((q,i)=>{fn(o,q);o.updateMatrix();im.setMatrixAt(i,o.matrix)});im.castShadow=true;im.receiveShadow=true;g.add(im)};
  const vb=(o,[x,z,a,b])=>{o.position.set(x,(a+b)/2,z);o.quaternion.identity();o.scale.set(1,b-a,1)},X1=new V(1,0,0);
  inst(new T3.BoxGeometry(.028,1,.028),BAL,vb);inst(new T3.BoxGeometry(.065,1,.065),PST,vb);
  inst(new T3.BoxGeometry(1,1,1),RAIL,(o,[a,b,t])=>{const d=new V(b[0]-a[0],b[1]-a[1],b[2]-a[2]),Lr=d.length();o.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);o.quaternion.setFromUnitVectors(X1,d.normalize());o.scale.set(Lr,t,t)});
  addFloor(P.map(q=>[q[0],q[1]]),H);COLL.push({poly:P.map(q=>[q[0],q[1]]),h:y0+H-.2});
  FEAT.push({t:'poly',pts:P.map(q=>[q[0],q[1]]),c:'#b4553c',k:'bld',name:'Junior pool'});{const c=L_(PC[0],PC[1]);FEAT.push({t:'water',x:c[0],z:c[1],w:CX1-CX0,d:2*CR})}
}
</script>