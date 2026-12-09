// ===== Leçon 16 — Communication professionnelle en usine =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
function mk(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const voc=(fr,ar,en)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.82rem">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const H2=(t)=>'<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">'+t+'</div>';
  const sub=(t)=>'<div dir="ltr" style="text-align:left;margin:8px 0 2px;font-size:.9rem;font-weight:700;color:#7dd3fc">'+t+'</div>';
  const photo=(f)=>'<div style="margin:12px 0;text-align:center"><img src="img/'+f+'" style="width:100%;max-width:400px;border-radius:12px;border:1px solid var(--line);display:block;margin:0 auto"></div>';
  const note=(ar)=>'<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">'+ar+'</div>';
  return {tr,voc,H2,sub,note,photo,fin:(h)=>{show('<div style="padding:4px">'+h+'</div>');}};
}
function jq(q,correct,wrong1,wrong2,expl){
  const opts=[correct,wrong1,wrong2].map(t=>({ar:t,fr:t,en:t}));
  const correctOpt=opts[0];
  for(let i=opts.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=opts[i]; opts[i]=opts[j]; opts[j]=t; }
  return {q:{ar:q,fr:q,en:q},opts:opts,correct:opts.indexOf(correctOpt),hint:{ar:'🎧',fr:'🎧',en:'🎧'},expl:{ar:expl,fr:expl,en:expl}};
}

