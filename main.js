// RST Fight Team. WhatsApp: botão wa.me da página da equipe no TotalPass, igual ao telefone do Wellhub.
const ZAP="5514998560973",IG="https://www.instagram.com/rossetto.rst/";
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const calmo=matchMedia("(prefers-reduced-motion:reduce)").matches,raiz=document.documentElement;
const link=(a,t)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`:IG;a.target="_blank";a.rel="noopener"};
$$("[data-zap]").forEach(a=>link(a,a.dataset.zap));

/* hora de Botucatu (?t=2026-12-28T19:30 simula, para teste) */
const hm=m=>String(m/60|0).padStart(2,"0")+":"+String(m%60).padStart(2,"0"),min=h=>+h.slice(0,-3)*60+ +h.slice(-2);
const agora=()=>{const q=new URLSearchParams(location.search).get("t");if(q){const d=new Date(q+"Z");return{d:d.getUTCDay(),m:d.getUTCHours()*60+d.getUTCMinutes(),f:q.slice(0,10)}}
const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",year:"numeric",weekday:"short",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),m:+p.hour*60+ +p.minute,f:`${p.year}-${p.month}-${p.day}`}};
const DIA=["domingo","segunda","terça","quarta","quinta","sexta","sábado"],naO=d=>(d%6?"na ":"no ")+DIA[d];
// iguais no Wellhub e no TotalPass; com "?" = só em um dos dois (dez/2026). Cada aula dura 1 hora.
const SQ="6:15 8:00 17:00? 18:30 20:00",GRADE=Object.entries({1:SQ,2:"6:15 16:00 19:15 20:30?",3:SQ,4:"6:15 16:00? 19:15 20:30?",5:"6:15 8:00 19:00",6:"9:00?"}).map(([d,l])=>[+d,l.split(" ").map(h=>({m:min(h.replace("?","")),cf:h.endsWith("?")}))]);
const FERIADO=["01-01","04-14","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"];
const naData=(f,i)=>new Date(Date.parse(f+"T12:00Z")+i*864e5).toISOString().slice(5,10);
$("#dias").innerHTML=GRADE.map(([d,l],i)=>`<div class="dia" data-d="${d}" style="--n:${i}"><h3>${DIA[d][0].toUpperCase()+DIA[d].slice(1)}</h3><ul>${l.map(a=>`<li><a data-m="${a.m}" class="${a.cf?"cf":""}" aria-label="${DIA[d]}, ${hm(a.m)}${a.cf?", a confirmar":""}">${hm(a.m)}</a></li>`).join("")}</ul></div>`).join("");
$$(".dia a").forEach(a=>{const d=+a.closest(".dia").dataset.d;link(a,`Olá! Vi o site da RST Fight Team e quero treinar ${naO(d)}, às ${hm(+a.dataset.m)}. ${a.className?"Tem aula nesse horário?":"Posso ir?"}`)});
function situacao(){const{d,m,f}=agora(),por=(b,s)=>{$("#agora").innerHTML=`<b>${b}</b><span>${s}</span>`};
$$(".dia small").forEach(x=>x.remove());$$(".prox").forEach(x=>x.classList.remove("prox"));const hj=$(`.dia[data-d="${d}"] h3`);if(hj)hj.insertAdjacentHTML("beforeend","<small>hoje</small>");
const marca=(k,a)=>$(`.dia[data-d="${k}"] a[data-m="${a.m}"]`).classList.add("prox");
if(FERIADO.includes(f.slice(5)))return por("Hoje é feriado","Confirme pelo WhatsApp se tem aula");
for(let i=0;i<9;i++){const k=(d+i)%7,l=(GRADE.find(g=>g[0]==k)||[0,[]])[1].filter(a=>!a.cf);if(FERIADO.includes(naData(f,i)))continue;
if(!i){const a=l.find(a=>m>=a.m&&m<a.m+60);if(a){marca(k,a);return por("Em aula agora",`Começou às ${hm(a.m)}`)}}
const a=l.find(a=>i||a.m>m);if(a){marca(k,a);return por(`Próxima aula: ${hm(a.m)}`,i?i==1?"Amanhã, "+DIA[k]:naO(k)[0].toUpperCase()+naO(k).slice(1):"Hoje, "+DIA[k])}}}
situacao();setInterval(situacao,30000);

/* o treinador puxa, a pessoa repete: a sequência começa com 2 golpes e cresce até 8 */
const G=["Canela no alto","Punho direito","Cotovelo direito","Joelho direito","Canela embaixo","Joelho esquerdo","Cotovelo esquerdo","Punho esquerdo"];
const NRM=[[0,1],[-.7,.7],[-1,0],[-.7,-.7],[0,-1],[.7,-.7],[1,0],[.7,.7]];
const L=$$(".lado"),R=$(".ringue"),fala=$("#fala"),vai=$("#vai"),pinos=$$("#pinos li");let seq=[],pos=0,melhor=0,vez=0,rod=0;
const espera=t=>new Promise(r=>setTimeout(r,t)),diz=t=>fala.textContent=t;
const placar=()=>{$("#n").textContent=melhor;$("#un").textContent=melhor==1?"golpe":"golpes";pinos.forEach((p,i)=>p.classList.toggle("on",i<melhor));
link($("#pedido"),melhor?`Olá! Acertei uma sequência de ${melhor} golpes no site da RST Fight Team${melhor==8?" e fechei o octógono":""}. Quero treinar de verdade!`:"Olá! Vi o site da RST Fight Team e quero treinar.")};
const golpe=(i,c,t)=>{const e=L[i];e.classList.remove("puxa","bate");void e.getBoundingClientRect();e.classList.add(c);clearTimeout(e.t);e.t=setTimeout(()=>e.classList.remove(c),t);
if(!calmo){const[x,y]=NRM[i];e.animate([{transform:"none"},{transform:`translate(${x*24}px,${y*24}px)`,offset:.3},{transform:"none"}],{duration:190,easing:"ease-out"});if(c=="bate")$(".meio").animate([{transform:"none"},{transform:`translate(${x*9}px,${y*9}px)`},{transform:"none"}],{duration:150})}};
const sorteia=()=>{let i;do i=Math.random()*8|0;while(i==seq.at(-1));return i};
async function puxa(){const r=++rod;vez=0;pos=0;R.classList.add("vendo");R.classList.remove("fechado");vai.hidden=true;diz("Olhe a sequência");await espera(750);
for(const i of seq){if(r!=rod)return;golpe(i,"puxa",470);diz(G[i]);await espera(640)}
if(r!=rod)return;R.classList.remove("vendo");vez=1;diz(`Sua vez: ${seq.length} golpes`)}
function fecha(t,b){vez=0;rod++;diz(t);vai.textContent=b;setTimeout(()=>vai.hidden=false,350)}
vai.onclick=()=>{seq=[7,1];puxa()};
async function bate(i){if(!vez){if(!R.classList.contains("vendo")){golpe(i,"bate",220);if(vai.hidden)return;diz(G[i])}return}
if(i!=seq[pos]){golpe(i,"bate",160);golpe(seq[pos],"puxa",1100);return fecha(`Era ${G[seq[pos]].toLowerCase()}.`,"De novo")}
golpe(i,"bate",220);pos++;if(pos<seq.length)return diz(`${pos} de ${seq.length}`);
melhor=Math.max(melhor,seq.length);placar();vez=0;
if(seq.length==8){await espera(300);R.classList.add("fechado");return fecha("Octógono fechado!","De novo")}
diz("Boa! Mais um.");const r=rod;await espera(850);if(r!=rod)return;seq.push(sorteia());puxa()}
L.forEach((e,i)=>{e.addEventListener("click",()=>bate(i));e.addEventListener("keydown",k=>{if(k.key=="Enter"||k.key==" "){k.preventDefault();if(!k.repeat)bate(i)}})});placar();

/* entradas, barra e fim da abertura */
$$(".t").forEach(t=>$$("i",t).forEach((w,i)=>w.style.setProperty("--n",i)));
const ob=new IntersectionObserver(l=>l.forEach(x=>{if(x.isIntersecting){x.target.classList.add("v");ob.unobserve(x.target)}}),{rootMargin:"0px 0px -16% 0px"});$$("[data-v]").forEach(e=>ob.observe(e));
const barra=$(".barra");new IntersectionObserver(([x])=>{barra.classList.toggle("on",!x.isIntersecting);barra.inert=x.isIntersecting},{rootMargin:"-40% 0px 0px 0px"}).observe($(".topo"));
if(scrollY>innerHeight*.5)raiz.classList.remove("intro");else setTimeout(()=>raiz.classList.remove("intro"),3300);
