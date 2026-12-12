// ===== RAVOUX — machine PILULIER (326-20-02) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;

window.viewRavMenu=function(){
  let html='';
  html+=`<div class="lesson" onclick="nav(viewRavL1,[],'💊')">
   <div class="lt">💊 ${T3('الدرس 1 — التعريف بآلة RAVOUX','Leçon 1 — Présentation de RAVOUX','Lesson 1 — RAVOUX overview')}</div>
   <div class="ls">${T3('ما هي الآلة، MOE/MOS، المحطات الأربع، الطاقات + المفردات','Fonction, MOE/MOS, les 4 postes, énergies + vocabulaire','Function, MOE/MOS, 4 stations, energies + vocabulary')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewRavL2,[],'⚙️')">
   <div class="lt">⚙️ ${T3('الدرس 2 — المحطات الأربع بالتفصيل','Leçon 2 — Les 4 postes en détail','Lesson 2 — The 4 stations in detail')}</div>
   <div class="ls">${T3('التحميل، الناقل، التوزيع والتعبئة، وضع الأغطية + دورة العمل','Chargement, convoyeur, distribution/remplissage, capsulage + cycle','Loading, conveyor, filling, capping + work cycle')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewRavDict,[],'📖')">
   <div class="lt">📖 ${T3('القاموس المصوّر — 52 مفردة','Dictionnaire illustré — 52 mots','Illustrated dictionary — 52 words')}</div>
   <div class="ls">${T3('9 مجموعات بالصور: الأجزاء، الحساسات، الهواء، الكهرباء، السلامة','9 groupes illustrés : parties, capteurs, pneumatique, électricité, sécurité','9 illustrated groups: parts, sensors, pneumatics, electrics, safety')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewRavSecu,[],'🦺')">
   <div class="lt">🦺 ${T3('بطاقة السلامة — Fiche sécurité','Fiche sécurité RAVOUX','RAVOUX safety sheet')}</div>
   <div class="ls">${T3('صورة البطاقة الرسمية + مفردات الآلة والتشغيل والسلامة بالنطق','La fiche officielle + vocabulaire machine, mise en service et sécurité avec audio','Official sheet + machine, operation and safety vocabulary with audio')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewRavRemp,[],'🧴')">
   <div class="lt">🧴 ${T3('مرحلة التعبئة والتسكير — فيديو + درس','Remplissage et bouchonnage — vidéo + leçon','Filling and capping — video + lesson')}</div>
   <div class="ls">${T3('فيديو حقيقي + دورة العمل بأقسامها الثمانية + الحساسات + اختبار','Vidéo réelle + cycle en 8 étapes + capteurs + quiz','Real video + 8-step cycle + sensors + quiz')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewRavCmd,[],'🗼')">
   <div class="lt">🗼 ${T3('التحكم والإشارة — العمود الضوئي والمتحكم','Commande et signalisation — tour lumineuse et automate','Control and signalling — tower light and PLC')}</div>
   <div class="ls">${T3('سلسلة المعلومات والطاقة + الخزانة الكهربائية + اختبار','Chaîne d\'information et d\'énergie + armoire + quiz','Information/energy chains + cabinet + quiz')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['ravq1'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار الدرس 1 — RAVOUX','Quiz leçon 1 — RAVOUX','Quiz lesson 1 — RAVOUX')}</div>
   <div class="ls">5 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['ravq4'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار التحكم والإشارة','Quiz commande/signalisation','Control/signalling quiz')}</div>
   <div class="ls">4 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['ravq3'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار التعبئة والتسكير','Quiz remplissage/bouchonnage','Filling/capping quiz')}</div>
   <div class="ls">3 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['ravq2'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار الدرس 2 — RAVOUX','Quiz leçon 2 — RAVOUX','Quiz lesson 2 — RAVOUX')}</div>
   <div class="ls">6 ${T3('أسئلة','questions','questions')}</div></div>`;
  show(html);
  fabVis(false);
};

window.viewRavL1=function(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const voc=(fr,ar,en)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.82rem">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">💊 <b>Leçon 1 — Présentation générale du système RAVOUX – Pilulier</b></div>';
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-01.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">1. ما هي آلة RAVOUX؟</div>`;
  h+=tr("Le système RAVOUX est une machine automatisée de conditionnement de comprimés en flacons.","نظام RAVOUX هو آلة آلية لتعبئة الأقراص في القوارير.","The RAVOUX system is an automated machine for filling bottles with tablets.");
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">ما وظيفة الآلة؟</div>`;
  h+=tr("Elle distribue et compte les comprimés, remplit les flacons et pose les bouchons.","تقوم بتوزيع الأقراص وعدّها، ثم تعبئة القوارير ووضع الأغطية عليها.","It distributes and counts tablets, fills bottles and places caps on them.");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">2. MOE et MOS – المواد الداخلة والمنتج النهائي</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-02.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">MOE – Entrée</div>`;
  h+=tr("Comprimés en vrac.","أقراص سائبة.","Loose tablets.");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-03.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">MOS – Sortie</div>`;
  h+=tr("Flacons remplis et bouchés.","قوارير مملوءة ومغلقة.","Filled and capped bottles.");
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">المواد الداخلة MOE تتضمن:</div>`;
  h+=voc("Les comprimés en vrac","الأقراص السائبة","Loose tablets");
  h+=voc("Les flacons vides","القوارير الفارغة","Empty bottles");
  h+=voc("Les bouchons / capsules","الأغطية","Caps");
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">المنتج النهائي MOS:</div>`;
  h+=`<div style="margin:4px 0;font-size:.86rem;color:var(--text2)">• 🇫🇷 Les flacons remplis et bouchés.</div>`;
  h+=`<div style="margin:4px 0;font-size:.86rem;color:var(--text2)">• 🇸🇾 القوارير المملوءة بالأقراص والمغلقة بالأغطية.</div>`;
  h+=`<div style="margin:4px 0;font-size:.86rem;color:var(--text2)">• 🇺🇸 Filled and capped bottles.</div>`;
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">3. المحطات الأربع الرئيسية</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-04.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">Poste 1 – Chargement / Déchargement</div>`;
  h+=tr("L'opérateur place les flacons vides et les bouchons sur les palettes.","العامل يضع القوارير الفارغة والأغطية على المنصات، ثم يستلم القوارير الجاهزة.","The operator loads empty bottles and caps onto pallets and unloads finished bottles.");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-05.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">Poste 2 – Distribution des comprimés</div>`;
  h+=tr("Les comprimés sont distribués et comptés.","يتم توزيع الأقراص وعدّها.","Tablets are distributed and counted.");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-06.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">Poste 3 – Remplissage</div>`;
  h+=tr("Les comprimés tombent dans le flacon.","تسقط الأقراص داخل القارورة.","Tablets fall into the bottle.");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-07.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">Poste 4 – Capsulage / Bouchage</div>`;
  h+=tr("La machine prend le bouchon et le place sur le flacon.","تلتقط الآلة الغطاء وتضعه على القارورة.","The machine picks up the cap and places it on the bottle.");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">4. الطاقات التي تحتاجها الآلة</div>`;
  h+=tr("Énergie électrique : 400 V triphasé + Neutre, commande 24 V CC.","الطاقة الكهربائية: 400 فولت ثلاثي الطور مع المحايد، والتحكم 24 فولت تيار مستمر.","Electrical power: 400 V three-phase + neutral, 24 V DC control.");
  h+=tr("Énergie pneumatique : 6 bars.","الطاقة الهوائية: ضغط الهواء المضغوط 6 بار.","Pneumatic energy: 6 bar compressed air.");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">5. أهم المفردات للحفظ</div>`;
  h+=voc("Le pilulier","آلة تعبئة الأقراص","Tablet bottling machine");
  h+=voc("Le comprimé","قرص","Tablet");
  h+=voc("Le flacon","قارورة","Bottle");
  h+=voc("Le bouchon","غطاء","Cap");
  h+=voc("La trémie","قادوس","Hopper");
  h+=voc("Le convoyeur","ناقل","Conveyor");
  h+=voc("La palette","منصة","Pallet");
  h+=voc("Le remplissage","التعبئة","Filling");
  h+=voc("Le capsulage","وضع الغطاء","Capping");
  h+=voc("La ventouse","ممصّة","Vacuum cup");
  h+=voc("Le vérin","أسطوانة","Cylinder");
  h+=voc("Le capteur","حساس","Sensor");
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">الدرس القادم: Les 4 postes en détail – سنتعلم بالتفصيل كيف تنتقل الأقراص من القادوس إلى القارورة، وكيف تعمل كل محطة.</div>`;
  finishLesson(h);
};

