// ===== Chronologie d'un lot + ALCOA+/BPF =====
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
  return {tr,voc,H2,sub,note,photo,photos,fin:(h)=>{show('<div style="padding:4px">'+h+'</div>');}};
}
function jq(q,correct,wrong1,wrong2,expl){
  const opts=[correct,wrong1,wrong2].map(t=>({ar:t,fr:t,en:t}));
  const correctOpt=opts[0];
  for(let i=opts.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=opts[i]; opts[i]=opts[j]; opts[j]=t; }
  return {q:{ar:q,fr:q,en:q},opts:opts,correct:opts.indexOf(correctOpt),hint:{ar:'🎧',fr:'🎧',en:'🎧'},expl:{ar:expl,fr:expl,en:expl}};
}

window.viewLotChrono=function(){
  const {tr,voc,H2,sub,note,photo,fin}=mk();
  let h='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">💊 <b>La chronologie d\'un lot</b><br>التسلسل الزمني لدفعة الإنتاج في الصناعة الدوائية</div>';
  h+=photo('pharma-lot.jpg');
  h+=H2('1. Comprendre les trois lots — فهم الدفعات الثلاث');
  h+=tr("Le lot L est le lot en cours de production.","الدفعة L هي الدفعة التي يجري إنتاجها حاليًا.","Lot L is the batch currently in production.");
  h+=tr("Le lot L-1 est le lot d'après.","الدفعة L-1 هي الدفعة التالية.","Lot L-1 is the next batch.");
  h+=tr("Le lot L+1 est le lot d'avant.","الدفعة L+1 هي الدفعة السابقة.","Lot L+1 is the previous batch.");
  h+=note('ملاحظة: هذا هو الترميز المستخدم في وثيقة GRETA الخاصة بك، حتى لو بدا مختلفًا عن بعض طرق الترقيم الأخرى.');
  h+=H2('2. Préparation du lot L — تحضير الدفعة الحالية');
  h+=sub('Étape 1');
  const s2=[
   ["Préparer la zone de production.","تجهيز منطقة الإنتاج.","Prepare the production area."],
   ["Effectuer le vide de zone.","إجراء إخلاء المنطقة والتأكد من خلوها من المواد المتبقية من الدفعة السابقة.","Perform the area clearance."],
   ["Documenter le vide de zone.","توثيق عملية إخلاء المنطقة.","Document the area clearance."],
   ["Commencer à remplir la documentation du lot L.","البدء في تعبئة وثائق الدفعة L.","Start completing the batch documentation for lot L."],
   ["Rentrer les palettes du lot L en zone de conditionnement.","إدخال منصات الدفعة L إلى منطقة التغليف.","Move the pallets of lot L into the packaging area."],
   ["Contrôler la conformité des articles de conditionnement.","التحقق من مطابقة مواد التغليف للمواصفات.","Check the conformity of the packaging materials."],
   ["Contrôler la conformité du produit.","التحقق من مطابقة المنتج للمواصفات.","Check the conformity of the product."],
   ["Charger les systèmes avec les articles de conditionnement.","تحميل الأنظمة بمواد التغليف.","Load the systems with packaging materials."],
   ["Charger les systèmes avec le produit.","تحميل الأنظمة بالمنتج.","Load the systems with the product."],
   ["Paramétrer les recettes du lot L dans les systèmes.","ضبط وصفات وإعدادات الدفعة L داخل الأنظمة.","Configure the batch L recipes in the systems."],
   ["Contrôler la conformité des paramètres.","التحقق من مطابقة الإعدادات.","Check that the settings are compliant."],
   ["Démarrer les systèmes et contrôler leur bon fonctionnement.","تشغيل الأنظمة والتحقق من حسن عملها.","Start the systems and check that they are working properly."],
   ["Contrôler les dix premiers MOS.","فحص أول عشر وحدات من المنتج النهائي MOS.","Check the first ten finished products (MOS)."],
   ["Prélever le premier MOS conforme pour le service qualité.","أخذ أول منتج نهائي مطابق وإرساله إلى قسم الجودة.","Take the first compliant finished product for the quality department."],
   ["Effectuer le premier contrôle périodique du lot L.","إجراء أول فحص دوري للدفعة L.","Perform the first periodic inspection of batch L."],
   ["Effectuer les réapprovisionnements si nécessaire.","إعادة تزويد الآلات بالمواد عند الحاجة.","Replenish the materials when necessary."]];
  s2.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+=H2('3. En cours de production — أثناء الإنتاج');
  h+=sub('Étape 2');
  const s3=[
   ["Effectuer et documenter les contrôles périodiques.","إجراء الفحوصات الدورية وتوثيقها.","Carry out and document periodic checks."],
   ["Surveiller les paramètres des systèmes automatisés.","مراقبة إعدادات الأنظمة الآلية.","Monitor the automated systems' parameters."],
   ["Ajuster les paramètres si nécessaire.","تعديل الإعدادات عند الضرورة.","Adjust the settings when necessary."],
   ["Effectuer des tests sur le produit ou le MOS.","إجراء اختبارات على المنتج أو المنتج النهائي MOS.","Carry out tests on the product or finished product."],
   ["Vérifier l'étanchéité du produit.","التحقق من إحكام إغلاق المنتج.","Check the product's tightness."],
   ["Vérifier la couleur et la température.","التحقق من اللون ودرجة الحرارة.","Check the colour and temperature."],
   ["Mettre en déchets les produits testés.","وضع المنتجات التي استُخدمت في الاختبارات ضمن النفايات.","Dispose of the products used for testing as waste."],
   ["Vérifier les réapprovisionnements.","التحقق من وصول المواد المطلوبة لإعادة التزويد.","Check that replenishment materials have arrived."],
   ["Contrôler le niveau d'huile et la température des systèmes.","مراقبة مستوى الزيت ودرجة حرارة الأنظمة.","Check the oil level and system temperature."],
   ["Tester les arrêts d'urgence et les portes sécurisées.","اختبار أزرار التوقف الاضطراري والأبواب الآمنة وفق الإجراء المعتمد.","Test the emergency stops and safety doors according to the approved procedure."],
   ["En cas de non-conformité, arrêter immédiatement les équipements et prévenir la supervision et le service qualité.","في حالة عدم المطابقة، أوقف المعدات فورًا وأبلغ الإشراف وقسم الجودة.","In case of non-conformity, stop the equipment immediately and inform supervision and the quality department."]];
  s3.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+=H2('4. La fin du lot L — نهاية الدفعة');
  h+=sub('Étape 3');
  const s4=[
   ["Décharger le reste des articles de conditionnement.","تفريغ ما تبقى من مواد التغليف.","Unload the remaining packaging materials."],
   ["Comptabiliser le reste du produit.","حساب كمية المنتج المتبقية.","Count the remaining product."],
   ["Relever les compteurs sur les systèmes.","تسجيل قراءات العدادات الموجودة على الأنظمة.","Record the counters on the systems."],
   ["Identifier la dernière palette du lot.","تحديد آخر منصة تحميل في الدفعة.","Identify the last pallet of the batch."],
   ["Remettre les compteurs à zéro.","إعادة العدادات إلى الصفر.","Reset the counters to zero."],
   ["Effectuer et documenter le vide de chaîne.","إجراء وتوثيق إخلاء خط الإنتاج.","Carry out and document the line clearance."],
   ["Effectuer la réconciliation du lot L.","إجراء مطابقة حسابات الدفعة L.","Perform the reconciliation of batch L."],
   ["Sortir toutes les palettes de la zone du lot L.","إخراج جميع المنصات من منطقة الدفعة L.","Remove all pallets from the lot L area."],
   ["Transmettre les échantillons et les tests au service concerné.","تسليم العينات ونتائج الاختبارات إلى القسم المختص.","Send the samples and test results to the relevant department."],
   ["Contrôler et transmettre la documentation à la supervision.","مراجعة الوثائق وتسليمها إلى الإشراف.","Check and submit the documentation to supervision."]];
  s4.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+=H2('5. Préparation du lot L-1 — تحضير الدفعة التالية');
  h+=sub('Étape 4');
  const s5=[
   ["Attendre qu'il n'y ait plus de réapprovisionnement pour le lot L.","الانتظار حتى لا تبقى أي عملية إعادة تزويد للدفعة L.","Wait until there is no further replenishment for lot L."],
   ["Effectuer le vide de zone du lot L-1.","إخلاء منطقة الدفعة L-1.","Clear the lot L-1 area."],
   ["Contrôler la documentation du lot L-1.","التحقق من وثائق الدفعة L-1.","Check the documentation for lot L-1."],
   ["Commander le lot L-1 à la logistique.","طلب مواد الدفعة L-1 من قسم الخدمات اللوجستية.","Order the materials for lot L-1 from logistics."],
   ["Vérifier et comptabiliser les quantités reçues.","التحقق من الكميات المستلمة وعدّها.","Check and count the quantities received."],
   ["Comparer les quantités reçues avec celles du lot.","مقارنة الكميات المستلمة بالكميات المطلوبة للدفعة.","Compare the quantities received with the quantities required for the batch."],
   ["En cas de non-conformité, prévenir la logistique.","في حالة عدم المطابقة، إبلاغ قسم الخدمات اللوجستية.","In case of non-conformity, inform logistics."],
   ["Ne pas remplir la documentation du lot L-1 en cas d'erreur de livraison.","لا تملأ وثائق الدفعة L-1 في حالة وجود خطأ في التسليم.","Do not complete the lot L-1 documentation in case of a delivery error."],
   ["La documentation du lot L-1 reste en zone de stockage L-1.","تبقى وثائق الدفعة L-1 في منطقة تخزين L-1.","The lot L-1 documentation remains in the L-1 storage area."]];
  s5.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+=H2('6. Vocabulaire essentiel — المفردات الأساسية');
  const v=[["Un lot","دفعة إنتاج","A batch"],["Une palette","منصة تحميل","A pallet"],["Un article de conditionnement","مادة من مواد التغليف","Packaging material"],["Le produit fini","المنتج النهائي","Finished product"],["Une zone de stockage","منطقة التخزين","Storage area"],["Une zone de production","منطقة الإنتاج","Production area"],["Une non-conformité","عدم المطابقة","Non-conformity"],["Un prélèvement","أخذ عينة","Sampling"],["Un contrôle périodique","فحص دوري","Periodic inspection"],["La réconciliation","المطابقة الحسابية للكميات","Reconciliation"]];
  v.forEach(x=>{ h+=voc(x[0],x[1],x[2]); });
  h+=H2('7. Les abréviations — الاختصارات');
  const ab=[["BPF","ممارسات التصنيع الجيد","GMP"],["GMP","ممارسات التصنيع الجيد","Good Manufacturing Practices"],["ALCOA+","مبادئ سلامة البيانات","Data integrity principles"],["VDZ","إخلاء المنطقة","Area clearance"],["VDC","إخلاء خط الإنتاج","Line clearance"],["MOE","المواد الداخلة","Input materials"],["MOS","المواد أو المنتجات الخارجة","Output materials"],["PP","منصة المنتج","Product pallet"],["PA","منصة مواد التغليف","Packaging-material pallet"],["PV","منصة فارغة","Empty pallet"]];
  ab.forEach(x=>{ h+=voc(x[0],x[1],x[2]); });
  h+=H2('Note importante — ملاحظة مهمة');
  h+=tr("Réconciliation : nombre de produits en entrée = nombre de produits en sortie.","المطابقة الحسابية: عدد المنتجات الداخلة يساوي عدد المنتجات الخارجة، وفق حسابات الدفعة.","Reconciliation: the number of products entering equals the number of products leaving.");
  h+=note('اختبر نفسك من القائمة: 🎯 اختبار الدفعة — 5 أسئلة');
  fin(h);
};

