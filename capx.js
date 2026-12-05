/* capx.js — capacité extras: containers game, vocab, quiz */
(function(){
'use strict';

function CX(k){
  const d = {
    cxCont:{fr:'Les récipients',ar:'الأوعية الحقيقية',en:'Real containers'},
    cxContSub:{fr:'Choisis la capacité adaptée',ar:'اختر السعة المناسبة لكل وعاء',en:'Choose the right capacity'},
    cxVocab:{fr:'Vocabulaire',ar:'المفردات',en:'Vocabulary'},
    cxVocabSub:{fr:'29 mots clés du cours',ar:'29 كلمة أساسية في الدرس',en:'29 key lesson words'},
    cxQuiz:{fr:'Teste-toi',ar:'اختبر نفسك',en:'Test yourself'},
    cxQuizSub:{fr:'Quiz d’examen — 5 questions',ar:'اختبار شامل — 5 أسئلة',en:'Exam quiz — 5 questions'},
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
const QUIZ_MASS = [
 {q:{fr:'515 dag = ?',ar:'515 dag = ؟',en:'515 dag = ?'},
  options:['5,15 kg','51,5 kg','0,515 kg'], correct:'5,15 kg',
  expl:{fr:'515 dag ÷ 100 = 5,15 kg (deux colonnes à gauche).',ar:'515 ÷ 100 = 5,15 kg — عمودان يساراً أي ÷100.',en:'515 dag ÷ 100 = 5.15 kg (two columns left).'}},
 {q:{fr:'290 g = ?',ar:'290 g = ؟',en:'290 g = ?'},
  options:['2,9 kg','0,29 kg','29 kg'], correct:'0,29 kg',
  expl:{fr:'290 g ÷ 1000 = 0,29 kg (trois colonnes à gauche).',ar:'290 ÷ 1000 = 0,29 kg — ثلاثة أعمدة يساراً أي ÷1000.',en:'290 g ÷ 1000 = 0.29 kg (three columns left).'}},
 {q:{fr:'853 cg = ?',ar:'853 cg = ؟',en:'853 cg = ?'},
  options:['85,3 g','8,53 g','0,853 g'], correct:'8,53 g',
  expl:{fr:'853 cg ÷ 100 = 8,53 g (deux colonnes à gauche).',ar:'853 ÷ 100 = 8,53 g — عمودان يساراً أي ÷100.',en:'853 cg ÷ 100 = 8.53 g (two columns left).'}},
 {q:{fr:'850 dg = ?',ar:'850 dg = ؟',en:'850 dg = ?'},
  options:['850 g','85 g','8,5 g'], correct:'85 g',
  expl:{fr:'850 dg ÷ 10 = 85 g (une colonne à gauche).',ar:'850 ÷ 10 = 85 g — عمود واحد يساراً أي ÷10.',en:'850 dg ÷ 10 = 85 g (one column left).'}},
 {q:{fr:'Pour passer de dag à g, on :',ar:'للانتقال من dag إلى g:',en:'To go from dag to g, we:'},
  options:['Multiplie par 10','Divise par 10','Multiplie par 100'], correct:'Multiplie par 10',
  expl:{fr:'g est une colonne à droite de dag → × 10.',ar:'g عمود واحد يمين dag ← نضرب في 10.',en:'g is one column right of dag → × 10.'}},
 {q:{fr:'3 kg 500 g = ?',ar:'3 kg 500 g = ؟',en:'3 kg 500 g = ?'},
  options:['3,5 kg','35 kg','3,05 kg'], correct:'3,5 kg',
  expl:{fr:'3 kg = 3000 g, plus 500 g = 3500 g = 3,5 kg.',ar:'3 kg = 3000 g زائد 500 g فيصبح 3500 g = 3,5 kg.',en:'3 kg = 3000 g, plus 500 g = 3500 g = 3.5 kg.'}}
];
let cq = null;

/* ---------- prix quiz: Exercice 2 Calculer un prix (MCQ with hints + levels) ---------- */
const QUIZ_PRIX = [
 {diff:1, q:{fr:"Un morceau d'Emmental pèse 785 g. Le prix est de 4,90 € le kilogramme. Combien coûte ce morceau ?",ar:"قطعة إمنتال وزنها 785 غراماً. سعر الكيلوغرام 4,90 €. كم ثمنها؟",en:"A piece of Emmental weighs 785 g. The price is €4.90 per kilogram. How much does it cost?"},
  options:['3,85 €','3,48 €','4,90 €'], correct:'3,85 €',
  hint:{fr:'💡 Convertis 785 g en kg (÷ 1 000), puis multiplie par le prix au kg.',ar:'💡 حوّل 785 غ إلى كيلوغرام (÷ 1000)، ثم اضرب في سعر الكيلوغرام.',en:'💡 Convert 785 g to kg (÷ 1,000), then multiply by the price per kg.'},
  expl:{fr:'785 g = 0,785 kg → 0,785 × 4,90 = 3,8465 € ≈ 3,85 €',ar:'785 غ = 0,785 كغ ← 0,785 × 4,90 = 3,8465 € ≈ 3,85 €',en:'785 g = 0.785 kg → 0.785 × 4.90 = €3.8465 ≈ €3.85'}},
 {diff:2, q:{fr:"Un pack contient 16 pots de crème dessert de 115 g chacun. Le prix est de 1,88 € le kilogramme. Combien coûte le pack ?",ar:"علبة فيها 16 عبوة كريم حلو، وزن كل واحدة 115 غراماً. سعر الكيلوغرام 1,88 €. كم ثمن العلبة؟",en:"A pack contains 16 dessert cream pots of 115 g each. The price is €1.88 per kilogram. How much does the pack cost?"},
  options:['3,46 €','3,35 €','4,16 €'], correct:'3,46 €',
  hint:{fr:'💡 Masse totale : 16 × 115 g, convertis en kg, puis multiplie par 1,88.',ar:'💡 الكتلة الإجمالية: 16 × 115 غ، حوّلها إلى كغ ثم اضرب في 1,88.',en:'💡 Total mass: 16 × 115 g, convert to kg, then multiply by 1.88.'},
  expl:{fr:'16 × 115 = 1 840 g = 1,84 kg → 1,84 × 1,88 = 3,4592 € ≈ 3,46 €',ar:'16 × 115 = 1840 غ = 1,84 كغ ← 1,84 × 1,88 = 3,4592 € ≈ 3,46 €',en:'16 × 115 = 1,840 g = 1.84 kg → 1.84 × 1.88 = €3.4592 ≈ €3.46'}},
 {diff:1, q:{fr:"Une bouteille contient 1,25 L de limonade. Le prix est de 0,17 € le litre. Combien coûte la bouteille ?",ar:"زجاجة ليمونادة سعتها 1,25 لتر. سعر اللتر 0,17 €. كم ثمن الزجاجة؟",en:"A bottle contains 1.25 L of lemonade. The price is €0.17 per liter. How much does the bottle cost?"},
  options:['0,21 €','1,42 €','0,17 €'], correct:'0,21 €',
  hint:{fr:'💡 Le volume est déjà en litres : multiplie directement 1,25 × 0,17.',ar:'💡 الحجم جاهز باللتر: اضرب مباشرة 1,25 × 0,17.',en:'💡 Volume is already in liters: multiply 1.25 × 0.17 directly.'},
  expl:{fr:'1,25 × 0,17 = 0,2125 € ≈ 0,21 €',ar:'1,25 × 0,17 = 0,2125 € ≈ 0,21 €',en:'1.25 × 0.17 = €0.2125 ≈ €0.21'}},
 {diff:2, q:{fr:"Un pack contient 4 bouteilles de lait demi-écrémé de 1,5 L chacune. Le prix est de 0,78 € le litre. Combien coûte le pack ?",ar:"علبة فيها 4 زجاجات حليب، سعة كل واحدة 1,5 لتر. سعر اللتر 0,78 €. كم ثمن العلبة؟",en:"A pack contains 4 semi-skimmed milk bottles of 1.5 L each. The price is €0.78 per liter. How much does the pack cost?"},
  options:['4,68 €','3,12 €','6,00 €'], correct:'4,68 €',
  hint:{fr:'💡 Volume total : 4 × 1,5 L, puis multiplie par le prix au litre.',ar:'💡 الحجم الإجمالي: 4 × 1,5 لتر، ثم اضرب في سعر اللتر.',en:'💡 Total volume: 4 × 1.5 L, then multiply by the price per liter.'},
  expl:{fr:'4 × 1,5 = 6 L → 6 × 0,78 = 4,68 €',ar:'4 × 1,5 = 6 لتر ← 6 × 0,78 = 4,68 €',en:'4 × 1.5 = 6 L → 6 × 0.78 = €4.68'}},
 {diff:3, q:{fr:"Une bouteille contient 5 dL de Curaçao. Le prix est de 6,84 € pour 35 cL. Combien coûte la bouteille ?",ar:"زجاجة كوراساو سعتها 5 ديسيلتر. سعر 35 سنتيلتر هو 6,84 €. كم ثمن الزجاجة؟",en:"A bottle contains 5 dL of Curaçao. The price is €6.84 per 35 cL. How much does the bottle cost?"},
  options:['9,77 €','6,84 €','8,55 €'], correct:'9,77 €',
  hint:{fr:'💡 Convertis 5 dL en cL (× 10) puis utilise la proportionnalité : (50 × 6,84) ÷ 35.',ar:'💡 حوّل 5 ديسيلتر إلى سنتيلتر (× 10) ثم استعمل التناسبية: (50 × 6,84) ÷ 35.',en:'💡 Convert 5 dL to cL (× 10) then use proportionality: (50 × 6.84) ÷ 35.'},
  expl:{fr:'5 dL = 50 cL → (50 × 6,84) ÷ 35 = 9,7714… € ≈ 9,77 €',ar:'5 ديسيلتر = 50 سل ← (50 × 6,84) ÷ 35 = 9,7714… € ≈ 9,77 €',en:'5 dL = 50 cL → (50 × 6.84) ÷ 35 = €9.7714… ≈ €9.77'}},
 {diff:2, q:{fr:"Un pack contient 9 briques de lait chocolaté de 20 cL chacune. Le prix est de 1,23 € le litre. Combien coûte le pack ?",ar:"علبة فيها 9 عبوات حليب بالشوكولاتة، سعة كل واحدة 20 سنتيلتر. سعر اللتر 1,23 €. كم ثمن العلبة؟",en:"A pack contains 9 chocolate milk cartons of 20 cL each. The price is €1.23 per liter. How much does the pack cost?"},
  options:['2,21 €','1,23 €','2,46 €'], correct:'2,21 €',
  hint:{fr:'💡 Volume total : 9 × 20 cL, convertis en litres (÷ 100), puis multiplie par 1,23.',ar:'💡 الحجم الإجمالي: 9 × 20 سل، حوّله إلى لتر (÷ 100) ثم اضرب في 1,23.',en:'💡 Total volume: 9 × 20 cL, convert to liters (÷ 100), then multiply by 1.23.'},
  expl:{fr:'9 × 20 = 180 cL = 1,8 L → 1,8 × 1,23 = 2,214 € ≈ 2,21 €',ar:'9 × 20 = 180 سل = 1,8 لتر ← 1,8 × 1,23 = 2,214 € ≈ 2,21 €',en:'9 × 20 = 180 cL = 1.8 L → 1.8 × 1.23 = €2.214 ≈ €2.21'}}
,
 {diff:1, q:{fr:"Un morceau de fromage pèse 650 g. Le prix est de 8,40 € le kilogramme. Combien coûte ce morceau ?",ar:"قطعة جبن وزنها 650 غراماً، وسعر الكيلوغرام 8,40 €. كم ثمن القطعة؟",en:"A piece of cheese weighs 650 g. The price is €8.40 per kilogram. How much does it cost?"},
  options:["5,46 €","6,30 €","4,20 €"], correct:"5,46 €",
  hint:{fr:"💡 Convertis 650 g en kg (÷ 1 000) puis multiplie par 8,40.",ar:"💡 حوّل 650 غ إلى كيلوغرام (÷ 1000) ثم اضرب في 8,40.",en:"💡 Convert 650 g to kg (÷ 1,000) then multiply by 8.40."},
  expl:{fr:"650 g = 0,65 kg → 0,65 × 8,40 = 5,46 €",ar:"650 غ = 0,65 كغ ← 0,65 × 8,40 = 5,46 €",en:"650 g = 0.65 kg → 0.65 × 8.40 = €5.46"}},
 {diff:2, q:{fr:"Un pack contient 12 yaourts de 125 g chacun. Le prix est de 2,40 € le kilogramme. Combien coûte le pack ?",ar:"علبة فيها 12 كوب لبن، وزن كل واحد 125 غراماً. سعر الكيلوغرام 2,40 €. كم ثمن العلبة؟",en:"A pack contains 12 yogurts of 125 g each. The price is €2.40 per kilogram. How much does the pack cost?"},
  options:["3,60 €","2,40 €","4,20 €"], correct:"3,60 €",
  hint:{fr:"💡 Masse totale : 12 × 125 g, convertis en kg, puis multiplie par 2,40.",ar:"💡 الكتلة الإجمالية: 12 × 125 غ، حوّلها إلى كغ ثم اضرب في 2,40.",en:"💡 Total mass: 12 × 125 g, convert to kg, then multiply by 2.40."},
  expl:{fr:"12 × 125 = 1 500 g = 1,5 kg → 1,5 × 2,40 = 3,60 €",ar:"12 × 125 = 1500 غ = 1,5 كغ ← 1,5 × 2,40 = 3,60 €",en:"12 × 125 = 1,500 g = 1.5 kg → 1.5 × 2.40 = €3.60"}},
 {diff:1, q:{fr:"Une bouteille contient 1,5 L de jus d'orange. Le prix est de 1,20 € le litre. Combien coûte la bouteille ?",ar:"زجاجة فيها 1,5 لتر عصير برتقال. سعر اللتر 1,20 €. كم ثمن الزجاجة؟",en:"A bottle contains 1.5 L of orange juice. The price is €1.20 per liter. How much does the bottle cost?"},
  options:["1,80 €","1,20 €","2,40 €"], correct:"1,80 €",
  hint:{fr:"💡 Le volume est déjà en litres : multiplie 1,5 × 1,20.",ar:"💡 الحجم جاهز باللتر: اضرب 1,5 × 1,20 مباشرة.",en:"💡 Volume already in liters: multiply 1.5 × 1.20 directly."},
  expl:{fr:"1,5 × 1,20 = 1,80 €",ar:"1,5 × 1,20 = 1,80 €",en:"1.5 × 1.20 = €1.80"}},
 {diff:2, q:{fr:"Un pack contient 6 bouteilles de 1,5 L chacune. Le prix est de 0,45 € le litre. Combien coûte le pack ?",ar:"عبوة فيها 6 زجاجات ماء، سعة كل واحدة 1,5 لتر. سعر اللتر 0,45 €. كم ثمن العبوة؟",en:"A pack contains 6 bottles of 1.5 L each. The price is €0.45 per liter. How much does the pack cost?"},
  options:["4,05 €","2,70 €","3,45 €"], correct:"4,05 €",
  hint:{fr:"💡 Volume total : 6 × 1,5 L, puis multiplie par 0,45.",ar:"💡 الحجم الإجمالي: 6 × 1,5 لتر، ثم اضرب في 0,45.",en:"💡 Total volume: 6 × 1.5 L, then multiply by 0.45."},
  expl:{fr:"6 × 1,5 = 9 L → 9 × 0,45 = 4,05 €",ar:"6 × 1,5 = 9 لتر ← 9 × 0,45 = 4,05 €",en:"6 × 1.5 = 9 L → 9 × 0.45 = €4.05"}},
 {diff:3, q:{fr:"Une bouteille contient 75 cL de sirop. Le prix est de 3,60 € pour 50 cL. Combien coûte la bouteille ?",ar:"زجاجة فيها 75 سنتيلتراً من الشراب المركز. سعر 50 سنتيلتر هو 3,60 €. كم ثمن الزجاجة؟",en:"A bottle contains 75 cL of syrup. The price is €3.60 per 50 cL. How much does the bottle cost?"},
  options:["5,40 €","3,60 €","4,80 €"], correct:"5,40 €",
  hint:{fr:"💡 Proportionnalité : (75 × 3,60) ÷ 50.",ar:"💡 استعمل التناسبية: (75 × 3,60) ÷ 50.",en:"💡 Proportionality: (75 × 3.60) ÷ 50."},
  expl:{fr:"(75 × 3,60) ÷ 50 = 270 ÷ 50 = 5,40 €",ar:"(75 × 3,60) ÷ 50 = 270 ÷ 50 = 5,40 €",en:"(75 × 3.60) ÷ 50 = 270 ÷ 50 = €5.40"}},
 {diff:2, q:{fr:"Un paquet contient 5 tablettes de chocolat de 100 g chacune. Le prix est de 12,50 € le kilogramme. Combien coûte le paquet ?",ar:"علبة فيها 5 ألواح شوكولاتة، وزن كل لوح 100 غرام. سعر الكيلوغرام 12,50 €. كم ثمن العلبة؟",en:"A pack contains 5 chocolate bars of 100 g each. The price is €12.50 per kilogram. How much does the pack cost?"},
  options:["6,25 €","5,00 €","7,50 €"], correct:"6,25 €",
  hint:{fr:"💡 Masse totale : 5 × 100 g, convertis en kg, puis multiplie par 12,50.",ar:"💡 الكتلة الإجمالية: 5 × 100 غ، حوّلها إلى كغ ثم اضرب في 12,50.",en:"💡 Total mass: 5 × 100 g, convert to kg, then multiply by 12.50."},
  expl:{fr:"5 × 100 = 500 g = 0,5 kg → 0,5 × 12,50 = 6,25 €",ar:"5 × 100 = 500 غ = 0,5 كغ ← 0,5 × 12,50 = 6,25 €",en:"5 × 100 = 500 g = 0.5 kg → 0.5 × 12.50 = €6.25"}},
 {diff:1, q:{fr:"Un sac de pommes pèse 1 250 g. Le prix est de 2,80 € le kilogramme. Combien coûte le sac ?",ar:"كيس تفاح وزنه 1250 غراماً. سعر الكيلوغرام 2,80 €. كم ثمن الكيس؟",en:"A bag of apples weighs 1,250 g. The price is €2.80 per kilogram. How much does the bag cost?"},
  options:["3,50 €","2,80 €","4,20 €"], correct:"3,50 €",
  hint:{fr:"💡 Convertis 1 250 g en kg (÷ 1 000) puis multiplie par 2,80.",ar:"💡 حوّل 1250 غ إلى كيلوغرام (÷ 1000) ثم اضرب في 2,80.",en:"💡 Convert 1,250 g to kg (÷ 1,000) then multiply by 2.80."},
  expl:{fr:"1 250 g = 1,25 kg → 1,25 × 2,80 = 3,50 €",ar:"1250 غ = 1,25 كغ ← 1,25 × 2,80 = 3,50 €",en:"1,250 g = 1.25 kg → 1.25 × 2.80 = €3.50"}},
 {diff:2, q:{fr:"Un paquet contient 4 sachets de riz de 250 g chacun. Le prix est de 3,20 € le kilogramme. Combien coûte le paquet ?",ar:"علبة فيها 4 أكياس أرز، وزن كل كيس 250 غراماً. سعر الكيلوغرام 3,20 €. كم ثمن العلبة؟",en:"A pack contains 4 bags of rice of 250 g each. The price is €3.20 per kilogram. How much does the pack cost?"},
  options:["3,20 €","2,56 €","4,00 €"], correct:"3,20 €",
  hint:{fr:"💡 Masse totale : 4 × 250 g, convertis en kg, puis multiplie par 3,20.",ar:"💡 الكتلة الإجمالية: 4 × 250 غ، حوّلها إلى كغ ثم اضرب في 3,20.",en:"💡 Total mass: 4 × 250 g, convert to kg, then multiply by 3.20."},
  expl:{fr:"4 × 250 = 1 000 g = 1 kg → 1 × 3,20 = 3,20 €",ar:"4 × 250 = 1000 غ = 1 كغ ← 1 × 3,20 = 3,20 €",en:"4 × 250 = 1,000 g = 1 kg → 1 × 3.20 = €3.20"}},
 {diff:1, q:{fr:"Une bouteille contient 2 L de lait. Le prix est de 1,15 € le litre. Combien coûte la bouteille ?",ar:"زجاجة حليب سعتها لتران. سعر اللتر 1,15 €. كم ثمن الزجاجة؟",en:"A bottle contains 2 L of milk. The price is €1.15 per liter. How much does the bottle cost?"},
  options:["2,30 €","1,15 €","3,15 €"], correct:"2,30 €",
  hint:{fr:"💡 Le volume est déjà en litres : multiplie 2 × 1,15.",ar:"💡 الحجم جاهز باللتر: اضرب 2 × 1,15 مباشرة.",en:"💡 Volume already in liters: multiply 2 × 1.15 directly."},
  expl:{fr:"2 × 1,15 = 2,30 €",ar:"2 × 1,15 = 2,30 €",en:"2 × 1.15 = €2.30"}},
 {diff:2, q:{fr:"Une brique contient 25 cL de crème liquide. Le prix est de 4,80 € le litre. Combien coûte la brique ?",ar:"علبة كريمة سائلة سعتها 25 سنتيلتراً. سعر اللتر 4,80 €. كم ثمن العلبة؟",en:"A carton contains 25 cL of liquid cream. The price is €4.80 per liter. How much does the carton cost?"},
  options:["1,20 €","2,40 €","0,80 €"], correct:"1,20 €",
  hint:{fr:"💡 Convertis 25 cL en litres (÷ 100) puis multiplie par 4,80.",ar:"💡 حوّل 25 سل إلى لتر (÷ 100) ثم اضرب في 4,80.",en:"💡 Convert 25 cL to liters (÷ 100) then multiply by 4.80."},
  expl:{fr:"25 cL = 0,25 L → 0,25 × 4,80 = 1,20 €",ar:"25 سل = 0,25 لتر ← 0,25 × 4,80 = 1,20 €",en:"25 cL = 0.25 L → 0.25 × 4.80 = €1.20"}},
 {diff:1, q:{fr:"Un paquet de jambon pèse 180 g. Le prix est de 14,50 € le kilogramme. Combien coûte le paquet ?",ar:"علبة لحم مطبوخ وزنها 180 غراماً. سعر الكيلوغرام 14,50 €. كم ثمن العلبة؟",en:"A pack of ham weighs 180 g. The price is €14.50 per kilogram. How much does the pack cost?"},
  options:["2,61 €","1,80 €","3,50 €"], correct:"2,61 €",
  hint:{fr:"💡 Convertis 180 g en kg (÷ 1 000) puis multiplie par 14,50.",ar:"💡 حوّل 180 غ إلى كيلوغرام (÷ 1000) ثم اضرب في 14,50.",en:"💡 Convert 180 g to kg (÷ 1,000) then multiply by 14.50."},
  expl:{fr:"180 g = 0,18 kg → 0,18 × 14,50 = 2,61 €",ar:"180 غ = 0,18 كغ ← 0,18 × 14,50 = 2,61 €",en:"180 g = 0.18 kg → 0.18 × 14.50 = €2.61"}},
 {diff:3, q:{fr:"Une bouteille contient 1,25 L de boisson. Le prix est de 2,40 € pour 75 cL. Combien coûte la bouteille ?",ar:"زجاجة مشروب سعتها 1,25 لتر. سعر 75 سنتيلتر هو 2,40 €. كم ثمن الزجاجة؟",en:"A bottle contains 1.25 L of drink. The price is €2.40 per 75 cL. How much does the bottle cost?"},
  options:["4,00 €","3,20 €","2,40 €"], correct:"4,00 €",
  hint:{fr:"💡 Convertis 1,25 L en cL (× 100) puis proportionnalité : (125 × 2,40) ÷ 75.",ar:"💡 حوّل 1,25 لتر إلى سنتيلتر (× 100) ثم التناسبية: (125 × 2,40) ÷ 75.",en:"💡 Convert 1.25 L to cL (× 100) then proportionality: (125 × 2.40) ÷ 75."},
  expl:{fr:"1,25 L = 125 cL → (125 × 2,40) ÷ 75 = 300 ÷ 75 = 4,00 €",ar:"1,25 لتر = 125 سل ← (125 × 2,40) ÷ 75 = 300 ÷ 75 = 4,00 €",en:"1.25 L = 125 cL → (125 × 2.40) ÷ 75 = 300 ÷ 75 = €4.00"}}
];

window.startCapQuiz = function(kind){
  const bank = kind==='prix' ? QUIZ_PRIX : kind==='masse' ? QUIZ_MASS : QUIZ;
  let pool = [...bank].sort(()=>Math.random()-0.5);
  if(kind==='prix' && pool.length>6) pool = pool.slice(0,6);
  cq = { kind, items:pool.map(q=>({...q, options:[...q.options].sort(()=>Math.random()-0.5)})), idx:0, score:0, answered:false };
  renderCQ();
};
function renderCQ(){
  const s = cq; const q = s.items[s.idx];
  const rulesBanner = (s.idx===0 && s.kind==='prix') ? `<div class="card" style="background:#1e3a5f;border:1px solid #38bdf8;margin-bottom:10px;padding:10px;font-size:.85rem;line-height:1.9">${LANG==='ar'
    ? '📌 <b>القاعدة الذهبية:</b><br>• السعر بالكيلوغرام ← حوّل إلى <bdi>kg</bdi><br>• السعر باللتر ← حوّل إلى <bdi>L</bdi><br>• السعر لكمية محددة ← استعمل <b>التناسبية</b>'
    : LANG==='fr'
    ? '📌 <b>Règle d\'or :</b><br>• Prix au kilogramme → convertis en <bdi>kg</bdi><br>• Prix au litre → convertis en <bdi>L</bdi><br>• Prix pour une quantité donnée → utilise la <b>proportionnalité</b>'
    : '📌 <b>Golden rule:</b><br>• Price per kilogram → convert to <bdi>kg</bdi><br>• Price per liter → convert to <bdi>L</bdi><br>• Price for a given quantity → use <b>proportionality</b>'}</div>` : '';
  let html = rulesBanner + `<div class="qbar"><span>${LANG==='ar'?'سؤال':'Question'} ${s.idx+1} / ${s.items.length}</span><span>${CX('cxScore')}: ${s.score}</span></div>
   <div class="card">
     <div class="qtext" ${LANG==='ar'?'dir="rtl"':''} style="font-size:1.05rem;margin-bottom:12px">${(LANG==='ar'?sdBdi(q.q[LANG]):q.q[LANG])} <button onclick="event.stopPropagation();speak((cq.items[cq.idx].q.fr||''),'fr')" style="background:var(--gold);border:none;border-radius:8px;font-size:1.1rem;padding:4px 8px;cursor:pointer;vertical-align:middle" title="Écouter">🔊</button>${q.diff?` <span style="font-size:.7rem;background:#334155;padding:2px 8px;border-radius:99px;vertical-align:middle">${q.diff===1?(LANG==='ar'?'سهل':LANG==='fr'?'Facile':'Easy'):q.diff===2?(LANG==='ar'?'متوسط':LANG==='fr'?'Moyen':'Medium'):(LANG==='ar'?'متقدم':LANG==='fr'?'Difficile':'Hard')}</span>`:''}</div>${!s.answered && q.hint ? `<button class="bigbtn" style="background:#f59e0b;color:#1c2436;margin-bottom:8px;padding:8px" onclick="cqHint()">💡 ${LANG==='ar'?'تلميح':LANG==='fr'?'Indice':'Hint'}</button>` : ''}${s.hintShown && !s.answered ? `<div class="fb" style="background:#1e3a5f;color:#93c5fd;margin-bottom:8px;text-align:${LANG==='ar'?'right':'left'}">${LANG==='ar'?sdBdi(q.hint[LANG]):q.hint[LANG]}</div>` : ''}
     ${q.options.map(o=>{
       let cls = 'pick';
       if(s.answered){
         if(o===q.correct) cls += ' ok';
         else if(o===s.picked) cls += ' bad';
       }
       return `<button class="${cls}" style="display:block;width:100%;margin:7px 0;padding:13px;border-radius:12px;font-size:1.05rem;font-weight:700" ${s.answered?'disabled':''} onclick="cqPick('${o.replace(/'/g,"\\'")}')"><bdi>${o}</bdi></button>`;
     }).join('')}
     ${s.answered?`<div class="fb ${q.__ok?'ok':'bad'}" style="margin-top:10px">${q.__ok?'✅':'❌'} <b dir="ltr">${q.correct}</b><br><span style="font-size:.85rem">${LANG==='ar'?sdBdi(q.expl[LANG]):q.expl[LANG]}</span></div>
       <button class="bigbtn next" onclick="cqNext()">${s.idx+1<s.items.length?CX('cxNext'):CX('cxResult')}</button>`:''}
   </div>`;
  show(html);
}
window.cqHint = function(){ cq.hintShown = true; renderCQ(); try{ if(typeof tone==='function') tone(880, 0, 0.08, 'sine', 0.12); }catch(e){} };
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
  if(s.idx+1 < s.items.length){ s.idx++; s.answered=false; s.hintShown=false; renderCQ(); }
  else show(`<div class="card" style="text-align:center"><div style="font-size:2rem">${s.score>=4?'🏆':s.score>=3?'💪':'📖'}</div>
    <div style="font-size:1.3rem;font-weight:800;margin:8px 0">${s.score} / ${s.items.length}</div>
    <button class="bigbtn next" onclick="startCapQuiz(cq.kind)">🔄</button></div>`);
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
    selL:null, selR:null, done:{}, errors:0, startT:Date.now(), showTable:true, cells:{}, selCell:null, showExpl:true };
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
      ?'💡 استخدم الجدول عند الأعداد العشرية أو الوحدات المتباعدة — يمنع أخطاء الفاصلة تماماً. ومع الممارسة احسب ذهنياً: يمين الجدول <bdi>× 10</bdi> لكل خانة — يسار الجدول <bdi>÷ 10</bdi> لكل خانة.'
      :LANG==='fr'?'💡 Utilise le tableau pour les nombres décimaux ou les unités éloignées — il évite les erreurs de virgule. Avec l\'entraînement, calcule mentalement : pas à droite × 10, pas à gauche ÷ 10.'
      :'💡 Use the table for decimals or distant units — it prevents decimal-point errors. With practice, calculate mentally: step right × 10, step left ÷ 10.'}</div>
  </div>` : '';
  const explBtn = `<button class="key help" style="padding:6px 12px;font-size:.85rem;margin-bottom:6px;margin-inline-start:6px" onclick="mgExpl()">${s.showExpl?'▲':'▼'} 💡 ${LANG==='ar'?'شرح':'Explication'}</button>`;
  const steps = LANG==='ar' ? [
    'حدّد وحدة القياس الأصلية.','ضع كل رقم في خانته المناسبة في جدول التحويل.','حرّك الفاصلة أو أضف أصفاراً عند الحاجة.','اقرأ النتيجة بوحدة القياس المطلوبة.','صِل بين القياسين اللذين لهما القيمة نفسها.'
  ] : LANG==='fr' ? [
    "Repère l'unité de départ.","Place chaque chiffre dans la bonne colonne du tableau.","Déplace la virgule ou ajoute des zéros si nécessaire.","Lis le résultat dans l'unité demandée.","Relie les deux mesures qui ont la même valeur."
  ] : [
    'Identify the starting unit.','Place each digit in the correct column of the conversion table.','Move the decimal point or add zeros if necessary.','Read the result in the required unit.','Connect the two measurements that have the same value.'
  ];
  const cm = '<span style="color:#dc2626;font-weight:900">,</span>';
  const exmpls = tk==='masse' ? [
    {t:'500 g → kg', row:[['kg','0'+cm],['hg','5'],['dag','0'],['g','0']], note:{ar:'نضع 500 في الجدول والفاصلة في عمود kg، ونقرأ: 0,5 kg',fr:'On place 500 dans le tableau, virgule en colonne kg : 0,5 kg',en:'Place 500 in the table, decimal in kg column: 0.5 kg'}},
    {t:'347 cg → g', row:[['g','3'+cm],['dg','4'],['cg','7']], note:{ar:'نقرأ العدد من خانة الغرام: 3,47 g',fr:'On lit depuis la colonne g : 3,47 g',en:'Read from the g column: 3.47 g'}},
    {t:'0,012 kg → g', row:[['kg','0'+cm],['hg','0'],['dag','1'],['g','2']], note:{ar:'الفاصلة بعد خانة الوحدة الأصلية kg، ونقرأ من خانة الغرام: 12 g',fr:'Virgule après la colonne de l\'unité d\'origine kg, on lit depuis la colonne g : 12 g',en:'Decimal after the original unit column kg, read from the g column: 12 g'}}
  ] : tk==='longueur' ? [
    {t:'1 km → m', row:[['km','1'+cm],['hm','0'],['dam','0'],['m','0']], note:{ar:'ثلاث خطوات يميناً أي ×1000 — الناتج 1000 m',fr:'Trois pas à droite, × 1000 : 1000 m',en:'Three steps right, × 1000: 1000 m'}},
    {t:'45 mm → cm', row:[['cm','4'+cm],['mm','5']], note:{ar:'خطوة يساراً أي ÷10 — الناتج 4,5 cm',fr:'Un pas à gauche, ÷ 10 : 4,5 cm',en:'One step left, ÷ 10: 4.5 cm'}},
    {t:'300 cm → m', row:[['m','3'+cm],['dm','0'],['cm','0']], note:{ar:'خطوتان يساراً أي ÷100 — الناتج 3 m',fr:'Deux pas à gauche, ÷ 100 : 3 m',en:'Two steps left, ÷ 100: 3 m'}}
  ] : [
    {t:'1 hL → L', row:[['hL','1'+cm],['daL','0'],['L','0']], note:{ar:'خطوتان يميناً أي ×100 — الناتج 100 L',fr:'Deux pas à droite, × 100 : 100 L',en:'Two steps right, × 100: 100 L'}},
    {t:'55 cL → mL', row:[['dL','5'],['cL','5'+cm],['mL','0']], note:{ar:'الفاصلة بعد خانة الوحدة الأصلية cL — خطوة يميناً أي ×10 — الناتج 550 mL',fr:'Virgule après la colonne cL — un pas à droite, × 10 : 550 mL',en:'Decimal after the cL column — one step right, × 10: 550 mL'}},
    {t:'150 L → hL', row:[['hL','1'+cm],['daL','5'],['L','0']], note:{ar:'خطوتان يساراً أي ÷100 — الناتج 1,5 hL',fr:'Deux pas à gauche, ÷ 100 : 1,5 hL',en:'Two steps left, ÷ 100: 1.5 hL'}}
  ];
  const explHtml = s.showExpl ? `<div class="card" style="padding:10px;margin-bottom:8px;font-size:.85rem;line-height:1.7">
    <b>💡 ${LANG==='ar'?'كيف نطابق القياسات المتساوية؟':LANG==='fr'?'Comment associer les mesures équivalentes ?':'How do we match equivalent measurements?'}</b>
    ${steps.map((st,i)=>`<div>${i+1}️⃣ ${st}</div>`).join('')}
    ${exmpls.map(ex=>{
      const headsHtml = ex.row.map(r=>`<th>${r[0]}</th>`).join('');
      const cellsHtml = ex.row.map(r=>`<td>${r[1]}</td>`).join('');
      return `<div style="margin-top:8px"><b dir="ltr">${ex.t}</b>
        <table class="mini" dir="ltr" style="margin-top:3px"><tr>${headsHtml}</tr><tr>${cellsHtml}</tr></table>
        <div style="font-size:.78rem;color:var(--text2)">${ex.note[LANG]}</div></div>`;
    }).join('')}
  </div>` : '';
  let html = `<div class="qbar"><span>${doneCount} / ${s.pairs.length}</span><span>❌ ${s.errors}</span></div>
   <div style="margin-bottom:2px">${tblBtn}${explBtn}</div>
   ${tblHtml}
   ${explHtml}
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
window.mgExpl = function(){
  mg.showExpl = !mg.showExpl;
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


/* ---------- sheet D: conversions pour calculer (multi-step price problems) ---------- */
const SHEETD = [
 {type:'x', emoji:'🍚',
  q:{ar:'كم تكلف 5 عبوات أرز وزن كل واحدة 600 غرام إذا كان سعر الكيلوغرام 2,40 €؟',fr:'Combien coûtent 5 paquets de riz de 600 g chacun sachant que le prix au kg est de 2,40 € ?',en:'How much do 5 packs of rice of 600 g each cost at €2.40 per kg?'},
  steps:[
   {label:{ar:`الكتلة الإجمالية بالغرام`,fr:`Masse totale en g`,en:`Total mass in g`}, expr:'5 × 600 g =', answer:3000, unit:'g'},
   {label:{ar:`التحويل إلى الكيلوغرام`,fr:`Conversion en kg`,en:`Convert to kilograms`}, expr:'3 000 g =', answer:3, unit:'kg'},
   {label:{ar:`السعر الإجمالي`,fr:`Prix total`,en:`Total price`}, expr:'3 × 2,40 =', answer:7.2, tolerance:0.011, unit:'€'}
  ],
  exact:'3 × 2,40 = 7,20 €'},
 {type:'x', emoji:'🍪',
  q:{ar:'ما ثمن 12 قطعة بسكويت وزن كل قطعة 25 غراماً إذا كان سعر الكيلوغرام 7,50 €؟',fr:'Quel est le prix de 12 biscuits de 25 g chacun à 7,50 € le kg ?',en:'What is the price of 12 biscuits of 25 g each at €7.50 per kg?'},
  steps:[
   {label:{ar:`الكتلة الإجمالية بالغرام`,fr:`Masse totale en g`,en:`Total mass in g`}, expr:'12 × 25 g =', answer:300, unit:'g'},
   {label:{ar:`التحويل إلى الكيلوغرام`,fr:`Conversion en kg`,en:`Convert to kilograms`}, expr:'300 g =', answer:0.3, unit:'kg'},
   {label:{ar:`السعر الإجمالي`,fr:`Prix total`,en:`Total price`}, expr:'0,3 × 7,50 =', answer:2.25, tolerance:0.011, unit:'€'}
  ],
  exact:'0,3 × 7,50 = 2,25 €'},
 {type:'x', emoji:'💧',
  q:{ar:'كم تكلف 4 زجاجات ماء سعة كل واحدة 50 سنتيلتر إذا كان سعر اللتر 0,80 €؟',fr:'Combien coûtent 4 bouteilles d\'eau de 50 cL chacune sachant que le litre coûte 0,80 € ?',en:'How much do 4 water bottles of 50 cL each cost at €0.80 per liter?'},
  steps:[
   {label:{ar:`السعة الإجمالية بالـ cL`,fr:`Capacité totale en cL`,en:`Total capacity in cL`}, expr:'4 × 50 cL =', answer:200, unit:'cL'},
   {label:{ar:`التحويل إلى اللتر`,fr:`Conversion en litres`,en:`Convert to liters`}, expr:'200 cL =', answer:2, unit:'L'},
   {label:{ar:`السعر الإجمالي`,fr:`Prix total`,en:`Total price`}, expr:'2 × 0,80 =', answer:1.6, tolerance:0.011, unit:'€'}
  ],
  exact:'2 × 0,80 = 1,60 €'},
 {type:'x', emoji:'🧴',
  q:{ar:'ما سعر عبوة منظف سعتها 150 ملليلتر إذا كان سعر اللتر 5,40 €؟',fr:'Quel est le prix d\'un bidon de 150 mL sachant que le prix au litre est de 5,40 € ?',en:'What is the price of a 150 mL container at €5.40 per liter?'},
  steps:[
   {label:{ar:`التحويل إلى اللتر`,fr:`Conversion en litres`,en:`Convert to liters`}, expr:'150 mL =', answer:0.15, unit:'L'},
   {label:{ar:`السعر الإجمالي`,fr:`Prix total`,en:`Total price`}, expr:'0,15 × 5,40 =', answer:0.81, tolerance:0.011, unit:'€'}
  ],
  exact:'0,15 × 5,40 = 0,81 €'},
 {type:'x', emoji:'🌾',
  q:{ar:'كم تكلف كيسا دقيق وزن كل كيس 750 غراماً بسعر 1,60 € للكيلوغرام؟',fr:'Combien coûtent 2 sacs de farine de 750 g chacun à 1,60 € le kg ?',en:'How much do 2 bags of flour of 750 g each cost at €1.60 per kg?'},
  steps:[
   {label:{ar:`الكتلة الإجمالية بالغرام`,fr:`Masse totale en g`,en:`Total mass in g`}, expr:'2 × 750 g =', answer:1500, unit:'g'},
   {label:{ar:`التحويل إلى الكيلوغرام`,fr:`Conversion en kg`,en:`Convert to kilograms`}, expr:'1 500 g =', answer:1.5, unit:'kg'},
   {label:{ar:`السعر الإجمالي`,fr:`Prix total`,en:`Total price`}, expr:'1,5 × 1,60 =', answer:2.4, tolerance:0.011, unit:'€'}
  ],
  exact:'1,5 × 1,60 = 2,40 €'},
 {type:'x', emoji:'🍝',
  q:{ar:'كم تكلف 6 أكياس معكرونة وزن كل كيس 500 غرام إذا كان سعر الكيلوغرام 1,90 €؟',fr:'Combien coûtent 6 paquets de pâtes de 500 g chacun sachant que le prix au kg est de 1,90 € ?',en:'How much do 6 packs of pasta of 500 g each cost at €1.90 per kg?'},
  steps:[
   {label:{ar:`الكتلة الإجمالية بالغرام`,fr:`Masse totale en g`,en:`Total mass in g`}, expr:'6 × 500 g =', answer:3000, unit:'g'},
   {label:{ar:`التحويل إلى الكيلوغرام`,fr:`Conversion en kg`,en:`Convert to kilograms`}, expr:'3 000 g =', answer:3, unit:'kg'},
   {label:{ar:`السعر الإجمالي`,fr:`Prix total`,en:`Total price`}, expr:'3 × 1,90 =', answer:5.7, tolerance:0.011, unit:'€'}
  ],
  exact:'3 × 1,90 = 5,70 €'},
 {type:'x', emoji:'🫒',
  q:{ar:'ما سعر 4 عبوات زيتون وزن كل عبوة 300 غرام علماً أن سعر الكيلوغرام 8,50 €؟',fr:'Quel est le prix de 4 boîtes d\'olives de 300 g chacune sachant que le kg coûte 8,50 € ?',en:'What is the price of 4 boxes of olives of 300 g each at €8.50 per kg?'},
  steps:[
   {label:{ar:`الكتلة الإجمالية بالغرام`,fr:`Masse totale en g`,en:`Total mass in g`}, expr:'4 × 300 g =', answer:1200, unit:'g'},
   {label:{ar:`التحويل إلى الكيلوغرام`,fr:`Conversion en kg`,en:`Convert to kilograms`}, expr:'1 200 g =', answer:1.2, unit:'kg'},
   {label:{ar:`السعر الإجمالي`,fr:`Prix total`,en:`Total price`}, expr:'1,2 × 8,50 =', answer:10.2, tolerance:0.011, unit:'€'}
  ],
  exact:'1,2 × 8,50 = 10,20 €'},
 {type:'x', emoji:'🌾',
  q:{ar:'كم تكلف 5 أكياس وزن كل كيس 40 ديكاغرام بسعر 1,40 € للكيلوغرام؟',fr:'Combien coûtent 5 sacs de 40 dag chacun à 1,40 € le kg ?',en:'How much do 5 bags of 40 dag each cost at €1.40 per kg?'},
  steps:[
   {label:{ar:`الكتلة الإجمالية بالـ dag`,fr:`Masse totale en dag`,en:`Total mass in dag`}, expr:'5 × 40 dag =', answer:200, unit:'dag'},
   {label:{ar:`التحويل إلى الكيلوغرام`,fr:`Conversion en kg`,en:`Convert to kilograms`}, expr:'200 dag =', answer:2, unit:'kg'},
   {label:{ar:`السعر الإجمالي`,fr:`Prix total`,en:`Total price`}, expr:'2 × 1,40 =', answer:2.8, tolerance:0.011, unit:'€'}
  ],
  exact:'2 × 1,40 = 2,80 €'},
 {type:'x', emoji:'🥛',
  q:{ar:'كم تكلف 10 عبوات سعة كل واحدة 25 سنتيلتر إذا كان سعر اللتر 1,20 €؟',fr:'Combien coûtent 10 briques de 25 cL chacune sachant que le litre coûte 1,20 € ?',en:'How much do 10 cartons of 25 cL each cost at €1.20 per liter?'},
  steps:[
   {label:{ar:`السعة الإجمالية بالـ cL`,fr:`Capacité totale en cL`,en:`Total capacity in cL`}, expr:'10 × 25 cL =', answer:250, unit:'cL'},
   {label:{ar:`التحويل إلى اللتر`,fr:`Conversion en litres`,en:`Convert to liters`}, expr:'250 cL =', answer:2.5, unit:'L'},
   {label:{ar:`السعر الإجمالي`,fr:`Prix total`,en:`Total price`}, expr:'2,5 × 1,20 =', answer:3, tolerance:0.011, unit:'€'}
  ],
  exact:'2,5 × 1,20 = 3,00 €'},
 {type:'x', emoji:'🍶',
  q:{ar:'ما سعر زجاجة سعتها 6 ديسيلتر إذا كان سعر اللتر الواحد 2,50 €؟',fr:'Quel est le prix d\'une bouteille de 6 dL sachant que le prix au litre est de 2,50 € ?',en:'What is the price of a 6 dL bottle at €2.50 per liter?'},
  steps:[
   {label:{ar:`التحويل إلى اللتر`,fr:`Conversion en litres`,en:`Convert to liters`}, expr:'6 dL =', answer:0.6, unit:'L'},
   {label:{ar:`السعر الإجمالي`,fr:`Prix total`,en:`Total price`}, expr:'0,6 × 2,50 =', answer:1.5, tolerance:0.011, unit:'€'}
  ],
  exact:'0,6 × 2,50 = 1,50 €'},
 {type:'x', emoji:'🥤',
  q:{ar:'كم تكلف 8 جرعات سعة كل جرعة 50 ملليلتر إذا كان سعر اللتر 9,00 €؟',fr:'Combien coûtent 8 doses de 50 mL chacune sachant que le litre coûte 9,00 € ?',en:'How much do 8 doses of 50 mL each cost at €9.00 per liter?'},
  steps:[
   {label:{ar:`السعة الإجمالية بالـ mL`,fr:`Capacité totale en mL`,en:`Total capacity in mL`}, expr:'8 × 50 mL =', answer:400, unit:'mL'},
   {label:{ar:`التحويل إلى اللتر`,fr:`Conversion en litres`,en:`Convert to liters`}, expr:'400 mL =', answer:0.4, unit:'L'},
   {label:{ar:`السعر الإجمالي`,fr:`Prix total`,en:`Total price`}, expr:'0,4 × 9,00 =', answer:3.6, tolerance:0.011, unit:'€'}
  ],
  exact:'0,4 × 9,00 = 3,60 €'},
 {type:'x', emoji:'🎀',
  q:{ar:'كم يكلف 4 أشرطة طول كل شريط 75 سنتيمتراً إذا كان سعر المتر الواحد 6,50 €؟',fr:'Combien coûtent 4 rubans de 75 cm chacun sachant que le prix au mètre est de 6,50 € ?',en:'How much do 4 ribbons of 75 cm each cost at €6.50 per meter?'},
  steps:[
   {label:{ar:'الطول الإجمالي بالـ cm',fr:'Longueur totale en cm',en:'Total length in cm'}, expr:'4 × 75 cm =', answer:300, unit:'cm'},
   {label:{ar:'التحويل إلى المتر',fr:'Conversion en mètres',en:'Convert to meters'}, expr:'300 cm =', answer:3, unit:'m'},
   {label:{ar:'السعر الإجمالي',fr:'Prix total',en:'Total price'}, expr:'3 × 6,50 =', answer:19.5, tolerance:0.011, unit:'€'}
  ],
  exact:'3 × 6,50 = 19,50 €'},
 {type:'x', emoji:'🔌',
  q:{ar:'ما سعر 150 سنتيمتراً من السلك الكهربائي إذا كان سعر المتر الواحد 3,40 €؟',fr:'Quel est le prix de 150 cm de câble électrique sachant que le mètre coûte 3,40 € ?',en:'What is the price of 150 cm of electrical cable at €3.40 per meter?'},
  steps:[
   {label:{ar:'التحويل إلى المتر',fr:'Conversion en mètres',en:'Convert to meters'}, expr:'150 cm =', answer:1.5, unit:'m'},
   {label:{ar:'السعر الإجمالي',fr:'Prix total',en:'Total price'}, expr:'1,5 × 3,40 =', answer:5.1, tolerance:0.011, unit:'€'}
  ],
  exact:'1,5 × 3,40 = 5,10 €'},
 {type:'x', emoji:'🪵',
  q:{ar:'كم تكلف 6 قطع طول كل قطعة 500 مليمتر إذا كان سعر المتر 4,20 €؟',fr:'Combien coûtent 6 pièces de 500 mm chacune sachant que le prix au mètre est de 4,20 € ?',en:'How much do 6 pieces of 500 mm each cost at €4.20 per meter?'},
  steps:[
   {label:{ar:'الطول الإجمالي بالـ mm',fr:'Longueur totale en mm',en:'Total length in mm'}, expr:'6 × 500 mm =', answer:3000, unit:'mm'},
   {label:{ar:'التحويل إلى المتر',fr:'Conversion en mètres',en:'Convert to meters'}, expr:'3 000 mm =', answer:3, unit:'m'},
   {label:{ar:'السعر الإجمالي',fr:'Prix total',en:'Total price'}, expr:'3 × 4,20 =', answer:12.6, tolerance:0.011, unit:'€'}
  ],
  exact:'3 × 4,20 = 12,60 €'},
 {type:'x', emoji:'🪵',
  q:{ar:'كم تكلف 8 ألواح طول كل لوح 25 ديسيمتراً إذا كان سعر المتر 2,80 €؟',fr:'Combien coûtent 8 planches de 25 dm chacune sachant que le mètre coûte 2,80 € ?',en:'How much do 8 boards of 25 dm each cost at €2.80 per meter?'},
  steps:[
   {label:{ar:'الطول الإجمالي بالـ dm',fr:'Longueur totale en dm',en:'Total length in dm'}, expr:'8 × 25 dm =', answer:200, unit:'dm'},
   {label:{ar:'التحويل إلى المتر',fr:'Conversion en mètres',en:'Convert to meters'}, expr:'200 dm =', answer:20, unit:'m'},
   {label:{ar:'السعر الإجمالي',fr:'Prix total',en:'Total price'}, expr:'20 × 2,80 =', answer:56, tolerance:0.011, unit:'€'}
  ],
  exact:'20 × 2,80 = 56,00 €'},
 {type:'x', emoji:'🧵',
  q:{ar:'ما سعر 3 قطع قماش طول كل قطعة 40 سنتيمتراً بسعر 8,75 € للمتر؟',fr:'Quel est le prix de 3 morceaux de tissu de 40 cm chacun à 8,75 € le mètre ?',en:'What is the price of 3 pieces of fabric of 40 cm each at €8.75 per meter?'},
  steps:[
   {label:{ar:'الطول الإجمالي بالـ cm',fr:'Longueur totale en cm',en:'Total length in cm'}, expr:'3 × 40 cm =', answer:120, unit:'cm'},
   {label:{ar:'التحويل إلى المتر',fr:'Conversion en mètres',en:'Convert to meters'}, expr:'120 cm =', answer:1.2, unit:'m'},
   {label:{ar:'السعر الإجمالي',fr:'Prix total',en:'Total price'}, expr:'1,2 × 8,75 =', answer:10.5, tolerance:0.011, unit:'€'}
  ],
  exact:'1,2 × 8,75 = 10,50 €'},
 {type:'x', emoji:'🍎',
  q:{ar:'دفعت 4,20 € مقابل 600 غرام من التفاح. ما سعر الكيلوغرام الواحد؟',fr:'Vous avez payé 4,20 € pour 600 g de pommes. Quel est le prix au kg ?',en:'You paid €4.20 for 600 g of apples. What is the price per kg?'},
  steps:[
   {label:{ar:'التحويل إلى الكيلوغرام',fr:'Conversion en kg',en:'Convert to kilograms'}, expr:'600 g =', answer:0.6, unit:'kg'},
   {label:{ar:'سعر الكيلوغرام',fr:'Prix au kg',en:'Price per kg'}, expr:'4,20 ÷ 0,6 =', answer:7, tolerance:0.011, unit:'€'}
  ],
  exact:'4,20 ÷ 0,6 = 7,00 €/kg'},
 {type:'x', emoji:'🧃',
  q:{ar:'دفعت 2,40 € مقابل زجاجة عصير سعتها 75 سنتيلتر. ما سعر اللتر الواحد؟',fr:'Vous payez 2,40 € pour une bouteille de jus de 75 cL. Quel est le prix au litre ?',en:'You pay €2.40 for a 75 cL bottle of juice. What is the price per liter?'},
  steps:[
   {label:{ar:'التحويل إلى اللتر',fr:'Conversion en litres',en:'Convert to liters'}, expr:'75 cL =', answer:0.75, unit:'L'},
   {label:{ar:'سعر اللتر الواحد',fr:'Prix au litre',en:'Price per liter'}, expr:'2,40 ÷ 0,75 =', answer:3.2, tolerance:0.011, unit:'€'}
  ],
  exact:'2,40 ÷ 0,75 = 3,20 €/L'},
 {type:'x', emoji:'🥖',
  q:{ar:'اشترى خباز 3 أكياس دقيق وزن كل كيس 400 غرام ثم أضاف 300 غرام أخرى. ما الكتلة الإجمالية بالكيلوغرام؟',fr:'Un boulanger achète 3 sachets de 400 g de farine puis ajoute 300 g. Quelle est la masse totale en kg ?',en:'A baker buys 3 bags of 400 g flour then adds 300 g. What is the total mass in kg?'},
  steps:[
   {label:{ar:'الكتلة الإجمالية بالغرام',fr:'Masse totale en g',en:'Total mass in g'}, expr:'(3 × 400) + 300 =', answer:1500, unit:'g'},
   {label:{ar:'التحويل إلى الكيلوغرام',fr:'Conversion en kg',en:'Convert to kilograms'}, expr:'1 500 g =', answer:1.5, unit:'kg'}
  ],
  exact:'1 500 g = 1,5 kg'},
 {type:'x', emoji:'🪢',
  q:{ar:'لديك لفة حبل طولها 2,5 متر وتقطع قطعاً طول كل قطعة 50 سنتيمتراً. كم قطعة تحصل عليها؟',fr:'Vous avez une bobine de corde de 2,5 m et vous coupez des morceaux de 50 cm. Combien obtenez-vous de morceaux ?',en:'You have a 2.5 m rope coil and cut 50 cm pieces. How many pieces do you get?'},
  steps:[
   {label:{ar:'تحويل طول اللفة إلى cm',fr:'Conversion en cm',en:'Convert to cm'}, expr:'2,5 m =', answer:250, unit:'cm'},
   {label:{ar:'عدد القطع',fr:'Nombre de morceaux',en:'Number of pieces'}, expr:'250 ÷ 50 =', answer:5, unit:'قطع'}
  ],
  exact:'250 ÷ 50 = 5 pièces'},
 {type:'x', emoji:'💰',
  q:{ar:'معك 6,00 € وسعر الكيلوغرام الواحد من الدقيق 3,00 €. كم غراماً يمكنك شراء؟',fr:'Vous avez 6,00 € et le kg de farine coûte 3,00 €. Combien de grammes pouvez-vous acheter ?',en:'You have €6.00 and flour costs €3.00 per kg. How many grams can you buy?'},
  steps:[
   {label:{ar:'الكمية بالكيلوغرام',fr:'Quantité en kg',en:'Quantity in kg'}, expr:'6,00 ÷ 3,00 =', answer:2, unit:'kg'},
   {label:{ar:'التحويل إلى الغرام',fr:'Conversion en grammes',en:'Convert to grams'}, expr:'2 kg =', answer:2000, unit:'g'}
  ],
  exact:'2 kg = 2 000 g'},
 {type:'x', emoji:'💰',
  q:{ar:'معك 4,50 € وسعر اللتر الواحد من العصير 6,00 €. كم سنتيلتراً يمكنك شراء؟',fr:'Vous avez 4,50 € et le litre de jus coûte 6,00 €. Combien de centilitres pouvez-vous acheter ?',en:'You have €4.50 and juice costs €6.00 per liter. How many centiliters can you buy?'},
  steps:[
   {label:{ar:'السعة باللتر',fr:'Capacité en litres',en:'Capacity in liters'}, expr:'4,50 ÷ 6,00 =', answer:0.75, unit:'L'},
   {label:{ar:'التحويل إلى السنتيلتر',fr:'Conversion en centilitres',en:'Convert to centiliters'}, expr:'0,75 L =', answer:75, unit:'cL'}
  ],
  exact:'0,75 L = 75 cL'},
 {type:'x', emoji:'🚛',
  q:{ar:'حوّل كتلة شحنة من 1,4 طن إلى الكيلوغرام ثم احسب تكلفتها بسعر 0,25 € للكيلوغرام.',fr:'Convertissez une charge de 1,4 tonne en kg puis calculez son coût à 0,25 € le kg.',en:'Convert a 1.4 tonne load to kg then calculate its cost at €0.25 per kg.'},
  steps:[
   {label:{ar:'التحويل إلى الكيلوغرام',fr:'Conversion en kg',en:'Convert to kilograms'}, expr:'1,4 t =', answer:1400, unit:'kg'},
   {label:{ar:'التكلفة الإجمالية',fr:'Coût total',en:'Total cost'}, expr:'1 400 × 0,25 =', answer:350, tolerance:0.011, unit:'€'}
  ],
  exact:'1 400 × 0,25 = 350,00 €'},
 {type:'x', emoji:'🌾',
  q:{ar:'اشترى مزارع 3 قناطير من الحبوب. حوّل الكتلة إلى الكيلوغرام ثم احسب السعر بسعر 0,22 € للكيلوغرام.',fr:'Un agriculteur achète 3 quintaux de céréales. Convertissez en kg puis calculez le prix à 0,22 € le kg.',en:'A farmer buys 3 quintals of grain. Convert to kg then calculate the price at €0.22 per kg.'},
  steps:[
   {label:{ar:'التحويل إلى الكيلوغرام',fr:'Conversion en kg',en:'Convert to kilograms'}, expr:'3 q =', answer:300, unit:'kg'},
   {label:{ar:'السعر الإجمالي',fr:'Prix total',en:'Total price'}, expr:'300 × 0,22 =', answer:66, tolerance:0.011, unit:'€'}
  ],
  exact:'300 × 0,22 = 66,00 €'},
 {type:'x', emoji:'⚖️',
  q:{ar:'عبوة أولى وزنها 250 غراماً بسعر 2,00 €، وعبوة ثانية وزنها 500 غرام بسعر 3,50 €. ما سعر الكيلوغرام للعبوة الثانية؟',fr:'Un 1er lot de 250 g coûte 2,00 € et un 2e lot de 500 g coûte 3,50 €. Quel est le prix au kg du 2e lot ?',en:'A 250 g pack costs €2.00 and a 500 g pack costs €3.50. What is the price per kg of the second?'},
  steps:[
   {label:{ar:'تحويل وزن العبوة الثانية',fr:'Conversion du 2e lot en kg',en:'Convert 2nd pack to kg'}, expr:'500 g =', answer:0.5, unit:'kg'},
   {label:{ar:'سعر الكيلوغرام للعبوة الثانية',fr:'Prix au kg du 2e lot',en:'Price per kg of 2nd'}, expr:'3,50 ÷ 0,5 =', answer:7, tolerance:0.011, unit:'€'}
  ],
  exact:'3,50 ÷ 0,5 = 7,00 €/kg'},
 {type:'x', emoji:'⚖️',
  q:{ar:'زجاجة أولى سعتها 50 سنتيلتر بسعر 1,50 €، وزجاجة ثانية سعتها 25 سنتيلتراً بسعر 0,90 €. ما سعر اللتر للزجاجة الأولى؟',fr:'Une 1re bouteille de 50 cL coûte 1,50 € et une 2e de 25 cL coûte 0,90 €. Quel est le prix au litre de la 1re ?',en:'A 50 cL bottle costs €1.50 and a 25 cL bottle costs €0.90. What is the price per liter of the first?'},
  steps:[
   {label:{ar:'تحويل سعة الزجاجة الأولى',fr:'Conversion de la 1re en L',en:'Convert 1st to liters'}, expr:'50 cL =', answer:0.5, unit:'L'},
   {label:{ar:'سعر اللتر للزجاجة الأولى',fr:'Prix au litre de la 1re',en:'Price per liter of 1st'}, expr:'1,50 ÷ 0,5 =', answer:3, tolerance:0.011, unit:'€'}
  ],
  exact:'1,50 ÷ 0,5 = 3,00 €/L'},
 {type:'masse', emoji:'🫘',
  q:{ar:'كم ثمن علبتين من الفاصوليا الخضراء، وزن كل واحدة 440 غراماً، إذا كان سعر الكيلوغرام 3,28 €؟',fr:'Combien coûtent 2 boîtes de haricots verts de 440 g chacune, sachant que le prix au kilogramme est de 3,28 € ?',en:'How much do 2 cans of green beans of 440 g each cost, if the price per kilogram is €3.28?'},
  steps:[
   {label:{ar:'الكتلة الإجمالية بالغرام',fr:'Masse totale en grammes',en:'Total mass in grams'}, expr:'2 × 440 g =', answer:880, unit:'g'},
   {label:{ar:'التحويل إلى الكيلوغرام',fr:'Conversion en kilogrammes',en:'Convert to kilograms'}, expr:'880 g =', answer:0.88, unit:'kg'},
   {label:{ar:'السعر الإجمالي',fr:'Prix total',en:'Total price'}, expr:'0,88 × 3,28 =', answer:2.89, tolerance:0.011, unit:'€'}
  ],
  exact:'0,88 × 3,28 = 2,8864 € ≈ 2,89 €'},
 {type:'masse', emoji:'🍅',
  q:{ar:'كم ثمن 3 علب من الطماطم المقشرة وزن كل منها 800 غرام بسعر 0,63 € للكيلوغرام؟',fr:'Combien coûtent 3 boîtes de 800 g de tomates pelées dont le prix au kg est de 0,63 € ?',en:'How much do 3 cans of 800 g peeled tomatoes cost at €0.63 per kg?'},
  steps:[
   {label:{ar:'الكتلة الإجمالية بالغرام',fr:'Masse totale en grammes',en:'Total mass in grams'}, expr:'3 × 800 g =', answer:2400, unit:'g'},
   {label:{ar:'التحويل إلى الكيلوغرام',fr:'Conversion en kilogrammes',en:'Convert to kilograms'}, expr:'2 400 g =', answer:2.4, unit:'kg'},
   {label:{ar:'السعر الإجمالي',fr:'Prix total',en:'Total price'}, expr:'2,4 × 0,63 =', answer:1.51, tolerance:0.011, unit:'€'}
  ],
  exact:'2,4 × 0,63 = 1,512 € ≈ 1,51 €'},
 {type:'masse', emoji:'🧀',
  q:{ar:'كم تبلغ قيمة 24 قطعة جبن صغير في عبوات 50 غراماً بسعر 2,75 € للكيلوغرام؟',fr:'Combien valent 24 petits suisses en pots de 50 g coûtant 2,75 € le kg ?',en:'How much are 24 small cheeses in 50 g pots costing €2.75 per kg?'},
  steps:[
   {label:{ar:'الكتلة الإجمالية بالغرام',fr:'Masse totale en grammes',en:'Total mass in grams'}, expr:'24 × 50 g =', answer:1200, unit:'g'},
   {label:{ar:'التحويل إلى الكيلوغرام',fr:'Conversion en kilogrammes',en:'Convert to kilograms'}, expr:'1 200 g =', answer:1.2, unit:'kg'},
   {label:{ar:'السعر الإجمالي',fr:'Prix total',en:'Total price'}, expr:'1,2 × 2,75 =', answer:3.3, tolerance:0.011, unit:'€'}
  ],
  exact:'1,2 × 2,75 = 3,30 €'},
 {type:'capacite', emoji:'🫒',
  q:{ar:'ما سعر زجاجة زيت زيتون سعتها 75 سنتيلتر بسعر 6,07 € للتر؟',fr:"Quel est le prix d\'une bouteille de 75 cL d'huile d'olive à 6,07 € le litre ?",en:'What is the price of a 75 cL bottle of olive oil at €6.07 per liter?'},
  steps:[
   {label:{ar:'التحويل إلى اللتر',fr:'Conversion en litres',en:'Convert to liters'}, expr:'75 cL =', answer:0.75, unit:'L'},
   {label:{ar:'السعر الإجمالي',fr:'Prix total',en:'Total price'}, expr:'0,75 × 6,07 =', answer:4.55, tolerance:0.011, unit:'€'}
  ],
  exact:'0,75 × 6,07 = 4,5525 € ≈ 4,55 €'}
];
let sd = null;
window.startSheetD = function(){
  sd = { items:[...SHEETD].sort(()=>Math.random()-0.5), idx:0, step:0, input:'', fb:'', fbCls:'', errors:0, attempts:0, revealed:false };
  renderSD();
};
function sdBdi(txt){
  return txt.replace(/([A-Za-z0-9][A-Za-z0-9.,€\/%]*(?:\s*(?:kg|km\/h|km|h|min|s|g|mg|cg|dg|dag|hg|€|%|L|mL|cL|dL|daL|hL|kL))?)/g, '<bdi>$1</bdi>');
}
function sdStepHint(prob, st){
  const i = prob.steps.indexOf(st);
  if(st.unit==='kg') return {ar:'💡 من الغرام إلى الكيلوغرام: نقسم على 1000 (الفاصلة 3 أعمدة يساراً).',fr:'💡 De g vers kg : on divise par 1 000 (virgule 3 colonnes à gauche).',en:'💡 From g to kg: divide by 1,000 (decimal point 3 columns left).'};
  if(st.unit==='L') return {ar:'💡 من السنتيلتر إلى اللتر: نقسم على 100 (الفاصلة عمودان يساراً).',fr:'💡 De cL vers L : on divise par 100 (virgule 2 colonnes à gauche).',en:'💡 From cL to L: divide by 100 (decimal point 2 columns left).'};
  if(st.unit==='g') return {ar:'💡 اضرب عدد العلب في وزن العلبة الواحدة.',fr:'💡 Multiplie le nombre de boîtes par la masse d\'une boîte.',en:'💡 Multiply the number of cans by the mass of one can.'};
  return {ar:'💡 اضرب الكتلة (أو السعة) بالكيلوغرام/اللتر في السعر، ثم قرّب إلى منزلتين عشريتين.',fr:'💡 Multiplie la masse (ou le volume) par le prix, puis arrondis à 2 décimales.',en:'💡 Multiply mass (or volume) by the price, then round to 2 decimals.'};
}
function sdConvTab(prob){
  const units = prob.steps.map(st=>st.unit);
  for(const u of units){
    if(['kg','g','mg','cg','dg','dag','hg','t','q'].includes(u)) return 'masse';
    if(['L','mL','cL','dL','daL','hL','kL'].includes(u)) return 'capacite';
    if(['m','cm','mm','dm','dam','hm','km'].includes(u)) return 'longueur';
  }
  return null;
}
function renderSD(){
  try{ const t = sdConvTab(sd.items[sd.idx]); if(t && typeof setConvType==="function") setConvType(t); }catch(e){}
  const s = sd; const prob = s.items[s.idx];
  const totalSteps = prob.steps.length;
  const st = prob.steps[s.step];
  let stepsHtml = prob.steps.map((p,i)=>{
    let cls = '', content = '';
    if(i < s.step){ cls='color:#4ade80'; content = `<b dir="ltr">${p.expr} ${fmtSD(p.answer)} ${p.unit}</b> ✅`; }
    else if(i === s.step){ cls='font-weight:700'; content = `<b dir="ltr">${p.expr} ?</b>`; }
    else { cls='opacity:.45'; content = `<b dir="ltr">${p.expr} ?</b>`; }
    return `<div style="${cls};font-size:.9rem;margin:4px 0">${i+1}. ${p.label[LANG]}<br>${content}</div>`;
  }).join('');
  const finished = s.step >= totalSteps;
  const hint = finished ? null : sdStepHint(prob, st);
  let html = `<div class="qbar"><span>${LANG==='ar'?'مسألة':'Problème'} ${s.idx+1} / ${s.items.length}</span><span>${LANG==='ar'?'خطوة':'Étape'} ${Math.min(s.step+1,totalSteps)} / ${totalSteps}</span></div>
   <div class="card">
    <div style="font-size:2rem;text-align:center">${prob.emoji}</div>
    <div class="qtext" ${LANG==='ar'?'dir="rtl"':''} style="font-size:1rem;line-height:1.7;margin-bottom:10px">${sdBdi(prob.q[LANG])}</div>
    ${stepsHtml}
    ${!finished ? `
    <div dir="ltr" style="background:#020617;border:2px solid var(--accent);border-radius:12px;padding:12px;text-align:center;font-size:1.4rem;font-weight:800;min-height:52px;margin:8px 0">
      ${s.input || '<span style="color:var(--line)">?</span>'} <span style="color:var(--accent);font-size:.95rem">${st.unit}</span>
    </div>
    <div class="keypad" style="grid-template-columns:repeat(4,1fr)">
      ${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="key" onclick="sdDigit(${n})">${n}</button>`).join('')}
      <button class="key" onclick="sdDigit(0)">0</button>
      <button class="key" onclick="sdComma()">,</button>
      <button class="key action" onclick="sdBack()">⌫</button>
      <button class="key help" onclick="sdHint()">💡</button>
      ${s.revealed
        ? `<button class="key go" style="grid-column:span 3" onclick="sdContinue()">${LANG==='ar'?'✔ أكمل':'✔ Continuer'}</button>`
        : `<button class="key go" style="grid-column:span 3" onclick="sdCheck()">${LANG==='ar'?'تحقق':'Vérifier'}</button>`}
    </div>
    ${s.showHint?`<div class="fb helpb">${hint[LANG]}</div>`:''}
    ` : `
    <div class="fb ok" style="margin-top:8px">🏁 <b dir="ltr">${prob.exact}</b><br><span style="font-size:.85rem">${LANG==='ar'?'انتهت المسألة — القيمة الدقيقة حُسبت ثم قُرّبت إلى منزلتين':LANG==='fr'?'Problème terminé — valeur exacte calculée puis arrondie à 2 décimales':'Problem done — exact value computed then rounded to 2 decimals'}</span></div>
    <button class="bigbtn next" onclick="sdNext()">${s.idx+1<s.items.length?(LANG==='ar'?'التالي':'Suivant'):(LANG==='ar'?'النتيجة':'Résultat')}</button>
    `}
    ${s.fb?`<div class="fb ${s.fbCls}" style="margin-top:8px">${s.fb}</div>`:''}
   </div>`;
  show(html);
}
function fmtSD(x){
  let st = String(Math.round(x*100000)/100000);
  return st.replace('.',',');
}
window.sdDigit = function(n){ if(sd.fb) sd.fb=''; if(sd.input.replace(/[.,]/,'').length<8) sd.input+=String(n); renderSD(); };
window.sdComma = function(){ if(!sd.input.includes(',')) sd.input += (sd.input===''?'0,':','); renderSD(); };
window.sdBack = function(){ sd.input = sd.input.slice(0,-1); renderSD(); };
window.sdHint = function(){ sd.showHint=!sd.showHint; renderSD(); try{ if(sd.showHint&&typeof tone==='function'){tone(880,0,0.08,'sine',0.12);} }catch(e){} };
window.sdCheck = function(){
  const s = sd; const prob = s.items[s.idx]; const st = prob.steps[s.step];
  if(!s.input){ s.fb = LANG==='ar'?'اكتب جواباً أولاً':LANG==='fr'?'Écris d’abord une réponse':'Write an answer first'; s.fbCls='warn'; renderSD(); return; }
  const val = parseFloat(s.input.replace(',','.'));
  const tol = st.tolerance || 0.001;
  if(Math.abs(val - st.answer) < tol){
    s.step++; s.input=''; s.fb=''; s.showHint=false; s.attempts=0; s.revealed=false;
    if(s.step >= prob.steps.length){ if(typeof reactCorrect==='function') reactCorrect(); }
    else if(typeof tone==='function') tone(880, 0, 0.09, 'sine', 0.15);
  } else {
    s.errors++;
    s.attempts++;
    let tip = '';
    if(Math.abs(val - st.answer*10) < tol*10 || Math.abs(val - st.answer/10) < tol) tip = LANG==='ar'?'راجع موضع الفاصلة':LANG==='fr'?'Vérifie la virgule':'Check the decimal point';
    if(s.attempts >= 3){
      s.revealed = true;
      const ansTxt = `${st.expr} <b>${fmtSD(st.answer)} ${st.unit}</b>`;
      s.fb = `📖 ${LANG==='ar'?'الجواب الصحيح':LANG==='fr'?'La bonne réponse':'The correct answer'}: <b dir="ltr">${ansTxt}</b>`;
      s.fbCls='helpb';
    } else {
      s.fb = `❌ ${LANG==='ar'?'حاول مجدداً':LANG==='fr'?'Essaie encore':'Try again'} (${s.attempts}/3)${tip?' — '+tip:''}`;
      s.fbCls='bad';
    }
    if(typeof reactWrong==='function') reactWrong();
  }
  renderSD();
};
window.sdContinue = function(){
  const s = sd;
  s.step++; s.input=''; s.fb=''; s.showHint=false; s.attempts=0; s.revealed=false;
  renderSD();
};
window.sdNext = function(){
  const s = sd;
  if(s.idx+1 < s.items.length){ s.idx++; s.step=0; s.input=''; s.fb=''; s.showHint=false; s.attempts=0; s.revealed=false; renderSD(); }
  else show(`<div class="card" style="text-align:center"><div style="font-size:2.4rem">${s.errors===0?'🏆':s.errors<=4?'💪':'📖'}</div>
    <div style="font-size:1.15rem;font-weight:800;margin:8px 0">${LANG==='ar'?'أنجزت كل المسائل':'Tous les problèmes terminés'} — ❌ ${s.errors}</div>
    <button class="bigbtn next" onclick="startSheetD()">🔄</button></div>`);
};

})();
