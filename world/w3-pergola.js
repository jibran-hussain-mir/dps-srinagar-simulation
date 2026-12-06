<script>
/* ================= W3pe · DPS the vine-covered pergola walk (partial fences twisted with bushes and trees) from the junior play area to the stadium's west stairs ================= */
function dpsPergolaWalk(){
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
   // ---- layout, read at run time from the shared contracts (DPS_POOL in w3-pool.js loads after this file, so it is looked up when the function runs)
   const PO=typeof DPS_POOL!=='undefined'?DPS_POOL:{poly:[[50,23],[72,23],[72,41],[50,41]],h:1.3};
   const ST=typeof DPS_STADIUM!=='undefined'?DPS_STADIUM:{O:[76.7,23],ex:[.998,-.062],L:35.47,D:37,westStairFoot:[74,19]};
   // the platform's north wall = the polygon edge whose outward normal points most to the north (-z); A = its west end, B = its east end
   const pp=PO.poly;let ar=0;for(let i=0;i<pp.length;i++){const a=pp[i],b=pp[(i+1)%pp.length];ar+=a[0]*b[1]-b[0]*a[1]}
   let A=null,B=null,best=-2;for(let i=0;i<pp.length;i++){const a=pp[i],b=pp[(i+1)%pp.length],[dx,,L]=unit(a,b);if(L<3)continue;const sc=ar>0?dx:-dx;if(sc>best){best=sc;[A,B]=a[0]<=b[0]?[a,b]:[b,a]}}
   const[dX,dZ,LAB]=unit(A,B),nX=dZ,nZ=-dX;   // d along the wall (east), n = its outward normal (north, away from the platform)
   const WP=(u,v)=>[A[0]+dX*u+nX*v,A[1]+dZ*u+nZ*v];   // wall frame: u east along the wall from its west end, v metres north of the wall face
   // ---- cross-section, measured from v3 11:14 (camera inside the walk, eye 1.6 m; offsets from the walk's vanishing lines, f-independent):
   //   wall | lower paved strip 0-2.1 | low rail at 2.12 | kerbed planters 2.15-3.2 with the south posts at 2.72 | walk to 4.8 | grass strip with the north posts at 5.47
   //   bays: a pinhole fit to the eight post feet/tops of the four arch pairs in v3 11:14 gives hfov 70, bay 5.45 m, span 2.69 m, posts 2.24 m (rms 3.4 px; wider lenses fit far worse)
   const S=5.4,HALF=1.8,VC=2.72+HALF,H=3.0,RA=.6;   // user: higher and wider than the first fit   // segmental arches rising .45 m over the span (v3 11:14)
   const O_RAIL=2.12-VC,O_PL0=2.15-VC,O_PL1=3.2-VC,O_WALK=HALF+.35,O_GR=HALF+1.65;   // offsets from the centreline (+ = north)
   // ---- route: the east run follows the wall to 2.5 m short of the platform's NE corner (v3 11:14: four arches ahead, the last ~2-3 m before the corner; v2 7:30);
   //   west of the platform it bends WNW along the lawn's edge in front of the South Block's NE court (v3 11:02, 10:30: round planters and big windows behind)
   const WD=[.959,.284],W0=[36.6-WD[1]*HALF,12.5+WD[0]*HALF];   // lawn-edge direction (east-going) and a point on the west run's centreline (north posts on the lawn edge)
   const E0=WP(0,VC);let uK=0;{const det=dX*(-WD[1])-dZ*(-WD[0]);if(Math.abs(det)>.05){const rx=W0[0]-E0[0],rz=W0[1]-E0[1];uK=(rx*(-WD[1])-rz*(-WD[0]))/det}}
   const uE=LAB-2.5;uK=Math.max(-9,Math.min(uK,LAB-9));const nE=Math.max(1,Math.round((uE-uK)/S));uK=uE-nE*S;const K=WP(uK,VC);   // whole bays back from the east end
   const nW=Math.floor(Math.max(0,(K[0]-21.9)/WD[0])/S),LW=nW*S;
   const ST8=[];   // stations W->E: {c:[x,z] centre, n:[x,z] north offset direction (scaled at the knee), d:[x,z] along}
   for(let i=nW;i>=1;i--){const t=LW*i/nW;ST8.push({c:[K[0]-WD[0]*t,K[1]-WD[1]*t],n:[WD[1],-WD[0]],d:WD,run:'W'})}
   {let bx=nX+(nW?WD[1]:nX),bz=nZ+(nW?-WD[0]:nZ);const bl=Math.hypot(bx,bz);bx/=bl;bz/=bl;const k=1/Math.max(.5,bx*nX+bz*nZ);ST8.push({c:K,n:[bx*k,bz*k],d:[dX,dZ],run:'K'})}
   for(let i=1;i<=nE;i++){const u=uK+(uE-uK)*i/nE;ST8.push({c:WP(u,VC),n:[nX,nZ],d:[dX,dZ],run:'E',u})}
   const at=(s,o)=>[s.c[0]+s.n[0]*o,s.c[1]+s.n[1]*o];
   // ---- steel: every bar of the frame goes into one instanced unit box (posts, arches, longitudinal rails, low rails)
   const BARS=[],bar=(a,b,t,c)=>BARS.push([a,b,t,c||0]);
   const archPt=(s,t)=>{const p=at(s,HALF*(2*t-1)),w=2*HALF,R=(w*w/4+RA*RA)/(2*RA),x=w*(t-.5);return[p[0],gy(s.c[0],s.c[1])+H+Math.sqrt(R*R-x*x)-(R-RA),p[1]]};
   const TL=[0,.25,.5,.75,1];   // longitudinals: the two post-top rails plus three over the arches (v3 11:14 shows the quarter and crown members converging)
   ST8.forEach((s,i)=>{const y0=gy(s.c[0],s.c[1]);
     for(const o of[-HALF,HALF]){const p=at(s,o);bar([p[0],y0-.05,p[1]],[p[0],y0+H+.04,p[1]],.085);COLL.push({cx:p[0],cz:p[1],r:.12})}
     for(let k=0;k<8;k++)bar(archPt(s,k/8),archPt(s,(k+1)/8),.06,1);
     if(i<ST8.length-1){const s2=ST8[i+1];for(const t of TL)bar(archPt(s,t),archPt(s2,t),t%1?.05:.07,2)}});
   // partial fence: a low two-rail pipe fence along the pool side of the east run, on the lower strip's kerb (v3 11:14 one rail ~.3 m; v3 11:06 two rails)
   {const RS=ST8.filter(s=>s.run==='E'&&s.u>-1.5);   /* only alongside the platform */for(let i=0;i<RS.length-1;i++){const a=at(RS[i],O_RAIL),b=at(RS[i+1],O_RAIL),ya=gy(a[0],a[1]),yb=gy(b[0],b[1]);
       for(const h of[.3,.62])bar([a[0],ya+h,a[1]],[b[0],yb+h,b[1]],.045,3);for(const f of[0,.5]){const x=a[0]+(b[0]-a[0])*f,z=a[1]+(b[1]-a[1])*f,y=gy(x,z);bar([x,y,z],[x,y+.66,z],.045,3)}
       COLL.push({seg:[a[0],a[1],b[0],b[1]],r:.12,h:ya+.7})}}
   {const geo=new T3.BoxGeometry(1,1,1),im=new T3.InstancedMesh(geo,M('#ffffff',.72,{metalness:.3}),BARS.length),dm=new T3.Object3D(),cc=new T3.Color(),R=rng(4711),up=new T3.Vector3(0,0,1),dv=new T3.Vector3();
     const tone=['#6b2828','#73302c','#622424','#6e2b29'];
     BARS.forEach(([a,b,t,c],i)=>{dv.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const L=dv.length();dm.position.set((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);dm.quaternion.setFromUnitVectors(up,dv.normalize());dm.scale.set(t,t,L+(c===1?.02:0));dm.updateMatrix();im.setMatrixAt(i,dm.matrix);
       cc.set(tone[(R()*4)|0]).multiplyScalar(.85+R()*.3);if(R()<.12)cc.lerp(new T3.Color('#8a4a32'),.4);im.setColorAt(i,cc)});   // oxblood paint, weathered and rust-streaked
     im.instanceColor.needsUpdate=true;add(im,true,true)}
   // ---- paving: the walk (cracked cement with expansion joints), the lower strip along the wall, the grass strip under the north posts
   const quad=(s1,s2,o0,o1,mat,lift,uv=1)=>polyFlat([at(s1,o0),at(s2,o0),at(s2,o1),at(s1,o1)],mat,lift,uv);
   const WT=canvasTex(256,256,(g,w,h)=>{const R=rng(31);g.fillStyle='#bdb9ae';g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const v=150+R()*70|0;g.fillStyle=`rgba(${v},${v-4},${v-12},.35)`;g.fillRect(R()*w,R()*h,1+R()*2,1+R()*2)}
     g.strokeStyle='rgba(70,64,56,.7)';g.lineWidth=3;for(const x of[2,128])g.strokeRect(x,-4,0,h+8);g.lineWidth=1.2;g.strokeStyle='rgba(80,72,64,.55)';for(let k=0;k<4;k++){let x=R()*w,y=R()*h;g.beginPath();g.moveTo(x,y);for(let j=0;j<8;j++){x+=(R()-.5)*30;y+=R()*16;g.lineTo(x,y)}g.stroke()}});
   const walkM=new T3.MeshStandardMaterial({map:WT,roughness:.92,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6});
   const lowM=M('#aaa69c',.92,{polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5}),grM=new T3.MeshStandardMaterial({map:TEX.grass,color:'#7f9a52',roughness:1,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5});
   for(let i=0;i<ST8.length-1;i++){const s1=ST8[i],s2=ST8[i+1];quad(s1,s2,O_RAIL,O_WALK,walkM,.17,3.2);quad(s1,s2,O_WALK,O_GR,grM,.15,3)}
   // the walk runs on past the last arch to the apron at the foot of the stadium's west stairs; the lower strip runs the whole length of the wall
   {const sf=ST.westStairFoot,uS=Math.min(LAB+4,Math.max(uE+1,(sf[0]-A[0])*dX+(sf[1]-A[1])*dZ)),s1=ST8[ST8.length-1],s2={c:WP(uS,VC),n:[nX,nZ]};quad(s1,s2,O_RAIL,O_WALK,walkM,.17,3.2);
     const u0=Math.max(0,uK);polyFlat([WP(u0,.03),WP(LAB,.03),WP(LAB,2.1),WP(u0,2.1)],lowM,.14,1);
     const kb=M('#b3afa5',.9),[ux,uz]=[dX,dZ],L=LAB-u0,c=WP(u0+L/2,2.1);box(L,.1,.1,kb,c[0],gy(c[0],c[1])+.12,c[1],yawX(ux,uz))}   // kerb between the lower strip and the walk
   // ---- kerbed planters round the south posts in alternate bays (v3 11:14: one bay long plus a little, gaps between let you cross to the lower strip; v3 11:02, 11:06)
   const KB=M('#b8b4aa',.9),SOIL=M('#5c4a3a',1,{polygonOffset:true,polygonOffsetFactor:-7}),PLANTS=[];
   for(let i=0;i<ST8.length-1;i++){if((ST8.length-2-i)%2)continue;const s1=ST8[i],s2=ST8[i+1],[dx,dz,L]=unit(s1.c,s2.c),ry=yawX(dx,dz),e0=-.3,e1=L+.25,ow=O_PL1-O_PL0;
     const P=(f,o)=>{const p=at(s1,o);return[p[0]+dx*f,p[1]+dz*f]};
     const y=gy(s1.c[0],s1.c[1]);{const c=P((e0+e1)/2,O_PL0+.05);box(e1-e0,.2,.1,KB,c[0],y+.1,c[1],ry)}{const c=P((e0+e1)/2,O_PL1-.05);box(e1-e0,.2,.1,KB,c[0],y+.1,c[1],ry)}
     for(const f of[e0+.05,e1-.05]){const c=P(f,(O_PL0+O_PL1)/2);box(.1,.2,ow,KB,c[0],y+.1,c[1],ry)}
     {const c=P((e0+e1)/2,(O_PL0+O_PL1)/2);flat(c[0],c[1],e1-e0-.2,ow-.2,SOIL,ry,.16)}
     for(let k=0;k<9;k++){const f=e0+.2+(e1-e0-.4)*hash2(i,k,3),o=O_PL0+.15+(ow-.3)*hash2(i,k,4);PLANTS.push(P(f,o))}}
   {const R=rng(91),im=new T3.InstancedMesh(new T3.IcosahedronGeometry(.1,0),M('#5f7f3a',.95),PLANTS.length),dm=new T3.Object3D(),cc=new T3.Color();
     PLANTS.forEach((p,i)=>{dm.position.set(p[0],gy(p[0],p[1])+.2,p[1]);const k=.6+R()*.7;dm.scale.set(k,k*.6,k);dm.rotation.y=R()*6;dm.updateMatrix();im.setMatrixAt(i,dm.matrix);im.setColorAt(i,cc.set(['#5f7f3a','#6e8d42','#4f6e34'][(R()*3)|0]))});
     im.instanceColor.needsUpdate=true;add(im,false,true)}
   // ---- old vines (wisteria/grape-like): thick twisted grey-brown trunks spiral up most posts, then spread a tangle over the top (v3 11:14, 11:06, 11:02)
   const VR=rng(2024),PARTS=[],V3c=(x,y,z)=>new T3.Vector3(x,y,z);
   const tube=(pts,r0,r1,segs=14)=>{const cv=new T3.CatmullRomCurve3(pts),g=new T3.TubeGeometry(cv,segs,1,5,false),pa=g.attributes.position,rs=6;
     for(let i=0;i<=segs;i++){const c=cv.getPointAt(i/segs),r=r0+(r1-r0)*i/segs;for(let j=0;j<rs;j++){const k=i*rs+j;pa.setXYZ(k,c.x+(pa.getX(k)-c.x)*r,c.y+(pa.getY(k)-c.y)*r,c.z+(pa.getZ(k)-c.z)*r)}}
     pa.needsUpdate=true;g.computeVertexNormals();PARTS.push({g})};
   const TWIGS=[],LEAVES=[],TREES=[];
   const clamp01=v=>Math.max(0,Math.min(1,v)),rise=t=>{const w=2*HALF,R=(w*w/4+RA*RA)/(2*RA),x=w*(clamp01(t)-.5);return Math.sqrt(R*R-x*x)-(R-RA)};
   ST8.forEach((s,i)=>{for(const side of[-1,1]){if(VR()<.0)continue;   // a twisted trunk at every post (user: more twisted trees over the walk)
      const p=at(s,side*HALF),y0=gy(p[0],p[1]),nd=[-s.n[0]*side,-s.n[1]*side];   // nd points from the post toward the walk
       const big=VR()<.45,stems=big?2+(VR()<.4):1,r0=big?.06+VR()*.04:.045+VR()*.025,a0=VR()*6.28,turns=(VR()<.5?-1:1)*(.6+VR()*1.1),off=big?.3+VR()*.18:.1+VR()*.1,sg=VR()<.65?-1:1;
       // the old trunk roots a little off the post (v3 11:14: the big one stands ~.4 m in from its post), leans in and its stems twist round each other and the post as they climb
       const bx=p[0]+nd[0]*off*sg+s.d[0]*(VR()-.5)*.5,bz=p[1]+nd[1]*off*sg+s.d[1]*(VR()-.5)*.5,wob=VR()*6.28;let top=null;
       for(let j=0;j<stems;j++){const pts=[],ph=a0+j*6.28/stems;
         for(let k=0;k<=10;k++){const t=k/10,w=Math.min(1,t*1.5),ws=w*w*(3-2*w),cx=bx+(p[0]-bx)*ws+Math.sin(t*5+wob)*.07*(1-ws),cz=bz+(p[1]-bz)*ws+Math.cos(t*4+wob)*.07*(1-ws),a=ph+t*turns*6.28,rr=stems>1?.035+r0*.35:.05+.04*ws;
           pts.push(V3c(cx+Math.cos(a)*rr+(VR()-.5)*.03,y0-.04+t*(H+.1),cz+Math.sin(a)*rr+(VR()-.5)*.03))}
         tube(pts,r0*(stems>1?.8:1)*(1+.25*VR()),r0*.45,20);top=pts[10]}
       COLL.push({cx:bx,cz:bz,r:r0+.1});
       // branches over the top, along the rails both ways and up over the arch, with side shoots and twigs
       const nb=big?5+(VR()*3|0):3+(VR()*2|0);for(let b=0;b<nb;b++){const along=b%2?1:-1,cross=b<2?VR()*.25:.3+VR()*.9,L=2+VR()*(big?3:2),bp=[top.clone()];let x=top.x,z=top.z;
         const dx=s.d[0]*along*(1.2-cross*.6)+nd[0]*cross,dz=s.d[1]*along*(1.2-cross*.6)+nd[1]*cross,dl=Math.hypot(dx,dz);
         for(let k=1;k<=7;k++){x+=dx/dl*L/7+(VR()-.5)*.3;z+=dz/dl*L/7+(VR()-.5)*.3;const o=(x-s.c[0])*s.n[0]+(z-s.c[1])*s.n[1];bp.push(V3c(x,gy(x,z)+H+.07+rise((HALF-side*o)/(2*HALF))+(VR()-.25)*.18,z))}
         tube(bp,r0*.42,.01,12);
         for(let q=0;q<2;q++){const v=bp[2+(VR()*5|0)],sp=[v.clone()];let x2=v.x,z2=v.z;const a=VR()*6.28,L2=.7+VR()*1.1;for(let k=1;k<=3;k++){x2+=Math.cos(a)*L2/3+(VR()-.5)*.2;z2+=Math.sin(a)*L2/3+(VR()-.5)*.2;sp.push(V3c(x2,v.y+(VR()-.2)*.25*k,z2))}tube(sp,.016,.004,6)}
         for(let k=0;k<10;k++){const v=bp[1+(VR()*7|0)];TWIGS.push([v.x+(VR()-.5)*.4,v.y+(VR()-.3)*.2,v.z+(VR()-.5)*.4])}}
       if(VR()<(s.run==='W'?.5:.55))TREES.push({x:p[0]-nd[0]*.6,z:p[1]-nd[1]*.6,s:.24+VR()*.06,k:'chinar'})}});   // small leafy trees grow beside the posts west of the platform (v3 11:02 left, 10:54); none along it (v3 11:14)
   if(PARTS.length){const vm=M('#8a7d70',.95,{map:TEX.bark});add(new T3.Mesh(merge(PARTS),vm),true,true)}
   // the tangle of thin bare twigs over the arches, and leaf clusters on top (bare in early spring as in v3; still full and mostly green in late autumn, v2 7:30)
   for(let i=0;i<ST8.length-1;i++)for(let k=0,n=Math.round(105*Math.hypot(ST8[i+1].c[0]-ST8[i].c[0],ST8[i+1].c[1]-ST8[i].c[1]));k<n;k++){const t=VR(),f=VR(),a=archPt(ST8[i],t),b=archPt(ST8[i+1],t);TWIGS.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f+.03+VR()*.35,a[2]+(b[2]-a[2])*f])}
   {const tw=new T3.InstancedMesh(new T3.CylinderGeometry(.004,.008,1,3),M('#4e463f',.95),TWIGS.length),dm=new T3.Object3D(),R=rng(77);
     TWIGS.forEach((p,i)=>{dm.position.set(p[0],p[1],p[2]);dm.rotation.set(Math.PI/2+(R()-.5)*1.1,R()*6.28,(R()-.5)*.6,'YXZ');const L=.25+R()*.55;dm.scale.set(1,L,1);dm.updateMatrix();tw.setMatrixAt(i,dm.matrix);for(let q=R()<.75?3:1;q>0;q--)LEAVES.push([p[0]+(R()-.5)*.6,p[1]+.03+R()*.25,p[2]+(R()-.5)*.6])});
     add(tw,true,false)}
   {const N=LEAVES.length,lm=new T3.MeshStandardMaterial({map:TEX.chinarLeaf,alphaTest:.42,side:T3.DoubleSide,roughness:.85}),lv=new T3.InstancedMesh(new T3.PlaneGeometry(1,1),lm,N),dm=new T3.Object3D(),R=rng(78);
     lv.customDepthMaterial=new T3.MeshDepthMaterial({depthPacking:T3.RGBADepthPacking,map:TEX.chinarLeaf,alphaTest:.42});
     for(let i=N-1;i>0;i--){const j=(R()*(i+1))|0;[LEAVES[i],LEAVES[j]]=[LEAVES[j],LEAVES[i]]}
     LEAVES.forEach((p,i)=>{dm.position.set(p[0],p[1],p[2]);dm.rotation.set(-Math.PI/2+(R()-.5)*1.2,R()*6.28,R()*6.28);dm.scale.setScalar(.2+R()*.16);dm.updateMatrix();lv.setMatrixAt(i,dm.matrix)});add(lv,true,true);
     const PAL={spring:['#9cc95a','#b5d877','#88bb4c'],summer:['#4f8a35','#3f7a2e','#5c9440'],autumn:['#55843a','#66903e','#7d9440','#a8963a']},FR={spring:.22,summer:1,autumn:.9};
     SEASONAL.push(se=>{lv.visible=se!=='winter';if(se==='winter')return;lv.count=Math.round(N*FR[se]);const c=new T3.Color(),RR=rng(5),pal=PAL[se];for(let i=0;i<N;i++){c.set(pal[(RR()*pal.length)|0]).multiplyScalar(.82+RR()*.3);lv.setColorAt(i,c)}lv.instanceColor.needsUpdate=true})}
   if(TREES.length)forest(TREES);
   // ---- minimap: a thin outline of the walk
   FEAT.push({t:'poly',pts:[...ST8.map(s=>at(s,HALF+.3)),...ST8.slice().reverse().map(s=>at(s,-HALF-.3))],c:'#8a4038',k:'path',name:'Pergola walk'});
   window.DPS_PERGOLA={stations:ST8.map(s=>s.c),A,B,uK,uE,K,S,HALF,VC};   // for camera matching (dev)
}
</script>
