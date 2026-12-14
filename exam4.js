// ===== Examen général 4 systèmes + ECOLPAP questions du professeur =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
function mk(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const voc=(fr,ar,en)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.82rem">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const H2=(t)=>'<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">'+t+'</div>';
  const sub=(t)=>'<div dir="ltr" style="text-align:left;margin:8px 0 2px;font-size:.9rem;font-weight:700;color:#7dd3fc">'+t+'</div>';
  const note=(ar)=>'<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">'+ar+'</div>';
  const fin=(h)=>{ show('<div style="padding:4px">'+h+'</div>'); };
  return {tr,voc,H2,sub,note,fin};
}

window.viewExam4=function(){
  const {tr,voc,H2,sub,note,fin}=mk();
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">🎓 <b>Examen général des 4 systèmes</b><br>ECOLPAP · RECYCLICC · PALETTICC · RAVOUX</div>';
  h+=H2('1. Questions et réponses – أسئلة وأجوبة');
  const qa=[
   ["Question 1 : Quel système transforme le papier en produit compacté ?","ECOLPAP.","الجواب: آلة ECOLPAP.","Answer: ECOLPAP."],
   ["Question 2 : Quel système fabrique des briquettes ?","RECYCLICC.","الجواب: آلة RECYCLICC.","Answer: RECYCLICC."],
   ["Question 3 : Quel système réalise la palettisation ?","PALETTICC.","الجواب: آلة PALETTICC.","Answer: PALETTICC."],
   ["Question 4 : Quel système remplit les flacons avec des comprimés ?","RAVOUX.","الجواب: آلة RAVOUX.","Answer: RAVOUX."],
   ["Question 5 : Que signifie MOE ?","Matière d'Œuvre d'Entrée.","الجواب: المادة التي تدخل إلى الآلة.","Answer: Input material."],
   ["Question 6 : Que signifie MOS ?","Matière d'Œuvre de Sortie.","الجواب: المنتج الذي يخرج من الآلة.","Answer: Output product."],
   ["Question 7 : Quel système utilise une ventouse ?","Le système RAVOUX utilise une ventouse pour manipuler certains éléments.","الجواب: آلة RAVOUX تستخدم كأس شفط لتحريك بعض العناصر.","Answer: RAVOUX uses a suction cup to handle certain components."],
   ["Question 8 : Quel système utilise un préhenseur pour déplacer les cartons ?","PALETTICC.","الجواب: آلة PALETTICC.","Answer: PALETTICC."],
   ["Question 9 : Quel système possède des surfaces pouvant dépasser 100 °C ?","ECOLPAP, selon sa fiche de sécurité.","الجواب: ECOLPAP، حسب بطاقة السلامة.","Answer: ECOLPAP, according to its safety sheet."],
   ["Question 10 : Quel système utilise un broyeur ?","RECYCLICC et RHINO possèdent des fonctions de broyage.","الجواب: RECYCLICC وRHINO لديهما وظائف طحن.","Answer: RECYCLICC and RHINO have shredding functions."]];
  qa.forEach(x=>{
    h+='<div style="margin:8px 0;padding:8px 10px;background:rgba(255,255,255,.03);border-radius:9px">';
    h+='<div dir="ltr" style="font-weight:700;color:#7dd3fc;font-size:.88rem">'+x[0]+'</div>';
    h+=tr("Réponse : "+x[1],x[2],x[3]);
    h+='</div>';
  });
  h+=H2('2. Vocabulaire technique commun – مفردات تقنية مشتركة');
  const v=[["Automatisme","الأتمتة","Automation"],["Système automatisé","نظام مؤتمت","Automated system"],["Capteur","حساس","Sensor"],["Actionneur","مشغّل","Actuator"],["Vérin","أسطوانة","Cylinder"],["Électrovanne","صمام كهربائي","Solenoid valve"],["Moteur électrique","محرك كهربائي","Electric motor"],["Convoyeur","ناقل","Conveyor"],["Armoire électrique","خزانة كهربائية","Electrical cabinet"],["Pupitre de commande","لوحة التحكم","Control panel"],["IHM","واجهة الإنسان والآلة","HMI"],["Cycle automatique","دورة آلية","Automatic cycle"],["Défaut","عطل","Fault"],["Alarme","إنذار","Alarm"],["Sécurité","سلامة","Safety"],["Arrêt d'urgence","إيقاف طوارئ","Emergency stop"]];
  v.forEach(x=>{ h+=voc(x[0],x[1],x[2]); });
  h+=H2('3. Examen blanc – الاختبار الشامل');
  h+=note('اختبر نفسك من القائمة: 🎯 الامتحان الشامل — 10 أسئلة');
  h+=H2('4. Phrases pour l\'examen pratique – جمل للامتحان العملي');
  h+=note('احفظ هذه الجمل لأنها تساعدك على شرح أي نظام أمام الأستاذ:');
  h+=tr("Je présente le système et sa fonction principale.","أشرح النظام ووظيفته الرئيسية.","I present the system and its main function.");
  h+=tr("J'identifie la matière d'œuvre d'entrée et la matière d'œuvre de sortie.","أحدد المادة الداخلة والمنتج الخارج.","I identify the input material and the output product.");
  h+=tr("Je vérifie les dispositifs de sécurité avant le démarrage.","أتحقق من أجهزة السلامة قبل التشغيل.","I check the safety devices before starting.");
  h+=tr("Je surveille le cycle automatique et je contrôle le produit fini.","أراقب الدورة الآلية وأفحص المنتج النهائي.","I monitor the automatic cycle and inspect the finished product.");
  fin(h);
};

