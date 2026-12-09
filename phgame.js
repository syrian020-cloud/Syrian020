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
  let html='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.9rem;line-height:1.9">🎮 <b>'+T3('لعبة العبارات — اختر الدرس','Jeu des phrases — choisis la leçon','Phrase game — pick a lesson')+'</b><br><span style="font-size:.82rem;color:var(--text2)">'+T3('كل عبارات الدرس تتحول إلى أسئلة اختيار من متعدد مع النطق','Toutes les phrases de la leçon deviennent des questions à choix multiples avec audio','Every lesson phrase becomes a multiple-choice question with audio')+'</span></div>';
  PHG_LESSONS.forEach((L,i)=>{
    html+='<div class="lesson" onclick="phgStart('+i+')"><div class="lt">'+L.icon+' '+T3(L.ar,L.fr,L.en)+'</div><div class="ls">'+T3('أسئلة من عبارات الدرس','Questions depuis les phrases','Questions from the phrases')+'</div></div>';
  });
  show(html);
  fabVis(false);
};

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
    if(kids.length>=3){
      const t0=kids[0].textContent.trim(), t1=kids[1].textContent.trim(), t2=kids[2].textContent.trim();
      if(t0.startsWith('🇫🇷')&&t1.startsWith('🇸🇾')){
        const fr=clean(t0), ar=clean(t1), en=clean(t2);
        if(fr.length>2&&fr.length<160&&ar.length>1&&en.length>1) out.push({fr:fr,ar:ar,en:en});
      }
    }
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
  const n=Math.min(10,phrases.length);
  const qs=phgShuffle(phrases.slice()).slice(0,n);
  const G={qs:qs, pool:phrases, i:0, score:0, idx:idx};
  window.PHG=G;
  phgRender();
};

function phgRender(){
  const G=window.PHG;
  if(G.i>=G.qs.length){ phgEnd(); return; }
  const q=G.qs[G.i];
  const qlang=LANG==='fr'?'fr':LANG==='en'?'en':'ar';
  const tlang=qlang;
  const qtext=q[qlang];
  const correct=q[tlang];
  const others=phgShuffle(G.pool.filter(p=>p.fr!==q.fr)).slice(0,2).map(p=>p[tlang]);
  const opts=phgShuffle([correct].concat(others));
  const tname=tlang==='fr'?'🇫🇷':tlang==='en'?'🇬🇧':'🇸🇾';
  let h='<div style="padding:6px">';
  h+='<div style="display:flex;justify-content:space-between;align-items:center;font-size:.82rem;color:var(--text2);margin-bottom:8px"><span>🎮 '+T3('سؤال','Question','Question')+' '+(G.i+1)+'/'+G.qs.length+'</span><span>⭐ '+G.score+'</span></div>';
  h+='<div style="background:var(--card2);border-radius:10px;padding:12px;margin:8px 0;font-size:.95rem;line-height:1.9" dir="auto">'+qtext+' <button onclick="event.stopPropagation();speak(this.dataset.t,this.dataset.l)" data-t="'+qtext.replace(/"/g,'&quot;')+'" data-l="'+qlang+'" style="background:none;border:none;font-size:1rem;cursor:pointer">🔊</button></div>';
  h+='<div style="font-size:.8rem;color:var(--text2);margin:4px 0 8px" dir="auto">'+T3('اختر الترجمة الصحيحة '+tname,'Choisis la bonne traduction','Pick the correct translation')+'</div>';
  opts.forEach(o=>{
    h+='<button class="phg-opt" data-correct="'+(o===correct?1:0)+'" data-fr="'+q.fr.replace(/"/g,'&quot;')+'" onclick="phgAnswer(this)" style="display:block;width:100%;text-align:start;background:rgba(255,255,255,.05);border:1px solid var(--line);border-radius:10px;padding:10px 12px;margin:6px 0;font-size:.88rem;color:inherit;cursor:pointer;line-height:1.7" dir="auto">'+o+'</button>';
  });
  h+='</div>';
  show(h);
  if(window.speak) try{ speak(qtext,qlang); }catch(e){}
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
