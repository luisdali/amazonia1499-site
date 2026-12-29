/* Scene 1, "A manhã em que tudo sumiu": the ground of the diorama and where everything stands. Words are in textos.js, rules in jogo.js. */
(()=>{'use strict';const G=window.G,{P,PX,PY,PH,rnd}=G,TAU=Math.PI*2;
const AR='#efe2c4',PA='#e6cfa0',BA='#cfa86e',OC='#c98a3a',UR='#b8321f',TE='#7a2a1a',JE='#1d1f2a',AG='#2b2f52',SX=200,SY=170,ESP=24;
/* a repeatable dice, so the ground is the same every time */
let sd=7;const R=(a=0,b=1)=>{sd=(sd*16807)%2147483647;return a+(b-a)*(sd-1)/2147483646};
const margem=y=>150+Math.sin(y*.05)*5+Math.sin(y*.13+1)*2.4;G.margem=margem;
const path=(g,pts,close=1)=>{g.beginPath();pts.forEach((p,i)=>{const q=P(p[0],p[1],p[2]||0);i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])});if(close)g.closePath()};
const blob=(g,x,y,rx,ry,wob=.05,n=40)=>{const a=R(0,9),pts=[];for(let i=0;i<n;i++){const t=i/n*TAU,k=1+Math.sin(t*3+a)*wob+Math.sin(t*7+a*2)*wob*.5;pts.push([x+Math.cos(t)*rx*k,y+Math.sin(t)*ry*k])}path(g,pts)};
G.monta(g=>{g.lineJoin=g.lineCap='round';
 /* shadow of the whole block on the table */{const q=P(100,85,-ESP);g.save();g.translate(q[0],q[1]+12);g.scale(1,.5);const s=g.createRadialGradient(0,0,300,0,0,800);s.addColorStop(0,'rgba(60,30,10,.34)');s.addColorStop(1,'rgba(60,30,10,0)');g.fillStyle=s;g.beginPath();g.arc(0,0,800,0,TAU);g.fill();g.restore()}
 /* the two cut faces: earth on the left, the river on the right */
 const face=(o,ux,uy,len,f)=>{const q=P(...o);g.save();g.transform(ux*PX,uy*PY,0,PH,q[0],q[1]);g.beginPath();g.rect(0,0,len,ESP);g.clip();f(len);g.restore()};
 const layer=(len,z,am,col,ph)=>{g.fillStyle=col;g.beginPath();g.moveTo(0,ESP+1);for(let x=0;x<=len;x+=2)g.lineTo(x,z+Math.sin(x*.07+ph)*am+Math.sin(x*.19+ph*2)*am*.4);g.lineTo(len,ESP+1);g.fill();g.strokeStyle=JE;g.lineWidth=.3;g.stroke()};
 const terra=len=>{g.fillStyle=BA;g.fillRect(0,0,len,ESP);layer(len,2.2,.4,'#4a2418',1);layer(len,9.5,1.1,'#8a3a22',2.4);layer(len,16,1.2,OC,4);layer(len,20.6,.8,'#e0c48e',.6);
  for(let i=0;i<150;i++){const x=R(0,len),z=R(3.4,ESP-.6);g.fillStyle=z<9.5?[UR,PA,JE][i%3]:z<16?[TE,OC][i%2]:[TE,AR][i%2];g.beginPath();g.ellipse(x,z,R(.2,.6),R(.15,.42),0,0,TAU);g.fill()}
  for(let i=0;i<11;i++){let x=R(4,len*.72),z=2;g.strokeStyle=i%2?PA:TE;g.lineWidth=.42;g.beginPath();g.moveTo(x,z);for(let j=0;j<6;j++)g.lineTo(x+=R(-1.6,1.6),z+=R(.8,1.8));g.stroke()}};
 face([0,SY,0],1,1,SX,len=>{terra(len);g.fillStyle=JE;g.beginPath();g.ellipse(88,11.5,10,4.6,0,0,TAU);g.fill();g.beginPath();g.moveTo(94,11);g.quadraticCurveTo(104,8,104,1);g.lineTo(109,1);g.quadraticCurveTo(108,12,96,15);g.fill();for(const[x,z,k]of[[22,6,0],[30,8,1],[128,6,1],[137,8.4,0],[58,5.6,2]]){g.save();g.translate(x,z);g.rotate(k-.4);g.fillStyle=k%2?'#b3562c':PA;g.strokeStyle=JE;g.lineWidth=.35;g.beginPath();g.moveTo(-3,-1.2);g.lineTo(2.4,-1.8);g.lineTo(3.2,.8);g.lineTo(-.4,2);g.lineTo(-2.8,1);g.closePath();g.fill();g.stroke();g.strokeStyle=k%2?AR:UR;g.beginPath();g.moveTo(-2.3,-.2);g.lineTo(-1,.8);g.lineTo(.2,-.5);g.lineTo(1.4,.5);g.lineTo(2.4,-.6);g.stroke();g.restore()}/* the river's side */const m=margem(SY);g.fillStyle=AG;g.beginPath();g.moveTo(m,1.2);g.lineTo(SX,1.2);g.lineTo(SX,17);g.quadraticCurveTo(m+22,16.5,m+13,9);g.quadraticCurveTo(m+7,3,m,1.2);g.fill();g.strokeStyle=JE;g.lineWidth=.35;g.stroke()});
 {const q=P(SX,SY,0);g.save();g.transform(PX,-PY,0,PH,q[0],q[1]);g.beginPath();g.rect(0,0,SY,ESP);g.clip();g.fillStyle='#8a3a22';g.fillRect(0,0,SY,ESP);layer(SY,17,1,OC,1);layer(SY,20.8,.7,'#e0c48e',3);g.fillStyle='#343a66';g.beginPath();g.moveTo(0,1.2);g.lineTo(SY,1.2);g.lineTo(SY,16);for(let x=SY;x>=0;x-=2)g.lineTo(x,16.6+Math.sin(x*.09)*1.2+Math.sin(x*.31)*.4);g.fill();g.strokeStyle=JE;g.lineWidth=.35;g.stroke();
  g.fillStyle='#262a4a';g.beginPath();g.moveTo(0,9);for(let x=0;x<=SY;x+=3)g.lineTo(x,9.5+Math.sin(x*.12)*.8);for(let x=SY;x>=0;x-=2)g.lineTo(x,16.6+Math.sin(x*.09)*1.2+Math.sin(x*.31)*.4);g.fill();
  for(let i=0;i<26;i++){const x=R(3,SY-3);g.strokeStyle=i%3?OC:PA;g.lineWidth=.5;g.beginPath();g.moveTo(x,16.6);g.quadraticCurveTo(x+R(-2,2),14,x+R(-1.5,1.5),R(10.5,13.4));g.stroke()}for(let i=0;i<34;i++){g.fillStyle=[TE,BA,JE][i%3];g.beginPath();g.ellipse(R(0,SY),17+R(-.2,.6),R(.8,2),R(.5,1),0,0,TAU);g.fill()}g.restore()}
 /* top */const topo=[[0,0],[SX,0],[SX,SY],[0,SY]];path(g,topo);g.fillStyle='#dcb878';g.fill();g.save();path(g,topo);g.clip();
 /* leaf litter under the trees at the back */g.fillStyle='#b98046';const lf=[[0,0],[152,0]];for(let x=152;x>=26;x-=4)lf.push([x,15+Math.sin(x*.11)*4+Math.sin(x*.27)*2]);for(let y=22;y<=SY;y+=4)lf.push([13+Math.sin(y*.1)*4+Math.sin(y*.24)*2,y]);lf.push([0,SY]);path(g,lf);g.fill();
 /* the swept yard and the paths */g.fillStyle='#e6cb95';blob(g,106,92,47,40,.05);g.fill();blob(g,60,60,56,56,.02);g.fill();g.strokeStyle='#e6cb95';g.lineWidth=52;const tr=pts=>{path(g,pts,0);g.stroke()};tr([[100,98],[70,118],[14,122]]);tr([[120,70],[150,92]]);tr([[116,110],[124,150],[122,170]]);
 g.strokeStyle='rgba(122,42,26,.17)';g.lineWidth=2;for(let i=0;i<9;i++){path(g,[...Array(26)].map((_,j)=>{const a=j/25*TAU*.8+i,r=14+i*3.4;return[106+Math.cos(a)*r*1.12,92+Math.sin(a)*r*.92]}),0);g.setLineDash([26,15]);g.stroke()}g.setLineDash([]);
 /* the floor of the oca, a mat of beaten earth */g.fillStyle='#c79a5c';blob(g,58,58,44,44,.008,60);g.fill();g.strokeStyle='rgba(122,42,26,.35)';g.lineWidth=2.4;for(const r of[41,38])  {blob(g,58,58,r,r,.004,60);g.setLineDash([10,9]);g.stroke()}g.setLineDash([]);
 /* the garden: dark earth in beds */for(const[y,w]of[[133,86],[147,86],[161,86]]){g.fillStyle='#4a2418';blob(g,63,y,w/2,5.6,.03,60);g.fill();g.strokeStyle=JE;g.lineWidth=1.6;g.stroke();g.strokeStyle='#7a4a2a';g.lineWidth=2;for(const d of[-2.4,0,2.4]){path(g,[[24,y+d],[102,y+d]],0);g.setLineDash([16,10]);g.stroke()}g.setLineDash([])}
 /* crumbs: leaves, pebbles, seeds */for(let i=0;i<900;i++){const x=R(1,150),y=R(1,SY-1),mata=x<17||y<18;if(!mata&&(i%4||Math.hypot(x-58,y-58)<44))continue;const q=P(x,y);g.save();g.translate(q[0],q[1]);g.rotate(R(0,TAU));g.fillStyle=mata?[TE,JE,OC,'#93602f',AR][i%5]:['#c39a5a','#93602f',TE][i%3];g.globalAlpha=mata?.8:.55;g.beginPath();g.ellipse(0,0,mata?R(3,6):R(1.4,3),mata?1.9:1.3,0,0,TAU);g.fill();g.restore()}
 /* the beach and the river */const bk=[];for(let y=-2;y<=SY+2;y+=2)bk.push([margem(y),y]);const riv=o=>[...bk.map(([x,y])=>[x+o,y]),[SX+2,SY+2],[SX+2,-2]];g.fillStyle=AR;path(g,riv(-5));g.fill();g.fillStyle='#d3b27a';path(g,riv(-1.6));g.fill();g.fillStyle=AG;path(g,riv(0));g.fill();g.fillStyle='#343a66';path(g,riv(7));g.fill();g.fillStyle='#3d4474';path(g,riv(20));g.fill();
 g.restore();path(g,topo);g.strokeStyle=JE;g.lineWidth=3;g.stroke();g.lineWidth=3.4;for(const[a,b]of[[[0,SY,0],[0,SY,-ESP]],[[SX,SY,0],[SX,SY,-ESP]],[[SX,0,0],[SX,0,-ESP]],[[0,SY,-ESP],[SX,SY,-ESP]],[[SX,SY,-ESP],[SX,0,-ESP]]]){path(g,[a,b],0);g.stroke()}});
