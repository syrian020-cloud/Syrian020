/* نظام الطيبات — قاعدة بيانات الأطعمة ثلاثية اللغة (عربي/فرنسي/إنجليزي) */
window.TAYYIBAT = {
allowed: [
 {cat:'grains', icon:'🍞', items:[
  {ar:'توست بالردة أو الحبة الكاملة (البني)', fr:'Toast au son ou complet (brun)', en:'Bran or wholegrain toast (brown)'},
  {ar:'أرز بكل أشكاله', fr:'Riz sous toutes ses formes', en:'Rice in all forms'},
  {ar:'الفريك', fr:'Freekeh (blé vert)', en:'Freekeh (green wheat)'},
  {ar:'الذرة', fr:'Maïs', en:'Corn'},
  {ar:'بطاطس (مقلية/مسلوقة/محمّرة)', fr:'Pommes de terre (frites/bouillies/rôties)', en:'Potatoes (fried/boiled/roasted)'},
  {ar:'بطاطا حلوة، قرع، قلقاس', fr:'Patate douce, potiron, taro', en:'Sweet potato, pumpkin, taro'},
  {ar:'مشروم', fr:'Champignons', en:'Mushrooms'}
 ]},
 {cat:'fats', icon:'🧈', items:[
  {ar:'زيت الزيتون', fr:"Huile d'olive", en:'Olive oil'},
  {ar:'زبدة وسمنة بلدي', fr:'Beurre et ghee fermier', en:'Butter and farm ghee'},
  {ar:'قشطة', fr:'Crème épaisse (qashta)', en:'Clotted cream (qashta)'},
  {ar:'جبنة شيدر وموتزريلا', fr:'Cheddar et mozzarella', en:'Cheddar and mozzarella'},
  {ar:'جبنة كشكفال وبرميزان', fr:'Kashkaval et parmesan', en:'Kashkaval and parmesan'},
  {ar:'جبنة مطبوخة (مثلثات)', fr:'Fromage fondu (triangles)', en:'Processed cheese (triangles)'},
  {ar:'جبنة رومي (نوع جيد)', fr:'Bon fromage roumi', en:'Good quality romy cheese'}
 ]},
 {cat:'meat', icon:'🥩', items:[
  {ar:'لحم بقري/جاموسي (مرة/أسبوع)', fr:'Bœuf/buffle (1×/semaine)', en:'Beef/buffalo (once a week)'},
  {ar:'لحم ضاني (مرتين/أسبوع)', fr:'Agneau/mouton (2×/semaine)', en:'Lamb/mutton (twice a week)'},
  {ar:'كبدة ضاني', fr:"Foie d'agneau", en:'Lamb liver'},
  {ar:'لحمة مفرومة', fr:'Viande hachée', en:'Minced meat'},
  {ar:'كندوز (لحم عجل)', fr:'Veau (kunduz)', en:'Veal (kunduz)'},
  {ar:'كوارع ولحمة رأس وممبار وعكاوي', fr:'Pieds, tête, intestins et queues', en:'Trotters, head meat, intestines and oxtails'},
  {ar:'كابوريا', fr:'Crabe', en:'Crab'},
  {ar:'أسماك بحرية طبيعية (غير مزروعة)', fr:'Poissons sauvages de mer (non d\'élevage)', en:'Wild sea fish (not farmed)'},
  {ar:'حمام وسمان (مشوي أو محشي أرز/فريك)', fr:'Pigeon et caille (grillés ou farcis au riz/freekeh)', en:'Pigeon and quail (grilled or stuffed with rice/freekeh)'},
  {ar:'لحم أرانب', fr:'Lapin', en:'Rabbit meat'}
 ]},
 {cat:'fruit', icon:'🍎', items:[
  {ar:'تفاح وكمثرى (بدون قشر)', fr:'Pommes et poires (sans peau)', en:'Apples and pears (peeled)'},
  {ar:'مانجا عصير فقط', fr:'Mangue en jus uniquement', en:'Mango as juice only'},
  {ar:'فراولة وكيوي', fr:'Fraises et kiwi', en:'Strawberries and kiwi'},
  {ar:'توت أزرق وتوت العليق والتوت الأسود', fr:'Myrtilles, framboises et mûres', en:'Blueberries, raspberries and blackberries'},
  {ar:'رمان (عصير متصفى)', fr:'Grenade (jus filtré)', en:'Pomegranate (strained juice)'},
  {ar:'تين شوكي (عصير)', fr:'Figue de barbarie (jus)', en:'Prickly pear (juice)'},
  {ar:'جوافة بدون بذر', fr:'Goyave sans graines', en:'Guava without seeds'},
  {ar:'عصير قصب', fr:'Jus de canne à sucre', en:'Sugarcane juice'},
  {ar:'كاكا بدون قشر', fr:'Kaki sans peau', en:'Persimmon without skin'},
  {ar:'موز وعنب وتمر وتين', fr:'Bananes, raisins, dattes et figues', en:'Bananas, grapes, dates and figs'}
 ]},
 {cat:'sweet', icon:'🍯', items:[
  {ar:'شوكولاتة ونوتيلا', fr:'Chocolat et Nutella', en:'Chocolate and Nutella'},
  {ar:'عسل ومربى وفواكه مجففة', fr:'Miel, confiture et fruits secs', en:'Honey, jam and dried fruits'},
  {ar:'حلاوة طحينية وطحينة', fr:'Halawa et tahini', en:'Halva and tahini'},
  {ar:'حلاوة المولد', fr:'Friandises du Mawlid', en:'Mawlid sweets'},
  {ar:'جيلو (غومي)', fr:'Gelée (gélatine)', en:'Jelly (gelatin)'},
  {ar:'بسبوسة (من المحلات فقط)', fr:'Basboussa (achetée en magasin uniquement)', en:'Basbousa (store-bought only)'},
  {ar:'لبّ سوري', fr:'Graines de tournesol grillées', en:'Roasted sunflower seeds'},
  {ar:'شيبسي', fr:'Chips', en:'Potato chips'}
 ]},
 {cat:'drink', icon:'☕', items:[
  {ar:'قهوة (بدون مبيضات)', fr:'Café (sans crèmes/caféineur)', en:'Coffee (no creamers)'},
  {ar:'شاي أخضر', fr:'Thé vert', en:'Green tea'},
  {ar:'مشروبات ساخنة طبيعية', fr:'Boissons chaudes naturelles', en:'Natural hot drinks'}
 ]},
 {cat:'extra', icon:'🫒', items:[
  {ar:'زيتون ومخلل ليمون (بقدر)', fr:'Olives et citron confit (avec modération)', en:'Olives and pickled lemon (in moderation)'}
 ]}
],
exceptions: [
 {ar:'فلفل أخضر مطهي (في المحشي) — أقل الخضار ضرراً', fr:'Poivron vert cuit (farcis) — le moins nocif des légumes', en:'Cooked green pepper (in mahshi) — least harmful vegetable', deg:1},
 {ar:'كوسة', fr:'Courgette', en:'Zucchini', deg:2},
 {ar:'بامية', fr:'Gombo', en:'Okra', deg:3},
 {ar:'فاصوليا خضراء (مرة بالشهر كحد أقصى)', fr:'Haricots verts (max 1×/mois)', en:'Green beans (max once a month)', deg:3},
 {ar:'باذنجان', fr:'Aubergine', en:'Eggplant', deg:4},
 {ar:'ملوخية (مرة بالشهر كحد أقصى)', fr:'Molokhia (max 1×/mois)', en:'Molokhia (max once a month)', deg:5}
],
forbidden: [
 {cat:'bakery', icon:'🍞', items:[
  {ar:'عيش أبيض بجميع أنواعه', fr:'Pain blanc de toutes sortes', en:'White bread of all kinds'},
  {ar:'كرواسون وباتيه', fr:'Croissants et pâtisseries feuilletées', en:'Croissants and puff pastries'},
  {ar:'كيك وجاتو وتورتة', fr:'Cakes et gâteaux', en:'Cakes and gateaux'},
  {ar:'بسكويت وكعك وبقسماط', fr:'Biscuits, cookies et biscottes', en:'Biscuits, cookies and rusks'},
  {ar:'بيتزا وفطير', fr:'Pizza et tartes salées', en:'Pizza and savory pies'},
  {ar:'مكرونة ولازانيا', fr:'Pâtes et lasagnes', en:'Pasta and lasagna'},
  {ar:'كسكسي وجلاش', fr:'Couscous et baklawa (goulash)', en:'Couscous and baklava pastry'},
  {ar:'زلابيا وبلح الشام', fr:'Zalabia et balah el-sham', en:'Zalabia and balah el-sham'},
  {ar:'كنافة بجميع أصنافها', fr:'Knafeh de toutes sortes', en:'Knafeh of all kinds'},
  {ar:'ملبن وفولية ونوجا', fr:'Loukoum, nougat et friandises', en:'Turkish delight, nougat and sweets'}
 ]},
 {cat:'dairy', icon:'🥛', items:[
  {ar:'البيض (بجميع طرق الطهي)', fr:'Œufs (de toutes les façons)', en:'Eggs (all cooking methods)'},
  {ar:'لبن طازج وزبادي', fr:'Lait frais et yaourt', en:'Fresh milk and yogurt'},
  {ar:'لبن رائب وأيران', fr:'Lait fermenté et ayran', en:'Fermented milk and ayran'},
  {ar:'جبنة بيضاء بكل أنواعها', fr:'Fromages blancs de toutes sortes', en:'White cheeses of all kinds'},
  {ar:'جبنة قريش', fr:'Fromage qarish', en:'Qarish cheese'}
 ]},
 {cat:'poultry', icon:'🍗', items:[
  {ar:'دجاج بجميع أنواعه', fr:'Poulet de toutes sortes', en:'Chicken of all kinds'},
  {ar:'بط وديك رومي', fr:'Canard et dinde', en:'Duck and turkey'},
  {ar:'كبد وقوانص الفراخ', fr:'Foies et gésiers de poulet', en:'Chicken liver and gizzards'},
  {ar:'جمبري وسبيط', fr:'Crevettes et calamars', en:'Shrimp and squid'}
 ]},
 {cat:'veg', icon:'🥗', items:[
  {ar:'خيار وخس وجرجير', fr:'Concombre, laitue et roquette', en:'Cucumber, lettuce and arugula'},
  {ar:'بقدونس وكرفس وكزبرة خضراء', fr:'Persil, céleri et coriandre fraîche', en:'Parsley, celery and fresh coriander'},
  {ar:'جزر نيء', fr:'Carotte crue', en:'Raw carrots'},
  {ar:'فلفل ألوان (نيء ومطهي)', fr:'Poivrons (crus et cuits)', en:'Bell peppers (raw and cooked)'},
  {ar:'فلفل أخضر نيء', fr:'Poivron vert cru', en:'Raw green pepper'},
  {ar:'سبانخ', fr:'Épinards', en:'Spinach'},
  {ar:'بسلة وفاصوليا بيضاء', fr:'Petits pois et haricots blancs', en:'Peas and white beans'},
  {ar:'لوبيا وفول', fr:'Haricots noirs et fèves', en:'Black-eyed peas and broad beans'}
 ]},
 {cat:'fruit', icon:'🍉', items:[
  {ar:'بطيخ', fr:'Pastèque', en:'Watermelon'},
  {ar:'شمام/كنتالوب', fr:'Melon/cantaloup', en:'Melon/cantaloupe'},
  {ar:'فول سوداني', fr:'Cacahuètes', en:'Peanuts'}
 ]},
 {cat:'drink', icon:'🥤', items:[
  {ar:'مياه غازية بجميع أنواعها', fr:'Boissons gazeuses de toutes sortes', en:'Soft drinks of all kinds'},
  {ar:'عصائر معلبة', fr:'Jus en conserve/brique', en:'Canned/boxed juices'},
  {ar:'أدوية الحموضة جميعها', fr:'Tous les antiacides', en:'All antacid medications'},
  {ar:'قهوة مع مبيضات', fr:'Café avec crèmes/caféineur', en:'Coffee with creamers'}
 ]}
],
rules: [
 {ar:'كُل حين تجوع فقط — لا توقيت ثابت للوجبات، الجسم يعرف متى يحتاج.', fr:'Mange seulement quand tu as faim — pas d\'horaires fixes, le corps sait quand il a besoin.', en:'Eat only when hungry — no fixed meal times, the body knows when it needs.'},
 {ar:'كُل حتى الشبع وأوقف — لا حسابات حرارية ولا قياس للكميات.', fr:'Mange jusqu\'à satiété puis arrête — pas de comptage de calories ni de mesures.', en:'Eat until full then stop — no calorie counting or measuring.'},
 {ar:'البروتين ليس يومياً — امنح الجهاز الهضمي يوم راحة بين كل وجبة بروتين.', fr:'Pas de protéines tous les jours — laisse un jour de repos digestif entre les repas protéinés.', en:'No protein every day — give the digestive system a rest day between protein meals.'},
 {ar:'اللحوم الحمراء البقري/الجاموسي — مرة واحدة في الأسبوع، مع التسليق الجيد ثم التحمير.', fr:'Viande rouge bœuf/buffle — une fois par semaine, bien bouillie puis rissolée.', en:'Red meat beef/buffalo — once a week, well boiled then browned.'},
 {ar:'لحم الضاني أكثر مرونة — يمكن تناوله مرتين في الأسبوع.', fr:'L\'agneau est plus souple — il peut être mangé deux fois par semaine.', en:'Lamb is more flexible — it can be eaten twice a week.'},
 {ar:'الأسماك مشويةً أفضل — تجنب الجمبري والسبيط.', fr:'Poisson grillé de préférence — éviter crevettes et calamars.', en:'Fish best grilled — avoid shrimp and squid.'},
 {ar:'الفواكه كلها مسموحة — ما عدا البطيخ والشمام. الرمان والتين الشوكي يُعصران ويُصفّيان.', fr:'Tous les fruits sont permis — sauf pastèque et melon. Grenade et figue de barbarie en jus filtré.', en:'All fruits allowed — except watermelon and melon. Pomegranate and prickly pear as strained juice.'},
 {ar:'المخللات باعتدال — الزيتون ومخلل الليمون مسموحان بكميات معقولة.', fr:'Pickles avec modération — olives et citron confit permis en quantités raisonnables.', en:'Pickles in moderation — olives and pickled lemon allowed in reasonable amounts.'},
 {ar:'البسبوسة من المحلات — لا تصنعها في البيت (يُضاف عادة بيض ولبن في الوصفة المنزلية).', fr:'Basboussa du magasin — ne pas la faire à la maison (œufs et lait dans la recette maison).', en:'Basbousa from shops — don\'t make it at home (eggs and milk in homemade recipes).'},
 {ar:'لا أدوية حموضة — توقف الحموضة يأتي بتطبيق النظام لا بالأدوية.', fr:'Pas d\'antiacides — l\'acidité disparaît en suivant le système, pas avec des médicaments.', en:'No antacids — acidity stops by following the system, not with medications.'},
 {ar:'اشرب الماء حين تعطش فقط — لا داعي لإجبار نفسك على كميات محددة يومياً.', fr:'Bois de l\'eau seulement quand tu as soif — pas besoin de te forcer à des quantités fixes.', en:'Drink water only when thirsty — no need to force fixed daily amounts.'},
 {ar:'الملوخية والفاصوليا الخضراء — إذا اشتهيتها فمرة واحدة بالشهر كحد أقصى.', fr:'Molokhia et haricots verts — si tu en as envie, une fois par mois maximum.', en:'Molokhia and green beans — if you crave them, once a month maximum.'},
 {ar:'الفلفل الأخضر النيء ممنوع — لكنه مسموح مطهياً في المحشي (أقل الخضار المطهية ضرراً)، أما فلفل الألوان فممنوع نيئاً ومطهياً.', fr:'Poivron vert cru interdit — mais permis cuit dans les farcis; les poivrons de couleur sont interdits crus et cuits.', en:'Raw green pepper forbidden — but allowed cooked in mahshi; bell peppers forbidden raw and cooked.'}
],
meals: {
 breakfast: [
  {icon:'🍞', ar:'توست بجبنة ومربى', fr:'Toast au fromage fondu et confiture', en:'Toast with cheese and jam', ing_ar:'توست بالردة · جبنة مطبوخة · مربى', ing_fr:'toast complet · fromage fondu · confiture', ing_en:'wholegrain toast · processed cheese · jam'},
  {icon:'🍯', ar:'توست بطحينة وعسل', fr:'Toast au tahini et miel', en:'Toast with tahini and honey', ing_ar:'توست بالردة · طحينة · عسل', ing_fr:'toast complet · tahini · miel', ing_en:'wholegrain toast · tahini · honey'},
  {icon:'🧈', ar:'توست بزبدة وزيتون', fr:'Toast au beurre et olives', en:'Toast with butter and olives', ing_ar:'توست بالردة · زبدة · زيتون بقدر', ing_fr:'toast complet · beurre · olives', ing_en:'wholegrain toast · butter · olives'},
  {icon:'🍫', ar:'توست بنوتيلا وموز', fr:'Toast au Nutella et banane', en:'Toast with Nutella and banana', ing_ar:'توست بالردة · نوتيلا · موز', ing_fr:'toast complet · Nutella · banane', ing_en:'wholegrain toast · Nutella · banana'},
  {icon:'🌽', ar:'ذرة مسلوقة بالزبدة', fr:'Maïs bouilli au beurre', en:'Boiled corn with butter', ing_ar:'ذرة مسلوقة · زبدة', ing_fr:'maïs bouilli · beurre', ing_en:'boiled corn · butter'},
  {icon:'🍯', ar:'توست بالقشطة والعسل', fr:'Toast à la crème et au miel', en:'Toast with clotted cream and honey', ing_ar:'توست بالردة · قشطة · عسل', ing_fr:'toast complet · crème épaisse · miel', ing_en:'wholegrain toast · clotted cream · honey'},
  {icon:'🥛', ar:'قشطة مع عسل وتمر', fr:'Crème épaisse au miel et dattes', en:'Clotted cream with honey and dates', ing_ar:'قشطة · عسل · تمر', ing_fr:'crème épaisse · miel · dattes', ing_en:'clotted cream · honey · dates'}
 ],
 lunch: [
  {icon:'🍖', ar:'لحم بقري مع أرز', fr:'Bœuf avec riz', en:'Beef with rice', ing_ar:'لحم بقري مسلوق ثم محمر · أرز · سمنة', ing_fr:'bœuf bouilli puis rissolé · riz · ghee', ing_en:'beef boiled then browned · rice · ghee'},
  {icon:'🐟', ar:'سمك مشوي مع فريك', fr:'Poisson grillé au freekeh', en:'Grilled fish with freekeh', ing_ar:'سمك بحري · فريك · زيت زيتون', ing_fr:'poisson de mer · freekeh · huile d\'olive', ing_en:'sea fish · freekeh · olive oil'},
  {icon:'🫙', ar:'لحم ضأن مع فريك', fr:'Agneau au freekeh', en:'Lamb with freekeh', ing_ar:'لحم ضأن · فريك · سمنة', ing_fr:'agneau · freekeh · ghee', ing_en:'lamb · freekeh · ghee'},
  {icon:'🫀', ar:'كبدة بقري مع أرز', fr:'Foie de bœuf avec riz', en:'Beef liver with rice', ing_ar:'كبدة بقري · أرز · سمنة · مخلل ليمون', ing_fr:'foie de bœuf · riz · ghee · citron confit', ing_en:'beef liver · rice · ghee · pickled lemon'},
  {icon:'🥔', ar:'لحم بقري مع بطاطس مشوية', fr:'Bœuf aux pommes de terre rôties', en:'Beef with roasted potatoes', ing_ar:'لحم بقري · بطاطس مشوية · سمنة', ing_fr:'bœuf · pommes de terre rôties · ghee', ing_en:'beef · roasted potatoes · ghee'},
  {icon:'🍠', ar:'قلقاس باللحم البقري', fr:'Taro au bœuf', en:'Taro with beef', ing_ar:'لحم بقري · قلقاس · سمنة · زيت زيتون', ing_fr:'bœuf · taro · ghee · huile d\'olive', ing_en:'beef · taro · ghee · olive oil'},
  {icon:'🎃', ar:'يقطين باللحم والأرز', fr:'Potiron à la viande et riz', en:'Pumpkin with meat and rice', ing_ar:'لحم · يقطين · أرز · سمنة', ing_fr:'viande · potiron · riz · ghee', ing_en:'meat · pumpkin · rice · ghee'},
  {icon:'🥩', ar:'كفتة لحم بالأرز', fr:'Kefta au riz', en:'Kefta with rice', ing_ar:'لحم مفروم · أرز · سمنة', ing_fr:'viande hachée · riz · ghee', ing_en:'minced meat · rice · ghee'},
  {icon:'🍄', ar:'لحم مفروم مع مشروم', fr:'Viande hachée aux champignons', en:'Minced meat with mushrooms', ing_ar:'لحم مفروم · مشروم · زبدة · أرز أو فريك', ing_fr:'viande hachée · champignons · beurre · riz ou freekeh', ing_en:'minced meat · mushrooms · butter · rice or freekeh'},
  {icon:'🦀', ar:'كابوريا مشوية بزيت الزيتون', fr:'Crabe grillé à l\'huile d\'olive', en:'Grilled crab with olive oil', ing_ar:'كابوريا · زيت زيتون · ليمون', ing_fr:'crabe · huile d\'olive · citron', ing_en:'crab · olive oil · lemon'}
 ],
 dinner: [
  {icon:'🐟', ar:'سمك مشوي مع توست', fr:'Poisson grillé au toast', en:'Grilled fish with toast', ing_ar:'سمك بحري · توست حبة كاملة · زيتون', ing_fr:'poisson de mer · toast complet · olives', ing_en:'sea fish · wholegrain toast · olives'},
  {icon:'🥩', ar:'ستيك لحم مع أرز', fr:'Steak avec riz', en:'Steak with rice', ing_ar:'ستيك بقري · أرز · زبدة — تذكر: لا بروتين يومين متتاليين', ing_fr:'steak de bœuf · riz · beurre — pas de protéines 2 jours de suite', ing_en:'beef steak · rice · butter — no protein 2 days in a row'},
  {icon:'🧀', ar:'توست بجبنة ومربى (يوم الراحة)', fr:'Toast au fromage (jour de repos)', en:'Toast with cheese (rest day)', ing_ar:'توست حبة كاملة · جبنة مطبوخة · مربى أو عسل', ing_fr:'toast complet · fromage fondu · confiture ou miel', ing_en:'wholegrain toast · processed cheese · jam or honey'},
  {icon:'🎃', ar:'شوربة يقطين بالزبدة', fr:'Soupe de potiron au beurre', en:'Pumpkin soup with butter', ing_ar:'يقطين مسلوق مهروس · زبدة · توست', ing_fr:'potiron bouilli écrasé · beurre · toast', ing_en:'boiled mashed pumpkin · butter · toast'},
  {icon:'🍠', ar:'قلقاس مسلوق مع سمك مشوي', fr:'Taro bouilli au poisson grillé', en:'Boiled taro with grilled fish', ing_ar:'سمك بحري · قلقاس مسلوق · زيت زيتون', ing_fr:'poisson de mer · taro bouilli · huile d\'olive', ing_en:'sea fish · boiled taro · olive oil'},
  {icon:'🍄', ar:'مشروم سوتيه على توست', fr:'Champignons sautés sur toast', en:'Sautéed mushrooms on toast', ing_ar:'مشروم · زبدة · توست قمح كامل', ing_fr:'champignons · beurre · toast complet', ing_en:'mushrooms · butter · wholegrain toast'},
  {icon:'🦀', ar:'كابوريا سوتيه بالزبدة', fr:'Crabe sauté au beurre', en:'Crab sautéed in butter', ing_ar:'كابوريا · زبدة · ليمون', ing_fr:'crabe · beurre · citron', ing_en:'crab · butter · lemon'}
 ],
 snacks: [
  {icon:'🍌', ar:'فاكهة طازجة', fr:'Fruits frais', en:'Fresh fruit', ing_ar:'موز · تفاح مقشر · عنب · فراولة', ing_fr:'banane · pomme pelée · raisins · fraises', ing_en:'banana · peeled apple · grapes · strawberries'},
  {icon:'🍫', ar:'شوكولاتة وتمر', fr:'Chocolat et dattes', en:'Chocolate and dates', ing_ar:'شوكولاتة · تمر', ing_fr:'chocolat · dattes', ing_en:'chocolate · dates'},
  {icon:'🌰', ar:'لبّ وحلاوة طحينية', fr:'Graines et halva', en:'Seeds and halva', ing_ar:'لبّ · حلاوة طحينية', ing_fr:'graines de tournesol · halva', ing_en:'sunflower seeds · halva'},
  {icon:'🥭', ar:'عصائر فواكه طازجة', fr:'Jus de fruits frais', en:'Fresh fruit juices', ing_ar:'عصير مانجا · رمان · تين شوكي', ing_fr:'jus de mangue · grenade · figue de barbarie', ing_en:'mango · pomegranate · prickly pear juice'},
  {icon:'🌽', ar:'ذرة مشوية أو فشار', fr:'Maïs grillé ou popcorn', en:'Grilled corn or popcorn', ing_ar:'ذرة مشوية بالزبدة · فشار طبيعي', ing_fr:'maïs grillé au beurre · popcorn naturel', ing_en:'grilled corn with butter · natural popcorn'},
  {icon:'🫐', ar:'طبق توت مشكّل', fr:'Assiette de baies mélangées', en:'Mixed berries plate', ing_ar:'توت أزرق · عليق · توت أسود · فراولة', ing_fr:'myrtilles · framboises · mûres · fraises', ing_en:'blueberries · raspberries · blackberries · strawberries'},
  {icon:'🫐', ar:'توت بالقشطة والعسل', fr:'Baies à la crème et au miel', en:'Berries with cream and honey', ing_ar:'توت مشكل · قشطة · عسل', ing_fr:'baies mélangées · crème épaisse · miel', ing_en:'mixed berries · clotted cream · honey'}
 ],
 soups: [
  {icon:'🍖', ar:'مرقة عظام صافية', fr:'Bouillon d\'os pur', en:'Pure bone broth', ing_ar:'عظام لحم بقري أو ضأن · سمنة — تسلق لساعات', ing_fr:'os de bœuf ou agneau · ghee — bouilli des heures', ing_en:'beef or lamb bones · ghee — simmered for hours'},
  {icon:'🌾', ar:'شوربة فريك باللحم الضأن', fr:'Soupe de freekeh à l\'agneau', en:'Freekeh soup with lamb', ing_ar:'لحم ضأن · فريك', ing_fr:'agneau · freekeh', ing_en:'lamb · freekeh'},
  {icon:'🌽', ar:'شوربة ذرة بالقشطة', fr:'Soupe de maïs à la crème', en:'Corn soup with cream', ing_ar:'ذرة حلوة · قشطة · زبدة', ing_fr:'maïs doux · crème épaisse · beurre', ing_en:'sweet corn · clotted cream · butter'}
 ]
},
cats: {
 grains:{ar:'الخبز والحبوب', fr:'Pain et céréales', en:'Bread & grains'},
 fats:{ar:'الدهون والألبان المسموحة', fr:'Graisses et produits laitiers permis', en:'Fats & allowed dairy'},
 meat:{ar:'اللحوم والبروتين', fr:'Viandes et protéines', en:'Meat & protein'},
 fruit:{ar:'الفواكه والعصائر', fr:'Fruits et jus', en:'Fruits & juices'},
 sweet:{ar:'الحلويات والمُلذّات', fr:'Douceurs et plaisirs', en:'Sweets & treats'},
 drink:{ar:'المشروبات', fr:'Boissons', en:'Drinks'},
 extra:{ar:'إضافات وتوابل', fr:'Extras et condiments', en:'Extras & condiments'},
 bakery:{ar:'الدقيق الأبيض والمخبوزات', fr:'Farine blanche et pâtisseries', en:'White flour & bakery'},
 dairy:{ar:'منتجات الألبان الممنوعة', fr:'Produits laitiers interdits', en:'Forbidden dairy'},
 poultry:{ar:'الدواجن والمأكولات البحرية المحظورة', fr:'Volailles et fruits de mer interdits', en:'Forbidden poultry & seafood'},
 veg:{ar:'الخضروات الممنوعة', fr:'Légumes interdits', en:'Forbidden vegetables'}
}
};
