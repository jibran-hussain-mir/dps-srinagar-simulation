<script>
/* ================= W2 · world builders: terrain, buildings, trees, props ================= */
let WORLD=null;const COLL=[],FEAT=[],ANIM=[],POIS=[],SEASONAL=[],FLOORS=[];
function floorLift(x,z){let dy=0;for(const f of FLOORS){if(x<f.bb[0]||x>f.bb[1]||z<f.bb[2]||z>f.bb[3])continue;if(pip(x,z,f.poly))dy=Math.max(dy,f.dy)}return dy}
function addFloor(poly,dy){const xs=poly.map(q=>q[0]),zs=poly.map(q=>q[1]);FLOORS.push({poly,dy,bb:[Math.min(...xs),Math.max(...xs),Math.min(...zs),Math.max(...zs)]})}
function newWorld(){if(WORLD){scene.remove(WORLD);WORLD.traverse(o=>{if(o.geometry)o.geometry.dispose()})}
  WORLD=new T3.Group();scene.add(WORLD);COLL.length=0;FEAT.length=0;ANIM.length=0;POIS.length=0;SEASONAL.length=0;ROOFMATS.length=0;FLOORS.length=0}
function add(mesh,cast=true,recv=true){mesh.castShadow=cast;mesh.receiveShadow=recv;WORLD.add(mesh);return mesh}
function collideBox(cx,cz,w,d,ry=0,h=50){const sw=Math.abs(Math.round(Math.sin(ry)))===1;const W=sw?d:w,D=sw?w:d;COLL.push({x0:cx-W/2,x1:cx+W/2,z0:cz-D/2,z1:cz+D/2,h})}

/* ---- terrain: one polar mesh from campus detail out to the far ranges ---- */
let MAP=null;
function terrain(){const NR=LOW?130:(MAP.terrNR||180),NA=LOW?200:(MAP.terrNA||256),RMAX=9000,EXP=2.6;const pos=[],uv=[],idx=[];
  pos.push(0,MAP.height(0,0),0);uv.push(0,0);
  for(let i=1;i<=NR;i++){const r=RMAX*Math.pow(i/NR,EXP);for(let j=0;j<NA;j++){const a=j/NA*Math.PI*2,x=Math.cos(a)*r,z=Math.sin(a)*r;pos.push(x,MAP.height(x,z),z);uv.push(x/8,z/8)}}
  for(let j=0;j<NA;j++)idx.push(0,1+(j+1)%NA,1+j);
  for(let i=1;i<NR;i++)for(let j=0;j<NA;j++){const a=1+(i-1)*NA+j,b=1+(i-1)*NA+(j+1)%NA,c=1+i*NA+j,d=1+i*NA+(j+1)%NA;idx.push(a,b,c,b,d,c)}
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));
  g.setAttribute('color',new T3.Float32BufferAttribute(new Float32Array(pos.length),3));g.setIndex(idx);g.computeVertexNormals();
  const m=new T3.MeshStandardMaterial({map:TEX.grass,vertexColors:true,roughness:1});const mesh=add(new T3.Mesh(g,m),false,true);
  const recolor=(season)=>{const P=g.attributes.position,N=g.attributes.normal,C=g.attributes.color;const snowLine={winter:-999,spring:850,summer:1400,autumn:1180}[season];
    const gr={spring:[.62,.86,.4],summer:[.42,.66,.3],autumn:[.72,.68,.38],winter:[1,1,1]}[season];
    for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),slope=1-N.getY(i),n=hash2(x*.3|0,z*.3|0,5)*.12;let c;
      if(season==='winter'){c=y>60||slope<.5?[.95,.97,1]:[.55,.55,.58]}
      else{const forest=sstep(40,140,y)*(1-sstep(500,800,y)),rock=Math.max(sstep(.3,.6,slope),sstep(600,900,y));const fc=MAP.dry?[.4,.35,.3]:[.2,.27,.24];
        c=[lerp(gr[0],fc[0],forest),lerp(gr[1],fc[1],forest),lerp(gr[2],fc[2],forest)];c=c.map((v,k)=>lerp(v,MAP.dry?[.36,.33,.31][k]:[.44,.44,.47][k],rock));if(MAP.dry&&y>25){const st=.78+.42*vnoise(x*.03,z*.012,7)*vnoise(x*.004,z*.004,8);c=c.map(v=>v*st)}
        if(MAP.tint){const t=MAP.tint(x,z,y);if(t)c=c.map((v,k)=>lerp(v,t[k],t[3]))}const sn=sstep(snowLine-120,snowLine+80,y+(hash2(x|0,z|0,9)-.5)*200);c=c.map(v=>lerp(v,1.02,sn))}
      C.setXYZ(i,c[0]+n,c[1]+n,c[2]+n)}C.needsUpdate=true;m.map=season==='winter'?TEX.snow:(MAP.dry?TEX.rockSoil:TEX.grass);m.needsUpdate=true};
  SEASONAL.push(recolor);return mesh}

