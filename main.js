(()=>{
// WhatsApp do estúdio (link wa.me da página dele na TotalPass). Vazio = os botões levam ao Instagram.
const ZAP="5532984369797",IG="https://www.instagram.com/somapilatesefitness/";
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;
const link=(a,t)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`:IG;a.target="_blank";a.rel="noopener"};
const OI="Olá! Vi o site da Soma e quero marcar uma aula.";$$("[data-wa]").forEach(a=>link(a,OI));
const sai=t=>1-Math.pow(1-t,3),f=(t,a,d)=>sai(Math.min(1,Math.max(0,(t-a)/d))),lim=(v,a,b)=>Math.min(b,Math.max(a,v));

/* abertura: as letras correm pela linha e encostam uma na outra, como argolas num fio */
const lg=$("h1 .logo"),G=[..."soma"].map(l=>$(`[data-l="${l}"]`,lg)),linha=$(".linha",lg),cima=$(".cima",lg),baixo=$(".baixo",lg),sub=$$(".sub path",lg),FIM=3.1;let raf=0;
const quadro=t=>{lg.classList.add("ok");const longe=(innerWidth/lg.clientWidth)*1191;
const lt=f(t,0,.8);linha.setAttribute("transform",`translate(${45*(1-lt)} 0) scale(${lt} 1)`);
G.forEach((g,i)=>{let x=(1-f(t,.35+i*.38,.95))*longe;for(let j=i+1;j<4;j++){const u=t-(.35+j*.38+.62)-(j-i-1)*.06;if(u>0&&u<.5)x-=Math.sin(u/.5*Math.PI)*9*(1-u)}g.setAttribute("transform",`translate(${x} 0)`)});
const b=f(t,1.95,.6);cima.style.transform=t<FIM?`translateY(${-60*(1-b)}px)`:"";baixo.style.transform=t<FIM?`translateY(${34*(1-b)}px)`:"";[cima,baixo].forEach(e=>{e.style.opacity=t<FIM?f(t,1.95,.2):"";e.style.transition=t<FIM?"none":""});
sub.forEach((e,i)=>{const s=f(t,2.05+i*.035,.55);e.style.opacity=s;e.setAttribute("transform",`translate(0 ${-26*(1-s)})`)})};
const abre=()=>{cancelAnimationFrame(raf);if(calmo)return quadro(9);const a=performance.now(),p=n=>{const t=Math.max(0,(n-a)/1000);quadro(t>FIM?9:t);if(t<=FIM)raf=requestAnimationFrame(p)};quadro(0);raf=requestAnimationFrame(p)};
abre();$("[data-repete]").onclick=abre;

/* ábaco: três fios com três argolas; as da direita estão somadas */
const nomes=["pilates clássico","mat pilates","treino funcional"],conta=[0,0,0];let mexeu=false;
const fios=$$(".vara").map((el,n)=>{const A=$$(".arg",el),x=[0,0,0],v={pega:-1,alvo:null};let W=0,D=0,viva=0,ult=0;
const casa=(i,c=conta[n])=>i>=3-c?W-D*(3-i):D*i;
const pinta=()=>A.forEach((a,i)=>{a.style.transform=`translate3d(${x[i]}px,0,0)`});
const mede=()=>{W=el.clientWidth;D=A[0].offsetWidth;for(let i=0;i<3;i++)x[i]=casa(i);pinta()};
const passo=t=>{const dt=Math.min(.05,(t-ult)/1000||.016);ult=t;let anda=false;const k=1-Math.exp(-dt*(v.pega<0?6:26));
for(let i=0;i<3;i++){if(v.pega>=0&&i!=v.pega)continue;const c=i==v.pega?v.alvo:v.convite!=null&&i==2?v.convite:casa(i),d=c-x[i];if(Math.abs(d)>.3){x[i]+=d*k;anda=true}else x[i]=c}
if(v.pega>=0){for(let i=v.pega+1;i<3;i++)x[i]=Math.max(x[i],x[i-1]+D);for(let i=v.pega-1;i>=0;i--)x[i]=Math.min(x[i],x[i+1]-D)}
else for(let i=1;i<3;i++)if(x[i]<x[i-1]+D){const m=(x[i]+x[i-1]+D)/2;x[i]=m;x[i-1]=m-D}
pinta();viva=anda||v.pega>=0?requestAnimationFrame(passo):0};
const anima=()=>{if(calmo&&v.pega<0){mede();return}if(!viva){ult=performance.now();viva=requestAnimationFrame(passo)}};
const poe=c=>{conta[n]=lim(c,0,3);v.convite=null;A.forEach((a,i)=>a.classList.toggle("on",i>=3-conta[n]));el.setAttribute("aria-valuenow",conta[n]);el.setAttribute("aria-valuetext",conta[n]?conta[n]+(conta[n]>1?" aulas":" aula"):"nenhuma aula");soma();anima()};
let ini=null;const pos=e=>e.clientX-el.getBoundingClientRect().left;
el.addEventListener("pointerdown",e=>{if(e.button||ini)return;const i=A.findIndex(a=>a.contains(e.target));if(i<0)return;mexeu=true;v.convite=null;ini={id:e.pointerId,i,x0:pos(e),b:x[i],mov:false};v.pega=i;v.alvo=x[i];el.setPointerCapture(e.pointerId);anima()});
el.addEventListener("pointermove",e=>{if(!ini||e.pointerId!=ini.id)return;const d=pos(e)-ini.x0;if(Math.abs(d)>6)ini.mov=true;v.alvo=lim(ini.b+d,D*ini.i,W-D*(3-ini.i))});
const solta=e=>{if(!ini||e.pointerId!=ini.id)return;const {i,mov,b}=ini,dir=v.alvo-b;ini=null;v.pega=-1;if(e.type=="pointercancel"&&!mov)return anima();
const era=i>=3-conta[n];if(!mov)return poe(era?2-i:3-i);
// basta puxar um quarto do caminho livre
const livre=W-D*3,foi=era?dir>-livre*.25:dir>livre*.25;poe(foi?Math.max(conta[n],3-i):Math.min(conta[n],2-i))};
el.addEventListener("pointerup",solta);el.addEventListener("pointercancel",solta);
el.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(d||e.key=="Home"||e.key=="End"){e.preventDefault();mexeu=true;poe(d?conta[n]+d:e.key=="End"?3:0)}});
mede();new ResizeObserver(()=>{if(el.clientWidth!=W)mede()}).observe(el);
return{poe,x,convida(){v.convite=W*.62;anima();setTimeout(()=>{if(v.convite!=null){v.convite=null;anima()}},1300)}}});
function soma(){const T=conta.reduce((a,b)=>a+b),it=conta.map((c,i)=>c&&`${c} de ${nomes[i]}`).filter(Boolean),txt=it.length>1?it.slice(0,-1).join(", ")+" e "+it.at(-1):it[0]||"";
$("[data-n]").textContent=T;$("[data-u]").textContent=T==1?"aula por semana":"aulas por semana";$("[data-zera]").hidden=!T;
$("[data-resp]").textContent=T?txt[0].toUpperCase()+txt.slice(1)+"."+(T>6?" O estúdio abre seis dias, então em algum deles vai mais de uma.":""):"A sua soma aparece aqui.";
link($("[data-soma]"),T?`Olá! Fiz a minha soma no site: ${txt} por semana. Quero marcar uma aula e saber os horários.`:OI)}
soma();$("[data-zera]").onclick=()=>{fios.forEach(a=>a.poe(0));$(".vara").focus({preventScroll:true})};
if(!calmo)new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){o.disconnect();setTimeout(()=>mexeu||fios[0].convida(),500)}},{threshold:.6}).observe($(".vara"));

/* horário: sexta usa o menor dos dois horários divulgados (18h e 19h) */
const H={1:[6,22],2:[6,22],3:[6,22],4:[6,22],5:[6,18],6:[8,12]},DIAS=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const FER=["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25","2027-02-08","2027-02-09","2027-03-26","2027-05-27"];
const q=new URLSearchParams(location.search).get("quando"),agora=q?new Date(q):new Date(new Date().toLocaleString("en-US",{timeZone:"America/Sao_Paulo"}));
const dd=n=>String(n).padStart(2,"0"),fer=d=>{const m=dd(d.getMonth()+1)+"-"+dd(d.getDate());return FER.includes(m)||FER.includes(d.getFullYear()+"-"+m)},dia=agora.getDay(),h=agora.getHours()+agora.getMinutes()/60,hj=H[dia],F=fer(agora);
const A1=$("[data-agora]"),A2=$("[data-agora2]"),diz=(a,b)=>{A1.textContent=a;A2.textContent=b};
if(F)diz("Hoje é feriado","Confirme o horário antes de ir");else if(hj&&h>=hj[0]&&h<hj[1])diz("Aberto agora",`Hoje até as ${hj[1]}h`);else if(dia==5&&h>=18&&h<19)diz("Sexta depois das 18h","Confirme antes de ir");
else if(hj&&h<hj[0])diz("Fechado agora",`Abre hoje às ${hj[0]}h`);else{let k=1,d;for(;k<9;k++){d=new Date(agora);d.setDate(d.getDate()+k);if(H[d.getDay()]&&!fer(d))break}diz("Fechado agora",`Abre ${k==1?"amanhã":(d.getDay()==6?"no ":"na ")+DIAS[d.getDay()]} às ${H[d.getDay()][0]}h`)}
const arg=$(".arg svg").outerHTML;$("[data-grade]").innerHTML=[["Segunda a quinta",[1,2,3,4]],["Sexta",[5]],["Sábado",[6]],["Domingo",[0]]].map(([n,ds],i)=>{const a=H[ds[0]],p=v=>(v-6)/16*100,aqui=!F&&ds.includes(dia)&&h>=6&&h<=22;
return`<div class="dia"><b>${n}</b><div class="eixo" aria-hidden="true" style="--i:${i}">${a?`<i style="left:${p(a[0])}%;width:${p(a[1])-p(a[0])}%"></i>`:""}${aqui?arg.replace("<svg",`<svg style="left:${p(h)}%"`):""}</div><span>${a?`${a[0]}h às ${a[1]}h`:"Fechado"}</span></div>`}).join("");
$("[data-ano]").textContent=agora.getFullYear();

/* cada parte entra uma vez */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add("v");
if(e.target.matches("[data-conta]")&&!calmo){const t=$("[data-t]"),n=+t.textContent;for(let i=0;i<=n;i++)setTimeout(()=>t.textContent=i,i?600+i*220:0)}}),{threshold:.25});
$$("[data-v]").forEach(e=>calmo?e.classList.add("v"):io.observe(e));
window.soma={quadro,estado:()=>[...conta],x:n=>fios[n].x.map(Math.round)}})();
