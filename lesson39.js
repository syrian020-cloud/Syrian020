// ===== Leçon 39 ECOLPAP pannes + RAVOUX QCM =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
function mk(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const voc=(fr,ar,en)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.82rem">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const H2=(t)=>'<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">'+t+'</div>';
  const note=(ar)=>'<div dir="rtl" style="text-align:right;margin:6px 0;font-size:.88rem;color:var(--text2)">'+ar+'</div>';
  return {tr,voc,H2,note,fin:(h)=>{show('<div style="padding:4px">'+h+'</div>');}};
}
function jq(q,correct,wrong1,wrong2,expl){
  const opts=[correct,wrong1,wrong2].map(t=>({ar:t,fr:t,en:t}));
  const correctOpt=opts[0];
  for(let i=opts.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=opts[i]; opts[i]=opts[j]; opts[j]=t; }
  return {q:{ar:q,fr:q,en:q},opts:opts,correct:opts.indexOf(correctOpt),hint:{ar:'🎧',fr:'🎧',en:'🎧'},expl:{ar:expl,fr:expl,en:expl}};
}

window.viewEcoPannes=function(){
  const {tr,voc,H2,note,fin}=mk();
  let h='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">📄 <b>ECOLPAP — Pannes et anomalies</b><br>الدرس 39: الأعطال والمشكلات وحلولها</div>';
  h+=H2('1. Pannes électriques et de commande – أعطال الكهرباء والتحكم');
  const s1=[
   ["La machine ne démarre pas.","الآلة لا تعمل.","The machine does not start."],
   ["L'alimentation électrique est coupée.","التغذية الكهربائية مقطوعة.","The power supply is disconnected."],
   ["L'interrupteur principal est sur arrêt.","المفتاح الرئيسي في وضع الإيقاف.","The main switch is OFF."],
   ["L'écran tactile ne répond pas.","شاشة اللمس لا تستجيب.","The touchscreen is not responding."],
   ["Un défaut apparaît sur l'IHM.","يظهر عطل على شاشة التحكم.","A fault appears on the HMI."]];
  s1.forEach(x=>{ h+=tr(x[0],x[1],x[2]); });
  h+=H2('2. Pannes pneumatiques – أعطال الهواء المضغوط');
  h+=tr("La vanne d'air comprimé est fermée.","صمام الهواء المضغوط مغلق.","The compressed air valve is closed.");
  h+=tr("La pression d'air est insuffisante.","ضغط الهواء غير كافٍ.","The air pressure is insufficient.");
  h+=tr("Il y a une fuite d'air.","يوجد تسرب للهواء.","There is an air leak.");
  h+=H2('3. Pannes du cycle – أعطال دورة التشغيل');
  h+=tr("Le cycle ne démarre pas.","دورة التشغيل لا تبدأ.","The cycle does not start.");
  h+=tr("Le bouton DCY ne fonctionne pas.","زر DCY لا يعمل.","The DCY button does not work.");
  h+=tr("La machine est en mode manuel.","الآلة في الوضع اليدوي.","The machine is in manual mode.");
  h+=tr("La machine ne passe pas en mode automatique.","الآلة لا تنتقل إلى الوضع التلقائي.","The machine does not switch to automatic mode.");
  h+=H2('4. Pannes papier et produit – أعطال الورق والمنتج');
  h+=tr("Le papier est bloqué.","الورق عالق.","The paper is jammed.");
  h+=tr("Il y a trop de feuilles dans la trémie.","توجد أوراق كثيرة في قادوس التغذية.","There are too many sheets in the hopper.");
  h+=tr("Le papier ne descend pas correctement.","الورق لا ينزل بشكل صحيح.","The paper is not feeding correctly.");
  h+=tr("Le produit fini n'est pas conforme.","المنتج النهائي غير مطابق للمواصفات.","The finished product is non-compliant.");
  h+=H2('5. Alarmes importantes – الإنذارات المهمة');
  h+=tr("Rotation non à 0 (ACTIF).","الدوران ليس عند الصفر – الإنذار نشط.","Rotation not at zero – alarm active.");
  h+=tr("La température est trop élevée.","درجة الحرارة مرتفعة جداً.","The temperature is too high.");
  h+=tr("Le système est en défaut.","النظام في حالة عطل.","The system is in a fault state.");
  h+=tr("Il faut acquitter le défaut après vérification.","يجب الإقرار بالعطل بعد التحقق من سببه.","The fault must be acknowledged after checking its cause.");
  h+=H2('6. Expliquer le problème au responsable – كيف تشرح المشكلة للمشرف');
  h+=tr("Le système ECOLPAP ne démarre pas.","نظام ECOLPAP لا يبدأ التشغيل.","The ECOLPAP system does not start.");
  h+=tr("Il y a un défaut sur l'écran tactile.","يوجد عطل على شاشة اللمس.","There is a fault on the touchscreen.");
  h+=tr("Le papier est bloqué dans la machine.","الورق عالق داخل الآلة.","The paper is jammed inside the machine.");
  h+=tr("Je préfère arrêter la machine et demander de l'aide.","أفضل إيقاف الآلة وطلب المساعدة.","I prefer to stop the machine and ask for help.");
  h+=H2('Phrase en or – الجملة الذهبية');
  h+=tr("En cas de défaut, j'arrête le système, je vérifie les informations affichées sur l'IHM et je préviens le responsable. Je ne redémarre pas la machine sans autorisation.","عند حدوث عطل، أوقف النظام وأتحقق من المعلومات الظاهرة على شاشة التحكم وأبلغ المسؤول. لا أعيد تشغيل الآلة دون تصريح.","In case of a fault, I stop the system, check the information displayed on the HMI and inform the supervisor. I do not restart the machine without authorization.");
  h+=note('اختبر نفسك من القائمة: 🎯 امتحان ECOLPAP — 16 سؤالاً');
  fin(h);
};