window.viewEcoQA=function(){
  const {tr,voc,H2,sub,note,fin}=mk();
  let h='';
  h+='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">📄 <b>ECOLPAP – Questions du professeur pendant le TP</b><br>20 سؤالاً وجواباً بالفرنسية مع الترجمة — احفظها للتطبيق العملي</div>';
  const sections=[
   ["1. Questions sur le fonctionnement – أسئلة عن تشغيل الآلة",[
    ["Quel est le rôle du système ECOLPAP ?","Il transforme les feuilles de papier en produit compacté.","يحوّل أوراق الورق إلى منتج مضغوط.","It transforms paper sheets into a compacted product."],
    ["Que faut-il vérifier avant le démarrage ?","Je vérifie la sécurité, l'état de la machine et les alimentations.","أتحقق من السلامة وحالة الآلة ومصادر التغذية.","I check safety, the machine condition and the supplies."],
    ["Que signifie DCY ?","DCY signifie Départ Cycle.","تعني بدء دورة التشغيل.","It means Cycle Start."],
    ["À quoi sert le mode AUTO ?","Il permet le fonctionnement automatique du système.","يسمح بالتشغيل الآلي للنظام.","It enables automatic operation."],
    ["Combien de feuilles peut-on introduire à la fois ?","Deux feuilles au maximum, selon la consigne de la machine.","ورقتان كحد أقصى حسب تعليمات الآلة.","A maximum of two sheets, according to the machine instructions."]]],
   ["2. Électricité et air comprimé – الكهرباء والهواء المضغوط",[
    ["Quel est le rôle de l'interrupteur principal ?","Il permet d'alimenter électriquement le système.","يسمح بتغذية النظام بالكهرباء.","It supplies electrical power to the system."],
    ["À quoi sert la vanne d'air comprimé ?","Elle commande l'alimentation en air comprimé.","تتحكم في إمداد الآلة بالهواء المضغوط.","It controls the compressed-air supply."],
    ["Que signifie IHM ?","Interface Homme-Machine.","واجهة الإنسان والآلة.","Human-Machine Interface."],
    ["À quoi sert l'IHM ?","Elle permet de surveiller et de commander le système.","تسمح بمراقبة النظام والتحكم به.","It allows the operator to monitor and control the system."],
    ["Que signifie acquitter un défaut ?","Cela signifie confirmer la prise en compte du défaut après vérification de sa cause.","يعني تأكيد استلام العطل بعد التحقق من سببه.","It means acknowledging a fault after checking its cause."]]],
   ["3. Sécurité – السلامة",[
    ["Quels sont les principaux risques sur ECOLPAP ?","Les risques d'écrasement et de brûlure par les surfaces chaudes.","مخاطر السحق والحروق بسبب الأسطح الساخنة.","Crushing hazards and burns from hot surfaces."],
    ["Que signifie EPI ?","Équipements de Protection Individuelle.","معدات الوقاية الشخصية.","Personal Protective Equipment."],
    ["Pourquoi faut-il porter les EPI ?","Pour protéger l'opérateur contre les risques professionnels.","لحماية العامل من المخاطر المهنية.","To protect the operator from workplace hazards."],
    ["Quand utilise-t-on l'arrêt d'urgence ?","En cas de danger ou de situation d'urgence.","عند وجود خطر أو حالة طوارئ.","In case of danger or emergency."],
    ["Peut-on toucher une surface chaude ?","Non, il faut respecter les consignes et éviter tout contact.","لا، يجب احترام التعليمات وتجنب لمسها.","No, instructions must be followed and contact avoided."]]],
   ["4. MOE, MOS et qualité – الأسئلة النوعية",[
    ["Quelle est la MOE de ECOLPAP ?","Les feuilles de papier.","أوراق الورق.","Paper sheets."],
    ["Quelle est la MOS de ECOLPAP ?","Le produit de papier compacté.","منتج الورق المضغوط.","The compacted paper product."],
    ["Que signifie un produit conforme ?","Un produit qui respecte les critères de qualité demandés.","منتج يطابق معايير الجودة المطلوبة.","A product that meets the required quality criteria."],
    ["Que signifie un produit non conforme ?","Un produit qui ne respecte pas un ou plusieurs critères.","منتج لا يطابق معياراً واحداً أو أكثر.","A product that fails to meet one or more criteria."],
    ["Que faites-vous si le produit est non conforme ?","Je l'écarte, je signale le problème et je préviens l'enseignant.","أعزل المنتج، وأبلغ عن المشكلة، وأخبر الأستاذ.","I separate the product, report the problem and inform the instructor."]]]];
  let n=0;
  sections.forEach(sec=>{
    h+=H2(sec[0]);
    sec[1].forEach(x=>{
      n++;
      h+='<div style="margin:8px 0;padding:8px 10px;background:rgba(255,255,255,.03);border-radius:9px">';
      h+='<div dir="ltr" style="font-weight:700;color:#7dd3fc;font-size:.88rem">Question '+n+' : '+x[0]+'</div>';
      h+=tr(x[1],x[2],x[3]);
      h+='</div>';
    });
  });
  h+=H2('5. Test oral – اختبار شفهي');
  h+=note('اختبر نفسك من القائمة: 🎯 الاختبار الشفهي ECOLPAP — 8 أسئلة');
  fin(h);
};

