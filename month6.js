// ===== MOIS 1 — calcul de base (CAP CIP) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
const M6Q=[
 {q:{ar:"آلة تنتج 60 قطعة في 10 دقائق — في ساعة؟",fr:"Une machine produit 60 pièces en 10 min — en 1 h ?",en:"A machine makes 60 items in 10 min — in 1 hour?"},opts:["600","360","60"],correct:1,expl:{ar:"60 × 6 = 360 (الساعة 60 دقيقة)",fr:"60 × 6 = 360 (الساعة 60 دقيقة)",en:"60 × 6 = 360 (الساعة 60 دقيقة)"}},
 {q:{ar:"إنتاج 100 قطعة/ساعة — في 3 ساعات؟",fr:"100 pièces/heure — en 3 h ?",en:"100 items/hour — in 3 hours?"},opts:["300","103","33"],correct:0,expl:{ar:"100 × 3 = 300",fr:"100 × 3 = 300",en:"100 × 3 = 300"}},
 {q:{ar:"5% من 200 قطعة معيبة؟",fr:"5 % de 200 pièces défectueuses ?",en:"5% of 200 items defective?"},opts:["10","5","20"],correct:0,expl:{ar:"200 × 5/100 = 10",fr:"200 × 5/100 = 10",en:"200 × 5/100 = 10"}},
 {q:{ar:"مردودية آلة: أنتجت 90 من 100 ممكنة — النسبة؟",fr:"Rendement : 90 pièces sur 100 possibles ?",en:"Yield: 90 of 100 possible?"},opts:["90 %","10 %","9 %"],correct:0,expl:{ar:"90 ÷ 100 = 90 %",fr:"90 ÷ 100 = 90 %",en:"90 ÷ 100 = 90 %"}},
 {q:{ar:"عامل يعمل 7h30 — بالدقائق؟",fr:"Un ouvrier travaille 7 h 30 — en minutes ?",en:"A worker works 7h30 — in minutes?"},opts:["450","420","730"],correct:0,expl:{ar:"7×60+30 = 450 min",fr:"7×60+30 = 450 min",en:"7×60+30 = 450 min"}},
 {q:{ar:"خط ينتج 240 قطعة في 4 ساعات — معدل الساعة؟",fr:"Une ligne produit 240 pièces en 4 h — taux horaire ?",en:"A line makes 240 items in 4 h — hourly rate?"},opts:["60","80","960"],correct:0,expl:{ar:"240 ÷ 4 = 60/h",fr:"240 ÷ 4 = 60/h",en:"240 ÷ 4 = 60/h"}},
 {q:{ar:"من 0,5 kg دقيق لكل قطعة — كم قطعة من 10 kg؟",fr:"0,5 kg de farine par pièce — combien avec 10 kg ?",en:"0.5 kg flour per item — how many with 10 kg?"},opts:["20","5","50"],correct:0,expl:{ar:"10 ÷ 0,5 = 20",fr:"10 ÷ 0,5 = 20",en:"10 ÷ 0,5 = 20"}},
 {q:{ar:"تحويل: إنتاج 2,5 tonnes بالكيلوغرام؟",fr:"Production de 2,5 tonnes en kg ?",en:"Production of 2.5 tonnes in kg?"},opts:["250","2 500","25 000"],correct:1,expl:{ar:"1 tonne = 1000 kg",fr:"1 tonne = 1000 kg",en:"1 tonne = 1000 kg"}},
 {q:{ar:"آلة A تنتج 120/ساعة وآلة B أسرع 25% — إنتاج B؟",fr:"Machine A : 120/h, B est 25 % plus rapide — production de B ?",en:"Machine A: 120/h, B is 25% faster — B output?"},opts:["150","145","30"],correct:0,expl:{ar:"120 × 1,25 = 150",fr:"120 × 1,25 = 150",en:"120 × 1,25 = 150"}},
 {q:{ar:"مخزون 500 قطعة، يُستهلك 45 يومياً — كم يوماً يكفي؟",fr:"Stock 500 pièces, 45 par jour — combien de jours ?",en:"Stock 500 items, 45 per day — how many days?"},opts:["11","12","10"],correct:0,expl:{ar:"500 ÷ 45 = 11,1 ← 11 يوماً كاملاً",fr:"500 ÷ 45 = 11,1 ← 11 يوماً كاملاً",en:"500 ÷ 45 = 11,1 ← 11 يوماً كاملاً"}}
];
function attachHintsM6(){
  M6Q.forEach(q=>{
    if(!q.hint)q.hint={ar:'فكّر خطوة خطوة: ما العملية الأولى؟',fr:'Réfléchis étape par étape : quelle opération d’abord ?',en:'Think step by step: which operation first?'};
  });
}
attachHintsM6();
window.viewM6Menu=function(){
  const ar=LANG==='ar';
  let html='';
  html+=`<div class="lesson" onclick="nav(viewM6Theory,[],'📖')">
   <div class="lt">📖 ${T3('نظرية الشهر الرابع','Théorie du mois 4','Month 4 theory')}</div>
   <div class="ls">${T3('أعداد صحيحة • عشرية • كسور • أولويات • تقريب','entiers • décimaux • fractions • priorités • arrondis','integers • decimals • fractions • priorities • rounding')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startM6Quiz,[],'🎯')">
   <div class="lt">🎯 ${T3('اختبار الشهر الرابع','Quiz du mois 4','Month 4 quiz')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  show(html);
  fabVis(false);
};
window.viewM6Theory=function(){
  const ar=LANG==='ar';
  let h='<div style="padding:6px;font-size:.9rem">';
  const H2=(e,t)=>'<div style="font-weight:800;color:var(--gold);margin:12px 0 4px;font-size:1rem">'+e+' '+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">'+c+'</div>';
  const step=(n,t)=>'<div style="padding-right:4px">'+n+' '+t+'</div>';

  h+=H2('🏭','Production — '+(ar?'مسائل الإنتاج الصناعي':'les problèmes de production'));
  h+=card('<b>'+(ar?'الفكرة الأساسية':'L’idée de base')+':</b> '+(ar?'كل مسائل الإنتاج تناسبية! آلة تنتج عدداً ثابتاً في وحدة الزمن':'tous les problèmes de production sont des proportionnalités')+'<br><br>'+
   '<b>'+(ar?'القانونان':'Les deux formules')+':</b><br>'+
   '<span dir="ltr">taux = quantité ÷ temps</span><br>'+
   '<span dir="ltr">quantité = taux × temps</span><br><br>'+
   '<b>'+(ar?'مثال محلول خطوة بخطوة':'Exemple résolu')+':</b> '+(ar?'خط ينتج 240 قطعة في 4 ساعات. ما معدل الساعة؟ وكم في 7 ساعات؟':'une ligne produit 240 pièces en 4 h. Taux ? Et en 7 h ?')+'<br>'+
   step('1️⃣',(ar?'المعدل = 240 ÷ 4 = <b>60 قطعة/ساعة</b>':'taux = 240 ÷ 4 = <b>60/h</b>'))+
   step('2️⃣',(ar?'في 7 ساعات: 60 × 7 = <b>420 قطعة</b>':'en 7 h : 60 × 7 = <b>420 pièces</b>'))+
   '⚠️ '+(ar?'خطأ شائع: لا تقسم الزمن على الكمية — دائماً الكمية ÷ الزمن':'erreur fréquente : toujours quantité ÷ temps'));
  h+=card('<b>'+(ar?'مثال آخر بتحويل زمني':'Exemple avec conversion')+':</b> '+(ar?'آلة تنتج 60 قطعة في 10 دقائق. كم في ساعة؟':'60 pièces en 10 min — combien en 1 h ?')+'<br>'+
   step('1️⃣',(ar?'الساعة = 60 دقيقة ← فيها 6 مرات 10 دقائق':'1 h = 60 min → 6 × 10 min'))+
   step('2️⃣','6 × 60 = <b>360 '+(ar?'قطعة':'pièces')+'</b>')+
   '📌 '+(ar?'وحّد الزمن أولاً قبل أي حساب!':'unifie le temps d’abord !'));

  h+=H2('📈','Rendement — '+(ar?'المردودية':'le rendement'));
  h+=card('<b>'+(ar?'ما هي؟':'Qu’est-ce ?')+'</b> '+(ar?'نسبة ما أنتجناه فعلاً إلى ما كان ممكناً إنتاجه — تقيس كفاءة الآلة أو الخط':'le rapport entre la production réelle et la production possible — mesure l’efficacité')+'<br><br>'+
   '<span dir="ltr">rendement = (réel ÷ possible) × 100</span><br><br>'+
   '<b>'+(ar?'مثال':'Exemple')+':</b> '+(ar?'آلة يمكنها 500 قطعة يومياً لكنها أنتجت 450':'une machine peut faire 500 pièces/jour, elle en a fait 450')+'<br>'+
   step('1️⃣','450 ÷ 500 = 0,9')+
   step('2️⃣','0,9 × 100 = <b>90 %</b>')+
   '📌 '+(ar?'لا تنسَ × 100 — المردودية نسبة مئوية دائماً':'n’oublie pas × 100 — le rendement est un pourcentage'));

  h+=H2('⏱️','Durées — '+(ar?'حساب المدد':'les durées'));
  h+=card('<b>'+(ar?'القاعدة الذهبية':'Règle d’or')+':</b> '+(ar?'حوّل كل شيء لنفس الوحدة قبل الحساب':'convertis tout dans la même unité avant de calculer')+'<br><br>'+
   '<table class="mini" dir="ltr" style="font-size:.82rem;margin:0 auto;text-align:left">'+
   '<tr><td>1 h</td><td>= 60 min</td></tr><tr><td>1 min</td><td>= 60 s</td></tr><tr><td>0,5 h</td><td>= 30 min</td></tr><tr><td>0,25 h</td><td>= 15 min</td></tr></table><br>'+
   '<b>'+(ar?'مثال':'Exemple')+':</b> 7 h 30 '+(ar?'بالدقائق؟':'en minutes ?')+'<br>'+
   step('1️⃣','7 × 60 = 420')+
   step('2️⃣','420 + 30 = <b>450 min</b>')+
   '<br><b>'+(ar?'عكسياً':'Inverse')+':</b> 195 min '+(ar?'بالساعات؟':'en heures ?')+'<br>'+
   step('1️⃣','195 ÷ 60 = 3 '+(ar?'والباقي':'reste')+' 15')+
   step('2️⃣','= <b>3 h 15 min</b>'));

  h+=H2('📦','Stocks — '+(ar?'المخزون':'les stocks'));
  h+=card('<span dir="ltr">jours = stock ÷ consommation quotidienne</span><br><br>'+
   '<b>'+(ar?'مثال':'Exemple')+':</b> '+(ar?'مخزون 500 قطعة واستهلاك 45 يومياً':'stock 500 pièces, 45 par jour')+'<br>'+
   step('1️⃣','500 ÷ 45 = 11,11...')+
   step('2️⃣',(ar?'نأخذ <b>الجزء الصحيح</b> فقط ← <b>11 يوماً</b> — اليوم الثاني عشر لا يكتمل!':'partie entière → <b>11 jours</b> — le 12e jour n’est pas complet !'))+
   '📌 '+(ar?'في مسائل «كم يكفي» لا نقرّب أبداً للأعلى — نفس قاعدة الروبوتات':'comme les robots : jamais arrondi vers le haut'));
  h+='</div>';
  document.getElementById('root').innerHTML=h;
  fabVis(false);
};
window.startM6Quiz=function(){
  const qs=M6Q.slice().sort(()=>Math.random()-0.5);
  window.__m6={qs,idx:0,score:0};
  nav(renderM6Q,[],'🎯');
};
window.renderM6Q=function(){
  const qz=window.__m6, q=qz.qs[qz.idx];
  let html=`<div class="qbar"><div class="qbar-fill" style="width:${qz.idx/qz.qs.length*100}%"></div></div>`;
  html+=`<div style="font-size:.8rem;opacity:.7;margin:4px 0">${qz.idx+1}/${qz.qs.length}</div>`;
  html+=`<div class="qq">${q.q[LANG]||q.q.ar}</div>`;
  html+='<div id="m6Opts">'+q.opts.map((o,i)=>`<button class="qopt" onclick="m6Pick(${i})">${o}</button>`).join('')+'</div>';
  html+=`<button class="btn" style="background:#e08c2e;margin-top:6px" onclick="document.getElementById('m6Feed').innerHTML='<div style=&quot;background:#4a3b1c;border:1px solid #e08c2e;border-radius:8px;padding:8px;margin:6px 0;font-size:.88rem&quot;>💡 '+window.__m6.qs[window.__m6.idx].hint[LANG||'ar']+'</div>'">💡 ${T3('تلميح','Indice','Hint')}</button>`;
  html+='<div id="m6Feed"></div>';
  document.getElementById('root').innerHTML=html;
  fabVis(false);
};
window.m6Pick=function(i){
  const qz=window.__m6, q=qz.qs[qz.idx];
  const btns=document.querySelectorAll('#m6Opts .qopt');
  btns.forEach(b=>b.disabled=true);
  const ok=i===q.correct;
  if(ok)qz.score++;
  btns[q.correct].classList.add('good');
  if(!ok)btns[i].classList.add('bad');
  document.getElementById('m6Feed').innerHTML=
   `<div style="text-align:center;font-size:3rem;margin:4px 0">${ok?'👏':'😢'}</div>`+
   `<div style="background:${ok?'#1e4620':'#5a2323'};border-radius:8px;padding:10px;margin:6px 0;font-size:.86rem;line-height:1.9" dir="auto">${q.expl[LANG]||q.expl.ar}</div>`+
   `<button class="btn" style="font-size:1.05rem;padding:12px" onclick="m6Next()">${qz.idx+1<qz.qs.length?(LANG==='ar'?'التالي ←':'Suivant →'):(LANG==='ar'?'🏁 النتيجة':'🏁 Résultat')}</button>`;
  if(typeof tone==='function')tone(ok?880:220,0,0.15,ok?'sine':'sawtooth',0.1);
};
window.m6Next=function(){
  const qz=window.__m6;
  qz.idx++;
  if(qz.idx>=qz.qs.length){
    const pct=Math.round(qz.score/qz.qs.length*100);
    document.getElementById('root').innerHTML=`<div style="text-align:center;padding:30px 10px">
     <div style="font-size:3rem">${pct>=80?'🏆':pct>=50?'💪':'📚'}</div>
     <div style="font-size:1.4rem;font-weight:800;margin:8px 0">${qz.score}/${qz.qs.length} — ${pct}%</div>
     <button class="btn" onclick="startM6Quiz()">🔄 ${T3('إعادة','Recommencer','Retry')}</button>
     <button class="btn" style="background:#555;margin-top:6px" onclick="viewM6Menu()">← Menu</button></div>`;
    return;
  }
  renderM6Q();
};
})();