window.viewRavL2=function(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const voc=(fr,ar,en)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.82rem">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">⚙️ <b>Leçon 2 — Les 4 postes principaux du système RAVOUX</b></div>';
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">في هذا الدرس سنتعلم كيف تعمل المحطات الأربع، وكيف تنتقل القوارير والأقراص داخل آلة RAVOUX.</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">ملاحظة مهمة: الناقل Convoyeur هو المحطة الثانية في تقسيم النظام الذي أرسلته، أما توزيع الأقراص وتعبئتها في القوارير فيحدثان في المحطة الثالثة.</div>`;
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">1. Poste de chargement / déchargement manuel</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-08.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">محطة التحميل والتفريغ اليدوي</div>`;
  h+=tr("L'opérateur place les flacons vides et les bouchons sur les palettes rectangulaires.","العامل يضع القوارير الفارغة والأغطية على المنصات المستطيلة.","The operator places empty bottles and caps on rectangular pallets.");
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">بعد انتهاء الدورة:</div>`;
  h+=tr("L'opérateur récupère les flacons remplis et bouchés.","العامل يستلم القوارير المملوءة والمغلقة.","The operator collects the filled and capped bottles.");
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">المفردات:</div>`;
  h+=voc("Le chargement","التحميل","Loading");
  h+=voc("Le déchargement","التفريغ","Unloading");
  h+=voc("Le flacon vide","قارورة فارغة","Empty bottle");
  h+=voc("Le flacon rempli","قارورة مملوءة","Filled bottle");
  h+=voc("La palette","منصة حمل","Pallet");
  h+=voc("L'opérateur","العامل / المشغّل","Operator");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">2. Convoyeur à palettes</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-09.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">ناقل المنصات</div>`;
  h+=tr("Le convoyeur transporte les palettes d'un poste à l'autre.","الناقل ينقل المنصات من محطة إلى أخرى.","The conveyor moves pallets from one station to another.");
  h+=tr("Il fonctionne avec une chaîne motorisée.","يعمل بواسطة سلسلة متحركة يقودها محرك.","It operates using a motorized chain.");
  h+=tr("Les stoppeurs pneumatiques arrêtent les palettes devant chaque poste.","المصدّات الهوائية توقف المنصات أمام كل محطة.","Pneumatic stoppers stop the pallets at each station.");
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">المفردات:</div>`;
  h+=voc("Le convoyeur","الناقل","Conveyor");
  h+=voc("La chaîne","السلسلة","Chain");
  h+=voc("Le motoréducteur","محرك مع مخفّض سرعة","Geared motor");
  h+=voc("Le stoppeur","المصدّ / حاجز الإيقاف","Stopper");
  h+=voc("Le vérin pneumatique","أسطوانة هوائية","Pneumatic cylinder");
  h+=voc("Le transfert","النقل","Transfer");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">3. Poste de distribution et de remplissage</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-10.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">محطة توزيع الأقراص وتعبئة القوارير</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">هذه من أهم محطات الآلة.</div>`;
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">A. La trémie – القادوس</div>`;
  h+=tr("Les comprimés sont stockés dans une trémie.","تُخزّن الأقراص داخل القادوس.","Tablets are stored in a hopper.");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">B. Le plateau vibrant – الطبق الاهتزازي</div>`;
  h+=tr("Le plateau vibrant fait avancer les comprimés.","الطبق الاهتزازي يساعد الأقراص على التقدم والحركة.","The vibrating plate moves the tablets forward.");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">C. La sole tournante – القرص الدوّار</div>`;
  h+=tr("La sole tournante aligne les comprimés un par un vers la rampe.","القرص الدوّار يرتب الأقراص واحداً تلو الآخر باتجاه المجرى.","The rotary disc aligns tablets one by one towards the chute.");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">D. La rampe – المجرى</div>`;
  h+=tr("Les comprimés s'accumulent dans une rampe avant de tomber dans le flacon.","تتجمع الأقراص داخل المجرى قبل سقوطها في القارورة.","Tablets accumulate in a chute before falling into the bottle.");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">E. Les sas haut et bas – البوابتان العلوية والسفلية</div>`;
  h+=tr("Le sas haut et le sas bas contrôlent le passage des comprimés.","البوابة العلوية والسفلية تتحكمان بمرور الأقراص.","The upper and lower gates control the passage of tablets.");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">F. Le comptage – العدّ</div>`;
  h+=tr("Une cellule photoélectrique compte les comprimés.","خلية ضوئية تقوم بعدّ الأقراص.","A photoelectric sensor counts the tablets.");
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">ثم:</div>`;
  h+=tr("Le nombre programmé de comprimés tombe dans le flacon.","تسقط الكمية المحددة والمبرمجة من الأقراص داخل القارورة.","The programmed number of tablets falls into the bottle.");
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">المفردات المهمة:</div>`;
  h+=voc("La trémie","القادوس","Hopper");
  h+=voc("Le plateau vibrant","الطبق الاهتزازي","Vibrating plate");
  h+=voc("La sole tournante","القرص الدوّار","Rotary disc");
  h+=voc("La rampe","مجرى الأقراص","Chute");
  h+=voc("Le sas haut","البوابة العلوية","Upper gate");
  h+=voc("Le sas bas","البوابة السفلية","Lower gate");
  h+=voc("La cellule photoélectrique","الخلية الضوئية","Photoelectric sensor");
  h+=voc("Le comptage","العدّ","Counting");
  h+=voc("Le remplissage","التعبئة","Filling");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">4. Poste de capsulage (bouchage)</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-11.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">محطة وضع الأغطية وإغلاق القوارير</div>`;
  h+=tr("Le manipulateur pneumatique saisit le bouchon avec une ventouse.","الذراع الهوائي يلتقط الغطاء بواسطة ممصّة تعمل بالتفريغ الهوائي.","The pneumatic manipulator picks up the cap using a vacuum cup.");
  h+=tr("Il déplace le bouchon au-dessus du flacon.","ينقل الغطاء إلى أعلى القارورة.","It moves the cap above the bottle.");
  h+=tr("Il descend et emboîte le bouchon par pression.","ينزل ويثبت الغطاء على القارورة بالضغط.","It moves down and presses the cap onto the bottle.");
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">المفردات:</div>`;
  h+=voc("Le capsulage","وضع الغطاء وإغلاق القارورة","Capping");
  h+=voc("Le manipulateur","الذراع الآلي","Manipulator");
  h+=voc("La ventouse","الممصّة","Vacuum cup");
  h+=voc("Le vide","التفريغ الهوائي","Vacuum");
  h+=voc("Le vérin horizontal","الأسطوانة الأفقية","Horizontal cylinder");
  h+=voc("Le vérin vertical","الأسطوانة العمودية","Vertical cylinder");
  h+=voc("Le bouchon","الغطاء","Cap");
  h+=voc("La pression","الضغط","Pressure");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">5. ملخص دورة العمل كاملة</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-12.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div style="margin:4px 0;font-size:.86rem;color:var(--text2)">• Chargement</div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">Placer les flacons vides et les bouchons sur les palettes.</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">وضع القوارير الفارغة والأغطية على المنصات.</div>`;
  h+=`<div style="margin:4px 0;font-size:.86rem;color:var(--text2)">• Convoyage</div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">Transporter les palettes vers le poste de remplissage.</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">نقل المنصات إلى محطة التعبئة.</div>`;
  h+=`<div style="margin:4px 0;font-size:.86rem;color:var(--text2)">• Distribution et remplissage</div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">Compter les comprimés et remplir les flacons.</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">عدّ الأقراص وتعبئة القوارير.</div>`;
  h+=`<div style="margin:4px 0;font-size:.86rem;color:var(--text2)">• Capsulage</div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">Poser les bouchons sur les flacons.</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">وضع الأغطية على القوارير.</div>`;
  h+=`<div style="margin:4px 0;font-size:.86rem;color:var(--text2)">• Déchargement</div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">Récupérer les flacons remplis et bouchés.</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">استلام القوارير المملوءة والمغلقة.</div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">الدرس الثالث القادم: La chaîne d'énergie et la chaîne d'information.</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">سنتعلم الفرق بين:</div>`;
  h+=`<div style="margin:4px 0;font-size:.86rem;color:var(--text2)">• Les capteurs = الحساسات.</div>`;
  h+=`<div style="margin:4px 0;font-size:.86rem;color:var(--text2)">• Les préactionneurs = عناصر التحكم بالطاقة.</div>`;
  h+=`<div style="margin:4px 0;font-size:.86rem;color:var(--text2)">• Les actionneurs = المشغلات.</div>`;
  h+=`<div style="margin:4px 0;font-size:.86rem;color:var(--text2)">• L'API = المتحكم المنطقي المبرمج.</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">وهذا درس مهم جداً في الصيانة الصناعية MSPC / MEI.</div>`;
  finishLesson(h);
};

