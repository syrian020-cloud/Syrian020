// ===== MOIS 1 — calcul de base (CAP CIP) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
const M5Q=[
 {q:{ar:"متوسط: 10، 12، 14؟",fr:"Moyenne de 10, 12, 14 ?",en:"Mean of 10, 12, 14?"},opts:["12","13","36"],correct:0,expl:{ar:`المتوسط = المجموع ÷ العدد<br>الخطوة 1: اجمع: 10+12+14=36<br>الخطوة 2: عدد القيم = 3<br>الخطوة 3: 36 ÷ 3 = 12<br>الناتج: 12 — ملاحظة: 36 هو فخ من نسي القسمة!`,fr:`La moyenne = somme ÷ nombre de valeurs<br>Étape 1 : additionne : 10+12+14=36<br>Étape 2 : il y a 3 valeurs<br>Étape 3 : 36 ÷ 3 = 12<br>Résultat : 12 — attention : 36 c'est le piège de celui qui oublie de diviser !`,en:`Mean = sum ÷ count<br>Step 1: add: 10+12+14=36<br>Step 2: there are 3 values<br>Step 3: 36 ÷ 3 = 12<br>Result: 12 — warning: 36 is the trap for forgetting to divide!`}},
 {q:{ar:"متوسط: 5، 8، 10، 13؟",fr:"Moyenne de 5, 8, 10, 13 ?",en:"Mean of 5, 8, 10, 13?"},opts:["9","10","36"],correct:0,expl:{ar:`الخطوة 1: اجمع: 5+8+10+13=36<br>الخطوة 2: عدد القيم = 4<br>الخطوة 3: 36 ÷ 4 = 9<br>الناتج: 9`,fr:`Étape 1 : additionne : 5+8+10+13=36<br>Étape 2 : il y a 4 valeurs<br>Étape 3 : 36 ÷ 4 = 9<br>Résultat : 9`,en:`Step 1: add: 5+8+10+13=36<br>Step 2: there are 4 values<br>Step 3: 36 ÷ 4 = 9<br>Result: 9`}},
 {q:{ar:"الوسيط لـ: 3، 7، 9، 11، 15؟",fr:"Médiane de 3, 7, 9, 11, 15 ?",en:"Median of 3, 7, 9, 11, 15?"},opts:["9","7","11"],correct:0,expl:{ar:`الوسيط = القيمة في منتصف السلسلة بعد الترتيب<br>الخطوة 1: القيم مرتبة أصلاً: 3، 7، 9، 11، 15<br>الخطوة 2: 5 قيم ← الوسطى هي الثالثة (قيمتان قبلها وقيمتان بعدها)<br>الخطوة 3: الثالثة = 9<br>الناتج: 9`,fr:`La médiane = la valeur au milieu de la série triée<br>Étape 1 : les valeurs sont déjà triées : 3, 7, 9, 11, 15<br>Étape 2 : 5 valeurs → la centrale est la 3e (2 avant, 2 après)<br>Étape 3 : la 3e = 9<br>Résultat : 9`,en:`Median = the middle value of the sorted series<br>Step 1: values already sorted: 3, 7, 9, 11, 15<br>Step 2: 5 values → the middle one is the 3rd (2 before, 2 after)<br>Step 3: the 3rd = 9<br>Result: 9`}},
 {q:{ar:"أنتج مصنع في 5 أيام: 100، 120، 80، 100، 100 قطعة — المتوسط اليومي؟",fr:"Production sur 5 jours : 100, 120, 80, 100, 100 — moyenne ?",en:"5 days production: 100, 120, 80, 100, 100 — mean?"},opts:["100","120","500"],correct:0,expl:{ar:`الخطوة 1: اجمع إنتاج الأيام: 100+120+80+100+100=500<br>الخطوة 2: عدد الأيام = 5<br>الخطوة 3: 500 ÷ 5 = 100<br>الناتج: 100 قطعة/يوم — ملاحظة: 500 فخ من نسي القسمة على 5`,fr:`Étape 1 : additionne la production : 100+120+80+100+100=500<br>Étape 2 : nombre de jours = 5<br>Étape 3 : 500 ÷ 5 = 100<br>Résultat : 100 pièces/jour — attention : 500 c'est le piège de celui qui oublie de diviser`,en:`Step 1: add production: 100+120+80+100+100=500<br>Step 2: number of days = 5<br>Step 3: 500 ÷ 5 = 100<br>Result: 100 items/day — warning: 500 is the trap for forgetting to divide`}},
 {q:{ar:"من 200 قطعة، 8 معيبة — النسبة؟",fr:"Sur 200 pièces, 8 défectueuses — pourcentage ?",en:"Of 200 items, 8 defective — percentage?"},opts:["4 %","8 %","2 %"],correct:0,expl:{ar:`النسبة = (الجزء ÷ الكل) × 100<br>الخطوة 1: الجزء = 8 معيبة، الكل = 200<br>الخطوة 2: 8 ÷ 200 = 0,04<br>الخطوة 3: 0,04 × 100 = 4<br>الناتج: 4% — ملاحظة: 8% خطأ من نسي التحويل لنسبة`,fr:`Pourcentage = (partie ÷ total) × 100<br>Étape 1 : partie = 8 défectueuses, total = 200<br>Étape 2 : 8 ÷ 200 = 0,04<br>Étape 3 : 0,04 × 100 = 4<br>Résultat : 4 % — attention : 8 % c'est l'erreur de celui qui oublie la conversion`,en:`Percentage = (part ÷ total) × 100<br>Step 1: part = 8 defective, total = 200<br>Step 2: 8 ÷ 200 = 0.04<br>Step 3: 0.04 × 100 = 4<br>Result: 4% — warning: 8% is the error of skipping conversion`}},
 {q:{ar:"في مخطط دائري، 50% من الإنتاج يوم الاثنين من 400 قطعة؟",fr:"Diagramme circulaire : 50 % de 400 pièces ?",en:"Pie chart: 50% of 400 items?"},opts:["100","200","50"],correct:1,expl:{ar:`الخطوة 1: 50% يعني النصف — 50/100 = 0,5<br>الخطوة 2: 400 × 0,5 = 200 — أو مباشرة: نصف 400 = 200<br>الناتج: 200 قطعة`,fr:`Étape 1 : 50 % c'est la moitié — 50/100 = 0,5<br>Étape 2 : 400 × 0,5 = 200 — ou directement : la moitié de 400 = 200<br>Résultat : 200 pièces`,en:`Step 1: 50% means half — 50/100 = 0.5<br>Step 2: 400 × 0.5 = 200 — or directly: half of 400 = 200<br>Result: 200 items`}},
 {q:{ar:"احتمال سحب كرة حمراء من 3 حمر و7 زرق؟",fr:"Probabilité de tirer une boule rouge parmi 3 rouges et 7 bleues ?",en:"Probability of red among 3 red and 7 blue?"},opts:["3/10","3/7","7/10"],correct:0,expl:{ar:`الاحتمال = الحالات المواتية ÷ الحالات الممكنة<br>الخطوة 1: المواتية (حمراء) = 3<br>الخطوة 2: الممكنة (المجموع) = 3+7 = 10<br>الخطوة 3: 3/10<br>الناتج: 3/10 — فخ: 3/7 خطأ لأن 7 ليست المجموع بل الزرقاء فقط`,fr:`Probabilité = cas favorables ÷ cas possibles<br>Étape 1 : favorables (rouges) = 3<br>Étape 2 : possibles (total) = 3+7 = 10<br>Étape 3 : 3/10<br>Résultat : 3/10 — piège : 3/7 est faux car 7 ce sont seulement les bleues`,en:`Probability = favorable cases ÷ possible cases<br>Step 1: favorable (red) = 3<br>Step 2: possible (total) = 3+7 = 10<br>Step 3: 3/10<br>Result: 3/10 — trap: 3/7 is wrong because 7 is only the blue ones`}},
 {q:{ar:"احتمال ظهور عدد زوجي عند رمي نرد؟",fr:"Probabilité d’un nombre pair au dé ?",en:"Probability of even number on a die?"},opts:["1/2","1/3","1/6"],correct:0,expl:{ar:`الخطوة 1: النرد له 6 أوجه: 1،2،3،4،5،6<br>الخطوة 2: الأعداد الزوجية منها: 2، 4، 6 ← 3 حالات مواتية<br>الخطوة 3: الاحتمال = 3/6 = 1/2<br>الناتج: 1/2`,fr:`Étape 1 : le dé a 6 faces : 1, 2, 3, 4, 5, 6<br>Étape 2 : les nombres pairs : 2, 4, 6 → 3 cas favorables<br>Étape 3 : probabilité = 3/6 = 1/2<br>Résultat : 1/2`,en:`Step 1: a die has 6 faces: 1, 2, 3, 4, 5, 6<br>Step 2: even numbers: 2, 4, 6 → 3 favorable cases<br>Step 3: probability = 3/6 = 1/2<br>Result: 1/2`}},
 {q:{ar:"التكرار النسبي (fréquence) لـ 6 من 30؟",fr:"Fréquence de 6 sur 30 ?",en:"Frequency of 6 out of 30?"},opts:["0,2","0,5","0,6"],correct:0,expl:{ar:`التكرار النسبي = الجزء ÷ الكل<br>الخطوة 1: 6 ÷ 30 = 0,2<br>الخطوة 2: كنسبة: 0,2 × 100 = 20%<br>الناتج: 0,2`,fr:`Fréquence = partie ÷ total<br>Étape 1 : 6 ÷ 30 = 0,2<br>Étape 2 : en pourcentage : 0,2 × 100 = 20 %<br>Résultat : 0,2`,en:`Frequency = part ÷ total<br>Step 1: 6 ÷ 30 = 0.2<br>Step 2: as percentage: 0.2 × 100 = 20%<br>Result: 0.2`}},
 {q:{ar:"وسيط: 4، 8، 12، 16؟ (عدد زوجي)",fr:"Médiane de 4, 8, 12, 16 ? (pair)",en:"Median of 4, 8, 12, 16?"},opts:["8","10","12"],correct:1,expl:{ar:`عند عدد زوجي من القيم، لا توجد قيمة وسطى واحدة — الوسيط = متوسط القيمتين الوسطيين<br>الخطوة 1: القيم مرتبة: 4، 8، 12، 16 — الوسطيان هما 8 و12<br>الخطوة 2: 8+12=20<br>الخطوة 3: 20 ÷ 2 = 10<br>الناتج: 10 — ملاحظة: 10 ليست من القيم الأصلية وهذا طبيعي!`,fr:`Avec un nombre pair de valeurs, il n'y a pas une seule valeur centrale — la médiane = moyenne des deux centrales<br>Étape 1 : valeurs triées : 4, 8, 12, 16 — les deux centrales sont 8 et 12<br>Étape 2 : 8+12=20<br>Étape 3 : 20 ÷ 2 = 10<br>Résultat : 10 — note : 10 ne fait pas partie des valeurs, c'est normal !`,en:`With an even count of values, there's no single middle — median = mean of the two middle values<br>Step 1: sorted: 4, 8, 12, 16 — the two middle ones are 8 and 12<br>Step 2: 8+12=20<br>Step 3: 20 ÷ 2 = 10<br>Result: 10 — note: 10 is not among the original values, that's normal!`}}
];
function attachHintsM5(){
  const HM={0:{ar:`اجمع القيم كلها ثم اقسم على عددها`,fr:`Additionne toutes les valeurs puis divise par leur nombre`,en:`Add all values then divide by their count`},1:{ar:`أربع قيم — اقسم المجموع على 4`,fr:`Quatre valeurs — divise la somme par 4`,en:`Four values — divide the sum by 4`},2:{ar:`رتّب أولاً ثم خذ القيمة الوسطى`,fr:`Trie d'abord puis prends la valeur centrale`,en:`Sort first then take the middle value`},3:{ar:`اجمع إنتاج الأيام الخمسة ثم اقسم على 5`,fr:`Additionne la production des 5 jours puis divise par 5`,en:`Add the 5 days' production then divide by 5`},4:{ar:`النسبة = الجزء ÷ الكل × 100`,fr:`Pourcentage = partie ÷ total × 100`,en:`Percentage = part ÷ total × 100`},5:{ar:`50% يعني النصف — كم نصف 400؟`,fr:`50 % c'est la moitié — combien vaut la moitié de 400 ?`,en:`50% means half — what's half of 400?`},6:{ar:`الاحتمال = المواتية ÷ الممكنة — كم كرة حمراء وكم المجموع؟`,fr:`Probabilité = favorables ÷ possibles — combien de rouges et quel total ?`,en:`Probability = favorable ÷ possible — how many red and what total?`},7:{ar:`كم عدداً زوجياً بين 1 و6؟`,fr:`Combien de nombres pairs entre 1 et 6 ?`,en:`How many even numbers between 1 and 6?`},8:{ar:`الفراكنس = الجزء ÷ الكل`,fr:`Fréquence = partie ÷ total`,en:`Frequency = part ÷ total`},9:{ar:`عدد زوجي من القيم — الوسيط متوسط الوسطين`,fr:`Nombre pair de valeurs — la médiane est la moyenne des deux centrales`,en:`Even count — median is the mean of the two middle values`}};
  M5Q.forEach((q,i)=>{
    const ht=HM[i];
    q.hint=ht?{ar:ht.ar,fr:ht.fr,en:ht.en}:{ar:'فكّر خطوة خطوة',fr:'Réfléchis étape par étape',en:'Think step by step'};
  });
}
attachHintsM5();
window.viewM5Menu=function(){
  const ar=LANG==='ar';
  let html='';
  html+=`<div class="lesson" onclick="nav(viewM5Theory,[],'📖')">
   <div class="lt">📖 ${T3('نظرية الإحصاء','Théorie : statistiques','Theory: statistics')}</div>
   <div class="ls">${T3('أعداد صحيحة • عشرية • كسور • أولويات • تقريب','entiers • décimaux • fractions • priorités • arrondis','integers • decimals • fractions • priorities • rounding')}</div></div>`;
  html+=`<div class="lesson" onclick="startM5Quiz()">
   <div class="lt">🎯 ${T3('اختبار الإحصاء','Quiz statistiques','Statistics quiz')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  show(html);
  fabVis(false);
};
window.viewM5Theory=function(){
  const ar=LANG==='ar';
  let h='<div style="padding:6px;font-size:.9rem">';
  const H2=(e,t)=>'<div style="font-weight:800;color:var(--gold);margin:12px 0 4px;font-size:1rem">'+e+' '+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">'+c+'</div>';
  const step=(n,t)=>'<div>'+n+' '+t+'</div>';

  h+=H2('📊','Moyenne — '+(ar?'المتوسط الحسابي':'la moyenne'));
  h+=card('<span dir="ltr">moyenne = somme des valeurs ÷ nombre de valeurs</span><br><br>'+
   '<b>'+(ar?'مثال من المصنع':'Exemple d’usine')+':</b> '+(ar?'إنتاج 5 أيام: 100، 120، 80، 100، 100':'production 5 jours : 100, 120, 80, 100, 100')+'<br>'+
   step('1️⃣',(ar?'نجمع':'additionne')+': 100+120+80+100+100 = 500')+
   step('2️⃣',(ar?'نقسم على العدد':'divise par l’effectif')+': 500 ÷ 5 = <b>100</b>')+
   '⚠️ '+(ar?'خطأ شائع: القسمة على عدد خاطئ — عُدّ القيم أولاً':'erreur : compte bien le nombre de valeurs'));

  h+=H2('📈','Médiane — '+(ar?'الوسيط':'la médiane'));
  h+=card('<b>'+(ar?'ما هو؟':'Qu’est-ce ?')+'</b> '+(ar?'القيمة التي في المنتصف <b>بعد الترتيب</b>':'la valeur du milieu <b>après avoir rangé</b>')+'<br><br>'+
   step('1️⃣',(ar?'رتّب تصاعدياً':'range en ordre croissant')+': 3, 7, 9, 11, 15')+
   step('2️⃣',(ar?'الوسطى هي الثالثة ← <b>9</b>':'la médiane est la 3e → <b>9</b>'))+
   '<br><b>'+(ar?'حالة زوجية':'Cas pair')+':</b> 4, 8, 12, 16<br>'+
   step('1️⃣',(ar?'وسطان: 8 و12':'deux milieux : 8 et 12'))+
   step('2️⃣','(8 + 12) ÷ 2 = <b>10</b>')+
   '📌 '+(ar?'الترتيب إجباري دائماً قبل البحث!':'le rangement est obligatoire !'));

  h+=H2('🔢','Fréquence — '+(ar?'التكرار النسبي':'la fréquence'));
  h+=card('<span dir="ltr">fréquence = effectif ÷ effectif total</span><br><br>'+
   '<b>'+(ar?'مثال':'Exemple')+':</b> '+(ar?'8 قطع معيبة من 200':'8 pièces défectueuses sur 200')+'<br>'+
   step('1️⃣','8 ÷ 200 = 0,04')+
   step('2️⃣','× 100 = <b>4 %</b>')+
   '📌 '+(ar?'الفرق: effectif عدد (8) — fréquence نسبة (0,04 أو 4%)':'effectif = un nombre (8), fréquence = une proportion'));

  h+=H2('🎲','Probabilités — '+(ar?'الاحتمالات':'les probabilités'));
  h+=card('<span dir="ltr">probabilité = cas favorables ÷ cas possibles</span><br><br>'+
   '<b>'+(ar?'مثال 1':'Exemple 1')+':</b> '+(ar?'3 كرات حمر و7 زرق في كيس':'3 boules rouges, 7 bleues')+'<br>'+
   step('','3 ÷ 10 = <b>3/10</b>')+
   '<br><b>'+(ar?'مثال 2 — النرد':'Exemple 2 — le dé')+':</b> '+(ar?'عدد زوجي (2،4،6)':'un nombre pair (2, 4, 6)')+'<br>'+
   step('','3 ÷ 6 = <b>1/2</b>')+
   '📌 '+(ar?'الاحتمال دائماً بين 0 و1 — مستحيل=0، مؤكد=1':'une probabilité est entre 0 et 1'));

  h+=H2('📉','Diagrammes — '+(ar?'قراءة المخططات':'les diagrammes'));
  h+=card('<table class="mini" style="font-size:.82rem;margin:0 auto">'+
   '<tr><td>diagramme en bâtons</td><td>'+(ar?'مخطط أعمدة':'barres')+'</td></tr>'+
   '<tr><td>diagramme circulaire</td><td>'+(ar?'مخطط دائري':'circulaire')+'</td></tr>'+
   '<tr><td>courbe</td><td>'+(ar?'منحنى':'courbe')+'</td></tr></table><br>'+
   '<b>'+(ar?'في الدائري':'Dans le circulaire')+':</b> '+(ar?'النسبة × الكل — مثلاً 50% من 400':'pourcentage × total — ex : 50 % de 400')+' = <b>200</b>');
  h+='</div>';
  document.getElementById('root').innerHTML=h;
  fabVis(false);
};
window.M5Q=M5Q;
window.startM5Quiz=function(){
  const qs=M5Q.slice().sort(()=>Math.random()-0.5);
  window.__m5={qs,idx:0,score:0};
  nav(renderM5Q,[],'🎯');
};
window.renderM5Q=function(){
  const qz=window.__m5, q=qz.qs[qz.idx];
  const letters=['A','B','C','D'];
  let html='<div style="max-width:520px;margin:0 auto;padding:4px">';
  html+=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
    <span style="background:var(--gold);color:#1a1a2e;font-weight:800;border-radius:20px;padding:4px 14px;font-size:.95rem">${LANG==='ar'?'سؤال':'Q'} ${qz.idx+1} / ${qz.qs.length}</span>
    <span style="font-size:.95rem;color:var(--gold);font-weight:700">${LANG==='ar'?'🎓 امتحان':'🎓 Examen'}</span></div>`;
  html+=`<div style="background:#2e3552;border-radius:12px;height:10px;overflow:hidden;margin-bottom:14px"><div style="background:linear-gradient(90deg,#ffd54a,#ffb74a);height:100%;width:${qz.idx/qz.qs.length*100}%;transition:width .4s"></div></div>`;
  html+=`<div style="background:var(--card2);border-right:4px solid var(--gold);border-radius:14px;padding:18px 16px;font-size:1.2rem;font-weight:700;line-height:1.9;margin-bottom:16px;position:relative">${q.q[LANG]||q.q.ar}<button onclick="event.stopPropagation();speak((window.__m5.qs[window.__m5.idx].q.fr||'').replace(/<[^>]*>/g,''),'fr')" style="float:left;background:var(--gold);border:none;border-radius:10px;font-size:1.1rem;padding:4px 8px;cursor:pointer;margin-left:8px;margin-bottom:4px" title="Écouter">🔊</button></div>`;
  html+='<div id="m5Opts">'+q.opts.map((o,i)=>`<button onclick="m5Pick(${i})" style="display:flex;align-items:center;width:100%;text-align:start;background:var(--card2);border:2px solid #3a4160;border-radius:14px;padding:15px 14px;margin-bottom:10px;font-size:1.15rem;font-weight:600;color:inherit;cursor:pointer;transition:border-color .15s"><span style="background:var(--gold);color:#1a1a2e;font-weight:800;border-radius:8px;min-width:34px;height:34px;display:flex;align-items:center;justify-content:center;margin-inline-end:12px;font-size:1.05rem">${letters[i]}</span><span>${o}</span></button>`).join('')+'</div>';
  html+=`<button class="btn" style="background:#e08c2e;font-size:1.05rem;padding:11px" onclick="m5HintShow()">💡 ${LANG==='ar'?'تلميح':'Indice'}</button>`;
  html+='<div id="m5Feed"></div></div>';
  document.getElementById('root').innerHTML=html;
  fabVis(false);
};
window.m5HintShow=function(){
  const q=window.__m5.qs[window.__m5.idx];
  const d=document.getElementById('m5Feed');
  if(d)d.innerHTML=`<div style="background:#4a3b1c;border:2px solid #e08c2e;border-radius:14px;padding:14px;margin:10px 0;font-size:1.05rem;line-height:1.9">💡 <b>${LANG==='ar'?'تلميح':'Indice'} :</b> ${q.hint[LANG]||q.hint.ar}</div>`;
};
window.m5Pick=function(i){
  const qz=window.__m5, q=qz.qs[qz.idx];
  const wrap=document.getElementById('m5Opts');
  const btns=wrap.querySelectorAll('button');
  btns.forEach(b=>{b.disabled=true;});
  const ok=i===q.correct;
  if(ok)qz.score++;
  btns[q.correct].style.borderColor='#4caf50';
  btns[q.correct].style.background='#1e4620';
  if(!ok){btns[i].style.borderColor='#f44336';btns[i].style.background='#5a2323';}
  document.getElementById('m5Feed').innerHTML=
   `<div style="text-align:center;font-size:3.4rem;margin:8px 0;animation:popm5 .5s ease">${ok?'👏':'😢'}</div>`+
   `<div style="text-align:center;font-weight:800;font-size:1.15rem;margin-bottom:6px;color:${ok?'#7ddf8a':'#ff9a9a'}">${ok?(LANG==='ar'?'أحسنت! إجابة صحيحة':'Bravo !'):(LANG==='ar'?'إجابة خاطئة — الصحيح موسوم بالأخضر':'Mauvaise réponse')}</div>`+
   `<div style="background:${ok?'#16351a':'#42201f'};border:2px solid ${ok?'#4caf50':'#f44336'};border-radius:14px;padding:14px;margin:8px 0;font-size:1.02rem;line-height:2" dir="${LANG==='ar'?'rtl':'ltr'}"><b>${LANG==='ar'?'📖 الشرح':'📖 Explication'} :</b><br>${LANG==='ar'&&typeof sdBdi==='function'?sdBdi(q.expl[LANG]||q.expl.ar):(q.expl[LANG]||q.expl.ar)}</div>`+
   `<button class="btn" style="font-size:1.15rem;padding:14px;font-weight:800" onclick="m5Next()">${qz.idx+1<qz.qs.length?(LANG==='ar'?'السؤال التالي ←':'Question suivante →'):(LANG==='ar'?'🏁 النتيجة النهائية':'🏁 Résultat final')}</button>
    <style>@keyframes popm5{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.25)}100%{transform:scale(1);opacity:1}}</style>`;
  if(typeof tone==='function')tone(ok?880:220,0,0.15,ok?'sine':'sawtooth',0.1);
};
window.m5Next=function(){
  const qz=window.__m5;
  qz.idx++;
  if(qz.idx>=qz.qs.length){
    const pct=Math.round(qz.score/qz.qs.length*100);
    document.getElementById('root').innerHTML=`<div style="text-align:center;padding:30px 10px">
     <div style="font-size:3rem">${pct>=80?'🏆':pct>=50?'💪':'📚'}</div>
     <div style="font-size:1.4rem;font-weight:800;margin:8px 0">${qz.score}/${qz.qs.length} — ${pct}%</div>
     <button class="btn" onclick="startM5Quiz()">🔄 ${T3('إعادة','Recommencer','Retry')}</button>
     <button class="btn" style="background:#555;margin-top:6px" onclick="viewM5Menu()">← Menu</button></div>`;
    return;
  }
  renderM5Q();
};
})();
