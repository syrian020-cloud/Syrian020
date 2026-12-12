/* prop.js — Leçon Proportionnalité — théorie, exemples, quiz, exercices.
 * Uses globals: LANG, show, nav, tone, reactCorrect, reactWrong, speak. */
(function(){
'use strict';

const PS = {
  propLesson: {ar:'📊 التناسبية', fr:'📊 Proportionnalité', en:'📊 Proportionality'},
  pTheory:    {ar:'📖 الدرس', fr:'📖 Théorie', en:'📖 Theory'},
  pVocab:     {ar:'📇 المفردات', fr:'📇 Vocabulaire', en:'📇 Vocabulary'},
  pEx:        {ar:'📝 الأمثلة', fr:'📝 Exemples', en:'📝 Examples'},
  pQuiz:      {ar:'🎯 الاختبار', fr:'🎯 Quiz d’examen', en:'🎯 Exam Quiz'},
  pCalc:      {ar:'✏️ تمارين حسابية', fr:'✏️ Exercices de calcul', en:'✏️ Calculation exercises'},
  pCheck:     {ar:'تحقق', fr:'Vérifier', en:'Check'},
  pNext:      {ar:'التالي', fr:'Suivant', en:'Next'},
  pScore:     {ar:'النقاط', fr:'Score', en:'Score'},
  pCorrect:   {ar:'صحيح!', fr:'Correct !', en:'Correct!'},
  pWrong:     {ar:'خطأ', fr:'Faux', en:'Wrong'},
  pResult:    {ar:'النتيجة', fr:'Résultat', en:'Result'},
  pClear:     {ar:'مسح', fr:'Effacer', en:'Clear'},
};
function PC(k){ return (PS[k] && PS[k][LANG]) || k; }
function fmtP(x){
  const r = Math.round(x*100)/100;
  return String(r).replace('.', ',');
}
function LTRP(inner){ return '<span dir="ltr" style="unicode-bidi:isolate;display:inline-block">'+inner+'</span>'; }

/* ================= THEORY ================= */
window.viewPropTheory = function(){
  const H = (emoji, t)=>`<div style="font-weight:800;color:var(--gold);margin:14px 0 6px;font-size:1rem">${emoji} ${t}</div>`;
  const tr = (fr,ar,en)=>{
    if(LANG==='ar') return `<div class="ar-t" style="font-size:.92rem">${ar}</div><div class="fr-t" style="font-size:.82rem">${fr}</div><div class="en-t" style="font-size:.78rem">${en}</div>`;
    if(LANG==='fr') return `<div class="fr-t">${fr}</div><div class="ar-l" style="font-size:.82rem">${ar}</div><div class="en-t" style="font-size:.78rem">${en}</div>`;
    return `<div class="en-t" style="font-size:.92rem;color:var(--text-primary)">${en}</div><div class="fr-t" style="font-size:.82rem">${fr}</div><div class="ar-l" style="font-size:.78rem">${ar}</div>`;
  };
  const ptable = (top, bot, extra)=>`<table class="mini" dir="ltr" style="margin:6px auto;text-align:center"><tr><th></th>${top.map(()=>'').join('')}</tr>
   <tr><td style="font-weight:700;color:var(--text2);font-size:.78rem">${LANG==='ar'?'السطر العلوي':LANG==='fr'?'Haut':'Top'}</td>${top.map(v=>`<td dir="ltr" style="font-weight:800">${v}</td>`).join('')}</tr>
   <tr><td style="font-weight:700;color:var(--text2);font-size:.78rem">${LANG==='ar'?'السطر السفلي':LANG==='fr'?'Bas':'Bottom'}</td>${bot.map(v=>`<td dir="ltr" style="font-weight:800">${v}</td>`).join('')}</tr></table>${extra||''}`;
  const calc = (inner)=>`<div dir="ltr" style="background:var(--card2);border-radius:10px;padding:10px;margin:6px 0;text-align:center;font-size:.95rem;line-height:2">${inner}</div>`;

  let html = '<div class="card">';

  // I. définitions
  html += H('1️⃣', LANG==='ar'?'الكمية — Une grandeur':'Une grandeur — الكمية');
  html += tr('Une grandeur est une quantité mesurable ou comptable. Elle est souvent associée à une unité : euros, mètres, kilogrammes, nombre de pièces.',
             'الكمية هي شيء يمكن قياسه أو عدّه. غالباً ما ترتبط بوحدة قياس، مثل اليورو، المتر، الكيلوغرام، أو عدد القطع.',
             'A quantity is something that can be measured or counted. It is often associated with a unit: euros, metres, kilograms, or number of items.');
  html += `<div style="font-size:.85rem;color:var(--text2);margin-top:4px">${LANG==='ar'?'أمثلة: عدد الأذرع المصنّعة، عدد الأرجل، عدد الكابلات':LANG==='fr'?'Exemples : nombre de bras fabriqués, nombre de jambes, nombre de câbles':'Examples: number of arms manufactured, number of legs, number of cables'}</div>`;

  html += H('2️⃣', LANG==='ar'?'التناسبية — La proportionnalité':'La proportionnalité — التناسبية');
  html += tr("Deux grandeurs sont proportionnelles quand l'une s'obtient en multipliant l'autre par un même nombre non nul.",
             'تكون كميتان متناسبتين عندما نحصل على إحداهما بضرب الأخرى في العدد نفسه، بشرط ألا يكون صفراً.',
             'Two quantities are proportional when one is obtained by multiplying the other by the same non-zero number.');
  html += `<div style="font-size:.85rem;color:var(--text2);margin-top:4px">${LANG==='ar'?'مثال: لصناعة ذراع واحد نحتاج 6 كابلات — نضرب دائماً في 6':LANG==='fr'?'Exemple : pour fabriquer 1 bras, il faut 6 câbles — on multiplie toujours par 6':'Example: to manufacture 1 arm, we need 6 cables — we always multiply by 6'}</div>`;
  html += `<table class="mini" dir="ltr" style="margin:6px auto;text-align:center">
   <tr><td style="font-size:.78rem;color:var(--text2)">Bras</td><td style="font-weight:800">1</td><td style="font-weight:800">2</td><td style="font-weight:800">3</td><td style="font-weight:800">4</td></tr>
   <tr><td style="font-size:.78rem;color:var(--text2)">Câbles</td><td style="font-weight:800">6</td><td style="font-weight:800">12</td><td style="font-weight:800">18</td><td style="font-weight:800">24</td></tr></table>`;

  html += H('3️⃣', LANG==='ar'?'معامل التناسب — Le coefficient':'Le coefficient de proportionnalité — معامل التناسب');
  html += tr("C'est le nombre par lequel on multiplie les valeurs de la première ligne pour obtenir celles de la deuxième ligne.",
             'هو العدد الذي نضرب به قيم السطر الأول للحصول على قيم السطر الثاني.',
             'It is the number by which we multiply the values in the first row to obtain the values in the second row.');
  html += calc('5 × 4 = 20 → coefficient = <b style="color:var(--green)">4</b>');

  // II. les tableaux
  html += H('📊', LANG==='ar'?'جداول التناسبية — Les tableaux':'Les tableaux de proportionnalité — جداول التناسبية');
  html += tr("Dans un tableau de proportionnalité, on passe d'une ligne à l'autre en multipliant ou en divisant par le même nombre.",
             'في جدول التناسبية، ننتقل من سطر إلى آخر بالضرب أو القسمة في العدد نفسه.',
             'In a proportionality table, we move from one row to another by multiplying or dividing by the same number.');

  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">${LANG==='ar'?'الجدول الأول':'Tableau 1'}</div>`;
  html += ptable(['1','8','15'],['4','32','60']);
  html += tr('De haut en bas, on multiplie par 4. De bas en haut, on divise par 4.',
             'من الأعلى إلى الأسفل نضرب في 4. ومن الأسفل إلى الأعلى نقسم على 4.',
             'From top to bottom, we multiply by 4. From bottom to top, we divide by 4.');
  html += calc('1 × 4 = 4 &nbsp;•&nbsp; 8 × 4 = 32 &nbsp;•&nbsp; 15 × 4 = 60 &nbsp;→&nbsp; coefficient = <b style="color:var(--green)">4</b>');

  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">${LANG==='ar'?'الجدول الثاني':'Tableau 2'}</div>`;
  html += ptable(['5','7','9'],['40','56','72']);
  html += tr('De haut en bas, on multiplie par 8.',
             'من الأعلى إلى الأسفل نضرب في 8.',
             'From top to bottom, we multiply by 8.');
  html += calc('5 × 8 = 40 &nbsp;•&nbsp; 7 × 8 = 56 &nbsp;•&nbsp; 9 × 8 = 72 &nbsp;→&nbsp; coefficient = <b style="color:var(--green)">8</b>');

  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">${LANG==='ar'?'الجدول الثالث':'Tableau 3'}</div>`;
  html += ptable(['21','33','54'],['7','11','18']);
  html += tr('De bas en haut, on multiplie par 3. De haut en bas, on divise par 3.',
             'من الأسفل إلى الأعلى نضرب في 3. ومن الأعلى إلى الأسفل نقسم على 3.',
             'From bottom to top, we multiply by 3. From top to bottom, we divide by 3.');
  html += calc('7 × 3 = 21 &nbsp;•&nbsp; 11 × 3 = 33 &nbsp;•&nbsp; 18 × 3 = 54<br>21 ÷ 3 = 7 &nbsp;•&nbsp; 33 ÷ 3 = 11 &nbsp;•&nbsp; 54 ÷ 3 = 18');
  html += `<div style="font-size:.85rem;color:var(--gold);margin-top:4px">${LANG==='ar'?'معامل التناسب من الأعلى إلى الأسفل:':LANG==='fr'?'Coefficient de haut en bas :':'Coefficient top to bottom:'} <span dir="ltr" style="unicode-bidi:isolate">1/3 ≈ 0,333</span></div>`;

  // III. produit en croix
  html += H('✖️', LANG==='ar'?'الضرب التبادلي — Le produit en croix':'Le produit en croix — الضرب التبادلي');
  html += tr('Le produit en croix permet de trouver une valeur inconnue dans un tableau de proportionnalité.',
             'الضرب التبادلي يسمح بإيجاد قيمة مجهولة في جدول التناسبية.',
             'Cross multiplication allows us to find an unknown value in a proportionality table.');
  html += ptable(['42','72'],['?','24']);
  html += `<div style="font-size:.85rem;color:var(--text2)">${LANG==='ar'?'نريد إيجاد العدد المجهول:':LANG==='fr'?'On cherche la valeur manquante :':'We want the missing value:'}</div>`;
  html += calc((LANG==='ar'?'الخطوة 1 — نضرب:':'Étape 1 — multiplier:')+' 42 × 24 = <b>1008</b><br>'+(LANG==='ar'?'الخطوة 2 — نقسم:':'Étape 2 — diviser:')+' 1008 ÷ 72 = <b style="color:var(--green)">x = 14</b>');

  // IV. règles à mémoriser
  html += H('📌', LANG==='ar'?'القواعد التي يجب حفظها':'Les règles à mémoriser');
  html += `<div style="font-size:.9rem;line-height:2.1">
   <div>🔽 ${LANG==='ar'?'من الأعلى إلى الأسفل: نضرب بمعامل التناسب':LANG==='fr'?'De haut en bas : multiplier par le coefficient':'Top to bottom: multiply by the coefficient'}</div>
   <div>🔼 ${LANG==='ar'?'من الأسفل إلى الأعلى: نقسم على معامل التناسب':LANG==='fr'?'De bas en haut : diviser par le coefficient':'Bottom to top: divide by the coefficient'}</div>
   <div>✖️ ${LANG==='ar'?'في الضرب التبادلي: نضرب قطرياً، ثم نقسم':LANG==='fr'?'Pour le produit en croix : multiplier en diagonale, puis diviser':'For cross multiplication: multiply diagonally, then divide'}</div></div>`;

  // revision exercises 2.1-2.15
  html += H('📚', LANG==='ar'?'مراجعة شاملة — تمارين محلولة':'Révision — exercices résolus');
  const rex = (t, lines)=>{
    let h = `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0">`;
    h += `<div style="font-weight:800;color:var(--gold);font-size:.9rem;margin-bottom:4px">${t}</div>`;
    h += lines.map(l=>`<div dir="ltr" style="font-size:.85rem;line-height:1.9;text-align:left">${l}</div>`).join('');
    return h + '</div>';
  };
  html += rex('2.1 — '+(LANG==='ar'?'هل الجدول تناسبية؟':'Tableau de proportionnalité ?'),
   ['x: 3 | 1,5 | 2,1 | 6,5','y: 2,1 | 1,05 | 1,47 | 4,55','2,1÷3 = 1,05÷1,5 = 1,47÷2,1 = 4,55÷6,5 = <b>0,7</b>','→ <b style="color:var(--green)">OUI</b> — coefficient = 0,7']);
  html += rex('2.2 — '+(LANG==='ar'?'إكمال الجدول':'Compléter le tableau'),
   ['x: 2 | 1 | ?','y: 7,2 | ? | 55,8','coefficient: 7,2 ÷ 2 = <b>3,6</b>','y(x=1) = 1 × 3,6 = <b style="color:var(--green)">3,6</b>','x(y=55,8) = 55,8 ÷ 3,6 = <b style="color:var(--green)">15,5</b>']);
  html += rex('2.3 — '+(LANG==='ar'?'التكلفة بالساعة':'Coût et temps'),
   ['2 h → 112 € → 1 h = 112 ÷ 2 = <b>56 €/h</b>','98 € → 98 ÷ 56 = 1,75 h = <b style="color:var(--green)">1 h 45 min</b>','4 h 30 = 4,5 h → 4,5 × 56 = <b style="color:var(--green)">252 €</b>','3 h 30 = 3,5 h → 3,5 × 56 = <b style="color:var(--green)">196 €</b>']);
  html += rex('2.4 — '+(LANG==='ar'?'مقارنة الأسعار':'Comparaison des prix'),
   ['pack 1: 2,19 € ÷ 6 = <b>0,365 €</b>/pièce','pack 2: 8,39 € ÷ 24 ≈ <b>0,3496 €</b>/pièce','→ NON proportionnels — '+(LANG==='ar'?'العلبة الثانية أرخص':'le 2e pack est moins cher')]);
  html += rex('2.5 — '+(LANG==='ar'?'مقياس الخريطة':'Échelle de la carte'),
   ['2 450 m = 245 000 cm','245 000 ÷ 4,9 = 50 000','→ '+(LANG==='ar'?'المقياس':'échelle')+' <b style="color:var(--green)">1/50 000</b> (1 cm = 500 m)']);
  html += rex('2.6 — '+(LANG==='ar'?'السرعة والمسافة والمدة':'Vitesse, distance, durée'),
   ['180 km en 1,5 h → V = 180 ÷ 1,5 = <b>120 km/h</b>','D(2,5 h) = 120 × 2,5 = <b style="color:var(--green)">300 km</b>','T(90 km) = 90 ÷ 120 = 0,75 h = <b style="color:var(--green)">45 min</b>']);
  html += rex('2.7 — '+(LANG==='ar'?'تقسيم المكافأة':'Partage de la prime'),
   ['2 400 € ÷ 120 h = <b>20 €/h</b>','Alex 58×20 = 1 160 € • Bella 17×20 = 340 €','Céline 19×20 = 380 € • Dris 26×20 = 520 €','total = <b style="color:var(--green)">2 400 €</b> ✓']);
  html += rex('2.8 — '+(LANG==='ar'?'زيادة ثم تخفيض 10%':'Augmentation puis réduction de 10 %'),
   ['115 € × 1,10 = 126,50 €','126,50 € × 0,90 = <b style="color:var(--green)">113,85 €</b>','⚠️ '+(LANG==='ar'?'زيادة ثم تخفيض 10% لا تعيد للسعر الأصلي!':'+10 % puis −10 % ne revient pas au prix initial !')]);
  html += rex('2.9 — '+(LANG==='ar'?'ضرب تبادلي: تفاح':'Produit en croix : pommes'),
   ['3 kg → 7,50 € — 5 kg → x','x = (5 × 7,50) ÷ 3 = 37,50 ÷ 3 = <b style="color:var(--green)">12,50 €</b>']);
  html += rex('2.10 — '+(LANG==='ar'?'تخفيض 15% على قميص':'Réduction de 15 %'),
   ['80 € × 15/100 = 12 €','80 − 12 = <b style="color:var(--green)">68 €</b>']);
  html += rex('2.11 — '+(LANG==='ar'?'زيادة راتب 8%':'Augmentation de 8 %'),
   ['1 500 × 0,08 = 120 €','1 500 × 1,08 = <b style="color:var(--green)">1 620 €</b>']);
  html += rex('2.12 — '+(LANG==='ar'?'إكمال جدول ×4':'Compléter × 4'),
   ['x: 2 | 4 | 6 | 10','y: 8 | <b>16</b> | <b>24</b> | <b>40</b>','coefficient: 8 ÷ 2 = <b style="color:var(--green)">4</b>']);
  html += rex('2.13 — '+(LANG==='ar'?'شاحنة 240 km':'Camion 240 km'),
   ['V = 240 ÷ 3 = <b>80 km/h</b>','D(5 h) = 80 × 5 = <b style="color:var(--green)">400 km</b>','T(120 km) = 120 ÷ 80 = 1,5 h = <b style="color:var(--green)">1 h 30</b>']);
  html += rex('2.14 — '+(LANG==='ar'?'وصفة الكعكة':'Recette du gâteau'),
   ['4 → 8 personnes : coefficient = 8 ÷ 4 = <b>2</b>','farine 200→400 g • sucre 100→200 g','beurre 80→160 g • œufs 2→4']);
  html += rex('2.15 — '+(LANG==='ar'?'تحويل الساعات لدقائق':'Conversion de durées'),
   ['1 h = 60 min • 1,5 h = 90 min • 2 h = 120 min','2,5 h = 150 min • 3,25 h = 195 min']);
  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">📌 ${LANG==='ar'?'جدول اختيار العملية':'Choisir la bonne opération'}</div>`;
  html += `<table class="mini" style="margin:4px auto;font-size:.8rem">
   <tr><td>${LANG==='ar'?'السعر الإجمالي':'Prix total'}</td><td dir="ltr">${LANG==='ar'?'الكمية × سعر الوحدة':'quantité × prix unitaire'}</td></tr>
   <tr><td>${LANG==='ar'?'سعر الوحدة':'Prix unitaire'}</td><td dir="ltr">${LANG==='ar'?'السعر ÷ الكمية':'prix ÷ quantité'}</td></tr>
   <tr><td>${LANG==='ar'?'النسبة المئوية':'Pourcentage'}</td><td dir="ltr">${LANG==='ar'?'السعر × النسبة ÷ 100':'prix × taux ÷ 100'}</td></tr>
   <tr><td>${LANG==='ar'?'الزيادة':'Augmentation'}</td><td dir="ltr">× (1 + t/100)</td></tr>
   <tr><td>${LANG==='ar'?'التخفيض':'Réduction'}</td><td dir="ltr">× (1 − t/100)</td></tr>
   <tr><td>${LANG==='ar'?'السرعة':'Vitesse'}</td><td dir="ltr">D ÷ T</td></tr>
   <tr><td>${LANG==='ar'?'المسافة':'Distance'}</td><td dir="ltr">V × T</td></tr>
   <tr><td>${LANG==='ar'?'المدة':'Durée'}</td><td dir="ltr">D ÷ V</td></tr>
   <tr><td>${LANG==='ar'?'إكمال جدول':'Compléter un tableau'}</td><td dir="ltr">${LANG==='ar'?'المعامل أو الضرب التبادلي':'coefficient ou produit en croix'}</td></tr></table>`;
  html += `<table class="mini" dir="ltr" style="margin:4px auto;text-align:center;font-size:.82rem">
   <tr><td>+5 %</td><td>+10 %</td><td>+20 %</td><td>−5 %</td><td>−10 %</td><td>−20 %</td></tr>
   <tr><td>× 1,05</td><td>× 1,10</td><td>× 1,20</td><td>× 0,95</td><td>× 0,90</td><td>× 0,80</td></tr></table>`;

  // coefficient multiplicateur lesson
  html += H('📈', LANG==='ar'?'معامل الضرب — Coefficient multiplicateur':'Le coefficient multiplicateur');
  html += `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   <div dir="ltr" style="text-align:left"><b>${LANG==='ar'?'زيادة':'Augmentation'} :</b> CM = 1 + t/100 &nbsp;(ex: +10 % → <b>1,10</b>)</div>
   <div dir="ltr" style="text-align:left"><b>${LANG==='ar'?'تخفيض':'Diminution'} :</b> CM = 1 − t/100 &nbsp;(ex: −10 % → <b>0,90</b>)</div>
   <div dir="ltr" style="text-align:left"><b>CM</b> = Prix final ÷ Prix initial</div>
   <div dir="ltr" style="text-align:left"><b>Taux</b> = (CM − 1) × 100</div></div>`;
  html += `<div style="font-weight:700;margin:6px 0 2px;font-size:.9rem">✅ ${LANG==='ar'?'تصحيح التمارين الستة — معامل الضرب من السعرين':'Correction — CM à partir des prix'}</div>`;
  html += `<table class="mini" dir="ltr" style="text-align:center;font-size:.8rem;margin:4px auto">
   <tr><td>120 → 162 €</td><td>1,35</td><td style="color:var(--green)">+35 %</td></tr>
   <tr><td>37 → 29,60 €</td><td>0,80</td><td style="color:var(--red,#e66)">−20 %</td></tr>
   <tr><td>1 100 → 935 €</td><td>0,85</td><td style="color:var(--red,#e66)">−15 %</td></tr>
   <tr><td>259 → 277,13 €</td><td>1,07</td><td style="color:var(--green)">+7 %</td></tr>
   <tr><td>60 → 63,30 €</td><td>1,055</td><td style="color:var(--green)">+5,5 %</td></tr>
   <tr><td>1 580 → 1 382,50 €</td><td>0,875</td><td style="color:var(--red,#e66)">−12,5 %</td></tr></table>`;
  const cmexp = (t,l)=>'<div dir="ltr" style="font-size:.83rem;line-height:1.9;text-align:left;background:var(--card2);border-radius:8px;padding:8px;margin:6px 0"><b style="color:var(--gold)">'+t+'</b><br>'+l+'</div>';
  html += cmexp('1. +35 %','162 ÷ 120 = 1,35 → (1,35 − 1) × 100 = 35 %');
  html += cmexp('2. −20 %','29,60 ÷ 37 = 0,80 → (1 − 0,80) × 100 = 20 %');
  html += cmexp('3. −15 %','935 ÷ 1 100 = 0,85 → (1 − 0,85) × 100 = 15 %');
  html += cmexp('4. +7 %','277,13 ÷ 259 = 1,07 → (1,07 − 1) × 100 = 7 %');
  html += cmexp('5. +5,5 %','63,30 ÷ 60 = 1,055 → (1,055 − 1) × 100 = 5,5 %');
  html += cmexp('6. −12,5 %','1 382,50 ÷ 1 580 = 0,875 → (1 − 0,875) × 100 = 12,5 % — ⚠️ 0,876 est FAUX');
  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">💶 ${LANG==='ar'?'الجدول الأول — إيجاد السعر النهائي':'Trouver le prix final'}</div>`;
  html += `<div dir="ltr" style="text-align:left;font-size:.83rem;margin-bottom:2px"><b>Prix final = Prix initial × CM</b></div>`;
  html += `<table class="mini" dir="ltr" style="text-align:center;font-size:.78rem;margin:4px auto">
   <tr><td>+10 %</td><td>× 1,10</td><td>120 €</td><td><b>132 €</b></td></tr>
   <tr><td>−30 %</td><td>× 0,70</td><td>120 €</td><td><b>84 €</b></td></tr>
   <tr><td>+20 %</td><td>× 1,20</td><td>1 030 €</td><td><b>1 236 €</b></td></tr>
   <tr><td>−8 %</td><td>× 0,92</td><td>346 €</td><td><b>318,32 €</b></td></tr>
   <tr><td>+5,5 %</td><td>× 1,055</td><td>54 €</td><td><b>56,97 €</b></td></tr>
   <tr><td>−13,5 %</td><td>× 0,865</td><td>252,59 €</td><td><b>≈ 218,49 €</b></td></tr></table>`;
  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">🔍 ${LANG==='ar'?'الجدول الثاني — إيجاد السعر الأصلي':'Retrouver le prix initial'}</div>`;
  html += `<div dir="ltr" style="text-align:left;font-size:.83rem;margin-bottom:2px"><b>Prix initial = Prix final ÷ CM</b></div>`;
  html += `<table class="mini" dir="ltr" style="text-align:center;font-size:.78rem;margin:4px auto">
   <tr><td>+10 %</td><td>× 1,10</td><td>325 €</td><td><b>≈ 295,45 €</b></td></tr>
   <tr><td>−30 %</td><td>× 0,70</td><td>44,10 €</td><td><b>63 €</b></td></tr>
   <tr><td>+5,5 %</td><td>× 1,055</td><td>3 220,80 €</td><td><b>≈ 3 052,89 €</b></td></tr>
   <tr><td>−8 %</td><td>× 0,92</td><td>420,44 €</td><td><b>457 €</b></td></tr></table>`;
  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">📌 ${LANG==='ar'?'القواعد الثلاث':'Les trois règles'}</div>`;
  html += `<table class="mini" dir="ltr" style="font-size:.83rem;margin:4px auto;text-align:left">
   <tr><td>Prix final</td><td>= Prix initial × CM</td></tr>
   <tr><td>Prix initial</td><td>= Prix final ÷ CM</td></tr>
   <tr><td>CM</td><td>= Prix final ÷ Prix initial</td></tr></table>`;
  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">📌 ${LANG==='ar'?'جدول الحفظ الكامل':'Tableau à mémoriser'}</div>`;
  html += `<table class="mini" dir="ltr" style="text-align:center;font-size:.82rem;margin:4px auto">
   <tr><td>${LANG==='ar'?'النسبة':'taux'}</td><td>+5%</td><td>+7%</td><td>+8%</td><td>+10%</td><td>+12,5%</td><td>+13,5%</td><td>+15%</td><td>+20%</td><td>+25%</td><td>+30%</td><td>+50%</td></tr>
   <tr><td>${LANG==='ar'?'زيادة':'augm.'}</td><td>1,05</td><td>1,07</td><td>1,08</td><td>1,10</td><td>1,125</td><td>1,135</td><td>1,15</td><td>1,20</td><td>1,25</td><td>1,30</td><td>1,50</td></tr>
   <tr><td>${LANG==='ar'?'تخفيض':'remise'}</td><td>0,95</td><td>0,93</td><td>0,92</td><td>0,90</td><td>0,875</td><td>0,865</td><td>0,85</td><td>0,80</td><td>0,75</td><td>0,70</td><td>0,50</td></tr></table>`;
  html += `<div style="background:var(--goldbg);border:1px solid var(--gold);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   💡 ${LANG==='ar'?'ملاحظة مهمة للامتحان: عندما تكون النتيجة فيها أكثر من رقمين بعد الفاصلة، قرّبها إلى أقرب سنتيم (deux chiffres après la virgule).':'Examen : arrondis au centime (deux chiffres après la virgule) sauf indication contraire.'}<br>
   ⚠️ 1,20 = +20 % &nbsp;•&nbsp; 0,80 = −20 % — ${LANG==='ar'?'لا تخلط بينهما!':'ne les confonds pas !'}</div>`;
  html += `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0;font-size:.83rem;line-height:2">
   🇫🇷 Une augmentation signifie que le prix augmente.<br>🇸🇾 ${LANG==='ar'?'الزيادة تعني أن السعر يرتفع':'الزيادة تعني أن السعر يرتفع'}<br>
   🇫🇷 Une diminution signifie que le prix baisse.<br>🇸🇾 ${LANG==='ar'?'التخفيض يعني أن السعر ينخفض':'التخفيض يعني أن السعر ينخفض'}<br>
   🇫🇷 CM = prix final ÷ prix initial.<br>🇸🇾 ${LANG==='ar'?'معامل الضرب = السعر النهائي ÷ السعر الأصلي':'معامل الضرب = السعر النهائي ÷ السعر الأصلي'}</div>`;

  // remises + augmentations corrected tables
  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">📉 ${LANG==='ar'?'التخفيضات — قيمة التخفيض ثم السعر النهائي':'Remises — valeur puis prix final'}</div>`;
  html += `<div dir="ltr" style="text-align:left;font-size:.8rem;margin-bottom:2px">remise = prix × t/100 &nbsp;•&nbsp; prix final = prix − remise</div>`;
  html += `<table class="mini" dir="ltr" style="text-align:center;font-size:.78rem;margin:4px auto">
   <tr><td>taux</td><td>prix</td><td>remise</td><td>prix final</td></tr>
   <tr><td>40 %</td><td>120 €</td><td>48 €</td><td><b>72 €</b></td></tr>
   <tr><td>1 %</td><td>50 €</td><td>0,50 €</td><td><b>49,50 €</b></td></tr>
   <tr><td>8 %</td><td>154 €</td><td>12,32 €</td><td><b>141,68 €</b></td></tr>
   <tr><td>12,5 %</td><td>92 €</td><td>11,50 €</td><td><b>80,50 €</b></td></tr></table>`;
  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">📈 ${LANG==='ar'?'الزيادات — قيمة الزيادة ثم السعر النهائي':'Augmentations — valeur puis prix final'}</div>`;
  html += `<div dir="ltr" style="text-align:left;font-size:.8rem;margin-bottom:2px">augmentation = prix × t/100 &nbsp;•&nbsp; prix final = prix + augmentation</div>`;
  html += `<table class="mini" dir="ltr" style="text-align:center;font-size:.78rem;margin:4px auto">
   <tr><td>taux</td><td>prix</td><td>augmentation</td><td>prix final</td></tr>
   <tr><td>5 %</td><td>20 €</td><td>1 €</td><td><b>21 €</b></td></tr>
   <tr><td>10 %</td><td>50 €</td><td>5 €</td><td><b>55 €</b></td></tr>
   <tr><td>5,5 %</td><td>1 350 €</td><td>74,25 €</td><td><b>1 424,25 €</b></td></tr>
   <tr><td>20 %</td><td>110 €</td><td>22 €</td><td><b>132 €</b></td></tr></table>`;

  html += `<div style="background:var(--goldbg);border:1px solid var(--gold);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   📌 ${LANG==='ar'?'قاعدة الحفظ':'À retenir'} :
   <table class="mini" style="margin:4px auto;font-size:.85rem">
    <tr><td>Remise — ${LANG==='ar'?'تخفيض':'تخفيض'}</td><td><b>${LANG==='ar'?'نطرح':'on soustrait'} (−)</b></td></tr>
    <tr><td>Augmentation — ${LANG==='ar'?'زيادة':'زيادة'}</td><td><b>${LANG==='ar'?'نضيف':'on ajoute'} (+)</b></td></tr></table>
   ⚡ ${LANG==='ar'?'أسرع بمعامل الضرب: السعر النهائي = السعر الأصلي × CM':'Plus rapide : prix final = prix initial × CM'}<br>
   🔁 ${LANG==='ar'?'ولإيجاد السعر الأصلي من النهائي: نقسم على CM بدل الضرب به':'Pour retrouver le prix initial : on divise par le CM'}</div>`;

  // pourcentages: fraction/decimal + values
  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">％ ${LANG==='ar'?'النسبة — كسر — عدد عشري':'Taux — fraction — décimal'}</div>`;
  html += `<div style="font-size:.8rem;margin-bottom:2px">${LANG==='ar'?'للتحويل إلى عدد عشري نقسم على 100':'pourcentage → décimal : on divise par 100'}</div>`;
  html += `<table class="mini" dir="ltr" style="text-align:center;font-size:.8rem;margin:4px auto">
   <tr><td>15 %</td><td>15/100</td><td>0,15</td></tr>
   <tr><td>65 %</td><td>65/100</td><td>0,65</td></tr>
   <tr><td>28 %</td><td>28/100</td><td>0,28</td></tr>
   <tr><td>77 %</td><td>77/100</td><td>0,77</td></tr>
   <tr><td>12 %</td><td>12/100</td><td>0,12</td></tr>
   <tr><td>53 %</td><td>53/100</td><td>0,53</td></tr></table>`;
  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">🧮 ${LANG==='ar'?'حساب قيمة النسبة':'Calculer la valeur'}</div>`;
  html += `<div dir="ltr" style="text-align:left;font-size:.8rem;margin-bottom:2px">valeur = quantité × t/100</div>`;
  html += `<table class="mini" dir="ltr" style="text-align:center;font-size:.8rem;margin:4px auto">
   <tr><td>10 % de 75 €</td><td>75 × 0,10</td><td><b>7,50 €</b></td></tr>
   <tr><td>5,5 % de 1 200 €</td><td>1 200 × 0,055</td><td><b>66 €</b></td></tr>
   <tr><td>10 % de 57,90 €</td><td>57,90 × 0,10</td><td><b>5,79 €</b></td></tr>
   <tr><td>20 % de 196 €</td><td>196 × 0,20</td><td><b>39,20 €</b></td></tr></table>`;

  // generalites sur les fonctions
  html += H('📉', LANG==='ar'?'مبادئ الدوال — Généralités sur les fonctions':'Généralités sur les fonctions');
  html += `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   <div style="font-weight:700">✈️ ${LANG==='ar'?'تكلفة الرحلة — الوكالتان':'Coût du voyage — les deux agences'}</div>
   <div dir="ltr" style="text-align:left">ALEA JACTA EST : 2 750 + 200 + 100 = <b>3 050 €</b></div>
   <div dir="ltr" style="text-align:left">SITUOUT-VABIEN : <b>3 000 €</b></div>
   <div dir="ltr" style="text-align:left">3 000 &lt; 3 050 → <b style="color:var(--green)">SITUOUT-VABIEN</b> ${LANG==='ar'?'الأرخص':'la moins chère'}</div>
   <div style="font-weight:700;margin-top:6px">👤 ${LANG==='ar'?'تكلفة شخص واحد':'Coût pour 1 personne'} : <span dir="ltr">3 000 ÷ 2 = <b>1 500 €</b></span></div>
   <table class="mini" dir="ltr" style="text-align:center;font-size:.8rem;margin:4px auto">
    <tr><td>personnes</td><td>1</td><td>2</td><td>10</td><td>12</td><td>20</td></tr>
    <tr><td>prix €</td><td>1 500</td><td>3 000</td><td>15 000</td><td>18 000</td><td>30 000</td></tr></table>
   <div dir="ltr" style="text-align:left">k = 3 000 ÷ 2 = <b>1 500</b> — prix = personnes × 1 500</div></div>`;
  html += `<img src="fonctions-graph.png" style="width:100%;border-radius:10px;margin:8px 0;background:#fff" alt="graphique">`;
  html += `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   <div style="font-weight:700">📊 ${LANG==='ar'?'انتبه للمحور العمودي — بآلاف اليورو!':'Attention à l’axe vertical — en milliers d’euros !'}</div>
   <table class="mini" dir="ltr" style="text-align:center;font-size:.8rem;margin:4px auto">
    <tr><td>${LANG==='ar'?'على الرسم':'sur le graphique'}</td><td>3</td><td>15</td><td>18</td><td>30</td></tr>
    <tr><td>${LANG==='ar'?'الحقيقي':'réel'}</td><td>3 000 €</td><td>15 000 €</td><td>18 000 €</td><td>30 000 €</td></tr></table>
   <div dir="ltr" style="text-align:left">A (2 ; 3) • B (10 ; 15) • C (12 ; 18) • D (20 ; 30)</div>
   <div style="margin-top:4px">🇫🇷 <i>Les points sont alignés sur une droite qui passe par l'origine.</i><br>🇸🇾 ${LANG==='ar'?'النقاط على خط مستقيم يمر بنقطة الأصل (0،0) — علامة التناسبية':'النقاط على خط مستقيم يمر بنقطة الأصل (0،0)'}</div>
   <div dir="ltr" style="text-align:center;font-size:1.05rem;margin:6px 0;padding:6px;background:var(--goldbg);border-radius:8px"><b>f(x) = 1 500x</b> — ${LANG==='ar'?'دالة خطية':'fonction linéaire'}</div>
   <div dir="ltr" style="text-align:left">f(15) = 1 500 × 15 = <b style="color:var(--green)">22 500 €</b> (y = 22,5 ${LANG==='ar'?'على الرسم':'sur le graphique'})</div></div>`;

  // lecture graphique lesson
  html += H('📊', LANG==='ar'?'درس القراءة البيانية — Lecture graphique':'Lecture graphique');
  html += `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   <div style="font-weight:700">1️⃣ ${LANG==='ar'?'يوجد خط مرسوم':'Avec une droite tracée'}</div>
   🇫🇷 Repérer x sur l'axe horizontal → monter verticalement → lire y<br>
   🇸🇾 ${LANG==='ar'?'نحدد x على الأفقي ← نصعد عمودياً للخط ← نقرأ y على العمودي':'نحدد x، نصعد، نقرأ y'}<br>
   <span dir="ltr">${LANG==='ar'?'مثال: 15 شخصاً ← 22,5 ألف ←':'ex: 15 personnes → 22,5 milliers →'} <b>22 500 €</b></span>
   <div style="font-weight:700;margin-top:6px">2️⃣ ${LANG==='ar'?'لا يوجد خط — حساب مباشر':'Sans droite — calcul direct'}</div>
   <span dir="ltr">y = 1 500 × 16 = <b>24 000 €</b> → point (16 ; 24)</span>
   <div style="margin-top:4px">⚠️ ${LANG==='ar'?'بدون خط ولا جدول ولا معامل — لا يمكن القراءة من الرسم وحده!':'Sans droite ni tableau ni coefficient — impossible de lire !'}</div></div>`;
  html += `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   <div style="font-weight:700">📐 ${LANG==='ar'?'المحاور والنقاط':'Axes et points'}</div>
   <table class="mini" dir="ltr" style="font-size:.8rem;margin:4px auto;text-align:left">
    <tr><td>abscisse</td><td>= x (${LANG==='ar'?'الأفقي':'horizontal'})</td></tr>
    <tr><td>ordonnée</td><td>= y (${LANG==='ar'?'العمودي':'vertical'})</td></tr>
    <tr><td>origine</td><td>(0 ; 0)</td></tr></table>
   ${LANG==='ar'?'النقطة (4 ; 6): نبدأ بـ x=4 أفقياً ثم y=6 عمودياً — دائماً x قبل y':'Point (4 ; 6) : x d’abord, puis y — toujours x avant y'}<br>
   <div dir="ltr" style="text-align:center;margin:4px 0;padding:5px;background:var(--goldbg);border-radius:8px"><b>f(x) = a × x</b> — a = y ÷ x</div>
   <table class="mini" style="margin:4px auto;font-size:.8rem">
    <tr><td>${LANG==='ar'?'إيجاد السعر y':'trouver y'}</td><td dir="ltr">x × a</td></tr>
    <tr><td>${LANG==='ar'?'إيجاد الأشخاص x':'trouver x'}</td><td dir="ltr">y ÷ a</td></tr>
    <tr><td>${LANG==='ar'?'إيجاد المعامل a':'trouver a'}</td><td dir="ltr">y ÷ x</td></tr></table></div>`;
  html += `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   <div style="font-weight:700">📏 ${LANG==='ar'?'القيم التقريبية وبين التدريجات':'Valeurs approchées'}</div>
   <span dir="ltr">x = 3,5 → y = 2 × 3,5 = <b>7</b> &nbsp;•&nbsp; y = 9 → x = 9 ÷ 2 = <b>4,5</b></span><br>
   ${LANG==='ar'?'النقطة بين 2 و3 قد تكون 2,5 ← انظر للمسافة بين التدريجات (graduations)':'entre deux graduations : regarde la distance'}
   <table class="mini" dir="ltr" style="text-align:center;font-size:.78rem;margin:4px auto">
    <tr><td>${LANG==='ar'?'على المحور':'axe'}</td><td>5</td><td>7,5</td><td>15</td><td>22,5</td><td>30</td></tr>
    <tr><td>${LANG==='ar'?'الحقيقي':'réel'}</td><td>5 000 €</td><td>7 500 €</td><td>15 000 €</td><td>22 500 €</td><td>30 000 €</td></tr></table>
   📌 ${LANG==='ar'?'المحور بالآلاف ← اضرب المقروء في 1000':'axe en milliers → multiplie par 1 000'}</div>`;

  // intro: titre du cours
  html += `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   <b>Proportionnalité et conversions</b> = ${LANG==='ar'?'التناسبية والتحويلات':'la proportionnalité et les conversions'}<br>
   🍎 1 kg = 2 € ← <span dir="ltr">prix = poids × 2</span>
   <table class="mini" dir="ltr" style="text-align:center;font-size:.78rem;margin:4px auto">
    <tr><td>kg</td><td>1</td><td>2</td><td>3</td><td>5</td></tr>
    <tr><td>prix</td><td>2 €</td><td>4 €</td><td>6 €</td><td>10 €</td></tr></table>
   📌 ${LANG==='ar'?'المفاهيم السبعة':'Les 7 notions'}: grandeur • tableau de proportionnalité • coefficient • produit en croix • pourcentage • fonction linéaire • fonction affine</div>`;

  // seance 3: lineaire vs affine + conversions
  html += H('📚', LANG==='ar'?'Séance 3 — التناسبية والتحويلات':'Séance 3 — Proportionnalité et conversions');
  html += `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   <div dir="ltr" style="text-align:left"><b>linéaire :</b> f(x) = a × x &nbsp;← ${LANG==='ar'?'تناسبية':'proportionnelle'} ✅</div>
   <div dir="ltr" style="text-align:left"><b>affine :</b> f(x) = a × x + b &nbsp;← ${LANG==='ar'?'ليست تناسبية (b ≠ 0)':'pas proportionnelle'} ❌</div>
   <table class="mini" dir="ltr" style="text-align:center;font-size:.78rem;margin:4px auto">
    <tr><td>x</td><td>0</td><td>1</td><td>2</td><td>3</td></tr>
    <tr><td>f(x)=5x</td><td>0</td><td>5</td><td>10</td><td>15</td></tr>
    <tr><td>f(x)=5x+2</td><td><b>2</b></td><td>7</td><td>12</td><td>17</td></tr></table>
   ${LANG==='ar'?'لاحظ: عند x=0 الخطية تعطي 0 (تمر بالأصل) والتآلفية تعطي 2':'à x=0 la linéaire donne 0 (passe par l’origine), l’affine donne 2'}<br>
   📌 a = coefficient directeur (${LANG==='ar'?'الميل':'pente'}) • b = ordonnée à l'origine (${LANG==='ar'?'التقاطع مع العمودي':'intersection verticale'})</div>`;
  html += `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   <div style="font-weight:700">⚖️ kg — hg — dag — <b>g</b> — dg — cg — mg</div>
   <div style="font-weight:700">🥤 kL — hL — daL — <b>L</b> — dL — cL — mL</div>
   ${LANG==='ar'?'يميناً ← ×10 لكل خانة • يساراً ← ÷10 لكل خانة':'droite → ×10 • gauche → ÷10'}
   <table class="mini" dir="ltr" style="font-size:.78rem;margin:4px auto;text-align:left">
    <tr><td>4,5 kg → g</td><td>× 1000</td><td><b>4 500 g</b></td></tr>
    <tr><td>3 250 g → kg</td><td>÷ 1000</td><td><b>3,25 kg</b></td></tr>
    <tr><td>75 cg → g</td><td>÷ 100</td><td><b>0,75 g</b></td></tr>
    <tr><td>3,5 L → mL</td><td>× 1000</td><td><b>3 500 mL</b></td></tr>
    <tr><td>250 cL → L</td><td>÷ 100</td><td><b>2,5 L</b></td></tr>
    <tr><td>0,75 L → cL</td><td>× 100</td><td><b>75 cL</b></td></tr></table>
   <div style="font-weight:700">${LANG==='ar'?'مسائل مدمجة':'Problèmes combinés'}</div>
   <span dir="ltr">🍰 500 g / 4 pers → 125 × 8 = 1 000 g = <b>1 kg</b></span><br>
   <span dir="ltr">🧃 6 × 1,5 L = 9 L → × 1000 = <b>9 000 mL</b></span></div>`;

  // 6-month CAP CIP roadmap
  html += H('📅', LANG==='ar'?'برنامج الرياضيات — 6 أشهر CAP CIP':'Programme 6 mois — CAP CIP');
  const mois=(n,t,items,done)=>{
    const rows=items.map((it,i)=>`<div style="font-size:.78rem;padding:2px 0;${done.includes(i)?'color:#7ddf8a':'opacity:.75'}">${done.includes(i)?'✅':'▫️'} ${it}</div>`).join('');
    return `<div style="background:var(--card2);border-radius:10px;padding:9px;margin:7px 0">
     <div style="font-weight:800;color:var(--gold);font-size:.88rem">${n} — ${t}</div>${rows}</div>`;
  };
  const ar=LANG==='ar';
  html += mois(ar?'الشهر 1':'Mois 1', ar?'أساسيات الحساب والتحويلات':'Calcul et conversions',
   ['Les nombres entiers — الأعداد الصحيحة','Les nombres décimaux — الأعداد العشرية','Les fractions — الكسور','Les priorités opératoires — أولوية العمليات','Les arrondis — التقريب','Conversions masse / capacité — تحويل الكتلة والسعة'],[0,1,2,3,4,5]);
  html += mois(ar?'الشهر 2':'Mois 2', ar?'التناسبية والنسب المئوية':'Proportionnalité et pourcentages',
   ['Grandeurs proportionnelles','Tableau de proportionnalité','Coefficient de proportionnalité','Produit en croix','Quatrième proportionnelle','Pourcentages','Coefficient multiplicateur','Vitesse — السرعة'],[0,1,2,3,4,5,6,7]);
  html += mois(ar?'الشهر 3':'Mois 3', ar?'الدوال والرسوم البيانية':'Fonctions et graphiques',
   ['Les fonctions','Fonction linéaire','Fonction affine','Tableau de valeurs','Lecture graphique','Équations simples — معادلات'],[0,1,2,3,4,5]);
  html += mois(ar?'الشهر 4':'Mois 4', ar?'الهندسة والقياسات':'Géométrie et mesures',
   ['Figures géométriques','Périmètre — المحيط','Aire — المساحة','Volume — الحجم','Pythagore — فيثاغورس','Unités de mesure'],[0,1,2,3,4]);
  html += mois(ar?'الشهر 5':'Mois 5', ar?'الإحصاء والاحتمالات':'Statistiques et probabilités',
   ['Effectifs / fréquences','Moyenne — المتوسط','Médiane — الوسيط','Diagrammes — المخططات','Probabilités — الاحتمالات'],[0,1,2,3,4]);
  html += mois(ar?'الشهر 6':'Mois 6', ar?'مسائل وامتحانات':'Problèmes et examens',
   ['Problèmes de production','Rendement — المردودية','Exercices mélangés','Examen blanc — امتحان تجريبي'],[0,1,2]);
  html += `<div style="font-size:.78rem;opacity:.7;margin:4px 0">📐 EG2 : 1 h maths / 10 points</div>`;

  // equations + quatrieme proportionnelle
  html += H('𝑥', LANG==='ar'?'حل المعادلات البسيطة + الرابع المجهول':'Équations simples et quatrième proportionnelle');
  html += `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   <div style="font-weight:700">${LANG==='ar'?'المعادلة — القاعدة':'Équation — la règle'}</div>
   ${LANG==='ar'?'نعزل x: ما زاد نطرحه، ما ضرب نقسم عليه — في الجهتين':'On isole x : ce qui additionne on soustrait, ce qui multiplie on divise'}
   <table class="mini" dir="ltr" style="font-size:.8rem;margin:4px auto;text-align:left">
    <tr><td>x + 5 = 12</td><td>x = 12 − 5</td><td><b>7</b></td></tr>
    <tr><td>3x = 15</td><td>x = 15 ÷ 3</td><td><b>5</b></td></tr>
    <tr><td>3x + 2 = 14</td><td>3x = 12 → x = 12 ÷ 3</td><td><b>4</b></td></tr>
    <tr><td>x/3 = 6</td><td>x = 6 × 3</td><td><b>18</b></td></tr></table>
   <div style="font-weight:700">${LANG==='ar'?'الرابع المجهول — quatrième proportionnelle':'Quatrième proportionnelle'}</div>
   ${LANG==='ar'?'هو نفس الضرب التبادلي باسم آخر:':'c’est le produit en croix sous un autre nom :'} <span dir="ltr">x = (b × c) ÷ a</span><br>
   <span dir="ltr">3 kg → 6 € ; 5 kg → x = (5 × 6) ÷ 3 = <b>10 €</b></span></div>`;

  // robot rule + coefficient example
  html += H('🤖', LANG==='ar'?'قاعدة الروبوتات الكاملة — الجزء الصحيح':'La partie entière — robots complets');
  html += `<div style="background:var(--card2);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   <div style="font-weight:700">${LANG==='ar'?'معامل التناسب — مثال':'Coefficient — exemple'}</div>
   <table class="mini" dir="ltr" style="text-align:center;font-size:.82rem;margin:4px auto">
    <tr><td>x</td><td>2</td><td>4</td><td>6</td></tr>
    <tr><td>y</td><td>12</td><td>24</td><td>36</td></tr></table>
   <div dir="ltr" style="text-align:left">12 ÷ 2 = 24 ÷ 4 = 36 ÷ 6 = <b>6</b> → coefficient = 6</div></div>`;
  html += `<div style="background:var(--goldbg);border:1px solid var(--gold);border-radius:10px;padding:10px;margin:8px 0;font-size:.85rem;line-height:2">
   📌 ${LANG==='ar'?'قاعدة امتحان مهمة:':'Règle importante pour l’examen :'}<br>
   🇫🇷 Combien de robots complets peut-on fabriquer ?<br>
   🇸🇾 ${LANG==='ar'?'كم روبوتاً كاملاً يمكن تصنيعه؟':'كم روبوتاً كاملاً يمكن تصنيعه؟'}<br>
   ${LANG==='ar'?'إذا كانت النتيجة 4,8 ← نأخذ':'Si le résultat est 4,8 → on prend'} <b>${LANG==='ar'?'الجزء الصحيح':'la partie entière'}</b> :
   <b style="color:var(--green)">4 robots complets</b> ${LANG==='ar'?'فقط — لا نقرّب للأعلى أبداً في هذا النوع!':'— on ne arrondit jamais vers le haut ici !'}<br>
   <span dir="ltr" style="display:inline-block">4,8 → <b>4</b> ✅ &nbsp; 7,9 → <b>7</b> ✅</span></div>`;

  // IV-a. types de coefficients
  html += H('✖️', LANG==='ar'?'أنواع معاملات التناسب':'Les types de coefficients');
  const ctable = (coefNote, top, bot, noteAr, noteFr, noteEn)=>{
    let h = `<table class="mini" dir="ltr" style="margin:4px auto;text-align:center">
     <tr><td style="font-size:.78rem;color:var(--text2)">${LANG==='ar'?'السطر العلوي':'Haut'}</td>${top.map(v=>`<td style="font-weight:800">${v}</td>`).join('')}</tr>
     <tr><td style="font-size:.78rem;color:var(--text2)">${LANG==='ar'?'السطر السفلي':'Bas'}</td>${bot.map(v=>`<td style="font-weight:800">${v}</td>`).join('')}</tr></table>`;
    h += `<div style="font-size:.85rem;color:var(--gold)"><bdi>${coefNote}</bdi> — ${LANG==='ar'?noteAr:LANG==='fr'?noteFr:noteEn}</div>`;
    return h;
  };
  html += ctable('× 2',['3','5','8'],['6','10','16'],'نضرب في 2','On multiplie par 2','Multiply by 2');
  html += ctable('× 5',['2','4','7'],['10','20','35'],'نضرب في 5','On multiplie par 5','Multiply by 5');
  html += ctable('× 10',['3','6','9'],['30','60','90'],'نضرب في 10','On multiplie par 10','Multiply by 10');
  html += ctable('× 0,5',['4','8','12'],['2','4','6'],'نضرب في 0,5 — مثل القسمة على 2','On multiplie par 0,5 — comme diviser par 2','Multiply by 0.5 — same as dividing by 2');
  html += ctable('× 0,1',['10','20','50'],['1','2','5'],'نضرب في 0,1 — مثل القسمة على 10','On multiplie par 0,1 — comme diviser par 10','Multiply by 0.1 — same as dividing by 10');
  html += ctable('× 0,25',['4','8','20'],['1','2','5'],'الضرب في 0,25 يعادل القسمة على 4','Multiplier par 0,25 revient à diviser par 4','Multiplying by 0.25 is equivalent to dividing by 4');
  html += `<div style="background:#1e3a5f;border:1px solid #38bdf8;border-radius:10px;padding:10px;margin:8px 0;font-size:.87rem;line-height:2">
   <b>⚠️ ${LANG==='ar'?'الاتجاه المعاكس':LANG==='fr'?'Sens inverse':'Reverse direction'}</b><br>
   ${LANG==='ar'?'من 4 إلى 20: نضرب في 5 — ومن 20 إلى 4: نقسم على 5 أي نضرب في 0,2':LANG==='fr'?'De 4 vers 20 : × 5 — et de 20 vers 4 : ÷ 5, c’est-à-dire × 0,2':'From 4 to 20: × 5 — and from 20 to 4: ÷ 5, i.e. × 0.2'}</div>`;
  html += `<div style="font-weight:700;margin:8px 0 2px;font-size:.9rem">📌 ${LANG==='ar'?'جدول مهم للحفظ':LANG==='fr'?'Tableau à mémoriser':'Table to memorise'}</div>`;
  html += `<table class="mini" dir="ltr" style="margin:4px auto;text-align:center;font-size:.85rem">
   <tr><td>× 2</td><td>× 3</td><td>× 4</td><td>× 5</td><td>× 10</td></tr>
   <tr><td>÷ 2 = × 0,5</td><td>÷ 4 = × 0,25</td><td>÷ 5 = × 0,2</td><td>÷ 10 = × 0,1</td><td>÷ 100 = × 0,01</td></tr></table>`;
  html += `<div style="font-size:.87rem;margin-top:6px;color:var(--gold)">💡 ${LANG==='ar'?'القاعدة الذهبية: المعامل = القيمة الثانية ÷ القيمة الأولى':LANG==='fr'?'Règle d’or : coefficient = deuxième valeur ÷ première valeur':'Golden rule: coefficient = second value ÷ first value'}</div>`;

  // IV-b. synthèse: compléter un tableau + la plonge
  html += H('🧩', LANG==='ar'?'إكمال الجدول بالضرب التبادلي':'Compléter le tableau avec un produit en croix');
  html += `<table class="mini" dir="ltr" style="margin:6px auto;text-align:center">
   <tr><td style="font-size:.78rem;color:var(--text2)">${LANG==='ar'?'السطر العلوي':LANG==='fr'?'Haut':'Top'}</td><td style="font-weight:800">16</td><td style="font-weight:800">52</td><td style="font-weight:800">75</td></tr>
   <tr><td style="font-size:.78rem;color:var(--text2)">${LANG==='ar'?'السطر السفلي':LANG==='fr'?'Bas':'Bottom'}</td><td style="font-weight:800;color:var(--gold)">?</td><td style="font-weight:800">36</td><td style="font-weight:800;color:var(--gold)">?</td></tr></table>`;
  html += tr('La colonne de référence complète est celle qui contient 52 en haut et 36 en bas.',
             'العمود المرجعي الكامل هو الذي يحتوي على 52 في الأعلى و36 في الأسفل.',
             'The reference column is the one containing 52 at the top and 36 at the bottom.');
  html += `<div style="font-size:.85rem;font-weight:700;margin:6px 0 2px">${LANG==='ar'?'أ. الخانة تحت 16':'A. Case sous 16'}</div>`;
  html += calc('16 × 36 = 576<br>576 ÷ 52 = 11,0769… → '+(LANG==='ar'?'بالتقريب:':'arrondi:')+' <b style="color:var(--green)">11</b>');
  html += `<div style="font-size:.85rem;font-weight:700;margin:6px 0 2px">${LANG==='ar'?'ب. الخانة تحت 75':'B. Case sous 75'}</div>`;
  html += calc('75 × 36 = 2700<br>2700 ÷ 52 = 51,923… → '+(LANG==='ar'?'بالتقريب:':'arrondi:')+' <b style="color:var(--green)">52</b>');

  html += H('🍽️', LANG==='ar'?'تمرين: وقت غسل الصحون':'Exercice : le temps de plonge');
  html += tr('Le temps pour faire la plonge est proportionnel au nombre de clients. Il faut 2,5 minutes par client. Il y a 104 personnes pendant le service.',
             'وقت غسل الصحون يتناسب مع عدد الزبائن. نحتاج 2,5 دقيقة لكل زبون، ويوجد 104 أشخاص خلال الخدمة.',
             'Dishwashing time is proportional to the number of customers. It takes 2.5 minutes per customer. There are 104 people during the service.');
  html += `<div style="font-size:.88rem;line-height:2;margin:4px 0">
   <div><b>1.</b> ${LANG==='ar'?'الكميتان المتناسبتان: عدد الزبائن ووقت الغسل بالدقائق':LANG==='fr'?'Les deux grandeurs : le nombre de clients et le temps de plonge en minutes':'The two quantities: number of customers and dishwashing time in minutes'}</div>
   <div><b>2.</b> ${LANG==='ar'?'المعامل = 2,5 — نضرب عدد الزبائن في 2,5':LANG==='fr'?'Le coefficient est 2,5 — on multiplie les clients par 2,5':'The coefficient is 2.5 — multiply customers by 2.5'}</div></div>`;
  html += calc('Temps = Clients × 2,5<br>104 × 2,5 = <b>260 minutes</b>');
  html += `<div style="font-size:.85rem;font-weight:700;margin:6px 0 2px">${LANG==='ar'?'التحويل إلى ساعات — نقسم على 60:':'Conversion en heures — on divise par 60 :'}</div>`;
  html += calc('260 ÷ 60 = 4 h '+(LANG==='ar'?'ويتبقى':'il reste')+' 260 − (4 × 60) = 20 min<br><b style="color:var(--green)">260 minutes = 4 h 20 min</b>');

  // V. extras kept: pourcentages
  html += H('٪', LANG==='ar'?'النسب المئوية':'Les pourcentages');
  html += tr('Un pourcentage représente une proportion sur 100.',
             'النسبة المئوية تعني جزءاً من مئة.',
             'A percentage represents a proportion out of 100.');
  html += calc('50 × 20/100 = 10 € → 50 − 10 = <b style="color:var(--green)">40 €</b>');
  html += tr('Pour une augmentation de 20 %, on multiplie par 1,20. Pour une réduction de 20 %, on multiplie par 0,80.',
             'عند زيادة 20% نضرب في 1,20. وعند تخفيض 20% نضرب في 0,80.',
             'For a 20% increase, multiply by 1.20. For a 20% discount, multiply by 0.80.');
  html += `<table class="mini" dir="ltr" style="margin:6px auto;text-align:center"><tr><td>+10 %</td><td>+20 %</td><td>−10 %</td><td>−20 %</td></tr><tr><td>× 1,10</td><td>× 1,20</td><td>× 0,90</td><td>× 0,80</td></tr></table>`;

  // VI. vitesse
  html += H('🚗', LANG==='ar'?'السرعة والمسافة والزمن':'Vitesse, distance et temps');
  html += tr('La vitesse correspond à la distance parcourue pendant un temps donné.',
             'السرعة هي المسافة المقطوعة خلال زمن معين.',
             'Speed is the distance travelled during a given time.');
  html += calc('Distance = Vitesse × Temps<br>Vitesse = Distance ÷ Temps<br>Temps = Distance ÷ Vitesse');
  html += tr('Une voiture roule à 60 km/h pendant 2 heures. Distance = 60 × 2 = 120 km.',
             'سيارة تسير بسرعة 60 كم/ساعة لمدة ساعتين. المسافة = 60 × 2 = 120 كم.',
             'A car travels at 60 km/h for 2 hours. Distance = 60 × 2 = 120 km.');
  html += '</div>';
  show(html);
};

/* ================= VOCABULARY ================= */
const VOCAB = [
  ['Proportionnalité','التناسبية','Proportionality'],
  ['Grandeur','كمية أو مقدار','Quantity'],
  ['Coefficient','معامل','Coefficient'],
  ['Produit en croix','الضرب التبادلي','Cross multiplication'],
  ['Pourcentage','نسبة مئوية','Percentage'],
  ['Augmentation','زيادة','Increase'],
  ['Réduction','تخفيض','Discount'],
  ['Prix initial','السعر الأصلي','Original price'],
  ['Prix final','السعر النهائي','Final price'],
  ['Vitesse','السرعة','Speed'],
  ['Distance','المسافة','Distance'],
  ['Temps','الزمن','Time'],
  ['Tableau','جدول','Table'],
  ['Valeur inconnue','قيمة مجهولة','Unknown value'],
  ['Quantité','كمية','Amount / Quantity'],
  ['Mesurable','قابل للقياس','Measurable'],
  ['Comptable','قابل للعد','Countable'],
  ['Multiplier','يضرب','Multiply'],
  ['Diviser','يقسم','Divide'],
  ['Valeur manquante','قيمة ناقصة','Missing value'],
  ['De haut en bas','من الأعلى للأسفل','Top to bottom'],
  ['De bas en haut','من الأسفل للأعلى','Bottom to top'],
  ['Compléter','يُكمل','Complete'],
  ['Une case','خانة','Cell'],
  ['Une colonne','عمود','Column'],
  ['Le nombre de clients','عدد الزبائن','Number of customers'],
  ['La plonge','غسل الصحون','Dishwashing'],
  ['Une minute','دقيقة','Minute'],
  ['Une heure','ساعة','Hour'],
  ['Arrondir à l\'unité','التقريب إلى الوحدة','Round to the nearest whole number'],
  {fr:'Fabrication',ar:'تصنيع',en:'Manufacturing'},
  {fr:'Robot complet',ar:'روبوت كامل',en:'Complete robot'},
  {fr:'Bras',ar:'ذراع',en:'Arm'},
  {fr:'Jambe',ar:'ساق',en:'Leg'},
  {fr:'Câble',ar:'كابل',en:'Cable'},
  {fr:'Nombre total',ar:'العدد الإجمالي',en:'Total number'},
  {fr:'Quantité',ar:'كمية',en:'Quantity'},
  {fr:'Partie entière',ar:'الجزء الصحيح',en:'Integer part'},
  {fr:'Pourcentage',ar:'نسبة مئوية',en:'Percentage'},
  {fr:'Taux',ar:'معدل / نسبة',en:'Rate'},
  {fr:'Fraction',ar:'كسر',en:'Fraction'},
  {fr:'Nombre décimal',ar:'عدد عشري',en:'Decimal number'},
  {fr:'Diviser par 100',ar:'القسمة على 100',en:'Divide by 100'},
  {fr:'Une fonction',ar:'دالة',en:'A function'},
  {fr:'Fonction linéaire',ar:'دالة خطية',en:'Linear function'},
  {fr:'Un repère',ar:'معلم إحداثي',en:'Coordinate system'},
  {fr:"L'axe horizontal",ar:'المحور الأفقي',en:'Horizontal axis'},
  {fr:"L'axe vertical",ar:'المحور العمودي',en:'Vertical axis'},
  {fr:"L'origine",ar:'نقطة الأصل',en:'Origin'},
  {fr:'Les coordonnées',ar:'الإحداثيات',en:'Coordinates'},
  {fr:'Les points sont alignés',ar:'النقاط على استقامة واحدة',en:'Points are aligned'},
  {fr:'Valeur exacte',ar:'قيمة دقيقة',en:'Exact value'},
  {fr:'Valeur approximative',ar:'قيمة تقريبية',en:'Approximate value'},
  {fr:'Lire graphiquement',ar:'القراءة من الرسم',en:'Read from the graph'},
  {fr:'Estimer',ar:'يقدّر',en:'Estimate'},
  {fr:'Échelle',ar:'مقياس الرسم',en:'Scale'},
  {fr:'Graduation',ar:'تدريج',en:'Graduation'},
  {fr:'Abscisse',ar:'الإحداثي الأفقي',en:'x-coordinate'},
  {fr:'Ordonnée',ar:'الإحداثي العمودي',en:'y-coordinate'},
];
window.viewPropVocab = function(){
  let html = `<div class="card" style="font-size:.85rem;color:var(--text2)">📇 ${VOCAB.length} ${LANG==='ar'?'مصطلحاً للامتحان':LANG==='fr'?'termes pour l’examen':'terms for the exam'} — 🇫🇷🔊</div>`;
  VOCAB.forEach((v,i)=>{
    const fr=Array.isArray(v)?v[0]:v.fr, ar=Array.isArray(v)?v[1]:v.ar, en=Array.isArray(v)?v[2]:v.en;
    if(!fr)return;
    html += `<div class="ex-item" style="padding:10px">
      <div class="fr-t" style="font-size:1rem;color:var(--text-primary)"><span class="fl" onclick="speak('${fr.replace(/'/g,"\\'")}','fr')">🇫🇷</span> <b>${fr}</b> <span class="fl" onclick="speak('${(ar||'').replace(/'/g,"\\'")}','ar')">🇸🇾</span> <span class="fl" onclick="speak('${(en||'').replace(/'/g,"\\'")}','en')">🇬🇧</span></div>
      <div class="ar-l" style="font-size:.88rem">🇸🇾 ${ar||''}</div>
      <div class="en-t">🇬🇧 ${en||''}</div>
    </div>`;
  });
  // append full phrases sections (same folder, as requested)
  const btn2=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  VPROP_SECTIONS.forEach(sec=>{
    html+='<div style="font-weight:800;color:var(--gold);margin:12px 0 4px;font-size:1rem">'+sec.fr+' — '+(LANG==='ar'?sec.ar:sec.fr)+'</div>';
    sec.rows.forEach(r=>{
      html+='<div style="background:var(--card2);border-radius:10px;padding:8px 10px;margin:5px 0;line-height:1.9">'+
       '<div>🇫🇷 <b dir="ltr">'+r.fr+'</b>'+btn2(r.fr,'fr')+'</div>'+
       '<div style="font-size:.85rem;color:var(--text2)">🇸🇾 <span dir="rtl">'+r.ar+'</span>'+btn2(r.ar,'ar')+' &nbsp; 🇬🇧 <span dir="ltr">'+r.en+'</span>'+btn2(r.en,'en')+'</div></div>';
    });
  });
  VPROP_THEMES.forEach(sec=>{
    html+='<div style="font-weight:800;color:var(--gold);margin:14px 0 4px;font-size:1rem;border-top:1px solid var(--line);padding-top:10px">'+sec.fr+' — '+(LANG==='ar'?sec.ar:sec.fr)+'</div>';
    sec.rows.forEach(r=>{
      const expl=LANG==='ar'?r.ea:LANG==='fr'?r.ef:r.ee;
      html+='<div style="background:var(--card2);border-radius:10px;padding:8px 10px;margin:5px 0;line-height:1.9">'+
       '<div>🇫🇷 <b dir="ltr">'+r.fr+'</b>'+btn2(r.fr,'fr')+'</div>'+
       '<div style="font-size:.85rem;color:var(--text2)">🇸🇾 <span dir="rtl">'+r.ar+'</span>'+btn2(r.ar,'ar')+' &nbsp; 🇬🇧 <span dir="ltr">'+r.en+'</span>'+btn2(r.en,'en')+'</div>'+
       (expl?'<div style="font-size:.82rem;background:#1c2440;border-radius:8px;padding:6px 8px;margin-top:5px;color:#a8c5f0" dir="'+(LANG==='ar'?'rtl':'ltr')+'">💡 '+expl+'</div>':'')+
       '</div>';
    });
  });
  show(html);
};

function bdiWrap(txt){
  // wrap latin letters/digits runs (with units like kg, €, km/h, %, and decimal commas) in <bdi>
  return txt.replace(/([A-Za-z0-9][A-Za-z0-9.,€\/%]*(?:\s*(?:kg|km\/h|km|h|min|s|g|mg|cg|dg|dag|hg|€|%|L|mL|cL|dL|daL|hL|kL))?)/g, '<bdi>$1</bdi>');
}

/* ================= EXAMPLES BANK ================= */
function buildPropBank(){
  const bank = [];
  const LRI='\u2066', PDI='\u2069';
  // type A: coefficient — price per kg
  const items = [['pommes','التفاح','apples'],['poires','الإجاص','pears'],['tomates','البندورة','tomatoes']];
  const prices = [1.8, 2.2, 2.5, 3, 3.5, 4];
  items.forEach((it,ii)=>{
    for(let k=0;k<3;k++){
      const price = prices[(ii*3+k)%prices.length];
      const qty = [2,3,4,5,6][(ii+k)%5];
      const tot = Math.round(price*qty*100)/100;
      bank.push({
        pb:`1 kg = ${fmtP(price)} € — ${qty} kg = ?`,
        pbw:{
          ar:`سعر الكيلو الواحد من ${it[1]} هو ${fmtP(price)} €. كم يدفع المشتري مقابل ${qty} kg؟`,
          fr:`Le kilo de ${it[0]} coûte ${fmtP(price)} €. Combien paie-t-on pour ${qty} kg ?`,
          en:`One kilo of ${it[2]} costs €${fmtP(price)}. How much do you pay for ${qty} kg?`
        },
        fr:`1 kg de ${it[0]} coûte ${fmtP(price)} €. Pour ${qty} kg : ${qty} × ${fmtP(price)} = ${fmtP(tot)} €. Le coefficient de proportionnalité est ${fmtP(price)}.`,
        ar:`كيلو واحد من ${it[1]} سعره ${LRI}${fmtP(price)} €${PDI}. لحساب ${LRI}${qty} kg${PDI}: ${LRI}${qty} × ${fmtP(price)} = ${fmtP(tot)} €${PDI}. معامل التناسب هو ${LRI}${fmtP(price)}${PDI}.`,
        en:`1 kg of ${it[2]} costs €${fmtP(price)}. For ${qty} kg: ${qty} × ${fmtP(price)} = €${fmtP(tot)}. The coefficient of proportionality is ${fmtP(price)}.`,
        ans:`${fmtP(tot)} €`,
        hint:{
          fr:`💡 Prix total = quantité × prix d'un kilo.`,
          ar:`💡 السعر الكلي = الكمية × سعر الكيلو الواحد.`,
          en:`💡 Total price = quantity × price per kilo.`
        }
      });
    }
  });
  // type B: produit en croix
  [[2,4,5],[3,6,7],[4,10,6],[2,5,8],[5,12,4],[3,9,5]].forEach(x=>{
    const [q1,p1,q2] = x;
    const res = q2*p1/q1;
    bank.push({
      pb:`${q1} kg = ${fmtP(p1)} € — ${q2} kg = ?`,
      pbw:{
        ar:`إذا كان سعر ${q1} kg هو ${fmtP(p1)} €، فكم سعر ${q2} kg؟`,
        fr:`Si ${q1} kg coûtent ${fmtP(p1)} €, combien coûtent ${q2} kg ?`,
        en:`If ${q1} kg cost €${fmtP(p1)}, how much do ${q2} kg cost?`
      },
      fr:`Produit en croix : X = (${q2} × ${fmtP(p1)}) ÷ ${q1} = ${fmtP(q2*p1)} ÷ ${q1} = ${fmtP(res)} €.`,
      ar:`الضرب التبادلي: ${LRI}X = (${q2} × ${fmtP(p1)}) ÷ ${q1} = ${fmtP(q2*p1)} ÷ ${q1} = ${fmtP(res)} €${PDI}.`,
      en:`Cross multiplication: X = (${q2} × ${fmtP(p1)}) ÷ ${q1} = ${fmtP(q2*p1)} ÷ ${q1} = €${fmtP(res)}.`,
      ans:`${fmtP(res)} €`,
      hint:{
        fr:`💡 Produit en croix : multiplie en diagonale puis divise. X = (grande valeur × petit prix) ÷ petite quantité.`,
        ar:`💡 الضرب التبادلي: اضرب قطرياً ثم اقسم. X = (الكمية المطلوبة × السعر المعروف) ÷ الكمية المعروفة.`,
        en:`💡 Cross multiplication: multiply diagonally then divide.`
      }
    });
  });
  // type C: pourcentages — réductions et augmentations
  [[50,20,'r'],[80,10,'r'],[100,20,'r'],[60,10,'a'],[40,20,'a'],[120,10,'r'],[200,20,'r'],[70,10,'a']].forEach(x=>{
    const [p0,pct,kind] = x;
    const cm = kind==='a' ? 1+pct/100 : 1-pct/100;
    const res = Math.round(p0*cm*100)/100;
    const disc = Math.round(p0*pct/100*100)/100;
    const kw = kind==='a'
      ? {fr:`augmentation de ${pct} %`, ar:`زيادة ${pct}%`, en:`${pct}% increase`}
      : {fr:`réduction de ${pct} %`, ar:`تخفيض ${pct}%`, en:`${pct}% discount`};
    bank.push({
      pb:`${fmtP(p0)} € ${kind==='a'?'+':'−'} ${pct} % = ?`,
      pbw: kind==='a' ? {
        ar:`سعر منتج ${fmtP(p0)} € زيد عليه بنسبة ${pct}%. ما السعر الجديد؟`,
        fr:`Un article à ${fmtP(p0)} € augmente de ${pct} %. Quel est le nouveau prix ?`,
        en:`A €${fmtP(p0)} item increases by ${pct}%. What is the new price?`
      } : {
        ar:`سعر منتج ${fmtP(p0)} € عليه تخفيض بنسبة ${pct}%. ما السعر الجديد؟`,
        fr:`Un article à ${fmtP(p0)} € a une réduction de ${pct} %. Quel est le nouveau prix ?`,
        en:`A €${fmtP(p0)} item has a ${pct}% discount. What is the new price?`
      },
      fr:`${kw.fr} : on calcule ${fmtP(p0)} × ${pct}/100 = ${fmtP(disc)} €, puis ${fmtP(p0)} ${kind==='a'?'+':'−'} ${fmtP(disc)} = ${fmtP(res)} €. Ou directement : × ${fmtP(cm)}.`,
      ar:`${kw.ar}: نحسب ${LRI}${fmtP(p0)} × ${pct}/100 = ${fmtP(disc)} €${PDI} ثم ${LRI}${fmtP(p0)} ${kind==='a'?'+':'−'} ${fmtP(disc)} = ${fmtP(res)} €${PDI}. أو مباشرة: نضرب في ${LRI}${fmtP(cm)}${PDI}.`,
      en:`${kw.en}: compute ${fmtP(p0)} × ${pct}/100 = €${fmtP(disc)}, then ${fmtP(p0)} ${kind==='a'?'+':'−'} ${fmtP(disc)} = €${fmtP(res)}. Or directly: × ${fmtP(cm)}.`,
      ans:`${fmtP(res)} €`,
      hint:{
        fr:`💡 Produit en croix : multiplie en diagonale puis divise. X = (grande valeur × petit prix) ÷ petite quantité.`,
        ar:`💡 الضرب التبادلي: اضرب قطرياً ثم اقسم. X = (الكمية المطلوبة × السعر المعروف) ÷ الكمية المعروفة.`,
        en:`💡 Cross multiplication: multiply diagonally then divide.`
      }
    });
  });
  // type D: vitesse
  [[60,2],[80,3],[50,4],[90,2],[70,3]].forEach(x=>{
    const [v,t] = x;
    const d = v*t;
    bank.push({
      pb:`${v} km/h × ${t} h = ? km`,
      pbw:{
        ar:`سيارة تسير بسرعة ${v} km/h لمدة ${t} ${t===1?'ساعة':'ساعات'}. ما المسافة المقطوعة؟`,
        fr:`Une voiture roule à ${v} km/h pendant ${t} h. Quelle distance parcourt-elle ?`,
        en:`A car travels at ${v} km/h for ${t} h. What distance does it cover?`
      },
      fr:`Une voiture roule à ${v} km/h pendant ${t} h. Distance = Vitesse × Temps = ${v} × ${t} = ${d} km.`,
      ar:`سيارة تسير بسرعة ${LRI}${v} km/h${PDI} لمدة ${LRI}${t} h${PDI}. المسافة = السرعة × الزمن = ${LRI}${v} × ${t} = ${d} km${PDI}.`,
      en:`A car travels at ${v} km/h for ${t} h. Distance = Speed × Time = ${v} × ${t} = ${d} km.`,
      ans:`${fmtP(d)} km`,
      hint:{
        fr:`💡 Distance = Vitesse × Temps.`,
        ar:`💡 المسافة = السرعة × الزمن.`,
        en:`💡 Distance = Speed × Time.`
      }
    });
  });
  [[120,2],[240,4],[300,5]].forEach(x=>{
    const [d,t] = x;
    const v = d/t;
    bank.push({
      pb:`${d} km ÷ ${t} h = ? km/h`,
      pbw:{
        ar:`قطع متحرك مسافة ${d} km خلال ${t} ${t===1?'ساعة':'ساعات'}. ما سرعته المتوسطة؟`,
        fr:`Un mobile parcourt ${d} km en ${t} h. Quelle est sa vitesse moyenne ?`,
        en:`An object covers ${d} km in ${t} h. What is its average speed?`
      },
      fr:`Une voiture parcourt ${d} km en ${t} h. Vitesse = Distance ÷ Temps = ${d} ÷ ${t} = ${fmtP(v)} km/h.`,
      ar:`سيارة تقطع ${LRI}${d} km${PDI} في ${LRI}${t} h${PDI}. السرعة = المسافة ÷ الزمن = ${LRI}${d} ÷ ${t} = ${fmtP(v)} km/h${PDI}.`,
      en:`A car covers ${d} km in ${t} h. Speed = Distance ÷ Time = ${d} ÷ ${t} = ${fmtP(v)} km/h.`,
      ans:`${fmtP(v)} km/h`,
      hint:{
        fr:`💡 Vitesse = Distance ÷ Temps.`,
        ar:`💡 السرعة = المسافة ÷ الزمن.`,
        en:`💡 Speed = Distance ÷ Time.`
      }
    });
  });
  // type E: coefficient multiplicateur recognition
  [[10,'a'],[20,'a'],[10,'r'],[20,'r']].forEach(x=>{
    const [pct,kind] = x;
    const cm = kind==='a' ? 1+pct/100 : 1-pct/100;
    bank.push({
      pb:`${kind==='a'?'+':'−'}${pct} % → × ?`,
      fr: kind==='a' ? `Pour une augmentation de ${pct} %, le coefficient multiplicateur est 1 + ${pct}/100 = ${fmtP(cm)}.` : `Pour une réduction de ${pct} %, le coefficient multiplicateur est 1 − ${pct}/100 = ${fmtP(cm)}.`,
      ar: kind==='a' ? `عند زيادة ${LRI}${pct}%${PDI}، المعامل الضربي هو ${LRI}1 + ${pct}/100 = ${fmtP(cm)}${PDI}.` : `عند تخفيض ${LRI}${pct}%${PDI}، المعامل الضربي هو ${LRI}1 − ${pct}/100 = ${fmtP(cm)}${PDI}.`,
      en: kind==='a' ? `For a ${pct}% increase, the multiplier is 1 + ${pct}/100 = ${fmtP(cm)}.` : `For a ${pct}% discount, the multiplier is 1 − ${pct}/100 = ${fmtP(cm)}.`,
      ans:`× ${fmtP(cm)}`,
      hint:{
        fr:`💡 Augmentation (+p%) : coefficient = 1 + p/100. Réduction (−p%) : coefficient = 1 − p/100.`,
        ar:`💡 زيادة (+p%) ← معامل الضرب = <bdi>1 + p/100</bdi>. تخفيض (−p%) ← معامل الضرب = <bdi>1 − p/100</bdi>.`,
        en:`💡 Increase (+p%) → coefficient = 1 + p/100. Discount (−p%) → coefficient = 1 − p/100.`
      }
    });
  });
  return bank;
}
const PBANK = buildPropBank();

function arPropHTML(ar){
  return ar.replace(/\u2066([^\u2069]*)\u2069/g, '<span dir="ltr" style="unicode-bidi:isolate;display:inline-block">$1</span>');
}
window.viewPropExamples = function(){
  let html = `<div class="card" style="font-size:.85rem;color:var(--text2)">📝 ${PBANK.length} ${LANG==='ar'?'مثالاً':LANG==='fr'?'exemples':'examples'}</div>`;
  PBANK.forEach((b,i)=>{
    html += `<div class="ex-item">
      <div class="ex-q" dir="ltr">${i+1}. ${b.pb} = <span style="color:var(--green)">${b.ans}</span>
        <button class="spk" onclick="speakProp(${i},'fr')">🔊</button></div>
      <div class="expl">
        <div class="fr-t"><span class="fl" onclick="speakProp(${i},'fr')">🇫🇷</span> ${b.fr}</div>
        <div class="ar-l" style="font-size:.85rem;line-height:1.7"><span class="fl" onclick="speakProp(${i},'ar')">🇸🇾</span> ${arPropHTML(b.ar)}</div>
        <div class="en-t"><span class="fl" onclick="speakProp(${i},'en')">🇬🇧</span> ${b.en}</div>
      </div>
    </div>`;
  });
  show(html);
};
window.speakProp = function(i, lang){ speak(PBANK[i][lang].replace(/[\u2066\u2069]/g,''), lang); };

/* ================= QUIZ (MCQ) ================= */
const QUIZ = [
  {q:{ar:'سعر 1 kg هو 3 €، فما سعر 4 kg؟', fr:'Si 1 kg coûte 3 €, combien coûtent 4 kg ?', en:'If 1 kg costs €3, how much do 4 kg cost?'},
   opts:['7 €','12 €','15 €'], correct:1,
   expl:{ar:'نضرب الكمية في السعر: 4 × 3 = 12 €', fr:'On multiplie : 4 × 3 = 12 €.', en:'Multiply: 4 × 3 = €12.'}},
  {q:{ar:'سعر منتج 100 € عليه تخفيض 20%، ما السعر الجديد؟', fr:'Un article à 100 € a une réduction de 20 %. Quel est le nouveau prix ?', en:'A €100 item has a 20% discount. What is the new price?'},
   opts:['80 €','90 €','120 €'], correct:0,
   expl:{ar:'100 × 0,80 = 80 € (تخفيض 20% نضرب في 0,80)', fr:'100 × 0,80 = 80 € (réduction de 20 % → × 0,80).', en:'100 × 0.80 = €80 (20% discount → × 0.80).'}},
  {q:{ar:'قطعت سيارة 120 km خلال ساعتين، فما سرعتها؟', fr:'Une voiture parcourt 120 km en 2 heures. Quelle est sa vitesse ?', en:'A car covers 120 km in 2 hours. What is its speed?'},
   opts:['60 km/h','120 km/h','240 km/h'], correct:0,
   expl:{ar:'السرعة = المسافة ÷ الزمن = 120 ÷ 2 = 60 km/h', fr:'Vitesse = Distance ÷ Temps = 120 ÷ 2 = 60 km/h.', en:'Speed = Distance ÷ Time = 120 ÷ 2 = 60 km/h.'}},
  {q:{ar:'ما المعامل الضربي عند زيادة 10%؟', fr:'Quel est le coefficient multiplicateur pour une augmentation de 10 % ?', en:'What is the multiplier for a 10% increase?'},
   opts:['0,90','1,10','1,20'], correct:1,
   expl:{ar:'زيادة 10% ← 1 + 10/100 = 1,10', fr:'Augmentation de 10 % → 1 + 10/100 = 1,10.', en:'10% increase → 1 + 10/100 = 1.10.'}},
  {q:{ar:'سعر 2 kg هو 4 €، فما سعر 5 kg؟ (ضرب تبادلي)', fr:'Si 2 kg coûtent 4 €, combien coûtent 5 kg ? (produit en croix)', en:'If 2 kg cost €4, how much do 5 kg cost? (cross multiplication)'},
   opts:['8 €','10 €','12 €'], correct:1,
   expl:{ar:'X = (5 × 4) ÷ 2 = 20 ÷ 2 = 10 €', fr:'X = (5 × 4) ÷ 2 = 20 ÷ 2 = 10 €.', en:'X = (5 × 4) ÷ 2 = 20 ÷ 2 = €10.'}},
  {q:{ar:'ما المعامل الضربي عند تخفيض 20%؟', fr:'Quel est le coefficient multiplicateur pour une réduction de 20 % ?', en:'What is the multiplier for a 20% discount?'},
   opts:['0,80','1,20','0,20'], correct:0,
   expl:{ar:'تخفيض 20% ← 1 − 20/100 = 0,80', fr:'Réduction de 20 % → 1 − 20/100 = 0,80.', en:'20% discount → 1 − 20/100 = 0.80.'}},
];
const QUIZ_TABLES = [
  {q:{ar:'ما معامل التناسب؟ السطر العلوي: 2 ، 5 — السطر السفلي: 8 ، 20', fr:'Quel est le coefficient ? Haut : 2, 5 — Bas : 8, 20', en:'What is the coefficient? Top: 2, 5 — Bottom: 8, 20'},
   opts:['× 3','× 4','× 5'], correct:1,
   expl:{ar:'2 × 4 = 8 و 5 × 4 = 20 — المعامل 4', fr:'2 × 4 = 8 et 5 × 4 = 20 — coefficient 4.', en:'2 × 4 = 8 and 5 × 4 = 20 — coefficient 4.'}},
  {q:{ar:'ما معامل التناسب؟ السطر العلوي: 3 ، 4 — السطر السفلي: 24 ، 32', fr:'Quel est le coefficient ? Haut : 3, 4 — Bas : 24, 32', en:'What is the coefficient? Top: 3, 4 — Bottom: 24, 32'},
   opts:['× 6','× 7','× 8'], correct:2,
   expl:{ar:'3 × 8 = 24 و 4 × 8 = 32 — المعامل 8', fr:'3 × 8 = 24 et 4 × 8 = 32 — coefficient 8.', en:'3 × 8 = 24 and 4 × 8 = 32 — coefficient 8.'}},
  {q:{ar:'21 أصبحت 7، ما العملية؟', fr:'21 devient 7. Quelle opération ?', en:'21 becomes 7. Which operation?'},
   opts:['× 3','÷ 3','+ 3'], correct:1,
   expl:{ar:'21 ÷ 3 = 7 — نقسم على 3 من الأعلى إلى الأسفل', fr:'21 ÷ 3 = 7 — on divise par 3 de haut en bas.', en:'21 ÷ 3 = 7 — divide by 3 from top to bottom.'}},
  {q:{ar:'احسب القيمة المجهولة: 42 ↔ ؟ و 72 ↔ 24', fr:'Calcule la valeur manquante : 42 ↔ ? et 72 ↔ 24', en:'Find the missing value: 42 ↔ ? and 72 ↔ 24'},
   opts:['12','14','16'], correct:1,
   expl:{ar:'الضرب التبادلي: 42 × 24 = 1008 ثم 1008 ÷ 72 = 14', fr:'Produit en croix : 42 × 24 = 1008 puis 1008 ÷ 72 = 14.', en:'Cross multiplication: 42 × 24 = 1008 then 1008 ÷ 72 = 14.'}},
,
  {q:{ar:'احسب: 16 × 36 ÷ 52 = ؟', fr:'16 × 36 ÷ 52 = ?', en:'16 × 36 ÷ 52 = ?'},
   opts:['10','11','12'], correct:1,
   expl:{ar:'16 × 36 = 576 ثم 576 ÷ 52 ≈ 11,08 ← بالتقريب 11', fr:'16 × 36 = 576 puis 576 ÷ 52 ≈ 11,08 → arrondi 11.', en:'16 × 36 = 576 then 576 ÷ 52 ≈ 11.08 → rounds to 11.'}},
  {q:{ar:'احسب بالتقريب: 75 × 36 ÷ 52 ≈ ؟', fr:'75 × 36 ÷ 52 ≈ ?', en:'75 × 36 ÷ 52 ≈ ?'},
   opts:['50','51','52'], correct:2,
   expl:{ar:'75 × 36 = 2700 ثم 2700 ÷ 52 ≈ 51,9 ← بالتقريب 52', fr:'75 × 36 = 2700 puis 2700 ÷ 52 ≈ 51,9 → arrondi 52.', en:'75 × 36 = 2700 then 2700 ÷ 52 ≈ 51.9 → rounds to 52.'}},
  {q:{ar:'في مسألة غسل الصحون: ما معامل التناسب؟', fr:'Quel est le coefficient de proportionnalité (plonge) ?', en:'What is the coefficient of proportionality (dishwashing)?'},
   opts:['2,5','104','60'], correct:0,
   expl:{ar:'المعامل 2,5 — نضرب عدد الزبائن في 2,5 للحصول على الدقائق', fr:'Le coefficient est 2,5 — on multiplie les clients par 2,5.', en:'The coefficient is 2.5 — multiply customers by 2.5.'}},
  {q:{ar:'104 × 2,5 = ؟', fr:'104 × 2,5 = ?', en:'104 × 2.5 = ?'},
   opts:['240 minutes','260 minutes','280 minutes'], correct:1,
   expl:{ar:'104 × 2,5 = 260 دقيقة', fr:'104 × 2,5 = 260 minutes.', en:'104 × 2.5 = 260 minutes.'}},
  {q:{ar:'260 minutes = ؟', fr:'260 minutes = ?', en:'260 minutes = ?'},
   opts:['4 h 10 min','4 h 20 min','5 h'], correct:1,
   expl:{ar:'260 ÷ 60 = 4 ساعات والباقي 20 دقيقة ← 4h20', fr:'260 ÷ 60 = 4 h et il reste 20 min → 4 h 20.', en:'260 ÷ 60 = 4 h with 20 min left → 4 h 20.'}}
];
const QUIZ_COEF = [
  {q:{ar:"من 4 إلى 20، ما المعامل؟",fr:"De 4 à 20, quel est le coefficient ?",en:"From 4 to 20, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 2","× 5","× 10"], correct:1,
   expl:{ar:"20 ÷ 4 = 5",fr:"20 ÷ 4 = 5.",en:"20 ÷ 4 = 5."}},
  {q:{ar:"من 6 إلى 30، ما المعامل؟",fr:"De 6 à 30, quel est le coefficient ?",en:"From 6 to 30, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 3","× 4","× 5"], correct:2,
   expl:{ar:"30 ÷ 6 = 5",fr:"30 ÷ 6 = 5.",en:"30 ÷ 6 = 5."}},
  {q:{ar:"من 8 إلى 4، ما المعامل؟",fr:"De 8 à 4, quel est le coefficient ?",en:"From 8 to 4, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 0,5","× 2","× 4"], correct:0,
   expl:{ar:"4 ÷ 8 = 0,5",fr:"4 ÷ 8 = 0,5.",en:"4 ÷ 8 = 0.5."}},
  {q:{ar:"من 20 إلى 2، ما المعامل؟",fr:"De 20 à 2, quel est le coefficient ?",en:"From 20 to 2, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 0,1","× 0,2","× 2"], correct:0,
   expl:{ar:"2 ÷ 20 = 0,1",fr:"2 ÷ 20 = 0,1.",en:"2 ÷ 20 = 0.1."}},
  {q:{ar:"من 40 إلى 10، ما المعامل؟",fr:"De 40 à 10, quel est le coefficient ?",en:"From 40 to 10, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 0,5","× 0,25","× 4"], correct:1,
   expl:{ar:"10 ÷ 40 = 0,25",fr:"10 ÷ 40 = 0,25.",en:"10 ÷ 40 = 0.25."}},
  {q:{ar:"من 5 إلى 25، ما المعامل؟",fr:"De 5 à 25, quel est le coefficient ?",en:"From 5 to 25, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 4","× 5","× 10"], correct:1,
   expl:{ar:"25 ÷ 5 = 5",fr:"25 ÷ 5 = 5.",en:"25 ÷ 5 = 5."}},
  {q:{ar:"من 100 إلى 10، ما المعامل؟",fr:"De 100 à 10, quel est le coefficient ?",en:"From 100 to 10, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 0,1","× 0,5","× 10"], correct:0,
   expl:{ar:"10 ÷ 100 = 0,1",fr:"10 ÷ 100 = 0,1.",en:"10 ÷ 100 = 0.1."}},
  {q:{ar:"من 12 إلى 36، ما المعامل؟",fr:"De 12 à 36, quel est le coefficient ?",en:"From 12 to 36, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 2","× 3","× 4"], correct:1,
   expl:{ar:"36 ÷ 12 = 3",fr:"36 ÷ 12 = 3.",en:"36 ÷ 12 = 3."}},
  {q:{ar:"من 50 إلى 25، ما المعامل؟",fr:"De 50 à 25, quel est le coefficient ?",en:"From 50 to 25, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 0,25","× 0,5","× 2"], correct:1,
   expl:{ar:"25 ÷ 50 = 0,5",fr:"25 ÷ 50 = 0,5.",en:"25 ÷ 50 = 0.5."}},
  {q:{ar:"من 3 إلى 15، ما المعامل؟",fr:"De 3 à 15, quel est le coefficient ?",en:"From 3 to 15, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 3","× 5","× 10"], correct:1,
   expl:{ar:"15 ÷ 3 = 5",fr:"15 ÷ 3 = 5.",en:"15 ÷ 3 = 5."}}
];
const EXAM1 = [
  {q:{ar:"جدول: 2 قطعة = 6 €. ما سعر 4 قطع؟",fr:"Tableau : 2 pièces = 6 €. Prix de 4 pièces ?",en:"Table: 2 items = €6. Price of 4 items?"},
   hint:{ar:"💡 استعمل معامل الوحدة: كم وحدة صغيرة في الكبيرة؟ اضرب أو اقسم حسب الاتجاه.",fr:"💡 Utilise le facteur de conversion selon le sens.",en:"💡 Use the conversion factor according to the direction."},
   opts:["10 €","12 €","14 €"], correct:1,
   expl:{ar:"المعامل 3 — 4 × 3 = 12 €",fr:"Coefficient 3 → 4 × 3 = 12 €.",en:"Coefficient 3 → 4 × 3 = €12."}},
  {q:{ar:"ما معامل التناسب في الجدول نفسه؟",fr:"Quel est le coefficient de proportionnalité ?",en:"What is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["2","3","4"], correct:1,
   expl:{ar:"6 ÷ 2 = 3",fr:"6 ÷ 2 = 3.",en:"6 ÷ 2 = 3."}},
  {q:{ar:"5 كيلو تفاح بـ 12 €. ما سعر 8 كيلو؟",fr:"5 kg de pommes coûtent 12 €. Combien coûtent 8 kg ?",en:"5 kg of apples cost €12. How much do 8 kg cost?"},
   hint:{ar:"💡 الضرب التبادلي: اضرب القيمة المعروفة قطرياً ثم اقسم على القيمة المتبقية.",fr:"💡 Produit en croix : multiplie en diagonale puis divise.",en:"💡 Cross multiplication: multiply diagonally then divide."},
   opts:["16,20 €","19,20 €","20 €"], correct:1,
   expl:{ar:"الضرب التبادلي: 8 × 12 ÷ 5 = 19,20 €",fr:"Produit en croix : 8 × 12 ÷ 5 = 19,20 €.",en:"Cross multiplication: 8 × 12 ÷ 5 = €19.20."}},
  {q:{ar:"عامل يصنع 6 قطع في 30 دقيقة. كم دقيقة للقطعة الواحدة؟",fr:"6 pièces en 30 minutes. Combien de minutes pour une pièce ?",en:"6 items in 30 minutes. How many minutes per item?"},
   hint:{ar:"💡 حوّل الساعات إلى دقائق (× 60) ثم اجمع الدقائق المتبقية.",fr:"💡 Convertis les heures en minutes (× 60) puis ajoute le reste.",en:"💡 Convert hours to minutes (× 60) then add the remainder."},
   opts:["5 min","6 min","8 min"], correct:0,
   expl:{ar:"30 ÷ 6 = 5 دقائق",fr:"30 ÷ 6 = 5 minutes.",en:"30 ÷ 6 = 5 minutes."}},
  {q:{ar:"كم يحتاج لصناعة 20 قطعة؟",fr:"Combien de temps pour fabriquer 20 pièces ?",en:"How long for 20 items?"},
   hint:{ar:"💡 استعمل معامل الوحدة: كم وحدة صغيرة في الكبيرة؟ اضرب أو اقسم حسب الاتجاه.",fr:"💡 Utilise le facteur de conversion selon le sens.",en:"💡 Use the conversion factor according to the direction."},
   opts:["100 min","120 min","150 min"], correct:0,
   expl:{ar:"20 × 5 = 100 دقيقة",fr:"20 × 5 = 100 minutes.",en:"20 × 5 = 100 minutes."}},
  {q:{ar:"تخفيض 25% على 80 € — ما قيمة التخفيض؟",fr:"Réduction de 25 % sur 80 €. Quel est le montant ?",en:"25% discount on €80. What is the amount?"},
   hint:{ar:"💡 النسبة المئوية: اضرب السعر في النسبة ثم اقسم على 100.",fr:"💡 Pourcentage : multiplie le prix par le taux puis divise par 100.",en:"💡 Percentage: multiply the price by the rate then divide by 100."},
   opts:["15 €","20 €","25 €"], correct:1,
   expl:{ar:"80 × 25/100 = 20 €",fr:"80 × 25/100 = 20 €.",en:"80 × 25/100 = €20."}},
  {q:{ar:"ما السعر الجديد بعد التخفيض؟",fr:"Quel est le nouveau prix après réduction ?",en:"What is the new price after the discount?"},
   hint:{ar:"💡 استعمل معامل الوحدة: كم وحدة صغيرة في الكبيرة؟ اضرب أو اقسم حسب الاتجاه.",fr:"💡 Utilise le facteur de conversion selon le sens.",en:"💡 Use the conversion factor according to the direction."},
   opts:["50 €","60 €","65 €"], correct:1,
   expl:{ar:"80 − 20 = 60 €",fr:"80 − 20 = 60 €.",en:"80 − 20 = €60."}},
  {q:{ar:"2 L = ؟ mL",fr:"2 L = ? mL",en:"2 L = ? mL"},
   hint:{ar:"💡 من L إلى mL نضرب في 1000 (ثلاث خانات يميناً في الجدول).",fr:"💡 De L vers mL : on multiplie par 1 000.",en:"💡 From L to mL: multiply by 1,000."},
   opts:["200 mL","2 000 mL","20 000 mL"], correct:1,
   expl:{ar:"2 × 1000 = 2000 mL",fr:"2 × 1 000 = 2 000 mL.",en:"2 × 1,000 = 2,000 mL."}},
  {q:{ar:"750 mL = ؟ L",fr:"750 mL = ? L",en:"750 mL = ? L"},
   hint:{ar:"💡 إلى اللتر: نقسم على معامل الوحدة الأصلية (cL÷100, mL÷1000).",fr:"💡 Vers le litre : divise par le facteur de l\\u2019unité (cL ÷ 100, mL ÷ 1 000).",en:"💡 To liters: divide by the unit factor (cL ÷ 100, mL ÷ 1,000)."},
   opts:["0,75 L","7,5 L","75 L"], correct:0,
   expl:{ar:"750 ÷ 1000 = 0,75 L",fr:"750 ÷ 1 000 = 0,75 L.",en:"750 ÷ 1,000 = 0.75 L."}},
  {q:{ar:"4,5 L = ؟ cL",fr:"4,5 L = ? cL",en:"4.5 L = ? cL"},
   hint:{ar:"💡 من اللتر لوحدة أصغر نضرب (×10 لكل خانة يميناً).",fr:"💡 Du litre vers une unité plus petite : on multiplie (× 10 par colonne).",en:"💡 From liters to a smaller unit: multiply (× 10 per column)."},
   opts:["45 cL","450 cL","4 500 cL"], correct:1,
   expl:{ar:"4,5 × 100 = 450 cL",fr:"4,5 × 100 = 450 cL.",en:"4.5 × 100 = 450 cL."}}
];
const EXAM2 = [
  {q:{ar:"زجاجة فيها 1,5 لتر عصير. كم لتراً في 8 زجاجات؟",fr:"Une bouteille contient 1,5 L. Combien de litres dans 8 bouteilles ?",en:"One bottle contains 1.5 L. How many litres in 8 bottles?"},
   hint:{ar:"💡 استعمل معامل الوحدة: كم وحدة صغيرة في الكبيرة؟ اضرب أو اقسم حسب الاتجاه.",fr:"💡 Utilise le facteur de conversion selon le sens.",en:"💡 Use the conversion factor according to the direction."},
   opts:["10 L","12 L","14 L"], correct:1,
   expl:{ar:"8 × 1,5 = 12 L",fr:"8 × 1,5 = 12 L.",en:"8 × 1.5 = 12 L."}},
  {q:{ar:"3 كيلو جبن بـ 24 €. ما سعر الكيلو الواحد؟",fr:"3 kg de fromage coûtent 24 €. Quel est le prix au kg ?",en:"3 kg of cheese cost €24. What is the price per kg?"},
   hint:{ar:"💡 الضرب التبادلي: اضرب القيمة المعروفة قطرياً ثم اقسم على القيمة المتبقية.",fr:"💡 Produit en croix : multiplie en diagonale puis divise.",en:"💡 Cross multiplication: multiply diagonally then divide."},
   opts:["6 €","8 €","9 €"], correct:1,
   expl:{ar:"24 ÷ 3 = 8 €",fr:"24 ÷ 3 = 8 €.",en:"24 ÷ 3 = €8."}},
  {q:{ar:"كم سعر 5 كيلو جبن؟",fr:"Combien coûtent 5 kg de fromage ?",en:"How much do 5 kg of cheese cost?"},
   hint:{ar:"💡 الضرب التبادلي: اضرب القيمة المعروفة قطرياً ثم اقسم على القيمة المتبقية.",fr:"💡 Produit en croix : multiplie en diagonale puis divise.",en:"💡 Cross multiplication: multiply diagonally then divide."},
   opts:["35 €","40 €","45 €"], correct:1,
   expl:{ar:"5 × 8 = 40 €",fr:"5 × 8 = 40 €.",en:"5 × 8 = €40."}},
  {q:{ar:"تخفيض 15% على 60 € — ما قيمة التخفيض؟",fr:"Réduction de 15 % sur 60 €. Quel est le montant ?",en:"15% discount on €60. What is the amount?"},
   hint:{ar:"💡 النسبة المئوية: اضرب السعر في النسبة ثم اقسم على 100.",fr:"💡 Pourcentage : multiplie le prix par le taux puis divise par 100.",en:"💡 Percentage: multiply the price by the rate then divide by 100."},
   opts:["6 €","9 €","12 €"], correct:1,
   expl:{ar:"60 × 15/100 = 9 €",fr:"60 × 15/100 = 9 €.",en:"60 × 15/100 = €9."}},
  {q:{ar:"ما السعر النهائي للبنطال؟",fr:"Quel est le prix final du pantalon ?",en:"What is the final price of the trousers?"},
   hint:{ar:"💡 استعمل معامل الوحدة: كم وحدة صغيرة في الكبيرة؟ اضرب أو اقسم حسب الاتجاه.",fr:"💡 Utilise le facteur de conversion selon le sens.",en:"💡 Use the conversion factor according to the direction."},
   opts:["49 €","51 €","55 €"], correct:1,
   expl:{ar:"60 − 9 = 51 €",fr:"60 − 9 = 51 €.",en:"60 − 9 = €51."}},
  {q:{ar:"3 L = ؟ mL",fr:"3 L = ? mL",en:"3 L = ? mL"},
   hint:{ar:"💡 من L إلى mL نضرب في 1000 (ثلاث خانات يميناً في الجدول).",fr:"💡 De L vers mL : on multiplie par 1 000.",en:"💡 From L to mL: multiply by 1,000."},
   opts:["300 mL","3 000 mL","30 000 mL"], correct:1,
   expl:{ar:"3 × 1000 = 3000 mL",fr:"3 × 1 000 = 3 000 mL.",en:"3 × 1,000 = 3,000 mL."}},
  {q:{ar:"250 cL = ؟ L",fr:"250 cL = ? L",en:"250 cL = ? L"},
   hint:{ar:"💡 إلى اللتر: نقسم على معامل الوحدة الأصلية (cL÷100, mL÷1000).",fr:"💡 Vers le litre : divise par le facteur de l\\u2019unité (cL ÷ 100, mL ÷ 1 000).",en:"💡 To liters: divide by the unit factor (cL ÷ 100, mL ÷ 1,000)."},
   opts:["2,5 L","25 L","0,25 L"], correct:0,
   expl:{ar:"250 ÷ 100 = 2,5 L",fr:"250 ÷ 100 = 2,5 L.",en:"250 ÷ 100 = 2.5 L."}},
  {q:{ar:"1 500 mL = ؟ L",fr:"1 500 mL = ? L",en:"1,500 mL = ? L"},
   hint:{ar:"💡 إلى اللتر: نقسم على معامل الوحدة الأصلية (cL÷100, mL÷1000).",fr:"💡 Vers le litre : divise par le facteur de l\\u2019unité (cL ÷ 100, mL ÷ 1 000).",en:"💡 To liters: divide by the unit factor (cL ÷ 100, mL ÷ 1,000)."},
   opts:["15 L","1,5 L","150 L"], correct:1,
   expl:{ar:"1500 ÷ 1000 = 1,5 L",fr:"1 500 ÷ 1 000 = 1,5 L.",en:"1,500 ÷ 1,000 = 1.5 L."}},
  {q:{ar:"7,2 L = ؟ dL",fr:"7,2 L = ? dL",en:"7.2 L = ? dL"},
   hint:{ar:"💡 من اللتر لوحدة أصغر نضرب (×10 لكل خانة يميناً).",fr:"💡 Du litre vers une unité plus petite : on multiplie (× 10 par colonne).",en:"💡 From liters to a smaller unit: multiply (× 10 per column)."},
   opts:["72 dL","7,2 dL","720 dL"], correct:0,
   expl:{ar:"7,2 × 10 = 72 dL",fr:"7,2 × 10 = 72 dL.",en:"7.2 × 10 = 72 dL."}},
  {q:{ar:"المدة من 8:15 إلى 12:45؟",fr:"Durée entre 8 h 15 et 12 h 45 ?",en:"Duration between 8:15 and 12:45?"},
   hint:{ar:"💡 حوّل الساعات إلى دقائق (× 60) ثم اجمع الدقائق المتبقية.",fr:"💡 Convertis les heures en minutes (× 60) puis ajoute le reste.",en:"💡 Convert hours to minutes (× 60) then add the remainder."},
   opts:["4 h 15","4 h 30","5 h"], correct:1,
   expl:{ar:"من 8:15 إلى 12:15 أربع ساعات + 30 دقيقة",fr:"De 8 h 15 à 12 h 15 = 4 h, plus 30 min.",en:"8:15 to 12:15 = 4 h, plus 30 min."}},
  {q:{ar:"4 h 30 بالدقائق؟",fr:"4 h 30 en minutes ?",en:"4 h 30 in minutes?"},
   hint:{ar:"💡 حوّل الساعات إلى دقائق (× 60) ثم اجمع الدقائق المتبقية.",fr:"💡 Convertis les heures en minutes (× 60) puis ajoute le reste.",en:"💡 Convert hours to minutes (× 60) then add the remainder."},
   opts:["240 min","260 min","270 min"], correct:2,
   expl:{ar:"4 × 60 + 30 = 270 دقيقة",fr:"4 × 60 + 30 = 270 minutes.",en:"4 × 60 + 30 = 270 minutes."}}
];
const BANK20 = [
  {q:{ar:"متى تكون كميتان متناسبتين؟",fr:"Deux grandeurs sont proportionnelles si…",en:"Two quantities are proportional if…"},
   hint:{ar:"💡 التناسبية تعني ضرباً في عدد ثابت — ابحث عن النسبة الثابتة بين السطرين.",fr:"💡 Proportionnalité = multiplication par un nombre constant.",en:"💡 Proportionality = multiplication by a constant number."},
   opts:["نضيف العدد نفسه دائماً — On ajoute le même nombre","نضرب في العدد نفسه — On multiplie par le même nombre","نطرح 2 دائماً — On soustrait 2"], correct:1,
   expl:{ar:"التناسبية = ضرب في عدد ثابت غير صفري",fr:"Proportionnalité = multiplication par un nombre non nul.",en:"Proportionality = multiplication by a non-zero number."}},
  {q:{ar:"أي جدول يمثل التناسبية؟",fr:"Quel tableau est un tableau de proportionnalité ?",en:"Which table is a proportionality table?"},
   hint:{ar:"💡 التناسبية تعني ضرباً في عدد ثابت — ابحث عن النسبة الثابتة بين السطرين.",fr:"💡 Proportionnalité = multiplication par un nombre constant.",en:"💡 Proportionality = multiplication by a constant number."},
   opts:["2→5 ; 4→10 ; 6→15","2→5 ; 4→10 ; 6→14","3→6 ; 5→10 ; 7→12"], correct:0,
   expl:{ar:"كل سطر × 2,5 — نسبة ثابتة",fr:"Chaque ligne × 2,5 — rapport constant.",en:"Each row × 2.5 — constant ratio."}},
  {q:{ar:"القطعة بـ 3 €. كم سعر 7 قطع؟",fr:"Une pièce coûte 3 €. Combien coûtent 7 pièces ?",en:"One item costs €3. How much do 7 items cost?"},
   hint:{ar:"💡 الضرب التبادلي: اضرب القيمة المعروفة قطرياً ثم اقسم على القيمة المتبقية.",fr:"💡 Produit en croix : multiplie en diagonale puis divise.",en:"💡 Cross multiplication: multiply diagonally then divide."},
   opts:["18 €","21 €","24 €"], correct:1,
   expl:{ar:"7 × 3 = 21 €",fr:"7 × 3 = 21 €.",en:"7 × 3 = €21."}},
  {q:{ar:"5 كيلو بـ 20 €. كم سعر 2 كيلو؟",fr:"5 kg coûtent 20 €. 2 kg coûtent…",en:"5 kg cost €20. 2 kg cost…"},
   hint:{ar:"💡 الضرب التبادلي: اضرب القيمة المعروفة قطرياً ثم اقسم على القيمة المتبقية.",fr:"💡 Produit en croix : multiplie en diagonale puis divise.",en:"💡 Cross multiplication: multiply diagonally then divide."},
   opts:["4 €","8 €","10 €"], correct:1,
   expl:{ar:"2 × 20 ÷ 5 = 8 €",fr:"2 × 20 ÷ 5 = 8 €.",en:"2 × 20 ÷ 5 = €8."}},
  {q:{ar:"من 4 إلى 28، ما المعامل؟",fr:"On passe de 4 à 28. Quel est le coefficient ?",en:"From 4 to 28, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 6","× 7","× 8"], correct:1,
   expl:{ar:"28 ÷ 4 = 7",fr:"28 ÷ 4 = 7.",en:"28 ÷ 4 = 7."}},
  {q:{ar:"من 30 إلى 6، ما المعامل؟",fr:"On passe de 30 à 6. Quel est le coefficient ?",en:"From 30 to 6, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 0,2","× 2","× 5"], correct:0,
   expl:{ar:"6 ÷ 30 = 0,2",fr:"6 ÷ 30 = 0,2.",en:"6 ÷ 30 = 0.2."}},
  {q:{ar:"من 8 إلى 2، ما المعامل؟",fr:"On passe de 8 à 2. Quel est le coefficient ?",en:"From 8 to 2, what is the coefficient?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["× 2","× 0,25","× 4"], correct:1,
   expl:{ar:"2 ÷ 8 = 0,25",fr:"2 ÷ 8 = 0,25.",en:"2 ÷ 8 = 0.25."}},
  {q:{ar:"15 × ؟ = 45",fr:"15 × ? = 45",en:"15 × ? = 45"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["2","3","4"], correct:1,
   expl:{ar:"45 ÷ 15 = 3",fr:"45 ÷ 15 = 3.",en:"45 ÷ 15 = 3."}},
  {q:{ar:"4 كيلو بـ 10 €. كم سعر 7 كيلو؟",fr:"4 kg coûtent 10 €. Combien coûtent 7 kg ?",en:"4 kg cost €10. How much do 7 kg cost?"},
   hint:{ar:"💡 الضرب التبادلي: اضرب القيمة المعروفة قطرياً ثم اقسم على القيمة المتبقية.",fr:"💡 Produit en croix : multiplie en diagonale puis divise.",en:"💡 Cross multiplication: multiply diagonally then divide."},
   opts:["15 €","17,50 €","20 €"], correct:1,
   expl:{ar:"7 × 10 ÷ 4 = 17,50 €",fr:"7 × 10 ÷ 4 = 17,50 €.",en:"7 × 10 ÷ 4 = €17.50."}},
  {q:{ar:"5 دفاتر بـ 12 €. كم سعر 8؟",fr:"5 cahiers coûtent 12 €. Combien coûtent 8 cahiers ?",en:"5 notebooks cost €12. How much do 8 cost?"},
   hint:{ar:"💡 الضرب التبادلي: اضرب القيمة المعروفة قطرياً ثم اقسم على القيمة المتبقية.",fr:"💡 Produit en croix : multiplie en diagonale puis divise.",en:"💡 Cross multiplication: multiply diagonally then divide."},
   opts:["18,20 €","19,20 €","20,20 €"], correct:1,
   expl:{ar:"8 × 12 ÷ 5 = 19,20 €",fr:"8 × 12 ÷ 5 = 19,20 €.",en:"8 × 12 ÷ 5 = €19.20."}},
  {q:{ar:"3 كيلو بـ 9 €. ما سعر 5 كيلو؟",fr:"3 kg coûtent 9 €. Quel est le prix de 5 kg ?",en:"3 kg cost €9. What is the price of 5 kg?"},
   hint:{ar:"💡 الضرب التبادلي: اضرب القيمة المعروفة قطرياً ثم اقسم على القيمة المتبقية.",fr:"💡 Produit en croix : multiplie en diagonale puis divise.",en:"💡 Cross multiplication: multiply diagonally then divide."},
   opts:["12 €","15 €","18 €"], correct:1,
   expl:{ar:"5 × 9 ÷ 3 = 15 €",fr:"5 × 9 ÷ 3 = 15 €.",en:"5 × 9 ÷ 3 = €15."}},
  {q:{ar:"8 قطع بـ 12 €. كم سعر 10 قطع؟",fr:"8 objets coûtent 12 €. Combien coûtent 10 objets ?",en:"8 items cost €12. How much do 10 items cost?"},
   hint:{ar:"💡 الضرب التبادلي: اضرب القيمة المعروفة قطرياً ثم اقسم على القيمة المتبقية.",fr:"💡 Produit en croix : multiplie en diagonale puis divise.",en:"💡 Cross multiplication: multiply diagonally then divide."},
   opts:["14 €","15 €","16 €"], correct:1,
   expl:{ar:"10 × 12 ÷ 8 = 15 €",fr:"10 × 12 ÷ 8 = 15 €.",en:"10 × 12 ÷ 8 = €15."}},
  {q:{ar:"احسب 20% من 150 €",fr:"Calculez 20 % de 150 €.",en:"Calculate 20% of €150."},
   hint:{ar:"💡 النسبة المئوية: اضرب السعر في النسبة ثم اقسم على 100.",fr:"💡 Pourcentage : multiplie le prix par le taux puis divise par 100.",en:"💡 Percentage: multiply the price by the rate then divide by 100."},
   opts:["20 €","30 €","40 €"], correct:1,
   expl:{ar:"150 × 20/100 = 30 €",fr:"150 × 20/100 = 30 €.",en:"150 × 20/100 = €30."}},
  {q:{ar:"سلعة 80 € بتخفيض 25%. ما قيمة التخفيض؟",fr:"Réduction de 25 % sur 80 €. Quel est le montant ?",en:"25% discount on €80. What is the amount?"},
   hint:{ar:"💡 النسبة المئوية: اضرب السعر في النسبة ثم اقسم على 100.",fr:"💡 Pourcentage : multiplie le prix par le taux puis divise par 100.",en:"💡 Percentage: multiply the price by the rate then divide by 100."},
   opts:["15 €","20 €","25 €"], correct:1,
   expl:{ar:"80 × 25/100 = 20 €",fr:"80 × 25/100 = 20 €.",en:"80 × 25/100 = €20."}},
  {q:{ar:"سلعة 50 € زاد سعرها 10%. ما السعر الجديد؟",fr:"Un article à 50 € augmente de 10 %. Nouveau prix ?",en:"A €50 item increases by 10%. New price?"},
   hint:{ar:"💡 النسبة المئوية: اضرب السعر في النسبة ثم اقسم على 100.",fr:"💡 Pourcentage : multiplie le prix par le taux puis divise par 100.",en:"💡 Percentage: multiply the price by the rate then divide by 100."},
   opts:["52 €","55 €","60 €"], correct:1,
   expl:{ar:"50 × 1,10 = 55 €",fr:"50 × 1,10 = 55 €.",en:"50 × 1.10 = €55."}},
  {q:{ar:"15 تمثل كم بالمئة من 60؟",fr:"15 représente quel pourcentage de 60 ?",en:"15 is what percentage of 60?"},
   hint:{ar:"💡 النسبة المئوية: اضرب السعر في النسبة ثم اقسم على 100.",fr:"💡 Pourcentage : multiplie le prix par le taux puis divise par 100.",en:"💡 Percentage: multiply the price by the rate then divide by 100."},
   opts:["20 %","25 %","30 %"], correct:1,
   expl:{ar:"15 ÷ 60 × 100 = 25%",fr:"15 ÷ 60 × 100 = 25 %.",en:"15 ÷ 60 × 100 = 25%."}},
  {q:{ar:"زيادة 20% — ما معامل الضرب؟",fr:"Augmentation de 20 %. Quel est le coefficient multiplicateur ?",en:"20% increase. What is the multiplier?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["1,20","0,80","1,02"], correct:0,
   expl:{ar:"1 + 20/100 = 1,20",fr:"1 + 20/100 = 1,20.",en:"1 + 20/100 = 1.20."}},
  {q:{ar:"تخفيض 15% — ما معامل الضرب؟",fr:"Réduction de 15 %. Quel est le coefficient multiplicateur ?",en:"15% discount. What is the multiplier?"},
   hint:{ar:"💡 المعامل = القيمة الثانية ÷ القيمة الأولى. جرّب القسمة على الآلة إن تعذّر ذهنياً.",fr:"💡 Coefficient = deuxième valeur ÷ première valeur.",en:"💡 Coefficient = second value ÷ first value."},
   opts:["1,15","0,85","0,15"], correct:1,
   expl:{ar:"1 − 15/100 = 0,85",fr:"1 − 15/100 = 0,85.",en:"1 − 15/100 = 0.85."}},
  {q:{ar:"120 € × 1,25 = ؟",fr:"Un prix de 120 € est multiplié par 1,25. Nouveau prix ?",en:"€120 multiplied by 1.25. New price?"},
   hint:{ar:"💡 استعمل معامل الوحدة: كم وحدة صغيرة في الكبيرة؟ اضرب أو اقسم حسب الاتجاه.",fr:"💡 Utilise le facteur de conversion selon le sens.",en:"💡 Use the conversion factor according to the direction."},
   opts:["125 €","140 €","150 €"], correct:2,
   expl:{ar:"120 × 1,25 = 150 €",fr:"120 × 1,25 = 150 €.",en:"120 × 1.25 = €150."}},
  {q:{ar:"80 € بعد تخفيض 10% — السعر النهائي؟",fr:"80 € après une réduction de 10 %. Prix final ?",en:"€80 after a 10% discount. Final price?"},
   hint:{ar:"💡 النسبة المئوية: اضرب السعر في النسبة ثم اقسم على 100.",fr:"💡 Pourcentage : multiplie le prix par le taux puis divise par 100.",en:"💡 Percentage: multiply the price by the rate then divide by 100."},
   opts:["70 €","72 €","78 €"], correct:1,
   expl:{ar:"80 × 0,90 = 72 €",fr:"80 × 0,90 = 72 €.",en:"80 × 0.90 = €72."}}
];
const REV5 = [
  {q:{ar:"معامل التناسب: 2 × ؟ = 8",fr:"Le coefficient : 2 × ? = 8",en:"The coefficient: 2 × ? = 8"},
   opts:["2","4","6"], correct:1,
   expl:{ar:"8 ÷ 2 = 4",fr:"8 ÷ 2 = 4.",en:"8 ÷ 2 = 4."}},
  {q:{ar:"سعر 5 قطع هو 20 €. ما سعر القطعة الواحدة؟",fr:"5 pièces coûtent 20 €. Quel est le prix unitaire ?",en:"5 items cost €20. What is the unit price?"},
   opts:["2 €","4 €","5 €"], correct:1,
   expl:{ar:"20 ÷ 5 = 4 €",fr:"20 ÷ 5 = 4 €.",en:"20 ÷ 5 = €4."}},
  {q:{ar:"زيادة 100 € بنسبة 10% تعطي:",fr:"100 € augmentés de 10 % donnent :",en:"€100 increased by 10% gives:"},
   opts:["110 €","90 €","120 €"], correct:0,
   expl:{ar:"100 × 1,10 = 110 €",fr:"100 × 1,10 = 110 €.",en:"100 × 1.10 = €110."}},
  {q:{ar:"تخفيض 200 € بنسبة 20% يعطي:",fr:"200 € réduits de 20 % donnent :",en:"€200 reduced by 20% gives:"},
   opts:["180 €","160 €","150 €"], correct:1,
   expl:{ar:"200 × 0,80 = 160 €",fr:"200 × 0,80 = 160 €.",en:"200 × 0.80 = €160."}},
  {q:{ar:"سيارة قطعت 150 km في ساعتين. سرعتها؟",fr:"Une voiture parcourt 150 km en 2 h. Quelle est sa vitesse ?",en:"A car covers 150 km in 2 h. What is its speed?"},
   opts:["60 km/h","75 km/h","100 km/h"], correct:1,
   expl:{ar:"150 ÷ 2 = 75 km/h",fr:"150 ÷ 2 = 75 km/h.",en:"150 ÷ 2 = 75 km/h."}}
];
const EXAM3 = [
  {q:{ar:"4 كيلو تفاح بـ 12 €. كم سعر 7 كيلو؟",fr:"4 kg de pommes coûtent 12 €. Combien coûtent 7 kg ?",en:"4 kg of apples cost €12. How much do 7 kg cost?"},
   opts:["18 €","21 €","24 €"], correct:1,
   expl:{ar:"7 × 12 ÷ 4 = 21 €",fr:"7 × 12 ÷ 4 = 21 €.",en:"7 × 12 ÷ 4 = €21."}},
  {q:{ar:"سلعة 100 € بتخفيض 25%. السعر النهائي؟",fr:"Un article à 100 €, réduction de 25 %. Prix final ?",en:"A €100 item, 25% discount. Final price?"},
   opts:["75 €","80 €","25 €"], correct:0,
   expl:{ar:"100 × 0,75 = 75 €",fr:"100 × 0,75 = 75 €.",en:"100 × 0.75 = €75."}},
  {q:{ar:"راتب 2000 € زاد 5%. الراتب الجديد؟",fr:"Un salaire de 2 000 € augmente de 5 %. Nouveau salaire ?",en:"A €2,000 salary increases by 5%. New salary?"},
   opts:["2 050 €","2 100 €","2 500 €"], correct:1,
   expl:{ar:"2000 × 1,05 = 2100 €",fr:"2 000 × 1,05 = 2 100 €.",en:"2,000 × 1.05 = €2,100."}},
  {q:{ar:"معامل التناسب من 3 إلى 15؟",fr:"Le coefficient de proportionnalité de 3 vers 15 ?",en:"The coefficient from 3 to 15?"},
   opts:["3","5","12"], correct:1,
   expl:{ar:"15 ÷ 3 = 5",fr:"15 ÷ 3 = 5.",en:"15 ÷ 3 = 5."}},
  {q:{ar:"سيارة قطعت 180 km في ساعتين. سرعتها؟",fr:"Une voiture parcourt 180 km en 2 h. Vitesse ?",en:"A car covers 180 km in 2 h. Speed?"},
   opts:["90 km/h","100 km/h","80 km/h"], correct:0,
   expl:{ar:"180 ÷ 2 = 90 km/h",fr:"180 ÷ 2 = 90 km/h.",en:"180 ÷ 2 = 90 km/h."}},
  {q:{ar:"2,5 ساعة بالدقائق؟",fr:"2,5 heures en minutes ?",en:"2.5 hours in minutes?"},
   opts:["120 min","150 min","250 min"], correct:1,
   expl:{ar:"2,5 × 60 = 150 دقيقة",fr:"2,5 × 60 = 150 minutes.",en:"2.5 × 60 = 150 minutes."}},
  {q:{ar:"6 زجاجات بـ 9 €. كم سعر 12 زجاجة؟",fr:"6 bouteilles coûtent 9 €. Combien coûtent 12 bouteilles ?",en:"6 bottles cost €9. How much do 12 bottles cost?"},
   opts:["12 €","18 €","24 €"], correct:1,
   expl:{ar:"12 × 9 ÷ 6 = 18 €",fr:"12 × 9 ÷ 6 = 18 €.",en:"12 × 9 ÷ 6 = €18."}},
  {q:{ar:"20% من 150 €؟",fr:"20 % de 150 € ?",en:"20% of €150?"},
   opts:["20 €","25 €","30 €"], correct:2,
   expl:{ar:"150 × 20/100 = 30 €",fr:"150 × 20/100 = 30 €.",en:"150 × 20/100 = €30."}},
  {q:{ar:"300 km بسرعة 100 km/h. المدة؟",fr:"300 km parcourus à 100 km/h. Durée ?",en:"300 km at 100 km/h. Duration?"},
   opts:["2 h","3 h","4 h"], correct:1,
   expl:{ar:"300 ÷ 100 = 3 ساعات",fr:"300 ÷ 100 = 3 h.",en:"300 ÷ 100 = 3 h."}},
  {q:{ar:"80 € زادت 10%. السعر الجديد؟",fr:"Un article à 80 € augmente de 10 %. Nouveau prix ?",en:"A €80 item increases by 10%. New price?"},
   opts:["88 €","90 €","70 €"], correct:0,
   expl:{ar:"80 × 1,10 = 88 €",fr:"80 × 1,10 = 88 €.",en:"80 × 1.10 = €88."}}
];
const CM4 = [
  {q:{ar:"سعر 100 € زاد 20%. ما معامل الضرب؟",fr:"Un prix de 100 € augmente de 20 %. Quel est le coefficient ?",en:"A €100 price increases by 20%. What is the coefficient?"},
   opts:["1,20","0,80","1,02"], correct:0,
   expl:{ar:"1 + 20/100 = 1,20",fr:"1 + 20/100 = 1,20.",en:"1 + 20/100 = 1.20."}},
  {q:{ar:"سعر 200 € انخفض 15%. ما معامل الضرب؟",fr:"Un prix de 200 € diminue de 15 %. Quel est le coefficient ?",en:"A €200 price decreases by 15%. What is the coefficient?"},
   opts:["1,15","0,85","0,15"], correct:1,
   expl:{ar:"1 − 15/100 = 0,85",fr:"1 − 15/100 = 0,85.",en:"1 − 15/100 = 0.85."}},
  {q:{ar:"سعر انتقل من 50 € إلى 60 €. ما نسبة التغير؟",fr:"Un prix passe de 50 € à 60 €. Quel est le taux ?",en:"A price goes from €50 to €60. What is the rate?"},
   opts:["10 %","15 %","20 %"], correct:2,
   expl:{ar:"60÷50 = 1,20 ← (1,20−1)×100 = +20%",fr:"60 ÷ 50 = 1,20 → (1,20 − 1) × 100 = +20 %.",en:"60 ÷ 50 = 1.20 → (1.20 − 1) × 100 = +20%."}},
  {q:{ar:"سعر انتقل من 80 € إلى 72 €. ما نسبة التخفيض؟",fr:"Un prix passe de 80 € à 72 €. Quelle est la diminution ?",en:"A price goes from €80 to €72. What is the decrease?"},
   opts:["8 %","10 %","12 %"], correct:1,
   expl:{ar:"72÷80 = 0,90 ← (1−0,90)×100 = 10%",fr:"72 ÷ 80 = 0,90 → (1 − 0,90) × 100 = 10 %.",en:"72 ÷ 80 = 0.90 → (1 − 0.90) × 100 = 10%."}}
];
const PC4 = [
  {q:{ar:"25% على شكل عدد عشري؟",fr:"25 % sous forme décimale ?",en:"25% as a decimal?"},
   opts:["0,25","2,5","0,025"], correct:0,
   expl:{ar:"25 ÷ 100 = 0,25",fr:"25 ÷ 100 = 0,25.",en:"25 ÷ 100 = 0.25."}},
  {q:{ar:"15% من 200 €؟",fr:"15 % de 200 € ?",en:"15% of €200?"},
   opts:["15 €","30 €","45 €"], correct:1,
   expl:{ar:"200 × 0,15 = 30 €",fr:"200 × 0,15 = 30 €.",en:"200 × 0.15 = €30."}},
  {q:{ar:"50% من 80 €؟",fr:"50 % de 80 € ?",en:"50% of €80?"},
   opts:["20 €","40 €","50 €"], correct:1,
   expl:{ar:"80 × 0,50 = 40 €",fr:"80 × 0,50 = 40 €.",en:"80 × 0.50 = €40."}},
  {q:{ar:"7% على شكل كسر؟",fr:"7 % sous forme fractionnaire ?",en:"7% as a fraction?"},
   opts:["7/10","7/100","70/100"], correct:1,
   expl:{ar:"7% = 7/100",fr:"7 % = 7/100.",en:"7% = 7/100."}}
];
const FN5 = [
  {q:{ar:"ما معامل التناسب في مسألة الرحلة؟",fr:"Quel est le coefficient de proportionnalité ?",en:"What is the proportionality coefficient?"},
   opts:["150","1 500","3 000"], correct:1,
   expl:{ar:"3000 ÷ 2 = 1500",fr:"3 000 ÷ 2 = 1 500.",en:"3,000 ÷ 2 = 1,500."}},
  {q:{ar:"ما سعر الرحلة لـ 10 أشخاص؟",fr:"Quel est le prix pour 10 personnes ?",en:"What is the price for 10 people?"},
   opts:["10 000 €","12 000 €","15 000 €"], correct:2,
   expl:{ar:"10 × 1500 = 15 000 €",fr:"10 × 1 500 = 15 000 €.",en:"10 × 1,500 = €15,000."}},
  {q:{ar:"ما صيغة الدالة؟",fr:"Quelle est la formule de la fonction ?",en:"What is the function formula?"},
   opts:["f(x)=1500x","f(x)=x+1500","f(x)=1500÷x"], correct:0,
   expl:{ar:"f(x) = 1500x — دالة خطية",fr:"f(x) = 1 500x — fonction linéaire.",en:"f(x) = 1500x — linear function."}},
  {q:{ar:"ما سعر الرحلة لـ 15 شخصاً؟",fr:"Quel est le prix pour 15 personnes ?",en:"What is the price for 15 people?"},
   opts:["15 000 €","22 500 €","30 000 €"], correct:1,
   expl:{ar:"15 × 1500 = 22 500 €",fr:"15 × 1 500 = 22 500 €.",en:"15 × 1,500 = €22,500."}},
  {q:{ar:"خط التناسبية يمر بـ...",fr:"Une droite de proportionnalité passe par…",en:"A proportionality line passes through…"},
   opts:["النقطة (0 ; 0)","النقطة (1 ; 5) فقط","أي نقطة"], correct:0,
   expl:{ar:"تمر بنقطة الأصل (0 ; 0)",fr:"Elle passe par l’origine (0 ; 0).",en:"It passes through the origin (0 ; 0)."}}
];
const FX5 = [
  {q:{ar:"إذا كان x = 3 فما قيمة y؟ (f(x)=2x)",fr:"Si x = 3, quelle est la valeur de y ? (f(x)=2x)",en:"If x = 3, what is y? (f(x)=2x)"},
   opts:["3","6","9"], correct:1,
   expl:{ar:"2 × 3 = 6",fr:"2 × 3 = 6.",en:"2 × 3 = 6."}},
  {q:{ar:"إذا كان x = 5 فما قيمة y؟",fr:"Si x = 5, quelle est la valeur de y ?",en:"If x = 5, what is y?"},
   opts:["7","10","15"], correct:1,
   expl:{ar:"2 × 5 = 10",fr:"2 × 5 = 10.",en:"2 × 5 = 10."}},
  {q:{ar:"إذا كان y = 12 فما قيمة x؟",fr:"Si y = 12, quelle est la valeur de x ?",en:"If y = 12, what is x?"},
   opts:["4","6","8"], correct:1,
   expl:{ar:"12 ÷ 2 = 6",fr:"12 ÷ 2 = 6.",en:"12 ÷ 2 = 6."}},
  {q:{ar:"ما معامل التناسبية في f(x)=2x؟",fr:"Quel est le coefficient de proportionnalité ?",en:"What is the proportionality coefficient?"},
   opts:["1","2","3"], correct:1,
   expl:{ar:"المعامل هو الرقم المضروب في x ← 2",fr:"Le coefficient est le nombre multiplié par x → 2.",en:"The coefficient is the number multiplied by x → 2."}},
  {q:{ar:"هل المستقيم يمر بنقطة الأصل؟",fr:"Le droite passe-t-elle par l’origine ?",en:"Does the line pass through the origin?"},
   opts:["نعم","لا"], correct:0,
   expl:{ar:"كل دالة خطية f(x)=ax تمر بالأصل",fr:"Toute fonction linéaire f(x)=ax passe par l’origine.",en:"Every linear function f(x)=ax passes through the origin."}}
];
const APPR6 = [
  {q:{ar:"قيمة y عندما x = 2؟ (f(x)=3x)",fr:"Valeur de y pour x = 2 ? (f(x)=3x)",en:"Value of y for x = 2?"},
   opts:["3","6","9"], correct:1,
   expl:{ar:"3 × 2 = 6",fr:"3 × 2 = 6.",en:"3 × 2 = 6."}},
  {q:{ar:"قيمة y عندما x = 4؟",fr:"Valeur de y pour x = 4 ?",en:"Value of y for x = 4?"},
   opts:["7","12","15"], correct:1,
   expl:{ar:"3 × 4 = 12",fr:"3 × 4 = 12.",en:"3 × 4 = 12."}},
  {q:{ar:"قيمة x عندما y = 15؟",fr:"Valeur de x pour y = 15 ?",en:"Value of x for y = 15?"},
   opts:["3","5","15"], correct:1,
   expl:{ar:"15 ÷ 3 = 5",fr:"15 ÷ 3 = 5.",en:"15 ÷ 3 = 5."}},
  {q:{ar:"قيمة y عندما x = 2,5؟",fr:"Valeur de y pour x = 2,5 ?",en:"Value of y for x = 2.5?"},
   opts:["5","7,5","10"], correct:1,
   expl:{ar:"3 × 2,5 = 7,5",fr:"3 × 2,5 = 7,5.",en:"3 × 2.5 = 7.5."}},
  {q:{ar:"ما معامل التناسبية؟",fr:"Quel est le coefficient ?",en:"What is the coefficient?"},
   opts:["2","3","4"], correct:1,
   expl:{ar:"المعامل 3",fr:"Le coefficient est 3.",en:"The coefficient is 3."}},
  {q:{ar:"هل هي دالة خطية؟",fr:"Est-ce une fonction linéaire ?",en:"Is it a linear function?"},
   opts:["نعم","لا"], correct:0,
   expl:{ar:"f(x)=3x على شكل ax ← دالة خطية",fr:"f(x)=3x est de la forme ax → linéaire.",en:"f(x)=3x is of the form ax → linear."}}
];
const SC3 = [
  {q:{ar:"الدالة f(x) = 7x هي:",fr:"f(x) = 7x est :",en:"f(x) = 7x is:"},
   opts:["fonction linéaire","fonction affine non linéaire","conversion"], correct:0,
   expl:{ar:"شكل ax بدون إضافة ← خطية وتناسبية",fr:"Forme ax sans ajout → linéaire et proportionnelle",en:"شكل ax بدون إضافة ← خطية وتناسبية"}},
  {q:{ar:"الدالة f(x) = 7x + 4 هي:",fr:"f(x) = 7x + 4 est :",en:"f(x) = 7x + 4 is:"},
   opts:["fonction linéaire","fonction affine","situation de proportionnalité"], correct:1,
   expl:{ar:"فيها +4 ← تآلفية، ليست تناسبية",fr:"Contient +4 → affine, pas proportionnelle",en:"فيها +4 ← تآلفية، ليست تناسبية"}},
  {q:{ar:"إذا كان f(x) = 4x + 3 فما قيمة f(2)؟",fr:"Si f(x) = 4x + 3, quelle est f(2) ?",en:"If f(x) = 4x + 3, what is f(2)?"},
   opts:["8","11","14"], correct:1,
   expl:{ar:"4 × 2 + 3 = 8 + 3 = 11",fr:"4 × 2 + 3 = 8 + 3 = 11",en:"4 × 2 + 3 = 8 + 3 = 11"}},
  {q:{ar:"5,2 kg = ? g",fr:"5,2 kg = ? g",en:"5,2 kg = ? g"},
   opts:["520 g","5 200 g","52 000 g"], correct:1,
   expl:{ar:"5,2 × 1000 = 5200 g — ثلاث خانات يميناً",fr:"5,2 × 1000 = 5200 g — on décale de 3 rangs vers la droite",en:"5,2 × 1000 = 5200 g — ثلاث خانات يميناً"}},
  {q:{ar:"840 g = ? kg",fr:"840 g = ? kg",en:"840 g = ? kg"},
   opts:["8,4 kg","0,84 kg","0,084 kg"], correct:1,
   expl:{ar:"840 ÷ 1000 = 0,84 kg",fr:"840 ÷ 1000 = 0,84 kg",en:"840 ÷ 1000 = 0,84 kg"}},
  {q:{ar:"4,25 L = ? mL",fr:"4,25 L = ? mL",en:"4,25 L = ? mL"},
   opts:["425 mL","4 250 mL","42 500 mL"], correct:1,
   expl:{ar:"4,25 × 1000 = 4250 mL",fr:"4,25 × 1000 = 4250 mL",en:"4,25 × 1000 = 4250 mL"}},
  {q:{ar:"375 cL = ? L",fr:"375 cL = ? L",en:"375 cL = ? L"},
   opts:["37,5 L","3,75 L","0,375 L"], correct:1,
   expl:{ar:"375 ÷ 100 = 3,75 L — خانتان يساراً",fr:"375 ÷ 100 = 3,75 L — on décale de 2 rangs vers la gauche",en:"375 ÷ 100 = 3,75 L — خانتان يساراً"}},
  {q:{ar:"2,5 kg = ? g",fr:"2,5 kg = ? g",en:"2,5 kg = ? g"},
   opts:["250 g","2 500 g","25 000 g"], correct:1,
   expl:{ar:"2,5 × 1000 = 2500 g",fr:"2,5 × 1000 = 2500 g",en:"2,5 × 1000 = 2500 g"}},
  {q:{ar:"3 L = ? cL",fr:"3 L = ? cL",en:"3 L = ? cL"},
   opts:["30 cL","300 cL","3 000 cL"], correct:1,
   expl:{ar:"3 × 100 = 300 cL — خانتان يميناً",fr:"3 × 100 = 300 cL — on décale de 2 rangs vers la droite",en:"3 × 100 = 300 cL — خانتان يميناً"}},
  {q:{ar:"1 500 mg = ? g",fr:"1 500 mg = ? g",en:"1 500 mg = ? g"},
   opts:["15 g","1,5 g","0,15 g"], correct:1,
   expl:{ar:"1500 ÷ 1000 = 1,5 g",fr:"1500 ÷ 1000 = 1,5 g",en:"1500 ÷ 1000 = 1,5 g"}},
  {q:{ar:"الدالة f(x) = 6x. ما قيمة f(4)؟",fr:"f(x) = 6x. Quelle est f(4) ?",en:"f(x) = 6x. What is f(4)?"},
   opts:["10","64","24"], correct:2,
   expl:{ar:"6 × 4 = 24",fr:"6 × 4 = 24",en:"6 × 4 = 24"}}
];
const COMP4 = [
  {q:{ar:"ما معنى Proportionnalité؟",fr:"Que signifie Proportionnalité ?",en:"What does Proportionnalité mean?"},
   opts:["التحويلات","التناسبية","الكتلة"], correct:1,
   expl:{ar:"Proportionnalité = التناسبية",fr:"Proportionnalité = la proportionnalité",en:"Proportionnalité = التناسبية"}},
  {q:{ar:"ما معنى Conversions؟",fr:"Que signifie Conversions ?",en:"What does Conversions mean?"},
   opts:["التحويلات","النسب المئوية","الدالة الخطية"], correct:0,
   expl:{ar:"Conversions = التحويلات",fr:"Conversions = les conversions",en:"Conversions = التحويلات"}},
  {q:{ar:"إذا كان 1 kg = 1 000 g فإن 4 kg تساوي:",fr:"Si 1 kg = 1 000 g, alors 4 kg = ?",en:"If 1 kg = 1,000 g, then 4 kg = ?"},
   opts:["400 g","4 000 g","40 000 g"], correct:1,
   expl:{ar:"4 × 1000 = 4000 g",fr:"4 × 1000 = 4000 g",en:"4 × 1000 = 4000 g"}},
  {q:{ar:"إذا كان 1 L = 1 000 mL فإن 3 L تساوي:",fr:"Si 1 L = 1 000 mL, alors 3 L = ?",en:"If 1 L = 1,000 mL, then 3 L = ?"},
   opts:["300 mL","3 000 mL","30 000 mL"], correct:1,
   expl:{ar:"3 × 1000 = 3000 mL",fr:"3 × 1000 = 3000 mL",en:"3 × 1000 = 3000 mL"}}
];
const EQ6 = [
  {q:{ar:"حل: x + 5 = 12",fr:"Résous : x + 5 = 12",en:"Solve: x + 5 = 12"},
   opts:["5","7","17"], correct:1,
   expl:{ar:"x = 12 − 5 = 7",fr:"x = 12 − 5 = 7",en:"x = 12 − 5 = 7"}},
  {q:{ar:"حل: 3x = 15",fr:"Résous : 3x = 15",en:"Solve: 3x = 15"},
   opts:["3","5","45"], correct:1,
   expl:{ar:"x = 15 ÷ 3 = 5",fr:"x = 15 ÷ 3 = 5",en:"x = 15 ÷ 3 = 5"}},
  {q:{ar:"حل: 3x + 2 = 14",fr:"Résous : 3x + 2 = 14",en:"Solve: 3x + 2 = 14"},
   opts:["4","5","6"], correct:0,
   expl:{ar:"3x = 14 − 2 = 12 ← x = 12 ÷ 3 = 4",fr:"3x = 14 − 2 = 12 ← x = 12 ÷ 3 = 4",en:"3x = 14 − 2 = 12 ← x = 12 ÷ 3 = 4"}},
  {q:{ar:"حل: x − 7 = 10",fr:"Résous : x − 7 = 10",en:"Solve: x − 7 = 10"},
   opts:["3","17","70"], correct:1,
   expl:{ar:"x = 10 + 7 = 17",fr:"x = 10 + 7 = 17",en:"x = 10 + 7 = 17"}},
  {q:{ar:"حل: 2x + 4 = 20",fr:"Résous : 2x + 4 = 20",en:"Solve: 2x + 4 = 20"},
   opts:["6","8","12"], correct:1,
   expl:{ar:"2x = 16 ← x = 8",fr:"2x = 16 ← x = 8",en:"2x = 16 ← x = 8"}},
  {q:{ar:"حل: x/3 = 6",fr:"Résous : x/3 = 6",en:"Solve: x/3 = 6"},
   opts:["2","9","18"], correct:2,
   expl:{ar:"x = 6 × 3 = 18",fr:"x = 6 × 3 = 18",en:"x = 6 × 3 = 18"}}
];
const QP3 = [
  {q:{ar:"3kg بـ 6€ — كم سعر 5kg؟ (الرابع المجهول)",fr:"3 kg coûtent 6 € — prix de 5 kg ? (quatrième proportionnelle)",en:"3 kg cost €6 — price of 5 kg?"},
   opts:["9 €","10 €","12 €"], correct:1,
   expl:{ar:"x = (5 × 6) ÷ 3 = 30 ÷ 3 = 10 €",fr:"x = (5 × 6) ÷ 3 = 30 ÷ 3 = 10 €",en:"x = (5 × 6) ÷ 3 = 30 ÷ 3 = 10 €"}},
  {q:{ar:"4 عمال في 6 ساعات — بنفس النسبة 8 عمال في؟ الأجور تتناسب مع الساعات: 6×8÷4",fr:"Tableau : 4 → 6 et 8 → ? (proportionnel)",en:"4 → 6 and 8 → ? (proportional)"},
   opts:["10","12","14"], correct:1,
   expl:{ar:"x = (8 × 6) ÷ 4 = 48 ÷ 4 = 12",fr:"x = (8 × 6) ÷ 4 = 48 ÷ 4 = 12",en:"x = (8 × 6) ÷ 4 = 48 ÷ 4 = 12"}},
  {q:{ar:"2m قماش بـ 14€ — سعر 5m؟",fr:"2 m de tissu coûtent 14 € — prix de 5 m ?",en:"2 m of fabric cost €14 — price of 5 m?"},
   opts:["28 €","35 €","42 €"], correct:1,
   expl:{ar:"x = (5 × 14) ÷ 2 = 70 ÷ 2 = 35 €",fr:"x = (5 × 14) ÷ 2 = 70 ÷ 2 = 35 €",en:"x = (5 × 14) ÷ 2 = 70 ÷ 2 = 35 €"}}
];
let quiz = null;
window.startPropQuiz = function(bank){
  const banks = {coef:QUIZ_COEF, exam1:EXAM1, exam2:EXAM2, bank20:BANK20, rev5:REV5, exam3:EXAM3, cm:CM4, pc:PC4, fn:FN5, fx:FX5, appr:APPR6, sc3:SC3, comp:COMP4, eq:EQ6, qp:QP3, augdim:AUGDIM4, ad5:AD5, ad8:AD8, ad10:AD10, adqcm:ADQCM5, geo5:GEO5, geo8:GEO8, geo10:GEO10, recy:(window.RECYQ||[]), recyx:(window.RECYX||[]), ravq1:(window.RAVQ1||[]), ravq2:(window.RAVQ2||[]), ravq3:(window.RAVQ3||[]), ravq4:(window.RAVQ4||[]), recy2q:(window.RECY2Q||[]), recy3q:(window.RECY3Q||[]), exam4q:(window.EXAM4Q||[]), ecoorq:(window.ECOORQ||[]), recyprofq:(window.RECYPROFQ||[]), paletq:(window.PALETQ||[]), eco16q:(window.ECO16Q||[]), rav20q:(window.RAV20Q||[]), com5q:(window.COM5Q||[]), lot5q:(window.LOT5Q||[]), alcoa6q:(window.ALCOA6Q||[]), lots1q:(window.LOTS1Q||[]), lots2q:(window.LOTS2Q||[]), lotvfq:(window.LOTVFQ||[]), survqcm:(window.SURVQCM||[]), qualqcm:(window.QUALQCM||[]), ravq5:(window.RAVQ5||[]), ravq6:(window.RAVQ6||[]), jq1:(window.JQ1||[]), jq2:(window.JQ2||[]), jq3:(window.JQ3||[]), jq4:(window.JQ4||[]), jq5:(window.JQ5||[]), jq6:(window.JQ6||[]), jq7:(window.JQ7||[]), jq8:(window.JQ8||[]), jq9:(window.JQ9||[]), jq10:(window.JQ10||[]), jqall:(window.JQALL||[]), s3p1:(window.S3P1||[]), s3p2:(window.S3P2||[]), s3p3:(window.S3P3||[]), s3p4:(window.S3P4||[]), s3p5:(window.S3P5||[]), s3all:(window.S3ALL||[]), s4p1:(window.S4P1||[]), s4p2:(window.S4P2||[]), s4p3:(window.S4P3||[]), s4p4:(window.S4P4||[]), s4p5:(window.S4P5||[]), s4all:(window.S4ALL||[]), s5p1:(window.S5P1||[]), s5p2:(window.S5P2||[]), s5p3:(window.S5P3||[]), s5p4:(window.S5P4||[]), s5p5:(window.S5P5||[]), s5all:(window.S5ALL||[]), s6p1:(window.S6P1||[]), s6p2:(window.S6P2||[]), s6p3:(window.S6P3||[]), s6p4:(window.S6P4||[]), s6p5:(window.S6P5||[]), s6all:(window.S6ALL||[]), s7p1:(window.S7P1||[]), s7p2:(window.S7P2||[]), s7p3:(window.S7P3||[]), s7p4:(window.S7P4||[]), s7p5:(window.S7P5||[]), s7all:(window.S7ALL||[]), s8p1:(window.S8P1||[]), s8p2:(window.S8P2||[]), s8p3:(window.S8P3||[]), s8p4:(window.S8P4||[]), s8p5:(window.S8P5||[]), s8all:(window.S8ALL||[]), s9p1:(window.S9P1||[]), s9p2:(window.S9P2||[]), s9p3:(window.S9P3||[]), s9p4:(window.S9P4||[]), s9p5:(window.S9P5||[]), s9p6:(window.S9P6||[]), s9all:(window.S9ALL||[])};
  const qs = bank && banks[bank] ? [...banks[bank]] : [...QUIZ_TABLES, ...[...QUIZ].sort(()=>Math.random()-0.5)];
  quiz = {qs, idx:0, score:0, answered:false, fb:'', fbCls:'', results:[]}; window.__pq = quiz;
  renderQuizQ();
};
window.renderQuizQ = function(){
  const s = quiz; if(!s) return;
  const q = s.qs[s.idx];
  const optsHtml = q.opts.map((o,i)=>{
    let cls = 'mbtn';
    if(s.answered){
      if(i === q.correct) cls += ' on';
      else if(i === s.picked) cls += ' wrongpick';
    }
    const ot = (o&&typeof o==='object')?(o[LANG]||o.fr||''):o;
    return `<button class="${cls}" style="width:100%;margin-bottom:8px;padding:13px;font-size:1rem;${s.answered&&i===q.correct?'border-color:var(--green);background:#052e16':''}${s.answered&&i===s.picked&&i!==q.correct?';border-color:var(--red);background:#450a0a':''}" onclick="quizPick(${i})" ${s.answered?'disabled':''}>${ot}</button>`;
  }).join('');
  let fb = '';
  if(s.fb) fb = `<div class="fb ${s.fbCls}">${s.fb}</div>`;
  if(!s.answered && s.spokenIdx !== s.idx){ s.spokenIdx = s.idx; try{ const txt=(q.q.fr||'').replace(/<[^>]*>/g,''); if(txt) speak(txt,'fr'); }catch(e){} }
  show(`
   <div class="qbar"><span>${LANG==='ar'?'سؤال':'Question'} ${s.idx+1} / ${s.qs.length}</span><span>${PC('pScore')}: ${s.score}</span></div>
   <div class="card">
     <div style="font-size:1.05rem;line-height:1.7;margin-bottom:14px">${q.q[LANG]} <button onclick="event.stopPropagation();speak(((window.__pq&&__pq.qs[__pq.idx].q.fr)||''),'fr')" style="background:var(--gold);border:none;border-radius:8px;font-size:1.1rem;padding:4px 8px;cursor:pointer;vertical-align:middle" title="Écouter">🔊</button></div>
     ${!s.answered ? `<button class="bigbtn" style="background:#f59e0b;color:#1c2436;margin-bottom:8px;padding:8px" onclick="pqHint()">💡 ${LANG==='ar'?'تلميح':LANG==='fr'?'Indice':'Hint'}</button>` : ''}
     ${!s.answered ? `<div id="pqhintbox" class="fb" style="display:${s.hintShown?'block':'none'};background:#1e3a5f;color:#93c5fd;margin-bottom:8px;text-align:${LANG==='ar'?'right':'left'}">${(q.hint && q.hint[LANG]) || (LANG==='ar'?'💡 ابحث عن النسبة الثابتة بين السطرين أو استعمل الضرب التبادلي حسب نوع المسألة.':LANG==='fr'?'💡 Cherche le rapport constant entre les lignes ou utilise le produit en croix selon le type.':'💡 Look for the constant ratio between rows or use cross multiplication depending on the type.')}</div>` : ''}
     ${optsHtml}
     ${fb}
     ${s.answered ? `<button class="bigbtn next" onclick="quizNext()">${s.idx+1 < s.qs.length ? PC('pNext') : PC('pResult')}</button>` : ''}
   </div>`);
};
window.pqHint = function(){ try{ quiz.hintShown = true; }catch(e){} const b=document.getElementById('pqhintbox'); if(b){ b.style.display='block'; b.scrollIntoView({block:'nearest'}); } else { try{ renderQuizQ(); }catch(e){} } try{ if(typeof tone==='function') tone(880,0,0.08,'sine',0.12); }catch(e){} };
window.quizPick = function(i){
  const s = quiz; if(!s || s.answered) return;
  const q = s.qs[s.idx];
  s.picked = i; s.answered = true;
  if(i === q.correct){
    s.score++; s.results.push({q, ok:true});
    s.fb = `✅ <b>${PC('pCorrect')}</b><br><span style="font-size:.85rem">${q.expl[LANG]}</span>`;
    s.fbCls = 'ok';
    if(typeof reactCorrect==='function') reactCorrect();
  } else {
    s.results.push({q, ok:false});
    s.fb = `❌ ${PC('pWrong')}<br><span style="font-size:.85rem">${q.expl[LANG]}</span>`;
    s.fbCls = 'bad';
    if(typeof reactWrong==='function') reactWrong();
  }
  renderQuizQ();
  try{
    const co = q.opts[q.correct];
    const coTxt = (co&&typeof co==='object')?(co[LANG]||co.fr||''):co;
    const exTxt = (q.expl&&q.expl[LANG])||'';
    const say = (coTxt?coTxt+'. ':'')+exTxt;
    if(say.trim()) speak(say.replace(/<[^>]*>/g,''), LANG);
  }catch(e){}
};
window.quizNext = function(){
  const s = quiz;
  if(s.idx+1 < s.qs.length){
    s.idx++; s.answered=false; s.fb=''; s.fbCls=''; s.picked=-1; s.hintShown=false;
    renderQuizQ();
  } else {
    const wrong = s.results.filter(r=>!r.ok);
    let html = `<div class="card" style="text-align:center"><div style="font-size:2rem">${s.score>=5?'🏆':s.score>=3?'💪':'📖'}</div>
      <div style="font-size:1.3rem;font-weight:800;margin:8px 0">${s.score} / ${s.qs.length}</div></div>`;
    if(wrong.length){
      html += `<div class="card"><b>${LANG==='ar'?'راجع أخطاءك':LANG==='fr'?'Revois tes erreurs':'Review your mistakes'}</b>` +
        wrong.map(r=>`<div style="padding:4px 0;border-bottom:1px solid var(--line);font-size:.85rem">${r.q.q[LANG]}<br><span style="color:var(--green)" dir="ltr">${(()=>{const oo=r.q.opts[r.q.correct];return (oo&&typeof oo==='object')?(oo[LANG]||oo.fr):oo})()}</span></div>`).join('')+'</div>';
    }
    html += `<button class="bigbtn" onclick="startPropQuiz()">${LANG==='ar'?'🔄 جولة جديدة':LANG==='fr'?'🔄 Nouveau quiz':'🔄 New quiz'}</button>`;
    show(html);
  }
};

/* ================= CALC EXERCISES (numeric input) ================= */
let pcx = null;
window.startPropCalc = function(){
  const shuffled = [...PBANK].sort(()=>Math.random()-0.5).slice(0,10);
  pcx = {qs:shuffled, idx:0, score:0, input:'', answered:false, results:[], fb:'', fbCls:'', mode:(pcx&&pcx.mode)||'flash', showHint:false};
  renderPCQ();
};
function parseAnsNum(ans){
  // extract first number from answer string like "6,60 €" or "× 1,10"
  const m = ans.match(/[\d]+(?:[.,]\d+)?/);
  return m ? parseFloat(m[0].replace(',','.')) : NaN;
}
window.renderPCQ = function(){
  const s = pcx; if(!s) return;
  const q = s.qs[s.idx];
  const unit = q.ans.replace(/[\d.,\s×]/g,'').trim();
  let fb = '';
  if(s.fb) fb = `<div class="fb ${s.fbCls}">${s.fb}</div>`;
  show(`
   <div class="qbar"><span>${LANG==='ar'?'سؤال':'Question'} ${s.idx+1} / ${s.qs.length}</span><span>${PC('pScore')}: ${s.score}</span></div>
   <div class="card">
     <div class="mrow" style="margin-bottom:10px;justify-content:center">
       <button class="mbtn${s.mode==='flash'?' on':''}" style="font-size:.8rem;padding:6px 10px" onclick="pcMode('flash')">⚡ ${LANG==='ar'?'تدريب سريع':LANG==='fr'?'Calcul flash':'Flash drill'}</button>
       <button class="mbtn${s.mode==='exam'?' on':''}" style="font-size:.8rem;padding:6px 10px" onclick="pcMode('exam')">📄 ${LANG==='ar'?'نمط الامتحان':LANG==='fr'?'Style examen':'Exam style'}</button>
     </div>
     <div class="qtext" ${(s.mode==='exam'&&q.pbw)?(LANG==='ar'?'dir="rtl"':''):"dir=\"ltr\""} style="${(s.mode==='exam'&&q.pbw)?"font-size:1.1rem;line-height:1.8":""}">${(s.mode==='exam'&&q.pbw) ? bdiWrap(q.pbw[LANG]) : q.pb}</div>
     <div dir="ltr" style="background:#020617;border:2px solid var(--accent);border-radius:12px;padding:14px;text-align:center;font-size:1.5rem;font-weight:800;min-height:60px;color:#f8fafc;margin-bottom:10px">
       ${s.input || '<span style="color:var(--line)">?</span>'} <span style="color:var(--accent);font-size:1rem">${unit}</span>
     </div>
     <div class="keypad">
       ${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="key" onclick="pcDigit(${n})">${n}</button>`).join('')}
       <button class="key" onclick="pcDigit(0)">0</button>
       <button class="key" onclick="pcComma()">,</button>
       <button class="key action" onclick="pcBack()">⌫</button>
       <button class="key action" onclick="pcClearAll()">${PC('pClear')}</button>
       <button class="key help" onclick="pcHint()">💡</button>
       <button class="key go" style="grid-column:span 2" onclick="pcCheck()">${PC('pCheck')}</button>
     </div>
     ${s.showHint && q.hint ? `<div class="fb helpb">${q.hint[LANG]}</div>` : ''}
     ${fb}
     ${s.answered ? `<button class="bigbtn next" onclick="pcNext()">${s.idx+1 < s.qs.length ? PC('pNext') : PC('pResult')}</button>` : ''}
   </div>`);
};
window.pcMode = function(m){ pcx.mode = m; renderPCQ(); };
window.pcDigit = function(d){
  if(pcx.answered) return;
  if(typeof tone==='function') tone(660, 0, 0.03, 'sine', 0.06);
  if(pcx.input.replace(/[.,]/,'').length < 7) pcx.input += String(d);
  renderPCQ();
};
window.pcComma = function(){
  if(pcx.answered) return;
  if(!pcx.input.includes(',')) pcx.input += (pcx.input==='' ? '0,' : ',');
  renderPCQ();
};
window.pcBack = function(){ if(!pcx.answered){ pcx.input = pcx.input.slice(0,-1); renderPCQ(); } };
window.pcClearAll = function(){ if(!pcx.answered){ pcx.input=''; renderPCQ(); } };
window.pcHint = function(){
  if(pcx.answered) return;
  pcx.showHint = !pcx.showHint;
  if(pcx.showHint && typeof tone === 'function'){
    tone(880, 0, 0.08, 'sine', 0.12);
    setTimeout(() => tone(1174, 0, 0.12, 'sine', 0.1), 90);
  }
  renderPCQ();
};
window.pcCheck = function(){
  const s = pcx; if(!s || s.answered) return;
  const q = s.qs[s.idx];
  if(!s.input){ s.fb = LANG==='ar'?'اكتب جواباً أولاً':LANG==='fr'?'Écris d’abord une réponse':'Write an answer first'; s.fbCls='warn'; renderPCQ(); return; }
  const userVal = parseFloat(s.input.replace(',','.'));
  const expect = parseAnsNum(q.ans);
  const ansLine = `<b dir="ltr" style="unicode-bidi:isolate;display:inline-block">${q.ans}</b>`;
  const explLine = LANG==='ar' ? arPropHTML(q.ar) : q[LANG];
  s.answered = true;
  if(Math.abs(userVal - expect) < 0.011){
    s.score++;
    s.results.push({q, ok:true});
    s.fb = `✅ <b>${PC('pCorrect')}</b> ${ansLine}<br><span style="font-size:.85rem">${explLine}</span>`;
    s.fbCls = 'ok';
    if(typeof reactCorrect==='function') reactCorrect();
  } else {
    s.results.push({q, ok:false});
    s.fb = `❌ ${PC('pWrong')} — ${LANG==='ar'?'الصحيح':'Correct'}: ${ansLine}<br><span style="font-size:.85rem">${explLine}</span>`;
    s.fbCls = 'bad';
    if(typeof reactWrong==='function') reactWrong();
  }
  renderPCQ();
};
window.pcNext = function(){
  const s = pcx;
  if(s.idx+1 < s.qs.length){
    s.idx++; s.input=''; s.answered=false; s.fb=''; s.fbCls=''; s.showHint=false;
    renderPCQ();
  } else {
    const wrong = s.results.filter(r=>!r.ok);
    let html = `<div class="card" style="text-align:center"><div style="font-size:2rem">${s.score>=8?'🏆':s.score>=5?'💪':'📖'}</div>
      <div style="font-size:1.3rem;font-weight:800;margin:8px 0">${s.score} / ${s.qs.length}</div></div>`;
    if(wrong.length){
      html += `<div class="card"><b>${LANG==='ar'?'راجع أخطاءك':LANG==='fr'?'Revois tes erreurs':'Review your mistakes'}</b>` +
        wrong.map(r=>`<div dir="ltr" style="padding:4px 0;border-bottom:1px solid var(--line);font-size:.9rem">${r.q.pb} = <b style="color:var(--green)">${r.q.ans}</b></div>`).join('')+'</div>';
    }
    html += `<button class="bigbtn" onclick="startPropCalc()">${LANG==='ar'?'🔄 جولة جديدة':LANG==='fr'?'🔄 Nouvelle partie':'🔄 New round'}</button>`;
    show(html);
  }
};

/* ---------- lesson menu ---------- */

// ===== GRAPH READING QUIZ (examen-style) =====
function gqSVG(slope, guide, off){
  const W=300,H=250,OX=28,OY=H-24,XU=22,YU=Math.ceil(slope*XU/3)*3+3;
  const xs=(W-OX-14)/XU, ys=(OY-16)/YU;
  let g='';
  for(let x=0;x<=XU;x++){const px=OX+x*xs;g+=`<line x1="${px}" y1="16" x2="${px}" y2="${OY}" stroke="#3a3f55" stroke-width="${x%3?0.5:1}"/>`;}
  for(let y=0;y<=YU;y++){const py=OY-y*ys;g+=`<line x1="${OX}" y1="${py}" x2="${W-14}" y2="${py}" stroke="#3a3f55" stroke-width="${y%3?0.5:1}"/>`;}
  for(let x=0;x<=XU;x+=3)g+=`<text x="${OX+x*xs}" y="${OY+13}" fill="#9aa" font-size="8" text-anchor="middle">${x}</text>`;
  for(let y=0;y<=YU;y+=3)g+=`<text x="${OX-4}" y="${OY-y*ys+3}" fill="#9aa" font-size="8" text-anchor="end">${y}</text>`;
  g+=`<line x1="${OX}" y1="${OY}" x2="${W-10}" y2="${OY}" stroke="#ccc" stroke-width="1.5"/><line x1="${OX}" y1="${OY}" x2="${OX}" y2="12" stroke="#ccc" stroke-width="1.5"/>`;
  g+=`<text x="${W-12}" y="${OY+13}" fill="#ccc" font-size="9">x</text>`;
  g+=`<text x="${OX-14}" y="11" fill="#ccc" font-size="7">milliers €</text>`;
  const x2=Math.min(XU,(YU-0.5)/slope), px2=OX+x2*xs, py2=OY-x2*slope*ys;
  const oy=off?off*ys:0;
  g+=`<line x1="${OX}" y1="${OY-oy}" x2="${px2}" y2="${py2}" stroke="#ffd54a" stroke-width="2.5"/>`;
  if(guide){
    const gx=guide.x, gy=guide.y;
    g+=`<line x1="${OX+gx*xs}" y1="${OY}" x2="${OX+gx*xs}" y2="${OY-gy*ys}" stroke="#4fc3f7" stroke-width="1.3" stroke-dasharray="4 3"/>`;
    g+=`<line x1="${OX}" y1="${OY-gy*ys}" x2="${OX+gx*xs}" y2="${OY-gy*ys}" stroke="#4fc3f7" stroke-width="1.3" stroke-dasharray="4 3"/>`;
    g+=`<circle cx="${OX+gx*xs}" cy="${OY-gy*ys}" r="4" fill="#4fc3f7"/>`;
  }
  window.__gqgeo={OX,OY,xs,ys,XU,YU,slope};
  if(gqTap.ch){
    const cx=OX+gqTap.ch.x*xs, cy=OY-gqTap.ch.y*ys;
    g+=`<line x1="${cx}" y1="${OY}" x2="${cx}" y2="${cy}" stroke="#ef5350" stroke-width="1.6"/>`;
    g+=`<line x1="${OX}" y1="${cy}" x2="${cx}" y2="${cy}" stroke="#42a5f5" stroke-width="1.6"/>`;
    g+=`<circle cx="${cx}" cy="${cy}" r="4" fill="#ef5350" stroke="#fff" stroke-width="1"/>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" onclick="gqTap(event)" style="width:100%;max-width:330px;background:#232738;border-radius:10px;margin:6px auto;display:block;cursor:crosshair" dir="ltr">${g}</svg>`;
}
function shuffleQ(a){for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

function gqTap(ev){
  const geo=window.__gqgeo; if(!geo)return;
  const svg=ev.currentTarget.getBoundingClientRect?ev.currentTarget:ev.target.closest('svg');
  const r=svg.getBoundingClientRect();
  const vbW=300, vbH=250;
  const px=(ev.clientX-r.left)/r.width*vbW, py=(ev.clientY-r.top)/r.height*vbH;
  let gx=(px-geo.OX)/geo.xs, gy=(geo.OY-py)/geo.ys;
  gx=Math.round(gx*2)/2; gy=Math.round(gy*2)/2;
  if(gx<0||gy<0||gx>geo.XU||gy>geo.YU)return;
  gqTap.ch={x:gx,y:gy};
  const T=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
  const box=document.getElementById('gqSvgBox');
  if(box)box.innerHTML=gqSVG(window.__gq.qs[window.__gq.idx].args,null,window.__gq.qs[window.__gq.idx].off)+( `<div dir="ltr" style="text-align:center;font-size:.8rem;color:#42a5f5;margin-top:2px">x = ${gx} &nbsp;•&nbsp; y = ${gy} &nbsp;→&nbsp; ${Math.round(gy*1000).toLocaleString('fr-FR')} €</div>` );
}
window.gqTap=gqTap; gqTap.ch=null;

function startGraphQuiz(){
  const slopes=[0.5,1,1.5,2,2.5,3];
  const s=slopes[Math.floor(Math.random()*slopes.length)];
  const euros=v=>{const n=Math.round(v*1000);return n.toLocaleString('fr-FR').replace(/ /g,' ')+' €';};
  const T=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
  const qs=[];
  const x1=[4,6,8,14,16][Math.floor(Math.random()*5)];
  const y1=x1*s;
  {
    const good=euros(y1);
    const opts=shuffleQ([good,euros(y1+3),euros(Math.max(0.5,y1-3))]);
    qs.push({args:s,
      q:T(`اقرأ على الرسم: ما تكلفة الرحلة لـ ${x1} أشخاص؟`,`Lis sur le graphique : quel est le coût pour ${x1} personnes ?`,`Read on the graph: cost for ${x1} people?`),
      opts,correct:opts.indexOf(good),
      hint:T('ابحث عن العدد على المحور الأفقي، اصعد عمودياً حتى الخط ثم اقرأ المحور العمودي — تذكر أنه بآلاف اليورو','Repère le nombre sur l’axe horizontal, monte jusqu’à la droite puis lis l’axe vertical — en milliers d’euros','Find the number on the horizontal axis, go up to the line, read the vertical axis — in thousands of euros'),
      expl:`📖 <b>${T('الشرح خطوة بخطوة','Explication étape par étape','Step-by-step explanation')}:</b><br>`+
        T(`1️⃣ أقف عند <b>x = ${x1}</b> على المحور الأفقي — هذا محور عدد الأشخاص<br>2️⃣ أصعد عمودياً بخط مستقيم حتى ألمس الخط الذهبي (الخطوط الزرقاء المتقطعة على الرسم تريك الطريق)<br>3️⃣ من تلك النقطة أتحرك أفقياً نحو المحور العمودي وأقرأ الرقم: <b>y = ${y1}</b><br>4️⃣ انتبه! المحور العمودي مكتوب <b>بآلاف اليورو</b> — أي أن ${y1} على الرسم تعني ${y1} × 1000 يورو<br>5️⃣ إذن التكلفة = <b>${good}</b><br>✔️ تحقق بالحساب: ${x1} أشخاص × ${Math.round(s*1000)} € للشخص = ${good}`,
        `1️⃣ Je me place sur <b>x = ${x1}</b> sur l'axe horizontal — l'axe des personnes<br>2️⃣ Je monte verticalement jusqu'à la droite (les pointillés bleus montrent le chemin)<br>3️⃣ Je vais horizontalement vers l'axe vertical et je lis : <b>y = ${y1}</b><br>4️⃣ Attention ! L'axe vertical est <b>en milliers d'euros</b> — ${y1} sur le graphique = ${y1} × 1000 €<br>5️⃣ Donc le coût = <b>${good}</b><br>✔️ Vérification : ${x1} × ${Math.round(s*1000)} € = ${good}`,
        `1️⃣ Stand at <b>x = ${x1}</b> on the horizontal axis — the people axis<br>2️⃣ Go straight up to the gold line (blue dashes show the path)<br>3️⃣ Move horizontally to the vertical axis and read: <b>y = ${y1}</b><br>4️⃣ Careful! The vertical axis is <b>in thousands of euros</b> — ${y1} on the graph means ${y1} × 1000 €<br>5️⃣ So the cost = <b>${good}</b><br>✔️ Check: ${x1} × ${Math.round(s*1000)} € = ${good}`),
      guide:{x:x1,y:y1}});
  }
  const y2c=[6,9,12,15,18,21].filter(v=>Number.isInteger(v/s)&&v/s<=22);
  if(y2c.length){
    const y2=y2c[Math.floor(Math.random()*y2c.length)];
    const x2=y2/s;
    const good=x2+' '+T('شخصاً','personnes','people');
    const opts=shuffleQ([good,(x2+2)+' '+T('شخصاً','personnes','people'),(Math.max(1,x2-2))+' '+T('شخصاً','personnes','people')]);
    qs.push({args:s,
      q:T(`اقرأ على الرسم: كم شخصاً يمكن أن يسافر مقابل ${euros(y2)}؟`,`Lis sur le graphique : combien de personnes pour ${euros(y2)} ?`,`Read on the graph: how many people for ${euros(y2)}?`),
      opts,correct:opts.indexOf(good),
      hint:T('ابدأ من المحور العمودي هذه المرة وتحرك أفقياً نحو الخط ثم انزل للمحور الأفقي','Pars de l’axe vertical, va horizontalement jusqu’à la droite puis descends vers l’axe horizontal','Start from the vertical axis, go horizontally to the line, then down to the horizontal axis'),
      expl:`📖 <b>${T('الشرح خطوة بخطوة','Explication étape par étape','Step-by-step explanation')}:</b><br>`+
        T(`1️⃣ هذه المرة نعرف <b>المبلغ</b> ونبحث عن <b>عدد الأشخاص</b> — الاتجاه معكوس!<br>2️⃣ المبلغ ${euros(y2)} يعني <b>y = ${y2}</b> على الرسم (لأن المحور بآلاف اليورو)<br>3️⃣ أقف عند y = ${y2} على المحور العمودي وأتحرك <b>أفقياً</b> حتى ألمس الخط الذهبي<br>4️⃣ من تلك النقطة أنزل <b>عمودياً</b> نحو المحور الأفقي وأقرأ: <b>x = ${x2}</b><br>5️⃣ إذن ${euros(y2)} تكفي لـ <b>${x2} ${T('أشخاص','personnes','people')}</b><br>✔️ تحقق: ${x2} × ${Math.round(s*1000)} € = ${euros(y2)}`,
        `1️⃣ Cette fois on connaît <b>le montant</b> et on cherche <b>le nombre de personnes</b> — sens inverse !<br>2️⃣ ${euros(y2)} correspond à <b>y = ${y2}</b> sur le graphique (axe en milliers)<br>3️⃣ Je me place à y = ${y2} sur l'axe vertical et je vais <b>horizontalement</b> jusqu'à la droite<br>4️⃣ Je descends <b>verticalement</b> vers l'axe horizontal et je lis : <b>x = ${x2}</b><br>5️⃣ Donc ${euros(y2)} suffit pour <b>${x2} personnes</b><br>✔️ Vérification : ${x2} × ${Math.round(s*1000)} € = ${euros(y2)}`,
        `1️⃣ This time we know <b>the amount</b> and look for <b>the number of people</b> — reverse direction!<br>2️⃣ ${euros(y2)} means <b>y = ${y2}</b> on the graph (axis in thousands)<br>3️⃣ Stand at y = ${y2} on the vertical axis, move <b>horizontally</b> to the gold line<br>4️⃣ Go <b>down</b> to the horizontal axis and read: <b>x = ${x2}</b><br>5️⃣ So ${euros(y2)} covers <b>${x2} people</b><br>✔️ Check: ${x2} × ${Math.round(s*1000)} € = ${euros(y2)}`),
      guide:{x:x2,y:y2}});
  }
  {
    const per=euros(s);
    const good=per;
    const opts=shuffleQ([good,euros(s+0.5),euros(Math.max(0.25,s-0.5))]);
    qs.push({args:s,
      q:T('ما تكلفة الشخص الواحد (معامل التناسب)؟','Quel est le coût pour 1 personne (coefficient) ?','What is the cost for 1 person (coefficient)?'),
      opts,correct:opts.indexOf(good),
      hint:T('اقرأ قيمة y عندما x = 1 أو احسب y ÷ x من أي نقطة','Lis y quand x = 1, ou calcule y ÷ x depuis n’importe quel point','Read y at x = 1, or compute y ÷ x from any point'),
      expl:`📖 <b>${T('الشرح خطوة بخطوة','Explication étape par étape','Step-by-step explanation')}:</b><br>`+
        T(`1️⃣ معامل التناسب هو <b>سعر الشخص الواحد</b> — أي قيمة y عندما x = 1<br>2️⃣ على الرسم: عند x = 1 نصعد للخط ونقرأ y = ${s} ← أي <b>${per}</b><br>3️⃣ طريقة أخرى بالحساب من أي نقطة: نختار نقطة واضحة على الخط مثلاً y ÷ x<br>4️⃣ النتيجة دائماً نفسها لأن الخط مستقيم يمر بالأصل<br>5️⃣ إذن المعامل = <b>${per}</b> والدالة هي <b>f(x) = ${Math.round(s*1000)}x</b><br>📌 احفظ: المعامل هو الرقم المضروب في x داخل الدالة`,
        `1️⃣ Le coefficient est <b>le prix pour 1 personne</b> — la valeur de y quand x = 1<br>2️⃣ Sur le graphique : à x = 1 on monte à la droite et on lit y = ${s} → <b>${per}</b><br>3️⃣ Autre méthode : depuis n'importe quel point, calcule y ÷ x<br>4️⃣ Le résultat est toujours le même car la droite passe par l'origine<br>5️⃣ Donc coefficient = <b>${per}</b> et la fonction est <b>f(x) = ${Math.round(s*1000)}x</b><br>📌 À retenir : le coefficient est le nombre multiplié par x dans la fonction`,
        `1️⃣ The coefficient is <b>the price for 1 person</b> — y when x = 1<br>2️⃣ On the graph: at x = 1 go up to the line and read y = ${s} → <b>${per}</b><br>3️⃣ Another method: from any point compute y ÷ x<br>4️⃣ The result is always the same because the line passes through the origin<br>5️⃣ So coefficient = <b>${per}</b> and the function is <b>f(x) = ${Math.round(s*1000)}x</b><br>📌 Remember: the coefficient is the number multiplied by x`)});
  }
  const useOff=Math.random()<0.45;
  {
    const good=useOff
      ?T('لا — الخط لا يمر بنقطة الأصل','Non — la droite ne passe pas par l’origine','No — the line does not pass through the origin')
      :T('نعم — لأن الخط مستقيم ويمر بنقطة الأصل','Oui — la droite passe par l’origine','Yes — the line passes through the origin');
    const wrong=useOff
      ?T('نعم — لأن الخط مستقيم ويمر بنقطة الأصل','Oui — la droite passe par l’origine','Yes — the line passes through the origin')
      :T('لا — الخط لا يمر بنقطة الأصل','Non — la droite ne passe pas par l’origine','No — the line does not pass through the origin');
    const opts=shuffleQ([good,wrong,T('لا — النقاط غير متناسبة','Non — les points ne sont pas proportionnels','No — the points are not proportional')]);
    const offv=useOff?4:0;
    qs.push({args:s,
      off:offv,
      q:T('هل يمثل هذا الرسم وضعية تناسبية؟','Ce graphique représente-t-il une situation de proportionnalité ?','Does this graph represent a proportional situation?'),
      opts,correct:opts.indexOf(good),
      hint:T('انظر: هل الخط مستقيم؟ هل يمر بالنقطة (0؛0)؟','Regarde : la droite est-elle droite ? Passe-t-elle par (0 ; 0) ?','Look: is it a straight line? Does it pass through (0;0)?'),
      expl:useOff?`📖 <b>${T('الشرح خطوة بخطوة','Explication étape par étape','Step-by-step explanation')}:</b><br>`+T(`1️⃣ الخط <b>مستقيم</b> ✅ لكن...<br>2️⃣ انظر أين يبدأ عند x = 0: إنه يبدأ <b>فوق</b> نقطة الأصل — لا يمر بالنقطة (0؛0) ❌<br>3️⃣ القاعدة الذهبية: التناسبية تتطلب خطاً مستقيماً <b>يمر بالأصل</b><br>4️⃣ إذن هذه <b>ليست</b> وضعية تناسبية (هذه دالة تآلفية affine — ستدرسها لاحقاً)<br>📌 في الامتحان: خط مستقيم لا يمر بالأصل ← اكتب «ce n'est pas une situation de proportionnalité»`,`1️⃣ La droite est <b>droite</b> ✅ mais…<br>2️⃣ À x = 0 elle commence <b>au-dessus</b> de l'origine — elle ne passe pas par (0 ; 0) ❌<br>3️⃣ Règle : la proportionnalité exige une droite <b>passant par l'origine</b><br>4️⃣ Donc ce n'est <b>pas</b> une situation de proportionnalité<br>📌 À l'examen : droite ne passant pas par l'origine → «ce n'est pas une situation de proportionnalité»`,`1️⃣ The line is <b>straight</b> ✅ but…<br>2️⃣ At x = 0 it starts <b>above</b> the origin — not through (0;0) ❌<br>3️⃣ Rule: proportionality requires a line <b>through the origin</b><br>4️⃣ So this is <b>not</b> proportional<br>📌 In the exam: «ce n'est pas une situation de proportionnalité»`):`📖 <b>${T('الشرح خطوة بخطوة','Explication étape par étape','Step-by-step explanation')}:</b><br>`+
        T(`1️⃣ انظر إلى الخط الذهبي: هل هو <b>مستقيم</b>؟ نعم ✅<br>2️⃣ هل يمر <b>بنقطة الأصل (0؛0)</b> — أي الزاوية السفلية اليسرى حيث يلتقي المحوران؟ نعم ✅<br>3️⃣ القاعدة الذهبية: <b>كل خط مستقيم يمر بالأصل = وضعية تناسبية</b><br>4️⃣ لو كان الخط مستقيماً لكنه لا يمر بالأصل ← ليست تناسبية<br>5️⃣ لو كان منحنياً أو متعرجاً ← ليست تناسبية أيضاً<br>📌 في الامتحان اكتب الجملة: <i>«Les points sont alignés sur une droite qui passe par l'origine»</i>`,
        `1️⃣ Regarde la droite : est-elle <b>droite</b> ? Oui ✅<br>2️⃣ Passe-t-elle <b>par l'origine (0 ; 0)</b> ? Oui ✅<br>3️⃣ Règle d'or : <b>toute droite passant par l'origine = proportionnalité</b><br>4️⃣ Si la droite ne passe pas par l'origine → pas de proportionnalité<br>5️⃣ Si la ligne est courbe → pas de proportionnalité non plus<br>📌 À l'examen écris : <i>«Les points sont alignés sur une droite qui passe par l'origine»</i>`,
        `1️⃣ Look at the line: is it <b>straight</b>? Yes ✅<br>2️⃣ Does it pass <b>through the origin (0;0)</b>? Yes ✅<br>3️⃣ Golden rule: <b>any straight line through the origin = proportionality</b><br>4️⃣ A straight line not through the origin → not proportional<br>5️⃣ A curved line → not proportional either<br>📌 In the exam write: <i>«Les points sont alignés sur une droite qui passe par l'origine»</i>`)});
  }
  // Q5 thousands axis
  {
    const yv=[3,6,9,12,15,21][Math.floor(Math.random()*6)];
    const good=euros(yv);
    const opts=shuffleQ([good, yv+' €', euros(yv/10)]);
    qs.push({args:s,
      q:T(`على المحور العمودي قرأنا الرقم ${yv}. ما قيمته الحقيقية باليورو؟`,`Sur l’axe vertical on lit ${yv}. Quelle est la vraie valeur en euros ?`,`On the vertical axis we read ${yv}. What is the real value in euros?`),
      opts,correct:opts.indexOf(good),
      hint:T('المحور مكتوب بآلاف اليورو ← اضرب في 1000','L’axe est en milliers d’euros → multiplie par 1 000','The axis is in thousands of euros → multiply by 1,000'),
      expl:T(`${yv} على المحور = ${yv} × 1000 = <b>${good}</b> — احفظ: en milliers d’euros تعني بالآلاف`,`${yv} sur l’axe = ${yv} × 1 000 = <b>${good}</b>`,`${yv} on the axis = ${yv} × 1,000 = <b>${good}</b>`)});
  }
  // Q6 approximate reading
  {
    const xh=[2.5,3.5,4.5,5.5][Math.floor(Math.random()*4)];
    const yh=xh*s;
    const good=euros(yh);
    const opts=shuffleQ([good,euros(yh+2),euros(Math.max(0.5,yh-2))]);
    qs.push({args:s,
      q:T(`اقرأ قيمة تقريبية: ما التكلفة عند x = ${String(xh).replace('.',',')}؟`,`Lis une valeur approchée : coût pour x = ${String(xh).replace('.',',')} ?`,`Read an approximate value: cost at x = ${xh}?`),
      opts,correct:opts.indexOf(good),
      hint:T('x بين تدريجتين ← قدّر موضعه بينهما ثم اصعد للخط','x est entre deux graduations → estime sa position puis monte à la droite','x is between two graduations → estimate its position then go up to the line'),
      expl:T(`x = ${String(xh).replace('.',',')} بين تدريجتين ← y ≈ ${String(yh).replace('.',',')} ← <b>${good}</b><br>تحقق: ${String(xh).replace('.',',')} × ${Math.round(s*1000)} = ${good}`,`x = ${String(xh).replace('.',',')} → y ≈ ${String(yh).replace('.',',')} → <b>${good}</b>`,`x = ${xh} → y ≈ ${yh} → <b>${good}</b>`),guide:{x:xh,y:yh}});
  }
  window.__gq={qs,idx:0,score:0}; gqTap.ch=null;
  nav(renderGQ,[],'📊');
}
function renderGQ(){
  const gq=window.__gq, q=gq.qs[gq.idx], T=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
  let html=`<div class="qbar"><div class="qbar-fill" style="width:${gq.idx/gq.qs.length*100}%"></div></div>`;
  html+=`<div style="font-size:.8rem;opacity:.7;margin:4px 0">${gq.idx+1}/${gq.qs.length}</div>`;
  gqTap.ch=null;
  html+=`<div id="gqSvgBox">`+gqSVG(q.args,null,q.off)+`</div>`;
  html+=`<div style="font-size:.72rem;opacity:.65;text-align:center">${LANG==='ar'?'👆 المس الرسم لإظهار خطوط التحديد':LANG==='fr'?'👆 Touche le graphique pour afficher les lignes de repérage':'👆 Touch the graph to show guide lines'}</div>`;
  html+=`<div class="qq" style="margin:8px 0">${typeof sdBdi==='function'?sdBdi(q.q):q.q} <button onclick="speak(this.parentNode.textContent.replace('🔊','').trim(),LANG==='ar'?'ar':'fr')" style="background:var(--gold);border:none;border-radius:8px;font-size:1.1rem;padding:4px 8px;cursor:pointer">🔊</button></div>`;
  html+=`<div id="gqOpts">`+q.opts.map((o,i)=>`<button class="qopt" onclick="gqPick(${i})">${o}</button>`).join('')+`</div>`;
  html+=`<button class="btn" style="background:#e08c2e;margin-top:6px" onclick="gqHint()">💡 ${T('تلميح','Indice','Hint')}</button>`;
  html+=`<div id="gqFeed"></div>`;
  document.getElementById('root').innerHTML=html;
  fabVis(false);
}
function gqHint(){
  const q=window.__gq.qs[window.__gq.idx];
  const d=document.getElementById('gqFeed');
  if(d)d.innerHTML=`<div style="background:#4a3b1c;border:1px solid #e08c2e;border-radius:8px;padding:8px;margin:6px 0;font-size:.88rem">💡 ${q.hint}</div>`;
}
function gqPick(i){
  const gq=window.__gq, q=gq.qs[gq.idx];
  const T=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
  const btns=document.querySelectorAll('#gqOpts .qopt');
  btns.forEach(b=>b.disabled=true);
  const ok=i===q.correct;
  if(ok)gq.score++;
  btns[q.correct].classList.add('good');
  if(!ok)btns[i].classList.add('bad');
  const guideSvg=q.guide?gqSVG(q.args,q.guide,q.off):'';
  document.getElementById('gqFeed').innerHTML=
    `<div style="text-align:center;font-size:3.2rem;margin:4px 0;animation:gqpop .5s ease">${ok?'👏':'😢'}</div>`+
    `<div style="text-align:center;font-weight:800;margin-bottom:4px;color:${ok?'#7ddf8a':'#ff9a9a'}">${ok?(LANG==='ar'?'أحسنت! إجابة صحيحة':'Bravo ! Bonne réponse'):(LANG==='ar'?'إجابة خاطئة — انظر الشرح':'Mauvaise réponse — lis l’explication')}</div>`+
    `<div style="background:${ok?'#1e4620':'#5a2323'};border-radius:8px;padding:10px;margin:6px 0;font-size:.85rem;line-height:1.9;text-align:left" dir="auto">${q.expl}</div>`+
    guideSvg+
    `<button class="btn" style="font-size:1.05rem;padding:12px" onclick="gqNext()">${gq.idx+1<gq.qs.length?(LANG==='ar'?'التالي ←':'Suivant →'):(LANG==='ar'?'🏁 النتيجة':'🏁 Résultat')}</button>
     <style>@keyframes gqpop{0%{transform:scale(.3);opacity:0}60%{transform:scale(1.25)}100%{transform:scale(1);opacity:1}}</style>`;
  if(typeof tone==='function')tone(ok?880:220,0,0.15,ok?'sine':'sawtooth',0.1);
}
function gqNext(){
  const gq=window.__gq;
  gq.idx++;
  if(gq.idx>=gq.qs.length){
    const T=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
    const pct=Math.round(gq.score/gq.qs.length*100);
    document.getElementById('root').innerHTML=
      `<div style="text-align:center;padding:30px 10px">
        <div style="font-size:3rem">${pct>=80?'🏆':pct>=50?'💪':'📚'}</div>
        <div style="font-size:1.4rem;font-weight:800;margin:8px 0">${gq.score}/${gq.qs.length} — ${pct}%</div>
        <div style="opacity:.8;margin-bottom:14px">${pct>=80?T('ممتاز! قراءتك البيانية جاهزة للامتحان','Excellent ! Ta lecture graphique est prête pour l’examen','Excellent! Your graph reading is exam-ready'):pct>=50?T('جيد — تدرب مرة أخرى','Bien — entraîne-toi encore','Good — practice again'):T('راجع الدرس ثم أعد المحاولة','Revois la leçon puis réessaie','Review the lesson and retry')}</div>
        <button class="btn" onclick="startGraphQuiz()">🔄 ${T('اختبار جديد','Nouveau test','New test')}</button>
        <button class="btn" style="background:#555;margin-top:6px" onclick="viewPropMenu()">← ${T('القائمة','Menu','Menu')}</button>
      </div>`;
    if(typeof tone==='function'){tone(880,0,0.12,'sine',0.1);tone(1100,0.14,0.2,'sine',0.1);}
    return;
  }
  renderGQ();
}
window.startGraphQuiz=startGraphQuiz;
window.gqPick=gqPick;window.gqNext=gqNext;window.gqHint=gqHint;

window.viewPropMenu = function(){
  show(`
   <div class="lesson" onclick="nav(viewPropTheory,[],'📖 ${PC('propLesson')}')">
     <div class="lt">📖 ${PC('pTheory')}</div><div class="ls">${LANG==='ar'?'سبعة أقسام كاملة للامتحان':LANG==='fr'?'Sept sections complètes pour l’examen':'Seven complete sections for the exam'}</div>
   </div>
   <div class="lesson" onclick="nav(viewPropVocab,[],'📇 ${PC('propLesson')}')">
     <div class="lt">📇 ${PC('pVocab')}</div><div class="ls">${VOCAB.length} ${LANG==='ar'?'مصطلحاً فرنسياً للامتحان':LANG==='fr'?'termes français pour l’examen':'French exam terms'}</div>
   </div>
   <div class="lesson" onclick="nav(viewVocabProp,[],'📚')">
     <div class="lt">📚 ${LANG==='ar'?'المفردات والعبارات':LANG==='fr'?'Vocabulaire et expressions':'Vocabulary and phrases'}</div><div class="ls">${LANG==='ar'?'9 أقسام مع النطق بثلاث لغات':LANG==='fr'?'9 sections avec audio en 3 langues':'9 sections with audio in 3 languages'}</div>
   </div>
   <div class="lesson" onclick="nav(viewAugDim,[],'📈')">
     <div class="lt">📈 ${LANG==='ar'?'درس الزيادة والنقصان':LANG==='fr'?'Augmentation et diminution':'Increase and decrease'}</div><div class="ls">${LANG==='ar'?'قوانين • معاملات • مفردات — بالنطق':LANG==='fr'?'formules • coefficients • vocabulaire — audio':'formulas • multipliers • vocabulary — audio'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['augdim'],'📈')">
     <div class="lt">🎯 ${LANG==='ar'?'اختبار الزيادة والنقصان':LANG==='fr'?'Quiz augmentation/diminution':'Increase/decrease quiz'}</div><div class="ls">${LANG==='ar'?'4 أسئلة بنمط الامتحان مع شرح مفصل':LANG==='fr'?'4 questions style examen avec explications':'4 exam-style questions with explanations'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['ad5'],'📈')">
     <div class="lt">🎯 ${LANG==='ar'?'اختبار الزيادة والنقصان — المستوى 1':LANG==='fr'?'Quiz augmentation/diminution — niveau 1':'Increase/decrease quiz — level 1'}</div><div class="ls">5 ${LANG==='ar'?'أسئلة تدريجية':LANG==='fr'?'questions progressives':'progressive questions'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['ad8'],'📈')">
     <div class="lt">🎯 ${LANG==='ar'?'اختبار الزيادة والنقصان — المستوى 2':LANG==='fr'?'Quiz augmentation/diminution — niveau 2':'Increase/decrease quiz — level 2'}</div><div class="ls">8 ${LANG==='ar'?'أسئلة — مستوى تدريجي':LANG==='fr'?'questions — niveau progressif':'questions — progressive level'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['ad10'],'📈')">
     <div class="lt">🎯 ${LANG==='ar'?'اختبار الزيادة والنقصان — الشامل':LANG==='fr'?'Évaluation augmentation/diminution':'Increase/decrease evaluation'}</div><div class="ls">10 ${LANG==='ar'?'أسئلة تشمل المحاور الخمسة':LANG==='fr'?'questions sur les 5 axes':'questions covering the 5 axes'}</div>
   </div>
   <div class="lesson" onclick="nav(viewExBank,[],'📋')">
     <div class="lt">📋 ${LANG==='ar'?'بنك التمارين المكتوبة':LANG==='fr'?'Banque d’exercices écrits':'Written exercise bank'}</div><div class="ls">22 ${LANG==='ar'?'تمريناً بفصول ستة — التصحيح مخفي حتى تطلبه':LANG==='fr'?'exercices en 6 chapitres — correction cachée':'exercises in 6 chapters — hidden correction'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['adqcm'],'📈')">
     <div class="lt">✅ ${LANG==='ar'?'QCM المعاملات والحساب':LANG==='fr'?'QCM coefficients et calculs':'Multipliers QCM'}</div><div class="ls">5 ${LANG==='ar'?'أسئلة اختيار من متعدد':LANG==='fr'?'questions QCM':'MCQ questions'}</div>
   </div>
   <div class="lesson" onclick="nav(viewPropExamples,[],'📝 ${PC('propLesson')}')">
     <div class="lt">📝 ${PC('pEx')}</div><div class="ls">${PBANK.length} ${LANG==='ar'?'مثالاً مشروحاً':LANG==='fr'?'exemples expliqués':'explained examples'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,[],'🎯 ${PC('propLesson')}')">
     <div class="lt">🎯 ${PC('pQuiz')}</div><div class="ls">${LANG==='ar'?'أسئلة اختيار من متعدد بنمط الامتحان':LANG==='fr'?'QCM dans le style de l’examen':'MCQ in exam style'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['coef'],'✖️')">
     <div class="lt">✖️ ${LANG==='ar'?'اختبار المعاملات':LANG==='fr'?'Quiz coefficients':'Coefficient quiz'}</div><div class="ls">${LANG==='ar'?'10 أسئلة — أوجد معامل التناسب':LANG==='fr'?'10 questions — trouve le coefficient':'10 questions — find the coefficient'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['exam1'],'📄')">
     <div class="lt">📄 ${LANG==='ar'?'الامتحان التجريبي 1':LANG==='fr'?'Examen blanc n° 1':'Practice exam 1'}</div><div class="ls">${LANG==='ar'?'10 أسئلة بنمط الامتحان — جداول، ضرب تبادلي، نسب، سعة':LANG==='fr'?'10 questions style examen — tableaux, produit en croix, pourcentages, capacités':'10 exam-style questions — tables, cross multiplication, percentages, capacities'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['exam2'],'📄')">
     <div class="lt">📄 ${LANG==='ar'?'الامتحان التجريبي 2':LANG==='fr'?'Examen blanc n° 2':'Practice exam 2'}</div><div class="ls">${LANG==='ar'?'11 سؤالاً — أسعار، نسب، سعة، مدة زمنية':LANG==='fr'?'11 questions — prix, pourcentages, capacités, durées':'11 questions — prices, percentages, capacities, durations'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['bank20'],'🏦')">
     <div class="lt">🏦 ${LANG==='ar'?'بنك الـ 20 سؤالاً':LANG==='fr'?'Banque de 20 questions':'20-question bank'}</div><div class="ls">${LANG==='ar'?'شامل — الدروس الخمسة من السهل إلى الأصعب':LANG==='fr'?'Complet — les 5 leçons du plus facile au plus difficile':'Complete — the 5 lessons from easy to hard'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['rev5'],'📝')">
     <div class="lt">📝 ${LANG==='ar'?'اختبار المراجعة الصغير':LANG==='fr'?'Petit quiz de révision':'Quick revision quiz'}</div><div class="ls">${LANG==='ar'?'5 أسئلة سريعة للتأكد من الفهم':LANG==='fr'?'5 questions rapides':'5 quick questions'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['exam3'],'📄')">
     <div class="lt">📄 ${LANG==='ar'?'الامتحان التجريبي 3':LANG==='fr'?'Examen blanc n° 3':'Practice exam 3'}</div><div class="ls">${LANG==='ar'?'10 أسئلة شاملة بنمط الامتحان':LANG==='fr'?'10 questions complètes style examen':'10 comprehensive exam-style questions'}</div>
   <div class="lesson" onclick="nav(startSujetBlanc,[],'🎓')">
     <div class="lt">🎓 ${LANG==='ar'?'الامتحان النهائي الشامل':LANG==='fr'?'Examen blanc final':'Final practice exam'}</div><div class="ls">${LANG==='ar'?'20 سؤالاً من كل الوحدات الست — بنمط الامتحان الحقيقي':LANG==='fr'?'20 questions de toutes les unités — style examen réel':'20 questions from all six units — real exam style'}</div>
   </div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['cm'],'📈')">
     <div class="lt">📈 ${LANG==='ar'?'اختبار معامل الضرب':LANG==='fr'?'Quiz coefficient multiplicateur':'Multiplication coefficient quiz'}</div><div class="ls">${LANG==='ar'?'4 أسئلة على القوانين والنسب':LANG==='fr'?'4 questions formules et taux':'4 questions formulas and rates'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['pc'],'%')">
     <div class="lt">％ ${LANG==='ar'?'اختبار النسب المئوية':LANG==='fr'?'Quiz pourcentages':'Percentages quiz'}</div><div class="ls">${LANG==='ar'?'4 أسئلة: كسر، عدد عشري، قيمة النسبة':LANG==='fr'?'4 questions fraction décimal valeur':'4 questions fraction decimal value'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['fn'],'📉')">
     <div class="lt">📉 ${LANG==='ar'?'اختبار الدوال الخطية':LANG==='fr'?'Quiz fonctions linéaires':'Linear functions quiz'}</div><div class="ls">${LANG==='ar'?'5 أسئلة: الرحلة، f(x)=1500x، القراءة البيانية':LANG==='fr'?'5 questions voyage f(x) graphique':'5 questions trip f(x) graph'}</div>
   </div>
   <div class="lesson" onclick="startGraphQuiz()">
     <div class="lt">📊 ${LANG==='ar'?'اختبار القراءة البيانية':LANG==='fr'?'Lecture graphique — examen':'Graph reading exam'}</div><div class="ls">${LANG==='ar'?'مثل الامتحان: اقرأ الرسم — أسئلة متجددة كل مرة':LANG==='fr'?'Comme l’examen : lis le graphique — questions renouvelées':'Like the exam: read the graph — new questions each time'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['fx'],'📐')">
     <div class="lt">📐 ${LANG==='ar'?'اختبار الدالة f(x)=2x':LANG==='fr'?'Quiz fonction f(x)=2x':'Function f(x)=2x quiz'}</div><div class="ls">${LANG==='ar'?'5 أسئلة: قراءة وحساب القيم':LANG==='fr'?'5 questions lecture et calcul':'5 questions reading and calculation'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['appr'],'📏')">
     <div class="lt">📏 ${LANG==='ar'?'اختبار القيم التقريبية':LANG==='fr'?'Quiz valeurs approchées':'Approximate values quiz'}</div><div class="ls">${LANG==='ar'?'6 أسئلة: بين التدريجات والكسور':LANG==='fr'?'6 questions entre graduations':'6 questions between graduations'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['sc3'],'📚')">
     <div class="lt">📚 ${LANG==='ar'?'اختبار Séance 3 — دوال وتحويلات':LANG==='fr'?'Quiz séance 3 — fonctions et conversions':'Session 3 quiz'}</div><div class="ls">${LANG==='ar'?'11 سؤالاً: خطية/تآلفية + كتلة وسعة':LANG==='fr'?'11 questions linéaire affine masse capacité':'11 questions'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['comp'],'🧠')">
     <div class="lt">🧠 ${LANG==='ar'?'اختبار فهم الدرس':LANG==='fr'?'Quiz de compréhension':'Comprehension quiz'}</div><div class="ls">${LANG==='ar'?'4 أسئلة أساسية':LANG==='fr'?'4 questions de base':'4 basic questions'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['eq'],'𝑥')">
     <div class="lt">𝑥 ${LANG==='ar'?'اختبار المعادلات البسيطة':LANG==='fr'?'Quiz équations simples':'Simple equations quiz'}</div><div class="ls">${LANG==='ar'?'6 معادلات: أوجد x خطوة بخطوة':LANG==='fr'?'6 équations trouve x':'6 equations find x'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,['qp'],'🔢')">
     <div class="lt">🔢 ${LANG==='ar'?'الرابع المجهول':LANG==='fr'?'Quatrième proportionnelle':'Fourth proportional'}</div><div class="ls">${LANG==='ar'?'3 مسائل بالضرب التبادلي':LANG==='fr'?'3 problèmes produit en croix':'3 cross-product problems'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropCalc,[],'✏️ ${PC('propLesson')}')">
     <div class="lt">✏️ ${PC('pCalc')}</div><div class="ls">${LANG==='ar'?'10 أسئلة حسابية في الجولة':LANG==='fr'?'10 calculs par partie':'10 calculations per round'}</div>
   </div>`);
};
const VPROP_SECTIONS=[{ar:"المفردات الأساسية",fr:"Vocabulaire de base",rows:[{fr:"La proportionnalité",ar:"التناسبية",en:"Proportionality"},{fr:"Une situation de proportionnalité",ar:"حالة تناسبية",en:"A proportional situation"},{fr:"Un tableau de proportionnalité",ar:"جدول التناسب",en:"A proportionality table"},{fr:"Un coefficient de proportionnalité",ar:"معامل التناسب",en:"Proportionality coefficient"},{fr:"Une grandeur",ar:"كمية أو مقدار",en:"A quantity"},{fr:"Deux grandeurs proportionnelles",ar:"كميتان متناسبتان",en:"Two proportional quantities"},{fr:"Une grandeur directement proportionnelle",ar:"كمية تتناسب طردياً",en:"A directly proportional quantity"},{fr:"Une relation de proportionnalité",ar:"علاقة تناسبية",en:"A proportional relationship"},{fr:"Une valeur",ar:"قيمة",en:"A value"},{fr:"Une donnée",ar:"معطى",en:"A given value"},{fr:"Une inconnue",ar:"مجهول",en:"An unknown"},]},{ar:"العمليات الحسابية",fr:"Les opérations",rows:[{fr:"Multiplier",ar:"يضرب",en:"To multiply"},{fr:"Diviser",ar:"يقسم",en:"To divide"},{fr:"Additionner",ar:"يجمع",en:"To add"},{fr:"Soustraire",ar:"يطرح",en:"To subtract"},{fr:"Faire un produit en croix",ar:"إجراء الضرب التبادلي",en:"To cross-multiply"},{fr:"Calculer",ar:"يحسب",en:"To calculate"},{fr:"Effectuer un calcul",ar:"إجراء عملية حسابية",en:"To perform a calculation"},{fr:"Trouver le résultat",ar:"إيجاد النتيجة",en:"To find the result"},{fr:"Compléter le tableau",ar:"إكمال الجدول",en:"To complete the table"},{fr:"Vérifier le résultat",ar:"التحقق من النتيجة",en:"To check the result"},]},{ar:"معامل التناسب",fr:"Le coefficient de proportionnalité",rows:[{fr:"Le coefficient multiplicateur",ar:"معامل الضرب",en:"Multiplication factor"},{fr:"Multiplier par 2",ar:"الضرب في 2",en:"Multiply by 2"},{fr:"Diviser par 2",ar:"القسمة على 2",en:"Divide by 2"},{fr:"Passer d\'une colonne à l\'autre",ar:"الانتقال من عمود إلى آخر",en:"Move from one column to another"},{fr:"Passer d\'une ligne à l\'autre",ar:"الانتقال من سطر إلى آخر",en:"Move from one row to another"},{fr:"Appliquer le coefficient de proportionnalité",ar:"تطبيق معامل التناسب",en:"Apply the proportionality coefficient"},{fr:"Multiplier les deux valeurs par le même nombre",ar:"ضرب القيمتين في العدد نفسه",en:"Multiply both values by the same number"},]},{ar:"النسب المئوية",fr:"Les pourcentages",rows:[{fr:"Un pourcentage",ar:"نسبة مئوية",en:"A percentage"},{fr:"Un taux",ar:"معدل أو نسبة",en:"A rate"},{fr:"Calculer un pourcentage",ar:"حساب نسبة مئوية",en:"Calculate a percentage"},{fr:"Une augmentation",ar:"زيادة",en:"An increase"},{fr:"Une diminution",ar:"نقصان",en:"A decrease"},{fr:"Une réduction",ar:"تخفيض",en:"A discount"},{fr:"Une remise de 20 %",ar:"تخفيض بنسبة 20٪",en:"A 20% discount"},{fr:"Augmenter de 10 %",ar:"زيادة بنسبة 10٪",en:"Increase by 10%"},{fr:"Diminuer de 15 %",ar:"تخفيض بنسبة 15٪",en:"Decrease by 15%"},{fr:"Le prix initial",ar:"السعر الأصلي",en:"Original price"},{fr:"Le prix final",ar:"السعر النهائي",en:"Final price"},]},{ar:"عبارات التمارين — مهمة جداً للامتحان",fr:"Consignes des exercices",rows:[{fr:"Compléter le tableau de proportionnalité",ar:"أكمل جدول التناسب",en:"Complete the proportionality table"},{fr:"Calculer le coefficient de proportionnalité",ar:"احسب معامل التناسب",en:"Calculate the proportionality coefficient"},{fr:"Déterminer la valeur manquante",ar:"حدد القيمة الناقصة",en:"Determine the missing value"},{fr:"Trouver la quatrième proportionnelle",ar:"أوجد الحد الرابع المتناسب",en:"Find the fourth proportional value"},{fr:"Utiliser le produit en croix",ar:"استخدم الضرب التبادلي",en:"Use cross multiplication"},{fr:"Justifier votre réponse",ar:"علّل إجابتك",en:"Justify your answer"},{fr:"Montrer que les grandeurs sont proportionnelles",ar:"أثبت أن الكميات متناسبة",en:"Show that the quantities are proportional"},{fr:"Vérifier s\'il s\'agit d\'une situation de proportionnalité",ar:"تحقق مما إذا كانت الحالة تناسبية",en:"Check whether it is a proportional situation"},{fr:"Arrondir au centième",ar:"قرّب إلى جزء من مئة",en:"Round to two decimal places"},{fr:"Donner le résultat avec l\'unité",ar:"أعطِ النتيجة مع وحدة القياس",en:"Give the result with the unit"},]},{ar:"عبارات المسائل",fr:"Problèmes",rows:[{fr:"Combien coûte un kilogramme ?",ar:"كم يبلغ سعر كيلوغرام واحد؟",en:"How much does one kilogram cost?"},{fr:"Quel est le prix de 500 grammes ?",ar:"ما سعر 500 غرام؟",en:"What is the price of 500 grams?"},{fr:"Combien de temps faut-il ?",ar:"كم من الوقت نحتاج؟",en:"How much time is needed?"},{fr:"Quelle quantité faut-il utiliser ?",ar:"ما الكمية التي يجب استخدامها؟",en:"What quantity should be used?"},{fr:"Pour 4 personnes, il faut 200 grammes",ar:"لأربعة أشخاص نحتاج إلى 200 غرام",en:"For four people, 200 grams are needed"},{fr:"Si le prix augmente de 10 %, quel est le nouveau prix ?",ar:"إذا ارتفع السعر بنسبة 10٪، فما السعر الجديد؟",en:"If the price increases by 10%, what is the new price?"},]},{ar:"عبارات الأستاذ في القسم",fr:"En classe",rows:[{fr:"Regardez le tableau",ar:"انظروا إلى الجدول",en:"Look at the table"},{fr:"Lisez attentivement l\'énoncé",ar:"اقرأ نص المسألة بعناية",en:"Read the question carefully"},{fr:"Repérez les données",ar:"حددوا المعطيات",en:"Identify the given information"},{fr:"Quelle opération faut-il effectuer ?",ar:"ما العملية الحسابية التي يجب إجراؤها؟",en:"Which operation should be performed?"},{fr:"Attention à la virgule",ar:"انتبهوا إلى الفاصلة العشرية",en:"Pay attention to the decimal point"},{fr:"N\'oubliez pas l\'unité",ar:"لا تنسوا وحدة القياس",en:"Don\'t forget the unit"},{fr:"Expliquez votre raisonnement",ar:"اشرحوا طريقة تفكيركم",en:"Explain your reasoning"},{fr:"Vous avez cinq minutes pour terminer",ar:"لديكم خمس دقائق للانتهاء",en:"You have five minutes to finish"},]},];


const VPROP_THEMES=[{fr:"Produit en croix",ar:"الضرب التبادلي",rows:[{fr:"Le produit en croix",ar:"الضرب التبادلي",en:"Cross multiplication",ea:"الضرب التبادلي",ef:"Méthode pour trouver une 4e valeur à partir de 3 connues : on multiplie en diagonale puis on divise par la 3e",ee:"Method to find a 4th value from 3 known ones: multiply diagonally then divide by the 3rd"},{fr:"Multiplier en croix",ar:"الضرب قطرياً",en:"Cross-multiply",ea:"الضرب قطرياً",ef:"Exemple : 4 kg → 10 €, alors 6 kg → (6 × 10) ÷ 4 = 15 €",ee:"Example: 4 kg → 10 €, so 6 kg → (6 × 10) ÷ 4 = 15 €"},{fr:"Les grandeurs sont proportionnelles",ar:"الكميات متناسبة",en:"The quantities are proportional",ea:"الكميات متناسبة",ef:"Condition pour utiliser le produit en croix — sans proportionnalité, il est faux",ee:"Requirement for cross multiplication — without proportionality it is invalid"},]},{fr:"Quatrième proportionnelle",ar:"الحد الرابع المتناسب",rows:[{fr:"La quatrième proportionnelle",ar:"الحد الرابع المتناسب",en:"The fourth proportional",ea:"الحد الرابع المتناسب",ef:"La 4e valeur inconnue dans a/b = c/x — même calcul que le produit en croix : x = (b × c) ÷ a",ee:"The unknown 4th value in a/b = c/x — exactly the cross-product calculation: x = (b × c) ÷ a"},{fr:"Trouver la quatrième proportionnelle",ar:"إيجاد الحد الرابع",en:"Find the fourth proportional",ea:"إيجاد الحد الرابع",ef:"Consigne d'examen fréquente — exemple : 2/5 = x/20 → x = (2 × 20) ÷ 5 = 8",ee:"Frequent exam instruction — example: 2/5 = x/20 → x = (2 × 20) ÷ 5 = 8"},]},{fr:"Pourcentages",ar:"النسب المئوية",rows:[{fr:"Un pourcentage",ar:"نسبة مئوية",en:"A percentage",ea:"نسبة مئوية",ef:"Une part sur cent — 20 % signifie 20 pour 100, et s'écrit 0,20 en décimal",ee:"A part per hundred — 20% means 20 out of 100, written 0.20 as a decimal"},{fr:"Calculer un pourcentage",ar:"حساب نسبة مئوية",en:"Calculate a percentage",ea:"حساب نسبة مئوية",ef:"Formule : nombre × pourcentage ÷ 100 — exemple : 20 % de 150 = 150 × 20 ÷ 100 = 30",ee:"Formula: number × percent ÷ 100 — example: 20% of 150 = 150 × 20 ÷ 100 = 30"},{fr:"Un taux de défauts",ar:"نسبة العيوب",en:"A defect rate",ea:"نسبة العيوب",ef:"En usine : (pièces défectueuses ÷ total) × 100 — exemple : 8 sur 200 = 4 %",ee:"In factory: (defective items ÷ total) × 100 — example: 8 out of 200 = 4%"},]},{fr:"Coefficient multiplicateur",ar:"معامل الضرب",rows:[{fr:"Le coefficient multiplicateur",ar:"معامل الضرب",en:"The multiplication factor",ea:"معامل الضرب",ef:"Nombre qui multiplie le prix initial pour obtenir le final en une étape — > 1 pour une augmentation, < 1 pour une remise",ee:"Number multiplying the original price to get the final in one step — above 1 for increase, below 1 for discount"},{fr:"Augmenter de 25 % : × 1,25",ar:"زيادة 25% تعني × 1,25",en:"Increase by 25%: × 1.25",ea:"زيادة 25% تعني × 1,25",ef:"On calcule 1 + 0,25 = 1,25 — exemple : 200 € × 1,25 = 250 €",ee:"Compute 1 + 0.25 = 1.25 — example: 200 € × 1.25 = 250 €"},{fr:"Diminuer de 30 % : × 0,70",ar:"تخفيض 30% تعني × 0,70",en:"Decrease by 30%: × 0.70",ea:"تخفيض 30% تعني × 0,70",ef:"On calcule 1 − 0,30 = 0,70 — exemple : 80 € × 0,70 = 56 €",ee:"Compute 1 − 0.30 = 0.70 — example: 80 € × 0.70 = 56 €"},]},{fr:"Augmentation et diminution",ar:"الزيادة والنقصان",rows:[{fr:"Une augmentation",ar:"زيادة",en:"An increase",ea:"زيادة",ef:"Une hausse de valeur — nouveau prix = initial × (1 + taux/100)",ee:"A rise in value — new price = original × (1 + rate/100)"},{fr:"Une diminution",ar:"نقصان",en:"A decrease",ea:"نقصان",ef:"Une baisse de valeur — nouveau prix = initial × (1 − taux/100)",ee:"A drop in value — new price = original × (1 − rate/100)"},{fr:"De combien a augmenté le prix ?",ar:"كم مقدار زيادة السعر؟",en:"By how much did the price increase?",ea:"كم مقدار زيادة السعر؟",ef:"Question d'examen : montant = final − initial, pas le pourcentage",ee:"Exam question: amount = final − original, not the percentage"},]},{fr:"Prix et achats",ar:"الأسعار والمشتريات",rows:[{fr:"Le prix unitaire",ar:"سعر الوحدة",en:"Unit price",ea:"سعر الوحدة",ef:"Prix d'une pièce ou d'un kilo — base de tous les calculs d'achat",ee:"Price of one item or kilo — basis of all purchase calculations"},{fr:"Le prix total",ar:"السعر الإجمالي",en:"Total price",ea:"السعر الإجمالي",ef:"Prix unitaire × quantité — exemple : 2,20 €/kg × 3 kg = 6,60 €",ee:"Unit price × quantity — example: 2.20 €/kg × 3 kg = 6.60 €"},{fr:"Combien coûte 500 grammes ?",ar:"كم سعر 500 غرام؟",en:"How much do 500 grams cost?",ea:"كم سعر 500 غرام؟",ef:"Attention à la conversion : 500 g = 0,5 kg — si le kilo coûte 2 €, la réponse est 1 € !",ee:"Watch conversion: 500 g = 0.5 kg — if a kilo costs 2 €, the answer is 1 €!"},{fr:"Rendre la monnaie",ar:"إرجاع الباقي",en:"Give change",ea:"إرجاع الباقي",ef:"Montant payé − prix — exemple : tu paies 10 € pour 6,60 € → monnaie = 3,40 €",ee:"Amount paid − price — example: pay 10 € for 6.60 € → change = 3.40 €"},]},{fr:"Vitesses et distances",ar:"السرعات والمسافات",rows:[{fr:"La vitesse",ar:"السرعة",en:"Speed",ea:"السرعة",ef:"Distance ÷ temps — unité km/h ou m/s",ee:"Distance ÷ time — unit km/h or m/s"},{fr:"La vitesse moyenne",ar:"السرعة المتوسطة",en:"Average speed",ea:"السرعة المتوسطة",ef:"Exemple : 150 km en 2 h → 150 ÷ 2 = 75 km/h",ee:"Example: 150 km in 2 h → 150 ÷ 2 = 75 km/h"},{fr:"Calculer une distance",ar:"حساب مسافة",en:"Calculate a distance",ea:"حساب مسافة",ef:"Distance = vitesse × temps — exemple : 60 km/h pendant 3 h → 180 km",ee:"Distance = speed × time — example: 60 km/h for 3 h → 180 km"},{fr:"Calculer une durée",ar:"حساب مدة",en:"Calculate a duration",ea:"حساب مدة",ef:"Temps = distance ÷ vitesse — exemple : 150 km à 75 km/h → 2 h",ee:"Time = distance ÷ speed — example: 150 km at 75 km/h → 2 h"},]},{fr:"Durées et temps",ar:"المدد الزمنية",rows:[{fr:"Une durée",ar:"مدة زمنية",en:"A duration",ea:"مدة زمنية",ef:"Différence entre deux instants — se calcule par soustraction après avoir unifié les unités",ee:"Difference between two moments — computed by subtraction after unifying units"},{fr:"Convertir en minutes",ar:"التحويل إلى دقائق",en:"Convert to minutes",ea:"التحويل إلى دقائق",ef:"1 heure = 60 minutes — exemple : 2 h 30 = 2×60+30 = 150 min, pas 230 !",ee:"1 hour = 60 minutes — example: 2h30 = 2×60+30 = 150 min, not 230!"},{fr:"Une heure et demie",ar:"ساعة ونصف",en:"An hour and a half",ea:"ساعة ونصف",ef:"S'écrit 1,5 h en décimal — la moitié = 0,5 et non 0,30 ! Erreur très fréquente à l'examen",ee:"Written 1.5 h in decimal — half = 0.5 not 0.30! Very frequent exam error"},]},{fr:"Recettes et quantités",ar:"الوصفات والكميات",rows:[{fr:"Une recette pour 4 personnes",ar:"وصفة لأربعة أشخاص",en:"A recipe for 4 people",ea:"وصفة لأربعة أشخاص",ef:"Exemple classique : 200 g pour 4 → pour 8 on multiplie ×2 = 400 g",ee:"Classic example: 200 g for 4 → for 8 multiply ×2 = 400 g"},{fr:"Diviser les quantités",ar:"تقسيم الكميات",en:"Divide the quantities",ea:"تقسيم الكميات",ef:"Pour 2 personnes au lieu de 4 on divise ÷2 : 200 g → 100 g",ee:"For 2 people instead of 4 divide ÷2: 200 g → 100 g"},{fr:"Il faut 0,5 kg de farine par gâteau",ar:"تحتاج 0,5 kg دقيقاً لكل قالب",en:"0.5 kg of flour per cake is needed",ea:"تحتاج 0,5 kg دقيقاً لكل قالب",ef:"Combien de gâteaux avec 10 kg ? 10 ÷ 0,5 = 20 — diviser par 0,5 = multiplier par 2",ee:"How many cakes with 10 kg? 10 ÷ 0.5 = 20 — dividing by 0.5 = multiplying by 2"},]},{fr:"Fonction linéaire",ar:"الدالة الخطية",rows:[{fr:"Une fonction linéaire",ar:"دالة خطية",en:"A linear function",ea:"دالة خطية",ef:"Forme f(x) = ax seulement — toujours une proportionnalité, sa droite passe par l'origine",ee:"Form f(x) = ax only — always proportional, its line passes through the origin"},{fr:"Le coefficient directeur",ar:"معامل التوجيه",en:"The slope",ea:"معامل التوجيه",ef:"Le nombre a dans ax — de combien y augmente quand x augmente de 1",ee:"The number a in ax — how much y increases when x increases by 1"},{fr:"Calculer une image",ar:"حساب صورة",en:"Calculate an image",ea:"حساب صورة",ef:"On remplace x — exemple : f(x)=3x → f(4) = 12",ee:"Substitute x — example: f(x)=3x → f(4) = 12"},]},{fr:"Fonction affine",ar:"الدالة التآلفية",rows:[{fr:"Une fonction affine",ar:"دالة تآلفية",en:"An affine function",ea:"دالة تآلفية",ef:"Forme f(x) = ax + b — pas proportionnelle car pour x=0 on a y=b et non 0",ee:"Form f(x) = ax + b — not proportional because at x=0, y=b not zero"},{fr:"L'ordonnée à l'origine",ar:"الترتيب عند الأصل",en:"The y-intercept",ea:"الترتيب عند الأصل",ef:"Le nombre b — le point où la droite coupe l'axe vertical",ee:"The number b — where the line crosses the vertical axis"},{fr:"Un abonnement",ar:"اشتراك",en:"A subscription",ea:"اشتراك",ef:"Exemple concret d'une fonction affine : coût = 2 € × nombre + 5 € fixes — pas de proportionnalité",ee:"Real-life affine example: cost = 2 € × count + 5 € fixed fee — no proportionality"},]},{fr:"Graphiques",ar:"الرسوم البيانية",rows:[{fr:"Un repère",ar:"معلم إحداثي",en:"A coordinate system",ea:"معلم إحداثي",ef:"Deux axes perpendiculaires : horizontal pour x (abscisse), vertical pour y (ordonnée)",ee:"Two perpendicular axes: horizontal for x (abscissa), vertical for y (ordinate)"},{fr:"Lire graphiquement",ar:"القراءة من الرسم",en:"Read from the graph",ea:"القراءة من الرسم",ef:"Tu repères x, tu montes jusqu'à la droite, puis tu lis y",ee:"Locate x, go up to the line, then read y"},{fr:"Les points sont alignés",ar:"النقاط على استقامة واحدة",en:"The points are aligned",ea:"النقاط على استقامة واحدة",ef:"Signe d'une fonction linéaire ou affine — si elles passent par l'origine, c'est linéaire",ee:"Sign of a linear or affine function — if through the origin, it's linear"},]},{fr:"Consignes d'examen",ar:"تعليمات الامتحان",rows:[{fr:"Lisez attentivement l'énoncé",ar:"اقرأ نص المسألة بعناية",en:"Read the problem statement carefully",ea:"اقرأ نص المسألة بعناية",ef:"Première consigne de tout examen — l'erreur la plus fréquente vient d'une mauvaise lecture",ee:"First instruction of every exam — the most common error comes from misreading"},{fr:"Justifier votre réponse",ar:"علّل إجابتك",en:"Justify your answer",ea:"علّل إجابتك",ef:"Écris les opérations et les étapes, pas seulement le résultat — la justification est notée",ee:"Write the operations and steps, not only the result — justification earns points"},{fr:"Donner le résultat avec l'unité",ar:"أعطِ النتيجة مع وحدة القياس",en:"Give the result with the unit",ea:"أعطِ النتيجة مع وحدة القياس",ef:"Un résultat sans unité = points perdus — écris toujours cm², € ou kg",ee:"A result without unit = lost points — always write cm², € or kg"},{fr:"Arrondir au centième",ar:"قرّب إلى جزء من مئة",en:"Round to the hundredth",ea:"قرّب إلى جزء من مئة",ef:"Deux chiffres après la virgule — pour l'euro : le centime est le centième",ee:"Two digits after the decimal — for euros: the cent is the hundredth"},]},{fr:"Expressions du professeur",ar:"عبارات الأستاذ",rows:[{fr:"Repérez les données",ar:"حددوا المعطيات",en:"Identify the given data",ea:"حددوا المعطيات",ef:"Première étape de tout problème : souligne les nombres et leurs unités dans le texte",ee:"First step of any problem: underline the numbers and their units in the text"},{fr:"Quelle opération faut-il effectuer ?",ar:"ما العملية التي يجب إجراؤها؟",en:"Which operation should be performed?",ea:"ما العملية التي يجب إجراؤها؟",ef:"Question permanente du professeur — entraîne-toi à traduire les mots en opération : « de plus » addition, « fois » multiplication",ee:"The teacher's constant question — practice translating words into operations: 'de plus' add, 'fois' multiply"},{fr:"Vous avez cinq minutes pour terminer",ar:"لديكم خمس دقائق للانتهاء",en:"You have five minutes to finish",ea:"لديكم خمس دقائق للانتهاء",ef:"Alerte temps — au vrai examen gère ton temps : environ 2 minutes par question",ee:"Time alert — in the real exam manage your time: about 2 minutes per question"},]},];
window.viewVocabProp=function(){
  let h='<div style="padding:6px;font-size:.9rem">';
  h+=`<div class="card" style="font-size:.85rem;color:var(--text2);margin-bottom:10px">📚 ${LANG==='ar'?'اضغط 🔊 بجانب أي لغة لتسمع نطقها بصوتها الصحيح':LANG==='fr'?'Touche 🔊 pour écouter chaque langue':'Tap 🔊 to hear each language'} — 🇫🇷 🇸🇾 🇬🇧</div>`;
  const btn=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  VPROP_SECTIONS.forEach(sec=>{
    h+='<div style="font-weight:800;color:var(--gold);margin:12px 0 4px;font-size:1rem">'+sec.fr+' — '+(LANG==='ar'?sec.ar:sec.fr)+'</div>';
    sec.rows.forEach(r=>{
      h+='<div style="background:var(--card2);border-radius:10px;padding:8px 10px;margin:5px 0;line-height:1.9">'+
       '<div>🇫🇷 <b dir="ltr">'+r.fr+'</b>'+btn(r.fr,'fr')+'</div>'+
       '<div style="font-size:.85rem;color:var(--text2)">🇸🇾 <span dir="rtl">'+r.ar+'</span>'+btn(r.ar,'ar')+' &nbsp; 🇬🇧 <span dir="ltr">'+r.en+'</span>'+btn(r.en,'en')+'</div></div>';
    });
  });
  // symbols table
  h+='<div style="font-weight:800;color:var(--gold);margin:12px 0 4px;font-size:1rem">Les symboles — '+(LANG==='ar'?'الرموز':'Symbols')+'</div>';
  const syms=[['+','Plus','زائد','Plus'],['−','Moins','ناقص','Minus'],['×','Multiplié par','ضرب','Multiplied by'],['÷','Divisé par','قسمة','Divided by'],['=','Égal','يساوي','Equals'],['%','Pour cent','بالمئة','Percent'],['≠','Différent de','لا يساوي','Not equal'],['<','Inférieur à','أصغر من','Less than'],['>','Supérieur à','أكبر من','Greater than']];
  h+='<div style="background:var(--card2);border-radius:10px;padding:8px;margin:5px 0"><table style="width:100%;font-size:.85rem;border-collapse:collapse">'+syms.map(r=>'<tr style="border-bottom:1px solid var(--line)"><td style="padding:4px;font-weight:800;color:var(--gold)" dir="ltr">'+r[0]+'</td><td dir="ltr">'+r[1]+btn(r[1],'fr')+'</td><td dir="rtl">'+r[2]+'</td><td dir="ltr">'+r[3]+'</td></tr>').join('')+'</table></div>';
  // worked example
  h+='<div style="font-weight:800;color:var(--gold);margin:12px 0 4px;font-size:1rem">'+(LANG==='ar'?'مثال تطبيقي':'Exemple d’application')+'</div>';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:5px 0;line-height:2">'+
   '<div>🇫🇷 <b dir="ltr">Un kilogramme de pommes coûte 2,20 €. Combien coûtent 3 kilogrammes ?</b>'+btn('Un kilogramme de pommes coûte 2,20 euros. Combien coûtent 3 kilogrammes ?','fr')+'</div>'+
   '<div style="color:var(--text2);font-size:.85rem">🇸🇾 <span dir="rtl">كيلوغرام واحد من التفاح سعره 2,20 يورو. كم سعر 3 كيلوغرامات؟</span>'+btn('كيلوغرام واحد من التفاح سعره اثنان فاصلتا عشرين يورو. كم سعر ثلاثة كيلوغرامات؟','ar')+'</div>'+
   '<div style="color:var(--text2);font-size:.85rem">🇬🇧 <span dir="ltr">One kilogram of apples costs €2.20. How much do 3 kilograms cost?</span>'+btn('One kilogram of apples costs two euros twenty. How much do three kilograms cost?','en')+'</div>'+
   '<table class="mini" dir="ltr" style="font-size:.85rem;margin:8px auto;text-align:left"><tr><td>Quantité</td><td>Prix</td></tr><tr><td>1 kg</td><td>2,20 €</td></tr><tr><td>3 kg</td><td>?</td></tr></table>'+
   '<div dir="ltr" style="text-align:center;font-weight:700">3 × 2,20 = 6,60</div>'+
   '<div>🇫🇷 <span dir="ltr">Le prix de 3 kilogrammes est de 6,60 €.</span>'+btn('Le prix de 3 kilogrammes est de 6,60 euros.','fr')+'</div>'+
   '<div style="color:var(--text2);font-size:.85rem">🇸🇾 <span dir="rtl">سعر ثلاثة كيلوغرامات هو 6,60 يورو</span> • 🇬🇧 <span dir="ltr">The price of three kilograms is €6.60.</span></div></div>';
  h+='</div>';
  document.getElementById('root').innerHTML=h;
  fabVis(false);
};


/* ============ LEÇON AUGMENTATION ET DIMINUTION ============ */
const AUGDIM4 = [
 {q:{ar:"سلعة سعرها 100 € ارتفع سعرها 15% — السعر الجديد؟",fr:"Un article coûte 100 €. Son prix augmente de 15 %. Quel est le nouveau prix ?",en:"An item costs 100 €. Its price increases by 15%. New price?"},opts:["105 €","115 €","125 €"],correct:1,
  hint:{ar:`معامل الزيادة أكبر من 1: 1 + 0,15`,fr:`Le coefficient d'augmentation est plus grand que 1 : 1 + 0,15`,en:`Increase multiplier is above 1: 1 + 0.15`},
  expl:{ar:`الخطوة 1: معامل الزيادة = 1 + 15/100 = 1,15<br>الخطوة 2: 100 × 1,15 = 115<br>الناتج: 115 €<br>تحقق بالطريقة الأخرى: الزيادة = 100 × 15 ÷ 100 = 15، و100 + 15 = 115 ✔<br>فخ الامتحان: 105 ناتج خطأ في حساب النسبة (5 بدل 15)`,fr:`Étape 1 : coefficient d'augmentation = 1 + 15/100 = 1,15<br>Étape 2 : 100 × 1,15 = 115<br>Résultat : 115 €<br>Vérification : augmentation = 100 × 15 ÷ 100 = 15, et 100 + 15 = 115 ✔<br>Piège d'examen : 105 vient d'une erreur sur le taux (5 au lieu de 15)`,en:`Step 1: increase multiplier = 1 + 15/100 = 1.15<br>Step 2: 100 × 1.15 = 115<br>Result: 115 €<br>Check: increase = 100 × 15 ÷ 100 = 15, and 100 + 15 = 115 ✔<br>Exam trap: 105 comes from a rate error (5 instead of 15)`}},
 {q:{ar:"منتج سعره 200 € انخفض 10% — السعر الجديد؟",fr:"Un produit coûte 200 €. Son prix diminue de 10 %. Quel est le nouveau prix ?",en:"A product costs 200 €. Its price decreases by 10%. New price?"},opts:["180 €","190 €","210 €"],correct:0,
  hint:{ar:`معامل النقصان أصغر من 1: 1 − 0,10`,fr:`Le coefficient de diminution est plus petit que 1 : 1 − 0,10`,en:`Decrease multiplier is below 1: 1 − 0.10`},
  expl:{ar:`الخطوة 1: معامل النقصان = 1 − 10/100 = 0,90<br>الخطوة 2: 200 × 0,90 = 180<br>الناتج: 180 €<br>تحقق: التخفيض = 200 × 10 ÷ 100 = 20، و200 − 20 = 180 ✔<br>انتبه: 210 هو جواب من زاد بدل أن ينقص!`,fr:`Étape 1 : coefficient de diminution = 1 − 10/100 = 0,90<br>Étape 2 : 200 × 0,90 = 180<br>Résultat : 180 €<br>Vérification : remise = 200 × 10 ÷ 100 = 20, et 200 − 20 = 180 ✔<br>Attention : 210 c'est la réponse de celui qui a augmenté au lieu de diminuer !`,en:`Step 1: decrease multiplier = 1 − 10/100 = 0.90<br>Step 2: 200 × 0.90 = 180<br>Result: 180 €<br>Check: discount = 200 × 10 ÷ 100 = 20, and 200 − 20 = 180 ✔<br>Warning: 210 is what you get if you increase instead of decrease!`}},
 {q:{ar:"راتب ارتفع من 1500 € إلى 1650 € — نسبة الزيادة؟",fr:"Un salaire passe de 1 500 € à 1 650 €. Quel est le taux d'augmentation ?",en:"A salary goes from 1,500 € to 1,650 €. What is the rate of increase?"},opts:["5 %","10 %","15 %"],correct:1,
  hint:{ar:`النسبة = مقدار التغير ÷ القيمة الأصلية × 100`,fr:`Taux = variation ÷ valeur initiale × 100`,en:`Rate = change ÷ initial value × 100`},
  expl:{ar:`الخطوة 1: مقدار الزيادة = النهائية − الأصلية = 1650 − 1500 = 150<br>الخطوة 2: النسبة = (150 ÷ 1500) × 100<br>الخطوة 3: 150 ÷ 1500 = 0,1 ثم × 100 = 10<br>الناتج: 10%<br>فخ الامتحان: القسمة على القيمة النهائية 1650 بدل الأصلية تعطي 9% خطأً`,fr:`Étape 1 : augmentation = finale − initiale = 1650 − 1500 = 150<br>Étape 2 : taux = (150 ÷ 1500) × 100<br>Étape 3 : 150 ÷ 1500 = 0,1 puis × 100 = 10<br>Résultat : 10 %<br>Piège d'examen : diviser par la valeur finale 1650 au lieu de l'initiale donne 9 % — faux !`,en:`Step 1: increase = final − initial = 1650 − 1500 = 150<br>Step 2: rate = (150 ÷ 1500) × 100<br>Step 3: 150 ÷ 1500 = 0.1 then × 100 = 10<br>Result: 10%<br>Exam trap: dividing by the final value 1650 instead of the initial gives 9% — wrong!`}},
 {q:{ar:"سعر انخفض من 80 € إلى 60 € — نسبة النقصان؟",fr:"Un prix passe de 80 € à 60 €. Quel est le taux de diminution ?",en:"A price goes from 80 € to 60 €. What is the rate of decrease?"},opts:["20 %","25 %","30 %"],correct:1,
  hint:{ar:`مقدار النقصان = 80 − 60 = 20 — ثم اقسمه على الأصلي`,fr:`Diminution = 80 − 60 = 20 — puis divise par la valeur initiale`,en:`Decrease = 80 − 60 = 20 — then divide by initial value`},
  expl:{ar:`الخطوة 1: مقدار النقصان = الأصلية − النهائية = 80 − 60 = 20<br>الخطوة 2: النسبة = (20 ÷ 80) × 100<br>الخطوة 3: 20 ÷ 80 = 0,25 ثم × 100 = 25<br>الناتج: 25%<br>فخ الامتحان الشهير: 20 هو مقدار النقصان باليورو وليس النسبة! والقسمة على 60 تعطي 33% — كلاهما خطأ`,fr:`Étape 1 : diminution = initiale − finale = 80 − 60 = 20<br>Étape 2 : taux = (20 ÷ 80) × 100<br>Étape 3 : 20 ÷ 80 = 0,25 puis × 100 = 25<br>Résultat : 25 %<br>Piège d'examen classique : 20 c'est le montant en euros, pas le pourcentage ! Et diviser par 60 donne 33 % — les deux sont faux`,en:`Step 1: decrease = initial − final = 80 − 60 = 20<br>Step 2: rate = (20 ÷ 80) × 100<br>Step 3: 20 ÷ 80 = 0.25 then × 100 = 25<br>Result: 25%<br>Classic exam trap: 20 is the amount in euros, not the percentage! And dividing by 60 gives 33% — both wrong`}},
];

window.viewAugDim=function(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:4px 0">🇫🇷 <span dir="ltr">'+fr+'</span>'+spk(fr,'fr')+'<br><span style="color:var(--text2);font-size:.85rem">🇸🇾 <span dir="rtl">'+ar+'</span>'+spk(ar,'ar')+' &nbsp;🇬🇧 <span dir="ltr">'+en+'</span>'+spk(en,'en')+'</span></div>';
  const H2=(e,t)=>'<div style="font-weight:800;color:var(--gold);margin:14px 0 4px;font-size:1.05rem;border-top:1px solid var(--line);padding-top:10px">'+e+' '+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">'+c+'</div>';
  const calc=c=>'<div dir="ltr" style="text-align:center;background:#1c2440;border-radius:8px;padding:7px;margin:6px 0;font-weight:700">'+c+'</div>';
  const ex=(title,fr,ar,en,steps)=>card('<b>📌 '+title+'</b><br>'+tr(fr,ar,en)+steps);
  let h='<div style="padding:6px;font-size:.9rem">';

  /* ===== 1. CALCULER UNE AUGMENTATION ===== */
  h+=H2('📈','1. Calculer une augmentation — '+(LANG==='ar'?'حساب الزيادة':'calculating an increase'));
  h+=card(tr("Une augmentation signifie qu'une valeur devient plus grande. On ajoute une quantité à la valeur initiale.","الزيادة تعني أن القيمة تصبح أكبر من قيمتها الأصلية. نضيف مقداراً إلى القيمة الأولى.","An increase means that a value becomes larger. We add an amount to the initial value."));
  h+=card('<b>'+(LANG==='ar'?'القانونان':'Les formules')+':</b>'+
   calc('Augmentation = (Valeur initiale × Taux) ÷ 100')+
   calc('Valeur finale = Valeur initiale + Augmentation'));
  h+=ex('Exemple — 100 € +20%',
   "Un produit coûte 100 €. Son prix augmente de 20 %. Calculez le nouveau prix.",
   "منتج سعره 100 يورو. ارتفع سعره بنسبة 20%. احسب السعر الجديد.",
   "A product costs €100. Its price increases by 20%. Calculate the new price.",
   calc('① 100 × 20 ÷ 100 = 20')+calc('② 100 + 20 = <b>120 €</b>'));

  /* ===== 2. CALCULER UNE DIMINUTION ===== */
  h+=H2('📉','2. Calculer une diminution — '+(LANG==='ar'?'حساب النقصان':'calculating a decrease'));
  h+=card(tr("Une diminution signifie qu'une valeur devient plus petite. On retire une quantité à la valeur initiale.","النقصان يعني أن القيمة تصبح أصغر من قيمتها الأصلية. نطرح مقداراً من القيمة الأولى.","A decrease means that a value becomes smaller. We subtract an amount from the initial value."));
  h+=card('<b>'+(LANG==='ar'?'القانونان':'Les formules')+':</b>'+
   calc('Diminution = (Valeur initiale × Taux) ÷ 100')+
   calc('Valeur finale = Valeur initiale − Diminution'));
  h+=ex('Exemple — 80 € −25%',
   "Un pantalon coûte 80 €. Le magasin propose une réduction de 25 %. Calculez le prix final.",
   "بنطال سعره 80 يورو. المتجر يقدم تخفيضاً بنسبة 25%. احسب السعر النهائي.",
   "A pair of trousers costs €80. The shop offers a 25% discount. Calculate the final price.",
   calc('① 80 × 25 ÷ 100 = 20')+calc('② 80 − 20 = <b>60 €</b>'));

  /* ===== 3. TAUX D'ÉVOLUTION ===== */
  h+=H2('🧮','3. Trouver un taux d’évolution — '+(LANG==='ar'?'إيجاد نسبة التغير':'finding the rate'));
  h+=card((LANG==='ar'?'هنا يعطيك السعر القديم والجديد ويطلب النسبة':'ici on donne l’ancien et le nouveau prix, et on demande le taux')+':'+
   calc('T = (VF − VI) ÷ VI × 100')+
   '<div style="font-size:.83rem;color:var(--text2)">VI = valeur initiale • VF = valeur finale • T = taux<br>⚠️ '+(LANG==='ar'?'النتيجة السالبة تعني انخفاضاً والموجبة زيادة — والقسمة دائماً على الأصلية':'négatif = diminution, positif = augmentation — on divise toujours par VI')+'</div>');
  h+=ex('Exemple 1 — 50 € → 60 €',
   "Un prix passe de 50 € à 60 €. Calculez le taux d'évolution.",
   "ارتفع السعر من 50 إلى 60 يورو. احسب نسبة الزيادة.",
   "A price goes from €50 to €60. Calculate the percentage increase.",
   calc('① 60 − 50 = 10')+calc('② 10 ÷ 50 × 100 = <b>+20 %</b>'));
  h+=ex('Exemple 2 — 200 € → 150 €',
   "Un prix passe de 200 € à 150 €. Calculez le taux d'évolution.",
   "انخفض السعر من 200 إلى 150 يورو. احسب نسبة النقصان.",
   "A price goes from €200 to €150. Calculate the percentage decrease.",
   calc('① 150 − 200 = −50')+calc('② −50 ÷ 200 × 100 = <b>−25 %</b>'));

  /* ===== 4. COEFFICIENT MULTIPLICATEUR ===== */
  h+=H2('✖️','4. Coefficient multiplicateur — '+(LANG==='ar'?'معامل الضرب':'multiplier'));
  h+=card((LANG==='ar'?'يسمح بحساب السعر الجديد مباشرة بعملية واحدة':'permet de calculer le prix final en une seule opération')+':'+
   calc('Augmentation : CM = 1 + t/100 — Diminution : CM = 1 − t/100')+
   '<table class="mini" dir="ltr" style="font-size:.8rem;margin:6px auto;text-align:left">'+
   '<tr><td>+5 %</td><td>×1,05</td><td>−5 %</td><td>×0,95</td></tr>'+
   '<tr><td>+10 %</td><td>×1,10</td><td>−10 %</td><td>×0,90</td></tr>'+
   '<tr><td>+15 %</td><td>×1,15</td><td>−15 %</td><td>×0,85</td></tr>'+
   '<tr><td>+20 %</td><td>×1,20</td><td>−20 %</td><td>×0,80</td></tr>'+
   '<tr><td>+25 %</td><td>×1,25</td><td>−25 %</td><td>×0,75</td></tr>'+
   '<tr><td>+30 %</td><td>×1,30</td><td>−30 %</td><td>×0,70</td></tr>'+
   '<tr><td>+50 %</td><td>×1,50</td><td>−50 %</td><td>×0,50</td></tr>'+
   '<tr><td>+100 %</td><td>×2,00</td><td>−75 %</td><td>×0,25</td></tr></table>'+
   '📌 Augmentation → CM <b>&gt; 1</b> • Diminution → CM <b>&lt; 1</b>');
  h+=ex('Exemple — 200 € +15%',
   "Un article coûte 200 €. Il augmente de 15 %.",
   "منتج سعره 200 يورو وزاد بنسبة 15%.",
   "An item costs €200 and increases by 15%.",
   calc('CM = 1,15 → 200 × 1,15 = <b>230 €</b>'));
  h+=ex('Exemple — 200 € −15%',
   "Un article coûte 200 €. Il diminue de 15 %.",
   "منتج سعره 200 يورو وانخفض بنسبة 15%.",
   "An item costs €200 and decreases by 15%.",
   calc('CM = 0,85 → 200 × 0,85 = <b>170 €</b>'));

  /* ===== 5. ÉVOLUTIONS SUCCESSIVES ===== */
  h+=H2('🔄','5. Les évolutions successives — '+(LANG==='ar'?'التغيرات المتتالية':'successive changes'));
  h+=card(calc('VF = VI × CM₁ × CM₂')+
   '<div style="font-size:.83rem;color:var(--text2)">'+(LANG==='ar'?'ولثلاثة تغيرات نضيف CM₃ — كل تغيير يُحسب على السعر الجديد وليس الأصلي':'pour trois changements on ajoute CM₃ — chaque changement se calcule sur le nouveau prix')+'</div>');
  h+=ex('Exemple — 100 € : +10 % puis +20 %',
   "Un produit coûte 100 €. Il augmente de 10 %, puis de 20 %.",
   "منتج سعره 100 يورو، زاد 10% ثم 20%.",
   "A product costs €100. It increases by 10%, then by 20%.",
   calc('① 100 × 1,10 = 110')+calc('② 110 × 1,20 = <b>132 €</b>')+
   '<div style="font-size:.83rem;color:#f0c060">⚠️ '+(LANG==='ar'?'الزيادة الإجمالية 32% وليست 30% — لأن الثانية تُحسب على السعر الجديد!':'au total +32 % et non +30 % — la 2e se calcule sur le nouveau prix !')+'</div>');
  h+=ex('Exemple — 200 € : −10 % puis −20 %',
   "Un produit coûte 200 €. Il diminue de 10 %, puis de 20 %.",
   "منتج سعره 200 يورو، انخفض 10% ثم 20%.",
   "A product costs €200. It decreases by 10%, then by 20%.",
   calc('① 200 × 0,90 = 180')+calc('② 180 × 0,80 = <b>144 €</b>'));
  h+=ex('Exemple — 100 € : +20 % puis −20 %',
   "Un produit coûte 100 €. Il augmente de 20 %, puis diminue de 20 %.",
   "منتج سعره 100 يورو، زاد 20% ثم انخفض 20%.",
   "A product costs €100. It increases by 20%, then decreases by 20%.",
   calc('① 100 × 1,20 = 120')+calc('② 120 × 0,80 = <b>96 €</b>')+
   '<div style="font-size:.83rem;color:#f0c060">⚠️ '+(LANG==='ar'?'مهم جداً للامتحان: زيادة 20% ثم نقصان 20% لا يعيدانك إلى السعر الأصلي!':'très important : +20 % puis −20 % ne ramène PAS au prix initial !')+'</div>');

  /* ===== EXEMPLES DE LA VIE QUOTIDIENNE ===== */
  h+=H2('🛒',(LANG==='ar'?'أمثلة من الحياة اليومية':'Exemples de la vie quotidienne'));
  h+=ex('Le lait — 2 € +50%',
   "Le lait coûte 2 €. Son prix augmente de 50 %.",
   "سعر الحليب 2 يورو وزاد بنسبة 50%.",
   "Milk costs €2. Its price increases by 50%.",
   calc('2 × 0,50 = 1 → 2 + 1 = <b>3 €</b>'));
  h+=ex('La facture — 80 € +15%',
   "Une facture de 80 € augmente de 15 %.",
   "فاتورة بقيمة 80 يورو ارتفعت بنسبة 15%.",
   "An €80 bill increases by 15%.",
   calc('80 × 0,15 = 12 → 80 + 12 = <b>92 €</b>'));
  h+=ex('L’usine — 400 cartons +25%',
   "Une usine produit 400 cartons. La production augmente de 25 %.",
   "مصنع ينتج 400 صندوق. زاد الإنتاج بنسبة 25%.",
   "A factory produces 400 boxes. Production increases by 25%.",
   calc('400 × 1,25 = <b>500 cartons</b>'));
  h+=ex('La veste — 120 € −40%',
   "Une veste coûte 120 €. Elle bénéficie d'une réduction de 40 %.",
   "سترة سعرها 120 يورو وعليها تخفيض 40%.",
   "A jacket costs €120 and has a 40% discount.",
   calc('120 × 0,40 = 48 → 120 − 48 = <b>72 €</b>'));
  h+=ex('Le colis — 50 kg −10%',
   "Un colis pèse 50 kg. Son poids diminue de 10 %.",
   "طرد وزنه 50 كيلوغراماً، انخفض وزنه بنسبة 10%.",
   "A parcel weighs 50 kg. Its weight decreases by 10%.",
   calc('50 × 0,90 = <b>45 kg</b>'));
  h+=ex('Les salariés — 80 −5%',
   "Une entreprise compte 80 salariés. Le nombre diminue de 5 %.",
   "شركة لديها 80 موظفاً، انخفض العدد بنسبة 5%.",
   "A company has 80 employees. The number decreases by 5%.",
   calc('80 × 0,95 = <b>76 salariés</b>'));
  h+=ex('Le salaire — 1 500 € +10%',
   "Un salarié gagne 1 500 € par mois. Son salaire augmente de 10 %.",
   "موظف يتقاضى 1500 يورو شهرياً. زاد راتبه بنسبة 10%.",
   "An employee earns €1,500 per month. Their salary increases by 10%.",
   calc('1500 × 0,10 = 150 → 1500 + 150 = <b>1 650 €</b>'));
  h+=ex('Les employés — 200 −15%',
   "Une entreprise compte 200 employés. Le nombre diminue de 15 %.",
   "شركة لديها 200 عامل. انخفض عدد العمال بنسبة 15%.",
   "A company has 200 employees. The number decreases by 15%.",
   calc('200 × 0,15 = 30 → 200 − 30 = <b>170 employés</b>'));
  h+=ex('Taux — 40 € → 60 €',
   "Un article passe de 40 € à 60 €. Quel est le taux d'augmentation ?",
   "منتج ارتفع سعره من 40 إلى 60 يورو. ما نسبة الزيادة؟",
   "An item goes from €40 to €60. What is the percentage increase?",
   calc('① 60 − 40 = 20')+calc('② 20 ÷ 40 × 100 = <b>+50 %</b>'));
  h+=ex('Taux — 100 € → 70 €',
   "Un produit passe de 100 € à 70 €. Quel est le taux de diminution ?",
   "منتج انخفض سعره من 100 إلى 70 يورو. ما نسبة النقصان؟",
   "An item goes from €100 to €70. What is the percentage decrease?",
   calc('① 100 − 70 = 30')+calc('② 30 ÷ 100 × 100 = <b>−30 %</b>'));

  /* ===== MOTS CLÉS ===== */
  h+=H2('🔑',(LANG==='ar'?'كلمات تخبرك جمع أم طرح':'Mots-clés : addition ou soustraction'));
  h+=card('<table class="mini" dir="ltr" style="font-size:.82rem;margin:0 auto;text-align:left">'+
   '<tr><td>augmentation / hausse / augmenter</td><td>➕ '+(LANG==='ar'?'جمع':'addition')+'</td></tr>'+
   '<tr><td>diminution / baisse / réduction / remise</td><td>➖ '+(LANG==='ar'?'طرح':'soustraction')+'</td></tr></table>'+
   '<div style="font-size:.83rem;color:var(--text2);margin-top:4px">augmenter de 20 % → '+(LANG==='ar'?'نضيف':'on ajoute')+' • diminuer de 20 % → '+(LANG==='ar'?'نطرح':'on retire')+'</div>');

  /* ===== VOCABULAIRE COMPLET ===== */
  h+=H2('📇','Vocabulaire complet — '+(LANG==='ar'?'مفردات الدرس':'vocabulary'));
  const vv=[["Augmentation","الزيادة","Increase"],["Diminution","النقصان","Decrease"],["Calculer","يحسب","To calculate"],["Ajouter","يضيف","To add"],["Soustraire","يطرح","To subtract"],["Multiplier","يضرب","To multiply"],["Diviser","يقسم","To divide"],["La valeur initiale","القيمة الأصلية","Initial value"],["La valeur finale","القيمة النهائية","Final value"],["Le taux d'évolution","نسبة التغير","Rate of change"],["Le coefficient multiplicateur","معامل الضرب","Multiplication factor"],["Les évolutions successives","التغيرات المتتالية","Successive changes"],["Le taux d'augmentation","نسبة الزيادة","Increase rate"],["Le taux de diminution","نسبة النقصان","Decrease rate"],["Le prix initial","السعر الأصلي","Initial price"],["Le prix final","السعر النهائي","Final price"],["Le montant","المبلغ","Amount"],["La différence","الفرق","Difference"],["Une promotion","عرض ترويجي","Promotion"],["Une remise","تخفيض","Discount"],["Une augmentation de salaire","زيادة الراتب","Salary increase"],["Une baisse de production","انخفاض الإنتاج","Production decrease"],["Une hausse de prix","ارتفاع السعر","A price increase"],["Une baisse de prix","انخفاض السعر","A price decrease"],["La valeur de départ","قيمة البداية","Starting value"],["La valeur d'arrivée","قيمة الوصول","Ending value"],["Le prix augmente de 15 %","يرتفع السعر بنسبة 15%","The price increases by 15%"],["Le prix diminue de 15 %","ينخفض السعر بنسبة 15%","The price decreases by 15%"]];
  h+=card(vv.map(r=>'<div style="border-bottom:1px solid var(--line);padding:3px 0">🇫🇷 <b dir="ltr">'+r[0]+'</b>'+spk(r[0],'fr')+' <span style="color:var(--text2);font-size:.83rem">🇸🇾 <span dir="rtl">'+r[1]+'</span>'+spk(r[1],'ar')+' 🇬🇧 <span dir="ltr">'+r[2]+'</span>'+spk(r[2],'en')+'</span></div>').join(''));

  h+=H2('🎯','Conseil — '+(LANG==='ar'?'نصيحة الامتحان':'exam tip'));
  h+=card((LANG==='ar'?'احفظ الفرق جيداً':'retiens bien la différence')+':<br>'+
   '• <b>Augmentation</b> = '+(LANG==='ar'?'نضيف ← معامل <b>أكبر من 1</b>':'on ajoute → coefficient <b>&gt; 1</b>')+'<br>'+
   '• <b>Diminution</b> = '+(LANG==='ar'?'نطرح ← معامل <b>أصغر من 1</b>':'on retire → coefficient <b>&lt; 1</b>')+'<br><br>'+
   (LANG==='ar'?'لا يكفي أن تعرف النتيجة — يجب أن تستطيع شرح طريقة الحساب بالفرنسية أمام المدرّس':'il ne suffit pas de connaître le résultat — tu dois pouvoir expliquer le calcul en français'));
  h+='</div>';
  document.getElementById('root').innerHTML=h;
  fabVis(false);
};


/* ============ EXAMEN BLANC FINAL — 20 questions mélangées ============ */
window.startSujetBlanc=function(){
  const pick=(arr,n)=>arr?[...arr].sort(()=>Math.random()-0.5).slice(0,n):[];
  const qs=[
    ...pick(window.M1Q,3),...pick(window.M2Q,4),...pick(window.M3Q,3),
    ...pick(window.M4Q,3),...pick(window.M5Q,3),...pick(window.M6Q,4)
  ].sort(()=>Math.random()-0.5);
  quiz = {qs, idx:0, score:0, answered:false, fb:'', fbCls:'', results:[]}; window.__pq = quiz;
  nav(renderQuizQ,[],'🎓');
};


/* ============ QUIZ AUGMENTATION/DIMINUTION — 3 niveaux ============ */
const AD5 = [
 {q:{ar:`بنطال سعره 80 € زاد 25% — السعر الجديد؟`,fr:`Un pantalon coûte 80 €. Il augmente de 25 %. Quel est le nouveau prix ?`,en:`Trousers cost €80. Price increases by 25%. New price?`},opts:["90 €", "100 €", "105 €"],correct:1,
  hint:{ar:`زيادة 25% تعني الضرب في 1,25`,fr:`+25 % c'est × 1,25`,en:`+25% means × 1.25`},
  expl:{ar:`الخطوة 1: معامل الزيادة = 1 + 0,25 = 1,25<br>الخطوة 2: 80 × 1,25 = 100<br>الناتج: 100 €<br>تحقق: الزيادة 80 × 25 ÷ 100 = 20، و80 + 20 = 100 ✔`,fr:`Étape 1 : coefficient = 1 + 0,25 = 1,25<br>Étape 2 : 80 × 1,25 = 100<br>Résultat : 100 €<br>Vérification : 80 × 25 ÷ 100 = 20, et 80 + 20 = 100 ✔`,en:`Step 1: multiplier = 1 + 0.25 = 1.25<br>Step 2: 80 × 1.25 = 100<br>Result: 100 €<br>Check: 80 × 25 ÷ 100 = 20, and 80 + 20 = 100 ✔`}},
 {q:{ar:`هاتف سعره 200 € عليه تخفيض 15% — السعر الجديد؟`,fr:`Un téléphone coûte 200 €. Il bénéficie d'une remise de 15 %. Quel est le nouveau prix ?`,en:`A phone costs €200 with a 15% discount. New price?`},opts:["170 €", "185 €", "190 €"],correct:0,
  hint:{ar:`remise تعني تخفيضاً — معامل أصغر من 1`,fr:`remise = réduction — coefficient plus petit que 1`,en:`remise = discount — multiplier below 1`},
  expl:{ar:`الخطوة 1: «remise» كلمة تخفيض ← نطرح — المعامل 1 − 0,15 = 0,85<br>الخطوة 2: 200 × 0,85 = 170<br>الناتج: 170 €<br>تحقق: التخفيض 200 × 15 ÷ 100 = 30، و200 − 30 = 170 ✔`,fr:`Étape 1 : « remise » = diminution → coefficient 1 − 0,15 = 0,85<br>Étape 2 : 200 × 0,85 = 170<br>Résultat : 170 €<br>Vérification : 200 × 15 ÷ 100 = 30, et 200 − 30 = 170 ✔`,en:`Step 1: 'remise' = decrease → multiplier 1 − 0.15 = 0.85<br>Step 2: 200 × 0.85 = 170<br>Result: 170 €<br>Check: 200 × 15 ÷ 100 = 30, and 200 − 30 = 170 ✔`}},
 {q:{ar:`راتب 1800 € زاد 5% — مقدار الزيادة باليورو؟`,fr:`Un salaire de 1 800 € augmente de 5 %. Quelle est l'augmentation en euros ?`,en:`A salary of €1,800 increases by 5%. What is the increase in euros?`},opts:["50 €", "90 €", "100 €"],correct:1,
  hint:{ar:`السؤال عن المقدار باليورو وليس السعر الجديد`,fr:`on demande le montant en euros, pas le prix final`,en:`it asks the amount in euros, not the final price`},
  expl:{ar:`انتبه للسؤال: يطلب <b>مقدار</b> الزيادة وليس الراتب الجديد!<br>الخطوة 1: 1800 × 5 ÷ 100<br>الخطوة 2: 1800 × 5 = 9000 ثم ÷ 100 = 90<br>الناتج: 90 € — اختصار: 5% = ÷20، و1800 ÷ 20 = 90`,fr:`Attention à la question : on demande le <b>montant</b> de l'augmentation, pas le nouveau salaire !<br>Étape 1 : 1800 × 5 ÷ 100<br>Étape 2 : 1800 × 5 = 9000 puis ÷ 100 = 90<br>Résultat : 90 € — raccourci : 5 % = ÷20, et 1800 ÷ 20 = 90`,en:`Watch the question: it asks for the <b>amount</b> of the increase, not the new salary!<br>Step 1: 1800 × 5 ÷ 100<br>Step 2: 1800 × 5 = 9000 then ÷ 100 = 90<br>Result: 90 € — shortcut: 5% = ÷20, and 1800 ÷ 20 = 90`}},
 {q:{ar:`فاتورة 120 € انخفضت 25% — المبلغ الجديد؟`,fr:`Une facture de 120 € diminue de 25 %. Quel est le nouveau montant ?`,en:`A €120 bill decreases by 25%. New amount?`},opts:["90 €", "95 €", "100 €"],correct:0,
  hint:{ar:`نقصان 25% يعني يتبقى 75%`,fr:`−25 % signifie qu'il reste 75 %`,en:`−25% means 75% remains`},
  expl:{ar:`الخطوة 1: المعامل = 1 − 0,25 = 0,75<br>الخطوة 2: 120 × 0,75 = 90<br>الناتج: 90 €<br>تحقق: 25% من 120 = 30 (ربع المبلغ)، و120 − 30 = 90 ✔`,fr:`Étape 1 : coefficient = 1 − 0,25 = 0,75<br>Étape 2 : 120 × 0,75 = 90<br>Résultat : 90 €<br>Vérification : 25 % de 120 = 30 (le quart), et 120 − 30 = 90 ✔`,en:`Step 1: multiplier = 1 − 0.25 = 0.75<br>Step 2: 120 × 0.75 = 90<br>Result: 90 €<br>Check: 25% of 120 = 30 (a quarter), and 120 − 30 = 90 ✔`}},
 {q:{ar:`منتج ارتفع من 40 € إلى 50 € — نسبة الزيادة؟`,fr:`Un produit passe de 40 € à 50 €. Quel est le taux d'augmentation ?`,en:`A product goes from €40 to €50. Rate of increase?`},opts:["10 %", "20 %", "25 %"],correct:2,
  hint:{ar:`النسبة = الفرق ÷ الأصلية × 100`,fr:`taux = différence ÷ valeur initiale × 100`,en:`rate = difference ÷ initial value × 100`},
  expl:{ar:`الخطوة 1: مقدار الزيادة = 50 − 40 = 10<br>الخطوة 2: النسبة = 10 ÷ 40 × 100<br>الخطوة 3: 10 ÷ 40 = 0,25 ← 25%<br>الناتج: 25%<br>فخ الامتحان: 10 هي الزيادة باليورو وليست النسبة!`,fr:`Étape 1 : augmentation = 50 − 40 = 10<br>Étape 2 : taux = 10 ÷ 40 × 100<br>Étape 3 : 10 ÷ 40 = 0,25 → 25 %<br>Résultat : 25 %<br>Piège d'examen : 10 c'est l'augmentation en euros, pas le pourcentage !`,en:`Step 1: increase = 50 − 40 = 10<br>Step 2: rate = 10 ÷ 40 × 100<br>Step 3: 10 ÷ 40 = 0.25 → 25%<br>Result: 25%<br>Exam trap: 10 is the increase in euros, not the percentage!`}},
];

const AD8 = [
 {q:{ar:`حقيبة سعرها 60 € زادت 10% — السعر النهائي؟`,fr:`Un sac coûte 60 €. Son prix augmente de 10 %. Quel est le prix final ?`,en:`A bag costs €60. Price increases by 10%. Final price?`},opts:["64 €", "66 €", "70 €"],correct:1,
  hint:{ar:`10% من 60 = 6 — أضفها`,fr:`10 % de 60 = 6 — ajoute-le`,en:`10% of 60 = 6 — add it`},
  expl:{ar:`الخطوة 1: المعامل 1,10<br>الخطوة 2: 60 × 1,10 = 66<br>الناتج: 66 € — تحقق: 10% من 60 = 6، و60+6=66 ✔`,fr:`Étape 1 : coefficient 1,10<br>Étape 2 : 60 × 1,10 = 66<br>Résultat : 66 € — vérification : 10 % de 60 = 6, et 60+6=66 ✔`,en:`Step 1: multiplier 1.10<br>Step 2: 60 × 1.10 = 66<br>Result: 66 € — check: 10% of 60 = 6, and 60+6=66 ✔`}},
 {q:{ar:`بنطال 90 € بتخفيض 20% — السعر النهائي؟`,fr:`Un pantalon coûte 90 €. Il bénéficie d'une réduction de 20 %. Quel est le prix final ?`,en:`Trousers cost €90 with a 20% discount. Final price?`},opts:["72 €", "75 €", "80 €"],correct:0,
  hint:{ar:`réduction تعني معامل 0,80`,fr:`réduction → coefficient 0,80`,en:`réduction → multiplier 0.80`},
  expl:{ar:`الخطوة 1: المعامل 0,80<br>الخطوة 2: 90 × 0,80 = 72<br>الناتج: 72 € — تحقق: 20% من 90 = 18، و90−18=72 ✔`,fr:`Étape 1 : coefficient 0,80<br>Étape 2 : 90 × 0,80 = 72<br>Résultat : 72 € — vérification : 20 % de 90 = 18, et 90−18=72 ✔`,en:`Step 1: multiplier 0.80<br>Step 2: 90 × 0.80 = 72<br>Result: 72 € — check: 20% of 90 = 18, and 90−18=72 ✔`}},
 {q:{ar:`راتب ارتفع من 1200 € إلى 1320 € — النسبة؟`,fr:`Un salaire passe de 1 200 € à 1 320 €. Quel est le taux d'augmentation ?`,en:`Salary goes from €1,200 to €1,320. Rate of increase?`},opts:["5 %", "10 %", "12 %"],correct:1,
  hint:{ar:`120 ÷ 1200 — لاحظ سهولة القسمة`,fr:`120 ÷ 1200 — division facile`,en:`120 ÷ 1200 — easy division`},
  expl:{ar:`الخطوة 1: الفرق = 1320 − 1200 = 120<br>الخطوة 2: 120 ÷ 1200 = 0,10<br>الخطوة 3: × 100 = 10<br>الناتج: 10%`,fr:`Étape 1 : différence = 1320 − 1200 = 120<br>Étape 2 : 120 ÷ 1200 = 0,10<br>Étape 3 : × 100 = 10<br>Résultat : 10 %`,en:`Step 1: difference = 1320 − 1200 = 120<br>Step 2: 120 ÷ 1200 = 0.10<br>Step 3: × 100 = 10<br>Result: 10%`}},
 {q:{ar:`فاتورة انخفضت من 160 € إلى 120 € — نسبة النقصان؟`,fr:`Une facture passe de 160 € à 120 €. Quel est le taux de diminution ?`,en:`A bill goes from €160 to €120. Rate of decrease?`},opts:["20 %", "25 %", "30 %"],correct:1,
  hint:{ar:`اقسم الفرق على القيمة الأصلية 160`,fr:`divise la différence par la valeur initiale 160`,en:`divide the difference by the initial value 160`},
  expl:{ar:`الخطوة 1: النقصان = 160 − 120 = 40<br>الخطوة 2: 40 ÷ 160 = 0,25<br>الخطوة 3: × 100 = 25<br>الناتج: 25% — فخ: القسمة على 120 تعطي 33% خطأً، نقسم دائماً على الأصلية`,fr:`Étape 1 : diminution = 160 − 120 = 40<br>Étape 2 : 40 ÷ 160 = 0,25<br>Étape 3 : × 100 = 25<br>Résultat : 25 % — piège : diviser par 120 donne 33 %, faux — toujours par la valeur initiale`,en:`Step 1: decrease = 160 − 120 = 40<br>Step 2: 40 ÷ 160 = 0.25<br>Step 3: × 100 = 25<br>Result: 25% — trap: dividing by 120 gives 33%, wrong — always by the initial value`}},
 {q:{ar:`منتج 100 € زاد 10% ثم 10% مرة أخرى — السعر النهائي؟`,fr:`Un produit coûte 100 €. Il augmente de 10 %, puis de 10 %. Quel est le prix final ?`,en:`A product costs €100. It increases by 10%, then 10%. Final price?`},opts:["110 €", "120 €", "121 €"],correct:2,
  hint:{ar:`التغيير الثاني على السعر الجديد`,fr:`le 2e changement s'applique au nouveau prix`,en:`the 2nd change applies to the new price`},
  expl:{ar:`الخطوة 1: الزيادة الأولى: 100 × 1,10 = 110<br>الخطوة 2: الثانية تُحسب على 110 وليس 100: 110 × 1,10 = 121<br>الناتج: 121 €<br>فخ الامتحان الكبير: 120 جواب من جمع 10+10=20% — الزيادة الحقيقية 21%!`,fr:`Étape 1 : première augmentation : 100 × 1,10 = 110<br>Étape 2 : la 2e se calcule sur 110, pas 100 : 110 × 1,10 = 121<br>Résultat : 121 €<br>Grand piège d'examen : 120 c'est la réponse de celui qui additionne 10+10=20 % — la vraie augmentation est 21 % !`,en:`Step 1: first increase: 100 × 1.10 = 110<br>Step 2: the second applies to 110, not 100: 110 × 1.10 = 121<br>Result: 121 €<br>Big exam trap: 120 comes from adding 10+10=20% — the real increase is 21%!`}},
 {q:{ar:`سعر 200 € انخفض 25% — ما معامل الضرب؟`,fr:`Un prix de 200 € diminue de 25 %. Quel est le coefficient multiplicateur ?`,en:`A €200 price decreases by 25%. What is the multiplier?`},opts:["0,25", "0,75", "1,25"],correct:1,
  hint:{ar:`المعامل = 1 − النسبة`,fr:`coefficient = 1 − taux`,en:`multiplier = 1 − rate`},
  expl:{ar:`الخطوة 1: نقصان ← نطرح من 1<br>الخطوة 2: 1 − 0,25 = 0,75<br>الناتج: 0,75<br>فخ: 0,25 هي نسبة التخفيض نفسها وليست المعامل`,fr:`Étape 1 : diminution → on soustrait de 1<br>Étape 2 : 1 − 0,25 = 0,75<br>Résultat : 0,75<br>Piège : 0,25 c'est le taux de la remise, pas le coefficient`,en:`Step 1: decrease → subtract from 1<br>Step 2: 1 − 0.25 = 0.75<br>Result: 0.75<br>Trap: 0.25 is the discount rate itself, not the multiplier`}},
 {q:{ar:`كمية 500 kg زادت 8% — الكمية الجديدة؟`,fr:`Une quantité de 500 kg augmente de 8 %. Quelle est la nouvelle quantité ?`,en:`A quantity of 500 kg increases by 8%. New quantity?`},opts:["508 kg", "540 kg", "550 kg"],correct:1,
  hint:{ar:`8% ليست 8 kg — احسب النسبة من 500`,fr:`8 % n'est pas 8 kg — calcule le pourcentage de 500`,en:`8% is not 8 kg — compute the percentage of 500`},
  expl:{ar:`الخطوة 1: الزيادة = 500 × 8 ÷ 100 = 40<br>الخطوة 2: 500 + 40 = 540<br>الناتج: 540 kg — فخ: 508 جواب من ظن أن 8% تعني 8 كيلو!`,fr:`Étape 1 : augmentation = 500 × 8 ÷ 100 = 40<br>Étape 2 : 500 + 40 = 540<br>Résultat : 540 kg — piège : 508 c'est la réponse de celui qui croit que 8 % = 8 kilos !`,en:`Step 1: increase = 500 × 8 ÷ 100 = 40<br>Step 2: 500 + 40 = 540<br>Result: 540 kg — trap: 508 comes from thinking 8% means 8 kilos!`}},
 {q:{ar:`سعر 150 € انخفض 10% ثم ارتفع 10% — السعر النهائي؟`,fr:`Un prix de 150 € diminue de 10 %, puis augmente de 10 %. Quel est le prix final ?`,en:`A €150 price decreases 10%, then increases 10%. Final price?`},opts:["150 €", "148,50 €", "135 €"],correct:1,
  hint:{ar:`حسب كل تغيير على الناتج السابق`,fr:`chaque changement s'applique au résultat précédent`,en:`each change applies to the previous result`},
  expl:{ar:`الخطوة 1: النقصان: 150 × 0,90 = 135<br>الخطوة 2: الزيادة على 135: 135 × 1,10 = 148,50<br>الناتج: 148,50 €<br>المفاجأة الامتحانية: لا نعود إلى 150 €! لأن الزيادة حُسبت على مبلغ أصغر`,fr:`Étape 1 : diminution : 150 × 0,90 = 135<br>Étape 2 : augmentation sur 135 : 135 × 1,10 = 148,50<br>Résultat : 148,50 €<br>Surprise d'examen : on ne revient PAS à 150 € ! car l'augmentation s'applique sur un montant plus petit`,en:`Step 1: decrease: 150 × 0.90 = 135<br>Step 2: increase on 135: 135 × 1.10 = 148.50<br>Result: 148.50 €<br>Exam surprise: we do NOT return to 150 €! because the increase applies to a smaller amount`}},
];

const AD10 = [
 {q:{ar:`منتج 150 € زاد 20% — احسب مقدار الزيادة`,fr:`Un article coûte 150 €. Il augmente de 20 %. Calculez le montant de l'augmentation.`,en:`An item costs €150. It increases by 20%. Calculate the amount of the increase.`},opts:["20 €", "30 €", "35 €"],correct:1,
  hint:{ar:`montant تعني المقدار فقط`,fr:`montant = le montant seulement`,en:`montant = the amount only`},
  expl:{ar:`انتبه: السؤال عن <b>مقدار الزيادة</b> فقط وليس السعر الجديد!<br>الخطوة 1: 150 × 20 ÷ 100<br>الخطوة 2: 150 × 20 = 3000 ÷ 100 = 30<br>الناتج: 30 € — ولو سُئل عن السعر الجديد لكان 180 €`,fr:`Attention : on demande le <b>montant de l'augmentation</b>, pas le nouveau prix !<br>Étape 1 : 150 × 20 ÷ 100<br>Étape 2 : 150 × 20 = 3000 ÷ 100 = 30<br>Résultat : 30 € — le nouveau prix serait 180 €`,en:`Careful: it asks for the <b>amount of the increase</b>, not the new price!<br>Step 1: 150 × 20 ÷ 100<br>Step 2: 150 × 20 = 3000 ÷ 100 = 30<br>Result: 30 € — the new price would be 180 €`}},
 {q:{ar:`هاتف 400 € انخفض 15% — السعر النهائي؟`,fr:`Un téléphone coûte 400 €. Il diminue de 15 %. Calculez son prix final.`,en:`A phone costs €400. It decreases by 15%. Final price?`},opts:["340 €", "360 €", "385 €"],correct:0,
  hint:{ar:`15% من 400 = 60`,fr:`15 % de 400 = 60`,en:`15% of 400 = 60`},
  expl:{ar:`الخطوة 1: المعامل 1 − 0,15 = 0,85<br>الخطوة 2: 400 × 0,85 = 340<br>الناتج: 340 € — تحقق: 15% من 400 = 60، و400−60=340 ✔`,fr:`Étape 1 : coefficient 1 − 0,15 = 0,85<br>Étape 2 : 400 × 0,85 = 340<br>Résultat : 340 € — vérification : 15 % de 400 = 60, et 400−60=340 ✔`,en:`Step 1: multiplier 1 − 0.15 = 0.85<br>Step 2: 400 × 0.85 = 340<br>Result: 340 € — check: 15% of 400 = 60, and 400−60=340 ✔`}},
 {q:{ar:`راتب من 1400 € إلى 1540 € — نسبة التغير؟`,fr:`Un salaire passe de 1 400 € à 1 540 €. Quel est le taux d'évolution ?`,en:`Salary from €1,400 to €1,540. Rate of change?`},opts:["5 %", "10 %", "15 %"],correct:1,
  hint:{ar:`140 ÷ 1400 = 0,1`,fr:`140 ÷ 1400 = 0,1`,en:`140 ÷ 1400 = 0.1`},
  expl:{ar:`الخطوة 1: الفرق = 1540 − 1400 = 140<br>الخطوة 2: 140 ÷ 1400 = 0,1<br>الخطوة 3: 0,1 × 100 = 10<br>الناتج: +10% (موجبة = زيادة)`,fr:`Étape 1 : différence = 1540 − 1400 = 140<br>Étape 2 : 140 ÷ 1400 = 0,1<br>Étape 3 : 0,1 × 100 = 10<br>Résultat : +10 % (positif = augmentation)`,en:`Step 1: difference = 1540 − 1400 = 140<br>Step 2: 140 ÷ 1400 = 0.1<br>Step 3: 0.1 × 100 = 10<br>Result: +10% (positive = increase)`}},
 {q:{ar:`فاتورة 250 € زادت 8% — ما المعامل الواجب استخدامه؟`,fr:`Une facture de 250 € augmente de 8 %. Quel coefficient multiplicateur faut-il utiliser ?`,en:`A €250 bill increases by 8%. Which multiplier should be used?`},opts:["0,92", "1,08", "1,80"],correct:1,
  hint:{ar:`8% تكتب 0,08`,fr:`8 % s'écrit 0,08`,en:`8% is written 0.08`},
  expl:{ar:`الخطوة 1: زيادة ← نجمع على 1<br>الخطوة 2: 1 + 0,08 = 1,08<br>الناتج: 1,08<br>فخ: 1,80 خطأ شائع — النسبة 8% تكتب 0,08 وليس 0,8!`,fr:`Étape 1 : augmentation → on ajoute à 1<br>Étape 2 : 1 + 0,08 = 1,08<br>Résultat : 1,08<br>Piège : 1,80 est l'erreur classique — 8 % s'écrit 0,08 et non 0,8 !`,en:`Step 1: increase → add to 1<br>Step 2: 1 + 0.08 = 1.08<br>Result: 1.08<br>Trap: 1.80 is the classic error — 8% is written 0.08, not 0.8!`}},
 {q:{ar:`منتج 80 € انخفض 25% — ما المعامل؟`,fr:`Un produit coûte 80 €. Il diminue de 25 %. Quel est le coefficient multiplicateur ?`,en:`A product costs €80. It decreases by 25%. What is the multiplier?`},opts:["1,25", "0,25", "0,75"],correct:2,
  hint:{ar:`انظر كلمة diminue — نقصان`,fr:`regarde le mot diminue — soustraction`,en:`look at the word diminue — subtraction`},
  expl:{ar:`الخطوة 1: نقصان ← نطرح<br>الخطوة 2: 1 − 0,25 = 0,75<br>الناتج: 0,75<br>فخان: 1,25 معامل زيادة وليس نقصان، و0,25 هو مقدار النسبة وليس المعامل`,fr:`Étape 1 : diminution → on soustrait<br>Étape 2 : 1 − 0,25 = 0,75<br>Résultat : 0,75<br>Deux pièges : 1,25 c'est pour une augmentation, et 0,25 c'est le taux pas le coefficient`,en:`Step 1: decrease → subtract<br>Step 2: 1 − 0.25 = 0.75<br>Result: 0.75<br>Two traps: 1.25 is for an increase, and 0.25 is the rate not the multiplier`}},
 {q:{ar:`منتج 100 € زاد 10% ثم 10% — السعر النهائي؟`,fr:`Un article coûte 100 €. Il augmente de 10 %, puis de 10 %. Quel est le prix final ?`,en:`An item costs €100. It increases by 10%, then 10%. Final price?`},opts:["120 €", "121 €", "110 €"],correct:1,
  hint:{ar:`لا تجمع النسب في التغيرات المتتالية`,fr:`n'additionne jamais les taux successifs`,en:`never add successive rates`},
  expl:{ar:`الخطوة 1: 100 × 1,10 = 110<br>الخطوة 2: 110 × 1,10 = 121<br>الناتج: 121 € — الزيادات المتتالية لا تُجمع النسب! 10%+10% ≠ 20% بل 21%`,fr:`Étape 1 : 100 × 1,10 = 110<br>Étape 2 : 110 × 1,10 = 121<br>Résultat : 121 € — les taux successifs ne s'additionnent pas ! 10%+10% ≠ 20 % mais 21 %`,en:`Step 1: 100 × 1.10 = 110<br>Step 2: 110 × 1.10 = 121<br>Result: 121 € — successive rates don't add up! 10%+10% ≠ 20% but 21%`}},
 {q:{ar:`منتج 300 € انخفض 20% ثم 10% — السعر النهائي؟`,fr:`Un produit coûte 300 €. Il diminue de 20 %, puis de 10 %. Quel est le prix final ?`,en:`A product costs €300. It decreases by 20%, then 10%. Final price?`},opts:["210 €", "216 €", "240 €"],correct:1,
  hint:{ar:`240 خطوة وسطية وليست الجواب`,fr:`240 est une étape, pas la réponse`,en:`240 is a step, not the answer`},
  expl:{ar:`الخطوة 1: الأول: 300 × 0,80 = 240<br>الخطوة 2: الثاني على 240: 240 × 0,90 = 216<br>الناتج: 216 €<br>فخ: 210 جواب من حسب 30% مرة واحدة (300×0,70) — التخفيض الحقيقي 28% فقط`,fr:`Étape 1 : première : 300 × 0,80 = 240<br>Étape 2 : la 2e sur 240 : 240 × 0,90 = 216<br>Résultat : 216 €<br>Piège : 210 c'est la réponse d'un calcul à −30 % direct (300×0,70) — la vraie diminution totale est 28 %`,en:`Step 1: first: 300 × 0.80 = 240<br>Step 2: second on 240: 240 × 0.90 = 216<br>Result: 216 €<br>Trap: 210 comes from a direct −30% calculation (300×0.70) — the real total decrease is 28%`}},
 {q:{ar:`منتج من 120 € إلى 90 € — نسبة النقصان؟`,fr:`Un produit passe de 120 € à 90 €. Quel est le taux de diminution ?`,en:`A product goes from €120 to €90. Rate of decrease?`},opts:["20 %", "25 %", "30 %"],correct:1,
  hint:{ar:`30 ÷ 120 وليس 30 ÷ 90`,fr:`30 ÷ 120 et non 30 ÷ 90`,en:`30 ÷ 120 not 30 ÷ 90`},
  expl:{ar:`الخطوة 1: النقصان = 120 − 90 = 30<br>الخطوة 2: 30 ÷ 120 = 0,25<br>الخطوة 3: = 25%<br>الناتج: 25% — فخ: 30 هو المقدار باليورو! والقسمة على 90 تعطي 33%`,fr:`Étape 1 : diminution = 120 − 90 = 30<br>Étape 2 : 30 ÷ 120 = 0,25<br>Étape 3 : = 25 %<br>Résultat : 25 % — piège : 30 c'est le montant en euros ! et diviser par 90 donne 33 %`,en:`Step 1: decrease = 120 − 90 = 30<br>Step 2: 30 ÷ 120 = 0.25<br>Step 3: = 25%<br>Result: 25% — trap: 30 is the amount in euros! dividing by 90 gives 33%`}},
 {q:{ar:`سعر 200 € زاد 50% — السعر النهائي؟`,fr:`Un prix de 200 € augmente de 50 %. Quel est le prix final ?`,en:`A €200 price increases by 50%. Final price?`},opts:["250 €", "300 €", "350 €"],correct:1,
  hint:{ar:`50% تعني النصف`,fr:`50 % c'est la moitié`,en:`50% means half`},
  expl:{ar:`الخطوة 1: المعامل 1,50 — أو ببساطة: 50% = النصف<br>الخطوة 2: نصف 200 = 100، و200 + 100 = 300<br>الناتج: 300 €`,fr:`Étape 1 : coefficient 1,50 — ou simplement : 50 % = la moitié<br>Étape 2 : moitié de 200 = 100, et 200 + 100 = 300<br>Résultat : 300 €`,en:`Step 1: multiplier 1.50 — or simply: 50% = half<br>Step 2: half of 200 = 100, and 200 + 100 = 300<br>Result: 300 €`}},
 {q:{ar:`منتج 100 € زاد 20% ثم انخفض 25% — السعر النهائي؟`,fr:`Un produit coûte 100 €. Il augmente de 20 %, puis diminue de 25 %. Quel est le prix final ?`,en:`A product costs €100. It increases 20%, then decreases 25%. Final price?`},opts:["90 €", "100 €", "105 €"],correct:0,
  hint:{ar:`بعد الزيادة السعر 120 — النقصان عليه`,fr:`après l'augmentation le prix est 120 — la diminution s'applique dessus`,en:`after the increase the price is 120 — the decrease applies to it`},
  expl:{ar:`الخطوة 1: الزيادة: 100 × 1,20 = 120<br>الخطوة 2: النقصان على 120: 120 × 0,75 = 90<br>الناتج: 90 €<br>فخ الامتحان: 100 € جواب من ظن أن +20% و−25% يتلاشيان أو يعيدان للأصل — لا شيء من ذلك!`,fr:`Étape 1 : augmentation : 100 × 1,20 = 120<br>Étape 2 : diminution sur 120 : 120 × 0,75 = 90<br>Résultat : 90 €<br>Piège d'examen : 100 € c'est la réponse de celui qui croit que +20 % et −25 % s'annulent ou ramènent à l'origine — ni l'un ni l'autre !`,en:`Step 1: increase: 100 × 1.20 = 120<br>Step 2: decrease on 120: 120 × 0.75 = 90<br>Result: 90 €<br>Exam trap: 100 € is the answer of thinking +20% and −25% cancel out — they don't!`}},
];


/* ============ BANQUE D’EXERCICES — 22 exercices, correction cachée ============ */
const EXBANK=[{n:1,ch:"Calculer une augmentation — حساب الزيادة",fr:"Un article coûte 80 €. Son prix augmente de 15 %. Calculez le montant de l\'augmentation puis le nouveau prix.",ar:"منتج سعره 80 يورو زاد 15%. احسب مقدار الزيادة ثم السعر الجديد.",en:"An item costs €80. Its price increases by 15%. Calculate the amount of the increase, then the new price.",sol:"① 80 × 15 ÷ 100 = <b>12 €</b> ← montant<br>② 80 + 12 = <b>92 €</b> ← prix final"},
{n:2,ch:"Calculer une augmentation — حساب الزيادة",fr:"Un salaire mensuel est de 1 500 €. Il augmente de 8 %. Calculez le montant de l\'augmentation puis le nouveau salaire.",ar:"راتب شهري 1500 يورو زاد 8%. احسب مقدار الزيادة ثم الراتب الجديد.",en:"A monthly salary is €1,500. It increases by 8%. Calculate the increase, then the new salary.",sol:"① 1500 × 8 ÷ 100 = <b>120 €</b><br>② 1500 + 120 = <b>1 620 €</b>"},
{n:3,ch:"Calculer une augmentation — حساب الزيادة",fr:"Une entreprise produit 2 000 cartons par mois. Sa production augmente de 12 %. Calculez la nouvelle production.",ar:"شركة تنتج 2000 صندوق شهرياً زاد إنتاجها 12%. احسب الإنتاج الجديد.",en:"A company produces 2,000 boxes per month. Production increases by 12%. Calculate the new production.",sol:"① 2000 × 12 ÷ 100 = 240<br>② 2000 + 240 = <b>2 240 cartons</b>"},
{n:4,ch:"Calculer une diminution — حساب النقصان",fr:"Un téléphone coûte 400 €. Le magasin propose une réduction de 25 %. Calculez le montant de la réduction puis le prix final.",ar:"هاتف سعره 400 يورو وعليه تخفيض 25%. احسب مقدار التخفيض ثم السعر النهائي.",en:"A phone costs €400. The shop offers a 25% discount. Calculate the discount, then the final price.",sol:"① 400 × 25 ÷ 100 = <b>100 €</b> ← réduction<br>② 400 − 100 = <b>300 €</b>"},
{n:5,ch:"Calculer une diminution — حساب النقصان",fr:"Une facture d\'électricité est de 180 €. Elle diminue de 10 %. Calculez le nouveau montant.",ar:"فاتورة كهرباء 180 يورو انخفضت 10%. احسب المبلغ الجديد.",en:"An electricity bill is €180. It decreases by 10%. Calculate the new amount.",sol:"① 180 × 10 ÷ 100 = 18<br>② 180 − 18 = <b>162 €</b>"},
{n:6,ch:"Calculer une diminution — حساب النقصان",fr:"Un stock contient 800 kg de matière première. La quantité diminue de 15 %. Calculez la quantité restante.",ar:"مخزون فيه 800 kg مواد أولية انخفض 15%. احسب الكمية المتبقية.",en:"A stock contains 800 kg of raw material. The quantity decreases by 15%. Calculate the remaining quantity.",sol:"① 800 × 15 ÷ 100 = 120<br>② 800 − 120 = <b>680 kg</b>"},
{n:7,ch:"Trouver un taux d'évolution — إيجاد نسبة التغير",fr:"Un produit passe de 50 € à 65 €. Calculez le taux d\'évolution.",ar:"منتج ارتفع من 50 إلى 65 يورو. احسب نسبة التغير.",en:"A product goes from €50 to €65. Calculate the rate of change.",sol:"① 65 − 50 = 15<br>② 15 ÷ 50 × 100 = <b>+30 %</b> ← augmentation"},
{n:8,ch:"Trouver un taux d'évolution — إيجاد نسبة التغير",fr:"Un article passe de 120 € à 90 €. Calculez le taux de diminution.",ar:"منتج انخفض من 120 إلى 90 يورو. احسب نسبة النقصان.",en:"An item goes from €120 to €90. Calculate the rate of decrease.",sol:"① 90 − 120 = −30<br>② −30 ÷ 120 × 100 = <b>−25 %</b> ← diminution de 25 %"},
{n:9,ch:"Trouver un taux d'évolution — إيجاد نسبة التغير",fr:"Le salaire d\'un employé passe de 1 800 € à 1 980 €. Calculez le taux d\'augmentation.",ar:"راتب موظف ارتفع من 1800 إلى 1980 يورو. احسب نسبة الزيادة.",en:"An employee\'s salary goes from €1,800 to €1,980. Calculate the rate of increase.",sol:"① 1980 − 1800 = 180<br>② 180 ÷ 1800 × 100 = <b>+10 %</b>"},
{n:10,ch:"Trouver un taux d'évolution — إيجاد نسبة التغير",fr:"Une entreprise passe de 500 salariés à 425 salariés. Calculez le taux de diminution.",ar:"شركة انخفض عدد موظفيها من 500 إلى 425. احسب نسبة النقصان.",en:"A company goes from 500 to 425 employees. Calculate the rate of decrease.",sol:"① 425 − 500 = −75<br>② −75 ÷ 500 × 100 = <b>−15 %</b> ← diminution de 15 %"},
{n:11,ch:"Coefficient multiplicateur — معامل الضرب",fr:"Complétez : augmentation de 5 %, 12 %, 30 % et diminution de 10 %, 25 %, 40 %.",ar:"أكمل معاملات: زيادة 5% و12% و30% ونقصان 10% و25% و40%.",en:"Complete the multipliers: +5%, +12%, +30% and −10%, −25%, −40%.",sol:"+5 % → <b>1,05</b> • +12 % → <b>1,12</b> • +30 % → <b>1,30</b><br>−10 % → <b>0,90</b> • −25 % → <b>0,75</b> • −40 % → <b>0,60</b>"},
{n:12,ch:"Coefficient multiplicateur — معامل الضرب",fr:"Un article coûte 250 €. Son prix augmente de 18 %. Déterminez le coefficient puis calculez le prix final.",ar:"منتج سعره 250 يورو زاد 18%. حدد المعامل ثم احسب السعر النهائي.",en:"An item costs €250. Its price increases by 18%. Find the multiplier then calculate the final price.",sol:"① CM = 1 + 0,18 = <b>1,18</b><br>② 250 × 1,18 = <b>295 €</b>"},
{n:13,ch:"Coefficient multiplicateur — معامل الضرب",fr:"Un ordinateur coûte 900 €. Son prix diminue de 15 %. Déterminez le coefficient puis calculez le nouveau prix.",ar:"حاسوب سعره 900 يورو انخفض 15%. حدد المعامل ثم احسب السعر الجديد.",en:"A computer costs €900. Its price decreases by 15%. Find the multiplier then calculate the new price.",sol:"① CM = 1 − 0,15 = <b>0,85</b><br>② 900 × 0,85 = <b>765 €</b>"},
{n:14,ch:"Évolutions successives — التغيرات المتتالية",fr:"Un produit coûte 100 €. Son prix augmente de 10 %, puis de 15 %. Calculez le prix final.",ar:"منتج سعره 100 يورو زاد 10% ثم 15%. احسب السعر النهائي.",en:"A product costs €100. Its price increases by 10%, then 15%. Calculate the final price.",sol:"① 100 × 1,10 = 110<br>② 110 × 1,15 = <b>126,50 €</b>"},
{n:15,ch:"Évolutions successives — التغيرات المتتالية",fr:"Un article coûte 500 €. Son prix diminue de 20 %, puis de 10 %. Calculez le prix final.",ar:"منتج سعره 500 يورو انخفض 20% ثم 10%. احسب السعر النهائي.",en:"An item costs €500. Its price decreases by 20%, then 10%. Calculate the final price.",sol:"① 500 × 0,80 = 400<br>② 400 × 0,90 = <b>360 €</b>"},
{n:16,ch:"Évolutions successives — التغيرات المتتالية",fr:"Un produit coûte 200 €. Son prix augmente de 25 %, puis diminue de 20 %. Calculez le prix final.",ar:"منتج سعره 200 يورو زاد 25% ثم انخفض 20%. احسب السعر النهائي.",en:"A product costs €200. It increases by 25%, then decreases by 20%. Calculate the final price.",sol:"① 200 × 1,25 = 250<br>② 250 × 0,80 = <b>200 €</b> — on revient au départ ! (1,25 × 0,80 = 1 exactement)"},
{n:17,ch:"Évolutions successives — التغيرات المتتالية",fr:"Un prix augmente de 10 %, puis augmente encore de 10 %. Calculez le taux d\'évolution global.",ar:"سعر زاد 10% ثم زاد 10% أخرى. احسب نسبة الزيادة الإجمالية.",en:"A price increases by 10%, then by 10% again. Calculate the overall rate of change.",sol:"① 1,10 × 1,10 = 1,21<br>② 1,21 − 1 = 0,21 = <b>+21 %</b> — pas 20 % !"},
{n:18,ch:"Problèmes pratiques — مسائل تطبيقية",fr:"Un magasin achète un produit à 40 €. Le prix de vente augmente de 35 % par rapport au prix d\'achat. Calculez le prix de vente.",ar:"متجر يشتري منتجاً بـ 40 يورو. سعر البيع أعلى بنسبة 35% من سعر الشراء. احسب سعر البيع.",en:"A shop buys a product at €40. The selling price is 35% higher than the purchase price. Calculate the selling price.",sol:"40 × 1,35 = <b>54 €</b>"},
{n:19,ch:"Problèmes pratiques — مسائل تطبيقية",fr:"Une entreprise possède 120 employés. Le nombre d\'employés augmente de 5 %. Calculez le nouvel effectif.",ar:"شركة لديها 120 موظفاً زاد العدد 5%. احسب العدد الجديد.",en:"A company has 120 employees. The number increases by 5%. Calculate the new workforce.",sol:"120 × 1,05 = <b>126 employés</b>"},
{n:20,ch:"Problèmes pratiques — مسائل تطبيقية",fr:"Une machine produit 1 500 pièces par jour. Après une amélioration, la production augmente de 16 %. Calculez la nouvelle production.",ar:"آلة تنتج 1500 قطعة يومياً، وبعد تحسين زاد الإنتاج 16%. احسب الإنتاج الجديد.",en:"A machine produces 1,500 parts per day. After an improvement, production increases by 16%. Calculate the new production.",sol:"1500 × 1,16 = <b>1 740 pièces</b>"},
{n:21,ch:"Problèmes pratiques — مسائل تطبيقية",fr:"Une facture annuelle passe de 960 € à 1 080 €. Calculez l\'augmentation en euros puis le taux d\'augmentation.",ar:"فاتورة سنوية ارتفعت من 960 إلى 1080 يورو. احسب الزيادة باليورو ثم النسبة.",en:"An annual bill goes from €960 to €1,080. Calculate the increase in euros then the rate.",sol:"① 1080 − 960 = <b>120 €</b><br>② 120 ÷ 960 × 100 = <b>+12,5 %</b>"},
{n:22,ch:"Problèmes pratiques — مسائل تطبيقية",fr:"Un manteau coûte 160 €. Il bénéficie d\'une première réduction de 20 %, puis d\'une deuxième réduction de 10 % sur le nouveau prix. Calculez le prix final.",ar:"معطف سعره 160 يورو عليه تخفيض أول 20% ثم تخفيض ثانٍ 10% على السعر الجديد. احسب السعر النهائي.",en:"A coat costs €160. It gets a first 20% discount, then a second 10% discount on the new price. Calculate the final price.",sol:"① 160 × 0,80 = 128<br>② 128 × 0,90 = <b>115,20 €</b>"},
];

window.viewExBank=function(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  let h='<div style="padding:6px;font-size:.9rem">';
  h+='<div class="card" style="font-size:.85rem;color:var(--text2);margin-bottom:8px">📋 '+(LANG==='ar'?'22 تمريناً مكتوباً بنمط الامتحان — حل بنفسك أولاً ثم اضغط «أظهر التصحيح»':'22 exercices style examen — résous d’abord, puis touche « Correction »')+'</div>';
  let curCh='';
  EXBANK.forEach(x=>{
    if(x.ch!==curCh){
      curCh=x.ch;
      h+='<div style="font-weight:800;color:var(--gold);margin:14px 0 4px;font-size:1rem;border-top:1px solid var(--line);padding-top:10px">'+x.ch+'</div>';
    }
    h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:6px 0;line-height:1.9">'+
     '<div style="font-weight:700;color:var(--gold);font-size:.85rem">Exercice '+x.n+'</div>'+
     '<div>🇫🇷 <span dir="ltr">'+x.fr+'</span>'+spk(x.fr,'fr')+'</div>'+
     '<div style="color:var(--text2);font-size:.84rem">🇸🇾 <span dir="rtl">'+x.ar+'</span>'+spk(x.ar,'ar')+'</div>'+
     '<div style="color:var(--text2);font-size:.84rem">🇬🇧 <span dir="ltr">'+x.en+'</span>'+spk(x.en,'en')+'</div>'+
     '<details style="margin-top:6px"><summary style="cursor:pointer;background:#1c2440;border-radius:8px;padding:7px 10px;font-weight:700;color:#8fd0ff;text-align:center">'+(LANG==='ar'?'✅ أظهر التصحيح':'✅ Voir la correction')+'</summary>'+
     '<div dir="ltr" style="background:#16351a;border:1px solid #4caf50;border-radius:8px;padding:9px;margin-top:5px;line-height:2">'+x.sol+'</div></details></div>';
  });
  // formulas to memorize
  h+='<div style="font-weight:800;color:var(--gold);margin:14px 0 4px;font-size:1rem;border-top:1px solid var(--line);padding-top:10px">'+(LANG==='ar'?'🧠 أهم القوانين للحفظ':'🧠 À mémoriser')+'</div>';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:6px 0;line-height:2.2" dir="ltr">'+
   '<b>1.</b> Augmentation : VF = VI × (1 + t/100)<br>'+
   '<b>2.</b> Diminution : VF = VI × (1 − t/100)<br>'+
   '<b>3.</b> Taux : t = (VF − VI) ÷ VI × 100<br>'+
   '<b>4.</b> Successives : VF = VI × CM₁ × CM₂<br>'+
   '<span style="font-size:.8rem;color:var(--text2)">VI = valeur initiale • VF = valeur finale • t = taux • CM = coefficient multiplicateur</span></div>';
  h+='</div>';
  document.getElementById('root').innerHTML=h;
  fabVis(false);
};

/* QCM 5 questions — coefficients et calculs */
const ADQCM5 = [
 {q:{ar:"زيادة 20% تقابل أي معامل؟",fr:"Une augmentation de 20 % correspond à quel coefficient ?",en:"A 20% increase corresponds to which multiplier?"},opts:["0,80","1,20","1,02"],correct:1,
  hint:{ar:`زيادة ← أكبر من 1`,fr:`augmentation → plus grand que 1`,en:`increase → greater than 1`},
  expl:{ar:`الخطوة 1: زيادة ← نجمع على 1<br>الخطوة 2: 1 + 0,20 = 1,20<br>الناتج: 1,20 — فخ: 1,02 خطأ كتابة 20% كـ 0,02`,fr:`Étape 1 : augmentation → on ajoute à 1<br>Étape 2 : 1 + 0,20 = 1,20<br>Résultat : 1,20 — piège : 1,02 vient d'écrire 20 % comme 0,02`,en:`Step 1: increase → add to 1<br>Step 2: 1 + 0.20 = 1.20<br>Result: 1.20 — trap: 1.02 comes from writing 20% as 0.02`}},
 {q:{ar:"نقصان 30% يقابل أي معامل؟",fr:"Une diminution de 30 % correspond à quel coefficient ?",en:"A 30% decrease corresponds to which multiplier?"},opts:["0,70","1,30","0,30"],correct:0,
  hint:{ar:`نقصان ← نطرح من 1`,fr:`diminution → on soustrait de 1`,en:`decrease → subtract from 1`},
  expl:{ar:`الخطوة 1: 1 − 0,30 = 0,70<br>الناتج: 0,70 — فخ: 0,30 هي النسبة نفسها وليست المعامل`,fr:`Étape 1 : 1 − 0,30 = 0,70<br>Résultat : 0,70 — piège : 0,30 c'est le taux, pas le coefficient`,en:`Step 1: 1 − 0.30 = 0.70<br>Result: 0.70 — trap: 0.30 is the rate itself, not the multiplier`}},
 {q:{ar:"100 € زادت 15% — السعر النهائي؟",fr:"100 € augmentent de 15 %. Quel est le prix final ?",en:"€100 increases by 15%. Final price?"},opts:["115 €","125 €","110 €"],correct:0,
  hint:{ar:`15% من 100 = 15`,fr:`15 % de 100 = 15`,en:`15% of 100 = 15`},
  expl:{ar:`الخطوة 1: 100 × 1,15 = 115<br>الناتج: 115 €`,fr:`Étape 1 : 100 × 1,15 = 115<br>Résultat : 115 €`,en:`Step 1: 100 × 1.15 = 115<br>Result: 115 €`}},
 {q:{ar:"200 € انخفضت 25% — السعر النهائي؟",fr:"200 € diminuent de 25 %. Quel est le prix final ?",en:"€200 decreases by 25%. Final price?"},opts:["175 €","150 €","125 €"],correct:1,
  hint:{ar:`25% من 200 = الربع = 50`,fr:`25 % de 200 = le quart = 50`,en:`25% of 200 = a quarter = 50`},
  expl:{ar:`الخطوة 1: 25% من 200 = 50<br>الخطوة 2: 200 − 50 = 150<br>الناتج: 150 €`,fr:`Étape 1 : 25 % de 200 = 50<br>Étape 2 : 200 − 50 = 150<br>Résultat : 150 €`,en:`Step 1: 25% of 200 = 50<br>Step 2: 200 − 50 = 150<br>Result: 150 €`}},
 {q:{ar:"سعر من 80 € إلى 100 € — نسبة الزيادة؟",fr:"Un prix passe de 80 € à 100 €. Quel est le taux d'augmentation ?",en:"A price goes from €80 to €100. Rate of increase?"},opts:["20 %","25 %","30 %"],correct:1,
  hint:{ar:`الفرق 20 — اقسمه على 80`,fr:`différence 20 — divise par 80`,en:`difference 20 — divide by 80`},
  expl:{ar:`الخطوة 1: الفرق = 100 − 80 = 20<br>الخطوة 2: 20 ÷ 80 = 0,25<br>الخطوة 3: = 25%<br>الناتج: 25% — فخ: 20 هي الزيادة باليورو وليست النسبة`,fr:`Étape 1 : différence = 100 − 80 = 20<br>Étape 2 : 20 ÷ 80 = 0,25<br>Étape 3 : = 25 %<br>Résultat : 25 % — piège : 20 c'est l'augmentation en euros, pas le taux`,en:`Step 1: difference = 100 − 80 = 20<br>Step 2: 20 ÷ 80 = 0.25<br>Step 3: = 25%<br>Result: 25% — trap: 20 is the increase in euros, not the rate`}},
];


/* ============ GÉOMÉTRIE — périmètres, aires, volumes (comprehensive trilingual) ============ */
window.viewGeo=function(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:4px 0">🇫🇷 <span dir="ltr">'+fr+'</span>'+spk(fr,'fr')+'<br><span style="color:var(--text2);font-size:.85rem">🇸🇾 <span dir="rtl">'+ar+'</span>'+spk(ar,'ar')+' &nbsp;🇬🇧 <span dir="ltr">'+en+'</span>'+spk(en,'en')+'</span></div>';
  const H2=(t)=>'<div style="font-weight:800;color:var(--gold);margin:16px 0 4px;font-size:1.05rem;border-top:1px solid var(--line);padding-top:12px">'+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">'+c+'</div>';
  const calc=c=>'<div dir="ltr" style="text-align:center;background:#1c2440;border-radius:8px;padding:7px;margin:6px 0;font-weight:700">'+c+'</div>';
  const warn=c=>'<div style="background:#3a1c1c;border-radius:10px;padding:9px;margin:7px 0;font-size:.85rem;line-height:1.9">⚠️ '+c+'</div>';
  const row=(a,b,c)=>'<tr><td style="padding:5px;border:1px solid var(--line)">'+a+'</td><td style="padding:5px;border:1px solid var(--line)" dir="ltr">'+b+'</td><td style="padding:5px;border:1px solid var(--line)" dir="rtl">'+c+'</td></tr>';
  const tbl=(h1,h2,h3,rows)=>'<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:.82rem;margin:6px 0"><tr style="background:var(--card2)"><th style="padding:6px;border:1px solid var(--line)">'+h1+'</th><th style="padding:6px;border:1px solid var(--line)">'+h2+'</th><th style="padding:6px;border:1px solid var(--line)">'+h3+'</th></tr>'+rows+'</table></div>';
  const ar=LANG==='ar', fr=LANG==='fr';
  let h='';

  /* ---- Intro ---- */
  h+=card((ar?'📐 هذا الدرس الكامل في الهندسة يشمل ثلاثة محاور أساسية في الامتحان: <b>المحيط</b> (Périmètre) — طول الحدود حول شكل، و<b>المساحة</b> (Aire) — سطح الشكل، و<b>الحجم</b> (Volume) — ما يتسع داخل شكل ثلاثي الأبعاد. كل قانون مشروح بثلاث لغات مع أمثلة محلولة خطوة بخطوة.':fr?'📐 Cette leçon complète de géométrie couvre trois axes essentiels pour l’examen : le <b>périmètre</b> — la longueur du tour d’une figure, l’<b>aire</b> — la surface d’une figure, et le <b>volume</b> — ce qu’un solide peut contenir. Chaque formule est expliquée en trois langues avec des exemples résolus étape par étape.':'📐 This complete geometry lesson covers three essential exam topics: <b>perimeter</b> — the length around a shape, <b>area</b> — the surface of a shape, and <b>volume</b> — what a solid can hold. Every formula is explained in three languages with step-by-step examples.'));

  /* ============ 1. PÉRIMÈTRE ============ */
  h+=H2('1️⃣ '+(ar?'المحيط — Le périmètre':fr?'Le périmètre — المحيط':'Perimeter — le périmètre'));
  h+=card(tr("Le périmètre est la longueur totale du tour d'une figure.","المحيط هو الطول الإجمالي لحدود الشكل من الخارج.","The perimeter is the total length around a shape.")
    +tr("On l'utilise pour calculer une clôture, un ruban, un bord de table...","نستعمله لحساب طول سياج أو شريط أو حافة طاولة...","We use it to calculate a fence, a ribbon, a table edge...")
    +tr("L'unité du périmètre est une unité de longueur : cm, m, km.","وحدة المحيط هي وحدة طول: سم، م، كم.","The perimeter unit is a length unit: cm, m, km."));
  h+=tbl(ar?'الشكل':(fr?'Figure':'Shape'), ar?'القانون — Formule':(fr?'Formule':'Formula'), ar?'الشرح':'Explication',
    row(ar?'مربع — Carré':'Carré (côté c)','P = 4 × c',ar?'4 أضلاع متساوية':'4 côtés égaux')
    +row(ar?'مستطيل — Rectangle':'Rectangle (L × l)','P = 2 × (L + l)',ar?'طولان وعرضان':'2 longueurs + 2 largeurs')
    +row(ar?'مثلث — Triangle':'Triangle','P = a + b + c',ar?'مجموع الأضلاع الثلاثة':'somme des 3 côtés')
    +row(ar?'دائرة — Cercle':'Cercle (rayon r)','P = 2 × π × r',ar?'π ≈ 3,14':'π ≈ 3,14'));
  h+=card((ar?'💡 مثال محلول 1 — سياج حديقة:':'💡 Exemple résolu 1 — une clôture de jardin :'));
  h+=tr("Un jardin rectangulaire mesure 12 m de long et 8 m de large. Quelle longueur de clôture faut-il ?","حديقة مستطيلة طولها 12 متراً وعرضها 8 أمتار. ما طول السياج المطلوب؟","A rectangular garden is 12 m long and 8 m wide. How much fencing is needed?");
  h+=calc('P = 2 × (L + l) = 2 × (12 + 8) = 2 × 20 = <b>40 m</b>');
  h+=(ar?'الخطوات: نجمع الطول والعرض (12+8=20) ثم نضرب في 2 لأن هناك طولين وعرضين. الناتج 40 متراً.':'Étapes : on additionne longueur et largeur (12+8=20) puis on multiplie par 2 car il y a 2 longueurs et 2 largeurs. Résultat : 40 m.');
  h+=card((ar?'💡 مثال محلول 2 — حافة دائرية:':'💡 Exemple résolu 2 — un tour de cercle :'));
  h+=tr("Une table ronde a un rayon de 50 cm. Calculez son périmètre.","طاولة دائرية نصف قطرها 50 سم. احسب محيطها.","A round table has a radius of 50 cm. Calculate its perimeter.");
  h+=calc('P = 2 × π × r = 2 × 3,14 × 50 = <b>314 cm</b>');
  h+=(ar?'نستعمل π ≈ 3,14 دائماً في الامتحان ما لم يُذكر غير ذلك.':'On utilise π ≈ 3,14 à l’examen sauf indication contraire.');

  /* ============ 2. AIRE ============ */
  h+=H2('2️⃣ '+(ar?'المساحة — L’aire':fr?'L’aire — المساحة':'Area — l’aire'));
  h+=card(tr("L'aire est la mesure de la surface d'une figure.","المساحة هي قياس سطح الشكل.","Area is the measure of a shape's surface.")
    +tr("On l'utilise pour calculer le carrelage, la peinture, le gazon...","نستعملها لحساب البلاط أو الطلاء أو العشب...","We use it for tiles, paint, lawn...")
    +tr("L'unité d'aire est une unité au carré : cm², m², km².","وحدة المساحة وحدة مربعة: سم²، م²، كم².","The area unit is a squared unit: cm², m², km².")
    +tr("1 m² = 10 000 cm² — attention aux conversions !","‏1 م² = 10000 سم² — انتبه للتحويلات!","1 m² = 10,000 cm² — watch out for conversions!"));
  h+=tbl(ar?'الشكل':'Figure', ar?'القانون':'Formule', ar?'الشرح':'Explication',
    row(ar?'مربع':'Carré','A = c × c = c²',ar?'الضلع × نفسه':'côté × côté')
    +row(ar?'مستطيل':'Rectangle','A = L × l',ar?'الطول × العرض':'longueur × largeur')
    +row(ar?'مثلث':'Triangle','A = (b × h) ÷ 2',ar?'القاعدة × الارتفاع ÷ 2':'base × hauteur ÷ 2')
    +row(ar?'دائرة':'Cercle','A = π × r²',ar?'‎π × نصف القطر × نصفه':'π × rayon × rayon'));
  h+=card((ar?'💡 مثال محلول 3 — بلاط غرفة:':'💡 Exemple résolu 3 — carrelage d’une pièce :'));
  h+=tr("Une chambre rectangulaire mesure 5 m sur 4 m. Quelle est son aire ?","غرفة مستطيلة أبعادها 5 م في 4 م. ما مساحتها؟","A rectangular bedroom is 5 m by 4 m. What is its area?");
  h+=calc('A = L × l = 5 × 4 = <b>20 m²</b>');
  h+=(ar?'لا تنسَ كتابة الوحدة المربعة m² — نقطة مهمة في التصحيح!':'N’oublie pas l’unité au carré m² — important pour la correction !');
  h+=card((ar?'💡 مثال محلول 4 — مساحة مثلث:':'💡 Exemple résolu 4 — aire d’un triangle :'));
  h+=tr("Un triangle a une base de 10 cm et une hauteur de 6 cm. Calculez son aire.","مثلث قاعدته 10 سم وارتفاعه 6 سم. احسب مساحته.","A triangle has a base of 10 cm and a height of 6 cm. Calculate its area.");
  h+=calc('A = (b × h) ÷ 2 = (10 × 6) ÷ 2 = 60 ÷ 2 = <b>30 cm²</b>');
  h+=warn(ar?'فخ الامتحان الأشهر: نسيان القسمة على 2 في المثلث! من يكتب 60 يخطئ — الناتج الصحيح 30.':'Piège d’examen classique : oublier de diviser par 2 pour le triangle ! Celui qui écrit 60 se trompe — la bonne réponse est 30.');
  h+=card((ar?'💡 مثال محلول 5 — مساحة دائرة:':'💡 Exemple résolu 5 — aire d’un disque :'));
  h+=tr("Un disque a un rayon de 3 cm. Calculez son aire.","قرص نصف قطره 3 سم. احسب مساحته.","A disk has a radius of 3 cm. Calculate its area.");
  h+=calc('A = π × r² = 3,14 × 3 × 3 = 3,14 × 9 = <b>28,26 cm²</b>');
  h+=(ar?'انتبه: r² تعني r × r وليس r × 2!':'Attention : r² signifie r × r, pas r × 2 !');

  /* ============ 3. VOLUME ============ */
  h+=H2('3️⃣ '+(ar?'الحجم — Le volume':fr?'Le volume — الحجم':'Volume — le volume'));
  h+=card(tr("Le volume est la mesure de l'espace occupé par un solide.","الحجم هو قياس الحيز الذي يشغله جسم صلب.","Volume measures the space occupied by a solid.")
    +tr("On l'utilise pour les réservoirs, le béton, les cartons, les piscines...","نستعمله للخزانات والإسمنت والصناديق والمسابح...","We use it for tanks, concrete, boxes, pools...")
    +tr("L'unité de volume est une unité au cube : cm³, m³.","وحدة الحجم وحدة مكعبة: سم³، م³.","The volume unit is a cubed unit: cm³, m³.")
    +tr("1 m³ = 1 000 litres — conversion essentielle pour l'examen.","‏1 م³ = 1000 لتر — تحويل أساسي للامتحان.","1 m³ = 1,000 litres — essential conversion for the exam.")
    +tr("1 litre = 1 000 cm³ = 1 dm³","‏1 لتر = 1000 سم³ = 1 دم³","1 litre = 1,000 cm³ = 1 dm³"));
  h+=tbl(ar?'الشكل':'Solide', ar?'القانون':'Formule', ar?'الشرح':'Explication',
    row(ar?'مكعب':'Cube','V = c × c × c = c³',ar?'الضلع × نفسه × نفسه':'côté × côté × côté')
    +row(ar?'متوازي المستطيلات':'Pavé droit','V = L × l × h',ar?'الطول × العرض × الارتفاع':'longueur × largeur × hauteur')
    +row(ar?'أسطوانة':'Cylindre','V = π × r² × h',ar?'مساحة القاعدة × الارتفاع':'aire de base × hauteur'));
  h+=card((ar?'💡 مثال محلول 6 — صندوق:':'💡 Exemple résolu 6 — un carton :'));
  h+=tr("Un carton mesure 50 cm de long, 40 cm de large et 30 cm de haut. Calculez son volume.","صندوق طوله 50 سم وعرضه 40 سم وارتفاعه 30 سم. احسب حجمه.","A box is 50 cm long, 40 cm wide and 30 cm high. Calculate its volume.");
  h+=calc('V = L × l × h = 50 × 40 × 30 = <b>60 000 cm³</b>');
  h+=(ar?'نضرب الأبعاد الثلاثة معاً. 50×40=2000 ثم 2000×30=60000 سم³.':'On multiplie les trois dimensions. 50×40=2000 puis 2000×30=60000 cm³.');
  h+=card((ar?'💡 مثال محلول 7 — خزان ماء باللتر:':'💡 Exemple résolu 7 — un réservoir en litres :'));
  h+=tr("Une cuve mesure 2 m × 1 m × 1,5 m. Combien de litres peut-elle contenir ?","خزان أبعاده 2 م × 1 م × 1,5 م. كم لتراً يتسع؟","A tank measures 2 m × 1 m × 1.5 m. How many litres can it hold?");
  h+=calc('V = 2 × 1 × 1,5 = 3 m³<br>3 m³ × 1 000 = <b>3 000 litres</b>');
  h+=(ar?'خطوتان: نحسب الحجم بالمتر المكعب ثم نحول إلى لتر بالضرب في 1000.':'Deux étapes : on calcule le volume en m³ puis on convertit en litres en multipliant par 1000.');

  /* ============ 4. PIÈGES ============ */
  h+=H2('4️⃣ '+(ar?'أخطاء الامتحان الشائعة — Les pièges':fr?'Les pièges de l’examen':'Exam traps'));
  h+=warn((ar?'خلط المحيط والمساحة: المحيط طول (m) والمساحة سطح (m²). اقرأ السؤال: «clôture, tour, bord» ← محيط • «carrelage, surface, peinture» ← مساحة.':'Confondre périmètre et aire : le périmètre est une longueur (m), l’aire une surface (m²). Lis la question : « clôture, tour, bord » → périmètre • « carrelage, surface, peinture » → aire.'));
  h+=warn((ar?'نسيان تربيع الوحدة أو تكعيبها: المساحة دائماً m² والحجم دائماً m³ — كتابة الوحدة إجبارية في التصحيح.':'Oublier le carré ou le cube de l’unité : l’aire est toujours en m² et le volume en m³ — l’unité est obligatoire dans la correction.'));
  h+=warn((ar?'في المثلث: نسيان ÷ 2. وفي الدائرة: r² تعني r × r وليس 2r.':'Pour le triangle : oublier ÷ 2. Pour le disque : r² veut dire r × r, pas 2r.'));
  h+=warn((ar?'التحويلات: 1 م² ≠ 100 سم² بل 10000 سم²! لأن 1م = 100سم فيُربَّع: 100×100.':'Conversions : 1 m² ≠ 100 cm² mais 10 000 cm² ! Car 1 m = 100 cm, et on met au carré : 100×100.'));

  /* ============ 5. VOCABULAIRE ============ */
  h+=H2('5️⃣ '+(ar?'مفردات الدرس — Vocabulaire':fr?'Vocabulaire — مفردات':'Vocabulary'));
  const voc=[["Le périmètre","المحيط","Perimeter"],["L'aire","المساحة","Area"],["La surface","السطح","Surface"],["Le volume","الحجم","Volume"],["Le côté","الضلع","Side"],["La longueur","الطول","Length"],["La largeur","العرض","Width"],["La hauteur","الارتفاع","Height"],["La base","القاعدة","Base"],["Le rayon","نصف القطر","Radius"],["Le diamètre","القطر","Diameter"],["Le carré","المربع","Square"],["Le rectangle","المستطيل","Rectangle"],["Le triangle","المثلث","Triangle"],["Le cercle","الدائرة","Circle"],["Le disque","القرص","Disk"],["Le cube","المكعب","Cube"],["Le pavé droit","متوازي المستطيلات","Cuboid"],["Le cylindre","الأسطوانة","Cylinder"],["Mesurer","يقيس","To measure"],["Calculer","يحسب","To calculate"],["L'unité","الوحدة","Unit"]];
  h+=card(voc.map(v=>'🇫🇷 <b>'+v[0]+'</b>'+spk(v[0],'fr')+' — 🇸🇾 '+v[1]+spk(v[1],'ar')+' — 🇬🇧 '+v[2]).join('<br>'));

  /* ============ 6. FORMULES À MÉMORISER ============ */
  h+=H2('6️⃣ 🧠 '+(ar?'قوانين الحفظ — À mémoriser':fr?'À mémoriser':'To memorize'));
  h+=card('<div dir="ltr" style="text-align:center;line-height:2.4;font-size:.95rem">'+
    '<b>Périmètres</b><br>Carré : P = 4c • Rectangle : P = 2(L+l) • Cercle : P = 2πr<br>'+
    '<b>Aires</b><br>Carré : A = c² • Rectangle : A = L×l • Triangle : A = (b×h)÷2 • Disque : A = πr²<br>'+
    '<b>Volumes</b><br>Cube : V = c³ • Pavé : V = L×l×h • Cylindre : V = πr²h<br>'+
    '<b>Conversions</b><br>1 m³ = 1 000 L • 1 L = 1 000 cm³ • 1 m² = 10 000 cm²</div>');

  h+=card('<div style="text-align:center;margin-top:10px">📏 <b>'+(ar?'تدرّب الآن — الاختبارات التدريجية في الأسفل 👇':'Entraîne-toi — les quiz progressifs sont dans le menu 👇')+'</b></div>');

  show('<div style="padding:4px">'+h+'</div>');
};

/* ---- GEO quizzes — 3 niveaux, detailed trilingual expls ---- */
const GEO5=[
 {q:{ar:`مربع ضلعه 5 cm — ما محيطه؟`,fr:`Un carré a un côté de 5 cm. Quel est son périmètre ?`,en:`A square has a side of 5 cm. What is its perimeter?`},opts:["10 cm","20 cm","25 cm"],correct:1,
  hint:{ar:`المحيط = 4 × الضلع`,fr:`périmètre = 4 × côté`,en:`perimeter = 4 × side`},
  expl:{ar:`الخطوة 1: قانون محيط المربع P = 4 × c<br>الخطوة 2: P = 4 × 5 = 20<br>الناتج: 20 cm — فخ: 25 هو ناتج 5×5 أي المساحة وليس المحيط`,fr:`Étape 1 : formule du périmètre du carré P = 4 × c<br>Étape 2 : P = 4 × 5 = 20<br>Résultat : 20 cm — piège : 25 c'est 5×5, l'aire, pas le périmètre`,en:`Step 1: square perimeter formula P = 4 × c<br>Step 2: P = 4 × 5 = 20<br>Result: 20 cm — trap: 25 is 5×5, the area, not the perimeter`}},
 {q:{ar:`مستطيل طوله 8 m وعرضه 3 m — مساحته؟`,fr:`Un rectangle mesure 8 m de long et 3 m de large. Quelle est son aire ?`,en:`A rectangle is 8 m long and 3 m wide. What is its area?`},opts:["11 m²","22 m²","24 m²"],correct:2,
  hint:{ar:`المساحة = الطول × العرض`,fr:`aire = longueur × largeur`,en:`area = length × width`},
  expl:{ar:`الخطوة 1: قانون مساحة المستطيل A = L × l<br>الخطوة 2: A = 8 × 3 = 24<br>الناتج: 24 m² — فخ: 11 هو الجمع (8+3) و22 هو المحيط`,fr:`Étape 1 : formule de l'aire A = L × l<br>Étape 2 : A = 8 × 3 = 24<br>Résultat : 24 m² — piège : 11 c'est l'addition (8+3) et 22 c'est le périmètre`,en:`Step 1: area formula A = L × l<br>Step 2: A = 8 × 3 = 24<br>Result: 24 m² — trap: 11 is addition (8+3) and 22 is the perimeter`}},
 {q:{ar:`مثلث قاعدته 12 cm وارتفاعه 5 cm — مساحته؟`,fr:`Un triangle a une base de 12 cm et une hauteur de 5 cm. Quelle est son aire ?`,en:`A triangle has a base of 12 cm and height of 5 cm. What is its area?`},opts:["30 cm²","60 cm²","17 cm²"],correct:0,
  hint:{ar:`لا تنسَ القسمة على 2`,fr:`n'oublie pas de diviser par 2`,en:`don't forget to divide by 2`},
  expl:{ar:`الخطوة 1: A = (b × h) ÷ 2<br>الخطوة 2: 12 × 5 = 60<br>الخطوة 3: 60 ÷ 2 = 30<br>الناتج: 30 cm² — فخ الامتحان الأشهر: كتابة 60 بدون القسمة على 2`,fr:`Étape 1 : A = (b × h) ÷ 2<br>Étape 2 : 12 × 5 = 60<br>Étape 3 : 60 ÷ 2 = 30<br>Résultat : 30 cm² — piège d'examen classique : écrire 60 sans diviser par 2`,en:`Step 1: A = (b × h) ÷ 2<br>Step 2: 12 × 5 = 60<br>Step 3: 60 ÷ 2 = 30<br>Result: 30 cm² — classic exam trap: writing 60 without dividing by 2`}},
 {q:{ar:`دائرة نصف قطرها 10 cm — محيطها؟ (π ≈ 3,14)`,fr:`Un cercle a un rayon de 10 cm. Quel est son périmètre ? (π ≈ 3,14)`,en:`A circle has a radius of 10 cm. What is its perimeter? (π ≈ 3.14)`},opts:["31,4 cm","62,8 cm","314 cm"],correct:1,
  hint:{ar:`P = 2 × π × r`,fr:`P = 2 × π × r`,en:`P = 2 × π × r`},
  expl:{ar:`الخطوة 1: P = 2 × π × r<br>الخطوة 2: P = 2 × 3,14 × 10<br>الخطوة 3: = 6,28 × 10 = 62,8<br>الناتج: 62,8 cm — فخ: 31,4 ناتج نسيان الضرب في 2 (استعمال قطر بدل المعادلة)`,fr:`Étape 1 : P = 2 × π × r<br>Étape 2 : P = 2 × 3,14 × 10<br>Étape 3 : = 6,28 × 10 = 62,8<br>Résultat : 62,8 cm — piège : 31,4 c'est oublier le × 2`,en:`Step 1: P = 2 × π × r<br>Step 2: P = 2 × 3.14 × 10<br>Step 3: = 6.28 × 10 = 62.8<br>Result: 62.8 cm — trap: 31.4 means forgetting the × 2`}},
 {q:{ar:`مكعب ضلعه 4 cm — حجمه؟`,fr:`Un cube a un côté de 4 cm. Quel est son volume ?`,en:`A cube has a side of 4 cm. What is its volume?`},opts:["12 cm³","16 cm³","64 cm³"],correct:2,
  hint:{ar:`الحجم = الضلع × نفسه × نفسه`,fr:`volume = côté × côté × côté`,en:`volume = side × side × side`},
  expl:{ar:`الخطوة 1: V = c³ = c × c × c<br>الخطوة 2: 4 × 4 = 16<br>الخطوة 3: 16 × 4 = 64<br>الناتج: 64 cm³ — فخ: 16 هو 4×4 فقط (بُعدان) و12 هو 4×3 خطأً`,fr:`Étape 1 : V = c³ = c × c × c<br>Étape 2 : 4 × 4 = 16<br>Étape 3 : 16 × 4 = 64<br>Résultat : 64 cm³ — piège : 16 c'est seulement 4×4 (2 dimensions) et 12 c'est 4×3 par erreur`,en:`Step 1: V = c³ = c × c × c<br>Step 2: 4 × 4 = 16<br>Step 3: 16 × 4 = 64<br>Result: 64 cm³ — trap: 16 is only 4×4 (2 dimensions), 12 is 4×3 by mistake`}},
];

const GEO8=[
 {q:{ar:`حديقة مستطيلة 15 m × 9 m — طول السياج حولها؟`,fr:`Un jardin rectangulaire mesure 15 m sur 9 m. Quelle longueur de clôture faut-il ?`,en:`A rectangular garden is 15 m by 9 m. How much fencing is needed?`},opts:["24 m","48 m","135 m"],correct:1,
  hint:{ar:`السياج حول الحديقة = المحيط`,fr:`clôture autour = périmètre`,en:`fence around = perimeter`},
  expl:{ar:`الخطوة 1: السياج يحيط بالحديقة إذن نحسب المحيط P = 2 × (L + l)<br>الخطوة 2: 15 + 9 = 24<br>الخطوة 3: 24 × 2 = 48<br>الناتج: 48 m — فخ: 135 هو 15×9 أي المساحة، و24 نسيت الضرب في 2`,fr:`Étape 1 : la clôture entoure le jardin, donc on calcule le périmètre P = 2 × (L + l)<br>Étape 2 : 15 + 9 = 24<br>Étape 3 : 24 × 2 = 48<br>Résultat : 48 m — piège : 135 c'est 15×9 l'aire, et 24 oublie le × 2`,en:`Step 1: the fence surrounds the garden, so perimeter P = 2 × (L + l)<br>Step 2: 15 + 9 = 24<br>Step 3: 24 × 2 = 48<br>Result: 48 m — trap: 135 is 15×9 the area, 24 forgets the × 2`}},
 {q:{ar:`قرص نصف قطره 5 cm — مساحته؟ (π ≈ 3,14)`,fr:`Un disque a un rayon de 5 cm. Quelle est son aire ? (π ≈ 3,14)`,en:`A disk has a radius of 5 cm. What is its area? (π ≈ 3.14)`},opts:["31,4 cm²","78,5 cm²","15,7 cm²"],correct:1,
  hint:{ar:`A = π × r × r`,fr:`A = π × r × r`,en:`A = π × r × r`},
  expl:{ar:`الخطوة 1: A = π × r² أي π × r × r<br>الخطوة 2: 5 × 5 = 25<br>الخطوة 3: 3,14 × 25 = 78,5<br>الناتج: 78,5 cm² — فخ: 31,4 هو محيط الدائرة وليس مساحتها`,fr:`Étape 1 : A = π × r² c'est-à-dire π × r × r<br>Étape 2 : 5 × 5 = 25<br>Étape 3 : 3,14 × 25 = 78,5<br>Résultat : 78,5 cm² — piège : 31,4 c'est le périmètre du cercle, pas l'aire`,en:`Step 1: A = π × r² i.e. π × r × r<br>Step 2: 5 × 5 = 25<br>Step 3: 3.14 × 25 = 78.5<br>Result: 78.5 cm² — trap: 31.4 is the circle's perimeter, not its area`}},
 {q:{ar:`صندوق 60 cm × 40 cm × 50 cm — حجمه؟`,fr:`Un carton mesure 60 cm × 40 cm × 50 cm. Quel est son volume ?`,en:`A box measures 60 cm × 40 cm × 50 cm. What is its volume?`},opts:["120 000 cm³","150 cm³","12 000 cm³"],correct:0,
  hint:{ar:`اضرب الأبعاد الثلاثة`,fr:`multiplie les 3 dimensions`,en:`multiply the 3 dimensions`},
  expl:{ar:`الخطوة 1: V = L × l × h<br>الخطوة 2: 60 × 40 = 2 400<br>الخطوة 3: 2 400 × 50 = 120 000<br>الناتج: 120 000 cm³ — فخ: 150 هو جمع الأبعاد وليس ضربها`,fr:`Étape 1 : V = L × l × h<br>Étape 2 : 60 × 40 = 2 400<br>Étape 3 : 2 400 × 50 = 120 000<br>Résultat : 120 000 cm³ — piège : 150 c'est l'addition des dimensions, pas la multiplication`,en:`Step 1: V = L × l × h<br>Step 2: 60 × 40 = 2,400<br>Step 3: 2,400 × 50 = 120,000<br>Result: 120,000 cm³ — trap: 150 is adding the dimensions, not multiplying`}},
 {q:{ar:`خزان حجمه 2,5 m³ — كم لتراً يتسع؟`,fr:`Une cuve a un volume de 2,5 m³. Combien de litres peut-elle contenir ?`,en:`A tank has a volume of 2.5 m³. How many litres can it hold?`},opts:["25 L","250 L","2 500 L"],correct:2,
  hint:{ar:`‏1 m³ = 1000 L`,fr:`1 m³ = 1 000 L`,en:`1 m³ = 1,000 L`},
  expl:{ar:`الخطوة 1: التحويل الأساسي 1 m³ = 1 000 L<br>الخطوة 2: 2,5 × 1 000 = 2 500<br>الناتج: 2 500 L — هذا التحويل يأتي في كل امتحان تقريباً`,fr:`Étape 1 : conversion de base 1 m³ = 1 000 L<br>Étape 2 : 2,5 × 1 000 = 2 500<br>Résultat : 2 500 L — cette conversion revient dans presque chaque examen`,en:`Step 1: basic conversion 1 m³ = 1,000 L<br>Step 2: 2.5 × 1,000 = 2,500<br>Result: 2,500 L — this conversion appears in almost every exam`}},
 {q:{ar:`مثلث قاعدته 8 m وارتفاعه 7 m — مساحته؟`,fr:`Un triangle a une base de 8 m et une hauteur de 7 m. Quelle est son aire ?`,en:`A triangle has a base of 8 m and height of 7 m. What is its area?`},opts:["56 m²","28 m²","15 m²"],correct:1,
  hint:{ar:`اقسم على 2 في النهاية`,fr:`divise par 2 à la fin`,en:`divide by 2 at the end`},
  expl:{ar:`الخطوة 1: A = (b × h) ÷ 2<br>الخطوة 2: 8 × 7 = 56<br>الخطوة 3: 56 ÷ 2 = 28<br>الناتج: 28 m² — فخ: 56 بدون قسمة خطأ شائع`,fr:`Étape 1 : A = (b × h) ÷ 2<br>Étape 2 : 8 × 7 = 56<br>Étape 3 : 56 ÷ 2 = 28<br>Résultat : 28 m² — piège : 56 sans division est une erreur fréquente`,en:`Step 1: A = (b × h) ÷ 2<br>Step 2: 8 × 7 = 56<br>Step 3: 56 ÷ 2 = 28<br>Result: 28 m² — trap: 56 without dividing is a common mistake`}},
 {q:{ar:`ملعب مربع ضلعه 20 m — مساحته؟`,fr:`Un terrain carré a un côté de 20 m. Quelle est son aire ?`,en:`A square field has a side of 20 m. What is its area?`},opts:["80 m²","400 m²","40 m²"],correct:1,
  hint:{ar:`المساحة = الضلع × نفسه`,fr:`aire = côté × côté`,en:`area = side × side`},
  expl:{ar:`الخطوة 1: A = c² = c × c<br>الخطوة 2: 20 × 20 = 400<br>الناتج: 400 m² — فخ: 80 هو المحيط (4×20) وليس المساحة`,fr:`Étape 1 : A = c² = c × c<br>Étape 2 : 20 × 20 = 400<br>Résultat : 400 m² — piège : 80 c'est le périmètre (4×20), pas l'aire`,en:`Step 1: A = c² = c × c<br>Step 2: 20 × 20 = 400<br>Result: 400 m² — trap: 80 is the perimeter (4×20), not the area`}},
 {q:{ar:`أسطوانة نصف قطرها 2 cm وارتفاعها 10 cm — حجمها؟ (π ≈ 3,14)`,fr:`Un cylindre a un rayon de 2 cm et une hauteur de 10 cm. Quel est son volume ? (π ≈ 3,14)`,en:`A cylinder has a radius of 2 cm and height of 10 cm. What is its volume? (π ≈ 3.14)`},opts:["125,6 cm³","62,8 cm³","40 cm³"],correct:0,
  hint:{ar:`V = π × r² × h`,fr:`V = π × r² × h`,en:`V = π × r² × h`},
  expl:{ar:`الخطوة 1: V = π × r² × h<br>الخطوة 2: r² = 2 × 2 = 4<br>الخطوة 3: 3,14 × 4 = 12,56 ثم 12,56 × 10 = 125,6<br>الناتج: 125,6 cm³ — فخ: 62,8 هو مساحة قاعدة × 5 خطأً أو محيط`,fr:`Étape 1 : V = π × r² × h<br>Étape 2 : r² = 2 × 2 = 4<br>Étape 3 : 3,14 × 4 = 12,56 puis 12,56 × 10 = 125,6<br>Résultat : 125,6 cm³ — piège : 62,8 vient d'une erreur sur r²`,en:`Step 1: V = π × r² × h<br>Step 2: r² = 2 × 2 = 4<br>Step 3: 3.14 × 4 = 12.56 then 12.56 × 10 = 125.6<br>Result: 125.6 cm³ — trap: 62.8 comes from an error on r²`}},
 {q:{ar:`غرفة 6 m × 4 m — كم m² من البلاط نحتاج؟`,fr:`Une pièce mesure 6 m × 4 m. Combien de m² de carrelage faut-il ?`,en:`A room is 6 m × 4 m. How many m² of tiles are needed?`},opts:["10 m²","20 m²","24 m²"],correct:2,
  hint:{ar:`البلاط يغطي السطح = المساحة`,fr:`le carrelage couvre la surface = l'aire`,en:`tiles cover the surface = area`},
  expl:{ar:`الخطوة 1: البلاط يغطي الأرضية إذن مساحة A = L × l<br>الخطوة 2: 6 × 4 = 24<br>الناتج: 24 m² — فخ: 20 هو المحيط — «carrelage» دائماً مساحة`,fr:`Étape 1 : le carrelage couvre le sol, donc aire A = L × l<br>Étape 2 : 6 × 4 = 24<br>Résultat : 24 m² — piège : 20 c'est le périmètre — « carrelage » c'est toujours une aire`,en:`Step 1: tiles cover the floor, so area A = L × l<br>Step 2: 6 × 4 = 24<br>Result: 24 m² — trap: 20 is the perimeter — "carrelage" always means area`}},
];

const GEO10=[
 {q:{ar:`مستطيل 9 cm × 7 cm — محيطه؟`,fr:`Un rectangle mesure 9 cm × 7 cm. Quel est son périmètre ?`,en:`A rectangle measures 9 cm × 7 cm. What is its perimeter?`},opts:["16 cm","32 cm","63 cm"],correct:1,
  hint:{ar:`P = 2 × (L + l)`,fr:`P = 2 × (L + l)`,en:`P = 2 × (L + l)`},
  expl:{ar:`الخطوة 1: P = 2 × (L + l)<br>الخطوة 2: 9 + 7 = 16<br>الخطوة 3: 2 × 16 = 32<br>الناتج: 32 cm — فخ: 16 نسيان ×2 و63 هو 9×7 المساحة`,fr:`Étape 1 : P = 2 × (L + l)<br>Étape 2 : 9 + 7 = 16<br>Étape 3 : 2 × 16 = 32<br>Résultat : 32 cm — piège : 16 oublie ×2 et 63 c'est 9×7 l'aire`,en:`Step 1: P = 2 × (L + l)<br>Step 2: 9 + 7 = 16<br>Step 3: 2 × 16 = 32<br>Result: 32 cm — trap: 16 forgets ×2, 63 is 9×7 the area`}},
 {q:{ar:`مثلث مساحته 40 cm² وقاعدته 10 cm — ارتفاعه؟`,fr:`Un triangle a une aire de 40 cm² et une base de 10 cm. Quelle est sa hauteur ?`,en:`A triangle has an area of 40 cm² and a base of 10 cm. What is its height?`},opts:["4 cm","8 cm","30 cm"],correct:1,
  hint:{ar:`اقلب القانون: h = (2 × A) ÷ b`,fr:`inverse la formule : h = (2 × A) ÷ b`,en:`invert the formula: h = (2 × A) ÷ b`},
  expl:{ar:`الخطوة 1: A = (b × h) ÷ 2 إذن h = (2 × A) ÷ b<br>الخطوة 2: 2 × 40 = 80<br>الخطوة 3: 80 ÷ 10 = 8<br>الناتج: 8 cm — تحقق: (10 × 8) ÷ 2 = 40 ✓`,fr:`Étape 1 : A = (b × h) ÷ 2 donc h = (2 × A) ÷ b<br>Étape 2 : 2 × 40 = 80<br>Étape 3 : 80 ÷ 10 = 8<br>Résultat : 8 cm — vérification : (10 × 8) ÷ 2 = 40 ✓`,en:`Step 1: A = (b × h) ÷ 2 so h = (2 × A) ÷ b<br>Step 2: 2 × 40 = 80<br>Step 3: 80 ÷ 10 = 8<br>Result: 8 cm — check: (10 × 8) ÷ 2 = 40 ✓`}},
 {q:{ar:`دائرة قطرها 20 cm — محيطها؟ (π ≈ 3,14)`,fr:`Un cercle a un diamètre de 20 cm. Quel est son périmètre ? (π ≈ 3,14)`,en:`A circle has a diameter of 20 cm. What is its perimeter? (π ≈ 3.14)`},opts:["62,8 cm","125,6 cm","31,4 cm"],correct:0,
  hint:{ar:`القطر = 2 × نصف القطر — نصف القطر هنا 10`,fr:`diamètre = 2 × rayon — le rayon ici est 10`,en:`diameter = 2 × radius — radius here is 10`},
  expl:{ar:`الخطوة 1: القطر 20 إذن نصف القطر r = 10<br>الخطوة 2: P = 2 × π × r = 2 × 3,14 × 10<br>الخطوة 3: = 62,8<br>الناتج: 62,8 cm — فخ الامتحان: استعمال 20 مباشرة كأنه نصف القطر يعطي 125,6 خطأً`,fr:`Étape 1 : diamètre 20 donc rayon r = 10<br>Étape 2 : P = 2 × π × r = 2 × 3,14 × 10<br>Étape 3 : = 62,8<br>Résultat : 62,8 cm — piège d'examen : utiliser 20 directement comme rayon donne 125,6 par erreur`,en:`Step 1: diameter 20 so radius r = 10<br>Step 2: P = 2 × π × r = 2 × 3.14 × 10<br>Step 3: = 62.8<br>Result: 62.8 cm — exam trap: using 20 directly as the radius wrongly gives 125.6`}},
 {q:{ar:`مساحة مستطيل 54 m² وطوله 9 m — عرضه؟`,fr:`L'aire d'un rectangle est 54 m² et sa longueur est 9 m. Quelle est sa largeur ?`,en:`A rectangle's area is 54 m² and its length is 9 m. What is its width?`},opts:["6 m","45 m","7 m"],correct:0,
  hint:{ar:`العرض = المساحة ÷ الطول`,fr:`largeur = aire ÷ longueur`,en:`width = area ÷ length`},
  expl:{ar:`الخطوة 1: A = L × l إذن l = A ÷ L<br>الخطوة 2: 54 ÷ 9 = 6<br>الناتج: 6 m — تحقق: 9 × 6 = 54 ✓`,fr:`Étape 1 : A = L × l donc l = A ÷ L<br>Étape 2 : 54 ÷ 9 = 6<br>Résultat : 6 m — vérification : 9 × 6 = 54 ✓`,en:`Step 1: A = L × l so l = A ÷ L<br>Step 2: 54 ÷ 9 = 6<br>Result: 6 m — check: 9 × 6 = 54 ✓`}},
 {q:{ar:`مكعب ضلعه 5 dm — حجمه باللتر؟`,fr:`Un cube a un côté de 5 dm. Quel est son volume en litres ?`,en:`A cube has a side of 5 dm. What is its volume in litres?`},opts:["25 L","125 L","15 L"],correct:1,
  hint:{ar:`‏1 dm³ = 1 L`,fr:`1 dm³ = 1 L`,en:`1 dm³ = 1 L`},
  expl:{ar:`الخطوة 1: V = c³ = 5 × 5 × 5 = 125 dm³<br>الخطوة 2: التحويل 1 dm³ = 1 L<br>الخطوة 3: 125 dm³ = 125 L<br>الناتج: 125 L — تحويل مهم: dm³ ولتر متساويان دائماً`,fr:`Étape 1 : V = c³ = 5 × 5 × 5 = 125 dm³<br>Étape 2 : conversion 1 dm³ = 1 L<br>Étape 3 : 125 dm³ = 125 L<br>Résultat : 125 L — conversion importante : dm³ et litre sont toujours égaux`,en:`Step 1: V = c³ = 5 × 5 × 5 = 125 dm³<br>Step 2: conversion 1 dm³ = 1 L<br>Step 3: 125 dm³ = 125 L<br>Result: 125 L — important conversion: dm³ and litre are always equal`}},
 {q:{ar:`حائط 5 m × 2,5 m — كم m² من الطلاء نحتاج لطبقتين؟`,fr:`Un mur mesure 5 m × 2,5 m. Combien de m² de peinture faut-il pour 2 couches ?`,en:`A wall is 5 m × 2.5 m. How many m² of paint for 2 coats?`},opts:["12,5 m²","25 m²","15 m²"],correct:1,
  hint:{ar:`احسب المساحة ثم اضرب في عدد الطبقات`,fr:`calcule l'aire puis multiplie par le nombre de couches`,en:`calculate area then multiply by the number of coats`},
  expl:{ar:`الخطوة 1: مساحة الحائط A = 5 × 2,5 = 12,5 m²<br>الخطوة 2: طبقتان = 12,5 × 2 = 25<br>الناتج: 25 m² — فخ: نسيان الطبقة الثانية يعطي 12,5`,fr:`Étape 1 : aire du mur A = 5 × 2,5 = 12,5 m²<br>Étape 2 : 2 couches = 12,5 × 2 = 25<br>Résultat : 25 m² — piège : oublier la 2ᵉ couche donne 12,5`,en:`Step 1: wall area A = 5 × 2.5 = 12.5 m²<br>Step 2: 2 coats = 12.5 × 2 = 25<br>Result: 25 m² — trap: forgetting the 2nd coat gives 12.5`}},
 {q:{ar:`قرص نصف قطره 4 cm — مساحته؟ (π ≈ 3,14)`,fr:`Un disque a un rayon de 4 cm. Quelle est son aire ? (π ≈ 3,14)`,en:`A disk has a radius of 4 cm. What is its area? (π ≈ 3.14)`},opts:["25,12 cm²","50,24 cm²","12,56 cm²"],correct:1,
  hint:{ar:`r² = 4 × 4 = 16`,fr:`r² = 4 × 4 = 16`,en:`r² = 4 × 4 = 16`},
  expl:{ar:`الخطوة 1: A = π × r²<br>الخطوة 2: r² = 4 × 4 = 16<br>الخطوة 3: 3,14 × 16 = 50,24<br>الناتج: 50,24 cm² — فخ: 25,12 هو ناتج الخطأ r² = 8 أي 4×2`,fr:`Étape 1 : A = π × r²<br>Étape 2 : r² = 4 × 4 = 16<br>Étape 3 : 3,14 × 16 = 50,24<br>Résultat : 50,24 cm² — piège : 25,12 vient de l'erreur r² = 8 c'est-à-dire 4×2`,en:`Step 1: A = π × r²<br>Step 2: r² = 4 × 4 = 16<br>Step 3: 3.14 × 16 = 50.24<br>Result: 50.24 cm² — trap: 25.12 comes from the error r² = 8 i.e. 4×2`}},
 {q:{ar:`صندوق 100 cm × 50 cm × 40 cm — حجمه بـ m³؟`,fr:`Une caisse mesure 100 cm × 50 cm × 40 cm. Quel est son volume en m³ ?`,en:`A crate measures 100 cm × 50 cm × 40 cm. What is its volume in m³?`},opts:["0,2 m³","2 m³","200 000 m³"],correct:0,
  hint:{ar:`حوّل الأبعاد إلى متر أولاً`,fr:`convertis les dimensions en mètres d'abord`,en:`convert dimensions to meters first`},
  expl:{ar:`الخطوة 1: نحول إلى متر: 100cm=1m و50cm=0,5m و40cm=0,4m<br>الخطوة 2: V = 1 × 0,5 × 0,4 = 0,2<br>الناتج: 0,2 m³ — طريقة أخرى: 200000 cm³ ÷ 1000000 = 0,2 m³`,fr:`Étape 1 : conversion en mètres : 100cm=1m, 50cm=0,5m, 40cm=0,4m<br>Étape 2 : V = 1 × 0,5 × 0,4 = 0,2<br>Résultat : 0,2 m³ — autre méthode : 200 000 cm³ ÷ 1 000 000 = 0,2 m³`,en:`Step 1: convert to meters: 100cm=1m, 50cm=0.5m, 40cm=0.4m<br>Step 2: V = 1 × 0.5 × 0.4 = 0.2<br>Result: 0.2 m³ — other method: 200,000 cm³ ÷ 1,000,000 = 0.2 m³`}},
 {q:{ar:`مثلث متساوي الأضلاع ضلعه 9 cm — محيطه؟`,fr:`Un triangle équilatéral a un côté de 9 cm. Quel est son périmètre ?`,en:`An equilateral triangle has a side of 9 cm. What is its perimeter?`},opts:["18 cm","27 cm","81 cm"],correct:1,
  hint:{ar:`متساوي الأضلاع = 3 أضلاع متساوية`,fr:`équilatéral = 3 côtés égaux`,en:`equilateral = 3 equal sides`},
  expl:{ar:`الخطوة 1: المثلث متساوي الأضلاع له 3 أضلاع متساوية<br>الخطوة 2: P = 3 × 9 = 27<br>الناتج: 27 cm — «équilatéral» كلمة امتحان مهمة تعني أضلاعاً متساوية`,fr:`Étape 1 : le triangle équilatéral a 3 côtés égaux<br>Étape 2 : P = 3 × 9 = 27<br>Résultat : 27 cm — « équilatéral » mot d'examen important = côtés égaux`,en:`Step 1: equilateral triangle has 3 equal sides<br>Step 2: P = 3 × 9 = 27<br>Result: 27 cm — "équilatéral" important exam word = equal sides`}},
 {q:{ar:`بركة سباحة 10 m × 4 m × عمق 1,5 m — كم m³ ماء لملئها؟`,fr:`Une piscine mesure 10 m × 4 m × 1,5 m de profondeur. Combien de m³ d'eau pour la remplir ?`,en:`A pool is 10 m × 4 m × 1.5 m deep. How many m³ of water to fill it?`},opts:["60 m³","15,5 m³","600 m³"],correct:0,
  hint:{ar:`حجم متوازي المستطيلات`,fr:`volume du pavé droit`,en:`cuboid volume`},
  expl:{ar:`الخطوة 1: V = L × l × h<br>الخطوة 2: 10 × 4 = 40<br>الخطوة 3: 40 × 1,5 = 60<br>الناتج: 60 m³ — أي 60000 لتر! — فخ: 15,5 هو الجمع`,fr:`Étape 1 : V = L × l × h<br>Étape 2 : 10 × 4 = 40<br>Étape 3 : 40 × 1,5 = 60<br>Résultat : 60 m³ — soit 60 000 litres ! — piège : 15,5 c'est l'addition`,en:`Step 1: V = L × l × h<br>Step 2: 10 × 4 = 40<br>Step 3: 40 × 1.5 = 60<br>Result: 60 m³ — that's 60,000 litres! — trap: 15.5 is addition`}},
];


})();
