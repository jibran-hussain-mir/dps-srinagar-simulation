<script>
/* ================= W2b · real-footprint builders (OSM polygons) ================= */
function polyArea(p){let a=0;for(let i=0;i<p.length;i++){const q=p[i],r=p[(i+1)%p.length];a+=q[0]*r[1]-r[0]*q[1]}return a/2}
function ringClean(p){let q=p.slice();if(q.length>1&&q[0][0]===q[q.length-1][0]&&q[0][1]===q[q.length-1][1])q.pop();if(polyArea(q)<0)q.reverse();return q}
function dp(p,tol){if(p.length<5)return p;const keep=new Array(p.length).fill(false);keep[0]=true;keep[p.length-1]=true;
  (function rec(a,b){let md=0,mi=-1;const[x1,z1]=p[a],[x2,z2]=p[b],L=Math.hypot(x2-x1,z2-z1)||1;for(let i=a+1;i<b;i++){const d=Math.abs((x2-x1)*(z1-p[i][1])-(x1-p[i][0])*(z2-z1))/L;if(d>md){md=d;mi=i}}if(md>tol){keep[mi]=true;rec(a,mi);rec(mi,b)}})(0,p.length-1);
  return p.filter((_,i)=>keep[i])}
function simplifyRing(p,tol){const q=ringClean(p);let far=0,fi=0;for(let i=1;i<q.length;i++){const d=Math.hypot(q[i][0]-q[0][0],q[i][1]-q[0][1]);if(d>far){far=d;fi=i}}
  const a=dp(q.slice(0,fi+1),tol),b=dp(q.slice(fi).concat([q[0]]),tol);return ringClean(a.slice(0,-1).concat(b.slice(0,-1)))}
function edgeN(p,i){const a=p[i],b=p[(i+1)%p.length],dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1;return[dz/L,-dx/L]}  // outward for CCW-positive rings
function offsetRing(p,d,lim=.35){const n=p.length;return p.map((v,i)=>{const n1=edgeN(p,(i-1+n)%n),n2=edgeN(p,i);let k=1+n1[0]*n2[0]+n1[1]*n2[1];k=Math.max(k,lim);return[v[0]+d*(n1[0]+n2[0])/k,v[1]+d*(n1[1]+n2[1])/k]})}
function ringOK(p,q){if(polyArea(q)<=0)return false;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],c=q[i],e=q[(i+1)%q.length];if((b[0]-a[0])*(e[0]-c[0])+(b[1]-a[1])*(e[1]-c[1])<=0)return false}return true}
function pip(x,z,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const a=p[i],b=p[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function segDist(x,z,a,b){const dx=b[0]-a[0],dz=b[1]-a[1],L2=dx*dx+dz*dz||1;const t=clamp(((x-a[0])*dx+(z-a[1])*dz)/L2,0,1);return Math.hypot(x-a[0]-dx*t,z-a[1]-dz*t)}
/* flat polygon surface at terrain height */
function polyGeo(p,y,uvs=1){const v2=p.map(q=>new T3.Vector2(q[0],q[1]));const tris=T3.ShapeUtils.triangulateShape(v2,[]);const pos=[],uv=[],nor=[];
  for(const t of tris)for(const k of[t[0],t[2],t[1]]){const q=p[k];pos.push(q[0],typeof y==='function'?y(q[0],q[1]):y,q[1]);uv.push(q[0]/uvs,q[1]/uvs);nor.push(0,1,0)}
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T3.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));return g}
function polyFlat(p,mat,lift=.04,uvs=1,feat,col){const q=ringClean(p);const m=add(new T3.Mesh(polyGeo(q,(x,z)=>MAP.height(x,z)+lift,uvs),mat),false,true);if(feat)FEAT.push({t:'poly',pts:q,c:col||'#888',k:feat});return m}
/* walls of an arbitrary ring, u in metres along the perimeter; wound outward so the front face carries the outward normal (else sunlit walls render as shade and shaded walls as sun) */
function wallGeo(p,y0,y1,tw,th,vOff=0,uAt=null){const pos=[],uv=[],nor=[];let s=0;   /* uAt: optional start distance per edge, so a reshaped ring keeps another ring's texture phase */
  for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=edgeN(p,i);if(uAt)s=uAt[i];const u0=s/tw,u1=(s+L)/tw,v0=vOff,v1=vOff+(y1-y0)/th;s+=L;
    const P=[[a[0],y0,a[1],u0,v0],[b[0],y0,b[1],u1,v0],[b[0],y1,b[1],u1,v1],[a[0],y1,a[1],u0,v1]];for(const k of[0,2,1,0,3,2]){const q=P[k];pos.push(q[0],q[1],q[2]);uv.push(q[3],q[4]);nor.push(n[0],0,n[1])}}
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T3.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));return g}
/* hipped roof over any footprint: eave ring -> inset ridge ring -> flat cap */
function hipRoof(p,y,over,maxIn,pitch){const eave=offsetRing(p,over,1);let d=maxIn,inner=null;for(let k=0;k<5;k++){const q=offsetRing(p,-d);if(ringOK(p,q)){inner=q;break}d*=.6}
  const rise=inner?(d+over)*pitch:0;const pos=[],uv=[];
  if(inner){for(let i=0;i<p.length;i++){const j=(i+1)%p.length,a=eave[i],b=eave[j],c=inner[j],e=inner[i];const L=Math.hypot(b[0]-a[0],b[1]-a[1]),sl=Math.hypot(d+over,rise);
      const P=[[a[0],y,a[1],0,0],[b[0],y,b[1],L/2,0],[c[0],y+rise,c[1],L/2,sl/2],[e[0],y+rise,e[1],0,sl/2]];for(const k of[0,1,2,0,2,3]){const q=P[k];pos.push(q[0],q[1],q[2]);uv.push(q[3],q[4])}}}
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));g.computeVertexNormals();
  return{slopes:g,cap:polyGeo(inner||p,y+rise,2),top:y+rise,inner:inner||p,ok:!!inner,eave,rise}}
