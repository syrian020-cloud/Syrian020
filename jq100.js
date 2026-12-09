// ===== 100 Q&A machines industrielles — jeu =====
(function(){
const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
const PARTS=[
{icon:`🏭`,fr:`Connaissance générale`,ar:`المعرفة العامة بالآلات`,en:`General machine knowledge`,qa:[
[`Qu'est-ce qu'une machine industrielle ?`,`C'est un équipement utilisé pour réaliser une opération de production.`],
[`À quoi sert une machine automatisée ?`,`Elle réalise des opérations automatiquement.`],
[`Quelle est la différence entre une machine manuelle et une machine automatique ?`,`La machine manuelle nécessite l'intervention de l'opérateur, tandis que la machine automatique fonctionne selon un programme.`],
[`Qu'est-ce qu'un cycle de fonctionnement ?`,`C'est l'ensemble des opérations réalisées par une machine pour accomplir une tâche.`],
[`Qu'est-ce qu'un opérateur ?`,`C'est une personne qui utilise et surveille une machine.`],
[`Qu'est-ce qu'un poste de travail ?`,`C'est un endroit où une opération précise est réalisée.`],
[`À quoi sert une armoire électrique ?`,`Elle contient les équipements électriques de commande et de protection.`],
[`Qu'est-ce qu'un pupitre de commande ?`,`C'est un ensemble de boutons et de commandes permettant de piloter une machine.`],
[`Qu'est-ce qu'un voyant lumineux ?`,`C'est un indicateur qui informe l'opérateur sur l'état de la machine.`],
[`À quoi sert un arrêt d'urgence ?`,`Il permet d'arrêter rapidement la machine en cas de danger.`],
]},
{icon:`💊`,fr:`Machine RAVOUX`,ar:`آلة RAVOUX`,en:`RAVOUX machine`,qa:[
[`À quoi sert la machine RAVOUX ?`,`Elle sert à remplir des flacons avec des comprimés et à les boucher.`],
[`Quel est le rôle de la trémie ?`,`Elle sert à stocker les comprimés avant leur distribution.`],
[`Qu'est-ce qu'un comprimé ?`,`C'est une petite forme solide destinée à être conditionnée dans un flacon.`],
[`À quoi sert un flacon ?`,`Il sert à contenir les comprimés.`],
[`À quoi sert un bouchon ?`,`Il sert à fermer le flacon.`],
[`Quel est le rôle du convoyeur à palettes ?`,`Il transporte les palettes entre les différents postes.`],
[`À quoi sert le plateau vibrant ?`,`Il permet de faire avancer et de répartir les comprimés.`],
[`Quel est le rôle de la sole tournante ?`,`Elle participe à l'alimentation et à l'orientation des comprimés.`],
[`À quoi sert la rampe de distribution ?`,`Elle guide les comprimés vers le flacon.`],
[`Quel est le rôle du sas inférieur ?`,`Il permet de libérer les comprimés vers le flacon.`],
[`À quoi sert la fibre optique ?`,`Elle détecte le passage des comprimés pour les compter.`],
[`Quel est le rôle du manipulateur pneumatique ?`,`Il déplace les bouchons vers les flacons.`],
[`À quoi sert une ventouse ?`,`Elle permet de saisir et de maintenir un objet grâce au vide.`],
[`Quel est le rôle du générateur de vide Venturi ?`,`Il produit le vide nécessaire pour faire fonctionner la ventouse.`],
[`Comment la machine sait-elle qu'un flacon est présent ?`,`Grâce à un capteur de détection.`],
]},
{icon:`🦏`,fr:`Machine RHINO`,ar:`آلة RHINO`,en:`RHINO machine`,qa:[
[`À quoi sert la machine RHINO ?`,`Elle sert à broyer des cartons et des matériaux adaptés.`],
[`Qu'est-ce qu'un broyeur ?`,`C'est une machine qui réduit les matériaux en petits morceaux.`],
[`À quoi sert la trémie du RHINO ?`,`Elle permet d'introduire les matériaux dans le broyeur.`],
[`Quel est le rôle du bac de récupération ?`,`Il récupère les matériaux broyés.`],
[`Que signifie le mot « bourrage » ?`,`C'est une accumulation de matériaux qui bloque le fonctionnement de la machine.`],
[`Que peut provoquer un bourrage ?`,`Il peut provoquer un blocage du broyeur et un arrêt de la machine.`],
[`Que faut-il faire en cas de bourrage ?`,`Il faut arrêter la machine et appliquer la procédure de sécurité prévue.`],
[`À quoi sert l'inversion de rotation ?`,`Elle peut aider à libérer un blocage, selon la procédure prévue.`],
[`Quel est le risque principal lors du broyage ?`,`Le risque d'entraînement, de coupure et d'écrasement.`],
[`Pourquoi ne faut-il jamais mettre les mains dans la trémie ?`,`Parce qu'il existe un risque grave d'entraînement et d'écrasement.`],
]},
{icon:`♻️`,fr:`RECYCLICC SIMPLEX`,ar:`آلة RECYCLICC`,en:`RECYCLICC machine`,qa:[
[`À quoi sert la machine RECYCLICC SIMPLEX ?`,`Elle sert à traiter et à recycler des matériaux pour produire des blocs compressés.`],
[`Quel est le rôle du broyeur ?`,`Il réduit les matériaux en morceaux plus petits.`],
[`À quoi sert la presse ?`,`Elle comprime les matériaux pour former des blocs.`],
[`Qu'est-ce qu'un bloc compressé ?`,`C'est un ensemble de matériaux compactés sous pression.`],
[`À quoi sert l'interrupteur principal ?`,`Il permet d'alimenter ou d'isoler électriquement la machine selon sa fonction.`],
[`Quel est le rôle de la vanne d'air comprimé ?`,`Elle permet de contrôler l'alimentation pneumatique de la machine.`],
[`Pourquoi faut-il initialiser la machine ?`,`Pour remettre les éléments dans leur position de référence.`],
[`Que signifie le mode automatique ?`,`La machine réalise son cycle automatiquement.`],
[`Que signifie le mode manuel ?`,`L'opérateur commande certaines fonctions individuellement.`],
[`À quoi sert un bouton de départ cycle ?`,`Il permet de lancer un cycle lorsque les conditions de sécurité sont réunies.`],
]},
{icon:`📄`,fr:`Machine ECOLPAP`,ar:`آلة ECOLPAP`,en:`ECOLPAP machine`,qa:[
[`À quoi sert la machine ECOLPAP ?`,`Elle sert à transformer des déchets de papier en briquettes.`],
[`Quel est le matériau traité par ECOLPAP ?`,`Le papier et les déchets de papier adaptés.`],
[`À quoi sert le broyeur de papier ?`,`Il déchiquette les feuilles de papier.`],
[`Qu'est-ce qu'une briquette ?`,`C'est un bloc compact de matière recyclée.`],
[`À quoi sert l'écran tactile ?`,`Il permet de commander la machine et de visualiser les informations.`],
[`Que signifie IHM ?`,`Interface Homme-Machine.`],
[`Que signifie AUTO sur le pupitre ?`,`C'est le mode de fonctionnement automatique.`],
[`Que signifie MANU ?`,`C'est le mode de fonctionnement manuel.`],
[`À quoi sert le bouton ACQUIT DÉFAUTS ?`,`Il permet d'acquitter un défaut après avoir traité sa cause.`],
[`Que signifie DCY ?`,`Départ Cycle.`],
]},
{icon:`📦`,fr:`Machine PALETTICC`,ar:`آلة PALETTICC`,en:`PALETTICC machine`,qa:[
[`À quoi sert la machine PALETTICC ?`,`Elle sert à placer automatiquement des cartons sur une palette.`],
[`Qu'est-ce qu'un palettiseur ?`,`C'est une machine qui organise et empile des produits sur une palette.`],
[`À quoi sert la palette ?`,`Elle permet de transporter et de stocker des marchandises.`],
[`Quel est le rôle du préhenseur ?`,`Il saisit et déplace les cartons.`],
[`À quoi sert la cage grillagée ?`,`Elle protège les personnes contre l'accès aux zones dangereuses.`],
[`Quel est le rôle du convoyeur ?`,`Il transporte les cartons vers la zone de palettisation.`],
[`Qu'est-ce qu'une cellule de sécurité ?`,`C'est un dispositif qui détecte une intrusion dans une zone protégée.`],
[`Quel est le rôle de la colonne lumineuse ?`,`Elle indique l'état de fonctionnement de la machine.`],
[`Pourquoi utilise-t-on un préhenseur ?`,`Pour saisir et déplacer les produits sans intervention manuelle directe.`],
[`Quel est le rôle du pupitre de commande ?`,`Il permet à l'opérateur de commander et de surveiller la machine.`],
]},
{icon:`⚡`,fr:`Électricité industrielle`,ar:`الكهرباء الصناعية`,en:`Industrial electricity`,qa:[
[`Qu'est-ce que le courant électrique ?`,`C'est le déplacement de charges électriques dans un circuit.`],
[`Quelle est l'unité de la tension électrique ?`,`Le volt (V).`],
[`Quelle est l'unité de l'intensité électrique ?`,`L'ampère (A).`],
[`Quelle est l'unité de la résistance électrique ?`,`L'ohm (Ω).`],
[`À quoi sert un disjoncteur ?`,`Il protège un circuit contre les surintensités et les courts-circuits.`],
[`À quoi sert un contacteur ?`,`Il permet de commander électriquement un circuit de puissance.`],
[`À quoi sert un relais thermique ?`,`Il protège généralement un moteur contre les surcharges prolongées.`],
[`Qu'est-ce qu'un moteur électrique ?`,`C'est un appareil qui transforme l'énergie électrique en énergie mécanique.`],
[`À quoi sert un variateur de vitesse ?`,`Il permet de régler la vitesse d'un moteur électrique compatible.`],
[`Qu'est-ce qu'un motoréducteur ?`,`C'est un ensemble composé d'un moteur et d'un réducteur de vitesse.`],
]},
{icon:`💨`,fr:`Pneumatique et capteurs`,ar:`الهواء المضغوط والحساسات`,en:`Pneumatics and sensors`,qa:[
[`Qu'est-ce que la pneumatique ?`,`C'est une technique qui utilise l'air comprimé pour produire un mouvement.`],
[`À quoi sert un compresseur ?`,`Il produit de l'air comprimé.`],
[`Qu'est-ce qu'un vérin pneumatique ?`,`C'est un actionneur qui transforme l'énergie de l'air comprimé en mouvement mécanique.`],
[`Quelle est la différence entre un vérin simple effet et un vérin double effet ?`,`Le simple effet fonctionne avec l'air dans un seul sens, tandis que le double effet utilise l'air dans les deux sens.`],
[`À quoi sert un distributeur pneumatique ?`,`Il dirige l'air comprimé vers les différentes parties d'un circuit.`],
[`À quoi sert une électrovanne ?`,`Elle commande le passage d'un fluide grâce à une commande électrique.`],
[`Qu'est-ce qu'un capteur inductif ?`,`C'est un capteur qui détecte généralement les objets métalliques sans contact.`],
[`À quoi sert un capteur photoélectrique ?`,`Il détecte un objet grâce à un faisceau lumineux.`],
[`À quoi sert un capteur magnétique ILS ?`,`Il détecte la position d'un piston magnétique dans un vérin compatible.`],
[`Qu'est-ce qu'un vacuostat ?`,`C'est un dispositif qui contrôle un niveau de vide.`],
]},
{icon:`📊`,fr:`Automatisme et GRAFCET`,ar:`الأتمتة وGRAFCET`,en:`Automation and GRAFCET`,qa:[
[`Que signifie API ?`,`Automate Programmable Industriel.`],
[`Quel est le rôle d'un API ?`,`Il commande une machine à partir d'un programme et des informations reçues.`],
[`Qu'est-ce qu'une entrée API ?`,`C'est une information reçue par l'automate depuis un capteur ou un dispositif.`],
[`Qu'est-ce qu'une sortie API ?`,`C'est un signal envoyé par l'automate vers un actionneur ou un dispositif de commande.`],
[`Que signifie GRAFCET ?`,`Graphe Fonctionnel de Commande Étapes/Transitions.`],
[`Qu'est-ce qu'une étape dans un GRAFCET ?`,`C'est une situation du fonctionnement de la machine.`],
[`Qu'est-ce qu'une étape initiale ?`,`C'est une étape qui indique le début du fonctionnement décrit par le GRAFCET.`],
[`Qu'est-ce qu'une transition ?`,`C'est un passage entre deux étapes.`],
[`Qu'est-ce qu'une réceptivité ?`,`C'est une condition logique qui autorise le franchissement d'une transition.`],
[`Quand une transition peut-elle être franchie ?`,`Lorsque les étapes précédentes sont actives et que la réceptivité est vraie.`],
]},
{icon:`🦺`,fr:`Sécurité et maintenance`,ar:`السلامة والصيانة`,en:`Safety and maintenance`,qa:[
[`Que signifie EPI ?`,`Équipement de Protection Individuelle.`],
[`Donnez trois exemples d'EPI.`,`Chaussures de sécurité, lunettes de protection et gants adaptés au risque.`],
[`Qu'est-ce que la maintenance préventive ?`,`C'est une maintenance réalisée à l'avance pour réduire les risques de panne.`],
[`Qu'est-ce que la maintenance corrective ?`,`C'est une maintenance réalisée après l'apparition d'une panne.`],
[`Que faut-il faire avant une intervention de maintenance sur une machine ?`,`Il faut appliquer la procédure de consignation adaptée, vérifier les énergies et s'assurer de l'absence de danger, avec l'autorisation et la formation nécessaires.`],
]},
];

function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
// build prop-quiz banks: each question = correct answer + 2 distractors from same part
function buildBank(qa){
  return qa.map((pair,idx)=>{
    const q=pair[0], correct=pair[1];
    const others=qa.filter((x,i)=>i!==idx).map(x=>x[1]);
    const distract=shuffle(others.slice()).slice(0,2);
    const opts=shuffle([correct].concat(distract)).map(t=>({ar:t,fr:t,en:t}));
    return {q:{ar:q,fr:q,en:q}, opts:opts, correct:opts.findIndex(o=>o.fr===correct),
      hint:{ar:'🎧',fr:'🎧',en:'🎧'},
      expl:{ar:correct,fr:correct,en:correct}};
  });
}
PARTS.forEach((p,i)=>{
  window['JQ'+(i+1)]=buildBank(p.qa);
});
// mixed bank: all questions, distractors from same part each
window.JQALL=[];
PARTS.forEach((p,i)=>{ window.JQALL=window.JQALL.concat(window['JQ'+(i+1)]); });

window.viewJqMenu=function(){
  let html='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.9rem;line-height:1.9">🎮 <b>'+T3('قسم الألعاب — 100 سؤال عن الآلات الصناعية','Jeux — 100 questions sur les machines industrielles','Games — 100 questions on industrial machines')+'</b><br><span style="font-size:.82rem;color:var(--text2)">RAVOUX • RHINO • RECYCLICC • ECOLPAP • PALETTICC • '+T3('كهرباء • هواء مضغوط • حساسات • GRAFCET • سلامة','électricité • pneumatique • capteurs • GRAFCET • sécurité','electricity • pneumatics • sensors • GRAFCET • safety')+'</span></div>';
  PARTS.forEach((p,i)=>{
    html+='<div class="lesson" onclick="nav(startPropQuiz,[\'jq'+(i+1)+'\'],\''+p.icon+'\')"><div class="lt">'+p.icon+' '+T3(p.ar,p.fr,p.en)+'</div><div class="ls">'+p.qa.length+' '+T3('أسئلة','questions','questions')+'</div></div>';
  });
  if(window.JQ_SERIES) JQ_SERIES.forEach(s=>{
    html+='<div class="lesson" style="border-color:var(--gold)" onclick="nav(viewJqSerie,['+s.n+'],\'📚\')"><div class="lt">📚 '+T3(s.ar,s.fr,s.en)+'</div><div class="ls">5 '+T3('أقسام + امتحان السلسلة — 50 سؤالاً','parties + examen — 50 questions','topics + exam — 50 questions')+'</div></div>';
  });
  html+='<div class="lesson" onclick="nav(startPropQuiz,[\'jqall\'],\'🎓\')"><div class="lt">🎓 '+T3('الامتحان الشامل — كل الأسئلة','Examen complet — toutes les questions','Full exam — all questions')+'</div><div class="ls">100 '+T3('أسئلة','questions','questions')+'</div></div>';
  show(html);
  fabVis(false);
};
})();