/* ---- water (Jhelum / Dal) ---- */
const waterMat=new T3.MeshStandardMaterial({color:'#2f4d57',roughness:.06,metalness:.25,normalMap:TEX.water,normalScale:new T3.Vector2(.5,.5)});
function water(x,z,w,d,ry,y){const m=add(new T3.Mesh(new T3.PlaneGeometry(w,d),waterMat),false,true);m.rotation.set(-Math.PI/2,0,ry);m.position.set(x,y,z);FEAT.push({t:'water',x,z,w,d,ry});return m}

/* ---- buildings with Kashmiri pitched tin roofs ---- */
function gableGeo(w,d,rh,o){const W=w/2+o,D=d/2+o;const v=[-W,0,-D, W,0,-D, W,rh,0, -W,0,-D, W,rh,0, -W,rh,0,  -W,0,D, -W,rh,0, W,rh,0, -W,0,D, W,rh,0, W,0,D];
  const sl=Math.hypot(D,rh);const u=[0,0,w/2,0,w/2,sl/2, 0,0,w/2,sl/2,0,sl/2, 0,0,0,sl/2,w/2,sl/2, 0,0,w/2,sl/2,w/2,0];
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(v,3));g.setAttribute('uv',new T3.Float32BufferAttribute(u,2));g.computeVertexNormals();return g}
function gableEnds(w,d,rh,o){const W=w/2,D=d/2,ry=rh*(1-D/(D+o))+0;const v=[-W,0,-D, -W,0,D, -W,rh,0,  W,0,D, W,0,-D, W,rh,0];const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(v,3));g.computeVertexNormals();return g}
function building(o){const fh=3.6,bodyH=o.floors*fh,ry=o.ry||0;const grp=new T3.Group();grp.position.set(o.x,o.y||0,o.z);grp.rotation.y=ry;WORLD.add(grp);
  const fac=facadeMat(o.style||'cream');const roofTop=new T3.MeshStandardMaterial({color:'#7d7d78',roughness:.95});
  const plinth=new T3.Mesh(boxUV(new T3.BoxGeometry(o.w+.8,.7,o.d+.8),o.w+.8,.7,o.d+.8,4,2),MAT.concrete);plinth.position.y=.35;grp.add(plinth);
  const body=new T3.Mesh(boxUV(new T3.BoxGeometry(o.w,bodyH,o.d),o.w,bodyH,o.d,FACADE_TILE.w,FACADE_TILE.h),[fac,fac,roofTop,roofTop,fac,fac]);body.position.y=.7+bodyH/2;grp.add(body);
  const top=.7+bodyH;
  if(o.roof&&o.roof!=='flat'){const along=o.w>=o.d,W=along?o.w:o.d,D=along?o.d:o.w,rh=D*(o.pitch||.32);const rm=roofMat(o.roof);
    const r=new T3.Mesh(gableGeo(W,D,rh,1.1),rm);r.position.y=top;if(!along)r.rotation.y=Math.PI/2;grp.add(r);
    const e=new T3.Mesh(gableEnds(W,D,rh,1.1),MAT.wall);e.position.y=top;if(!along)e.rotation.y=Math.PI/2;grp.add(e);
    if(W>30){for(let k=-1;k<=1;k+=2){const dm=new T3.Mesh(new T3.BoxGeometry(2.2,rh*.7,2.2),MAT.wall);dm.position.set(along?k*W*.25:0,top+rh*.55,along?0:k*W*.25);grp.add(dm);
      const dr=new T3.Mesh(gableGeo(2.2,2.2,1.3,.3),rm);dr.position.set(dm.position.x,top+rh*.9,dm.position.z);grp.add(dr)}}}
  else{const par=new T3.Mesh(new T3.BoxGeometry(o.w+.3,1,o.d+.3),MAT.wall);par.position.y=top+.3;grp.add(par);const inner=new T3.Mesh(new T3.BoxGeometry(o.w-.5,1.1,o.d-.5),roofTop);inner.position.y=top+.36;grp.add(inner);
    const nt=Math.max(2,Math.round(o.w/18));for(let k=0;k<nt;k++){const tk=new T3.Mesh(new T3.CylinderGeometry(.75,.75,1.6,16),MAT.tank);tk.position.set(-o.w/2+o.w*(k+.5)/nt,top+1.6,-o.d/2+1.6);grp.add(tk)}
    const stair=new T3.Mesh(new T3.BoxGeometry(4,2.8,4),MAT.wall);stair.position.set(o.w*.3,top+1.4,0);grp.add(stair)}
  // entrance porch facing +z
  const pw=Math.min(12,o.w*.3),pd=3.2;const slab=new T3.Mesh(new T3.BoxGeometry(pw,.35,pd),MAT.white);slab.position.set(0,top>8?7.35:3.95,o.d/2+pd/2);grp.add(slab);
  const ph=slab.position.y;for(const k of[-1,1]){const col=new T3.Mesh(new T3.CylinderGeometry(.25,.25,ph,12),MAT.white);col.position.set(k*(pw/2-.5),ph/2,o.d/2+pd-.4);grp.add(col)}
  const door=new T3.Mesh(new T3.BoxGeometry(pw*.42,2.8,.15),new T3.MeshStandardMaterial({color:'#4a2f1e',roughness:.6}));door.position.set(0,2.1,o.d/2+.05);grp.add(door);
  for(let s=0;s<3;s++){const st=new T3.Mesh(new T3.BoxGeometry(pw*.7,.18,.45),MAT.concrete);st.position.set(0,.09+s*.2,o.d/2+pd+.9-s*.45);grp.add(st)}
  if(o.sign){const t=new T3.Mesh(new T3.PlaneGeometry(pw*.95,pw*.95/4),new T3.MeshStandardMaterial({map:textTex(o.sign,{size:80}),roughness:.6}));t.position.set(0,ph+1.1,o.d/2+pd+.01);grp.add(t)}
  grp.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}});
  collideBox(o.x,o.z,o.w+.8,o.d+.8,ry,top+8);FEAT.push({t:'bld',x:o.x,z:o.z,w:o.w,d:o.d,ry,c:o.roof||'#9a9a96',name:o.name});return grp}