window.viewRavDict=function(){
  const voc2=(fr,ar,en)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.82rem">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const tr2=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';

  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const voc=(fr,ar,en)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.82rem">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">📖 <b>Le dictionnaire illustré RAVOUX 326-20-02 — القاموس المصوّر</b></div>';
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">سنجهّز قاموساً مصوّراً شاملاً لآلة RAVOUX – PILULIER، وليس لآلة RECYCLICC.</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">سأرتّب المفردات حسب أجزاء الآلة، وكل كلمة معها صورة توضيحية واسمها باللغات الثلاث:</div>`;
  h+=`<div dir="ltr" style="text-align:left;margin:6px 0;font-size:.88rem;color:var(--text2)">Français 🇸🇾 العربية 🇺🇸 English</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">سنغطي القادوس، الأقراص، الناقل، محطات التعبئة والتغطية، الحساسات، المحركات، الأسطوانات، لوحة التحكم، والكهرباء والهواء المضغوط.</div>`;
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">القاموس المصوّر الكامل لآلة RAVOUX 326-20-02</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-13.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">صورة آلة RAVOUX التعليمية المستخدمة لتعبئة الأقراص في القوارير.</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">هذه المرة سنستخدم صوراً من آلة RAVOUX نفسها كلما توفرت، وليس صوراً عشوائية لآلات أخرى. اعتمدت أيضاً على وثيقة الشركة الفنية للمرجع 326-20-02. Ravoux Automatismes +1</div>`;
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 1: الآلة والهيكل – La machine et sa structure</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-13.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("1. Le système de conditionnement","نظام التعبئة والتغليف","Packaging system");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-14.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("2. Le châssis","الهيكل الحامل","Frame");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-15.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("3. Le carter de protection","غطاء الحماية","Safety guard");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-16.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("4. Le pied réglable","قدم قابلة للتعديل","Adjustable foot");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-17.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("5. La colonne lumineuse","عمود الإشارات الضوئية","Signal tower");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 2: المواد والتحميل – Matières et chargement</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-18.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("6. Le comprimé","القرص","Tablet");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-19.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("7. Le flacon","القارورة","Bottle");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-20.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("8. Le bouchon","غطاء القارورة","Bottle cap");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-21.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("9. La palette","منصة حمل القوارير","Pallet");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-22.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("10. La trémie de stockage","قادوس تخزين الأقراص","Storage hopper");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 3: توزيع الأقراص – Distribution des comprimés</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-23.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">صورة حقيقية من وحدة التوزيع في آلة RAVOUX، مع أسماء الأجزاء.</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-24.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("11. Le plateau vibrant","الطبق الاهتزازي","Vibrating plate");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-25.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("12. La sole tournante","القرص الدوّار","Rotary disc");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-01.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("13. La rampe d'accumulation","مجرى تجميع الأقراص","Accumulation chute");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-26.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("14. Le sas","بوابة مرور الأقراص","Gate");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-27.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("15. La fibre optique","الليف الضوئي","Fiber-optic sensor");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 4: النقل وتحديد موقع القوارير – Convoyage et positionnement</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-22.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">صورة فعلية لوحدة النقل ووحدة وضع الأغطية في RAVOUX.</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-28.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("16. Le convoyeur à chaîne","الناقل ذو السلسلة","Chain conveyor");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-29.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("17. La chaîne","السلسلة","Chain");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-30.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("18. Le positionneur de palette","محدّد موقع المنصة","Pallet positioner");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-31.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("19. Le stoppeur","حاجز إيقاف المنصة","Pallet stopper");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-32.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("20. Le guidage linéaire","دليل الحركة الخطية","Linear guide");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-33.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("21. Le motoréducteur","محرك مع مخفّض سرعة","Geared motor");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 5: وضع الأغطية – Capsulage</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-24.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-34.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("22. L'unité de capsulage","وحدة وضع الأغطية","Capping unit");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-35.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("23. Le manipulateur pneumatique","الذراع الآلي الهوائي","Pneumatic manipulator");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-36.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("24. La ventouse","الممصّة","Vacuum cup");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-37.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("25. Le vérin pneumatique","الأسطوانة الهوائية","Pneumatic cylinder");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-38.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("26. Le générateur de vide Venturi","مولّد التفريغ الهوائي فنتوري","Venturi vacuum generator");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 6: الحساسات – Les capteurs</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-39.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-40.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("27. Le capteur inductif","حساس حثّي","Inductive sensor");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-41.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("28. La cellule photoélectrique","خلية ضوئية","Photoelectric sensor");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-42.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("29. Le capteur à fibre optique","حساس الألياف الضوئية","Fiber-optic sensor");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-43.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("30. Le capteur magnétique ILS","حساس مغناطيسي للأسطوانة","Magnetic reed switch");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-44.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("31. Le vacuostat","حساس مراقبة التفريغ","Vacuum switch");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 7: الهواء المضغوط – Pneumatique</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-45.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-46.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("32. Le groupe de conditionnement d'air","مجموعة تهيئة الهواء المضغوط","Air preparation unit");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-47.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("33. Le distributeur pneumatique","الموزّع الهوائي","Pneumatic directional valve");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-48.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("34. Le réducteur de débit","منظّم تدفق الهواء","Flow control valve");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-49.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("35. Le manomètre","مقياس ضغط الهواء","Pressure gauge");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-50.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("36. Le tuyau pneumatique","أنبوب الهواء المضغوط","Pneumatic tube");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 8: الكهرباء والتحكم – Électricité et commande</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-51.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-52.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("37. Le pupitre de commande","لوحة التحكم","Control panel");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-53.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("38. L'armoire électrique","الخزانة الكهربائية","Electrical cabinet");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-54.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("39. L'automate programmable (API)","المتحكم المنطقي المبرمج","PLC");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-55.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("40. L'IHM","واجهة الإنسان والآلة","Human-machine interface");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-56.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("41. Le contacteur","الكونتاكتور","Contactor");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-57.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("42. Le relais","المرحّل الكهربائي","Relay");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-58.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("43. Le disjoncteur","قاطع الدائرة الكهربائية","Circuit breaker");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-59.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("44. L'arrêt d'urgence","زر التوقف الطارئ","Emergency stop");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-60.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("45. Le sélecteur","مفتاح اختيار","Selector switch");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-61.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("46. Le potentiomètre","مقياس ضبط / مقاومة متغيرة","Potentiometer");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 9: السلامة والصيانة – Sécurité et maintenance</div>`;
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-62.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("47. Le capteur de sécurité","حساس السلامة","Safety sensor");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-63.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("48. Le protecteur mobile","حاجز الحماية المتحرك","Movable guard");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-64.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("49. Les EPI","معدات الوقاية الشخصية","Personal protective equipment");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-65.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("50. Le dépannage","تشخيص الأعطال وإصلاحها","Troubleshooting");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-66.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("51. La maintenance préventive","الصيانة الوقائية","Preventive maintenance");
  h+=`<div style="margin:12px 0;text-align:center"><img src="img/rv-67.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>`;
  h+=tr("52. La maintenance corrective","الصيانة التصحيحية","Corrective maintenance");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">ملاحظة مهمة للحفظ</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">هذه 52 مفردة مصوّرة، والصور الفردية لبعض القطع هي صور توضيحية للمكوّن الصناعي وليست بالضرورة صورة القطعة المركبة في نسختك من RAVOUX. أما الصور الموسومة RAVOUX فهي صور مرجعية للنظام أو لوحداته. تختلف بعض التفاصيل حسب نسخة الآلة. Éduscol STI +2</div>`;
  h+=`<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">الخطوة التالية المفيدة هي أن نعمل قاموساً مصوّراً خاصاً بأزرار لوحة التحكم ومؤشرات الأعطال في RAVOUX، مع شرح وظيفة كل زر.</div>`;
    h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 10: أجزاء ميكانيكية إضافية — Les pièces mécaniques</div>`;
  h+=`<div style="margin:10px 0;text-align:center"><img src="img/rg-meca.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"><div style="font-size:.76rem;color:var(--text2);margin-top:4px">📷 Les pièces mécaniques — أجزاء ميكانيكية</div></div>`;
  h+=voc2("L'arbre","العمود الميكانيكي","Shaft");
  h+=voc2("Le roulement","المحمل","Bearing");
  h+=voc2("L'accouplement","وصلة ربط المحاور","Coupling");
  h+=voc2("L'engrenage","التروس","Gear");
  h+=voc2("La poulie","البكرة","Pulley");
  h+=voc2("La courroie","السير","Belt");
  h+=voc2("Le ressort","النابض","Spring");
  h+=voc2("La butée mécanique","محدّد الحركة","Mechanical stop");
  h+=voc2("Le guide","دليل التوجيه","Guide");
  h+=voc2("Le support","الحامل","Support");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 11: عناصر كهربائية إضافية — Les composants électriques</div>`;
  h+=`<div style="margin:10px 0;text-align:center"><img src="img/rg-elec.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"><div style="font-size:.76rem;color:var(--text2);margin-top:4px">📷 Le variateur de vitesse — مغير السرعة</div></div>`;
  h+=voc2("Le variateur de vitesse","مغير السرعة","Speed drive");
  h+=voc2("L'alimentation 24 V","مزوّد طاقة 24 فولت","24V power supply");
  h+=voc2("Le transformateur","المحوّل الكهربائي","Transformer");
  h+=voc2("Le bornier","كتلة التوصيلات","Terminal block");
  h+=voc2("Le relais de sécurité","مرحّل السلامة","Safety relay");
  h+=voc2("Le fusible","المصهر","Fuse");
  h+=voc2("Le câble électrique","الكابل الكهربائي","Electrical cable");
  h+=voc2("Le voyant lumineux","ضوء المؤشر","Indicator light");
  h+=voc2("Le bouton-poussoir","زر الضغط","Push button");
  h+=voc2("Le sectionneur général","القاطع الرئيسي للعزل","Main isolator");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 12: مفردات الحركة والتشغيل — Les mouvements</div>`;
  h+=`<div style="margin:10px 0;text-align:center"><img src="img/rg-move.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"><div style="font-size:.76rem;color:var(--text2);margin-top:4px">📷 Les mouvements — الحركات</div></div>`;
  h+=voc2("Avancer","يتقدم","Move forward");
  h+=voc2("Reculer","يرجع إلى الخلف","Move backward");
  h+=voc2("Monter","يصعد","Move up");
  h+=voc2("Descendre","ينزل","Move down");
  h+=voc2("Tourner","يدور","Rotate");
  h+=voc2("Pousser","يدفع","Push");
  h+=voc2("Tirer","يسحب","Pull");
  h+=voc2("Serrer","يشدّ / يثبت","Tighten / Clamp");
  h+=voc2("Relâcher","يحرّر","Release");
  h+=voc2("Détecter","يكتشف","Detect");
  h+=voc2("Compter","يعدّ","Count");
  h+=voc2("Transférer","ينقل","Transfer");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 13: مفردات الأعطال — Les pannes et les anomalies</div>`;
  h+=`<div style="margin:10px 0;text-align:center"><img src="img/rg-panne.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"><div style="font-size:.76rem;color:var(--text2);margin-top:4px">📷 Un bourrage — انحشار</div></div>`;
  h+=voc2("Une panne","عطل","Breakdown");
  h+=voc2("Un défaut","خلل","Fault");
  h+=voc2("Un bourrage","انحشار","Jam");
  h+=voc2("Une fuite d'air","تسرّب هواء","Air leak");
  h+=voc2("Un capteur défectueux","حساس معطّل","Faulty sensor");
  h+=voc2("Un vérin bloqué","أسطوانة عالقة","Stuck cylinder");
  h+=voc2("Une perte de pression","انخفاض الضغط","Pressure loss");
  h+=voc2("Un mauvais positionnement","وضعية غير صحيحة","Incorrect positioning");
  h+=voc2("Un défaut de comptage","خطأ في العدّ","Counting error");
  h+=voc2("Une alarme","إنذار","Alarm");
  h+=voc2("Réinitialiser","إعادة ضبط","Reset");
  h+=voc2("Acquitter un défaut","تأكيد ومسح العطل","Acknowledge a fault");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 14: أوضاع التشغيل وأزرار الآلة — Les modes de fonctionnement</div>`;
  h+=`<div style="margin:10px 0;text-align:center"><img src="img/rg-mode.jpg" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"><div style="font-size:.76rem;color:var(--text2);margin-top:4px">📷 Les boutons — أزرار الآلة</div></div>`;
  h+=voc2("Le mode automatique (AUTO)","الوضع الآلي","Automatic mode");
  h+=voc2("Le mode manuel (MANU)","الوضع اليدوي","Manual mode");
  h+=voc2("Le mode pas à pas","التشغيل خطوة بخطوة","Step-by-step mode");
  h+=voc2("La mise en service","وضع الآلة في الخدمة","Commissioning");
  h+=voc2("L'initialisation (INIT)","التهيئة الأولية","Initialization");
  h+=voc2("Le départ cycle (DCY)","بدء الدورة","Cycle start");
  h+=voc2("L'arrêt cycle","إيقاف الدورة","Cycle stop");
  h+=voc2("La machine prête","الآلة جاهزة","Machine ready");
  h+=voc2("Le défaut actif","العطل نشط","Active fault");
  h+=voc2("La remise à zéro","إعادة التصفير","Reset to zero");
  h+=`<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">المجموعة 15: عبارات مهمة في الورشة — Phrases en atelier</div>`;
  h+=tr2("Où se trouve le capteur de présence ?","أين يوجد حساس الوجود؟","Where is the presence sensor?");
  h+=tr2("Le vérin ne sort pas.","الأسطوانة لا تخرج.","The cylinder does not extend.");
  h+=tr2("La palette ne s'arrête pas.","المنصة لا تتوقف.","The pallet does not stop.");
  h+=tr2("Il n'y a pas assez de pression d'air.","لا يوجد ضغط هواء كافٍ.","There isn't enough air pressure.");
  h+=tr2("Comment réinitialiser la machine ?","كيف أعيد تهيئة الآلة؟","How do I reset the machine?");
  h+=`<div style="background:rgba(74,222,128,.07);border:1px solid rgba(74,222,128,.3);border-radius:10px;padding:10px;margin:10px 0;font-size:.85rem;line-height:2" dir="rtl">💡 نصيحة: لا تكتفِ بحفظ أسماء القطع؛ تعلّم اسم القطعة، صورتها، مكانها على الآلة، وظيفتها، وكيف تعرف أنها معطّلة — هذا يجهّزك للتطبيق العملي والامتحان.</div>`;
    finishLesson(h);
};

