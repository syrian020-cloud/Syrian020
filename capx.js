/* capx.js — capacité extras: containers game, vocab, CAP quiz */
(function(){
'use strict';

function CX(k){
  const d = {
    cxCont:{fr:'Les récipients',ar:'الأوعية الحقيقية',en:'Real containers'},
    cxContSub:{fr:'Choisis la capacité adaptée',ar:'اختر السعة المناسبة لكل وعاء',en:'Choose the right capacity'},
    cxVocab:{fr:'Vocabulaire',ar:'المفردات',en:'Vocabulary'},
    cxVocabSub:{fr:'29 mots clés du cours',ar:'29 كلمة أساسية في الدرس',en:'29 key lesson words'},
    cxQuiz:{fr:'Teste-toi',ar:'اختبر نفسك',en:'Test yourself'},
    cxQuizSub:{fr:'Quiz CAP — 5 questions',ar:'اختبار CAP — 5 أسئلة',en:'CAP quiz — 5 questions'},
    cxScore:{fr:'Score',ar:'النقاط',en:'Score'},
    cxNext:{fr:'Suivant',ar:'التالي',en:'Next'},
    cxResult:{fr:'Résultat',ar:'النتيجة',en:'Result'},
  };
  return (d[k] && d[k][LANG]) || k;
}

/* ---------- vocabulary (23 words) ---------- */
const VOCAB = [
 ['Capacité','Capacity','سعة'],['Unité','Unit','وحدة'],['Conversion','Conversion','تحويل'],
 ['Tableau','Table','جدول'],['Colonne','Column','عمود'],['Chiffre','Digit','رقم'],
 ['Nombre','Number','عدد'],['Virgule','Decimal point','فاصلة عشرية'],['Zéro','Zero','صفر'],
 ['Ajouter','Add','يضيف'],['Multiplier','Multiply','يضرب'],['Diviser','Divide','يقسم'],
 ['À droite','To the right','إلى اليمين'],['À gauche','To the left','إلى اليسار'],
 ['Récipient','Container','وعاء'],['Bouteille','Bottle','زجاجة'],['Canette','Can','علبة'],
 ['Réservoir','Tank','خزان'],['Essence','Gasoline','بنزين'],['Baignoire','Bathtub','حوض استحمام'],
 ['Verre','Glass','كأس'],['Lait','Milk','حليب'],['Soda','Soda','مشروب غازي'],
 ['Cuve','Tank / vat','خزان أو حوض تخزين'],['Stockage','Storage','تخزين'],['Vin','Wine','نبيذ'],
 ['Convertir','To convert','يحوّل'],['Unité de mesure','Unit of measurement','وحدة قياس'],['Résultat','Result','نتيجة']
];
window.viewCapVocab = function(){
  const rows = VOCAB.map((v,i)=>`
   <div style="display:flex;align-items:center;gap:8px;padding:7px 4px;border-bottom:1px solid var(--line)">
     <button class="spk" onclick="speak('${v[0].replace(/'/g,"\\'")}','fr')" style="flex:none">🇫🇷</button>
     <div style="flex:1;min-width:0">
       <div style="font-weight:700">${v[0]}</div>
       <div style="font-size:.8rem;color:var(--text2)">${v[1]} — ${v[2]}</div>
     </div>
   </div>`).join('');
  show(`<div class="card"><b>📇 ${CX('cxVocab')}</b></div><div class="card" style="padding:6px 12px">${rows}</div>`);
};

/* ---------- containers game ---------- */
const CONTAINERS = [
 {emoji:'🍼', fr:'Une bouteille de lait', ar:'زجاجة حليب', en:'A bottle of milk',
  correct:'1 L', options:['1 L','1 mL','1 kL'], expl:{fr:'Une bouteille de lait contient environ 1 litre.',ar:'زجاجة الحليب تسع لتراً واحداً تقريباً.',en:'A milk bottle holds about 1 liter.'}},
 {emoji:'🥤', fr:'Une canette de soda', ar:'علبة مشروب غازي', en:'A can of soda',
  correct:'330 mL', options:['330 mL','330 L','33 hL'], expl:{fr:'Une canette contient 330 mL = 33 cL.',ar:'العلبة تسع 330 مل = 33 سل.',en:'A can holds 330 mL = 33 cL.'}},
 {emoji:'🚗', fr:"Le réservoir d'essence d'une voiture", ar:'خزان وقود السيارة', en:'A car fuel tank',
  correct:'45 L', options:['45 L','4,5 L','450 L'], expl:{fr:'450 dL = 45 L. Un réservoir contient environ 45 litres.',ar:'450 dL = 45 L. خزان السيارة يسع نحو 45 لتراً.',en:'450 dL = 45 L. A tank holds about 45 liters.'}},
 {emoji:'🛁', fr:'Une baignoire', ar:'حوض الاستحمام', en:'A bathtub',
  correct:'200 L', options:['200 L','20 L','2 mL'], expl:{fr:'2 hL = 200 L. Une baignoire contient environ 200 litres.',ar:'2 hL = 200 L. حوض الاستحمام يسع نحو 200 لتر.',en:'2 hL = 200 L. A bathtub holds about 200 liters.'}},
 {emoji:'🍷', fr:'Une cuve de stockage pour le vin', ar:'خزان لتخزين النبيذ', en:'A wine storage tank',
  correct:'100 L', options:['100 L','100 mL','10 L'], expl:{fr:'1 hL = 100 L. Une cuve de stockage contient environ 1 hL.',ar:'1 hL = 100 L. خزان التخزين يسع نحو هكتولتر واحد.',en:'1 hL = 100 L. A storage vat holds about 1 hL.'}},
 {emoji:'🥛', fr:'Un verre ordinaire', ar:'كوب عادي', en:'An ordinary glass',
  correct:'25 cL', options:['25 cL','25 L','2,5 mL'], expl:{fr:'25 cL = 250 mL. Un verre contient environ 25 cL.',ar:'25 cL = 250 mL. الكوب العادي يسع نحو 25 سل.',en:'25 cL = 250 mL. A glass holds about 25 cL.'}}
];
let cg = null;
window.startCapContainers = function(){
  cg = { items:[...CONTAINERS].sort(()=>Math.random()-0.5).map(c=>({...c, opts:[...c.options].sort(()=>Math.random()-0.5)})), idx:0, score:0, answered:false, picked:null };
  renderCG();
};
function renderCG(){
  const s = cg; const c = s.items[s.idx];
  const opts = c.opts;
  const name = LANG==='ar'?c.ar:LANG==='fr'?c.fr:c.en;
  let html = `<div class="qbar"><span>${LANG==='ar'?'سؤال':'Question'} ${s.idx+1} / ${s.items.length}</span><span>${CX('cxScore')}: ${s.score}</span></div>
   <div class="card" style="text-align:center">
     <div style="font-size:3.4rem;margin:4px 0">${c.emoji}</div>
     <div style="font-weight:700;font-size:1.05rem;margin-bottom:12px">${name}</div>
     ${opts.map(o=>{
       let cls = 'pick';
       if(s.answered){
         if(o===c.correct) cls += ' ok';
         else if(o===s.picked) cls += ' bad';
       }
       return `<button class="${cls}" style="display:block;width:100%;margin:7px 0;padding:13px;border-radius:12px;font-size:1.05rem;font-weight:700" ${s.answered?'disabled':''} onclick="cgPick('${o.replace(/'/g,"\\'")}')">${o}</button>`;
     }).join('')}
     ${s.answered?`<div class="fb ${s.items[s.idx].__ok?'ok':'bad'}" style="margin-top:10px">${s.items[s.idx].__ok?'✅':'❌'} <b dir="ltr">${c.correct}</b><br><span style="font-size:.85rem">${c.expl[LANG]}</span></div>
       <button class="bigbtn next" onclick="cgNext()">${s.idx+1<s.items.length?CX('cxNext'):CX('cxResult')}</button>`:''}
   </div>`;
  show(html);
}
window.cgPick = function(o){
  const s = cg; const c = s.items[s.idx];
  s.answered = true; s.picked = o;
  c.__ok = (o===c.correct);
  if(c.__ok){ s.score++; if(typeof reactCorrect==='function') reactCorrect(); }
  else if(typeof reactWrong==='function') reactWrong();
  renderCG();
};
window.cgNext = function(){
  const s = cg;
  if(s.idx+1 < s.items.length){ s.idx++; s.answered=false; s.picked=null; renderCG(); }
  else show(`<div class="card" style="text-align:center"><div style="font-size:2rem">${s.score>=4?'🏆':s.score>=3?'💪':'📖'}</div>
    <div style="font-size:1.3rem;font-weight:800;margin:8px 0">${s.score} / ${s.items.length}</div>
    <button class="bigbtn next" onclick="startCapContainers()">🔄</button></div>`);
};

/* ---------- CAP quiz (5 MCQ) ---------- */
const QUIZ = [
 {q:{fr:'Une bouteille de lait contient généralement :',ar:'زجاجة الحليب تسع عادةً:',en:'A milk bottle usually contains:'},
  options:['1 L','1 mL','1 kL'], correct:'1 L',
  expl:{fr:'Une bouteille de lait = 1 L.',ar:'زجاجة الحليب = 1 لتر.',en:'A milk bottle = 1 L.'}},
 {q:{fr:'450 dL = ?',ar:'450 dL = ؟',en:'450 dL = ?'},
  options:['4,5 L','45 L','450 L'], correct:'45 L',
  expl:{fr:'450 dL ÷ 10 = 45 L (on remonte d\u2019une colonne).',ar:'450 ÷ 10 = 45 لتراً — نصعد عموداً واحداً فيقسم على 10.',en:'450 dL ÷ 10 = 45 L (one column up).'}},
 {q:{fr:'2 hL = ?',ar:'2 hL = ؟',en:'2 hL = ?'},
  options:['20 L','200 L','2 000 L'], correct:'200 L',
  expl:{fr:'2 hL × 100 = 200 L (deux colonnes vers la droite).',ar:'2 × 100 = 200 لتر — عمودان نحو اليمين أي ×100.',en:'2 hL × 100 = 200 L (two columns right).'}},
 {q:{fr:'Pour passer de L à dL, on :',ar:'للانتقال من L إلى dL:',en:'To go from L to dL, we:'},
  options:['Divise par 10','Multiplie par 10','Multiplie par 100'], correct:'Multiplie par 10',
  expl:{fr:'dL est une colonne à droite de L → × 10.',ar:'dL عمود واحد يمين L ← نضرب في 10.',en:'dL is one column right of L → × 10.'}},
 {q:{fr:'Une canette de soda contient généralement :',ar:'علبة المشروب الغازي تسع عادةً:',en:'A soda can usually contains:'},
  options:['330 mL','330 L','33 hL'], correct:'330 mL',
  expl:{fr:'Une canette = 330 mL = 33 cL.',ar:'العلبة = 330 مل = 33 سل.',en:'A can = 330 mL = 33 cL.'}}
];
let cq = null;
window.startCapQuiz = function(){
  cq = { items:[...QUIZ].sort(()=>Math.random()-0.5).map(q=>({...q, options:[...q.options].sort(()=>Math.random()-0.5)})), idx:0, score:0, answered:false };
  renderCQ();
};
function renderCQ(){
  const s = cq; const q = s.items[s.idx];
  let html = `<div class="qbar"><span>${LANG==='ar'?'سؤال':'Question'} ${s.idx+1} / ${s.items.length}</span><span>${CX('cxScore')}: ${s.score}</span></div>
   <div class="card">
     <div class="qtext" ${LANG==='ar'?'dir="rtl"':''} style="font-size:1.05rem;margin-bottom:12px">${q.q[LANG]}</div>
     ${q.options.map(o=>{
       let cls = 'pick';
       if(s.answered){
         if(o===q.correct) cls += ' ok';
         else if(o===s.picked) cls += ' bad';
       }
       return `<button class="${cls}" style="display:block;width:100%;margin:7px 0;padding:13px;border-radius:12px;font-size:1.05rem;font-weight:700" ${s.answered?'disabled':''} onclick="cqPick('${o.replace(/'/g,"\\'")}')"><bdi>${o}</bdi></button>`;
     }).join('')}
     ${s.answered?`<div class="fb ${q.__ok?'ok':'bad'}" style="margin-top:10px">${q.__ok?'✅':'❌'} <b dir="ltr">${q.correct}</b><br><span style="font-size:.85rem">${q.expl[LANG]}</span></div>
       <button class="bigbtn next" onclick="cqNext()">${s.idx+1<s.items.length?CX('cxNext'):CX('cxResult')}</button>`:''}
   </div>`;
  show(html);
}
window.cqPick = function(o){
  const s = cq; const q = s.items[s.idx];
  s.answered = true; s.picked = o;
  q.__ok = (o===q.correct);
  if(q.__ok){ s.score++; if(typeof reactCorrect==='function') reactCorrect(); }
  else if(typeof reactWrong==='function') reactWrong();
  renderCQ();
};
window.cqNext = function(){
  const s = cq;
  if(s.idx+1 < s.items.length){ s.idx++; s.answered=false; renderCQ(); }
  else show(`<div class="card" style="text-align:center"><div style="font-size:2rem">${s.score>=4?'🏆':s.score>=3?'💪':'📖'}</div>
    <div style="font-size:1.3rem;font-weight:800;margin:8px 0">${s.score} / ${s.items.length}</div>
    <button class="bigbtn next" onclick="startCapQuiz()">🔄</button></div>`);
};

/* ---------- matching game: relier les mesures équivalentes ---------- */
const PAIRS_CAP = [
 ['1 L','10 dL'],['1 hL','100 L'],['1 cL','10 mL'],['55 L','5 500 cL'],['55 cL','550 mL'],['55 hL','5 500 L'],
 ['150 dL','15 L'],['15 mL','1,5 cL'],['1,5 L','150 cL'],['150 L','1,5 hL'],['15 hL','1 500 L'],['150 hL','15 000 L'],
 ['2 L','200 cL'],['5 dL','500 mL'],['0,5 L','50 cL'],['3 daL','30 L']
];
const PAIRS_MASS = [
 ['1 kg','1 000 g'],['1 hg','100 g'],['1 dag','10 g'],['250 g','0,25 kg'],['500 mg','0,5 g'],['3,5 kg','3 500 g'],
 ['12 g','0,012 kg'],['2,04 hg','204 g'],['4,80 dag','48 g'],['347 cg','3,47 g'],['94,5 dg','9,45 g'],['3 380 mg','3,38 g'],
 ['2 kg','2 000 g'],['5 g','5 000 mg'],['0,5 kg','500 g'],['7 hg','700 g']
];
const PAIRS_LEN = [
 ['1 km','1 000 m'],['1 m','100 cm'],['1 cm','10 mm'],['2,5 km','2 500 m'],['1 500 m','1,5 km'],['300 cm','3 m'],
 ['45 mm','4,5 cm'],['0,5 m','50 cm'],['7 dm','70 cm'],['2 000 m','2 km'],['0,25 km','250 m'],['8 m','800 cm'],
 ['1 dm','10 cm'],['5 dam','50 m'],['0,03 km','30 m'],['60 mm','6 cm']
];
let mg = null;
window.startMatch = function(kind){
  const bank = kind==='masse' ? PAIRS_MASS : kind==='longueur' ? PAIRS_LEN : PAIRS_CAP;
  const pairs = [...bank].sort(()=>Math.random()-0.5).slice(0,6);
  mg = { kind, pairs,
    left: pairs.map((p,i)=>({txt:p[0], id:i})).sort(()=>Math.random()-0.5),
    right: pairs.map((p,i)=>({txt:p[1], id:i})).sort(()=>Math.random()-0.5),
    selL:null, selR:null, done:{}, errors:0, startT:Date.now(), showTable:true, cells:{}, selCell:null };
  renderMatch();
};
function renderMatch(){
  const s = mg;
  const doneCount = Object.keys(s.done).length;
  const title = LANG==='ar'?'🔗 صِل كل قياس بما يساويه':LANG==='fr'?'🔗 Relie les mesures équivalentes':'🔗 Match equivalent measures';
  const tk = s.kind;
  const tblBtn = `<button class="key help" style="padding:6px 12px;font-size:.85rem;margin-bottom:6px" onclick="mgTable()">${s.showTable?'▲':'▼'} 📊 ${LANG==='ar'?'جدول التحويل':LANG==='fr'?'Tableau de conversion':'Conversion table'}</button>`;
  const units = (typeof CAP_DATA!=='undefined' && CAP_DATA[tk]) ? CAP_DATA[tk].units : [];
  const tblRows = units.map((u,i)=>{
    const v = s.cells[i]!==undefined ? s.cells[i] : '';
    const sel = s.selCell===i ? 'outline:2px solid var(--gold);outline-offset:-2px;' : '';
    return `<td onclick="mgCell(${i})" style="cursor:pointer;${sel}">${v}</td>`;
  }).join('');
  const tblHeads = units.map(u=>`<th>${u}</th>`).join('');
  const tblHtml = s.showTable ? `<div class="card" style="padding:8px;margin-bottom:8px">
    <table class="conv" dir="ltr"><tr>${tblHeads}</tr><tr>${tblRows}</tr></table>
    <div dir="ltr" style="text-align:center;font-size:.78rem;color:var(--text2);margin-top:4px">← ÷ 10 &nbsp;•&nbsp; × 10 →</div>
    <div style="text-align:center;font-size:.72rem;color:var(--accent);margin-top:2px">${LANG==='ar'?'✍️ اضغط خلية لاختيارها ثم اكتب من اللوحة':LANG==='fr'?'✍️ Touche une case puis tape au clavier':'✍️ Tap a cell then type on the keypad'}</div>
    <div dir="ltr" style="display:grid;grid-template-columns:repeat(6,1fr);gap:4px;margin-top:6px">
      ${[1,2,3,4,5,6,7,8,9,0].map(n=>`<button class="key" style="padding:8px 0;font-size:1rem" onclick="mgDigit(${n})">${n}</button>`).join('')}
      <button class="key action" style="padding:8px 0;font-size:1rem" onclick="mgErase()">⌫</button>
      <button class="key action" style="padding:8px 0;font-size:.85rem" onclick="mgClearCells()">${LANG==='ar'?'مسح':'⌫⌫'}</button>
    </div>
    <div style="font-size:.78rem;color:var(--text2);margin-top:6px;line-height:1.6">${LANG==='ar'
      ?'💡 استخدم الجدول عند الأعداد العشرية أو الوحدات المتباعدة — يمنع أخطاء الفاصلة تماماً. ومع الممارسة احسب ذهنياً: كل خطوة يمين ×10 وكل خطوة يسار ÷10.'
      :LANG==='fr'?'💡 Utilise le tableau pour les nombres décimaux ou les unités éloignées — il évite les erreurs de virgule. Avec l\'entraînement, calcule mentalement : chaque pas à droite ×10, à gauche ÷10.'
      :'💡 Use the table for decimals or distant units — it prevents decimal-point errors. With practice, calculate mentally: each step right ×10, left ÷10.'}</div>
  </div>` : '';
  let html = `<div class="qbar"><span>${doneCount} / ${s.pairs.length}</span><span>❌ ${s.errors}</span></div>
   ${tblBtn}
   ${tblHtml}
   <div class="card" style="padding:10px">
   <div style="font-weight:700;margin-bottom:8px;font-size:.95rem">${title}</div>
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">`;
  for(let i=0;i<s.left.length;i++){
    const L = s.left[i], R = s.right[i];
    const lDone = s.done[L.id], rDone = s.done[R.id];
    const lSel = s.selL===L.id && !lDone, rSel = s.selR===R.id && !rDone;
    const HUES=[142,210,280,25,330,180];
    const lStyle = lDone ? `background:hsla(${HUES[L.id%6]},60%,30%,.9)!important;border:2px solid hsl(${HUES[L.id%6]},70%,55%)!important;opacity:.85;` : '';
    const rStyle = rDone ? `background:hsla(${HUES[R.id%6]},60%,30%,.9)!important;border:2px solid hsl(${HUES[R.id%6]},70%,55%)!important;opacity:.85;` : '';
    html += `<button class="pick" dir="ltr" style="padding:12px 6px;border-radius:10px;font-weight:700;font-size:.95rem;${lSel?'outline:2px solid var(--accent);':''}${lStyle}" ${lDone?'disabled':''} onclick="mgTap('L',${L.id})">${L.txt}</button>`;
    html += `<button class="pick" dir="ltr" style="padding:12px 6px;border-radius:10px;font-weight:700;font-size:.95rem;${rSel?'outline:2px solid var(--accent);':''}${rStyle}" ${rDone?'disabled':''} onclick="mgTap('R',${R.id})">${R.txt}</button>`;
  }
  html += `</div></div>`;
  if(doneCount===s.pairs.length){
    const secs = Math.round((Date.now()-s.startT)/1000);
    const perfect = s.errors===0;
    html = `<div class="card" style="text-align:center"><div style="font-size:2.4rem">${perfect?'🏆':s.errors<=3?'💪':'📖'}</div>
      <div style="font-size:1.15rem;font-weight:800;margin:8px 0">${perfect?(LANG==='ar'?'مثالي! بدون أخطاء':LANG==='fr'?'Parfait ! Sans erreur':'Perfect! No errors'):(LANG==='ar'?'أخطاء: ':'Erreurs : ')+s.errors} — ${secs}s</div>
      <button class="bigbtn next" onclick="startMatch('${s.kind}')">🔄</button></div>`;
  }
  show(html);
}
window.mgCell = function(i){
  mg.selCell = (mg.selCell===i) ? null : i;
  if(typeof tone==='function') tone(660, 0, 0.03, 'sine', 0.06);
  renderMatch();
};
window.mgDigit = function(n){
  if(mg.selCell===null) return;
  mg.cells[mg.selCell] = n;
  if(typeof tone==='function') tone(700, 0, 0.03, 'sine', 0.06);
  renderMatch();
};
window.mgErase = function(){
  if(mg.selCell===null) return;
  delete mg.cells[mg.selCell];
  renderMatch();
};
window.mgClearCells = function(){
  mg.cells = {};
  renderMatch();
};
window.mgTable = function(){
  mg.showTable = !mg.showTable;
  renderMatch();
};
window.mgTap = function(side, id){
  const s = mg;
  if(side==='L'){ s.selL = s.selL===id ? null : id; }
  else{ s.selR = s.selR===id ? null : id; }
  if(s.selL!==null && s.selR!==null){
    if(s.selL===s.selR){
      s.done[s.selL]=true;
      s.selL=null; s.selR=null;
      if(typeof reactCorrect==='function') reactCorrect();
    } else {
      s.errors++;
      if(typeof reactWrong==='function') reactWrong();
      s.selL=null; s.selR=null;
    }
  }
  renderMatch();
};

})();
