// ===== MOIS 1 — calcul de base (CAP CIP) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
const M6Q=[
 {q:{ar:"آلة تنتج 60 قطعة في 10 دقائق — في ساعة؟",fr:"Une machine produit 60 pièces en 10 min — en 1 h ?",en:"A machine makes 60 items in 10 min — in 1 hour?"},opts:["600","360","60"],correct:1,expl:{ar:`الخطوة 1: وحّد الزمن — الساعة فيها 60 دقيقة، أي 6 مرات 10 دقائق<br>الخطوة 2: 60 قطعة × 6 = 360<br>الناتج: 360 قطعة — فخ: 600 ناتج الضرب بـ 10 مباشرة دون توحيد`,fr:`Étape 1 : unifie le temps — 1 heure = 60 minutes, c'est-à-dire 6 fois 10 minutes<br>Étape 2 : 60 pièces × 6 = 360<br>Résultat : 360 pièces — piège : 600 c'est le résultat de celui qui multiplie par 10 sans unifier`,en:`Step 1: unify time — 1 hour = 60 minutes, i.e. 6 times 10 minutes<br>Step 2: 60 items × 6 = 360<br>Result: 360 items — trap: 600 comes from multiplying by 10 without unifying`}},
 {q:{ar:"إنتاج 100 قطعة/ساعة — في 3 ساعات؟",fr:"100 pièces/heure — en 3 h ?",en:"100 items/hour — in 3 hours?"},opts:["300","103","33"],correct:0,expl:{ar:`الكمية = المعدل × الزمن<br>الخطوة 1: المعدل 100 قطعة لكل ساعة<br>الخطوة 2: الزمن 3 ساعات<br>الخطوة 3: 100 × 3 = 300<br>الناتج: 300 قطعة`,fr:`Quantité = taux × temps<br>Étape 1 : taux 100 pièces par heure<br>Étape 2 : temps 3 heures<br>Étape 3 : 100 × 3 = 300<br>Résultat : 300 pièces`,en:`Quantity = rate × time<br>Step 1: rate 100 items per hour<br>Step 2: time 3 hours<br>Step 3: 100 × 3 = 300<br>Result: 300 items`}},
 {q:{ar:"5% من 200 قطعة معيبة؟",fr:"5 % de 200 pièces défectueuses ?",en:"5% of 200 items defective?"},opts:["10","5","20"],correct:0,expl:{ar:`النسبة من عدد = العدد × النسبة ÷ 100<br>الخطوة 1: 200 × 5 = 1000<br>الخطوة 2: 1000 ÷ 100 = 10<br>الناتج: 10 قطع معيبة — أو باختصار: 5% = ÷20، و200÷20=10`,fr:`Pourcentage d'un nombre = nombre × pourcentage ÷ 100<br>Étape 1 : 200 × 5 = 1000<br>Étape 2 : 1000 ÷ 100 = 10<br>Résultat : 10 pièces défectueuses — ou plus court : 5 % = ÷20, et 200÷20=10`,en:`Percentage of a number = number × percent ÷ 100<br>Step 1: 200 × 5 = 1000<br>Step 2: 1000 ÷ 100 = 10<br>Result: 10 defective items — or shorter: 5% = ÷20, and 200÷20=10`}},
 {q:{ar:"مردودية آلة: أنتجت 90 من 100 ممكنة — النسبة؟",fr:"Rendement : 90 pièces sur 100 possibles ?",en:"Yield: 90 of 100 possible?"},opts:["90 %","10 %","9 %"],correct:0,expl:{ar:`المردودية = الفعلي ÷ الممكن × 100<br>الخطوة 1: أنتجت 90 من 100 ممكنة<br>الخطوة 2: 90 ÷ 100 = 0,9<br>الخطوة 3: 0,9 × 100 = 90<br>الناتج: 90%`,fr:`Rendement = réel ÷ possible × 100<br>Étape 1 : 90 produites sur 100 possibles<br>Étape 2 : 90 ÷ 100 = 0,9<br>Étape 3 : 0,9 × 100 = 90<br>Résultat : 90 %`,en:`Yield = actual ÷ possible × 100<br>Step 1: 90 produced out of 100 possible<br>Step 2: 90 ÷ 100 = 0.9<br>Step 3: 0.9 × 100 = 90<br>Result: 90%`}},
 {q:{ar:"عامل يعمل 7h30 — بالدقائق؟",fr:"Un ouvrier travaille 7 h 30 — en minutes ?",en:"A worker works 7h30 — in minutes?"},opts:["450","420","730"],correct:0,expl:{ar:`الخطوة 1: حوّل الساعات لدقائق: 7 × 60 = 420<br>الخطوة 2: أضف الدقائق المتبقية: 420 + 30 = 450<br>الناتج: 450 دقيقة — فخ: 730 ناتج كتابة 7h30 كعدد 7,30!`,fr:`Étape 1 : convertis les heures en minutes : 7 × 60 = 420<br>Étape 2 : ajoute les minutes restantes : 420 + 30 = 450<br>Résultat : 450 minutes — piège : 730 vient de lire 7h30 comme le nombre 7,30 !`,en:`Step 1: convert hours to minutes: 7 × 60 = 420<br>Step 2: add remaining minutes: 420 + 30 = 450<br>Result: 450 minutes — trap: 730 comes from reading 7h30 as the number 7.30!`}},
 {q:{ar:"خط ينتج 240 قطعة في 4 ساعات — معدل الساعة؟",fr:"Une ligne produit 240 pièces en 4 h — taux horaire ?",en:"A line makes 240 items in 4 h — hourly rate?"},opts:["60","80","960"],correct:0,expl:{ar:`المعدل = الكمية ÷ الزمن<br>الخطوة 1: الكمية 240 قطعة في 4 ساعات<br>الخطوة 2: 240 ÷ 4 = 60<br>الناتج: 60 قطعة/ساعة — فخ: 960 ناتج الضرب بدل القسمة`,fr:`Taux = quantité ÷ temps<br>Étape 1 : 240 pièces en 4 heures<br>Étape 2 : 240 ÷ 4 = 60<br>Résultat : 60 pièces/heure — piège : 960 c'est le résultat d'une multiplication au lieu d'une division`,en:`Rate = quantity ÷ time<br>Step 1: 240 items in 4 hours<br>Step 2: 240 ÷ 4 = 60<br>Result: 60 items/hour — trap: 960 is multiplication instead of division`}},
 {q:{ar:"من 0,5 kg دقيق لكل قطعة — كم قطعة من 10 kg؟",fr:"0,5 kg de farine par pièce — combien avec 10 kg ?",en:"0.5 kg flour per item — how many with 10 kg?"},opts:["20","5","50"],correct:0,expl:{ar:`الخطوة 1: كل قطعة تحتاج 0,5 kg<br>الخطوة 2: عدد القطع = الكمية الكلية ÷ حصة القطعة = 10 ÷ 0,5<br>الخطوة 3: القسمة على 0,5 = الضرب في 2 ← 10 × 2 = 20<br>الناتج: 20 قطعة`,fr:`Étape 1 : chaque pièce nécessite 0,5 kg<br>Étape 2 : nombre de pièces = quantité totale ÷ part par pièce = 10 ÷ 0,5<br>Étape 3 : diviser par 0,5 = multiplier par 2 → 10 × 2 = 20<br>Résultat : 20 pièces`,en:`Step 1: each item needs 0.5 kg<br>Step 2: number of items = total quantity ÷ share per item = 10 ÷ 0.5<br>Step 3: dividing by 0.5 = multiplying by 2 → 10 × 2 = 20<br>Result: 20 items`}},
 {q:{ar:"تحويل: إنتاج 2,5 tonnes بالكيلوغرام؟",fr:"Production de 2,5 tonnes en kg ?",en:"Production of 2.5 tonnes in kg?"},opts:["250","2 500","25 000"],correct:1,expl:{ar:`الخطوة 1: الطن الواحد = 1000 kg (مثل الكيلوغرام = 1000 غرام)<br>الخطوة 2: 2,5 × 1000 = 2500<br>الناتج: 2500 kg`,fr:`Étape 1 : 1 tonne = 1000 kg (comme 1 kg = 1000 g)<br>Étape 2 : 2,5 × 1000 = 2500<br>Résultat : 2500 kg`,en:`Step 1: 1 tonne = 1000 kg (like 1 kg = 1000 g)<br>Step 2: 2.5 × 1000 = 2500<br>Result: 2500 kg`}},
 {q:{ar:"آلة A تنتج 120/ساعة وآلة B أسرع 25% — إنتاج B؟",fr:"Machine A : 120/h, B est 25 % plus rapide — production de B ?",en:"Machine A: 120/h, B is 25% faster — B output?"},opts:["150","145","30"],correct:0,expl:{ar:`الخطوة 1: أسرع بـ 25% تعني المعامل 1 + 0,25 = 1,25<br>الخطوة 2: 120 × 1,25 = 150 — تحقق: 25% من 120 = 30، و120+30=150<br>الناتج: 150 قطعة/ساعة — فخ: 30 هي الزيادة فقط وليست الإنتاج الكلي!`,fr:`Étape 1 : 25 % plus rapide = coefficient 1 + 0,25 = 1,25<br>Étape 2 : 120 × 1,25 = 150 — vérification : 25 % de 120 = 30, et 120+30=150<br>Résultat : 150 pièces/heure — piège : 30 c'est seulement l'augmentation, pas la production totale !`,en:`Step 1: 25% faster = coefficient 1 + 0.25 = 1.25<br>Step 2: 120 × 1.25 = 150 — check: 25% of 120 = 30, and 120+30=150<br>Result: 150 items/hour — trap: 30 is only the increase, not the total output!`}},
 {q:{ar:"مخزون 500 قطعة، يُستهلك 45 يومياً — كم يوماً يكفي؟",fr:"Stock 500 pièces, 45 par jour — combien de jours ?",en:"Stock 500 items, 45 per day — how many days?"},opts:["11","12","10"],correct:0,expl:{ar:`الخطوة 1: قاعدة الروبوت — الجواب يجب أن يكون عدداً صحيحاً (لا يمكن استهلاك يوم جزئي بضمان)<br>الخطوة 2: 500 ÷ 45 = 11,11...<br>الخطوة 3: نأخذ الجزء الصحيح فقط: 11 — لأن 12 يوماً تحتاج 540 قطعة وليس معنا إلا 500<br>الناتج: 11 يوماً`,fr:`Étape 1 : règle du robot — la réponse doit être entière (on ne peut pas garantir un jour partiel)<br>Étape 2 : 500 ÷ 45 = 11,11...<br>Étape 3 : on prend la partie entière : 11 — car 12 jours exigeraient 540 pièces, or on n'en a que 500<br>Résultat : 11 jours`,en:`Step 1: robot rule — the answer must be a whole number (a partial day can't be guaranteed)<br>Step 2: 500 ÷ 45 = 11.11...<br>Step 3: take the integer part: 11 — because 12 days would need 540 items, we only have 500<br>Result: 11 days`}}
];
function attachHintsM6(){
  const HM={0:{ar:`وحّد الزمن أولاً: كم مرة 10 دقائق في الساعة؟`,fr:`Unifie le temps d'abord : combien de fois 10 min dans 1 h ?`,en:`Unify time first: how many times 10 min in 1 hour?`},1:{ar:`الكمية = المعدل × الزمن`,fr:`Quantité = taux × temps`,en:`Quantity = rate × time`},2:{ar:`النسبة × الكل ÷ 100`,fr:`Pourcentage × total ÷ 100`,en:`Percent × total ÷ 100`},3:{ar:`المردودية نسبة: الفعلي ÷ الممكن × 100`,fr:`Rendement en pourcentage : réel ÷ possible × 100`,en:`Yield as percentage: actual ÷ possible × 100`},4:{ar:`الساعات ×60 ثم أضف الدقائق`,fr:`Heures ×60 puis ajoute les minutes`,en:`Hours ×60 then add the minutes`},5:{ar:`المعدل = الكمية ÷ الزمن`,fr:`Taux = quantité ÷ temps`,en:`Rate = quantity ÷ time`},6:{ar:`اقسم الكمية الكلية على حصة القطعة`,fr:`Divise la quantité totale par la part par pièce`,en:`Divide total quantity by the share per item`},7:{ar:`الطن = 1000 كيلو`,fr:`1 tonne = 1000 kg`,en:`1 tonne = 1000 kg`},8:{ar:`×1,25 لزيادة 25%`,fr:`×1,25 pour une augmentation de 25 %`,en:`×1.25 for a 25% increase`},9:{ar:`اقسم ثم خذ الجزء الصحيح فقط`,fr:`Divise puis prends seulement la partie entière`,en:`Divide then take only the integer part`}};
  M6Q.forEach((q,i)=>{
    const ht=HM[i];
    q.hint=ht?{ar:ht.ar,fr:ht.fr,en:ht.en}:{ar:'فكّر خطوة خطوة',fr:'Réfléchis étape par étape',en:'Think step by step'};
  });
}
attachHintsM6();
window.viewM6Menu=function(){
  const ar=LANG==='ar';
  let html='';
  html+=`<div class="lesson" onclick="nav(viewM6Theory,[],'📖')">
   <div class="lt">📖 ${T3('نظرية الإنتاج','Théorie : production','Theory: production')}</div>
   <div class="ls">${T3('أعداد صحيحة • عشرية • كسور • أولويات • تقريب','entiers • décimaux • fractions • priorités • arrondis','integers • decimals • fractions • priorities • rounding')}</div></div>`;
  html+=`<div class="lesson" onclick="startM6Quiz()">
   <div class="lt">🎯 ${T3('اختبار الإنتاج','Quiz production','Production quiz')}</div>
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
window.M6Q=M6Q;
window.startM6Quiz=function(){
  const qs=M6Q.slice().sort(()=>Math.random()-0.5);
  window.__m6={qs,idx:0,score:0};
  nav(renderM6Q,[],'🎯');
};
window.renderM6Q=function(){
  const qz=window.__m6, q=qz.qs[qz.idx];
  const letters=['A','B','C','D'];
  let html='<div style="max-width:520px;margin:0 auto;padding:4px">';
  html+=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
    <span style="background:var(--gold);color:#1a1a2e;font-weight:800;border-radius:20px;padding:4px 14px;font-size:.95rem">${LANG==='ar'?'سؤال':'Q'} ${qz.idx+1} / ${qz.qs.length}</span>
    <span style="font-size:.95rem;color:var(--gold);font-weight:700">${LANG==='ar'?'🎓 امتحان':'🎓 Examen'}</span></div>`;
  html+=`<div style="background:#2e3552;border-radius:12px;height:10px;overflow:hidden;margin-bottom:14px"><div style="background:linear-gradient(90deg,#ffd54a,#ffb74a);height:100%;width:${qz.idx/qz.qs.length*100}%;transition:width .4s"></div></div>`;
  html+=`<div style="background:var(--card2);border-right:4px solid var(--gold);border-radius:14px;padding:18px 16px;font-size:1.2rem;font-weight:700;line-height:1.9;margin-bottom:16px;position:relative">${q.q[LANG]||q.q.ar}<button onclick="event.stopPropagation();speak((window.__m6.qs[window.__m6.idx].q.fr||'').replace(/<[^>]*>/g,''),'fr')" style="float:left;background:var(--gold);border:none;border-radius:10px;font-size:1.1rem;padding:4px 8px;cursor:pointer;margin-left:8px;margin-bottom:4px" title="Écouter">🔊</button></div>`;
  html+='<div id="m6Opts">'+q.opts.map((o,i)=>`<button onclick="m6Pick(${i})" style="display:flex;align-items:center;width:100%;text-align:start;background:var(--card2);border:2px solid #3a4160;border-radius:14px;padding:15px 14px;margin-bottom:10px;font-size:1.15rem;font-weight:600;color:inherit;cursor:pointer;transition:border-color .15s"><span style="background:var(--gold);color:#1a1a2e;font-weight:800;border-radius:8px;min-width:34px;height:34px;display:flex;align-items:center;justify-content:center;margin-inline-end:12px;font-size:1.05rem">${letters[i]}</span><span>${o}</span></button>`).join('')+'</div>';
  html+=`<button class="btn" style="background:#e08c2e;font-size:1.05rem;padding:11px" onclick="m6HintShow()">💡 ${LANG==='ar'?'تلميح':'Indice'}</button>`;
  html+='<div id="m6Feed"></div></div>';
  document.getElementById('root').innerHTML=html;
  fabVis(false);
};
window.m6HintShow=function(){
  const q=window.__m6.qs[window.__m6.idx];
  const d=document.getElementById('m6Feed');
  if(d)d.innerHTML=`<div style="background:#4a3b1c;border:2px solid #e08c2e;border-radius:14px;padding:14px;margin:10px 0;font-size:1.05rem;line-height:1.9">💡 <b>${LANG==='ar'?'تلميح':'Indice'} :</b> ${q.hint[LANG]||q.hint.ar}</div>`;
};
window.m6Pick=function(i){
  const qz=window.__m6, q=qz.qs[qz.idx];
  const wrap=document.getElementById('m6Opts');
  const btns=wrap.querySelectorAll('button');
  btns.forEach(b=>{b.disabled=true;});
  const ok=i===q.correct;
  if(ok)qz.score++;
  btns[q.correct].style.borderColor='#4caf50';
  btns[q.correct].style.background='#1e4620';
  if(!ok){btns[i].style.borderColor='#f44336';btns[i].style.background='#5a2323';}
  document.getElementById('m6Feed').innerHTML=
   `<div style="text-align:center;font-size:3.4rem;margin:8px 0;animation:popm6 .5s ease">${ok?'👏':'😢'}</div>`+
   `<div style="text-align:center;font-weight:800;font-size:1.15rem;margin-bottom:6px;color:${ok?'#7ddf8a':'#ff9a9a'}">${ok?(LANG==='ar'?'أحسنت! إجابة صحيحة':'Bravo !'):(LANG==='ar'?'إجابة خاطئة — الصحيح موسوم بالأخضر':'Mauvaise réponse')}</div>`+
   `<div style="background:${ok?'#16351a':'#42201f'};border:2px solid ${ok?'#4caf50':'#f44336'};border-radius:14px;padding:14px;margin:8px 0;font-size:1.02rem;line-height:2" dir="${LANG==='ar'?'rtl':'ltr'}"><b>${LANG==='ar'?'📖 الشرح':'📖 Explication'} :</b><br>${LANG==='ar'&&typeof sdBdi==='function'?sdBdi(q.expl[LANG]||q.expl.ar):(q.expl[LANG]||q.expl.ar)}</div>`+
   `<button class="btn" style="font-size:1.15rem;padding:14px;font-weight:800" onclick="m6Next()">${qz.idx+1<qz.qs.length?(LANG==='ar'?'السؤال التالي ←':'Question suivante →'):(LANG==='ar'?'🏁 النتيجة النهائية':'🏁 Résultat final')}</button>
    <style>@keyframes popm6{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.25)}100%{transform:scale(1);opacity:1}}</style>`;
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