/* the river moves: cream lines that travel downstream */
const ON=[...Array(46)].map((_,i)=>({u:R(4,46),y:R(0,SY),l:R(5,13),v:R(2.2,4.6),w:i%3?1.6:2.6}));
G.agua=(g,t)=>{g.lineCap='round';g.strokeStyle='#b9bcd2';for(const o of ON){const y=(o.y+t*o.v)%(SY+o.l)-o.l,m=o.u;g.lineWidth=o.w;g.globalAlpha=.62*Math.min(1,(y+o.l)/12,(SY-y)/12);if(g.globalAlpha<=.02)continue;g.beginPath();let k=0;for(let j=0;j<=5;j++){const yy=y+o.l*j/5;if(yy<0||yy>SY)continue;const xx=Math.min(SX-1,margem(yy)+m+Math.sin(yy*.35+t*1.2)*.7),q=P(xx,yy);k++?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1])}g.stroke()}g.globalAlpha=1;
 /* fish behind the glass, in the river's cut face */for(const f of G.peixes)f.draw(g,t)};
/* a fish in the cut face: along the edge u, depth z */
G.peixes=[[30,6,1,1.5,UR],[70,11,-1,1.2,OC],[108,7,1,1.9,AR],[140,12,-1,1.3,UR],[52,13,1,.9,PA],[88,5,-1,.8,OC],[154,6,1,1,AR]].map(([u,z,d,s,col],i)=>({u,z,d,s,col,x:0,y:0,f:0,draw(g,t){this.f=Math.max(0,this.f-.016);const w=u+Math.sin(t*(.22+i*.03)+i*2)*16,vx=Math.cos(t*(.22+i*.03)+i*2),dir=vx>0?1:-1,q=P(SX,SY-w,-z-Math.sin(t+i)*.6-this.f*2);this.x=q[0];this.y=q[1];g.save();g.transform(1,-.5,0,1,q[0],q[1]);g.scale(dir*s*(1+this.f*.4),s*(1+this.f*.4));g.fillStyle=col;g.strokeStyle=JE;g.lineWidth=2;const k=Math.sin(t*7+i)*4;g.beginPath();g.moveTo(15,0);g.quadraticCurveTo(4,-9,-9,-1);g.lineTo(-17,-7+k);g.lineTo(-15,0+k*.5);g.lineTo(-17,7+k);g.lineTo(-9,1);g.quadraticCurveTo(4,9,15,0);g.closePath();g.fill();g.stroke();g.fillStyle=JE;g.beginPath();g.arc(8,-1.5,1.5,0,TAU);g.fill();g.beginPath();g.moveTo(1,-5);g.lineTo(-1,5);g.moveTo(-3,-4);g.lineTo(-5,4);g.stroke();g.restore()}}));
/* ---------- what stands on it ---------- */
const a=(s,x,y,o)=>G.add(s,x,y,o),T=(kind,x,y,tr,h,sc,o={})=>{a('tronco-'+tr,x,y,{k:-1,g:'tronco'});return a('copa-'+kind,x,y,{h,sc,k:1,vento:1,g:'copa',...o})};
/* the wood at the back */
T('suma1',9,9,2,58,1.4);T('ipe0',38,6,1,55,1.25);T('mata2',66,6,3,46,1.05);T('cast0',94,8,2,68,1.45,{id:'copa-ladrao'});T('inga1',124,6,1,54,1.2,{id:'copa-peteca'});T('mungu0',146,10,3,40,.95);
T('acari2',7,44,3,46,1.05);T('breu1',7,76,1,56,1.2,{id:'copa-preguica'});T('embau0',8,108,3,48,1.1);T('andi1',8,136,2,62,1.3,{id:'copa-ninho'});T('serin0',8,162,3,38,.9);
a('acaizeiro',24,16,{sc:.9});a('palmeirinha',52,12,{});a('samambaia',80,14,{});a('samambaia',14,60,{fl:1});a('heliconia',17,122,{});a('heliconia',112,13,{fl:1});a('cipo',38,8,{k:2,h:16,vento:3});
a('cupim',22,140,{sc:.9});a('cogumelos',30,20,{sc:.7});a('casa-abelha',19,152,{});a('pedra-g',134,15,{sc:.9});a('capim',88,20,{});a('capim',104,18,{});a('capim',22,128,{});a('capim',16,166,{});
/* the oca, open to the viewer */
a('oca-corte',58,58,{k:-54,id:'oca'});a('esteira-a',50,72,{chao:1});a('esteira-c',76,56,{chao:1});a('tapete-sementes',66,86,{chao:1});
a('fogueira',68,68,{sc:.72,id:'fogo-oca'});a('avo.idle',64,48,{id:'avo'});a('k1.idle',78,80,{id:'k1'});a('k2.idle',56,86,{id:'k2'});
a('rede',38,44,{h:3,gira:0,id:'rede'});a('dorme.idle',36.5,45.5,{h:14.5,k:-.5,sc:.6,id:'dorme'});
a('pendurados',49,49,{h:21,k:2});a('pote-c',24,70,{sc:.85});a('pote-g',72,24,{sc:.9});a('cesto-a',82,33,{sc:.8});a('cesto-d',30,82,{sc:.8});a('milho-pend',62,40,{h:22,k:0});a('lenha',88,50,{sc:.7});
/* the working yard */
a('tapiri',120,30,{id:'tapiri'});a('pote-a',109,30,{k:-24,sc:.8});a('oleira.idle',120,47,{id:'oleira',k:2});a('argila',112,40,{sc:.8,k:2});a('pote-d',133,33,{});a('pote-h',138,38,{sc:.9});a('pote-e',130,43,{sc:.8});a('banco',104,30,{sc:.8});
a('beijuzeira',116,70,{id:'beijuzeira'});a('beiju.idle',106,64,{id:'beiju'});a('beijus',124,64,{sc:.8});a('mandioca-monte',98,52,{sc:.85});a('ralador',109,54,{sc:.8});a('peneira',118,55,{sc:.8});
a('tipiti-pau',134,56,{});a('moquem',142,70,{sc:.95,id:'moquem'});a('assa.idle',133,74,{id:'assa'});
a('tecel.idle',90,108,{id:'tecel'});a('esteira-b',97,117,{chao:1});a('esteira-rolo',79,114,{sc:.8});a('fiandeira.idle',68,108,{id:'fiandeira'});a('cesto-d',58,113,{sc:.8});a('cesto-emb',70,122,{id:'cesto-fuso',sc:.85});
/* three clear groups with bare sand between: the story round the fire, the flatbread, the loom. The flute player, the owner of the necklace and Bayeko only come when their thing is found, the others for the feast (Helena, 2026-12-28) */a('flautista.idle',122,90,{id:'flautista',hid:1});a('dona_colar.idle',128,104,{id:'dona_colar',hid:1});a('pote-b',141,119,{id:'pote-colar'});a('cuias',106,101,{sc:.8});
a('k_peteca.idle',126,117,{id:'k_peteca'});a('canoeira.idle',143,107,{id:'canoeira'});a('remos',143,88,{sc:.8});a('papo1.idle',24,98,{id:'papo1',hid:1});
a('dono_machado.idle',46,108,{id:'dono_machado'});a('toco',37,113,{});a('lenha-b',30,120,{sc:.8});a('tronco-oco',18,126,{id:'tronco-flauta',sc:.85});
/* the garden */
for(const[s,x,y,sc]of[['mandioca-pe',30,132,.75],['milho',47,132,.9],['mandioca-pe',64,133,.75],['milho',97,131,.9],['pimenta',29,147,.7],['mandioca-pe',46,146,.75],['mandioca-pe',62,148,.7],['mandioca-pe',38,161,.7],['mandioca-pe',56,162,.75],['abacaxi',90,161,.7]])a(s,x,y,{sc,vento:1,g:'planta'});
a('roca1.idle',80,147,{id:'roca1'});a('urucum',115,161,{});a('algodao',103,141,{sc:.9});a('cutia',68,154,{id:'cutia'});
/* the front corner by the water */
a('alvo',138,155,{id:'alvo'});a('arco2.idle',124,152,{id:'arco2'});a('arco-flechas',130,163,{sc:.8});a('pedras',145,164,{});a('capim',138,166,{});a('jenipapo',134,132,{sc:.8});
/* the river */
a('canoa-a',160,110,{boia:1,id:'canoa'});a('canoa-b',163,152,{boia:1,id:'canoa2',sc:.9});a('ponte',157,78,{id:'ponte'});a('vitoria',184,140,{sc:.95,boia:1,id:'vitoria'});a('vitoria',178,24,{sc:.8,boia:1});
a('juncos',154,14,{vento:2});a('juncos',152,34,{vento:2,sc:.8});a('juncos',157,133,{vento:2,sc:.9});a('juncos',162,166,{vento:2});a('estaca',166,136,{});a('martim',166,136,{h:13,k:1,id:'martim'});
a('tronco',170,30,{sc:.8,fl:1,boia:1});a('garca',156,60,{id:'garca'});a('boto',184,104,{id:'boto',laco:1});a('banha1.idle',176,48,{id:'banha1',fundo:7});a('banha2.idle',182,66,{id:'banha2',fundo:6});a('jacare-nada',190,159,{id:'jacare'});
a('capivara',147,46,{id:'capivara',sc:1.1});a('tatu',88,170,{h:-14.6,k:40,id:'tatu'});
})();