/* ---- trees: instanced wood + instanced alpha leaf cards ---- */
function chinarWoodGeo(){const R=rng(77),items=[];const cyl=(r0,r1,l,seg=7)=>new T3.CylinderGeometry(r1,r0,l,seg,1,true).translate(0,l/2,0);
  items.push({g:cyl(.62,.42,4.4,10)});
  for(let k=0;k<6;k++){const a=k/6*Math.PI*2+R()*.5,tilt=.55+R()*.35,L=4+R()*2.2;const m=M4().makeTranslation(0,3.6+R()*.8,0).multiply(M4().makeRotationY(a)).multiply(M4().makeRotationZ(tilt));
    items.push({g:cyl(.36,.16,L),m});const end=new V3(0,L,0).applyMatrix4(m);
    for(let q=0;q<2;q++){const m2=M4().makeTranslation(end.x,end.y,end.z).multiply(M4().makeRotationY(a+(q-.5)*1.1)).multiply(M4().makeRotationZ(tilt*.5+R()*.4));items.push({g:cyl(.15,.05,2.4+R()*1.6,5),m:m2})}}
  return merge(items)}
function pineGeo(){const items=[{g:new T3.CylinderGeometry(.18,.32,3,7).translate(0,1.5,0),c:[.45,.35,.28]}];for(let k=0;k<5;k++){const r=3.2-k*.55,h=3.4;items.push({g:new T3.ConeGeometry(r,h,9).translate(0,2.6+k*2.1+h/2,0),c:[.16+k*.01,.3+k*.02,.2]})}return merge(items)}
const TREE_COLORS={chinar:{spring:['#9cc95a','#b5d877','#88bb4c'],summer:['#3f7a2e','#4f8a35','#36692a'],autumn:['#d8452a','#e8662c','#c23324','#f08c3a','#b8302a','#e9a53c']},
  poplar:{spring:['#a8cf6a','#bad97f'],summer:['#5c8f3a','#6a9a42'],autumn:['#e7c13c','#d9a92e','#c99a2a']},
  plum:{spring:['#6b2f45','#7a3550','#5a2a3a'],summer:['#5a2a3a','#4a2030','#6b2f45'],autumn:['#7a2a2a','#8a3a2a','#5a2a3a']}};
