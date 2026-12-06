<script>
/* ================= W3s · DPS Indoor Stadium (the building on the south side of the main ground, formerly "the pavilion") ================= */
/* shared layout contract (read by w3-pergola.js / w3-pool.js): O = front-west corner (front roof-eave line x west wall), local +x along ex (east),
   local +z = ex turned, pointing south into the building; L = front length (west wall to east wall, both broad stairs included), D = depth (eave to rear eave).
   The broad stairs stick out north of the eave line: stairFootZ = local z of their bottom step, drainZ = local z of the drain channel in the apron.
   westStairFoot = world [x,z] where the pergola walk meets the apron at the foot of the west stairs. at(x,z) turns local metres into world [x,z]. */
const DPS_STADIUM={O:[76.7,23],ex:[.998,-.062],L:35.47,D:37,stairW:7.6,stairFootZ:-7.54,drainZ:-12.6,westStairFoot:[75.9,17.5],
  at(x,z){const[a,b]=this.ex;return[this.O[0]+x*a-z*b,this.O[1]+x*b+z*a]}};
DPS_STADIUM.westStairFoot=DPS_STADIUM.at(-.5,DPS_STADIUM.stairFootZ-1);
function dpsIndoorStadium(){
  const M=(c,r=.8,o={})=>new T3.MeshStandardMaterial(Object.assign({color:c,roughness:r},o)),gy=(x,z)=>MAP.height(x,z);
   const grp=(x,z,ry,y)=>{const g=new T3.Group();g.position.set(x,y===undefined?gy(x,z):y,z);g.rotation.y=ry;WORLD.add(g);return g};
   const gbox=(g,w,h,d,mat,x,y,z)=>{const m=new T3.Mesh(new T3.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;g.add(m);return m};
   const yawX=(dx,dz)=>Math.atan2(-dz,dx);   // group yaw that turns local +x onto the direction (dx,dz)
   const loc=(g,x,z)=>{const c=Math.cos(g.rotation.y),s=Math.sin(g.rotation.y);return[g.position.x+x*c+z*s,g.position.z-x*s+z*c]};
  // ---- DPS Indoor Stadium, rebuilt from the video frames (v2 7:24-7:30 main, v1 9:49-9:55, v3 10:54-11:50). Front to the north, onto the main ground.
  //   Front elevation, west to east: broad maroon west stairs (19 risers) | ivy-clad gap | ground floor of 3 bays (brown glazed doors) under the green
  //   DELHI PUBLIC SCHOOL, SRINAGAR fascia, upper gallery behind a red-panelled green railing with 4 white/green windows per bay between grey posts |
  //   gap | broad east stairs. A green door at the top of each stair. One low-pitched faded-pink corrugated gable roof (ridge E-W) over the whole block,
  //   eave overhanging the front; brick gable ends in a grey frame. Concrete apron with a long steel-grated drain, flower beds in low teal railings.
  const S=DPS_STADIUM,L=S.L,D=S.D,ry=yawX(S.ex[0],S.ex[1]);
  const WS=S.stairW,GAP=1.2,XB0=WS+GAP,XB1=L-WS-GAP,B=(XB1-XB0)/3,          // stair width, ivy gap, ground-floor block and its bay
        ZP=1.2,ZH=3.4,H1=4.35,NR=20,RS=H1/NR,TR=.46,RUN=(NR-1)*TR,ZF=ZP-RUN,     // post line / top step, hall wall, gallery floor, risers (tread .46: stairs project ~8.7 m, verifier fit to v2 7:27/7:30)
        FB=3.5,FT=4.4,SILL=5.65,WT=7.1,EB0=7.25,EB1=7.6,HE=8.0,TP=.36,ZR=D/2,ZW=ZP+.25,ZD=S.drainZ,
        RY=z=>HE+(z<ZR?z:D-z)*TP;                                                 // roof underside height over local z
  const fr=[[L/2,ZF],[2,ZF],[L-2,ZF],[L/2,ZP]].map(p=>{const q=S.at(p[0],p[1]);return gy(q[0],q[1])}),y0=fr.reduce((a,b)=>a+b)/fr.length+.17;   // the apron level
  const g=grp(S.O[0],S.O[1],ry,y0),W=(x,z)=>loc(g,x,z),fl=(poly,h)=>{const c=poly.reduce((a,p)=>[a[0]+p[0]/poly.length,a[1]+p[1]/poly.length],[0,0]);addFloor(poly,y0+h-gy(c[0],c[1]))};
  const rect=(x0,z0,x1,z1)=>[W(x0,z0),W(x1,z0),W(x1,z1),W(x0,z1)];
  // materials (the renderer is linear + ACES, so flat colours are picked darker than they read)
  const RED=dpsMaroon(),   /* campus maroon (user) */STR=M('#6e3430',.85),GRN=M('#174a3c',.5,{metalness:.35}),GRY=dpsGrey(),DARK=M('#1c1a1a',.9),CONC=M('#8f8b86',.95),
        BRK=dpsBrickMat(1,1),WOODB=M('#4a2a18',.7),WHITE=M('#d8d8d2',.6);BRK.side=T3.DoubleSide;
  const ROOF=roofMat('#8a434a');   // redder, as the satellite shows it
  const pl=(w,h,x,y,z,ryy,mat)=>{const m=new T3.Mesh(new T3.PlaneGeometry(w,h),mat);m.position.set(x,y,z);m.rotation.y=ryy;m.receiveShadow=true;g.add(m);return m};
  const FRONT=Math.PI;   // planes facing local -z (north, the ground)
  const Yv=new T3.Vector3(0,1,0),rod=(a,b,r,mat,seg=5)=>{const A=new T3.Vector3(...a),Bv=new T3.Vector3(...b),d=Bv.clone().sub(A),l=d.length();const m=new T3.Mesh(new T3.CylinderGeometry(r,r,l,seg),mat);m.position.copy(A).add(Bv).multiplyScalar(.5);m.quaternion.setFromUnitVectors(Yv,d.normalize());m.castShadow=true;g.add(m);return m};
  const BARS=[],POSTS=[];   // instanced railing bars / posts: [x,y,z,h] in group space
  // a railing between two points (group space, at walking level): posts, top rail (+ second rail), bottom rail, dense vertical bars
  const railing=(a,b,H=.92,{bars=.12,post=1.6,second=true,bottom=.1}={})=>{const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2],l=Math.hypot(dx,dz),n=Math.max(1,Math.round(l/post));
    rod([a[0],a[1]+H,a[2]],[b[0],b[1]+H,b[2]],.03,GRN);if(second)rod([a[0],a[1]+H-.13,a[2]],[b[0],b[1]+H-.13,b[2]],.018,GRN);if(bottom!==null)rod([a[0],a[1]+bottom,a[2]],[b[0],b[1]+bottom,b[2]],.018,GRN);
    for(let k=0;k<=n;k++){const t=k/n;POSTS.push([a[0]+dx*t,a[1]+dy*t,a[2]+dz*t,H+.04])}
    if(bars){const m=Math.floor(l/bars);for(let k=1;k<m;k++){const t=k/m;BARS.push([a[0]+dx*t,a[1]+dy*t+(bottom||0),a[2]+dz*t,H-(bottom||0)-.13])}}};
  const segC=(a,b,h)=>{const p=W(a[0],a[1]),q=W(b[0],b[1]);COLL.push({seg:[p[0],p[1],q[0],q[1]],r:.12,h:y0+h})};
  // ---- textures
  const fasciaTex=canvasTex(4096,142,(c,w,h)=>{c.fillStyle='#1f8a55';c.fillRect(0,0,w,h);c.strokeStyle='#d9ece0';c.lineWidth=5;c.strokeRect(5,5,w-10,h-10);
    const crest=x=>{c.save();c.translate(x,h/2);c.strokeStyle='#eef3ee';c.lineWidth=5;c.beginPath();c.moveTo(-28,-40);c.lineTo(28,-40);c.lineTo(28,4);c.quadraticCurveTo(28,32,0,44);c.quadraticCurveTo(-28,32,-28,4);c.closePath();c.stroke();
      c.beginPath();c.arc(0,-2,15,0,7);c.stroke();c.fillStyle='#eef3ee';c.fillRect(-3,-12,6,22);c.restore()};
    const txt='DELHI PUBLIC SCHOOL, SRINAGAR';c.font='bold 100px Arial';c.fillStyle='#f3f6f1';c.textBaseline='middle';const tw=c.measureText(txt).width;
    for(const k of[0,1]){const x0=k*w/2;crest(x0+62);c.save();c.translate(x0+122,h/2+5);c.scale(Math.min(1.08,(w/2-150)/tw),1);c.fillText(txt,0,0);c.restore()}});
  const pane=(c,x,y,pw,ph,R)=>{const gr=c.createLinearGradient(x,y,x+pw*.7,y+ph);gr.addColorStop(0,'#5d6870');gr.addColorStop(.5,'#2a3136');gr.addColorStop(1,'#1b2024');c.fillStyle=gr;c.fillRect(x,y,pw,ph);
    if(R()<.25){c.fillStyle='rgba(220,214,200,.35)';c.fillRect(x,y,pw*(.3+R()*.6),ph)}c.fillStyle='rgba(255,255,255,.1)';c.fillRect(x+pw*.15,y,pw*.18,ph)};
  // ground-floor bays: brown wooden frames, 4 glazed leaves of small panes under a transom row (v3 11:50); the west bay is windows on a brick sill
  const glazeTex=(sill,seed)=>canvasTex(512,300,(c,w,h)=>{const R=rng(seed);c.fillStyle='#5a3420';c.fillRect(0,0,w,h);const fw=9,y1=sill?h*.74:h-fw;
    for(let i=0;i<8;i++)pane(c,fw+i*(w-fw)/8,fw,(w-fw)/8-fw,40,R);
    for(let L4=0;L4<4;L4++){const lx=fw+L4*(w-fw)/4,lw=(w-fw)/4-fw;c.fillStyle='#3e2414';c.fillRect(lx-4,58,lw+8,y1-58);for(let i=0;i<2;i++)for(let j=0;j<6;j++){const pw=(lw-3*5)/2,ph=(y1-62-7*5)/6;pane(c,lx+5+i*(pw+5),62+5+j*(ph+5),pw,ph,R)}}
    if(sill){c.fillStyle='#6e2c26';c.fillRect(0,y1,w,h-y1);c.fillStyle='rgba(0,0,0,.18)';for(let y=y1;y<h;y+=9)c.fillRect(0,y,w,1.5)}});
  // upper windows: white frames with a green inner frame, green mullions between (v2 7:27)
  const winTex=(n,seed)=>canvasTex(150*n,190,(c,w,h)=>{const R=rng(seed);c.fillStyle='#1b4f3f';c.fillRect(0,0,w,h);const ww=w/n;
    for(let i=0;i<n;i++){const x=i*ww;c.fillStyle='#e6e8e3';c.fillRect(x+7,6,ww-14,h-12);c.fillStyle='#1b4f3f';c.fillRect(x+17,16,ww-34,h-32);pane(c,x+21,20,ww-42,h-40,R);
      if(i%2){c.fillStyle='#1b4f3f';c.fillRect(x+ww/2-2,20,4,h-40)}}});
  // the green door at each stair top: double leaf, glazed above, white grille panels below (v2 7:24, 7:27)
  const doorTex=canvasTex(128,256,(c,w,h)=>{const R=rng(5);c.fillStyle='#1b4f3f';c.fillRect(0,0,w,h);for(const k of[0,1]){const x=7+k*(w-14)/2,lw=(w-14)/2-6;
    pane(c,x+3,8,lw,h*.25,R);pane(c,x+3,h*.27,lw,h*.27,R);c.fillStyle='#d4d8d6';c.fillRect(x+3,h*.57,lw,h*.4);c.strokeStyle='#9aa09e';c.lineWidth=1;for(let y=h*.57;y<h*.97;y+=7){c.beginPath();c.moveTo(x+3,y);c.lineTo(x+3+lw,y);c.stroke()}
    for(let xx=x+3;xx<x+3+lw;xx+=7){c.beginPath();c.moveTo(xx,h*.57);c.lineTo(xx,h*.97);c.stroke()}c.fillStyle='#1b4f3f';c.fillRect(x+3,h*.55,lw,5)}});
  const parTex=canvasTex(256,64,(c,w,h)=>{c.fillStyle='#ffffff';c.fillRect(0,0,w,h);c.fillStyle='rgba(20,10,10,.4)';for(let x=0;x<w;x+=11)c.fillRect(x,0,2.5,h);c.fillStyle='rgba(255,220,220,.06)';for(let x=5;x<w;x+=11)c.fillRect(x,0,2,h)},{rep:[(L-2*WS)/2.8,1]});
  const grateTex=canvasTex(256,32,(c,w,h)=>{c.fillStyle='#55575a';c.fillRect(0,0,w,h);c.fillStyle='#17191b';for(let x=2;x<w;x+=6)c.fillRect(x,4,3,h-8);c.fillStyle='#7d7f80';c.fillRect(0,0,w,3);c.fillRect(0,h-3,w,3)},{rep:[(L+14)/1.2,1]});
  const apronTex=canvasTex(256,256,(c,w,h)=>{const R=rng(611);c.fillStyle='#b9b4ad';c.fillRect(0,0,w,h);for(let i=0;i<5000;i++){const v=R();c.fillStyle=`rgba(${v<.5?60:255},${v<.5?58:252},${v<.5?55:245},${.05+R()*.08})`;c.fillRect(R()*w,R()*h,1+R()*2,1+R()*2)}
    c.fillStyle='rgba(70,68,64,.45)';c.fillRect(0,0,w,2);c.fillRect(0,0,2,h)},{rep:[(L+14)/3,10/3]});
  const paverTex=canvasTex(256,256,(c,w,h)=>{const R=rng(613);c.fillStyle='#8a6a5e';c.fillRect(0,0,w,h);for(let y=0;y<h;y+=16)for(let x=((y/16)%2)*16-16;x<w;x+=32){const v=R()*22;c.fillStyle=`rgb(${150+v|0},${82+v*.6|0},${66+v*.5|0})`;c.fillRect(x+1,y+1,30,14)}},{rep:[1.2,9]});
  // ---- the broad terrace stairs at both ends (v2 7:24, v3 11:30: 19 risers, maroon tiles, light worn nosings), each with an open grey stringer and a
  //   brick side wall under it, green barred railings on both ends and one central handrail; a green door at the top
  const NOSE=M('#9c6a60',.8);
  //   Each stair has a narrower side flight along its WEST edge, behind a barred railing: on the west stair it climbs the west wall with a mid landing
  //   (v3 11:30, v2 7:24 "diagonal flight up the west side"), on the east stair it is the grey-stringered flight seen against the facade (v2 7:27).
  const SW=1.3,KL=11,GRYS=Object.assign(dpsGrey(),{side:T3.DoubleSide});
  const prof=land=>k=>land?(k<=KL?k+1:k)*H1/(NR-1):(k+1)*RS;   // tread k height (k=0..NR-2); the last riser at ZP reaches H1
  const cheek=(x,side,hf)=>{const c=[[ZF,0]];for(let k=1;k<NR-1;k++)c.push([ZF+k*TR,hf(k-1)]);c.push([ZP,hf(NR-2)]);   // inner corners of the steps
    const s1=new T3.Shape();c.forEach((p,i)=>i?s1.lineTo(p[0],p[1]):s1.moveTo(p[0],p[1]));for(let i=c.length-1;i>=0;i--)s1.lineTo(c[i][0],Math.max(0,c[i][1]-.5));
    const s2=new T3.Shape();s2.moveTo(ZF,0);c.forEach(p=>s2.lineTo(p[0],Math.max(0,p[1]-.5)));s2.lineTo(ZP,0);
    for(const[sh,mat,o]of[[s1,GRYS,.035],[s2,BRK,.025]]){const m=new T3.Mesh(new T3.ShapeGeometry(sh),mat);m.position.set(x+side*o,0,0);m.rotation.y=-Math.PI/2;m.receiveShadow=true;g.add(m)}};
  const flight=(xa,xb,hf)=>{const w=xb-xa,xc=(xa+xb)/2;for(let k=0;k<NR-1;k++){const h=hf(k),z0=ZF+k*TR;gbox(g,w,h,TR+.01,STR,xc,h/2,z0+TR/2);gbox(g,w,.03,.05,NOSE,xc,h+.005,z0+.03);fl(rect(xa,z0,xb,z0+TR),h)}};
  const rail3=(x,hf,land)=>{const pts=land?[[ZF+.02,hf(0)],[ZF+KL*TR+.1,hf(KL)],[ZF+(KL+2)*TR-.05,hf(KL)],[ZP-.02,H1]]:[[ZF+.02,hf(0)],[ZP-.02,H1]];
    for(let i=0;i<pts.length-1;i++)railing([x,pts[i][1],pts[i][0]],[x,pts[i+1][1],pts[i+1][0]],.95,{bars:.12,post:1.55,bottom:.12});segC([x,ZF],[x,ZP],H1+1.1)};
  const stair=(x0,x1,east)=>{const land=false,hb=prof(false),hs=prof(land),xs1=x0+SW;
    flight(xs1,x1,hb);flight(x0,xs1,hs);
    gbox(g,x1-x0,H1,ZH-ZP,STR,(x0+x1)/2,H1/2,(ZP+ZH)/2);   // the mass under the top landing / gallery
    cheek(x0,-1,hs);cheek(x1,1,hb);
    rail3(x0+.06,hs,land);rail3(x1-.06,hb,false);   // railings only at the two ends (user photos)
    // one central handrail in the middle of the broad part, open space either side (v2 7:29: railings at both ends, a single one in the middle)
    {const x=(x0+x1)/2,k0=5;railing([x,hb(k0),ZF+k0*TR+.15],[x,H1,ZP-.1],.9,{bars:0,post:2.2,second:false,bottom:null})}};
  stair(0,WS,false);stair(L-WS,L,true);
  // small windows/canopies seen on the stair masses: west outer cheek (v3 11:30) and the east stair's inner cheek (v2 7:27, v3 11:50)
  {const gw=dpsGridMat(3,3,57);pl(1.4,1.3,-.03,1.5,ZP-1.3,-Math.PI/2,gw);
    const xi=L-WS-.03;pl(1.1,1.6,xi,1.05,ZP-.75,-Math.PI/2,gw);gbox(g,.55,.08,1.5,GRY,xi-.27,2.0,ZP-.72)}
  // ---- ground floor: grey columns, 3 bays of brown glazed doors/windows, red wall up to the green fascia (v2 7:27, v3 11:50)
  gbox(g,XB1-XB0,H1-.3,D-.6-(ZP+.5),RED,(XB0+XB1)/2,(H1-.3)/2,(ZP+.5+D-.6)/2);
  for(let k=0;k<3;k++){const xc=XB0+(k+.5)*B;pl(B-.45,FB-.45,xc,.1+(FB-.45)/2,ZP+.49,FRONT,new T3.MeshStandardMaterial({map:glazeTex(k===0,70+k),roughness:.5}))}
  for(let k=0;k<=3;k++){const x=XB0+k*B;gbox(g,.45,FB,.45,GRY,x,FB/2,ZP+.2);const p=W(x,ZP+.2);COLL.push({cx:p[0],cz:p[1],r:.32})}
  for(const[x0,x1]of[[WS,XB0],[XB1,L-WS]]){gbox(g,x1-x0,H1-.3,.1,DARK,(x0+x1)/2,(H1-.3)/2,ZP+1.1)}   // the shaded recess in each gap
  gbox(g,L-2*WS,.32,ZH-ZP+.1,M('#9a9690',.9),L/2,H1-.16,(ZP+ZH)/2-.05);   // gallery slab
  {const fm=M('#1f8a55',.6);gbox(g,L-2*WS,FT-FB,.14,fm,L/2,(FB+FT)/2,ZP-.05);pl(L-2*WS,FT-FB,L/2,(FB+FT)/2,ZP-.125,FRONT,new T3.MeshStandardMaterial({map:fasciaTex,roughness:.55,emissive:COL('#0d1f16'),emissiveMap:fasciaTex}))}
  // ---- upper front, all in the post line: parapet (green railing on red panels) or plain red wall under the windows, 4 windows per bay between
  //   grey posts, the doors at the stair tops in grey surrounds (west: red 2.95 m | door | grey 1.2 m | 4 narrow windows; east: red 1.3 m | door | 4 windows)
  {const DS=T3.DoubleSide,redW=Object.assign(dpsMaroon(),{side:DS}),greyW=Object.assign(dpsGrey(),{side:DS}),doorM=new T3.MeshStandardMaterial({map:doorTex,roughness:.5,side:DS});
    const band=(x0,x1,y0b,y1b,mat)=>pl(x1-x0,y1b-y0b,(x0+x1)/2,(y0b+y1b)/2,ZW,FRONT,mat);
    const win=(x0,x1,n,seed)=>band(x0,x1,SILL,WT,new T3.MeshStandardMaterial({map:winTex(n,seed),roughness:.4,side:DS}));
    // sill level
    band(0,3.3,H1,SILL,redW);band(4.8,WS,H1,SILL,redW);band(L-WS,32.77,H1,SILL,redW);band(34.17,L,H1,SILL,redW);
    band(WS,L-WS,FT,SILL,Object.assign(dpsMaroon(),{map:parTex,emissiveMap:parTex,side:DS}));   // campus maroon (user)
    // window level and the doors
    band(0,2.95,SILL,EB0,redW);band(2.95,3.3,H1,EB0,greyW);band(3.3,4.8,H1,WT,doorM);band(4.8,6.0,H1,EB0,greyW);win(6.0,XB0-.2,4,81);
    for(let k=0;k<3;k++)win(XB0+k*B+.2,XB0+(k+1)*B-.2,4,82+k);
    win(XB1+.2,32.47,4,86);band(32.47,32.77,H1,EB0,greyW);band(32.77,34.17,H1,WT,doorM);band(34.17,L,SILL,EB0,redW);
    band(3.3,4.8,WT,EB0,greyW);band(32.77,34.17,WT,EB0,greyW);band(6.0,32.47,WT,EB0,redW);
    band(0,L,EB1,RY(ZW)+.05,redW);   // the strip of wall above the eave beam, under the roof
    // grey posts on the bay lines and at the corners, the eave beam on them
    for(let k=0;k<=3;k++)gbox(g,.4,EB0-FT,.4,GRY,XB0+k*B,(FT+EB0)/2,ZP+.2);
    for(const x of[.2,L-.2])gbox(g,.4,EB0,.4,GRY,x,EB0/2,ZP+.2);
    gbox(g,L+.2,EB1-EB0,.45,GRY,L/2,(EB0+EB1)/2,ZP+.2);
    // the green railing in front of the red panels, with thin green poles beside two posts and the three flags (red, green, yellow, east to west)
    railing([WS,FT,ZP-.02],[L-WS,FT,ZP-.02],SILL-FT,{bars:0,post:1.5,bottom:.05});
    for(const x of[XB0+B+.35,XB0+2*B+.35])rod([x,SILL,ZP-.08],[x,EB0,ZP-.08],.025,GRN);
    for(const[x,col]of[[XB0+2.5*B-.4,'#c2262a'],[XB0+1.5*B-.3,'#2f8a3a'],[XB0+.5*B+.2,'#e2b21c']]){rod([x,SILL,ZP-.08],[x,EB0-.15,ZP-.08],.025,GRN);
      const sh=new T3.Shape();sh.moveTo(0,0);sh.lineTo(.32,-.08);sh.lineTo(.04,-1.35);sh.closePath();const f=new T3.Mesh(new T3.ShapeGeometry(sh),M(col,.8,{side:DS}));f.position.set(x+.02,EB0-.2,ZP-.12);f.rotation.y=FRONT+.5;g.add(f)}
    for(const[x,col]of[[.75,'#d9480f'],[L-.75,'#2456b8']]){rod([x,H1+.9,ZP-.3],[x,H1+2.7,ZP-.3],.03,GRN);
      const sh=new T3.Shape();sh.moveTo(0,0);sh.lineTo(.36,-.08);sh.lineTo(.05,-1.4);sh.closePath();const f=new T3.Mesh(new T3.ShapeGeometry(sh),M(col,.8,{side:DS}));f.position.set(x+.03,H1+2.6,ZP-.34);f.rotation.y=FRONT+.5;g.add(f)}
    // white downpipe at the east gap (v2 7:27)
    rod([L-WS-.25,.1,ZP-.25],[L-WS-.25,HE-.15,ZP-.25],.05,WHITE);rod([L-WS-.25,HE-.15,ZP-.25],[L-WS-.25,HE-.05,-.05],.05,WHITE);
    // the gallery behind the windows: walkable from the doors at the stair tops
    fl(rect(.4,ZP-.02,L-.4,ZH-.1),H1);
    segC([0,ZW],[3.25,ZW],H1+3);segC([4.85,ZW],[32.72,ZW],H1+3);segC([34.22,ZW],[L,ZW],H1+3);segC([.05,ZP],[.05,ZH],H1+4);segC([L-.05,ZP],[L-.05,ZH],H1+4);
    pl(L,RY(ZH)-H1,L/2,(H1+RY(ZH))/2,ZH,FRONT,dpsBrickMat(L,RY(ZH)-H1))}   // the hall's front wall at the back of the gallery
  // ---- the hall: brick gables in a grey frame (v3 10:54, 11:30), plain rear wall; one low-pitched corrugated roof over everything
  {const ZE=D-.6;
    for(const x of[0,L]){const sh=new T3.Shape();sh.moveTo(ZP,0);sh.lineTo(ZE,0);sh.lineTo(ZE,RY(ZE));sh.lineTo(ZR,RY(ZR));sh.lineTo(ZP,RY(ZP));sh.closePath();
      const m=new T3.Mesh(new T3.ShapeGeometry(sh),BRK);m.position.set(x+(x?.01:-.01),0,0);m.rotation.y=-Math.PI/2;m.receiveShadow=m.castShadow=true;g.add(m);
      const sd=x?1:-1,xo=x+sd*.06;
      for(let z=ZP+.2;z<ZE;z+=5.9){const h=RY(z);gbox(g,.14,h,.4,GRY,xo,h/2,z)}gbox(g,.14,RY(ZE),.4,GRY,xo,RY(ZE)/2,ZE-.2);
      for(const y of[H1-.2,HE-.15])gbox(g,.14,.32,ZE-ZP,GRY,xo,y,(ZP+ZE)/2);
      for(const[za,zb]of[[ZP,ZR],[ZR,ZE]]){const l=Math.hypot(zb-za,RY(zb)-RY(za)),r=gbox(g,.14,.4,l,GRY,xo,(RY(za)+RY(zb))/2-.3,(za+zb)/2);r.rotation.x=-Math.atan2(RY(zb)-RY(za),zb-za)}
      const gw=dpsGridMat(3,3,58),vw=dpsGridMat(1,4,59);for(let z=ZP+6.5;z<ZE-2;z+=5.9){pl(1.6,1.3,xo+sd*.02,1.6,z,sd*Math.PI/2,gw);pl(.7,2.4,xo+sd*.02,H1+1.9,z,sd*Math.PI/2,vw)}}
    pl(L,HE,L/2,HE/2,ZE+.01,0,dpsBrickMat(L,HE));gbox(g,L,.3,.16,GRY,L/2,H1-.2,ZE+.08);
    // the small concrete canopy over a door in the west wall, beyond the stair (v3 11:30)
    gbox(g,1.3,.12,3,M('#a19e98',.9),-.65,2.75,ZP+3.6);pl(1.3,2.3,-.02,1.2,ZP+3.6,-Math.PI/2,new T3.MeshStandardMaterial({map:doorTex,roughness:.6}));
    // roof: front slope from the eave line to the ridge, rear slope to the rear eave; gutter, ridge cap and grey verges
    const OV=.5,tilt=Math.atan(TP);
    for(const[za,zb,s]of[[0,ZR,-1],[ZR,D,1]]){const l=Math.hypot(zb-za,(zb-za)*TP)+.05,geo=boxUV(new T3.BoxGeometry(L+2*OV,.07,l),L+2*OV,.07,l,3.2,3.2),r=new T3.Mesh(geo,ROOF);
      r.position.set(L/2,(RY(za)+RY(zb))/2+.06,(za+zb)/2);r.rotation.x=s*tilt;r.castShadow=r.receiveShadow=true;g.add(r);
      for(const x of[-OV,L+OV]){const v=gbox(g,.06,.22,l,GRY,x,(RY(za)+RY(zb))/2,(za+zb)/2);v.rotation.x=s*tilt}}
    {const l=Math.hypot(D-ZR,(D-ZR)*TP),sp=solarPlane(L*.92,l*.86);sp.position.set(L/2,(RY(ZR)+RY(D))/2+.15,(ZR+D)/2);sp.rotation.x=tilt;g.add(sp)}   // satellite: solar rows over the whole rear (south) slope
    gbox(g,L+2*OV,.12,.6,ROOF,L/2,RY(ZR)+.12,ZR);gbox(g,L+2*OV,.12,.12,GRY,L/2,HE-.02,-.02);
    COLL.push({poly:rect(0,ZH,L,ZE),h:y0+RY(ZR)+.5});COLL.push({poly:[W(-.05,ZP+.4),W(L+.05,ZP+.4),W(L+.05,ZH),W(-.05,ZH)],h:y0+H1-.3})}
  // ---- ivy and bushes: a big climber up the west gap to the roof (v2 7:24, 7:27), a lighter one at the east gap with bushes at its foot
  {const R=rng(733),N=1500,lf=new T3.InstancedMesh(new T3.IcosahedronGeometry(1,0),M('#3d5a2a',.95),N),dm=new T3.Object3D(),cc=new T3.Color(),cols=['#56743a','#647f42','#4b6634','#6f8a48','#425c2e'];let i=0;
    const put=(x,y,z,s)=>{if(i>=N)return;dm.position.set(x,y,z);dm.rotation.set(R()*3,R()*3,0);dm.scale.set(s,s*.8,s);dm.updateMatrix();lf.setMatrixAt(i,dm.matrix);lf.setColorAt(i,cc.set(cols[(R()*cols.length)|0]));i++};
    const climb=(xc,n,top,r0,r1)=>{for(let k=0;k<n;k++){const t=Math.pow(R(),.8),y=t*top,r=(r0*(1-t)+r1*t)*Math.sqrt(R()),a=R()*Math.PI*2;put(xc+Math.cos(a)*r+Math.sin(y*1.3+xc)*.35,y+.2,ZP-.25-Math.abs(Math.sin(a))*r*.6,.13+R()*.14)}};
    climb(XB0-.55,520,HE-.1,1.6,.55);climb(XB1+.55,90,HE-.6,.45,.3);   // thinned to the frames: a loose climber west, a thin one east
    const bush=(x0,x1,z0,z1,n,h)=>{for(let k=0;k<n;k++)put(x0+R()*(x1-x0),.25+R()*h,z0+R()*(z1-z0),.25+R()*.18)};
    const BZ=1.35;bush(26.3,27.5,-4.4*BZ,-.2,220,1.4);bush(8.0,9.2,-3.6*BZ,-.3,110,1.0);
    // rose bushes in the two main beds
    const roses=[];const bed=(x0,x1,z0,z1,n,ok=()=>true)=>{for(let k=0;k<n;k++){const x=x0+R()*(x1-x0),z=z0+R()*(z1-z0),y=.3+R()*.85;if(!ok(x,z))continue;put(x,y,z,.2+R()*.12);if(R()<.4)roses.push([x,y+.18,z])}};
    bed(12.4,16.6,-4.9*BZ,-.9,200,(x,z)=>x>12.35+1.3*Math.max(0,(-z-3.51)/3.51));bed(18.4,23.0,-4.9*BZ,-.9,230,(x,z)=>x>18.4+1.8*Math.max(0,(-z-3.51)/3.51));
    lf.count=i;lf.instanceColor.needsUpdate=true;lf.castShadow=true;lf.receiveShadow=true;g.add(lf);
    const fm=new T3.InstancedMesh(new T3.IcosahedronGeometry(.07,0),M('#ffffff',.6),roses.length),fc=['#f2c8d4','#e9e6e0','#d8476a','#f7f0f2','#e88aa0'];
    roses.forEach((p,k)=>{dm.position.set(...p);dm.scale.setScalar(1);dm.updateMatrix();fm.setMatrixAt(k,dm.matrix);fm.setColorAt(k,cc.set(fc[k%fc.length]))});fm.instanceColor.needsUpdate=true;g.add(fm);
    for(const[x,r]of[[XB0-.55,1.2],[XB1+.55,.8]]){const p=W(x,ZP-.8);COLL.push({cx:p[0],cz:p[1],r})}}
  // ---- flower beds in low teal railings on the apron: two big beds funnelling the path to the middle bay, a small one by each stair (v2 7:27, v3 11:50)
  {const beds=[[[17.0,-.7],[17.0,-5.2],[13.3,-5.2],[12.0,-2.6],[12.0,-.7],[17.0,-.7]],[[18.0,-.7],[18.0,-2.6],[19.8,-5.2],[23.4,-5.2],[23.4,-.7],[18.0,-.7]],
               [[25.8,-.4],[25.8,-4.9],[27.8,-4.9]],[[7.65,-5.2],[9.6,-5.2],[9.6,-2.8]]].map(b=>b.map(p=>[p[0],p[1]*1.35]));   // beds 1.35x deeper than first drawn (v2 7:27 fit: fronts ~7 m out)
    const soil=M('#4a3a2c',1);
    for(const b of beds){for(let k=0;k<b.length-1;k++){const a=b[k],c=b[k+1];railing([a[0],0,a[1]],[c[0],0,c[1]],.85,{bars:.11,post:1.8,bottom:.1});segC(a,c,.95)}}
    for(const b of beds.slice(0,2)){const sh=new T3.Shape();b.forEach((p,k)=>k?sh.lineTo(p[0],-p[1]):sh.moveTo(p[0],-p[1]));const m=new T3.Mesh(new T3.ShapeGeometry(sh),soil);m.rotation.x=-Math.PI/2;m.position.y=.06;m.receiveShadow=true;g.add(m)}
    // blue dustbin at the east stair foot, orange hose cabinet by the small east bed, the thin green pole with a rope by the west stairs
    {const bin=new T3.Mesh(new T3.CylinderGeometry(.26,.22,.8,12),M('#1d4fa8',.5));bin.position.set(28.6,.4,ZF-.5);bin.castShadow=true;g.add(bin)}
    gbox(g,.55,.55,.25,M('#d2541c',.6),26.9,.95,-6.4);rod([6.3,0,ZD+.35],[6.3,1.6,ZD+.35],.03,GRN);rod([6.3,1.55,ZD+.35],[7.4,1.5,ZD+.2],.012,WHITE)}
  // ---- apron: concrete along the whole front with a long steel-grated drain parallel to the building, the paved passage along the west wall (v3 11:30)
  {const cz=(ZD-1.1+ZP)/2;const c=W(L/2+2,cz);flat(c[0],c[1],L+14,ZP-(ZD-1.1),new T3.MeshStandardMaterial({map:apronTex,roughness:.95,polygonOffset:true,polygonOffsetFactor:-5}),ry,.17);
    const d=W(L/2+2,ZD);flat(d[0],d[1],L+14,.38,new T3.MeshStandardMaterial({map:grateTex,roughness:.6,metalness:.4,polygonOffset:true,polygonOffsetFactor:-7}),ry,.18);
    const p=W(-2.3,(ZP+D-1)/2-.5);flat(p[0],p[1],4.2,D-ZP-1,new T3.MeshStandardMaterial({map:paverTex,roughness:.9,polygonOffset:true,polygonOffsetFactor:-5}),ry,.17)}
  // instanced railing bars and posts
  {const dm=new T3.Object3D();for(const[arr,r]of[[BARS,.011],[POSTS,.03]]){const im=new T3.InstancedMesh(new T3.CylinderGeometry(r,r,1,4).translate(0,.5,0),GRN,arr.length);
    arr.forEach((b,k)=>{dm.position.set(b[0],b[1],b[2]);dm.scale.set(1,b[3],1);dm.updateMatrix();im.setMatrixAt(k,dm.matrix)});im.castShadow=true;g.add(im)}}
  FEAT.push({t:'poly',pts:rect(0,0,L,D),c:DPS_PAL.pink,k:'bld',name:'DPS Indoor Stadium'});
}
</script>
