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

/* horário: sexta usa o menor dos dois horários divulgados (18h e 19h) */
const H={1:[6,22],2:[6,22],3:[6,22],4:[6,22],5:[6,18],6:[8,12]},DIAS=["domingo","segunda","terça","quarta","quinta","sexta","sábado"];
const FER=["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25","2027-02-08","2027-02-09","2027-03-26","2027-05-27"];
const q=new URLSearchParams(location.search).get("quando"),agora=q?new Date(q):new Date(new Date().toLocaleString("en-US",{timeZone:"America/Sao_Paulo"}));
const dd=n=>String(n).padStart(2,"0"),fer=d=>{const m=dd(d.getMonth()+1)+"-"+dd(d.getDate());return FER.includes(m)||FER.includes(d.getFullYear()+"-"+m)},dia=agora.getDay(),h=agora.getHours()+agora.getMinutes()/60,hj=H[dia],F=fer(agora);
const A1=$("[data-agora]"),A2=$("[data-agora2]"),diz=(a,b)=>{A1.textContent=a;A2.textContent=b};
if(F)diz("Hoje é feriado","Confirme o horário antes de ir");else if(hj&&h>=hj[0]&&h<hj[1])diz("Aberto agora",`Hoje até as ${hj[1]}h`);else if(dia==5&&h>=18&&h<19)diz("Sexta depois das 18h","Confirme antes de ir");
else if(hj&&h<hj[0])diz("Fechado agora",`Abre hoje às ${hj[0]}h`);else{let k=1,d;for(;k<9;k++){d=new Date(agora);d.setDate(d.getDate()+k);if(H[d.getDay()]&&!fer(d))break}diz("Fechado agora",`Abre ${k==1?"amanhã":(d.getDay()==6?"no ":"na ")+DIAS[d.getDay()]} às ${H[d.getDay()][0]}h`)}
const arg=$(".oq__i svg").outerHTML;$("[data-grade]").innerHTML=[["Segunda a quinta",[1,2,3,4]],["Sexta",[5]],["Sábado",[6]],["Domingo",[0]]].map(([n,ds],i)=>{const a=H[ds[0]],p=v=>(v-6)/16*100,aqui=!F&&ds.includes(dia)&&h>=6&&h<=22;
return`<div class="dia"><b>${n}</b><div class="eixo" aria-hidden="true" style="--i:${i}">${a?`<i style="left:${p(a[0])}%;width:${p(a[1])-p(a[0])}%"></i>`:""}${aqui?arg.replace("<svg",`<svg style="left:${p(h)}%"`):""}</div><span>${a?`${a[0]}h às ${a[1]}h`:"Fechado"}</span></div>`}).join("");
$("[data-ano]").textContent=agora.getFullYear();

/* cada parte entra uma vez */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);e.target.classList.add("v");
if(e.target.matches("[data-conta]")&&!calmo){const t=$("[data-t]"),n=+t.textContent;for(let i=0;i<=n;i++)setTimeout(()=>t.textContent=i,i?600+i*220:0)}}),{threshold:.25});
$$("[data-v]").forEach(e=>calmo?e.classList.add("v"):io.observe(e));
})();
/* o que tem: os itens entram uma vez */
;(()=>{const s=document.querySelector(".oq"),g=s&&s.querySelector(".oq__g");if(!g||!("IntersectionObserver" in window))return;s.classList.add("esp");const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){o.disconnect();s.classList.remove("esp")}},{threshold:.12});o.observe(g)})();
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
