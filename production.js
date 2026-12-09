// ===== PRODUCTION — machine RECYCLICC (leçons 29-41, trilingue) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;

window.viewProdMenu=function(){
  let html='';
  html+=`<div class="lesson" onclick="nav(viewRecyclicc,[],'♻️')">
   <div class="lt">♻️ ${T3('آلة RECYCLICC — الدرس الكامل','La machine RECYCLICC — leçon complète','The RECYCLICC machine — complete lesson')}</div>
   <div class="ls">${T3('13 درساً: الأجزاء • التشغيل • الإنتاج • السلامة — مع الصور والنطق','13 leçons : parties • conduite • production • sécurité — avec photos et audio','13 lessons: parts • operation • production • safety — with photos and audio')}</div></div>`;
  html+=`<div class="lesson" onclick="nav(startPropQuiz,['recy'],'♻️')">
   <div class="lt">🎯 ${T3('اختبار RECYCLICC — سؤال وجواب','Quiz RECYCLICC — questions/réponses','RECYCLICC quiz — Q&A')}</div>
   <div class="ls">12 ${T3('سؤالاً عن الأجزاء والتشغيل والسلامة بشروحات مفصلة','questions sur les parties, la conduite et la sécurité','questions on parts, operation and safety')}</div></div>`;
  show(html);
  fabVis(false);
};