function finishLesson(h){
show('<div style="padding:4px">'+h+'</div>');
}


window.viewRavSecu=function(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const H2=(t)=>'<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">'+t+'</div>';
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">🦺 <b>Fiche sécurité système RAVOUX</b> — بطاقة السلامة الرسمية للآلة (Lycée Marcel Rudloff — Bac Pro MSPC) مع المفردات باللغات الثلاث والنطق</div>';
  h+='<div style="margin:12px 0;text-align:center"><img src="img/rav-fiche.jpg" style="width:100%;max-width:420px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"><div style="font-size:.78rem;color:var(--text2);margin-top:5px">📷 Fiche sécurité RAVOUX — EPI, mise en service, accident, produit fini</div></div>';

  h+=H2('1. Les mots de base de la machine — المفردات الأساسية للآلة');
  h+=tr("La machine RAVOUX","آلة RAVOUX","RAVOUX machine");
  h+=tr("Le châssis métallique","الهيكل المعدني","Metal frame");
  h+=tr("Le pupitre de commande","لوحة التحكم","Control panel");
  h+=tr("La trémie","قادوس التغذية","Hopper");
  h+=tr("Les comprimés","الأقراص الدوائية","Tablets");
  h+=tr("Le flacon","القارورة","Bottle");
  h+=tr("Le bouchon","الغطاء","Cap");
  h+=tr("Le produit fini","المنتج النهائي","Finished product");

  h+=H2('2. La mise en service — تشغيل الآلة');
  h+=tr("L'interrupteur principal","المفتاح الكهربائي الرئيسي","Main switch");
  h+=tr("La vanne d'air comprimé","صمام الهواء المضغوط","Compressed-air valve");
  h+=tr("Les paramètres machine","إعدادات الآلة","Machine parameters");
  h+=tr("Acquitter tous les défauts","تأكيد وإزالة إشعارات الأعطال","Acknowledge all faults");
  h+=tr("Appuyer sur F1","الضغط على زر F1","Press F1");
  h+=tr("La condition initiale","الحالة الابتدائية","Initial condition");
  h+=tr("Démarrer le cycle machine","تشغيل دورة الآلة","Start the machine cycle");
  h+='<div style="background:rgba(253,224,71,.08);border:1px solid rgba(253,224,71,.3);border-radius:10px;padding:10px;margin:10px 0;font-size:.85rem;line-height:2">📋 <b>Mise en service — خطوات التشغيل السبع:</b><br>1️⃣ Mettre l\u2019interrupteur principal sous tension — تشغيل المفتاح الرئيسي<br>2️⃣ Ouvrir la vanne d\u2019air comprimé — فتح صمام الهواء المضغوط<br>3️⃣ Charger la trémie avec des comprimés — ملء القادوس بالأقراص<br>4️⃣ Mettre les paramètres machine — ضبط إعدادات الآلة<br>5️⃣ Acquitter tous les défauts — تأكيد إزالة الأعطال<br>6️⃣ Appuyer sur F1 : condition initiale — الضغط على F1 للحالة الابتدائية<br>7️⃣ Démarrer le cycle machine — تشغيل دورة الآلة</div>';

  h+=H2('3. La sécurité — السلامة');
  h+=tr("Le risque d'écrasement des mains","خطر انحشار وسحق اليدين","Risk of hand crushing");
  h+=tr("Les équipements de protection individuelle (EPI)","معدات الوقاية الشخصية","Personal protective equipment");
  h+=tr("Le bouton d'arrêt d'urgence","زر التوقف الاضطراري","Emergency stop button");
  h+='<div style="background:rgba(248,113,113,.08);border:1px solid rgba(248,113,113,.3);border-radius:10px;padding:10px;margin:10px 0;font-size:.85rem;line-height:2">🚨 <b>En cas d\u2019accident — عند وقوع حادث:</b><br>1️⃣ Activer un des boutons d\u2019arrêt d\u2019urgence — اضغط أحد أزرار التوقف الطارئ<br>2️⃣ Prévenir l\u2019enseignant — أبلغ المعلّم/المسؤول<br>3️⃣ Appeler l\u2019infirmerie ou les secours — اتصل بالممرضة أو الإسعاف<br><br>☎️ <b>Numéros d\u2019urgence:</b> 112 Europe — 15 SAMU — 18 Pompiers — 17 Police</div>';
  h+='<div style="background:rgba(74,222,128,.08);border:1px solid rgba(74,222,128,.3);border-radius:10px;padding:10px;margin:10px 0;font-size:.85rem;line-height:2">🧴 <b>Produit fini — المنتج النهائي:</b> flacons remplis et bouchés — قوارير مملوءة بالأقراص ومغلقة بالأغطية — filled and capped bottles</div>';

  show('<div style="padding:4px">'+h+'</div>');
};


