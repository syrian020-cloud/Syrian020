// ===== Séries 3-6 — 200 Q&A machines industrielles =====
(function(){
const SERIES=[
{n:3,ar:`السلسلة 3 — تشغيل وكهرباء وهواء`,fr:`Série 3 — fonctionnement, électricité, pneumatique`,en:`Series 3 — operation, electricity, pneumatics`,parts:[
{icon:`🔧`,fr:`Fonctionnement des machines`,qa:[
[`Pourquoi faut-il contrôler une machine avant son démarrage ?`,`Pour vérifier son état et s'assurer que les conditions de sécurité sont réunies.`,`لماذا يجب فحص الآلة قبل تشغيلها؟ للتأكد من حالتها وتوفر شروط السلامة.`],
[`Qu'est-ce qu'un cycle automatique ?`,`C'est une succession d'opérations réalisées automatiquement par la machine.`,``],
[`Pourquoi une machine peut-elle s'arrêter automatiquement ?`,`À cause d'un défaut, d'une sécurité activée ou d'une condition non remplie.`,``],
[`Qu'est-ce qu'un mode manuel ?`,`C'est un mode qui permet de commander individuellement certaines fonctions de la machine.`,``],
[`Qu'est-ce qu'un mode automatique ?`,`C'est un mode dans lequel la machine exécute un programme sans commande manuelle de chaque mouvement.`,``],
[`À quoi sert un bouton Marche ?`,`Il permet de démarrer une fonction ou une machine lorsque les conditions sont réunies.`,``],
[`À quoi sert un bouton Arrêt ?`,`Il permet d'arrêter le fonctionnement de la machine selon sa commande.`,``],
[`Qu'est-ce qu'un défaut machine ?`,`C'est une anomalie qui empêche le fonctionnement normal de la machine.`,``],
[`Pourquoi faut-il lire les messages sur l'écran IHM ?`,`Pour connaître l'état de la machine et identifier les défauts.`,``],
[`Qu'est-ce qu'une procédure de démarrage ?`,`C'est une suite d'étapes à respecter pour mettre une machine en fonctionnement.`,``],
]},
{icon:`⚡`,fr:`Électricité industrielle`,qa:[
[`Qu'est-ce qu'un circuit électrique ?`,`C'est un ensemble de composants reliés permettant le passage du courant électrique.`,``],
[`Quelle est la différence entre un conducteur et un isolant ?`,`Un conducteur laisse passer le courant, tandis qu'un isolant limite son passage.`,``],
[`À quoi sert un fusible ?`,`Il protège un circuit en interrompant le courant lorsqu'il dépasse une valeur prévue.`,``],
[`Qu'est-ce qu'un moteur triphasé ?`,`C'est un moteur alimenté par trois phases électriques.`,``],
[`À quoi sert un transformateur ?`,`Il permet de modifier une tension alternative.`,``],
[`Qu'est-ce qu'une surcharge électrique ?`,`C'est un courant supérieur à la valeur prévue pendant une certaine durée.`,``],
[`À quoi sert un voyant vert ?`,`Il indique généralement un état de fonctionnement autorisé ou normal, selon la machine.`,``],
[`Pourquoi faut-il vérifier les connexions électriques ?`,`Pour éviter les mauvais contacts et les dysfonctionnements.`,``],
[`Qu'est-ce qu'une alimentation électrique ?`,`C'est un dispositif qui fournit l'énergie électrique nécessaire aux équipements.`,``],
[`Que signifie PE en électricité ?`,`Conducteur de protection, utilisé pour la mise à la terre.`,``],
]},
{icon:`💨`,fr:`Pneumatique et automatisme`,qa:[
[`Pourquoi utilise-t-on l'air comprimé dans l'industrie ?`,`Pour alimenter des actionneurs et réaliser des mouvements mécaniques.`,``],
[`Qu'est-ce qu'une pression pneumatique ?`,`C'est la force exercée par l'air comprimé sur une surface.`,``],
[`Pourquoi faut-il contrôler la pression d'air ?`,`Pour garantir le bon fonctionnement des équipements pneumatiques.`,``],
[`Qu'est-ce qu'un distributeur 5/2 ?`,`C'est un distributeur pneumatique qui possède cinq orifices et deux positions.`,``],
[`Qu'est-ce qu'une bobine électromagnétique ?`,`C'est un composant qui produit un champ magnétique lorsqu'il est alimenté électriquement.`,``],
[`À quoi sert un capteur de proximité ?`,`Il détecte la présence d'un objet sans contact direct.`,``],
[`Qu'est-ce qu'une information TOR ?`,`C'est une information qui possède deux états : 0 ou 1.`,``],
[`Quelle est la différence entre un capteur et un actionneur ?`,`Le capteur détecte une information, tandis que l'actionneur réalise une action.`,``],
[`À quoi sert un électrodistributeur ?`,`Il commande la circulation de l'air comprimé grâce à un signal électrique.`,``],
[`Pourquoi faut-il purger un circuit pneumatique avant une intervention ?`,`Pour éliminer l'énergie pneumatique résiduelle selon la procédure de sécurité.`,``],
]},
{icon:`🏭`,fr:`Machines industrielles`,qa:[
[`Pourquoi faut-il nettoyer régulièrement le broyeur RHINO ?`,`Pour éviter l'accumulation de matériaux et réduire les risques de blocage.`,``],
[`Quel est le rôle du bac de récupération du RHINO ?`,`Il récupère les matériaux après leur broyage.`,``],
[`Pourquoi faut-il vérifier l'alimentation de RECYCLICC SIMPLEX ?`,`Pour garantir une alimentation correcte en matériaux et éviter les interruptions.`,``],
[`Quel est le rôle de la presse dans RECYCLICC SIMPLEX ?`,`Elle compacte les matériaux pour former des blocs.`,``],
[`Pourquoi faut-il contrôler la température sur ECOLPAP ?`,`Pour éviter les surchauffes et garantir un fonctionnement sûr.`,``],
[`Que signifie une alarme « Rotation non à 0 » ?`,`Cela indique que la rotation n'est pas détectée à la position zéro attendue.`,``],
[`Pourquoi utilise-t-on un film sur les briquettes ECOLPAP ?`,`Pour maintenir et protéger les briquettes conditionnées, selon le procédé.`,``],
[`Quel est le rôle du convoyeur sur PALETTICC ?`,`Il transporte les cartons vers la zone de palettisation.`,``],
[`Pourquoi faut-il vérifier la position de la palette ?`,`Pour garantir un empilage correct et éviter les incidents.`,``],
[`Quel est le rôle du capteur sur RAVOUX ?`,`Il détecte la présence ou la position d'un élément pour permettre la suite du cycle.`,``],
]},
{icon:`🦺`,fr:`Maintenance et sécurité`,qa:[
[`Qu'est-ce qu'une inspection visuelle ?`,`C'est un contrôle effectué avec les yeux pour repérer les anomalies visibles.`,``],
[`Pourquoi faut-il lubrifier certains mécanismes ?`,`Pour réduire les frottements et l'usure des pièces.`,``],
[`Qu'est-ce qu'une panne mécanique ?`,`C'est une défaillance d'un élément mécanique qui perturbe le fonctionnement.`,``],
[`Que faut-il faire lorsqu'un bruit anormal apparaît ?`,`Arrêter la machine selon la procédure de sécurité et signaler l'anomalie.`,``],
[`Pourquoi faut-il tenir un registre de maintenance ?`,`Pour conserver l'historique des contrôles, des pannes et des interventions.`,``],
[`Qu'est-ce qu'une consignation électrique ?`,`C'est une procédure de mise en sécurité des installations électriques avant une intervention.`,``],
[`Pourquoi faut-il porter des chaussures de sécurité ?`,`Pour protéger les pieds contre les chocs, les écrasements et certains risques de perforation.`,``],
[`Que faut-il faire si une protection de machine est endommagée ?`,`Signaler le problème et empêcher l'utilisation dangereuse de la machine jusqu'à sa remise en sécurité.`,``],
[`Pourquoi faut-il respecter les consignes de sécurité ?`,`Pour protéger les opérateurs et prévenir les accidents.`,``],
[`Quel est le rôle d'un opérateur dans une ligne automatisée ?`,`Il surveille la production, contrôle le fonctionnement et signale les anomalies.`,``],
]},
]},
{n:4,ar:`السلسلة 4 — تشخيص الأعطال والحساسات`,fr:`Série 4 — diagnostic, capteurs, GRAFCET`,en:`Series 4 — diagnostics, sensors, GRAFCET`,parts:[
{icon:`🔧`,fr:`Diagnostic des pannes`,qa:[
[`Pourquoi une machine ne démarre-t-elle pas ?`,`Elle peut avoir un défaut, une sécurité activée ou une alimentation absente.`,``],
[`Que faut-il faire lorsqu'un moteur ne démarre pas ?`,`Vérifier les conditions de sécurité et signaler le problème à une personne habilitée.`,``],
[`Pourquoi un voyant rouge clignote-t-il ?`,`Il peut signaler une alarme ou un défaut nécessitant une intervention.`,``],
[`Que signifie une panne intermittente ?`,`C'est une panne qui apparaît et disparaît de manière irrégulière.`,``],
[`Comment identifier l'origine d'un défaut ?`,`En consultant les alarmes, les capteurs et les informations de diagnostic.`,``],
[`Pourquoi un vérin ne sort-il pas ?`,`Il peut manquer de pression, de commande électrique ou avoir un problème mécanique.`,``],
[`Pourquoi un convoyeur ne tourne-t-il pas ?`,`Il peut y avoir un défaut moteur, une protection déclenchée ou une condition de sécurité non satisfaite.`,``],
[`Que signifie un défaut de communication avec l'automate ?`,`Cela signifie que certains équipements ne communiquent plus correctement avec l'automate.`,``],
[`Que faut-il faire après la disparition d'une panne ?`,`Vérifier la cause, contrôler les conditions de sécurité et suivre la procédure de redémarrage autorisée.`,``],
[`Pourquoi faut-il éviter de réinitialiser une machine sans diagnostic ?`,`Parce que le défaut peut toujours être présent et provoquer un nouvel arrêt ou un danger.`,``],
]},
{icon:`⚡`,fr:`Capteurs et détecteurs`,qa:[
[`Quelle est la fonction d'un capteur de présence ?`,`Il détecte la présence d'un objet dans une zone déterminée.`,``],
[`Comment fonctionne un capteur inductif ?`,`Il détecte généralement les objets métalliques grâce à un champ électromagnétique.`,``],
[`Comment fonctionne un capteur photoélectrique ?`,`Il utilise un faisceau lumineux pour détecter un objet.`,``],
[`À quoi sert un capteur de pression ?`,`Il mesure ou surveille la pression dans un circuit.`,``],
[`Qu'est-ce qu'un capteur de niveau ?`,`C'est un dispositif qui détecte le niveau d'un liquide ou d'un matériau.`,``],
[`Pourquoi un capteur peut-il donner une mauvaise information ?`,`À cause de la saleté, d'un mauvais réglage, d'un défaut électrique ou d'un mauvais positionnement.`,``],
[`À quoi sert une cellule optique ?`,`Elle détecte le passage ou la présence d'un objet grâce à la lumière.`,``],
[`Qu'est-ce qu'un capteur magnétique ILS ?`,`C'est un capteur qui détecte un champ magnétique, notamment celui du piston d'un vérin compatible.`,``],
[`Que signifie un capteur normalement ouvert ?`,`Son contact est ouvert au repos et se ferme lorsque la condition de détection est remplie, selon son fonctionnement.`,``],
[`Pourquoi faut-il nettoyer les capteurs ?`,`Pour garantir une détection correcte et éviter les erreurs de fonctionnement.`,``],
]},
{icon:`💨`,fr:`GRAFCET et automatisme`,qa:[
[`À quoi sert le GRAFCET ?`,`Il permet de décrire le fonctionnement séquentiel d'un système automatisé.`,``],
[`Quels sont les éléments principaux du GRAFCET ?`,`Les étapes, les transitions, les réceptivités et les actions.`,``],
[`Que représente un carré dans un GRAFCET ?`,`Il représente une étape.`,``],
[`Que représente une double bordure autour d'une étape ?`,`Elle indique généralement une étape initiale.`,``],
[`Que représente une ligne horizontale entre deux étapes ?`,`Elle représente une transition.`,``],
[`Qu'est-ce qu'une action continue ?`,`C'est une action exécutée tant que l'étape associée est active.`,``],
[`Qu'est-ce qu'une transition validée ?`,`C'est une transition dont toutes les étapes précédentes sont actives et dont la réceptivité est vraie.`,``],
[`Qu'est-ce qu'une temporisation dans un automatisme ?`,`C'est une fonction qui permet de commander une action après un délai déterminé.`,``],
[`À quoi sert un compteur dans un système automatisé ?`,`Il permet de compter des événements ou des produits.`,``],
[`Quelle est la différence entre une entrée et une sortie API ?`,`L'entrée reçoit une information, tandis que la sortie envoie une commande.`,``],
]},
{icon:`🏭`,fr:`Les cinq machines industrielles`,qa:[
[`Quel est le rôle du plateau vibrant sur RAVOUX ?`,`Il permet de faire avancer et de répartir les comprimés.`,``],
[`Pourquoi utilise-t-on une ventouse sur RAVOUX ?`,`Pour saisir et maintenir un objet grâce au vide.`,``],
[`Que peut provoquer un manque de vide sur RAVOUX ?`,`Une mauvaise prise ou un déplacement incorrect des bouchons.`,``],
[`Pourquoi faut-il surveiller la trémie du RHINO ?`,`Pour éviter les accumulations de matériaux et les risques de bourrage.`,``],
[`Quel est le rôle de l'inversion de rotation sur RHINO ?`,`Elle peut aider à libérer un blocage selon la procédure prévue.`,``],
[`Pourquoi faut-il contrôler la vanne d'air de RECYCLICC SIMPLEX ?`,`Pour garantir l'alimentation pneumatique nécessaire au fonctionnement.`,``],
[`À quoi sert l'initialisation de RECYCLICC SIMPLEX ?`,`Elle permet de remettre les éléments dans leurs positions de référence.`,``],
[`Pourquoi ECOLPAP possède-t-elle un écran tactile ?`,`Pour commander la machine, consulter les informations et visualiser les alarmes.`,``],
[`Que signifie « Rotation non à 0 (ACTIF) » sur ECOLPAP ?`,`Cela indique que la position de rotation zéro attendue n'est pas atteinte ou détectée.`,``],
[`Quel est le rôle du préhenseur sur PALETTICC ?`,`Il saisit et déplace les cartons pour les déposer sur la palette.`,``],
]},
{icon:`🦺`,fr:`Sécurité et maintenance`,qa:[
[`Qu'est-ce qu'un risque mécanique ?`,`C'est un danger lié aux mouvements ou aux pièces mécaniques d'une machine.`,``],
[`Qu'est-ce qu'un risque électrique ?`,`C'est un danger lié au contact avec une installation électrique ou à un défaut électrique.`,``],
[`Pourquoi faut-il respecter les zones de sécurité ?`,`Pour éviter l'accès aux parties dangereuses pendant le fonctionnement.`,``],
[`Qu'est-ce qu'une maintenance systématique ?`,`C'est une maintenance préventive réalisée à intervalles réguliers selon un programme établi.`,``],
[`Qu'est-ce qu'une pièce d'usure ?`,`C'est une pièce qui se détériore progressivement pendant l'utilisation.`,``],
[`Pourquoi faut-il remplacer une pièce usée ?`,`Pour éviter une panne et maintenir le bon fonctionnement de la machine.`,``],
[`Qu'est-ce qu'un contrôle périodique ?`,`C'est une vérification réalisée régulièrement selon une fréquence définie.`,``],
[`Pourquoi faut-il signaler un incident à son responsable ?`,`Pour informer l'équipe et permettre une intervention adaptée.`,``],
[`Qu'est-ce qu'une fiche de sécurité machine ?`,`C'est un document qui présente les risques et les consignes de sécurité à respecter.`,``],
[`Quel est l'objectif principal de la maintenance industrielle ?`,`Assurer la disponibilité, la fiabilité et la sécurité des équipements industriels.`,``],
]},
]},
{n:5,ar:`السلسلة 5 — الآلات الخمس بالتفصيل`,fr:`Série 5 — les 5 machines en détail`,en:`Series 5 — the 5 machines in detail`,parts:[
{icon:`🔧`,fr:`RAVOUX : fonctionnement et dépannage`,qa:[
[`Pourquoi les comprimés doivent-ils être orientés avant leur distribution ?`,`Pour garantir leur positionnement correct avant leur introduction dans les flacons.`,``],
[`Que se passe-t-il si la fibre optique ne détecte pas les comprimés ?`,`Le comptage peut être incorrect et le cycle peut être interrompu.`,``],
[`Pourquoi faut-il régler le plateau vibrant ?`,`Pour assurer une alimentation régulière des comprimés.`,``],
[`Quel est le rôle du système de comptage ?`,`Il permet de contrôler le nombre de comprimés introduits dans chaque flacon.`,``],
[`Pourquoi le flacon doit-il être correctement positionné ?`,`Pour éviter les erreurs de remplissage et de bouchage.`,``],
[`Que peut provoquer une mauvaise prise de la ventouse ?`,`Le bouchon peut tomber ou ne pas être correctement transporté.`,``],
[`Comment peut-on détecter un manque de vide ?`,`Grâce au vacuostat ou à l'information de diagnostic du système.`,``],
[`Pourquoi faut-il vérifier les capteurs de présence des flacons ?`,`Pour éviter le démarrage d'une opération sans flacon correctement positionné.`,``],
[`Quel est le rôle du système de bouchage ?`,`Il permet de fermer les flacons après leur remplissage.`,``],
[`Pourquoi faut-il respecter l'ordre des opérations sur RAVOUX ?`,`Pour garantir un cycle correct et éviter les erreurs de fonctionnement.`,``],
]},
{icon:`⚡`,fr:`RHINO : broyage et sécurité`,qa:[
[`Pourquoi les matériaux doivent-ils être adaptés au broyeur RHINO ?`,`Pour éviter d'endommager la machine et de provoquer des blocages.`,``],
[`Quel est le rôle des éléments de coupe ?`,`Ils permettent de réduire les matériaux en morceaux.`,``],
[`Que peut provoquer une surcharge du broyeur ?`,`Une augmentation de l'effort du moteur et éventuellement un déclenchement de sa protection.`,``],
[`Pourquoi faut-il contrôler le bac de récupération ?`,`Pour éviter son remplissage excessif.`,``],
[`Pourquoi ne faut-il pas introduire les mains dans la trémie ?`,`À cause du risque d'entraînement et d'écrasement.`,``],
[`Que signifie une protection moteur déclenchée ?`,`Elle indique qu'une protection a interrompu le fonctionnement du moteur à cause d'une anomalie.`,``],
[`Pourquoi faut-il vérifier les bruits du broyeur ?`,`Pour détecter une anomalie mécanique ou un fonctionnement inhabituel.`,``],
[`Que faut-il faire si le broyeur fait un bruit anormal ?`,`Arrêter la machine selon la procédure et signaler l'anomalie.`,``],
[`Quel est le rôle de l'interrupteur principal ?`,`Il permet de commander l'alimentation électrique générale de la machine selon sa conception.`,``],
[`Pourquoi faut-il nettoyer régulièrement le broyeur ?`,`Pour éviter l'accumulation de déchets et maintenir son bon fonctionnement.`,``],
]},
{icon:`💨`,fr:`RECYCLICC SIMPLEX`,qa:[
[`Pourquoi utilise-t-on plusieurs étapes dans le cycle de RECYCLICC ?`,`Pour organiser les opérations de traitement, de broyage et de compression.`,``],
[`Quel est le rôle du système de compression ?`,`Il permet de compacter les matériaux pour former un bloc.`,``],
[`Pourquoi faut-il contrôler les niveaux de matériaux ?`,`Pour garantir une alimentation correcte de la machine.`,``],
[`Que signifie un arrêt de cycle ?`,`C'est l'interruption du cycle de fonctionnement de la machine.`,``],
[`Pourquoi faut-il vérifier les conditions avant le départ cycle ?`,`Pour s'assurer que les conditions de fonctionnement et de sécurité sont réunies.`,``],
[`Quelle est la différence entre un arrêt normal et un arrêt d'urgence ?`,`L'arrêt normal suit la commande prévue, tandis que l'arrêt d'urgence intervient en cas de danger.`,``],
[`Quel est le rôle des capteurs dans RECYCLICC ?`,`Ils transmettent à l'automate des informations sur les positions et les états de la machine.`,``],
[`Pourquoi faut-il contrôler le circuit pneumatique ?`,`Pour garantir la pression et le fonctionnement correct des actionneurs.`,``],
[`Que signifie une initialisation incorrecte ?`,`Cela signifie qu'un ou plusieurs éléments ne sont pas dans la position de référence attendue.`,``],
[`Pourquoi faut-il surveiller les alarmes de l'écran ?`,`Pour identifier les anomalies et faciliter le diagnostic.`,``],
]},
{icon:`🏭`,fr:`ECOLPAP et PALETTICC`,qa:[
[`Quel est l'objectif du déchiquetage du papier dans ECOLPAP ?`,`Réduire les feuilles en petits morceaux pour faciliter leur transformation.`,``],
[`Pourquoi faut-il surveiller la température des surfaces chaudes ?`,`Pour prévenir les brûlures et les risques liés à la surchauffe.`,``],
[`Que signifie le mot « acquitter » une alarme ?`,`Confirmer sa prise en compte après avoir traité sa cause.`,``],
[`Quelle est la différence entre une alarme et un défaut ?`,`Une alarme signale une situation nécessitant une attention, tandis qu'un défaut indique une anomalie de fonctionnement.`,``],
[`Quel est le rôle du cycle automatique sur ECOLPAP ?`,`Il permet d'enchaîner automatiquement les opérations prévues dans le programme.`,``],
[`Pourquoi faut-il contrôler l'alignement des cartons sur PALETTICC ?`,`Pour assurer une palettisation stable et régulière.`,``],
[`Pourquoi faut-il vérifier la présence d'une palette ?`,`Pour éviter le dépôt des cartons en l'absence de support.`,``],
[`Quel est le rôle de la cage grillagée ?`,`Elle empêche l'accès aux zones dangereuses pendant le fonctionnement automatique.`,``],
[`Que peut provoquer un mauvais positionnement du préhenseur ?`,`Une mauvaise prise du carton ou une erreur de dépose.`,``],
[`Pourquoi faut-il contrôler les capteurs de sécurité ?`,`Pour garantir la détection des intrusions et le fonctionnement des protections.`,``],
]},
{icon:`🦺`,fr:`Électricité, automatisme et maintenance`,qa:[
[`Quelle est la différence entre un contacteur et un relais ?`,`Le contacteur commande généralement des circuits de puissance, tandis que le relais commande souvent des circuits de commande.`,``],
[`Qu'est-ce qu'un moteur asynchrone ?`,`C'est un moteur électrique à courant alternatif fonctionnant grâce à un champ magnétique tournant.`,``],
[`À quoi sert un frein moteur ?`,`Il permet de ralentir ou de maintenir un moteur à l'arrêt selon sa conception.`,``],
[`Qu'est-ce qu'une chaîne de sécurité ?`,`C'est un ensemble de dispositifs qui contribuent à mettre la machine dans un état sûr en cas de danger.`,``],
[`Pourquoi utilise-t-on un variateur de fréquence ?`,`Pour régler la vitesse d'un moteur compatible en modifiant la fréquence d'alimentation.`,``],
[`Qu'est-ce qu'une sortie automate TOR ?`,`C'est une sortie qui commande un équipement avec deux états possibles : activé ou désactivé.`,``],
[`Pourquoi réalise-t-on une maintenance préventive ?`,`Pour limiter les pannes et prolonger la durée de vie des équipements.`,``],
[`Qu'est-ce qu'une analyse de panne ?`,`C'est une démarche qui consiste à rechercher les causes d'un dysfonctionnement.`,``],
[`Pourquoi faut-il rédiger un compte rendu après une intervention ?`,`Pour conserver une trace des travaux effectués et informer les autres intervenants.`,``],
[`Quelles sont les qualités d'un bon opérateur industriel ?`,`La vigilance, la rigueur, le respect des consignes, l'organisation et l'esprit d'équipe.`,``],
]},
]},
{n:6,ar:`السلسلة 6 — مواقف عملية وأسئلة شفوية`,fr:`Série 6 — situations pratiques et questions orales`,en:`Series 6 — practical situations and oral questions`,parts:[
{icon:`🔧`,fr:`Situations pratiques : RAVOUX`,qa:[
[`Que faites-vous si la machine RAVOUX ne démarre pas ?`,`Je vérifie les conditions de sécurité, l'alimentation et les messages d'erreur sur l'écran.`,``],
[`Que faites-vous si les comprimés ne descendent pas dans le flacon ?`,`Je vérifie le système de distribution et les éventuels blocages.`,``],
[`Que faites-vous si la fibre optique ne détecte pas les comprimés ?`,`Je vérifie son positionnement, sa propreté et son état de fonctionnement.`,``],
[`Que faites-vous si la ventouse ne prend pas le bouchon ?`,`Je vérifie le circuit de vide, la ventouse et les informations du vacuostat.`,``],
[`Que faites-vous si le flacon n'est pas détecté ?`,`Je contrôle le capteur de présence et le positionnement du flacon.`,``],
[`Pourquoi le plateau vibrant ne fonctionne-t-il pas ?`,`Il peut y avoir un défaut électrique, une commande absente ou un problème mécanique.`,``],
[`Que faites-vous si le bouchon tombe pendant le déplacement ?`,`J'arrête le cycle selon la procédure et je signale le problème.`,``],
[`Pourquoi faut-il vérifier le nombre de comprimés ?`,`Pour garantir que chaque flacon contient la quantité prévue.`,``],
[`Que signifie un défaut de vide ?`,`Cela indique que le niveau de vide attendu n'est pas atteint ou détecté.`,``],
[`Pourquoi faut-il respecter les consignes d'hygiène sur RAVOUX ?`,`Pour éviter la contamination des produits et garantir leur qualité.`,``],
]},
{icon:`⚡`,fr:`Situations pratiques : RHINO`,qa:[
[`Que faites-vous si le broyeur RHINO se bloque ?`,`J'arrête la machine et j'applique la procédure de sécurité prévue.`,``],
[`Pourquoi le moteur du broyeur peut-il chauffer ?`,`À cause d'une surcharge, d'un effort mécanique excessif ou d'un problème de refroidissement.`,``],
[`Que faites-vous si le bac de récupération est plein ?`,`Je respecte la procédure d'arrêt et je vide le bac en sécurité.`,``],
[`Que signifie une surcharge du broyeur ?`,`Cela signifie que le moteur ou le système subit un effort supérieur à la valeur prévue.`,``],
[`Pourquoi faut-il éviter de mettre trop de matériaux dans la trémie ?`,`Pour éviter les bourrages et les surcharges.`,``],
[`Que faites-vous si le broyeur produit un bruit inhabituel ?`,`J'arrête la machine selon la procédure et je signale l'anomalie.`,``],
[`Pourquoi faut-il contrôler les éléments de broyage ?`,`Pour vérifier leur état et détecter une usure ou une détérioration.`,``],
[`Que peut provoquer un mauvais entretien du broyeur ?`,`Des pannes, des blocages et une diminution des performances.`,``],
[`Quel est le rôle de l'inversion de rotation ?`,`Elle peut aider à libérer un bourrage selon le programme et la procédure prévus.`,``],
[`Pourquoi faut-il porter les EPI pendant l'utilisation du RHINO ?`,`Pour réduire les risques liés aux projections, au bruit et aux autres dangers identifiés.`,``],
]},
{icon:`💨`,fr:`Situations pratiques : RECYCLICC SIMPLEX`,qa:[
[`Que faites-vous si RECYCLICC SIMPLEX ne démarre pas ?`,`Je consulte les alarmes et je vérifie les conditions de démarrage autorisées.`,``],
[`Pourquoi faut-il vérifier la vanne d'air comprimé ?`,`Pour s'assurer que le circuit pneumatique est correctement alimenté.`,``],
[`Que faites-vous si la pression pneumatique est insuffisante ?`,`Je signale le problème et je fais contrôler le circuit par une personne habilitée.`,``],
[`Pourquoi faut-il initialiser la machine ?`,`Pour positionner les éléments dans leurs références avant le fonctionnement.`,``],
[`Que faites-vous si un cycle s'arrête au milieu ?`,`Je consulte le message de défaut et je recherche la cause sans neutraliser les sécurités.`,``],
[`Pourquoi faut-il surveiller la compression ?`,`Pour garantir la qualité et la bonne formation des blocs.`,``],
[`Que signifie un défaut de position ?`,`Cela signifie qu'un élément n'a pas atteint la position attendue.`,``],
[`Pourquoi faut-il contrôler les capteurs ?`,`Pour vérifier que les informations envoyées à l'automate sont correctes.`,``],
[`Que faites-vous si un actionneur ne bouge pas ?`,`Je vérifie les informations de commande et je signale le défaut.`,``],
[`Pourquoi faut-il respecter l'ordre de démarrage ?`,`Pour garantir un fonctionnement correct et sécurisé.`,``],
]},
{icon:`🏭`,fr:`Situations pratiques : ECOLPAP et PALETTICC`,qa:[
[`Que faites-vous si l'écran ECOLPAP affiche une alarme ?`,`Je lis le message, j'identifie la situation et je respecte la procédure prévue.`,``],
[`Que signifie le mode MANU ?`,`Il permet de commander individuellement certaines fonctions.`,``],
[`Que signifie le mode AUTO ?`,`Il permet à la machine d'exécuter automatiquement son cycle programmé.`,``],
[`Pourquoi faut-il contrôler les surfaces chaudes d'ECOLPAP ?`,`Pour prévenir les risques de brûlure.`,``],
[`Que signifie DCY ?`,`Départ Cycle.`,``],
[`Que faites-vous si PALETTICC ne saisit pas les cartons ?`,`Je signale le problème et je fais contrôler le préhenseur et les conditions de prise.`,``],
[`Pourquoi faut-il vérifier la position de la palette ?`,`Pour assurer une palettisation stable et correcte.`,``],
[`Que faites-vous si la cellule de sécurité est déclenchée ?`,`Je respecte la procédure de sécurité et je vérifie que la zone est libre avant toute remise en service autorisée.`,``],
[`Pourquoi faut-il contrôler le convoyeur ?`,`Pour vérifier le transport régulier des cartons.`,``],
[`Que peut provoquer un mauvais empilage des cartons ?`,`Une palette instable et un risque de chute des produits.`,``],
]},
{icon:`🦺`,fr:`Questions orales de l'enseignant`,qa:[
[`Quelle est la première chose à faire avant d'utiliser une machine ?`,`Lire les consignes de sécurité et vérifier l'état de la machine.`,``],
[`Quelle est la différence entre une panne et un défaut ?`,`Un défaut est une anomalie détectée, tandis qu'une panne empêche généralement le fonctionnement normal de l'équipement.`,``],
[`Pourquoi faut-il communiquer avec son équipe ?`,`Pour transmettre les informations importantes et éviter les erreurs.`,``],
[`Que signifie travailler en autonomie ?`,`Cela signifie réaliser une tâche seul dans les limites de ses compétences et des consignes.`,``],
[`Que faites-vous si vous ne connaissez pas une procédure ?`,`Je demande des explications à mon formateur ou à mon responsable.`,``],
[`Pourquoi faut-il respecter les horaires de maintenance ?`,`Pour assurer le suivi des équipements et limiter les risques de panne.`,``],
[`Qu'est-ce qu'un contrôle qualité ?`,`C'est une vérification qui permet de s'assurer que le produit respecte les exigences demandées.`,``],
[`Pourquoi faut-il signaler un risque à son responsable ?`,`Pour prévenir les accidents et mettre en place les mesures nécessaires.`,``],
[`Qu'est-ce qu'un travail en équipe ?`,`C'est une collaboration entre plusieurs personnes pour atteindre un objectif commun.`,``],
[`Quel est le comportement attendu d'un bon opérateur industriel ?`,`Il doit être vigilant, organisé, responsable et respecter les consignes de sécurité.`,``],
]},
]},
];

function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); const t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function buildBank2(qa){
  return qa.map((pair,idx)=>{
    const q=pair[0], correct=pair[1], ar=pair[2]||correct;
    const others=qa.filter((x,i)=>i!==idx).map(x=>x[1]);
    const distract=shuffle(others.slice()).slice(0,2);
    const opts=shuffle([correct].concat(distract)).map(t=>({ar:t,fr:t,en:t}));
    return {q:{ar:ar.startsWith('لماذا')||/[\u0600-\u06FF]/.test(ar)?ar:q,fr:q,en:q}, opts:opts, correct:opts.findIndex(o=>o.fr===correct),
      hint:{ar:'🎧',fr:'🎧',en:'🎧'},
      expl:{ar:ar,fr:correct,en:correct}};
  });
}
SERIES.forEach(s=>{
  s.parts.forEach((p,pi)=>{
    window['S'+s.n+'P'+(pi+1)]=buildBank2(p.qa);
  });
  let all=[];
  s.parts.forEach((p,pi)=>{ all=all.concat(window['S'+s.n+'P'+(pi+1)]); });
  window['S'+s.n+'ALL']=all;
});

window.viewJqSerie=function(n){
  const T3=(ar,fr,en)=>LANG==='ar'?ar:LANG==='fr'?fr:en;
  const s=SERIES.find(x=>x.n===n);
  let html='<div style="background:var(--card2);border-radius:10px;padding:10px;margin:7px 0;font-size:.9rem">'+T3(s.ar,s.fr,s.en)+'</div>';
  s.parts.forEach((p,pi)=>{
    html+='<div class="lesson" onclick="nav(startPropQuiz,[\'s'+n+'p'+(pi+1)+'\'],\''+p.icon+'\')"><div class="lt">'+p.icon+' '+p.fr+'</div><div class="ls">'+p.qa.length+' '+T3('أسئلة','questions','questions')+'</div></div>';
  });
  const total=s.parts.reduce((a,p)=>a+p.qa.length,0);
  html+='<div class="lesson" onclick="nav(startPropQuiz,[\'s'+n+'all\'],\'🎓\')"><div class="lt">🎓 '+T3('امتحان السلسلة — كل الأسئلة','Examen de la série — toutes les questions','Series exam — all questions')+'</div><div class="ls">'+total+' '+T3('أسئلة','questions','questions')+'</div></div>';
  show(html);
  fabVis(false);
};
window.JQ_SERIES=SERIES;
})();
