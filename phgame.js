// ===== Phrase game — turns lesson phrases into Q&A choices =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;

const PHG_LESSONS=[
 {fn:'viewRecyclicc', icon:'♻️', ar:'آلة RECYCLICC — الدرس الكامل', fr:'RECYCLICC — leçon complète', en:'RECYCLICC — full lesson'},
 {fn:'viewRavL1', icon:'💊', ar:'RAVOUX — الدرس 1 (التعريف بالآلة)', fr:'RAVOUX — leçon 1 (présentation)', en:'RAVOUX — lesson 1 (overview)'},
 {fn:'viewRavL2', icon:'⚙️', ar:'RAVOUX — الدرس 2 (المحطات الأربع)', fr:'RAVOUX — leçon 2 (les 4 postes)', en:'RAVOUX — lesson 2 (4 stations)'},
 {fn:'viewRavSecu', icon:'🦺', ar:'RAVOUX — بطاقة السلامة', fr:'RAVOUX — fiche sécurité', en:'RAVOUX — safety sheet'},
 {fn:'viewRavRemp', icon:'🧴', ar:'RAVOUX — التعبئة والتسكير', fr:'RAVOUX — remplissage/bouchonnage', en:'RAVOUX — filling/capping'},
 {fn:'viewRavCmd', icon:'🗼', ar:'RAVOUX — التحكم والإشارة', fr:'RAVOUX — commande/signalisation', en:'RAVOUX — control/signalling'},
 {fn:'viewGfcL1', icon:'📊', ar:'GRAFCET — الدرس 1 (الأساسي)', fr:'GRAFCET — leçon 1 (bases)', en:'GRAFCET — lesson 1 (basics)'},
 {fn:'viewGfcL2', icon:'📈', ar:'GRAFCET — الدرس 2 (المتقدم)', fr:'GRAFCET — leçon 2 (avancé)', en:'GRAFCET — lesson 2 (advanced)'},
 {fn:'viewGfcL3', icon:'🏗️', ar:'GRAFCET — الدرس 3 (من الصفر)', fr:'GRAFCET — leçon 3 (from scratch)', en:'GRAFCET — lesson 3 (from scratch)'}
];