const solarTex=canvasTex(256,256,(g)=>{g.fillStyle='#15233c';g.fillRect(0,0,256,256);for(let y=0;y<256;y+=32)for(let x=0;x<256;x+=21){const gr=g.createLinearGradient(x,y,x+21,y+32);gr.addColorStop(0,'#2b4a7a');gr.addColorStop(1,'#1a2c4c');g.fillStyle=gr;g.fillRect(x+1,y+1,19,30)}});
const MAT_SOLAR=new T3.MeshStandardMaterial({map:solarTex,roughness:.36,metalness:.45,polygonOffset:true,polygonOffsetFactor:-3});
/* solar arrays read off the Google satellite (Dec 2026). Panels ~1 x 1.6 m: UVs in metres / (12.5, 13.6) so the texture's cells come out panel-sized.
   slopeSolar: on a hip slope - the slope of the eave edge nearest s.at, from s.f0..s.f1 along that edge and s.v0..s.v1 from the eave (0) up to the ridge line (1).
   solarPatch: a flat array over a footprint polygon at height y.  solarPlane: a w x d array lying flat (rotate it onto a slope yourself). */
function slopeSolar(r,y,s){const E=r.eave,I=r.inner,n=E.length;let bi=0,bd=1e9;for(let i=0;i<n;i++){const d=segDist(s.at[0],s.at[1],E[i],E[(i+1)%n]);if(d<bd){bd=d;bi=i}}
  const a=E[bi],b=E[(bi+1)%n],c=I[(bi+1)%n],e=I[bi],lp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],P=(u,v)=>{const q=lp(lp(a,b,u),lp(e,c,u),v);return[q[0],y+r.rise*v+.1,q[1]]};
  const df=(k,d)=>s[k]===undefined?d:s[k],f0=df('f0',.04),f1=df('f1',.96),v0=df('v0',.1),v1=df('v1',.92);
  // UVs by true distances (along the eave, and up the slope) so the trapezoids of a hip slope don't shear the panel grid
  const EL=Math.hypot(b[0]-a[0],b[1]-a[1]),ed=[(b[0]-a[0])/EL,(b[1]-a[1])/EL],run=Math.abs((e[0]-a[0])*ed[1]-(e[1]-a[1])*ed[0]),SL=Math.hypot(run,r.rise);
  const Q=[P(f0,v0),P(f1,v0),P(f1,v1),P(f0,v1)],VS=[v0,v0,v1,v1],UV=Q.map((q,k)=>[((q[0]-a[0])*ed[0]+(q[2]-a[1])*ed[1])/12.5,VS[k]*SL/13.6]),pos=[],uv=[];
  for(const k of[0,2,1,0,3,2]){pos.push(...Q[k]);uv.push(...UV[k])}
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));g.computeVertexNormals();const m=new T3.Mesh(g,MAT_SOLAR);m.castShadow=m.receiveShadow=true;return m}
function solarPatch(p,y){const m=new T3.Mesh(polyGeo(p,y,1),MAT_SOLAR);const uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/12.5,uv.getY(i)/13.6);m.receiveShadow=true;return m}
function solarPlane(w,d){const g=new T3.PlaneGeometry(w,d);g.rotateX(-Math.PI/2);const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*w/12.5,uv.getY(i)*d/13.6);const m=new T3.Mesh(g,MAT_SOLAR);m.castShadow=m.receiveShadow=true;return m}
const MAT_SKY=new T3.MeshStandardMaterial({color:'#c9d3d8',roughness:.3,metalness:.4});
/* building from a real footprint */
function polyBuilding(o){const p=o.simplify===false?ringClean(o.poly):simplifyRing(o.poly,o.tol||1.2);const fh=3.5,bodyH=(o.floors||3)*fh,tmin=Math.min(...p.map(q=>MAP.height(q[0],q[1]))),base=(o.y!==undefined?o.y:tmin)+(o.raise||0);
  const fac=facadeMat(o.style||'dps');const g=new T3.Group();g.position.y=base;WORLD.add(g);
  const pl=new T3.Mesh(wallGeo(offsetRing(p,.35),Math.min(-.5,tmin-base-.5),.7,4,2),MAT.concrete);g.add(pl);const plTop=new T3.Mesh(polyGeo(offsetRing(p,.35),.7),MAT.concrete);g.add(plTop);
  const gp=o.gfCut?o.gfCut(p):null;   /* gfCut: the ground floor on its own outline (e.g. recessed behind pillars), the upper floors on p */
  const w=new T3.Mesh(wallGeo(p,gp?.7+fh:.7,.7+bodyH,FACADE_TILE.w,FACADE_TILE.h*(fh*3/FACADE_TILE.h),gp?1/3:0),fac);g.add(w);
  if(gp){const cum=[0];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];cum.push(cum[i]+Math.hypot(b[0]-a[0],b[1]-a[1]))}
    const sOf=q=>{let best=1e9,sv=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],ex=b[0]-a[0],ez=b[1]-a[1],L2=ex*ex+ez*ez||1,t=Math.max(0,Math.min(1,((q[0]-a[0])*ex+(q[1]-a[1])*ez)/L2)),d=Math.hypot(a[0]+ex*t-q[0],a[1]+ez*t-q[1]);if(d<best){best=d;sv=cum[i]+t*Math.sqrt(L2)}}return sv};
    g.add(new T3.Mesh(wallGeo(gp,.7,.7+fh,FACADE_TILE.w,FACADE_TILE.h*(fh*3/FACADE_TILE.h),0,gp.map(sOf)),fac))}
  const top=.7+bodyH;
  if(o.roof==='flat'){const par=new T3.Mesh(wallGeo(offsetRing(p,.15),top,top+1,4,2),MAT.wall);g.add(par);const c=new T3.Mesh(polyGeo(p,top+.2,2),new T3.MeshStandardMaterial({color:'#8a8a84',roughness:.95}));g.add(c);
    if(o.solar)g.add(solarPatch(offsetRing(p,-1.5),top+.6))}
  else{const rm=o.tile?tileRoofMat(o.roof,.42,.42):roofMat(o.roof||'#a8402f');const r=hipRoof(o.roofPoly?ringClean(o.roofPoly):p,top,o.over||.6,o.inset||4.2,o.pitch||.3);   /* roofPoly: a roof footprint larger than the walls (e.g. over an open veranda) */g.add(new T3.Mesh(r.slopes,rm));const cap=new T3.Mesh(r.cap,rm);g.add(cap);
    const ring=new T3.Mesh(wallGeo(offsetRing(p,.55,1),top-.3,top,4,1),MAT.trim);g.add(ring);
    if(o.solar&&r.ok){const sp=offsetRing(r.inner,-.6);if(ringOK(r.inner,sp))g.add(solarPatch(sp,r.top+.08))}
    if(o.solarSlopes&&r.ok)for(const s of o.solarSlopes)g.add(slopeSolar(r,top,s));
    if(o.solarPatch)for(const q of o.solarPatch(p))g.add(solarPatch(q,r.top+.2));
    if(o.skylight&&r.ok){const sp=offsetRing(r.inner,-2.5);if(ringOK(r.inner,sp)){const s=new T3.Mesh(polyGeo(sp,r.top+.05,2),MAT_SKY);g.add(s)}}}
  for(const t of o.towers||[])tower(g,t[0],t[1],top+1.6,t[2]||3.2);
  if(o.entrance){let bi=0,bd=1e9;for(let i=0;i<p.length;i++){const dd=segDist(o.entrance[0],o.entrance[1],p[i],p[(i+1)%p.length]);if(dd<bd){bd=dd;bi=i}}entrance(g,p,bi,o.sign)}
  g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;for(const mt of[].concat(m.material))mt.side=T3.DoubleSide}});
  COLL.push({poly:gp||p,h:base+top+8});FEAT.push({t:'poly',pts:p,c:o.mapc||o.roof||'#9a9a96',k:'bld',name:o.name});return{g,p,top:base+top}}
