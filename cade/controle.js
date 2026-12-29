/* Playing with a controller (and the Steam Deck): the left stick moves a hand over the screen, everything else works through that hand, so no screen needs its own rules.
   Bottom button: touch. Right button: close or skip. Left button: Pipoca helps. Top button: favors. Shoulders: from thing to thing in the tray. Triggers: nearer, farther. Right stick: look around. */
(()=>{'use strict';const G=window.G,T=window.T,$=id=>document.getElementById(id),el=document.createElement('div');el.id='mira';el.hidden=true;document.body.append(el);
let on=0,x=innerWidth/2,y=innerHeight/2,last=0,ant=[],dito=0;const aberto=id=>!$(id).hidden;
/* a stick rests a little off its middle; small pushes are slow, full ones fast */
const eixo=(a,b)=>{const m=Math.hypot(a||0,b||0);if(m<.18)return[0,0];const k=Math.min(1,(m-.18)/.78)**1.7/m;return[a*k,b*k]};
const liga=v=>{if(on==v)return;on=v;el.hidden=!v;document.body.classList.toggle('pad',!!v)};addEventListener('mousemove',e=>{if(e.movementX||e.movementY)liga(0)});addEventListener('touchstart',()=>liga(0),{passive:true});
const sob=()=>document.elementFromPoint(x,y),botao=()=>{const e=sob();return e&&e.closest('button,#baya,#cartao')};
const toca=()=>{el.classList.remove('aperta');void el.offsetWidth;el.classList.add('aperta');const b=botao();if(aberto('foto'))return(b||$('fsalva')).click();if(aberto('capa'))return(b||$('jogar')).click();if(aberto('dialogo'))return(b&&b.id=='dpular'?b:$('dialogo')).click();if(aberto('fim'))return(b||$('ffesta')).click();if(G.fase=='cartao')return G.fecha();if(b)return b.click();if(sob()===$('cena'))G.dedo(x,y,true)};
/* step back: true if something was closed. The phone's own back gesture uses it too */
const volta=G.volta=()=>{if(aberto('capa'))return false;if(aberto('foto'))G.fechaFoto();else if(aberto('dialogo'))$('dpular').click();else if(aberto('fim'))$('ffesta').click();else if(aberto('album'))G.fechaAlbum();else if(aberto('cartao'))G.fecha();else if(aberto('ajustes'))$('ajustes').hidden=true;else if(aberto('painel'))$('painel').hidden=true;else return false;return true};
const passa=d=>{const A=G.fase=='album';if(G.fase!='jogo'&&!A)return;const b=A?[...$('agrade').children].filter(k=>!k.disabled):[...$('bandeja').children],i=b.findIndex(k=>k.classList.contains('sel'));if(b.length>1||i<0)b[i<0?(d>0?0:b.length-1):(i+d+b.length)%b.length].click()};
/* the shake goes to the controller while it is the one in use */let pad=null;G.tremePad=ms=>{const v=on&&pad&&pad.vibrationActuator;if(!v)return false;try{v.playEffect('dual-rumble',{duration:ms*4,weakMagnitude:.5,strongMagnitude:.25}).catch(()=>{})}catch(e){}return true};
const passo=now=>{requestAnimationFrame(passo);const dt=Math.min(.05,(now-last)/1000||0);last=now;let p=null;try{p=[...navigator.getGamepads()].filter(q=>q&&q.connected&&q.mapping=='standard').sort((a,b)=>b.timestamp-a.timestamp)[0]}catch(e){}if(!p||!document.body.dataset.ok||document.hidden){ant=[];return}
 const B=p.buttons.map(b=>b.pressed||b.value>.5),novo=i=>B[i]&&!ant[i];let[lx,ly]=eixo(p.axes[0],p.axes[1]);const[rx,ry]=eixo(p.axes[2],p.axes[3]);lx+=((B[15]|0)-(B[14]|0))*.35;ly+=((B[13]|0)-(B[12]|0))*.35;
 if(lx||ly||rx||ry||B.some((b,i)=>b&&!ant[i]))liga(1);if(!on){ant=B;return}
 if(!dito&&G.fase=='jogo'){dito=1;const g=$('guia');g.textContent=G.lang?T.ui.guiaControle[1]:T.ui.guiaControle[0];g.hidden=false;setTimeout(()=>g.hidden=true,9000)}
 const V=Math.max(innerWidth,innerHeight)*.62;x+=lx*V*dt;y+=ly*V*dt;const W=innerWidth,H=innerHeight,m=46;let px=rx,py=ry;if(x<m&&lx<0||x>W-m&&lx>0)px+=lx;if(y<m&&ly<0||y>H-m&&ly>0)py+=ly;x=G.clamp(x,14,W-14);y=G.clamp(y,14,H-14);
 if(G.fase=='jogo'||G.fase=='festa'){if(px||py)G.anda(-px*V*1.1*dt,-py*V*1.1*dt);const z=(p.buttons[7]?.value||0)-(p.buttons[6]?.value||0);if(Math.abs(z)>.1)G.zoomEm(x,y,Math.exp(z*1.7*dt))}
 if(novo(0))toca();if(novo(1))volta();if(novo(2)&&G.fase=='jogo')$('bpipoca').click();if(novo(3)&&G.fase=='jogo')$('bpedidos').click();if(novo(4))passa(-1);if(novo(5))passa(1);if(novo(8)&&G.fase=='jogo')G.inteiro();if(novo(9)&&aberto('capa'))$('jogar').click();
 pad=p;ant=B;el.style.transform=`translate(${x}px,${y}px)`};requestAnimationFrame(passo)})();
