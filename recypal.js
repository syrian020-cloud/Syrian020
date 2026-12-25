// ===== RECYCLICC questions prof + PALETTICC TP =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
function mk(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const voc=(fr,ar,en)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.82rem">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const H2=(t)=>'<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">'+t+'</div>';
  const sub=(t)=>'<div dir="ltr" style="text-align:left;margin:8px 0 2px;font-size:.9rem;font-weight:700;color:#7dd3fc">'+t+'</div>';
  const note=(ar)=>'<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">'+ar+'</div>';
  const photo=(f)=>'<div style="margin:12px 0;text-align:center"><img src="img/'+f+'" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>';
  const photos=(fs)=>'<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:10px 0">'+fs.map(f=>'<img src="img/'+f+'" style="width:31%;min-width:100px;border-radius:10px;border:1px solid var(--line)">').join('')+'</div>';
  const qa=(n,q,fr,ar,en)=>'<div style="margin:8px 0;padding:8px 10px;background:rgba(255,255,255,.03);border-radius:9px"><div dir="ltr" style="font-weight:700;color:#7dd3fc;font-size:.88rem">'+n+'. '+q+'</div>'+tr(fr,ar,en)+'</div>';
  return {tr,voc,H2,sub,note,photo,photos,qa,fin:(h)=>{show('<div style="padding:4px">'+h+'</div>');}};
}
function jq(q,correct,wrong1,wrong2,expl){
  const opts=[correct,wrong1,wrong2].map(t=>({ar:t,fr:t,en:t}));
  const correctOpt=opts[0];
  for(let i=opts.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=opts[i]; opts[i]=opts[j]; opts[j]=t; }
  return {q:{ar:q,fr:q,en:q},opts:opts,correct:opts.indexOf(correctOpt),hint:{ar:'🎧',fr:'🎧',en:'🎧'},expl:{ar:expl,fr:expl,en:expl}};
}

