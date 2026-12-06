<script>
/* ================= W1 · core: renderer, sky, light, procedural textures ================= */
const T3=THREE, V3=T3.Vector3, COL=(c)=>new T3.Color(c);
const IS_TOUCH=matchMedia('(pointer:coarse)').matches||('ontouchstart' in window&&innerWidth<1000);
const LOW=IS_TOUCH;
if(IS_TOUCH)document.body.classList.add('touch');
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), sstep=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hash2(x,y,s){let h=Math.imul(x|0,374761393)^Math.imul(y|0,668265263)^Math.imul(s|0,1442695041);h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
function vnoise(x,y,s){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  return lerp(lerp(hash2(xi,yi,s),hash2(xi+1,yi,s),u),lerp(hash2(xi,yi+1,s),hash2(xi+1,yi+1,s),u),v)}
function fbm(x,y,s,o=5){let v=0,a=.5,f=1,n=0;for(let k=0;k<o;k++){v+=a*vnoise(x*f,y*f,s+k*31);n+=a;a*=.5;f*=2.02}return v/n}
function ridged(x,y,s,o=5){let v=0,a=.5,f=1,n=0;for(let k=0;k<o;k++){let r=1-Math.abs(vnoise(x*f,y*f,s+k*17)*2-1);v+=a*r*r;n+=a;a*=.5;f*=2.05}return v/n}

/* renderer */
const app=document.getElementById('app');
const renderer=new T3.WebGLRenderer({antialias:!LOW,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio||1,LOW?1.25:1.75));
renderer.outputEncoding=T3.LinearEncoding;renderer.toneMapping=T3.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T3.PCFSoftShadowMap;
app.appendChild(renderer.domElement);
const scene=new T3.Scene();
const camera=new T3.PerspectiveCamera(58,1,.1,16000);
function onResize(){const w=innerWidth,h=innerHeight;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
addEventListener('resize',onResize);onResize();
const MAXANISO=renderer.capabilities.getMaxAnisotropy();

/* sky dome: physically-flavoured gradient with sun disc, glow and stars */
const skyU={sunDir:{value:new V3(0,1,0)},top:{value:COL('#3d7fd0')},hor:{value:COL('#cfe3f2')},glow:{value:COL('#ffd2a0')},night:{value:0},time:{value:0}};
const skyMat=new T3.ShaderMaterial({uniforms:skyU,side:T3.BackSide,depthWrite:false,fog:false,
 vertexShader:`varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w;}`,
 fragmentShader:`uniform vec3 sunDir,top,hor,glow;uniform float night,time;varying vec3 vP;
 float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,45.164)))*43758.5453);}
 void main(){float e=vP.y;vec3 c=mix(hor,top,pow(clamp(e,0.,1.),.55));
  c=mix(c,hor*.7,clamp(-e*3.,0.,1.));
  float d=max(dot(vP,sunDir),0.);c+=glow*pow(d,8.)*.55+glow*pow(d,64.)*.6;
  c+=vec3(1.,.95,.85)*smoothstep(.9994,.99975,d)*8.*(1.-night);
  vec3 q=floor(vP*420.);float s=step(.9975,h(q))*smoothstep(.02,.25,e);c+=vec3(s)*night*(.6+.4*sin(time*2.+h(q)*40.));
  gl_FragColor=vec4(c,1.);
  #include <tonemapping_fragment>
  #include <encodings_fragment>
 }`});
const sky=new T3.Mesh(new T3.SphereGeometry(9000,48,24),skyMat);sky.frustumCulled=false;sky.renderOrder=-1;scene.add(sky);
/* environment lighting baked from the sky for PBR reflections */
const pmrem=new T3.PMREMGenerator(renderer);const envScene=new T3.Scene();envScene.add(new T3.Mesh(new T3.SphereGeometry(100,32,16),skyMat));
let envRT=null;function bakeEnv(){if(envRT)envRT.dispose();envRT=pmrem.fromScene(envScene,.04);scene.environment=envRT.texture}

const hemi=new T3.HemisphereLight(0xcfe3ff,0x4a5a3a,.5);scene.add(hemi);
const sun=new T3.DirectionalLight(0xffffff,2.6);sun.castShadow=true;
sun.shadow.mapSize.set(LOW?1024:2048,LOW?1024:2048);const SC=sun.shadow.camera;SC.left=-95;SC.right=95;SC.top=95;SC.bottom=-95;SC.near=1;SC.far=900;
sun.shadow.bias=-.0004;sun.shadow.normalBias=.04;scene.add(sun);scene.add(sun.target);
scene.fog=new T3.Fog(0xcfe3f2,700,12000);

/* time of day → sun, sky, fog, exposure, night lights */
const ENV={hour:13.6,night:0,season:'autumn',lightsOn:false};
const nightMats=[];   // materials whose emissiveIntensity follows night
function setTime(hr,rebake=true){ENV.hour=hr;const t=(hr-6)/12;const el=Math.sin(clamp(t,-.15,1.15)*Math.PI)*1.08-.04;const az=lerp(-1.9,1.9,clamp(t,0,1))+Math.PI;
  const dir=new V3(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).normalize();
  skyU.sunDir.value.copy(dir.y<-.05?new V3(-dir.x,.5,-dir.z).normalize():dir);
  const day=sstep(-.06,.25,el),gold=sstep(.32,.02,el)*sstep(-.1,.02,el),night=1-sstep(-.12,.02,el);ENV.night=night;
  const top=COL('#0a1430').lerp(COL('#2f6fc4'),day);top.lerp(COL('#3a3f78'),gold*.5);
  const hor=COL('#1c2848').lerp(COL('#cfe2f0'),day);hor.lerp(COL('#f3a86f'),gold*.85);
  skyU.top.value.copy(top);skyU.hor.value.copy(hor);skyU.glow.value.copy(COL('#ffd8a8').lerp(COL('#ff8a4a'),gold));skyU.night.value=night;
  sun.position.copy(dir).multiplyScalar(400);sun.intensity=lerp(0,2.3,sstep(-.02,.2,el));sun.color.copy(COL('#ffffff').lerp(COL('#ffb070'),gold));
  hemi.intensity=lerp(.08,.32,day);hemi.color.copy(COL('#24345a').lerp(COL('#cfe3ff'),day));hemi.groundColor.copy(COL('#151a22').lerp(COL('#5b5a40'),day));
  scene.fog.color.copy(hor).multiplyScalar(.93).lerp(COL('#0b1424'),night*.6);renderer.toneMappingExposure=lerp(1.3,.92,day);
  ENV.lightsOn=night>.25||el<.06;for(const m of nightMats)m.emissiveIntensity=m.userData.base*(ENV.lightsOn?lerp(.35,1,night):0);
  if(rebake)bakeEnv()}

/* ---------- procedural canvas textures ---------- */
function canvasTex(w,h,draw,{rep=[1,1],srgb=true}={}){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');draw(g,w,h);
  const t=new T3.CanvasTexture(c);t.wrapS=t.wrapT=T3.RepeatWrapping;t.repeat.set(rep[0],rep[1]);t.anisotropy=Math.min(8,MAXANISO);t.userData=t.userData||{};t.userData.canvas=c;return t}
function speckle(g,w,h,base,vary,n,seed,sz=2){g.fillStyle=base;g.fillRect(0,0,w,h);const R=rng(seed);for(let i=0;i<n;i++){const v=(R()-.5)*vary;g.fillStyle=`rgba(${v>0?255:0},${v>0?255:0},${v>0?255:0},${Math.abs(v)})`;g.fillRect(R()*w,R()*h,sz*(.5+R()),sz*(.5+R()))}}
const TEX={};
TEX.grass=canvasTex(512,512,(g,w,h)=>{speckle(g,w,h,'#c9d6b0',.22,26000,1,2.2);const R=rng(9);for(let i=0;i<2600;i++){g.strokeStyle=`rgba(${60+R()*60|0},${90+R()*60|0},${30+R()*30|0},.35)`;g.lineWidth=1;const x=R()*w,y=R()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(R()-.5)*3,y-3-R()*5);g.stroke()}},{rep:[1,1]});
TEX.rockSoil=canvasTex(512,512,(g,w,h)=>{speckle(g,w,h,'#b7b2aa',.28,30000,12,2.2);g.strokeStyle='rgba(60,50,40,.18)';for(let i=0;i<220;i++){g.lineWidth=1+Math.random()*2;const x=Math.random()*w,y=Math.random()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+(Math.random()-.5)*30,y+8+Math.random()*26);g.stroke()}});
TEX.snow=canvasTex(256,256,(g,w,h)=>speckle(g,w,h,'#f4f7fa',.06,6000,2,2));
TEX.dirt=canvasTex(512,512,(g,w,h)=>speckle(g,w,h,'#b58a62',.25,30000,3,2));
TEX.asphalt=canvasTex(512,512,(g,w,h)=>speckle(g,w,h,'#55585c',.35,40000,4,1.6));
TEX.paving=canvasTex(512,512,(g,w,h)=>{speckle(g,w,h,'#c9c2b4',.18,20000,5,1.6);g.strokeStyle='rgba(80,70,60,.45)';g.lineWidth=2;for(let y=0;y<=h;y+=64){g.beginPath();g.moveTo(0,y);g.lineTo(w,y);g.stroke();for(let x=(y/64%2)*32;x<=w;x+=64){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+64);g.stroke()}}});
TEX.brick=canvasTex(512,512,(g,w,h)=>{g.fillStyle='#d4ccc0';g.fillRect(0,0,w,h);const R=rng(6);const bh=16,bw=46;for(let y=0;y<h;y+=bh)for(let x=-((y/bh)%2)*bw/2;x<w;x+=bw){const r=206+R()*26,gg=92+R()*18,b=62+R()*14;g.fillStyle=`rgb(${r|0},${gg|0},${b|0})`;g.fillRect(x+1.5,y+1.5,bw-3,bh-3)}});
TEX.tin=canvasTex(256,256,(g,w,h)=>{for(let x=0;x<w;x++){const v=200+Math.sin(x/w*Math.PI*16)*40;g.fillStyle=`rgb(${v|0},${v|0},${v|0})`;g.fillRect(x,0,1,h)}const R=rng(7);for(let i=0;i<300;i++){g.fillStyle=`rgba(90,60,40,${R()*.12})`;g.fillRect(R()*w,R()*h,2+R()*10,1+R()*3)}});
TEX.bark=canvasTex(256,256,(g,w,h)=>{speckle(g,w,h,'#7d7066',.3,9000,8,2);g.strokeStyle='rgba(40,30,25,.5)';for(let i=0;i<40;i++){g.lineWidth=1+Math.random()*2;const x=Math.random()*w;g.beginPath();g.moveTo(x,0);for(let y=0;y<h;y+=16)g.lineTo(x+Math.sin(y*.05+i)*4,y);g.stroke()}});
TEX.water=canvasTex(512,512,(g,w,h)=>{const id=g.createImageData(w,h);const H=(x,y)=>fbm(x/64,y/64,11,4);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const dx=H((x+1)%w,y)-H((x-1+w)%w,y),dy=H(x,(y+1)%h)-H(x,(y-1+h)%h);const n=new V3(-dx*6,-dy*6,1).normalize();const p=(y*w+x)*4;id.data[p]=(n.x*.5+.5)*255;id.data[p+1]=(n.y*.5+.5)*255;id.data[p+2]=(n.z*.5+.5)*255;id.data[p+3]=255}
  g.putImageData(id,0,0)},{srgb:false,rep:[30,30]});
