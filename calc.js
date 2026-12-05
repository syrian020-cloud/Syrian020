/* calc.js — Calculatrice Multi-Mode Math & Unités pour CAP Pro
 * Modes: Scientifique & Fractions, Équations & Proportionnalité,
 * Géométrie, Convertisseur d'unités (lié aux tableaux de conversion).
 * Uses globals from cap.html: LANG, tone, sndCorrect, sndWrong, show, nav,
 * upow, tb, miniTableHTML, speak. */
(function(){
'use strict';

/* ---------- translations ---------- */
const CS = {
  calcTitle:   {ar:'🧮 الآلة الحاسبة', fr:'🧮 Calculatrice', en:'🧮 Calculator'},
  calcSub:     {ar:'أربعة أوضاع: علمية، معادلات، هندسة، تحويل وحدات', fr:'Quatre modes : scientifique, équations, géométrie, conversions', en:'Four modes: scientific, equations, geometry, conversions'},
  mSci:        {ar:'🔬 علمية وكسور', fr:'🔬 Scientifique & fractions', en:'🔬 Scientific & fractions'},
  mSciSub:     {ar:'عمليات، قوى، جذور، مثلثات، لوغاريتمات، كسور مبسطة', fr:'Opérations, puissances, racines, trigo, log, fractions simplifiées', en:'Operations, powers, roots, trig, logs, simplified fractions'},
  mEq:         {ar:'📐 معادلات وتناسبية', fr:'📐 Équations & proportionnalité', en:'📐 Equations & proportionality'},
  mEqSub:      {ar:'معادلة درجة أولى وثانية، القاعدة الثلاثية، النسبة المئوية', fr:'Équations du 1er et 2nd degré, règle de trois, pourcentages', en:'Linear & quadratic equations, rule of three, percentages'},
  mGeo:        {ar:'📏 هندسة', fr:'📏 Géométrie', en:'📏 Geometry'},
  mGeoSub:     {ar:'محيط ومساحة وحجم الأشكال الشائعة مع الصيغ', fr:'Périmètres, aires et volumes avec les formules', en:'Perimeters, areas and volumes with formulas'},
  mConv:       {ar:'🔄 محول الوحدات', fr:'🔄 Convertisseur d’unités', en:'🔄 Unit converter'},
  mConvSub:    {ar:'أطوال، كتل، سعات، مساحات، حجوم، وقت — مع الجدول الذكي', fr:'Longueurs, masses, capacités, aires, volumes, temps — avec le tableau', en:'Length, mass, capacity, area, volume, time — with the smart table'},
  hist:        {ar:'📜 السجل', fr:'📜 Historique', en:'📜 History'},
  steps:       {ar:'📋 خطوة بخطوة', fr:'📋 Étapes détaillées', en:'📋 Step by step'},
  errSyntax:   {ar:'⚠️ عبارة غير صحيحة', fr:'⚠️ Expression invalide', en:'⚠️ Invalid expression'},
  errMath:     {ar:'⚠️ خطأ رياضي', fr:'⚠️ Erreur mathématique', en:'⚠️ Math error'},
  fracTitle:   {ar:'حاسبة الكسور', fr:'Calcul de fractions', en:'Fraction calculator'},
  fracSimp:    {ar:'تبسيط', fr:'Simplification', en:'Simplification'},
  fracDec:     {ar:'القيمة العشرية', fr:'Valeur décimale', en:'Decimal value'},
  fracIrred:   {ar:'كسر غير قابل للاختزال', fr:'Fraction irréductible', en:'Irreducible fraction'},
  compute:     {ar:'احسب', fr:'Calculer', en:'Compute'},
  linT:        {ar:'معادلة من الدرجة الأولى ax + b = c', fr:'Équation du 1er degré ax + b = c', en:'Linear equation ax + b = c'},
  quadT:       {ar:'معادلة من الدرجة الثانية ax² + bx + c = 0', fr:'Équation du 2nd degré ax² + bx + c = 0', en:'Quadratic equation ax² + bx + c = 0'},
  r3T:         {ar:'القاعدة الثلاثية', fr:'Règle de trois', en:'Rule of three'},
  pcT:         {ar:'تغير النسبة المئوية', fr:'Variation en pourcentage', en:'Percentage change'},
  delta:       {ar:'المميز Δ', fr:'Discriminant Δ', en:'Discriminant Δ'},
  twoRoots:    {ar:'حلان حقيقيان', fr:'Deux solutions réelles', en:'Two real solutions'},
  oneRoot:     {ar:'حل مزدوج واحد', fr:'Une solution double', en:'One double solution'},
  noRoot:      {ar:'لا حلول حقيقية', fr:'Pas de solution réelle', en:'No real solutions'},
  r3q:         {ar:'إذا كان', fr:'Si', en:'If'},
  r3then:      {ar:'يقابل', fr:'correspond à', en:'corresponds to'},
  r3what:      {ar:'فكم يقابل', fr:'combien correspond à', en:'then how much for'},
  pcFrom:      {ar:'القيمة الأولى', fr:'Valeur initiale', en:'Initial value'},
  pcTo:        {ar:'القيمة الجديدة', fr:'Valeur finale', en:'Final value'},
  pcInc:       {ar:'زيادة', fr:'Augmentation', en:'Increase'},
  pcDec:       {ar:'نقصان', fr:'Diminution', en:'Decrease'},
  perimeter:   {ar:'المحيط', fr:'Périmètre', en:'Perimeter'},
  area:        {ar:'المساحة', fr:'Aire', en:'Area'},
  volume:      {ar:'الحجم', fr:'Volume', en:'Volume'},
  surface:     {ar:'مساحة السطح', fr:'Surface totale', en:'Total surface'},
  formula:     {ar:'الصيغة', fr:'Formule', en:'Formula'},
  result:      {ar:'النتيجة', fr:'Résultat', en:'Result'},
  cvValue:     {ar:'القيمة', fr:'Valeur', en:'Value'},
  cvFrom:      {ar:'من', fr:'De', en:'From'},
  cvTo:        {ar:'إلى', fr:'Vers', en:'To'},
  cvTable:     {ar:'الجدول الذكي', fr:'Tableau de conversion', en:'Conversion table'},
  cvSteps:     {ar:'منطق التحويل', fr:'Logique de conversion', en:'Conversion logic'},
  catLen:      {ar:'📏 الأطوال', fr:'📏 Longueurs', en:'📏 Length'},
  catMass:     {ar:'⚖️ الكتل', fr:'⚖️ Masses', en:'⚖️ Mass'},
  catCap:      {ar:'🥤 السعات', fr:'🥤 Capacités', en:'🥤 Capacity'},
  catArea:     {ar:'⬜ المساحات', fr:'⬜ Aires', en:'⬜ Area'},
  catVol:      {ar:'🧊 الحجوم', fr:'🧊 Volumes', en:'🧊 Volume'},
  catTime:     {ar:'⏱️ الوقت', fr:'⏱️ Temps', en:'⏱️ Time'},
  gCarre:      {ar:'مربع', fr:'Carré', en:'Square'},
  gRect:       {ar:'مستطيل', fr:'Rectangle', en:'Rectangle'},
  gCercle:     {ar:'دائرة', fr:'Cercle', en:'Circle'},
  gTri:        {ar:'مثلث', fr:'Triangle', en:'Triangle'},
  gCube:       {ar:'مكعب', fr:'Cube', en:'Cube'},
  gPave:       {ar:'متوازي المستطيلات', fr:'Pavé droit', en:'Rectangular prism'},
  gCyl:        {ar:'أسطوانة', fr:'Cylindre', en:'Cylinder'},
  gSph:        {ar:'كرة', fr:'Sphère', en:'Sphere'},
  side:        {ar:'الضلع a', fr:'Côté a', en:'Side a'},
  len:         {ar:'الطول L', fr:'Longueur L', en:'Length L'},
  wid:         {ar:'العرض l', fr:'Largeur l', en:'Width l'},
  radius:      {ar:'نصف القطر r', fr:'Rayon r', en:'Radius r'},
  base:        {ar:'القاعدة b', fr:'Base b', en:'Base b'},
  height:      {ar:'الارتفاع h', fr:'Hauteur h', en:'Height h'},
  sideA:       {ar:'الضلع a', fr:'Côté a', en:'Side a'},
  sideB:       {ar:'الضلع b', fr:'Côté b', en:'Side b'},
  sideC:       {ar:'الضلع c', fr:'Côté c', en:'Side c'},
  depth:       {ar:'العمق p', fr:'Profondeur p', en:'Depth p'},
  tapReuse:    {ar:'اضغط أي سطر لإعادة استخدامه', fr:'Toucher une ligne pour la réutiliser', en:'Tap a line to reuse it'},
  deg:         {ar:'درجات', fr:'degrés', en:'degrees'},
  rad:         {ar:'راديان', fr:'radians', en:'radians'},
  noSolFrac:   {ar:'المقام لا يمكن أن يكون صفراً', fr:'Le dénominateur ne peut pas être zéro', en:'Denominator cannot be zero'},
};
function C(k){ return (CS[k] && CS[k][LANG]) || (CS[k] && CS[k].en) || k; }
function LTR(inner){ return '<span dir="ltr" style="unicode-bidi:isolate;display:inline-block">'+inner+'</span>'; }
function fmtN(x){
  if(typeof x !== 'number' || !isFinite(x)) return '—';
  let r = Math.round(x * 1e10) / 1e10;
  if(Math.abs(r) >= 1e15 || (r !== 0 && Math.abs(r) < 1e-10)) return r.toExponential(6).replace('.', ',');
  let s = String(r);
  if(s.includes('e')) return r.toExponential(6).replace('.', ',');
  return s.replace('.', ',');
}
function num(v){
  if(typeof v === 'string') v = v.replace(/\s/g,'').replace(',', '.');
  return parseFloat(v);
}
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;'); }

/* ---------- history ---------- */
let CALC_HIST = [];
try{ CALC_HIST = JSON.parse(localStorage.getItem('capcalchist')||'[]'); }catch(e){}
function pushHist(expr, res){
  CALC_HIST.unshift({expr, res});
  if(CALC_HIST.length > 30) CALC_HIST.length = 30;
  try{ localStorage.setItem('capcalchist', JSON.stringify(CALC_HIST)); }catch(e){}
}

/* ============ SCIENTIFIC PARSER WITH STEPS ============ */
function tokenize(src){
  const t = [];
  let i = 0;
  const s = src.replace(/\s/g,'').replace(/,/g,'.');
  while(i < s.length){
    const c = s[i];
    if(/[0-9.]/.test(c)){
      let j = i, d = 0;
      while(j < s.length && /[0-9.]/.test(s[j])){ if(s[j]==='.') d++; j++; }
      if(d > 1) throw new Error('syntax');
      t.push({t:'n', v:parseFloat(s.slice(i,j))});
      i = j;
    } else if(c === 'π'){ t.push({t:'n', v:Math.PI, sym:'π'}); i++; }
    else if(c === 'e' && !(t.length && t[t.length-1].t==='n' && !t[t.length-1].op)){ t.push({t:'n', v:Math.E, sym:'e'}); i++; }
    else if('+-'.includes(c)){ t.push({t:'op', v:c}); i++; }
    else if(c === '×' || c === '*'){ t.push({t:'op', v:'×'}); i++; }
    else if(c === '÷' || c === '/'){ t.push({t:'op', v:'÷'}); i++; }
    else if(c === '^'){ t.push({t:'op', v:'^'}); i++; }
    else if(c === '²'){ t.push({t:'post', v:'sq'}); i++; }
    else if(c === '³'){ t.push({t:'post', v:'cube'}); i++; }
    else if(c === '%'){ t.push({t:'post', v:'pct'}); i++; }
    else if(c === '√'){ t.push({t:'fn', v:'√'}); i++; }
    else if(c === '∛'){ t.push({t:'fn', v:'∛'}); i++; }
    else if(c === '('){ t.push({t:'lp'}); i++; }
    else if(c === ')'){ t.push({t:'rp'}); i++; }
    else if(s.startsWith('sin', i)){ t.push({t:'fn', v:'sin'}); i += 3; }
    else if(s.startsWith('cos', i)){ t.push({t:'fn', v:'cos'}); i += 3; }
    else if(s.startsWith('tan', i)){ t.push({t:'fn', v:'tan'}); i += 3; }
    else if(s.startsWith('log', i)){ t.push({t:'fn', v:'log'}); i += 3; }
    else if(s.startsWith('ln', i)){ t.push({t:'fn', v:'ln'}); i += 2; }
    else throw new Error('syntax');
  }
  // implicit multiplication: n( , )( , nπ, )π etc.
  const out = [];
  for(let k = 0; k < t.length; k++){
    const a = t[t.length-1] === t[k] ? null : t[k-1];
    const cur = t[k];
    if(out.length){
      const prev = out[out.length-1];
      const prevVal = prev.t==='n' || prev.t==='rp' || prev.t==='post';
      const curVal = cur.t==='n' || cur.t==='lp' || cur.t==='fn';
      if(prevVal && curVal) out.push({t:'op', v:'×', implicit:true});
    }
    out.push(cur);
  }
  return out;
}

function parseTokens(tokens, steps, angleRad){
  let pos = 0;
  function peek(){ return tokens[pos]; }
  function next(){ return tokens[pos++]; }
  function parseExpr(){
    let l = parseTerm();
    while(peek() && peek().t==='op' && (peek().v==='+' || peek().v==='-')){
      const op = next().v;
      const r = parseTerm();
      const res = op==='+' ? l.v + r.v : l.v - r.v;
      steps.push({l:l.s, op, r:r.s, res});
      l = {v:res, s:'('+l.s+op+r.s+')'};
    }
    return l;
  }
  function parseTerm(){
    let l = parsePow();
    while(peek() && peek().t==='op' && (peek().v==='×' || peek().v==='÷')){
      const op = next().v;
      const r = parsePow();
      if(op==='÷' && r.v === 0) throw new Error('math');
      const res = op==='×' ? l.v * r.v : l.v / r.v;
      steps.push({l:l.s, op, r:r.s, res});
      l = {v:res, s:l.s+op+r.s};
    }
    return l;
  }
  function parsePow(){
    let base = parseUnary();
    while(peek() && peek().t==='op' && peek().v==='^'){
      next();
      const ex = parseUnary();
      const res = Math.pow(base.v, ex.v);
      steps.push({l:base.s, op:'^', r:ex.s, res});
      base = {v:res, s:base.s+'^'+ex.s};
    }
    return base;
  }
  function parseUnary(){
    if(peek() && peek().t==='op' && peek().v==='-'){ next(); const x = parseUnary(); return {v:-x.v, s:'-'+x.s}; }
    if(peek() && peek().t==='op' && peek().v==='+'){ next(); return parseUnary(); }
    return parsePostfix();
  }
  function parsePostfix(){
    let x = parsePrim();
    while(peek() && peek().t==='post'){
      const p = next().v;
      if(p==='sq'){ const res = x.v*x.v; steps.push({l:x.s, op:'²', r:'', res}); x = {v:res, s:'('+x.s+')²'}; }
      else if(p==='cube'){ const res = Math.pow(x.v,3); steps.push({l:x.s, op:'³', r:'', res}); x = {v:res, s:'('+x.s+')³'}; }
      else if(p==='pct'){ const res = x.v/100; steps.push({l:x.s, op:'%', r:'', res}); x = {v:res, s:x.s+'%'}; }
    }
    return x;
  }
  function parsePrim(){
    const tk = next();
    if(!tk) throw new Error('syntax');
    if(tk.t === 'n') return {v:tk.v, s: tk.sym || fmtN(tk.v).replace(',', '.')};
    if(tk.t === 'lp'){
      const inner = parseExpr();
      if(peek() && peek().t==='rp') next(); else throw new Error('syntax');
      return {v:inner.v, s:'('+inner.s+')'};
    }
    if(tk.t === 'fn'){
      const arg = parseUnary();
      let res;
      const a = arg.v;
      if(tk.v==='√'){ if(a < 0) throw new Error('math'); res = Math.sqrt(a); }
      else if(tk.v==='∛'){ res = Math.cbrt(a); }
      else if(tk.v==='sin'){ res = Math.sin(angleRad ? a : a*Math.PI/180); }
      else if(tk.v==='cos'){ res = Math.cos(angleRad ? a : a*Math.PI/180); }
      else if(tk.v==='tan'){ res = Math.tan(angleRad ? a : a*Math.PI/180); }
      else if(tk.v==='log'){ if(a <= 0) throw new Error('math'); res = Math.log10(a); }
      else if(tk.v==='ln'){ if(a <= 0) throw new Error('math'); res = Math.log(a); }
      steps.push({l:tk.v, op:'fn', r:arg.s, res});
      return {v:res, s:tk.v+'('+arg.s+')'};
    }
    throw new Error('syntax');
  }
  const out = parseExpr();
  if(pos < tokens.length) throw new Error('syntax');
  return out;
}

function evalExpr(src, angleRad){
  // auto-close parentheses
  let open = 0;
  for(const ch of src){ if(ch==='(') open++; if(ch===')') open--; }
  let fixed = src + ')'.repeat(Math.max(0, open));
  const steps = [];
  const tokens = tokenize(fixed);
  if(!tokens.length) throw new Error('syntax');
  const r = parseTokens(tokens, steps, angleRad);
  return {value:r.v, steps, display:r.s};
}

/* ============ SCIENTIFIC MODE UI ============ */
let sci = {expr:'', rad:false, showFrac:false, histOpen:false, lastAns:null};
function trigLbl(){ return sci.rad ? 'RAD' : 'DEG'; }

function sciKey(k){
  if(typeof tone === 'function') tone(660, 0, 0.03, 'sine', 0.06);
  const e = sci.expr;
  const isOp = c => '+-×÷^'.includes(c);
  if(k === 'C'){ sci.expr = ''; }
  else if(k === 'back'){ sci.expr = e.slice(0, -1); }
  else if(k === 'ans'){ if(sci.lastAns !== null) sci.expr += String(sci.lastAns).replace('.', ','); }
  else if(k === '='){ sciEval(true); return; }
  else if(isOp(k)){
    if(!e && k !== '-'){ renderSci(); return; }
    if(isOp(e.slice(-1)) && k !== '-') sci.expr = e.slice(0,-1) + k;
    else sci.expr += k;
  }
  else if(k === ','){
    const tail = e.split(/[-+×÷^()%]/).pop();
    if(!tail.includes(',')) sci.expr += (e === '' || isOp(e.slice(-1)) || e.slice(-1)==='(') ? '0,' : ',';
  }
  else if(k === 'x²'){ if(e && !isOp(e.slice(-1)) && e.slice(-1) !== '(') sci.expr += '²'; }
  else if(k === 'xʸ'){ if(e && !isOp(e.slice(-1))) sci.expr += '^'; }
  else if(k === '√' || k === '∛'){ sci.expr += k; }
  else if('sincostanlogln'.startsWith(k.slice(0,2)) && k.length > 1){ sci.expr += k + '('; }
  else sci.expr += k;
  renderSci();
}

function sciLive(){
  if(!sci.expr || /[-+×÷^(]$/.test(sci.expr)) return '';
  try{
    const r = evalExpr(sci.expr, sci.rad);
    return fmtN(r.value);
  }catch(e){ return ''; }
}

function sciEval(final){
  try{
    const r = evalExpr(sci.expr, sci.rad);
    if(!isFinite(r.value) || isNaN(r.value)) throw new Error('math');
    sci.lastAns = r.value;
    pushHist(sci.expr, fmtN(r.value));
    if(typeof sndCorrect === 'function') sndCorrect();
    sci.expr = String(Math.round(r.value*1e10)/1e10).replace('.', ',');
    sci.flashSteps = r.steps;
    sci.flashExpr = r.display;
  }catch(e){
    sci.err = e.message === 'math' ? C('errMath') : C('errSyntax');
    if(typeof sndWrong === 'function') sndWrong();
  }
  renderSci();
}

function stepsHTML(steps){
  if(!steps || !steps.length) return '';
  const rows = steps.map(st=>{
    let line;
    if(st.op === 'fn') line = st.l + '(' + st.r + ') = ' + fmtN(st.res);
    else if(st.op === '²' || st.op === '³' || st.op === '%') line = '(' + st.l + ')' + st.op + ' = ' + fmtN(st.res);
    else line = st.l + ' ' + st.op + ' ' + st.r + ' = ' + fmtN(st.res);
    return '<div dir="ltr" style="text-align:left;padding:3px 0;border-bottom:1px solid var(--line);font-size:.9rem">'+esc(line)+'</div>';
  }).join('');
  return '<div class="card" style="font-size:.9rem"><b>'+C('steps')+'</b>'+rows+'</div>';
}

function sciKeyBtn(label, key, style){
  return '<button class="ck" style="'+(style||'')+'" onclick="sciKey(\''+key+'\')">'+label+'</button>';
}

window.renderSci = function(){
  const live = sciLive();
  const keys = [
    ['C','C','background:#7f1d1d;color:#fecaca'],
    ['(', '(', ''],
    [')', ')', ''],
    ['⌫','back','background:#7f1d1d;color:#fecaca'],
    ['÷','÷','color:var(--gold)'],
    ['7','7',''],['8','8',''],['9','9',''],
    ['×','×','color:var(--gold)'],
    ['x²','x²','color:var(--accent)'],
    ['4','4',''],['5','5',''],['6','6',''],
    ['-','-','color:var(--gold)'],
    ['xʸ','xʸ','color:var(--accent)'],
    ['1','1',''],['2','2',''],['3','3',''],
    ['+','+','color:var(--gold)'],
    ['√','√','color:var(--accent)'],
    ['0','0',''],[',',',',''],['%','%','color:var(--accent)'],
    ['=','=','background:var(--green);color:#052e16;font-weight:900'],
    ['∛','∛','color:var(--accent)'],
  ];
  const fnKeys = [
    ['sin','sin'],['cos','cos'],['tan','tan'],['log','log'],['ln','ln'],
    ['π','π'],['e','e'],[trigLbl(),'TRIG'],['Ans','ans'],['a/b','FRAC']
  ];
  let html = '<style>'+
    '.cdisp{background:#020617;border:1px solid var(--line);border-radius:12px;padding:12px;margin-bottom:10px;direction:ltr;text-align:right;min-height:56px}'+
    '.cdisp .ce{font-size:1.25rem;word-break:break-all;color:#f8fafc}'+
    '.cdisp .cl{font-size:1rem;color:var(--green);min-height:1.2rem}'+
    '.ckgrid{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;direction:ltr}'+
    '.ck{background:var(--card2);border:1px solid var(--line);border-radius:10px;color:var(--text-primary);font-size:1.05rem;padding:13px 0;cursor:pointer;font-family:inherit}'+
    '.ck:active{transform:scale(.95)}'+
    '.cfk{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;direction:ltr;margin-top:6px}'+
    '.cfk .ck{font-size:.8rem;padding:9px 0;color:var(--accent)}'+
    '</style>';
  html += '<div class="cdisp"><div class="ce">'+esc(sci.expr)+'&nbsp;</div><div class="cl">'+(sci.err ? '<span style="color:var(--red)">'+sci.err+'</span>' : (live ? '= '+live : ''))+'</div></div>';
  sci.err = '';
  html += '<div class="ckgrid">' + keys.map(k=>sciKeyBtn(k[0],k[1],k[2])).join('') + '</div>';
  html += '<div class="cfk">' + fnKeys.map(k=>{
    const key = k[1];
    return '<button class="ck" onclick="sciFn(\''+key+'\')">'+k[0]+'</button>';
  }).join('') + '</div>';
  if(sci.flashSteps && sci.flashSteps.length){
    html += stepsHTML(sci.flashSteps);
    sci.flashSteps = null;
  }
  html += '<div class="lesson" onclick="sciToggleFrac()" style="margin-top:10px"><div class="lt">🧪 '+C('fracTitle')+'</div></div>';
  if(sci.showFrac) html += fracHTML();
  if(CALC_HIST.length){
    html += '<div class="lesson" onclick="sciToggleHist()"><div class="lt">'+C('hist')+' ('+CALC_HIST.length+')</div><div class="ls">'+C('tapReuse')+'</div></div>';
    if(sci.histOpen){
      html += '<div class="card" style="direction:ltr">' + CALC_HIST.map((h,i)=>
        '<div style="padding:6px 0;border-bottom:1px solid var(--line);cursor:pointer;font-size:.9rem" onclick="sciUseHist('+i+')">'+esc(h.expr)+' = <b style="color:var(--green)">'+h.res+'</b></div>'
      ).join('') + '</div>';
    }
  }
  show(html);
};

window.sciFn = function(k){
  if(k === 'TRIG'){ sci.rad = !sci.rad; renderSci(); return; }
  if(k === 'FRAC'){ sciToggleFrac(); return; }
  if(k === 'ans'){ sciKey('ans'); return; }
  sciKey(k);
};
window.sciToggleFrac = function(){ sci.showFrac = !sci.showFrac; renderSci(); };
window.sciToggleHist = function(){ sci.histOpen = !sci.histOpen; renderSci(); };
window.sciUseHist = function(i){ sci.expr = CALC_HIST[i].res.replace(',', ','); renderSci(); };

/* ---------- fractions ---------- */
function gcd(a, b){ a = Math.abs(a); b = Math.abs(b); while(b){ [a,b] = [b, a%b]; } return a || 1; }
let frac = {a:'', b:'', c:'', d:'', op:'+', res:null};
function fracHTML(){
  const inp = (id, val)=>'<input id="'+id+'" dir="ltr" type="text" inputmode="decimal" value="'+esc(val)+'" style="width:64px;background:#020617;border:1px solid var(--line);border-radius:8px;color:#f8fafc;padding:8px;text-align:center;font-size:1rem">';
  const ops = ['+','-','×','÷'].map(o=>'<button class="mbtn'+(frac.op===o?' on':'')+'" onclick="fracOp(\''+o+'\')">'+o+'</button>').join('');
  let html = '<div class="card" dir="ltr" style="text-align:center">'+
    '<div style="display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap">'+
    '<span>'+inp('fa', frac.a)+'<div style="border-top:2px solid var(--text2);margin:3px 0"></div>'+inp('fb', frac.b)+'</span>'+
    '<span style="font-size:1.3rem;color:var(--gold)">'+frac.op+'</span>'+
    '<span>'+inp('fc', frac.c)+'<div style="border-top:2px solid var(--text2);margin:3px 0"></div>'+inp('fd', frac.d)+'</span>'+
    '</div>'+
    '<div class="mrow" style="justify-content:center;margin-top:10px">'+ops+'</div>'+
    '<button class="mbtn" style="margin-top:10px;background:var(--green);color:#052e16;font-weight:700;border:none" onclick="fracCalc()">'+C('compute')+'</button>'+
    '</div>';
  if(frac.res) html += frac.res;
  return html;
}
window.fracOp = function(o){ fracRead(); frac.op = o; renderSci(); };
function fracRead(){
  ['fa','fb','fc','fd'].forEach(id=>{
    const el = document.getElementById(id);
    if(el) frac[id.slice(1)] = el.value;
  });
}
window.fracCalc = function(){
  fracRead();
  const a = num(frac.a||'0'), b = num(frac.b||'1'), c = num(frac.c||'0'), d = num(frac.d||'1');
  if(!b || !d){
    frac.res = '<div class="card" style="color:var(--red)">'+C('noSolFrac')+'</div>';
    if(typeof sndWrong === 'function') sndWrong();
    renderSci(); return;
  }
  const steps = [];
  let n, dd;
  steps.push(LTR(fmtN(a)+'/'+fmtN(b)+' '+frac.op+' '+fmtN(c)+'/'+fmtN(d)));
  if(frac.op === '+' || frac.op === '-'){
    const lcm = b*d/gcd(b,d);
    const na = a*(lcm/b), nc = c*(lcm/d);
    steps.push(LTR({ar:'مقام مشترك', fr:'dénominateur commun', en:'common denominator'}[LANG]+' = '+fmtN(lcm)));
    n = frac.op === '+' ? na+nc : na-nc;
    dd = lcm;
    steps.push(LTR(fmtN(na)+'/'+fmtN(lcm)+' '+frac.op+' '+fmtN(nc)+'/'+fmtN(lcm)+' = '+fmtN(n)+'/'+fmtN(dd)));
  } else if(frac.op === '×'){
    n = a*c; dd = b*d;
    steps.push(LTR(fmtN(a)+'×'+fmtN(c)+' / '+fmtN(b)+'×'+fmtN(d)+' = '+fmtN(n)+'/'+fmtN(dd)));
  } else {
    n = a*d; dd = b*c;
    steps.push(LTR(fmtN(a)+'/'+fmtN(b)+' × '+fmtN(d)+'/'+fmtN(c)+' = '+fmtN(n)+'/'+fmtN(dd)));
  }
  if(dd === 0){
    frac.res = '<div class="card" style="color:var(--red)">'+C('noSolFrac')+'</div>';
    renderSci(); return;
  }
  if(dd < 0){ n = -n; dd = -dd; }
  const g = gcd(Math.round(n), Math.round(dd));
  const ns = n/g, ds = dd/g;
  if(g > 1) steps.push(LTR(C('fracSimp')+' ÷'+fmtN(g)+' → '+fmtN(ns)+'/'+fmtN(ds)));
  else steps.push(C('fracIrred'));
  const dec = ns/ds;
  steps.push(LTR(C('fracDec')+' = '+fmtN(dec)));
  const sign = ns < 0 ? '-' : '';
  const absn = Math.abs(ns);
  if(ds !== 1 && Math.abs(ns) > ds){
    const w = Math.floor(absn/ds), rest = absn - w*ds;
    if(rest > 0) steps.push(LTR({ar:'عدد كسري', fr:'nombre mixte', en:'mixed number'}[LANG]+' = '+sign+w+' '+fmtN(rest)+'/'+fmtN(ds)));
  }
  frac.res = '<div class="card"><b style="color:var(--green);font-size:1.15rem" dir="ltr">'+fmtN(ns)+'/'+fmtN(ds)+(ds===1?' = '+fmtN(ns):'')+'</b>'+
    '<div style="margin-top:8px;font-size:.9rem">'+steps.map(s=>'<div style="padding:2px 0">'+s+'</div>').join('')+'</div></div>';
  pushHist(fmtN(a)+'/'+fmtN(b)+' '+frac.op+' '+fmtN(c)+'/'+fmtN(d), fmtN(ns)+'/'+fmtN(ds));
  if(typeof sndCorrect === 'function') sndCorrect();
  renderSci();
};

/* ============ EQUATIONS MODE ============ */
let eq = {tab:'lin'};
window.viewEq = function(){
  const tabs = [['lin',C('linT')],['quad',C('quadT')],['r3',C('r3T')],['pc',C('pcT')]];
  let html = '<div class="mrow" style="margin-bottom:12px">' + tabs.map(t=>
    '<button class="mbtn'+(eq.tab===t[0]?' on':'')+'" onclick="eqTab(\''+t[0]+'\')">'+t[1]+'</button>'
  ).join('') + '</div>';
  if(eq.tab === 'lin') html += eqLinHTML();
  else if(eq.tab === 'quad') html += eqQuadHTML();
  else if(eq.tab === 'r3') html += eqR3HTML();
  else html += eqPcHTML();
  show(html);
};
window.eqTab = function(t){ eq.tab = t; viewEq(); };
function eqInp(id, label, val){
  return '<div style="display:flex;align-items:center;gap:8px;margin-bottom:8px"><span style="min-width:80px;font-size:.9rem">'+label+'</span>'+
    '<input id="'+id+'" dir="ltr" type="text" inputmode="decimal" value="'+(val||'')+'" style="flex:1;background:#020617;border:1px solid var(--line);border-radius:8px;color:#f8fafc;padding:9px;font-size:1rem">'+'</div>';
}
function eqBtn(fn){
  return '<button class="mbtn" style="background:var(--green);color:#052e16;font-weight:700;border:none;width:100%;padding:12px" onclick="'+fn+'">'+C('compute')+'</button>';
}
function gv(id){ const el = document.getElementById(id); return el ? el.value : ''; }
function stepsCard(title, lines){
  return '<div class="card" style="margin-top:10px"><b>'+title+'</b><div style="margin-top:6px;font-size:.92rem">'+
    lines.map(l=>'<div style="padding:3px 0">'+l+'</div>').join('')+'</div></div>';
}
function eqLinHTML(){
  return '<div class="card" dir="ltr" style="text-align:center;font-size:1.05rem;margin-bottom:4px"><b>a x + b = c</b></div>'+
    '<div class="card">'+eqInp('la','a')+eqInp('lb','b')+eqInp('lc','c')+eqBtn('eqLinGo()')+'</div><div id="eqres"></div>'+
    (eq.linRes || '');
}
window.eqLinGo = function(){
  const a = num(gv('la')||'0'), b = num(gv('lb')||'0'), c = num(gv('lc')||'0');
  if(!a){
    eq.linRes = stepsCard(C('errMath'), [{ar:'a لا يمكن أن يكون صفراً', fr:'a ne peut pas être zéro', en:'a cannot be zero'}[LANG]]);
    viewEq(); return;
  }
  const cb = c - b, x = cb/a;
  eq.linRes = stepsCard(C('steps'), [
    LTR(fmtN(a)+'x + '+fmtN(b)+' = '+fmtN(c)),
    LTR(fmtN(a)+'x = '+fmtN(c)+' − '+fmtN(b)),
    LTR(fmtN(a)+'x = '+fmtN(cb)),
    LTR('x = '+fmtN(cb)+' ÷ '+fmtN(a)),
    '<b style="color:var(--green)">'+LTR('x = '+fmtN(x))+'</b>'
  ]);
  pushHist(fmtN(a)+'x+'+fmtN(b)+'='+fmtN(c), 'x='+fmtN(x));
  if(typeof sndCorrect === 'function') sndCorrect();
  viewEq();
};
function eqQuadHTML(){
  return '<div class="card" dir="ltr" style="text-align:center;font-size:1.05rem;margin-bottom:4px"><b>a x² + b x + c = 0</b></div>'+
    '<div class="card">'+eqInp('qa','a')+eqInp('qb','b')+eqInp('qc','c')+eqBtn('eqQuadGo()')+'</div>'+
    (eq.quadRes || '');
}
window.eqQuadGo = function(){
  const a = num(gv('qa')||'0'), b = num(gv('qb')||'0'), c = num(gv('qc')||'0');
  if(!a){
    eq.quadRes = stepsCard(C('errMath'), [{ar:'a لا يمكن أن يكون صفراً', fr:'a ne peut pas être zéro', en:'a cannot be zero'}[LANG]]);
    viewEq(); return;
  }
  const D = b*b - 4*a*c;
  const lines = [
    LTR('Δ = b² − 4ac'),
    LTR('Δ = '+fmtN(b)+'² − 4×'+fmtN(a)+'×'+fmtN(c)+' = '+fmtN(D)),
  ];
  if(D > 0){
    const sq = Math.sqrt(D);
    const x1 = (-b+sq)/(2*a), x2 = (-b-sq)/(2*a);
    lines.push('<b>'+C('twoRoots')+'</b>');
    lines.push(LTR('x₁ = (−b + √Δ) / 2a = '+fmtN(x1)));
    lines.push(LTR('x₂ = (−b − √Δ) / 2a = '+fmtN(x2)));
    lines.push('<b style="color:var(--green)">'+LTR('x₁ = '+fmtN(x1)+'   ;   x₂ = '+fmtN(x2))+'</b>');
    pushHist('Δ='+fmtN(D), 'x₁='+fmtN(x1)+' x₂='+fmtN(x2));
  } else if(D === 0){
    const x = -b/(2*a);
    lines.push('<b>'+C('oneRoot')+'</b>');
    lines.push(LTR('x = −b / 2a = '+fmtN(x)));
    lines.push('<b style="color:var(--green)">'+LTR('x = '+fmtN(x))+'</b>');
    pushHist('Δ=0', 'x='+fmtN(x));
  } else {
    lines.push('<b style="color:var(--red)">'+C('noRoot')+' (Δ &lt; 0)</b>');
  }
  eq.quadRes = stepsCard(C('steps'), lines);
  if(typeof sndCorrect === 'function') sndCorrect();
  viewEq();
};
function eqR3HTML(){
  const q = '<div class="card" style="font-size:.92rem">'+C('r3q')+' <b dir="ltr">a</b> '+C('r3then')+' <b dir="ltr">b</b> — '+C('r3what')+' <b dir="ltr">c</b> ?</div>';
  return q + '<div class="card">'+eqInp('ra','a')+eqInp('rb','b')+eqInp('rc','c')+eqBtn('eqR3Go()')+'</div>'+
    (eq.r3Res || '');
}
window.eqR3Go = function(){
  const a = num(gv('ra')||'0'), b = num(gv('rb')||'0'), c = num(gv('rc')||'0');
  if(!a){
    eq.r3Res = stepsCard(C('errMath'), [{ar:'a لا يمكن أن يكون صفراً', fr:'a ne peut pas être zéro', en:'a cannot be zero'}[LANG]]);
    viewEq(); return;
  }
  const x = b*c/a;
  eq.r3Res = stepsCard(C('steps'), [
    LTR(fmtN(a)+' → '+fmtN(b)),
    LTR('1 → '+fmtN(b)+' ÷ '+fmtN(a)+' = '+fmtN(b/a)),
    LTR(fmtN(c)+' → '+fmtN(b/a)+' × '+fmtN(c)),
    '<b style="color:var(--green)">'+LTR('x = ('+fmtN(b)+' × '+fmtN(c)+') ÷ '+fmtN(a)+' = '+fmtN(x))+'</b>'
  ]);
  pushHist('r3:'+fmtN(a)+','+fmtN(b)+','+fmtN(c), fmtN(x));
  if(typeof sndCorrect === 'function') sndCorrect();
  viewEq();
};
function eqPcHTML(){
  return '<div class="card">'+eqInp('p0',C('pcFrom'))+eqInp('p1',C('pcTo'))+eqBtn('eqPcGo()')+'</div>'+
    (eq.pcRes || '');
}
window.eqPcGo = function(){
  const v0 = num(gv('p0')||'0'), v1 = num(gv('p1')||'0');
  if(!v0){
    eq.pcRes = stepsCard(C('errMath'), [{ar:'القيمة الأولى لا يمكن أن تكون صفراً', fr:'La valeur initiale ne peut pas être zéro', en:'Initial value cannot be zero'}[LANG]]);
    viewEq(); return;
  }
  const pct = (v1-v0)/v0*100;
  const kind = pct >= 0 ? C('pcInc') : C('pcDec');
  eq.pcRes = stepsCard(C('steps'), [
    LTR('('+fmtN(v1)+' − '+fmtN(v0)+') ÷ '+fmtN(v0)+' × 100'),
    LTR('= '+fmtN(v1-v0)+' ÷ '+fmtN(v0)+' × 100'),
    '<b style="color:var(--green)">'+kind+' : '+LTR(fmtN(Math.abs(pct))+' %')+'</b>'
  ]);
  pushHist('Δ%:'+fmtN(v0)+'→'+fmtN(v1), fmtN(pct)+'%');
  if(typeof sndCorrect === 'function') sndCorrect();
  viewEq();
};

/* ============ GEOMETRY MODE ============ */
const SHAPES = [
  {id:'carre', key:'gCarre', dims:[['a','side']], f:{
    fr:'P = 4a ; A = a²', ar:'P = 4a ; A = a²', en:'P = 4a ; A = a²'},
    calc:v=>({lines:[[C('perimeter'), LTR('P = 4 × '+fmtN(v.a)+' = '+fmtN(4*v.a))],[C('area'), LTR('A = '+fmtN(v.a)+'² = '+fmtN(v.a*v.a))]]})},
  {id:'rect', key:'gRect', dims:[['L','len'],['l','wid']], f:{fr:'P = 2(L+l) ; A = L×l', ar:'P = 2(L+l) ; A = L×l', en:'P = 2(L+l) ; A = L×l'},
    calc:v=>({lines:[[C('perimeter'), LTR('P = 2 × ('+fmtN(v.L)+' + '+fmtN(v.l)+') = '+fmtN(2*(v.L+v.l)))],[C('area'), LTR('A = '+fmtN(v.L)+' × '+fmtN(v.l)+' = '+fmtN(v.L*v.l))]]})},
  {id:'cercle', key:'gCercle', dims:[['r','radius']], f:{fr:'P = 2πr ; A = πr²', ar:'P = 2πr ; A = πr²', en:'P = 2πr ; A = πr²'},
    calc:v=>({lines:[[C('perimeter'), LTR('P = 2 × π × '+fmtN(v.r)+' = '+fmtN(2*Math.PI*v.r))],[C('area'), LTR('A = π × '+fmtN(v.r)+'² = '+fmtN(Math.PI*v.r*v.r))]]})},
  {id:'tri', key:'gTri', dims:[['a','sideA'],['b','sideB'],['c','sideC'],['bb','base'],['h','height']], f:{fr:'P = a+b+c ; A = (b×h)/2', ar:'P = a+b+c ; A = (b×h)/2', en:'P = a+b+c ; A = (b×h)/2'},
    calc:v=>{
      const lines = [];
      if(v.a && v.b && v.c) lines.push([C('perimeter'), LTR('P = '+fmtN(v.a)+' + '+fmtN(v.b)+' + '+fmtN(v.c)+' = '+fmtN(v.a+v.b+v.c))]);
      if(v.bb && v.h) lines.push([C('area'), LTR('A = ('+fmtN(v.bb)+' × '+fmtN(v.h)+') ÷ 2 = '+fmtN(v.bb*v.h/2))]);
      return {lines, need:'a,b,c / b,h'};
    }},
  {id:'cube', key:'gCube', dims:[['a','side']], f:{fr:'V = a³ ; S = 6a²', ar:'V = a³ ; S = 6a²', en:'V = a³ ; S = 6a²'},
    calc:v=>({lines:[[C('volume'), LTR('V = '+fmtN(v.a)+'³ = '+fmtN(Math.pow(v.a,3)))],[C('surface'), LTR('S = 6 × '+fmtN(v.a)+'² = '+fmtN(6*v.a*v.a))]]})},
  {id:'pave', key:'gPave', dims:[['L','len'],['l','wid'],['h','height']], f:{fr:'V = L×l×h ; S = 2(Ll+Lh+lh)', ar:'V = L×l×h ; S = 2(Ll+Lh+lh)', en:'V = L×l×h ; S = 2(Ll+Lh+lh)'},
    calc:v=>({lines:[[C('volume'), LTR('V = '+fmtN(v.L)+' × '+fmtN(v.l)+' × '+fmtN(v.h)+' = '+fmtN(v.L*v.l*v.h))],[C('surface'), LTR('S = 2 × ('+fmtN(v.L*v.l)+' + '+fmtN(v.L*v.h)+' + '+fmtN(v.l*v.h)+') = '+fmtN(2*(v.L*v.l+v.L*v.h+v.l*v.h)))]]})},
  {id:'cyl', key:'gCyl', dims:[['r','radius'],['h','height']], f:{fr:'V = πr²h ; S = 2πr(r+h)', ar:'V = πr²h ; S = 2πr(r+h)', en:'V = πr²h ; S = 2πr(r+h)'},
    calc:v=>({lines:[[C('volume'), LTR('V = π × '+fmtN(v.r)+'² × '+fmtN(v.h)+' = '+fmtN(Math.PI*v.r*v.r*v.h))],[C('surface'), LTR('S = 2π × '+fmtN(v.r)+' × ('+fmtN(v.r)+' + '+fmtN(v.h)+') = '+fmtN(2*Math.PI*v.r*(v.r+v.h)))]]})},
  {id:'sph', key:'gSph', dims:[['r','radius']], f:{fr:'V = (4/3)πr³ ; S = 4πr²', ar:'V = (4/3)πr³ ; S = 4πr²', en:'V = (4/3)πr³ ; S = 4πr²'},
    calc:v=>({lines:[[C('volume'), LTR('V = (4÷3) × π × '+fmtN(v.r)+'³ = '+fmtN(4/3*Math.PI*Math.pow(v.r,3)))],[C('surface'), LTR('S = 4 × π × '+fmtN(v.r)+'² = '+fmtN(4*Math.PI*v.r*v.r))]]})},
];
let geo = {shape:'carre', res:null};
window.viewGeo = function(){
  const sh = SHAPES.find(x=>x.id===geo.shape);
  let html = '<div class="mrow" style="margin-bottom:12px">' + SHAPES.map(x=>
    '<button class="mbtn'+(x.id===geo.shape?' on':'')+'" onclick="geoShape(\''+x.id+'\')">'+C(x.key)+'</button>'
  ).join('') + '</div>';
  html += '<div class="card"><div style="font-size:.85rem;color:var(--text2);margin-bottom:8px">'+C('formula')+' : '+LTR(sh.f.fr)+'</div>';
  sh.dims.forEach(d=>{ html += eqInp('g_'+d[0], C(d[1]), ''); });
  html += eqBtn('geoGo()') + '</div>';
  if(geo.res) html += geo.res;
  show(html);
};
window.geoShape = function(id){ geo.shape = id; geo.res = null; viewGeo(); };
window.geoGo = function(){
  const sh = SHAPES.find(x=>x.id===geo.shape);
  const v = {};
  let ok = false;
  sh.dims.forEach(d=>{
    v[d[0]] = num(gv('g_'+d[0])||'0');
    if(v[d[0]]) ok = true;
  });
  if(!ok){
    if(typeof sndWarn === 'function') sndWarn();
    return;
  }
  const r = sh.calc(v);
  if(!r.lines.length){ if(typeof sndWarn === 'function') sndWarn(); return; }
  geo.res = '<div class="card"><b>'+C('result')+'</b>' +
    r.lines.map(l=>'<div style="padding:4px 0;border-bottom:1px solid var(--line)"><span style="font-size:.85rem;color:var(--text2)">'+l[0]+' : </span>'+l[1]+'</div>').join('')+'</div>';
  if(typeof sndCorrect === 'function') sndCorrect();
  viewGeo();
};

/* ============ CONVERTER MODE ============ */
const CV = {
  len:  {cat:'catLen', tk:'longueur'},
  mass: {cat:'catMass', tk:'masse'},
  cap:  {cat:'catCap', tk:'capacite'},
  area: {cat:'catArea', units:[['km²',1e6],['hm²',1e4],['dam²',100],['m²',1],['dm²',0.01],['cm²',1e-4],['mm²',1e-6]], base:'m²'},
  vol:  {cat:'catVol', units:[['m³',1],['dm³',1e-3],['cm³',1e-6],['mm³',1e-9],['L',1e-3],['hL',0.1],['daL',0.01],['dL',1e-4],['cL',1e-5],['mL',1e-6]], base:'m³'},
  time: {cat:'catTime', units:[['j',86400],['h',3600],['min',60],['s',1]], base:'s'},
};
let cv = {cat:'len', res:null};
window.viewConv = function(){
  const cfg = CV[cv.cat];
  let units;
  if(cfg.tk) units = tb(cfg.tk).units.map(u=>[u, Math.pow(10, upow(cfg.tk)[u])]);
  else units = cfg.units;
  cv.units = units;
  if(!cv.from || !units.some(u=>u[0]===cv.from)) cv.from = units[0][0];
  if(!cv.to || !units.some(u=>u[0]===cv.to)) cv.to = units[units.length-1][0];
  let html = '<div class="mrow" style="margin-bottom:12px">' + Object.keys(CV).map(k=>
    '<button class="mbtn'+(k===cv.cat?' on':'')+'" onclick="cvCat(\''+k+'\')">'+C(CV[k].cat)+'</button>'
  ).join('') + '</div>';
  const sel = (id, val)=>'<select id="'+id+'" dir="ltr" onchange="cvPick()" style="flex:1;background:#020617;border:1px solid var(--line);border-radius:8px;color:#f8fafc;padding:9px;font-size:.95rem">'+
    units.map(u=>'<option value="'+u[0]+'"'+(u[0]===val?' selected':'')+'>'+u[0]+'</option>').join('')+'</select>';
  html += '<div class="card">'+
    '<div style="margin-bottom:8px"><span style="font-size:.85rem;color:var(--text2)">'+C('cvValue')+'</span>'+
    '<input id="cvval" dir="ltr" type="text" inputmode="decimal" value="'+(cv.val||'')+'" oninput="cvLive()" style="width:100%;background:#020617;border:1px solid var(--line);border-radius:8px;color:#f8fafc;padding:10px;font-size:1.05rem;margin-top:4px"></div>'+
    '<div style="display:flex;gap:8px;align-items:center"><div style="flex:1"><div style="font-size:.8rem;color:var(--text2)">'+C('cvFrom')+'</div>'+sel('cvfrom', cv.from)+'</div>'+
    '<div style="font-size:1.2rem;padding-top:16px">→</div>'+
    '<div style="flex:1"><div style="font-size:.8rem;color:var(--text2)">'+C('cvTo')+'</div>'+sel('cvto', cv.to)+'</div></div>'+
    eqBtn('cvGo()')+'</div>';
  html += '<div id="cvliveres"></div>';
  if(cv.res) html += cv.res;
  show(html);
  cvLive();
};
window.cvCat = function(k){ cv.cat = k; cv.res = null; viewConv(); };
window.cvPick = function(){ cv.from = gv('cvfrom'); cv.to = gv('cvto'); cvLive(); };
function cvRead(){
  cv.val = gv('cvval');
  cv.from = gv('cvfrom'); cv.to = gv('cvto');
}
function cvCompute(){
  const v = num(cv.val);
  if(isNaN(v) || cv.val === '') return null;
  const fu = cv.units.find(u=>u[0]===cv.from), tu = cv.units.find(u=>u[0]===cv.to);
  const base = v * fu[1];
  const res = base / tu[1];
  return {v, fu, tu, base, res};
}
window.cvLive = function(){
  cvRead();
  const r = cvCompute();
  const el = document.getElementById('cvliveres');
  if(!el) return;
  if(!r){ el.innerHTML = ''; return; }
  el.innerHTML = '<div class="card" dir="ltr" style="text-align:center;font-size:1.15rem;color:var(--green)"><b>'+
    fmtN(r.v)+' '+r.fu[0]+' = '+fmtN(r.res)+' '+r.tu[0]+'</b></div>';
};
window.cvGo = function(){
  cvRead();
  const r = cvCompute();
  if(!r){ if(typeof sndWarn === 'function') sndWarn(); return; }
  const lines = [];
  lines.push(LTR(fmtN(r.v)+' '+r.fu[0]+' = ? '+r.tu[0]));
  if(r.fu[1] !== r.tu[1]){
    const ratio = r.fu[1]/r.tu[1];
    const dir = ratio >= 1;
    lines.push(LTR('1 '+r.fu[0]+' = '+fmtN(ratio)+' '+r.tu[0]));
    lines.push(LTR(fmtN(r.v)+' × '+fmtN(ratio)+' = '+fmtN(r.res)+' '+r.tu[0]));
  } else {
    lines.push(LTR(fmtN(r.v)+' '+r.fu[0]+' = '+fmtN(r.res)+' '+r.tu[0]));
  }
  let html = '<div class="card"><b style="color:var(--green);font-size:1.1rem" dir="ltr">'+fmtN(r.v)+' '+r.fu[0]+' = '+fmtN(r.res)+' '+r.tu[0]+'</b>'+
    '<div style="margin-top:6px;font-size:.9rem"><b>'+C('cvSteps')+'</b>'+lines.map(l=>'<div style="padding:2px 0">'+l+'</div>').join('')+'</div></div>';
  // smart table integration for the 7-unit metric categories
  const cfg = CV[cv.cat];
  if(cfg.tk && typeof miniTableHTML === 'function' && r.res !== 0 && isFinite(r.res)){
    const grid = gridOf(r.res, cfg.tk);
    if(grid){
      const commaPow = upow(cfg.tk)[cv.to];
      html += '<div class="card"><b>'+C('cvTable')+'</b>'+miniTableHTML(cfg.tk, grid, commaPow)+'</div>';
    }
  }
  cv.res = html;
  pushHist(fmtN(r.v)+r.fu[0]+'→'+r.tu[0], fmtN(r.res)+r.tu[0]);
  if(typeof sndCorrect === 'function') sndCorrect();
  viewConv();
};
/* digit placement of a value in the absolute-power grid (same logic as lessons) */
function gridOf(valInTarget, tk){
  /* pedagogical placement: digits of the target value with the units digit
   * in the target unit column (zeros filled left, matching the lesson tables) */
  if(!isFinite(valInTarget) || valInTarget === 0) return null;
  const v = Math.round(Math.abs(valInTarget) * 1e9) / 1e9;
  let s = String(v);
  if(s.includes('e') || s.includes('E')) return null;
  const targetPow = upow(tk)[cv.to];
  const parts = s.split('.');
  const intPart = parts[0], fracPart = parts[1] || '';
  const all = intPart + fracPart;
  if(!/[1-9]/.test(all)) return null;
  // include the units digit even when it is 0, so sub-unit results show 0 in the target column
  const firstNz = Math.min(all.search(/[1-9]/), intPart.length - 1);
  const grid = {};
  for(let i = firstNz; i < all.length; i++){
    let p;
    if(i < intPart.length) p = targetPow + (intPart.length - 1 - i);
    else p = targetPow - (i - intPart.length + 1);
    if(p < -3 || p > 3) return null;
    grid[p] = all[i];
  }
  return grid;
}

/* ============ HUB ============ */
window.viewCalcHub = function(){
  show(
    '<div class="lesson" onclick="nav(renderSci,[],\''+C('mSci')+'\')"><div class="lt">'+C('mSci')+'</div><div class="ls">'+C('mSciSub')+'</div></div>'+
    '<div class="lesson" onclick="nav(viewEq,[],\''+C('mEq')+'\')"><div class="lt">'+C('mEq')+'</div><div class="ls">'+C('mEqSub')+'</div></div>'+
    '<div class="lesson" onclick="nav(viewGeo,[],\''+C('mGeo')+'\')"><div class="lt">'+C('mGeo')+'</div><div class="ls">'+C('mGeoSub')+'</div></div>'+
    '<div class="lesson" onclick="nav(viewConv,[],\''+C('mConv')+'\')"><div class="lt">'+C('mConv')+'</div><div class="ls">'+C('mConvSub')+'</div></div>'
  );
};

window.calcTest = {evalExpr, fmtN, gcd};
})();
