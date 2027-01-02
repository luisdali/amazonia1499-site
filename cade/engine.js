
(()=>{'use strict';
const A=window.ATLAS,Q=new URLSearchParams(location.search),$=id=>document.getElementById(id),TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const PX=4.2426,PY=2.1213,PH=5.196,P=(x,y,h=0)=>[(x-y)*PX,(x+y)*PY-h*PH];
const touch=matchMedia('(pointer:coarse)').matches,small=Q.has('small')||(touch&&Math.min(screen.width,screen.height)<700),HALF=small?.5:1;
const cv=$('cena'),c=cv.getContext('2d'),tc=document.createElement('canvas');tc.width=tc.height=9;const tx=tc.getContext('2d',{willReadFrequently:true});
const G=window.G={A,P,O:[],lang:0,t:0,cam:{x:0,y:0,z:1},achados:new Set(),pedidos:{},tocados:new Set(),fase:'capa',PX,PY,PH,rnd,clamp,luz:0,som:true};
const L=t=>Array.isArray(t)?t[G.lang]??t[1]:t;G.L=L;

const VS=window.VERSAO?'?v='+window.VERSAO:'';const PG=[];G.load=on=>{let n=0;const use=new Set();for(const k in A.s)for(const f of A.s[k].f)if(f>=0)use.add(A.f[f][0]);return Promise.all([...use].map(p=>new Promise((ok,no)=>{const u='art/'+(small?'s':'a')+p+'.webp'+VS;let r=0;const i=new Image();i.onload=()=>{PG[p]=i;on(++n/use.size);ok()};i.onerror=()=>r++<3?setTimeout(()=>i.src=u+(VS?'&':'?')+'r='+r,r*1200):no(Error('picture page '+p));i.src=u})))};
const frameOf=(s,t,once)=>{const n=s.f.length;if(n<2)return s.f[0];let i=Math.floor(t*s.fps);if(once)i=Math.min(n-1,i);else if(s.m=='p'){const m=2*n-2;i=((i%m)+m)%m;if(i>=n)i=m-i}else i=((i%n)+n)%n;return s.f[i]};
const blit=G.blit=(g,fi,sc)=>{const f=A.f[fi];if(!f||!PG[f[0]])return;const k=.5*sc;g.drawImage(PG[f[0]],f[1]*HALF,f[2]*HALF,f[3]*HALF,f[4]*HALF,-f[5]*k,-f[6]*k,f[3]*k,f[4]*k)};

G.icon=(el,name,t=0,pad=.1,al='c',cr)=>{const s=A.s[name],f=A.f[frameOf(s,t)];if(!PG[f[0]])return;const g=el.getContext('2d'),W=el.width,H=el.height;g.clearRect(0,0,W,H);if(cr){const k=W/cr[2],x=f[5]+cr[0]-cr[2]/2,y=f[6]+cr[1];g.imageSmoothingQuality='high';g.drawImage(PG[f[0]],f[1]*HALF,f[2]*HALF,f[3]*HALF,f[4]*HALF,-x*k,-y*k,f[3]*k,f[4]*k);return}if(cr===0){const l=f[3]/f[4],R={'i-machado':[1.55,.27,-.6],'i-flauta':[1.25,.5,-.6],'i-remo':[1.75,.76,.5],'i-tipiti':[1.15,.5,.5],'i-fuso':[1.1,.5,.4],'i-pena':[1.15,.5,-.4]}[name]||[1,.5,0],k=R[0]*Math.min(.86*W/Math.max(f[3],f[4]),.98*W/Math.hypot(f[3],f[4]));g.save();g.translate(W/2,H/2);g.rotate(R[2]);g.imageSmoothingQuality='high';g.drawImage(PG[f[0]],f[1]*HALF,f[2]*HALF,f[3]*HALF,f[4]*HALF,-f[3]*k*(l>1?R[1]:.5),-f[4]*k*(l>1?.5:R[1]),f[3]*k,f[4]*k);g.restore();return}const k=Math.min(W*(1-2*pad)/f[3],H*(1-2*pad)/f[4]);g.imageSmoothingQuality='high';g.drawImage(PG[f[0]],f[1]*HALF,f[2]*HALF,f[3]*HALF,f[4]*HALF,(W-f[3]*k)/2,al=='b'?H-f[4]*k:(H-f[4]*k)/2,f[3]*k,f[4]*k)};

let uid=0;G.add=(s,x,y,o={})=>{if(!A.s[s])throw Error('no picture: '+s);o={s,x,y,h:0,k:0,sc:1,n:0,ph:Math.random()*3,id:o.id||'o'+uid++,wt:-9,...o};G.O.push(o);if(!o.auto)dirty=1;return o};
G.get=id=>G.O.find(o=>o.id==id);G.tira=o=>{const i=G.O.indexOf(o);if(i>=0)G.O.splice(i,1)};let dirty=1;G.sort=()=>dirty=1;
const key=o=>(o.chao?-1000:0)+o.x+o.y+o.k;
G.toca=(o,clip,dur,then)=>{o.clip=clip;o.ct=G.t;const s=A.s[clip];o.ce=G.t+(dur||(s.m=='p'?(2*s.f.length-2):s.f.length)/s.fps);o.once=s.m=='o'?1:0;o.then=then};
G.muda=(o,s)=>{o.s=s;o.clip=null;o.ph=0;o.pt=G.t};
const pose=o=>{let[X,Y]=P(o.x,o.y,o.h),sx=o.sc*(o.fl?-1:1),sy=o.sc,r=o.r||0,d=G.t-o.wt;if(d<1.1&&d>=0){const e=Math.exp(-d*4.2),w=Math.sin(d*17)*e;if(o.wk=='shake')r+=w*.07;else if(o.wk=='hop'){Y-=Math.abs(Math.sin(d*9))*e*26;sy*=1+w*.08}else if(o.wk=='drop')Y-=0;else{sx*=1-w*.09;sy*=1+w*.13}}
 if(G.calmo)return[X,Y,sx,sy,r];if(o.boia)Y+=Math.sin(G.t*1.3+o.ph*4)*2.4;if(o.vento)r+=Math.sin(G.t*.8+o.x*.09+o.y*.05)*.012*o.vento;if(o.gira)r+=Math.sin(G.t*1.6+o.ph)*o.gira;return[X,Y,sx,sy,r]};
const cur=o=>{if(o.clip){if(G.t>o.ce){o.clip=null;const f=o.then;o.then=null;if(f)f(o)}else return frameOf(A.s[o.clip],G.t-o.ct,o.once)}const s=A.s[o.s];return o.parado?s.f[0]:s.m=='o'?s.f[o.laco?Math.floor((G.t+o.ph)*s.fps)%s.f.length:0]:frameOf(s,G.t+o.ph)};
const put=(g,o)=>{const[X,Y,sx,sy,r]=pose(o);g.translate(X,Y);if(r)g.rotate(r);if(sx!=1||sy!=1)g.scale(sx,sy);if(o.a!=null)g.globalAlpha=o.a;if(o.fundo){g.beginPath();g.rect(-120,-400,240,400);g.clip();g.translate(0,o.fundo*PH)}blit(g,cur(o),1);if(o.a!=null)g.globalAlpha=1};

const hits=(o,wx,wy,r)=>{const[X,Y,sx,sy]=pose(o),f=A.f[cur(o)];if(!f)return 0;const w=Math.max(f[5],f[3]-f[5])*.5*Math.abs(sx)+r,u=f[6]*.5*sy+r,d=(f[4]-f[6])*.5*sy+r;if(wx<X-w||wx>X+w||wy<Y-u||wy>Y+d)return 0;
 tx.setTransform(1,0,0,1,0,0);tx.clearRect(0,0,9,9);const k=4.5/Math.max(r,1);tx.save();tx.setTransform(k,0,0,k,4.5-wx*k,4.5-wy*k);put(tx,o);tx.restore();let D;try{D=tx.getImageData(0,0,9,9).data}catch(e){return 1}for(let i=0;i<81;i++){const a=i%9-4,b=(i/9|0)-4;if(a*a+b*b<=18&&D[i*4+3]>120)return 1}return 0};
G.pick=(wx,wy,r)=>{let best=null;for(let i=G.O.length-1;i>=0;i--){const o=G.O[i];if(o.hid||o.item==null&&!o.guarda||o.mudo)continue;if(hits(o,wx,wy,r*1.6)){best=o;break}}if(best)return best;for(const q of[1.5,r])for(let i=G.O.length-1;i>=0;i--){const o=G.O[i];if(!o.hid&&!o.mudo&&hits(o,wx,wy,q))return o}return null};

G.desenha=(g,n,t=0,meio=0)=>{const s=A.s[n],i=frameOf(s,t);if(meio){const f=A.f[i];g.translate((f[5]-f[3]/2)*.5,(f[6]-f[4]/2)*.5)}blit(g,i,1)};
G.quadro=(g,w,h,x,y,z,o)=>{const M=()=>g.setTransform(z,0,0,z,w/2-x*z,h/2-y*z),eu=()=>g.setTransform(1,0,0,1,0,0);eu();g.globalAlpha=1;g.imageSmoothingQuality='medium';if(o.atras)o.atras();else{g.fillStyle=o.ceu;g.fillRect(0,0,w,h)}M();g.drawImage(base,bx,by,base.width/BS,base.height/BS);for(const q of[...G.O.filter(o.so),...(o.mais||[])].sort((a,b)=>key(a)-key(b))){M();g.save();put(g,q);g.restore()}eu();if(o.luz){g.globalCompositeOperation='multiply';g.fillStyle=`rgb(${o.luz})`;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'}};

const B=[],KP={folha:{c:['#1d1f2a','#2b2f52','#7a2a1a','#efe2c4'],g:60,v:70,l:1.8,s:7,f:'leaf'},agua:{c:['#efe2c4','#e6cfa0','#ffffff'],g:300,v:150,l:.8,s:4,f:'dot'},po:{c:['#e6cfa0','#cfa86e'],g:-8,v:34,l:.8,s:9,f:'puff'},semente:{c:['#b8321f','#c98a3a','#efe2c4'],g:340,v:150,l:1,s:4,f:'dot'},fumo:{c:['#efe2c4'],g:-16,v:7,l:3.2,s:9,f:'puff'},brasa:{c:['#c98a3a','#efe2c4','#b8321f'],g:-60,v:80,l:.9,s:3,f:'dot'},nota:{c:['#1d1f2a','#7a2a1a'],g:-26,v:26,l:1.7,s:9,f:'note'},brilho:{c:['#efe2c4','#c98a3a','#ffffff'],g:0,v:120,l:.9,s:8,f:'star'},pena:{c:['#b8321f','#efe2c4','#2b4fa0'],g:22,v:26,l:2.6,s:9,f:'leaf'}};
G.solta=(k,X,Y,n=10,sp=8)=>{const q=KP[k];if(B.length>420)return;if(G.calmo)n=Math.ceil(n/3);for(let i=0;i<n;i++){const a=rnd(0,TAU),v=q.v*rnd(.35,1);B.push({q,x:X+rnd(-sp,sp),y:Y+rnd(-sp,sp)*.6,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(q.g>50?v*.9:0),t:0,l:q.l*rnd(.7,1.2),c:q.c[Math.random()*q.c.length|0],r:rnd(0,TAU),w:rnd(-4,4),s:q.s*rnd(.7,1.25)})}};
const bits=dt=>{for(let i=B.length-1;i>=0;i--){const b=B[i],q=b.q;b.t+=dt;if(b.t>b.l){B.splice(i,1);continue}b.vy+=q.g*dt;if(q.f!='dot'){b.vx*=1-1.6*dt;b.vy*=1-1.6*dt}b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.w*dt;const u=b.t/b.l,a=u<.12?u/.12:1-Math.max(0,(u-.55)/.45);c.globalAlpha=a*(q.f=='puff'?.34:1);c.fillStyle=b.c;c.save();c.translate(b.x,b.y);
  if(q.f=='dot'){c.beginPath();c.arc(0,0,b.s/2,0,TAU);c.fill()}else if(q.f=='puff'){c.beginPath();c.arc(0,0,b.s*(.5+u*1.3),0,TAU);c.fill()}else if(q.f=='leaf'){c.rotate(b.r);c.beginPath();c.moveTo(-b.s,0);c.quadraticCurveTo(0,-b.s*.7,b.s,0);c.quadraticCurveTo(0,b.s*.7,-b.s,0);c.fill();c.strokeStyle='#1d1f2a';c.lineWidth=1;c.stroke()}else if(q.f=='star'){c.rotate(b.r);c.beginPath();for(let j=0;j<8;j++){const R=j%2?b.s*.3:b.s;c.lineTo(Math.cos(j*TAU/8)*R,Math.sin(j*TAU/8)*R)}c.fill()}else{c.beginPath();c.ellipse(-2,b.s*.5,b.s*.34,b.s*.26,-.4,0,TAU);c.fill();c.fillRect(0,-b.s*.8,1.8,b.s*1.3);c.beginPath();c.moveTo(1,-b.s*.8);c.quadraticCurveTo(b.s*.7,-b.s*.5,b.s*.5,0);c.lineTo(1.5,-b.s*.4);c.fill()}
  c.restore()}c.globalAlpha=1};

let base=null,bx=0,by=0;const BS=small?1:2;
G.monta=draw=>{base=document.createElement('canvas');bx=-170*PX-30;by=-30;base.width=(370*PX+60)*BS;base.height=(370*PY+30+30*PH+40)*BS;const g=base.getContext('2d');g.scale(BS,BS);g.translate(-bx,-by);draw(g)};

let W=0,H=0,D=1,zmin=1,zmax=3;const cam=G.cam;let goal=null;
G.fit=()=>{D=Math.min(devicePixelRatio||1,small?2:2);W=innerWidth;H=innerHeight;cv.width=W*D;cv.height=H*D;const p=W/H;G.box={x0:-740,x1:865,y0:-425,y1:905};const b=G.box,ub=W<700?150:120;zmin=Math.min(W/(b.x1-b.x0),(H-ub)/(b.y1-b.y0-90));zmax=Math.max(2.6,zmin*3.2);document.body.classList.toggle('alto',p<1);segura()};
G.desce=0;const lo=(a,b2,s,v,m=70)=>b2-a<2*s-2*m?(a+b2)/2:clamp(v,a+s-m,b2-s+m),altura=(y,z)=>lo(G.box.y0,G.box.y1+(W<700?150:110)/z,H/2/z,y);
const segura=()=>{const b=G.box;cam.z=clamp(cam.z,zmin,zmax);cam.x=lo(b.x0,b.x1,W/2/cam.z,cam.x);cam.y=altura(cam.y,cam.z)-G.desce/cam.z};
G.linha=Y=>(Y-altura((G.box.y0+G.box.y1)/2+40,zmin))*zmin+H/2+G.desce;
G.zmin=()=>zmin;G.vai=(x,y,z,d=1.1)=>{goal={x0:cam.x,y0:cam.y,z0:cam.z,x,y,z:clamp(z||cam.z,zmin,zmax),t:0,d}};G.inteiro=(d=1)=>G.vai((G.box.x0+G.box.x1)/2,(G.box.y0+G.box.y1)/2+40,zmin,d);
G.tela=(X,Y)=>[(X-cam.x)*cam.z+W/2,(Y-cam.y)*cam.z+H/2];G.mundo=(x,y)=>[(x-W/2)/cam.z+cam.x,(y-H/2)/cam.z+cam.y];
G.mexeu=0;const zoomAt=(x,y,f)=>{goal=null;G.mexeu++;const[a,b]=G.mundo(x,y);cam.z=clamp(cam.z*f,zmin,zmax);cam.x=a-(x-W/2)/cam.z;cam.y=b-(y-H/2)/cam.z;segura()};G.zoom=f=>zoomAt(W/2,H/2,f);G.zoomEm=zoomAt;G.anda=(dx,dy)=>{goal=null;G.mexeu++;cam.x-=dx/cam.z;cam.y-=dy/cam.z;segura()};

const PT=new Map();let mov=0,pin=0,vx=0,vy=0;
cv.addEventListener('pointerdown',e=>{cv.setPointerCapture(e.pointerId);G.mexeu++;PT.set(e.pointerId,[e.clientX,e.clientY]);if(PT.size==1)mov=0;else{mov=99;pin=0}vx=vy=0});
cv.addEventListener('pointermove',e=>{const p=PT.get(e.pointerId);G.mx=e.clientX;G.my=e.clientY;if(!p){G.hov=1;return}const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;if(PT.size==1){mov+=Math.abs(dx)+Math.abs(dy);if(mov>(e.pointerType=='mouse'?5:12)&&G.fase=='jogo'){goal=null;cam.x-=dx/cam.z;cam.y-=dy/cam.z;vx=dx;vy=dy;segura()}}else if(PT.size==2){const[a,b]=[...PT.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pin&&G.fase=='jogo')zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,d/pin);pin=d}});
const up=e=>{if(!PT.has(e.pointerId))return;PT.delete(e.pointerId);pin=0;if(e.type=='pointerup'&&mov<=(e.pointerType=='mouse'?5:12)&&PT.size==0)G.dedo(e.clientX,e.clientY,e.pointerType!='mouse')};cv.addEventListener('pointerup',up);cv.addEventListener('touchend',e=>{if(e.cancelable)e.preventDefault()},{passive:false});cv.addEventListener('pointercancel',up);
cv.addEventListener('wheel',e=>{e.preventDefault();if(G.fase=='jogo')zoomAt(e.clientX,e.clientY,Math.exp(-e.deltaY*.0014))},{passive:false});
G.dedo=(x,y,big)=>{if(G.fase!='jogo'&&G.fase!='festa')return;const[a,b]=G.mundo(x,y);let o=G.pick(a,b,(big?15:5)/cam.z);if(G.marca&&!(o&&(o.item||o.guarda&&hits(o,a,b,1.5)))){let e=o;if(o&&o.guarda)for(let i=G.O.length-1;i>=0;i--)if(!G.O[i].hid&&!G.O[i].mudo&&hits(G.O[i],a,b,1.5)){e=G.O[i];break}o=G.marca(a,b,e)||o}G.aoTocar(o,a,b)};

const WEB=location.protocol!='file:'&&(window.AudioContext||window.webkitAudioContext),S={},LP={},PULSO=new Set(['roda-tambor']);let ac=null,bus=null;

const EXT=new Audio().canPlayType('audio/ogg; codecs="vorbis"')?['.ogg','.m4a']:['.m4a','.ogg'],som=(n,k=0)=>'som/'+n+EXT[k]+VS,LONGOS=['day-a','river','fire-low'];
const liga=()=>{if(!WEB)return;if(!ac){ac=new WEB();bus=ac.createGain();bus.gain.value=G.som?2.3:0;const l=ac.createDynamicsCompressor();l.threshold.value=-6;l.knee.value=3;l.ratio.value=20;l.attack.value=.002;l.release.value=.15;const f=ac.createGain();f.gain.value=.7;bus.connect(l).connect(f).connect(ac.destination)}if(ac.state=='suspended'&&!document.hidden)ac.resume()};
for(const e of['pointerdown','pointerup','keydown'])addEventListener(e,liga,true);
const pega=(n,k)=>fetch(som(n,k)).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((ok,no)=>{const q=ac.decodeAudioData(b,ok,no);if(q&&q.catch)q.catch(no)})),buf=n=>S[n]=S[n]||pega(n,0).catch(()=>pega(n,1)).catch(()=>null);
const play=G.play=(n,v=.6,rate=1,lado=0)=>{if(G.log)G.log.push([G.t,n,v,rate]);if(!G.som||!n)return;if(WEB){liga();const t0=performance.now();buf(n).then(b=>{if(!b||performance.now()-t0>1200)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.playbackRate.value=rate;g.gain.value=v;s.connect(g);if(lado&&ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=clamp(lado,-1,1);g.connect(p).connect(bus)}else g.connect(bus);s.start()});return}
 try{const a=(S[n]=S[n]||new Audio(som(n))).cloneNode();a.volume=clamp(v,0,1);a.preservesPitch=false;a.playbackRate=rate;a.play().catch(()=>{})}catch(e){}};

G.fundo=(n,v)=>{let a=LP[n];if(!a){if(!v)return;a=LP[n]={v:0,alvo:0};if(WEB){liga();a.g=ac.createGain();a.g.gain.value=0;a.g.connect(bus)}if(WEB&&PULSO.has(n))buf(n).then(b=>{if(!b)return;const s=ac.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=Math.min(32,b.duration);s.connect(a.g);s.start()});else{a.el=new Audio(som(n));a.el.loop=true;a.el.addEventListener('error',()=>{if(a.troca)return;a.troca=1;a.el.src=som(n,1);if(a.alvo&&G.som&&!document.hidden)a.el.play().catch(()=>{})});if(WEB)ac.createMediaElementSource(a.el).connect(a.g);else a.el.volume=0}}a.alvo=v;if(v&&G.som&&a.el&&a.el.paused&&!document.hidden)a.el.play().catch(()=>{})};
G.prepara=()=>{if(!WEB)return;for(const n of LONGOS){if(!LP[n])G.fundo(n,1e-4);LP[n].alvo=0}};
const fundos=dt=>{for(const k in LP){const a=LP[k];a.v+=(a.alvo-a.v)*Math.min(1,dt*1.6);if(a.g)a.g.gain.value=a.v;else a.el.volume=clamp(a.v,0,1);if(a.el&&!a.alvo&&a.v<.01&&!a.el.paused)a.el.pause()}};G.vols=()=>Object.fromEntries(Object.entries(LP).map(([k,a])=>[k,a.v]));
const cala=q=>{for(const k in LP){const e=LP[k].el;if(!e)continue;if(q)e.pause();else if(LP[k].alvo)e.play().catch(()=>{})}};
G.mute=()=>{if(bus)bus.gain.value=G.som?2.3:0;cala(!G.som)};
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():ac.resume();cala(document.hidden||!G.som)});