window.viewRecyclicc=function(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const H2=(n,t)=>'<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.05rem;border-top:1px solid var(--line);padding-top:12px">'+n+' — '+t+'</div>';
  const card=c=>'<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">'+c+'</div>';
  const photo=(file,cap)=>'<div style="margin:12px 0;text-align:center"><img src="img/'+file+'" style="width:100%;max-width:340px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto" alt="'+cap+'"><div style="font-size:.78rem;color:var(--text2);margin-top:5px">📷 '+cap+'</div></div>';
  const ar=LANG==='ar', fr=LANG==='fr';
  let h='';

  h+=card(ar?'♻️ هذا الدرس الكامل يشرح آلة إعادة التدوير <b>RECYCLICC</b> التي تتدرب عليها في الورشة: أجزاؤها، تشغيلها، مراحل الإنتاج، الأعطاب، والسلامة — بالفرنسية والعربية والإنجليزية مع النطق والصور الحقيقية للآلة.':fr?'♻️ Cette leçon complète explique la machine de recyclage <b>RECYCLICC</b> utilisée à l’atelier : ses parties, sa conduite, les étapes de production, les pannes et la sécurité — en français, arabe et anglais, avec audio et photos réelles.':'♻️ This complete lesson explains the RECYCLICC recycling machine used in the workshop: its parts, operation, production stages, breakdowns and safety — in French, Arabic and English, with audio and real photos.');

  /* 29 — présentation */
  h+=H2('29','Présentation du système RECYCLICC');
  h+=card(tr("RECYCLICC est une machine de recyclage.","RECYCLICC هي آلة لإعادة التدوير.","RECYCLICC is a recycling machine.")
    +tr("Elle permet de broyer et de compresser les matériaux.","تسمح بفرم وضغط المواد.","It allows materials to be shredded and compressed.")
    +tr("Le produit final est une balle compactée.","المنتج النهائي هو كتلة مضغوطة.","The final product is a compacted bale."));
  h+=photo('recy-balles.jpg', ar?'المنتج النهائي: كتل مضغوطة (balles compactées)':'Produit fini : balles compactées');

  /* 30 — parties */
  h+=H2('30','Les parties de la machine');
  h+=card(tr("La trémie.","قادوس إدخال المواد.","The hopper.")
    +tr("Le broyeur.","آلة الفرم.","The shredder.")
    +tr("Le convoyeur.","السير الناقل.","The conveyor.")
    +tr("La presse.","المكبس.","The press.")
    +tr("Le bac de récupération.","حاوية التجميع.","The collection bin.")
    +tr("La vanne d'air comprimé.","صمام الهواء المضغوط.","The compressed-air valve.")
    +tr("Le vérin pneumatique.","الأسطوانة الهوائية.","The pneumatic cylinder.")
    +tr("Le moteur.","المحرك.","The motor."));
  h+=photo('recy-broyeur.jpg', ar?'آلة الفرم مع المحرك الأزرق (le broyeur et le moteur)':'Le broyeur et le moteur');
  h+=photo('recy-convoyeur.jpg', ar?'السير الناقل الطويل (le convoyeur)':'Le convoyeur');
  h+=photo('recy-convoyeur2.jpg', ar?'السير الناقل عن قرب مع علبة التوقف الطارئ':'Le convoyeur de près');

  /* 31 — tableau de commande */
  h+=H2('31','Le tableau de commande');
  h+=card(tr("L'interrupteur principal.","المفتاح الكهربائي الرئيسي.","The main switch.")
    +tr("Les trois interrupteurs de mise en service.","مفاتيح التشغيل الثلاثة.","The three commissioning switches.")
    +tr("La vanne d'air comprimé.","صمام الهواء المضغوط.","The compressed-air valve.")
    +tr("Le bouton d'arrêt d'urgence.","زر التوقف الطارئ.","The emergency stop button.")
    +tr("Le voyant lumineux.","ضوء المؤشر.","The indicator light.")
    +tr("Le pupitre de commande.","لوحة التحكم.","The control panel."));
  h+=photo('recy-armoire.jpg', ar?'خزانة التحكم الكاملة مع الشاشة (l’armoire de commande)':'L’armoire de commande');
  h+=photo('recy-commande.jpg', ar?'المفاتيح الثلاثة: COMPACTEUR وCONVOYEUR وBROYEUR + زر الطوارئ الأحمر':'Les 3 interrupteurs + arrêt d’urgence');

  /* 32 — mise en service */
  h+=H2('32','La mise en service');
  h+=card('<div style="font-weight:700;color:var(--gold);margin-bottom:6px">'+(ar?'⚠️ الترتيب مهم جداً في الامتحان — احفظ الخطوات بالترتيب:':'⚠️ L’ordre est très important à l’examen — retiens les étapes dans l’ordre :')+'</div>'
    +'<div style="counter-reset:step">'
    +tr("1. Mettre l'interrupteur principal en marche.","1. تشغيل المفتاح الرئيسي.","1. Turn on the main switch.")
    +tr("2. Mettre en service les trois interrupteurs.","2. تشغيل مفاتيح التشغيل الثلاثة.","2. Activate the three commissioning switches.")
    +tr("3. Ouvrir la vanne d'air comprimé.","3. فتح صمام الهواء المضغوط.","3. Open the compressed-air valve.")
    +tr("4. Effectuer l'initialisation manuelle.","4. إجراء التهيئة اليدوية.","4. Perform manual initialization.")
    +tr("5. Régler les paramètres automatiques.","5. ضبط الإعدادات الأوتوماتيكية.","5. Set the automatic parameters.")
    +'</div>');

  /* 33 — étapes de production */
  h+=H2('33','Les étapes de production');
  h+=card(tr("Introduire les matériaux dans la machine.","إدخال المواد إلى الآلة.","Feed the materials into the machine.")
    +tr("Démarrer le broyeur.","تشغيل آلة الفرم.","Start the shredder.")
    +tr("Les matériaux sont broyés.","يتم فرم المواد.","The materials are shredded.")
    +tr("Les matériaux passent à l'étape de compression.","تنتقل المواد إلى مرحلة الضغط.","The materials move to the compression stage.")
    +tr("Démarrer le cycle de la machine.","تشغيل دورة الآلة.","Start the machine cycle.")
    +tr("La machine produit des balles compactées.","تنتج الآلة كتلًا مضغوطة.","The machine produces compacted bales."));
  h+=photo('recy-cadenas.jpg', ar?'المواد المفرومة داخل الآلة — لاحظ القفل (cadenas) للحماية':'Matériaux broyés — cadenas de consignation');

  /* 34 — modes */
  h+=H2('34','Les modes de fonctionnement');
  h+=card(tr("Le mode manuel.","الوضع اليدوي.","Manual mode.")
    +tr("Le mode automatique.","الوضع الأوتوماتيكي.","Automatic mode.")
    +tr("La machine est en marche.","الآلة قيد التشغيل.","The machine is running.")
    +tr("La machine est à l'arrêt.","الآلة متوقفة.","The machine is stopped.")
    +tr("Le cycle est terminé.","انتهت دورة التشغيل.","The cycle is finished."));

  /* 35 — pannes */
  h+=H2('35','Les pannes et les problèmes');
  h+=card(tr("La pression d'air est insuffisante.","ضغط الهواء غير كافٍ.","The air pressure is insufficient.")
    +tr("La vanne d'air est fermée.","صمام الهواء مغلق.","The air valve is closed.")
    +tr("Le broyeur est bloqué.","آلة الفرم عالقة.","The shredder is jammed.")
    +tr("La presse ne fonctionne pas.","المكبس لا يعمل.","The press is not working.")
    +tr("Le cycle ne démarre pas.","دورة التشغيل لا تبدأ.","The cycle does not start.")
    +tr("Il y a un problème électrique.","توجد مشكلة كهربائية.","There is an electrical problem.")
    +tr("Il faut prévenir le responsable.","يجب إبلاغ المسؤول.","The supervisor must be informed."));

  /* 36 — sécurité EPI */
  h+=H2('36','La sécurité et les EPI');
  h+=card(tr("Porter les équipements de protection individuelle.","ارتداء معدات الوقاية الشخصية.","Wear personal protective equipment.")
    +tr("Ne jamais mettre les mains dans le broyeur.","ممنوع وضع اليدين داخل آلة الفرم.","Never put your hands inside the shredder.")
    +tr("Ne jamais retirer les protections de sécurité.","ممنوع إزالة وسائل الحماية.","Never remove safety guards.")
    +tr("Ne jamais intervenir lorsque la machine fonctionne.","ممنوع التدخل عندما تكون الآلة تعمل.","Never intervene while the machine is running.")
    +tr("En cas de danger, appuyer sur l'arrêt d'urgence.","عند وجود خطر، اضغط على زر التوقف الطارئ.","In case of danger, press the emergency stop.")
    +tr("Prévenir immédiatement le formateur.","إبلاغ المدرّب فوراً.","Inform the trainer immediately."));
  h+=photo('recy-securite.jpg', ar?'لوحة تعليمات السلامة المعلقة على الآلة':'Fiche sécurité de la machine');

  /* 37 — risques */
  h+=H2('37','Les risques professionnels');
  h+=card(tr("Le risque d'écrasement des mains.","خطر سحق اليدين.","Risk of hand crushing.")
    +tr("Le risque de coupure.","خطر الجروح.","Risk of cuts.")
    +tr("Le risque électrique.","الخطر الكهربائي.","Electrical hazard.")
    +tr("Le risque mécanique.","الخطر الميكانيكي.","Mechanical hazard.")
    +tr("Il faut respecter les consignes de sécurité.","يجب احترام تعليمات السلامة.","Safety instructions must be followed."));

  /* 38 — communication */
  h+=H2('38','Communication avec le responsable');
  h+=card(tr("La machine ne démarre pas.","الآلة لا تبدأ التشغيل.","The machine does not start.")
    +tr("J'ai remarqué un problème.","لاحظت وجود مشكلة.","I noticed a problem.")
    +tr("Il y a un bruit inhabituel.","يوجد صوت غير طبيعي.","There is an unusual noise.")
    +tr("Pouvez-vous vérifier la machine, s'il vous plaît ?","هل يمكنك فحص الآلة من فضلك؟","Could you check the machine, please?")
    +tr("Je préfère attendre vos instructions.","أفضل انتظار تعليماتك.","I prefer to wait for your instructions."));

  /* 39 — verbes */
  h+=H2('39','Les verbes importants');
  h+=card('<div style="display:grid;grid-template-columns:1fr 1fr;gap:2px 10px">'
    +[["Démarrer","تشغيل","to start"],["Arrêter","إيقاف","to stop"],["Broyer","فرم","to shred"],["Compresser","ضغط","to compress"],["Ouvrir","فتح","to open"],["Fermer","إغلاق","to close"],["Vérifier","فحص","to check"],["Signaler","إبلاغ","to report"]].map(v=>'<div>🇫🇷 <b>'+v[0]+'</b>'+spk(v[0],'fr')+'<br><span style="color:var(--text2);font-size:.82rem">🇸🇾 '+v[1]+' — 🇬🇧 '+v[2]+'</span></div>').join('')
    +'</div>');

  /* 40 — phrases au travail */
  h+=H2('40','Les phrases importantes au travail');
  h+=card(tr("Est-ce que la machine est prête ?","هل الآلة جاهزة؟","Is the machine ready?")
    +tr("Je vais vérifier les interrupteurs.","سأفحص المفاتيح.","I will check the switches.")
    +tr("L'air comprimé est disponible.","الهواء المضغوط متوفر.","Compressed air is available.")
    +tr("Le broyeur fonctionne normalement.","آلة الفرم تعمل بشكل طبيعي.","The shredder is working normally.")
    +tr("Le cycle est en cours.","دورة التشغيل جارية.","The cycle is in progress.")
    +tr("La production est terminée.","انتهى الإنتاج.","Production is finished."));

  /* 41 — questions examen */
  h+=H2('41','Les questions pour l’examen');
  const qa=[
   ["À quoi sert la machine RECYCLICC ?","Elle sert à broyer et à compresser les matériaux.","لفرم المواد وضغطها.","to shred and compress materials"],
   ["Quel est le produit final ?","Le produit final est une balle compactée.","كتلة مضغوطة.","a compacted bale"],
   ["Que faut-il faire avant le démarrage ?","Il faut mettre en service les interrupteurs et ouvrir la vanne d'air comprimé.","تشغيل المفاتيح وفتح صمام الهواء المضغوط.","activate the switches and open the air valve"],
   ["Que faire en cas de danger ?","Il faut appuyer sur l'arrêt d'urgence et prévenir le responsable.","الضغط على التوقف الطارئ وإبلاغ المسؤول.","press the emergency stop and inform the supervisor"],
   ["Peut-on mettre les mains dans le broyeur ?","Non, c'est strictement interdit.","لا، ممنوع تماماً.","No, strictly forbidden"]];
  h+=qa.map((x,i)=>card('<div style="font-weight:700;color:var(--gold)">'+(i+1)+'. '+x[0]+' '+spk(x[0],'fr')+'</div>'+tr(x[1],x[2],x[3]))).join('');

  show('<div style="padding:4px">'+h+'</div>');
};

