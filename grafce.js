// ===== GRAFCET — sequential function chart =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;

window.viewGfcMenu=function(){
  let html='';
  html+=`<div class="lesson" onclick="nav(viewGfcL1,[],'📊')">
   <div class="lt">📊 ${T3('الدرس 1 — GRAFCET الأساسي','Leçon 1 — GRAFCET de base','Lesson 1 — GRAFCET basics')}</div>
   <div class="ls">${T3('ما هو GRAFCET، العناصر الخمسة، القراءة، الرموز، تطبيق RAVOUX + المفردات','Définition, 5 éléments, lecture, symboles, application RAVOUX + vocabulaire','Definition, 5 elements, reading, symbols, RAVOUX application + vocabulary')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewGfcL2,[],'📈')">
   <div class="lt">📈 ${T3('الدرس 2 — المستوى المتقدم والتطبيق العملي','Leçon 2 — Niveau avancé et application pratique','Lesson 2 — Advanced level and practice')}</div>
   <div class="ls">${T3('قواعد الانتقال، المؤقتات، التوازي، كشف الأعطال، GRAFCET/LADDER/GEMMA','Règles de franchissement, temporisations, parallélisme, diagnostic, LADDER/GEMMA','Crossing rules, timers, parallelism, diagnostics, LADDER/GEMMA')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(viewGfcL3,[],'🏗️')">
   <div class="lt">🏗️ ${T3('الدرس 3 — إنشاء GRAFCET من الصفر على RAVOUX','Leçon 3 — Création d\'un GRAFCET from scratch','Lesson 3 — Building a GRAFCET from scratch')}</div>
   <div class="ls">${T3('وصف الدورة، المدخلات والمخرجات، المخطط الكامل X0-X8، شروط الانتقال','Description du cycle, entrées/sorties, grafcet complet X0-X8, réceptivités','Cycle description, inputs/outputs, full chart X0-X8, transition conditions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['ravq5'],'🎯')">
   <div class="lt">🎯 ${T3('اختبار GRAFCET — الدرس 1','Quiz GRAFCET — leçon 1','GRAFCET quiz — lesson 1')}</div>
   <div class="ls">5 ${T3('أسئلة','questions','questions')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['ravq6'],'🎯')">
   <div class="lt">🎯 ${T3('الاختبار التطبيقي — الدرس 3','Test pratique — leçon 3','Practical test — lesson 3')}</div>
   <div class="ls">4 ${T3('أسئلة','questions','questions')}</div></div>`;
  show(html);
  fabVis(false);
};