window.viewAlcoa=function(){
  const {tr,voc,H2,sub,note,photos,fin}=mk();
  let h='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">📋 <b>ALCOA+ et les BPF</b><br>مبادئ التوثيق والجودة في الصناعة الدوائية</div>';
  h+=photos(['pharma-al1.jpg','pharma-al2.jpg','pharma-al3.jpg']);
  h+=H2('1. Les BPF — Bonnes Pratiques de Fabrication');
  const bpf=[
   ["Les BPF sont les règles à respecter pour fabriquer des médicaments de qualité.","ممارسات التصنيع الجيد هي القواعد التي يجب احترامها لصناعة أدوية ذات جودة.","GMP are the rules that must be followed to manufacture quality medicines."],
   ["Il faut respecter les procédures de fabrication.","يجب احترام إجراءات التصنيع.","Manufacturing procedures must be followed."],
   ["Il faut contrôler la qualité des produits.","يجب مراقبة جودة المنتجات.","Product quality must be checked."],
   ["Il faut éviter les contaminations.","يجب تجنب التلوث.","Contamination must be prevented."],
   ["Il faut respecter les règles d'hygiène et de sécurité.","يجب احترام قواعد النظافة والسلامة.","Hygiene and safety rules must be followed."]];
  bpf.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+=H2('2. ALCOA+ — مبادئ توثيق البيانات');
  h+=note('هذه المبادئ تساعد على ضمان أن المعلومات المسجلة في المصنع الدوائي موثوقة ويمكن تتبعها.');
  h+=sub('A — Attribuable');
  h+=tr("Chaque opération doit être attribuée à une personne identifiable.","يجب أن تكون كل عملية مرتبطة بشخص معروف يمكن تحديد هويته.","Every operation must be attributable to an identifiable person.");
  h+=sub('L — Lisible');
  h+=tr("Les informations doivent être lisibles.","يجب أن تكون المعلومات واضحة ومقروءة.","Information must be legible.");
  h+=sub('C — Contemporain');
  h+=tr("Les informations doivent être enregistrées au moment de l'opération.","يجب تسجيل المعلومات في وقت تنفيذ العملية.","Information must be recorded at the time the activity takes place.");
  h+=sub('O — Original');
  h+=tr("Les données doivent être originales ou être une copie certifiée.","يجب أن تكون البيانات أصلية أو نسخة معتمدة.","Data must be original or a certified copy.");
  h+=sub('A — Exact');
  h+=tr("Les informations doivent être exactes et correctes.","يجب أن تكون المعلومات دقيقة وصحيحة.","Information must be accurate and correct.");
  h+=sub('Complete — Complètes');
  h+=tr("Toutes les données nécessaires doivent être présentes.","يجب أن تكون جميع البيانات المطلوبة موجودة.","All required data must be present.");
  h+=sub('Consistent — Cohérentes');
  h+=tr("Les informations doivent respecter un ordre chronologique cohérent.","يجب أن تكون المعلومات مرتبة زمنيًا ومتناسقة.","Information must be chronologically consistent.");
  h+=sub('Enduring — Durables');
  h+=tr("Les données doivent être conservées de manière durable.","يجب الاحتفاظ بالبيانات بطريقة دائمة وآمنة.","Data must be stored durably.");
  h+=sub('Available — Disponibles');
  h+=tr("Les données doivent être accessibles lorsque cela est nécessaire.","يجب أن تكون البيانات متاحة عند الحاجة إليها.","Data must be available when needed.");
  h+=H2('3. La documentation du lot — وثائق الدفعة');
  const doc=[
   ["Je dois remplir la documentation du lot.","يجب أن أملأ وثائق الدفعة.","I must complete the batch documentation."],
   ["Je dois noter la date et l'heure.","يجب أن أسجل التاريخ والوقت.","I must record the date and time."],
   ["Je dois mettre mon visa après l'opération.","يجب أن أضع توقيعي أو اعتمادي بعد العملية.","I must add my signature or initials after the operation."],
   ["Je ne dois pas remplir un document sans effectuer le contrôle.","لا يجوز لي ملء وثيقة دون إجراء الفحص.","I must not complete a document without performing the check."],
   ["En cas d'erreur, je dois respecter la procédure de correction.","في حالة الخطأ، يجب اتباع إجراء التصحيح المعتمد.","In case of an error, I must follow the approved correction procedure."]];
  doc.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+='<div style="background:rgba(234,179,8,.1);border:1px solid rgba(234,179,8,.35);border-radius:10px;padding:9px 11px;margin:10px 0;font-size:.85rem" dir="rtl">💡 مثال عملي: إذا نسيت تسجيل درجة الحرارة، لا تخترع قيمة ولا تكتب معلومات غير صحيحة. أبلغ المسؤول واتبع إجراء التصحيح المعتمد.</div>';
  h+=H2('4. Les erreurs à éviter — الأخطاء التي يجب تجنبها');
  const err=[
   ["Ne jamais inventer une valeur.","لا تخترع قيمة أبدًا.","Never invent a value."],
   ["Ne jamais signer à la place d'un collègue.","لا توقّع بدلًا من زميلك.","Never sign on behalf of a colleague."],
   ["Ne jamais antidater un document.","لا تضع تاريخًا سابقًا بشكل غير صحيح.","Never backdate a document."],
   ["Ne jamais cacher une erreur.","لا تخفِ أي خطأ.","Never hide an error."],
   ["Toujours respecter la procédure de correction.","احترم دائمًا إجراءات تصحيح الأخطاء.","Always follow the error correction procedure."]];
  err.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+=H2('5. Situations professionnelles — مواقف عملية');
  h+=tr("Le responsable : Avez-vous enregistré le résultat du contrôle ?","المسؤول: هل سجلت نتيجة الفحص؟","Supervisor: Have you recorded the inspection result?");
  h+=tr("L'opérateur : Oui, j'ai noté le résultat, la date et l'heure.","العامل: نعم، سجلت النتيجة والتاريخ والوقت.","Operator: Yes, I recorded the result, date and time.");
  h+=tr("J'ai constaté une erreur dans la documentation. Je vais prévenir mon responsable.","لاحظت خطأ في الوثائق. سأبلغ المسؤول.","I noticed an error in the documentation. I will inform my supervisor.");
  h+=tr("Le produit n'est pas conforme. Je dois arrêter l'équipement et prévenir le service qualité.","المنتج غير مطابق للمواصفات. يجب أن أوقف المعدات وأبلغ قسم الجودة.","The product is not compliant. I must stop the equipment and inform the quality department.");
  h+=H2('Phrase en or — جملة مهمة للحفظ');
  h+=tr("Je respecte les BPF, les procédures de fabrication et les principes ALCOA+. Je réalise les contrôles et je documente chaque opération correctement.","أحترم ممارسات التصنيع الجيد وإجراءات التصنيع ومبادئ ALCOA+. أقوم بالفحوصات وأوثّق كل عملية بشكل صحيح.","I follow GMP, manufacturing procedures and ALCOA+ principles. I perform checks and correctly document every operation.");
  h+=note('اختبر نفسك من القائمة: 🎯 اختبار ALCOA+/BPF — 6 أسئلة');
  fin(h);
};