window.viewRavQCM=function(){
  const {tr,voc,H2,note,fin}=mk();
  let h='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">💊 <b>RAVOUX — Mise en service et fonctionnement</b><br>مراجعة شاملة: خطوات التشغيل والحساس S2 والعداد والأعطال</div>';
  h+=H2('Vocabulaire RAVOUX – مفردات إضافية مهمة');
  h+=voc("Le flacon","القارورة","The bottle");
  h+=voc("Le bouchon","الغطاء أو السدادة","The cap");
  h+=voc("Le manipulateur pneumatique","الذراع الآلي الهوائي","The pneumatic manipulator");
  h+=voc("La ventouse","كأس الشفط","The suction cup");
  h+=voc("Le vérin pneumatique","الأسطوانة الهوائية","The pneumatic cylinder");
  h+=voc("Le capteur optique","المستشعر الضوئي","The optical sensor");
  h+=voc("Le comptage des comprimés","عدّ الأقراص","Tablet counting");
  h+=H2('Phrase en or – الجملة الذهبية');
  h+=tr("Le système RAVOUX permet de remplir les flacons avec un nombre précis de comprimés, puis de les fermer avec des bouchons.","يسمح نظام RAVOUX بتعبئة القوارير بعدد محدد من الأقراص، ثم إغلاقها بالسدادات.","The RAVOUX system fills bottles with a precise number of tablets and then closes them with caps.");
  h+=note('اختبر نفسك من القائمة: 🎯 امتحان RAVOUX — 20 سؤالاً');
  fin(h);
};

window.ECO16Q=[
 jq("Quelle est la fonction du système ECOLPAP ?","Transformer du papier en blocs compactés","Palettiser des cartons","Remplir des flacons","ECOLPAP transforme les feuilles de papier en produit compacté."),
 jq("Que signifie IHM ?","Interface Homme-Machine","Installation Hydraulique Manuelle","Interrupteur Haute Motorisation","IHM = Interface Homme-Machine."),
 jq("Quel bouton permet de lancer le cycle selon la fiche étudiée ?","DCY","AU","F1","DCY = Départ Cycle — le bouton qui lance le cycle."),
 jq("Combien de feuilles peut-on charger au maximum selon la consigne étudiée ?","Deux feuilles","Une feuille","Cinq feuilles","Deux feuilles au maximum, selon la consigne de la machine."),
 jq("Que signifie AUTO ?","Mode automatique","Mode arrêt","Mode maintenance","AUTO = mode automatique."),
 jq("Que signifie MANU ?","Mode manuel","Mode automatique","Mode urgence","MANU = mode manuel."),
 jq("Que signifie acquitter un défaut ?","Reconnaître le défaut après vérification","Supprimer physiquement la panne","Couper tous les câbles","Acquitter un défaut = confirmer la prise en compte après vérification de sa cause."),
 jq("Que signifie air comprimé ?","Air sous pression","Eau sous pression","Vapeur chaude","L'air comprimé est de l'air sous pression."),
 jq("Que faire si le papier est bloqué ?","Arrêter et appliquer la procédure de sécurité","Tirer dessus avec la main pendant le cycle","Augmenter la vitesse","On arrête et on applique la procédure de sécurité."),
 jq("Que signifie produit non conforme ?","Produit qui ne respecte pas les critères","Produit qui respecte les critères","Produit terminé et emballé","Un produit non conforme ne respecte pas un ou plusieurs critères."),
 jq("Que signifie arrêt d'urgence ?","Un arrêt en situation dangereuse","Un démarrage automatique","Un réglage de température","L'arrêt d'urgence sert en cas de danger."),
 jq("Que faire si une alarme de rotation apparaît ?","Vérifier l'état du système selon la procédure et prévenir le responsable","Ignorer l'alarme","Forcer le cycle","On vérifie l'état du système et on prévient le responsable."),
 jq("Quel est le rôle de la vanne ?","Commander le passage de l'air","Compter les feuilles","Afficher les alarmes","La vanne commande l'alimentation en air comprimé."),
 jq("Que signifie température élevée ?","Température trop haute","Température trop basse","Température normale","Température élevée = température trop haute."),
 jq("Qui peut intervenir sur une panne électrique ?","Une personne habilitée et autorisée","Tout opérateur","Un visiteur","Seule une personne habilitée et autorisée peut intervenir."),
 jq("Que signifie DCY ?","Départ cycle","Défaut cycle jaune","Détection carton","DCY = Départ Cycle.")];
