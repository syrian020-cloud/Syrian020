// ===== THEORY: PROPORTIONALITY =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
const M2Q=[
 {q:{ar:"ثمن 1 kg تفاح 2 € — ثمن 5 kg؟",fr:"1 kg de pommes coûte 2 € — prix de 5 kg ?",en:"1 kg of apples costs 2 € — price of 5 kg?"},opts:["10 €","7 €","5 €"],correct:0,
  expl:{ar:`الخطوة 1: هذا جدول تناسبية — الثمن = الوزن × المعامل<br>الخطوة 2: المعامل = 2 € لكل كيلو<br>الخطوة 3: 5 × 2 = 10<br>الناتج: 10 €`,fr:`Étape 1 : c'est un tableau de proportionnalité — prix = poids × coefficient<br>Étape 2 : le coefficient = 2 € par kilo<br>Étape 3 : 5 × 2 = 10<br>Résultat : 10 €`,en:`Step 1: proportionality table — price = weight × coefficient<br>Step 2: coefficient = 2 € per kilo<br>Step 3: 5 × 2 = 10<br>Result: 10 €`}},
 {q:{ar:"معامل التناسبية: 3 kg ← 6 € — المعامل؟",fr:"3 kg → 6 € — coefficient de proportionnalité ?",en:"3 kg → 6 € — coefficient?"},opts:["2","3","18"],correct:0,
  expl:{ar:`المعامل = القيمة الثانية ÷ الأولى<br>الخطوة 1: 6 ÷ 3 = 2<br>الناتج: المعامل 2 €/kg — تحقق: 3 × 2 = 6 ✔`,fr:`Coefficient = 2e valeur ÷ 1re valeur<br>Étape 1 : 6 ÷ 3 = 2<br>Résultat : coefficient 2 €/kg — vérification : 3 × 2 = 6 ✔`,en:`Coefficient = 2nd value ÷ 1st value<br>Step 1: 6 ÷ 3 = 2<br>Result: coefficient 2 €/kg — check: 3 × 2 = 6 ✔`}},
 {q:{ar:"بالضرب التبادلي: 4 kg ← 10 € فإن 6 kg ← ؟",fr:"Produit en croix : 4 kg → 10 €, alors 6 kg → ?",en:"Cross product: 4 kg → 10 €, so 6 kg → ?"},opts:["15 €","12 €","24 €"],correct:0,
  expl:{ar:`قانون الضرب التبادلي: (6 × 10) ÷ 4<br>الخطوة 1: 6 × 10 = 60<br>الخطوة 2: 60 ÷ 4 = 15<br>الناتج: 15 €`,fr:`Produit en croix : (6 × 10) ÷ 4<br>Étape 1 : 6 × 10 = 60<br>Étape 2 : 60 ÷ 4 = 15<br>Résultat : 15 €`,en:`Cross product: (6 × 10) ÷ 4<br>Step 1: 6 × 10 = 60<br>Step 2: 60 ÷ 4 = 15<br>Result: 15 €`}},
 {q:{ar:"الرابع المجهول: 2/5 = x/20 — x؟",fr:"Quatrième proportionnelle : 2/5 = x/20 — x ?",en:"Fourth proportional: 2/5 = x/20 — x?"},opts:["8","10","4"],correct:0,
  expl:{ar:`الخطوة 1: بالضرب التبادلي: x = (2 × 20) ÷ 5<br>الخطوة 2: 2 × 20 = 40<br>الخطوة 3: 40 ÷ 5 = 8<br>الناتج: x = 8 — تحقق: 2/5 = 0,4 و8/20 = 0,4 ✔`,fr:`Étape 1 : produit en croix : x = (2 × 20) ÷ 5<br>Étape 2 : 2 × 20 = 40<br>Étape 3 : 40 ÷ 5 = 8<br>Résultat : x = 8 — vérification : 2/5 = 0,4 et 8/20 = 0,4 ✔`,en:`Step 1: cross product: x = (2 × 20) ÷ 5<br>Step 2: 2 × 20 = 40<br>Step 3: 40 ÷ 5 = 8<br>Result: x = 8 — check: 2/5 = 0.4 and 8/20 = 0.4 ✔`}},
 {q:{ar:"20% من 150 €؟",fr:"20 % de 150 € ?",en:"20% of 150 €?"},opts:["30 €","20 €","15 €"],correct:0,
  expl:{ar:`النسبة من عدد = العدد × النسبة ÷ 100<br>الخطوة 1: 150 × 20 = 3000<br>الخطوة 2: 3000 ÷ 100 = 30<br>الناتج: 30 € — اختصار: 20% = ÷5، و150÷5=30`,fr:`Pourcentage d'un nombre = nombre × pourcentage ÷ 100<br>Étape 1 : 150 × 20 = 3000<br>Étape 2 : 3000 ÷ 100 = 30<br>Résultat : 30 € — raccourci : 20 % = ÷5, et 150÷5=30`,en:`Percentage of a number = number × percent ÷ 100<br>Step 1: 150 × 20 = 3000<br>Step 2: 3000 ÷ 100 = 30<br>Result: 30 € — shortcut: 20% = ÷5, and 150÷5=30`}},
 {q:{ar:"تخفيض 30% على 80 € — السعر الجديد؟",fr:"Remise de 30 % sur 80 € — nouveau prix ?",en:"30% discount on 80 € — new price?"},opts:["56 €","24 €","50 €"],correct:0,
  expl:{ar:`الخطوة 1: معامل التخفيض = 1 − 0,30 = 0,70<br>الخطوة 2: 80 × 0,70 = 56<br>الناتج: 56 € — فخ: 24 هي قيمة التخفيض وليس السعر الجديد!<br>تحقق: 80 − 24 = 56 ✔`,fr:`Étape 1 : coefficient de remise = 1 − 0,30 = 0,70<br>Étape 2 : 80 × 0,70 = 56<br>Résultat : 56 € — piège : 24 c'est le montant de la remise, pas le nouveau prix !<br>Vérification : 80 − 24 = 56 ✔`,en:`Step 1: discount coefficient = 1 − 0.30 = 0.70<br>Step 2: 80 × 0.70 = 56<br>Result: 56 € — trap: 24 is the discount amount, not the new price!<br>Check: 80 − 24 = 56 ✔`}},
 {q:{ar:"زيادة 25% على 200 € — السعر الجديد؟",fr:"Augmentation de 25 % sur 200 € — nouveau prix ?",en:"25% increase on 200 € — new price?"},opts:["250 €","225 €","50 €"],correct:0,
  expl:{ar:`الخطوة 1: معامل الزيادة = 1 + 0,25 = 1,25<br>الخطوة 2: 200 × 1,25 = 250<br>الناتج: 250 € — فخ: 50 هي الزيادة فقط!`,fr:`Étape 1 : coefficient d'augmentation = 1 + 0,25 = 1,25<br>Étape 2 : 200 × 1,25 = 250<br>Résultat : 250 € — piège : 50 c'est seulement l'augmentation !`,en:`Step 1: increase coefficient = 1 + 0.25 = 1.25<br>Step 2: 200 × 1.25 = 250<br>Result: 250 € — trap: 50 is only the increase!`}},
 {q:{ar:"معامل الضرب لتخفيض 15%؟",fr:"Coefficient multiplicateur pour une remise de 15 % ?",en:"Multiplier for a 15% discount?"},opts:["0,85","1,15","0,15"],correct:0,
  expl:{ar:`قاعدة المعامل: التخفيض نطرح والزيادة نجمع<br>الخطوة 1: تخفيض 15% ← 1 − 0,15<br>الخطوة 2: = 0,85<br>الناتج: 0,85 — ملاحظة: 0,15 فخ شائع، هذا مقدار التخفيض وليس المعامل`,fr:`Règle : remise → on soustrait, augmentation → on ajoute<br>Étape 1 : remise de 15 % → 1 − 0,15<br>Étape 2 : = 0,85<br>Résultat : 0,85 — note : 0,15 est le piège classique, c'est le montant de la remise, pas le coefficient`,en:`Rule: discount → subtract, increase → add<br>Step 1: 15% discount → 1 − 0.15<br>Step 2: = 0.85<br>Result: 0.85 — note: 0.15 is the classic trap, it's the discount amount not the multiplier`}},
 {q:{ar:"سيارة قطعت 150 km في ساعتين — السرعة المتوسطة؟",fr:"Une voiture parcourt 150 km en 2 h — vitesse moyenne ?",en:"A car covers 150 km in 2 h — average speed?"},opts:["75 km/h","300 km/h","152 km/h"],correct:0,
  expl:{ar:`السرعة = المسافة ÷ الزمن<br>الخطوة 1: v = 150 ÷ 2<br>الخطوة 2: = 75<br>الناتج: 75 km/h — فخ: 300 ناتج الضرب بدل القسمة`,fr:`Vitesse = distance ÷ temps<br>Étape 1 : v = 150 ÷ 2<br>Étape 2 : = 75<br>Résultat : 75 km/h — piège : 300 c'est une multiplication au lieu d'une division`,en:`Speed = distance ÷ time<br>Step 1: v = 150 ÷ 2<br>Step 2: = 75<br>Result: 75 km/h — trap: 300 is multiplying instead of dividing`}},
 {q:{ar:"آلة تنتج 100 قطعة/ساعة — في 3 ساعات ونصف؟",fr:"Machine : 100 pièces/heure — en 3 h 30 ?",en:"Machine: 100 items/hour — in 3.5 hours?"},opts:["350","300","130"],correct:0,
  expl:{ar:`الخطوة 1: 3 ساعات ونصف = 3,5 ساعة<br>الخطوة 2: الكمية = المعدل × الزمن = 100 × 3,5<br>الخطوة 3: = 350<br>الناتج: 350 قطعة`,fr:`Étape 1 : 3 h 30 = 3,5 heures<br>Étape 2 : quantité = taux × temps = 100 × 3,5<br>Étape 3 : = 350<br>Résultat : 350 pièces`,en:`Step 1: 3h30 = 3.5 hours<br>Step 2: quantity = rate × time = 100 × 3.5<br>Step 3: = 350<br>Result: 350 items`}}
];
function attachHintsM2(){
  const HM={0:{ar:`الثمن = الوزن × 2`,fr:`Prix = poids × 2`,en:`Price = weight × 2`},1:{ar:`المعامل = الثاني ÷ الأول`,fr:`Coefficient = 2e ÷ 1re`,en:`Coefficient = 2nd ÷ 1st`},2:{ar:`اضرب المعروفين المتقاطعين ثم اقسم`,fr:`Multiplie en croix puis divise`,en:`Cross-multiply then divide`},3:{ar:`x = (2 × 20) ÷ 5`,fr:`x = (2 × 20) ÷ 5`,en:`x = (2 × 20) ÷ 5`},4:{ar:`20% يعني ÷5`,fr:`20 % c'est ÷5`,en:`20% means ÷5`},5:{ar:`اضرب في 0,70 وليس في 0,30`,fr:`Multiplie par 0,70 et non 0,30`,en:`Multiply by 0.70, not 0.30`},6:{ar:`معامل الزيادة أكبر من 1`,fr:`Le coefficient d'augmentation est plus grand que 1`,en:`Increase multiplier is greater than 1`},7:{ar:`التخفيض ← اطرح من 1`,fr:`Remise → soustrais de 1`,en:`Discount → subtract from 1`},8:{ar:`السرعة = المسافة ÷ الزمن`,fr:`Vitesse = distance ÷ temps`,en:`Speed = distance ÷ time`},9:{ar:`حوّل النصف إلى 0,5`,fr:`Transforme la demi-heure en 0,5`,en:`Convert the half hour to 0.5`}};
  M2Q.forEach((q,i)=>{
    const ht=HM[i];
    q.hint=ht?{ar:ht.ar,fr:ht.fr,en:ht.en}:{ar:'فكّر خطوة خطوة',fr:'Réfléchis étape par étape',en:'Think step by step'};
  });
}
attachHintsM2();
window.viewM2Menu=function(){
  let html='';
  html+=`<div class="lesson" onclick="nav(viewM2Theory,[],'📖')">
   <div class="lt">📖 ${T3('نظرية التناسبية والنسب','Théorie : proportionnalité','Theory: proportionality')}</div>
   <div class="ls">تناسبية • ضرب تبادلي • نسب • سرعة • proportionnalité • produit en croix • pourcentages • vitesse</div></div>`;
  html+=`<div class="lesson" onclick="startM2Quiz()">
   <div class="lt">🎯 ${T3('اختبار التناسبية والنسب','Quiz proportionnalité','Proportionality quiz')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  show(html);
  fabVis(false);
};
window.viewM2Theory=function(){
  const ar=LANG==='ar';
  let h='<div style="padding:6px;font-size:.9rem">';
  const H2=(e,t)=>'<div style="font-weight:800;color:var(--gold);margin:12px 0 4px;font-size:1rem">'+e+' '+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">'+c+'</div>';
  const step=(n,t)=>'<div>'+n+' '+t+'</div>';

  h+=H2('⚖️','Proportionnalité — '+(ar?'التناسبية':'la proportionnalité'));
  h+=card('<b>'+(ar?'ما هي؟':'Qu’est-ce ?')+'</b> '+(ar?'كميتان تتغيران بنفس النسبة — إذا تضاعفت الأولى تضاعفت الثانية':'deux grandeurs qui varient dans le même rapport')+'<br><br>'+
   '<b>'+(ar?'مثال التفاح':'Exemple des pommes')+':</b> 1 kg = 2 €<br>'+
   '<table class="mini" dir="ltr" style="font-size:.82rem;margin:0 auto;text-align:left"><tr><td>kg</td><td>1</td><td>2</td><td>3</td><td>5</td></tr><tr><td>€</td><td>2</td><td>4</td><td>6</td><td>10</td></tr></table><br>'+
   step('','Prix = Poids × 2 ← '+(ar?'المعامل 2':'coefficient 2'))+
   '📌 '+(ar?'المعامل = القيمة الثانية ÷ الأولى':'coefficient = 2e valeur ÷ 1re valeur'));
  h+=H2('✖️','Produit en croix — '+(ar?'الضرب التبادلي':'le produit en croix'));
  h+=card('<b>'+(ar?'متى؟':'Quand ?')+'</b> '+(ar?'عندما تعرف 3 قيم وتبحث عن الرابعة':'quand tu connais 3 valeurs et cherches la 4e')+'<br><br>'+
   '<b>'+(ar?'مثال':'Exemple')+':</b> 4 kg → 10 €, 6 kg → ?<br>'+
   step('1️⃣','6 × 10 = 60')+step('2️⃣','60 ÷ 4 = <b>15 €</b>')+
   '📌 '+(ar?'الرابع المجهول (quatrième proportionnelle) هو نفس القانون تماماً':'la quatrième proportionnelle = exactement le même calcul'));
  h+=H2('💯','Pourcentages — '+(ar?'النسب المئوية':'les pourcentages'));
  h+=card('<b>'+(ar?'نسبة من عدد':'pourcentage d’un nombre')+':</b> '+(ar?'العدد × النسبة ÷ 100':'nombre × pourcentage ÷ 100')+'<br>'+
   step('','20% de 150 → 150 × 20 ÷ 100 = <b>30</b>')+
   '<br><br><b>'+(ar?'معامل الضرب — المفتاح الذهبي':'coefficient multiplicateur — la clé')+':</b><br>'+
   '<table class="mini" dir="ltr" style="font-size:.82rem;margin:0 auto;text-align:left"><tr><td>remise −30%</td><td>× 0,70</td></tr><tr><td>augmentation +25%</td><td>× 1,25</td></tr></table><br>'+
   '<b>'+(ar?'مثال تخفيض':'Exemple remise')+':</b> 80 € − 30%<br>'+
   step('1️⃣','1 − 0,30 = 0,70')+step('2️⃣','80 × 0,70 = <b>56 €</b> ⚠️ '+(ar?'لا تعطِ التخفيض كجواب نهائي':'ne donne pas la remise comme réponse finale')));
  h+=H2('🚗','Vitesse — '+(ar?'السرعة':'la vitesse'));
  h+=card('<span dir="ltr"><b>v = d ÷ t</b></span><br>'+
   step('','150 km en 2 h → 150 ÷ 2 = <b>75 km/h</b>')+
   '📌 '+(ar?'في المصنع: الإنتاج سرعة أيضاً — قطعة/ساعة':'en usine : la production est aussi une vitesse — pièces/heure'));

  h+='</div>';
  document.getElementById('root').innerHTML=h;
  fabVis(false);
};
window.M2Q=M2Q;
window.startM2Quiz=function(){
  const qs=M2Q.slice().sort(()=>Math.random()-0.5);
  window.__m2={qs,idx:0,score:0};
  nav(renderM2Q,[],'🎯');
};
window.renderM2Q=function(){
  const qz=window.__m2, q=qz.qs[qz.idx];
  const letters=['A','B','C','D'];
  let html='<div style="max-width:520px;margin:0 auto;padding:4px">';
  html+=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
    <span style="background:var(--gold);color:#1a1a2e;font-weight:800;border-radius:20px;padding:4px 14px;font-size:.95rem">${LANG==='ar'?'سؤال':'Q'} ${qz.idx+1} / ${qz.qs.length}</span>
    <span style="font-size:.95rem;color:var(--gold);font-weight:700">${LANG==='ar'?'🎓 امتحان':'🎓 Examen'}</span></div>`;
  html+=`<div style="background:#2e3552;border-radius:12px;height:10px;overflow:hidden;margin-bottom:14px"><div style="background:linear-gradient(90deg,#ffd54a,#ffb74a);height:100%;width:${qz.idx/qz.qs.length*100}%;transition:width .4s"></div></div>`;
  html+=`<div style="background:var(--card2);border-right:4px solid var(--gold);border-radius:14px;padding:18px 16px;font-size:1.2rem;font-weight:700;line-height:1.9;margin-bottom:16px;position:relative">${q.q[LANG]||q.q.ar}<button onclick="event.stopPropagation();speak((window.__m2.qs[window.__m2.idx].q.fr||'').replace(/<[^>]*>/g,''),'fr')" style="float:left;background:var(--gold);border:none;border-radius:10px;font-size:1.1rem;padding:4px 8px;cursor:pointer;margin-left:8px;margin-bottom:4px" title="Écouter">🔊</button></div>`;
  html+='<div id="m2Opts">'+q.opts.map((o,i)=>`<button onclick="m2Pick(${i})" style="display:flex;align-items:center;width:100%;text-align:start;background:var(--card2);border:2px solid #3a4160;border-radius:14px;padding:15px 14px;margin-bottom:10px;font-size:1.15rem;font-weight:600;color:inherit;cursor:pointer;transition:border-color .15s"><span style="background:var(--gold);color:#1a1a2e;font-weight:800;border-radius:8px;min-width:34px;height:34px;display:flex;align-items:center;justify-content:center;margin-inline-end:12px;font-size:1.05rem">${letters[i]}</span><span>${o}</span></button>`).join('')+'</div>';
  html+=`<button class="btn" style="background:#e08c2e;font-size:1.05rem;padding:11px" onclick="m2HintShow()">💡 ${LANG==='ar'?'تلميح':'Indice'}</button>`;
  html+='<div id="m2Feed"></div></div>';
  document.getElementById('root').innerHTML=html;
  fabVis(false);
};
window.m2HintShow=function(){
  const q=window.__m2.qs[window.__m2.idx];
  const d=document.getElementById('m2Feed');
  if(d)d.innerHTML=`<div style="background:#4a3b1c;border:2px solid #e08c2e;border-radius:14px;padding:14px;margin:10px 0;font-size:1.05rem;line-height:1.9">💡 <b>${LANG==='ar'?'تلميح':'Indice'} :</b> ${q.hint[LANG]||q.hint.ar}</div>`;
};
window.m2Pick=function(i){
  const qz=window.__m2, q=qz.qs[qz.idx];
  const wrap=document.getElementById('m2Opts');
  const btns=wrap.querySelectorAll('button');
  btns.forEach(b=>{b.disabled=true;});
  const ok=i===q.correct;
  if(ok)qz.score++;
  btns[q.correct].style.borderColor='#4caf50';
  btns[q.correct].style.background='#1e4620';
  if(!ok){btns[i].style.borderColor='#f44336';btns[i].style.background='#5a2323';}
  document.getElementById('m2Feed').innerHTML=
   `<div style="text-align:center;font-size:3.4rem;margin:8px 0;animation:popm2 .5s ease">${ok?'👏':'😢'}</div>`+
   `<div style="text-align:center;font-weight:800;font-size:1.15rem;margin-bottom:6px;color:${ok?'#7ddf8a':'#ff9a9a'}">${ok?(LANG==='ar'?'أحسنت! إجابة صحيحة':'Bravo !'):(LANG==='ar'?'إجابة خاطئة — الصحيح موسوم بالأخضر':'Mauvaise réponse')}</div>`+
   `<div style="background:${ok?'#16351a':'#42201f'};border:2px solid ${ok?'#4caf50':'#f44336'};border-radius:14px;padding:14px;margin:8px 0;font-size:1.02rem;line-height:2" dir="${LANG==='ar'?'rtl':'ltr'}"><b>${LANG==='ar'?'📖 الشرح':'📖 Explication'} :</b><br>${LANG==='ar'&&typeof sdBdi==='function'?sdBdi(q.expl[LANG]||q.expl.ar):(q.expl[LANG]||q.expl.ar)}</div>`+
   `<button class="btn" style="font-size:1.15rem;padding:14px;font-weight:800" onclick="m2Next()">${qz.idx+1<qz.qs.length?(LANG==='ar'?'السؤال التالي ←':'Question suivante →'):(LANG==='ar'?'🏁 النتيجة النهائية':'🏁 Résultat final')}</button>
    <style>@keyframes popm2{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.25)}100%{transform:scale(1);opacity:1}}</style>`;
  if(typeof tone==='function')tone(ok?880:220,0,0.15,ok?'sine':'sawtooth',0.1);
};
window.m2Next=function(){
  const qz=window.__m2;
  qz.idx++;
  if(qz.idx>=qz.qs.length){
    const pct=Math.round(qz.score/qz.qs.length*100);
    document.getElementById('root').innerHTML=`<div style="text-align:center;padding:30px 10px">
     <div style="font-size:3rem">${pct>=80?'🏆':pct>=50?'💪':'📚'}</div>
     <div style="font-size:1.4rem;font-weight:800;margin:8px 0">${qz.score}/${qz.qs.length} — ${pct}%</div>
     <button class="btn" onclick="startM2Quiz()">🔄 ${T3('إعادة','Recommencer','Retry')}</button>
     <button class="btn" style="background:#555;margin-top:6px" onclick="viewM2Menu()">← Menu</button></div>`;
    return;
  }
  renderM2Q();
};
})();
