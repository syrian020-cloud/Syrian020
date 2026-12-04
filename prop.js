/* prop.js — Leçon Proportionnalité (CAP) — théorie, exemples, quiz, exercices.
 * Uses globals: LANG, show, nav, tone, reactCorrect, reactWrong, speak. */
(function(){
'use strict';

const PS = {
  propLesson: {ar:'📊 التناسبية', fr:'📊 Proportionnalité', en:'📊 Proportionality'},
  pTheory:    {ar:'📖 الدرس', fr:'📖 Théorie', en:'📖 Theory'},
  pVocab:     {ar:'📇 المفردات', fr:'📇 Vocabulaire', en:'📇 Vocabulary'},
  pEx:        {ar:'📝 الأمثلة', fr:'📝 Exemples', en:'📝 Examples'},
  pQuiz:      {ar:'🎯 اختبار CAP', fr:'🎯 Quiz CAP', en:'🎯 CAP Quiz'},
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
  const sec = [];
  const H = (emoji, t)=>`<div style="font-weight:800;color:var(--gold);margin:14px 0 6px;font-size:1rem">${emoji} ${t}</div>`;
  const tr = (fr,ar,en)=>{
    if(LANG==='ar') return `<div class="ar-t" style="font-size:.92rem">${ar}</div><div class="fr-t" style="font-size:.82rem">${fr}</div><div class="en-t" style="font-size:.78rem">${en}</div>`;
    if(LANG==='fr') return `<div class="fr-t">${fr}</div><div class="ar-l" style="font-size:.82rem">${ar}</div><div class="en-t" style="font-size:.78rem">${en}</div>`;
    return `<div class="en-t" style="font-size:.92rem;color:var(--text-primary)">${en}</div><div class="fr-t" style="font-size:.82rem">${fr}</div><div class="ar-l" style="font-size:.78rem">${ar}</div>`;
  };
  const table = (rows, h1, h2)=>{
    return `<table class="mini" style="margin:6px 0"><tr><th>${h1}</th><th>${h2}</th></tr>` +
      rows.map(r=>`<tr><td dir="ltr">${r[0]}</td><td dir="ltr">${r[1]}</td></tr>`).join('') + '</table>';
  };

  let html = '<div class="card">';
  // 1. concept
  html += H('1️⃣', LANG==='ar'?'مفهوم التناسبية':LANG==='fr'?'La proportionnalité':'Proportionality');
  html += tr('La proportionnalité est une relation entre deux grandeurs qui évoluent dans le même rapport.',
             'التناسبية هي علاقة بين كميتين تتغيران بالنسبة نفسها.',
             'Proportionality is a relationship between two quantities that change at the same rate.');
  html += `<div style="font-size:.85rem;color:var(--text2);margin-top:6px">${LANG==='ar'?'مثال: سعر الكيلو تفاح 2,20 €':LANG==='fr'?'Exemple : 1 kg de pommes = 2,20 €':'Example: 1 kg of apples = €2.20'}</div>`;
  html += table([['1 kg','2,20 €'],['2 kg','4,40 €'],['3 kg','6,60 €'],['4 kg','8,80 €']], LANG==='ar'?'الكمية':'Quantité', LANG==='ar'?'السعر':'Prix');
  html += tr('Plus on achète de pommes, plus le prix augmente.',
             'كلما اشترينا تفاحاً أكثر، ارتفع السعر.',
             'The more apples we buy, the higher the price.');

  // 2. coefficient
  html += H('2️⃣', LANG==='ar'?'معامل التناسب':'Coefficient de proportionnalité');
  html += tr("Le coefficient de proportionnalité est le nombre par lequel on multiplie une valeur pour obtenir l'autre.",
             'معامل التناسب هو العدد الذي نضرب به قيمة للحصول على القيمة الأخرى.',
             'The coefficient of proportionality is the number we multiply by to get the other value.');
  html += `<div dir="ltr" style="background:var(--card2);border-radius:10px;padding:10px;margin:6px 0;text-align:center;font-size:.95rem">3 kg × 2,20 € = <b style="color:var(--green)">6,60 €</b></div>`;

  // 3. produit en croix
  html += H('3️⃣', LANG==='ar'?'الضرب التبادلي':'Produit en croix');
  html += tr('Le produit en croix permet de calculer une valeur inconnue dans un tableau de proportionnalité.',
             'الضرب التبادلي يسمح بحساب قيمة مجهولة في جدول التناسبية.',
             'Cross multiplication helps calculate an unknown value in a proportionality table.');
  html += table([['2 kg','4 €'],['5 kg','X']], LANG==='ar'?'الكمية':'Quantité', LANG==='ar'?'السعر':'Prix');
  html += `<div dir="ltr" style="background:var(--card2);border-radius:10px;padding:10px;margin:6px 0;text-align:center;font-size:.95rem">X = (5 × 4) ÷ 2 = 20 ÷ 2 = <b style="color:var(--green)">10 €</b></div>`;
  html += tr('Le prix de 5 kg est de 10 euros.', 'سعر 5 كيلو هو 10 يورو.', 'The price of 5 kg is 10 euros.');

  // 4. pourcentages
  html += H('4️⃣', LANG==='ar'?'النسب المئوية':'Les pourcentages');
  html += tr('Un pourcentage représente une proportion sur 100.',
             'النسبة المئوية تعني جزءاً من مئة.',
             'A percentage represents a proportion out of 100.');
  html += `<div style="font-size:.85rem;color:var(--text2);margin-top:6px">${LANG==='ar'?'مثال: تخفيض 20% على منتج سعره 50 €':LANG==='fr'?'Exemple : réduction de 20 % sur un article à 50 €':'Example: 20% discount on a €50 item'}</div>`;
  html += `<div dir="ltr" style="background:var(--card2);border-radius:10px;padding:10px;margin:6px 0;text-align:center;font-size:.95rem">50 × 20/100 = 10 € → 50 − 10 = <b style="color:var(--green)">40 €</b></div>`;

  // 5. coefficient multiplicateur
  html += H('5️⃣', LANG==='ar'?'المعامل الضربي':'Coefficient multiplicateur');
  html += tr('Pour une augmentation de 20 %, on multiplie par 1,20. Pour une réduction de 20 %, on multiplie par 0,80.',
             'عند زيادة 20% نضرب في 1,20. وعند تخفيض 20% نضرب في 0,80.',
             'For a 20% increase, multiply by 1.20. For a 20% discount, multiply by 0.80.');
  html += table([['+10 %','× 1,10'],['+20 %','× 1,20'],['−10 %','× 0,90'],['−20 %','× 0,80']],
    LANG==='ar'?'التغيير':'Variation', LANG==='ar'?'المعامل':'Coefficient');

  // 6. vitesse
  html += H('6️⃣', LANG==='ar'?'السرعة والمسافة والزمن':'Vitesse, distance et temps');
  html += tr('La vitesse correspond à la distance parcourue pendant un temps donné.',
             'السرعة هي المسافة المقطوعة خلال زمن معين.',
             'Speed is the distance travelled during a given time.');
  html += `<div dir="ltr" style="background:var(--card2);border-radius:10px;padding:10px;margin:6px 0;font-size:.92rem;line-height:1.9">
    Distance = Vitesse × Temps<br>Vitesse = Distance ÷ Temps<br>Temps = Distance ÷ Vitesse</div>`;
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
];
window.viewPropVocab = function(){
  let html = `<div class="card" style="font-size:.85rem;color:var(--text2)">📇 ${VOCAB.length} ${LANG==='ar'?'مصطلحاً للامتحان':LANG==='fr'?'termes pour le CAP':'terms for the CAP'} — 🇫🇷🔊</div>`;
  VOCAB.forEach((v,i)=>{
    html += `<div class="ex-item" style="padding:10px">
      <div class="fr-t" style="font-size:1rem;color:var(--text-primary)"><span class="fl" onclick="speak('${v[0].replace(/'/g,"\\'")}','fr')">🇫🇷</span> <b>${v[0]}</b></div>
      <div class="ar-l" style="font-size:.88rem">🇸🇾 ${v[1]}</div>
      <div class="en-t">🇬🇧 ${v[2]}</div>
    </div>`;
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
let quiz = null;
window.startPropQuiz = function(){
  quiz = {qs:[...QUIZ].sort(()=>Math.random()-0.5), idx:0, score:0, answered:false, fb:'', fbCls:'', results:[]};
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
    return `<button class="${cls}" style="width:100%;margin-bottom:8px;padding:13px;font-size:1rem;${s.answered&&i===q.correct?'border-color:var(--green);background:#052e16':''}${s.answered&&i===s.picked&&i!==q.correct?';border-color:var(--red);background:#450a0a':''}" onclick="quizPick(${i})" ${s.answered?'disabled':''}>${o}</button>`;
  }).join('');
  let fb = '';
  if(s.fb) fb = `<div class="fb ${s.fbCls}">${s.fb}</div>`;
  show(`
   <div class="qbar"><span>${LANG==='ar'?'سؤال':'Question'} ${s.idx+1} / ${s.qs.length}</span><span>${PC('pScore')}: ${s.score}</span></div>
   <div class="card">
     <div style="font-size:1.05rem;line-height:1.7;margin-bottom:14px">${q.q[LANG]}</div>
     ${optsHtml}
     ${fb}
     ${s.answered ? `<button class="bigbtn next" onclick="quizNext()">${s.idx+1 < s.qs.length ? PC('pNext') : PC('pResult')}</button>` : ''}
   </div>`);
};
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
};
window.quizNext = function(){
  const s = quiz;
  if(s.idx+1 < s.qs.length){
    s.idx++; s.answered=false; s.fb=''; s.fbCls=''; s.picked=-1;
    renderQuizQ();
  } else {
    const wrong = s.results.filter(r=>!r.ok);
    let html = `<div class="card" style="text-align:center"><div style="font-size:2rem">${s.score>=5?'🏆':s.score>=3?'💪':'📖'}</div>
      <div style="font-size:1.3rem;font-weight:800;margin:8px 0">${s.score} / ${s.qs.length}</div></div>`;
    if(wrong.length){
      html += `<div class="card"><b>${LANG==='ar'?'راجع أخطاءك':LANG==='fr'?'Revois tes erreurs':'Review your mistakes'}</b>` +
        wrong.map(r=>`<div style="padding:4px 0;border-bottom:1px solid var(--line);font-size:.85rem">${r.q.q[LANG]}<br><span style="color:var(--green)" dir="ltr">${r.q.opts[r.q.correct]}</span></div>`).join('')+'</div>';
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
window.viewPropMenu = function(){
  show(`
   <div class="lesson" onclick="nav(viewPropTheory,[],'📖 ${PC('propLesson')}')">
     <div class="lt">📖 ${PC('pTheory')}</div><div class="ls">${LANG==='ar'?'سبعة أقسام كاملة للامتحان':LANG==='fr'?'Sept sections complètes pour le CAP':'Seven complete sections for the CAP'}</div>
   </div>
   <div class="lesson" onclick="nav(viewPropVocab,[],'📇 ${PC('propLesson')}')">
     <div class="lt">📇 ${PC('pVocab')}</div><div class="ls">${VOCAB.length} ${LANG==='ar'?'مصطلحاً فرنسياً للامتحان':LANG==='fr'?'termes français pour l’examen':'French exam terms'}</div>
   </div>
   <div class="lesson" onclick="nav(viewPropExamples,[],'📝 ${PC('propLesson')}')">
     <div class="lt">📝 ${PC('pEx')}</div><div class="ls">${PBANK.length} ${LANG==='ar'?'مثالاً مشروحاً':LANG==='fr'?'exemples expliqués':'explained examples'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropQuiz,[],'🎯 ${PC('propLesson')}')">
     <div class="lt">🎯 ${PC('pQuiz')}</div><div class="ls">${LANG==='ar'?'أسئلة اختيار من متعدد بنمط الامتحان':LANG==='fr'?'QCM dans le style de l’examen':'MCQ in exam style'}</div>
   </div>
   <div class="lesson" onclick="nav(startPropCalc,[],'✏️ ${PC('propLesson')}')">
     <div class="lt">✏️ ${PC('pCalc')}</div><div class="ls">${LANG==='ar'?'10 أسئلة حسابية في الجولة':LANG==='fr'?'10 calculs par partie':'10 calculations per round'}</div>
   </div>`);
};
})();
