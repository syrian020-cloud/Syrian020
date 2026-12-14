// ===== PRODUCTION — machine RECYCLICC SIMPLEX (REC1 — Astriane Didact) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;

window.viewProdMenu=function(){
  let html='';
  html+=`<div class="lesson" style="border-color:var(--gold)" onclick="nav(viewJqMenu,[],'🎮')">
   <div class="lt">🎮 ${T3('قسم الألعاب — 100 سؤال عن الآلات الصناعية','Jeux — 100 questions machines industrielles','Games — 100 industrial machine questions')}</div>
   <div class="ls">${T3('RAVOUX • RHINO • RECYCLICC • ECOLPAP • PALETTICC • كهرباء • هواء • حساسات • GRAFCET • سلامة','10 thèmes + examen complet 100 questions','10 topics + full 100-question exam')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewRecyclicc,[],'♻️')">
   <div class="lt">♻️ ${T3('آلة RECYCLICC SIMPLEX — الدرس الكامل','RECYCLICC SIMPLEX — leçon complète','RECYCLICC SIMPLEX — complete lesson')}</div>
   <div class="ls">${T3('62 سؤالاً وجواباً في 12 قسماً + المفردات بالصور — مع النطق','62 questions/réponses en 12 sections + vocabulaire illustré — audio','62 Q&A in 12 sections + illustrated vocabulary — audio')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewRecyTP,[],'📋')">
   <div class="lt">📋 ${T3('RECYCLICC TP — الأنشطة الستة','RECYCLICC TP — activités 1 à 6','RECYCLICC TP — activities 1-6')}</div>
   <div class="ls">${T3('إجابات جاهزة للنسخ في ورقة TP + مفردات + سؤال الأستاذ','Réponses prêtes pour la fiche TP + vocabulaire','Ready answers for the TP sheet + vocabulary')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewRecy2,[],'♻️')">
   <div class="lt">♻️ ${T3('RECYCLICC — الجزء 2: المكوّنات والعمل والأعطال','RECYCLICC — partie 2 : composants, fonctionnement, pannes','RECYCLICC — part 2: components, operation, faults')}</div>
   <div class="ls">${T3('8 مكوّنات + دورة الإنتاج + أوامر التحكم + 5 أعطال + مراقبة الجودة + أسئلة الأستاذ','8 composants + cycle + commandes + 5 pannes + contrôle qualité + Q/R','8 components + cycle + controls + 5 faults + quality control + Q&A')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewRecy3,[],'🎛️')">
   <div class="lt">🎛️ ${T3('RECYCLICC — الجزء 3: لوحة التحكم والأزرار','RECYCLICC — partie 3 : pupitre de commande','RECYCLICC — part 3: control panel')}</div>
   <div class="ls">${T3('6 أزرار بالصور + أوامر الهواء + شاشة IHM + المصابيح + جمل أمام الأستاذ','6 boutons illustrés + pneumatique + IHM + voyants + phrases','6 illustrated buttons + pneumatics + HMI + lights + phrases')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['recy2q'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار RECYCLICC — الجزء 2','Quiz RECYCLICC — partie 2','RECYCLICC quiz — part 2')}</div>
   <div class="ls">5 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['recy3q'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار لوحة التحكم — الجزء 3','Quiz pupitre — partie 3','Panel quiz — part 3')}</div>
   <div class="ls">5 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewExam4,[],'🎓')">
   <div class="lt">🎓 ${T3('الامتحان الشامل — الأنظمة الأربعة','Examen général — les 4 systèmes','General exam — the 4 systems')}</div>
   <div class="ls">${T3('ECOLPAP · RECYCLICC · PALETTICC · RAVOUX — أسئلة وأجوبة + مفردات + جمل الامتحان العملي','Q/R + vocabulaire + phrases examen','Q&A + vocabulary + exam phrases')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewEcoQA,[],'📄')">
   <div class="lt">📄 ${T3('ECOLPAP — أسئلة الأستاذ في TP','ECOLPAP — questions du professeur','ECOLPAP — professor questions')}</div>
   <div class="ls">${T3('20 سؤالاً وجواباً — تشغيل + كهرباء + سلامة + MOE/MOS','20 Q/R — fonctionnement + sécurité + MOE/MOS','20 Q&A — operation + safety + MOE/MOS')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['exam4q'],'🎯')">
   <div class="lt">🎯 ${T3('الامتحان الشامل — 10 أسئلة','Examen général — 10 questions','General exam — 10 questions')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['ecoorq'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار ECOLPAP الشفهي — 8 أسئلة','Test oral ECOLPAP — 8 questions','ECOLPAP oral test — 8 questions')}</div>
   <div class="ls">8 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewRecyProf,[],'♻️')">
   <div class="lt">♻️ ${T3('RECYCLICC — أسئلة الأستاذ 20 س/ج','RECYCLICC — questions du professeur','RECYCLICC — professor questions')}</div>
   <div class="ls">${T3('تشغيل + أوامر + سلامة بالصور + جودة + الجملة الذهبية','Fonctionnement + sécurité + qualité + phrase en or','Operation + safety + quality + golden phrase')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewPalett,[],'📦')">
   <div class="lt">📦 ${T3('PALETTICC — درس كامل TP','PALETTICC — TP complet','PALETTICC — full TP lesson')}</div>
   <div class="ls">${T3('6 أنشطة + 20 مفردة + أوامر + سلامة + أسئلة أستاذ — كلها بالصور','6 activités + vocabulaire + sécurité + Q/R — illustré','6 activities + vocabulary + safety + Q&A — illustrated')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewEcoPannes,[],'📄')">
   <div class="lt">📄 ${T3('ECOLPAP — الأعطال والمشكلات وحلولها','ECOLPAP — pannes et anomalies','ECOLPAP — faults and anomalies')}</div>
   <div class="ls">${T3('الدرس 39: 20 عطلاً + شرح المشكلة للمشرف + الجملة الذهبية','Leçon 39 : 20 pannes + phrases + phrase en or','Lesson 39: 20 faults + phrases + golden phrase')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewRavQCM,[],'💊')">
   <div class="lt">💊 ${T3('RAVOUX — مراجعة التشغيل والمفردات','RAVOUX — révision mise en service','RAVOUX — operation review')}</div>
   <div class="ls">${T3('مفردات القارورة والسدادة والحساس + الجملة الذهبية','Vocabulaire flacon + capteur + phrase en or','Bottle vocabulary + sensor + golden phrase')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewLesson16,[],'🗣️')">
   <div class="lt">🗣️ ${T3('الدرس 16 — التواصل المهني في المصنع','Leçon 16 — communication en usine','Lesson 16 — workplace communication')}</div>
   <div class="ls">${T3('الإبلاغ عن عطل + طلب الصيانة + تسليم الوردية + حوار واقعي','Signaler une panne + maintenance + transmission + dialogue','Report a fault + maintenance + handover + dialogue')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['recyprofq'],'🎯')">
   <div class="lt">🎯 ${T3('امتحان RECYCLICC — 10 أسئلة','Examen RECYCLICC — 10 questions','RECYCLICC exam — 10 questions')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['paletq'],'🎯')">
   <div class="lt">🎯 ${T3('امتحان PALETTICC — 10 أسئلة','Examen PALETTICC — 10 questions','PALETTICC exam — 10 questions')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['eco16q'],'🎯')">
   <div class="lt">🎯 ${T3('امتحان ECOLPAP — 16 سؤالاً','Examen ECOLPAP — 16 questions','ECOLPAP exam — 16 questions')}</div>
   <div class="ls">16 ${T3('سؤالاً','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['rav20q'],'🎯')">
   <div class="lt">🎯 ${T3('امتحان RAVOUX — 20 سؤالاً','Examen RAVOUX — 20 questions','RAVOUX exam — 20 questions')}</div>
   <div class="ls">20 ${T3('سؤالاً','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['com5q'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار التواصل المهني — 5 أسئلة','Test communication — 5 questions','Communication test — 5 questions')}</div>
   <div class="ls">5 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewLotChrono,[],'💊')">
   <div class="lt">💊 ${T3('التسلسل الزمني للدفعة — الصناعة الدوائية','Chronologie d\'un lot — pharma','Batch chronology — pharma')}</div>
   <div class="ls">${T3('الدفعات L/L-1/L+1 + 4 مراحل كاملة + مفردات + اختصارات VDZ/VDC/BPF','Lots L/L-1/L+1 + 4 étapes + vocabulaire + abréviations','Batches L/L-1/L+1 + 4 stages + vocabulary + abbreviations')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewAlcoa,[],'📋')">
   <div class="lt">📋 ${T3('ALCOA+ وBPF — التوثيق والجودة','ALCOA+ et BPF — documentation','ALCOA+ and GMP — documentation')}</div>
   <div class="ls">${T3('9 مبادئ ALCOA+ + وثائق الدفعة + الأخطاء الممنوعة + مواقف عملية','9 principes + documentation + erreurs + situations','9 principles + documentation + errors + situations')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['lot5q'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار الدفعة — 5 أسئلة','Quiz lot — 5 questions','Batch quiz — 5 questions')}</div>
   <div class="ls">5 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['alcoa6q'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار ALCOA+/BPF — 6 أسئلة','Quiz ALCOA+/BPF — 6 questions','ALCOA+/GMP quiz — 6 questions')}</div>
   <div class="ls">6 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewLotRev,[],'📋')">
   <div class="lt">📋 ${T3('مراجعة الدفعة — التسلسل والاختصارات','Révision — chronologie et abréviations','Review — chronology and abbreviations')}</div>
   <div class="ls">${T3('الترتيب الزمني + مفردات + VDZ/VDC/PP/PA/PV/MOE/MOS + جملتا الحفظ','Ordre + vocabulaire + abréviations + phrases','Order + vocabulary + abbreviations + phrases')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['lots1q'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار الدفعة 1 — QCM 10 أسئلة','Test 1 — QCM 10 questions','Test 1 — QCM 10 questions')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['lots2q'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار الدفعة 2 — ترتيب المراحل','Test 2 — ordre des étapes','Test 2 — step ordering')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['lotvfq'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار الدفعة 3 — صح أم خطأ','Test 3 — Vrai ou Faux','Test 3 — True or False')}</div>
   <div class="ls">10 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewProdTopics,[],'🏭')">
   <div class="lt">🏭 ${T3('مواضيع الإنتاج — GRETA وبرنامج المراجعة','Production — sujets GRETA','Production — GRETA topics')}</div>
   <div class="ls">${T3('مراقبة + جودة + صيانة مستوى 1 + تزويد + عدم مطابقة + 6 مواضيع إضافية + 13 خطوة مراجعة','Surveillance + qualité + maintenance + programme 13 étapes','Monitoring + quality + maintenance + 13-step program')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewSurvProd,[],'🏭')">
   <div class="lt">🏭 ${T3('الدرس 3 — مراقبة الإنتاج','Leçon 3 — surveillance de production','Lesson 3 — production monitoring')}</div>
   <div class="ls">${T3('الإعدادات بالصور + فحص المنتجات + الفحص الدوري + التزويد + الحالات غير الطبيعية + حوار','Paramètres illustrés + contrôles + anomalies + dialogue','Illustrated parameters + checks + anomalies + dialogue')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewQualCtrl,[],'✅')">
   <div class="lt">✅ ${T3('الدرس 4 — الجودة والمنتجات غير المطابقة','Leçon 4 — contrôle qualité','Lesson 4 — quality control')}</div>
   <div class="ls">${T3('العيوب بالصور + إجراء العزل + وثائق الجودة + 30 سؤالاً وجواباً','Défauts illustrés + isolement + 30 Q/R','Illustrated defects + isolation + 30 Q&A')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['survqcm'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار مراقبة الإنتاج — 8 أسئلة','Quiz surveillance — 8 questions','Monitoring quiz — 8 questions')}</div>
   <div class="ls">8 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['qualqcm'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار الجودة — 5 أسئلة','Quiz qualité — 5 questions','Quality quiz — 5 questions')}</div>
   <div class="ls">5 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['recy'],'♻️')">
   <div class="lt">🎯 ${T3('اختبار RECYCLICC — سؤال وجواب','Quiz RECYCLICC — questions/réponses','RECYCLICC quiz — Q&A')}</div>
   <div class="ls">12 ${T3('سؤالاً عن الأجزاء والتشغيل والسلامة','questions sur les parties, la conduite et la sécurité','questions on parts, operation and safety')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewRavMenu,[],'💊 RAVOUX')">
   <div class="lt">💊 ${T3('آلة RAVOUX — PILULIER','RAVOUX — PILULIER','RAVOUX — PILULIER')}</div>
   <div class="ls">${T3('درسان كاملان + قاموس مصوّر 52 مفردة + اختباران','2 leçons complètes + dictionnaire illustré 52 mots + 2 quiz','2 full lessons + illustrated dictionary 52 words + 2 quizzes')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewGfcMenu,[],'📊 GRAFCET')">
   <div class="lt">📊 ${T3('GRAFCET — مخطط تسلسل عمل الآلة','GRAFCET — séquences automatisées','GRAFCET — automated sequences')}</div>
   <div class="ls">${T3('3 دروس كاملة: الأساسي + المتقدم + التطبيق على RAVOUX + اختباران','3 leçons : bases + avancé + application RAVOUX + 2 quiz','3 lessons: basics + advanced + RAVOUX application + 2 quizzes')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['recyx'],'🎓')">
   <div class="lt">🎓 ${T3('اختبار الامتحان — RECYCLICC','Examen — RECYCLICC','Exam — RECYCLICC')}</div>
   <div class="ls">10 ${T3('أسئلة بنمط الامتحان بشروحات مفصلة','questions style examen avec explications','exam-style questions with explanations')}</div></div>`;
  show(html);
  fabVis(false);
};

