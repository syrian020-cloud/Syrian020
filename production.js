// ===== PRODUCTION — machine RECYCLICC (leçons 29-41, trilingue) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;

window.viewProdMenu=function(){
  let html='';
  html+=`<div class="lesson" onclick="nav(viewRecyclicc,[],'♻️')">
   <div class="lt">♻️ ${T3('آلة RECYCLICC — الدرس الكامل','La machine RECYCLICC — leçon complète','The RECYCLICC machine — complete lesson')}</div>
   <div class="ls">${T3('13 درساً: الأجزاء • التشغيل • الإنتاج • السلامة — مع الصور والنطق','13 leçons : parties • conduite • production • sécurité — avec photos et audio','13 lessons: parts • operation • production • safety — with photos and audio')}</div></div>`;
  show(html);
  fabVis(false);
};

window.viewRecyclicc=function(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:4px 0">🇫🇷 <span dir="ltr">'+fr+'</span>'+spk(fr,'fr')+'<br><span style="color:var(--text2);font-size:.85rem">🇸🇾 <span dir="rtl">'+ar+'</span>'+spk(ar,'ar')+' &nbsp;🇬🇧 <span dir="ltr">'+en+'</span>'+spk(en,'en')+'</span></div>';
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
})();
