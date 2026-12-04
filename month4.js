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
  M4Q.forEach(q=>{
    if(!q.hint)q.hint={ar:'فكّر خطوة خطوة: ما العملية الأولى؟',fr:'Réfléchis étape par étape : quelle opération d’abord ?',en:'Think step by step: which operation first?'};
  });
}
attachHintsM4();
window.viewM4Menu=function(){
  const ar=LANG==='ar';
  let html='';
  html+=`<div class="lesson" onclick="nav(viewM4Theory,[],'📖')">
   <div class="lt">📖 ${T3('نظرية الشهر الرابع','Théorie du mois 4','Month 4 theory')}</div>
   <div class="ls">${T3('أعداد صحيحة • عشرية • كسور • أولويات • تقريب','entiers • décimaux • fractions • priorités • arrondis','integers • decimals • fractions • priorities • rounding')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startM4Quiz,[],'🎯')">
   <div class="lt">🎯 ${T3('اختبار الشهر الرابع','Quiz du mois 4','Month 4 quiz')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  show(html);
  fabVis(false);
};
window.viewM4Theory=function(){
  const ar=LANG==='ar';
  let h='<div style="padding:6px">';
  const H2=(e,t)=>'<div style="font-weight:800;color:var(--gold);margin:10px 0 4px">'+e+' '+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.86rem;line-height:2">'+c+'</div>';
  h+=H2('📐','Périmètre — '+(ar?'المحيط':'périmètre'));
  h+=card('<table class="mini" dir="ltr" style="font-size:.82rem;margin:0 auto;text-align:left"><tr><td>carré</td><td>4 × côté</td></tr><tr><td>rectangle</td><td>(L + l) × 2</td></tr><tr><td>cercle</td><td>2 × π × r</td></tr></table>'+(ar?'π ≈ 3,14 — المحيط هو طول الحدود الخارجية':'π ≈ 3,14'));
  h+=H2('🟦','Aire — '+(ar?'المساحة':'aire'));
  h+=card('<table class="mini" dir="ltr" style="font-size:.82rem;margin:0 auto;text-align:left"><tr><td>carré</td><td>c × c</td></tr><tr><td>rectangle</td><td>L × l</td></tr><tr><td>triangle</td><td>(base × hauteur) ÷ 2</td></tr><tr><td>disque</td><td>π × r × r</td></tr></table>'+(ar?'الوحدة دائماً مربعة: cm²':'unité : cm²'));
  h+=H2('📦','Volume — '+(ar?'الحجم':'volume'));
  h+=card('<table class="mini" dir="ltr" style="font-size:.82rem;margin:0 auto;text-align:left"><tr><td>cube</td><td>c × c × c</td></tr><tr><td>pavé</td><td>L × l × h</td></tr></table>'+(ar?'الوحدة مكعبة: cm³ — وللتر: 1 L = 1 dm³ = 1000 cm³':'unité : cm³ — 1 L = 1 dm³'));
  h+=H2('📏','Pythagore — '+(ar?'فيثاغورس':'Pythagore'));
  h+=card((ar?'في المثلث القائم فقط: الوتر² = الضلع² + الضلع²':'dans un triangle rectangle : hypoténuse² = a² + b²')+'<br><span dir="ltr">c² = a² + b² → 3-4-<b>5</b> • 5-<b>12</b>-13</span><br>📌 '+(ar?'للوتر اجمع المربعين ثم جذر — وللضلع اطرح ثم جذر':'hypoténuse : additionne puis racine — côté : soustrais puis racine'));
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
  let html=`<div class="qbar"><div class="qbar-fill" style="width:${qz.idx/qz.qs.length*100}%"></div></div>`;
  html+=`<div style="font-size:.8rem;opacity:.7;margin:4px 0">${qz.idx+1}/${qz.qs.length}</div>`;
  html+=`<div class="qq">${q.q[LANG]||q.q.ar}</div>`;
  html+='<div id="m4Opts">'+q.opts.map((o,i)=>`<button class="qopt" onclick="m4Pick(${i})">${o}</button>`).join('')+'</div>';
  html+=`<button class="btn" style="background:#e08c2e;margin-top:6px" onclick="document.getElementById('m4Feed').innerHTML='<div style=&quot;background:#4a3b1c;border:1px solid #e08c2e;border-radius:8px;padding:8px;margin:6px 0;font-size:.88rem&quot;>💡 '+window.__m4.qs[window.__m4.idx].hint[LANG||'ar']+'</div>'">💡 ${T3('تلميح','Indice','Hint')}</button>`;
  html+='<div id="m4Feed"></div>';
  document.getElementById('root').innerHTML=html;
  fabVis(false);
};
window.m4Pick=function(i){
  const qz=window.__m4, q=qz.qs[qz.idx];
  const btns=document.querySelectorAll('#m4Opts .qopt');
  btns.forEach(b=>b.disabled=true);
  const ok=i===q.correct;
  if(ok)qz.score++;
  btns[q.correct].classList.add('good');
  if(!ok)btns[i].classList.add('bad');
  document.getElementById('m4Feed').innerHTML=
   `<div style="text-align:center;font-size:3rem;margin:4px 0">${ok?'👏':'😢'}</div>`+
   `<div style="background:${ok?'#1e4620':'#5a2323'};border-radius:8px;padding:10px;margin:6px 0;font-size:.86rem;line-height:1.9" dir="auto">${q.expl[LANG]||q.expl.ar}</div>`+
   `<button class="btn" style="font-size:1.05rem;padding:12px" onclick="m4Next()">${qz.idx+1<qz.qs.length?(LANG==='ar'?'التالي ←':'Suivant →'):(LANG==='ar'?'🏁 النتيجة':'🏁 Résultat')}</button>`;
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