function tower(g,x,z,h,r){const geo=new T3.CylinderGeometry(r,r,h,24,1,true);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*2*Math.PI*r/3.2,uv.getY(i)*h/3.2);
  const c=new T3.Mesh(geo,MAT.brick);c.position.set(x,h/2,z);g.add(c);for(let f=1;f<h/3.5;f++){const band=new T3.Mesh(new T3.CylinderGeometry(r+.05,r+.05,.35,24,1,true),MAT.trim);band.position.set(x,f*3.5+.5,z);g.add(band)}
  const slit=new T3.Mesh(new T3.BoxGeometry(.8,h-3,.2),new T3.MeshStandardMaterial({color:'#3b4a55',roughness:.2,metalness:.4}));slit.position.set(x,h/2+.5,z+r-.02);g.add(slit);
  const capR=new T3.Mesh(new T3.ConeGeometry(r+.6,2.4,24),roofMat('#8f3026'));capR.position.set(x,h+1.2,z);g.add(capR);COLL.push({cx:x,cz:z,r:r+.2})}
function entrance(g,p,i,sign){const a=p[i],b=p[(i+1)%p.length],n=edgeN(p,i),mx=(a[0]+b[0])/2,mz=(a[1]+b[1])/2,ang=Math.atan2(n[0],n[1]),L=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const e=new T3.Group();e.position.set(mx,0,mz);e.rotation.y=ang;g.add(e);const W=Math.min(16,L*.8);
  for(let s=0;s<7;s++){const st=new T3.Mesh(new T3.BoxGeometry(W-s*.2,.18,.42),new T3.MeshStandardMaterial({color:'#9c9890',roughness:.9}));st.position.set(0,.09+s*.18,3.4-s*.42);e.add(st)}
  const land=new T3.Mesh(new T3.BoxGeometry(W,1.3,1.6),MAT.concrete);land.position.set(0,.65,.8);e.add(land);
  const can=new T3.Mesh(new T3.BoxGeometry(W*.8,.3,3.4),MAT.white);can.position.set(0,4.1,1.6);e.add(can);for(const k of[-1,1]){const c=new T3.Mesh(new T3.BoxGeometry(.5,3.9,.5),MAT.white);c.position.set(k*(W*.4-.4),2.1,3.1);e.add(c)}
  if(sign){const t=new T3.Mesh(new T3.PlaneGeometry(W*.95,1.25),new T3.MeshStandardMaterial({map:textTex(sign,{w:1600,h:160,size:92,bg:'#1f6b55',fg:'#ffffff',font:'Figtree',border:null}),roughness:.5}));t.position.set(0,4.95,.06);e.add(t)}
  const door=new T3.Mesh(new T3.BoxGeometry(W*.42,2.7,.1),new T3.MeshStandardMaterial({color:'#5a3520',roughness:.55}));door.position.set(0,2.65,.04);e.add(door);
  const hedge=new T3.MeshStandardMaterial({color:'#3f7a34',roughness:.95});for(const k of[-1,1]){for(let s=0;s<3;s++){const hb=new T3.Mesh(new T3.SphereGeometry(1.2-s*.15,12,10),hedge);hb.scale.set(1,1.15,1);hb.position.set(k*(W/2+1.6+s*2.2),1.1,1.5+s*.6);e.add(hb)}}}