/* ---- Quiz RECYCLICC — question/réponse ---- */
window.RECYQ=[
 {q:{ar:`ما وظيفة آلة RECYCLICC؟`,fr:`À quoi sert la machine RECYCLICC ?`,en:`What is the RECYCLICC machine used for?`},opts:["لفرم المواد وضغطها — Broyer et compresser","لغسل المواد — Laver les matériaux","لتخزين المواد — Stocker les matériaux"],correct:0,
  hint:{ar:`اسمها من RECYCLage`,fr:`son nom vient de RECYCLage`,en:`its name comes from RECYCLing`},
  expl:{ar:`آلة RECYCLICC آلة إعادة تدوير: تفرم المواد (broyer) ثم تضغطها (compresser) لتصبح كتلاً مضغوطة<br>الناتج: broyer et compresser — لا علاقة لها بالغسل أو التخزين`,fr:`RECYCLICC est une machine de recyclage : elle broie les matériaux puis les compresse en balles<br>Résultat : broyer et compresser — rien à voir avec laver ou stocker`,en:`RECYCLICC is a recycling machine: it shreds materials then compresses them into bales<br>Result: shred and compress — nothing to do with washing or storing`}},
 {q:{ar:`ما المنتج النهائي للآلة؟`,fr:`Quel est le produit final de la machine ?`,en:`What is the machine's final product?`},opts:["بودرة — De la poudre","كتلة مضغوطة — Une balle compactée","سائل — Un liquide"],correct:1,
  hint:{ar:`انظر صورة الكرتون في نهاية الخط`,fr:`regarde la photo du carton en fin de ligne`,en:`look at the box photo at the end of the line`},
  expl:{ar:`الخطوة 1: المواد تُفرم في الـ broyeur<br>الخطوة 2: تنتقل إلى الضغط compression<br>الخطوة 3: تخرج كتلة مضغوطة balle compactée<br>الناتج: une balle compactée — كما في صورة الكرتون`,fr:`Étape 1 : les matériaux sont broyés dans le broyeur<br>Étape 2 : ils passent à la compression<br>Étape 3 : ils sortent en balle compactée<br>Résultat : une balle compactée — comme sur la photo du carton`,en:`Step 1: materials are shredded in the shredder<br>Step 2: they move to compression<br>Step 3: they come out as a compacted bale<br>Result: a compacted bale — like in the box photo`}},
 {q:{ar:`ما اسم الجزء الذي يفرم المواد؟`,fr:`Comment s'appelle la partie qui broie les matériaux ?`,en:`What is the part that shreds materials called?`},opts:["Le convoyeur","Le broyeur","La trémie"],correct:1,
  hint:{ar:`من الفعل broyer = يفرم`,fr:`du verbe broyer`,en:`from the verb broyer (to shred)`},
  expl:{ar:`le broyeur = آلة الفرم — الجزء الأزرق مع المحرك في الصور<br>le convoyeur = السير الناقل ينقل ولا يفرم<br>la trémie = قادوس الإدخال فقط<br>الناتج: le broyeur`,fr:`le broyeur = la partie qui broie — la partie bleue avec le moteur sur les photos<br>le convoyeur transporte, il ne broie pas<br>la trémie sert seulement à introduire<br>Résultat : le broyeur`,en:`le broyeur = the shredding part — the blue part with the motor in the photos<br>le convoyeur transports, it doesn't shred<br>la trémie is only for feeding<br>Result: le broyeur`}},
 {q:{ar:`ما وظيفة le convoyeur؟`,fr:`Quelle est la fonction du convoyeur ?`,en:`What is the conveyor's function?`},opts:["نقل المواد — Transporter les matériaux","ضغط المواد — Compresser","قطع المواد — Couper"],correct:0,
  hint:{ar:`سير ناقل طويل كما في الصور`,fr:`long tapis comme sur les photos`,en:`long belt like in the photos`},
  expl:{ar:`السير الناقل convoyeur ينقل المواد من مرحلة إلى أخرى — الصور تظهره طويلاً بجوانب شفافة<br>الناتج: transporter les matériaux`,fr:`le convoyeur transporte les matériaux d'une étape à l'autre — les photos le montrent long avec des parois transparentes<br>Résultat : transporter les matériaux`,en:`the conveyor moves materials from one stage to another — the photos show it long with transparent sides<br>Result: transporting materials`}},
 {q:{ar:`ما أول خطوة في mise en service؟`,fr:`Quelle est la première étape de la mise en service ?`,en:`What is the first commissioning step?`},opts:["فتح صمام الهواء","تشغيل المفتاح الرئيسي — L'interrupteur principal","تشغيل المفاتيح الثلاثة"],correct:1,
  hint:{ar:`الكهرباء أولاً قبل كل شيء`,fr:`l'électricité d'abord, avant tout`,en:`electricity first, before everything`},
  expl:{ar:`الترتيب الصحيح للامتحان:<br>1️⃣ interrupteur principal — المفتاح الرئيسي<br>2️⃣ les 3 interrupteurs — المفاتيح الثلاثة<br>3️⃣ vanne d'air comprimé — صمام الهواء<br>4️⃣ initialisation manuelle<br>5️⃣ paramètres automatiques<br>الناتج: المفتاح الرئيسي أولاً`,fr:`L'ordre correct pour l'examen :<br>1️⃣ interrupteur principal<br>2️⃣ les 3 interrupteurs<br>3️⃣ vanne d'air comprimé<br>4️⃣ initialisation manuelle<br>5️⃣ paramètres automatiques<br>Résultat : l'interrupteur principal d'abord`,en:`Correct exam order:<br>1️⃣ main switch<br>2️⃣ the 3 switches<br>3️⃣ compressed-air valve<br>4️⃣ manual initialization<br>5️⃣ automatic parameters<br>Result: the main switch first`}},
 {q:{ar:`ماذا نفتح بعد تشغيل المفاتيح الثلاثة؟`,fr:`Qu'ouvre-t-on après avoir activé les trois interrupteurs ?`,en:`What do we open after activating the three switches?`},opts:["الباب — La porte","صمام الهواء المضغوط — La vanne d'air comprimé","النافذة — La fenêtre"],correct:1,
  hint:{ar:`الآلة تعمل بالهواء المضغوط`,fr:`la machine fonctionne à l'air comprimé`,en:`the machine runs on compressed air`},
  expl:{ar:`الخطوة 3 في التشغيل: ouvrir la vanne d'air comprimé<br>لأن الأسطوانة الهوائية vérin pneumatique تحتاج هواءً مضغوطاً لتعمل<br>بدون هواء: «la pression d'air est insuffisante» — عطل شائع<br>الناتج: la vanne d'air comprimé`,fr:`Étape 3 de la mise en service : ouvrir la vanne d'air comprimé<br>car le vérin pneumatique a besoin d'air comprimé pour fonctionner<br>sans air : « la pression d'air est insuffisante » — panne fréquente<br>Résultat : la vanne d'air comprimé`,en:`Step 3 of commissioning: open the compressed-air valve<br>because the pneumatic cylinder needs compressed air to work<br>without air: "air pressure is insufficient" — common breakdown<br>Result: the compressed-air valve`}},
 {q:{ar:`ماذا تفعل عند وجود خطر؟`,fr:`Que faut-il faire en cas de danger ?`,en:`What must you do in case of danger?`},opts:["أهرب بعيداً — Courir","أضغط زر التوقف الطارئ — L'arrêt d'urgence","أكمل العمل — Continuer"],correct:1,
  hint:{ar:`الزر الأحمر الكبير في الصور`,fr:`le gros bouton rouge sur les photos`,en:`the big red button in the photos`},
  expl:{ar:`عند الخطر: appuyer sur l'arrêt d'urgence — الزر الأحمر الكبير الظاهر في صورة لوحة التحكم<br>ثم: prévenir le responsable — إبلاغ المسؤول<br>هذه أهم إجابة في امتحان السلامة<br>الناتج: l'arrêt d'urgence`,fr:`En cas de danger : appuyer sur l'arrêt d'urgence — le gros bouton rouge visible sur la photo du tableau<br>puis : prévenir le responsable<br>c'est la réponse la plus importante à l'examen de sécurité<br>Résultat : l'arrêt d'urgence`,en:`In case of danger: press the emergency stop — the big red button visible in the control panel photo<br>then: inform the supervisor<br>this is the most important answer in the safety exam<br>Result: the emergency stop`}},
 {q:{ar:`هل يمكن وضع اليدين في الـ broyeur؟`,fr:`Peut-on mettre les mains dans le broyeur ?`,en:`Can you put your hands in the shredder?`},opts:["نعم بقفازات — Oui avec gants","نعم إذا كانت بطيئة — Oui si lent","لا، ممنوع تماماً — Non, strictement interdit"],correct:2,
  hint:{ar:`خطر سحق اليدين`,fr:`risque d'écrasement des mains`,en:`risk of hand crushing`},
  expl:{ar:`ممنوع تماماً strictement interdit — حتى بالقفازات وحتى لو كانت الآلة بطيئة<br>الخطر: écrasement des mains — سحق اليدين<br>القاعدة الذهبية: ne jamais intervenir lorsque la machine fonctionne<br>الناتج: non, strictement interdit`,fr:`strictement interdit — même avec des gants et même si la machine est lente<br>le risque : écrasement des mains<br>la règle d'or : ne jamais intervenir lorsque la machine fonctionne<br>Résultat : non, strictement interdit`,en:`strictly forbidden — even with gloves and even if the machine is slow<br>the risk: hand crushing<br>the golden rule: never intervene while the machine is running<br>Result: no, strictly forbidden`}},
 {q:{ar:`الآلة لا تبدأ والهواء ضعيف — ما المشكلة المحتملة؟`,fr:`La machine ne démarre pas et l'air est faible — quelle est la panne probable ?`,en:`The machine won't start and air is weak — what's the likely breakdown?`},opts:["La vanne d'air est fermée","Le moteur cassé","Il manque de carton"],correct:0,
  hint:{ar:`تحقق من الصمام أولاً`,fr:`vérifie la vanne d'abord`,en:`check the valve first`},
  expl:{ar:`أشهر عطل: la vanne d'air est fermée أو la pression d'air est insuffisante<br>الحل: فتح الصمام والتحقق من ضغط الهواء<br>إن استمر العطل: prévenir le responsable — لا تصلحها بنفسك<br>الناتج: la vanne d'air est fermée`,fr:`panne la plus fréquente : la vanne d'air est fermée ou la pression d'air est insuffisante<br>la solution : ouvrir la vanne et vérifier la pression<br>si la panne continue : prévenir le responsable — ne répare pas toi-même<br>Résultat : la vanne d'air fermée`,en:`most common breakdown: the air valve is closed or air pressure is insufficient<br>the fix: open the valve and check the pressure<br>if it continues: inform the supervisor — don't repair it yourself<br>Result: the air valve is closed`}},
 {q:{ar:`سمعت صوتاً غير طبيعي في الآلة — ماذا تقول للمسؤول؟`,fr:`Vous entendez un bruit inhabituel — que dites-vous au responsable ?`,en:`You hear an unusual noise — what do you tell the supervisor?`},opts:["Il y a un bruit inhabituel","La machine est belle","Je suis fatigué"],correct:0,
  hint:{ar:`bruit = صوت`,fr:`bruit = son`,en:`bruit = noise`},
  expl:{ar:`الجملة الجاهزة للعمل: «Il y a un bruit inhabituel»<br>bruit = صوت • inhabituel = غير طبيعي<br>يمكن إضافة: «Pouvez-vous vérifier la machine, s'il vous plaît ?»<br>الناتج: il y a un bruit inhabituel`,fr:`la phrase toute faite pour le travail : « Il y a un bruit inhabituel »<br>bruit = son • inhabituel = pas normal<br>on peut ajouter : « Pouvez-vous vérifier la machine, s'il vous plaît ? »<br>Résultat : il y a un bruit inhabituel`,en:`the ready-made work phrase: "Il y a un bruit inhabituel"<br>bruit = noise • inhabituel = unusual<br>you can add: "Could you check the machine, please?"<br>Result: there is an unusual noise`}},
 {q:{ar:`ما معنى EPI؟`,fr:`Que signifie EPI ?`,en:`What does EPI mean?`},opts:["معدات الوقاية الشخصية — Équipements de protection individuelle","آلة كهربائية — Machine électrique","مفتاح طوارئ — Bouton d'urgence"],correct:0,
  hint:{ar:`ما يرتديه العامل في صورة التعليمات`,fr:`ce que porte l'ouvrier sur la fiche`,en:`what the worker wears in the instruction sheet`},
  expl:{ar:`EPI = Équipements de Protection Individuelle — معدات الوقاية الشخصية<br>مثل: القفازات والخوذة والنظارات ولباس العمل الظاهر في صورة لوحة السلامة<br>القاعدة: porter les EPI قبل العمل دائماً<br>الناتج: équipements de protection individuelle`,fr:`EPI = Équipements de Protection Individuelle<br>par exemple : gants, casque, lunettes et tenue de travail visibles sur la fiche sécurité<br>la règle : porter les EPI avant le travail, toujours<br>Résultat : équipements de protection individuelle`,en:`EPI = Personal Protective Equipment<br>for example: gloves, helmet, goggles and workwear shown in the safety sheet<br>the rule: always wear PPE before working<br>Result: personal protective equipment`}},
 {q:{ar:`متى يمكن التدخل في الآلة؟`,fr:`Quand peut-on intervenir sur la machine ?`,en:`When can you intervene on the machine?`},opts:["وهي تعمل — En marche","وهي متوقفة تماماً — À l'arrêt complet","أثناء الدورة — Pendant le cycle"],correct:1,
  hint:{ar:`ne jamais intervenir lorsque la machine fonctionne`,fr:`jamais quand elle fonctionne`,en:`never when it's running`},
  expl:{ar:`القاعدة: ne jamais intervenir lorsque la machine fonctionne<br>التدخل فقط عندما: la machine est à l'arrêt<br>ولاحظ في الصور القفل cadenas — قفل الحماية يمنع التشغيل أثناء التدخل<br>الناتج: à l'arrêt complet`,fr:`la règle : ne jamais intervenir lorsque la machine fonctionne<br>on intervient seulement quand : la machine est à l'arrêt<br>et remarque le cadenas sur les photos — le cadenas empêche le démarrage pendant l'intervention<br>Résultat : à l'arrêt complet`,en:`the rule: never intervene while the machine is running<br>you only intervene when: the machine is fully stopped<br>and notice the padlock in the photos — the padlock prevents start-up during intervention<br>Result: at a complete stop`}},
];

})();
