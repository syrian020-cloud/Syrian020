// ===== Quiz série chronologie d'un lot (tests 1-3) =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
function jq(q,correct,wrongs,expl){
  const opts=[correct].concat(wrongs).map(t=>({ar:t,fr:t,en:t}));
  const correctOpt=opts[0];
  for(let i=opts.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=opts[i]; opts[i]=opts[j]; opts[j]=t; }
  return {q:{ar:q,fr:q,en:q},opts:opts,correct:opts.indexOf(correctOpt),hint:{ar:'🎧',fr:'🎧',en:'🎧'},expl:{ar:expl,fr:expl,en:expl}};
}
window.LOTS1Q=[
 jq("Quel est le lot en cours de production ?","Lot L",["Lot L-1","Lot L+1"],"Le lot L est le lot en cours de production."),
 jq("Que signifie VDZ ?","Vide de zone",["Vide de chaîne","Vérification de zone"],"VDZ = Vide de zone — إخلاء المنطقة."),
 jq("Que signifie VDC ?","Vide de chaîne",["Validation du conditionnement","Vérification des compteurs"],"VDC = Vide de chaîne — إخلاء خط الإنتاج."),
 jq("Quand commence-t-on à remplir la documentation du lot L ?","Pendant la préparation du lot L",["Après la fin du lot","Pendant le stockage du lot L-1"],"On commence la documentation pendant la préparation du lot L."),
 jq("Combien de premiers MOS faut-il contrôler au démarrage des systèmes ?","Les 10 premiers MOS",["Les 5 premiers MOS","Les 20 premiers MOS"],"On contrôle les 10 premiers MOS."),
 jq("Que faut-il faire en cas de non-conformité pendant la production ?","Arrêter immédiatement les équipements et prévenir les services concernés",["Continuer la production","Cacher le produit"],"On arrête les équipements et on prévient les services concernés."),
 jq("Que signifie MOS dans la fiche ?","Matière ou produit en sortie",["Matière originale stockée","Machine opérationnelle de sécurité"],"MOS = Matière ou produit en sortie."),
 jq("Que faut-il faire à la fin du lot L avec les compteurs ?","Les remettre à zéro",["Les laisser fonctionner","Les supprimer de la documentation"],"On remet les compteurs à zéro à la fin du lot."),
 jq("Où reste la documentation du lot L-1 après son contrôle à la livraison ?","En zone de stockage du lot L-1",["En zone de production du lot L","À l'entrée des personnels"],"La documentation du lot L-1 reste en zone de stockage L-1."),
 jq("Que signifie la réconciliation du lot ?","Comparer le nombre de produits en entrée et en sortie",["Nettoyer les systèmes","Changer les paramètres de la machine"],"Réconciliation = entrées = sorties.")];
window.LOTS2Q=[
 jq("Quelle est la première étape de préparation du lot L ?","Effectuer le vide de zone",["Charger les systèmes","Démarrer la production"],"La première étape est le vide de zone."),
 jq("Après le vide de zone, que faut-il commencer à remplir ?","La documentation du lot L",["Le rapport de maintenance","La fiche de nettoyage personnelle"],"Après le VDZ, on commence la documentation du lot L."),
 jq("Avant de démarrer la production, que faut-il faire avec les recettes ?","Les paramétrer et contrôler leur conformité",["Les supprimer","Les envoyer à la logistique"],"On paramètre les recettes et on contrôle leur conformité."),
 jq("Combien de personnes différentes documentent le VDC de fin de lot L+1 ?","Deux personnes",["Une personne","Trois personnes"],"Le VDC est documenté par deux personnes différentes."),
 jq("Après le démarrage des systèmes, quels produits contrôle-t-on ?","Les dix premiers MOS",["Les dix dernières palettes","Tous les déchets"],"On contrôle les dix premiers MOS."),
 jq("Pendant la production, que faut-il effectuer régulièrement ?","Le contrôle périodique",["La préparation du lot suivant uniquement","La destruction de tous les produits"],"On effectue les contrôles périodiques pendant la production."),
 jq("Quand faut-il préparer les tests équipements de fin de lot ?","Lorsque la fin du lot approche",["Au début de la formation","Après le lot suivant"],"On prépare les tests lorsque la fin du lot approche."),
 jq("Que fait-on après le déchargement du reste du produit et des articles ?","On documente leur réintégration",["On les mélange avec le lot suivant","On les abandonne dans la zone"],"On documente leur réintégration."),
 jq("Quand effectue-t-on la réconciliation du lot L ?","À la fin du lot",["Pendant la préparation uniquement","Avant de recevoir les matières"],"La réconciliation se fait à la fin du lot."),
 jq("Quelle étape vient après la fin du lot L ?","Commencer la préparation du lot suivant",["Recommencer le lot L","Supprimer la documentation"],"Après la fin du lot L, on commence la préparation du lot suivant.")];