function forest(list){const R=rng(1234);const kinds={chinar:[],poplar:[],pine:[],plum:[]};for(const t of list)(kinds[t.k]||kinds.chinar).push(t);
  const leafMat=(tex)=>{const m=new T3.MeshStandardMaterial({map:tex,alphaTest:.42,side:T3.DoubleSide,roughness:.85});return m};
  const card=new T3.PlaneGeometry(1,1);const dummy=new T3.Object3D();
  const plant=(arr,woodGeo,woodMat,leafTex,cardsPer,shape,kind)=>{if(!arr.length)return;
    const wood=new T3.InstancedMesh(woodGeo,woodMat,arr.length);arr.forEach((t,i)=>{dummy.position.set(t.x,MAP.height(t.x,t.z)-.2,t.z);dummy.rotation.set(0,R()*6.28,0);dummy.scale.setScalar(t.s);dummy.updateMatrix();wood.setMatrixAt(i,dummy.matrix);COLL.push({cx:t.x,cz:t.z,r:.7*t.s})});
    add(wood,true,true);if(!leafTex)return;
    const lm=leafMat(leafTex);const leaves=new T3.InstancedMesh(card,lm,arr.length*cardsPer);leaves.customDepthMaterial=new T3.MeshDepthMaterial({depthPacking:T3.RGBADepthPacking,map:leafTex,alphaTest:.42});
    let n=0;for(const t of arr){const gy=MAP.height(t.x,t.z);for(let k=0;k<cardsPer;k++){const p=shape(R);dummy.position.set(t.x+p[0]*t.s,gy+p[1]*t.s,t.z+p[2]*t.s);dummy.rotation.set(R()*6.28,R()*6.28,R()*6.28);dummy.scale.setScalar(p[3]*t.s);dummy.updateMatrix();leaves.setMatrixAt(n++,dummy.matrix)}}
    add(leaves,true,true);
    SEASONAL.push(season=>{leaves.visible=season!=='winter';if(season==='winter')return;const pal=TREE_COLORS[kind][season];const c=new T3.Color();const RR=rng(5);
      for(let i=0;i<leaves.count;i++){c.set(pal[(RR()*pal.length)|0]);const l=.82+RR()*.3;c.multiplyScalar(l);leaves.setColorAt(i,c)}leaves.instanceColor.needsUpdate=true})};
  const shell=(rx,ry,rz,cy,sz)=>R=>{let x,y,z;do{x=R()*2-1;y=R()*2-1;z=R()*2-1}while(x*x+y*y+z*z>1);const k=Math.pow(x*x+y*y+z*z,.15)/Math.sqrt(x*x+y*y+z*z||1);return[x*k*rx,cy+y*k*ry,z*k*rz,sz*(.7+R()*.6)]};
  plant(kinds.chinar,chinarWoodGeo(),MAT.bark,TEX.chinarLeaf,LOW?140:260,shell(5.6,3.4,5.6,8.4,2.6),'chinar');
  plant(kinds.poplar,new T3.CylinderGeometry(.12,.3,15,6).translate(0,7.5,0),MAT.bark,TEX.poplarLeaf,LOW?70:110,shell(1.6,6.5,1.6,9.5,2.3),'poplar');
  plant(kinds.plum,chinarWoodGeo(),MAT.bark,TEX.chinarLeaf,LOW?120:220,shell(5.6,3.4,5.6,8.2,2.3),'plum');
  if(kinds.pine.length){const pm=new T3.MeshStandardMaterial({vertexColors:true,roughness:.95});plant(kinds.pine,pineGeo(),pm,null,0,null,'pine');
    SEASONAL.push(s=>{pm.color.set(s==='winter'?'#e8eef2':'#ffffff')})}}