function jq(q,correct,wrong1,wrong2,expl){
  const opts=[correct,wrong1,wrong2].map(t=>({ar:t,fr:t,en:t}));
  const q3={ar:q,fr:q,en:q};
  const e={ar:expl,fr:expl,en:expl};
  const correctOpt=opts[0];
  for(let i=opts.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=opts[i]; opts[i]=opts[j]; opts[j]=t; }
  return {q:q3,opts:opts,correct:opts.indexOf(correctOpt),hint:{ar:'🎧',fr:'🎧',en:'🎧'},expl:e};
}
window.EXAM4Q=[
 jq("Quel système compacte les feuilles de papier ?","ECOLPAP","RAVOUX","PALETTICC","ECOLPAP transforme les feuilles de papier en produit compacté."),
 jq("Quel système produit des briquettes ?","RECYCLICC","RAVOUX","PALETTICC","RECYCLICC produit des briquettes par compression."),
 jq("Quel système empile les cartons sur une palette ?","PALETTICC","ECOLPAP","RAVOUX","PALETTICC réalise la palettisation des cartons."),
 jq("Quel système remplit les flacons avec des comprimés ?","RAVOUX","RECYCLICC","ECOLPAP","RAVOUX remplit les flacons avec des comprimés."),
 jq("Que signifie MOE ?","Matière d'Œuvre d'Entrée","Machine Opérationnelle Électrique","Moteur d'Ouverture Externe","MOE = Matière d'Œuvre d'Entrée — la matière qui entre dans la machine."),
 jq("Que signifie MOS ?","Matière d'Œuvre de Sortie","Mode Opératoire Sécurisé","Moteur de Sortie","MOS = Matière d'Œuvre de Sortie — le produit qui sort de la machine."),
 jq("Quel système utilise une ventouse ?","RAVOUX","ECOLPAP","RECYCLICC","RAVOUX utilise une ventouse pour manipuler certains éléments."),
 jq("Quel système utilise un préhenseur pour les cartons ?","PALETTICC","RECYCLICC","ECOLPAP","PALETTICC utilise un préhenseur pour déplacer les cartons."),
 jq("Que signifie AU ?","Arrêt d'Urgence","Automatisme Universel","Alimentation Utilisateur","AU = Arrêt d'Urgence — l'arrêt d'urgence de la machine."),
 jq("Quel élément détecte la présence d'un objet ?","Un capteur","Une palette","Une trémie","Le capteur détecte la présence d'un objet.")];
window.ECOORQ=[
 jq("Que signifie DCY ?","Départ Cycle","Détection Cyclique","Dispositif de Commande","DCY signifie Départ Cycle — le démarrage du cycle."),
 jq("Quelle est la MOE de ECOLPAP ?","Les feuilles de papier","Les briquettes","Les cartons","La MOE de ECOLPAP est les feuilles de papier."),
 jq("Quelle est la MOS de ECOLPAP ?","Le produit de papier compacté","Les flacons remplis","La palette","La MOS de ECOLPAP est le produit de papier compacté."),
 jq("Quel est le rôle de l'IHM ?","Surveiller et commander le système","Compacter le papier","Alimenter la machine","L'IHM permet de surveiller et de commander le système."),
 jq("Quels sont les principaux risques sur ECOLPAP ?","Écrasement et brûlure","Électrocution uniquement","Aucun risque","Les principaux risques sont l'écrasement et les brûlures par les surfaces chaudes."),
 jq("Quand utilise-t-on l'arrêt d'urgence ?","En cas de danger","Pour arrêter la production normalement","À chaque fin de cycle","L'arrêt d'urgence s'utilise en cas de danger ou de situation d'urgence."),
 jq("Que signifie EPI ?","Équipements de Protection Individuelle","Éléments de Production Industrielle","Ensemble de Pièces Interchangeables","EPI = Équipements de Protection Individuelle."),
 jq("Que faites-vous en cas de non-conformité ?","J'écarte le produit et je préviens l'enseignant","Je continue la production","Je modifie les paramètres","Un produit non conforme doit être écarté et signalé à l'enseignant.")];
})();