window.LOTVFQ=[
 jq("Le lot L est le lot en cours de production. — Vrai ou Faux ?","Vrai",["Faux"],"Vrai — le lot L est le lot en cours de production."),
 jq("Le VDZ signifie Vide de chaîne. — Vrai ou Faux ?","Faux",["Vrai"],"Faux — VDZ = Vide de zone ; VDC = Vide de chaîne."),
 jq("Le VDC doit être documenté par deux personnes différentes selon la fiche. — Vrai ou Faux ?","Vrai",["Faux"],"Vrai — le VDC est documenté par deux personnes différentes."),
 jq("Il faut contrôler les dix premiers MOS au démarrage des systèmes. — Vrai ou Faux ?","Vrai",["Faux"],"Vrai — on contrôle les dix premiers MOS."),
 jq("Les produits ou MOS utilisés pour les tests pendant la production peuvent être remis en production. — Vrai ou Faux ?","Faux",["Vrai"],"Faux — les produits testés sont mis en déchets, jamais remis en production."),
 jq("Pendant la production, il faut surveiller les paramètres des systèmes automatisés. — Vrai ou Faux ?","Vrai",["Faux"],"Vrai — on surveille les paramètres des systèmes automatisés."),
 jq("En cas de non-conformité, il faut continuer la production sans prévenir personne. — Vrai ou Faux ?","Faux",["Vrai"],"Faux — on arrête immédiatement les équipements et on prévient les responsables."),
 jq("La réconciliation compare le nombre de produits en entrée et en sortie. — Vrai ou Faux ?","Vrai",["Faux"],"Vrai — entrées = sorties."),
 jq("La documentation du lot L-1 reste avec le lot en zone de stockage L-1. — Vrai ou Faux ?","Vrai",["Faux"],"Vrai — elle reste en zone de stockage L-1."),
 jq("Le PP signifie palette vide. — Vrai ou Faux ?","Faux",["Vrai"],"Faux — PP = palette produit ; PV = palette vide.")];

window.viewLotRev=function(){
  const spk=(txt,lang)=>'<button onclick="speak(this.dataset.t,this.dataset.l)" data-t="'+txt.replace(/"/g,'&quot;')+'" data-l="'+lang+'" style="background:none;border:none;font-size:.95rem;cursor:pointer;padding:0 2px">🔊</button>';
  const tr=(fr,ar,en)=>'<div style="margin:7px 0;padding-bottom:6px;border-bottom:1px dashed rgba(255,255,255,.07)"><div dir="ltr" style="text-align:left">🇫🇷 '+fr+' '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.85rem;margin-top:2px">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.85rem;margin-top:2px">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const voc=(fr,ar,en)=>'<div style="margin:4px 0;padding:5px 8px;background:rgba(255,255,255,.03);border-radius:8px"><div dir="ltr" style="text-align:left;font-size:.9rem">🇫🇷 <b>'+fr+'</b> '+spk(fr,'fr')+'</div><div dir="rtl" style="text-align:right;color:var(--text2);font-size:.82rem">🇸🇾 '+ar+' '+spk(ar,'ar')+'</div><div dir="ltr" style="text-align:left;color:var(--text2);font-size:.82rem">🇬🇧 '+en+' '+spk(en,'en')+'</div></div>';
  const H2=(t)=>'<div style="font-weight:800;color:var(--gold);margin:18px 0 4px;font-size:1.02rem;border-top:1px solid var(--line);padding-top:12px">'+t+'</div>';
  let h='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.87rem;line-height:2">📋 <b>Révision — Chronologie et abréviations</b><br>مراجعة التسلسل الزمني والاختصارات قبل الاختبارات</div>';
  h+=H2("L'ordre chronologique — التسلسل الزمني");
  h+=tr("1. Préparation du lot L.","1. تحضير الدفعة الحالية.","1. Preparation of batch L.");
  h+=tr("2. En cours de production du lot L.","2. أثناء إنتاج الدفعة.","2. During production of batch L.");
  h+=tr("3. La fin du lot L.","3. إنهاء الدفعة وتوثيق الحسابات.","3. End of batch L.");
  h+=tr("4. Préparation du lot L-1.","4. تحضير الدفعة التالية في منطقة التخزين L-1.","4. Preparation of batch L-1.");
  h+=tr("5. Commencer le lot suivant.","5. بدء تحضير الدفعة التالية.","5. Start the next batch.");
  h+=H2('Vocabulaire à mémoriser — مفردات للحفظ');
  const v=[["Dans l'ordre chronologique","حسب الترتيب الزمني","In chronological order"],["Au début du lot","في بداية الدفعة","At the beginning of the batch"],["Pendant la production","أثناء الإنتاج","During production"],["À la fin du lot","في نهاية الدفعة","At the end of the batch"],["L'étape suivante","المرحلة التالية","The next step"],["Respecter l'ordre des opérations","احترام ترتيب العمليات","Follow the order of operations"]];
  v.forEach(x=>{ h+=voc(x[0],x[1],x[2]); });
  h+=H2('Les abréviations — الاختصارات');
  const ab=[["VDZ = Vide de zone","إخلاء المنطقة","Area clearance"],["VDC = Vide de chaîne","إخلاء خط الإنتاج","Line clearance"],["PP = Palette produit","منصة المنتج","Product pallet"],["PA = Palette article","منصة مواد التغليف","Packaging-material pallet"],["PV = Palette vide","منصة فارغة","Empty pallet"],["MOE = Matière ou produit en entrée","المادة أو المنتج الداخل","Input material or product"],["MOS = Matière ou produit en sortie","المادة أو المنتج الخارج","Output material or product"]];
  ab.forEach(x=>{ h+=voc(x[0],x[1],x[2]); });
  h+=H2('Phrases à retenir — جمل للحفظ');
  h+=tr("Je prépare le lot, je contrôle la production, je documente les opérations et je réalise la réconciliation à la fin du lot.","أحضّر الدفعة، وأراقب الإنتاج، وأوثّق العمليات، وأجري المطابقة الحسابية في نهاية الدفعة.","I prepare the batch, monitor production, document operations and perform reconciliation at the end of the batch.");
  h+=tr("En cas de non-conformité, j'arrête immédiatement les équipements et je préviens la supervision, le service qualité et la maintenance si nécessaire.","في حالة عدم المطابقة، أوقف المعدات فورًا وأبلغ الإشراف وقسم الجودة والصيانة عند الحاجة.","In case of non-conformity, I immediately stop the equipment and inform supervision, quality and maintenance if necessary.");
  show('<div style="padding:4px">'+h+'</div>');
};
})();