/* ---- grass tufts and flowers ---- */
function scatter(rects,count,tex,size,colorFn,season){const geo=merge([{g:new T3.PlaneGeometry(1,1).translate(0,.5,0)},{g:new T3.PlaneGeometry(1,1).translate(0,.5,0),m:M4().makeRotationY(Math.PI/2)}]);
  const mat=new T3.MeshStandardMaterial({map:tex,alphaTest:.4,side:T3.DoubleSide,roughness:.9});const im=new T3.InstancedMesh(geo,mat,count);const d=new T3.Object3D(),R=rng(count+7);
  const area=rects.reduce((a,r)=>a+r.w*r.d,0);let n=0;for(const r of rects){const k=Math.round(count*r.w*r.d/area);for(let i=0;i<k&&n<count;i++){const x=r.x+(R()-.5)*r.w,z=r.z+(R()-.5)*r.d;d.position.set(x,MAP.height(x,z),z);d.rotation.y=R()*3;const s=size*(.6+R()*.8);d.scale.set(s,s*(.8+R()*.5),s);d.updateMatrix();im.setMatrixAt(n++,d.matrix)}}
  im.count=n;add(im,false,true);SEASONAL.push(s=>{const c=colorFn(s);im.visible=!!c;if(c)mat.color.set(c)});return im}

/* ---- props ---- */
const glowTex=canvasTex(64,64,(g)=>{const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,220,150,1)');gr.addColorStop(.3,'rgba(255,200,120,.35)');gr.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=gr;g.fillRect(0,0,64,64)});
const glowMat=new T3.SpriteMaterial({map:glowTex,blending:T3.AdditiveBlending,depthWrite:false,transparent:true,opacity:0});
function lamps(points){const pole=new T3.InstancedMesh(new T3.CylinderGeometry(.07,.11,6,8).translate(0,3,0),MAT.darkMetal,points.length);const head=new T3.InstancedMesh(new T3.BoxGeometry(.9,.18,.35),MAT.bulb,points.length);const d=new T3.Object3D();
  points.forEach(([x,z],i)=>{const y=MAP.height(x,z);d.position.set(x,y,z);d.rotation.set(0,0,0);d.scale.set(1,1,1);d.updateMatrix();pole.setMatrixAt(i,d.matrix);d.position.set(x+.35,y+6,z);d.updateMatrix();head.setMatrixAt(i,d.matrix);
    const s=new T3.Sprite(glowMat);s.position.set(x+.35,y+5.9,z);s.scale.set(5,5,5);WORLD.add(s)});add(pole);add(head,false,false)}
function wall(x0,z0,x1,z1,h=2.2,gaps=[]){const L=Math.hypot(x1-x0,z1-z0),a=Math.atan2(z1-z0,x1-x0);const segs=[];let s=0;for(const[g0,g1]of gaps.sort((p,q)=>p[0]-q[0])){segs.push([s,g0]);s=g1}segs.push([s,L]);
  for(const[a0,a1]of segs){if(a1-a0<.5)continue;const l=a1-a0,cx=x0+Math.cos(a)*(a0+l/2),cz=z0+Math.sin(a)*(a0+l/2);const m=add(new T3.Mesh(boxUV(new T3.BoxGeometry(l,h,.45),l,h,.45,3.2,3.2),MAT.brick));m.position.set(cx,MAP.height(cx,cz)+h/2,cz);m.rotation.y=-a;
    const cap=add(new T3.Mesh(new T3.BoxGeometry(l,.15,.6),MAT.white));cap.position.set(cx,m.position.y+h/2+.07,cz);cap.rotation.y=-a;
    const sw=Math.abs(Math.cos(a))>.5;COLL.push(sw?{x0:cx-l/2,x1:cx+l/2,z0:cz-.4,z1:cz+.4,h:h+.2}:{x0:cx-.4,x1:cx+.4,z0:cz-l/2,z1:cz+l/2,h:h+.2})}}
function gate(x,z,ry,lines,width=12){const g=new T3.Group();g.position.set(x,MAP.height(x,z),z);g.rotation.y=ry;WORLD.add(g);
  for(const k of[-1,1]){const p=new T3.Mesh(boxUV(new T3.BoxGeometry(1.6,7,1.6),1.6,7,1.6,3.2,3.2),MAT.brick);p.position.set(k*(width/2+.8),3.5,0);g.add(p);const c=new T3.Mesh(new T3.BoxGeometry(2,.4,2),MAT.white);c.position.set(k*(width/2+.8),7.2,0);g.add(c)}
  const beam=new T3.Mesh(new T3.BoxGeometry(width+3.2,2.2,.8),MAT.white);beam.position.y=6.1;g.add(beam);
  const sign=new T3.Mesh(new T3.PlaneGeometry(width+2.6,1.9),new T3.MeshStandardMaterial({map:textTex(lines,{w:1536,h:224,size:84,bg:'#1d3b2e'}),roughness:.5}));sign.position.set(0,6.1,.41);g.add(sign);const s2=sign.clone();s2.rotation.y=Math.PI;s2.position.z=-.41;g.add(s2);
  for(const k of[-1,1])for(let b=0;b<12;b++){const bar=new T3.Mesh(new T3.BoxGeometry(.06,2.4,.06),MAT.darkMetal);bar.position.set(k*(width/2+1.9+b*.28),1.3,-.6+k*.2);g.add(bar)}
  g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true}})}