/* walls along any line: <=4 m instanced pieces, openings at gap points [x,z,r] */
function segWall(pts,h=2.3,closed=false,gapPts=[]){const P=closed?pts.concat([pts[0]]):pts;const pieces=[];
  for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<.3)continue;const n=Math.ceil(L/4);
    for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n,x0=lerp(a[0],b[0],t0),z0=lerp(a[1],b[1],t0),x1=lerp(a[0],b[0],t1),z1=lerp(a[1],b[1],t1),cx=(x0+x1)/2,cz=(z0+z1)/2;
      if(gapPts.some(g=>Math.hypot(cx-g[0],cz-g[1])<g[2]))continue;pieces.push([cx,cz,L/n,Math.atan2(b[1]-a[1],b[0]-a[0])]);COLL.push({seg:[x0,z0,x1,z1],r:.3,h:MAP.height(cx,cz)+h})}}
  const geo=new T3.BoxGeometry(1,1,1);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*1.25,uv.getY(i)*h/3.2);
  const wim=new T3.InstancedMesh(geo,MAT.brick,pieces.length),cim=new T3.InstancedMesh(new T3.BoxGeometry(1,1,1),MAT.white,pieces.length);const d=new T3.Object3D();
  pieces.forEach(([cx,cz,l,ang],i)=>{const y=MAP.height(cx,cz);d.position.set(cx,y+h/2,cz);d.rotation.set(0,-ang,0);d.scale.set(l+.05,h,.4);d.updateMatrix();wim.setMatrixAt(i,d.matrix);
    d.position.y=y+h+.07;d.scale.set(l+.12,.14,.55);d.updateMatrix();cim.setMatrixAt(i,d.matrix)});add(wim);add(cim)}