window.viewRecyProf=function(){
  const {tr,H2,note,photos,fin}=mk();
  let h='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">♻️ <b>RECYCLICC – Questions du professeur pendant le TP</b><br>20 سؤالاً وجواباً + الجملة الذهبية</div>';
  h+=H2('1. Fonctionnement de la machine – طريقة عمل الآلة');
  const s1=[
   ["Quel est le rôle du système RECYCLICC ?","Il transforme les matières premières en briquettes.","يحوّل المواد الأولية إلى قوالب مضغوطة.","It transforms raw materials into briquettes."],
   ["Quel est le rôle du broyeur ?","Il réduit les matières en petits morceaux.","يقلّل حجم المواد إلى قطع صغيرة.","It reduces materials into small pieces."],
   ["Quel est le rôle de la trémie ?","Elle permet d'introduire la matière dans la machine.","تسمح بإدخال المواد إلى الآلة.","It allows material to enter the machine."],
   ["Quel est le rôle de la vis sans fin ?","Elle transporte la matière dans le système.","تنقل المواد داخل النظام.","It transports material through the system."],
   ["Quel est le produit fini ?","Ce sont les briquettes.","هي قوالب البريكيت المضغوطة.","The finished product is the briquettes."]];
  s1.forEach((x,i)=>{ h+=mk().qa(i+1,x[0],x[1],x[2],x[3]); });
  h+=H2('2. Commandes et réglages – الأوامر والإعدادات');
  const s2=[
   ["Pourquoi utilise-t-on le mode manuel ?","Pour effectuer les opérations manuelles autorisées et initialiser le système.","لتنفيذ العمليات اليدوية المسموح بها وتهيئة النظام.","To perform authorized manual operations and initialize the system."],
   ["Pourquoi utilise-t-on le mode automatique ?","Pour exécuter automatiquement le cycle de production.","لتنفيذ دورة الإنتاج بشكل آلي.","To run the production cycle automatically."],
   ["Que signifie initialisation ?","C'est la mise en position initiale du système.","هي إعادة النظام إلى وضعه الابتدائي.","It means bringing the system to its initial position."],
   ["Que signifie paramètres machine ?","Ce sont les valeurs utilisées pour régler le fonctionnement de la machine.","هي القيم المستخدمة لضبط عمل الآلة.","These are the values used to configure the machine."],
   ["Pourquoi faut-il respecter les paramètres ?","Pour obtenir un produit conforme et assurer le bon fonctionnement du système.","للحصول على منتج مطابق وضمان عمل النظام بصورة صحيحة.","To obtain a compliant product and ensure proper operation."]];
  s2.forEach((x,i)=>{ h+=mk().qa(i+6,x[0],x[1],x[2],x[3]); });
  h+=H2('3. Sécurité – السلامة');
  h+=photos(['rcp-s1.jpg','rcp-s2.jpg','rcp-s3.jpg','rcp-s4.jpg','rcp-s5.jpg','rcp-s6.jpg','rcp-s7.jpg']);
  const s3=[
   ["Quels sont les principaux risques ?","Les risques de coupure, d'entraînement et d'écrasement.","مخاطر القطع والتعلق والسحق.","Risks of cutting, entanglement and crushing."],
   ["Que signifie EPI ?","Équipements de Protection Individuelle.","معدات الوقاية الشخصية.","Personal Protective Equipment."],
   ["Pourquoi ne faut-il pas introduire les mains dans le broyeur ?","Pour éviter les risques de coupure et d'écrasement.","لتجنب مخاطر القطع والسحق.","To avoid cutting and crushing injuries."],
   ["Que faites-vous en cas de bourrage ?","J'arrête le système selon la procédure de sécurité et je préviens l'enseignant. Je ne retire jamais le bourrage à la main lorsque la machine est alimentée.","أوقف النظام وفق إجراءات السلامة وأبلغ الأستاذ. ولا أزيل الانسداد بيدي عندما تكون الآلة موصولة بالطاقة.","I stop the system according to the safety procedure and inform the instructor. I never remove a blockage by hand while the machine is powered."],
   ["Quand utilise-t-on l'arrêt d'urgence ?","En cas de danger immédiat.","عند وجود خطر مباشر.","In case of immediate danger."]];
  s3.forEach((x,i)=>{ h+=mk().qa(i+11,x[0],x[1],x[2],x[3]); });
  h+=H2('4. Qualité de production – جودة الإنتاج');
  const s4=[
   ["Quelle est la MOE de RECYCLICC ?","Les matières premières.","المواد الأولية.","Raw materials."],
   ["Quelle est la MOS de RECYCLICC ?","Les briquettes.","قوالب البريكيت.","Briquettes."],
   ["Quels sont les critères de contrôle ?","La fermeté, l'aspect visuel et la longueur.","التماسك والمظهر الخارجي والطول.","Firmness, visual appearance and length."],
   ["À quelle fréquence contrôle-t-on la MOS selon la fiche étudiée ?","Toutes les 30 minutes.","كل 30 دقيقة.","Every 30 minutes."],
   ["Que faites-vous si une briquette est non conforme ?","Je l'écarte, je note le problème et je préviens l'enseignant.","أعزل القالب غير المطابق وأسجل المشكلة وأبلغ الأستاذ.","I separate the non-compliant briquette, record the problem and inform the instructor."]];
  s4.forEach((x,i)=>{ h+=mk().qa(i+16,x[0],x[1],x[2],x[3]); });
  h+=H2('5. Phrase en or – الجملة الذهبية');
  h+=tr("Je présente le système RECYCLICC, j'identifie la matière d'œuvre d'entrée et de sortie, je vérifie les dispositifs de sécurité, je respecte les consignes de démarrage et je contrôle la qualité des briquettes.","أشرح نظام RECYCLICC، وأحدد المادة الداخلة والمنتج الخارج، وأتحقق من أجهزة السلامة، وأحترم تعليمات التشغيل، وأفحص جودة قوالب البريكيت.","I present the RECYCLICC system, identify the input and output materials, check the safety devices, follow the start-up instructions and inspect the quality of the briquettes.");
  h+=note('اختبر نفسك من القائمة: 🎯 امتحان RECYCLICC — 10 أسئلة');
  fin(h);
};

