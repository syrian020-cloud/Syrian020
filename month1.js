// ===== MOIS 1 — calcul de base (CAP CIP) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
const M1Q=[
 {q:{ar:'رتّب تصاعدياً: 305، 53، 350، 35',fr:'Range dans l’ordre croissant : 305, 53, 350, 35',en:'Order ascending: 305, 53, 350, 35'},
  opts:['35 < 53 < 305 < 350','53 < 35 < 305 < 350','35 < 53 < 350 < 305'],correct:0,
  expl:{ar:`الخطوة 1: قارن عدد الأرقام — 35 و53 لهما رقمان، و305 و350 لها ثلاثة أرقام<br>الخطوة 2: ذو الرقمين أصغر دائماً<br>الخطوة 3: 35 أصغر من 53 (قارن العشرات 3<5)، و305 أصغر من 350 (قارن العشرات 0<5)<br>إذن: 35 < 53 < 305 < 350`,fr:`Étape 1 : compare le nombre de chiffres — 35 et 53 ont 2 chiffres, 305 et 350 en ont 3<br>Étape 2 : un nombre à 2 chiffres est toujours plus petit qu'un nombre à 3 chiffres<br>Étape 3 : 35 < 53 (dizaines 3 < 5) et 305 < 350 (dizaines 0 < 5)<br>Donc : 35 < 53 < 305 < 350`,en:`Step 1: compare digit counts — 35 and 53 have 2 digits, 305 and 350 have 3<br>Step 2: fewer digits = smaller number<br>Step 3: 35 < 53 (tens 3 < 5), 305 < 350 (tens 0 < 5)<br>So: 35 < 53 < 305 < 350`}},
 {q:{ar:'457 + 268 = ?',fr:'457 + 268 = ?',en:'457 + 268 = ?'},opts:['715','725','625'],correct:1,expl:{ar:`الخطوة 1: الآحاد 7+8=15 ← نكتب 5 ونحمل 1<br>الخطوة 2: العشرات 5+6+1(الحمل)=12 ← نكتب 2 ونحمل 1<br>الخطوة 3: المئات 4+2+1=7<br>الناتج: 725`,fr:`Étape 1 : unités 7+8=15 → on écrit 5, on retient 1<br>Étape 2 : dizaines 5+6+1(retenue)=12 → on écrit 2, on retient 1<br>Étape 3 : centaines 4+2+1=7<br>Résultat : 725`,en:`Step 1: units 7+8=15 → write 5, carry 1<br>Step 2: tens 5+6+1=12 → write 2, carry 1<br>Step 3: hundreds 4+2+1=7<br>Result: 725`}},
 {q:{ar:'1000 − 357 = ?',fr:'1 000 − 357 = ?',en:'1,000 − 357 = ?'},opts:['643','653','743'],correct:0,expl:{ar:`الخطوة 1: فكّر عكسياً — 357 + ؟ = 1000<br>الخطوة 2: 357+3=360، ثم 360+40=400، ثم 400+600=1000<br>الخطوة 3: اجمع الزيادات: 3+40+600=643<br>الناتج: 643`,fr:`Étape 1 : pense à l'envers — 357 + ? = 1000<br>Étape 2 : 357+3=360, puis 360+40=400, puis 400+600=1000<br>Étape 3 : additionne les ajouts : 3+40+600=643<br>Résultat : 643`,en:`Step 1: think backwards — 357 + ? = 1000<br>Step 2: 357+3=360, then 360+40=400, then 400+600=1000<br>Step 3: add the additions: 3+40+600=643<br>Result: 643`}},
 {q:{ar:'0,5 + 0,25 = ?',fr:'0,5 + 0,25 = ?',en:'0.5 + 0.25 = ?'},opts:['0,30','0,75','0,55'],correct:1,expl:{ar:`الخطوة 1: وحّد الفواصل — اكتب 0,5 على شكل 0,50<br>الخطوة 2: اجمع عمودياً: 0,50+0,25<br>الخطوة 3: الأجزاء 50+25=75 ← 0,75<br>تحذير: 0,5+0,25 ليست 0,30!`,fr:`Étape 1 : aligne les virgules — écris 0,5 sous la forme 0,50<br>Étape 2 : additionne en colonnes : 0,50 + 0,25<br>Étape 3 : centièmes 50+25=75 → 0,75<br>Attention : 0,5+0,25 ne fait PAS 0,30 !`,en:`Step 1: align decimals — write 0.5 as 0.50<br>Step 2: add in columns: 0.50 + 0.25<br>Step 3: hundredths 50+25=75 → 0.75<br>Warning: 0.5+0.25 is NOT 0.30!`}},
 {q:{ar:'2,4 × 10 = ?',fr:'2,4 × 10 = ?',en:'2.4 × 10 = ?'},opts:['24','2,40','240'],correct:0,expl:{ar:`الخطوة 1: قاعدة ×10 — تحرك الفاصلة خانة واحدة نحو اليمين<br>الخطوة 2: 2,4 تصبح 24<br>الناتج: 24 (وليس 240 — هذا ×100!)`,fr:`Étape 1 : règle ×10 — décale la virgule d'un rang vers la droite<br>Étape 2 : 2,4 devient 24<br>Résultat : 24 (pas 240 — ça c'est ×100 !)`,en:`Step 1: ×10 rule — move the decimal point one place right<br>Step 2: 2.4 becomes 24<br>Result: 24 (not 240 — that's ×100!)`}},
 {q:{ar:'بسّط الكسر 4/8',fr:'Simplifie la fraction 4/8',en:'Simplify 4/8'},opts:['1/2','2/4','1/4'],correct:0,expl:{ar:`الخطوة 1: التبسيط يعني قسمة البسط والمقام على العدد نفسه<br>الخطوة 2: 4 و8 كلاهما يقبل القسمة على 4<br>الخطوة 3: 4÷4=1 و8÷4=2<br>الناتج: 1/2`,fr:`Étape 1 : simplifier = diviser le numérateur ET le dénominateur par le même nombre<br>Étape 2 : 4 et 8 sont tous deux divisibles par 4<br>Étape 3 : 4÷4=1 et 8÷4=2<br>Résultat : 1/2`,en:`Step 1: simplifying = dividing top AND bottom by the same number<br>Step 2: 4 and 8 are both divisible by 4<br>Step 3: 4÷4=1 and 8÷4=2<br>Result: 1/2`}},
 {q:{ar:'الكسر 3/4 يساوي عشرياً:',fr:'La fraction 3/4 en décimal :',en:'3/4 as a decimal:'},opts:['0,34','0,75','0,43'],correct:1,expl:{ar:`الخطوة 1: الكسر يعني قسمة — البسط ÷ المقام<br>الخطوة 2: 3 ÷ 4<br>الخطوة 3: 4 لا تدخل في 3 ← نبدأ بـ 0, ثم 30÷4=7 (باقي 2)، ثم 20÷4=5<br>الناتج: 0,75`,fr:`Étape 1 : une fraction = une division — numérateur ÷ dénominateur<br>Étape 2 : 3 ÷ 4<br>Étape 3 : 30÷4=7 (reste 2), puis 20÷4=5<br>Résultat : 0,75`,en:`Step 1: a fraction = a division — top ÷ bottom<br>Step 2: 3 ÷ 4<br>Step 3: 30÷4=7 (remainder 2), then 20÷4=5<br>Result: 0.75`}},
 {q:{ar:'احسب: 3 + 4 × 2 = ?',fr:'Calcule : 3 + 4 × 2 = ?',en:'Calculate: 3 + 4 × 2 = ?'},opts:['14','11','10'],correct:1,expl:{ar:`الخطوة 1: قاعدة الأولويات — الضرب والقسمة قبل الجمع والطرح<br>الخطوة 2: احسب الضرب أولاً: 4×2=8<br>الخطوة 3: ثم الجمع: 3+8=11<br>الناتج: 11 — فخ الامتحان: من يبدأ بالجمع يجد 14 وهذا خطأ!`,fr:`Étape 1 : règle des priorités — la multiplication et la division AVANT l'addition et la soustraction<br>Étape 2 : calcule d'abord la multiplication : 4×2=8<br>Étape 3 : puis l'addition : 3+8=11<br>Résultat : 11 — piège d'examen : celui qui commence par l'addition trouve 14, c'est faux !`,en:`Step 1: priority rule — multiplication and division BEFORE addition and subtraction<br>Step 2: multiply first: 4×2=8<br>Step 3: then add: 3+8=11<br>Result: 11 — exam trap: starting with addition gives 14, which is wrong!`}},
 {q:{ar:'احسب: (5 + 3) × 2 = ?',fr:'Calcule : (5 + 3) × 2 = ?',en:'Calculate: (5 + 3) × 2 = ?'},opts:['16','11','13'],correct:0,expl:{ar:`الخطوة 1: قاعدة الأقواس — ما بداخلها يُحسب أولاً دائماً<br>الخطوة 2: 5+3=8<br>الخطوة 3: ثم الضرب: 8×2=16<br>الناتج: 16`,fr:`Étape 1 : règle des parenthèses — on calcule TOUJOURS leur contenu en premier<br>Étape 2 : 5+3=8<br>Étape 3 : puis la multiplication : 8×2=16<br>Résultat : 16`,en:`Step 1: parentheses rule — ALWAYS compute inside them first<br>Step 2: 5+3=8<br>Step 3: then multiply: 8×2=16<br>Result: 16`}},
 {q:{ar:'قرّب 3,87 إلى العُشر (dixième):',fr:'Arrondis 3,87 au dixième :',en:'Round 3.87 to the tenth:'},opts:['3,8','3,9','4'],correct:1,expl:{ar:`الخطوة 1: التقريب إلى العُشر يعني رقماً واحداً بعد الفاصلة<br>الخطوة 2: انظر الرقم التالي (أجزاء المئة) = 7<br>الخطوة 3: قاعدة الـ5 — إن كان 5 أو أكثر نزيد 1 على خانة الأعشار<br>الخطوة 4: 7 ≥ 5 إذن 3,8 تصبح 3,9<br>الناتج: 3,9`,fr:`Étape 1 : arrondir au dixième = garder 1 chiffre après la virgule<br>Étape 2 : regarde le chiffre suivant (centièmes) = 7<br>Étape 3 : règle du 5 — si c'est 5 ou plus, on augmente le dixième de 1<br>Étape 4 : 7 ≥ 5 donc 3,8 devient 3,9<br>Résultat : 3,9`,en:`Step 1: rounding to the tenth = keep 1 digit after the decimal<br>Step 2: look at the next digit (hundredths) = 7<br>Step 3: rule of 5 — if 5 or more, raise the tenth by 1<br>Step 4: 7 ≥ 5 so 3.8 becomes 3.9<br>Result: 3.9`}}
];
function attachHintsM1(){
  const HM={0:{ar:`رتّب حسب عدد الأرقام أولاً: ثنائية قبل ثلاثية`,fr:`Trie d'abord par nombre de chiffres : 2 chiffres avant 3 chiffres`,en:`Sort by digit count first: 2-digit before 3-digit`},1:{ar:`ابدأ بخانة الآحاد ثم العشرات مع الحمل`,fr:`Commence par les unités, puis les dizaines avec la retenue`,en:`Start with units, then tens with carrying`},2:{ar:`كم ينقص 357 ليصل إلى 1000؟ جرّب 357+؟=1000`,fr:`Combien manque-t-il à 357 pour arriver à 1000 ? Essaie 357+?=1000`,en:`How much is 357 short of 1,000? Try 357+?=1000`},3:{ar:`حوّل 0,5 إلى 0,50 ثم اجمع`,fr:`Transforme 0,5 en 0,50 puis additionne`,en:`Convert 0.5 to 0.50 then add`},4:{ar:`×10 تحرك الفاصلة خانة واحدة يميناً`,fr:`×10 décale la virgule d'un rang à droite`,en:`×10 moves the decimal one place right`},5:{ar:`ابحث عن عدد يقسم 4 و8 معاً`,fr:`Cherche un nombre qui divise 4 et 8 en même temps`,en:`Find a number dividing both 4 and 8`},6:{ar:`الكسر يعني قسمة: البسط ÷ المقام`,fr:`La fraction est une division : numérateur ÷ dénominateur`,en:`A fraction means division: top ÷ bottom`},7:{ar:`أي عملية تأتي أولاً: الضرب أم الجمع؟`,fr:`Quelle opération passe d'abord : multiplication ou addition ?`,en:`Which operation comes first: multiplication or addition?`},8:{ar:`ما بداخل الأقواس أولاً دائماً`,fr:`Le contenu des parenthèses toujours en premier`,en:`Inside parentheses first, always`},9:{ar:`انظر الرقم بعد خانة الأعشار: 7 — هل هو 5 أو أكثر؟`,fr:`Regarde le chiffre après les dixièmes : 7 — est-il 5 ou plus ?`,en:`Look at the digit after the tenths: 7 — is it 5 or more?`}};
  M1Q.forEach((q,i)=>{
    const ht=HM[i];
    q.hint=ht?{ar:ht.ar,fr:ht.fr,en:ht.en}:{ar:'فكّر خطوة خطوة',fr:'Réfléchis étape par étape',en:'Think step by step'};
  });
}
attachHintsM1();
window.viewM1Menu=function(){
  const ar=LANG==='ar';
  let html='';
  html+=`<div class="lesson" onclick="nav(viewM1Theory,[],'📖')">
   <div class="lt">📖 ${T3('نظرية أساسيات الحساب','Théorie : calcul de base','Theory: basic calculation')}</div>
   <div class="ls">${T3('أعداد صحيحة • عشرية • كسور • أولويات • تقريب','entiers • décimaux • fractions • priorités • arrondis','integers • decimals • fractions • priorities • rounding')}</div></div>`;
  html+=`<div class="lesson" onclick="startM1Quiz()">
   <div class="lt">🎯 ${T3('اختبار أساسيات الحساب','Quiz calcul de base','Basic calculation quiz')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  show(html);
  fabVis(false);
};
window.viewM1Theory=function(){
  const ar=LANG==='ar';
  let h='<div style="padding:6px;font-size:.9rem">';
  const H2=(e,t)=>'<div style="font-weight:800;color:var(--gold);margin:12px 0 4px;font-size:1rem">'+e+' '+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">'+c+'</div>';
  const step=(n,t)=>'<div>'+n+' '+t+'</div>';

  h+=H2('1️⃣','Les nombres entiers — '+(ar?'الأعداد الصحيحة':'entiers'));
  h+=card('<b>'+(ar?'ما هي؟':'Qu’est-ce ?')+'</b> '+(ar?'أعداد بلا فاصلة: 0، 1، 2، 350... نقرؤها ونرتبها ونجري عليها العمليات الأربع':'des nombres sans virgule : 0, 1, 2, 350...')+'<br><br>'+
   '<b>'+(ar?'كيف نرتّب؟':'Comment ranger ?')+'</b> '+(ar?'القاعدة: العدد الأكثر أرقاماً هو الأكبر. وإن تساويا بالأرقام قارن من اليسار رقماً رقماً':'plus il y a de chiffres, plus le nombre est grand — à chiffres égaux, compare de gauche à droite')+'<br>'+
   step('','35 < 53 < 305 < 350 — '+(ar?'ثنائية قبل ثلاثية، و305 قبل 350 لأن 0<5 في خانة العشرات':'2 chiffres avant 3, et 305 < 350 car 0 < 5 aux dizaines'))+
   '<br><b>'+(ar?'الجمع مع الحمل':'Addition avec retenue')+':</b> 457 + 268<br>'+
   step('1️⃣','7+8 = 15 ← '+(ar?'نكتب 5 ونحمل 1':'on écrit 5, retenue 1'))+
   step('2️⃣','5+6+1 = 12 ← '+(ar?'نكتب 2 ونحمل 1':'on écrit 2, retenue 1'))+
   step('3️⃣','4+2+1 = 7 ← <b>725</b>')+
   '<br><b>'+(ar?'الطرح':'Soustraction')+':</b> 1 000 − 357 = <b>643</b>');

  h+=H2('2️⃣','Les nombres décimaux — '+(ar?'الأعداد العشرية':'décimaux'));
  h+=card('<b>'+(ar?'ما هي؟':'Qu’est-ce ?')+'</b> '+(ar?'أعداد فيها فاصلة: 0,5 يعني نصف — الرقم الأول بعد الفاصلة هو الأعشار (من 10)، والثاني الأجزاء من مئة':'des nombres avec virgule : 0,5 = la moitié — le 1er chiffre = dixièmes, le 2e = centièmes')+'<br><br>'+
   '<b>'+(ar?'قاعدة ×10 و ÷10':'Règle × 10 et ÷ 10')+':</b><br>'+
   step('','× 10 ← '+(ar?'الفاصلة تتحرك خانة يميناً':'la virgule bouge à droite')+': 2,4 × 10 = <b>24</b>')+
   step('','÷ 10 ← '+(ar?'خانة يساراً':'à gauche')+': 45 ÷ 10 = <b>4,5</b>')+
   '<br><b>'+(ar?'الجمع العشري — انتبه!':'Addition décimale — attention !')+'</b> '+(ar?'ساوِ عدد الأرقام بعد الفاصلة بإضافة أصفار':'égalise les chiffres après la virgule avec des zéros')+':<br>'+
   step('','0,50 + 0,25 = <b>0,75</b> ⚠️ '+(ar?'وليس 0,100!':'pas 0,100 !')));

  h+=H2('3️⃣','Les fractions — '+(ar?'الكسور':'fractions'));
  h+=card('<b>'+(ar?'ما هو الكسر؟':'Qu’est-ce ?')+'</b> '+(ar?'جزء من كلّ: 3/4 يعني قسمنا شيئاً 4 أجزاء وأخذنا 3. البسط فوق (كم أخذنا) والمقام تحت (كم جزءاً)':'une partie d’un tout : 3/4 = 3 parts sur 4 — numérateur en haut, dénominateur en bas')+'<br><br>'+
   '<b>'+(ar?'التبسيط':'Simplifier')+':</b> '+(ar?'نقسم البسط والمقام على العدد نفسه حتى لا يعود ممكناً':'divise le numérateur et le dénominateur par le même nombre')+'<br>'+
   step('','4/8 ← ÷4 ← <b>1/2</b>')+
   '<br><b>'+(ar?'التحويل لعشري':'En décimal')+':</b> '+(ar?'اقسم البسط على المقام':'divise le numérateur par le dénominateur')+'<br>'+
   step('','3/4 = 3 ÷ 4 = <b>0,75</b> • 1/2 = <b>0,5</b> • 1/4 = <b>0,25</b>')+
   '📌 '+(ar?'احفظ الثلاثة — تتكرر دائماً':'retiens ces trois'));

  h+=H2('4️⃣','Les priorités opératoires — '+(ar?'أولوية العمليات':'priorités'));
  h+=card('<b>'+(ar?'لماذا؟':'Pourquoi ?')+'</b> '+(ar?'بدون قاعدة، كل واحد يحسب بطريقة ويختلف الجواب! اتفق العالم على ترتيب ثابت':'sans règle, chacun calculerait différemment')+'<br><br>'+
   '📌 <b>'+(ar?'الترتيب':'L’ordre')+':</b><br>'+
   step('1️⃣',(ar?'الأقواس ( )':'les parenthèses ( )'))+
   step('2️⃣',(ar?'الضرب والقسمة × ÷':'× et ÷'))+
   step('3️⃣',(ar?'الجمع والطرح + −':'+ et −'))+
   '<br><b>'+(ar?'المثال الشهير':'L’exemple célèbre')+':</b> 3 + 4 × 2<br>'+
   step('1️⃣','4 × 2 = 8 ← '+(ar?'الضرب أولاً رغم أنه على اليمين!':'la multiplication d’abord !'))+
   step('2️⃣','3 + 8 = <b>11</b> ⚠️ '+(ar?'من يحسب 3+4 أولاً يجد 14 — خطأ!':'qui calcule 3+4 d’abord trouve 14 — FAUX !'))+
   '<br><b>'+(ar?'مع الأقواس':'Avec parenthèses')+':</b> (5 + 3) × 2 = 8 × 2 = <b>16</b>');

  h+=H2('5️⃣','Les arrondis — '+(ar?'التقريب':'arrondis'));
  h+=card('<b>'+(ar?'كيف؟':'Comment ?')+'</b> '+(ar?'انظر الرقم الذي بعد الخانة المطلوبة مباشرة':'regarde le chiffre juste après la position demandée')+':<br>'+
   step('','<b>5 أو أكثر</b> ← '+(ar?'نرفع الخانة درجة':'on monte'))+
   step('','<b>أقل من 5</b> ← '+(ar?'نبقي كما هو':'on garde'))+
   '<br><b>'+(ar?'مثال 1':'Exemple 1')+':</b> 3,8<b>7</b> '+(ar?'للعُشر':'au dixième')+' ← 7≥5 ← <b>3,9</b><br>'+
   '<b>'+(ar?'مثال 2':'Exemple 2')+':</b> 12,<b>4</b> '+(ar?'للوحدة':'à l’unité')+' ← 4<5 ← <b>12</b><br>'+
   '<b>'+(ar?'مثال 3':'Exemple 3')+':</b> 7,2<b>5</b>1 '+(ar?'للسنتيم':'au centime')+' ← 5 ← '+(ar?'نرفع':'on monte')+' <b>7,26</b>'+
   '<br>📌 '+(ar?'في الامتحان الأسعار تُقرّب للسنتيم = رقمان بعد الفاصلة':'à l’examen les prix s’arrondissent au centime'));
  h+='</div>';
  document.getElementById('root').innerHTML=h;
  fabVis(false);
};
window.M1Q=M1Q;
window.startM1Quiz=function(){
  const qs=M1Q.slice().sort(()=>Math.random()-0.5);
  window.__m1={qs,idx:0,score:0};
  nav(renderM1Q,[],'🎯');
};
window.renderM1Q=function(){
  const qz=window.__m1, q=qz.qs[qz.idx];
  const letters=['A','B','C','D'];
  let html='<div style="max-width:520px;margin:0 auto;padding:4px">';
  html+=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
    <span style="background:var(--gold);color:#1a1a2e;font-weight:800;border-radius:20px;padding:4px 14px;font-size:.95rem">${LANG==='ar'?'سؤال':'Q'} ${qz.idx+1} / ${qz.qs.length}</span>
    <span style="font-size:.95rem;color:var(--gold);font-weight:700">${LANG==='ar'?'🎓 امتحان':'🎓 Examen'}</span></div>`;
  html+=`<div style="background:#2e3552;border-radius:12px;height:10px;overflow:hidden;margin-bottom:14px"><div style="background:linear-gradient(90deg,#ffd54a,#ffb74a);height:100%;width:${qz.idx/qz.qs.length*100}%;transition:width .4s"></div></div>`;
  html+=`<div style="background:var(--card2);border-right:4px solid var(--gold);border-radius:14px;padding:18px 16px;font-size:1.2rem;font-weight:700;line-height:1.9;margin-bottom:16px;position:relative">${q.q[LANG]||q.q.ar}<button onclick="event.stopPropagation();speak((window.__m1.qs[window.__m1.idx].q.fr||'').replace(/<[^>]*>/g,''),'fr')" style="float:left;background:var(--gold);border:none;border-radius:10px;font-size:1.1rem;padding:4px 8px;cursor:pointer;margin-left:8px;margin-bottom:4px" title="Écouter">🔊</button></div>`;
  html+='<div id="m1Opts">'+q.opts.map((o,i)=>`<button onclick="m1Pick(${i})" style="display:flex;align-items:center;width:100%;text-align:start;background:var(--card2);border:2px solid #3a4160;border-radius:14px;padding:15px 14px;margin-bottom:10px;font-size:1.15rem;font-weight:600;color:inherit;cursor:pointer;transition:border-color .15s"><span style="background:var(--gold);color:#1a1a2e;font-weight:800;border-radius:8px;min-width:34px;height:34px;display:flex;align-items:center;justify-content:center;margin-inline-end:12px;font-size:1.05rem">${letters[i]}</span><span>${o}</span></button>`).join('')+'</div>';
  html+=`<button class="btn" style="background:#e08c2e;font-size:1.05rem;padding:11px" onclick="m1HintShow()">💡 ${LANG==='ar'?'تلميح':'Indice'}</button>`;
  html+='<div id="m1Feed"></div></div>';
  document.getElementById('root').innerHTML=html;
  fabVis(false);
};
window.m1HintShow=function(){
  const q=window.__m1.qs[window.__m1.idx];
  const d=document.getElementById('m1Feed');
  if(d)d.innerHTML=`<div style="background:#4a3b1c;border:2px solid #e08c2e;border-radius:14px;padding:14px;margin:10px 0;font-size:1.05rem;line-height:1.9">💡 <b>${LANG==='ar'?'تلميح':'Indice'} :</b> ${q.hint[LANG]||q.hint.ar}</div>`;
};
window.m1Pick=function(i){
  const qz=window.__m1, q=qz.qs[qz.idx];
  const wrap=document.getElementById('m1Opts');
  const btns=wrap.querySelectorAll('button');
  btns.forEach(b=>{b.disabled=true;});
  const ok=i===q.correct;
  if(ok)qz.score++;
  btns[q.correct].style.borderColor='#4caf50';
  btns[q.correct].style.background='#1e4620';
  if(!ok){btns[i].style.borderColor='#f44336';btns[i].style.background='#5a2323';}
  document.getElementById('m1Feed').innerHTML=
   `<div style="text-align:center;font-size:3.4rem;margin:8px 0;animation:popm1 .5s ease">${ok?'👏':'😢'}</div>`+
   `<div style="text-align:center;font-weight:800;font-size:1.15rem;margin-bottom:6px;color:${ok?'#7ddf8a':'#ff9a9a'}">${ok?(LANG==='ar'?'أحسنت! إجابة صحيحة':'Bravo !'):(LANG==='ar'?'إجابة خاطئة — الصحيح موسوم بالأخضر':'Mauvaise réponse')}</div>`+
   `<div style="background:${ok?'#16351a':'#42201f'};border:2px solid ${ok?'#4caf50':'#f44336'};border-radius:14px;padding:14px;margin:8px 0;font-size:1.02rem;line-height:2" dir="${LANG==='ar'?'rtl':'ltr'}"><b>${LANG==='ar'?'📖 الشرح':'📖 Explication'} :</b><br>${LANG==='ar'&&typeof sdBdi==='function'?sdBdi(q.expl[LANG]||q.expl.ar):(q.expl[LANG]||q.expl.ar)}</div>`+
   `<button class="btn" style="font-size:1.15rem;padding:14px;font-weight:800" onclick="m1Next()">${qz.idx+1<qz.qs.length?(LANG==='ar'?'السؤال التالي ←':'Question suivante →'):(LANG==='ar'?'🏁 النتيجة النهائية':'🏁 Résultat final')}</button>
    <style>@keyframes popm1{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.25)}100%{transform:scale(1);opacity:1}}</style>`;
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