/* roads as ribbons on the terrain: subdivided to follow the ground, batched per material */
function densify(pts,step){const out=[pts[0]];for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/step));for(let k=1;k<=n;k++)out.push([lerp(a[0],b[0],k/n),lerp(a[1],b[1],k/n)])}return out}
function ribbonGeo(pts0,w,lift){const pts=densify(pts0,6);if(pts.length<2)return null;const pos=[],uv=[],nor=[];let s=0;const side=[];
  for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];const dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz)||1;side.push([-dz/L*w/2,dx/L*w/2])}
  for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);const sa=side[i],sb=side[i+1];
    const Q=[[a[0]-sa[0],a[1]-sa[1],0,s],[a[0]+sa[0],a[1]+sa[1],1,s],[b[0]+sb[0],b[1]+sb[1],1,s+L],[b[0]-sb[0],b[1]-sb[1],0,s+L]];s+=L;
    for(const k of[0,1,2,0,2,3]){const q=Q[k];pos.push(q[0],MAP.height(q[0],q[1])+lift,q[1]);uv.push(q[2]*w/6,q[3]/6);nor.push(0,1,0)}}
  const g=new T3.BufferGeometry();g.setAttribute('position',new T3.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T3.Float32BufferAttribute(nor,3));g.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));return g}
function ribbon(pts,w,mat,lift=.05,feat){const g=ribbonGeo(pts,w,lift);if(!g)return;add(new T3.Mesh(g,mat),false,true);if(feat)FEAT.push({t:'line',pts,w,c:feat})}
function ribbons(list,mat){const items=[];for(const r of list){const g=ribbonGeo(r.p,r.w,r.lift);if(g)items.push({g});if(r.feat)FEAT.push({t:'line',pts:r.p,w:r.w,c:r.feat})}if(items.length)add(new T3.Mesh(merge(items),mat),false,true)}
/* DPS school buses (user photo, vlog 2:01): yellow midi bus with a big dark windscreen under a green board lettered DELHI PUBLIC SCHOOL SRINAGAR,
   a black front fascia with a chrome bar and corner headlamps, yellow bumper carrying the yellow registration plate, a yellow "DPS nn" route board
   inside the windscreen, a green band along both sides with the school's name in white, the door at the front on the left; some a deeper orange-yellow */
