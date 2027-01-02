
(()=>{'use strict';const G=window.G,{P,PH,play,rnd}=G,$=id=>document.getElementById(id),TAU=Math.PI*2,JE='#1d1f2a',AR='#efe2c4';
const foi=(s,x,y,o={})=>({s,x,y,h:0,k:0,sc:1,n:0,ph:0,wt:-9,...o});

const ceu=(g,w,h,t,mx,my,r)=>{g.fillStyle='#2b2f52';g.fillRect(0,0,w,h);for(let i=0;i<26;i++){const x=(i*.381966%1)*w,y=(i*.27+.05)%1*h*.62;g.globalAlpha=.45+.45*Math.sin(t*1.7+i*2.1);g.fillStyle=AR;g.beginPath();g.arc(x,y,w*.0042*(1+i%3*.5),0,TAU);g.fill()}g.globalAlpha=1;g.fillStyle=AR;g.beginPath();g.arc(w*mx,h*my,w*r,0,TAU);g.fill();g.fillStyle='#e6cfa0';for(const[a,b,c]of[[-.3,-.2,.2],[.25,.3,.28],[.3,-.35,.12]]){g.beginPath();g.arc(w*(mx+a*r),h*my+b*w*r,c*w*r,0,TAU);g.fill()}};
const luz=(g,x,y,R,a)=>{const h=g.createRadialGradient(x,y,0,x,y,R);h.addColorStop(0,`rgba(255,176,90,${a})`);h.addColorStop(1,'rgba(255,120,40,0)');g.globalCompositeOperation='lighter';g.fillStyle=h;g.fillRect(x-R,y-R,2*R,2*R);g.globalCompositeOperation='source-over'};
const escreve=(g,t,x,y,px,a=1)=>{g.save();g.globalAlpha=a;g.font=`${px}px Lilita`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=px*.2;g.strokeStyle=JE;g.strokeText(t,x,y);g.fillStyle=AR;g.fillText(t,x,y);g.restore()};

const DORME=new Set(['oca','fogo-oca','rede']),noite=(g,w,h,t)=>{const z=Math.max(w/330,h/590)*(1+Math.min(t,9)*.012),[cx,cy]=P(49,53,28);
 G.quadro(g,w,h,cx,cy,z,{atras:()=>ceu(g,w,h,t,.76,.13,.1),so:o=>DORME.has(o.id)||/^(pendurados|pote-[cg]|cesto-[ad]|milho-pend|esteira|copa|tronco-[123])/.test(o.s)&&o.x+o.y<165,mais:[foi('dorme.idle',38.5,46.5,{h:16,k:3,sc:.72,ph:0})],luz:[112,120,186]});
 const p=P(68,68,5),q=[(p[0]-cx)*z+w/2,(p[1]-cy)*z+h/2];luz(g,q[0],q[1],z*170*(1+.05*Math.sin(t*8)),.62);
 const r=P(40,44,24),s=[(r[0]-cx)*z+w/2,(r[1]-cy)*z+h/2];for(let i=0;i<3;i++){const u=(t*.34+i/3)%1;escreve(g,'z',s[0]+(u*46+Math.sin(u*7)*8)*z,s[1]-u*92*z,(16+u*17)*z,Math.sin(u*Math.PI))}};

const VAI=[['i-remo',-.34,.5,-.9],['i-flauta',.36,1.25,.8],['i-machado',-.2,2,-.7],['i-peteca',.27,2.75,.5]];
const copa=(g,w,h,t)=>{const z=Math.max(w/560,h/400),d=VAI.reduce((a,v)=>{const q=t-v[2]-.95;return q>0&&q<.6?Math.sin(q*22)*Math.exp(-q*6):a},0);ceu(g,w,h,t,.13,.24,.055);
 const X=w*.55,Y=h*.4;g.save();g.translate(X,h*1.42);g.scale(z*1.5,z*1.5);G.desenha(g,'tronco-2',t);g.restore();
 for(const[s,x,t0,r]of VAI){const u=(t-t0)/.95;if(u<0||u>=1)continue;const e=u*u*(3-2*u),px=X+x*w*(1-e)*1.25,py=h*1.12+(Y+h*.02-h*1.12)*e-Math.sin(u*Math.PI)*h*.1;g.save();g.translate(px,py);g.rotate(r+u*2.4*Math.sign(r));const k=z*(1.15-.45*e);g.scale(k,k);G.desenha(g,s,t,1);g.restore()}
 g.save();g.translate(X,Y);g.rotate(d*.05);g.scale(z*1.6*(1+d*.03),z*1.6*(1-d*.03));G.desenha(g,'copa-cast0',t,1);g.restore();
 g.save();g.globalCompositeOperation='multiply';g.fillStyle='rgb(150,146,196)';g.fillRect(0,0,w,h);g.restore();
 const o=t-3.9;if(o>0){const a=Math.min(1,o*5)*(o%2.6>2.44?.08:1),R=h*.05;for(const s of[-1,1]){g.save();g.translate(X+s*R*1.5,Y+h*.03);g.scale(1,a);g.fillStyle=AR;g.strokeStyle=JE;g.lineWidth=R*.2;g.beginPath();g.arc(0,0,R,0,TAU);g.fill();g.stroke();g.fillStyle=JE;g.beginPath();g.arc(Math.sin(o*1.3)*R*.3,R*.08,R*.5,0,TAU);g.fill();g.restore()}}};

const QUEM=new Set(['canoeira','dono_machado','k_peteca','beiju']),POS={dono_machado:[98,116],beiju:[107,104],k_peteca:[119,110],canoeira:[127,96]};
const manha=(g,w,h,t)=>{const z=Math.max(w/680,h/330),[mx,cy]=P(112,98,24),cx=mx-Math.min(h*.24,w*.14)/z,gente=G.O.filter(o=>QUEM.has(o.id)).map(o=>foi(o.id+(t%5>3.4&&t>2?'.react':'.idle'),...POS[o.id],{ph:o.ph,id:o.id}));
 G.quadro(g,w,h,cx,cy,z,{ceu:'#f1dcb4',so:o=>/^(copa|tronco|oca|tapiri|beijuzeira|canoa|tipiti|moquem)/.test(o.s),mais:gente});
 gente.forEach((o,i)=>{const q=t-.5-i*.38;if(q<0)return;const p=P(o.x,o.y,0),u=Math.min(1,q*4);escreve(g,'?',(p[0]-cx)*z+w/2,(p[1]-cy)*z+h/2-(G.A.f[G.A.s[o.s].f[0]][6]*.5+20+Math.sin(t*3+i)*4)*z,34*z*(u+Math.sin(u*Math.PI)*.4))});
 const c=Math.min(1,Math.max(0,(t-1.6)*2.4)),e=1-(1-c)**3;if(c){const s=h*1.02;g.save();g.translate(w*.02,h-s*.93*e);g.drawImage(rosto(t),0,0,s,s);g.restore()}};
let fr=null;const rosto=t=>{if(!fr){fr=document.createElement('canvas');fr.width=fr.height=700}G.icon(fr,'naneyi.espanto',t,0,'b',[0,-655,350]);return fr};
const CENAS=[[noite,3.6,()=>play('gente-mc-yawn0',.35)],[copa,5.6,()=>play('leaves-0',.5)],[manha,0,()=>play('naneyi-oh',.35)]];
let vivo=null;
const mede=()=>{for(const q of vivo.q){const c=q.c,r=c.getBoundingClientRect(),D=Math.min(devicePixelRatio||1,G.small?1.5:2);c.width=Math.max(2,c.offsetWidth*D);c.height=Math.max(2,c.offsetHeight*D)}};
const entra=()=>{const q=vivo.q[vivo.n++];q.t=0;q.c.classList.add('veio');q.som();$('qmais').hidden=true;if(vivo.n==CENAS.length)setTimeout(()=>{if(vivo)$('qmais').hidden=false},G.calmo?0:1900)};
const acaba=()=>{if(!vivo)return;const f=vivo.fim;vivo=null;const e=$('quadros');G.parada=0;e.classList.add('some');setTimeout(()=>{e.hidden=true;e.classList.remove('some');for(const c of e.querySelectorAll('canvas')){c.classList.remove('veio');c.width=c.height=2}},450);f()};
const adianta=()=>{if(!vivo||G.t-vivo.toque<.35)return;vivo.toque=G.t;vivo.n<CENAS.length?entra():acaba()};

G.passo.push(dt=>{if(!vivo||(vivo.a+=dt)<.045)return;const d=vivo.a;vivo.a=0;for(const q of vivo.q){if(q.t<0)continue;q.t+=d;q.f(q.c.getContext('2d'),q.c.width,q.c.height,G.calmo?Math.max(q.t,q.f==copa?5:3):q.t);if(q.f==copa)for(const v of VAI)if(q.t>v[2]+.95&&q.t-d<=v[2]+.95)play('leaves-0',.4,rnd(1,1.15))}const u=vivo.q[vivo.n-1];if(vivo.n<CENAS.length&&u.t>u.dur)entra()});
G.quadros=fim=>{const e=$('quadros');e.hidden=false;G.fase='quadros';vivo={fim,n:0,a:1,toque:G.t,q:CENAS.map(([f,dur,som],i)=>({f,dur,som,t:-1,c:e.querySelectorAll('canvas')[i]}))};mede();G.parada=1;entra()};
G.quadroToque=adianta;G.quadroPula=acaba;$('quadros').onclick=adianta;$('qpular').onclick=e=>{e.stopPropagation();acaba()};addEventListener('resize',()=>vivo&&mede());
})();