window.LOT5Q=[
 jq("Que signifie VDZ ?","Vide de zone","Vérification de zéro","Vitesse de zone","VDZ = Vide de zone — إخلاء المنطقة."),
 jq("Quel est le lot en cours de production ?","Lot L","Lot L-1","Lot L+1","Le lot L est le lot en cours de production."),
 jq("Que signifie VDC ?","Vide de chaîne","Vérification de contrôle","Vitesse de convoyeur","VDC = Vide de chaîne — إخلاء خط الإنتاج."),
 jq("Que faire en cas de non-conformité pendant la production ?","Arrêter les équipements et prévenir les responsables","Continuer la production","Cacher le défaut","En cas de non-conformité, on arrête les équipements et on prévient les responsables."),
 jq("Où reste la documentation du lot L-1 ?","En zone de stockage L-1","En zone de production","Dans la zone de réconciliation","La documentation du lot L-1 reste en zone de stockage L-1.")];
window.ALCOA6Q=[
 jq("Que signifie BPF ?","Bonnes Pratiques de Fabrication","Bon Produit Fabriqué","Bilan de Production Final","BPF = Bonnes Pratiques de Fabrication — ممارسات التصنيع الجيد."),
 jq("Que signifie Attribuable ?","Information liée à une personne identifiable","Information effacée","Information sans signature","Attribuable = chaque opération est liée à une personne identifiable."),
 jq("Quand faut-il enregistrer une opération ?","Au moment de l'opération","À la fin du mois","Quand on s'en souvient","On enregistre au moment de l'opération — principe Contemporain."),
 jq("Que faire si une erreur apparaît dans la documentation ?","Suivre la procédure de correction","La cacher","Inventer une nouvelle valeur","On suit la procédure de correction — jamais cacher ni inventer."),
 jq("Que signifie Lisible ?","Facile à lire","Facile à supprimer","Difficile à comprendre","Lisible = les informations doivent être faciles à lire."),
 jq("Que signifie Réconciliation ?","Comparaison des quantités entrées et sorties","Nettoyage de la machine","Changement de palette","Réconciliation = nombre de produits en entrée = nombre de produits en sortie.")];
})();
