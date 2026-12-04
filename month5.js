// ===== MOIS 1 — calcul de base (CAP CIP) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
const M5Q=[
 {q:{ar:"متوسط: 10، 12، 14؟",fr:"Moyenne de 10, 12, 14 ?",en:"Mean of 10, 12, 14?"},opts:["12","13","36"],correct:0,expl:{ar:"(10+12+14) ÷ 3 = 36 ÷ 3 = 12",fr:"(10+12+14) ÷ 3 = 36 ÷ 3 = 12",en:"(10+12+14) ÷ 3 = 36 ÷ 3 = 12"}},
 {q:{ar:"متوسط: 5، 8، 10، 13؟",fr:"Moyenne de 5, 8, 10, 13 ?",en:"Mean of 5, 8, 10, 13?"},opts:["9","10","36"],correct:0,expl:{ar:"(5+8+10+13) ÷ 4 = 36 ÷ 4 = 9",fr:"(5+8+10+13) ÷ 4 = 36 ÷ 4 = 9",en:"(5+8+10+13) ÷ 4 = 36 ÷ 4 = 9"}},
 {q:{ar:"الوسيط لـ: 3، 7، 9، 11، 15؟",fr:"Médiane de 3, 7, 9, 11, 15 ?",en:"Median of 3, 7, 9, 11, 15?"},opts:["9","7","11"],correct:0,expl:{ar:"القيمة الوسطى بعد الترتيب = 9",fr:"القيمة الوسطى بعد الترتيب = 9",en:"القيمة الوسطى بعد الترتيب = 9"}},
 {q:{ar:"أنتج مصنع في 5 أيام: 100، 120، 80، 100، 100 قطعة — المتوسط اليومي؟",fr:"Production sur 5 jours : 100, 120, 80, 100, 100 — moyenne ?",en:"5 days production: 100, 120, 80, 100, 100 — mean?"},opts:["100","120","500"],correct:0,expl:{ar:"500 ÷ 5 = 100",fr:"500 ÷ 5 = 100",en:"500 ÷ 5 = 100"}},
 {q:{ar:"من 200 قطعة، 8 معيبة — النسبة؟",fr:"Sur 200 pièces, 8 défectueuses — pourcentage ?",en:"Of 200 items, 8 defective — percentage?"},opts:["4 %","8 %","2 %"],correct:0,expl:{ar:"8 ÷ 200 × 100 = 4 %",fr:"8 ÷ 200 × 100 = 4 %",en:"8 ÷ 200 × 100 = 4 %"}},
 {q:{ar:"في مخطط دائري، 50% من الإنتاج يوم الاثنين من 400 قطعة؟",fr:"Diagramme circulaire : 50 % de 400 pièces ?",en:"Pie chart: 50% of 400 items?"},opts:["100","200","50"],correct:1,expl:{ar:"400 × 50/100 = 200",fr:"400 × 50/100 = 200",en:"400 × 50/100 = 200"}},
 {q:{ar:"احتمال سحب كرة حمراء من 3 حمر و7 زرق؟",fr:"Probabilité de tirer une boule rouge parmi 3 rouges et 7 bleues ?",en:"Probability of red among 3 red and 7 blue?"},opts:["3/10","3/7","7/10"],correct:0,expl:{ar:"الحالات المواتية ÷ الكل = 3/10",fr:"الحالات المواتية ÷ الكل = 3/10",en:"الحالات المواتية ÷ الكل = 3/10"}},
 {q:{ar:"احتمال ظهور عدد زوجي عند رمي نرد؟",fr:"Probabilité d’un nombre pair au dé ?",en:"Probability of even number on a die?"},opts:["1/2","1/3","1/6"],correct:0,expl:{ar:"2،4،6 ← 3 من 6 = 1/2",fr:"2،4،6 ← 3 من 6 = 1/2",en:"2،4،6 ← 3 من 6 = 1/2"}},
 {q:{ar:"التكرار النسبي (fréquence) لـ 6 من 30؟",fr:"Fréquence de 6 sur 30 ?",en:"Frequency of 6 out of 30?"},opts:["0,2","0,5","0,6"],correct:0,expl:{ar:"6 ÷ 30 = 0,2 = 20%",fr:"6 ÷ 30 = 0,2 = 20%",en:"6 ÷ 30 = 0,2 = 20%"}},
 {q:{ar:"وسيط: 4، 8، 12، 16؟ (عدد زوجي)",fr:"Médiane de 4, 8, 12, 16 ? (pair)",en:"Median of 4, 8, 12, 16?"},opts:["8","10","12"],correct:1,expl:{ar:"(8+12) ÷ 2 = 10",fr:"(8+12) ÷ 2 = 10",en:"(8+12) ÷ 2 = 10"}}
];
function attachHintsM5(){
  M5Q.forEach(q=>{
    if(!q.hint)q.hint={ar:'فكّر خطوة خطوة: ما العملية الأولى؟',fr:'Réfléchis étape par étape : quelle opération d’abord ?',en:'Think step by step: which operation first?'};
  });
}
attachHintsM5();
window.viewM5Menu=function(){
  const ar=LANG==='ar';
  let html='';
  html+=`<div class="lesson" onclick="nav(viewM5Theory,[],'📖')">
   <div class="lt">📖 ${T3('نظرية الشهر الرابع','Théorie du mois 4','Month 4 theory')}</div>
   <div class="ls">${T3('أعداد صحيحة • عشرية • كسور • أولويات • تقريب','entiers • décimaux • fractions • priorités • arrondis','integers • decimals • fractions • priorities • rounding')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startM5Quiz,[],'🎯')">
   <div class="lt">🎯 ${T3('اختبار الشهر الرابع','Quiz du mois 4','Month 4 quiz')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  show(html);
  fabVis(false);
};
window.viewM5Theory=function(){
  const ar=LANG==='ar';
  let h='<div style="padding:6px">';
  const H2=(e,t)=>'<div style="font-weight:800;color:var(--gold);margin:10px 0 4px">'+e+' '+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.86rem;line-height:2">'+c+'</div>';
  h+=H2('📊','Moyenne — '+(ar?'المتوسط':'moyenne'));
  h+=card((ar?'المتوسط = مجموع القيم ÷ عددها':'moyenne = somme ÷ effectif')+'<br><span dir="ltr">(10+12+14) ÷ 3 = <b>12</b></span>');
  h+=H2('📈','Médiane — '+(ar?'الوسيط':'médiane'));
  h+=card((ar?'رتّب القيم وخذ الوسطى — وإن كان العدد زوجياً خذ متوسط الوسطين':'range les valeurs, prends celle du milieu — si pair, moyenne des deux')+'<br><span dir="ltr">3,7,9,11,15 → <b>9</b> • 4,8,12,16 → (8+12)÷2 = <b>10</b></span>');
  h+=H2('🔢','Fréquence — '+(ar?'التكرار النسبي':'fréquence'));
  h+=card('<span dir="ltr">fréquence = effectif ÷ total</span><br><span dir="ltr">6/30 = 0,2 = <b>20 %</b></span>');
  h+=H2('🎲','Probabilités — '+(ar?'الاحتمالات':'probabilités'));
  h+=card((ar?'الاحتمال = الحالات المواتية ÷ كل الحالات':'probabilité = cas favorables ÷ cas possibles')+'<br><span dir="ltr">3 rouges / 10 boules = <b>3/10</b> • pair au dé = 3/6 = <b>1/2</b></span>');
  h+=H2('📉','Diagrammes — '+(ar?'المخططات':'diagrammes'));
  h+=card((ar?'أعمدة bâtons • دائري circulaire • منحنى courbe — النسبة في الدائري: النسبة × الكل':'bâtons, circulaire, courbe'));
  h+='</div>';
  document.getElementById('root').innerHTML=h;
  fabVis(false);
};
window.startM5Quiz=function(){
  const qs=M5Q.slice().sort(()=>Math.random()-0.5);
  window.__m5={qs,idx:0,score:0};
  nav(renderM5Q,[],'🎯');
};
window.renderM5Q=function(){
  const qz=window.__m5, q=qz.qs[qz.idx];
  let html=`<div class="qbar"><div class="qbar-fill" style="width:${qz.idx/qz.qs.length*100}%"></div></div>`;
  html+=`<div style="font-size:.8rem;opacity:.7;margin:4px 0">${qz.idx+1}/${qz.qs.length}</div>`;
  html+=`<div class="qq">${q.q[LANG]||q.q.ar}</div>`;
  html+='<div id="m5Opts">'+q.opts.map((o,i)=>`<button class="qopt" onclick="m5Pick(${i})">${o}</button>`).join('')+'</div>';
  html+=`<button class="btn" style="background:#e08c2e;margin-top:6px" onclick="document.getElementById('m5Feed').innerHTML='<div style=&quot;background:#4a3b1c;border:1px solid #e08c2e;border-radius:8px;padding:8px;margin:6px 0;font-size:.88rem&quot;>💡 '+window.__m5.qs[window.__m5.idx].hint[LANG||'ar']+'</div>'">💡 ${T3('تلميح','Indice','Hint')}</button>`;
  html+='<div id="m5Feed"></div>';
  document.getElementById('root').innerHTML=html;
  fabVis(false);
};
window.m5Pick=function(i){
  const qz=window.__m5, q=qz.qs[qz.idx];
  const btns=document.querySelectorAll('#m5Opts .qopt');
  btns.forEach(b=>b.disabled=true);
  const ok=i===q.correct;
  if(ok)qz.score++;
  btns[q.correct].classList.add('good');
  if(!ok)btns[i].classList.add('bad');
  document.getElementById('m5Feed').innerHTML=
   `<div style="text-align:center;font-size:3rem;margin:4px 0">${ok?'👏':'😢'}</div>`+
   `<div style="background:${ok?'#1e4620':'#5a2323'};border-radius:8px;padding:10px;margin:6px 0;font-size:.86rem;line-height:1.9" dir="auto">${q.expl[LANG]||q.expl.ar}</div>`+
   `<button class="btn" style="font-size:1.05rem;padding:12px" onclick="m5Next()">${qz.idx+1<qz.qs.length?(LANG==='ar'?'التالي ←':'Suivant →'):(LANG==='ar'?'🏁 النتيجة':'🏁 Résultat')}</button>`;
  if(typeof tone==='function')tone(ok?880:220,0,0.15,ok?'sine':'sawtooth',0.1);
};
window.m5Next=function(){
  const qz=window.__m5;
  qz.idx++;
  if(qz.idx>=qz.qs.length){
    const pct=Math.round(qz.score/qz.qs.length*100);
    document.getElementById('root').innerHTML=`<div style="text-align:center;padding:30px 10px">
     <div style="font-size:3rem">${pct>=80?'🏆':pct>=50?'💪':'📚'}</div>
     <div style="font-size:1.4rem;font-weight:800;margin:8px 0">${qz.score}/${qz.qs.length} — ${pct}%</div>
     <button class="btn" onclick="startM5Quiz()">🔄 ${T3('إعادة','Recommencer','Retry')}</button>
     <button class="btn" style="background:#555;margin-top:6px" onclick="viewM5Menu()">← Menu</button></div>`;
    return;
  }
  renderM5Q();
};
})();