/* chinar leaf cluster card (alpha) */
function leafCard(seed,lobes,cnt=34){return canvasTex(256,256,(g,w,h)=>{const R=rng(seed);g.clearRect(0,0,w,h);
  for(let i=0;i<cnt;i++){const x=w/2+(R()-.5)*w*.78,y=h/2+(R()-.5)*h*.78;if(Math.hypot(x-w/2,y-h/2)>w*.44)continue;const s=12+R()*18,r=R()*6.28,l=200+R()*55|0;
    g.save();g.translate(x,y);g.rotate(r);g.fillStyle=`rgb(${l},${l},${l})`;g.beginPath();
    if(lobes){for(let k=0;k<=10;k++){const a=k/10*Math.PI*2-Math.PI/2,rr=k%2?s*.45:s;g.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}}else g.ellipse(0,0,s*.35,s,0,0,7);
    g.fill();g.strokeStyle='rgba(60,60,60,.5)';g.lineWidth=1;g.beginPath();g.moveTo(0,-s);g.lineTo(0,s*.8);g.stroke();g.restore()}},{})}
TEX.chinarLeaf=leafCard(21,true);TEX.poplarLeaf=leafCard(22,false,95);
TEX.grassBlade=canvasTex(128,128,(g,w,h)=>{const R=rng(31);g.clearRect(0,0,w,h);for(let i=0;i<26;i++){const x=10+R()*(w-20),l=h*(.5+R()*.48),c=150+R()*90|0;g.strokeStyle=`rgb(${c*.7|0},${c|0},${c*.5|0})`;g.lineWidth=2+R()*2;g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x+(R()-.5)*12,h-l*.6,x+(R()-.5)*26,h-l);g.stroke()}});
TEX.flower=canvasTex(64,64,(g)=>{g.clearRect(0,0,64,64);g.fillStyle='#ffffff';for(let k=0;k<6;k++){g.save();g.translate(32,32);g.rotate(k/6*Math.PI*2);g.beginPath();g.ellipse(0,-13,6,13,0,0,7);g.fill();g.restore()}g.fillStyle='#e0402e';g.fillRect(30,14,4,18);g.fillStyle='#f3c34a';g.beginPath();g.arc(32,32,4,0,7);g.fill()});

