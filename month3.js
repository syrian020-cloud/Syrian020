// ===== THEORY: FUNCTIONS =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
const M3Q=[
 {q:{ar:"f(x)=3x — ما صورة 4؟",fr:"f(x)=3x — image de 4 ?",en:"f(x)=3x — image of 4?"},opts:["12","7","64"],correct:0,
  expl:{ar:`الصورة تعني قيمة f عند هذا العدد — نعوّض مكان x<br>الخطوة 1: f(4) = 3 × 4<br>الخطوة 2: = 12<br>الناتج: 12`,fr:`L'image = la valeur de f pour ce nombre — on remplace x<br>Étape 1 : f(4) = 3 × 4<br>Étape 2 : = 12<br>Résultat : 12`,en:`The image = the value of f at that number — substitute x<br>Step 1: f(4) = 3 × 4<br>Step 2: = 12<br>Result: 12`}},
 {q:{ar:"f(x)=2x+3 — ما f(5)؟",fr:"f(x)=2x+3 — f(5) ?",en:"f(x)=2x+3 — f(5)?"},opts:["13","10","11"],correct:0,
  expl:{ar:`الخطوة 1: عوّض x بـ 5: f(5) = 2×5 + 3<br>الخطوة 2: الضرب أولاً: 2×5=10<br>الخطوة 3: ثم الجمع: 10+3=13<br>الناتج: 13`,fr:`Étape 1 : remplace x par 5 : f(5) = 2×5 + 3<br>Étape 2 : multiplication d'abord : 2×5=10<br>Étape 3 : puis addition : 10+3=13<br>Résultat : 13`,en:`Step 1: substitute x with 5: f(5) = 2×5 + 3<br>Step 2: multiply first: 2×5=10<br>Step 3: then add: 10+3=13<br>Result: 13`}},
 {q:{ar:"أي دالة خطية (تناسبية)؟",fr:"Quelle fonction est linéaire (proportionnelle) ?",en:"Which function is linear (proportional)?"},opts:["f(x)=4x","f(x)=4x+2","f(x)=4+x"],correct:0,
  expl:{ar:`الدالة الخطية شكلها f(x)=ax فقط — عدد مضروب في x بلا أي إضافة<br>الخطوة 1: 4x شكل ax ✔ خطية<br>الخطوة 2: 4x+2 فيها +2 ← تآلفية وليست خطية<br>الناتج: f(x)=4x`,fr:`La fonction linéaire a la forme f(x)=ax seulement — un nombre multiplié par x sans ajout<br>Étape 1 : 4x a la forme ax ✔ linéaire<br>Étape 2 : 4x+2 contient +2 → affine, pas linéaire<br>Résultat : f(x)=4x`,en:`A linear function has the form f(x)=ax only — a number times x with no addition<br>Step 1: 4x has form ax ✔ linear<br>Step 2: 4x+2 contains +2 → affine, not linear<br>Result: f(x)=4x`}},
 {q:{ar:"في f(x)=2x+5 ما الترتيب عند الأصل؟",fr:"Dans f(x)=2x+5, quelle est l’ordonnée à l’origine ?",en:"In f(x)=2x+5, what is the y-intercept?"},opts:["5","2","0"],correct:0,
  expl:{ar:`الترتيب عند الأصل = العدد المضاف b في ax+b — قيمة y عندما x=0<br>الخطوة 1: f(0) = 2×0 + 5 = 5<br>الناتج: 5 — الرسم يقطع محور y عند 5`,fr:`L'ordonnée à l'origine = le nombre ajouté b dans ax+b — la valeur de y quand x=0<br>Étape 1 : f(0) = 2×0 + 5 = 5<br>Résultat : 5 — la courbe coupe l'axe des y à 5`,en:`The y-intercept = the added number b in ax+b — value of y when x=0<br>Step 1: f(0) = 2×0 + 5 = 5<br>Result: 5 — the line crosses the y-axis at 5`}},
 {q:{ar:"جدول: x=1←y=3 و x=2←y=6 و x=3←y=9 — تناسبي؟",fr:"Tableau : 1→3, 2→6, 3→9 — proportionnel ?",en:"Table: 1→3, 2→6, 3→9 — proportional?"},opts:["نعم، المعامل 3","لا","نعم، المعامل 2"],correct:0,
  expl:{ar:`الاختبار: اقسم كل y على x المقابل — إن تساوت النتائج فهو تناسبي<br>الخطوة 1: 3÷1=3 و 6÷2=3 و 9÷3=3<br>الخطوة 2: كلها تساوي 3 ✔<br>الناتج: نعم تناسبي بمعامل 3`,fr:`Test : divise chaque y par son x — si les résultats sont égaux, c'est proportionnel<br>Étape 1 : 3÷1=3, 6÷2=3, 9÷3=3<br>Étape 2 : tous égaux à 3 ✔<br>Résultat : oui, proportionnel de coefficient 3`,en:`Test: divide each y by its x — if all equal, it's proportional<br>Step 1: 3÷1=3, 6÷2=3, 9÷3=3<br>Step 2: all equal 3 ✔<br>Result: yes, proportional with coefficient 3`}},
 {q:{ar:"جدول: x=0←y=2 و x=1←y=5 — تناسبي؟",fr:"Tableau : 0→2, 1→5 — proportionnel ?",en:"Table: 0→2, 1→5 — proportional?"},opts:["لا","نعم، المعامل 5","نعم، المعامل 2"],correct:0,
  expl:{ar:`القاعدة الذهبية: في التناسبية عندما x=0 يجب أن y=0<br>الخطوة 1: هنا عند x=0 نجد y=2 وليس 0<br>الناتج: لا — ليست تناسبية (إنها تآلفية)`,fr:`Règle d'or : dans une proportionnalité, quand x=0 alors y=0 obligatoirement<br>Étape 1 : ici pour x=0 on a y=2 et non 0<br>Résultat : non — pas proportionnel (c'est affine)`,en:`Golden rule: in proportionality, when x=0 then y must be 0<br>Step 1: here at x=0 we get y=2, not 0<br>Result: no — not proportional (it's affine)`}},
 {q:{ar:"حل المعادلة: x+7=15",fr:"Résous : x+7=15",en:"Solve: x+7=15"},opts:["8","22","7"],correct:0,
  expl:{ar:`الفكرة: نعزل x وحده — نزيل +7 من الطرفين<br>الخطوة 1: x = 15 − 7<br>الخطوة 2: x = 8<br>الناتج: 8 — تحقق: 8+7=15 ✔`,fr:`L'idée : isoler x — on enlève +7 des deux côtés<br>Étape 1 : x = 15 − 7<br>Étape 2 : x = 8<br>Résultat : 8 — vérification : 8+7=15 ✔`,en:`Idea: isolate x — remove +7 from both sides<br>Step 1: x = 15 − 7<br>Step 2: x = 8<br>Result: 8 — check: 8+7=15 ✔`}},
 {q:{ar:"حل المعادلة: 3x+2=14",fr:"Résous : 3x+2=14",en:"Solve: 3x+2=14"},opts:["4","5","12"],correct:0,
  expl:{ar:`الخطوة 1: أزل +2 أولاً: 3x = 14 − 2 = 12<br>الخطوة 2: ثم اقسم على المعامل 3: x = 12 ÷ 3<br>الخطوة 3: x = 4<br>الناتج: 4 — تحقق: 3×4+2=14 ✔`,fr:`Étape 1 : enlève +2 d'abord : 3x = 14 − 2 = 12<br>Étape 2 : puis divise par le coefficient 3 : x = 12 ÷ 3<br>Étape 3 : x = 4<br>Résultat : 4 — vérification : 3×4+2=14 ✔`,en:`Step 1: remove +2 first: 3x = 14 − 2 = 12<br>Step 2: then divide by coefficient 3: x = 12 ÷ 3<br>Step 3: x = 4<br>Result: 4 — check: 3×4+2=14 ✔`}},
 {q:{ar:"في الرسم البياني مستقيم يمر بالنقطة (2 , 6) والأصل — المعامل؟",fr:"Une droite passe par (2 ; 6) et l’origine — coefficient ?",en:"A line passes through (2 ; 6) and the origin — coefficient?"},opts:["3","2","6"],correct:0,
  expl:{ar:`المستقيم المار بالأصل دالة خطية: y = ax<br>الخطوة 1: المعامل a = y ÷ x = 6 ÷ 2<br>الخطوة 2: = 3<br>الناتج: 3 — الدالة f(x)=3x`,fr:`Une droite passant par l'origine = fonction linéaire : y = ax<br>Étape 1 : coefficient a = y ÷ x = 6 ÷ 2<br>Étape 2 : = 3<br>Résultat : 3 — la fonction est f(x)=3x`,en:`A line through the origin = linear function: y = ax<br>Step 1: coefficient a = y ÷ x = 6 ÷ 2<br>Step 2: = 3<br>Result: 3 — the function is f(x)=3x`}},
 {q:{ar:"حل المعادلة: 5x=45",fr:"Résous : 5x=45",en:"Solve: 5x=45"},opts:["9","40","8"],correct:0,
  expl:{ar:`الخطوة 1: x معزول تقريباً — اقسم الطرفين على 5<br>الخطوة 2: x = 45 ÷ 5<br>الخطوة 3: x = 9<br>الناتج: 9 — تحقق: 5×9=45 ✔`,fr:`Étape 1 : x est presque isolé — divise les deux côtés par 5<br>Étape 2 : x = 45 ÷ 5<br>Étape 3 : x = 9<br>Résultat : 9 — vérification : 5×9=45 ✔`,en:`Step 1: x is almost isolated — divide both sides by 5<br>Step 2: x = 45 ÷ 5<br>Step 3: x = 9<br>Result: 9 — check: 5×9=45 ✔`}}
];
function attachHintsM3(){
  const HM={0:{ar:`عوّض x بالعدد المعطى`,fr:`Remplace x par le nombre donné`,en:`Substitute x with the given number`},1:{ar:`الضرب قبل الجمع دائماً`,fr:`Multiplication avant addition, toujours`,en:`Multiplication before addition, always`},2:{ar:`الخطية لا إضافة فيها — شكل ax فقط`,fr:`Linéaire = sans ajout — forme ax seulement`,en:`Linear = no addition — form ax only`},3:{ar:`الترتيب عند الأصل = b، قيمة y عندما x=0`,fr:`Ordonnée à l'origine = b, valeur de y quand x=0`,en:`Y-intercept = b, value of y when x=0`},4:{ar:`اقسم y على x في كل سطر وقارن`,fr:`Divise y par x sur chaque ligne et compare`,en:`Divide y by x on each row and compare`},5:{ar:`في التناسبية x=0 يعني y=0 — تحقق`,fr:`En proportionnalité x=0 signifie y=0 — vérifie`,en:`In proportionality x=0 means y=0 — check`},6:{ar:`انقل +7 إلى الطرف الآخر بعكس الإشارة`,fr:`Déplace +7 de l'autre côté avec le signe opposé`,en:`Move +7 to the other side with opposite sign`},7:{ar:`أزل +2 أولاً ثم اقسم على 3`,fr:`Enlève +2 d'abord puis divise par 3`,en:`Remove +2 first then divide by 3`},8:{ar:`المعامل = y ÷ x للمستقيم المار بالأصل`,fr:`Coefficient = y ÷ x pour une droite passant par l'origine`,en:`Coefficient = y ÷ x for a line through the origin`},9:{ar:`اقسم الطرفين على 5`,fr:`Divise les deux côtés par 5`,en:`Divide both sides by 5`}};
  M3Q.forEach((q,i)=>{
    const ht=HM[i];
    q.hint=ht?{ar:ht.ar,fr:ht.fr,en:ht.en}:{ar:'فكّر خطوة خطوة',fr:'Réfléchis étape par étape',en:'Think step by step'};
  });
}
attachHintsM3();
window.viewM3Menu=function(){
  let html='';
  html+=`<div class="lesson" onclick="nav(viewM3Theory,[],'📖')">
   <div class="lt">📖 ${T3('نظرية الدوال والرسوم','Théorie : fonctions','Theory: functions')}</div>
   <div class="ls">دوال • جداول • رسوم • معادلات • fonctions • tableaux • graphiques • équations</div></div>`;
  html+=`<div class="lesson" onclick="startM3Quiz()">
   <div class="lt">🎯 ${T3('اختبار الدوال والرسوم','Quiz fonctions','Functions quiz')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  show(html);
  fabVis(false);
};
window.viewM3Theory=function(){
  const ar=LANG==='ar';
  let h='<div style="padding:6px;font-size:.9rem">';
  const H2=(e,t)=>'<div style="font-weight:800;color:var(--gold);margin:12px 0 4px;font-size:1rem">'+e+' '+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">'+c+'</div>';
  const step=(n,t)=>'<div>'+n+' '+t+'</div>';

  h+=H2('𝑓','Fonctions — '+(ar?'الدوال':'les fonctions'));
  h+=card('<b>'+(ar?'ما هي؟':'Qu’est-ce ?')+'</b> '+(ar?'آلة تحويل: تضع عدداً x فيخرج عدد آخر اسمه الصورة f(x)':'une machine : tu mets un nombre x, il en sort une image f(x)')+'<br><br>'+
   '<b>'+(ar?'خطية':'linéaire')+':</b> <span dir="ltr">f(x) = ax</span> ← '+(ar?'تناسبية دائماً، رسمها يمر بالأصل':'toujours proportionnelle, passe par l’origine')+'<br>'+
   '<b>'+(ar?'تآلفية':'affine')+':</b> <span dir="ltr">f(x) = ax + b</span> ← '+(ar?'ليست تناسبية، تقطع المحور عند b':'pas proportionnelle, coupe l’axe en b')+'<br><br>'+
   step('','f(x)=2x+3 → f(5) = 2×5+3 = <b>13</b> ⚠️ '+(ar?'الضرب قبل الجمع':'multiplication avant addition')));
  h+=H2('📊','Tableau de valeurs — '+(ar?'جدول القيم':'le tableau de valeurs'));
  h+=card('<b>'+(ar?'اختبار التناسبية':'test de proportionnalité')+':</b> '+(ar?'اقسم y على x في كل سطر':'divise y par x sur chaque ligne')+'<br>'+
   '<table class="mini" dir="ltr" style="font-size:.82rem;margin:0 auto;text-align:left"><tr><td>x</td><td>1</td><td>2</td><td>3</td></tr><tr><td>y</td><td>3</td><td>6</td><td>9</td></tr><tr><td>y÷x</td><td>3</td><td>3</td><td>3 ✔</td></tr></table><br>'+
   '📌 <b>'+(ar?'قاعدة ذهبية':'règle d’or')+':</b> '+(ar?'إذا كان x=0 يجب y=0 في التناسبية':'si x=0 alors y=0 obligatoirement en proportionnalité'));
  h+=H2('📈','Graphique — '+(ar?'الرسم البياني':'le graphique'));
  h+=card((ar?'المحور الأفقي x والعمودي y — كل نقطة (x , y)':'axe horizontal x, vertical y — chaque point (x ; y)')+'<br>'+
   step('',(ar?'اقرأ x أفقياً ثم اصعد للمستقيم ثم اقرأ y':'lis x, monte jusqu’à la droite, lis y'))+
   '<br>📌 '+(ar?'المستقيم المار بالأصل = خطية — المعامل = y÷x':'droite par l’origine = linéaire — coefficient = y÷x'));
  h+=H2('𝒙','Équations — '+(ar?'المعادلات':'les équations'));
  h+=card('<b>'+(ar?'الفكرة':'l’idée')+':</b> '+(ar?'نعزل x وحده في طرف — ما نفعله بطرف نفعله بالآخر':'on isole x — ce qu’on fait d’un côté, on le fait de l’autre')+'<br><br>'+
   '<b>3x + 2 = 14</b><br>'+
   step('1️⃣','3x = 14 − 2 = 12 ← '+(ar?'نزيل +2':'on enlève +2'))+
   step('2️⃣','x = 12 ÷ 3 = <b>4</b> ← '+(ar?'نقسم على المعامل':'on divise par le coefficient'))+
   step('✔','3×4+2 = 14 ← '+(ar?'تحقق دائماً':'vérifie toujours')));

  h+='</div>';
  document.getElementById('root').innerHTML=h;
  fabVis(false);
};
window.M3Q=M3Q;
window.startM3Quiz=function(){
  const qs=M3Q.slice().sort(()=>Math.random()-0.5);
  window.__m3={qs,idx:0,score:0};
  nav(renderM3Q,[],'🎯');
};
window.renderM3Q=function(){
  const qz=window.__m3, q=qz.qs[qz.idx];
  const letters=['A','B','C','D'];
  let html='<div style="max-width:520px;margin:0 auto;padding:4px">';
  html+=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
    <span style="background:var(--gold);color:#1a1a2e;font-weight:800;border-radius:20px;padding:4px 14px;font-size:.95rem">${LANG==='ar'?'سؤال':'Q'} ${qz.idx+1} / ${qz.qs.length}</span>
    <span style="font-size:.95rem;color:var(--gold);font-weight:700">${LANG==='ar'?'🎓 امتحان':'🎓 Examen'}</span></div>`;
  html+=`<div style="background:#2e3552;border-radius:12px;height:10px;overflow:hidden;margin-bottom:14px"><div style="background:linear-gradient(90deg,#ffd54a,#ffb74a);height:100%;width:${qz.idx/qz.qs.length*100}%;transition:width .4s"></div></div>`;
  html+=`<div style="background:var(--card2);border-right:4px solid var(--gold);border-radius:14px;padding:18px 16px;font-size:1.2rem;font-weight:700;line-height:1.9;margin-bottom:16px;position:relative">${q.q[LANG]||q.q.ar}<button onclick="event.stopPropagation();speak((window.__m3.qs[window.__m3.idx].q.fr||'').replace(/<[^>]*>/g,''),'fr')" style="float:left;background:var(--gold);border:none;border-radius:10px;font-size:1.1rem;padding:4px 8px;cursor:pointer;margin-left:8px;margin-bottom:4px" title="Écouter">🔊</button></div>`;
  html+='<div id="m3Opts">'+q.opts.map((o,i)=>`<button onclick="m3Pick(${i})" style="display:flex;align-items:center;width:100%;text-align:start;background:var(--card2);border:2px solid #3a4160;border-radius:14px;padding:15px 14px;margin-bottom:10px;font-size:1.15rem;font-weight:600;color:inherit;cursor:pointer;transition:border-color .15s"><span style="background:var(--gold);color:#1a1a2e;font-weight:800;border-radius:8px;min-width:34px;height:34px;display:flex;align-items:center;justify-content:center;margin-inline-end:12px;font-size:1.05rem">${letters[i]}</span><span>${o}</span></button>`).join('')+'</div>';
  html+=`<button class="btn" style="background:#e08c2e;font-size:1.05rem;padding:11px" onclick="m3HintShow()">💡 ${LANG==='ar'?'تلميح':'Indice'}</button>`;
  html+='<div id="m3Feed"></div></div>';
  document.getElementById('root').innerHTML=html;
  fabVis(false);
};
window.m3HintShow=function(){
  const q=window.__m3.qs[window.__m3.idx];
  const d=document.getElementById('m3Feed');
  if(d)d.innerHTML=`<div style="background:#4a3b1c;border:2px solid #e08c2e;border-radius:14px;padding:14px;margin:10px 0;font-size:1.05rem;line-height:1.9">💡 <b>${LANG==='ar'?'تلميح':'Indice'} :</b> ${q.hint[LANG]||q.hint.ar}</div>`;
};
window.m3Pick=function(i){
  const qz=window.__m3, q=qz.qs[qz.idx];
  const wrap=document.getElementById('m3Opts');
  const btns=wrap.querySelectorAll('button');
  btns.forEach(b=>{b.disabled=true;});
  const ok=i===q.correct;
  if(ok)qz.score++;
  btns[q.correct].style.borderColor='#4caf50';
  btns[q.correct].style.background='#1e4620';
  if(!ok){btns[i].style.borderColor='#f44336';btns[i].style.background='#5a2323';}
  document.getElementById('m3Feed').innerHTML=
   `<div style="text-align:center;font-size:3.4rem;margin:8px 0;animation:popm3 .5s ease">${ok?'👏':'😢'}</div>`+
   `<div style="text-align:center;font-weight:800;font-size:1.15rem;margin-bottom:6px;color:${ok?'#7ddf8a':'#ff9a9a'}">${ok?(LANG==='ar'?'أحسنت! إجابة صحيحة':'Bravo !'):(LANG==='ar'?'إجابة خاطئة — الصحيح موسوم بالأخضر':'Mauvaise réponse')}</div>`+
   `<div style="background:${ok?'#16351a':'#42201f'};border:2px solid ${ok?'#4caf50':'#f44336'};border-radius:14px;padding:14px;margin:8px 0;font-size:1.02rem;line-height:2" dir="${LANG==='ar'?'rtl':'ltr'}"><b>${LANG==='ar'?'📖 الشرح':'📖 Explication'} :</b><br>${LANG==='ar'&&typeof sdBdi==='function'?sdBdi(q.expl[LANG]||q.expl.ar):(q.expl[LANG]||q.expl.ar)}</div>`+
   `<button class="btn" style="font-size:1.15rem;padding:14px;font-weight:800" onclick="m3Next()">${qz.idx+1<qz.qs.length?(LANG==='ar'?'السؤال التالي ←':'Question suivante →'):(LANG==='ar'?'🏁 النتيجة النهائية':'🏁 Résultat final')}</button>
    <style>@keyframes popm3{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.25)}100%{transform:scale(1);opacity:1}}</style>`;
  if(typeof tone==='function')tone(ok?880:220,0,0.15,ok?'sine':'sawtooth',0.1);
};
window.m3Next=function(){
  const qz=window.__m3;
  qz.idx++;
  if(qz.idx>=qz.qs.length){
    const pct=Math.round(qz.score/qz.qs.length*100);
    document.getElementById('root').innerHTML=`<div style="text-align:center;padding:30px 10px">
     <div style="font-size:3rem">${pct>=80?'🏆':pct>=50?'💪':'📚'}</div>
     <div style="font-size:1.4rem;font-weight:800;margin:8px 0">${qz.score}/${qz.qs.length} — ${pct}%</div>
     <button class="btn" onclick="startM3Quiz()">🔄 ${T3('إعادة','Recommencer','Retry')}</button>
     <button class="btn" style="background:#555;margin-top:6px" onclick="viewM3Menu()">← Menu</button></div>`;
    return;
  }
  renderM3Q();
};
})();
