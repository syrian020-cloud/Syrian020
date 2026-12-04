// ===== MOIS 1 — calcul de base (CAP CIP) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
const M1Q=[
 {q:{ar:'رتّب تصاعدياً: 305، 53، 350، 35',fr:'Range dans l’ordre croissant : 305, 53, 350, 35',en:'Order ascending: 305, 53, 350, 35'},
  opts:['35 < 53 < 305 < 350','53 < 35 < 305 < 350','35 < 53 < 350 < 305'],correct:0,
  expl:{ar:'قارن عدد الأرقام أولاً: 35 و53 (رقمان) ثم 305 و350 (ثلاثة)',fr:'Compare d’abord le nombre de chiffres',en:'Compare digit count first'}},
 {q:{ar:'457 + 268 = ?',fr:'457 + 268 = ?',en:'457 + 268 = ?'},opts:['715','725','625'],correct:1,expl:{ar:'457+268: 7+8=15، 5+6+1=12، 4+2+1=7 ← 725',fr:'457 + 268 = 725',en:'457 + 268 = 725'}},
 {q:{ar:'1000 − 357 = ?',fr:'1 000 − 357 = ?',en:'1,000 − 357 = ?'},opts:['643','653','743'],correct:0,expl:{ar:'1000 − 357 = 643',fr:'1 000 − 357 = 643',en:'1,000 − 357 = 643'}},
 {q:{ar:'0,5 + 0,25 = ?',fr:'0,5 + 0,25 = ?',en:'0.5 + 0.25 = ?'},opts:['0,30','0,75','0,55'],correct:1,expl:{ar:'0,50 + 0,25 = 0,75',fr:'0,50 + 0,25 = 0,75',en:'0.50 + 0.25 = 0.75'}},
 {q:{ar:'2,4 × 10 = ?',fr:'2,4 × 10 = ?',en:'2.4 × 10 = ?'},opts:['24','2,40','240'],correct:0,expl:{ar:'نحرك الفاصلة خانة يميناً ← 24',fr:'On décale la virgule → 24',en:'Shift the decimal → 24'}},
 {q:{ar:'بسّط الكسر 4/8',fr:'Simplifie la fraction 4/8',en:'Simplify 4/8'},opts:['1/2','2/4','1/4'],correct:0,expl:{ar:'نقسم البسط والمقام على 4 ← 1/2',fr:'On divise par 4 → 1/2',en:'Divide by 4 → 1/2'}},
 {q:{ar:'الكسر 3/4 يساوي عشرياً:',fr:'La fraction 3/4 en décimal :',en:'3/4 as a decimal:'},opts:['0,34','0,75','0,43'],correct:1,expl:{ar:'3 ÷ 4 = 0,75',fr:'3 ÷ 4 = 0,75',en:'3 ÷ 4 = 0.75'}},
 {q:{ar:'احسب: 3 + 4 × 2 = ?',fr:'Calcule : 3 + 4 × 2 = ?',en:'Calculate: 3 + 4 × 2 = ?'},opts:['14','11','10'],correct:1,expl:{ar:'الضرب أولاً! 4×2=8 ثم 3+8=11 — وليس 14',fr:'La multiplication d’abord ! 4×2=8 puis 3+8=11',en:'Multiplication first! 4×2=8 then 3+8=11'}},
 {q:{ar:'احسب: (5 + 3) × 2 = ?',fr:'Calcule : (5 + 3) × 2 = ?',en:'Calculate: (5 + 3) × 2 = ?'},opts:['16','11','13'],correct:0,expl:{ar:'الأقواس أولاً: 5+3=8 ثم 8×2=16',fr:'Les parenthèses d’abord : 8 × 2 = 16',en:'Parentheses first: 8 × 2 = 16'}},
 {q:{ar:'قرّب 3,87 إلى العُشر (dixième):',fr:'Arrondis 3,87 au dixième :',en:'Round 3.87 to the tenth:'},opts:['3,8','3,9','4'],correct:1,expl:{ar:'الرقم بعد العشر 7 ≥ 5 ← نرفع: 3,9',fr:'7 ≥ 5 → 3,9',en:'7 ≥ 5 → 3.9'}}
];
function attachHintsM1(){
  M1Q.forEach(q=>{
    if(!q.hint)q.hint={ar:'فكّر خطوة خطوة: ما العملية الأولى؟',fr:'Réfléchis étape par étape : quelle opération d’abord ?',en:'Think step by step: which operation first?'};
  });
}
attachHintsM1();
window.viewM1Menu=function(){
  const ar=LANG==='ar';
  let html='';
  html+=`<div class="lesson" onclick="nav(viewM1Theory,[],'📖')">
   <div class="lt">📖 ${T3('نظرية الشهر الأول','Théorie du mois 1','Month 1 theory')}</div>
   <div class="ls">${T3('أعداد صحيحة • عشرية • كسور • أولويات • تقريب','entiers • décimaux • fractions • priorités • arrondis','integers • decimals • fractions • priorities • rounding')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startM1Quiz,[],'🎯')">
   <div class="lt">🎯 ${T3('اختبار الشهر الأول','Quiz du mois 1','Month 1 quiz')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  show(html);
  fabVis(false);
};
window.viewM1Theory=function(){
  const ar=LANG==='ar';
  let h='<div style="padding:6px">';
  const H2=(e,t)=>'<div style="font-weight:800;color:var(--gold);margin:10px 0 4px">'+e+' '+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.86rem;line-height:2">'+c+'</div>';
  h+=H2('1️⃣','Les nombres entiers — '+(ar?'الأعداد الصحيحة':'entiers'));
  h+=card((ar?'قراءة وكتابة، مقارنة وترتيب، العمليات الأربع. مثال الترتيب: 35 < 53 < 305 < 350':'lecture, comparaison, 4 opérations. Ex : 35 < 53 < 305 < 350')+'<br><span dir="ltr">457 + 268 = <b>725</b> • 1 000 − 357 = <b>643</b></span>');
  h+=H2('2️⃣','Les nombres décimaux — '+(ar?'الأعداد العشرية':'décimaux'));
  h+=card((ar?'الفاصلة العشرية: الرقم بعدها = الأعشار. × 10 نحركها يميناً، ÷ 10 يساراً':'la virgule : × 10 vers la droite, ÷ 10 vers la gauche')+'<br><span dir="ltr">0,5 + 0,25 = <b>0,75</b> • 2,4 × 10 = <b>24</b></span>');
  h+=H2('3️⃣','Les fractions — '+(ar?'الكسور':'fractions'));
  h+=card((ar?'البسط فوق والمقام تحت. التبسيط: نقسمهما على العدد نفسه':'numérateur / dénominateur — simplifier = diviser les deux par le même nombre')+'<br><span dir="ltr">4/8 = <b>1/2</b> • 3/4 = <b>0,75</b> • 1/2 = <b>0,5</b></span>');
  h+=H2('4️⃣','Les priorités opératoires — '+(ar?'أولوية العمليات':'priorités'));
  h+=card((ar?'📌 القاعدة: 1) الأقواس 2) الضرب والقسمة 3) الجمع والطرح':'📌 1) parenthèses 2) × ÷ 3) + −')+'<br><span dir="ltr">3 + 4 × 2 = 3 + 8 = <b>11</b> ⚠️ (pas 14)</span><br><span dir="ltr">(5 + 3) × 2 = 8 × 2 = <b>16</b></span>');
  h+=H2('5️⃣','Les arrondis — '+(ar?'التقريب':'arrondis'));
  h+=card((ar?'انظر الرقم التالي: إن كان 5 أو أكثر نرفع، وإلا نبقي':'regarde le chiffre suivant : ≥ 5 on monte, sinon on garde')+'<br><span dir="ltr">3,87 → <b>3,9</b> (dixième) • 12,4 → <b>12</b> (unité)</span><br>📌 '+(ar?'في الامتحان: قرّب للسنتيم (رقمان بعد الفاصلة)':'à l’examen : arrondis au centime'));
  h+='</div>';
  document.getElementById('root').innerHTML=h;
  fabVis(false);
};
window.startM1Quiz=function(){
  const qs=M1Q.slice().sort(()=>Math.random()-0.5);
  window.__m1={qs,idx:0,score:0};
  nav(renderM1Q,[],'🎯');
};
window.renderM1Q=function(){
  const qz=window.__m1, q=qz.qs[qz.idx];
  let html=`<div class="qbar"><div class="qbar-fill" style="width:${qz.idx/qz.qs.length*100}%"></div></div>`;
  html+=`<div style="font-size:.8rem;opacity:.7;margin:4px 0">${qz.idx+1}/${qz.qs.length}</div>`;
  html+=`<div class="qq">${q.q[LANG]||q.q.ar}</div>`;
  html+='<div id="m1Opts">'+q.opts.map((o,i)=>`<button class="qopt" onclick="m1Pick(${i})">${o}</button>`).join('')+'</div>';
  html+=`<button class="btn" style="background:#e08c2e;margin-top:6px" onclick="document.getElementById('m1Feed').innerHTML='<div style=&quot;background:#4a3b1c;border:1px solid #e08c2e;border-radius:8px;padding:8px;margin:6px 0;font-size:.88rem&quot;>💡 '+window.__m1.qs[window.__m1.idx].hint[LANG||'ar']+'</div>'">💡 ${T3('تلميح','Indice','Hint')}</button>`;
  html+='<div id="m1Feed"></div>';
  document.getElementById('root').innerHTML=html;
  fabVis(false);
};
window.m1Pick=function(i){
  const qz=window.__m1, q=qz.qs[qz.idx];
  const btns=document.querySelectorAll('#m1Opts .qopt');
  btns.forEach(b=>b.disabled=true);
  const ok=i===q.correct;
  if(ok)qz.score++;
  btns[q.correct].classList.add('good');
  if(!ok)btns[i].classList.add('bad');
  document.getElementById('m1Feed').innerHTML=
   `<div style="text-align:center;font-size:3rem;margin:4px 0">${ok?'👏':'😢'}</div>`+
   `<div style="background:${ok?'#1e4620':'#5a2323'};border-radius:8px;padding:10px;margin:6px 0;font-size:.86rem;line-height:1.9" dir="auto">${q.expl[LANG]||q.expl.ar}</div>`+
   `<button class="btn" style="font-size:1.05rem;padding:12px" onclick="m1Next()">${qz.idx+1<qz.qs.length?(LANG==='ar'?'التالي ←':'Suivant →'):(LANG==='ar'?'🏁 النتيجة':'🏁 Résultat')}</button>`;
  if(typeof tone==='function')tone(ok?880:220,0,0.15,ok?'sine':'sawtooth',0.1);
};
window.m1Next=function(){
  const qz=window.__m1;
  qz.idx++;
  if(qz.idx>=qz.qs.length){
    const pct=Math.round(qz.score/qz.qs.length*100);
    document.getElementById('root').innerHTML=`<div style="text-align:center;padding:30px 10px">
     <div style="font-size:3rem">${pct>=80?'🏆':pct>=50?'💪':'📚'}</div>
     <div style="font-size:1.4rem;font-weight:800;margin:8px 0">${qz.score}/${qz.qs.length} — ${pct}%</div>
     <button class="btn" onclick="startM1Quiz()">🔄 ${T3('إعادة','Recommencer','Retry')}</button>
     <button class="btn" style="background:#555;margin-top:6px" onclick="viewM1Menu()">← Menu</button></div>`;
    return;
  }
  renderM1Q();
};
})();