window.viewPalett=function(){
  const {tr,voc,H2,sub,note,photos,fin}=mk();
  let h='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">📦 <b>PALETTICC – TP : Activités 1 à 6</b><br>نظام ترتيب الصناديق على المنصات — درس كامل</div>';
  h+=photos(['pal-1.jpg','pal-2.jpg','pal-3.jpg']);
  h+=H2('ACTIVITÉ 1 – Présenter le système');
  h+=tr("Le système PALETTICC permet de déplacer et d'empiler automatiquement des cartons sur une palette.","يسمح نظام PALETTICC بنقل الصناديق وترتيبها آلياً فوق منصة تحميل.","The PALETTICC system automatically moves and stacks boxes onto a pallet.");
  h+=H2('ACTIVITÉ 2 – Démarrer le système');
  h+=tr("Je vérifie la zone de travail et les dispositifs de sécurité. Je mets le système en service selon la procédure indiquée, j'effectue l'initialisation, puis je sélectionne le mode automatique et je valide le cycle.","أتحقق من منطقة العمل وأجهزة السلامة. أضع النظام في الخدمة وفق الإجراء المحدد، وأنفذ التهيئة، ثم أختار الوضع الآلي وأؤكد الدورة.","I check the work area and safety devices. I put the system into service according to the procedure, initialize it, select automatic mode and validate the cycle.");
  h+=H2('ACTIVITÉ 3 – Faire un cycle complet');
  h+=tr("Je lance le cycle de palettisation. Le préhenseur saisit les cartons, les déplace et les dépose sur la palette selon le programme.","أبدأ دورة ترتيب المنصات. يمسك الماسك الصناديق وينقلها ويضعها فوق المنصة حسب البرنامج.","I start the palletizing cycle. The gripper picks up the boxes, moves them and places them on the pallet according to the program.");
  h+=H2('ACTIVITÉ 4 – Arrêter le système');
  h+=tr("J'arrête le système selon la procédure normale à la fin du cycle. En cas de danger, j'utilise l'arrêt d'urgence et je préviens l'enseignant.","أوقف النظام وفق إجراء الإيقاف العادي عند انتهاء الدورة. وفي حالة الخطر أستخدم زر الطوارئ وأبلغ الأستاذ.","I stop the system according to the normal procedure at the end of the cycle. In case of danger, I use the emergency stop and inform the instructor.");
  h+=H2('ACTIVITÉ 5 – MOE et MOS');
  h+=sub("MOE – Matière d'Œuvre d'Entrée");
  h+=tr("Les cartons et la palette vide.","الصناديق والمنصة الفارغة.","The boxes and the empty pallet.");
  h+=sub("MOS – Matière d'Œuvre de Sortie");
  h+=tr("La palette chargée de cartons.","منصة تحميل مملوءة بالصناديق.","The pallet loaded with boxes.");
  h+=H2('ACTIVITÉ 6 – Contrôler le produit et réagir');
  h+=tr("Je vérifie la bonne disposition des cartons, la stabilité de la palette et le respect du programme de palettisation. En cas de non-conformité, je signale le problème à l'enseignant.","أتحقق من ترتيب الصناديق وثبات المنصة واحترام برنامج الترصيص. وفي حالة عدم المطابقة أبلغ الأستاذ.","I check the arrangement of the boxes, pallet stability and compliance with the palletizing program. If there is a non-conformity, I inform the instructor.");
  h+=H2('Vocabulaire PALETTICC – مفردات الآلة');
  h+=photos(['pal-v1.jpg','pal-v2.jpg','pal-v3.jpg','pal-v4.jpg','pal-v5.jpg','pal-v6.jpg','pal-v7.jpg','pal-v8.jpg','pal-v9.jpg','pal-v10.jpg','pal-v11.jpg']);
  const v=[["Le palettiseur","آلة ترتيب المنصات","The palletizer"],["La palette","منصة تحميل خشبية","The pallet"],["Le carton","صندوق كرتوني","The box"],["Le préhenseur","الماسك","The gripper"],["La pince","الملقط","The clamp"],["La ventouse","كأس الشفط","The suction cup"],["Le convoyeur","السير الناقل","The conveyor"],["La cage grillagée","القفص الشبكي الواقي","The safety cage"],["La cellule de sécurité","خلية الأمان","The safety cell"],["Le capteur","الحساس","The sensor"],["Le détecteur","كاشف","The detector"],["Le pupitre de commande","لوحة التحكم","The control panel"],["L'écran IHM","شاشة التحكم","The HMI screen"],["La colonne lumineuse","العمود الضوئي","The light tower"],["L'axe","المحور","The axis"],["Le mouvement vertical","الحركة العمودية","Vertical movement"],["Le mouvement horizontal","الحركة الأفقية","Horizontal movement"],["L'approvisionnement","التزويد","Supply"],["L'empilage","الترصيص","Stacking"],["La palettisation","ترتيب المنتجات على المنصة","Palletizing"]];
  v.forEach(x=>{ h+=voc(x[0],x[1],x[2]); });
  h+=H2('Les commandes importantes – أوامر التشغيل');
  h+=voc("MANU","الوضع اليدوي","Manual mode");
  h+=voc("AUTO","الوضع الآلي","Automatic mode");
  h+=voc("CI – Cycle Initial","الدورة الابتدائية، إذا كان هذا هو الاختصار المعتمد على اللوحة","Initial cycle, if this is the abbreviation used on the panel");
  h+=voc("INIT","التهيئة","Initialization");
  h+=voc("Validation cycle","تأكيد الدورة","Cycle validation");
  h+=voc("Départ cycle","بدء الدورة","Cycle start");
  h+=voc("Arrêt cycle","إيقاف الدورة","Cycle stop");
  h+=voc("AU","إيقاف الطوارئ","Emergency stop");
  h+=voc("Défaut","عطل","Fault");
  h+=voc("Acquittement","تأكيد استلام الإنذار","Acknowledgement");
  h+=note('انتبه: اختصار CI ومعنى كل زر يجب مطابقتهما لما هو مكتوب على لوحة PALETTICC في ورشتك.');
  h+=H2('Les risques et la sécurité – المخاطر والسلامة');
  h+=photos(['pal-r1.jpg','pal-r2.jpg','pal-r3.jpg','pal-r4.jpg','pal-r5.jpg','pal-r6.jpg','pal-r7.jpg','pal-r8.jpg','pal-r9.jpg']);
  const sr=[
   ["Quels sont les principaux risques sur PALETTICC ?","Les risques d'écrasement, de collision et d'entraînement.","مخاطر السحق والاصطدام والتعلق.","Crushing, collision and entanglement hazards."],
   ["Pourquoi utilise-t-on une cage grillagée ?","Pour empêcher l'accès à la zone dangereuse pendant le fonctionnement.","لمنع الدخول إلى المنطقة الخطرة أثناء التشغيل.","To prevent access to the dangerous area during operation."],
   ["Quel est le rôle de la cellule de sécurité ?","Elle détecte une intrusion dans une zone protégée et déclenche la fonction de sécurité prévue.","تكشف دخول شخص إلى منطقة محمية وتفعّل وظيفة السلامة المخصصة.","It detects intrusion into a protected area and triggers the designated safety function."],
   ["Peut-on entrer dans la cage pendant le fonctionnement ?","Non, il est interdit d'entrer dans la zone dangereuse pendant le fonctionnement.","لا، يُمنع الدخول إلى المنطقة الخطرة أثناء التشغيل.","No, entering the dangerous area during operation is prohibited."],
   ["Que faites-vous si un carton tombe ?","Je sécurise la situation, je respecte la procédure d'arrêt et je préviens l'enseignant.","أؤمّن الوضع، وأحترم إجراء الإيقاف، وأبلغ الأستاذ.","I make the situation safe, follow the stopping procedure and inform the instructor."]];
  sr.forEach((x,i)=>{ h+=mk().qa(i+1,x[0],x[1],x[2],x[3]); });
  h+=H2('Questions du professeur – أسئلة الأستاذ');
  const pq=[
   ["Quel est le rôle du préhenseur ?","Il saisit et déplace les cartons.","يمسك الصناديق وينقلها.","It grips and moves the boxes."],
   ["Quel est le rôle du convoyeur ?","Il transporte les cartons.","ينقل الصناديق.","It transports the boxes."],
   ["Que signifie palettisation ?","C'est l'opération qui consiste à placer des produits sur une palette.","هي عملية وضع المنتجات على منصة تحميل.","It is the operation of placing products onto a pallet."],
   ["Quelle est la MOE ?","Les cartons et la palette vide.","الصناديق والمنصة الفارغة.","The boxes and the empty pallet."],
   ["Quelle est la MOS ?","La palette chargée.","المنصة المحمّلة.","The loaded pallet."],
   ["Quel est le rôle de la colonne lumineuse ?","Elle indique l'état du système grâce aux voyants lumineux.","توضح حالة النظام بواسطة الأضواء الإشارية.","It indicates the system status through signal lights."],
   ["Que signifie AUTO ?","Fonctionnement automatique.","التشغيل الآلي.","Automatic operation."],
   ["Que signifie MANU ?","Fonctionnement manuel.","التشغيل اليدوي.","Manual operation."]];
  pq.forEach((x,i)=>{ h+=mk().qa(i+1,x[0],x[1],x[2],x[3]); });
  h+=H2('Phrase en or – الجملة الذهبية');
  h+=tr("Le système PALETTICC assure la palettisation automatique des cartons. Le préhenseur saisit les cartons, les déplace et les dépose sur la palette. Je vérifie la sécurité et la stabilité de la palette.","يقوم نظام PALETTICC بترتيب الصناديق آلياً على المنصة. يمسك الماسك الصناديق وينقلها ويضعها على المنصة. أتحقق من السلامة وثبات المنصة.","The PALETTICC system automatically palletizes boxes. The gripper picks up the boxes, moves them and places them on the pallet. I check safety and pallet stability.");
  h+=note('اختبر نفسك من القائمة: 🎯 امتحان PALETTICC — 10 أسئلة');
  fin(h);
};