let last=0,acc=0,ms=0;G.passo=[];
const mix=(a,b,u)=>a.map((v,i)=>v+(b[i]-v)*u),rgb=(a,o=1)=>`rgba(${a.map(v=>v|0)},${o})`;
const draw=dt=>{const l=G.luz,f=G.noite||0;
 let a=mix([226,178,140],[232,208,160],l),b=mix([240,206,170],[241,229,202],l);if(f){a=mix(a,[122,42,26],f*.9);b=mix(b,[201,138,58],f)}c.setTransform(1,0,0,1,0,0);const g=c.createRadialGradient(cv.width*.5,cv.height*.42,0,cv.width*.5,cv.height*.45,Math.hypot(cv.width,cv.height)*.55);g.addColorStop(0,rgb(b));g.addColorStop(1,rgb(a));c.fillStyle=g;c.fillRect(0,0,cv.width,cv.height);
 const k=cam.z*D;c.setTransform(k,0,0,k,cv.width/2-cam.x*k,cv.height/2-cam.y*k);c.imageSmoothingEnabled=true;c.imageSmoothingQuality='medium';const M=c.getTransform();
 if(base)c.drawImage(base,bx,by,base.width/BS,base.height/BS);if(G.agua)G.agua(c,G.t);
 if(dirty){G.O.sort((p,q)=>key(p)-key(q));dirty=0}const x0=cam.x-W/2/cam.z,x1=cam.x+W/2/cam.z,y0=cam.y-H/2/cam.z,y1=cam.y+H/2/cam.z;let n=0;
 for(const o of G.O){if(o.hid)continue;const p=P(o.x,o.y,o.h),r=330*o.sc;if(p[0]+r<x0||p[0]-r>x1||p[1]+r*.5<y0||p[1]-r*1.3>y1){if(o.clip)cur(o);continue}c.setTransform(M);if(o.fundo){c.strokeStyle='#b9bcd2';c.lineWidth=2;for(let j=0;j<2;j++){const u=(G.t*.5+j*.5+o.ph)%1;c.globalAlpha=1-u;c.beginPath();c.ellipse(p[0],p[1],14+u*22,6+u*10,0,0,TAU);c.stroke()}c.globalAlpha=1}c.save();put(c,o);c.restore();n++;if(o.luzir){c.setTransform(M);const R=30+Math.sin(G.t*5)*6;c.strokeStyle='#efe2c4';c.lineWidth=4;c.beginPath();c.arc(p[0],p[1]-20,R,0,TAU);c.stroke()}}
 c.setTransform(M);bits(dt);if(G.porcima)G.porcima(c,G.t);
 
 const e=(1-l)*.2;if(e>.012){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='multiply';c.fillStyle=rgb([206,160,184],Math.min(1,e*1.45));c.fillRect(0,0,cv.width,cv.height);c.globalCompositeOperation='source-over'}
 if(f>.01){c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='multiply';c.fillStyle=rgb([214,120,74],f*.62);c.fillRect(0,0,cv.width,cv.height);c.globalCompositeOperation='lighter';c.setTransform(M);for(const q of G.fogos||[]){const p=P(...q),R=150*(1+.06*Math.sin(G.t*9+q[0])),h=c.createRadialGradient(p[0],p[1],0,p[0],p[1],R);h.addColorStop(0,`rgba(255,170,80,${.5*f})`);h.addColorStop(1,'rgba(255,120,40,0)');c.fillStyle=h;c.fillRect(p[0]-R,p[1]-R,2*R,2*R)}c.globalCompositeOperation='source-over'}
 G.nd=n};