function flat(x,z,w,d,mat,ry=0,lift=.04,feat){const m=add(new T3.Mesh(new T3.PlaneGeometry(w,d),mat),false,true);m.rotation.set(-Math.PI/2,0,ry);m.position.set(x,MAP.height(x,z)+lift,z);if(feat)FEAT.push({t:feat,x,z,w,d,ry});return m}
function surfaceTex(w,d,kind){const pw=Math.min(2048,Math.round(w*10)),ph=Math.min(2048,Math.round(d*10));return canvasTex(pw,ph,(g)=>{const s=pw/w;
  if(kind==='football'){for(let i=0;i<12;i++){g.fillStyle=i%2?'#6f9a46':'#7aa84f';g.fillRect(i*pw/12,0,pw/12+1,ph)}speckle(g,0,0,'#0000',0,0,1);
    g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=.12*s*1.2;const m=3*s;g.strokeRect(m,m,pw-2*m,ph-2*m);g.beginPath();g.moveTo(pw/2,m);g.lineTo(pw/2,ph-m);g.stroke();g.beginPath();g.arc(pw/2,ph/2,9*s,0,7);g.stroke();
    g.strokeRect(m,ph/2-20*s,16*s,40*s);g.strokeRect(pw-m-16*s,ph/2-20*s,16*s,40*s)}
  else if(kind==='court'){g.fillStyle='#2f5a7a';g.fillRect(0,0,pw,ph);g.fillStyle='#b5523a';g.fillRect(1.5*s,1.5*s,pw-3*s,ph-3*s);g.strokeStyle='#fff';g.lineWidth=.1*s;g.strokeRect(1.5*s,1.5*s,pw-3*s,ph-3*s);
    g.beginPath();g.moveTo(pw/2,1.5*s);g.lineTo(pw/2,ph-1.5*s);g.stroke();g.beginPath();g.arc(pw/2,ph/2,1.8*s,0,7);g.stroke();for(const x of[1.5*s,pw-1.5*s]){g.beginPath();g.arc(x,ph/2,6.7*s,-Math.PI/2,Math.PI/2,x>pw/2);g.stroke()}}})}
