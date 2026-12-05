// ===== MOIS 1 — calcul de base (CAP CIP) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
const M4Q=[
 {q:{ar:"محيط مربع ضلعه 5 cm؟",fr:"Périmètre d’un carré de côté 5 cm ?",en:"Perimeter of a square side 5 cm?"},opts:["20 cm","25 cm","10 cm"],correct:0,expl:{ar:"4 × 5 = 20 cm",fr:"4 × 5 = 20 cm",en:"4 × 5 = 20 cm"}},
 {q:{ar:"محيط مستطيل 8 × 3 cm؟",fr:"Périmètre d’un rectangle 8 × 3 cm ?",en:"Perimeter of a rectangle 8 × 3 cm?"},opts:["24 cm","22 cm","11 cm"],correct:1,expl:{ar:"(8+3) × 2 = 22 cm",fr:"(8+3) × 2 = 22 cm",en:"(8+3) × 2 = 22 cm"}},
 {q:{ar:"محيط دائرة نصف قطرها 5 cm؟ (π ≈ 3,14)",fr:"Périmètre d’un cercle de rayon 5 cm ?",en:"Circumference of a circle radius 5 cm?"},opts:["31,4 cm","15,7 cm","78,5 cm"],correct:0,expl:{ar:"2 × 3,14 × 5 = 31,4 cm",fr:"2 × 3,14 × 5 = 31,4 cm",en:"2 × 3,14 × 5 = 31,4 cm"}},
 {q:{ar:"مساحة مربع ضلعه 6 cm؟",fr:"Aire d’un carré de côté 6 cm ?",en:"Area of a square side 6 cm?"},opts:["12 cm²","36 cm²","24 cm²"],correct:1,expl:{ar:"6 × 6 = 36 cm²",fr:"6 × 6 = 36 cm²",en:"6 × 6 = 36 cm²"}},
 {q:{ar:"مساحة مستطيل 7 × 4 cm؟",fr:"Aire d’un rectangle 7 × 4 cm ?",en:"Area of a rectangle 7 × 4 cm?"},opts:["28 cm²","22 cm²","11 cm²"],correct:0,expl:{ar:"7 × 4 = 28 cm²",fr:"7 × 4 = 28 cm²",en:"7 × 4 = 28 cm²"}},
 {q:{ar:"مساحة مثلث قاعدته 10 cm وارتفاعه 6 cm؟",fr:"Aire d’un triangle base 10 cm hauteur 6 cm ?",en:"Area of a triangle base 10 cm height 6 cm?"},opts:["60 cm²","30 cm²","16 cm²"],correct:1,expl:{ar:"(10 × 6) ÷ 2 = 30 cm²",fr:"(10 × 6) ÷ 2 = 30 cm²",en:"(10 × 6) ÷ 2 = 30 cm²"}},
 {q:{ar:"حجم مكعب ضلعه 3 cm؟",fr:"Volume d’un cube de côté 3 cm ?",en:"Volume of a cube side 3 cm?"},opts:["9 cm³","27 cm³","18 cm³"],correct:1,expl:{ar:"3 × 3 × 3 = 27 cm³",fr:"3 × 3 × 3 = 27 cm³",en:"3 × 3 × 3 = 27 cm³"}},
 {q:{ar:"حجم متوازي مستطيلات 5 × 4 × 2 cm؟",fr:"Volume d’un pavé 5 × 4 × 2 cm ?",en:"Volume of a cuboid 5 × 4 × 2 cm?"},opts:["40 cm³","11 cm³","20 cm³"],correct:0,expl:{ar:"5 × 4 × 2 = 40 cm³",fr:"5 × 4 × 2 = 40 cm³",en:"5 × 4 × 2 = 40 cm³"}},
 {q:{ar:"مثلث قائم: الضلعان 3 و4 — الوتر؟",fr:"Triangle rectangle : côtés 3 et 4 — hypoténuse ?",en:"Right triangle: sides 3 and 4 — hypotenuse?"},opts:["5","6","7"],correct:0,expl:{ar:"√(9+16) = √25 = 5",fr:"√(9+16) = √25 = 5",en:"√(9+16) = √25 = 5"}},
 {q:{ar:"مثلث قائم: وتر 13 وضلع 5 — الضلع الآخر؟",fr:"Hypoténuse 13, côté 5 — autre côté ?",en:"Hypotenuse 13, side 5 — other side?"},opts:["8","12","10"],correct:1,expl:{ar:"√(169−25) = √144 = 12",fr:"√(169−25) = √144 = 12",en:"√(169−25) = √144 = 12"}}
];
function attachHintsM4(){
  const HM={0:'المحيط = مجموع الأضلاع الأربعة المتساوية',1:'لا تنسَ أن للمستطيل ضلعين من كل نوع',2:'محيط الدائرة يحتاج نصف القطر — 2πr',3:'المساحة = الضلع × نفسه، والوحدة مربعة',4:'الطول × العرض مباشرة',5:'المثلث نصف مستطيل — اضرب ثم اقسم على 2',6:'الحجم ثلاثي الأبعاد: اضرب الضلع بنفسه 3 مرات',7:'ثلاثة أبعاد = ثلاثة أعداد مضروبة',8:'اجمع مربعي الضلعين ثم خذ الجذر',9:'هنا نعرف الوتر — اطرح المربعين بدل الجمع'};
  M4Q.forEach((q,i)=>{
    const ht=HM[i]||'فكّر خطوة خطوة';
    q.hint={ar:ht,fr:ht,en:ht};
  });
}
attachHintsM4();
window.viewM4Menu=function(){
  const ar=LANG==='ar';
  let html='';
  html+=`<div class="lesson" onclick="nav(viewM4Theory,[],'📖')">
   <div class="lt">📖 ${T3('نظرية الشهر الرابع','Théorie du mois 4','Month 4 theory')}</div>
   <div class="ls">${T3('أعداد صحيحة • عشرية • كسور • أولويات • تقريب','entiers • décimaux • fractions • priorités • arrondis','integers • decimals • fractions • priorities • rounding')}</div></div>`;
  html+=`<div class="lesson" onclick="startM4Quiz()">
   <div class="lt">🎯 ${T3('اختبار الشهر الرابع','Quiz du mois 4','Month 4 quiz')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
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
   '📌 '+(ar?'احفظ الثلاثيتين: 3-4-5 و 5-12-13 — تتكرر كثيراً في CAP':'retiens 3-4-5 et 5-12-13 — très fréquent au CAP'));
  h+='</div>';
  document.getElementById('root').innerHTML=h;
  fabVis(false);
};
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
    <span style="font-size:.95rem;color:var(--gold);font-weight:700">🏛️ CAP</span></div>`;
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
