<script>
/* ================= W3lrc · DPS the north end of the drive: past the end of the dispensary (the gallery block's north end) a covered walk along a fenced
   green lawn, and the two grey LEARNING RESOURCE CENTRE blocks with coloured window frames (user's YouTube short AEQWNOCDZ_g, Dec 2026).
   The short is shot from the drive about 3 m past the gallery block's NE corner, opposite the short brown gate of the North Block lane: it turns from the
   dispensary end (oleander, covered walk, lawn) right across the head of the drive (LRC 1, LRC 2, the rocky hill behind), the cars nose-in along the
   North Block, the lane gate hedge, and back down the drive to the teal footbridge.
   Frame: u metres north along the drive (NNE, parallel to the gallery block's front), v metres east toward the North Block; origin = the gallery block's
   NE corner. Read off the short (camera at u 0.5, v 3.5):
     walk + lawn  u 0.3-26 between the drive (v -0.3) and the boundary wall: a raised plastered base, a green railing on top, a maroon corrugated gable roof on
                  green posts along the drive side that turns along LRC 1's south face; bright green turf, a yellow swing, a small red-roofed shelter
     LRC 1        u 26-43.5, v -10.5..-0.5: five storeys of light grey block, three big windows across its south face, each in a thick coloured frame
     LRC 2        repositioned from the user's satellite back road.png (Dec 2026): 49 x 19 m, nearly east-west, 7.9 m (the 26 ft back road) off the North Block's NW corner: five storeys of darker grey stone across the head of the drive (its right part behind the North Block), two
                  blue-grey sunshade bands, the green LEARNING RESOURCE CENTRE board, steps to the entrance, a weeping willow in front
   ================= */
