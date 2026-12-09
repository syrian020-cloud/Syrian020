// ===== RECYCLICC 1 — parties 2 et 3 =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
function mk(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const voc=(fr,ar,en)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.82rem">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const H2=(t)=>'<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">'+t+'</div>';
  const sub=(t)=>'<div dir="ltr" style="text-align:left;margin:8px 0 2px;font-size:.9rem;font-weight:700;color:#7dd3fc">'+t+'</div>';
  const note=(ar)=>'<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">'+ar+'</div>';
  const photo=(file)=>'<div style="margin:12px 0;text-align:center"><img src="img/'+file+'" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>';
  const photos=(files)=>'<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0">'+files.map(f=>'<img src="img/'+f+'" style="width:31%;min-width:100px;border-radius:10px;border:1px solid var(--line)">').join('')+'</div>';
  const fin=(h)=>{ show('<div style="padding:4px">'+h+'</div>'); };
  return {tr,voc,H2,sub,note,photo,photos,fin};
}

window.viewRecy2=function(){
  const {tr,voc,H2,sub,note,photo,photos,fin}=mk();
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">♻️ <b>RECYCLICC 1 – Partie 2 : Les composants, le fonctionnement et le dépannage</b></div>';
  h+=H2('1. Les composants de la machine – مكوّنات الآلة');
  h+=photos(['rc2-line.jpg','rc2-structure.jpg','rc2-crush.jpg']);
  const comps=[
   ['Le broyeur','المفرمة','réduit les matières en petits morceaux.','تحوّل المواد إلى قطع صغيرة.','reduces materials into small pieces.'],
   ['La trémie','قادوس التغذية','permet d\'introduire et de stocker temporairement la matière.','يسمح بإدخال المواد وتخزينها مؤقتاً.','allows material to be fed and temporarily stored.'],
   ['La vis sans fin','البريمة الناقلة','transporte la matière à l\'intérieur du système.','تنقل المواد داخل النظام.','moves the material through the system.'],
   ['Le système de compression','نظام الضغط','compacte la matière pour former des briquettes.','يضغط المواد لتشكيل قوالب البريكيت.','compacts the material to form briquettes.'],
   ['Le convoyeur','الناقل','transporte le produit d\'un poste à un autre.','ينقل المنتج من محطة إلى أخرى.','transports the product from one station to another.'],
   ['Le pupitre de commande','لوحة التحكم','permet de piloter la machine.','تسمح بالتحكم في الآلة.','allows the operator to control the machine.'],
   ['L\'interrupteur principal','المفتاح الرئيسي','permet d\'alimenter électriquement le système.','يسمح بتغذية النظام بالكهرباء.','supplies electrical power to the system.'],
   ['La vanne d\'air comprimé','صمام الهواء المضغوط','permet de commander l\'alimentation en air comprimé.','يتحكم في إمداد الآلة بالهواء المضغوط.','controls the compressed-air supply.']];
  comps.forEach((c,i)=>{
    h+=sub((i+1)+'. '+c[0]+' – '+c[1]);
    h+=tr(c[0]+' '+c[2], c[0]+' '+c[3], 'The '+c[0].replace(/^(Le|La|L')\s*/i,'').toLowerCase()+' '+c[4]);
  });
  h+=H2('2. Le fonctionnement du système – طريقة عمل النظام');
  h+=photo('rc2-cycle.jpg');
  h+=note('احفظ هذا التسلسل لفهم دورة الإنتاج:');
  h+=sub('Étape 1 – L\'alimentation');
  h+=tr("J'introduis la matière première dans la trémie.","أُدخل المادة الأولية إلى القادوس.","I feed the raw material into the hopper.");
  h+=sub('Étape 2 – Le broyage');
  h+=tr("Le broyeur réduit la matière en petits morceaux.","المفرمة تقلّل حجم المادة إلى قطع صغيرة.","The shredder reduces the material into small pieces.");
  h+=sub('Étape 3 – Le transport');
  h+=tr("La matière est transportée vers le système de traitement.","تُنقل المادة إلى نظام المعالجة.","The material is transported to the processing system.");
  h+=sub('Étape 4 – La compression');
  h+=tr("La matière est comprimée pour former des briquettes.","يتم ضغط المادة لتشكيل قوالب البريكيت.","The material is compressed to form briquettes.");
  h+=sub('Étape 5 – La sortie');
  h+=tr("Les briquettes sortent de la machine.","تخرج قوالب البريكيت من الآلة.","The briquettes come out of the machine.");
  h+=note('ملاحظة: هذا وصف وظيفي عام لخط إعادة التدوير؛ يجب مطابقة ترتيب المحطات مع الآلة الموجودة فعلياً في ورشتك.');
  h+=H2('3. Les commandes de la machine – أوامر التحكم');
  h+=voc("Marche","تشغيل","Start");
  h+=voc("Arrêt","إيقاف","Stop");
  h+=voc("Initialisation","التهيئة الأولية","Initialization");
  h+=voc("Mode manuel","الوضع اليدوي","Manual mode");
  h+=voc("Mode automatique","الوضع الآلي","Automatic mode");
  h+=voc("Départ cycle","بدء دورة التشغيل","Cycle start");
  h+=voc("Acquittement du défaut","تأكيد استلام العطل","Fault acknowledgement");
  h+=voc("Arrêt d'urgence","إيقاف الطوارئ","Emergency stop");
  h+=H2('4. Les pannes possibles – الأعطال المحتملة');
  h+=sub('1. Le broyeur ne démarre pas.');
  h+=tr("Je vérifie les messages de défaut et les conditions de sécurité. Je préviens le responsable.","أتحقق من رسائل الأعطال وشروط السلامة، وأبلغ المسؤول.","I check the fault messages and safety conditions. I inform the supervisor.");
  h+=sub('2. La matière ne descend pas dans la trémie.');
  h+=tr("Je signale un éventuel blocage et je respecte la procédure de mise en sécurité.","أبلغ عن احتمال وجود انسداد وأتبع إجراءات تأمين الآلة.","I report a possible blockage and follow the machine isolation procedure.");
  h+=sub('3. Le convoyeur ne fonctionne pas.');
  h+=tr("Je vérifie les informations affichées sur l'IHM et je signale le défaut.","أتحقق من المعلومات الظاهرة على الشاشة وأبلغ عن العطل.","I check the information displayed on the HMI and report the fault.");
  h+=sub('4. Les briquettes sont trop courtes.');
  h+=tr("Je contrôle la longueur du produit et je préviens l'enseignant avant toute modification des paramètres.","أفحص طول المنتج وأبلغ الأستاذ قبل تغيير أي إعدادات.","I check the product length and inform the instructor before changing any settings.");
  h+=sub('5. La machine affiche une alarme.');
  h+=tr("Je lis le message d'alarme et je recherche la cause avec l'aide de l'enseignant.","أقرأ رسالة الإنذار وأبحث عن السبب بمساعدة الأستاذ.","I read the alarm message and investigate the cause with the instructor's help.");
  h+=H2('5. Le contrôle qualité – مراقبة الجودة');
  h+=photos(['rc2-q1.jpg','rc2-q2.jpg','rc2-q3.jpg','rc2-q4.jpg','rc2-q5.jpg','rc2-q6.jpg','rc2-q7.jpg','rc2-q8.jpg','rc2-q9.jpg']);
  h+=sub('Les critères de contrôle – معايير الفحص');
  h+=voc("La fermeté","التماسك والصلابة","Firmness");
  h+=voc("L'aspect visuel","المظهر الخارجي","Visual appearance");
  h+=voc("La longueur","الطول","Length");
  h+=tr("Je prélève un échantillon de briquettes selon la fréquence indiquée.","آخذ عينة من البريكيت وفق التوقيت المحدد.","I take a briquette sample according to the specified frequency.");
  h+=tr("Je mesure la longueur à l'aide d'un instrument adapté.","أقيس الطول باستخدام أداة قياس مناسبة.","I measure the length using a suitable measuring instrument.");
  h+=tr("Je note les résultats sur la fiche de contrôle.","أسجل النتائج في بطاقة الفحص.","I record the results on the inspection sheet.");
  h+=H2('6. Questions et réponses – أسئلة الأستاذ');
  const qa=[
   ["Quel est le rôle du broyeur ?","Il réduit la matière en petits morceaux."],
   ["À quoi sert la trémie ?","Elle permet d'alimenter la machine en matière première."],
   ["Quel est le rôle de la vis sans fin ?","Elle transporte la matière dans le système."],
   ["Quel est le rôle du système de compression ?","Il compacte la matière pour former des briquettes."],
   ["Quel est le produit fini ?","Ce sont les briquettes."],
   ["Quels sont les critères de contrôle ?","La fermeté, l'aspect visuel et la longueur."],
   ["Que signifie une non-conformité ?","Cela signifie que le produit ne respecte pas un critère demandé."],
   ["Que faites-vous si une briquette est non conforme ?","Je l'écarte, je note le résultat et je préviens l'enseignant."],
   ["Pourquoi utilise-t-on le mode manuel ?","Pour effectuer certaines opérations individuelles autorisées et vérifier le fonctionnement du système."],
   ["Pourquoi utilise-t-on le mode automatique ?","Pour exécuter automatiquement le cycle programmé."]];
  qa.forEach((x,i)=>{
    h+='<div style="margin:8px 0;padding:8px 10px;background:rgba(255,255,255,.03);border-radius:9px"><div dir="ltr" style="font-weight:700;color:#7dd3fc;font-size:.88rem">'+(i+1)+'. '+x[0]+'</div><div dir="ltr" style="font-size:.86rem;margin-top:3px">✅ '+x[1]+'</div></div>';
  });
  h+=note('اختبر نفسك من القائمة: 🎯 اختبار RECYCLICC الجزء 2');
  fin(h);
};

window.viewRecy3=function(){
  const {tr,voc,H2,sub,note,photo,photos,fin}=mk();
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">🎛️ <b>RECYCLICC 1 – Partie 3 : Le pupitre de commande et les boutons</b></div>';
  h+=photos(['rc3-panel.jpg','rc3-hmi.jpg']);
  h+=H2('1. Le pupitre de commande – لوحة التحكم');
  h+=tr("Le pupitre de commande permet de contrôler et de commander la machine.","لوحة التحكم تسمح بمراقبة الآلة والتحكم بها.","The control panel allows the operator to monitor and control the machine.");
  h+=tr("Il permet de démarrer, d'arrêter et de surveiller le fonctionnement du système.","يسمح بتشغيل النظام وإيقافه ومراقبة عمله.","It allows the operator to start, stop and monitor the system.");
  h+=H2('2. Les boutons et les interrupteurs – الأزرار والمفاتيح');
  const btns=[
   ['rc3-isolator.jpg',"L'interrupteur principal","Il permet de mettre le système sous tension.","يسمح بتوصيل التغذية الكهربائية للنظام.","Main power switch."],
   ['rc3-start.jpg',"Le bouton Marche","Il permet de lancer une fonction ou un équipement selon la commande prévue.","يسمح بتشغيل وظيفة أو جزء من الآلة حسب الأمر المبرمج.","Start button."],
   ['rc3-stop.jpg',"Le bouton Arrêt","Il permet d'arrêter le fonctionnement normal.","يسمح بإيقاف التشغيل العادي.","Stop button."],
   ['rc3-estop.jpg',"L'arrêt d'urgence (AU)","Il permet d'arrêter rapidement la machine en cas de danger.","يسمح بإيقاف الآلة عند وجود خطر.","Emergency stop."],
   ['rc3-selector.jpg',"Le sélecteur MANU / AUTO","Il permet de sélectionner le mode manuel ou automatique.","يسمح باختيار الوضع اليدوي أو الآلي.","Manual / Automatic selector."],
   ['rc3-reset.jpg',"Le bouton Réarmement / Acquittement","Il permet d'acquitter un défaut lorsque sa cause a été traitée et que les conditions le permettent.","يسمح بتأكيد معالجة العطل عندما يكون سببه قد عولج وتسمح شروط السلامة بذلك.","Reset / Acknowledgement button."]];
  btns.forEach((b,i)=>{
    h+=sub((i+1)+'. '+b[1]);
    h+=photo(b[0]);
    h+=tr(b[2],b[3],b[4]);
  });
  h+='<div style="background:rgba(239,68,68,.12);border:1px solid rgba(239,68,68,.4);border-radius:10px;padding:9px 11px;margin:10px 0;font-size:.85rem" dir="rtl">⚠️ مهم جداً: زر Arrêt d\'urgence ليس زر الإيقاف العادي. لا تستخدمه لإيقاف الإنتاج بشكل روتيني، ولا تعِد تشغيل الآلة قبل التأكد من إزالة الخطر واتباع تعليمات الأستاذ.</div>';
  h+=H2('3. Les commandes pneumatiques – أوامر الهواء المضغوط');
  h+=photos(['rc3-pn1.jpg','rc3-pn2.jpg','rc3-pn3.jpg','rc3-pn4.jpg','rc3-pn5.jpg','rc3-pn6.jpg','rc3-pn7.jpg']);
  h+=sub("La vanne d'air comprimé – صمام الهواء المضغوط");
  h+=tr("Elle permet d'ouvrir ou de fermer l'alimentation en air comprimé.","تسمح بفتح أو إغلاق إمداد الهواء المضغوط.","It opens or closes the compressed-air supply.");
  h+=sub('Le manomètre – مقياس الضغط');
  h+=tr("Il indique la pression de l'air comprimé.","يوضح ضغط الهواء المضغوط.","It indicates compressed-air pressure.");
  h+=sub('Le vérin pneumatique – الأسطوانة الهوائية');
  h+=tr("Il transforme l'énergie pneumatique en mouvement mécanique.","يحوّل طاقة الهواء المضغوط إلى حركة ميكانيكية.","It converts pneumatic energy into mechanical movement.");
  h+=H2("4. L'écran IHM – شاشة واجهة الإنسان والآلة");
  h+=photo('rc3-ihm.jpg');
  h+=tr("IHM = Interface Homme-Machine. L'IHM permet à l'opérateur de visualiser les informations et de commander certaines fonctions de la machine.","شاشة الواجهة تسمح للعامل بمشاهدة المعلومات والتحكم ببعض وظائف الآلة.","The HMI allows the operator to view information and control certain machine functions.");
  h+=note('المفردات الموجودة على الشاشة:');
  h+=voc("État de la machine","حالة الآلة","Machine state");
  h+=voc("Mode manuel","الوضع اليدوي","Manual mode");
  h+=voc("Mode automatique","الوضع الآلي","Automatic mode");
  h+=voc("Paramètres","الإعدادات","Settings");
  h+=voc("Alarmes","الإنذارات","Alarms");
  h+=voc("Défauts","الأعطال","Faults");
  h+=voc("Compteur de production","عداد الإنتاج","Production counter");
  h+=voc("Temps de cycle","زمن الدورة","Cycle time");
  h+=voc("Longueur de briquette","طول قالب البريكيت","Briquette length");
  h+=voc("Acquittement","تأكيد استلام الإنذار","Acknowledgement");
  h+=H2('5. Les voyants lumineux – المصابيح الإشارية');
  h+=photo('rc3-tower.jpg');
  h+=tr("Voyant vert : fonctionnement normal, selon la configuration.","الضوء الأخضر: تشغيل طبيعي حسب برمجة الآلة.","Green light: normal operation, depending on configuration.");
  h+=tr("Voyant orange : avertissement ou attention.","الضوء البرتقالي: تحذير أو تنبيه.","Amber light: warning or attention.");
  h+=tr("Voyant rouge : défaut ou situation nécessitant une intervention.","الضوء الأحمر: عطل أو حالة تتطلب التدخل.","Red light: fault or condition requiring attention.");
  h+=note('هذه دلالات شائعة، ويجب التأكد من معنى كل ضوء في دليل الآلة.');
  h+=H2('6. Phrases à utiliser devant le professeur – جمل أمام الأستاذ');
  h+=tr("Voici le pupitre de commande de RECYCLICC 1.","هذه لوحة التحكم الخاصة بآلة RECYCLICC 1.","This is the control panel of RECYCLICC 1.");
  h+=tr("Je vérifie l'état de la machine avant le démarrage.","أتحقق من حالة الآلة قبل التشغيل.","I check the machine's condition before starting.");
  h+=tr("Je vérifie les messages affichés sur l'écran IHM.","أتحقق من الرسائل الظاهرة على شاشة التحكم.","I check the messages displayed on the HMI.");
  h+=tr("Je signale toute anomalie à l'enseignant.","أبلغ الأستاذ عن أي حالة غير طبيعية.","I report any abnormal condition to the instructor.");
  h+=note('اختبر نفسك من القائمة: 🎯 اختبار RECYCLICC الجزء 3');
  fin(h);
};

function jq(q,correct,wrong1,wrong2,expl){
  const opts=[correct,wrong1,wrong2].map(t=>({ar:t,fr:t,en:t}));
  return {q:{ar:q,fr:q,en:q},opts:opts,correct:0,hint:{ar:'🎧',fr:'🎧',en:'🎧'},expl:{ar:expl,fr:expl,en:expl}};
}
window.RECY2Q=[
 jq("Quel est le rôle de la trémie ?","Alimenter la machine en matière","Transporter les briquettes","Mesurer la longueur","La trémie permet d'alimenter la machine en matière première."),
 jq("Quel est le rôle du broyeur ?","Réduire la matière en morceaux","Contrôler la qualité","Mesurer la pression","Le broyeur réduit la matière en petits morceaux."),
 jq("Que signifie MOE ?","Matière d'Œuvre d'Entrée","Matière d'Œuvre de Sortie","Mode Opératoire Électrique","MOE = Matière d'Œuvre d'Entrée — la matière qui entre dans la machine."),
 jq("Quels sont les trois critères de contrôle ?","Fermeté, aspect visuel, longueur","Poids, couleur, température","Vitesse, pression, bruit","Les critères de contrôle sont la fermeté, l'aspect visuel et la longueur."),
 jq("Que faites-vous si le produit est non conforme ?","Je l'écarte et je préviens l'enseignant","Je le mélange avec les autres","Je modifie les paramètres seul","Un produit non conforme doit être écarté et signalé à l'enseignant.")];
window.RECY3Q=[
 jq("Que signifie IHM ?","Interface Homme-Machine","Installation Hydraulique Manuelle","Interrupteur Haute Machine","IHM = Interface Homme-Machine — l'écran de dialogue entre l'opérateur et la machine."),
 jq("Quel appareil indique la pression ?","Le manomètre","Le convoyeur","La trémie","Le manomètre indique la pression de l'air comprimé."),
 jq("Quel est le rôle du vérin pneumatique ?","Transformer l'air comprimé en mouvement","Mesurer la longueur","Afficher une alarme","Le vérin pneumatique transforme l'énergie de l'air comprimé en mouvement mécanique."),
 jq("Quelle est la différence entre Arrêt et Arrêt d'urgence ?","L'arrêt d'urgence sert en cas de danger","Aucune différence","L'arrêt normal sert uniquement en cas de danger","L'arrêt est une commande normale ; l'arrêt d'urgence sert uniquement en cas de danger."),
 jq("Que signifie le mode AUTO ?","Fonctionnement automatique","Fonctionnement manuel","Machine hors tension","Le mode AUTO est le fonctionnement automatique du cycle programmé.")];
// shuffle options per question while tracking correct
[window.RECY2Q,window.RECY3Q].forEach(bank=>{
  bank.forEach(q=>{
    const correctOpt=q.opts[0];
    for(let i=q.opts.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=q.opts[i]; q.opts[i]=q.opts[j]; q.opts[j]=t; }
    q.correct=q.opts.indexOf(correctOpt);
  });
});
})();