let BUS_TEX=null;
function busTex(){if(BUS_TEX)return BUS_TEX;const NAME='DELHI PUBLIC SCHOOL SRINAGAR',GRN='#12935e';
  const glass=(g,x,y,w,h)=>{const gr=g.createLinearGradient(x,y,x+w*.6,y+h);gr.addColorStop(0,'#5a6871');gr.addColorStop(.45,'#232c32');gr.addColorStop(1,'#14191d');g.fillStyle=gr;g.fillRect(x,y,w,h);
    g.fillStyle='rgba(255,255,255,.10)';g.beginPath();g.moveTo(x+w*.1,y);g.lineTo(x+w*.22,y);g.lineTo(x+w*.12,y+h);g.lineTo(x,y+h);g.closePath();g.fill()};
  const fit=(g,t,cx,cy,maxW,px)=>{g.font=`900 ${px}px Arial, sans-serif`;const s=Math.min(1,maxW/g.measureText(t).width);g.save();g.translate(cx,cy);g.scale(s,1);g.textAlign='center';g.textBaseline='middle';g.fillText(t,0,0);g.restore()};
  const atlas=canvasTex(2048,2048,(g,W,H)=>{g.clearRect(0,0,W,H);
    const sx=204.8,sy=512/2.55;   // sides: 10 m x 2.55 m (y .55-3.1); row 0 = left side (front at the right end), row 1 = right side (front at the left end)
    for(const row of[0,1]){const y0=row*512,Y=v=>y0+(3.1-v)*sy,X=m=>row===0?W-m*sx:m*sx;
      const rect=(m0,m1,v0,v1,fill)=>{const xa=X(m0),xb=X(m1),x=Math.min(xa,xb),w=Math.abs(xb-xa),y=Y(v1),h=Y(v0)-Y(v1);if(typeof fill==='function')fill(x,y,w,h);else{g.fillStyle=fill;g.fillRect(x,y,w,h)}};
      const b0=row===0?2.45:.05;rect(b0,9.95,1.32,1.78,GRN);g.fillStyle='#fff';fit(g,NAME,(X(b0)+X(9.95))/2,Y(1.55),Math.abs(X(9.95)-X(b0))*.86,74);
      rect(.2,1.35,1.92,2.88,(x,y,w,h)=>glass(g,x,y,w,h));
      for(let m=row===0?2.55:1.5;m+.95<=9.8;m+=1.08)rect(m,m+.98,1.92,2.88,(x,y,w,h)=>glass(g,x,y,w,h));
      if(row===0){rect(1.42,2.38,.72,2.9,'#2b2f33');rect(1.48,1.88,.8,2.84,(x,y,w,h)=>glass(g,x,y,w,h));rect(1.92,2.32,.8,2.84,(x,y,w,h)=>glass(g,x,y,w,h))}   // front door, left side
      rect(9.84,9.97,1.0,1.5,'#c0392b')}
    {const x0=0,y0=1024,fx=1024/2.45,fy=1024/2.55,X=m=>x0+m*fx,Y=v=>y0+(3.1-v)*fy,R=(a,b,c,d,f)=>{g.fillStyle=f;g.fillRect(X(a),Y(d),(b-a)*fx,(d-c)*fy)};   // front
      R(.08,2.37,2.77,3.06,GRN);g.fillStyle='#fff';fit(g,NAME,X(1.225),Y(2.915),2.12*fx,96);
      glass(g,X(.07),Y(2.73),2.31*fx,.95*fy);g.strokeStyle='#111';g.lineWidth=7;g.beginPath();g.moveTo(X(.35),Y(1.82));g.lineTo(X(1.05),Y(2.06));g.moveTo(X(1.3),Y(1.82));g.lineTo(X(2.0),Y(2.06));g.stroke();
      R(.06,2.39,1.12,1.74,'#1a1b1d');R(.25,2.2,1.38,1.46,'#c9cdd1');for(let v=1.18;v<1.36;v+=.05)R(.6,1.85,v,v+.02,'#3a3d42');for(let v=1.5;v<1.7;v+=.05)R(.6,1.85,v,v+.02,'#3a3d42');
      g.fillStyle='#d9dde0';g.beginPath();g.arc(X(1.225),Y(1.58),.07*fx,0,7);g.fill();
      for(const a of[.1,1.8]){R(a,a+.55,.8,1.12,'#141516');for(const k of[0,1]){g.fillStyle='#eef2f5';g.beginPath();g.arc(X(a+.15+k*.25),Y(.96),.1*fx,0,7);g.fill();g.fillStyle='#9aa3aa';g.beginPath();g.arc(X(a+.15+k*.25),Y(.96),.05*fx,0,7);g.fill()}
        R(a<1?a:a+.45,a<1?a+.1:a+.55,.82,.9,'#f39c12')}}
    {const x0=1024,y0=1024,fx=1024/2.45,fy=1024/2.55,X=m=>x0+m*fx,Y=v=>y0+(3.1-v)*fy,R=(a,b,c,d,f)=>{g.fillStyle=f;g.fillRect(X(a),Y(d),(b-a)*fx,(d-c)*fy)};   // rear
      glass(g,X(.18),Y(2.85),2.09*fx,.9*fy);R(.08,2.37,1.42,1.78,GRN);g.fillStyle='#fff';fit(g,NAME,X(1.225),Y(1.6),2.12*fx,84);for(const a of[.08,2.15])R(a,a+.22,.85,1.35,'#c0392b');R(.8,1.65,.88,1.06,'#1a1a1a')}});
  const L='ABCDEFGHJKLMNPRSTUVWXYZ',R9=rng(77);
  const plates=canvasTex(1024,2048,(g)=>{g.clearRect(0,0,1024,2048);g.textAlign='center';g.textBaseline='middle';
    for(let i=0;i<128;i++){const x=(i%8)*128,y=Math.floor(i/8)*64;g.fillStyle='#111';g.fillRect(x+2,y+2,124,60);g.fillStyle='#f5c518';g.fillRect(x+6,y+6,116,52);g.fillStyle='#111';g.font='900 34px Arial, sans-serif';g.fillText('DPS '+(i+1),x+64,y+33,108)}
    for(let i=0;i<64;i++){const x=(i%4)*256,y=1024+Math.floor(i/4)*64;g.fillStyle='#222';g.fillRect(x+2,y+2,252,60);g.fillStyle='#f2d23c';g.fillRect(x+5,y+5,246,54);g.fillStyle='#111';g.font='800 36px Arial, sans-serif';
      g.fillText('JK01'+L[Math.floor(R9()*L.length)]+L[Math.floor(R9()*L.length)]+' '+(1000+Math.floor(R9()*8999)),x+128,y+34,236)}});
  return BUS_TEX={atlas,plates}}