window.viewRavRemp=function(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const voc=(fr,ar)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div></div>';
  const H2=(t)=>'<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">'+t+'</div>';
  const photo=(file,cap)=>'<div style="margin:10px 0;text-align:center"><img src="img/'+file+'" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"><div style="font-size:.76rem;color:var(--text2);margin-top:4px">📷 '+cap+'</div></div>';
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">🧴 <b>Remplissage et bouchonnage du flacon</b> — مرحلة تعبئة القارورة بالأقراص ثم وضع الغطاء وإغلاقها في آلة RAVOUX</div>';

  h+='<div style="margin:12px 0;text-align:center"><video controls playsinline preload="metadata" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line)"><source src="vid/rav-remplissage.mp4" type="video/mp4"></video><div style="font-size:.78rem;color:var(--text2);margin-top:5px">🎬 Vidéo réelle — تعبئة القارورة بالأقراص ثم وضع الغطاء وإغلاقها</div></div>';

  /* ===== partie 1 : les 4 phases ===== */
  h+=H2('1. Le remplissage — تعبئة القارورة');
  h+=photo('rf-fill1.jpg','Le remplissage — التعبئة');
  h+=tr("Le flacon arrive au poste de remplissage.","تصل القارورة إلى محطة التعبئة.","The bottle arrives at the filling station.");
  h+=tr("Les comprimés tombent dans le flacon.","تسقط الأقراص داخل القارورة.","The tablets fall into the bottle.");
  h+=tr("Le flacon se remplit de comprimés.","تمتلئ القارورة بالأقراص.","The bottle is filled with tablets.");

  h+=H2('2. La pose du bouchon — وضع الغطاء');
  h+=photo('rf-cap1.jpg','La pose du bouchon — وضع الغطاء');
  h+=tr("Le bouchon est placé sur le flacon.","يتم وضع الغطاء على القارورة.","The cap is placed on the bottle.");
  h+=tr("Le système positionne le bouchon.","يقوم النظام بتحديد موضع الغطاء.","The system positions the cap.");

  h+=H2('3. Le bouchonnage — إغلاق القارورة');
  h+=photo('rf-capper.jpg','Le bouchonnage — التسكير');
  h+=tr("Le bouchon est serré.","يتم إحكام الغطاء.","The cap is tightened.");
  h+=tr("Le flacon est fermé.","تم إغلاق القارورة.","The bottle is closed.");

  h+=H2("4. L'évacuation du produit fini — إخراج المنتج النهائي");
  h+=tr("Le flacon fermé avance sur le convoyeur.","تتحرك القارورة المغلقة على السير الناقل.","The closed bottle moves along the conveyor.");
  h+=tr("Le produit fini est évacué.","يتم إخراج المنتج النهائي.","The finished product is discharged.");

  h+=H2('Les mots techniques — المفردات التقنية المهمة');
  h+=voc("Remplissage","التعبئة");
  h+=voc("Flacon","قارورة");
  h+=voc("Comprimés","أقراص");
  h+=voc("Trémie","قادوس");
  h+=voc("Goulotte","مجرى إسقاط");
  h+=voc("Distribution","توزيع");
  h+=voc("Dosage","تحديد الكمية");
  h+=voc("Pose du bouchon","وضع الغطاء");
  h+=voc("Bouchonnage","تسكير القارورة");
  h+=voc("Serrage","إحكام الشد");
  h+=voc("Fermeture","الإغلاق");
  h+=voc("Produit fini","المنتج النهائي");

  /* ===== partie 2 : le cycle complet en 8 etapes ===== */
  h+=H2('🔄 دورة العمل الكاملة — Le cycle complet en détail');

  h+='<div style="font-weight:700;color:#7dd3fc;margin:10px 0 2px">1. Arrivée du flacon au poste de remplissage — وصول القارورة إلى محطة التعبئة</div>';
  h+=tr("Le convoyeur transporte le flacon vers le poste de remplissage.","السير الناقل ينقل القارورة إلى محطة التعبئة.","The conveyor transports the bottle to the filling station.");
  h+=tr("Le capteur détecte la présence du flacon.","المستشعر يكتشف وجود القارورة.","The sensor detects the presence of the bottle.");

  h+='<div style="font-weight:700;color:#7dd3fc;margin:10px 0 2px">2. Remplissage du flacon avec des comprimés — تعبئة القارورة بالأقراص</div>';
  h+=photo('rf-fill2.jpg','Les comprimés distribués — توزيع الأقراص');
  h+=tr("Les comprimés sont distribués dans le flacon.","يتم توزيع الأقراص داخل القارورة.","The tablets are dispensed into the bottle.");
  h+=tr("La goulotte guide les comprimés vers le flacon.","مجرى التوجيه يوجّه الأقراص نحو القارورة.","The chute guides the tablets into the bottle.");

  h+='<div style="font-weight:700;color:#7dd3fc;margin:10px 0 2px">3. Transfert vers le poste de bouchonnage — انتقال القارورة إلى محطة التسكير</div>';
  h+=tr("Le flacon rempli avance sur le convoyeur.","القارورة الممتلئة تتقدم على السير الناقل.","The filled bottle moves along the conveyor.");
  h+=tr("Le capteur S5 détecte le passage du support.","المستشعر S5 يكتشف مرور الحامل.","Sensor S5 detects the passage of the holder.");

  h+='<div style="font-weight:700;color:#7dd3fc;margin:10px 0 2px">4. Positionnement du flacon — تحديد موضع القارورة</div>';
  h+=tr("Le flacon arrive devant le poste de bouchonnage.","تصل القارورة أمام محطة التسكير.","The bottle arrives at the capping station.");
  h+=tr("Le support s'arrête à la position souhaitée.","يتوقف الحامل في الموضع المطلوب.","The holder stops at the required position.");
  h+=tr("Le capteur S8 détecte la présence du support.","المستشعر S8 يكتشف وجود الحامل.","Sensor S8 detects the presence of the holder.");

  h+='<div style="font-weight:700;color:#7dd3fc;margin:10px 0 2px">5. Pose et fermeture du bouchon — وضع الغطاء وإغلاق القارورة</div>';
  h+=photo('rf-cap2.jpg','Le vérin descend — نزول الأسطوانة');
  h+=tr("Le vérin pneumatique descend.","تنزل الأسطوانة الهوائية.","The pneumatic cylinder moves down.");
  h+=tr("Le mécanisme effectue l'opération de bouchonnage.","تقوم الآلية بعملية وضع وإغلاق الغطاء.","The mechanism performs the capping operation.");
  h+=tr("Le vérin pneumatique remonte.","ترتفع الأسطوانة الهوائية.","The pneumatic cylinder moves up.");

  h+='<div style="font-weight:700;color:#7dd3fc;margin:10px 0 2px">6. Évacuation du flacon terminé — إخراج القارورة النهائية</div>';
  h+=tr("Le convoyeur reprend son mouvement.","يستأنف السير الناقل حركته.","The conveyor resumes moving.");
  h+=tr("Le flacon bouchonné quitte le poste de travail.","تغادر القارورة المغلقة محطة العمل.","The capped bottle leaves the workstation.");
  h+=tr("Le produit fini est évacué.","يتم إخراج المنتج النهائي.","The finished product is discharged.");

  h+=H2('7. Les éléments de la vidéo — وظيفة العناصر التي ظهرت في الفيديو');
  h+=voc("S5","اكتشاف مرور الحامل أو المنتج");
  h+=voc("S8","اكتشاف وجود الحامل في المحطة");
  h+=voc("Convoyeur","نقل القارورة");
  h+=voc("Vérin pneumatique","تنفيذ حركة ميكانيكية");
  h+=voc("Flexible bleu","نقل الهواء المضغوط");
  h+=voc("Goulotte","توجيه الأقراص");
  h+=voc("Support","حمل القارورة");
  h+='<div style="background:rgba(248,113,113,.07);border:1px solid rgba(248,113,113,.25);border-radius:10px;padding:9px;margin:9px 0;font-size:.82rem;line-height:1.9" dir="rtl">⚠️ ملاحظة تقنية: هذه وظائف مبدئية وفق وصف الفيديو. لا يمكن تأكيد أن S5 وS8 يتحكمان تحديداً في التعبئة أو التسكير دون رؤية المخطط الكهربائي والهوائي.</div>';

  h+=H2('8. Cycle de fonctionnement — احفظ هذه الدورة للامتحان');
  const steps=[["Arrivée du flacon","وصول القارورة"],["Détection","الكشف عن القارورة"],["Remplissage","تعبئة الأقراص"],["Transfert","نقل القارورة"],["Positionnement","تحديد الموضع"],["Bouchonnage","وضع الغطاء وإغلاقه"],["Évacuation","إخراج المنتج النهائي"]];
  h+='<div style="background:rgba(74,222,128,.07);border:1px solid rgba(74,222,128,.3);border-radius:10px;padding:10px;margin:8px 0;line-height:2.1">';
  steps.forEach((s,i)=>{ h+='<div>'+(i+1)+'️⃣ <b dir="ltr">'+s[0]+'</b> '+spk(s[0],'fr')+' — <span dir="rtl">'+s[1]+'</span></div>'; });
  h+='</div>';

  show('<div style="padding:4px">'+h+'</div>');
};