window.viewRecyclicc=function(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const H2=(n,t)=>'<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.05rem;border-top:1px solid var(--line);padding-top:12px">'+n+' — '+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">'+c+'</div>';
  const photo=(file,cap)=>'<div style="margin:12px 0;text-align:center"><img src="img/'+file+'" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto" alt="'+cap+'"><div style="font-size:.78rem;color:var(--text2);margin-top:5px">📷 '+cap+'</div></div>';
  const vimg=(file,cap)=>'<div style="margin:8px auto;text-align:center"><img src="img/'+file+'.jpg" style="width:150px;max-width:45%;border-radius:10px;border:1px solid var(--line)" alt="'+cap+'"><div style="font-size:.75rem;color:var(--text2);margin-top:3px">'+cap+'</div></div>';
  const qa=(n,q,a,b,c)=>card('<div style="font-weight:700;color:#7dd3fc;margin-bottom:4px">'+n+'. <span dir="ltr">'+q+'</span> '+spk(q,'fr')+'</div>'+tr(a,b,c));
  const ar=LANG==='ar';
  let h='';

  h+=card(ar?'♻️ الدرس الكامل لآلة <b>RECYCLICC SIMPLEX</b> رمزها <b>REC1</b> من تصميم <b>Astriane Didact</b> — 62 سؤالاً وجواباً في 12 قسماً بالفرنسية والعربية والإنجليزية مع النطق والصور، للاستعداد للامتحان والتطبيق العملي TP.':'♻️ Leçon complète de la machine <b>RECYCLICC SIMPLEX</b>, code <b>REC1</b>, conçue par <b>Astriane Didact</b> — 62 questions/réponses en 12 sections, en trois langues avec audio et images, pour préparer l’examen et le TP.');
  h+=photo('recy-ligne.jpg', ar?'خط RECYCLICC SIMPLEX الكامل: القادوس وآلة الفرم يساراً ← الناقل المائل ← لوحة التحكم ← منطقة التغليف':'Ligne RECYCLICC SIMPLEX complète : trémie et broyeur à gauche → convoyeur incliné → pupitre → zone d’emballage');

  /* ===== 1. Présentation générale ===== */
  h+=H2('1','Présentation générale — التعريف بالآلة');
  h+=qa(1,"Quel est le nom du système ?","Le système s'appelle RECYCLICC SIMPLEX.","اسم النظام RECYCLICC SIMPLEX.","The system is called RECYCLICC SIMPLEX.");
  h+=qa(2,"Quel est le code du système ?","Son code est REC1.","رمزه REC1.","Its code is REC1.");
  h+=qa(3,"Qui est le concepteur du système ?","Le concepteur est Astriane Didact.","المصمم شركة Astriane Didact.","The designer is Astriane Didact.");
  h+=qa(4,"Quel est l'objectif de RECYCLICC SIMPLEX ?","Traiter les déchets en les broyant, en les convoyant, en les compactant et en les emballant.","معالجة النفايات بفرمها ونقلها وضغطها وتغليفها.","To process waste by shredding, conveying, compacting and packaging it.");
  h+=qa(5,"Pourquoi utilise-t-on cette ligne ?","Pour réduire le volume des déchets et faciliter leur stockage.","لتقليل حجم النفايات وتسهيل تخزينها.","To reduce waste volume and make storage easier.");

  /* ===== 2. MOE et MOS ===== */
  h+=H2('2','MOE et MOS — مادة الدخول والخروج');
  h+=qa(6,"Que signifie MOE ?","Matière d'Œuvre d'Entrée.","مادة العمل الداخلة إلى الآلة.","Input material.");
  h+=qa(7,"Quelle est la MOE de RECYCLICC SIMPLEX ?","Des déchets en vrac, non broyés et non compactés.","نفايات سائبة غير مفرومة وغير مضغوطة.","Loose waste that has not been shredded or compacted.");
  h+=vimg('v-dechets','MOE — les déchets en vrac');
  h+=qa(8,"Où introduit-on la MOE ?","Dans la trémie d'alimentation.","في قادوس التغذية.","Into the feed hopper.");
  h+=qa(9,"Que signifie MOS ?","Matière d'Œuvre de Sortie.","مادة العمل الخارجة من الآلة.","Output material.");
  h+=qa(10,"Quelle est la MOS de RECYCLICC SIMPLEX ?","De la matière broyée, compactée et emballée.","مادة مفرومة ومضغوطة ومغلّفة.","Shredded, compacted and packaged material.");
  h+=vimg('v-balle','MOS — la balle compactée');
  h+=qa(11,"Quelle est la différence entre MOE et MOS ?","La MOE est la matière avant transformation et la MOS est le produit fini après transformation.","مادة الدخول قبل المعالجة، ومادة الخروج هي المنتج النهائي بعد المعالجة.","MOE is the material before processing, MOS is the finished product after processing.");

  /* ===== 3. Les organes principaux ===== */
  h+=H2('3','Les organes principaux — الأجزاء الرئيسية');
  h+=qa(12,"Qu'est-ce que la trémie ?","C'est la partie qui reçoit les déchets avant le broyage.","القادوس هو الجزء الذي يستقبل النفايات قبل الفرم.","The hopper is the part that receives waste before shredding.");
  h+=vimg('v-tremie','La trémie — القادوس — hopper');
  h+=qa(13,"Quel est le rôle du broyeur ?","Il sert à broyer les déchets.","فرم النفايات.","To shred waste.");
  h+=vimg('v-broyeur','Le broyeur — آلة الفرم — shredder');
  h+=qa(14,"Comment le broyeur est-il entraîné ?","Il est entraîné par un motoréducteur.","بواسطة محرك مع مخفّض سرعة.","By a geared motor.");
  h+=qa(15,"Qu'est-ce qu'un motoréducteur ?","C'est un moteur associé à un réducteur de vitesse.","محرك متصل بجهاز يخفض سرعة الدوران.","A motor combined with a speed reducer.");
  h+=vimg('v-motoreducteur','Le motoréducteur — محرك مخفّض — geared motor');
  h+=qa(16,"Quel est le rôle du convoyeur incliné ?","Il transporte la matière vers les postes suivants.","نقل المواد إلى مراحل العمل التالية.","To transport material to the next stations.");
  h+=vimg('v-convoyeur','Le convoyeur — الناقل — conveyor');
  h+=qa(17,"Pourquoi le convoyeur possède-t-il un carter transparent ?","Pour protéger la zone de mouvement tout en permettant de voir le fonctionnement.","لحماية منطقة الحركة مع السماح برؤية التشغيل.","To protect the moving area while allowing visibility.");
  h+=vimg('v-carter','Le carter de protection — غطاء الحماية — safety guard');
  h+=qa(18,"Quel est le rôle du compacteur ?","Il sert à compacter la matière et à réduire son volume.","ضغط المواد وتقليل حجمها.","To compress the material and reduce its volume.");
  h+=vimg('v-compacteur','Le compacteur — جهاز الضغط — compactor');
  h+=qa(19,"Quel est le rôle de l'emballeuse ?","Elle sert à emballer la matière compactée.","تغليف المواد المضغوطة.","To package the compacted material.");
  h+=vimg('v-emballeuse','L’emballeuse — آلة التغليف — packaging machine');
  h+=qa(20,"À quoi sert la zone de rétention ?","Elle permet de retenir la matière dans une zone prévue à cet effet.","الاحتفاظ بالمواد في منطقة مخصصة لذلك.","To hold material in a designated area.");
  h+=vimg('v-bac','Le bac de récupération — صندوق التجميع — collection bin');

  /* ===== 4. Le pupitre de commande ===== */
  h+=H2('4','Le pupitre de commande — لوحة التحكم');
  h+=photo('recy-pupitre.jpg', ar?'لوحة التحكم الحقيقية على الآلة: زر الطوارئ الأحمر + المفاتيح الثلاثة BROYEUR وCONVOYEUR وCOMPACTEUR':'Le vrai pupitre : arrêt d’urgence rouge + 3 sélecteurs BROYEUR, CONVOYEUR, COMPACTEUR');
  h+=qa(21,"Qu'est-ce que le pupitre de commande ?","C'est le poste qui permet de commander la ligne RECYCLICC SIMPLEX.","هي المكان الذي نتحكم منه بخط RECYCLICC SIMPLEX.","It is the station used to control the RECYCLICC SIMPLEX line.");
  h+=qa(22,"Quels sont les éléments principaux du pupitre ?","Un arrêt d'urgence, trois sélecteurs de mise en service et un écran tactile.","زر توقف طارئ وثلاثة مفاتيح اختيار وشاشة لمس.","An emergency stop, three commissioning selectors and a touchscreen.");
  h+=qa(23,"Quels sont les trois sélecteurs ?","BROYEUR, CONVOYEUR et COMPACTEUR.","آلة الفرم والناقل وجهاز الضغط.","Shredder, conveyor and compactor.");
  h+=qa(24,"À quoi sert l'arrêt d'urgence rouge ?","Il permet d'arrêter rapidement la machine en cas de danger.","إيقاف الآلة بسرعة عند وجود خطر.","To quickly stop the machine in case of danger.");
  h+=qa(25,"Quelle est la marque de l'écran tactile ?","Schneider Electric Magelis.","ماركة شاشة اللمس Schneider Electric Magelis.","The touchscreen brand is Schneider Electric Magelis.");
  h+=card('<div style="font-weight:700;color:var(--gold)">'+(ar?'شرح اللوحة بالترتيب:':'La plaque dans l’ordre :')+'</div>'
    +tr("Arrêt d'urgence — bouton rouge d'arrêt d'urgence. Il arrête la machine en cas de danger.","زر التوقف الطارئ الأحمر — يوقف الآلة عند الخطر.","Emergency stop — red button, stops the machine in case of danger.")
    +tr("BROYEUR — sélecteur de mise en service du broyeur.","مفتاح وضع آلة الفرم في الخدمة.","Shredder commissioning selector.")
    +tr("CONVOYEUR — sélecteur de mise en service du convoyeur.","مفتاح وضع الناقل في الخدمة.","Conveyor commissioning selector.")
    +tr("COMPACTEUR — sélecteur de mise en service du compacteur.","مفتاح وضع جهاز الضغط في الخدمة.","Compactor commissioning selector."));
  h+=card('<div style="font-weight:700;color:var(--gold)">'+(ar?'الرموز بجانب المفاتيح:':'Les symboles sur les sélecteurs :')+'</div>'
    +'<div dir="ltr" style="text-align:center;font-size:1.05rem;font-weight:700;background:#1c2440;border-radius:8px;padding:8px;margin:5px 0">O = OFF / ARRÊT — إيقاف — arrêt<br>I = ON / MARCHE — تشغيل — marche</div>'
    +(ar?'كل مفتاح دوّار يختار وضع التشغيل أو الإيقاف للقسم الذي يحمل اسمه.':'Chaque sélecteur rotatif choisit la marche ou l’arrêt de la partie qui porte son nom.'));
  h+=card('<div style="font-weight:700;color:var(--gold)">'+(ar?'جمل مهمة للامتحان الشفهي:':'Phrases importantes pour l’oral :')+'</div>'
    +tr("Le panneau comporte trois sélecteurs.","تحتوي لوحة التشغيل على ثلاثة مفاتيح اختيار.","The panel has three selector switches.")
    +tr("Le premier commande le broyeur.","الأول يتحكم بآلة الفرم.","The first controls the shredder.")
    +tr("Le deuxième commande le convoyeur.","الثاني يتحكم بالناقل.","The second controls the conveyor.")
    +tr("Le troisième commande le compacteur.","الثالث يتحكم بجهاز الضغط.","The third controls the compactor.")
    +tr("Le bouton rouge permet l'arrêt d'urgence.","الزر الأحمر يسمح بالتوقف الطارئ.","The red button is used for emergency stopping."));
  h+=card('<div dir="ltr" style="text-align:center;font-weight:800;color:var(--gold);background:#1c2440;border-radius:8px;padding:8px">🧠 3 sélecteurs = Broyeur + Convoyeur + Compacteur<br><span dir="rtl">ثلاثة مفاتيح = الفرم + النقل + الضغط</span></div>');
  h+=vimg('v-arret','L’arrêt d’urgence — زر التوقف الطارئ');
  h+=vimg('v-selecteur','Le sélecteur — مفتاح الاختيار');
  h+=vimg('v-ecran','L’écran tactile Magelis — شاشة اللمس');

  /* ===== 5. L'écran tactile Magelis ===== */
  h+=H2('5','L’écran tactile Magelis — شاشة التحكم');
  h+=qa(26,"Quelle version apparaît sur l'écran d'accueil ?","La version V1.4.","الإصدار V1.4.","Version V1.4.");
  h+=qa(27,"Que trouve-t-on sur l'écran d'accueil ?","Le logo Astriane Didact, le titre RECYCLICC SIMPLEX, le synoptique, le bouton Connexion et les indicateurs Arrêt Z1 et Arrêt Z2.","شعار Astriane Didact واسم الآلة ومخطط الخط وزر الاتصال ومؤشرا توقف Z1 وZ2.","The logo, the title, the system diagram, the login button and the Z1 and Z2 stop indicators.");
  h+=qa(28,"Que signifie IHM ?","Interface Homme-Machine.","واجهة التواصل بين الإنسان والآلة.","Human-Machine Interface.");
  h+=qa(29,"Quels sont les trois onglets de l'écran de pilotage ?","Broyeur, Compacteur et Emballeuse.","آلة الفرم وجهاز الضغط وآلة التغليف.","Shredder, Compactor and Packaging machine.");
  h+=qa(30,"Que signifie le bouton Connexion ?","Il permet d'accéder à l'interface selon les droits d'accès.","يسمح بالدخول إلى الواجهة وفق صلاحيات الوصول.","It allows access to the interface according to access rights.");
  h+=qa(31,"Que signifie Menu ?","Il permet d'accéder aux différentes rubriques de l'interface.","تسمح بالدخول إلى أقسام الواجهة المختلفة.","It gives access to the different interface sections.");
  h+=qa(32,"Que signifie Machine Init. ?","Cela indique l'état d'initialisation de la machine.","تشير إلى حالة تهيئة الآلة.","It indicates the machine initialization status.");
  const magv=[["Init. Machine","تهيئة الآلة وتجهيزها للعمل","Machine initialization"],["Mode Manuel","التحكم اليدوي بالآلة","Manual mode"],["Mode Auto","التشغيل الأوتوماتيكي للآلة","Automatic mode"],["Débourrage","إزالة الانحشار","Jam clearing"],["Broyage","عملية فرم النفايات","Shredding"],["Presseur","عنصر أو أمر مرتبط بالضغط","Pressing component or command"],["Arrêt cycle","إيقاف دورة التشغيل","Cycle stop"],["Connexion","تسجيل الدخول إلى الواجهة","Login"],["Menu","القائمة الرئيسية والأقسام","Menu"],["Arrêt d'urgence","التوقف الطارئ عند الخطر","Emergency stop"],["Voyant lumineux","ضوء المؤشر الذي يوضح حالة التشغيل","Indicator light"],["Sélecteur","مفتاح اختيار وضع التشغيل","Selector switch"],["Réglages","إعدادات الآلة","Settings"],["Alarmes","إنذارات تشير إلى عطل أو حالة غير طبيعية","Alarms"],["État machine","معلومات عن حالة الآلة","Machine status"]];
  h+=card('<div style="font-weight:700;color:var(--gold)">'+(ar?'مفردات شاشة Magelis الـ 15:':'Le vocabulaire Magelis :')+'</div>'+magv.map(v=>'<div style="margin:5px 0;padding-bottom:4px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 <b>'+v[0]+'</b> '+spk(v[0],'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.83rem">🇸🇾 '+v[1]+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.83rem">🇬🇧 '+v[2]+'</div></div>').join(''));
  const keyt=[["Marche","تشغيل","On / Run"],["Arrêt","توقف","Stop"],["Défaut","عطل","Fault"],["Prêt","جاهز","Ready"],["En service","في الخدمة","In service"],["Initialisé","تمت التهيئة","Initialized"],["Cycle en cours","دورة التشغيل جارية","Cycle in progress"],["Cycle terminé","انتهت دورة التشغيل","Cycle completed"],["Réinitialisation","إعادة التهيئة","Reset"],["Paramètres","الإعدادات","Parameters"]];
  h+=card('<div style="font-weight:700;color:var(--gold)">🧠 '+(ar?'مفردات مهمة للحفظ:':'Mots importants à mémoriser :')+'</div>'+keyt.map(v=>'<div style="margin:4px 0"><div dir="ltr" style="text-align:left;display:inline-block;min-width:45%">🇫🇷 <b>'+v[0]+'</b> '+spk(v[0],'fr')+'</div> <span dir="rtl" style="color:var(--text2);font-size:.83rem">🇸🇾 '+v[1]+'</span> <span dir="ltr" style="color:var(--text2);font-size:.83rem">🇬🇧 '+v[2]+'</span></div>').join(''));

  /* ===== 6. Les commandes de l'écran ===== */
  h+=H2('6','Les commandes de l’écran — أوامر الشاشة');
  h+=qa(33,"Que signifie Mode Manuel ?","C'est un mode dans lequel l'opérateur commande les mouvements manuellement.","وضع يتحكم فيه العامل بالحركات يدوياً.","A mode in which the operator controls movements manually.");
  h+=qa(34,"Que signifie Init. Machine ?","C'est la commande d'initialisation de la machine.","أمر تهيئة الآلة وتجهيزها للعمل.","The machine initialization command.");
  h+=qa(35,"Que signifie Débourrage ?","C'est une fonction permettant de dégager un bourrage, selon la procédure prévue.","وظيفة إزالة الانحشار وفق الإجراء المحدد.","A function to clear a jam according to the procedure.");
  h+=qa(36,"Que signifie Broyage ?","C'est l'action de réduire les déchets en morceaux plus petits.","عملية تحويل النفايات إلى قطع أصغر.","The action of reducing waste into smaller pieces.");
  h+=qa(37,"Que signifie Presseur ?","C'est un élément ou une commande associé au pressage de la matière.","عنصر أو أمر مرتبط بعملية ضغط المواد.","A component or command associated with pressing the material.");
  h+=qa(38,"Que signifie Arrêt cycle ?","C'est la commande d'arrêt du cycle de fonctionnement.","أمر إيقاف دورة التشغيل.","The command to stop the operating cycle.");

  /* ===== 7. Arrêt Z1 Z2 ===== */
  h+=H2('7','Arrêt Z1 et Arrêt Z2 — مؤشرات التوقف');
  h+=qa(39,"Que signifient les indications Arrêt Z1 et Arrêt Z2 ?","Ce sont des indications d'arrêt associées aux zones Z1 et Z2 de la ligne.","مؤشرا توقف مرتبطان بالمنطقتين Z1 وZ2 في خط الإنتاج.","Stop indicators associated with zones Z1 and Z2 of the line.");
  h+=qa(40,"Peut-on connaître la cause exacte de l'arrêt avec ces seules indications ?","Non, il faut consulter l'écran de diagnostic et la documentation de la machine.","لا، يجب مراجعة شاشة التشخيص ووثائق الآلة.","No, the diagnostic screen and machine documentation must be checked.");

  /* ===== 8. Mise en service ===== */
  h+=H2('8','Mise en service — تهيئة وتشغيل النظام');
  h+=card('<div style="font-weight:700;color:var(--gold)">⚠️ '+(ar?'الترتيب مهم جداً في الامتحان:':'L’ordre est très important à l’examen :')+'</div>');
  h+=qa(41,"Quelle est la première étape de mise en service ?","Mettre l'interrupteur principal sous tension, conformément à la procédure.","توصيل المفتاح الرئيسي بالكهرباء حسب التعليمات.","Switch on the main power according to the procedure.");
  h+=qa(42,"Quels sélecteurs faut-il mettre en service ?","Les sélecteurs Broyeur, Convoyeur et Compacteur.","مفاتيح الفرم والناقل والضغط.","The shredder, conveyor and compactor selectors.");
  h+=qa(43,"Quelle est l'étape suivante concernant l'air comprimé ?","Ouvrir la vanne d'air comprimé selon les consignes.","فتح صمام الهواء المضغوط وفق التعليمات.","Open the compressed-air valve according to instructions.");
  h+=vimg('v-vanne','La vanne d’air comprimé — صمام الهواء المضغوط');
  h+=qa(44,"Dans quel mode effectue-t-on l'initialisation ?","En mode manuel.","في الوضع اليدوي.","In manual mode.");
  h+=qa(45,"Quelle commande permet d'initialiser la machine ?","La commande Init. Machine.","أمر Init. Machine.","The Init. Machine command.");
  h+=qa(46,"Que fait-on après l'initialisation ?","On passe en mode automatique et on règle les paramètres de la machine selon les consignes.","ننتقل إلى الوضع الأوتوماتيكي ونضبط الإعدادات حسب التعليمات.","Switch to automatic mode and set the machine parameters according to instructions.");
  h+=qa(47,"Quelle est l'étape suivante ?","Démarrer le broyeur, puis démarrer le cycle machine selon la procédure.","تشغيل آلة الفرم ثم بدء دورة الآلة حسب الإجراء.","Start the shredder, then start the machine cycle according to the procedure.");

  /* ===== 9. Débourrage ===== */
  h+=H2('9','Débourrage et bourrage — الانحشار وإزالته');
  h+=qa(48,"Que signifie le mot Bourrage ?","C'est une accumulation de matière qui bloque le fonctionnement.","تراكم المواد بطريقة تؤدي إلى انسداد أو انحشار.","A build-up of material that blocks operation.");
  h+=qa(49,"Que signifie Débourrage ?","C'est l'opération qui consiste à retirer le bourrage.","عملية إزالة الانحشار.","The operation of clearing a jam.");
  h+=qa(50,"Peut-on enlever un bourrage avec les mains lorsque la machine fonctionne ?","Non, c'est strictement interdit.","لا، ممنوع تماماً.","No, this is strictly forbidden.");
  h+=qa(51,"Que faut-il faire en cas de bourrage ?","Suivre la procédure de sécurité, arrêter et sécuriser la machine, puis prévenir le responsable.","نتبع إجراءات السلامة ونوقف الآلة ونؤمّنها ثم نبلغ المسؤول.","Follow the safety procedure, stop and secure the machine, then inform the supervisor.");

  /* ===== 10. Sécurité ===== */
  h+=H2('10','Sécurité et prévention — السلامة والوقاية');
  h+=qa(52,"Quel est le principal risque au niveau de la trémie et du broyeur ?","Le risque d'écrasement des mains.","خطر سحق اليدين.","The risk of hand crushing.");
  h+=qa(53,"Peut-on approcher les mains des zones dangereuses ?","Non, il est interdit d'approcher les mains des zones dangereuses.","لا، هذا ممنوع.","No, this is forbidden.");
  h+=qa(54,"Peut-on ouvrir le capot de protection verrouillé ?","Non, il est interdit d'ouvrir une protection verrouillée pendant le fonctionnement.","لا، يمنع فتحه أثناء التشغيل.","No, it must not be opened during operation.");
  h+=qa(55,"Pourquoi le convoyeur possède-t-il un arrêt d'urgence ?","Pour pouvoir arrêter rapidement le convoyeur en cas de danger.","لإيقاف الناقل بسرعة عند وجود خطر.","To stop the conveyor quickly in case of danger.");
  h+=qa(56,"Que signifie EPI ?","Équipements de Protection Individuelle.","معدات الوقاية الشخصية.","Personal Protective Equipment.");
  h+=qa(57,"Que faire en cas d'accident ?","Déclencher un arrêt d'urgence, prévenir immédiatement l'enseignant et demander les secours si nécessaire.","نضغط التوقف الطارئ ونبلغ المدرّب فوراً ونطلب الإسعاف عند الضرورة.","Activate an emergency stop, inform the instructor immediately and call for help if necessary.");

  /* ===== 11. Armoire électrique ===== */
  h+=H2('11','Armoire électrique — الخزانة الكهربائية');
  h+=qa(58,"Qu'est-ce que l'armoire électrique ?","C'est le coffret qui contient les composants électriques de la ligne.","الصندوق الذي يحتوي مكونات الكهرباء الخاصة بالخط.","The enclosure containing the line's electrical components.");
  h+=vimg('v-armoire','L’armoire électrique — الخزانة الكهربائية');
  h+=qa(59,"Que trouve-t-on dans l'armoire électrique ?","Des relais, des contacteurs et des dispositifs de protection.","مرحلات وكونتاكتورات وأجهزة حماية.","Relays, contactors and protective devices.");
  h+=qa(60,"À quoi sert un relais ?","Il permet de commander un circuit électrique.","التحكم في دائرة كهربائية.","To control an electrical circuit.");
  h+=vimg('v-relais','Le relais — المرحّل الكهربائي');
  h+=qa(61,"À quoi sert un contacteur ?","Il permet de commander la mise sous tension d'un circuit de puissance.","التحكم في توصيل التغذية لدائرة ذات قدرة.","To switch a power circuit on or off.");
  h+=vimg('v-contacteur','Le contacteur — الكونتاكتور');
  h+=qa(62,"Qui peut intervenir dans l'armoire électrique ?","Seule une personne habilitée et autorisée.","فقط شخص مؤهل ومصرح له.","Only an authorized and qualified person.");
  h+=vimg('v-verin','Le vérin pneumatique — الأسطوانة الهوائية');
  h+=vimg('v-voyant','Le voyant lumineux — ضوء المؤشر');

  /* ===== 12. Vocabulaire essentiel ===== */
  h+=H2('12','Vocabulaire essentiel — أهم المفردات');
  const vt=[["RECYCLICC SIMPLEX","نظام إعادة التدوير"],["Trémie","قادوس"],["Broyeur","آلة الفرم"],["Convoyeur","ناقل"],["Compacteur","جهاز الضغط"],["Emballeuse","آلة التغليف"],["Motoréducteur","محرك مخفّض"],["Carter","غطاء حماية"],["Pupitre de commande","لوحة التحكم"],["Écran tactile","شاشة لمس"],["Armoire électrique","خزانة كهربائية"],["Arrêt d'urgence","توقف طارئ"],["Mise en service","وضع في الخدمة"],["Initialisation","تهيئة"],["Débourrage","إزالة الانحشار"],["Bourrage","انحشار"],["Broyage","فرم"],["Compactage","ضغط"],["Emballage","تغليف"],["Mode manuel","وضع يدوي"],["Mode automatique","وضع أوتوماتيكي"],["Paramètres","إعدادات"],["Contacteur","كونتاكتور"],["Relais","مرحل كهربائي"],["Carter transparent","غطاء شفاف للحماية"],["Matière d'Œuvre d'Entrée","مادة العمل الداخلة"],["Matière d'Œuvre de Sortie","مادة العمل الخارجة"]];
  h+=card('<div style="display:grid;grid-template-columns:1fr 1fr;gap:3px 12px">'+vt.map(v=>'<div style="border-bottom:1px dashed rgba(255,255,255,.07);padding:3px 0"><span dir="ltr">🇫🇷 <b>'+v[0]+'</b></span> '+spk(v[0],'fr')+'<br><span dir="rtl" style="color:var(--text2);font-size:.82rem">🇸🇾 '+v[1]+'</span></div>').join('')+'</div>');

  /* ===== actions ===== */
  h+=H2('13','Les actions — أفعال الآلة');
  const acts=[["Broyer","يفرم","To shred"],["Convoyer","ينقل","To convey"],["Compacter","يضغط","To compact"],["Emballer","يغلّف","To package"],["Démarrer","يشغّل","To start"],["Arrêter","يوقف","To stop"]];
  h+=card('<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10px">'+acts.map(v=>'<div>🇫🇷 <b>'+v[0]+'</b> '+spk(v[0],'fr')+'<br><span style="color:var(--text2);font-size:.82rem">🇸🇾 '+v[1]+' — 🇬🇧 '+v[2]+'</span></div>').join('')+'</div>');
  h+=vimg('v-broyee','La matière broyée — المادة المفرومة');
  h+=vimg('v-emballee','La matière emballée — المادة المغلّفة');

  h+=card('<div style="text-align:center;margin-top:10px">🎯 <b>'+(ar?'تدرّب الآن — الاختبارات في قائمة المجلد 👇':'Entraîne-toi — les quiz sont dans le menu 👇')+'</b></div>');
  show('<div style="padding:4px">'+h+'</div>');
};

/* ---- Quiz RECYCLICC — 12 questions, options par langue ---- */
window.RECYQ=[
 {q:{ar:`ما وظيفة آلة RECYCLICC؟`,fr:`À quoi sert la machine RECYCLICC ?`,en:`What is the RECYCLICC machine used for?`},
  opts:[{ar:`فرم المواد وضغطها`,fr:`Broyer et compresser les déchets`,en:`Shredding and compressing waste`},{ar:`غسل المواد`,fr:`Laver les matériaux`,en:`Washing materials`},{ar:`تخزين المواد`,fr:`Stocker les matériaux`,en:`Storing materials`}],correct:0,
  hint:{ar:`اسمها من RECYCLage`,fr:`son nom vient de RECYCLage`,en:`its name comes from RECYCLing`},
  expl:{ar:`آلة RECYCLICC آلة إعادة تدوير: تفرم المواد (broyer) ثم تضغطها (compresser) لتصبح كتلاً مضغوطة<br>الناتج: broyer et compresser — لا علاقة لها بالغسل أو التخزين`,fr:`RECYCLICC est une machine de recyclage : elle broie les déchets puis les compresse en balles<br>Résultat : broyer et compresser — rien à voir avec laver ou stocker`,en:`RECYCLICC is a recycling machine: it shreds waste then compresses it into bales<br>Result: shred and compress — nothing to do with washing or storing`}},
 {q:{ar:`ما المنتج النهائي للآلة؟`,fr:`Quel est le produit final de la machine ?`,en:`What is the machine's final product?`},
  opts:[{ar:`بودرة`,fr:`De la poudre`,en:`Powder`},{ar:`كتلة مضغوطة`,fr:`Une balle compactée`,en:`A compacted bale`},{ar:`سائل`,fr:`Un liquide`,en:`A liquid`}],correct:1,
  hint:{ar:`MOS — مادة الخروج`,fr:`la MOS — matière de sortie`,en:`the MOS — output material`},
  expl:{ar:`الخطوة 1: المواد تُفرم في الـ broyeur<br>الخطوة 2: تنتقل إلى الضغط compression<br>الخطوة 3: تخرج كتلة مضغوطة balle compactée<br>الناتج: une balle compactée`,fr:`Étape 1 : les déchets sont broyés dans le broyeur<br>Étape 2 : ils passent à la compression<br>Étape 3 : ils sortent en balle compactée<br>Résultat : une balle compactée`,en:`Step 1: waste is shredded in the shredder<br>Step 2: it moves to compression<br>Step 3: it comes out as a compacted bale<br>Result: a compacted bale`}},
 {q:{ar:`ما اسم الجزء الذي يفرم المواد؟`,fr:`Comment s'appelle la partie qui broie les déchets ?`,en:`What is the part that shreds waste called?`},
  opts:["Le convoyeur","Le broyeur","La trémie"],correct:1,
  hint:{ar:`من الفعل broyer`,fr:`du verbe broyer`,en:`from the verb broyer`},
  expl:{ar:`le broyeur = آلة الفرم<br>le convoyeur = السير الناقل ينقل ولا يفرم<br>la trémie = قادوس الإدخال فقط<br>الناتج: le broyeur`,fr:`le broyeur = la partie qui broie<br>le convoyeur transporte, il ne broie pas<br>la trémie sert seulement à introduire<br>Résultat : le broyeur`,en:`le broyeur = the shredding part<br>le convoyeur transports, it doesn't shred<br>la trémie is only for feeding<br>Result: le broyeur`}},
 {q:{ar:`ما وظيفة le convoyeur؟`,fr:`Quelle est la fonction du convoyeur ?`,en:`What is the conveyor's function?`},
  opts:[{ar:`نقل المواد`,fr:`Transporter la matière`,en:`Transporting material`},{ar:`ضغط المواد`,fr:`Compresser la matière`,en:`Compressing material`},{ar:`قطع المواد`,fr:`Couper la matière`,en:`Cutting material`}],correct:0,
  hint:{ar:`سير ناقل مائل`,fr:`tapis incliné`,en:`inclined belt`},
  expl:{ar:`السير الناقل convoyeur ينقل المواد من مرحلة إلى أخرى — يمتلك غطاء شفافاً carter transparent للحماية مع رؤية التشغيل<br>الناتج: transporter la matière`,fr:`le convoyeur transporte la matière d'une étape à l'autre — il possède un carter transparent pour protéger tout en voyant le fonctionnement<br>Résultat : transporter la matière`,en:`the conveyor moves material from one stage to another — it has a transparent guard for protection while keeping visibility<br>Result: transporting material`}},
 {q:{ar:`ما أول خطوة في mise en service؟`,fr:`Quelle est la première étape de la mise en service ?`,en:`What is the first commissioning step?`},
  opts:[{ar:`فتح صمام الهواء`,fr:`Ouvrir la vanne d'air`,en:`Opening the air valve`},{ar:`تشغيل المفتاح الرئيسي`,fr:`Mettre l'interrupteur principal sous tension`,en:`Switching on the main switch`},{ar:`تشغيل المفاتيح الثلاثة`,fr:`Activer les trois sélecteurs`,en:`Activating the three selectors`}],correct:1,
  hint:{ar:`الكهرباء أولاً قبل كل شيء`,fr:`l'électricité d'abord, avant tout`,en:`electricity first, before everything`},
  expl:{ar:`الترتيب الصحيح للامتحان:<br>1️⃣ interrupteur principal<br>2️⃣ les 3 sélecteurs<br>3️⃣ vanne d'air comprimé<br>4️⃣ initialisation en mode manuel<br>5️⃣ mode automatique + paramètres<br>الناتج: المفتاح الرئيسي أولاً`,fr:`L'ordre correct pour l'examen :<br>1️⃣ interrupteur principal<br>2️⃣ les 3 sélecteurs<br>3️⃣ vanne d'air comprimé<br>4️⃣ initialisation en mode manuel<br>5️⃣ mode automatique + paramètres<br>Résultat : l'interrupteur principal d'abord`,en:`Correct exam order:<br>1️⃣ main switch<br>2️⃣ the 3 selectors<br>3️⃣ compressed-air valve<br>4️⃣ initialization in manual mode<br>5️⃣ automatic mode + parameters<br>Result: the main switch first`}},
 {q:{ar:`في أي وضع تتم initialisation؟`,fr:`Dans quel mode effectue-t-on l'initialisation ?`,en:`In which mode is initialization performed?`},
  opts:[{ar:`الوضع الأوتوماتيكي`,fr:`Mode automatique`,en:`Automatic mode`},{ar:`الوضع اليدوي`,fr:`Mode manuel`,en:`Manual mode`},{ar:`وضع التوقف`,fr:`Mode arrêt`,en:`Stop mode`}],correct:1,
  hint:{ar:`التحكم اليدوي أولاً`,fr:`commande manuelle d'abord`,en:`manual control first`},
  expl:{ar:`التهيئة تتم في mode manuel بأمر Init. Machine<br>بعدها ننتقل إلى mode automatique ونضبط paramètres<br>الناتج: mode manuel`,fr:`l'initialisation se fait en mode manuel avec la commande Init. Machine<br>ensuite on passe en mode automatique et on règle les paramètres<br>Résultat : mode manuel`,en:`initialization is done in manual mode with the Init. Machine command<br>then switch to automatic mode and set parameters<br>Result: manual mode`}},
 {q:{ar:`ماذا تفعل عند وجود خطر؟`,fr:`Que faut-il faire en cas de danger ?`,en:`What must you do in case of danger?`},
  opts:[{ar:`الابتعاد والركض`,fr:`Courir loin de la machine`,en:`Running away`},{ar:`الضغط على arrêt d'urgence`,fr:`Appuyer sur l'arrêt d'urgence`,en:`Pressing the emergency stop`},{ar:`إكمال العمل`,fr:`Continuer le travail`,en:`Continuing work`}],correct:1,
  hint:{ar:`الزر الأحمر الكبير`,fr:`le gros bouton rouge`,en:`the big red button`},
  expl:{ar:`عند الخطر: appuyer sur l'arrêt d'urgence — الزر الأحمر الكبير في لوحة التحكم<br>ثم: prévenir le responsable — إبلاغ المسؤول<br>هذه أهم إجابة في امتحان السلامة<br>الناتج: l'arrêt d'urgence`,fr:`en cas de danger : appuyer sur l'arrêt d'urgence — le gros bouton rouge du pupitre<br>puis : prévenir le responsable<br>c'est la réponse la plus importante à l'examen de sécurité<br>Résultat : l'arrêt d'urgence`,en:`in case of danger: press the emergency stop — the big red button on the panel<br>then: inform the supervisor<br>this is the most important answer in the safety exam<br>Result: the emergency stop`}},
 {q:{ar:`هل يمكن وضع اليدين في الـ broyeur؟`,fr:`Peut-on mettre les mains dans le broyeur ?`,en:`Can you put your hands in the shredder?`},
  opts:[{ar:`نعم بالقفازات`,fr:`Oui, avec des gants`,en:`Yes, with gloves`},{ar:`نعم إذا كانت بطيئة`,fr:`Oui, si la machine est lente`,en:`Yes, if the machine is slow`},{ar:`لا، ممنوع تماماً`,fr:`Non, c'est strictement interdit`,en:`No, it is strictly forbidden`}],correct:2,
  hint:{ar:`خطر سحق اليدين`,fr:`risque d'écrasement des mains`,en:`risk of hand crushing`},
  expl:{ar:`ممنوع تماماً strictement interdit — حتى بالقفازات وحتى لو كانت الآلة بطيئة<br>الخطر: écrasement des mains<br>القاعدة الذهبية: ne jamais intervenir lorsque la machine fonctionne<br>الناتج: non, strictement interdit`,fr:`strictement interdit — même avec des gants et même si la machine est lente<br>le risque : écrasement des mains<br>la règle d'or : ne jamais intervenir lorsque la machine fonctionne<br>Résultat : non, strictement interdit`,en:`strictly forbidden — even with gloves and even if the machine is slow<br>the risk: hand crushing<br>the golden rule: never intervene while the machine is running<br>Result: no, strictly forbidden`}},
 {q:{ar:`ما معنى bourrage؟`,fr:`Que signifie le mot bourrage ?`,en:`What does bourrage mean?`},
  opts:[{ar:`تراكم المواد يسبب انحشاراً`,fr:`Une accumulation de matière qui bloque le fonctionnement`,en:`A build-up of material that blocks operation`},{ar:`تشغيل الآلة`,fr:`Le démarrage de la machine`,en:`Machine start-up`},{ar:`تغليف المواد`,fr:`L'emballage de la matière`,en:`Material packaging`}],correct:0,
  hint:{ar:`débourrage = إزالته`,fr:`débourrage = le retirer`,en:`débourrage = clearing it`},
  expl:{ar:`bourrage = انحشار: تراكم المواد يوقف العمل<br>débourrage = عملية إزالة الانحشار وفق الإجراء<br>ممنوع إزالته باليد أثناء التشغيل — نوقف الآلة ونؤمّنها ونبلغ المسؤول<br>الناتج: accumulation de matière`,fr:`bourrage = accumulation de matière qui bloque le fonctionnement<br>débourrage = opération qui consiste à le retirer selon la procédure<br>interdit de l'enlever à la main en fonctionnement — on arrête, on sécurise et on prévient le responsable<br>Résultat : accumulation de matière`,en:`bourrage = a build-up of material that blocks operation<br>débourrage = the operation of clearing it according to the procedure<br>forbidden to clear it by hand while running — stop, secure and inform the supervisor<br>Result: material build-up`}},
 {q:{ar:`ما معنى EPI؟`,fr:`Que signifie EPI ?`,en:`What does EPI mean?`},
  opts:[{ar:`معدات الوقاية الشخصية`,fr:`Équipements de Protection Individuelle`,en:`Personal Protective Equipment`},{ar:`آلة كهربائية`,fr:`Machine électrique`,en:`Electrical machine`},{ar:`مفتاح طوارئ`,fr:`Bouton d'urgence`,en:`Emergency button`}],correct:0,
  hint:{ar:`ما يرتديه العامل`,fr:`ce que porte l'ouvrier`,en:`what the worker wears`},
  expl:{ar:`EPI = Équipements de Protection Individuelle — معدات الوقاية الشخصية<br>مثل: القفازات والخوذة والنظارات ولباس العمل<br>القاعدة: porter les EPI قبل العمل دائماً<br>الناتج: équipements de protection individuelle`,fr:`EPI = Équipements de Protection Individuelle<br>par exemple : gants, casque, lunettes et tenue de travail<br>la règle : porter les EPI avant le travail, toujours<br>Résultat : équipements de protection individuelle`,en:`EPI = Personal Protective Equipment<br>for example: gloves, helmet, goggles and workwear<br>the rule: always wear PPE before working<br>Result: personal protective equipment`}},
 {q:{ar:`من يمكنه التدخل في armoire électrique؟`,fr:`Qui peut intervenir dans l'armoire électrique ?`,en:`Who can work inside the electrical cabinet?`},
  opts:[{ar:`أي عامل`,fr:`N'importe quel opérateur`,en:`Any operator`},{ar:`شخص مؤهل ومصرح له فقط`,fr:`Seule une personne habilitée`,en:`Only an authorized qualified person`},{ar:`زائر`,fr:`Un visiteur`,en:`A visitor`}],correct:1,
  hint:{ar:`الخطر الكهربائي`,fr:`le risque électrique`,en:`electrical hazard`},
  expl:{ar:`داخل الخزانة: relais وcontacteurs وdispositifs de protection<br>الخطر الكهربائي قاتل — التدخل فقط للشخص المؤهل habilité<br>الناتج: personne habilitée`,fr:`à l'intérieur : relais, contacteurs et dispositifs de protection<br>le risque électrique est mortel — intervention réservée à la personne habilitée<br>Résultat : personne habilitée`,en:`inside: relays, contactors and protective devices<br>the electrical risk is deadly — only authorized persons may intervene<br>Result: authorized person`}},
 {q:{ar:`ماذا تقول للمسؤول عند سماع صوت غير طبيعي؟`,fr:`Que dites-vous au responsable quand vous entendez un bruit inhabituel ?`,en:`What do you tell the supervisor when you hear an unusual noise?`},
  opts:[{ar:`Il y a un bruit inhabituel`,fr:`Il y a un bruit inhabituel`,en:`Il y a un bruit inhabituel`},{ar:`La machine est belle`,fr:`La machine est belle`,en:`La machine est belle`},{ar:`Je suis fatigué`,fr:`Je suis fatigué`,en:`Je suis fatigué`}],correct:0,
  hint:{ar:`bruit = صوت`,fr:`bruit = son`,en:`bruit = noise`},
  expl:{ar:`الجملة الجاهزة للعمل: «Il y a un bruit inhabituel» — يوجد صوت غير طبيعي<br>يمكن إضافة: «Pouvez-vous vérifier la machine, s'il vous plaît ?»<br>هذه الجملة نفسها بالفرنسية في كل اللغات لأنك ستقولها فرنسياً في العمل — احفظها صوتياً`,fr:`la phrase toute faite pour le travail : « Il y a un bruit inhabituel »<br>on peut ajouter : « Pouvez-vous vérifier la machine, s'il vous plaît ? »<br>cette phrase reste en français car c'est celle que tu diras au travail — apprends-la par cœur`,en:`the ready-made work phrase: "Il y a un bruit inhabituel"<br>you can add: "Pouvez-vous vérifier la machine, s'il vous plaît ?"<br>this phrase stays in French because it's what you'll say at work — learn it by heart`}},
];

/* ---- Examen — 10 questions style CAP ---- */
window.RECYX=[
 {q:{ar:`ما اسم النظام؟`,fr:`Quel est le nom du système ?`,en:`What is the name of the system?`},opts:["RECYCLICC SIMPLEX","RHINO","ECOLPAP"],correct:0,
  hint:{ar:`مكتوب على لوحة التحكم`,fr:`écrit sur le pupitre`,en:`written on the panel`},
  expl:{ar:`اسم النظام RECYCLICC SIMPLEX — مكتوب بالأزرق على لوحة التحكم الحقيقية<br>الناتج: RECYCLICC SIMPLEX`,fr:`le système s'appelle RECYCLICC SIMPLEX — écrit en bleu sur le vrai pupitre<br>Résultat : RECYCLICC SIMPLEX`,en:`the system is called RECYCLICC SIMPLEX — written in blue on the real panel<br>Result: RECYCLICC SIMPLEX`}},
 {q:{ar:`ما رمز النظام؟`,fr:`Quel est le code du système ?`,en:`What is the system code?`},opts:["REC2","REC1","RAV1"],correct:1,
  hint:{ar:`ظهر على بطاقة التعريف QR`,fr:`sur la fiche QR de la machine`,en:`on the machine's QR label`},
  expl:{ar:`الرمز REC1 — ظهر على بطاقة التعريف المعلقة على الآلة مع رمز QR<br>الناتج: REC1`,fr:`le code est REC1 — visible sur la fiche d'identification accrochée à la machine avec le QR code<br>Résultat : REC1`,en:`the code is REC1 — visible on the machine's ID label with the QR code<br>Result: REC1`}},
 {q:{ar:`من مصمم النظام؟`,fr:`Qui est le concepteur du système ?`,en:`Who designed the system?`},opts:["Schneider Electric","GRETA","Astriane Didact"],correct:2,
  hint:{ar:`مكتوب على اللوحة أسفل اليمين`,fr:`écrit en bas du pupitre`,en:`written at the bottom of the panel`},
  expl:{ar:`المصمم Astriane Didact — اسمه على اللوحة مع موقع astriane-didact.com<br>فخ: Schneider Electric هي فقط ماركة الشاشة والمكونات وليست مصمم النظام<br>الناتج: Astriane Didact`,fr:`le concepteur est Astriane Didact — son nom figure sur le pupitre avec le site astriane-didact.com<br>piège : Schneider Electric c'est seulement la marque de l'écran et des composants, pas le concepteur<br>Résultat : Astriane Didact`,en:`the designer is Astriane Didact — its name is on the panel with astriane-didact.com<br>trap: Schneider Electric is only the screen and components brand, not the system designer<br>Result: Astriane Didact`}},
 {q:{ar:`ما هي MOE؟`,fr:`Quelle est la MOE de la machine ?`,en:`What is the machine's input material (MOE)?`},
  opts:[{ar:`نفايات سائبة غير معالجة`,fr:`Déchets en vrac non traités`,en:`Loose untreated waste`},{ar:`بالات مغلّفة`,fr:`Balles emballées`,en:`Packaged bales`},{ar:`نفايات مضغوطة`,fr:`Déchets compactés`,en:`Compacted waste`}],correct:0,
  hint:{ar:`E = Entrée — قبل المعالجة`,fr:`E = Entrée — avant transformation`,en:`E = input — before processing`},
  expl:{ar:`MOE = Matière d'Œuvre d'Entrée — مادة الدخول قبل المعالجة<br>هي النفايات السائبة غير المفرومة وغير المضغوطة توضع في trémie<br>فخ: البالات المغلفة هي MOS وليست MOE<br>الناتج: déchets en vrac non traités`,fr:`MOE = Matière d'Œuvre d'Entrée — la matière avant transformation<br>ce sont les déchets en vrac, non broyés et non compactés, introduits dans la trémie<br>piège : les balles emballées c'est la MOS, pas la MOE<br>Résultat : déchets en vrac non traités`,en:`MOE = input material — before processing<br>it is loose, unshredded, uncompacted waste fed into the hopper<br>trap: packaged bales are the MOS, not the MOE<br>Result: loose untreated waste`}},
 {q:{ar:`ما المفاتيح الثلاثة؟`,fr:`Quels sont les trois sélecteurs ?`,en:`What are the three selectors?`},opts:["Manuel, Auto, Menu","Broyeur, Convoyeur, Compacteur","Z1, Z2, Init"],correct:1,
  hint:{ar:`مكتوبة على اللوحة الحقيقية`,fr:`écrits sur le vrai pupitre`,en:`written on the real panel`},
  expl:{ar:`المفاتيح الثلاثة على اللوحة: BROYEUR وCONVOYEUR وCOMPACTEUR<br>معلومة الحفظ: 3 sélecteurs = الفرم + النقل + الضغط<br>فخ: Z1 وZ2 هما مؤشرا توقف على الشاشة وليسا مفاتيح<br>الناتج: Broyeur, Convoyeur, Compacteur`,fr:`les trois sélecteurs du pupitre : BROYEUR, CONVOYEUR et COMPACTEUR<br>à mémoriser : 3 sélecteurs = broyer + convoyer + compacter<br>piège : Z1 et Z2 sont des indicateurs d'arrêt sur l'écran, pas des sélecteurs<br>Résultat : Broyeur, Convoyeur, Compacteur`,en:`the panel's three selectors: BROYEUR, CONVOYEUR and COMPACTEUR<br>memorize: 3 selectors = shred + convey + compact<br>trap: Z1 and Z2 are screen stop indicators, not selectors<br>Result: Broyeur, Convoyeur, Compacteur`}},
 {q:{ar:`ما ماركة شاشة اللمس؟`,fr:`Quelle est la marque de l'écran tactile ?`,en:`What is the touchscreen brand?`},opts:["Siemens","Festo","Schneider Electric Magelis"],correct:2,
  hint:{ar:`Magelis`,fr:`Magelis`,en:`Magelis`},
  expl:{ar:`الشاشة Schneider Electric Magelis — ماركة ظاهرة أسفل الشاشة في صورة الخزانة<br>واجهتها تسمى IHM = Interface Homme-Machine<br>الناتج: Schneider Electric Magelis`,fr:`l'écran est un Schneider Electric Magelis — la marque est visible sous l'écran sur l'armoire<br>son interface s'appelle IHM = Interface Homme-Machine<br>Résultat : Schneider Electric Magelis`,en:`the screen is a Schneider Electric Magelis — the brand is visible below the screen on the cabinet<br>its interface is called HMI = Human-Machine Interface<br>Result: Schneider Electric Magelis`}},
 {q:{ar:`في أي وضع تتم التهيئة؟`,fr:`Dans quel mode fait-on l'initialisation ?`,en:`In which mode is initialization done?`},
  opts:[{ar:`الوضع اليدوي`,fr:`Mode manuel`,en:`Manual mode`},{ar:`الوضع الأوتوماتيكي`,fr:`Mode automatique`,en:`Automatic mode`},{ar:`وضع التوقف`,fr:`Mode arrêt`,en:`Stop mode`}],correct:0,
  hint:{ar:`التحكم اليدوي أولاً`,fr:`manuel d'abord`,en:`manual first`},
  expl:{ar:`التهيئة تتم في mode manuel بأمر Init. Machine<br>ثم بعدها ننتقل إلى mode automatique للإنتاج<br>الترتيب: manuel للتهيئة ← automatique للإنتاج<br>الناتج: mode manuel`,fr:`l'initialisation se fait en mode manuel avec la commande Init. Machine<br>ensuite on passe en mode automatique pour la production<br>l'ordre : manuel pour l'initialisation → automatique pour la production<br>Résultat : mode manuel`,en:`initialization is done in manual mode with the Init. Machine command<br>then switch to automatic mode for production<br>order: manual for initialization → automatic for production<br>Result: manual mode`}},
 {q:{ar:`ما معنى Débourrage؟`,fr:`Que signifie Débourrage ?`,en:`What does Débourrage mean?`},
  opts:[{ar:`تغليف`,fr:`Emballage`,en:`Packaging`},{ar:`إزالة انحشار`,fr:`Retrait d'un bourrage`,en:`Clearing a jam`},{ar:`تشغيل`,fr:`Démarrage`,en:`Start-up`}],correct:1,
  hint:{ar:`dé- = إزالة`,fr:`dé- = enlever`,en:`dé- = remove`},
  expl:{ar:`bourrage = انحشار — تراكم المواد يوقف العمل<br>débourrage = إزالة الانحشار وفق الإجراء المحدد<br>ممنوع إزالته باليد أثناء التشغيل — إجراء سلامة إجباري<br>الناتج: retrait d'un bourrage`,fr:`bourrage = accumulation de matière qui bloque le fonctionnement<br>débourrage = opération qui consiste à retirer le bourrage selon la procédure<br>interdit de l'enlever à la main en fonctionnement — procédure de sécurité obligatoire<br>Résultat : retrait d'un bourrage`,en:`bourrage = material build-up blocking operation<br>débourrage = the operation of clearing the jam according to procedure<br>forbidden to clear by hand while running — mandatory safety procedure<br>Result: clearing a jam`}},
 {q:{ar:`ما الخطر الرئيسي عند القادوس وآلة الفرم؟`,fr:`Quel est le principal risque au niveau de la trémie et du broyeur ?`,en:`What is the main risk at the hopper and shredder?`},
  opts:[{ar:`الضوضاء فقط`,fr:`Le bruit uniquement`,en:`Noise only`},{ar:`الغبار فقط`,fr:`La poussière uniquement`,en:`Dust only`},{ar:`سحق اليدين`,fr:`L'écrasement des mains`,en:`Hand crushing`}],correct:2,
  hint:{ar:`لذلك يمنع وضع اليدين`,fr:`c'est pourquoi les mains sont interdites`,en:`that's why hands are forbidden`},
  expl:{ar:`الخطر الرئيسي: écrasement des mains — سحق اليدين<br>لذلك: ممنوع تقريب اليدين من المناطق الخطرة وممنوع فتح الغطاء المقفل أثناء التشغيل<br>الناتج: l'écrasement des mains`,fr:`le risque principal : écrasement des mains<br>c'est pourquoi il est interdit d'approcher les mains des zones dangereuses et d'ouvrir le capot verrouillé en fonctionnement<br>Résultat : l'écrasement des mains`,en:`the main risk: hand crushing<br>that's why it's forbidden to bring hands near dangerous areas and to open the locked guard while running<br>Result: hand crushing`}},
 {q:{ar:`من يتدخل في الخزانة الكهربائية؟`,fr:`Qui peut intervenir dans l'armoire électrique ?`,en:`Who can work in the electrical cabinet?`},
  opts:[{ar:`شخص مؤهل ومصرح له`,fr:`Une personne habilitée`,en:`An authorized qualified person`},{ar:`أي عامل`,fr:`N'importe quel opérateur`,en:`Any operator`},{ar:`زائر`,fr:`Un visiteur`,en:`A visitor`}],correct:0,
  hint:{ar:`الخطر الكهربائي قاتل`,fr:`le risque électrique est mortel`,en:`electrical risk is deadly`},
  expl:{ar:`الخزانة تحتوي relais وcontacteurs وdispositifs de protection<br>التدخل فقط للشخص المؤهل والمصرح له — personne habilitée<br>الناتج: une personne habilitée`,fr:`l'armoire contient relais, contacteurs et dispositifs de protection<br>intervention réservée à la personne habilitée et autorisée<br>Résultat : une personne habilitée`,en:`the cabinet contains relays, contactors and protective devices<br>only authorized and qualified persons may intervene<br>Result: an authorized person`}},
];
})();