function court(x,z,ry,lift=.05){flat(x,z,30,17,new T3.MeshStandardMaterial({map:surfaceTex(30,17,'court'),roughness:.7,polygonOffset:true,polygonOffsetFactor:-5}),ry,lift,'court');
  for(const k of[-1,1]){const g=new T3.Group();g.position.set(x+Math.cos(ry)*k*13.6,MAP.height(x,z),z-Math.sin(ry)*k*13.6);g.rotation.y=ry+(k>0?Math.PI:0);WORLD.add(g);
    const p=new T3.Mesh(new T3.CylinderGeometry(.1,.1,3.4,8),MAT.darkMetal);p.position.set(-.6,1.7,0);g.add(p);const bb=new T3.Mesh(new T3.BoxGeometry(.08,1.05,1.8),MAT.white);bb.position.set(0,3.3,0);g.add(bb);
    const ring=new T3.Mesh(new T3.TorusGeometry(.23,.02,6,16),new T3.MeshStandardMaterial({color:'#e4602f'}));ring.rotation.x=Math.PI/2;ring.position.set(.3,3.05,0);g.add(ring);g.traverse(m=>{if(m.isMesh)m.castShadow=true})}}
function goalPosts(x,z,ry,w){for(const k of[-1,1]){const g=new T3.Group();g.position.set(x+Math.cos(ry)*k*w/2,MAP.height(x,z),z-Math.sin(ry)*k*w/2);g.rotation.y=ry;WORLD.add(g);
  for(const s of[-1,1]){const p=new T3.Mesh(new T3.CylinderGeometry(.06,.06,2.44,8),MAT.white);p.position.set(0,1.22,s*3.66);g.add(p)}const b=new T3.Mesh(new T3.CylinderGeometry(.06,.06,7.32,8),MAT.white);b.rotation.x=Math.PI/2;b.position.y=2.44;g.add(b);g.traverse(m=>{if(m.isMesh)m.castShadow=true})}}
function bench(x,z,ry){const g=new T3.Group();g.position.set(x,MAP.height(x,z),z);g.rotation.y=ry;WORLD.add(g);const wood=new T3.MeshStandardMaterial({color:'#7a4a2a',roughness:.8});
  const s=new T3.Mesh(new T3.BoxGeometry(1.8,.08,.45),wood);s.position.y=.45;g.add(s);const b=new T3.Mesh(new T3.BoxGeometry(1.8,.4,.06),wood);b.position.set(0,.75,-.22);g.add(b);for(const k of[-1,1]){const l=new T3.Mesh(new T3.BoxGeometry(.06,.45,.45),MAT.darkMetal);l.position.set(k*.8,.22,0);g.add(l)}g.traverse(m=>{if(m.isMesh)m.castShadow=true})}
/* ---- cars on the highway ---- */
function traffic(x0,z0,x1,z1,n){const cols=['#c9ccd0','#e8e8e8','#1d1f22','#7a1f1f','#2b4a7a','#d7c9a8','#f2f2f2'];const L=Math.hypot(x1-x0,z1-z0),a=Math.atan2(z1-z0,x1-x0),dx=(x1-x0)/L,dz=(z1-z0)/L;const R=rng(n*13);
  for(let i=0;i<n;i++){const g=new T3.Group();const bm=new T3.MeshStandardMaterial({color:cols[i%cols.length],roughness:.25,metalness:.6});
    const body=new T3.Mesh(new T3.BoxGeometry(4.2,.75,1.8),bm);body.position.y=.65;g.add(body);const cab=new T3.Mesh(new T3.BoxGeometry(2.3,.65,1.65),new T3.MeshStandardMaterial({color:'#1a2228',roughness:.1,metalness:.5}));cab.position.set(-.2,1.3,0);g.add(cab);
    for(const[wx,wz]of[[1.35,.85],[1.35,-.85],[-1.35,.85],[-1.35,-.85]]){const wh=new T3.Mesh(new T3.CylinderGeometry(.34,.34,.25,12),MAT.tank);wh.rotation.x=Math.PI/2;wh.position.set(wx,.34,wz);g.add(wh)}
    const hl=new T3.Mesh(new T3.BoxGeometry(.05,.15,1.4),MAT.bulb);hl.position.set(2.11,.75,0);g.add(hl);g.traverse(m=>{if(m.isMesh)m.castShadow=true});WORLD.add(g);
    const dir=i%2?1:-1,lane=dir*1.9,sp=11+R()*7;let s=R()*L;ANIM.push(dt=>{s=(s+dt*sp*dir+L)%L;const x=x0+dx*s-dz*lane,z=z0+dz*s+dx*lane;g.position.set(x,MAP.height(x,z),z);g.rotation.y=-a+(dir<0?Math.PI:0)})}}
</script>
