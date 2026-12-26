(function(){
const C = window.LEVE28Q;
const qs = new URLSearchParams(location.search);
const STORE = "leve28_q2";
let A = {};
try{ A = JSON.parse(localStorage.getItem(STORE)||"{}"); }catch(e){ A = {}; }
const save = ()=>{ try{ localStorage.setItem(STORE, JSON.stringify(A)); }catch(e){} };
const UK = ["utm_source","utm_medium","utm_campaign","utm_content","utm_term","fbclid","ttclid"];
if(UK.some(k=>qs.get(k))){ UK.forEach(k=>{ delete A["_"+k]; if(qs.get(k)) A["_"+k]=qs.get(k); }); save(); }
const $ = id=>document.getElementById(id);
const esc = s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

/* ---------- pixel ---------- */
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', C.pixelId); if(C.pixelId2) fbq('init', C.pixelId2); if(C.pixelId3) fbq('init', C.pixelId3); fbq('track','PageView');
const sent = {};
function track(name, data, standard){
  data = Object.assign({cr: A._utm_content||"sem_utm", quiz:"q2"}, data||{});
  standard ? fbq('track', name, data) : fbq('trackCustom', name, data);
}

/* ---------- telas ---------- */
const S = C.steps;
const total = S.filter(s=>!s.noCount).length;
let idx = 0, hist = [];

function opt(o, sel, multi){
  return `<button class="opt ${sel?'sel':''}" data-v="${esc(o.v||o.t)}">${o.i?`<span class="ic">${o.i}</span>`:""}<span class="tx">${esc(o.t)}${o.s?`<small>${esc(o.s)}</small>`:""}</span>${multi?'<span class="ck">✓</span>':''}</button>`;
}
function setCTA(txt, enabled, fn){
  const bar=$("ctabar"), b=$("cta");
  if(!txt){ bar.style.display="none"; return; }
  bar.style.display="block"; b.textContent=txt; b.disabled=!enabled; b.onclick=fn;
}
function head(s){
  document.body.classList.toggle("first", idx===0);
  $("back").style.visibility = idx>0 ? "visible":"hidden";
  const n = S.slice(0,idx+1).filter(x=>!x.noCount).length;
  $("bar").style.width = Math.round(n/total*100)+"%";
}
function next(){ hist.push(idx); idx++; render(); window.scrollTo(0,0); }
$("back").onclick = ()=>{ if(hist.length){ idx = hist.pop(); render(); } };

function fill(t){ return String(t||"").replace(/\{nome\}/g, esc(A.nome||"")).replace(/\{idade\}/g, esc(A.idade||"")); }

function imc(){ const h=(+A.altura||0)/100, p=+A.peso||0; return h&&p ? p/(h*h) : 0; }
function imcTxt(v){ return v<18.5?"abaixo do ideal":v<25?"dentro da faixa saudável":v<30?"acima do ideal":"bem acima do ideal"; }

function blockers(){
  const b=[];
  if(/menos de 5|5 e 6/i.test(A.sono_h||"") || (A.sono_m||[]).some(x=>!/durmo bem/i.test(x))) b.push(["🌙","Sono que não recupera","Dormir mal aumenta a fome e o cansaço no dia seguinte."]);
  if((A.habitos||[]).some(x=>/doce|tarde|lanche|refri|salgad|tela/i.test(x))) b.push(["🍫","Beliscos e comida no automático","Hábitos pequenos que somam sem você perceber."]);
  if((A.eventos||[]).some(x=>/press|atarefada|estresse|financeir/i.test(x)) || /bicho-preguiça|instável/i.test(A.energia||"")) b.push(["⚡","Sobrecarga e cansaço","Sem energia, qualquer treino longo vira desculpa pra parar."]);
  if(/sentada/i.test(A.dia||"")) b.push(["🪑","Muito tempo sentada","O corpo fica rígido e as costas reclamam."]);
  if((A.atrapalhou||[]).some(x=>/rígid|plano|tempo|resultado/i.test(x)) || A.afirmacao==="sim") b.push(["🔁","Planos que não cabiam na sua rotina","Você começava animada e parava na 2ª semana."]);
  if(b.length<3) b.push(["💭","Autocobrança","Achar que precisa ser perfeito todo dia."]);
  return b.slice(0,4);
}

/* Clarity so na 1a tela e na oferta (sem dados de saude). Mascaramento estrito no projeto. */
const CLARITY_ID="zw906mr6mh", CL_OK={idade:1, oferta:1}; let clOn=false, clLoaded=false;
function clarityTela(id){ try{
  const ok=!!CL_OK[id];
  if(ok && !clLoaded){ clLoaded=true; clOn=true; (function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script",CLARITY_ID); }
  else if(ok && !clOn){ clarity("start"); clOn=true; }
  else if(!ok && clOn){ clarity("stop"); clOn=false; }
  if(ok){ clarity("set","tela",id); clarity("event","tela_"+id); }
}catch(e){} }
function render(){
  const s = S[idx]; if(!s) return;
  clarityTela(s.id);
  head(s);
  const app = $("app");
  if(!sent[s.id]){ sent[s.id]=1; track("Q2_"+s.id, {passo: idx+1}); }
  if(idx===0) track("ViewContent", {content_name:"quiz_q2"}, true);

  if(s.type==="single" || s.type==="hero"){
    app.innerHTML = `<div class="screen">${s.kicker?`<div class="kicker">${fill(s.kicker)}</div>`:""}<h1>${fill(s.h)}</h1>${s.sub?`<p class="sub">${fill(s.sub)}</p>`:""}<div class="opts ${s.grid?'grid2':''} ${s.o.length>5?'many':''}">${s.o.map(o=>opt(o, A[s.id]===(o.v||o.t))).join("")}</div>${s.foot?`<p class="disc">${s.foot}</p>`:""}</div>`;
    setCTA(null);
    app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{ A[s.id]=b.dataset.v; save(); b.classList.add("sel"); setTimeout(next,180); });
  }
  else if(s.type==="multi"){
    const cur = new Set(A[s.id]||[]);
    app.innerHTML = `<div class="screen"><h1>${fill(s.h)}</h1><p class="sub">${fill(s.sub||"Escolha todas que se aplicam")}</p><div class="opts ${s.o.length>5?'many':''}">${s.o.map(o=>opt(o, cur.has(o.v||o.t), true)).join("")}</div></div>`;
    const upd=()=>setCTA("Continuar", cur.size>0, ()=>{ A[s.id]=[...cur]; save(); next(); });
    app.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{
      const v=b.dataset.v, none = s.none && v===s.none;
      if(none){ cur.clear(); app.querySelectorAll(".opt").forEach(x=>x.classList.remove("sel")); }
      else if(s.none){ cur.delete(s.none); app.querySelectorAll(".opt").forEach(x=>{ if(x.dataset.v===s.none) x.classList.remove("sel"); }); }
      if(cur.has(v)){ cur.delete(v); b.classList.remove("sel"); } else { cur.add(v); b.classList.add("sel"); }
      upd();
    });
    upd();
  }
  else if(s.type==="info"){
    app.innerHTML = `<div class="screen"><div class="echo">${s.icon?`<div style="font-size:44px;margin-bottom:6px">${s.icon}</div>`:""}<div class="big">${fill(s.h)}</div><p>${fill(s.p)}</p></div></div>`;
    setCTA(s.cta||"Continuar", true, next);
  }
  else if(s.type==="number"){
    const v = A[s.id]||"";
    app.innerHTML = `<div class="screen"><h1>${fill(s.h)}</h1>${s.sub?`<p class="sub">${fill(s.sub)}</p>`:""}<div style="display:flex;align-items:center;gap:10px"><input class="field" id="inp" type="number" inputmode="numeric" min="${s.min}" max="${s.max}" placeholder="${s.ph||''}" value="${esc(v)}" style="font-size:24px;text-align:center"><b style="font:600 20px Poppins">${s.unit}</b></div><div class="err" id="err"></div>${s.note?`<p class="hint">${s.note}</p>`:""}</div>`;
    const inp=$("inp"), ok=()=>{ const n=+inp.value; return n>=s.min && n<=s.max; };
    const go=()=>{ if(!ok()){ $("err").textContent=`Digite um valor entre ${s.min} e ${s.max} ${s.unit}.`; return; } A[s.id]=+inp.value; save(); next(); };
    inp.oninput=()=>{ $("err").textContent=""; setCTA("Continuar", !!inp.value, go); };
    inp.onkeydown=e=>{ if(e.key==="Enter") go(); };
    setCTA("Continuar", !!v, go);
    setTimeout(()=>inp.focus(),250);
  }
  else if(s.type==="loader"){
    app.innerHTML = `<div class="screen"><h1>${fill(s.h)}</h1><p class="sub">${fill(s.sub||"")}</p><div class="loader">${s.rows.map((r,i)=>`<div class="lrow"><div class="lt"><span>${r}</span><span id="lp${i}">0%</span></div><div class="lb"><i id="lb${i}"></i></div></div>`).join("")}</div></div>`;
    setCTA(null);
    const run=i=>{ if(i>=s.rows.length){ setTimeout(next,450); return; } let p=0;
      const t=setInterval(()=>{ p=Math.min(100,p+4+Math.random()*7); const b=$("lb"+i), l=$("lp"+i); if(!b){ clearInterval(t); return; } b.style.width=p+"%"; l.textContent=Math.round(p)+"%"; if(p>=100){ clearInterval(t); setTimeout(()=>run(i+1),150); } },70); };
    run(0);
  }
  else if(s.type==="profile"){
    const v=imc(), alvo=(A.areas||[]).join(", ")||"Corpo todo", diff=(+A.peso||0)-(+A.peso_meta||0);
    const seg=(x,a,b,p,q)=>p+(Math.min(Math.max(x,a),b)-a)/(b-a)*(q-p);
    const pos = Math.max(4,Math.min(96, v<18.5?seg(v,14,18.5,0,25):v<25?seg(v,18.5,25,25,60):v<30?seg(v,25,30,60,80):seg(v,30,40,80,100)));
    app.innerHTML = `<div class="screen"><div class="kicker">Seu ponto de partida</div><h1>Este é o seu perfil hoje</h1>
      <div class="card"><div class="meter"><div class="lt"><span>IMC</span><b>${v?v.toFixed(1):"–"}</b></div><div class="lb"><b style="left:${pos}%"></b></div><div class="lt small"><span>Abaixo</span><span>Saudável</span><span>Acima</span></div></div>
      <p class="small mt">Seu IMC está <b>${imcTxt(v)}</b>. O IMC é só uma referência geral e não substitui avaliação médica.</p></div>
      <div class="card"><div class="badge-row"><span>🏃 Atividade: <b>${/sentada/i.test(A.dia||"")?"Baixa":/em pé/i.test(A.dia||"")?"Média":"Moderada"}</b></span><span>🎯 Zonas: <b>${esc(alvo)}</b></span><span>⚖️ Meta: <b>${diff>0?"−"+diff+" kg":"manter e definir"}</b></span></div></div>
      <p class="sub">Um objetivo sem plano é só um desejo. Agora vamos ajustar o seu desafio.</p></div>`;
    setCTA("Continuar", true, next);
  }
  else if(s.type==="program"){
    app.innerHTML = `<div class="screen"><div class="kicker">Detalhes do seu programa</div><h1>Seu desafio está tomando forma</h1>
      <div class="card"><ul class="list">
        <li><span><b>Nível:</b> ${esc(A.intensidade||"Simples e fácil")}</span></li>
        <li><span><b>Local:</b> ${esc(A.local||"Em casa")}, só com uma parede</span></li>
        <li><span><b>Duração:</b> ${esc(A.tempo||"10 a 15 minutos")} por dia</span></li>
        <li><span><b>Frequência:</b> ${esc(A.freq||"conforme sua rotina")}</span></li>
        <li><span><b>Foco:</b> ${esc((A.areas||["corpo todo"]).join(", "))}</span></li>
        ${(A.cuidados||[]).filter(x=>!/nenhum/i.test(x)).length?`<li><span><b>Cuidados:</b> versão mais leve para ${esc((A.cuidados||[]).filter(x=>!/nenhum/i.test(x)).join(", ").toLowerCase())}</span></li>`:""}
      </ul></div></div>`;
    setCTA("Continuar", true, next);
  }
  else if(s.type==="blockers"){
    const b=blockers();
    app.innerHTML = `<div class="screen"><div class="kicker">Seus bloqueadores</div><h1>O que mais tem travado o seu resultado</h1><p class="sub">Com base nas suas respostas, esses são os pontos que o seu desafio vai atacar primeiro:</p>
      ${b.map(x=>`<div class="card" style="display:flex;gap:12px;align-items:flex-start"><div style="font-size:28px">${x[0]}</div><div><b style="font-family:Poppins">${x[1]}</b><p class="small" style="font-size:14px;margin-top:3px">${x[2]}</p></div></div>`).join("")}</div>`;
    setCTA("Continuar", true, next);
  }
  else if(s.type==="email"){
    app.innerHTML = `<div class="screen"><div class="kicker">✅ O Pilates na Parede combina com você</div><h1>Pra onde enviamos o seu plano?</h1><p class="sub">Digite seu nome e e-mail para receber o seu desafio personalizado.</p>
      <input class="field" id="nm" type="text" autocomplete="given-name" autocapitalize="words" placeholder="Seu primeiro nome" value="${esc(A.nome||"")}">
      <input class="field mt" id="em" type="email" inputmode="email" autocomplete="email" autocapitalize="off" placeholder="seu@email.com" value="${esc(A.email||"")}">
      <div class="err" id="err"></div><p class="hint">🔒 Usamos seus dados só para enviar o seu plano. Sem spam.</p>
      <button type="button" class="pular" id="pular">Pular e ver meu plano</button></div>`;
    $("pular").onclick=()=>{ track("Q2_email_pulou", {}); next(); };
    const go=()=>{ const n=$("nm").value.trim(), e=$("em").value.trim();
      if(n.length<2){ $("err").textContent="Digite seu nome."; return; }
      if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)){ $("err").textContent="Confira o e-mail."; return; }
      A.nome=n.split(" ")[0]; A.email=e; save();
      try{ fbq('init', C.pixelId, {em: e.toLowerCase(), fn: A.nome.toLowerCase()}); if(C.pixelId2) fbq('init', C.pixelId2, {em: e.toLowerCase(), fn: A.nome.toLowerCase()}); if(C.pixelId3) fbq('init', C.pixelId3, {em: e.toLowerCase(), fn: A.nome.toLowerCase()}); }catch(x){}
      track("Lead", {content_name:"quiz_q2"}, true);
      if(C.leadWebhook){ try{ fetch(C.leadWebhook,{method:"POST",mode:"no-cors",headers:{"Content-Type":"text/plain"},body:JSON.stringify({nome:A.nome,email:e,respostas:A,quiz:"q2"})}); }catch(x){} }
      next(); };
    setCTA("Ver meu plano", true, go);
  }
  else if(s.type==="offer"){ renderOffer(); }
}