window.RAVQ3=[
 {q:{ar:`ما اسم عملية تعبئة القارورة؟`,fr:`Comment appelle-t-on l'opération de remplissage du flacon ?`,en:`What is the bottle-filling operation called?`},
  opts:[{ar:`le bouchonnage`,fr:`Le bouchonnage`,en:`Capping`},{ar:`le remplissage`,fr:`Le remplissage`,en:`Filling`},{ar:`l'évacuation`,fr:`L'évacuation`,en:`Discharge`}],correct:1,
  hint:{ar:`remplir = يملأ`,fr:`remplir = to fill`,en:`remplir = to fill`},
  expl:{ar:`remplissage = التعبئة — من الفعل remplir يملأ<br>bouchonnage = التسكير ووضع الغطاء<br>évacuation = الإخراج<br>الناتج: le remplissage`,fr:`remplissage vient du verbe remplir — c'est l'opération qui remplit le flacon<br>bouchonnage = pose et serrage du bouchon<br>évacuation = sortie du produit<br>Résultat : le remplissage`,en:`remplissage comes from the verb remplir (to fill)<br>bouchonnage = capping<br>évacuation = discharge<br>Result: le remplissage`}},
 {q:{ar:`ما اسم القطعة التي تنفذ حركة هوائية؟`,fr:`Quel est le nom de la pièce qui effectue un mouvement pneumatique ?`,en:`What is the part that performs a pneumatic movement called?`},
  opts:[{ar:`الأسطوانة الهوائية`,fr:`Le vérin pneumatique`,en:`The pneumatic cylinder`},{ar:`الناقل`,fr:`Le convoyeur`,en:`The conveyor`},{ar:`القادوس`,fr:`La trémie`,en:`The hopper`}],correct:0,
  hint:{ar:`تنزل وترتفع عند التسكير`,fr:`il descend et remonte au bouchonnage`,en:`it moves down and up during capping`},
  expl:{ar:`le vérin pneumatique = الأسطوانة الهوائية — descend ثم remonte عند عملية bouchonnage<br>تحركها الهواء المضغوط عبر flexible bleu<br>الناتج: le vérin pneumatique`,fr:`le vérin pneumatique descend puis remonte pendant le bouchonnage<br>il est actionné par l'air comprimé via le flexible bleu<br>Résultat : le vérin pneumatique`,en:`the pneumatic cylinder moves down then up during capping<br>it is powered by compressed air through the blue hose<br>Result: the pneumatic cylinder`}},
 {q:{ar:`ما اسم إغلاق القارورة بالغطاء؟`,fr:`Comment appelle-t-on la fermeture du flacon avec un bouchon ?`,en:`What is closing the bottle with a cap called?`},
  opts:[{ar:`le positionnement`,fr:`Le positionnement`,en:`Positioning`},{ar:`la détection`,fr:`La détection`,en:`Detection`},{ar:`le bouchonnage`,fr:`Le bouchonnage`,en:`Capping`}],correct:2,
  hint:{ar:`bouchon = غطاء`,fr:`bouchon = cap`,en:`bouchon = cap`},
  expl:{ar:`bouchonnage = تسكير القارورة — من bouchon الغطاء<br>positionnement = تحديد الموضع<br>détection = الكشف<br>الناتج: le bouchonnage`,fr:`bouchonnage vient de bouchon — c'est la fermeture du flacon avec le bouchon<br>positionnement = mise en position<br>détection = détection par capteur<br>Résultat : le bouchonnage`,en:`bouchonnage comes from bouchon (cap) — closing the bottle with the cap<br>positionnement = positioning<br>détection = sensor detection<br>Result: le bouchonnage`}},
];

window.viewRavCmd=function(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const voc=(fr,ar,en)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div>'+(en?'<div dir="ltr" style="text-align:left;color:var(--text2);font-size:.82rem">🇬🇧 '+en+' '+spk(en,'en')+'</div>':'')+'</div>';
  const H2=(t)=>'<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">'+t+'</div>';
  const photo=(file,cap)=>'<div style="margin:10px 0;text-align:center"><img src="img/'+file+'" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"><div style="font-size:.76rem;color:var(--text2);margin-top:4px">📷 '+cap+'</div></div>';
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">🗼 <b>Commande et signalisation RAVOUX</b> — التحكم والإشارة في آلة RAVOUX: كل عنصر بالفرنسية والعربية والإنجليزية مع النطق</div>';

  h+=H2('1. La tour lumineuse — العمود الضوئي');
  h+=photo('rf-tour.jpg','La tour lumineuse — العمود الضوئي');
  h+=tr("La tour lumineuse indique l'état de fonctionnement de la machine.","العمود الضوئي يوضح حالة تشغيل الآلة.","The signal tower indicates the machine's operating status.");
  h+='<div style="background:rgba(255,255,255,.03);border-radius:10px;padding:9px;margin:8px 0;font-size:.86rem;line-height:2">🔴 <b>Rouge</b> '+spk('Rouge','fr')+' — défaut, alarme ou arrêt selon le programme — عطل أو إنذار أو توقف<br>🟢 <b>Vert</b> '+spk('Vert','fr')+' — fonctionnement normal ou machine disponible — عمل طبيعي أو الآلة جاهزة<br>⚪ <b>Blanc</b> '+spk('Blanc','fr')+' — حالة مخصصة حسب برمجة الآلة</div>';
  h+=voc("Un voyant lumineux","ضوء إشارة","Indicator light");
  h+=voc("Une alarme","إنذار","Alarm");
  h+=voc("Un défaut","عطل","Fault");
  h+=voc("L'état de fonctionnement","حالة التشغيل","Operating status");

  h+=H2('2. Le voyant SOUS TENSION — مؤشر وجود الكهرباء');
  h+=photo('rf-voyant.jpg','Le voyant SOUS TENSION — مؤشر الكهرباء');
  h+=tr("Le voyant SOUS TENSION indique que l'armoire électrique est alimentée.","ضوء SOUS TENSION يشير إلى أن الخزانة الكهربائية موصولة بالطاقة.","The power indicator shows that the electrical cabinet is energized.");
  h+=voc("Mettre sous tension","تشغيل التغذية الكهربائية","Switch on");
  h+=voc("Mettre hors tension","فصل التغذية الكهربائية","Switch off");
  h+=voc("L'alimentation électrique","التغذية الكهربائية","Electrical supply");

  h+=H2("3. L'armoire électrique — الخزانة الكهربائية");
  h+=photo('rf-armoire.jpg',"L'armoire électrique — الخزانة الكهربائية");
  h+=tr("L'armoire électrique contient les composants de commande et de protection.","الخزانة الكهربائية تحتوي على مكونات التحكم والحماية.","The electrical cabinet contains control and protection components.");
  h+=voc("Armoire électrique","خزانة كهربائية","Electrical cabinet");
  h+=voc("Rail DIN","سكة تثبيت","DIN rail");
  h+=voc("Disjoncteur","قاطع كهربائي","Circuit breaker");
  h+=voc("Automate programmable","متحكم مبرمج","PLC");
  h+=voc("Module d'entrées","وحدة مداخل","Input module");
  h+=voc("Module de sorties","وحدة مخارج","Output module");
  h+=voc("Câblage","توصيل الأسلاك","Wiring");
  h+=voc("Protection électrique","حماية كهربائية","Electrical protection");

  h+=H2("4. L'automate Siemens — المتحكم الآلي");
  h+=photo('rf-api.jpg',"L'automate Siemens — المتحكم المبرمج");
  h+=tr("L'automate programmable commande le fonctionnement de la machine.","المتحكم المبرمج يدير عمل الآلة.","The programmable controller controls the machine.");
  h+='<div style="font-weight:700;color:#7dd3fc;margin:8px 0 2px">كيف يعمل؟ — Comment ça marche ?</div>';
  h+=tr("Il reçoit les informations des capteurs.","يستقبل المعلومات من المستشعرات.","It receives information from the sensors.");
  h+=tr("Il traite les informations.","يعالج المعلومات.","It processes the information.");
  h+=tr("Il commande les actionneurs.","يتحكم بالمشغلات.","It controls the actuators.");

  h+=H2("5. La chaîne d'information — سلسلة المعلومات");
  h+='<div style="background:rgba(125,211,252,.07);border:1px solid rgba(125,211,252,.3);border-radius:10px;padding:10px;margin:8px 0;line-height:2.1;font-size:.9rem">📥 <b>ACQUÉRIR</b> '+spk('Acquérir','fr')+' — الحصول على المعلومات ← <b>Capteurs</b> المستشعرات<br>⚙️ <b>TRAITER</b> '+spk('Traiter','fr')+' — معالجة المعلومات ← <b>Automate Siemens</b> المتحكم<br>📤 <b>COMMUNIQUER</b> '+spk('Communiquer','fr')+' — إرسال وعرض المعلومات ← <b>Voyants — Tour lumineuse — Écran</b> الأضواء والشاشة</div>';

  h+=H2("6. La chaîne d'énergie — سلسلة الطاقة");
  h+='<div style="background:rgba(253,224,71,.06);border:1px solid rgba(253,224,71,.3);border-radius:10px;padding:10px;margin:8px 0;line-height:2.1;font-size:.9rem">1️⃣ <b>ALIMENTER</b> '+spk('Alimenter','fr')+' تزويد بالطاقة ← Alimentation électrique / Air comprimé<br>2️⃣ <b>DISTRIBUER</b> '+spk('Distribuer','fr')+' توزيع الطاقة ← Disjoncteurs / Électrovannes<br>3️⃣ <b>CONVERTIR</b> '+spk('Convertir','fr')+' تحويل الطاقة ← Moteur / Vérin pneumatique<br>4️⃣ <b>TRANSMETTRE</b> '+spk('Transmettre','fr')+' نقل الحركة ← Mécanisme / Convoyeur<br>5️⃣ <b>AGIR</b> '+spk('Agir','fr')+' تنفيذ العمل ← Déplacer / Remplir / Bouchonner</div>';

  h+=H2('7. Résumé pour l\u2019examen — ملخص للحفظ في الامتحان');
  h+=tr("La chaîne d'information acquiert, traite et communique les informations.","سلسلة المعلومات تجمع المعلومات وتعالجها وتنقلها.","The information chain acquires, processes and communicates information.");
  h+=tr("La chaîne d'énergie alimente, distribue, convertit et transmet l'énergie pour réaliser une action.","سلسلة الطاقة تزود الطاقة وتوزعها وتحولها وتنقلها لتنفيذ العمل.","The energy chain supplies, distributes, converts and transmits energy to perform an action.");

  show('<div style="padding:4px">'+h+'</div>');
};