function busRP(w,h,x0,y0,wR,hR,SW=2048,SH=2048){const g=new T3.PlaneGeometry(w,h),uv=g.attributes.uv;for(let i=0;i<uv.count;i++){const u=uv.getX(i),v=uv.getY(i);uv.setXY(i,(x0+u*wR)/SW,1-(y0+(1-v)*hR)/SH)}return g}
function busGeo(){const Y=[1,.68,.02],K=[.06,.06,.065],G=[.55,.57,.6],Bx=(w,h,d,x,y,z,c)=>({g:new T3.BoxGeometry(w,h,d).translate(x,y,z),c});
  const it=[Bx(2.45,2.55,10,0,1.825,0,Y),Bx(2.3,.14,9.8,0,3.17,0,Y),Bx(2.47,.22,10.02,0,.66,0,K),Bx(2.5,.22,.18,0,.68,5.06,Y),Bx(2.5,.1,.2,0,.52,5.06,K),Bx(2.5,.32,.15,0,.7,-5.06,K)];
  for(const z of[3.2,-2.9]){it.push(Bx(2.47,.55,1.3,0,.82,z,K));for(const x of[-1.1,1.1]){it.push({g:new T3.CylinderGeometry(.5,.5,.3,16).rotateZ(Math.PI/2).translate(x,.5,z),c:K},{g:new T3.CylinderGeometry(.24,.24,.32,10).rotateZ(Math.PI/2).translate(x,.5,z),c:G})}}
  for(const s of[-1,1])it.push(Bx(.05,.05,.5,s*1.15,3.02,5.25,K),Bx(.08,.42,.2,s*1.2,2.74,5.48,K));return merge(it)}
function buses(list){if(!list.length)return;const TX=busTex(),n=list.length;
  const body=new T3.InstancedMesh(busGeo(),new T3.MeshStandardMaterial({vertexColors:true,roughness:.45,metalness:.2}),n);
  const deco=new T3.InstancedMesh(merge([{g:busRP(10,2.55,0,0,2048,512).rotateY(-Math.PI/2).translate(-1.229,1.825,0)},{g:busRP(10,2.55,0,512,2048,512).rotateY(Math.PI/2).translate(1.229,1.825,0)},
    {g:busRP(2.45,2.55,0,1024,1024,1024).translate(0,1.825,5.006)},{g:busRP(2.45,2.55,1024,1024,1024,1024).rotateY(Math.PI).translate(0,1.825,-5.006)}]),new T3.MeshStandardMaterial({map:TX.atlas,alphaTest:.5,roughness:.4,metalness:.1}),n);
  const d=new T3.Object3D(),col=new T3.Color(),pl=[];
  list.forEach(([x,z,yaw],i)=>{d.position.set(x,MAP.height(x,z),z);d.rotation.set(0,yaw,0);d.updateMatrix();body.setMatrixAt(i,d.matrix);deco.setMatrixAt(i,d.matrix);body.setColorAt(i,hash2(i,5,11)<.35?col.setRGB(1,.8,.62):col.setRGB(1,1,1));
    const num=(i*37)%120,pc=i%64,m=d.matrix.clone();
    pl.push({g:busRP(.42,.2,(num%8)*128,Math.floor(num/8)*64,128,64,1024,2048).translate(-.72,1.98,5.012),m},{g:busRP(.56,.13,(pc%4)*256,1024+Math.floor(pc/4)*64,256,64,1024,2048).translate(0,.68,5.157),m});
    const c=Math.cos(yaw),s=Math.sin(yaw);
    COLL.push({poly:[[x+(-1.3)*c+5.2*s,z-(-1.3)*s+5.2*c],[x+1.3*c+5.2*s,z-1.3*s+5.2*c],[x+1.3*c-5.2*s,z-1.3*s-5.2*c],[x-1.3*c-5.2*s,z+1.3*s-5.2*c]].reverse(),h:3.2})});
  body.instanceColor.needsUpdate=true;add(body,true,true);add(deco,false,true);add(new T3.Mesh(merge(pl),new T3.MeshStandardMaterial({map:TX.plates,alphaTest:.5,roughness:.5})),false,false)}