window.viewLesson16=function(){
  const {tr,voc,H2,sub,note,photo,fin}=mk();
  let h='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">🗣️ <b>Leçon 16 — Communication professionnelle en usine</b><br>عبارات مهنية متقدمة للعمل والتدريب في المصانع</div>';
  h+=H2('16. Signaler une panne – الإبلاغ عن عطل بالتفصيل');
  const a=[
   ["La machine est tombée en panne pendant la production.","تعطلت الآلة أثناء الإنتاج.","The machine broke down during production."],
   ["Le système ne répond plus.","النظام لم يعد يستجيب.","The system is no longer responding."],
   ["Un voyant rouge est allumé sur le pupitre.","ضوء أحمر مضاء على لوحة التحكم.","A red indicator light is on at the control panel."],
   ["Un message d'erreur apparaît sur l'écran.","تظهر رسالة خطأ على الشاشة.","An error message appears on the screen."],
   ["Le cycle s'est arrêté avant la fin.","توقفت دورة التشغيل قبل اكتمالها.","The cycle stopped before completion."],
   ["J'ai remarqué un bruit inhabituel.","لاحظت صوتاً غير معتاد.","I noticed an unusual noise."],
   ["Je pense qu'il y a un problème avec le capteur.","أعتقد أن هناك مشكلة في المستشعر.","I think there is a problem with the sensor."]];
  a.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+=H2("17. Expliquer un arrêt de production – شرح سبب توقف الإنتاج");
  const b=[
   ["La production est arrêtée à cause d'un défaut.","الإنتاج متوقف بسبب عطل.","Production is stopped because of a fault."],
   ["Le convoyeur ne transporte plus les produits.","السير الناقل لم يعد ينقل المنتجات.","The conveyor is no longer transporting the products."],
   ["La palette n'est pas correctement positionnée.","المنصة ليست في موضعها الصحيح.","The pallet is not correctly positioned."],
   ["Le broyeur est bloqué par un bourrage.","آلة الفرم متوقفة بسبب انحشار.","The shredder is blocked by a jam."],
   ["Le nombre de comprimés détecté est incorrect.","عدد الأقراص المكتشف غير صحيح.","The detected number of tablets is incorrect."],
   ["Nous devons identifier la cause de l'arrêt.","يجب علينا تحديد سبب التوقف.","We must identify the cause of the stoppage."]];
  b.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+=H2("18. Demander l'intervention de la maintenance – طلب تدخل الصيانة");
  const c=[
   ["Pouvez-vous envoyer un technicien de maintenance ?","هل يمكنك إرسال فني صيانة؟","Can you send a maintenance technician?"],
   ["Nous avons besoin d'une intervention technique.","نحتاج إلى تدخل تقني.","We need technical assistance."],
   ["La machine nécessite une vérification.","الآلة تحتاج إلى فحص.","The machine needs to be inspected."],
   ["Le défaut persiste malgré la vérification.","ما زال العطل موجوداً رغم الفحص.","The fault remains despite the inspection."],
   ["Je ne peux pas redémarrer la machine sans autorisation.","لا أستطيع إعادة تشغيل الآلة دون تصريح.","I cannot restart the machine without authorization."],
   ["La zone doit être sécurisée avant toute intervention.","يجب تأمين المنطقة قبل أي تدخل.","The area must be secured before any intervention."]];
  c.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+=H2('19. Transmission de poste – تسليم الآلة للعامل التالي');
  const d=[
   ["J'ai terminé mon poste.","انتهيت من ورديتي.","I have finished my shift."],
   ["La machine fonctionne normalement.","الآلة تعمل بشكل طبيعي.","The machine is operating normally."],
   ["La production est terminée.","انتهى الإنتاج.","Production is complete."],
   ["Il reste encore des produits à traiter.","لا تزال هناك منتجات يجب معالجتها.","There are still products to process."],
   ["Il y a un défaut à signaler.","يوجد عطل يجب الإبلاغ عنه.","There is a fault to report."],
   ["J'ai déjà informé le responsable.","لقد أبلغت المسؤول بالفعل.","I have already informed the supervisor."],
   ["Voici les informations concernant la machine.","إليك المعلومات المتعلقة بالآلة.","Here is the information about the machine."],
   ["Attention, la machine est consignée. Ne la redémarrez pas.","انتبه، الآلة مؤمّنة ومعزولة الطاقة. لا تعِد تشغيلها.","Warning, the machine is locked out. Do not restart it."]];
  d.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+=H2('20. Production et qualité – الحديث عن الإنتاج والجودة');
  const e=[
   ["Combien de produits avons-nous fabriqués aujourd'hui ?","كم منتجاً صنعنا اليوم؟","How many products have we made today?"],
   ["La quantité produite est conforme à l'objectif.","الكمية المنتجة مطابقة للهدف.","The quantity produced meets the target."],
   ["Il y a des produits non conformes.","توجد منتجات غير مطابقة للمواصفات.","There are non-conforming products."],
   ["Il faut contrôler la qualité du produit fini.","يجب فحص جودة المنتج النهائي.","We must check the quality of the finished product."],
   ["Nous avons pris du retard dans la production.","تأخرنا في الإنتاج.","We are behind schedule in production."],
   ["Le rendement de la machine est satisfaisant.","مردود الآلة مُرضٍ.","The machine's output is satisfactory."]];
  e.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+=H2('21. Phrases par machine – عبارات خاصة بكل آلة');
  h+=sub('PALETTICC – Palettisation');
  h+=photo('com-pal.jpg');
  h+=tr("Les cartons sont mal empilés sur la palette.","الصناديق مكدسة بشكل غير صحيح على المنصة.","The boxes are incorrectly stacked on the pallet.");
  h+=tr("Le préhenseur ne saisit pas correctement le carton.","الماسك لا يمسك الصندوق بشكل صحيح.","The gripper does not pick up the box correctly.");
  h+=sub('RECYCLICC SIMPLEX – Recyclage');
  h+=photo('com-rcs.jpg');
  h+=tr("La matière n'est pas suffisamment broyée.","المادة لم تُفرم بشكل كافٍ.","The material is not shredded enough.");
  h+=tr("Le bloc compacté n'a pas la bonne forme.","كتلة المادة المضغوطة ليس لها الشكل الصحيح.","The compacted block does not have the correct shape.");
  h+=sub('RAVOUX – Remplissage des flacons');
  h+=photo('com-rav.jpg');
  h+=tr("Le flacon n'est pas bien positionné.","القارورة ليست موضوعة بشكل صحيح.","The bottle is not correctly positioned.");
  h+=tr("Le nombre de comprimés ne correspond pas à la consigne.","عدد الأقراص لا يتوافق مع القيمة المحددة.","The number of tablets does not match the setting.");
  h+=H2('22. Vocabulaire professionnel – مفردات مهنية جديدة');
  const v=[["Une panne","عطل","A breakdown"],["Un arrêt de production","توقف الإنتاج","Production stoppage"],["Une intervention","تدخل تقني","An intervention"],["Le technicien","الفني","The technician"],["Le rendement","المردود الإنتاجي","Output"],["La conformité","المطابقة","Compliance"],["La non-conformité","عدم المطابقة","Non-conformity"],["La transmission de poste","تسليم الوردية","Shift handover"],["Le compte rendu","تقرير العمل","Work report"],["La consignation","عزل وتأمين مصادر الطاقة","Lockout/tagout"]];
  v.forEach(x=>{ h+=voc(x[0],x[1],x[2]); });
  h+=H2('23. Dialogue réel – حوار واقعي بين العامل ومسؤول المصنع');
  h+=tr("Responsable : Pourquoi la production est-elle arrêtée ?","المسؤول: لماذا الإنتاج متوقف؟","Supervisor: Why is production stopped?");
  h+=tr("Opérateur : Il y a un défaut sur la machine.","العامل: يوجد عطل في الآلة.","Operator: There is a fault on the machine.");
  h+=tr("Responsable : Avez-vous identifié le problème ?","المسؤول: هل حددت المشكلة؟","Supervisor: Have you identified the problem?");
  h+=tr("Opérateur : J'ai remarqué un message d'erreur sur l'écran.","العامل: لاحظت رسالة خطأ على الشاشة.","Operator: I noticed an error message on the screen.");
  h+=tr("Responsable : Avez-vous prévenu la maintenance ?","المسؤول: هل أبلغت الصيانة؟","Supervisor: Have you informed maintenance?");
  h+=tr("Opérateur : Oui, j'ai déjà signalé le problème.","العامل: نعم، لقد أبلغت عن المشكلة بالفعل.","Operator: Yes, I have already reported the problem.");
  h+=H2('Phrase en or – الجملة الذهبية');
  h+=tr("Je vérifie la machine, je respecte les consignes de sécurité, je surveille la production et je signale immédiatement toute anomalie au responsable.","أفحص الآلة، وأحترم تعليمات السلامة، وأراقب الإنتاج، وأبلغ المسؤول فوراً عن أي خلل.","I check the machine, follow safety instructions, monitor production and immediately report any abnormality to the supervisor.");
  h+=note('اختبر نفسك من القائمة: 🎯 اختبار التواصل المهني — 5 أسئلة');
  fin(h);
};

window.COM5Q=[
 jq("Comment dire : الإنتاج متوقف بسبب عطل؟","La production est arrêtée à cause d'un défaut.","La production est terminée.","La machine est prête.","La production est arrêtée à cause d'un défaut."),
 jq("Comment demander un technicien de maintenance ?","Pouvez-vous envoyer un technicien ?","Pouvez-vous fermer la porte ?","Pouvez-vous charger les cartons ?","Pouvez-vous envoyer un technicien ?"),
 jq("Comment dire : انتهيت من ورديتي؟","J'ai terminé mon poste.","Je commence mon poste.","Je règle la machine.","J'ai terminé mon poste."),
 jq("Comment dire : توجد منتجات غير مطابقة؟","Il y a des produits non conformes.","Les produits sont conformes.","Les produits sont terminés.","Il y a des produits non conformes."),
 jq("Comment dire : الماسك لا يمسك الصندوق جيداً؟","Le préhenseur ne saisit pas correctement le carton.","Le convoyeur fonctionne normalement.","Le carton est expédié.","Le préhenseur ne saisit pas correctement le carton.")];
})();