const LRC_F={B:[-31.1,-82.8],ex:[.3726,-.928],en:[.928,.3726]};
const LRC_Q=(u,v)=>[LRC_F.B[0]+LRC_F.ex[0]*u+LRC_F.en[0]*v,LRC_F.B[1]+LRC_F.ex[1]*u+LRC_F.en[1]*v];
function dpsLrcCorner(){
  let Q=LRC_Q;const y0=MAP.height(...Q(20,0)),RY=Math.atan2(-LRC_F.ex[1],LRC_F.ex[0]);
  let g=new T3.Group();g.position.set(LRC_F.B[0],y0,LRC_F.B[1]);g.rotation.y=RY;WORLD.add(g);const T=g;   // local x = u, local z = v, y up
  const M=(c,r=.8,o={})=>new T3.MeshStandardMaterial(Object.assign({color:c,roughness:r},o));
  const bx=(w,h,d,mat,x,y,z,cast=true)=>{const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=cast;m.receiveShadow=true;g.add(m);return m};
  const sbx=(w,h,d,mat,x,y,z,tw,th)=>{const m=new T3.Mesh(boxUV(new T3.BoxGeometry(w,h,d),w,h,d,tw,th),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m};
  const cyl=(r0,r1,h,mat,x,y,z,seg=8)=>{const m=new T3.Mesh(new T3.CylinderGeometry(r0,r1,h,seg),mat);m.position.set(x,y,z);m.castShadow=true;g.add(m);return m};
  const flatL=(w,d,mat,x,z,y=.1)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,d),mat);m.rotation.x=-Math.PI/2;m.position.set(x,y,z);m.receiveShadow=true;g.add(m);return m};
  const quadW=(u0,u1,v0,v1)=>[Q(u0,v0),Q(u1,v0),Q(u1,v1),Q(u0,v1)];
  const collBox=(u0,u1,v0,v1,h)=>COLL.push({poly:quadW(u0,u1,v0,v1),h:y0+h});
  const collSeg=(u0,v0,u1,v1,h,r=.15)=>{const a=Q(u0,v0),b=Q(u1,v1);COLL.push({seg:[a[0],a[1],b[0],b[1]],r,h:y0+h})};
  const off=(o={})=>Object.assign({polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4},o);
  const inst=(geo,mat,list,cast=true)=>{if(!list.length)return;const im=new T3.InstancedMesh(geo,mat,list.length),d=new T3.Object3D();
    list.forEach((q,i)=>{d.position.set(q[0],q[1],q[2]);d.rotation.set(0,q[3]||0,0);d.scale.set(q[4]||1,q[5]||1,q[6]||1);d.updateMatrix();im.setMatrixAt(i,d.matrix)});im.castShadow=cast;im.receiveShadow=true;g.add(im);return im};

  // ================= the road: ONE 20 ft (6.1 m) asphalt lane (user, Dec 2026, from the satellite two-gates.png) from the gates up the drive, round the corner
  //   through the gap between the North Block and LRC 2, then along the back of the ground to the courts and the bus park (satellite back road.png). Up the gallery block it keeps to the east side (buses parked on the
  //   west, as on the satellite), crosses to the west side past the footbridge (clear of the brick planter terrace), and stays west of the nose-in bays.
  //   The rest of the paving either side is a pale apron. Centreline in (u,v); u = -78.9 is the gallery block's south end.
  {const asm=(w,d,c)=>{const t=TEX.asphalt.clone();t.needsUpdate=true;t.repeat.set(w/9,d/9);return M(c,.9,off({map:t}))};
    flatL(45.5,10.4,asm(45.5,10.4,'#b3b2ac'),22.75,5.4,.09);                      // apron + the nose-in bays against the North Block
    const nl=d=>{const l=Math.hypot(d[0],d[1])||1;return[d[0]/l,d[1]/l]};
    const offs=(C,o)=>C.map((b,i)=>{const oi=Array.isArray(o)?o[i]:o;const a=C[Math.max(0,i-1)],c=C[Math.min(C.length-1,i+1)];let d1=nl([b[0]-a[0],b[1]-a[1]]),d2=nl([c[0]-b[0],c[1]-b[1]]);
      if(i===0)d1=d2;if(i===C.length-1)d2=d1;const t=nl([d1[0]+d2[0],d1[1]+d2[1]]),k=1/Math.max(.3,t[0]*d1[0]+t[1]*d1[1]);return[b[0]-t[1]*oi*k,b[1]+t[0]*oi*k]});
    const band=(C,w,mat,y)=>{const wa=Array.isArray(w)?w:C.map(()=>w),Lp=offs(C,wa.map(x=>x/2)),Rp=offs(C,wa.map(x=>-x/2)),pos=[],uv=[],idx=[];let s2=0;
      for(let i=0;i<C.length;i++){if(i)s2+=Math.hypot(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]);pos.push(Lp[i][0],y,Lp[i][1],Rp[i][0],y,Rp[i][1]);uv.push(0,s2/9,wa[i]/9,s2/9);
        if(i)idx.push(2*i-2,2*i,2*i-1,2*i-1,2*i,2*i+1)}
      const geo=new T3.BufferGeometry();geo.setAttribute('position',new T3.Float32BufferAttribute(pos,3));geo.setAttribute('uv',new T3.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
      const m=new T3.Mesh(geo,mat);m.receiveShadow=true;T.add(m);return m};
    const RW=6.1,C=[[-80,8.85],[-44.9,8.85],[-36.9,4.35],[-1,4.35],[6,3.25],[36,3.25],[40,4.3],[42.9,6.9],[45.15,10.5],[46.55,16],[48.85,23.5],[50.45,33],[52.75,42],[53.43,48.69],   /* round the drive head, through the gap between the North Block and LRC 2 */
      [58.7,67.37],[61.41,81.26],[64.13,95.13],[65.34,102.89],   /* east along the lawn fence, buses parked on its north half (satellite back road.png) */
      [64.06,110.58],[77.05,144.33],[79.45,153.33],   /* along the sports hall's south wall */
      [82.51,161.9],[83.81,173.4],[85.56,183.9],[86.85,193.4],[87.93,204.25],[88.07,209.69],[85.31,213.27],[79.72,216.81],[72.97,221.46]];   /* past the courts, round the NE corner into the bus park */
    const WA=C.map((p,i)=>i<=1?RW:RW*1.3);   /* 20 ft up the gallery block's south half; 30% wider (26 ft / 7.93 m) from the footbridge crossing on, between the North Block and the Gallery Block (user) and on round the back road */   /* past the courts, round the NE corner into the bus park */
    {const am=asm(RW,9,'#7f8285');am.map.repeat.set(1,1);band(C,WA,am,.095)}
    const wl=M('#eeeeea',.7,off({polygonOffsetFactor:-7}));for(const sg of[-1,1])band(offs(C,WA.map(w=>sg*(w/2-.25))),.12,wl,.1);   // edge lines
    {const seg=[];let tot=0;for(let i=1;i<C.length;i++){const l=Math.hypot(C[i][0]-C[i-1][0],C[i][1]-C[i-1][1]);seg.push([C[i-1],C[i],tot,l]);tot+=l}
      const at=s3=>{for(const[a,b,s0,l]of seg)if(s3<=s0+l){const f=(s3-s0)/l;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}return C[C.length-1]};
      for(let s3=2;s3+2.5<tot;s3+=5)band([at(s3),at(s3+1.25),at(s3+2.5)],.12,wl,.1)}                                                        // dashed centre line
    FEAT.push({t:'poly',pts:[...offs(C,WA.map(w=>w/2)),...offs(C,WA.map(w=>-w/2)).reverse()].map(([u,v])=>Q(u,v)),c:'#5b5f63'});
    for(let v=.5;v<10.2;v+=1.1)flatL(3,.55,wl,25.5,v,.1);                                                                                    // zebra
    for(const u of[3.25,5.95,8.65,11.35])flatL(.1,4.4,wl,u,8.3,.1)}                                                                          // bays against the North Block

  // ================= walk + lawn enclosure: raised base, turf, walk floor, railings, roof =================
  const U0=.3,U1=26,V0=-15.6,V1=-.3,BH=.45,WV=-3.6;   // enclosure extent, base height, the walk's inner edge
  {const plaster=M('#c9b79d',.95),tile=M('#bdb9b0',.85,off());
    sbx(U1-U0,BH,V1-V0,plaster,(U0+U1)/2,BH/2,(V0+V1)/2,2,2);
    bx(U1-U0+.04,.06,.3,M('#b4a48a',.9),(U0+U1)/2,BH+.03,V1-.15);                       // coping along the drive side
    flatL(U1-U0-.1,V1-WV,tile,(U0+U1)/2,(WV+V1)/2,BH+.02);                                // walk floor
    flatL(3.1,10.5-3.6,tile,U1-1.55,(-10.5+WV)/2,BH+.021);                               // the walk's turn along LRC 1
    // artificial turf: bright green with faint mowing stripes
    const turf=canvasTex(256,256,(c,w,h)=>{const id=c.createImageData(w,h),R9=rng(515);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const s=((x/64|0)%2)?8:-6,n=(R9()-.5)*26,p=(y*w+x)*4;
        id.data[p]=58+s+n*.5;id.data[p+1]=150+s+n;id.data[p+2]=52+s*.5+n*.4;id.data[p+3]=255}c.putImageData(id,0,0)},{rep:[(U1-U0)/8,(WV-V0)/8]});
    flatL(U1-U0-3.2,WV-V0-.2,M('#ffffff',.95,off({map:turf})),(U0+U1-3.2)/2,(V0+WV)/2,BH+.02);
    {const t2=turf.clone();t2.needsUpdate=true;t2.repeat.set(3.1/8,(-10.5-V0)/8);flatL(3.1,-10.5-V0-.2,M('#ffffff',.95,off({map:t2})),U1-1.55,(V0-10.5)/2,BH+.02)}
    addFloor(quadW(U0,U1,V0,V1),BH);
    // no steps of its own (user, sen-entrance.png): the way in is the steps at the dispensary corner (w3-dps.js), up onto the dispensary's raised path,
    //   which carries straight on into the covered walk at the same level
  }
  // green railings: on the base along the drive (an opening at the steps), and along the walk's inner edge (an opening half way)
  {const GR=M('#2f8a4e',.5,{metalness:.35}),bars=[],rails=[],posts=[];
    const run=(u0,v0,u1,v1,h)=>{const L=Math.hypot(u1-u0,v1-v0),du=(u1-u0)/L,dv=(v1-v0)/L,ry=Math.atan2(-dv,du);
      for(let s=.06;s<L;s+=.13)bars.push([u0+du*s,BH+h/2,v0+dv*s,ry,1,1,1]);
      for(const y of[.08,h-.03])rails.push([(u0+u1)/2,BH+y,(v0+v1)/2,ry,L,1,1]);
      const np=Math.max(1,Math.round(L/2.5));for(let k=0;k<=np;k++)posts.push([u0+du*L*k/np,BH+h/2+.03,v0+dv*L*k/np,ry,1,1,1]);
      collSeg(u0,v0,u1,v1,BH+h)};
    run(.3,V1-.1,U1-.05,V1-.1,1.0);   // from the dispensary corner, no opening (entrance via the corner steps)
    run(1.0,WV,12.0,WV,.9);run(14.0,WV,U1-3.2,WV,.9);run(U1-3.2,WV,U1-3.2,-10.5,.9);
    inst(new T3.BoxGeometry(.03,.95,.03),GR,bars);inst(new T3.BoxGeometry(1,.05,.06),GR,rails);inst(new T3.BoxGeometry(.07,1.08,.07),GR,posts)}
  // the covered walk: green posts both sides, eave beams, a maroon corrugated gable roof along the drive side, turning along LRC 1's south face
  {const PG=M('#246b45',.55,{metalness:.35}),RF=roofMat('#9a2f47'),PH=2.8,ridge=.5,posts=[];
    const walk=(a0,a1,b0,b1,alongU)=>{   // a: the run axis range, b: the two post lines
      const L=a1-a0,n=Math.round(L/3);for(let k=0;k<=n;k++){const a=a0+L*k/n;for(const b of[b0,b1]){const p=alongU?[a,b]:[b,a];posts.push([p[0],BH+PH/2,p[1],0,1,1,1]);const w=Q(p[0],p[1]);COLL.push({cx:w[0],cz:w[1],r:.1})}}
      const mid=(b0+b1)/2,half=Math.abs(b1-b0)/2+.4,ang=Math.atan2(ridge,half),sl=Math.hypot(half,ridge);
      for(const b of[b0,b1]){const p=alongU?[(a0+a1)/2,b]:[b,(a0+a1)/2];const bm=bx(alongU?L+.2:.1,.14,alongU?.1:L+.2,PG,p[0],BH+PH,p[1]);bm.castShadow=false}
      for(const sg of[-1,1]){const r=new T3.Mesh(new T3.BoxGeometry(alongU?L+.7:sl,.04,alongU?sl:L+.7),RF);const c=mid+sg*half/2;
        if(alongU){r.position.set((a0+a1)/2,BH+PH+.08+ridge/2,c);r.rotation.x=sg*ang}else{r.position.set(c,BH+PH+.08+ridge/2,(a0+a1)/2);r.rotation.z=-sg*ang}
        r.castShadow=true;r.receiveShadow=true;g.add(r)}};
    walk(.9,U1-.3,-.6,-3.35,true);walk(-10.2,-3.35,U1-2.9,U1-.3,false);
    inst(new T3.BoxGeometry(.1,PH,.1),PG,posts)}
  // lawn things: a yellow A-frame swing near LRC 1, a small red-roofed shelter on green posts
  {const YEL=M('#e8b818',.45,{metalness:.35}),ORG=M('#d8642a',.5,{metalness:.3}),BLK=M('#26282a',.5),GP=M('#2a7a4a',.5,{metalness:.35});
    {const c=[19.5,-10.6],sw=new T3.Group();sw.position.set(c[0],BH,c[1]);g.add(sw);const gb=(w,h,d,m,x,y,z)=>{const b=new T3.Mesh(new T3.BoxGeometry(w,h,d),m);b.position.set(x,y,z);b.castShadow=true;sw.add(b);return b};
      gb(.1,.1,3.4,ORG,0,2.4,0);for(const z of[-1.65,1.65])for(const sx of[-1,1]){const l=gb(.08,2.6,.08,YEL,sx*.46,1.2,z);l.rotation.z=sx*.37}
      for(const z of[-.75,.75]){for(const dx of[-.18,.18])gb(.02,1.8,.02,BLK,dx,1.48,z);gb(.22,.05,.5,BLK,0,.58,z)}
      const w=Q(19.5,-10.6);COLL.push({cx:w[0],cz:w[1],r:1.6})}
    {const c=[11,-12.2],S=3.0;for(const sx of[-1,1])for(const sz of[-1,1]){cyl(.06,.06,2.5,GP,c[0]+sx*S/2,BH+1.25,c[1]+sz*S/2);const w=Q(c[0]+sx*S/2,c[1]+sz*S/2);COLL.push({cx:w[0],cz:w[1],r:.1})}
      const rf=new T3.Mesh(new T3.ConeGeometry(S*.82,1.0,4,1),roofMat('#c0392b'));rf.rotation.y=Math.PI/4;rf.position.set(c[0],BH+2.5+.5,c[1]);rf.castShadow=true;g.add(rf);
      bx(1.8,.08,.45,M('#8a6a44',.8),c[0],BH+.45,c[1]);for(const dx of[-.7,.7])bx(.08,.42,.4,M('#555',.6),c[0]+dx,BH+.21,c[1])}}
  // the oleander by the dispensary corner (pink flowers), and the orange hose on the ground along the base
  {const R9=rng(611),lv=[],fl=[],st=[];   // an airy oleander: a few tall leaning stems, narrow leaves clustered up them, pink flower heads at the tips
    for(let s2=0;s2<8;s2++){const a=R9()*6.283,lean=.12+R9()*.22,H=3.2+R9()*1.5,bu=2.4+Math.cos(a)*.15,bv=.45+Math.sin(a)*.1,tu=bu+Math.cos(a)*lean*H,tv=bv+Math.sin(a)*lean*H*.6;
      st.push([(bu+tu)/2,H/2,(bv+tv)/2,a,bu,bv,tu,tv,H]);
      for(let k=0;k<70;k++){const t=.3+.7*Math.pow(R9(),.7),r=.15+R9()*.45*t;const q=[bu+(tu-bu)*t+(R9()-.5)*r*2,H*t+(R9()-.5)*.4,bv+(tv-bv)*t+(R9()-.5)*r*1.4];lv.push([q[0],q[1],q[2],R9()*6,1,1.8,.6])}
      for(let k=0;k<10;k++)fl.push([tu+(R9()-.5)*.5,H-.1+(R9()-.5)*.4,tv+(R9()-.5)*.4,R9()*6,1,1,1])}
    inst(new T3.IcosahedronGeometry(.11,0),M('#4c6e34',.9,{flatShading:true}),lv);inst(new T3.IcosahedronGeometry(.09,0),M('#e8598a',.6,{emissive:COL('#3a0c1c')}),fl,false);
    for(const q of st){const[,,,,bu,bv,tu,tv,H]=q,m=new T3.Mesh(new T3.CylinderGeometry(.015,.03,1,5),M('#6b5a3e',.9));m.position.set((bu+tu)/2,H/2,(bv+tv)/2);
      const d=new V3(tu-bu,H,tv-bv),L=d.length();m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(new V3(0,1,0),d.normalize());g.add(m)}
    const w=Q(2.4,.45);COLL.push({cx:w[0],cz:w[1],r:.5});
    const HO=M('#e8702a',.6);for(const[u,v,r]of[[4.4,.25,.32],[4.7,.32,.26],[5.1,.22,.34],[6.4,.28,.3]]){const t=new T3.Mesh(new T3.TorusGeometry(r,.022,5,22),HO);t.rotation.x=Math.PI/2;t.position.set(u,.13,v);g.add(t)}
    {const t=new T3.Mesh(new T3.CylinderGeometry(.022,.022,6,5),HO);t.rotation.z=Math.PI/2;t.position.set(9.6,.12,.18);g.add(t)}}

  // ================= LRC 1 and LRC 2 =================
  const FR={R:'#e3253c',Y:'#f3c41c',G:'#5cc232',P:'#7a4cc4',K:'#ea5590',B:'#3b6fd6',L:'#aad42c'},FRK=Object.keys(FR);
  const winTex={};const winMat=k=>{if(winTex[k])return winTex[k];   // a white 3-light window with a transom row, glass reflecting the sky, inside a thick coloured frame
    const t=canvasTex(256,150,(c,w,h)=>{c.fillStyle=FR[k];c.fillRect(0,0,w,h);const b=25;c.fillStyle='#f3f3ef';c.fillRect(b,b,w-2*b,h-2*b);
      const gx0=b+6,gy0=b+6,gw=w-2*b-12,gh=h-2*b-12,tr=gh*.28,cols=[0,.24,.76,1];
      for(let i=0;i<3;i++)for(const[y0b,y1b]of[[0,tr-3],[tr+3,gh]]){const x0=gx0+gw*cols[i]+3,x1=gx0+gw*cols[i+1]-3,gr=c.createLinearGradient(x0,gy0+y0b,x1,gy0+y1b);
        gr.addColorStop(0,'#7d93a3');gr.addColorStop(.45,'#3a4a56');gr.addColorStop(1,'#26323a');c.fillStyle=gr;c.fillRect(x0,gy0+y0b,x1-x0,y1b-y0b)}
      c.fillStyle='rgba(235,232,222,.55)';c.fillRect(gx0+gw*.24+3,gy0+tr+3,gw*.2,gh-tr-3)});
    return winTex[k]=new T3.MeshStandardMaterial({map:t,roughness:.45,metalness:.1,emissive:COL('#202020'),emissiveMap:t})};
  const WIN={};const win=(k,x,y,z,ry,w,h)=>(WIN[k]=WIN[k]||[]).push([x,y,z,ry,w,h,1]);
  const ROWS=[1.75,5.05,8.3,11.55,14.8],EAVE=16.4,FACE={S:[-Math.PI/2,-1,0],N:[Math.PI/2,1,0],E:[0,0,1],W:[Math.PI,0,-1]};
  // windows along one face; pattern: array of columns, each top->bottom colour keys ('' = none, 'D' = door); otherwise seeded colours with no repeats side by side
  const faceWins=(b,f,pos,W,H,pattern,seed,skip)=>{const[ry,su,sv]=FACE[f],R9=rng(seed);let last=[];
    pos.forEach((p,ci)=>{const col=[];for(let r=4;r>=0;r--){let k=pattern&&pattern[ci]?pattern[ci][4-r]:null;if(k==null){do{k=FRK[R9()*FRK.length|0]}while(k===last[r]||k===col[col.length-1]);}col.push(k);last[r]=k;
        if(!k||k==='D'||(skip&&skip(ci,r)))continue;const x=su?(su<0?b.u0-.04:b.u1+.04):p,z=sv?(sv<0?b.v0-.04:b.v1+.04):p;win(k,x,ROWS[r],z,ry,W,H)}})};
  const stoneTex=(seed,light)=>canvasTex(512,512,(c,w,h)=>{const R9=rng(seed);c.fillStyle=light?'#d4d3cc':'#8e9496';c.fillRect(0,0,w,h);
      for(let y=0;y<h;){const rh=light?30:18+R9()*22;for(let x=-R9()*60;x<w;){const sw=light?44+R9()*60:24+R9()*46,v=R9();
          c.fillStyle=light?`rgb(${172+v*30|0},${171+v*29|0},${166+v*27|0})`:['#5d646c','#6c737a','#7b8187','#646b71','#878c8f','#555c63'][R9()*6|0];
          c.fillRect(x+1.5,y+1.5,sw-3,rh-3);x+=sw}y+=rh}
      for(let i=0;i<40;i++){c.fillStyle=`rgba(${R9()<.5?'40,40,40':'235,235,230'},.06)`;c.fillRect(R9()*w,R9()*h,40+R9()*120,30+R9()*90)}});
  const building=(b,stone,tile,name,roof='#7f8489')=>{const W2=b.v1-b.v0,L=b.u1-b.u0;
    sbx(L,EAVE-.5,W2,M('#ffffff',.92,{map:stone}),(b.u0+b.u1)/2,.5+(EAVE-.5)/2,(b.v0+b.v1)/2,tile,tile);
    sbx(L+.1,.5,W2+.1,M('#6b6f72',.9),(b.u0+b.u1)/2,.25,(b.v0+b.v1)/2,3,3);                       // plinth
    bx(L+.3,.35,W2+.3,M('#d9dad6',.8),(b.u0+b.u1)/2,EAVE-.17,(b.v0+b.v1)/2);                      // top band under the eave
    const rp=ringClean(quadW(b.u0,b.u1,b.v0,b.v1)),r=hipRoof(rp,y0+EAVE,.9,Math.min(L,W2)/2-.2,.24),rm=roofMat(roof);add(new T3.Mesh(r.slopes,rm));add(new T3.Mesh(r.cap,rm));
    {const gw=offsetRing(rp,.9,1);for(let i=0;i<4;i++){const a=gw[i],c=gw[(i+1)%4],m=add(new T3.Mesh(new T3.CylinderGeometry(.08,.08,Math.hypot(c[0]-a[0],c[1]-a[1]),6),M('#9aa0a4',.5,{metalness:.5})));
      m.position.set((a[0]+c[0])/2,y0+EAVE-.05,(a[1]+c[1])/2);m.quaternion.setFromUnitVectors(new V3(0,1,0),new V3(c[0]-a[0],0,c[1]-a[1]).normalize())}}   // gutters
    for(const[u,v]of[[b.u0-.12,b.v1-.25],[b.u0-.12,b.v0+.25],[b.u1+.12,b.v1-.25]])cyl(.06,.06,EAVE,M('#a2a6a8',.5,{metalness:.4}),u,EAVE/2,v,6);   // drain pipes
    collBox(b.u0,b.u1,b.v0,b.v1,EAVE+2);FEAT.push({t:'poly',pts:quadW(b.u0,b.u1,b.v0,b.v1),c:'#8f969c',k:'bld',name})};
  // ---- LRC 1: light grey block, its south face (onto the walk and lawn) three big windows wide; the walk arrives at a white door with a green frame
  {const b={u0:26,u1:40.4,v0:-10.5,v1:-.5};building(b,stoneTex(81,true),4,'Learning Resource Centre 1',DPS_PAL.pink);   // north face where LRC 2 meets it (satellite: the two join in an L); red roof (satellite)
    faceWins(b,'S',[-8.15,-5.05,-1.95],2.75,1.5,[['K','Y','G','P','R'],['L','P','Y','R','D'],['Y','R','P','G','Y']],101);
    {const fr=new T3.Mesh(new T3.PlaneGeometry(1.7,2.5),M(FR.G,.6));fr.rotation.y=-Math.PI/2;fr.position.set(b.u0-.04,BH+1.25,-5.05);g.add(fr);
      const dm=new T3.Mesh(new T3.PlaneGeometry(1.25,2.2),dpsGridMat(2,4,57));dm.rotation.y=-Math.PI/2;dm.position.set(b.u0-.05,BH+1.1,-5.05);g.add(dm)}
    const ep=[];for(let k=0;k<4;k++)ep.push(b.u0+1.9+k*3.42);faceWins(b,'E',ep,2.6,1.45,null,102);
    faceWins(b,'W',ep,2.6,1.45,null,103);faceWins(b,'N',[-8.15,-5.05,-1.95],2.75,1.5,null,104)}
  // ---- LRC 2: darker grey stone across the head of the drive; sunshade bands over the first and third floors; the green board; steps up to the entrance
  for(const k in WIN){inst(new T3.PlaneGeometry(1,1),winMat(k),WIN[k],false);delete WIN[k]}   // LRC 1's windows in the main frame
  // LRC 2 per the user's satellite (back road.png): a long block running nearly east-west (18 deg off the drive frame), 49 x 19 m, its south face 7.9 m from
  //   the North Block's NW corner (the 20 ft road between them), joined to LRC 1 at its west end; red roof with solar panels on the south slope, and a
  //   red-roofed 3-storey pavilion on its east end. Built in a sub-frame (u',v') so its south face stays at u' 51.3 and v' runs along it (v' = v at the pinch).
  const g0=g,Q0=Q,D2=.31416,c2=Math.cos(D2),s2=Math.sin(D2),T2=[49.24-51.3*c2-10.5*s2,10.5+51.3*s2-10.5*c2];
  {const gg=new T3.Group();gg.position.set(T2[0],0,T2[1]);gg.rotation.y=D2;g0.add(gg);g=gg;Q=(u,v)=>Q0(T2[0]+u*c2+v*s2,T2[1]-u*s2+v*c2)}
  {const b={u0:51.3,u1:70.3,v0:-15.3,v1:33.5};building(b,stoneTex(82,false),3,'Learning Resource Centre 2',DPS_PAL.pink);
    {const L=b.v1-b.v0,ri=Math.min(L,b.u1-b.u0)/2-.2,rise=(ri+.9)*.24,run=ri+.9,ang=Math.atan2(rise,run),sp=new T3.Mesh(new T3.BoxGeometry(Math.hypot(run,rise)*.8,.05,L*.72),MAT_SOLAR);
      sp.position.set(b.u0-.9+run*.5,EAVE+rise*.5+.07,b.v0+L*.56);sp.rotation.z=ang;g.add(sp)}   // solar panels on the south slope (satellite)
    const fp=[];for(let k=0;k<15;k++)fp.push(-13.1+k*3.1);
    const pat=[];pat[5]=['G','R','Y','P','D'];pat[6]=['Y','G','P','R','G'];pat[7]=['P','Y','G','P','G'];pat[8]=['R','P','R','G','P'];
    faceWins(b,'S',fp,2.6,1.45,pat,201);faceWins(b,'N',fp,2.6,1.45,null,202);
    const ep=[];for(let k=0;k<6;k++)ep.push(b.u0+2+k*3);faceWins(b,'E',ep,2.6,1.45,null,203);faceWins(b,'W',ep,2.6,1.45,null,204);
    // sunshade bands: blue-grey sloped sheets along the front
    const SB=M('#6c8396',.6,{metalness:.3,side:T3.DoubleSide});for(const y of[6.75,13.2]){const r=new T3.Mesh(new T3.BoxGeometry(.95,.05,b.v1-b.v0+.3),SB);r.position.set(b.u0-.42,y,(b.v0+b.v1)/2);r.rotation.z=.35;r.castShadow=true;g.add(r)}
    // the boards
    const board=(v,w,h,y)=>{const t=canvasTex(1024,128,(c,W,H)=>{c.fillStyle='#1d6b63';c.fillRect(0,0,W,H);c.strokeStyle='#e8efe9';c.lineWidth=6;c.strokeRect(6,6,W-12,H-12);
        c.fillStyle='#f2f5f0';c.font='700 74px Figtree, Arial, sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('LEARNING RESOURCE CENTRE',W/2,H/2+3)});
      const m=new T3.Mesh(new T3.PlaneGeometry(w,h),new T3.MeshStandardMaterial({map:t,roughness:.6,emissive:COL('#222'),emissiveMap:t}));m.rotation.y=-Math.PI/2;m.position.set(b.u0-.08,y,v);g.add(m)};
    board(10.15,4.8,.6,3.55);board(2.4,3.0,.38,3.45);
    // entrance: a dark glazed door, a white surround, three grey steps and black handrails
    {const v=2.4;const fr=new T3.Mesh(new T3.PlaneGeometry(2.2,2.7),M('#e9e9e4',.6));fr.rotation.y=-Math.PI/2;fr.position.set(b.u0-.05,.45+1.35,v);g.add(fr);
      const dm=new T3.Mesh(new T3.PlaneGeometry(1.8,2.4),dpsGridMat(4,4,58));dm.rotation.y=-Math.PI/2;dm.position.set(b.u0-.06,.45+1.2,v);g.add(dm);
      for(let k=0;k<3;k++)bx(.4*(3-k),.15,3.6,M('#9c9d98',.9),b.u0-.2*(3-k),.075+k*.15,v);
      for(const dv of[-1.85,1.85]){for(const du of[-1.15,-.05])cyl(.03,.03,1.0,M('#1e2022',.5,{metalness:.5}),b.u0+du,.5,v+dv,6);bx(1.2,.04,.04,M('#1e2022',.5,{metalness:.5}),b.u0-.6,1.0,v+dv)}
      addFloor(quadW(b.u0-1.2,b.u0,v-1.8,v+1.8),.3)}
    // a low black railing along the front either side of the entrance
    {const RL=M('#1e2022',.5,{metalness:.5}),bars=[];for(const[v0,v1]of[[-3.5,.4],[4.4,7.2]]){for(let v=v0;v<=v1;v+=.15)bars.push([b.u0-1.0,.55,v,0,1,1,1]);bx(.05,.05,v1-v0,RL,b.u0-1.0,1.08,(v0+v1)/2);collSeg(b.u0-1,v0,b.u0-1,v1,1.1)}
      inst(new T3.BoxGeometry(.03,1.1,.03),RL,bars)}}
  // the pavilion on LRC 2's east end (satellite: red hipped roof), and a small grey-roofed shed beside it
  {const b={u0:51.3,u1:65.3,v0:33.5,v1:44.5},H=11.4,L=b.u1-b.u0,W2=b.v1-b.v0;
    sbx(L,H,W2,M('#ffffff',.92,{map:stoneTex(83,true)}),(b.u0+b.u1)/2,H/2,(b.v0+b.v1)/2,4,4);sbx(L+.1,.5,W2+.1,M('#6b6f72',.9),(b.u0+b.u1)/2,.25,(b.v0+b.v1)/2,3,3);
    bx(L+.3,.35,W2+.3,M('#d9dad6',.8),(b.u0+b.u1)/2,H-.17,(b.v0+b.v1)/2);
    {const rp=ringClean(quadW(b.u0,b.u1,b.v0,b.v1)),r=hipRoof(rp,y0+H,.8,Math.min(L,W2)/2-.2,.34),rm=roofMat(DPS_PAL.pink);add(new T3.Mesh(r.slopes,rm));add(new T3.Mesh(r.cap,rm))}
    faceWins(b,'S',[35.5,39,42.5],2.4,1.4,null,205,(c,r)=>r>2);faceWins(b,'E',[54,57.5,61],2.4,1.4,null,206,(c,r)=>r>2);faceWins(b,'N',[35.5,39,42.5],2.4,1.4,null,207,(c,r)=>r>2);
    collBox(b.u0,b.u1,b.v0,b.v1,H+2);FEAT.push({t:'poly',pts:quadW(b.u0,b.u1,b.v0,b.v1),c:'#8f969c',k:'bld',name:'Learning Resource Centre 2'})}
  {const u0=56,u1=63,v0=45,v1=50.5;sbx(u1-u0,3,v1-v0,M('#b9b6ae',.9),(u0+u1)/2,1.5,(v0+v1)/2,2,2);bx(u1-u0+.6,.12,v1-v0+.6,M('#8a8e92',.6,{metalness:.4}),(u0+u1)/2,3.06,(v0+v1)/2);collBox(u0,u1,v0,v1,3.2)}
  for(const k in WIN){inst(new T3.PlaneGeometry(1,1),winMat(k),WIN[k],false);delete WIN[k]}
  g=g0;Q=Q0;

  // the weeping willow in front of LRC 2
  {const R9=rng(733),LV=[],c=[42,.6],H=10.5;cyl(.18,.32,H*.7,M('#5b4a38',.9),c[0],H*.35,c[1],7);
    for(let k=0;k<3600;k++){const a=R9()*6.283,rr=Math.sqrt(R9()),top=H-rr*rr*H*.32;const y=top-Math.pow(R9(),.6)*(top-1.3);LV.push([c[0]+Math.cos(a)*(.35+rr*1.75),y,c[1]+Math.sin(a)*(.35+rr*1.6),R9()*6,1,1.6,1])}
    inst(new T3.IcosahedronGeometry(.13,0),M('#476c2a',.9,{flatShading:true}),LV);const w=Q(c[0],c[1]);COLL.push({cx:w[0],cz:w[1],r:.5})}
  // trees: tall poplars west of LRC 1 behind the lawn, a chinar beyond the lawn's far wall
  forest([[33,-13.6,.9,'poplar'],[35.5,-13.8,.85,'poplar'],[29,-14.2,.7,'chinar'],[10,-20,.85,'chinar']].map(([u,v,s,k])=>{const p=Q(u,v);return{x:p[0],z:p[1],s,k}}));

  // ================= cars, as parked in the short =================
  {const yN=RY,yU=Math.atan2(LRC_F.ex[0],LRC_F.ex[1]);   // nose-in toward the North Block / along the drive
    [[4.6,8.25,'#eeeeee'],[7.3,8.25,'#b3262a'],[10.0,8.25,'#e6e6e6']].forEach(([u,v,c])=>{const p=Q(u,v);parkedCar(p[0],p[1],yN,c)});
    [[-14,8.6,'#1c1e22'],[-19.5,8.6,'#e8e8e8']].forEach(([u,v,c])=>{const p=Q(u,v);parkedCar(p[0],p[1],yU,c)})}

  FEAT.push({t:'poly',pts:quadW(U0,U1,V0,WV),c:'#4f9a3c',k:'park'});FEAT.push({t:'poly',pts:quadW(U0,U1,WV,V1),c:'#9a2f47'});
  {const p=Q(14,-8);poi(p[0],p[1],'Lawn by the dispensary','Where the dispensary building ends: a green lawn behind a green railing on a low plastered base, a covered walk under a maroon roof on green posts along the drive to the Learning Resource Centre, a yellow swing and a small red-roofed shelter.',{r:12})}
  {const p=Q(56,3);poi(p[0],p[1],'Learning Resource Centre','Two five-storey grey blocks at the head of the drive, every window in a thick frame of red, yellow, green, purple or pink. The green LEARNING RESOURCE CENTRE board is over the ground floor of the far block, with a weeping willow by its steps and the rocky hill behind.',{r:16})}
}
</script>
