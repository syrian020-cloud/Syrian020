// ===== MOIS 1 — calcul de base (CAP CIP) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
const M4Q=[
 {q:{ar:"محيط مربع ضلعه 5 cm؟",fr:"Périmètre d’un carré de côté 5 cm ?",en:"Perimeter of a square side 5 cm?"},opts:["20 cm","25 cm","10 cm"],correct:0,expl:{ar:`المحيط = مجموع كل الأضلاع<br>الخطوة 1: المربع له 4 أضلاع متساوية<br>الخطوة 2: 4 × 5 = 20<br>الناتج: 20 cm`,fr:`Le périmètre = la somme de tous les côtés<br>Étape 1 : le carré a 4 côtés égaux<br>Étape 2 : 4 × 5 = 20<br>Résultat : 20 cm`,en:`Perimeter = sum of all sides<br>Step 1: a square has 4 equal sides<br>Step 2: 4 × 5 = 20<br>Result: 20 cm`}},
 {q:{ar:"محيط مستطيل 8 × 3 cm؟",fr:"Périmètre d’un rectangle 8 × 3 cm ?",en:"Perimeter of a rectangle 8 × 3 cm?"},opts:["24 cm","22 cm","11 cm"],correct:1,expl:{ar:`الخطوة 1: المستطيل له ضلعان بطول 8 وضلعان بطول 3<br>الخطوة 2: 8+8+3+3 = 22 — أو بالقانون: (8+3)×2 = 22<br>الناتج: 22 cm<br>تحذير: 8×3=24 هو خطأ — هذا خلط مع المساحة!`,fr:`Étape 1 : le rectangle a 2 côtés de 8 et 2 côtés de 3<br>Étape 2 : 8+8+3+3 = 22 — ou par la formule : (8+3)×2 = 22<br>Résultat : 22 cm<br>Attention : 8×3=24 est faux — confusion avec l'aire !`,en:`Step 1: the rectangle has 2 sides of 8 and 2 sides of 3<br>Step 2: 8+8+3+3 = 22 — or by formula: (8+3)×2 = 22<br>Result: 22 cm<br>Warning: 8×3=24 is wrong — that's the area formula!`}},
 {q:{ar:"محيط دائرة نصف قطرها 5 cm؟ (π ≈ 3,14)",fr:"Périmètre d’un cercle de rayon 5 cm ?",en:"Circumference of a circle radius 5 cm?"},opts:["31,4 cm","15,7 cm","78,5 cm"],correct:0,expl:{ar:`الخطوة 1: قانون محيط الدائرة: P = 2 × π × r<br>الخطوة 2: نصف القطر r = 5<br>الخطوة 3: 2 × 3,14 × 5 = 6,28 × 5 = 31,4<br>الناتج: 31,4 cm<br>ملاحظة: 15,7 خطأ شائع — ناتج استخدام القطر بدل نصف القطر بالعكس!`,fr:`Étape 1 : formule du périmètre du cercle : P = 2 × π × r<br>Étape 2 : le rayon r = 5<br>Étape 3 : 2 × 3,14 × 5 = 6,28 × 5 = 31,4<br>Résultat : 31,4 cm<br>Note : 15,7 est l'erreur classique — π × r sans le ×2 !`,en:`Step 1: circumference formula: P = 2 × π × r<br>Step 2: radius r = 5<br>Step 3: 2 × 3.14 × 5 = 6.28 × 5 = 31.4<br>Result: 31.4 cm<br>Note: 15.7 is the classic error — forgetting the ×2!`}},
 {q:{ar:"مساحة مربع ضلعه 6 cm؟",fr:"Aire d’un carré de côté 6 cm ?",en:"Area of a square side 6 cm?"},opts:["12 cm²","36 cm²","24 cm²"],correct:1,expl:{ar:`الخطوة 1: مساحة المربع = الضلع × الضلع<br>الخطوة 2: 6 × 6 = 36<br>الخطوة 3: الوحدة تُربّع أيضاً: cm × cm = cm²<br>الناتج: 36 cm²<br>تحذير: 24 هو المحيط وليس المساحة!`,fr:`Étape 1 : aire du carré = côté × côté<br>Étape 2 : 6 × 6 = 36<br>Étape 3 : l'unité se met aussi au carré : cm × cm = cm²<br>Résultat : 36 cm²<br>Attention : 24 c'est le périmètre, pas l'aire !`,en:`Step 1: area of a square = side × side<br>Step 2: 6 × 6 = 36<br>Step 3: the unit is squared too: cm × cm = cm²<br>Result: 36 cm²<br>Warning: 24 is the perimeter, not the area!`}},
 {q:{ar:"مساحة مستطيل 7 × 4 cm؟",fr:"Aire d’un rectangle 7 × 4 cm ?",en:"Area of a rectangle 7 × 4 cm?"},opts:["28 cm²","22 cm²","11 cm²"],correct:0,expl:{ar:`الخطوة 1: مساحة المستطيل = الطول × العرض<br>الخطوة 2: 7 × 4 = 28<br>الخطوة 3: الوحدة cm²<br>الناتج: 28 cm²`,fr:`Étape 1 : aire du rectangle = longueur × largeur<br>Étape 2 : 7 × 4 = 28<br>Étape 3 : unité cm²<br>Résultat : 28 cm²`,en:`Step 1: area of a rectangle = length × width<br>Step 2: 7 × 4 = 28<br>Step 3: unit cm²<br>Result: 28 cm²`}},
 {q:{ar:"مساحة مثلث قاعدته 10 cm وارتفاعه 6 cm؟",fr:"Aire d’un triangle base 10 cm hauteur 6 cm ?",en:"Area of a triangle base 10 cm height 6 cm?"},opts:["60 cm²","30 cm²","16 cm²"],correct:1,expl:{ar:`الخطوة 1: المثلث = نصف مستطيل — القانون: (القاعدة × الارتفاع) ÷ 2<br>الخطوة 2: 10 × 6 = 60<br>الخطوة 3: 60 ÷ 2 = 30<br>الناتج: 30 cm²<br>فخ الامتحان: 60 ناتج من نسي القسمة على 2!`,fr:`Étape 1 : le triangle = la moitié d'un rectangle — formule : (base × hauteur) ÷ 2<br>Étape 2 : 10 × 6 = 60<br>Étape 3 : 60 ÷ 2 = 30<br>Résultat : 30 cm²<br>Piège d'examen : 60 c'est la réponse de celui qui a oublié le ÷2 !`,en:`Step 1: a triangle = half a rectangle — formula: (base × height) ÷ 2<br>Step 2: 10 × 6 = 60<br>Step 3: 60 ÷ 2 = 30<br>Result: 30 cm²<br>Exam trap: 60 is what you get if you forget ÷2!`}},
 {q:{ar:"حجم مكعب ضلعه 3 cm؟",fr:"Volume d’un cube de côté 3 cm ?",en:"Volume of a cube side 3 cm?"},opts:["9 cm³","27 cm³","18 cm³"],correct:1,expl:{ar:`الخطوة 1: حجم المكعب = الضلع × الضلع × الضلع<br>الخطوة 2: 3 × 3 = 9 ثم 9 × 3 = 27<br>الخطوة 3: الوحدة تكعيبية: cm³<br>الناتج: 27 cm³<br>ملاحظة: 9 خطأ — هذا الضلع × الضلع فقط (مساحة وجه واحد)`,fr:`Étape 1 : volume du cube = côté × côté × côté<br>Étape 2 : 3 × 3 = 9 puis 9 × 3 = 27<br>Étape 3 : unité cubique : cm³<br>Résultat : 27 cm³<br>Note : 9 est faux — c'est côté × côté seulement (aire d'une face)`,en:`Step 1: volume of a cube = side × side × side<br>Step 2: 3 × 3 = 9 then 9 × 3 = 27<br>Step 3: cubic unit: cm³<br>Result: 27 cm³<br>Note: 9 is wrong — that's side × side only (area of one face)`}},
 {q:{ar:"حجم متوازي مستطيلات 5 × 4 × 2 cm؟",fr:"Volume d’un pavé 5 × 4 × 2 cm ?",en:"Volume of a cuboid 5 × 4 × 2 cm?"},opts:["40 cm³","11 cm³","20 cm³"],correct:0,expl:{ar:`الخطوة 1: حجم متوازي المستطيلات = الطول × العرض × الارتفاع<br>الخطوة 2: 5 × 4 = 20<br>الخطوة 3: 20 × 2 = 40<br>الناتج: 40 cm³`,fr:`Étape 1 : volume du pavé = longueur × largeur × hauteur<br>Étape 2 : 5 × 4 = 20<br>Étape 3 : 20 × 2 = 40<br>Résultat : 40 cm³`,en:`Step 1: volume of a cuboid = length × width × height<br>Step 2: 5 × 4 = 20<br>Step 3: 20 × 2 = 40<br>Result: 40 cm³`}},
 {q:{ar:"مثلث قائم: الضلعان 3 و4 — الوتر؟",fr:"Triangle rectangle : côtés 3 et 4 — hypoténuse ?",en:"Right triangle: sides 3 and 4 — hypotenuse?"},opts:["5","6","7"],correct:0,expl:{ar:`الخطوة 1: نظرية فيثاغورس: الوتر² = الضلع² + الضلع²<br>الخطوة 2: 3²=9 و4²=16<br>الخطوة 3: 9+16=25<br>الخطوة 4: الوتر = √25 = 5<br>الناتج: 5 — احفظ الثلاثية 3-4-5 فهي تتكرر في الامتحان!`,fr:`Étape 1 : théorème de Pythagore : hypoténuse² = côté² + côté²<br>Étape 2 : 3²=9 et 4²=16<br>Étape 3 : 9+16=25<br>Étape 4 : hypoténuse = √25 = 5<br>Résultat : 5 — retiens le triplet 3-4-5, il revient souvent à l'examen !`,en:`Step 1: Pythagoras: hypotenuse² = side² + side²<br>Step 2: 3²=9 and 4²=16<br>Step 3: 9+16=25<br>Step 4: hypotenuse = √25 = 5<br>Result: 5 — memorize the 3-4-5 triple, it recurs in exams!`}},
 {q:{ar:"مثلث قائم: وتر 13 وضلع 5 — الضلع الآخر؟",fr:"Hypoténuse 13, côté 5 — autre côté ?",en:"Hypotenuse 13, side 5 — other side?"},opts:["8","12","10"],correct:1,expl:{ar:`الخطوة 1: هنا الوتر معلوم (13) ونبحث عن ضلع — نطرح بدل الجمع!<br>الخطوة 2: 13²=169 و5²=25<br>الخطوة 3: 169−25=144<br>الخطوة 4: √144 = 12<br>الناتج: 12 — الثلاثية 5-12-13`,fr:`Étape 1 : ici l'hypoténuse est connue (13) et on cherche un côté — on SOUSTRAIT au lieu d'additionner !<br>Étape 2 : 13²=169 et 5²=25<br>Étape 3 : 169−25=144<br>Étape 4 : √144 = 12<br>Résultat : 12 — le triplet 5-12-13`,en:`Step 1: here the hypotenuse is known (13), we want a side — SUBTRACT instead of adding!<br>Step 2: 13²=169 and 5²=25<br>Step 3: 169−25=144<br>Step 4: √144 = 12<br>Result: 12 — the 5-12-13 triple`}}
];
function attachHintsM4(){
  const HM={0:{ar:`المحيط = مجموع الأضلاع الأربعة المتساوية`,fr:`Le périmètre = la somme des 4 côtés égaux`,en:`Perimeter = sum of the 4 equal sides`},1:{ar:`لا تنسَ أن للمستطيل ضلعين من كل نوع`,fr:`N'oublie pas : le rectangle a 2 côtés de chaque longueur`,en:`Don't forget: the rectangle has 2 sides of each length`},2:{ar:`محيط الدائرة يحتاج نصف القطر — 2πr`,fr:`Le périmètre du cercle utilise le rayon — 2πr`,en:`Circle perimeter uses the radius — 2πr`},3:{ar:`المساحة = الضلع × نفسه، والوحدة مربعة`,fr:`L'aire = côté × lui-même, et l'unité au carré`,en:`Area = side × itself, unit squared`},4:{ar:`الطول × العرض مباشرة`,fr:`Longueur × largeur directement`,en:`Length × width directly`},5:{ar:`المثلث نصف مستطيل — اضرب ثم اقسم على 2`,fr:`Le triangle = moitié de rectangle — multiplie puis divise par 2`,en:`Triangle = half rectangle — multiply then divide by 2`},6:{ar:`الحجم ثلاثي الأبعاد: اضرب الضلع بنفسه 3 مرات`,fr:`Le volume est en 3 dimensions : multiplie le côté par lui-même 3 fois`,en:`Volume is 3D: multiply the side by itself 3 times`},7:{ar:`ثلاثة أبعاد = ثلاثة أعداد مضروبة`,fr:`Trois dimensions = trois nombres multipliés`,en:`Three dimensions = three numbers multiplied`},8:{ar:`اجمع مربعي الضلعين ثم خذ الجذر`,fr:`Additionne les carrés des deux côtés puis prends la racine`,en:`Add the squares of the two sides then take the root`},9:{ar:`هنا نعرف الوتر — اطرح المربعين بدل الجمع`,fr:`Ici l'hypoténuse est connue — soustrais les carrés au lieu d'additionner`,en:`Here the hypotenuse is known — subtract the squares instead of adding`}};
  M4Q.forEach((q,i)=>{
    const ht=HM[i];
    q.hint=ht?{ar:ht.ar,fr:ht.fr,en:ht.en}:{ar:'فكّر خطوة خطوة',fr:'Réfléchis étape par étape',en:'Think step by step'};
  });
}
attachHintsM4();
window.viewM4Menu=function(){
  const ar=LANG==='ar';
  let html='';
  html+=`<div class="lesson" onclick="nav(viewM4Theory,[],'📖')">
   <div class="lt">📖 ${T3('نظرية الهندسة','Théorie : géométrie','Theory: geometry')}</div>
   <div class="ls">${T3('أعداد صحيحة • عشرية • كسور • أولويات • تقريب','entiers • décimaux • fractions • priorités • arrondis','integers • decimals • fractions • priorities • rounding')}</div></div>`;
  html+=`<div class="lesson" onclick="startM4Quiz()">
   <div class="lt">🎯 ${T3('اختبار الهندسة','Quiz géométrie','Geometry quiz')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewGeo,[],'📐')">
   <div class="lt">📐 ${T3('درس الهندسة الشامل','Géométrie complète : périmètre, aire, volume','Complete geometry lesson')}</div>
   <div class="ls">${T3('محيط • مساحة • حجم — شرح موسع بثلاث لغات مع النطق','périmètre • aire • volume — leçon détaillée audio en 3 langues','perimeter • area • volume — detailed lesson, 3-language audio')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['geo5'],'📐')">
   <div class="lt">🎯 ${T3('اختبار الهندسة — المستوى 1','Quiz géométrie — niveau 1','Geometry quiz — level 1')}</div>
   <div class="ls">5 ${T3('أسئلة تدريجية بشروحات مفصلة','questions progressives détaillées','progressive detailed questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['geo8'],'📐')">
   <div class="lt">🎯 ${T3('اختبار الهندسة — المستوى 2','Quiz géométrie — niveau 2','Geometry quiz — level 2')}</div>
   <div class="ls">8 ${T3('أسئلة — تطبيقات الحياة اليومية','questions — applications concrètes','questions — real-life applications')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['geo10'],'📐')">
   <div class="lt">🎯 ${T3('اختبار الهندسة — الشامل','Évaluation géométrie complète','Complete geometry evaluation')}</div>
   <div class="ls">10 ${T3('أسئلة تشمل كل القوانين والتحويلات','questions sur toutes les formules et conversions','questions covering all formulas and conversions')}</div></div>`;
  show(html);
  fabVis(false);
};
window.viewM4Theory=function(){
  const ar=LANG==='ar';
  let h='<div style="padding:6px;font-size:.9rem">';
  const H2=(e,t)=>'<div style="font-weight:800;color:var(--gold);margin:12px 0 4px;font-size:1rem">'+e+' '+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">'+c+'</div>';
  const step=(n,t)=>'<div>'+n+' '+t+'</div>';

  h+=H2('📐','Périmètre — '+(ar?'المحيط':'le périmètre'));
  h+=card('<b>'+(ar?'ما هو؟':'Qu’est-ce ?')+'</b> '+(ar?'طول الحدود الخارجية للشكل — كأنك تمشي حول سياج حقل وتقيس المسافة':'la longueur du contour — comme marcher autour d’une clôture')+'<br><br>'+
   '<table class="mini" dir="ltr" style="font-size:.82rem;margin:0 auto;text-align:left">'+
   '<tr><td>carré</td><td>P = 4 × c</td></tr>'+
   '<tr><td>rectangle</td><td>P = (L + l) × 2</td></tr>'+
   '<tr><td>cercle</td><td>P = 2 × π × r</td></tr></table><br>'+
   '<b>'+(ar?'مثال 1 — مربع':'Exemple 1 — carré')+':</b> c = 5 cm<br>'+step('','P = 4 × 5 = <b>20 cm</b>')+
   '<br><b>'+(ar?'مثال 2 — مستطيل':'Exemple 2 — rectangle')+':</b> 8 × 3 cm<br>'+
   step('1️⃣','8 + 3 = 11')+step('2️⃣','11 × 2 = <b>22 cm</b> ⚠️ '+(ar?'لا تنسَ ×2':'n’oublie pas × 2'))+
   '<br><b>'+(ar?'مثال 3 — دائرة':'Exemple 3 — cercle')+':</b> r = 5 cm, π ≈ 3,14<br>'+
   step('','2 × 3,14 × 5 = <b>31,4 cm</b>')+
   '📌 '+(ar?'انتبه: نصف القطر r وليس القطر! إن أعطاك القطر اقسمه على 2':'attention : r = rayon ! Si on donne le diamètre, divise par 2'));

  h+=H2('🟦','Aire — '+(ar?'المساحة':'l’aire'));
  h+=card('<b>'+(ar?'ما هي؟':'Qu’est-ce ?')+'</b> '+(ar?'مساحة السطح الداخلي — وحدتها دائماً مربعة cm²':'la surface intérieure — unité toujours cm²')+'<br><br>'+
   '<table class="mini" dir="ltr" style="font-size:.82rem;margin:0 auto;text-align:left">'+
   '<tr><td>carré</td><td>A = c × c</td></tr>'+
   '<tr><td>rectangle</td><td>A = L × l</td></tr>'+
   '<tr><td>triangle</td><td>A = (b × h) ÷ 2</td></tr>'+
   '<tr><td>disque</td><td>A = π × r × r</td></tr></table><br>'+
   '<b>'+(ar?'مثال — مثلث':'Exemple — triangle')+':</b> '+(ar?'قاعدة 10 وارتفاع 6':'base 10, hauteur 6')+'<br>'+
   step('1️⃣','10 × 6 = 60')+step('2️⃣','60 ÷ 2 = <b>30 cm²</b> ⚠️ '+(ar?'المثلث نصف المستطيل — ÷2 إجبارية!':'le triangle = la moitié — ÷ 2 obligatoire !'))+
   '<br><b>'+(ar?'مثال — دائرة':'Exemple — disque')+':</b> r = 3<br>'+step('','3,14 × 3 × 3 = <b>28,26 cm²</b>')+
   '📌 '+(ar?'خطأ شائع: كتابة cm بدل cm² — المساحة مربعة دائماً':'erreur : cm au lieu de cm²'));

  h+=H2('📦','Volume — '+(ar?'الحجم':'le volume'));
  h+=card('<b>'+(ar?'ما هو؟':'Qu’est-ce ?')+'</b> '+(ar?'ما يتسع داخل الشكل ثلاثي الأبعاد — الوحدة مكعبة cm³':'l’espace à l’intérieur d’un solide — unité cm³')+'<br><br>'+
   '<table class="mini" dir="ltr" style="font-size:.82rem;margin:0 auto;text-align:left">'+
   '<tr><td>cube</td><td>V = c × c × c</td></tr>'+
   '<tr><td>pavé</td><td>V = L × l × h</td></tr></table><br>'+
   '<b>'+(ar?'مثال':'Exemple')+':</b> '+(ar?'صندوق 5×4×2':'une caisse 5 × 4 × 2')+'<br>'+step('','5 × 4 × 2 = <b>40 cm³</b>')+
   '<br>📌 <b>'+(ar?'مهم للمصنع':'important en usine')+':</b> 1 L = 1 dm³ = 1 000 cm³');

  h+=H2('📏','Pythagore — '+(ar?'فيثاغورس':'Pythagore'));
  h+=card('<b>'+(ar?'متى نستخدمه؟':'Quand ?')+'</b> '+(ar?'في المثلث <b>القائم</b> فقط — لإيجاد ضلع مجهول':'uniquement dans un triangle rectangle')+'<br><br>'+
   '<span dir="ltr" style="font-size:1rem"><b>c² = a² + b²</b></span> ('+(ar?'c = الوتر — أطول ضلع مقابل الزاوية القائمة':'c = hypoténuse')+')<br><br>'+
   '<b>'+(ar?'مثال 1 — إيجاد الوتر':'Exemple 1 — hypoténuse')+':</b> a=3, b=4<br>'+
   step('1️⃣','3² + 4² = 9 + 16 = 25')+step('2️⃣','√25 = <b>5</b>')+
   '<br><b>'+(ar?'مثال 2 — إيجاد ضلع':'Exemple 2 — un côté')+':</b> '+(ar?'وتر 13 وضلع 5':'hypoténuse 13, côté 5')+'<br>'+
   step('1️⃣','13² − 5² = 169 − 25 = 144 ⚠️ '+(ar?'نطرح هنا!':'on soustrait ici !'))+
   step('2️⃣','√144 = <b>12</b>')+
   '📌 '+(ar?'احفظ الثلاثيتين: 3-4-5 و 5-12-13 — تتكرر كثيراً في الامتحان':'retiens 3-4-5 et 5-12-13 — très fréquent à l’examen'));
  h+='</div>';
  document.getElementById('root').innerHTML=h;
  fabVis(false);
};
window.M4Q=M4Q;
window.startM4Quiz=function(){
  const qs=M4Q.slice().sort(()=>Math.random()-0.5);
  window.__m4={qs,idx:0,score:0};
  nav(renderM4Q,[],'🎯');
};
window.renderM4Q=function(){
  const qz=window.__m4, q=qz.qs[qz.idx];
  const letters=['A','B','C','D'];
  let html='<div style="max-width:520px;margin:0 auto;padding:4px">';
  html+=`<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
    <span style="background:var(--gold);color:#1a1a2e;font-weight:800;border-radius:20px;padding:4px 14px;font-size:.95rem">${LANG==='ar'?'سؤال':'Q'} ${qz.idx+1} / ${qz.qs.length}</span>
    <span style="font-size:.95rem;color:var(--gold);font-weight:700">${LANG==='ar'?'🎓 امتحان':'🎓 Examen'}</span></div>`;
  html+=`<div style="background:#2e3552;border-radius:12px;height:10px;overflow:hidden;margin-bottom:14px"><div style="background:linear-gradient(90deg,#ffd54a,#ffb74a);height:100%;width:${qz.idx/qz.qs.length*100}%;transition:width .4s"></div></div>`;
  html+=`<div style="background:var(--card2);border-right:4px solid var(--gold);border-radius:14px;padding:18px 16px;font-size:1.2rem;font-weight:700;line-height:1.9;margin-bottom:16px;position:relative">${q.q[LANG]||q.q.ar}<button onclick="event.stopPropagation();speak((window.__m4.qs[window.__m4.idx].q.fr||'').replace(/<[^>]*>/g,''),'fr')" style="float:left;background:var(--gold);border:none;border-radius:10px;font-size:1.1rem;padding:4px 8px;cursor:pointer;margin-left:8px;margin-bottom:4px" title="Écouter">🔊</button></div>`;
  html+='<div id="m4Opts">'+q.opts.map((o,i)=>`<button onclick="m4Pick(${i})" style="display:flex;align-items:center;width:100%;text-align:start;background:var(--card2);border:2px solid #3a4160;border-radius:14px;padding:15px 14px;margin-bottom:10px;font-size:1.15rem;font-weight:600;color:inherit;cursor:pointer;transition:border-color .15s"><span style="background:var(--gold);color:#1a1a2e;font-weight:800;border-radius:8px;min-width:34px;height:34px;display:flex;align-items:center;justify-content:center;margin-inline-end:12px;font-size:1.05rem">${letters[i]}</span><span>${o}</span></button>`).join('')+'</div>';
  html+=`<button class="btn" style="background:#e08c2e;font-size:1.05rem;padding:11px" onclick="m4HintShow()">💡 ${LANG==='ar'?'تلميح':'Indice'}</button>`;
  html+='<div id="m4Feed"></div></div>';
  document.getElementById('root').innerHTML=html;
  fabVis(false);
};
window.m4HintShow=function(){
  const q=window.__m4.qs[window.__m4.idx];
  const d=document.getElementById('m4Feed');
  if(d)d.innerHTML=`<div style="background:#4a3b1c;border:2px solid #e08c2e;border-radius:14px;padding:14px;margin:10px 0;font-size:1.05rem;line-height:1.9">💡 <b>${LANG==='ar'?'تلميح':'Indice'} :</b> ${q.hint[LANG]||q.hint.ar}</div>`;
};
window.m4Pick=function(i){
  const qz=window.__m4, q=qz.qs[qz.idx];
  const wrap=document.getElementById('m4Opts');
  const btns=wrap.querySelectorAll('button');
  btns.forEach(b=>{b.disabled=true;});
  const ok=i===q.correct;
  if(ok)qz.score++;
  btns[q.correct].style.borderColor='#4caf50';
  btns[q.correct].style.background='#1e4620';
  if(!ok){btns[i].style.borderColor='#f44336';btns[i].style.background='#5a2323';}
  document.getElementById('m4Feed').innerHTML=
   `<div style="text-align:center;font-size:3.4rem;margin:8px 0;animation:popm4 .5s ease">${ok?'👏':'😢'}</div>`+
   `<div style="text-align:center;font-weight:800;font-size:1.15rem;margin-bottom:6px;color:${ok?'#7ddf8a':'#ff9a9a'}">${ok?(LANG==='ar'?'أحسنت! إجابة صحيحة':'Bravo !'):(LANG==='ar'?'إجابة خاطئة — الصحيح موسوم بالأخضر':'Mauvaise réponse')}</div>`+
   `<div style="background:${ok?'#16351a':'#42201f'};border:2px solid ${ok?'#4caf50':'#f44336'};border-radius:14px;padding:14px;margin:8px 0;font-size:1.02rem;line-height:2" dir="${LANG==='ar'?'rtl':'ltr'}"><b>${LANG==='ar'?'📖 الشرح':'📖 Explication'} :</b><br>${LANG==='ar'&&typeof sdBdi==='function'?sdBdi(q.expl[LANG]||q.expl.ar):(q.expl[LANG]||q.expl.ar)}</div>`+
   `<button class="btn" style="font-size:1.15rem;padding:14px;font-weight:800" onclick="m4Next()">${qz.idx+1<qz.qs.length?(LANG==='ar'?'السؤال التالي ←':'Question suivante →'):(LANG==='ar'?'🏁 النتيجة النهائية':'🏁 Résultat final')}</button>
    <style>@keyframes popm4{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.25)}100%{transform:scale(1);opacity:1}}</style>`;
  if(typeof tone==='function')tone(ok?880:220,0,0.15,ok?'sine':'sawtooth',0.1);
};
window.m4Next=function(){
  const qz=window.__m4;
  qz.idx++;
  if(qz.idx>=qz.qs.length){
    const pct=Math.round(qz.score/qz.qs.length*100);
    document.getElementById('root').innerHTML=`<div style="text-align:center;padding:30px 10px">
     <div style="font-size:3rem">${pct>=80?'🏆':pct>=50?'💪':'📚'}</div>
     <div style="font-size:1.4rem;font-weight:800;margin:8px 0">${qz.score}/${qz.qs.length} — ${pct}%</div>
     <button class="btn" onclick="startM4Quiz()">🔄 ${T3('إعادة','Recommencer','Retry')}</button>
     <button class="btn" style="background:#555;margin-top:6px" onclick="viewM4Menu()">← Menu</button></div>`;
    return;
  }
  renderM4Q();
};
})();
