/* Ilustrações animadas dos 25 exercícios (SVG + SMIL, sem imagem externa).
   Cada exercício tem duas posições (a e b) e o boneco vai e volta entre elas.
   Pontos: hd cabeça · n pescoço · m meio do tronco · h quadril · e1 w1 / e2 w2 braços · k1 f1 / k2 f2 pernas.
   A parede fica à direita (x 200 a 240) e o chão em y 140. */
(function(){
const P = (o)=>o;
// posições base
const STAND = P({hd:[190,38],n:[190,55],m:[190,75],h:[190,96],e1:[186,75],w1:[183,93],e2:[193,75],w2:[191,93],k1:[187,118],f1:[182,140],k2:[192,118],f2:[188,140]});
const FACE = P({hd:[170,38],n:[172,55],m:[171,75],h:[170,96],e1:[184,64],w1:[197,68],e2:[184,68],w2:[197,72],k1:[170,118],f1:[169,140],k2:[171,118],f2:[171,140]});
const LIE = P({hd:[92,131],n:[108,134],m:[129,134],h:[150,134],e1:[124,138],w1:[140,139],e2:[124,138],w2:[140,139],k1:[172,110],f1:[197,116],k2:[173,111],f2:[197,117]});
const LEAN = P({hd:[184,60],n:[178,72],m:[168,90],h:[159,107],e1:[194,80],w1:[198,64],e2:[194,82],w2:[198,66],k1:[150,124],f1:[141,140],k2:[151,124],f2:[142,140]});
const ALL4 = P({hd:[96,103],n:[110,112],m:[130,112],h:[150,112],e1:[111,126],w1:[112,140],e2:[110,126],w2:[111,140],k1:[150,140],f1:[174,140],k2:[151,140],f2:[175,140]});
const SIT = P({hd:[189,79],n:[190,95],m:[190,115],h:[190,135],e1:[178,104],w1:[193,110],e2:[180,106],w2:[195,112],k1:[166,134],f1:[142,138],k2:[167,134],f2:[143,138]});
const mix = (base, o)=>Object.assign({}, base, o||{});
const up = (pose, dy)=>{ const r={}; for(const k in pose) r[k]=[pose[k][0], pose[k][1]-dy]; return r; };

const F = {
 respiracao:{a:STAND, b:mix(STAND,{m:[188,75],e1:[184,76],w1:[178,86],e2:[186,77],w2:[180,88]}), hi:["m"]},
 rolamento:{a:STAND, b:mix(STAND,{hd:[150,112],n:[160,100],m:[180,90],e1:[158,118],w1:[156,134],e2:[160,118],w2:[158,134],k1:[184,118],k2:[188,118]}), hi:["n","m"]},
 rotacao:{a:SIT, b:mix(SIT,{hd:[186,79],e1:[196,104],w1:[182,108],e2:[198,106],w2:[184,110]}), hi:["e1","e2"]},
 anjo:{a:mix(STAND,{e1:[194,62],w1:[194,46],e2:[195,62],w2:[195,46]}), b:mix(STAND,{e1:[193,38],w1:[193,20],e2:[194,38],w2:[194,20]}), hi:["e1","e2"]},
 agachamento:{a:mix(STAND,{k1:[180,118],f1:[172,140],k2:[183,118],f2:[175,140],e1:[180,72],w1:[194,74],e2:[181,74],w2:[195,76]}),
              b:mix(STAND,{hd:[191,64],n:[192,80],m:[192,96],h:[192,114],k1:[168,112],f1:[170,140],k2:[170,113],f2:[173,140],e1:[180,96],w1:[194,98],e2:[181,98],w2:[195,100]}), hi:["k1","k2"]},
 cadeira:{a:mix(STAND,{hd:[191,64],n:[192,80],m:[192,96],h:[192,114],k1:[168,112],f1:[170,140],k2:[170,113],f2:[173,140],e1:[178,92],w1:[166,92],e2:[179,94],w2:[167,94]}),
          b:mix(STAND,{hd:[191,63],n:[192,79],m:[192,95],h:[192,113],k1:[168,111],f1:[170,140],k2:[170,112],f2:[173,140],e1:[178,90],w1:[164,88],e2:[179,92],w2:[165,90]}), hi:["k1","k2"]},
 ponte:{a:LIE, b:mix(LIE,{m:[133,124],h:[158,112],k1:[180,100],k2:[181,101]}), hi:["h","m"]},
 marcha_ponte:{a:mix(LIE,{m:[133,124],h:[158,112],k1:[180,100],k2:[181,101]}), b:mix(LIE,{m:[133,124],h:[158,112],k1:[180,100],k2:[176,90],f2:[186,68]}), hi:["k2"]},
 prancha:{a:LEAN, b:mix(LEAN,{m:[168,92],h:[159,108]}), hi:["m","h"]},
 prancha_toque:{a:mix(LEAN,{e1:[188,80],w1:[198,84],e2:[189,82],w2:[198,86]}), b:mix(LEAN,{e1:[188,80],w1:[198,84],e2:[176,88],w2:[176,74]}), hi:["e2"]},
 flexao:{a:mix(LEAN,{hd:[182,56],n:[177,70],m:[168,88],h:[160,106],e1:[188,74],w1:[198,78],e2:[189,76],w2:[198,80]}),
         b:mix(LEAN,{hd:[190,52],n:[186,66],m:[175,86],h:[164,105],e1:[184,86],w1:[198,78],e2:[185,88],w2:[198,80]}), hi:["e1","e2"]},
 deadbug:{a:mix(LIE,{e1:[110,116],w1:[110,98],e2:[111,116],w2:[111,98]}), b:mix(LIE,{e1:[110,116],w1:[110,98],e2:[92,124],w2:[74,128]}), hi:["e2"]},
 toe_tap:{a:LIE, b:mix(LIE,{k2:[170,114],f2:[188,138]}), hi:["k2"]},
 concha:{a:P({hd:[70,124],n:[86,128],m:[106,129],h:[126,130],e1:[78,138],w1:[64,138],e2:[100,132],w2:[112,128],k1:[148,118],f1:[166,132],k2:[148,116],f2:[166,130]}),
         b:P({hd:[70,124],n:[86,128],m:[106,129],h:[126,130],e1:[78,138],w1:[64,138],e2:[100,132],w2:[112,128],k1:[148,118],f1:[166,132],k2:[146,98],f2:[164,128]}), hi:["k2"]},
 chute_tras:{a:FACE, b:mix(FACE,{hd:[174,42],n:[175,58],m:[172,78],k2:[150,110],f2:[132,116]}), hi:["k2"]},
 abducao:{a:FACE, b:mix(FACE,{k2:[160,114],f2:[148,128]}), hi:["k2"]},
 panturrilha:{a:FACE, b:mix(up(FACE,7),{f1:[171,140],f2:[173,140],e1:[184,58],w1:[197,62],e2:[184,62],w2:[197,66]}), hi:["k1","k2"]},
 avanco:{a:FACE, b:mix(FACE,{hd:[164,58],n:[166,74],m:[166,92],h:[166,112],k1:[184,116],f1:[184,140],k2:[148,130],f2:[132,140],e1:[180,80],w1:[197,84],e2:[180,84],w2:[197,88]}), hi:["k1","k2"]},
 perdigueiro:{a:ALL4, b:mix(ALL4,{e2:[90,110],w2:[72,108],k2:[170,112],f2:[194,110]}), hi:["e2","k2"]},
 gato:{a:mix(ALL4,{m:[130,100],hd:[100,112]}), b:mix(ALL4,{m:[130,122],hd:[94,96]}), hi:["m"]},
 lateral:{a:STAND, b:mix(STAND,{hd:[178,42],n:[183,58],m:[188,77],e1:[184,38],w1:[172,26],e2:[192,77],w2:[192,95]}), hi:["e1","m"]},
 peito:{a:mix(STAND,{e1:[198,60],w1:[198,46]}), b:mix(STAND,{hd:[186,38],n:[187,55],e1:[198,60],w1:[198,46]}), hi:["e1"]},
 pernas_parede:{a:P({hd:[118,131],n:[134,134],m:[155,134],h:[176,134],e1:[150,139],w1:[166,139],e2:[150,139],w2:[166,139],k1:[190,110],f1:[196,84],k2:[191,111],f2:[197,85]}),
                b:P({hd:[118,131],n:[134,134],m:[155,134],h:[176,134],e1:[138,118],w1:[122,110],e2:[138,118],w2:[122,110],k1:[190,110],f1:[196,84],k2:[191,111],f2:[197,85]}), hi:["k1","k2"]},
 crianca:{a:P({hd:[104,134],n:[118,132],m:[140,124],h:[166,128],e1:[96,138],w1:[76,138],e2:[97,138],w2:[77,138],k1:[150,140],f1:[172,140],k2:[151,140],f2:[173,140]}),
          b:P({hd:[102,135],n:[116,133],m:[140,121],h:[166,127],e1:[94,138],w1:[72,138],e2:[95,138],w2:[73,138],k1:[150,140],f1:[172,140],k2:[151,140],f2:[173,140]}), hi:["m"]},
 posterior:{a:mix(LIE,{k1:[172,136],f1:[194,138],k2:[168,110],f2:[180,86]}), b:mix(LIE,{k1:[172,136],f1:[194,138],k2:[166,108],f2:[172,82]}), hi:["k2"]}
};
const XY = p=>p[0]+" "+p[1];
const paths = q=>({
  torso:`M${XY(q.n)} Q${XY(q.m)} ${XY(q.h)}`,
  arm1:`M${XY(q.n)} L${XY(q.e1)} L${XY(q.w1)}`, arm2:`M${XY(q.n)} L${XY(q.e2)} L${XY(q.w2)}`,
  leg1:`M${XY(q.h)} L${XY(q.k1)} L${XY(q.f1)}`, leg2:`M${XY(q.h)} L${XY(q.k2)} L${XY(q.f2)}`
});
const HIMAP = {m:"torso",n:"torso",h:"torso",e1:"arm1",e2:"arm2",k1:"leg1",k2:"leg2"};
window.FIG = function(id, opts){
  const f = F[id]; if(!f) return "";
  opts = opts||{}; const dur = opts.dur||3.2, anim = opts.anim!==false;
  const A = paths(f.a), B = paths(f.b||f.a);
  const hi = new Set((f.hi||[]).map(x=>HIMAP[x]));
  const seg = (k, back)=>{
    const col = hi.has(k) ? "#C8664A" : "#2B2320";
    const a = A[k], b = B[k];
    const an = anim && a!==b ? `<animate attributeName="d" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1" values="${a};${b};${a}"/>` : "";
    return `<path d="${a}" fill="none" stroke="${col}" stroke-width="${k==="torso"?9:7}" stroke-linecap="round" stroke-linejoin="round"${back?' opacity=".55"':''}>${an}</path>`;
  };
  const ha=f.a.hd, hb=(f.b||f.a).hd;
  const head = `<circle cx="${ha[0]}" cy="${ha[1]}" r="10" fill="#2B2320">${anim&&(ha[0]!==hb[0]||ha[1]!==hb[1])?`<animate attributeName="cx" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1" values="${ha[0]};${hb[0]};${ha[0]}"/><animate attributeName="cy" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1" values="${ha[1]};${hb[1]};${ha[1]}"/>`:""}</circle>`;
  return `<svg viewBox="40 0 200 160" width="100%" height="100%" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Demonstração do exercício">
   <rect x="201" y="0" width="60" height="146" rx="4" fill="#EADCD0"/><line x1="40" y1="144" x2="240" y2="144" stroke="#2B2320" stroke-opacity=".18" stroke-width="3" stroke-linecap="round"/>
   <rect x="58" y="140" width="146" height="5" rx="2.5" fill="#C8664A" opacity=".18"/>
   ${seg("arm2",1)}${seg("leg2",1)}${seg("torso")}${head}${seg("leg1")}${seg("arm1")}</svg>`;
};
})();