const tick=now=>{requestAnimationFrame(tick);if(G.pausa)return;const dt=Math.min(.05,(now-last)/1000||0);last=now;const s0=performance.now();G.t+=dt;
 if(goal){goal.t+=dt/goal.d;const u=Math.min(1,goal.t),e=u*u*(3-2*u);cam.x=goal.x0+(goal.x-goal.x0)*e;cam.y=goal.y0+(goal.y-goal.y0)*e;cam.z=goal.z0*Math.pow(goal.z/goal.z0,e);if(u>=1)goal=null;segura()}else if(!PT.size&&(Math.abs(vx)+Math.abs(vy)>.3)){cam.x-=vx/cam.z;cam.y-=vy/cam.z;vx*=.9;vy*=.9;segura()}
 for(const f of G.passo)f(dt);fundos(dt);
 if(!G.parada)draw(dt);ms+=(performance.now()-s0-ms)*.05;G.ms=ms};

G.retrato=(w,h,x,y,z)=>{const v={...cam};D=1;W=cv.width=w;H=cv.height=h;Object.assign(cam,{x,y,z});G.pose=1;draw(0);G.pose=0;const r=document.createElement('canvas');r.width=w;r.height=h;r.getContext('2d').drawImage(cv,0,0);Object.assign(cam,v);G.fit();draw(0);return r};
G.start=()=>{addEventListener('resize',G.fit);G.fit();G.inteiro(.01);requestAnimationFrame(tick)};G.small=small;G.key=key;
})();