window.RAVQ4=[
 {q:{ar:`أي مكوّن يستقبل معلومات المستشعرات؟`,fr:`Quel composant reçoit les informations des capteurs ?`,en:`Which component receives sensor information?`},
  opts:[{ar:`الأسطوانة`,fr:`Le vérin`,en:`The cylinder`},{ar:`المتحكم المبرمج`,fr:`L'automate programmable`,en:`The PLC`},{ar:`الناقل`,fr:`Le convoyeur`,en:`The conveyor`}],correct:1,
  hint:{ar:`عقل الآلة`,fr:`le cerveau de la machine`,en:`the machine's brain`},
  expl:{ar:`l'automate programmable يستقبل المعلومات des capteurs ← يعالجها traite ← يتحكم بالمشغلات actionneurs<br>الناتج: l'automate programmable`,fr:`l'automate programmable reçoit les informations des capteurs, les traite, puis commande les actionneurs<br>Résultat : l'automate programmable`,en:`the PLC receives sensor information, processes it, then controls the actuators<br>Result: the PLC`}},
 {q:{ar:`أي عنصر يوضح حالة الآلة؟`,fr:`Quel élément indique l'état de la machine ?`,en:`Which element shows the machine's status?`},
  opts:[{ar:`العمود الضوئي`,fr:`La tour lumineuse`,en:`The signal tower`},{ar:`القادوس`,fr:`La trémie`,en:`The hopper`},{ar:`القارورة`,fr:`Le flacon`,en:`The bottle`}],correct:0,
  hint:{ar:`أضواء ملونة حمراء وخضراء`,fr:`des lumières rouge et verte`,en:`red and green lights`},
  expl:{ar:`la tour lumineuse = العمود الضوئي — يوضح حالة التشغيل: 🔴 rouge عطل/إنذار 🟢 vert عمل طبيعي<br>الناتج: la tour lumineuse`,fr:`la tour lumineuse indique l'état de fonctionnement : 🔴 rouge = défaut/alarme, 🟢 vert = fonctionnement normal<br>Résultat : la tour lumineuse`,en:`the signal tower shows operating status: 🔴 red = fault/alarm, 🟢 green = normal operation<br>Result: the signal tower`}},
 {q:{ar:`ما دور مؤشر SOUS TENSION؟`,fr:`Quel est le rôle du voyant SOUS TENSION ?`,en:`What is the role of the SOUS TENSION indicator?`},
  opts:[{ar:`الإشارة لوجود التغذية الكهربائية`,fr:`Indiquer la présence de l'alimentation électrique`,en:`Indicating the presence of electrical supply`},{ar:`تعبئة القارورة`,fr:`Remplir le flacon`,en:`Filling the bottle`},{ar:`تحريك الناقل`,fr:`Déplacer le convoyeur`,en:`Moving the conveyor`}],correct:0,
  hint:{ar:`tension = كهرباء`,fr:`tension = voltage`,en:`tension = voltage`},
  expl:{ar:`voyant SOUS TENSION يشير إلى أن armoire électrique موصولة بالطاقة alimentée<br>mettre sous tension = تشغيل التغذية / mettre hors tension = فصلها<br>الناتج: indiquer l'alimentation électrique`,fr:`le voyant SOUS TENSION indique que l'armoire électrique est alimentée<br>mettre sous tension = alimenter / mettre hors tension = couper<br>Résultat : indiquer la présence de l'alimentation électrique`,en:`the SOUS TENSION indicator shows the electrical cabinet is energized<br>mettre sous tension = power on / mettre hors tension = power off<br>Result: indicating the presence of electrical supply`}},
 {q:{ar:`في أي سلسلة توجد وظيفة ACQUÉRIR؟`,fr:`Dans quelle chaîne trouve-t-on la fonction ACQUÉRIR ?`,en:`In which chain is the ACQUÉRIR function found?`},
  opts:[{ar:`سلسلة الطاقة`,fr:`Chaîne d'énergie`,en:`Energy chain`},{ar:`سلسلة المعلومات`,fr:`Chaîne d'information`,en:`Information chain`},{ar:`السلسلة الميكانيكية`,fr:`Chaîne mécanique`,en:`Mechanical chain`}],correct:1,
  hint:{ar:`المستشعرات تجمع المعلومات`,fr:`les capteurs acquièrent`,en:`sensors acquire`},
  expl:{ar:`chaîne d'information: ACQUÉRIR (capteurs) ← TRAITER (automate) ← COMMUNIQUER (voyants/écran)<br>أما chaîne d'énergie: alimenter ← distribuer ← convertir ← transmettre ← agir<br>الناتج: chaîne d'information`,fr:`chaîne d'information : ACQUÉRIR (capteurs) → TRAITER (automate) → COMMUNIQUER (voyants/écran)<br>la chaîne d'énergie : alimenter → distribuer → convertir → transmettre → agir<br>Résultat : chaîne d'information`,en:`information chain: ACQUIRE (sensors) → PROCESS (PLC) → COMMUNICATE (lights/screen)<br>energy chain: supply → distribute → convert → transmit → act<br>Result: information chain`}},
];
window.RAVQ1=[
 {q:{ar:`ما وظيفة نظام RAVOUX؟`,fr:`Quelle est la fonction du système RAVOUX ?`,en:`What is the function of the RAVOUX system?`},
  opts:[{ar:`تعبئة الأقراص في القوارير`,fr:`Conditionner des comprimés en flacons`,en:`Packaging tablets into bottles`},{ar:`صناعة القوارير`,fr:`Fabriquer des bouteilles`,en:`Manufacturing bottles`},{ar:`غسل المنصات`,fr:`Laver des palettes`,en:`Washing pallets`}],correct:0,
  hint:{ar:`pilulier = آلة تعبئة الأقراص`,fr:`pilulier = machine à comprimés`,en:`pilulier = tablet machine`},
  expl:{ar:`RAVOUX نظام آلي لـ conditionnement des comprimés en flacons — توزع وعدّ الأقراص وتعبئ القوارير وتضع الأغطية<br>الناتج: conditionner des comprimés en flacons`,fr:`RAVOUX est un système automatisé de conditionnement de comprimés en flacons — il distribue et compte les comprimés, remplit les flacons et pose les bouchons<br>Résultat : conditionner des comprimés en flacons`,en:`RAVOUX is an automated system for packaging tablets into bottles — it distributes and counts tablets, fills bottles and places caps<br>Result: packaging tablets into bottles`}},
 {q:{ar:`ما معنى MOE؟`,fr:`Que signifie MOE ?`,en:`What does MOE mean?`},
  opts:[{ar:`Matière d'Œuvre d'Entrée`,fr:`Matière d'Œuvre d'Entrée`,en:`Matière d'Œuvre d'Entrée`},{ar:`Machine d'Organisation Électrique`,fr:`Machine d'Organisation Électrique`,en:`Machine d'Organisation Électrique`},{ar:`Matière d'Œuvre d'Énergie`,fr:`Matière d'Œuvre d'Énergie`,en:`Matière d'Œuvre d'Énergie`}],correct:0,
  hint:{ar:`Entrée = دخول`,fr:`Entrée = input`,en:`Entrée = input`},
  expl:{ar:`MOE = Matière d'Œuvre d'Entrée — مادة العمل الداخلة: الأقراص السائبة + القوارير الفارغة + الأغطية<br>الناتج: Matière d'Œuvre d'Entrée`,fr:`MOE = Matière d'Œuvre d'Entrée — la matière qui entre : comprimés en vrac + flacons vides + bouchons<br>Résultat : Matière d'Œuvre d'Entrée`,en:`MOE = Matière d'Œuvre d'Entrée — input material: loose tablets + empty bottles + caps<br>Result: Matière d'Œuvre d'Entrée`}},
 {q:{ar:`ما معنى MOS؟`,fr:`Que signifie MOS ?`,en:`What does MOS mean?`},
  opts:[{ar:`Mode Opératoire Sécurisé`,fr:`Mode Opératoire Sécurisé`,en:`Mode Opératoire Sécurisé`},{ar:`Matière d'Œuvre de Sortie`,fr:`Matière d'Œuvre de Sortie`,en:`Matière d'Œuvre de Sortie`},{ar:`Machine Ouverte Simple`,fr:`Machine Ouverte Simple`,en:`Machine Ouverte Simple`}],correct:1,
  hint:{ar:`Sortie = خروج`,fr:`Sortie = output`,en:`Sortie = output`},
  expl:{ar:`MOS = Matière d'Œuvre de Sortie — المنتج النهائي: flacons remplis et bouchés<br>الناتج: Matière d'Œuvre de Sortie`,fr:`MOS = Matière d'Œuvre de Sortie — le produit fini : flacons remplis et bouchés<br>Résultat : Matière d'Œuvre de Sortie`,en:`MOS = Matière d'Œuvre de Sortie — the finished product: filled and capped bottles<br>Result: Matière d'Œuvre de Sortie`}},
 {q:{ar:`أي محطة تضع الأغطية على القوارير؟`,fr:`Quel poste place les bouchons sur les flacons ?`,en:`Which station places caps on bottles?`},
  opts:[{ar:`محطة التحميل`,fr:`Poste de chargement`,en:`Loading station`},{ar:`محطة التوزيع`,fr:`Poste de distribution`,en:`Distribution station`},{ar:`محطة وضع الأغطية`,fr:`Poste de capsulage`,en:`Capping station`}],correct:2,
  hint:{ar:`capsulage = وضع الغطاء`,fr:`capsulage = pose du bouchon`,en:`capsulage = capping`},
  expl:{ar:`Poste 4 — capsulage/bouchage: الذراع الهوائي يلتقط الغطاء بالممصّة ventouse ويثبته على القارورة بالضغط<br>الناتج: poste de capsulage`,fr:`Poste 4 — capsulage/bouchage : le manipulateur pneumatique saisit le bouchon avec une ventouse et l'emboîte par pression<br>Résultat : poste de capsulage`,en:`Station 4 — capping: the pneumatic manipulator picks the cap with a vacuum cup and presses it onto the bottle<br>Result: capping station`}},
 {q:{ar:`ما ضغط الهواء المضغوط في الدرس؟`,fr:`Quelle est la pression pneumatique indiquée dans le cours ?`,en:`What pneumatic pressure is given in the lesson?`},
  opts:[{ar:`2 بار`,fr:`2 bars`,en:`2 bar`},{ar:`6 بار`,fr:`6 bars`,en:`6 bar`},{ar:`10 بار`,fr:`10 bars`,en:`10 bar`}],correct:1,
  hint:{ar:`نصف دزينة`,fr:`un chiffre pair entre 4 et 8`,en:`an even number between 4 and 8`},
  expl:{ar:`الطاقات:<br>⚡ électrique: 400 V triphasé + neutre — commande 24 V CC<br>💨 pneumatique: 6 bars<br>الناتج: 6 bars`,fr:`Les énergies :<br>⚡ électrique : 400 V triphasé + neutre — commande 24 V CC<br>💨 pneumatique : 6 bars<br>Résultat : 6 bars`,en:`Energies:<br>⚡ electrical: 400 V three-phase + neutral — 24 V DC control<br>💨 pneumatic: 6 bar<br>Result: 6 bar`}},
];
window.RAVQ2=[
 {q:{ar:`ما دور الناقل convoyeur؟`,fr:`Quel est le rôle du convoyeur ?`,en:`What is the conveyor's role?`},
  opts:[{ar:`عدّ الأقراص`,fr:`Compter les comprimés`,en:`Counting tablets`},{ar:`نقل المنصات`,fr:`Transporter les palettes`,en:`Transporting pallets`},{ar:`وضع الأغطية`,fr:`Poser les bouchons`,en:`Placing caps`}],correct:1,
  hint:{ar:`d'un poste à l'autre`,fr:`d'un poste à l'autre`,en:`from one station to another`},
  expl:{ar:`الناقل convoyeur à palettes ينقل المنصات من محطة إلى أخرى — يعمل بسلسلة chaîne motorisée والمصدّات stoppeurs pneumatiques توقف المنصات أمام كل محطة<br>الناتج: transporter les palettes`,fr:`le convoyeur à palettes transporte les palettes d'un poste à l'autre — il fonctionne avec une chaîne motorisée et les stoppeurs pneumatiques arrêtent les palettes devant chaque poste<br>Résultat : transporter les palettes`,en:`the pallet conveyor moves pallets from one station to another — it runs on a motorized chain and pneumatic stoppers halt pallets at each station<br>Result: transporting pallets`}},
 {q:{ar:`أين تُخزَّن الأقراص؟`,fr:`Où sont stockés les comprimés ?`,en:`Where are the tablets stored?`},
  opts:[{ar:`في القادوس`,fr:`Dans la trémie`,en:`In the hopper`},{ar:`في القارورة الفارغة`,fr:`Dans le flacon vide`,en:`In the empty bottle`},{ar:`على الناقل`,fr:`Sur le convoyeur`,en:`On the conveyor`}],correct:0,
  hint:{ar:`نفس كلمة RECYCLICC`,fr:`le même mot que dans RECYCLICC`,en:`same word as in RECYCLICC`},
  expl:{ar:`la trémie = القادوس — تخزين الأقراص قبل التوزيع<br>ثم plateau vibrant يحركها ← sole tournante ترتبها ← rampe تجمعها<br>الناتج: dans la trémie`,fr:`la trémie stocke les comprimés avant la distribution<br>puis le plateau vibrant les fait avancer → la sole tournante les aligne → la rampe les accumule<br>Résultat : dans la trémie`,en:`the hopper stores tablets before distribution<br>then the vibrating plate moves them → the rotary disc aligns them → the chute accumulates them<br>Result: in the hopper`}},
 {q:{ar:`أي عنصر يعدّ الأقراص؟`,fr:`Quel élément compte les comprimés ?`,en:`Which element counts the tablets?`},
  opts:[{ar:`الأسطوانة vérin`,fr:`Le vérin`,en:`The cylinder`},{ar:`المحرك المخفّض`,fr:`Le motoréducteur`,en:`The geared motor`},{ar:`الخلية الضوئية`,fr:`La cellule photoélectrique`,en:`The photoelectric sensor`}],correct:2,
  hint:{ar:`حساس ضوئي`,fr:`un capteur de lumière`,en:`a light sensor`},
  expl:{ar:`cellule photoélectrique = خلية ضوئية — elle compte les comprimés un par un<br>ثم تسقط الكمية المبرمجة في القارورة عبر البوابتين sas haut et bas<br>الناتج: la cellule photoélectrique`,fr:`la cellule photoélectrique compte les comprimés un par un<br>puis le nombre programmé tombe dans le flacon à travers les sas haut et bas<br>Résultat : la cellule photoélectrique`,en:`the photoelectric sensor counts tablets one by one<br>then the programmed number falls into the bottle through the upper and lower gates<br>Result: the photoelectric sensor`}},
 {q:{ar:`أي عنصر يلتقط الغطاء؟`,fr:`Quel élément saisit le bouchon ?`,en:`Which element grips the cap?`},
  opts:[{ar:`الممصّة ventouse`,fr:`La ventouse`,en:`The vacuum cup`},{ar:`المنصة palette`,fr:`La palette`,en:`The pallet`},{ar:`السلسلة chaîne`,fr:`La chaîne`,en:`The chain`}],correct:0,
  hint:{ar:`تعمل بالتفريغ الهوائي vide`,fr:`elle fonctionne avec le vide`,en:`it works with vacuum`},
  expl:{ar:`la ventouse = الممصّة — تلتقط الغطاء بالتفريغ الهوائي vide<br>يولّد التفريغ générateur de vide Venturi<br>الناتج: la ventouse`,fr:`la ventouse saisit le bouchon grâce au vide<br>le vide est produit par le générateur de vide Venturi<br>Résultat : la ventouse`,en:`the vacuum cup grips the cap using vacuum<br>the vacuum is produced by the Venturi vacuum generator<br>Result: the vacuum cup`}},
 {q:{ar:`ما دور البوابة السفلية sas bas؟`,fr:`Quel est le rôle du sas bas ?`,en:`What is the lower gate's role?`},
  opts:[{ar:`نقل المنصات`,fr:`Transporter les palettes`,en:`Transporting pallets`},{ar:`التحكم بتحرير الأقراص`,fr:`Contrôler la libération des comprimés`,en:`Controlling tablet release`},{ar:`تحريك الغطاء`,fr:`Déplacer le bouchon`,en:`Moving the cap`}],correct:1,
  hint:{ar:`sas haut + sas bas = بوابتان`,fr:`sas haut + sas bas = 2 portes`,en:`upper + lower gates`},
  expl:{ar:`sas haut و sas bas تتحكمان بمرور الأقراص contrôlent le passage des comprimés<br>البوابة السفلية تتحكم بلحظة سقوط الكمية المعدودة في القارورة libération<br>الناتج: contrôler la libération des comprimés`,fr:`le sas haut et le sas bas contrôlent le passage des comprimés<br>le sas bas contrôle le moment où la quantité comptée tombe dans le flacon — la libération<br>Résultat : contrôler la libération des comprimés`,en:`the upper and lower gates control the passage of tablets<br>the lower gate controls when the counted quantity drops into the bottle — the release<br>Result: controlling tablet release`}},
 {q:{ar:`ماذا يفعل الذراع الهوائي manipulateur pneumatique؟`,fr:`Que fait le manipulateur pneumatique ?`,en:`What does the pneumatic manipulator do?`},
  opts:[{ar:`ينقل الغطاء ويثبته`,fr:`Il déplace et pose le bouchon`,en:`It moves and places the cap`},{ar:`يعدّ الأقراص`,fr:`Il compte les comprimés`,en:`It counts tablets`},{ar:`ينقل المنصات`,fr:`Il transporte les palettes`,en:`It transports pallets`}],correct:0,
  hint:{ar:`vérin horizontal + vertical`,fr:`vérin horizontal + vertical`,en:`horizontal + vertical cylinders`},
  expl:{ar:`الذراع manipulateur: يلتقط الغطاء بالممصّة ← ينقله فوق القارورة vérin horizontal ← ينزل ويثبته بالضغط vérin vertical<br>الناتج: il déplace et pose le bouchon`,fr:`le manipulateur saisit le bouchon avec la ventouse → le déplace au-dessus du flacon (vérin horizontal) → descend et l'emboîte par pression (vérin vertical)<br>Résultat : il déplace et pose le bouchon`,en:`the manipulator grips the cap with the vacuum cup → moves it above the bottle (horizontal cylinder) → descends and presses it on (vertical cylinder)<br>Result: it moves and places the cap`}},
];

})();