function gfcHelpers(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const voc=(fr,ar,en)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.82rem">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const H2=(t)=>'<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">'+t+'</div>';
  const sub=(t)=>'<div dir="ltr" style="text-align:left;margin:8px 0 2px;font-size:.9rem;font-weight:700;color:#7dd3fc">'+t+'</div>';
  const note=(ar)=>'<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">'+ar+'</div>';
  const photo=(file)=>'<div style="margin:12px 0;text-align:center"><img src="img/'+file+'" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>';
  const code=(c)=>'<div dir="ltr" style="text-align:left;background:rgba(0,0,0,.3);border-radius:8px;padding:6px 10px;margin:5px 0;font-family:monospace;font-size:.85rem;color:#a5f3fc">'+c+'</div>';
  const tbl=(heads,rows)=>'<div style="overflow-x:auto;margin:8px 0"><table style="width:100%;border-collapse:collapse;font-size:.82rem"><tr>'+heads.map(h=>'<th style="border:1px solid var(--line);padding:5px 7px;background:rgba(255,255,255,.06);text-align:center">'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td style="border:1px solid var(--line);padding:5px 7px;text-align:center">'+c+'</td>').join('')+'</tr>').join('')+'</table></div>';
  const steps=(arr)=>'<div style="background:rgba(255,255,255,.04);border-radius:10px;padding:9px 12px;margin:8px 0;font-size:.86rem;line-height:1.9" dir="ltr">'+arr.map(s=>'<div style="border-left:3px solid var(--gold);padding-left:9px;margin:5px 0"><b style="color:var(--gold)">'+s[0]+'</b><br><span style="color:var(--text2);font-size:.82rem">'+s[1]+'</span>'+(s[2]?'<br><span style="color:#a5f3fc;font-size:.8rem;font-family:monospace">▶ '+s[2]+'</span>':'')+'</div>').join('')+'</div>';
  return {spk,tr,voc,H2,sub,note,photo,code,tbl,steps};
}

window.viewGfcL1=function(){
  const {spk,tr,voc,H2,sub,note,photo,code,tbl,steps}=gfcHelpers();
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">📊 <b>GRAFCET – مخطط تسلسل عمل الآلة – Sequential Function Chart</b></div>';
  h+=H2('1. ما هو GRAFCET؟ – Qu\'est-ce que le GRAFCET ?');
  h+=photo('gf-grafcet.jpg');
  h+=tr("Le GRAFCET est un outil graphique qui permet de décrire le fonctionnement d'un système automatisé étape par étape.","الـ GRAFCET هو مخطط رسومي يشرح طريقة عمل نظام آلي مرحلة بعد مرحلة.","GRAFCET is a graphical tool used to describe how an automated system operates, step by step.");
  h+=H2('2. لماذا نستعمل GRAFCET؟ – Pourquoi utilise-t-on le GRAFCET ?');
  h+=tr("Pour comprendre le fonctionnement d'une machine automatisée.","لفهم طريقة عمل الآلة الأوتوماتيكية.","To understand how an automated machine works.");
  h+=tr("Pour organiser les opérations dans un ordre précis.","لتنظيم العمليات بترتيب محدد.","To organize operations in a specific order.");
  h+=tr("Pour identifier les étapes et les conditions de fonctionnement.","لتحديد المراحل وشروط التشغيل.","To identify steps and operating conditions.");
  h+=tr("Pour faciliter la recherche des pannes.","لتسهيل البحث عن الأعطال.","To make troubleshooting easier.");
  h+=tr("Pour programmer un automate programmable industriel (API).","لبرمجة المتحكم الصناعي المبرمج.","To program a programmable logic controller (PLC).");
  h+=H2('3. العناصر الأساسية – Les éléments de base');
  h+=sub("1. L'étape – المرحلة – Step");
  h+=photo('gf-etape.jpg');
  h+=tr("Une étape représente une situation ou un état du système automatisé.","المرحلة تمثل حالة معينة من حالات النظام الآلي.","A step represents a particular state of the automated system.");
  h+=sub("2. L'étape initiale – المرحلة الابتدائية – Initial step");
  h+=photo('gf-init.jpg');
  h+=tr("L'étape initiale indique le début du GRAFCET.","المرحلة الابتدائية تحدد نقطة بداية المخطط.","The initial step indicates the starting point of the GRAFCET.");
  h+=sub('3. La transition – الانتقال – Transition');
  h+=photo('gf-trans.jpg');
  h+=tr("Une transition permet de passer d'une étape à une autre.","الانتقال يسمح بالمرور من مرحلة إلى مرحلة أخرى.","A transition allows the system to move from one step to another.");
  h+=sub('4. La réceptivité – شرط الانتقال – Transition condition');
  h+=photo('gf-recep.jpg');
  h+=tr("La réceptivité est la condition qui doit être vraie pour franchir une transition.","شرط الانتقال هو الشرط الذي يجب أن يتحقق حتى تنتقل الآلة إلى المرحلة التالية.","A transition condition must be true for the transition to be crossed.");
  h+=sub("5. L'action – الفعل – Action");
  h+=photo('gf-action.jpg');
  h+=tr("Une action indique ce que la machine doit faire pendant une étape.","الفعل يوضح ماذا يجب أن تفعل الآلة أثناء المرحلة.","An action describes what the machine must do during a step.");
  h+=H2('4. كيف نقرأ GRAFCET؟ – Comment lire un GRAFCET ?');
  h+=steps([['Étape 0','مرحلة البداية','Départ cycle = 1'],['Étape 1','Démarrer le convoyeur','Palette détectée = 1'],['Étape 2','Arrêter le convoyeur','']]);
  h+=tr("On commence par l'étape initiale. Lorsque la condition de transition est vraie, on passe à l'étape suivante.","نبدأ بالمرحلة الابتدائية. عندما يتحقق شرط الانتقال، ننتقل إلى المرحلة التالية.","We start with the initial step. When the transition condition becomes true, we move to the next step.");
  h+=H2('5. الفرق بين المرحلة والانتقال والفعل');
  h+=tr("L'étape indique où se trouve le système dans la séquence.","المرحلة تحدد أين وصل النظام في تسلسل العمل.","The step indicates where the system is in the sequence.");
  h+=tr("La transition indique quand le système peut passer à l'étape suivante.","الانتقال يحدد متى يستطيع النظام الانتقال إلى المرحلة التالية.","The transition indicates when the system can move to the next step.");
  h+=tr("L'action indique ce que le système doit faire.","الفعل يحدد ماذا يجب على النظام أن يفعل.","The action indicates what the system must do.");
  h+=H2('6. شروط الانتقال – Les réceptivités – Transition conditions');
  h+=tbl(['Français','العربية','English'],[
   ['Le capteur est activé','الحساس مفعّل','Sensor is ON'],
   ['Le capteur est désactivé','الحساس غير مفعّل','Sensor is OFF'],
   ['La palette est présente','المنصة موجودة','Pallet is present'],
   ['Le flacon est présent','القارورة موجودة','Bottle is present'],
   ['Le vérin est sorti','الأسطوانة ممدودة','Cylinder is extended'],
   ['Le vérin est rentré','الأسطوانة راجعة','Cylinder is retracted'],
   ['Le vide est atteint','تحقق التفريغ','Vacuum is reached'],
   ['Le temps est écoulé','انتهى الوقت','Time has elapsed'],
   ['Le nombre est atteint','تم الوصول إلى العدد','Target count reached']]);
  h+=H2("7. أنواع الأفعال – Les types d'actions – Types of actions");
  h+=tr("L'action continue.","الفعل المستمر.","Continuous action.");
  h+=tr("L'action conditionnelle.","الفعل المشروط.","Conditional action.");
  h+=tr("L'action temporisée.","الفعل المحدد بوقت.","Time-delayed action.");
  h+=tr("L'action impulsionnelle.","الفعل النبضي أو اللحظي.","Pulse action.");
  h+=note('أمثلة:');
  h+=tr("Moteur convoyeur = 1.","محرك الناقل يعمل.","Conveyor motor ON.");
  h+=tr("Moteur convoyeur = 0.","محرك الناقل متوقف.","Conveyor motor OFF.");
  h+=tr("Attendre 3 secondes.","الانتظار لمدة 3 ثوانٍ.","Wait for 3 seconds.");
  h+=H2('8. التفرعات – Les divergences et les convergences');
  h+=sub('A. Divergence en ET – تفرع بالتوازي – AND divergence');
  h+=photo('gf-et.jpg');
  h+=tr("Plusieurs branches fonctionnent simultanément.","عدة فروع تعمل في الوقت نفسه.","Several branches operate simultaneously.");
  h+=sub('B. Divergence en OU – تفرع اختياري – OR divergence');
  h+=photo('gf-ou.jpg');
  h+=tr("Le système choisit une branche selon la condition.","النظام يختار فرعاً حسب الشرط المتحقق.","The system selects a branch according to the condition.");
  h+=sub('C. Convergence – التقاء الفروع – Convergence');
  h+=tr("La convergence permet de réunir plusieurs branches.","الالتقاء يسمح بجمع عدة فروع في مسار واحد.","Convergence brings several branches together into one path.");
  h+=H2('9. الرموز والاختصارات – Les symboles et abréviations');
  h+=tbl(['Français','العربية','English'],[
   ['X0','المرحلة صفر نشطة','Step 0 active'],
   ['X1','المرحلة الأولى نشطة','Step 1 active'],
   ['ET','و','AND'],
   ['OU','أو','OR'],
   ['NON','ليس / نفي','NOT'],
   ['API','متحكم صناعي مبرمج','PLC'],
   ['IHM','واجهة الإنسان والآلة','HMI'],
   ['AU','توقف طارئ','Emergency stop'],
   ['AUTO','تشغيل آلي','Automatic'],
   ['MANU','تشغيل يدوي','Manual'],
   ['INIT','تهيئة','Initialization'],
   ['DCY','بدء الدورة','Cycle start'],
   ['TON','مؤقت تأخير','On-delay timer']]);
  h+=H2('10. تطبيق GRAFCET على آلة RAVOUX');
  h+=photo('gf-ravoux.jpg');
  h+=sub('مراحل دورة الآلة – Les étapes du cycle – Machine cycle steps');
  h+=tbl(['Étape','Français','العربية','English'],[
   ['X0','Machine en attente','الآلة في الانتظار','Machine waiting'],
   ['X1','Transfert de la palette','نقل المنصة','Pallet transfer'],
   ['X2','Positionnement','تحديد الموقع','Positioning'],
   ['X3','Distribution des comprimés','توزيع الأقراص','Tablet distribution'],
   ['X4','Remplissage du flacon','تعبئة القارورة','Bottle filling'],
   ['X5','Transfert vers capsulage','النقل إلى محطة الأغطية','Transfer to capping'],
   ['X6','Prise du bouchon','التقاط الغطاء','Cap picking'],
   ['X7','Pose du bouchon','وضع الغطاء','Cap placement'],
   ['X8','Évacuation de la palette','إخراج المنصة','Pallet evacuation']]);
  h+=sub('مثال: التقاط الغطاء');
  h+=tr("Le manipulateur descend vers le bouchon.","الذراع الآلي ينزل باتجاه الغطاء.","The manipulator moves down towards the cap.");
  h+=tr("La ventouse saisit le bouchon grâce au vide.","الممصّة تلتقط الغطاء بواسطة التفريغ الهوائي.","The suction cup picks up the cap using vacuum.");
  h+=tr("Le vacuostat confirme la présence du vide.","حساس التفريغ يؤكد تحقق الفراغ.","The vacuum switch confirms that vacuum has been reached.");
  h+=tr("Le manipulateur transporte le bouchon vers le flacon.","الذراع ينقل الغطاء باتجاه القارورة.","The manipulator moves the cap towards the bottle.");
  h+=H2('11. العلاقة بين GRAFCET وAPI – Relation entre GRAFCET et API');
  h+=tr("Le GRAFCET décrit la séquence de fonctionnement.","مخطط GRAFCET يصف تسلسل عمل الآلة.","GRAFCET describes the operating sequence.");
  h+=tr("L'API exécute le programme de commande.","المتحكم الصناعي ينفذ برنامج التحكم.","The PLC executes the control program.");
  h+=tr("Les capteurs envoient des informations à l'API.","الحساسات ترسل المعلومات إلى المتحكم الصناعي.","Sensors send information to the PLC.");
  h+=tr("Les actionneurs exécutent les ordres de l'API.","العناصر المنفّذة تنفذ أوامر المتحكم.","Actuators execute the PLC commands.");
  h+=H2('12. مفردات GRAFCET الأساسية – Vocabulaire essentiel');
  h+=voc("Une étape","مرحلة","Step");
  h+=voc("Une étape initiale","مرحلة ابتدائية","Initial step");
  h+=voc("Une transition","انتقال","Transition");
  h+=voc("Une réceptivité","شرط الانتقال","Transition condition");
  h+=voc("Une action","فعل","Action");
  h+=voc("Une séquence","تسلسل","Sequence");
  h+=voc("Une divergence","تفرع","Divergence");
  h+=voc("Une convergence","التقاء الفروع","Convergence");
  h+=voc("Une étape active","مرحلة نشطة","Active step");
  h+=voc("Une étape inactive","مرحلة غير نشطة","Inactive step");
  h+=voc("Un cycle","دورة","Cycle");
  h+=voc("Un état initial","الحالة الابتدائية","Initial state");
  h+=voc("Le fonctionnement","التشغيل","Operation");
  h+=voc("Le franchissement","اجتياز الانتقال","Transition firing");
  h+=voc("Le grafcet fonctionnel","مخطط وظيفي","Functional GRAFCET");
  h+=H2('13. جمل تستعملها مع الأستاذ – Phrases avec le formateur');
  h+=tr("Pouvez-vous m'expliquer ce GRAFCET ?","هل يمكنك أن تشرح لي مخطط GRAFCET هذا؟","Can you explain this GRAFCET to me?");
  h+=tr("Quelle est l'étape initiale ?","ما هي المرحلة الابتدائية؟","What is the initial step?");
  h+=tr("Quelle est la condition de transition ?","ما هو شرط الانتقال؟","What is the transition condition?");
  h+=tr("Quelle action est associée à cette étape ?","ما الفعل المرتبط بهذه المرحلة؟","What action is associated with this step?");
  h+=tr("Pourquoi la machine ne passe-t-elle pas à l'étape suivante ?","لماذا لا تنتقل الآلة إلى المرحلة التالية؟","Why doesn't the machine move to the next step?");
  h+=tr("Comment identifier une étape active ?","كيف نحدد المرحلة النشطة؟","How do we identify an active step?");
  h+=H2('14. اختبار GRAFCET – Quiz');
  h+=note('اختبر نفسك من القائمة: 🎯 اختبار GRAFCET — الدرس 1 (5 أسئلة)');
  finishLessonGfc(h);
};

function finishLessonGfc(h){
  show('<div style="padding:4px">'+h+'</div>');
}

window.viewGfcL2=function(){
  const {spk,tr,voc,H2,sub,note,photo,code,tbl,steps}=gfcHelpers();
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">📈 <b>GRAFCET – Niveau avancé et application pratique</b></div>';
  h+=H2('1. قواعد انتقال المراحل – Les règles de franchissement');
  h+=note('القاعدة الأولى: تفعيل المرحلة – Activation de l\'étape');
  h+=tr("Une étape est active lorsque le système se trouve dans cette étape.","تكون المرحلة نشطة عندما يكون النظام في هذه المرحلة.","A step is active when the system is in that step.");
  h+=note('القاعدة الثانية: تحقق الشرط – Validation de la réceptivité');
  h+=tr("La transition est franchissable lorsque l'étape précédente est active et que la réceptivité est vraie.","يمكن اجتياز الانتقال عندما تكون المرحلة السابقة نشطة ويكون شرط الانتقال صحيحاً.","A transition can be crossed when the previous step is active and its condition is true.");
  h+=note('القاعدة الثالثة: تفعيل المرحلة التالية – Activation de l\'étape suivante');
  h+=tr("Lorsque la transition est franchie, l'étape suivante devient active.","عندما يتم اجتياز الانتقال، تصبح المرحلة التالية نشطة.","When the transition is crossed, the next step becomes active.");
  h+=H2("2. التوقف المؤقت والانتظار – L'attente et la temporisation");
  h+=photo('gf-timer.jpg');
  h+=tr("Une temporisation permet d'attendre pendant une durée déterminée avant de continuer la séquence.","المؤقت الزمني يسمح للآلة بالانتظار مدة محددة قبل متابعة التسلسل.","A timer allows the machine to wait for a specified duration before continuing the sequence.");
  h+=note('مثال:');
  h+=tr("Attendre 3 secondes avant de démarrer le convoyeur.","الانتظار 3 ثوانٍ قبل تشغيل الناقل.","Wait 3 seconds before starting the conveyor.");
  h+=note('مصطلحات مهمة:');
  h+=voc("La temporisation","التأخير الزمني","Time delay");
  h+=voc("Le temporisateur","المؤقت الزمني","Timer");
  h+=voc("La durée","المدة","Duration");
  h+=voc("Le temps écoulé","الوقت المنقضي","Elapsed time");
  h+=voc("Le temps de cycle","زمن الدورة","Cycle time");
  h+=voc("La seconde","الثانية","Second");
  h+=voc("Le délai","المهلة الزمنية","Delay");
  h+=H2('3. أنواع الانتقالات – Les types de transitions');
  h+=sub('أ. الانتقال بشرط حساس');
  h+=tr("Le capteur détecte la présence de la palette.","الحساس يكتشف وجود المنصة.","The sensor detects the presence of the pallet.");
  h+=code('Capteur_palette = 1');
  h+=sub('ب. الانتقال بشرط زمني');
  h+=tr("Le temps programmé est écoulé.","انتهى الوقت المبرمج.","The programmed time has elapsed.");
  h+=code('T1 = 1');
  h+=sub('ج. الانتقال بشرطين معاً');
  h+=tr("La palette est présente ET le flacon est présent.","المنصة موجودة والقارورة موجودة معاً.","The pallet is present AND the bottle is present.");
  h+=code('Palette = 1 ET Flacon = 1');
  h+=sub('د. الانتقال بشرط واحد من شرطين');
  h+=tr("La machine reçoit un ordre automatique OU un ordre manuel autorisé.","تستقبل الآلة أمراً آلياً أو أمراً يدوياً مسموحاً.","The machine receives an automatic command OR an authorized manual command.");
  h+=code('Mode_AUTO = 1 OU Mode_MANU = 1');
  h+=note('هذا مثال منطقي تعليمي؛ شروط التشغيل الفعلية تعتمد على تصميم الآلة.');
  h+=H2('4. التفرع والتزامن – Le parallélisme');
  h+=photo('gf-parallel.jpg');
  h+=tr("Le parallélisme permet d'exécuter plusieurs opérations en même temps.","التوازي يسمح بتنفيذ عدة عمليات في الوقت نفسه.","Parallelism allows several operations to run at the same time.");
  h+=note('مثال تعليمي من RAVOUX:');
  h+=tr("Alimenter les comprimés.","تغذية الأقراص.","Feed the tablets.");
  h+=note('وفي الوقت نفسه:');
  h+=tr("Préparer le transfert de la palette.","تحضير نقل المنصة.","Prepare the pallet transfer.");
  h+=tr("Les deux opérations peuvent fonctionner simultanément si les conditions de sécurité et de fonctionnement sont satisfaites.","يمكن تنفيذ العمليتين بالتوازي إذا تحققت شروط السلامة والتشغيل.","Both operations can run in parallel if the safety and operating conditions are satisfied.");
  h+=H2('5. إعادة التكرار – Le bouclage');
  h+=steps([['Étape 1','Remplissage','Comptage terminé'],['Étape 2','Capsulage','Bouchon posé'],['Étape 3','Évacuation','Retour au début pour le cycle suivant']]);
  h+=tr("Le bouclage permet de revenir à une étape précédente ou à l'étape initiale pour répéter le cycle.","التكرار يسمح بالعودة إلى مرحلة سابقة أو إلى المرحلة الابتدائية لإعادة دورة العمل.","A loop allows the system to return to a previous or initial step to repeat the cycle.");
  h+=H2('6. كيف نكتشف الأعطال بواسطة GRAFCET؟ – Diagnostic des pannes');
  h+=photo('gf-plc.jpg');
  h+=note('عندما تتوقف الآلة عند مرحلة معينة، نبحث عن سبب عدم تحقق شرط الانتقال.');
  h+=tbl(['Français','العربية','English'],[
   ['Étape bloquée','مرحلة عالقة','Stuck step'],
   ['Transition non franchie','انتقال لم يتم اجتيازه','Transition not crossed'],
   ['Capteur défectueux','حساس معطّل','Faulty sensor'],
   ['Vérin bloqué','أسطوانة عالقة','Stuck cylinder'],
   ['Absence de pression','عدم وجود ضغط','No pressure'],
   ['Défaut électrique','عطل كهربائي','Electrical fault'],
   ['Défaut pneumatique','عطل هوائي','Pneumatic fault'],
   ['Perte de signal','فقدان الإشارة','Signal loss'],
   ['Temps dépassé','تجاوز الوقت','Timeout']]);
  h+=sub('مثال من RAVOUX');
  h+=tr("Le manipulateur ne descend pas.","الذراع الآلي لا ينزل.","The manipulator does not move down.");
  h+=note('ما الذي نتحقق منه؟');
  h+=tr("1. La condition de départ est-elle vraie ?","1. هل شرط بدء الحركة متحقق؟","1. Is the movement start condition true?");
  h+=tr("2. Le distributeur pneumatique fonctionne-t-il ?","2. هل الموزّع الهوائي يعمل؟","2. Is the pneumatic valve working?");
  h+=tr("3. La pression d'air est-elle suffisante ?","3. هل ضغط الهواء كافٍ؟","3. Is the air pressure sufficient?");
  h+=tr("4. Le capteur de position fonctionne-t-il ?","4. هل حساس الموضع يعمل؟","4. Is the position sensor working?");
  h+=note('هذه خطوات تشخيص تعليمية، ويجب تنفيذ الفحص وفق تعليمات السلامة وتحت إشراف المدرب.');
  h+=H2('7. الأفعال المرتبطة بالمرحلة – Les actions associées aux étapes');
  h+=tbl(['Français','العربية','English'],[
   ['Action continue','فعل مستمر','Continuous action'],
   ['Action conditionnelle','فعل مشروط','Conditional action'],
   ['Action temporisée','فعل محدد بوقت','Timed action'],
   ['Action impulsionnelle','فعل نبضي','Pulse action'],
   ['Action mémorisée','فعل محفوظ الحالة','Stored action'],
   ["Action à l'activation",'فعل عند تفعيل المرحلة','Action on activation'],
   ['Action à la désactivation','فعل عند إلغاء المرحلة','Action on deactivation']]);
  h+=note('مثال:');
  h+=tr("Pendant l'étape 1, le moteur reste en marche.","أثناء المرحلة الأولى يبقى المحرك قيد التشغيل.","During step 1, the motor remains running.");
  h+=tr("Lorsque l'étape 1 se termine, le moteur s'arrête si aucune autre commande ne le maintient en marche.","عندما تنتهي المرحلة الأولى، يتوقف المحرك إذا لم يوجد أمر آخر يبقيه قيد التشغيل.","When step 1 ends, the motor stops if no other command keeps it running.");
  h+=H2('8. الفرق بين GRAFCET وLADDER وGEMMA');
  h+=photo('gf-grafcet.jpg');
  h+=sub('GRAFCET');
  h+=tr("Décrit les étapes et les transitions.","يصف المراحل والانتقالات.","Describes steps and transitions.");
  h+=photo('gf-ladder.jpg');
  h+=sub('LADDER');
  h+=tr("Langage de programmation graphique pour automate.","لغة برمجة رسومية للمتحكم الصناعي.","Graphical PLC programming language.");
  h+=photo('gf-gemma.jpg');
  h+=sub('GEMMA');
  h+=tr("Guide d'étude des modes de marche et d'arrêt.","دليل دراسة أوضاع التشغيل والتوقف.","Guide for studying operating and stopping modes.");
  h+=H2('9. تمرين عملي: ارسم GRAFCET بنفسك');
  h+=note('المطلوب: ناقل ينقل منصة حتى يكتشفها حساس، ثم يتوقف.');
  h+=tr("Le convoyeur démarre. La palette avance. Le capteur détecte la palette. Le convoyeur s'arrête.","يبدأ الناقل، وتتقدم المنصة، ثم يكتشف الحساس المنصة ويتوقف الناقل.","The conveyor starts. The pallet moves forward. The sensor detects the pallet, and the conveyor stops.");
  h+=tr("Quelle est la réceptivité entre l'étape 1 et l'étape 2 ?","ما شرط الانتقال من المرحلة الأولى إلى الثانية؟","What is the transition condition between step 1 and step 2?");
  h+=note('الخيارات: A. Palette détectée = 1 — B. Moteur = 1 — C. Flacon rempli = 1 — الجواب الصحيح: A');
  h+=H2('10. قاموس إضافي للحفظ');
  h+=voc("Le grafcet de production","مخطط تسلسل الإنتاج","Production GRAFCET");
  h+=voc("Le grafcet de sécurité","مخطط السلامة","Safety GRAFCET");
  h+=voc("Le grafcet de conduite","مخطط إدارة التشغيل","Operating GRAFCET");
  h+=voc("Le cycle automatique","دورة التشغيل الآلي","Automatic cycle");
  h+=voc("Le cycle manuel","دورة التشغيل اليدوي","Manual cycle");
  h+=voc("La mise en marche","بدء التشغيل","Starting");
  h+=voc("L'arrêt","التوقف","Stopping");
  h+=voc("Le redémarrage","إعادة التشغيل","Restart");
  h+=voc("Le blocage","الانحشار أو التعطّل","Blocking");
  h+=voc("La synchronisation","التزامن","Synchronization");
  h+=voc("Le fonctionnement normal","التشغيل الطبيعي","Normal operation");
  h+=voc("Le fonctionnement anormal","التشغيل غير الطبيعي","Abnormal operation");
  finishLessonGfc(h);
};

window.viewGfcL3=function(){
  const {spk,tr,voc,H2,sub,note,photo,code,tbl,steps}=gfcHelpers();
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">🏗️ <b>Création d\'un GRAFCET – From scratch — RAVOUX</b></div>';
  h+=H2('1. وصف دورة الآلة – Description du cycle');
  h+=photo('gf-ravoux.jpg');
  h+=tr("La machine reçoit une palette avec un flacon vide et un bouchon.","تستقبل الآلة منصة تحتوي على قارورة فارغة وغطاء.","The machine receives a pallet containing an empty bottle and a cap.");
  h+=tr("Le convoyeur transporte la palette vers le poste de remplissage.","ينقل الناقل المنصة إلى محطة التعبئة.","The conveyor moves the pallet to the filling station.");
  h+=tr("La machine compte les comprimés et les dépose dans le flacon.","تعدّ الآلة الأقراص وتضعها داخل القارورة.","The machine counts the tablets and drops them into the bottle.");
  h+=tr("Le manipulateur prend le bouchon et le place sur le flacon.","يلتقط الذراع الآلي الغطاء ويضعه على القارورة.","The manipulator picks up the cap and places it on the bottle.");
  h+=tr("Le convoyeur évacue la palette.","ينقل الناقل المنصة إلى خارج الآلة.","The conveyor moves the pallet out of the machine.");
  h+=H2('2. تحديد المدخلات والمخرجات – Entrées et sorties');
  h+=note('قبل رسم GRAFCET، يجب معرفة الحساسات والمحركات التي تتعامل معها الآلة.');
  h+=sub('A. المدخلات – Les entrées – Inputs');
  h+=note('إشارات تصل إلى API من الحساسات والأزرار.');
  h+=tbl(['الرمز','Français','العربية','English'],[
   ['BP_DCY','Bouton départ cycle','زر بدء الدورة','Cycle start button'],
   ['C_PAL','Capteur palette','حساس المنصة','Pallet sensor'],
   ['C_FL','Capteur flacon','حساس القارورة','Bottle sensor'],
   ['C_COMP','Capteur comptage','حساس العدّ','Counting sensor'],
   ['C_VID','Vacuostat','حساس التفريغ','Vacuum switch'],
   ['C_H','Capteur vérin haut','حساس الأسطوانة العلوية','Cylinder upper sensor'],
   ['C_B','Capteur vérin bas','حساس الأسطوانة السفلية','Cylinder lower sensor']]);
  h+=sub('B. المخرجات – Les sorties – Outputs');
  h+=note('أوامر يرسلها API إلى المحركات والصمامات.');
  h+=tbl(['الرمز','Français','العربية','English'],[
   ['M_CONV','Moteur convoyeur','محرك الناقل','Conveyor motor'],
   ['EV_STOP','Électrovanne stoppeur','صمام حاجز الإيقاف','Stopper valve'],
   ['M_VIB','Moteur vibrant','محرك الاهتزاز','Vibrating motor'],
   ['M_ROT','Moteur sole tournante','محرك القرص الدوار','Rotary disc motor'],
   ['EV_SAS','Électrovanne sas','صمام بوابة الأقراص','Gate valve'],
   ['EV_H','Électrovanne vérin horizontal','صمام الأسطوانة الأفقية','Horizontal cylinder valve'],
   ['EV_V','Électrovanne vérin vertical','صمام الأسطوانة العمودية','Vertical cylinder valve'],
   ['EV_VID','Commande du vide','أمر تشغيل التفريغ','Vacuum command']]);
  h+=note('ملاحظة: هذه أسماء تعليمية مقترحة للمدخلات والمخرجات، وليست عناوين PLC مؤكدة لنسخة RAVOUX الموجودة في ورشتك.');
  h+=H2('3. رسم المخطط الكامل – Tracer le GRAFCET');
  h+=note('هذا نموذج تعليمي مبسط لدورة إنتاج واحدة.');
  h+=steps([
   ['X0 – Attente','انتظار أمر بدء الدورة','BP_DCY = 1 ET Sécurités OK'],
   ['X1 – Transfert','تشغيل الناقل','C_PAL = 1'],
   ['X2 – Positionnement','إيقاف وتثبيت المنصة','C_FL = 1'],
   ['X3 – Comptage','تشغيل نظام تغذية الأقراص وعدّها','Nombre atteint'],
   ['X4 – Remplissage','تعبئة القارورة','Remplissage terminé'],
   ['X5 – Transfert','النقل إلى محطة الأغطية','Palette au poste de capsulage'],
   ['X6 – Prise bouchon','التقاط الغطاء','C_VID = 1'],
   ['X7 – Pose bouchon','وضع الغطاء وتثبيته','Bouchon posé + retour position initiale'],
   ['X8 – Évacuation','إخراج المنصة','Palette évacuée → Retour à X0']]);
  h+=H2('4. شرح أفعال كل مرحلة – Actions associées aux étapes');
  h+=tbl(['المرحلة','Action','الفعل','Action EN'],[
   ['X0','Attendre','انتظار','Wait'],
   ['X1','M_CONV = 1','تشغيل الناقل','Conveyor ON'],
   ['X2','M_CONV = 0','إيقاف الناقل','Conveyor OFF'],
   ['X3','M_VIB = 1, M_ROT = 1','تشغيل الاهتزاز والقرص الدوار','Vibrator and rotary disc ON'],
   ['X4','EV_SAS = 1','فتح بوابة التعبئة','Open filling gate'],
   ['X5','M_CONV = 1','تشغيل الناقل','Conveyor ON'],
   ['X6','EV_VID = 1','تشغيل التفريغ لالتقاط الغطاء','Vacuum ON'],
   ['X7','EV_V = 1','تحريك الأسطوانة العمودية','Vertical cylinder movement'],
   ['X8','M_CONV = 1','إخراج المنصة','Evacuate pallet']]);
  h+=note('هذه أوامر توضيحية وليست مخطط توصيل أو تشغيل فعلي. يجب ضبط تفاصيل فتح وغلق الصمامات وحركات الأسطوانات حسب المخطط الأصلي للآلة.');
  h+=H2('5. كيف تكتب شروط الانتقال؟ – Écrire les réceptivités');
  h+=tr("BP_DCY = 1","تم الضغط على زر بدء الدورة.","The cycle start button is pressed.");
  h+=tr("C_PAL = 1","الحساس اكتشف المنصة.","The sensor detected the pallet.");
  h+=tr("C_FL = 1","الحساس اكتشف القارورة.","The sensor detected the bottle.");
  h+=tr("Nombre de comprimés = nombre demandé.","عدد الأقراص وصل إلى العدد المطلوب.","The tablet count has reached the target.");
  h+=tr("C_VID = 1","حساس التفريغ أكد وجود الفراغ.","The vacuum switch confirmed vacuum.");
  h+=tr("Palette évacuée = 1.","المنصة خرجت من محطة العمل.","The pallet has left the workstation.");
  h+=H2("6. كيف تكتشف مكان التوقف؟ – Identifier l'étape bloquée");
  h+=tr("La machine reste à l'étape X3.","الآلة بقيت عالقة في المرحلة X3.","The machine remains stuck at step X3.");
  h+=note('ما السبب المحتمل؟');
  h+=tr("Le comptage n'est pas terminé.","العدّ لم يكتمل.","Counting is not complete.");
  h+=tr("La fibre optique ne détecte pas les comprimés.","الليف الضوئي لا يكتشف الأقراص.","The fiber-optic sensor does not detect the tablets.");
  h+=tr("Le système de vibration ne fonctionne pas.","نظام الاهتزاز لا يعمل.","The vibrating system is not working.");
  h+=H2('7. تدريب عملي – Exercice pratique');
  h+=note('اختبر نفسك من القائمة: 🎯 الاختبار التطبيقي — الدرس 3 (4 أسئلة)');
  h+=H2('8. مفردات إضافية مهمة');
  h+=voc("Le nombre de comprimés","عدد الأقراص","Number of tablets");
  h+=voc("Le comptage","عملية العدّ","Counting");
  h+=voc("Le poste de remplissage","محطة التعبئة","Filling station");
  h+=voc("Le poste de capsulage","محطة وضع الأغطية","Capping station");
  h+=voc("La position initiale","الوضعية الابتدائية","Initial position");
  h+=voc("La fin de course","نهاية المشوار","Limit position");
  h+=voc("Le signal de détection","إشارة الكشف","Detection signal");
  h+=voc("La condition de sécurité","شرط السلامة","Safety condition");
  h+=H2('9. الخطوة التالية');
  h+=note('للوصول إلى مستوى جيد في GRAFCET، الخطوات القادمة:');
  h+=voc("GRAFCET niveau 2","المخطط بمستويين","Two-level GRAFCET");
  h+=voc("GRAFCET avec temporisation","المخطط مع المؤقتات","GRAFCET with timers");
  h+=voc("GRAFCET avec divergence ET / OU","التفرع المتوازي والاختياري","AND/OR divergence GRAFCET");
  h+=voc("GRAFCET de sécurité","مخطط السلامة","Safety GRAFCET");
  h+=voc("Traduction GRAFCET vers LADDER","تحويل المخطط إلى برنامج LADDER","Converting GRAFCET to LADDER");
  finishLessonGfc(h);
};

window.RAVQ5=[
 {q:{ar:`ماذا تمثل المرحلة؟`,fr:`Que représente une étape ?`,en:`What does a step represent?`},
  opts:[{ar:`حساس`,fr:`Un capteur`,en:`A sensor`},{ar:`حالة النظام`,fr:`Un état du système`,en:`A state of the system`},{ar:`كابل`,fr:`Un câble`,en:`A cable`}],correct:1,
  hint:{ar:`étape = مرحلة`,fr:`étape = step`,en:`étape = step`},
  expl:{ar:`المرحلة تمثل un état du système — حالة معينة من حالات النظام الآلي<br>الناتج: un état du système`,fr:`Une étape représente une situation ou un état du système automatisé<br>Résultat : un état du système`,en:`A step represents a particular state of the automated system<br>Result: a state of the system`}},
 {q:{ar:`أي عنصر يسمح بالانتقال إلى المرحلة التالية؟`,fr:`Quel élément permet de passer à l'étape suivante ?`,en:`Which element allows moving to the next step?`},
  opts:[{ar:`الانتقال`,fr:`La transition`,en:`The transition`},{ar:`المحرك`,fr:`Le moteur`,en:`The motor`},{ar:`الأسطوانة`,fr:`Le vérin`,en:`The cylinder`}],correct:0,
  hint:{ar:`transition = انتقال`,fr:`transition = transition`,en:`transition = transition`},
  expl:{ar:`الانتقال يسمح بالمرور من مرحلة إلى أخرى عندما يتحقق الشرط<br>الناتج: la transition`,fr:`Une transition permet de passer d'une étape à une autre quand la réceptivité est vraie<br>Résultat : la transition`,en:`A transition allows the system to move from one step to another when the condition is true<br>Result: the transition`}},
 {q:{ar:`ما معنى ET؟`,fr:`Que signifie ET ?`,en:`What does ET mean?`},
  opts:[{ar:`أو`,fr:`OU`,en:`OR`},{ar:`و`,fr:`ET`,en:`AND`},{ar:`ليس`,fr:`NON`,en:`NOT`}],correct:1,
  hint:{ar:`ET = و`,fr:`ET = AND`,en:`ET = AND`},
  expl:{ar:`ET تعني «و» — يجب تحقق الشرطين معاً<br>الناتج: ET = AND`,fr:`ET signifie « et » — les deux conditions doivent être vraies ensemble<br>Résultat : ET = AND`,en:`ET means AND — both conditions must be true together<br>Result: ET = AND`}},
 {q:{ar:`أي مكوّن يتحقق من تفريغ الممصّة؟`,fr:`Quel composant vérifie le vide de la ventouse ?`,en:`Which component checks the suction cup vacuum?`},
  opts:[{ar:`حساس التفريغ`,fr:`Le vacuostat`,en:`The vacuum switch`},{ar:`الموصّل`,fr:`Le contacteur`,en:`The contactor`},{ar:`الناقل`,fr:`Le convoyeur`,en:`The conveyor`}],correct:0,
  hint:{ar:`vacuostat = حساس التفريغ`,fr:`vacuostat = vacuum switch`,en:`vacuostat = vacuum switch`},
  expl:{ar:`الـ vacuostat يؤكد تحقق الفراغ في الممصّة<br>الناتج: le vacuostat`,fr:`Le vacuostat confirme la présence du vide dans la ventouse<br>Résultat : le vacuostat`,en:`The vacuum switch confirms that vacuum has been reached in the suction cup<br>Result: the vacuostat`}},
 {q:{ar:`أين نربط الفعل عادة؟`,fr:`Où associe-t-on normalement une action ?`,en:`Where is an action normally associated?`},
  opts:[{ar:`بمرحلة`,fr:`À une étape`,en:`To a step`},{ar:`بانتقال`,fr:`À une transition`,en:`To a transition`},{ar:`بكابل`,fr:`À un câble`,en:`To a cable`}],correct:0,
  hint:{ar:`action = فعل`,fr:`action = action`,en:`action = action`},
  expl:{ar:`الفعل يُربط بالمرحلة — يوضح ماذا تفعل الآلة أثناء المرحلة<br>الناتج: à une étape`,fr:`Une action indique ce que la machine doit faire pendant une étape<br>Résultat : à une étape`,en:`An action describes what the machine must do during a step<br>Result: to a step`}}];

window.RAVQ6=[
 {q:{ar:`المنصة تصل إلى محطة التعبئة. أي مرحلة تتوافق مع هذه العملية؟`,fr:`La palette arrive au poste de remplissage. Quelle étape correspond à cette opération ?`,en:`The pallet arrives at the filling station. Which step matches this operation?`},
  opts:[{ar:`X1 – النقل`,fr:`X1 – Transfert`,en:`X1 – Transfer`},{ar:`X3 – العدّ`,fr:`X3 – Comptage`,en:`X3 – Counting`},{ar:`X7 – وضع الغطاء`,fr:`X7 – Pose bouchon`,en:`X7 – Cap placement`}],correct:0,
  hint:{ar:`transfert = نقل`,fr:`transfert = transfer`,en:`transfert = transfer`},
  expl:{ar:`وصول المنصة إلى المحطة هو نتيجة مرحلة النقل X1 – Transfert<br>الناتج: X1 – Transfert`,fr:`L'arrivée de la palette au poste est le résultat de l'étape de transfert X1<br>Résultat : X1 – Transfert`,en:`The pallet arriving at the station is the result of transfer step X1<br>Result: X1 – Transfert`}},
 {q:{ar:`أي حساس يمكنه تأكيد وجود الغطاء بالشفط؟`,fr:`Quel capteur peut confirmer la présence du bouchon par aspiration ?`,en:`Which sensor can confirm the cap is held by suction?`},
  opts:[{ar:`حساس التفريغ`,fr:`Le vacuostat`,en:`The vacuum switch`},{ar:`الحساس الحثّي`,fr:`Le capteur inductif`,en:`The inductive sensor`},{ar:`مقياس الضغط`,fr:`Le manomètre`,en:`The pressure gauge`}],correct:0,
  hint:{ar:`vide = تفريغ`,fr:`vide = vacuum`,en:`vide = vacuum`},
  expl:{ar:`الـ vacuostat يؤكد وجود الفراغ أي أن الغطاء ممسوك بالشفط<br>الناتج: le vacuostat`,fr:`Le vacuostat confirme le vide, donc que le bouchon est saisi par aspiration<br>Résultat : le vacuostat`,en:`The vacuum switch confirms vacuum, meaning the cap is held by suction<br>Result: the vacuostat`}},
 {q:{ar:`يجب على الآلة عدّ 10 أقراص. ما الشرط الذي يسمح بإنهاء العدّ؟`,fr:`La machine doit compter 10 comprimés. Quelle condition permet de terminer le comptage ?`,en:`The machine must count 10 tablets. Which condition ends the counting?`},
  opts:[{ar:`المنصة موجودة`,fr:`Palette présente`,en:`Pallet present`},{ar:`عدد الأقراص = 10`,fr:`Nombre de comprimés = 10`,en:`Tablet count = 10`},{ar:`المحرك متوقف`,fr:`Moteur arrêté`,en:`Motor stopped`}],correct:1,
  hint:{ar:`nombre = عدد`,fr:`nombre = count`,en:`nombre = count`},
  expl:{ar:`ينتهي العدّ عندما nombre de comprimés = 10 — تم الوصول إلى العدد المطلوب<br>الناتج: nombre de comprimés = 10`,fr:`Le comptage se termine quand le nombre de comprimés atteint 10<br>Résultat : nombre de comprimés = 10`,en:`Counting ends when the tablet count reaches 10<br>Result: tablet count = 10`}},
 {q:{ar:`أي عنصر ينفّذ أوامر GRAFCET؟`,fr:`Quel élément exécute les ordres du GRAFCET ?`,en:`Which element executes the GRAFCET orders?`},
  opts:[{ar:`المتحكم الصناعي`,fr:`L'API`,en:`The PLC`},{ar:`المنصة`,fr:`La palette`,en:`The pallet`},{ar:`القارورة`,fr:`Le flacon`,en:`The bottle`}],correct:0,
  hint:{ar:`API = متحكم صناعي`,fr:`API = PLC`,en:`API = PLC`},
  expl:{ar:`المتحكم الصناعي API ينفذ برنامج التحكم الموصوف بمخطط GRAFCET<br>الناتج: l'API`,fr:`L'API exécute le programme de commande décrit par le GRAFCET<br>Résultat : l'API`,en:`The PLC executes the control program described by the GRAFCET<br>Result: the PLC`}}];
})();