window.RAV20Q=[
 jq("Quel est le premier élément à mettre sous tension ?","L'interrupteur principal","La vanne d'air","Le bouton DÉPART CYCLE","L'interrupteur principal est le premier élément à mettre sous tension."),
 jq("Quel écran s'allume après la mise sous tension ?","SIMATIC HMI","Écran ECOLPAP","Écran RHINO","L'écran SIMATIC HMI s'allume après la mise sous tension."),
 jq("À quoi sert la vanne d'air comprimé ?","À alimenter la machine en air comprimé","À compter les comprimés","À couper l'électricité","La vanne alimente la machine en air comprimé."),
 jq("Quel appareil indique la pression d'air ?","Le manomètre","Le capteur S2","Le compteur","Le manomètre indique la pression d'air."),
 jq("Quel produit est placé dans la trémie ?","Des comprimés","Des cartons","Des feuilles de papier","Les comprimés sont placés dans la trémie."),
 jq("À quoi sert la rampe ?","À guider les comprimés","À récupérer les cartons","À mesurer la température","La rampe guide les comprimés."),
 jq("Où vérifie-t-on les consignes de production ?","Sur l'écran SIMATIC HMI","Sur le manomètre","Sur la vanne","Les consignes de production se vérifient sur l'écran SIMATIC HMI."),
 jq("Que signifie « acquitter un défaut » ?","Reconnaître le défaut après vérification","Supprimer le défaut sans contrôle","Démarrer automatiquement","Acquitter un défaut = le reconnaître après vérification de sa cause."),
 jq("À quoi sert F1 INIT ?","À placer la machine en condition initiale","À arrêter l'électricité","À compter les flacons","F1 INIT place la machine en condition initiale."),
 jq("Que signifie EN SERVICE ?","La machine est mise en service","La machine est hors tension","La machine est en panne","EN SERVICE = la machine est mise en service."),
 jq("Quel bouton lance le cycle de production ?","DÉPART CYCLE","ARRÊT CYCLE","F1 INIT","DÉPART CYCLE lance le cycle de production."),
 jq("Quel bouton permet l'arrêt normal du cycle ?","ARRÊT CYCLE","DÉPART CYCLE","EN SERVICE","ARRÊT CYCLE permet l'arrêt normal du cycle."),
 jq("Quel capteur détecte le passage des comprimés selon la fiche étudiée ?","S2","S1","S10","Le capteur S2 détecte le passage des comprimés."),
 jq("Que fait le compteur lorsque les comprimés passent ?","Il s'incrémente","Il diminue toujours","Il s'éteint","Le compteur s'incrémente au passage des comprimés."),
 jq("Que signifie « condition initiale » ?","L'état de départ prévu pour la machine","La fin de production","Une panne électrique","La condition initiale est l'état de départ prévu pour la machine."),
 jq("Que signifie « bourrage » ?","Un blocage de comprimés ou de matériau","Un fonctionnement normal","Une mise sous tension","Un bourrage est un blocage de comprimés ou de matériau."),
 jq("Que faire si une alarme empêche le démarrage ?","Vérifier l'alarme et prévenir le responsable","Forcer le démarrage","Ignorer l'alarme","On vérifie l'alarme et on prévient le responsable."),
 jq("Pourquoi faut-il vérifier le nombre de comprimés ?","Pour respecter la consigne de production","Pour augmenter la pression d'air","Pour modifier le sens du moteur","On vérifie le nombre de comprimés pour respecter la consigne de production."),
 jq("Que signifie « arrêt d'urgence » ?","Un arrêt en cas de danger","Un arrêt normal en fin de cycle","Un démarrage rapide","L'arrêt d'urgence sert en cas de danger."),
 jq("Qui peut intervenir sur une panne électrique ?","Une personne habilitée et autorisée","Tout opérateur","Un visiteur","Seule une personne habilitée et autorisée peut intervenir.")];
})();