/* building facade: 4 bays × 3 floors per tile, with matching emissive + roughness maps */
const FACADE_TILE={w:14,h:10.8};
function facade(style,seed){const W=512,H=396,bw=W/4,fh=H/3,R=rng(seed);const lit=[];for(let i=0;i<12;i++)lit.push(R()<.55);
  const S={cream:{wall:'#e3d6bd',trim:'#b8a27f',frame:'#6d4a2e',glass:['#5f7d93','#9db6c6']},
    brick:{wall:null,trim:'#d8cbb3',frame:'#efe6d6',glass:['#4d6b80','#8fb0c4']},
    white:{wall:'#e9e8e2',trim:'#9aa2a8',frame:'#3b4148',glass:['#41627a','#a8c4d6']},
    grey:{wall:'#b9bcbc',trim:'#7f8789',frame:'#2f3438',glass:['#3a5a70','#93b4c8'],ribbon:true},
    concrete:{wall:'#6f736e',trim:'#5c605c',frame:'#e8e8e4',glass:['#3d4f5c','#8ea3b0']},
    glass:{wall:'#8f9a9f',trim:'#5f686c',frame:'#2a3035',glass:['#2f5168','#a4c6dc'],curtain:true},
    kids:{wall:'#f2d27a',trim:'#e4602f',frame:'#2f6fb8',glass:['#5f8fb0','#b8d6e8']},
    pink:{wall:'#e9c7b8',trim:'#a46a55',frame:'#ffffff',glass:['#56738a','#a5c0d0']},
    dps:{wall:null,trim:'#c9c6bf',frame:'#6a3d22',glass:['#3d4f5c','#8ea3b0'],pil:true},
    dpsblue:{wall:'#d9d4c8',trim:'#8d8b85',frame:'#3c4a5a',glass:['#3d4f5c','#8ea3b0'],pil:true},
    dpsmain:{wall:'#a3442f',trim:DPS_PAL.trim,frame:DPS_PAL.frame,glass:['#34444d','#a9bcc6'],main:true}}[style];
  const win=(g,x,y,w,h,mode,i)=>{if(mode==='c'){const gr=g.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,S.glass[1]);gr.addColorStop(1,S.glass[0]);g.fillStyle=gr}
    else if(mode==='e')g.fillStyle=lit[i]?`rgb(255,${200+R()*30|0},${130+R()*40|0})`:'#000';else g.fillStyle='#202020';g.fillRect(x,y,w,h)};
  const mainFacade=(g,mode)=>{if(mode==='c')dpsBrickCourse(g,W,H,R,7,22);
    for(let f=0;f<3;f++){const y0=f*fh;if(mode==='c'){g.fillStyle=S.trim;g.fillRect(0,y0+fh-15,W,15);g.fillStyle='rgba(0,0,0,.22)';g.fillRect(0,y0+fh,W,2);g.fillStyle=S.trim;for(let b=0;b<=4;b++)g.fillRect(b*bw-6,y0,12,fh)}
      for(let b=0;b<4;b++){const x=b*bw+17,y=y0+24,ww=bw-34,hh=fh-15-24-14;if(mode==='c'){g.fillStyle=S.trim;g.fillRect(x-6,y+hh+2,ww+12,6);g.fillStyle=DPS_PAL.frameD;g.fillRect(x-4,y-4,ww+8,hh+8)}
        win(g,x,y,ww,hh,mode,f*4+b);if(mode==='c'){g.fillStyle=S.frame;for(let k=1;k<6;k++)g.fillRect(x+ww*k/6-(k===3?3:2),y,k===3?6:4,hh);g.fillRect(x,y+hh*.3,ww,4);
          g.fillStyle='rgba(240,236,226,.55)';for(let k=0;k<6;k++)if(R()<.5)g.fillRect(x+ww*k/6+3,y+hh*.3+5,ww/6-6,hh*.66-6);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x+4,y+4,ww/6-8,hh*.26)}
        else if(mode==='r'){g.fillStyle='#262626';g.fillRect(x,y,ww,hh)}}}};
  const draw=(mode)=>canvasTex(W,H,(g)=>{
    if(mode==='c'){if(S.wall){speckle(g,W,H,S.wall,.08,9000,seed,1.5)}else{g.drawImage(TEX.brick.userData.canvas,0,0,W,H)}}
    else g.fillStyle=mode==='e'?'#000':'#e6e6e6',g.fillRect(0,0,W,H);
    if(S.main){mainFacade(g,mode);return}
    for(let f=0;f<3;f++){const y0=f*fh;
      if(mode==='c'){g.fillStyle=S.trim;g.fillRect(0,y0+fh-8,W,8)}
      if(S.curtain){for(let b=0;b<4;b++){const x=b*bw+3;win(g,x,y0+6,bw-6,fh-18,mode,f*4+b);if(mode==='c'){g.fillStyle=S.frame;g.fillRect(x+bw/2-4,y0+6,3,fh-18)}}continue}
      if(S.ribbon){win(g,8,y0+fh*.3,W-16,fh*.42,mode,f*4+(R()*4|0));if(mode==='c'){g.fillStyle=S.frame;for(let x=8;x<W;x+=bw/2)g.fillRect(x,y0+fh*.3,3,fh*.42)}continue}
      if(S.pil){if(mode==='c'){g.fillStyle=S.trim;g.fillRect(0,y0+fh-19,W,19);for(const b of[0,2,4])g.fillRect(b*bw-7,y0,14,fh);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(0,y0+fh-1,W,2)}
        for(let b=0;b<4;b++){const x=b*bw+(b%2?6:bw*.3),y=y0+fh*.27,ww=bw*.64,hh=fh*.46;if(mode==='c'){g.fillStyle=S.frame;g.fillRect(x-4,y-4,ww+8,hh+8);g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x-6,y+hh+4,ww+12,5)}
          win(g,x,y,ww,hh,mode,f*4+b);if(mode==='c'){g.fillStyle=S.frame;for(let k=1;k<4;k++)g.fillRect(x+ww*k/4-2,y,4,hh);g.fillRect(x,y+hh*.32,ww,4);g.fillStyle='rgba(255,255,255,.14)';g.fillRect(x+3,y+hh*.36,ww/4-6,hh*.6)}
          else if(mode==='r'){g.fillStyle='#262626';g.fillRect(x,y,ww,hh)}}continue}
      for(let b=0;b<4;b++){const x=b*bw+bw*.22,y=y0+fh*.24,ww=bw*.56,hh=fh*.5;
        if(mode==='c'){g.fillStyle=S.frame;g.fillRect(x-5,y-5,ww+10,hh+10);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x-7,y+hh+5,ww+14,5)}
        win(g,x,y,ww,hh,mode,f*4+b);if(mode==='c'){g.fillStyle=S.frame;g.fillRect(x+ww/2-2,y,4,hh);g.fillRect(x,y+hh*.42,ww,3);g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x+2,y+2,ww*.22,hh-4)}
        else if(mode==='r'){g.fillStyle='#262626';g.fillRect(x,y,ww,hh)}}}
  },{srgb:mode==='c'});
  const map=draw('c'),em=draw('e'),rough=draw('r');return{map,em,rough}}