window.RECYPROFQ=[
 jq("Quel est le produit fini de RECYCLICC ?","Des briquettes","Des flacons","Des cartons","Le produit fini de RECYCLICC est les briquettes."),
 jq("Quel est le rôle du broyeur ?","Réduire la matière en morceaux","Mesurer la longueur","Empiler les cartons","Le broyeur réduit la matière en petits morceaux."),
 jq("Que signifie MOE ?","Matière d'Œuvre d'Entrée","Matière d'Œuvre Électrique","Machine Opérationnelle","MOE = Matière d'Œuvre d'Entrée."),
 jq("Quel mode permet le cycle automatique ?","AUTO","MANU","ARRÊT","Le mode AUTO permet le cycle automatique."),
 jq("Que signifie initialisation ?","Mettre le système en position initiale","Démarrer la production directement","Contrôler la qualité","L'initialisation est la mise en position initiale du système."),
 jq("Quelle est la fréquence de contrôle étudiée ?","Toutes les 30 minutes","Toutes les 10 minutes","Toutes les 60 minutes","Le contrôle de la MOS se fait toutes les 30 minutes."),
 jq("Quel est le premier réflexe en cas de danger ?","Se protéger et appliquer la procédure d'urgence","Continuer la production","Toucher le broyeur","En cas de danger : se protéger et appliquer la procédure d'urgence."),
 jq("Que faut-il contrôler sur les briquettes ?","Fermeté, aspect et longueur","Couleur des boutons","Vitesse du convoyeur uniquement","Les critères sont la fermeté, l'aspect visuel et la longueur."),
 jq("Que faire en cas de produit non conforme ?","L'écarter et signaler le problème","Le mélanger aux produits conformes","L'ignorer","Un produit non conforme doit être écarté et signalé."),
 jq("Que signifie MOS ?","Matière d'Œuvre de Sortie","Mode Opératoire Sécurisé","Moteur de Sortie","MOS = Matière d'Œuvre de Sortie.")];
