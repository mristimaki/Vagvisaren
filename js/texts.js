/*
   Vägvisaren – alla texter som byter språk
   Samma nycklar i alla tre språken. {n} och {aktor} byts ut i app.js.
   Arabiskan använder den generiska maskulinformen (se rapporten)
   och ska granskas av någon med arabiska som modersmål.
*/

const texts = {
  sv: {
    // ---------- Gemensamt ----------
    pageTitle: "Vägvisaren - hitta stöd vid missbruk",
    titelSteg: "Steg {n} av 3 - Vägvisaren",
    titelResultat: "Ditt stöd - Vägvisaren",
    siteName: "Vägvisaren",
    skipLink: "Hoppa till innehållet",
    langLabel: "Välj språk",
    menu: "Meny",
    exitTitel: "Lämna sidan snabbt",
    exitHint: "Öppnar en vädersida direkt",
    tillbaka: "Tillbaka",
    borjaOm: "Börja om",
    steg: "Steg {n} av 3",

    // ---------- Steg 1 ----------
    introRubrik: "Du behöver inte möta allt ensam.",
    introText: "Oroar du dig för dig själv eller för någon du står nära? Svara på tre korta frågor, så visar vi var du kan få stöd. Det tar ungefär en minut och du är anonym hela vägen.",
    fraga1: "Vem söker du stöd för?",
    val_sjalv: "För mig själv",
    val_anhorig: "För någon jag står nära",
    val_veta_mer: "Jag vill bara veta mer",

    // ---------- Steg 2 ----------
    fraga2: "Vad gäller det?",
    val_alkohol: "Alkohol",
    val_narkotika: "Narkotika",
    val_lakemedel: "Läkemedel",
    val_blandat: "Blandat",
    val_vet_inte: "Vet inte",

    // ---------- Steg 3 ----------
    fraga3: "Hur vill du ta kontakt?",
    val_skriftligt: "Skriftligt",
    val_telefon: "Per telefon",
    val_traffas: "Träffas",
    // "Vet inte" återanvänder val_vet_inte

    // ---------- Resultat ----------
    resultatRubrik_sjalv: "Stöd för dig",
    resultatRubrik_anhorig: "Stöd för dig som är anhörig",
    duValde: "Du valde:",
    andraSatt: "Andra sätt att få stöd",
    inget: "Vi hittade inget som passar alla dina val. Här är alla sätt att få stöd.",
    svar: "Svar:",
    svarstidSaknas: "Svarstid anges inte",
    anonymt: "Du kan vara anonym",
    pahittatNamn: "Du kan använda ett påhittat namn",
    anonymSaknas: "{aktor} skriver inte om du kan vara anonym. Fråga när du tar kontakt.",
    epostTips: "Du kan använda en e-postadress utan ditt namn.",
    merOm: "Mer om {aktor}",
    oppet: "Öppet:",
    typ_skriftligt: "Skriftligt",
    typ_telefon: "Telefon",
    typ_traffas: "Träffas",
    externLank: "(öppnas på en annan webbplats)",

    // ---------- Chattkortet (koncept) ----------
    chattRubrik: "Chatta anonymt",
    chattOppet: "Öppet 08-22",
    chattStangd: "Chatten är stängd",
    chattOppnar: "Öppnar kl. 08",
    chattSkriv: "Hitta andra sätt att skriva anonymt",
    chattAkut: "Vid akut situation ring",

    // ---------- Förstå beroende ----------
    forstaRubrik: "Förstå beroende",
    forstaText: "Kunskap och vägledning i din egen takt.",
    titelForsta: "Förstå beroende - Vägvisaren",
    forstaIntro: "Här finns pålitlig information om beroende, för dig själv eller som anhörig. Du kan läsa i din egen takt och komma tillbaka till vägvisaren när du vill.",
    forstaLankFakta: "Fakta om alkohol och råd vid akuta lägen, Alkoholhjälpen",
    forstaLank1177: "Beroende och skadligt bruk på 1177",
    forstaLankProgram: "Självhjälpsprogram hos Alkoholhjälpen",
    forstaLankAnhorig: "Stöd för anhöriga hos Alkoholhjälpen",
    forstaTillVagvisaren: "Hitta stöd med vägvisaren",

    // ---------- Trygghetsraden ----------
    trygghet: "Du bestämmer själv vilket stöd du vill utforska och om du vill vara anonym.",

    // ---------- Sidfot ----------
    sidfotText: "En tjänst som hjälper dig hitta stöd vid missbruk, för dig själv eller som anhörig.",
    lankOm: "Om Vägvisaren",
    lankUppgifter: "Så hanterar vi dina uppgifter",
    lankTillganglighet: "Tillgänglighetsredogörelse",
    lankSynpunkter: "Lämna synpunkter",
    akutLage: "Akut läge? Ring",
    uppdaterad: "Uppgifterna kontrollerades senast: december 2026"
  },

  en: {
    // ---------- Gemensamt ----------
    pageTitle: "Vägvisaren - find support for alcohol and drug problems",
    titelSteg: "Step {n} of 3 - Vägvisaren",
    titelResultat: "Your support - Vägvisaren",
    siteName: "Vägvisaren",
    skipLink: "Skip to content",
    langLabel: "Choose language",
    menu: "Menu",
    exitTitel: "Leave this page quickly",
    exitHint: "Opens a weather website immediately",
    tillbaka: "Back",
    borjaOm: "Start over",
    steg: "Step {n} of 3",

    // ---------- Steg 1 ----------
    introRubrik: "You don't have to face this alone.",
    introText: "Are you worried about yourself or someone close to you? Answer three short questions and we'll show you where to find support. It takes about a minute and you stay anonymous the whole way.",
    fraga1: "Who are you looking for support for?",
    val_sjalv: "For myself",
    val_anhorig: "For someone close to me",
    val_veta_mer: "I just want to learn more",

    // ---------- Steg 2 ----------
    fraga2: "What is it about?",
    val_alkohol: "Alcohol",
    val_narkotika: "Drugs",
    val_lakemedel: "Medication",
    val_blandat: "A mix",
    val_vet_inte: "Not sure",

    // ---------- Steg 3 ----------
    fraga3: "How would you like to get in touch?",
    val_skriftligt: "In writing",
    val_telefon: "By phone",
    val_traffas: "In person",

    // ---------- Resultat ----------
    resultatRubrik_sjalv: "Support for you",
    resultatRubrik_anhorig: "Support for you as someone close",
    duValde: "You chose:",
    andraSatt: "Other ways to get support",
    inget: "We couldn't find anything that matches all your choices. Here are all the ways to get support.",
    svar: "Reply:",
    svarstidSaknas: "Response time not stated",
    anonymt: "You can stay anonymous",
    pahittatNamn: "You can use a made-up name",
    anonymSaknas: "{aktor} does not say whether you can stay anonymous. Ask when you get in touch.",
    epostTips: "You can use an email address without your name.",
    merOm: "More about {aktor}",
    oppet: "Open:",
    typ_skriftligt: "In writing",
    typ_telefon: "Phone",
    typ_traffas: "In person",
    externLank: "(opens another website)",

    // ---------- Chattkortet (koncept) ----------
    chattRubrik: "Chat anonymously",
    chattOppet: "Open 8 am-10 pm",
    chattStangd: "The chat is closed",
    chattOppnar: "Opens at 8 am",
    chattSkriv: "Find other ways to write anonymously",
    chattAkut: "In an emergency, call",

    // ---------- Förstå beroende ----------
    forstaRubrik: "Understanding addiction",
    forstaText: "Knowledge and guidance at your own pace.",
    titelForsta: "Understanding addiction – Vägvisaren",
    forstaIntro: "Here you will find reliable information about addiction, for yourself or as someone close. Read at your own pace and come back to the guide whenever you want.",
    forstaLankFakta: "Facts about alcohol and advice in urgent situations, Alkoholhjälpen (in Swedish)",
    forstaLank1177: "Addiction and harmful use at 1177 (in Swedish)",
    forstaLankProgram: "Self-help programmes at Alkoholhjälpen (in Swedish)",
    forstaLankAnhorig: "Support for family and friends at Alkoholhjälpen (in Swedish)",
    forstaTillVagvisaren: "Find support with the guide",

    // ---------- Trygghetsraden ----------
    trygghet: "You decide what support to explore and whether to stay anonymous.",

    // ---------- Sidfot ----------
    sidfotText: "A service that helps you find support for alcohol and drug problems, for yourself or for someone close to you.",
    lankOm: "About Vägvisaren",
    lankUppgifter: "How we handle your data",
    lankTillganglighet: "Accessibility statement",
    lankSynpunkter: "Give feedback",
    akutLage: "Emergency? Call",
    uppdaterad: "Information last checked: December 2026"
  },

  ar: {
    // ---------- Gemensamt ----------
    pageTitle: "Vägvisaren - ابحث عن الدعم في حالات الإدمان",
    titelSteg: "الخطوة {n} من 3 - Vägvisaren",
    titelResultat: "الدعم المناسب لك - Vägvisaren",
    siteName: "Vägvisaren",
    skipLink: "انتقل إلى المحتوى",
    langLabel: "اختر اللغة",
    menu: "القائمة",
    exitTitel: "مغادرة الصفحة بسرعة",
    exitHint: "يفتح صفحة الطقس فورًا",
    tillbaka: "رجوع",
    borjaOm: "ابدأ من جديد",
    steg: "الخطوة {n} من 3",

    // ---------- Steg 1 ----------
    introRubrik: "لست مضطرًا لمواجهة كل شيء وحدك.",
    introText: "هل أنت قلق على نفسك أو على شخص قريب منك؟ أجب عن ثلاثة أسئلة قصيرة، وسنرشدك إلى أماكن الحصول على الدعم. يستغرق ذلك دقيقة تقريبًا، وتبقى مجهول الهوية طوال الوقت.",
    fraga1: "لمن تبحث عن الدعم؟",
    val_sjalv: "لنفسي",
    val_anhorig: "لشخص قريب مني",
    val_veta_mer: "أريد فقط معرفة المزيد",

    // ---------- Steg 2 ----------
    fraga2: "بماذا يتعلق الأمر؟",
    val_alkohol: "الكحول",
    val_narkotika: "المخدرات",
    val_lakemedel: "الأدوية",
    val_blandat: "مزيج",
    val_vet_inte: "لا أعرف",

    // ---------- Steg 3 ----------
    fraga3: "كيف تفضّل التواصل؟",
    val_skriftligt: "كتابيًا",
    val_telefon: "عبر الهاتف",
    val_traffas: "لقاء شخصي",

    // ---------- Resultat ----------
    resultatRubrik_sjalv: "دعم لك",
    resultatRubrik_anhorig: "دعم لك كشخص قريب",
    duValde: "اخترت:",
    andraSatt: "طرق أخرى للحصول على الدعم",
    inget: "لم نجد ما يناسب جميع اختياراتك. إليك جميع طرق الحصول على الدعم.",
    svar: "الرد:",
    svarstidSaknas: "لم يُذكر وقت الرد",
    anonymt: "يمكنك أن تبقى مجهول الهوية",
    pahittatNamn: "يمكنك استخدام اسم مستعار",
    anonymSaknas: "لا يذكر {aktor} ما إذا كان بإمكانك البقاء مجهول الهوية. اسأل عن ذلك عند التواصل معهم.",
    merOm: "المزيد عن {aktor}",
    oppet: "ساعات العمل:",
    typ_skriftligt: "كتابيًا",
    typ_telefon: "هاتف",
    typ_traffas: "لقاء شخصي",
    externLank: "(يفتح موقعًا آخر)",

    // ---------- Chattkortet (koncept) ----------
    chattRubrik: "دردشة مجهولة",
    chattOppet: "مفتوح من 08 إلى 22",
    chattStangd: "الدردشة مغلقة",
    chattOppnar: "تفتح الساعة 08",
    chattSkriv: "ابحث عن طرق أخرى للكتابة دون الكشف عن هويتك",
    chattAkut: "في حالات الطوارئ اتصل بالرقم",

    // ---------- Förstå beroende ----------
    forstaRubrik: "فهم الإدمان",
    forstaText: "معلومات وإرشادات وفق وتيرتك الخاصة.",
    titelForsta: "فهم الإدمان - Vägvisaren",
    forstaIntro: "ستجد هنا معلومات موثوقة عن الإدمان، لنفسك أو كشخص قريب. اقرأ وفق وتيرتك الخاصة وعُد إلى الدليل متى شئت.",
    forstaLankFakta: "حقائق عن الكحول ونصائح في الحالات الطارئة، Alkoholhjälpen (باللغة السويدية)",
    forstaLank1177: "الإدمان والاستخدام الضار على موقع 1177 (باللغة السويدية)",
    forstaLankProgram: "برامج المساعدة الذاتية لدى Alkoholhjälpen (باللغة السويدية)",
    forstaLankAnhorig: "دعم الأقارب لدى Alkoholhjälpen (باللغة السويدية)",
    forstaTillVagvisaren: "ابحث عن الدعم باستخدام الدليل",

    // ---------- Trygghetsraden ----------
    trygghet: "أنت من يقرر نوع الدعم الذي تريد استكشافه، وما إذا كنت تريد البقاء مجهول الهوية.",

    // ---------- Sidfot ----------
    sidfotText: "خدمة تساعدك في العثور على الدعم في حالات الإدمان، لنفسك أو لأحد المقربين منك.",
    lankOm: "عن Vägvisaren",
    lankUppgifter: "كيف نتعامل مع بياناتك",
    lankTillganglighet: "بيان إمكانية الوصول",
    lankSynpunkter: "شاركنا رأيك",
    akutLage: "حالة طارئة؟ اتصل بالرقم",
    uppdaterad: "آخر تحقق من المعلومات: ديسمبر 2026"
  }
};