const FACADES={};function facadeMat(style){if(FACADES[style])return FACADES[style];const f=facade(style,style.length*97+3);
  const m=new T3.MeshStandardMaterial({map:f.map,roughnessMap:f.rough,roughness:1,metalness:.05,emissiveMap:f.em,emissive:COL('#ffd9a0'),emissiveIntensity:0});
  if(style==='dpsmain'){m.color=COL(DPS_PAL.tint);const k=(COL(DPS_PAL.em).r/COL(DPS_PAL.tint).r).toFixed(4);m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n\ttotalEmissiveRadiance+='+k+'*diffuseColor.rgb;')};m.customProgramCacheKey=()=>'dpsmainday2'}   /* same day lift as dpsBrickMat (em/tint) so every brick wall reads the same maroon in sun and shade; the include needs its <> or the lift never applies */
  m.userData.base=1.1;nightMats.push(m);return FACADES[style]=m}

/* materials library */
const MAT={
  wall:new T3.MeshStandardMaterial({color:'#e3d6bd',roughness:.92}),
  trim:new T3.MeshStandardMaterial({color:'#8a7a66',roughness:.85}),
  concrete:new T3.MeshStandardMaterial({color:'#a9a9a4',roughness:.95,map:TEX.paving}),
  paving:new T3.MeshStandardMaterial({map:TEX.paving,roughness:.9,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
  asphalt:new T3.MeshStandardMaterial({map:TEX.asphalt,roughness:.85,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
  dirt:new T3.MeshStandardMaterial({map:TEX.dirt,roughness:1,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
  brick:new T3.MeshStandardMaterial({map:TEX.brick,roughness:.9}),
  bark:new T3.MeshStandardMaterial({map:TEX.bark,roughness:1,color:'#a39488'}),
  metal:new T3.MeshStandardMaterial({color:'#3a3f44',roughness:.4,metalness:.7}),
  darkMetal:new T3.MeshStandardMaterial({color:'#1d2024',roughness:.5,metalness:.6}),
  tank:new T3.MeshStandardMaterial({color:'#15171a',roughness:.6}),
  white:new T3.MeshStandardMaterial({color:'#f2f2ee',roughness:.6}),
  bulb:new T3.MeshStandardMaterial({color:'#fff6e0',emissive:COL('#ffd58a'),emissiveIntensity:0}),
};
MAT.bulb.userData.base=3;nightMats.push(MAT.bulb);
function tinMat(color){const m=new T3.MeshStandardMaterial({color,map:TEX.tin,bumpMap:TEX.tin,bumpScale:.04,roughness:.5,metalness:.35,side:T3.DoubleSide});m.userData.tin=color;return m}
const ROOFMATS=[];function roofMat(c){const m=tinMat(c);const k=new T3.Color(c);if(k.r>k.g*1.5&&k.r>k.b*1.25){m.metalness=.06;m.roughness=.78}ROOFMATS.push(m);return m}
/* clay-tile roof (Google satellite: the Main Block's north half and its gable wing are brown-red clay tiles, not sheet): staggered courses, each tile darker at its lower lip.
   rx,ry = texture repeats per UV unit; rot turns the courses for faces whose UV v runs along the ridge */
const TILE_CNV=canvasTex(256,256,(g,w,h)=>{g.fillStyle='#5c5c5c';g.fillRect(0,0,w,h);const R=rng(77);for(let y=0,r=0;y<h;y+=16,r++)for(let x=(r%2)*16-16;x<w;x+=32){const v=205+R()*50|0,gr=g.createLinearGradient(0,y,0,y+16);gr.addColorStop(0,`rgb(${v},${v},${v})`);gr.addColorStop(.75,`rgb(${v*.86|0},${v*.86|0},${v*.86|0})`);gr.addColorStop(1,`rgb(${v*.55|0},${v*.55|0},${v*.55|0})`);g.fillStyle=gr;g.fillRect(x+1,y,30,15)}});
function tileRoofMat(c,rx=1,ry=1,rot=0){const t=TILE_CNV.clone();t.needsUpdate=true;t.repeat.set(rx,ry);t.center.set(.5,.5);t.rotation=rot;const m=new T3.MeshStandardMaterial({color:c,map:t,bumpMap:t,bumpScale:.05,roughness:.86,metalness:0,side:T3.DoubleSide});m.userData.tin=c;ROOFMATS.push(m);return m}
const DPS_TILE='#643222';   // the clay-tile colour on the satellite
/* the Main Block's palette and materials, taken from its front (main-building.png). Every campus building is built from these:
   red brick walls, light grey bands and pillars, brown/orange wooden window and door frames, the grey sheet roof. */
const DPS_PAL={mortar:'#c4a092',tint:'#8e8e8e',em:'#5a5a5a',body:'#8a4a3c',grey:'#8e9192',greyE:'#3c3e3f',greyD:'#7e8183',greyDE:'#323435',trim:'#e8eaeb',
  frame:'#b06a35',frameD:'#8a4f26',roof:'#9a9ea1',ceil:'#d6d4cd',pink:'#86372f'};   // pink = the sheet roofs round the main ground (photos)   // trim = the grey band colour as a texel under the brick recipe
function dpsBrickCourse(c,w,h,R,rowH,bw){c.fillStyle=DPS_PAL.mortar;c.fillRect(0,0,w,h);for(let y=0,r=0;y<h;y+=rowH,r++)for(let x=(r%2)*bw/2-bw/2;x<w;x+=bw){const v=R();c.fillStyle=`rgb(${176+v*20|0},${70+v*14|0},${54+v*10|0})`;c.fillRect(x+bw/24,y+rowH/8,bw*11/12,rowH*3/4)}}
const DPS_BRICK=canvasTex(256,256,(c,w,h)=>dpsBrickCourse(c,w,h,rng(91),16,48));
function dpsBrickMat(w,h){const t=DPS_BRICK.clone();t.needsUpdate=true;t.repeat.set(w/1.1,h/.37);return new T3.MeshStandardMaterial({map:t,emissiveMap:t,roughness:.95,color:DPS_PAL.tint,envMapIntensity:.25,emissive:COL(DPS_PAL.em)})}
function dpsGrey(){return new T3.MeshStandardMaterial({color:DPS_PAL.grey,roughness:.9,envMapIntensity:.3,emissive:COL(DPS_PAL.greyE)})}
function dpsGreyD(){return new T3.MeshStandardMaterial({color:DPS_PAL.greyD,roughness:.9,envMapIntensity:.3,emissive:COL(DPS_PAL.greyDE)})}
const DPS_WT={};
function dpsWinMat(n,fan,seed){const k=n+'|'+fan+'|'+seed;if(DPS_WT[k])return DPS_WT[k];const t=canvasTex(90*n,300,(c,w,h)=>{const R=rng(seed);c.fillStyle=DPS_PAL.frame;c.fillRect(0,0,w,h);const fw=13,fh=fan?h*.25:0,lw=(w-fw)/n;
       const pane=(x,y,pw,ph)=>{const gr=c.createLinearGradient(x,y,x+pw*.6,y+ph);gr.addColorStop(0,'#a9b6bb');gr.addColorStop(.45,'#5d6c73');gr.addColorStop(1,'#323c41');c.fillStyle=gr;c.fillRect(x,y,pw,ph);
         if(R()<.3){c.fillStyle='rgba(232,224,206,.7)';const cw=pw*(.35+R()*.5);c.fillRect(R()<.5?x:x+pw-cw,y,cw,ph)}c.fillStyle='rgba(255,255,255,.16)';c.beginPath();c.moveTo(x+pw*.15,y+ph);c.lineTo(x+pw*.42,y+ph);c.lineTo(x+pw*.9,y);c.lineTo(x+pw*.63,y);c.fill()};
       for(let i=0;i<n;i++){const x=fw/2+i*lw;if(fan){pane(x+fw/2,fw,(lw-fw*1.5)/2,fh-fw*1.5);pane(x+fw/2+(lw-fw*1.5)/2+fw/2,fw,(lw-fw*1.5)/2,fh-fw*1.5)}pane(x+fw/2,fh+fw/2,lw-fw,h-fh-fw*1.5)}
       c.strokeStyle=DPS_PAL.frameD;c.lineWidth=fw;c.strokeRect(fw/2,fw/2,w-fw,h-fw)});return DPS_WT[k]=new T3.MeshStandardMaterial({map:t,roughness:.45,metalness:.05,color:'#949494',envMapIntensity:.3,emissive:COL('#4a4a4a'),emissiveMap:t})}
function dpsGridMat(cols,rows,seed){const k='g'+cols+'|'+rows+'|'+seed;if(DPS_WT[k])return DPS_WT[k];const t=canvasTex(70*cols,70*rows,(c,w,h)=>{const R=rng(seed),fw=11,pw=(w-fw)/cols,ph=(h-fw)/rows;c.fillStyle=DPS_PAL.frame;c.fillRect(0,0,w,h);
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const x=fw+i*pw,y=fw+j*ph,ww=pw-fw,hh=ph-fw;const gr=c.createLinearGradient(x,y,x+ww*.6,y+hh);gr.addColorStop(0,'#a9b6bb');gr.addColorStop(.45,'#5d6c73');gr.addColorStop(1,'#323c41');c.fillStyle=gr;c.fillRect(x,y,ww,hh);
      if(R()<.28){c.fillStyle='rgba(232,224,206,.7)';c.fillRect(x,y,ww,hh)}c.fillStyle='rgba(255,255,255,.15)';c.fillRect(x+ww*.18,y,ww*.2,hh)}
    c.strokeStyle=DPS_PAL.frameD;c.lineWidth=14;c.strokeRect(7,7,w-14,h-14)});
  return DPS_WT[k]=new T3.MeshStandardMaterial({map:t,roughness:.45,metalness:.05,color:'#949494',envMapIntensity:.3,emissive:COL('#4a4a4a'),emissiveMap:t})}

/* geometry helpers */
function boxUV(geo,w,h,d,tw,th){const uv=geo.attributes.uv;const sizes=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let f=0;f<6;f++)for(let k=0;k<4;k++){const i=f*4+k;uv.setXY(i,uv.getX(i)*sizes[f][0]/tw,uv.getY(i)*sizes[f][1]/th)}uv.needsUpdate=true;return geo}
function merge(items){let n=0;const parts=items.map(it=>{let g=it.g.index?it.g.toNonIndexed():it.g.clone();if(it.m)g.applyMatrix4(it.m);n+=g.attributes.position.count;return[g,it.c]});
  const P=new Float32Array(n*3),N=new Float32Array(n*3),U=new Float32Array(n*2),C=new Float32Array(n*3);let o=0;
  for(const[g,c]of parts){const cnt=g.attributes.position.count;P.set(g.attributes.position.array,o*3);N.set(g.attributes.normal.array,o*3);if(g.attributes.uv)U.set(g.attributes.uv.array,o*2);
    const cc=c||[1,1,1];for(let i=0;i<cnt;i++){C[(o+i)*3]=cc[0];C[(o+i)*3+1]=cc[1];C[(o+i)*3+2]=cc[2]}o+=cnt;g.dispose()}
  const out=new T3.BufferGeometry();out.setAttribute('position',new T3.BufferAttribute(P,3));out.setAttribute('normal',new T3.BufferAttribute(N,3));out.setAttribute('uv',new T3.BufferAttribute(U,2));out.setAttribute('color',new T3.BufferAttribute(C,3));return out}
const M4=()=>new T3.Matrix4();
function mat4(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1){return M4().compose(new V3(x,y,z),new T3.Quaternion().setFromEuler(new T3.Euler(rx,ry,rz)),new V3(sx,sy,sz))}
/* text on a canvas, for signboards and memory markers */
function textTex(lines,{w=1024,h=256,bg='#1e3a2c',fg='#f4efe2',font='Young Serif',size=88,border='#d8b25a'}={}){return canvasTex(w,h,(g)=>{g.fillStyle=bg;g.fillRect(0,0,w,h);if(border){g.strokeStyle=border;g.lineWidth=10;g.strokeRect(14,14,w-28,h-28)}
  g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';const L=Array.isArray(lines)?lines:[lines];L.forEach((t,i)=>{const s=i===0?size:size*.5;g.font=`${i===0?'':'500 '}${s}px "${i===0?font:'Figtree'}", Georgia, sans-serif`;
  g.fillText(t,w/2,h/2+(i-(L.length-1)/2)*size*.85,w-60)})})}
</script>