window.PALETQ=[
 jq("Quel est le rôle de PALETTICC ?","Empiler des cartons sur une palette","Fabriquer des briquettes","Remplir des flacons","PALETTICC empile automatiquement des cartons sur une palette."),
 jq("Quel est le rôle du préhenseur ?","Saisir les cartons","Mesurer la température","Broyer le papier","Le préhenseur saisit et déplace les cartons."),
 jq("Quelle est la MOE ?","Les cartons et la palette vide","Les briquettes","Les feuilles de papier","La MOE est les cartons et la palette vide."),
 jq("Quelle est la MOS ?","La palette chargée","Le carton vide","La matière broyée","La MOS est la palette chargée de cartons."),
 jq("Pourquoi utilise-t-on la cage grillagée ?","Pour protéger la zone dangereuse","Pour décorer la machine","Pour stocker les cartons","La cage grillagée empêche l'accès à la zone dangereuse."),
 jq("Que signifie AUTO ?","Mode automatique","Arrêt automatique","Mode manuel","AUTO = fonctionnement automatique."),
 jq("Quel élément transporte les cartons ?","Le convoyeur","La trémie","Le manomètre","Le convoyeur transporte les cartons."),
 jq("Que faites-vous en cas de danger ?","J'applique la procédure d'urgence","Je continue le cycle","Je pénètre dans la cage","En cas de danger, on applique la procédure d'urgence."),
 jq("Quel élément indique l'état de la machine ?","La colonne lumineuse","La palette","Le carton","La colonne lumineuse indique l'état du système."),
 jq("Que signifie palettisation ?","Placer les produits sur une palette","Broyer les matières","Remplir les flacons","La palettisation consiste à placer des produits sur une palette.")];
})();
