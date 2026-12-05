/* Authored trilingual content for the language games app (FR/AR/EN), levels A1-B1. */
window.GAMES_CONTENT = {

/* ---------- 1. Branching stories ---------- */
stories: {
A1: [
{
  title: { fr: "L'appel frauduleux de la banque", ar: "مكالمة البنك الاحتيالية", en: "The fraudulent bank call" },
  start: 'n1',
  nodes: {
    n1: {
      fr: "Votre téléphone sonne. Un homme dit : « Bonjour, je vous appelle de votre banque. Nous avons détecté une opération suspecte de 850 euros sur votre compte. »",
      ar: "هاتفك يرن. رجل يقول: «مرحباً، أتصل بك من بنكك. اكتشفنا عملية مشبوهة بقيمة 850 يورو في حسابك».",
      en: "Your phone rings. A man says: 'Hello, I'm calling from your bank. We detected a suspicious 850-euro transaction on your account.'",
      choices: [
        { fr: "« Je ne comprends pas. Quelle opération ? »", ar: "«لا أفهم. أي عملية؟»", en: "'I don't understand. What transaction?'", next: 'n2', ok: true },
        { fr: "« Oui, c'est moi qui ai payé. »", ar: "«نعم، أنا من دفع».", en: "'Yes, it was me who paid.'", next: 'lose1', ok: false }
      ]
    },
    n2: {
      fr: "L'homme répond vite : « Pour bloquer cette opération, donnez-moi le code que vous venez de recevoir par SMS. » Votre téléphone affiche un code secret de votre banque.",
      ar: "الرجل يرد بسرعة: «لإيقاف هذه العملية، أعطني الرمز الذي وصلك للتو برسالة نصية». هاتفك يعرض رمزاً سرياً من بنكك.",
      en: "The man answers quickly: 'To block this transaction, give me the code you just received by text.' Your phone shows a secret code from your bank.",
      choices: [
        { fr: "« Je ne communique jamais mes codes par téléphone. »", ar: "«لا أعطي رموزي عبر الهاتف أبداً».", en: "'I never share my codes over the phone.'", next: 'n3', ok: true },
        { fr: "« D'accord, le code est 483920. »", ar: "«حسناً، الرمز هو 483920».", en: "'OK, the code is 483920.'", next: 'lose', ok: false }
      ]
    },
    n3: {
      fr: "L'homme insiste : « C'est très urgent, monsieur ! Sinon votre compte sera bloqué ! »",
      ar: "الرجل يصرّ: «الأمر عاجل جداً سيدي! وإلا سيُغلق حسابك!»",
      en: "The man insists: 'It's very urgent, sir! Otherwise your account will be blocked!'",
      choices: [
        { fr: "« Je raccroche et je contacte ma banque directement. Au revoir. »", ar: "«سأغلق وأتواصل مع بنكي مباشرة. إلى اللقاء».", en: "'I'll hang up and contact my bank directly. Goodbye.'", next: 'win', ok: true },
        { fr: "« D'accord, attendez, je cherche le code... »", ar: "«حسناً، انتظر، أبحث عن الرمز...»", en: "'OK, wait, I'm looking for the code...'", next: 'lose', ok: false }
      ]
    },
    win: {
      fr: "Vous raccrochez et vous appelez votre banque au numéro officiel. « Bravo, dit le vrai conseiller, c'était un appel frauduleux. Vous avez bien réagi : la banque ne demande jamais vos codes par téléphone. »",
      ar: "أغلقت المكالمة واتصلت ببنكك على الرقم الرسمي. «برافو، يقول المستشار الحقيقي، كانت مكالمة احتيالية. تصرفت جيداً: البنك لا يطلب رموزك عبر الهاتف أبداً».",
      en: "You hang up and call your bank on the official number. 'Well done,' says the real adviser, 'it was a fraudulent call. You reacted well: the bank never asks for your codes by phone.'",
      end: 'win', choices: []
    },
    lose1: {
      fr: "En confirmant une opération inconnue, vous montrez à l'escroc que vous le croyez. Il en profite pour vous demander vos identifiants « pour vérification » et vide votre compte. Ne confirmez jamais une opération que vous ne reconnaissez pas : raccrochez et appelez votre banque au numéro officiel.",
      ar: "بتأكيدك عملية مجهولة، أظهرت للمحتال أنك تصدقه. فاستغل ذلك وطلب منك بيانات دخولك «للتحقق» وأفرغ حسابك. لا تؤكد أبداً عملية لا تعرفها: أغلق المكالمة واتصل ببنكك على الرقم الرسمي.",
      en: "By confirming an unknown transaction, you show the fraudster you believe him. He takes advantage and asks for your login details 'for verification', then empties your account. Never confirm a transaction you don't recognize: hang up and call your bank on the official number.",
      end: 'lose', choices: []
    },
    lose: {
      fr: "Le lendemain, vous découvrez des paiements inconnus sur votre compte. L'escroc a utilisé votre code ! Vous devez faire opposition et déposer plainte. Ne donnez jamais vos codes par téléphone.",
      ar: "في اليوم التالي تكتشف مدفوعات مجهولة في حسابك. المحتال استخدم رمزك! يجب أن توقف البطاقة وتقدم شكوى. لا تعطِ رموزك عبر الهاتف أبداً.",
      en: "The next day, you discover unknown payments on your account. The fraudster used your code! You must block your card and file a complaint. Never give your codes over the phone.",
      end: 'lose', choices: []
    }
  }
},
{
  title: { fr: "Le taxi à Paris", ar: "سيارة الأجرة في باريس", en: "The taxi in Paris" },
  start: 'n1',
  nodes: {
    n1: {
      fr: "Vous arrivez à l'aéroport de Paris. Il est 22h00 et vous êtes très fatigué. Un homme vous parle : « Taxi, monsieur ? »",
      ar: "تصل إلى مطار باريس. الساعة العاشرة مساءً وأنت متعب جداً. رجل يقول لك: «تاكسي، سيدي؟»",
      en: "You arrive at Paris airport. It is 10pm and you are very tired. A man says to you: 'Taxi, sir?'",
      choices: [
        { fr: "Oui, merci. Combien coûte la course pour le centre-ville ?", ar: "نعم شكراً. كم تكلفة الرحلة إلى وسط المدينة؟", en: "Yes, thank you. How much is the ride to the city center?", next: 'n2', ok: true },
        { fr: "L'aéroport est très grand !", ar: "المطار كبير جداً!", en: "The airport is very big!", next: 'lose1', ok: false }
      ]
    },
    n2: {
      fr: "Le chauffeur répond : « C'est cinquante euros. » Vous avez seulement quarante euros dans votre poche.",
      ar: "السائق يجيب: «خمسون يورو». معك فقط أربعون يورو في جيبك.",
      en: "The driver answers: 'It's fifty euros.' You only have forty euros in your pocket.",
      choices: [
        { fr: "C'est trop cher pour moi. Est-ce qu'il y a un bus ou un train ?", ar: "هذا غالٍ بالنسبة لي. هل يوجد باص أو قطار؟", en: "That's too expensive for me. Is there a bus or a train?", next: 'n3', ok: true },
        { fr: "D'accord, voici quatre-vingts euros.", ar: "حسناً، إليك ثمانين يورو.", en: "OK, here is eighty euros.", next: 'lose2', ok: false }
      ]
    },
    n3: {
      fr: "« Oui, le bus est devant la sortie B, et il coûte douze euros », dit le chauffeur gentiment.",
      ar: "«نعم، الباص أمام المخرج ب، وثمنه اثنا عشر يورو» يقول السائق بلطف.",
      en: "'Yes, the bus is in front of exit B, and it costs twelve euros,' the driver says kindly.",
      choices: [
        { fr: "Merci beaucoup, monsieur. Bonne soirée !", ar: "شكراً جزيلاً سيدي. مساء الخير!", en: "Thank you very much, sir. Have a good evening!", next: 'n4', ok: true },
        { fr: "Je ne comprends pas le français.", ar: "لا أفهم الفرنسية.", en: "I don't understand French.", next: 'lose3', ok: false }
      ]
    },
    n4: {
      fr: "Vous arrivez au centre-ville en bus. L'hôtel est près de l'arrêt. Le réceptionniste dit : « Bonsoir, vous avez une réservation ? »",
      ar: "تصل إلى وسط المدينة بالباص. الفندق قريب من المواقف. الموظف يقول: «مساء الخير، هل لديك حجز؟»",
      en: "You arrive in the city center by bus. The hotel is near the stop. The receptionist says: 'Good evening, do you have a reservation?'",
      choices: [
        { fr: "Oui, au nom de Karim. Voici mon passeport.", ar: "نعم، باسم كريم. تفضل جواز سفري.", en: "Yes, under the name Karim. Here is my passport.", next: 'win', ok: true },
        { fr: "Non, je veux manger maintenant !", ar: "لا، أريد أن آكل الآن!", en: "No, I want to eat now!", next: 'lose4', ok: false }
      ]
    },
    win: {
      fr: "« Parfait, monsieur Karim. Voici votre clé, chambre 12. Bonne nuit ! » Vous dormez bien. Bravo, vous avez survécu à votre premier soir à Paris !",
      ar: "«ممتاز، سيد كريم. تفضل مفتاحك، غرفة 12. تصبح على خير!» نمت جيداً. برافو، نجوت من أول مساء لك في باريس!",
      en: "'Perfect, Mr. Karim. Here is your key, room 12. Good night!' You sleep well. Well done, you survived your first evening in Paris!",
      end: 'win', choices: []
    },
    lose1: {
      fr: "L'homme part avec un autre client. Vous attendez deux heures devant l'aéroport... Essayez encore !",
      ar: "الرجل يذهب مع زبون آخر. تنتظر ساعتين أمام المطار... حاول مرة أخرى!",
      en: "The man leaves with another client. You wait two hours in front of the airport... Try again!",
      end: 'lose', choices: []
    },
    lose2: {
      fr: "Quatre-vingts euros ?! Vous donnez tout votre argent. Le chauffeur est très content, mais vous n'avez plus rien pour manger... Essayez encore !",
      ar: "ثمانون يورو؟! أعطيت كل مالك. السائق سعيد جداً لكن لم يعد معك شيء للأكل... حاول مرة أخرى!",
      en: "Eighty euros?! You give all your money. The driver is very happy, but you have nothing left to eat... Try again!",
      end: 'lose', choices: []
    },
    lose3: {
      fr: "Le chauffeur ne comprend pas et il part. Vous êtes seul devant l'aéroport à minuit... Essayez encore !",
      ar: "السائق لا يفهم ويذهب. أنت وحيد أمام المطار في منتصف الليل... حاول مرة أخرى!",
      en: "The driver doesn't understand and leaves. You are alone in front of the airport at midnight... Try again!",
      end: 'lose', choices: []
    },
    lose4: {
      fr: "Le réceptionniste est surpris. Sans réservation, il n'y a pas de chambre pour vous ce soir... Essayez encore !",
      ar: "الموظف متفاجئ. بدون حجز لا توجد غرفة لك هذه الليلة... حاول مرة أخرى!",
      en: "The receptionist is surprised. Without a reservation, there is no room for you tonight... Try again!",
      end: 'lose', choices: []
    }
  }
}
],
A2: [
{
  title: { fr: "L'arnaque du faux technicien", ar: "التقني المزيف عند الباب", en: "The fake technician at the door" },
  start: 'n1',
  nodes: {
    n1: {
      fr: "Quelqu'un frappe à votre porte. Un homme en uniforme dit : « Bonjour, je suis technicien d'EDF. Il y a un problème avec votre compteur. Je dois entrer pour vérifier. »",
      ar: "شخص يطرق بابك. رجل بزي رسمي يقول: «مرحباً، أنا تقني من شركة الكهرباء. هناك مشكلة في عدادك. يجب أن أدخل للتحقق».",
      en: "Someone knocks at your door. A man in uniform says: 'Hello, I'm an EDF technician. There's a problem with your meter. I need to come in and check.'",
      choices: [
        { fr: "« Avez-vous une carte professionnelle ? Je n'ai pas de rendez-vous. »", ar: "«هل لديك بطاقة مهنية؟ ليس عندي أي موعد».", en: "'Do you have a professional card? I don't have an appointment.'", next: 'n2', ok: true },
        { fr: "« Ah oui ? Entrez, je vous en prie. »", ar: "«آه نعم؟ تفضل بالدخول».", en: "'Oh yes? Come in, please.'", next: 'lose', ok: false }
      ]
    },
    n2: {
      fr: "L'homme montre vite un badge sans logo officiel : « C'est urgent, sinon votre électricité sera coupée ce soir ! Vous devez payer une petite somme pour la réparation. »",
      ar: "الرجل يُظهر بسرعة شارة بلا شعار رسمي: «الأمر عاجل، وإلا ستُقطع الكهرباء الليلة! يجب أن تدفع مبلغاً صغيراً للإصلاح».",
      en: "The man quickly shows a badge without an official logo: 'It's urgent, otherwise your electricity will be cut tonight! You must pay a small sum for the repair.'",
      choices: [
        { fr: "« Je ne paie rien à la porte. Je vais appeler votre société au numéro officiel. »", ar: "«لا أدفع شيئاً عند الباب. سأتصل بشركتكم على الرقم الرسمي».", en: "'I pay nothing at the door. I'll call your company on the official number.'", next: 'n3', ok: true },
        { fr: "« Combien vous devez-je ? Je peux payer en espèces. »", ar: "«كم أدين لك؟ يمكنني الدفع نقداً».", en: "'How much do I owe you? I can pay in cash.'", next: 'lose', ok: false }
      ]
    },
    n3: {
      fr: "L'homme devient nerveux : « Offre valable aujourd'hui seulement ! » Il insiste pour entrer.",
      ar: "الرجل يتوتر: «العرض صالح اليوم فقط!» ويصرّ على الدخول.",
      en: "The man becomes nervous: 'Offer valid today only!' He insists on entering.",
      choices: [
        { fr: "« Partez maintenant ou j'appelle la police. »", ar: "«غادر الآن وإلا اتصلت بالشرطة».", en: "'Leave now or I'm calling the police.'", next: 'win', ok: true },
        { fr: "« Bon, d'accord, entrez mais rapidement. »", ar: "«حسناً، تفضل لكن بسرعة».", en: "'Fine, come in, but quickly.'", next: 'lose', ok: false }
      ]
    },
    win: {
      fr: "L'homme part immédiatement. En appelant EDF, on vous confirme : aucun technicien n'était prévu chez vous. « Vous avez bien fait, dit l'opératrice. Un vrai technicien accepte toujours que vous vérifiiez et ne demande jamais d'argent à la porte. »",
      ar: "غادر الرجل فوراً. عند الاتصال بالشركة أكدوا لك: لم يكن أي تقني مقرراً عندك. «أحسنت، تقول الموظفة. التقني الحقيقي يقبل دائماً أن تتحقق ولا يطلب مالاً عند الباب أبداً».",
      en: "The man leaves immediately. Calling EDF, they confirm: no technician was scheduled at your home. 'You did well,' says the operator. 'A real technician always accepts verification and never asks for money at the door.'",
      end: 'win', choices: []
    },
    lose: {
      fr: "Pendant que l'homme « regarde » votre compteur, son complice vole votre sac et vos papiers. Les vrais services n'envoient jamais personne sans rendez-vous et ne demandent jamais de paiement à la porte.",
      ar: "بينما الرجل «يفحص» عدادك، سرق شريكه حقيبتك وأوراقك. الخدمات الحقيقية لا ترسل أحداً بلا موعد ولا تطلب دفعاً عند الباب أبداً.",
      en: "While the man 'checks' your meter, his accomplice steals your bag and papers. Real services never send anyone without an appointment and never ask for payment at the door.",
      end: 'lose', choices: []
    }
  }
},

{
  title: { fr: "Le courrier de la CAF", ar: "رسالة الكاف", en: "The CAF letter" },
  start: 'n1',
  nodes: {
    n1: {
      fr: "Vous recevez un courrier de la CAF : « Votre dossier est incomplet. Votre APL est suspendue. Il manque votre déclaration trimestrielle de ressources. » Qu'est-ce que vous faites ?",
      ar: "تصلك رسالة من الكاف: «ملفك ناقص. مساعدة السكن موقوفة. ينقصك التصريح الفصلي بالموارد». ماذا تفعل؟",
      en: "You receive a letter from the CAF: 'Your file is incomplete. Your housing benefit is suspended. Your quarterly income declaration is missing.' What do you do?",
      choices: [
        { fr: "Je me connecte tout de suite à mon compte CAF pour faire la déclaration.", ar: "أسجل الدخول فوراً إلى حسابي في الكاف للقيام بالتصريح.", en: "I log in to my CAF account right away to do the declaration.", next: 'n2', ok: true },
        { fr: "Je jette le courrier, ce n'est pas important.", ar: "أرمي الرسالة، هذا غير مهم.", en: "I throw the letter away; it's not important.", next: 'lose1', ok: false }
      ]
    },
    n2: {
      fr: "Sur le site, vous ne vous rappelez plus votre mot de passe. Vous avez aussi oublié votre numéro d'allocataire.",
      ar: "على الموقع، لا تتذكر كلمة المرور. نسيت أيضاً رقم المستفيد الخاص بك.",
      en: "On the website, you can't remember your password. You also forgot your beneficiary number.",
      choices: [
        { fr: "J'appelle le numéro de la CAF pour réinitialiser mon mot de passe.", ar: "أتصل برقم الكاف لإعادة تعيين كلمة المرور.", en: "I call the CAF number to reset my password.", next: 'n3', ok: true },
        { fr: "J'abandonne, c'est trop compliqué.", ar: "أستسلم، هذا معقد جداً.", en: "I give up; it's too complicated.", next: 'lose2', ok: false }
      ]
    },
    n3: {
      fr: "La conseillère au téléphone est gentille : « Pas de problème. Je vous envoie un nouveau mot de passe par SMS. Après votre déclaration en ligne, vos droits repartiront automatiquement. »",
      ar: "المستشارة على الهاتف لطيفة: «لا مشكلة. سأرسل لك كلمة مرور جديدة برسالة نصية. بعد تصريحك عبر الإنترنت، ستعود حقوقك تلقائياً».",
      en: "The advisor on the phone is kind: 'No problem. I'll send you a new password by SMS. After your online declaration, your entitlements will resume automatically.'",
      choices: [
        { fr: "Merci beaucoup. Je fais la déclaration ce soir même, c'est promis.", ar: "شكراً جزيلاً. سأقوم بالتصريح الليلة نفسها، هذا وعد.", en: "Thank you very much. I'll do the declaration tonight itself, that's a promise.", next: 'win', ok: true },
        { fr: "Est-ce que vous pouvez le faire à ma place ?", ar: "هل يمكنك فعله بدلاً عني؟", en: "Can you do it for me?", next: 'n4', ok: false }
      ]
    },
    n4: {
      fr: "« Non, c'est personnel et confidentiel. Mais je peux vous guider pas à pas. Est-ce que vous êtes devant votre ordinateur ? »",
      ar: "«لا، هذا شخصي وسري. لكن يمكنني إرشادك خطوة بخطوة. هل أنت أمام حاسوبك؟»",
      en: "'No, it's personal and confidential. But I can guide you step by step. Are you in front of your computer?'",
      choices: [
        { fr: "Oui, je suis prêt. Allez-y, je vous écoute.", ar: "نعم، أنا جاهز. تفضلي، أنا أستمع.", en: "Yes, I'm ready. Go ahead, I'm listening.", next: 'win', ok: true },
        { fr: "Non, je rappellerai dans six mois.", ar: "لا، سأعيد الاتصال بعد ستة أشهر.", en: "No, I'll call back in six months.", next: 'lose2', ok: false }
      ]
    },
    win: {
      fr: "Le soir même, vous faites votre déclaration en dix minutes. Trois jours plus tard, votre APL repart ! Bravo, vous savez maintenant gérer votre compte CAF en ligne.",
      ar: "في الليلة نفسها، تقوم بالتصريح في عشر دقائق. بعد ثلاثة أيام، تعود مساعدة سكنك! برافو، صرت تعرف الآن إدارة حسابك في الكاف عبر الإنترنت.",
      en: "That same evening, you do your declaration in ten minutes. Three days later, your housing benefit resumes! Well done, you now know how to manage your CAF account online.",
      end: 'win', choices: []
    },
    lose1: {
      fr: "Deux mois plus tard, vous n'avez toujours pas reçu votre APL et votre propriétaire se fâche. Le courrier était important ! Essayez encore !",
      ar: "بعد شهرين، ما زلت لم تستلم مساعدة سكنك ومالك الشقة غاضب. كانت الرسالة مهمة! حاول مرة أخرى!",
      en: "Two months later, you still haven't received your housing benefit and your landlord is angry. The letter was important! Try again!",
      end: 'lose', choices: []
    },
    lose2: {
      fr: "Vous attendez trop longtemps. Votre dossier est clôturé et vous devez refaire toute la demande depuis le début... Essayez encore !",
      ar: "انتظرت طويلاً. أُغلق ملفك وعليك إعادة كامل الطلب من البداية... حاول مرة أخرى!",
      en: "You waited too long. Your file is closed and you have to redo the whole application from the beginning... Try again!",
      end: 'lose', choices: []
    }
  }
},
{
  title: { fr: "Le rendez-vous à France Travail", ar: "الموعد في فرانس ترافاي", en: "The France Travail appointment" },
  start: 'n1',
  nodes: {
    n1: {
      fr: "Vous arrivez à l'agence France Travail pour votre premier rendez-vous. À l'accueil, l'agent vous demande : « Vous avez une convocation ? »",
      ar: "تصل إلى وكالة فرانس ترافاي لموعدك الأول. عند الاستقبال يسألك الموظف: «هل معك استدعاء؟»",
      en: "You arrive at the France Travail agency for your first appointment. At reception, the agent asks: 'Do you have a summons?'",
      choices: [
        { fr: "Oui, la voici. Je suis Karim, j'ai rendez-vous à dix heures.", ar: "نعم، تفضل. أنا كريم، عندي موعد في العاشرة.", en: "Yes, here it is. I am Karim, I have an appointment at ten.", next: 'n2', ok: true },
        { fr: "Non, je passe juste comme ça.", ar: "لا، أمرّ فقط هكذا.", en: "No, I'm just passing by.", next: 'lose1', ok: false }
      ]
    },
    n2: {
      fr: "« Très bien. Votre conseiller vous attend. Est-ce que vous avez votre CV et une pièce d'identité ? »",
      ar: "«حسناً جداً. مستشارك بانتظارك. هل معك سيرتك الذاتية ووثيقة هوية؟»",
      en: "'Very well. Your advisor is waiting for you. Do you have your CV and ID?'",
      choices: [
        { fr: "Oui, voici mon CV et ma carte de séjour.", ar: "نعم، هذه سيرتي الذاتية وبطاقة إقامتي.", en: "Yes, here is my CV and my residence permit.", next: 'n3', ok: true },
        { fr: "Non, je n'ai rien apporté.", ar: "لا، لم أحضر شيئاً.", en: "No, I didn't bring anything.", next: 'n4', ok: false }
      ]
    },
    n4: {
      fr: "« Ce n'est pas grave pour aujourd'hui, mais apportez-les la prochaine fois. » La conseillère commence l'entretien : « Parlez-moi de votre projet professionnel. »",
      ar: "«لا بأس لليوم، لكن أحضرها في المرة القادمة». تبدأ المستشارة المقابلة: «حدثني عن مشروعك المهني».",
      en: "'It's fine for today, but bring them next time.' The advisor starts the interview: 'Tell me about your career plan.'",
      choices: [
        { fr: "Je voudrais travailler dans la restauration, et peut-être faire une formation.", ar: "أود العمل في المطاعم، وربما اتباع تدريب.", en: "I would like to work in restaurants, and maybe do a training.", next: 'n3', ok: true },
        { fr: "Je ne sais pas, je veux juste l'argent.", ar: "لا أعرف، أريد المال فقط.", en: "I don't know, I just want the money.", next: 'lose2', ok: false }
      ]
    },
    n3: {
      fr: "« Très bien. Important : chaque mois, vous devez vous actualiser sur le site ou l'application. Si vous oubliez, votre inscription est suspendue. »",
      ar: "«جيد جداً. مهم: كل شهر يجب أن تحدّث وضعيتك على الموقع أو التطبيق. إذا نسيت، يتوقف تسجيلك».",
      en: "'Very well. Important: every month, you must update your status on the website or the app. If you forget, your registration is suspended.'",
      choices: [
        { fr: "D'accord, je note : actualisation chaque mois. Et si je suis absent à un rendez-vous ?", ar: "حسناً، سأسجل: تحديث كل شهر. وماذا لو غبت عن موعد؟", en: "OK, I'm noting: monthly update. And if I'm absent from an appointment?", next: 'win', ok: true },
        { fr: "C'est trop compliqué, je ne ferai rien de tout ça.", ar: "هذا معقد جداً، لن أفعل شيئاً من هذا.", en: "That's too complicated, I won't do any of that.", next: 'lose3', ok: false }
      ]
    },
    win: {
      fr: "« Prévenez-moi toujours à l'avance, et ce sera une absence justifiée. Voici votre contrat d'engagement. Bienvenue à France Travail ! » Bravo, vous êtes inscrit et vous connaissez vos droits et devoirs !",
      ar: "«أخبرني دائماً مسبقاً، ويكون غياباً مبرراً. تفضل عقد الالتزام. أهلاً بك في فرانس ترافاي!» برافو، أنت مسجل وتعرف حقوقك وواجباتك!",
      en: "'Always let me know in advance, and it will be a justified absence. Here is your commitment contract. Welcome to France Travail!' Well done, you are registered and you know your rights and duties!",
      end: 'win', choices: []
    },
    lose1: {
      fr: "Sans convocation ni rendez-vous, l'agent ne peut rien pour vous aujourd'hui. Vous repartez sans inscription... Essayez encore !",
      ar: "بدون استدعاء ولا موعد، لا يستطيع الموظف فعل شيء لك اليوم. تخرج بلا تسجيل... حاول مرة أخرى!",
      en: "Without a summons or appointment, the agent can do nothing for you today. You leave unregistered... Try again!",
      end: 'lose', choices: []
    },
    lose2: {
      fr: "La conseillère soupire : « France Travail est fait pour vous aider à trouver un travail, pas seulement pour l'argent. » L'entretien se termine mal... Essayez encore !",
      ar: "المستشارة تتنهد: «فرانس ترافاي موجود لمساعدتك على إيجاد عمل، وليس للمال فقط». تنتهي المقابلة بشكل سيئ... حاول مرة أخرى!",
      en: "The advisor sighs: 'France Travail exists to help you find work, not just for the money.' The interview ends badly... Try again!",
      end: 'lose', choices: []
    },
    lose3: {
      fr: "Vous oubliez de vous actualiser le premier mois. Votre inscription est suspendue et vous devez tout recommencer... Essayez encore !",
      ar: "تنسى تحديث وضعيتك في الشهر الأول. يتوقف تسجيلك وعليك البدء من جديد... حاول مرة أخرى!",
      en: "You forget to update your status the first month. Your registration is suspended and you have to start over... Try again!",
      end: 'lose', choices: []
    }
  }
},
{
  title: { fr: "La visite de l'appartement", ar: "زيارة الشقة", en: "The apartment viewing" },
  start: 'n1',
  nodes: {
    n1: {
      fr: "Vous visitez un appartement à Lyon. Le loyer est 650 euros par mois. La propriétaire ouvre la porte : « Bonjour, entrez ! Vous êtes étudiant ? »",
      ar: "تزور شقة في ليون. الإيجار 650 يورو شهرياً. صاحبة الشقة تفتح الباب: «مرحباً، تفضل! هل أنت طالب؟»",
      en: "You are viewing an apartment in Lyon. The rent is 650 euros per month. The landlady opens the door: 'Hello, come in! Are you a student?'",
      choices: [
        { fr: "Bonjour madame. Non, je travaille. Est-ce que les charges sont comprises ?", ar: "مرحباً سيدتي. لا، أنا أعمل. هل المصاريف مشمولة؟", en: "Hello madam. No, I work. Are utilities included?", next: 'n2', ok: true },
        { fr: "C'est petit ici ! Je n'aime pas.", ar: "المكان صغير هنا! لا يعجبني.", en: "It's small here! I don't like it.", next: 'lose1', ok: false }
      ]
    },
    n2: {
      fr: "« Oui, l'eau est comprise, mais pas l'électricité. » Dans la cuisine, vous voyez un problème : le robinet fuit.",
      ar: "«نعم، الماء مشمول، لكن الكهرباء لا». في المطبخ ترى مشكلة: الحنفية تسرّب الماء.",
      en: "'Yes, water is included, but not electricity.' In the kitchen, you see a problem: the tap is leaking.",
      choices: [
        { fr: "Excusez-moi, le robinet fuit. Est-ce que vous pouvez le réparer avant mon arrivée ?", ar: "عذراً، الحنفية تسرّب. هل يمكنك إصلاحها قبل قدومي؟", en: "Excuse me, the tap is leaking. Can you repair it before I move in?", next: 'n3', ok: true },
        { fr: "Je ne dis rien. Ce n'est pas important.", ar: "لن أقول شيئاً. هذا غير مهم.", en: "I say nothing. It's not important.", next: 'lose2', ok: false }
      ]
    },
    n3: {
      fr: "« Bien sûr, je vais appeler le plombier cette semaine. Vous voulez l'appartement ? Il faut signer le bail samedi et payer une caution de 650 euros. »",
      ar: "«طبعاً، سأتصل بالسبّاك هذا الأسبوع. هل تريد الشقة؟ يجب توقيع العقد يوم السبت ودفع ضمان 650 يورو».",
      en: "'Of course, I will call the plumber this week. Do you want the apartment? You must sign the lease on Saturday and pay a deposit of 650 euros.'",
      choices: [
        { fr: "Oui, je suis d'accord. Est-ce que je peux avoir un reçu pour la caution ?", ar: "نعم أوافق. هل يمكنني الحصول على إيصال بالضمان؟", en: "Yes, I agree. Can I have a receipt for the deposit?", next: 'win', ok: true },
        { fr: "Oui, voici l'argent en cash, pas besoin de papier.", ar: "نعم، إليك المال نقداً، لا حاجة لأي ورقة.", en: "Yes, here is the cash, no need for any paper.", next: 'lose3', ok: false }
      ]
    },
    win: {
      fr: "« Avec plaisir, voici le reçu. Bienvenue dans votre nouveau chez-vous ! » Vous avez un appartement, un contrat clair et un robinet réparé. Excellent travail !",
      ar: "«بكل سرور، تفضل الإيصال. أهلاً بك في بيتك الجديد!» حصلت على شقة وعقد واضح وحنفية مُصلَحة. عمل ممتاز!",
      en: "'With pleasure, here is the receipt. Welcome to your new home!' You have an apartment, a clear contract and a repaired tap. Excellent work!",
      end: 'win', choices: []
    },
    lose1: {
      fr: "La propriétaire n'aime pas votre attitude. « Je suis désolée, l'appartement n'est plus disponible. » Essayez encore !",
      ar: "صاحبة الشقة لم يعجبها أسلوبك. «آسفة، الشقة لم تعد متوفرة». حاول مرة أخرى!",
      en: "The landlady doesn't like your attitude. 'I'm sorry, the apartment is no longer available.' Try again!",
      end: 'lose', choices: []
    },
    lose2: {
      fr: "Vous signez le bail. Un mois plus tard, la cuisine est pleine d'eau et personne ne répare le robinet... Essayez encore !",
      ar: "وقّعت العقد. بعد شهر، المطبخ مليء بالماء ولا أحد يصلح الحنفية... حاول مرة أخرى!",
      en: "You sign the lease. A month later, the kitchen is full of water and nobody repairs the tap... Try again!",
      end: 'lose', choices: []
    },
    lose3: {
      fr: "Sans reçu, vous ne pouvez pas prouver votre paiement. À la fin du bail, la propriétaire refuse de rendre la caution... Essayez encore !",
      ar: "بدون إيصال لا يمكنك إثبات دفعك. في نهاية العقد ترفض المالكة إرجاع الضمان... حاول مرة أخرى!",
      en: "Without a receipt, you cannot prove your payment. At the end of the lease, the landlady refuses to return the deposit... Try again!",
      end: 'lose', choices: []
    }
  }
}],
B1: [
{
  title: { fr: "L'arnaque à la location trop belle", ar: "شقة أجمل من أن تكون حقيقية", en: "The rental too good to be true" },
  start: 'n1',
  nodes: {
    n1: {
      fr: "Sur un site d'annonces, vous trouvez un grand appartement à 500 euros par mois dans le centre de Lyon — bien moins cher que le marché. Vous écrivez au « propriétaire ». Il répond en dix minutes : « L'appartement est libre, mais il y a beaucoup de demandes ! »",
      ar: "في موقع إعلانات تجد شقة كبيرة بـ 500 يورو شهرياً في وسط ليون — أرخص بكثير من السوق. تكتب «للمالك». يرد خلال عشر دقائق: «الشقة متاحة، لكن الطلبات كثيرة!»",
      en: "On a classifieds site, you find a large apartment for 500 euros a month in central Lyon — far cheaper than the market. You write to the 'landlord'. He replies within ten minutes: 'The apartment is available, but there's a lot of demand!'",
      choices: [
        { fr: "« Je veux bien visiter l'appartement. Quand puis-je venir ? »", ar: "«أريد زيارة الشقة. متى يمكنني الحضور؟»", en: "'I'd like to visit the apartment. When can I come?'", next: 'n2', ok: true },
        { fr: "« Je la prends ! Comment vous payer pour la réserver ? »", ar: "«سآخذها! كيف أدفع لك لحجزها؟»", en: "'I'll take it! How do I pay you to reserve it?'", next: 'lose', ok: false }
      ]
    },
    n2: {
      fr: "« Je suis très occupé et je vis à l'étranger, répond-il. Si vous voulez vraiment la visite, envoyez-moi d'abord un acompte de 300 euros par virement. Je vous enverrai les documents après le paiement. »",
      ar: "«أنا مشغول جداً وأعيش خارج فرنسا، يرد. إذا أردت الزيارة فعلاً، أرسل لي أولاً عربوناً بقيمة 300 يورو بتحويل بنكي. سأرسل لك الوثائق بعد الدفع».",
      en: "'I'm very busy and live abroad,' he replies. 'If you really want the visit, first send me a deposit of 300 euros by transfer. I'll send you the documents after payment.'",
      choices: [
        { fr: "« Je ne paie jamais avant une visite. Envoyez-moi d'abord une preuve de propriété. »", ar: "«لا أدفع أبداً قبل الزيارة. أرسل لي أولاً إثبات ملكية».", en: "'I never pay before a visit. First send me proof of ownership.'", next: 'n3', ok: true },
        { fr: "« D'accord, je vous fais le virement demain matin. »", ar: "«حسناً، سأحول لك المبلغ غداً صباحاً».", en: "'OK, I'll make the transfer tomorrow morning.'", next: 'lose', ok: false }
      ]
    },
    n3: {
      fr: "Le « propriétaire » insiste : « Pas de visite sans garantie ! Vous allez recevoir un e-mail avec un lien de paiement sécurisé. » Le lien imite une plateforme connue, mais son adresse est étrange : location-securisee-info.net.",
      ar: "«المالك» يصر: «لا زيارة بلا ضمانة! ستصلك رسالة بريدية فيها رابط دفع آمن». الرابط يقلد منصة معروفة، لكن عنوانه غريب: location-securisee-info.net.",
      en: "The 'landlord' insists: 'No visit without a guarantee! You'll receive an email with a secure payment link.' The link imitates a well-known platform, but its address is strange: location-securisee-info.net.",
      choices: [
        { fr: "« Cette adresse n'est pas le site officiel. Je signale cette annonce et je ne paie rien. »", ar: "«هذا العنوان ليس الموقع الرسمي. سأبلّغ عن هذا الإعلان ولن أدفع شيئاً».", en: "'This address is not the official site. I'm reporting this ad and paying nothing.'", next: 'win', ok: true },
        { fr: "« Ça a l'air officiel, je clique pour payer. »", ar: "«يبدو رسمياً، سأضغط للدفع».", en: "'It looks official, I'll click to pay.'", next: 'lose', ok: false }
      ]
    },
    win: {
      fr: "Vous signalez l'annonce à la plateforme — elle est supprimée le soir même. Le prix anormalement bas, le « propriétaire à l'étranger » et le paiement avant visite étaient les trois signes classiques de l'arnaque à la location. Vous avez évité le piège !",
      ar: "بلّغت عن الإعلان في المنصة — حُذف في المساء نفسه. السعر المنخفض بشكل غير طبيعي و«المالك المقيم في الخارج» والدفع قبل الزيارة هي العلامات الثلاث الكلاسيكية لاحتيال الإيجار. لقد تجنبت الفخ!",
      en: "You report the ad to the platform — it's deleted that same evening. The abnormally low price, the 'landlord abroad' and payment before any visit were the three classic signs of the rental scam. You avoided the trap!",
      end: 'win', choices: []
    },
    lose: {
      fr: "Après votre virement, le « propriétaire » ne répond plus. L'annonce disparaît et l'argent est perdu. Une vraie location se visite toujours avant tout paiement, et un prix trop bas doit vous alerter.",
      ar: "بعد تحويلك، لم يعد «المالك» يرد. اختفى الإعلان وضاع المال. الإيجار الحقيقي تتم زيارته دائماً قبل أي دفع، والسعر المنخفض جداً يجب أن ينبهك.",
      en: "After your transfer, the 'landlord' stops answering. The ad disappears and the money is gone. A real rental is always visited before any payment, and a price that is too low should alert you.",
      end: 'lose', choices: []
    }
  }
},
{
  title: { fr: "Le problème à la CAF", ar: "مشكلة في الكاف (CAF)", en: "The problem at the CAF" },
  start: 'n1',
  nodes: {
    n1: {
      fr: "Vous n'avez pas reçu votre allocation logement depuis deux mois. À la CAF, l'agent vous dit : « Votre dossier est incomplet. Il manque un document. »",
      ar: "لم تستلم مساعدة السكن منذ شهرين. في الكاف يقول الموظف: «ملفك ناقص. هناك وثيقة مفقودة».",
      en: "You haven't received your housing benefit for two months. At the CAF, the agent tells you: 'Your file is incomplete. A document is missing.'",
      choices: [
        { fr: "Pouvez-vous me dire exactement quel document il manque, s'il vous plaît ?", ar: "هل يمكنك إخباري بالضبط ما هي الوثيقة الناقصة من فضلك؟", en: "Can you tell me exactly which document is missing, please?", next: 'n2', ok: true },
        { fr: "Ce n'est pas normal ! Je veux mon argent tout de suite !", ar: "هذا غير طبيعي! أريد مالي فوراً!", en: "This is not normal! I want my money right now!", next: 'lose1', ok: false }
      ]
    },
    n2: {
      fr: "« Il manque votre attestation de loyer signée par votre propriétaire. Vous pouvez l'envoyer sur le site ou la déposer ici. »",
      ar: "«تنقص شهادة الإيجار موقعة من صاحب شقتك. يمكنك إرسالها عبر الموقع أو تسليمها هنا».",
      en: "'Your rent certificate signed by your landlord is missing. You can send it on the website or drop it off here.'",
      choices: [
        { fr: "Très bien. Si je la dépose demain matin, combien de temps faudra-t-il pour traiter mon dossier ?", ar: "حسناً جداً. إذا سلمتها غداً صباحاً، كم يستغرق معالجة ملفي؟", en: "Very well. If I drop it off tomorrow morning, how long will it take to process my file?", next: 'n3', ok: true },
        { fr: "D'accord, merci, au revoir. — (mais vous oubliez de demander le délai)", ar: "حسناً شكراً، وداعاً. — (لكنك تنسى أن تسأل عن المدة)", en: "OK, thank you, goodbye. — (but you forget to ask about the delay)", next: 'lose2', ok: false }
      ]
    },
    n3: {
      fr: "« En général, le traitement prend deux semaines. Voici un numéro de suivi. Vous pouvez appeler ce numéro si vous n'avez pas de nouvelles. »",
      ar: "«عادةً تستغرق المعالجة أسبوعين. إليك رقم متابعة. يمكنك الاتصال بهذا الرقم إذا لم تصلك أخبار».",
      en: "'In general, processing takes two weeks. Here is a tracking number. You can call this number if you hear nothing.'",
      choices: [
        { fr: "Je vous remercie. Pourriez-vous aussi me donner une attestation de dépôt ?", ar: "شكراً لك. هل يمكنك أيضاً إعطائي شهادة تسليم؟", en: "Thank you. Could you also give me a deposit certificate?", next: 'win', ok: true },
        { fr: "Deux semaines ?! C'est scandaleux, je vais me plaindre de vous !", ar: "أسبوعان؟! هذه فضيحة، سأشتكي عليك!", en: "Two weeks?! That's outrageous, I'm going to report you!", next: 'lose3', ok: false }
      ]
    },
    win: {
      fr: "« Bien sûr, le voilà. Bonne journée, monsieur. » Trois semaines plus tard, vous recevez votre allocation, avec le rappel des deux mois. Vous savez défendre vos droits en français. Bravo !",
      ar: "«طبعاً، تفضل. نهارك سعيد سيدي». بعد ثلاثة أسابيع تستلم مساعدتك مع مستحقات الشهرين. صرت تعرف كيف تدافع عن حقوقك بالفرنسية. برافو!",
      en: "'Of course, here it is. Have a good day, sir.' Three weeks later, you receive your benefit, with the two months' back pay. You know how to defend your rights in French. Well done!",
      end: 'win', choices: []
    },
    lose1: {
      fr: "L'agent n'aime pas votre ton. « Monsieur, si vous continuez, je ne peux rien faire pour vous. » Vous repartez sans information... Essayez encore !",
      ar: "الموظف لم يعجبه أسلوبك. «سيدي، إذا استمررت لا أستطيع مساعدتك». تخرج بلا معلومات... حاول مرة أخرى!",
      en: "The agent doesn't like your tone. 'Sir, if you continue, I cannot do anything for you.' You leave without information... Try again!",
      end: 'lose', choices: []
    },
    lose2: {
      fr: "Vous déposez le document, mais sans numéro de suivi, impossible de savoir où en est votre dossier. Vous attendez deux mois de plus... Essayez encore !",
      ar: "سلّمت الوثيقة، لكن بدون رقم متابعة لا يمكن معرفة وضع ملفك. تنتظر شهرين إضافيين... حاول مرة أخرى!",
      en: "You drop off the document, but without a tracking number, it's impossible to know the status of your file. You wait two more months... Try again!",
      end: 'lose', choices: []
    },
    lose3: {
      fr: "L'agent se ferme complètement. La conversation est terminée et vous n'avez ni attestation ni informations... Essayez encore !",
      ar: "الموظف ينغلق تماماً. انتهت المحادثة وليس معك لا شهادة ولا معلومات... حاول مرة أخرى!",
      en: "The agent closes down completely. The conversation is over and you have neither a certificate nor information... Try again!",
      end: 'lose', choices: []
    }
  }
}]
},

/* ---------- 3. Negotiation role-plays ---------- */
negotiations: {
A1: [
  {
    title: { fr: "Déclarer une naissance", ar: "التصريح عن ولادة", en: "Declaring a birth" },
    goal: { fr: "Déclarer la naissance de votre bébé pour recevoir vos nouvelles allocations", ar: "صرّح عن ولادة طفلك لتحصل على مخصصاتك الجديدة", en: "Declare your baby's birth to receive your new allowances" },
    steps: [
      {
        fr: "Votre bébé est né il y a deux semaines. À la CAF, la conseillère vous demande : « Vous avez le certificat de naissance ou le livret de famille ? »",
        ar: "ولد طفلك قبل أسبوعين. في الكاف، تسألك المستشارة: «هل معك شهادة الولادة أو دفتر العائلة؟»",
        en: "Your baby was born two weeks ago. At the CAF, the advisor asks you: 'Do you have the birth certificate or the family record book?'",
        options: [
          { fr: "Oui, voici le livret de famille avec l'acte de naissance.", ar: "نعم، هذا دفتر العائلة مع قيد الولادة.", en: "Yes, here is the family record book with the birth certificate.", ok: true, why: { fr: "Le livret de famille est le document clé pour les prestations", ar: "دفتر العائلة هو الوثيقة الأساسية للمخصصات", en: "The family record book is the key document for benefits" } },
          { fr: "Non, mais c'est vrai, je vous jure !", ar: "لا، لكنه صحيح، أقسم لك!", en: "No, but it's true, I swear!", ok: false, why: { fr: "Sans document officiel, la déclaration est impossible", ar: "بدون وثيقة رسمية، التصريح مستحيل", en: "Without an official document, the declaration is impossible" } },
          { fr: "Qu'est-ce que le livret de famille ?", ar: "ما هو دفتر العائلة؟", en: "What is the family record book?", ok: false, why: { fr: "Il est délivré à la mairie lors du mariage ou de la naissance", ar: "يُسلَّم في البلدية عند الزواج أو الولادة", en: "It is issued at the town hall upon marriage or birth" } }
        ]
      },
      {
        fr: "« Parfait. Avec un enfant de plus, vous pouvez avoir droit aux allocations familiales et peut-être à la prime de naissance. Est-ce votre premier enfant ? »",
        ar: "«ممتاز. مع طفل إضافي، يمكن أن يكون لك حق في المخصصات العائلية وربما علاوة الولادة. هل هو طفلك الأول؟»",
        en: "'Perfect. With one more child, you may be entitled to family allowances and possibly the birth bonus. Is this your first child?'",
        options: [
          { fr: "Non, c'est notre deuxième enfant. Le premier a quatre ans.", ar: "لا، هو طفلنا الثاني. الأول عمره أربع سنوات.", en: "No, it's our second child. The first is four years old.", ok: true, why: { fr: "Les allocations familiales commencent au deuxième enfant", ar: "المخصصات العائلية تبدأ من الطفل الثاني", en: "Family allowances start from the second child" } },
          { fr: "Pourquoi vous posez toutes ces questions ?", ar: "لماذا تسألون كل هذه الأسئلة؟", en: "Why are you asking all these questions?", ok: false, why: { fr: "La composition familiale détermine vos droits", ar: "تركيبة العائلة تحدد حقوقك", en: "Family composition determines your entitlements" } },
          { fr: "Je préfère ne pas répondre.", ar: "أفضّل ألا أجيب.", en: "I prefer not to answer.", ok: false, why: { fr: "Sans réponse, vos droits ne peuvent pas être calculés", ar: "بدون إجابة، لا يمكن حساب حقوقك", en: "Without answers, your entitlements cannot be calculated" } }
        ]
      },
      {
        fr: "« Très bien. Une dernière chose : qui s'occupe du bébé pendant la journée ? »",
        ar: "«جيد جداً. شيء أخير: من يعتني بالطفل خلال النهار؟»",
        en: "'Very well. One last thing: who looks after the baby during the day?'",
        options: [
          { fr: "Ma femme s'en occupe, mais nous pensons à une assistante maternelle pour reprendre le travail.", ar: "زوجتي تعتني به، لكننا نفكر بمربية مرخصة للعودة إلى العمل.", en: "My wife looks after him, but we are thinking about a childminder to return to work.", ok: true, why: { fr: "La CAF peut aider à financer les modes de garde", ar: "الكاف يمكن أن يساعد في تمويل رعاية الأطفال", en: "The CAF can help finance childcare" } },
          { fr: "Le bébé reste seul à la maison, il dort beaucoup.", ar: "الطفل يبقى وحده في البيت، ينام كثيراً.", en: "The baby stays home alone; he sleeps a lot.", ok: false, why: { fr: "Un bébé ne doit jamais rester seul — réponse très grave", ar: "الطفل الرضيع لا يجوز أن يبقى وحده أبداً — جواب خطير جداً", en: "A baby must never be left alone — a very serious answer" } },
          { fr: "Je ne sais pas encore.", ar: "لا أعرف بعد.", en: "I don't know yet.", ok: false, why: { fr: "Il vaut mieux donner une réponse concrète", ar: "الأفضل إعطاء جواب ملموس", en: "It's better to give a concrete answer" } }
        ]
      }
    ]
  },
  {
    title: { fr: "À la boulangerie", ar: "في المخبز", en: "At the bakery" },
    goal: { fr: "Acheter une baguette et un croissant.", ar: "هدفك: شراء باغيت وكرواسون.", en: "Your goal: buy a baguette and a croissant." },
    steps: [
      {
        fr: "La vendeuse : « Bonjour ! »",
        ar: "البائعة تقول: «مرحباً!»",
        en: "The seller says: 'Hello!'",
        options: [
          { fr: "Bonjour madame ! Je voudrais une baguette, s'il vous plaît.", ar: "مرحباً سيدتي! أريد باغيت من فضلك.", en: "Hello madam! I would like a baguette, please.", ok: true },
          { fr: "Donne-moi du pain.", ar: "أعطيني خبزاً.", en: "Give me bread.", ok: false, why: { ar: "مباشر وغير مهذب — استخدم «Je voudrais» و«s'il vous plaît»", en: "Too direct and impolite — use 'Je voudrais' and 's'il vous plaît'" } },
          { fr: "Je suis pain.", ar: "أنا خبز.", en: "I am bread.", ok: false, why: { ar: "خطأ لغوي — المعنى «أنا خبز»!", en: "Language mistake — it means 'I am bread'!" } }
        ]
      },
      {
        fr: "« Et avec ceci ? »",
        ar: "«وماذا أيضاً؟»",
        en: "'Anything else?'",
        options: [
          { fr: "Un croissant, s'il vous plaît.", ar: "كرواسون من فضلك.", en: "A croissant, please.", ok: true },
          { fr: "Je ne sais pas nager.", ar: "لا أعرف السباحة.", en: "I don't know how to swim.", ok: false, why: { ar: "لا علاقة له بالسياق!", en: "Nothing to do with the context!" } },
          { fr: "Non ! Fini !", ar: "لا! انتهى!", en: "No! Finished!", ok: false, why: { ar: "قاسٍ — يمكنك قول «Non merci» إذا كنت لا تريد شيئاً", en: "Harsh — you could say 'Non merci' if you want nothing more" } }
        ]
      },
      {
        fr: "« C'est deux euros trente. »",
        ar: "«يوروهان وثلاثون سنتاً».",
        en: "'That's two euros thirty.'",
        options: [
          { fr: "Voilà, merci beaucoup, bonne journée !", ar: "تفضل، شكراً جزيلاً، نهارك سعيد!", en: "Here you go, thank you very much, have a good day!", ok: true },
          { fr: "C'est trop cher pour du pain !", ar: "هذا غالٍ لمجرد خبز!", en: "That's too expensive for bread!", ok: false, why: { ar: "في فرنسا لا تُساوم في المخبز", en: "In France you don't haggle at the bakery" } },
          { fr: "Je n'ai pas d'argent, mais je prends le pain quand même.", ar: "ليس معي مال لكن سآخذ الخبز على أي حال.", en: "I have no money, but I'm taking the bread anyway.", ok: false, why: { ar: "هذا سرقة!", en: "That's theft!" } }
        ]
      }
    ]
  },
  {
    title: { fr: "Chez le médecin", ar: "عند الطبيب", en: "At the doctor's" },
    goal: { fr: "Expliquer que vous avez mal à la tête depuis deux jours.", ar: "هدفك: شرح أن رأسك يؤلمك منذ يومين.", en: "Your goal: explain that your head has hurt for two days." },
    steps: [
      {
        fr: "Le médecin : « Bonjour, qu'est-ce qui vous amène ? »",
        ar: "الطبيب: «مرحباً، ما الذي يجلبك؟»",
        en: "The doctor: 'Hello, what brings you here?'",
        options: [
          { fr: "Bonjour docteur. J'ai mal à la tête depuis deux jours.", ar: "مرحباً دكتور. رأسي يؤلمني منذ يومين.", en: "Hello doctor. My head has been hurting for two days.", ok: true },
          { fr: "Je ne sais pas, c'est vous le médecin !", ar: "لا أعرف، أنت الطبيب!", en: "I don't know, you're the doctor!", ok: false, why: { ar: "وقح — يجب أن تصف أعراضك", en: "Rude — you need to describe your symptoms" } },
          { fr: "J'aime les pommes.", ar: "أحب التفاح.", en: "I like apples.", ok: false, why: { ar: "لا علاقة بالموضوع", en: "Off-topic" } }
        ]
      },
      {
        fr: "« Avez-vous de la fièvre ? »",
        ar: "«هل عندك حرارة؟»",
        en: "'Do you have a fever?'",
        options: [
          { fr: "Non, je ne pense pas. Mais la douleur est forte le soir.", ar: "لا، لا أظن. لكن الألم قوي في المساء.", en: "No, I don't think so. But the pain is strong in the evening.", ok: true },
          { fr: "Oui, non, peut-être, je ne sais pas, au revoir !", ar: "نعم، لا، ربما، لا أعرف، وداعاً!", en: "Yes, no, maybe, I don't know, goodbye!", ok: false, why: { ar: "مربك ولا يجيب عن السؤال", en: "Confusing and doesn't answer the question" } },
          { fr: "La fièvre est un animal ?", ar: "هل الحرارة حيوان؟", en: "Is fever an animal?", ok: false, why: { ar: "سؤال غريب في هذا السياق!", en: "Strange question in this context!" } }
        ]
      }
    ]
  }
],
A2: [
  {
    title: { fr: "Au guichet de la CAF", ar: "عند شباك الكاف", en: "At the CAF desk" },
    goal: { fr: "Comprendre pourquoi votre APL est suspendue et la réactiver", ar: "افهم لماذا مساعدة السكن موقوفة وأعد تفعيلها", en: "Understand why your housing benefit is suspended and reactivate it" },
    steps: [
      {
        fr: "Votre APL n'est pas arrivée ce mois-ci. À l'accueil de la CAF, vous expliquez votre problème. L'agent demande : « Vous avez fait votre déclaration trimestrielle de ressources ? »",
        ar: "مساعدة السكن لم تصل هذا الشهر. عند استقبال الكاف تشرح مشكلتك. الموظف يسأل: «هل قمت بالتصريح الفصلي بالموارد؟»",
        en: "Your housing benefit didn't arrive this month. At the CAF reception, you explain your problem. The agent asks: 'Did you do your quarterly income declaration?'",
        options: [
          { fr: "Non, je ne savais pas. Est-ce que je peux la faire maintenant avec vous ?", ar: "لا، لم أكن أعرف. هل يمكنني فعلها الآن معك؟", en: "No, I didn't know. Can I do it now with you?", ok: true, why: { fr: "Demander de l'aide pour régulariser est la bonne attitude", ar: "طلب المساعدة للتسوية هو الموقف الصحيح", en: "Asking for help to regularize is the right attitude" } },
          { fr: "C'est votre travail, pas le mien !", ar: "هذا عملك أنت، ليس عملي!", en: "That's your job, not mine!", ok: false, why: { fr: "La déclaration est votre responsabilité", ar: "التصريح مسؤوليتك أنت", en: "The declaration is your responsibility" } },
          { fr: "Qu'est-ce que la déclaration trimestrielle ?", ar: "ما هو التصريح الفصلي؟", en: "What is the quarterly declaration?", ok: false, why: { fr: "Vous devez connaître vos obligations de base", ar: "يجب أن تعرف واجباتك الأساسية", en: "You must know your basic obligations" } }
        ]
      },
      {
        fr: "« D'accord, je vais vous aider. Il me faut vos ressources des trois derniers mois. Avez-vous travaillé ? »",
        ar: "«حسناً، سأساعدك. أحتاج مواردك عن الأشهر الثلاثة الأخيرة. هل عملت؟»",
        en: "'OK, I'll help you. I need your income for the last three months. Did you work?'",
        options: [
          { fr: "Oui, j'ai fait quelques heures en octobre. Voici mes fiches de paie.", ar: "نعم، عملت بعض الساعات في أكتوبر. هذه قسائم راتبي.", en: "Yes, I worked some hours in October. Here are my payslips.", ok: true, why: { fr: "Déclarer tous les revenus évite le trop-perçu", ar: "التصريح بكل المداخيل يجنّبك المبالغ الزائدة", en: "Declaring all income avoids overpayments" } },
          { fr: "J'ai travaillé un peu, mais ce n'est pas la peine de le déclarer.", ar: "عملت قليلاً، لكن لا داعي للتصريح عنه.", en: "I worked a little, but there's no need to declare it.", ok: false, why: { fr: "Tout revenu doit être déclaré, même les petits boulots", ar: "كل دخل يجب التصريح عنه حتى الأعمال الصغيرة", en: "All income must be declared, even small jobs" } },
          { fr: "Je ne sais pas, je ne compte pas.", ar: "لا أعرف، لا أحسب.", en: "I don't know, I don't count.", ok: false, why: { fr: "Vous devez suivre vos revenus", ar: "يجب أن تتابع مداخيلك", en: "You must track your income" } }
        ]
      },
      {
        fr: "« Très bien. Attention aussi : vous devez signaler tout changement de situation, comme un déménagement ou une naissance, sous quinze jours. »",
        ar: "«جيد جداً. انتبه أيضاً: يجب أن تبلّغ عن أي تغيير في وضعيتك، مثل انتقال سكن أو ولادة، خلال خمسة عشر يوماً».",
        en: "'Very well. Also be careful: you must report any change of circumstances, like a move or a birth, within fifteen days.'",
        options: [
          { fr: "D'accord, je note. Et justement, je vais déménager le mois prochain. Comment je fais ?", ar: "حسناً، سأسجل. وبالمناسبة، سأنتقل لسكن جديد الشهر القادم. كيف أفعل؟", en: "OK, I'm noting. And actually, I'm moving next month. How do I do it?", ok: true, why: { fr: "Signaler les changements à l'avance évite les problèmes", ar: "الإبلاغ عن التغييرات مسبقاً يجنّب المشاكل", en: "Reporting changes in advance avoids problems" } },
          { fr: "Quinze jours, c'est trop court !", ar: "خمسة عشر يوماً قليل جداً!", en: "Fifteen days is too short!", ok: false, why: { fr: "C'est une obligation légale", ar: "هذا التزام قانوني", en: "It's a legal obligation" } },
          { fr: "Je ne vois pas pourquoi je devrais tout vous dire.", ar: "لا أرى لماذا يجب أن أخبركم بكل شيء.", en: "I don't see why I should tell you everything.", ok: false, why: { fr: "La CAF doit connaître votre situation réelle pour calculer vos droits", ar: "الكاف يجب أن يعرف وضعيتك الحقيقية لحساب حقوقك", en: "The CAF must know your real situation to calculate your entitlements" } }
        ]
      }
    ]
  },
  {
    title: { fr: "Retourner un produit au magasin", ar: "إرجاع منتج إلى المتجر", en: "Returning a product to the shop" },
    goal: { fr: "Échanger un pantalon trop petit.", ar: "هدفك: استبدال بنطال صغير الحجم.", en: "Your goal: exchange trousers that are too small." },
    steps: [
      {
        fr: "L'employé : « Bonjour, je peux vous aider ? »",
        ar: "الموظف: «مرحباً، هل أساعدك؟»",
        en: "The employee: 'Hello, can I help you?'",
        options: [
          { fr: "Bonjour. J'ai acheté ce pantalon hier, mais il est trop petit. Est-ce que je peux l'échanger ?", ar: "مرحباً. اشتريت هذا البنطال أمس لكنه صغير جداً. هل يمكنني استبداله؟", en: "Hello. I bought these trousers yesterday, but they are too small. Can I exchange them?", ok: true },
          { fr: "Ce pantalon est nul. Je veux mon argent !", ar: "هذا البنطال سيئ. أريد مالي!", en: "These trousers are rubbish. I want my money!", ok: false, why: { ar: "عدواني — اشرح المشكلة بهدوء", en: "Aggressive — explain the problem calmly" } },
          { fr: "Vous vendez des chaussures ?", ar: "هل تبيعون أحذية؟", en: "Do you sell shoes?", ok: false, why: { ar: "لا يحل مشكلتك", en: "Doesn't solve your problem" } }
        ]
      },
      {
        fr: "« Vous avez le ticket de caisse ? »",
        ar: "«هل معك إيصال الصندوق؟»",
        en: "'Do you have the receipt?'",
        options: [
          { fr: "Oui, le voici. J'aimerais la taille au-dessus, si possible.", ar: "نعم، تفضل. أريد المقاس الأكبر إن أمكن.", en: "Yes, here it is. I'd like the next size up, if possible.", ok: true },
          { fr: "Non, je l'ai jeté, mais vous devez me croire !", ar: "لا، رميته، لكن يجب أن تصدقني!", en: "No, I threw it away, but you must believe me!", ok: false, why: { ar: "بدون إيصال الاستبدال صعب — الأفضل الاحتفاظ به", en: "Without a receipt exchange is difficult — better to keep it" } },
          { fr: "C'est quoi un ticket ?", ar: "ما هو التيكيه؟", en: "What is a ticket?", ok: false, why: { ar: "«Ticket de caisse» = إيصال الشراء — كلمة أساسية!", en: "'Ticket de caisse' = receipt — a key word!" } }
        ]
      }
    ]
  },
  {
    title: { fr: "Le voisin bruyant", ar: "الجار المزعج", en: "The noisy neighbor" },
    goal: { fr: "Demander poliment au voisin de baisser la musique à 23h.", ar: "هدفك: أن تطلب بأدب من الجار خفض الموسيقى في الساعة 11 ليلاً.", en: "Your goal: politely ask the neighbor to lower the music at 11pm." },
    steps: [
      {
        fr: "Vous sonnez chez le voisin. Il ouvre : « Oui ? »",
        ar: "تقرع باب الجار. يفتح: «نعم؟»",
        en: "You ring at the neighbor's. He opens: 'Yes?'",
        options: [
          { fr: "Bonsoir, excusez-moi de vous déranger. Je travaille demain matin et la musique est un peu forte. Vous pouvez baisser le son, s'il vous plaît ?", ar: "مساء الخير، عذراً على الإزعاج. أعمل غداً صباحاً والموسيقى عالية قليلاً. هل يمكنك خفض الصوت من فضلك؟", en: "Good evening, sorry to bother you. I work tomorrow morning and the music is a bit loud. Can you turn it down, please?", ok: true },
          { fr: "Arrêtez cette musique immédiatement ou j'appelle la police !", ar: "أوقف هذه الموسيقى فوراً وإلا سأتصل بالشرطة!", en: "Stop this music immediately or I'll call the police!", ok: false, why: { ar: "تهديد مباشر — ابدأ بأدب قبل التصعيد", en: "Direct threat — start politely before escalating" } },
          { fr: "J'adore cette chanson ! Qui est le chanteur ?", ar: "أحب هذه الأغنية! من هو المغني؟", en: "I love this song! Who is the singer?", ok: false, why: { ar: "لا يحل مشكلتك — أنت تريد النوم!", en: "Doesn't solve your problem — you want to sleep!" } }
        ]
      },
      {
        fr: "« Oh, pardon, je ne savais pas que c'était si fort. »",
        ar: "«أوه، عذراً، لم أكن أعرف أنه بهذا الارتفاع».",
        en: "'Oh, sorry, I didn't know it was that loud.'",
        options: [
          { fr: "Pas de problème, merci beaucoup. Bonne soirée !", ar: "لا مشكلة، شكراً جزيلاً. مساء الخير!", en: "No problem, thank you very much. Have a good evening!", ok: true },
          { fr: "Vous mentez, vous le saviez très bien !", ar: "أنت كاذب، كنت تعرف جيداً!", en: "You're lying, you knew very well!", ok: false, why: { ar: "اتهام غير مفيد — الجار اعتذر", en: "Unhelpful accusation — the neighbor apologized" } },
          { fr: "Et invitez-moi la prochaine fois !", ar: "وادعني في المرة القادمة!", en: "And invite me next time!", ok: false, why: { ar: "قد يكون لطيفاً كنكتة لكنه يضعف الرسالة", en: "Might be charming as a joke but weakens the message" } }
        ]
      }
    ]
  }
],
B1: [
  {
    title: { fr: "Le trop-perçu à rembourser", ar: "المبلغ الزائد المطلوب إعادته", en: "The overpayment to repay" },
    goal: { fr: "Négocier un échéancier pour rembourser petit à petit", ar: "تفاوض على جدول أقساط لتعيد المبلغ شيئاً فشيئاً", en: "Negotiate a payment schedule to repay little by little" },
    steps: [
      {
        fr: "La CAF vous réclame un trop-perçu de 600 euros. Vous ne pouvez pas payer tout d'un coup. À l'accueil, vous expliquez :",
        ar: "الكاف يطالبك بمبلغ زائد قدره 600 يورو. لا تستطيع دفعه دفعة واحدة. عند الاستقبال تشرح:",
        en: "The CAF is claiming an overpayment of 600 euros. You can't pay it all at once. At reception, you explain:",
        options: [
          { fr: "Je reconnais la dette, mais je ne peux pas tout payer d'un coup. Est-ce qu'un échéancier est possible ?", ar: "أعترف بالدين، لكن لا أستطيع الدفع دفعة واحدة. هل جدول الأقساط ممكن؟", en: "I acknowledge the debt, but I can't pay it all at once. Is a payment schedule possible?", ok: true, why: { fr: "Reconnaître la dette et demander un échéancier est la bonne démarche", ar: "الاعتراف بالدين وطلب جدول أقساط هو التصرف الصحيح", en: "Acknowledging the debt and asking for a schedule is the right approach" } },
          { fr: "C'est votre erreur, je ne paie rien !", ar: "هذا خطأكم، لن أدفع شيئاً!", en: "It's your mistake, I'm not paying anything!", ok: false, why: { fr: "Le trop-perçu doit être remboursé même si l'erreur vient de la CAF", ar: "المبلغ الزائد يجب إعادته حتى لو كان الخطأ من الكاف", en: "The overpayment must be repaid even if the mistake came from the CAF" } },
          { fr: "Je n'ai rien reçu, je ne comprends pas.", ar: "لم أستلم شيئاً، لا أفهم.", en: "I received nothing, I don't understand.", ok: false, why: { fr: "Ignorer la dette aggrave la situation", ar: "تجاهل الدين يزيد الوضع سوءاً", en: "Ignoring the debt makes things worse" } }
        ]
      },
      {
        fr: "« C'est possible. Combien pouvez-vous payer par mois ? »",
        ar: "«هذا ممكن. كم تستطيع أن تدفع شهرياً؟»",
        en: "'That's possible. How much can you pay per month?'",
        options: [
          { fr: "Je peux payer cinquante euros par mois, pendant un an.", ar: "أستطيع دفع خمسين يورو شهرياً، لمدة سنة.", en: "I can pay fifty euros per month, for one year.", ok: true, why: { fr: "Une proposition concrète et réaliste est toujours acceptée", ar: "اقتراح ملموس وواقعي يُقبل دائماً", en: "A concrete, realistic proposal is always accepted" } },
          { fr: "Un euro par mois, c'est tout.", ar: "يورو واحد شهرياً، هذا كل شيء.", en: "One euro per month, that's all.", ok: false, why: { fr: "Une offre dérisoire sera refusée", ar: "عرض تافه سيُرفض", en: "A derisory offer will be refused" } },
          { fr: "Je ne sais pas, vous décidez.", ar: "لا أعرف، قرروا أنتم.", en: "I don't know, you decide.", ok: false, why: { fr: "Vous devez proposer un montant selon votre budget", ar: "يجب أن تقترح مبلغاً حسب ميزانيتك", en: "You must propose an amount based on your budget" } }
        ]
      },
      {
        fr: "« D'accord pour cinquante euros par mois. Et si un mois vous ne pouvez pas payer ? »",
        ar: "«موافقون على خمسين يورو شهرياً. وماذا لو لم تستطع الدفع في شهر ما؟»",
        en: "'Agreed for fifty euros per month. And if one month you cannot pay?'",
        options: [
          { fr: "Je vous préviens tout de suite et on trouve une solution ensemble.", ar: "أخبركم فوراً ونجد حلاً معاً.", en: "I'll let you know right away and we'll find a solution together.", ok: true, why: { fr: "Prévenir à l'avance évite les sanctions", ar: "الإخبار مسبقاً يجنّب العقوبات", en: "Warning in advance avoids sanctions" } },
          { fr: "Je ne répondrai plus au téléphone.", ar: "لن أرد على الهاتف بعد الآن.", en: "I won't answer the phone anymore.", ok: false, why: { fr: "Fuir aggrave toujours la dette", ar: "الهروب يزيد الدين سوءاً دائماً", en: "Running away always makes debt worse" } },
          { fr: "Ce n'est pas votre problème.", ar: "هذه ليست مشكلتكم.", en: "That's not your problem.", ok: false, why: { fr: "La CAF gère votre dossier, c'est exactement son rôle", ar: "الكاف يدير ملفك، هذا دوره تماماً", en: "The CAF manages your file; that's exactly its role" } }
        ]
      }
    ]
  },
  {
    title: { fr: "Avec le conseiller France Travail", ar: "مع مستشار فرانس ترافاي", en: "With the France Travail advisor" },
    goal: { fr: "Expliquer votre absence et garder vos allocations", ar: "اشرح غيابك وحافظ على تعويضاتك", en: "Explain your absence and keep your benefits" },
    steps: [
      {
        fr: "Vous avez manqué un rendez-vous la semaine dernière. Votre conseiller vous appelle : « Vous étiez absent à notre rendez-vous. Pourquoi ? »",
        ar: "غبت عن موعد الأسبوع الماضي. مستشارك يتصل بك: «كنت غائباً عن موعدنا. لماذا؟»",
        en: "You missed an appointment last week. Your advisor calls you: 'You were absent from our appointment. Why?'",
        options: [
          { fr: "Je suis désolé, j'étais malade. Voici un certificat médical.", ar: "أنا آسف، كنت مريضاً. هذه شهادة طبية.", en: "I am sorry, I was sick. Here is a medical certificate.", ok: true, why: { fr: "Une absence justifiée avec un justificatif est acceptée", ar: "الغياب المبرر بوثيقة إثبات مقبول", en: "An absence justified with proof is accepted" } },
          { fr: "Ce n'est pas important, oubliez ça.", ar: "هذا غير مهم، انسَ الأمر.", en: "It's not important, forget it.", ok: false, why: { fr: "Une absence non justifiée peut suspendre vos allocations", ar: "الغياب غير المبرر قد يوقف تعويضاتك", en: "An unjustified absence can suspend your benefits" } },
          { fr: "J'avais autre chose à faire.", ar: "كان عندي شيء آخر أفعله.", en: "I had something else to do.", ok: false, why: { fr: "Ce n'est pas une excuse valable", ar: "هذا ليس عذراً مقبولاً", en: "That is not a valid excuse" } }
        ]
      },
      {
        fr: "« D'accord, c'est noté. Maintenant, est-ce que vous vous êtes actualisé ce mois-ci ? »",
        ar: "«حسناً، سُجل. الآن، هل حدّثت وضعيتك هذا الشهر؟»",
        en: "'OK, it's noted. Now, did you update your status this month?'",
        options: [
          { fr: "Oui, je me suis actualisé sur l'application le premier du mois.", ar: "نعم، حدّثت وضعيتي على التطبيق في أول الشهر.", en: "Yes, I updated my status on the app on the first of the month.", ok: true, why: { fr: "L'actualisation mensuelle est obligatoire", ar: "التحديث الشهري إلزامي", en: "The monthly update is mandatory" } },
          { fr: "Non, je ne savais pas qu'il fallait le faire.", ar: "لا، لم أعرف أنه يجب فعل ذلك.", en: "No, I didn't know it was required.", ok: false, why: { fr: "Sans actualisation, pas de paiement", ar: "بدون تحديث، لا دفع", en: "Without updating, no payment" } },
          { fr: "Qu'est-ce que l'actualisation ?", ar: "ما هو التحديث؟", en: "What is the status update?", ok: false, why: { fr: "Vous devez connaître vos devoirs", ar: "يجب أن تعرف واجباتك", en: "You must know your duties" } }
        ]
      },
      {
        fr: "« Très bien. Je vous propose un atelier CV jeudi à quatorze heures. Est-ce que vous pouvez venir ? »",
        ar: "«جيد جداً. أقترح عليك ورشة سيرة ذاتية الخميس في الثانية بعد الظهر. هل تستطيع الحضور؟»",
        en: "'Very well. I'm offering you a CV workshop Thursday at two PM. Can you come?'",
        options: [
          { fr: "Oui, bien sûr. Je note : jeudi quatorze heures. Merci beaucoup.", ar: "نعم، بالتأكيد. سأسجل: الخميس الثانية. شكراً جزيلاً.", en: "Yes, of course. I'm noting: Thursday two PM. Thank you very much.", ok: true, why: { fr: "Accepter les ateliers montre votre motivation", ar: "قبول الورشات يُظهر حماسك", en: "Accepting workshops shows your motivation" } },
          { fr: "Non, les ateliers ne servent à rien.", ar: "لا، الورشات لا تنفع شيئاً.", en: "No, workshops are useless.", ok: false, why: { fr: "Refuser les formations peut affecter votre suivi", ar: "رفض التدريبات قد يؤثر على متابعتك", en: "Refusing training can affect your follow-up" } },
          { fr: "Peut-être, je ne sais pas encore.", ar: "ربما، لا أعرف بعد.", en: "Maybe, I don't know yet.", ok: false, why: { fr: "Il faut donner une réponse claire", ar: "يجب إعطاء جواب واضح", en: "You must give a clear answer" } }
        ]
      }
    ]
  },
  {
    title: { fr: "Négocier avec le propriétaire", ar: "التفاوض مع صاحب الشقة", en: "Negotiating with the landlord" },
    goal: { fr: "Convaincre le propriétaire de réparer le chauffage avant l'hiver.", ar: "هدفك: إقناع المالك بإصلاح التدفئة قبل الشتاء.", en: "Your goal: convince the landlord to repair the heating before winter." },
    steps: [
      {
        fr: "Le chauffage ne marche pas depuis une semaine. Au téléphone, le propriétaire dit : « Oui, je sais, mais le plombier coûte cher... »",
        ar: "التدفئة لا تعمل منذ أسبوع. على الهاتف يقول المالك: «نعم أعرف، لكن السبّاك غالٍ...»",
        en: "The heating hasn't worked for a week. On the phone, the landlord says: 'Yes, I know, but the plumber is expensive...'",
        options: [
          { fr: "Je comprends, mais la loi vous oblige à fournir un logement avec un chauffage en état de marche. Il fait déjà huit degrés chez moi.", ar: "أفهم، لكن القانون يلزمك بتوفير سكن بتدفئة تعمل. الحرارة عندي ثماني درجات الآن.", en: "I understand, but the law requires you to provide housing with working heating. It's already eight degrees in my place.", ok: true },
          { fr: "Je ne paierai plus le loyer, alors !", ar: "لن أدفع الإيجار بعد الآن إذن!", en: "I won't pay rent anymore, then!", ok: false, why: { ar: "خطير قانونياً — لا توقف الإيجار أبداً بنفسك", en: "Legally risky — never stop rent on your own" } },
          { fr: "Bon, ce n'est pas grave, j'achèterai des pulls.", ar: "حسناً، لا بأس، سأشتري كنزات.", en: "Well, it doesn't matter, I'll buy sweaters.", ok: false, why: { ar: "تتخلى عن حقك — التدفئة التزام قانوني", en: "You give up your right — heating is a legal obligation" } }
        ]
      },
      {
        fr: "« Hmm. Vous êtes sûr que ce n'est pas juste le thermostat ? »",
        ar: "«همم. هل أنت متأكد أنها ليست مجرد منظّمة الحرارة؟»",
        en: "'Hmm. Are you sure it's not just the thermostat?'",
        options: [
          { fr: "J'ai déjà vérifié le thermostat et les fusibles. Je peux vous envoyer des photos et une vidéo du problème aujourd'hui.", ar: "فحصت المنظّمة والصمامات مسبقاً. يمكنني إرسال صور وفيديو للمشكلة اليوم.", en: "I have already checked the thermostat and the fuses. I can send you photos and a video of the problem today.", ok: true },
          { fr: "Je n'en sais rien, je ne suis pas plombier, c'est votre travail !", ar: "لا أعرف، لست سباكاً، هذا عملك!", en: "I don't know, I'm not a plumber, it's your job!", ok: false, why: { ar: "عدائي ولا يقدم أدلة تساعد قضيتك", en: "Hostile and offers no evidence to help your case" } },
          { fr: "Peut-être. Bon, laissez tomber.", ar: "ربما. حسناً، انسَ الأمر.", en: "Maybe. Well, never mind.", ok: false, why: { ar: "تستسلم بسهولة — الشتاء قادم!", en: "You give up easily — winter is coming!" } }
        ]
      },
      {
        fr: "« D'accord... Je vais voir ce que je peux faire. »",
        ar: "«حسناً... سأرى ما يمكنني فعله».",
        en: "'OK... I'll see what I can do.'",
        options: [
          { fr: "Merci. Pourriez-vous me confirmer par écrit la date de l'intervention ? Je vous enverrai aussi un courrier recommandé récapitulatif.", ar: "شكراً. هل يمكنك تأكيد موعد الإصلاح كتابياً؟ سأرسل لك أيضاً رسالة مسجلة تلخص الأمر.", en: "Thank you. Could you confirm the repair date in writing? I will also send you a registered letter summarizing the matter.", ok: true },
          { fr: "J'espère que oui... au revoir.", ar: "آمل ذلك... وداعاً.", en: "I hope so... goodbye.", ok: false, why: { ar: "وعد شفهي غامض بلا قيمة — اطلب تأكيداً كتابياً", en: "Vague verbal promise is worthless — ask for written confirmation" } },
          { fr: "Vous avez intérêt ! Sinon, je connais un avocat.", ar: "الأفضل لك! وإلا فأنا أعرف محامياً.", en: "You'd better! Otherwise, I know a lawyer.", ok: false, why: { ar: "تهديد سابق لأوانه — احتفظ به إذا فشل كل شيء", en: "Premature threat — save it for if everything fails" } }
        ]
      }
    ]
  }
]
},

/* ---------- 4. Inverse questions (answer -> pick the question) ---------- */
inverseQA: {
A1: [
    { q: { fr: "Que faites-vous si un inconnu demande votre code par SMS ?", ar: "ماذا تفعل إذا طلب مجهول رمزك برسالة نصية؟", en: "What do you do if a stranger asks for your code by text?" }, a: { fr: "Je raccroche et j'appelle ma banque.", ar: "أغلق المكالمة وأتصل ببنكي.", en: "I hang up and call my bank." } },
    { q: { fr: "Est-ce que vous donnez votre mot de passe au téléphone ?", ar: "هل تعطي كلمة مرورك عبر الهاتف؟", en: "Do you give your password over the phone?" }, a: { fr: "Non, je ne donne jamais mon mot de passe.", ar: "لا، لا أعطي كلمة مروري أبداً.", en: "No, I never give my password." } },
    { q: { fr: "Comment s'appelle un appel d'escroc ?", ar: "ما اسم مكالمة المحتال؟", en: "What is a fraudster's call called?" }, a: { fr: "C'est un appel frauduleux.", ar: "إنها مكالمة احتيالية.", en: "It is a fraudulent call." } },
    { q: { fr: "Que faites-vous avec un lien reçu par SMS ?", ar: "ماذا تفعل مع رابط يصلك برسالة نصية؟", en: "What do you do with a link received by text?" }, a: { fr: "Je ne clique pas sur le lien.", ar: "لا أضغط على الرابط.", en: "I don't click on the link." } },
    { q: { fr: "Combien d'enfants est-ce que tu as ?", ar: "كم طفلاً عندك؟", en: "How many children do you have?" }, a: { fr: "J'ai deux enfants.", ar: "عندي طفلان.", en: "I have two children." } },
    { q: { fr: "Quand est-ce que tu vas à la CAF ?", ar: "متى تذهب إلى الكاف؟", en: "When are you going to the CAF?" }, a: { fr: "J'y vais cet après-midi.", ar: "أذهب إليه بعد الظهر.", en: "I am going there this afternoon." } },
    { q: { fr: "Où est-ce que tu vas ?", ar: "إلى أين تذهب؟", en: "Where are you going?" }, a: { fr: "Je vais à France Travail.", ar: "أنا ذاهب إلى فرانس ترافاي.", en: "I am going to France Travail." } },
    { q: { fr: "À quelle heure est ton rendez-vous ?", ar: "في أي ساعة موعدك؟", en: "What time is your appointment?" }, a: { fr: "J'ai un rendez-vous à dix heures.", ar: "عندي موعد في العاشرة.", en: "I have an appointment at ten." } },
  { q: { fr: "Où est la gare ?", ar: "أين محطة القطار؟", en: "Where is the train station?" }, a: { fr: "La gare est à côté de la poste.", ar: "محطة القطار بجانب البريد.", en: "The station is next to the post office." } },
  { q: { fr: "Combien coûte ce pain ?", ar: "كم يكلف هذا الخبز؟", en: "How much does this bread cost?" }, a: { fr: "Il coûte un euro vingt.", ar: "يكلف يورو وعشرين سنتاً.", en: "It costs one euro twenty." } },
  { q: { fr: "Quelle heure est-il ?", ar: "كم الساعة؟", en: "What time is it?" }, a: { fr: "Il est neuf heures et demie.", ar: "الساعة التاسعة والنصف.", en: "It is half past nine." } },
  { q: { fr: "Comment tu t'appelles ?", ar: "ما اسمك؟", en: "What is your name?" }, a: { fr: "Je m'appelle Karim.", ar: "اسمي كريم.", en: "My name is Karim." } },
  { q: { fr: "Où habites-tu ?", ar: "أين تسكن؟", en: "Where do you live?" }, a: { fr: "J'habite à Paris.", ar: "أسكن في باريس.", en: "I live in Paris." } },
  { q: { fr: "Qu'est-ce que tu veux boire ?", ar: "ماذا تريد أن تشرب؟", en: "What do you want to drink?" }, a: { fr: "Je veux un café, s'il vous plaît.", ar: "أريد قهوة من فضلك.", en: "I want a coffee, please." } },
  { q: { fr: "Tu viens d'où ?", ar: "من أين أنت؟", en: "Where are you from?" }, a: { fr: "Je viens de Syrie.", ar: "أنا من سوريا.", en: "I come from Syria." } },
  { q: { fr: "Quand est-ce que le bus arrive ?", ar: "متى يصل الباص؟", en: "When does the bus arrive?" }, a: { fr: "Le bus arrive dans cinq minutes.", ar: "يصل الباص بعد خمس دقائق.", en: "The bus arrives in five minutes." } },
  { q: { fr: "Qui est cet homme ?", ar: "من هذا الرجل؟", en: "Who is this man?" }, a: { fr: "C'est mon professeur de français.", ar: "هذا أستاذ الفرنسية.", en: "That's my French teacher." } },
  { q: { fr: "Comment ça va ?", ar: "كيف حالك؟", en: "How are you?" }, a: { fr: "Ça va bien, merci.", ar: "أنا بخير، شكراً.", en: "I'm fine, thank you." } },
  { q: { fr: "Quel jour sommes-nous ?", ar: "أي يوم نحن اليوم؟", en: "What day is it?" }, a: { fr: "Nous sommes lundi.", ar: "نحن يوم الاثنين.", en: "It is Monday." } },
  { q: { fr: "Pourquoi tu es fatigué ?", ar: "لماذا أنت متعب؟", en: "Why are you tired?" }, a: { fr: "Parce que j'ai travaillé toute la nuit.", ar: "لأني عملت طوال الليل.", en: "Because I worked all night." } }
],
A2: [
    { q: { fr: "Pourquoi avez-vous raccroché ?", ar: "لماذا أغلقت المكالمة؟", en: "Why did you hang up?" }, a: { fr: "Parce que c'était un appel frauduleux.", ar: "لأنها كانت مكالمة احتيالية.", en: "Because it was a fraudulent call." } },
    { q: { fr: "Qu'est-ce que le faux conseiller vous a demandé ?", ar: "ماذا طلب منك المستشار المزيف؟", en: "What did the fake adviser ask you?" }, a: { fr: "Il m'a demandé mes coordonnées bancaires.", ar: "طلب مني بياناتي المصرفية.", en: "He asked me for my banking details." } },
    { q: { fr: "Comment avez-vous vérifié le colis ?", ar: "كيف تحققت من الطرد؟", en: "How did you check the parcel?" }, a: { fr: "J'ai vérifié le numéro de suivi sur le site officiel pour éviter l'arnaque.", ar: "تحققت من رقم التتبع في الموقع الرسمي لتجنب الاحتيال.", en: "I checked the tracking number on the official website to avoid the scam." } },
    { q: { fr: "Où peut-on signaler les SMS frauduleux ?", ar: "أين يمكن الإبلاغ عن الرسائل الاحتيالية؟", en: "Where can fraudulent texts be reported?" }, a: { fr: "On peut les signaler au 33700.", ar: "يمكن الإبلاغ عنها على الرقم 33700.", en: "They can be reported to 33700." } },
    { q: { fr: "Qu'est-ce que tu as demandé pour ton appartement ?", ar: "ماذا طلبت لشقتك؟", en: "What did you apply for for your apartment?" }, a: { fr: "J'ai demandé l'APL.", ar: "طلبت مساعدة السكن.", en: "I applied for housing benefit." } },
    { q: { fr: "Qu'est-ce qu'il faut faire tous les trois mois ?", ar: "ماذا يجب فعله كل ثلاثة أشهر؟", en: "What must be done every three months?" }, a: { fr: "Il faut faire la déclaration trimestrielle.", ar: "يجب القيام بالتصريح الفصلي.", en: "You must do the quarterly declaration." } },
    { q: { fr: "Qu'est-ce que tu dois faire chaque mois ?", ar: "ماذا يجب أن تفعل كل شهر؟", en: "What must you do every month?" }, a: { fr: "Je dois m'actualiser chaque mois.", ar: "يجب أن أحدّث وضعيتي كل شهر.", en: "I must update my status every month." } },
    { q: { fr: "Quel genre d'emploi est-ce que tu cherches ?", ar: "أي نوع من العمل تبحث عنه؟", en: "What kind of job are you looking for?" }, a: { fr: "Je cherche un emploi dans la restauration.", ar: "أبحث عن عمل في المطاعم.", en: "I am looking for a job in restaurants." } },
  { q: { fr: "Qu'est-ce que vous avez fait hier soir ?", ar: "ماذا فعلت أمس مساءً؟", en: "What did you do last night?" }, a: { fr: "J'ai regardé un film avec mes amis.", ar: "شاهدت فيلماً مع أصدقائي.", en: "I watched a movie with my friends." } },
  { q: { fr: "Depuis combien de temps apprenez-vous le français ?", ar: "منذ كم من الوقت تتعلم الفرنسية؟", en: "How long have you been learning French?" }, a: { fr: "J'apprends le français depuis six mois.", ar: "أتعلم الفرنسية منذ ستة أشهر.", en: "I have been learning French for six months." } },
  { q: { fr: "Comment allez-vous au travail ?", ar: "كيف تذهب إلى العمل؟", en: "How do you go to work?" }, a: { fr: "Je prends le métro tous les matins.", ar: "آخذ المترو كل صباح.", en: "I take the metro every morning." } },
  { q: { fr: "Pourquoi voulez-vous changer d'appartement ?", ar: "لماذا تريد تغيير الشقة؟", en: "Why do you want to change apartments?" }, a: { fr: "Parce que mon appartement est trop petit pour ma famille.", ar: "لأن شقتي صغيرة جداً لعائلتي.", en: "Because my apartment is too small for my family." } },
  { q: { fr: "À quelle heure commence le cours ?", ar: "في أي ساعة يبدأ الدرس؟", en: "At what time does the class start?" }, a: { fr: "Le cours commence à dix-huit heures.", ar: "يبدأ الدرس في السادسة مساءً.", en: "The class starts at six pm." } },
  { q: { fr: "Qu'est-ce que vous allez faire ce week-end ?", ar: "ماذا ستفعل في نهاية الأسبوع؟", en: "What are you going to do this weekend?" }, a: { fr: "Je vais visiter le musée avec ma femme.", ar: "سأزور المتحف مع زوجتي.", en: "I'm going to visit the museum with my wife." } },
  { q: { fr: "Où as-tu acheté cette veste ?", ar: "من أين اشتريت هذه السترة؟", en: "Where did you buy this jacket?" }, a: { fr: "Je l'ai achetée au marché dimanche dernier.", ar: "اشتريتها من السوق الأحد الماضي.", en: "I bought it at the market last Sunday." } },
  { q: { fr: "Combien de personnes viennent à la fête ?", ar: "كم شخصاً سيأتي إلى الحفلة؟", en: "How many people are coming to the party?" }, a: { fr: "Une vingtaine de personnes, je crois.", ar: "حوالي عشرين شخصاً، أظن.", en: "About twenty people, I think." } },
  { q: { fr: "Quel temps fait-il aujourd'hui ?", ar: "كيف الطقس اليوم؟", en: "What's the weather like today?" }, a: { fr: "Il pleut et il fait froid.", ar: "تمطر والجو بارد.", en: "It's raining and it's cold." } },
  { q: { fr: "Qu'est-ce qui ne va pas ?", ar: "ما المشكلة؟", en: "What's wrong?" }, a: { fr: "J'ai perdu mes clés ce matin.", ar: "أضعت مفاتيحي هذا الصباح.", en: "I lost my keys this morning." } }
],
B1: [
    { q: { fr: "Que feriez-vous si vous aviez donné vos codes bancaires ?", ar: "ماذا تفعل لو أعطيت رموزك البنكية؟", en: "What would you do if you had given your banking codes?" }, a: { fr: "Je ferais opposition immédiatement et je déposerais plainte.", ar: "أوقف البطاقة فوراً وأقدم شكوى رسمية.", en: "I would block my card immediately and file a complaint." } },
    { q: { fr: "Pourquoi l'escroc prétend-il être policier ?", ar: "لماذا يدّعي المحتال أنه شرطي؟", en: "Why does the fraudster pretend to be a police officer?" }, a: { fr: "Pour faire peur et obtenir les informations personnelles de la victime.", ar: "لإخافة الضحية والحصول على معلوماتها الشخصية.", en: "To scare the victim and obtain their personal information." } },
    { q: { fr: "Qu'est-ce qu'une arnaque à l'investissement ?", ar: "ما هو احتيال الاستثمار؟", en: "What is an investment scam?" }, a: { fr: "C'est une escroquerie qui promet des gains rapides et irréalistes.", ar: "هي عملية نصب تعد بأرباح سريعة وغير واقعية.", en: "It is a fraud that promises quick and unrealistic profits." } },
    { q: { fr: "Comment reconnaît-on une arnaque à la location ?", ar: "كيف نميّز احتيال تأجير الشقق؟", en: "How do you recognize a rental scam?" }, a: { fr: "Le faux propriétaire demande un virement avant toute visite de l'appartement.", ar: "المالك المزيف يطلب تحويلاً بنكياً قبل أي زيارة للشقة.", en: "The fake landlord asks for a transfer before any visit to the apartment." } },
    { q: { fr: "Pourquoi est-ce que la CAF te demande de rembourser ?", ar: "لماذا يطلب منك الكاف إعادة المال؟", en: "Why is the CAF asking you to repay?" }, a: { fr: "Parce qu'elle a détecté un trop-perçu.", ar: "لأنها اكتشفت مبلغاً مدفوعاً زيادة.", en: "Because it detected an overpayment." } },
    { q: { fr: "Comment est-ce qu'on peut contester une décision de la CAF ?", ar: "كيف يمكن الطعن بقرار الكاف؟", en: "How can you contest a CAF decision?" }, a: { fr: "En envoyant un recours par écrit.", ar: "بإرسال طعن مكتوب.", en: "By sending a written appeal." } },
    { q: { fr: "Pourquoi est-ce que tes allocations sont suspendues ?", ar: "لماذا تعويضاتك موقوفة؟", en: "Why are your benefits suspended?" }, a: { fr: "Mes allocations sont suspendues parce que je n'ai pas envoyé le justificatif.", ar: "تعويضاتي موقوفة لأني لم أرسل وثيقة الإثبات.", en: "My benefits are suspended because I didn't send the proof." } },
    { q: { fr: "Qu'est-ce que tu vas signer avec ton conseiller ?", ar: "ماذا ستوقّع مع مستشارك؟", en: "What are you going to sign with your advisor?" }, a: { fr: "Je vais signer un contrat d'engagement avec mon conseiller.", ar: "سأوقّع عقد التزام مع مستشاري.", en: "I am going to sign a commitment contract with my advisor." } },
  { q: { fr: "Que feriez-vous si vous gagniez au loto ?", ar: "ماذا ستفعل لو ربحت اليانصيب؟", en: "What would you do if you won the lottery?" }, a: { fr: "J'achèterais une maison pour ma famille.", ar: "سأشتري بيتاً لعائلتي.", en: "I would buy a house for my family." } },
  { q: { fr: "Depuis quand cherchez-vous du travail ?", ar: "منذ متى وأنت تبحث عن عمل؟", en: "How long have you been looking for work?" }, a: { fr: "Je cherche du travail depuis que j'ai fini mes études.", ar: "أبحث عن عمل منذ أنهيت دراستي.", en: "I have been looking for work since I finished my studies." } },
  { q: { fr: "Pourquoi avez-vous choisi la France ?", ar: "لماذا اخترت فرنسا؟", en: "Why did you choose France?" }, a: { fr: "Parce qu'il y a plus d'opportunités et de sécurité ici.", ar: "لأن هناك فرصاً وأماناً أكثر هنا.", en: "Because there are more opportunities and safety here." } },
  { q: { fr: "Comment s'est passé votre entretien ?", ar: "كيف كانت مقابلة العمل؟", en: "How did your interview go?" }, a: { fr: "Il s'est très bien passé, j'espère avoir une réponse positive.", ar: "سارت بشكل جيد جداً، آمل أن أحصل على رد إيجابي.", en: "It went very well, I hope to get a positive answer." } },
  { q: { fr: "Que pensez-vous de cette ville ?", ar: "ما رأيك بهذه المدينة؟", en: "What do you think of this city?" }, a: { fr: "Je la trouve agréable, même si le loyer est cher.", ar: "أجدها لطيفة، رغم أن الإيجار غالٍ.", en: "I find it pleasant, even though the rent is expensive." } },
  { q: { fr: "Est-ce que vous avez déjà vécu à l'étranger ?", ar: "هل عشت في الخارج من قبل؟", en: "Have you ever lived abroad?" }, a: { fr: "Oui, j'ai vécu deux ans au Liban avant de venir ici.", ar: "نعم، عشت سنتين في لبنان قبل أن آتي إلى هنا.", en: "Yes, I lived two years in Lebanon before coming here." } },
  { q: { fr: "Qu'est-ce qui vous manque le plus de votre pays ?", ar: "ما الذي يفتقدك أكثر من بلدك؟", en: "What do you miss most about your country?" }, a: { fr: "Ma famille et la cuisine de ma mère me manquent le plus.", ar: "عائلتي وأكل أمي هما أكثر ما أفتقده.", en: "I miss my family and my mother's cooking the most." } },
  { q: { fr: "Comment pourrais-je améliorer mon français ?", ar: "كيف يمكنني تحسين فرنسيتي؟", en: "How could I improve my French?" }, a: { fr: "Vous devriez parler avec des Français tous les jours.", ar: "يجب أن تتحدث مع الفرنسيين كل يوم.", en: "You should speak with French people every day." } },
  { q: { fr: "Qu'est-ce que vous feriez à ma place ?", ar: "ماذا كنت ستفعل مكاني؟", en: "What would you do in my place?" }, a: { fr: "À ta place, je parlerais directement au propriétaire.", ar: "لو كنت مكانك، لتحدثت مباشرة مع المالك.", en: "If I were you, I would talk directly to the landlord." } },
  { q: { fr: "Combien de temps faut-il pour obtenir la carte de séjour ?", ar: "كم يستغرق الحصول على بطاقة الإقامة؟", en: "How long does it take to get the residence permit?" }, a: { fr: "Cela dépend, mais en général plusieurs mois.", ar: "يعتمد، لكن عادة عدة أشهر.", en: "It depends, but generally several months." } }
]
},

/* ---------- Detective game attribute tables ---------- */
detective: {
  attrs: {
    hair: {
      label: { fr: "les cheveux", ar: "الشعر", en: "hair" },
      values: [
        { fr: "blonds", ar: "أشقر", en: "blond" },
        { fr: "bruns", ar: "بني", en: "brown" },
        { fr: "noirs", ar: "أسود", en: "black" },
        { fr: "roux", ar: "أحمر", en: "red" },
        { fr: "gris", ar: "رمادي", en: "gray" }
      ]
    },
    jacket: {
      label: { fr: "la veste", ar: "السترة", en: "jacket" },
      values: [
        { fr: "rouge", ar: "حمراء", en: "red" },
        { fr: "bleue", ar: "زرقاء", en: "blue" },
        { fr: "noire", ar: "سوداء", en: "black" },
        { fr: "verte", ar: "خضراء", en: "green" },
        { fr: "blanche", ar: "بيضاء", en: "white" }
      ]
    },
    transport: {
      label: { fr: "le transport", ar: "المواصلات", en: "transport" },
      values: [
        { fr: "à vélo", ar: "بدراجة", en: "by bike" },
        { fr: "en voiture", ar: "بسيارة", en: "by car" },
        { fr: "à pied", ar: "مشياً", en: "on foot" },
        { fr: "en bus", ar: "بالباص", en: "by bus" },
        { fr: "en moto", ar: "بدراجة نارية", en: "by motorbike" }
      ]
    },
    object: {
      label: { fr: "l'objet", ar: "الشيء", en: "object" },
      values: [
        { fr: "un parapluie", ar: "مظلة", en: "an umbrella" },
        { fr: "un grand sac", ar: "حقيبة كبيرة", en: "a big bag" },
        { fr: "un chien", ar: "كلب", en: "a dog" },
        { fr: "un téléphone", ar: "هاتف", en: "a phone" },
        { fr: "un livre", ar: "كتاب", en: "a book" }
      ]
    }
  },
  names: ["Thomas", "Léa", "Nicolas", "Emma", "Antoine", "Chloé", "Pierre", "Camille", "Hugo", "Sarah"],
  crimeScenes: [
    { fr: "Quelqu'un a volé le vélo du boulanger !", ar: "سرق أحدهم دراجة الخبّاز!", en: "Someone stole the baker's bike!" },
    { fr: "Quelqu'un a mangé le gâteau du restaurant !", ar: "أكل أحدهم كعكة المطعم!", en: "Someone ate the restaurant's cake!" },
    { fr: "Quelqu'un a cassé la fenêtre de l'école !", ar: "كسر أحدهم نافذة المدرسة!", en: "Someone broke the school window!" },
    { fr: "Quelqu'un a pris le sac de Madame Dupont !", ar: "أخذ أحدهم حقيبة السيدة دوبون!", en: "Someone took Mrs. Dupont's bag!" }
  ]
},

/* ---------- Scene memory items ---------- */
sceneItems: [
  { fr: "une pomme", ar: "تفاحة", en: "an apple" },
  { fr: "un livre", ar: "كتاب", en: "a book" },
  { fr: "une clé", ar: "مفتاح", en: "a key" },
  { fr: "un verre", ar: "كأس", en: "a glass" },
  { fr: "une chaise", ar: "كرسي", en: "a chair" },
  { fr: "un chat", ar: "قط", en: "a cat" },
  { fr: "un chien", ar: "كلب", en: "a dog" },
  { fr: "une bouteille", ar: "زجاجة", en: "a bottle" },
  { fr: "un téléphone", ar: "هاتف", en: "a phone" },
  { fr: "une lampe", ar: "مصباح", en: "a lamp" },
  { fr: "un couteau", ar: "سكين", en: "a knife" },
  { fr: "une assiette", ar: "صحن", en: "a plate" },
  { fr: "un sac", ar: "حقيبة", en: "a bag" },
  { fr: "une orange", ar: "برتقالة", en: "an orange" },
  { fr: "un pain", ar: "خبز", en: "a bread" },
  { fr: "une montre", ar: "ساعة يد", en: "a watch" },
  { fr: "un parapluie", ar: "مظلة", en: "an umbrella" },
  { fr: "une tasse", ar: "فنجان", en: "a cup" },
  { fr: "un miroir", ar: "مرآة", en: "a mirror" },
  { fr: "une plante", ar: "نبتة", en: "a plant" },
  { fr: "un ordinateur", ar: "حاسوب", en: "a computer" },
  { fr: "une radio", ar: "مذياع", en: "a radio" },
  { fr: "un tapis", ar: "سجادة", en: "a carpet" },
  { fr: "une couverture", ar: "بطانية", en: "a blanket" }
],
scenePlaces: [
  { fr: "sur la table", ar: "على الطاولة", en: "on the table" },
  { fr: "sur la chaise", ar: "على الكرسي", en: "on the chair" },
  { fr: "sous la table", ar: "تحت الطاولة", en: "under the table" },
  { fr: "à côté du lit", ar: "بجانب السرير", en: "next to the bed" },
  { fr: "dans la cuisine", ar: "في المطبخ", en: "in the kitchen" },
  { fr: "près de la fenêtre", ar: "قرب النافذة", en: "near the window" }
]

};