function checkoutUrl(){
  const url = new URL(C.checkout);
  ["utm_source","utm_medium","utm_campaign","utm_content","utm_term"].forEach(k=>{ if(A["_"+k]) url.searchParams.set(k,A["_"+k]); });
  if(A.email) url.searchParams.set("email", A.email);
  return url.toString();
}
function renderOffer(){
  const diff=(+A.peso||0)-(+A.peso_meta||0);
  const alvo=(A.areas||["corpo todo"]).join(", ").toLowerCase();
  $("app").innerHTML = `<div class="screen">
    <div class="kicker">Seu plano está pronto</div>
    <h1>${A.nome?esc(A.nome)+", seu":"Seu"} Desafio de 28 Dias de Pilates na Parede</h1>
    <p class="sub">Montado pela sua idade (${esc(A.idade||"")}), seu nível e o seu foco: ${esc(alvo)}.</p>
    <div class="ba"><div class="now"><b>Agora</b><ul><li>⚖️ ${A.peso?esc(A.peso)+" kg":"—"}</li><li>🎯 ${esc((A.corpo||"").toLowerCase()||"seu corpo hoje")}</li><li>⚡ ${esc((A.energia||"energia instável").split(":")[0])}</li></ul></div>
    <div class="then"><b>Sua meta</b><ul><li>⚖️ ${A.peso_meta?esc(A.peso_meta)+" kg":"definir"}</li><li>🎯 ${esc((A.corpo_meta||"corpo mais firme").toLowerCase())}</li><li>⚡ mais disposição</li></ul></div></div>
    <div class="fones"><figure><img src="img/play.webp" width="480" height="922" alt="Tela do treino guiado com cronômetro"><figcaption>Treino guiado</figcaption></figure><figure><img src="img/hoje.webp" width="480" height="922" alt="Tela do treino do dia"><figcaption>Treino do dia</figcaption></figure></div>
    ${diff>0?`<p class="small" style="margin-bottom:14px">Sua meta é ${diff} kg a menos. O ritmo depende de cada corpo, da alimentação e da constância — o desafio te ajuda com o treino diário e os hábitos.</p>`:""}
    <div class="card"><div style="display:flex;justify-content:space-between;align-items:center"><div><s class="small">de R$ ${C.precos.de.toFixed(2).replace(".",",")}</s><div style="font:700 30px Poppins">R$ ${C.precos.por},00</div><div class="small">ou 5x de R$ 6,06 no cartão · pagamento único</div></div><div class="tag" style="white-space:nowrap;margin:0">30% OFF</div></div></div>
    <a class="btn pulse" id="buy" href="${checkoutUrl()}">Quero começar meu desafio</a>
    <div class="card gar mt"><b>Garantia de 30 dias</b><p>Faça o desafio. Se em até 30 dias achar que não é pra você, devolvemos 100% do valor. É só pedir.</p></div>
    <div class="card"><h2>O que você recebe</h2><ul class="list">
      <li><span><b>28 dias de treino guiado</b> de 10 a 15 minutos, só com uma parede</span></li>
      <li><span><b>App no celular</b> com cronômetro e o treino do dia</span></li>
      <li><span><b>Versão mais fácil</b> de cada exercício para quem está começando</span></li>
      <li><span><b>Foco em ${esc(alvo)}</b> conforme as suas respostas</span></li>
      <li><span><b>PDF para imprimir</b> e acesso imediato</span></li></ul></div>
    <div class="card"><h2>Seus 28 dias já organizados</h2><p class="sub" style="margin-bottom:12px">Você abre, faz o treino do dia e marca como feito.</p><img src="img/plano.webp" width="452" height="500" loading="lazy" style="width:100%;height:auto;display:block" alt="Calendário dos 28 dias no app"></div>
    <div class="faq mt"><h2>Perguntas frequentes</h2>
      <details><summary>Preciso de algum equipamento?</summary><p>Não. Só uma parede livre e um tapete ou toalha.</p></details>
      <details><summary>Serve pra quem nunca fez pilates?</summary><p>Sim. Todo exercício tem uma versão mais fácil, e você começa no nível que escolheu.</p></details>
      <details><summary>Quanto tempo por dia?</summary><p>De 10 a 15 minutos. Dá pra encaixar antes do café ou à noite.</p></details>
      <details><summary>É mensalidade?</summary><p>Não. Pagamento único, sem renovação automática.</p></details>
      <details><summary>Tenho alguma dor ou limitação.</summary><p>O plano tem versões leves, mas não substitui orientação médica. Se você tem alguma condição de saúde, converse com seu médico antes de começar.</p></details>
    </div>
    <a class="btn mt" href="${checkoutUrl()}">Quero começar meu desafio</a>
    <p class="disc">Resultados variam de pessoa para pessoa e dependem da constância, da alimentação e de cada corpo. Este programa não substitui acompanhamento médico ou nutricional.</p>
  </div>`;
  const ic=()=>track("InitiateCheckout",{value:C.precos.por,currency:"BRL",content_name:"Leve28 28 dias"},true);
  document.querySelectorAll('a[href*="lastlink"]').forEach(a=>a.onclick=ic);
  /* botao fixo com o preco; o clique passa pelo link principal, que ja leva UTM e e-mail */
  setCTA("Quero meu plano · R$ "+C.precos.por+",00", true, ()=>$("buy").click());
}
render();
})();