window.viewPhraseGame=function(){
  let html='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.9rem;line-height:1.9">🎮 <b>'+T3('لعبة العبارات — اختر الدرس','Jeu des phrases — choisis la leçon','Phrase game — pick a lesson')+'</b><br><span style="font-size:.82rem;color:var(--text2)">'+T3('كل عبارات الدرس تتحول إلى أسئلة فهمية مع النطق','Les phrases de la leçon deviennent des questions de compréhension avec audio','Lesson phrases become comprehension questions with audio')+'</span></div>';
  PHG_LESSONS.forEach((L,i)=>{
    let n=0;
    try{
      if(!PHG_CACHE[i]&&typeof window[L.fn]==='function') PHG_CACHE[i]=phgExtract(window[L.fn]);
      const ph=PHG_CACHE[i]||[];
      let total=phgBuildQuestions(ph).length;
      ph.filter(p=>p.fr.length>24).forEach(s=>{
        total+=s.fr.split(/\s+/).filter(w=>w.replace(/[.,;:!?»«"']/g,'').length>=6).length;
      });
      n=Math.min(100,total);
    }catch(e){}
    const qlabel=String(n);
    html+='<div class="lesson" onclick="phgStart('+i+')"><div class="lt">'+L.icon+' '+T3(L.ar,L.fr,L.en)+'</div><div class="ls">'+qlabel+' '+T3('أسئلة فهمية','questions de compréhension','comprehension questions')+'</div></div>';
  });
  show(html);
  fabVis(false);
};

function phgClozePotential(phrases){
  const sentences=phrases.filter(p=>p.fr.length>24);
  return sentences.length>=3?10:0;
}

const PHG_CACHE={};
function phgExtract(viewFn){
  const old=window.show;
  let html='';
  window.show=function(h){ html=h; };
  try{ viewFn(); }catch(e){}
  window.show=old;
  const doc=new DOMParser().parseFromString(html,'text/html');
  const out=[];
  const clean=s=>s.replace(/[\u{1F1E6}-\u{1F1FF}]{2}/gu,'').replace(/🔊/g,'').replace(/\s+/g,' ').trim();
  doc.querySelectorAll('div').forEach(d=>{
    const kids=[...d.children].filter(c=>c.tagName==='DIV');
    if(kids.length>=2){
      const t0=kids[0].textContent.trim(), t1=kids[1].textContent.trim(), t2=kids.length>=3?kids[2].textContent.trim():'';
      if(t0.startsWith('🇫🇷')&&t1.startsWith('🇸🇾')){
        const fr=clean(t0), ar=clean(t1), en=t2?clean(t2):fr;
        if(fr.length>2&&fr.length<160&&ar.length>1) out.push({fr:fr,ar:ar,en:en});
      }
    }
  });
  // table rows: fr/ar/en cells become vocab phrases
  doc.querySelectorAll('table tr').forEach(r=>{
    const cells=[...r.querySelectorAll('td')].map(c=>c.textContent.trim());
    if(cells.length<3) return;
    const trio=cells.length>=4?cells.slice(1,4):cells.slice(0,3);
    const fr=trio[0], ar=trio[1], en=trio[2];
    if(!fr||!ar||!en) return;
    if(!/[\u0600-\u06FF]/.test(ar)) return;
    if(/[\u0600-\u06FF]/.test(fr)) return;
    if(fr.length>120) return;
    out.push({fr:fr,ar:ar,en:en});
  });
  const seen={}, ded=[];
  out.forEach(p=>{ if(!seen[p.fr]){ seen[p.fr]=1; ded.push(p); } });
  return ded;
}

function phgShuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }

window.phgStart=function(idx){
  const L=PHG_LESSONS[idx];
  if(!PHG_CACHE[idx]){
    const fn=window[L.fn];
    if(typeof fn!=='function'){ return; }
    PHG_CACHE[idx]=phgExtract(fn);
  }
  const phrases=PHG_CACHE[idx];
  if(!phrases||phrases.length<6){
    show('<div style="padding:14px;font-size:.9rem">'+T3('لا توجد عبارات كافية في هذا الدرس بعد','Pas assez de phrases dans cette leçon','Not enough phrases in this lesson')+'</div>');
    return;
  }
  let qs=phgBuildQuestions(phrases);
  const sentences=phrases.filter(p=>p.fr.length>24);
  // cloze questions: one per eligible word in each sentence
  sentences.forEach(s=>{
    const words=s.fr.split(/\s+/);
    const candCount=words.filter(w=>w.replace(/[.,;:!?»«"']/g,'').length>=6).length;
    for(let r=0;r<candCount;r++){
      qs.push({cloze:true, sentence:s, rank:r});
    }
  });
  if(!qs.length){
    show('<div style="padding:14px;font-size:.9rem">'+T3('لا توجد جمل كافية لأسئلة فهمية في هذا الدرس','Pas assez de phrases pour des questions de compréhension','Not enough sentences for comprehension questions')+'</div>');
    return;
  }
  const G={qs:phgShuffle(qs).slice(0,Math.min(100,qs.length)), i:0, score:0, idx:idx, pool:phrases};
  window.PHG=G;
  phgRender();
};

function phgBuildQuestions(phrases){
  const sentences=phrases.filter(p=>p.fr.length>24);
  const terms=phrases.filter(p=>p.fr.length>=3&&p.fr.length<=35);
  const qs=[];
  const stemDef={ar:'أي جملة تشرح بشكل صحيح: ',fr:'Quelle phrase explique correctement : ',en:'Which sentence correctly explains: '};
  const stemAbout={ar:'أي جملة تتعلق بـ: ',fr:'Quelle phrase concerne : ',en:'Which sentence is about: '};
  const wordsOf=t=>t.toLowerCase().replace(/^(le|la|l'|les|un|une|des|de|du)\s+/,'').split(/[\s'-]+/).filter(w=>w.length>=5);
  const hitsTerm=(t,sents)=>{
    const ws=wordsOf(t);
    if(!ws.length) return [];
    return sents.filter(s=>{
      const low=s.fr.toLowerCase();
      return ws.some(w=>low.indexOf(w)>=0);
    });
  };
  // Type A — definitional sentences: subject + est/permet/représente/indique/décrit
  sentences.forEach(s=>{
    const m=s.fr.match(/^(.{4,45}?)\s+(est|sont|représente|permet|indique|décrit|consiste|se trouve)\s+/i);
    if(m){
      const term=m[1].replace(/^[\s.\d-]+/,'').trim();
      if(term.length<4||term.split(/\s+/).length>6) return;
      const distract=phgShuffle(sentences.filter(x=>x.fr!==s.fr)).slice(0,2);
      if(distract.length<2) return;
      qs.push({stem:stemDef, term:term, correct:s, opts:[s].concat(distract)});
    }
  });
  // Type B — term appears inside a sentence
  terms.forEach(t=>{
    if(wordsOf(t.fr).length<1) return;
    const hits=hitsTerm(t.fr,sentences);
    if(!hits.length) return;
    const correct=hits[0];
    const ws=wordsOf(t.fr);
    let distract=phgShuffle(sentences.filter(x=>x.fr!==correct.fr&&!ws.some(w=>x.fr.toLowerCase().indexOf(w)>=0))).slice(0,2);
    if(distract.length<2) distract=phgShuffle(sentences.filter(x=>x.fr!==correct.fr)).slice(0,2);
    if(distract.length<2) return;
    qs.push({stem:stemAbout, term:t.fr, correct:correct, opts:[correct].concat(distract)});
  });
  // Type C/D — reverse: sentence shown, pick the term it defines/concerns (helps thin lessons)
  const stemTermDef={ar:'أي مصطلح تشرحه هذه الجملة؟',fr:'Quel terme cette phrase définit-elle ?',en:'Which term does this sentence define?'};
  const stemTermAbout={ar:'أي مصطلح تتعلق به هذه الجملة؟',fr:'À quel terme cette phrase se rapporte-t-elle ?',en:'Which term does this sentence relate to?'};
  const allTerms=terms.map(t=>t.fr).filter((v,i,a)=>a.indexOf(v)===i);
  sentences.forEach(s=>{
    const m=s.fr.match(/^(.{4,45}?)\s+(est|sont|représente|permet|indique|décrit|consiste|se trouve)\s+/i);
    if(m){
      const term=m[1].replace(/^[\s.\d-]+/,'').trim();
      if(term.length<4||term.split(/\s+/).length>6) return;
      const distract=phgShuffle(allTerms.filter(x=>x!==term)).slice(0,2);
      if(distract.length<2) return;
      qs.push({stem:stemTermDef, term:'', sentence:s, correctTerm:term, termOpts:[term].concat(distract), correct:s, opts:[s]});
    }
  });
  terms.forEach(t=>{
    if(wordsOf(t.fr).length<1) return;
    const hits=hitsTerm(t.fr,sentences);
    if(!hits.length) return;
    const distract=phgShuffle(allTerms.filter(x=>x!==t.fr)).slice(0,2);
    if(distract.length<2) return;
    qs.push({stem:stemTermAbout, term:'', sentence:hits[0], correctTerm:t.fr, termOpts:[t.fr].concat(distract), correct:hits[0], opts:[hits[0]]});
  });
  // dedupe by correct sentence

  const seen={}, out=[];
  phgShuffle(qs).forEach(q=>{ const k=(q.sentence?q.sentence.fr:q.correct.fr)+(q.term||'')+(q.correctTerm||''); if(!seen[k]){ seen[k]=1; out.push(q); } });
  return out;
}

function phgRender(){
  const G=window.PHG;
  if(G.i>=G.qs.length){ phgEnd(); return; }
  const q=G.qs[G.i];
  const lang=LANG==='fr'?'fr':LANG==='en'?'en':'ar';
  let isTermQ=!!q.termOpts;
  let qtext, correctText, opts;
  if(q.cloze){
    const sLang=q.sentence[lang];
    const words=sLang.split(/\s+/);
    const candIdx=[];
    words.forEach((w,wi)=>{ const core=w.replace(/[.,;:!?»«"']/g,''); if(core.length>=6) candIdx.push(wi); });
    if(!candIdx.length){ G.qs.splice(G.i,1); phgRender(); return; }
    const wi=candIdx[(q.rank||0)%candIdx.length];
    correctText=words[wi].replace(/[.,;:!?»«"']/g,'');
    const shown=words.slice();
    shown[wi]='______';
    qtext='✏️ '+shown.join(' ');
    const poolWords=[];
    (G.pool||[]).filter(p=>p.fr.length>24).forEach(p=>{
      p[lang].split(/\s+/).forEach(w=>{
        const core=w.replace(/[.,;:!?»«"']/g,'');
        if(core.length>=6&&core.toLowerCase()!==correctText.toLowerCase()&&poolWords.indexOf(core)<0) poolWords.push(core);
      });
    });
    const distract=phgShuffle(poolWords).slice(0,2);
    if(distract.length<2){ G.qs.splice(G.i,1); phgRender(); return; }
    opts=phgShuffle([correctText].concat(distract));
  }else{
    qtext=isTermQ?q.sentence[lang]:q.stem[lang]+q.term;
    correctText=isTermQ?q.correctTerm:q.correct[lang];
    opts=phgShuffle(isTermQ?q.termOpts.slice():q.opts.map(o=>o[lang]));
  }
  let h='<div style="padding:6px">';
  h+='<div style="display:flex;justify-content:space-between;align-items:center;font-size:.82rem;color:var(--text2);margin-bottom:8px"><span>🎮 '+T3('سؤال','Question','Question')+' '+(G.i+1)+'/'+G.qs.length+'</span><span>⭐ '+G.score+'</span></div>';
  const spoken=qtext.replace(/^✏️\s*/,'').replace('______','');
  h+='<div style="background:var(--card2);border-radius:10px;padding:12px;margin:8px 0;font-size:.95rem;line-height:1.9" dir="auto">'+qtext+' <button onclick="event.stopPropagation();speak(this.dataset.t,this.dataset.l)" data-t="'+spoken.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:1rem;cursor:pointer">🔊</button></div>';
  opts.forEach(o=>{
    h+='<button class="phg-opt" data-correct="'+(o===correctText?1:0)+'" data-fr="'+(q.cloze?q.sentence.fr:q.correct.fr).replace(/"/g,'&quot;')+'" onclick="phgAnswer(this)" style="display:block;width:100%;text-align:start;background:rgba(255,255,255,.05);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:6px 0;font-size:.88rem;color:inherit;cursor:pointer;line-height:1.7" dir="auto">'+o+'</button>';
  });
  h+='</div>';
  show(h);
  if(window.speak) try{ speak(spoken,lang); }catch(e){}
}

window.phgAnswer=function(btn){
  const ok=btn.dataset.correct==='1';
  const G=window.PHG;
  document.querySelectorAll('.phg-opt').forEach(b=>{
    b.style.pointerEvents='none';
    if(b.dataset.correct==='1'){ b.style.background='rgba(34,197,94,.25)'; b.style.borderColor='#22c55e'; }
    else if(b===btn){ b.style.background='rgba(239,68,68,.25)'; b.style.borderColor='#ef4444'; }
  });
  if(ok) G.score++;
  if(window.speak) try{ speak(btn.dataset.fr,'fr'); }catch(e){}
  const cont=document.createElement('button');
  cont.textContent=T3('التالي ←','Suivant →','Next →');
  cont.style.cssText='display:block;width:100%;margin-top:10px;background:var(--gold);color:#000;border:none;border-radius:10px;padding:11px;font-weight:800;cursor:pointer;font-size:.95rem';
  cont.onclick=function(){ G.i++; phgRender(); };
  btn.parentNode.appendChild(cont);
};

function phgEnd(){
  const G=window.PHG;
  const pct=Math.round(G.score/G.qs.length*100);
  const msg=pct>=80?T3('ممتاز! 🌟','Excellent ! 🌟','Excellent! 🌟'):pct>=50?T3('جيد، واصل! 💪','Bien, continue ! 💪','Good, keep going! 💪'):T3('راجع الدرس وحاول مجدداً 📖','Revois la leçon et réessaie 📖','Review the lesson and try again 📖');
  let h='<div style="padding:14px;text-align:center">';
  h+='<div style="font-size:2.4rem;margin:14px 0">🏁</div>';
  h+='<div style="font-size:1.3rem;font-weight:800;margin-bottom:6px">'+G.score+' / '+G.qs.length+'</div>';
  h+='<div style="font-size:.95rem;color:var(--gold);margin-bottom:16px">'+msg+'</div>';
  h+='<button onclick="phgStart('+G.idx+')" style="display:block;width:100%;background:var(--gold);color:#000;border:none;border-radius:10px;padding:11px;font-weight:800;cursor:pointer;margin:6px 0">🔄 '+T3('إعادة اللعب','Rejouer','Play again')+'</button>';
  h+='<button onclick="nav(viewPhraseGame,[],\'🎮\')" style="display:block;width:100%;background:rgba(255,255,255,.07);color:inherit;border:1px solid var(--line);border-radius:10px;padding:11px;cursor:pointer;margin:6px 0">📚 '+T3('اختيار درس آخر','Choisir une autre leçon','Pick another lesson')+'</button>';
  h+='</div>';
  show(h);
}
})();