function busLine(a,b,n,face=0){const out=[],yaw=Math.atan2(b[0]-a[0],b[1]-a[1])+face;for(let i=0;i<n;i++){const t=n===1?.5:i/(n-1);out.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t),yaw])}return out}
/* neighbourhood houses placed along real streets */
function housesAlong(roads,avoid,seed){const R=rng(seed),spots=[];const segs=[];for(const r of roads)for(let i=0;i<r.p.length-1;i++)segs.push([r.p[i],r.p[i+1],r.w]);
  for(const r of roads){if(!['residential','unclassified','tertiary','service','secondary'].includes(r.k))continue;
    for(let i=0;i<r.p.length-1;i++){const a=r.p[i],b=r.p[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<4)continue;const ux=(b[0]-a[0])/L,uz=(b[1]-a[1])/L;
      for(let s=6;s<L;s+=12+R()*6)for(const side of[-1,1]){if(R()<.18)continue;const off=r.w/2+6+R()*3,x=a[0]+ux*s-uz*off*side,z=a[1]+uz*s+ux*off*side;
        if(Math.hypot(x,z)>1250||avoid(x,z))continue;let ok=true;for(const sg of segs){if(segDist(x,z,sg[0],sg[1])<sg[2]/2+4.2){ok=false;break}}if(!ok)continue;
        if(spots.some(q=>Math.abs(q[0]-x)<9&&Math.abs(q[1]-z)<9))continue;spots.push([x,z,Math.atan2(ux,uz)+(side>0?0:Math.PI)])}}}
  const roofs=['#3f6d55','#7a2f28','#2f5f8a','#6b6f73','#8a3a2c','#b9b9b4'];const walls=[[.89,.84,.74],[.74,.42,.32],[.92,.9,.86],[.82,.72,.6],[.78,.78,.76]];
  const geos=roofs.map((rc,i)=>{const c=new T3.Color(rc);const w=walls[i%walls.length];return merge([{g:new T3.BoxGeometry(9,6.6,8).translate(0,3.3,0),c:w},{g:new T3.BoxGeometry(9.2,.25,8.2).translate(0,3.4,0),c:[w[0]*.85,w[1]*.85,w[2]*.85]},{g:gableGeo(9,8,2.6,.7).translate(0,6.6,0),c:[c.r,c.g,c.b]},{g:gableEnds(9,8,2.6,.7).translate(0,6.6,0),c:w},
    {g:new T3.BoxGeometry(1.2,1.4,.06).translate(-2.4,4.6,4.02),c:[.25,.3,.35]},{g:new T3.BoxGeometry(1.2,1.4,.06).translate(2.4,4.6,4.02),c:[.25,.3,.35]},{g:new T3.BoxGeometry(1.2,1.4,.06).translate(2.4,1.6,4.02),c:[.25,.3,.35]},{g:new T3.BoxGeometry(1,2.1,.06).translate(-2.2,1.05,4.02),c:[.4,.26,.16]}])});
  const mat=new T3.MeshStandardMaterial({vertexColors:true,roughness:.8,side:T3.DoubleSide});const d=new T3.Object3D();const buckets=geos.map(()=>[]);spots.forEach((s,i)=>buckets[(R()*geos.length)|0].push(s));
  geos.forEach((g,gi)=>{const L=buckets[gi];if(!L.length)return;const im=new T3.InstancedMesh(g,mat,L.length);im.userData.nbHouse=1;L.forEach(([x,z,yaw],k)=>{d.position.set(x,MAP.height(x,z)-.1,z);d.rotation.set(0,yaw,0);const s=.85+R()*.4;d.scale.set(s,s*(R()<.35?1.35:1),s);d.updateMatrix();im.setMatrixAt(k,d.matrix)});add(im,true,true)});
  return spots}
</script>
