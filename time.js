/* time.js — Leçon Les unités de temps (j, h, min, s) — système sexagésimal.
 * Pas de tableau à colonnes : conversions par ×24 / ×60 et ÷24 / ÷60.
 * Uses globals from cap.html: LANG, show, nav, tone, sndCorrect, sndWrong,
 * reactCorrect, reactWrong, speak. */
(function(){
'use strict';

const TS = {
  timeLesson: {ar:'⏱️ وحدات الزمن', fr:'⏱️ Les unités de temps', en:'⏱️ Time units'},
  timeSub:    {ar:'يوم • ساعة • دقيقة • ثانية — نظام ستيني', fr:'jour • heure • minute • seconde — système sexagésimal', en:'day • hour • minute • second — sexagesimal system'},
  tTheory:    {ar:'📖 الدرس', fr:'📖 Théorie', en:'📖 Theory'},
  tEx:        {ar:'📝 الأمثلة', fr:'📝 Exemples', en:'📝 Examples'},
  tExer:      {ar:'✏️ التمارين', fr:'✏️ Exercices', en:'✏️ Exercises'},
  tCheck:     {ar:'تحقق', fr:'Vérifier', en:'Check'},
  tNext:      {ar:'التالي', fr:'Suivant', en:'Next'},
  tClear:     {ar:'مسح', fr:'Effacer', en:'Clear'},
  tCorrect:   {ar:'صحيح!', fr:'Correct !', en:'Correct!'},
  tWrong:     {ar:'خطأ', fr:'Faux', en:'Wrong'},
  tResult:    {ar:'النتيجة', fr:'Résultat', en:'Result'},
  tScore:     {ar:'النقاط', fr:'Score', en:'Score'},
  tWriteFirst:{ar:'اكتب جواباً أولاً', fr:'Écris d’abord une réponse', en:'Write an answer first'},
  tConvInstr: {ar:'حوّل إلى الوحدة المطلوبة:', fr:'Convertir dans l’unité demandée :', en:'Convert to the requested unit:'},
  tChain:     {ar:'سلسلة التحويل', fr:'Chaîne de conversion', en:'Conversion chain'},
};
function TC(k){ return (TS[k] && TS[k][LANG]) || k; }
function LTR2(inner){ return '<span dir="ltr" style="unicode-bidi:isolate;display:inline-block">'+inner+'</span>'; }
function fmtT(x){
  const r = Math.round(x*1e6)/1e6;
  return String(r).replace('.', ',');
}

/* conversion facts: factor between adjacent units */
const CHAIN = [
  {u:'j',   fr:'jour',    ar:'يوم',    en:'day',    down:24, to:'h'},
  {u:'h',   fr:'heure',   ar:'ساعة',   en:'hour',   down:60, to:'min'},
  {u:'min', fr:'minute',  ar:'دقيقة',  en:'minute', down:60, to:'s'},
  {u:'s',   fr:'seconde', ar:'ثانية',  en:'second', down:null, to:null},
];
const IDX = {j:0, h:1, min:2, s:3};

function convFactor(from, to){
  // returns {factor, steps:[{f, unit pairs}]}
  const a = IDX[from], b = IDX[to];
  if(a === b) return {factor:1, legs:[]};
  let factor = 1; const legs = [];
  if(a < b){
    for(let i=a; i<b; i++){ factor *= CHAIN[i].down; legs.push({from:CHAIN[i].u, to:CHAIN[i+1].u, mult:CHAIN[i].down}); }
  } else {
    for(let i=a; i>b; i--){ factor /= CHAIN[i-1].down; legs.push({from:CHAIN[i].u, to:CHAIN[i-1].u, div:CHAIN[i-1].down}); }
  }
  return {factor, legs};
}

function explTime(v, from, to){
  const {factor, legs} = convFactor(from, to);
  const res = v * factor;
  const vs = fmtT(v), rs = fmtT(res);
  const LRI='\u2066', PDI='\u2069';
  const eq = `${vs} ${from} = ${rs} ${to}`;
  let frSteps='', arSteps='', enSteps='';
  if(legs.length){
    const frL=[], arL=[], enL=[];
    legs.forEach(l=>{
      if(l.mult){
        frL.push(`${l.from} → ${l.to} : × ${l.mult}`);
        enL.push(`${l.from} → ${l.to} : × ${l.mult}`);
        arL.push(`${LRI}${l.from} → ${l.to} : × ${l.mult}${PDI}`);
      } else {
        frL.push(`${l.from} → ${l.to} : ÷ ${l.div}`);
        enL.push(`${l.from} → ${l.to} : ÷ ${l.div}`);
        arL.push(`${LRI}${l.from} → ${l.to} : ÷ ${l.div}${PDI}`);
      }
    });
    const opSym = IDX[from] < IDX[to] ? '×' : '÷';
    const opVal = IDX[from] < IDX[to] ? factor : (1/factor);
    frSteps = `On sait que ${frL.join(' et ')}. Donc ${vs} ${from} = ${vs} ${opSym} ${fmtT(opVal)} = ${rs} ${to}.`;
    enSteps = `We know that ${enL.join(' and ')}. So ${vs} ${from} = ${vs} ${opSym} ${fmtT(opVal)} = ${rs} ${to}.`;
    arSteps = `نعلم أن ${arL.join(' و')}. إذن ${LRI}${vs} ${from} = ${vs} ${opSym} ${fmtT(opVal)} = ${rs} ${to}${PDI}.`;
  } else {
    frSteps = enSteps = arSteps = '';
  }
  return {
    fr: `${eq}. ${frSteps}`,
    ar: `${LRI}${eq}.${PDI} ${arSteps}`,
    en: `${eq}. ${enSteps}`,
    res, eq
  };
}


/* hint: the basic conversion fact(s) + direction rule, never the answer */
function hintFor(v, from, to){
  const LRI='\u2066', PDI='\u2069';
  const a = IDX[from], b = IDX[to];
  const facts = [];
  if(a < b){ for(let i=a; i<b; i++) facts.push(`1 ${CHAIN[i].u} = ${CHAIN[i].down} ${CHAIN[i+1].u}`); }
  else { for(let i=a; i>b; i--) facts.push(`1 ${CHAIN[i-1].u} = ${CHAIN[i-1].down} ${CHAIN[i].u}`); }
  const factStr = facts.join('  •  ');
  const factAr = facts.map(f=>`${LRI}${f}${PDI}`).join('  •  ');
  const down = a < b;
  return {
    fr: `💡 Rappel : ${factStr}. Vers l'unité plus ${down?'petite':'grande'} : on ${down?'multiplie':'divise'}.`,
    ar: `💡 تذكير: ${factAr} — نحو الوحدة ${down?'الأصغر':'الأكبر'}: ${down?'نضرب':'نقسم'}.`,
    en: `💡 Reminder: ${factStr}. To the ${down?'smaller':'bigger'} unit: ${down?'multiply':'divide'}.`
  };
}
function hintCompound(){
  return {
    fr: `💡 Convertis chaque partie dans l'unité demandée, puis additionne les résultats.`,
    ar: `💡 حوّل كل جزء إلى الوحدة المطلوبة، ثم اجمع النواتج.`,
    en: `💡 Convert each part to the requested unit, then add the results.`
  };
}

/* ---- build the example bank (~70 items) ---- */
function buildBank(){
  const bank = [];
  const push = (v,f,t,compoundPb)=>{ bank.push({v, from:f, to:t, pb: compoundPb || `${fmtT(v)} ${f}`}); };
  // adjacent simple — integers
  [[2,'h','min'],[3,'h','min'],[5,'h','min'],[4,'min','s'],[6,'min','s'],[10,'min','s'],
   [2,'j','h'],[3,'j','h'],[120,'min','h'],[180,'min','h'],[240,'min','h'],[300,'s','min'],
   [600,'s','min'],[120,'s','min'],[48,'h','j'],[72,'h','j'],[96,'h','j']].forEach(x=>push(...x));
  // decimals
  [[1.5,'h','min'],[2.5,'h','min'],[0.5,'h','min'],[3.5,'h','min'],[1.5,'min','s'],[2.5,'min','s'],
   [0.5,'min','s'],[1.5,'j','h'],[2.5,'j','h'],[90,'min','h'],[150,'min','h'],[30,'s','min'],
   [90,'s','min'],[45,'s','min'],[36,'h','j'],[12,'h','j'],[30,'min','h'],[15,'min','h']].forEach(x=>push(...x));
  // two-step conversions
  [[1,'h','s'],[2,'h','s'],[0.5,'h','s'],[1,'j','min'],[3600,'s','h'],[7200,'s','h'],[1800,'s','h']].forEach(x=>push(...x));
  // compound input problems — decomposed explanations
  const compounds = [
    {pb:'1 h 30 min', parts:[['1','h',60],['30','min',30]], to:'min'},
    {pb:'2 h 15 min', parts:[['2','h',120],['15','min',15]], to:'min'},
    {pb:'1 h 20 min', parts:[['1','h',60],['20','min',20]], to:'min'},
    {pb:'3 h 45 min', parts:[['3','h',180],['45','min',45]], to:'min'},
    {pb:'1 min 30 s', parts:[['1','min',60],['30','s',30]], to:'s'},
    {pb:'2 min 30 s', parts:[['2','min',120],['30','s',30]], to:'s'},
    {pb:'1 j 12 h', parts:[['1','j',24],['12','h',12]], to:'h'},
    {pb:'2 h 30 min', parts:[['2','h',120],['30','min',30]], to:'min'},
    {pb:'5 min 20 s', parts:[['5','min',300],['20','s',20]], to:'s'},
    {pb:'1 h 45 min', parts:[['1','h',60],['45','min',45]], to:'min'},
  ];
  compounds.forEach(c=>{
    const total = c.parts.reduce((a,p)=>a+p[2], 0);
    const LRI='\u2066', PDI='\u2069';
    const sumStr = c.parts.map(p=>String(p[2])).join(' + ');
    const convStr = c.parts.map(p=>`${p[0]} ${p[1]} = ${p[2]} ${c.to}`).join(' ; ');
    const expl = {
      fr: `${c.pb} = ${total} ${c.to}. Méthode : on convertit chaque partie — ${convStr} — puis on additionne : ${sumStr} = ${total} ${c.to}.`,
      ar: `${LRI}${c.pb} = ${total} ${c.to}.${PDI} الطريقة: نحوّل كل جزء — ${LRI}${convStr}${PDI} — ثم نجمع: ${LRI}${sumStr} = ${total} ${c.to}${PDI}.`,
      en: `${c.pb} = ${total} ${c.to}. Method: convert each part — ${convStr} — then add: ${sumStr} = ${total} ${c.to}.`,
      res: total, eq: `${c.pb} = ${total} ${c.to}`
    };
    bank.push({v: total/c.parts.length, from:c.parts[0][1], to:c.to, pb:c.pb, compound:true, customExpl:expl, fixedRes:total});
  });
  return bank;
}
const BANK = buildBank();
// precompute explanations once
BANK.forEach(b=>{
  if(b.customExpl){ b.expl = b.customExpl; b.ans = fmtT(b.fixedRes); }
  else { b.expl = explTime(b.v, b.from, b.to); b.ans = fmtT(b.expl.res); }
  b.hint = b.compound ? hintCompound() : hintFor(b.v, b.from, b.to);
});

/* ---------- theory ---------- */
window.viewTimeTheory = function(){
  const u = CHAIN;
  const chain = u.map(x=>x.u).join('  ');
  const LRI='\u2066', PDI='\u2069';
  const txt = {
    ar: `<b>⏱️ وحدات الزمن</b><br><br>الزمن لا يتبع النظام العشري — لا يوجد جدول أعمدة! بل نظام ستيني:<br><br>
    <b>📐 القاعدة الذهبية:</b><br>
    • ${LTR2('1 j = 24 h')} — اليوم فيه 24 ساعة<br>
    • ${LTR2('1 h = 60 min')} — الساعة فيها 60 دقيقة<br>
    • ${LTR2('1 min = 60 s')} — الدقيقة فيها 60 ثانية<br><br>
    <b>➡️ نحو الوحدة الأصغر (نزولاً): نضرب</b> — مثال: ${LTR2('2 h = 2 × 60 = 120 min')}<br>
    <b>⬅️ نحو الوحدة الأكبر (صعوداً): نقسم</b> — مثال: ${LTR2('180 min = 180 ÷ 60 = 3 h')}<br><br>
    <b>🔢 خطوتان؟ اضرب مرتين:</b> ${LTR2('1 h = 60 min = 3600 s')} — أي ${LTR2('× 60 × 60')}`,
    fr: `<b>⏱️ Les unités de temps</b><br><br>Le temps ne suit pas le système décimal — pas de tableau à colonnes ! C'est le système sexagésimal :<br><br>
    <b>📐 Règle d'or :</b><br>
    • 1 j = 24 h — un jour a 24 heures<br>
    • 1 h = 60 min — une heure a 60 minutes<br>
    • 1 min = 60 s — une minute a 60 secondes<br><br>
    <b>➡️ Vers l'unité plus petite : on multiplie</b> — ex. : 2 h = 2 × 60 = 120 min<br>
    <b>⬅️ Vers l'unité plus grande : on divise</b> — ex. : 180 min = 180 ÷ 60 = 3 h<br><br>
    <b>🔢 Deux étapes ? Multiplie deux fois :</b> 1 h = 60 min = 3600 s — donc × 60 × 60`,
    en: `<b>⏱️ Time units</b><br><br>Time does not follow the decimal system — no column table! It is the sexagesimal system:<br><br>
    <b>📐 Golden rule:</b><br>
    • 1 j = 24 h — a day has 24 hours<br>
    • 1 h = 60 min — an hour has 60 minutes<br>
    • 1 min = 60 s — a minute has 60 seconds<br><br>
    <b>➡️ To the smaller unit: multiply</b> — e.g. 2 h = 2 × 60 = 120 min<br>
    <b>⬅️ To the bigger unit: divide</b> — e.g. 180 min = 180 ÷ 60 = 3 h<br><br>
    <b>🔢 Two steps? Multiply twice:</b> 1 h = 60 min = 3600 s — so × 60 × 60`
  };
  show(`
   <div class="card">
     <div style="text-align:center;font-size:1.1rem;margin-bottom:10px" dir="ltr">
       <b>j</b> —×24→ <b>h</b> —×60→ <b>min</b> —×60→ <b>s</b>
     </div>
     <div style="text-align:center;font-size:.85rem;color:var(--text2);margin-bottom:12px" dir="ltr">
       ←÷24— ←÷60— ←÷60—
     </div>
     <div class="${LANG==='ar'?'ar-t':'fr-t'}" style="${LANG==='ar'?'':'direction:ltr;text-align:left'}">${txt[LANG]}</div>
   </div>`);
};

/* ---------- examples ---------- */
window.viewTimeExamples = function(){
  let html = `<div class="card" style="font-size:.85rem;color:var(--text2)">📝 ${BANK.length} ${LANG==='ar'?'مثالاً':LANG==='fr'?'exemples':'examples'}</div>`;
  BANK.forEach((b,i)=>{
    html += `<div class="ex-item">
      <div class="ex-q" dir="ltr">${i+1}. ${b.pb} = <span style="color:var(--green)">${b.ans} ${b.to}</span>
        <button class="spk" onclick="speakTimeEx(${i})">🔊</button></div>
      <div class="expl">
        <div class="fr-t"><span class="fl" onclick="speakTimeLang(${i},'fr')">🇫🇷</span> ${b.expl.fr}</div>
        <div class="ar-l" style="font-size:.85rem;line-height:1.7"><span class="fl" onclick="speakTimeLang(${i},'ar')">🇸🇾</span> ${arTimeHTML(b.expl.ar)}</div>
        <div class="en-t"><span class="fl" onclick="speakTimeLang(${i},'en')">🇬🇧</span> ${b.expl.en}</div>
      </div>
    </div>`;
  });
  show(html);
};
function arTimeHTML(ar){
  const m = ar.match(/^\u2066([^\u2069]*)\u2069\s*/);
  let rest = ar, eq = '';
  if(m){ eq = m[1]; rest = ar.slice(m[0].length); }
  rest = rest.replace(/\u2066([^\u2069]*)\u2069/g, '<span dir="ltr" style="unicode-bidi:isolate;display:inline-block">$1</span>');
  const eqHtml = eq ? '<div dir="ltr" style="text-align:left;font-weight:600;margin-bottom:2px">'+eq+'</div>' : '';
  return eqHtml + '<div>'+rest+'</div>';
}
window.speakTimeEx = function(i){ speak(BANK[i].expl.fr, 'fr'); };
window.speakTimeLang = function(i, lang){
  const txt = BANK[i].expl[lang].replace(/[\u2066\u2069]/g,'');
  speak(txt, lang);
};

/* ---------- exercise ---------- */
let tex = null;
window.startTimeExercise = function(){
  const shuffled = [...BANK].sort(()=>Math.random()-0.5).slice(0,10);
  tex = {qs:shuffled, idx:0, score:0, input:'', answered:false, results:[], fb:'', fbCls:'', showHint:false};
  renderTimeQ();
};
window.renderTimeQ = function(){
  const s = tex; if(!s) return;
  const q = s.qs[s.idx];
  let fb = '';
  if(s.fb) fb = `<div class="fb ${s.fbCls}">${s.fb}</div>`;
  show(`
   <div class="qbar"><span>${LANG==='ar'?'سؤال':'Question'} ${s.idx+1} / ${s.qs.length}</span><span>${TC('tScore')}: ${s.score}</span></div>
   <div class="card">
     <div style="text-align:center;font-size:.9rem;color:var(--text2);direction:ltr">${TC('tConvInstr')}</div>
     <div class="qtext">${q.pb} = …… ${q.to}</div>
     <div dir="ltr" style="background:#020617;border:2px solid var(--accent);border-radius:12px;padding:14px;text-align:center;font-size:1.5rem;font-weight:800;min-height:60px;color:#f8fafc;margin-bottom:10px">
       ${s.input || '<span style="color:var(--line)">?</span>'} <span style="color:var(--accent)">${q.to}</span>
     </div>
     <div class="keypad">
       ${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="key" onclick="timeDigit(${n})">${n}</button>`).join('')}
       <button class="key" onclick="timeDigit(0)">0</button>
       <button class="key" onclick="timeComma()">,</button>
       <button class="key action" onclick="timeBack()">⌫</button>
       <button class="key action" onclick="timeClearAll()">${TC('tClear')}</button>
       <button class="key help" onclick="timeHint()">💡</button>
       <button class="key go" style="grid-column:span 2" onclick="timeCheck()">${TC('tCheck')}</button>
     </div>
     ${s.showHint ? `<div class="fb helpb">${q.hint[LANG]}</div>` : ''}
     ${fb}
     ${s.answered ? `<button class="bigbtn next" onclick="timeNext()">${s.idx+1 < s.qs.length ? TC('tNext') : TC('tResult')}</button>` : ''}
   </div>`);
};
window.timeDigit = function(d){
  if(tex.answered) return;
  if(typeof tone==='function') tone(660, 0, 0.03, 'sine', 0.06);
  if(tex.input.replace(/[.,]/,'').length < 7) tex.input += String(d);
  renderTimeQ();
};
window.timeComma = function(){
  if(tex.answered) return;
  if(!tex.input.includes(',')) tex.input += (tex.input==='' ? '0,' : ',');
  renderTimeQ();
};
window.timeBack = function(){ if(!tex.answered){ tex.input = tex.input.slice(0,-1); renderTimeQ(); } };
window.timeClearAll = function(){ if(!tex.answered){ tex.input=''; renderTimeQ(); } };
window.timeHint = function(){
  if(tex.answered) return;
  tex.showHint = !tex.showHint;
  renderTimeQ();
};
window.timeCheck = function(){
  const s = tex; if(!s || s.answered) return;
  const q = s.qs[s.idx];
  if(!s.input){ s.fb = TC('tWriteFirst'); s.fbCls='warn'; renderTimeQ(); return; }
  const userVal = parseFloat(s.input.replace(',','.'));
  const expect = q.expl.res;
  const ansLine = `${q.pb} = <b dir="ltr" style="unicode-bidi:isolate;display:inline-block">${q.ans} ${q.to}</b>`;
  const explLine = LANG==='ar' ? arTimeHTML(q.expl.ar) : q.expl[LANG];
  s.answered = true;
  if(Math.abs(userVal - expect) < 1e-6){
    s.score++;
    s.results.push({q, ok:true});
    s.fb = `✅ <b>${TC('tCorrect')}</b><br>${ansLine}<br><span style="font-size:.85rem">${explLine}</span>`;
    s.fbCls = 'ok';
    if(typeof reactCorrect==='function') reactCorrect();
  } else {
    s.results.push({q, ok:false});
    s.fb = `❌ ${TC('tWrong')}<br>${LANG==='ar'?'الصحيح':LANG==='fr'?'La bonne réponse':'Correct answer'}: ${ansLine}<br><span style="font-size:.85rem">${explLine}</span>`;
    s.fbCls = 'bad';
    if(typeof reactWrong==='function') reactWrong();
  }
  renderTimeQ();
};
window.timeNext = function(){
  const s = tex;
  if(s.idx+1 < s.qs.length){
    s.idx++; s.input=''; s.answered=false; s.fb=''; s.fbCls=''; s.showHint=false;
    renderTimeQ();
  } else {
    const wrong = s.results.filter(r=>!r.ok);
    let html = `<div class="card" style="text-align:center"><div style="font-size:2rem">${s.score>=8?'🏆':s.score>=5?'💪':'📖'}</div>
      <div style="font-size:1.3rem;font-weight:800;margin:8px 0">${s.score} / ${s.qs.length}</div></div>`;
    if(wrong.length){
      html += `<div class="card"><b>${LANG==='ar'?'راجع أخطاءك':LANG==='fr'?'Revois tes erreurs':'Review your mistakes'}</b>` +
        wrong.map(r=>`<div dir="ltr" style="padding:4px 0;border-bottom:1px solid var(--line);font-size:.9rem">${r.q.pb} = <b style="color:var(--green)">${r.q.ans} ${r.q.to}</b></div>`).join('')+'</div>';
    }
    html += `<button class="bigbtn" onclick="startTimeExercise()">${LANG==='ar'?'🔄 جولة جديدة':LANG==='fr'?'🔄 Nouvelle partie':'🔄 New round'}</button>`;
    show(html);
  }
};

/* ---------- lesson menu ---------- */
window.viewTimeMenu = function(){
  show(`
   <div class="lesson" onclick="nav(viewTimeTheory,[],'📖 ${TC('timeLesson')}')">
     <div class="lt">📖 ${TC('tTheory')}</div><div class="ls">${LANG==='ar'?'القاعدة الذهبية والسلسلة':LANG==='fr'?'La règle d’or et la chaîne':'Golden rule and chain'}</div>
   </div>
   <div class="lesson" onclick="nav(viewTimeExamples,[],'📝 ${TC('timeLesson')}')">
     <div class="lt">📝 ${TC('tEx')}</div><div class="ls">${BANK.length} ${LANG==='ar'?'مثالاً مشروحاً بثلاث لغات':LANG==='fr'?'exemples expliqués en trois langues':'examples explained in three languages'}</div>
   </div>
   <div class="lesson" onclick="nav(startTimeExercise,[],'✏️ ${TC('timeLesson')}')">
     <div class="lt">✏️ ${TC('tExer')}</div><div class="ls">${LANG==='ar'?'10 أسئلة في الجولة مع التصحيح':LANG==='fr'?'10 questions par partie avec correction':'10 questions per round with feedback'}</div>
   </div>`);
};
})();
