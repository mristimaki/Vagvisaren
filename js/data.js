/*
Vägvisaren - aktörer och kontaktvägar
En post per KONTAKTVÄG (inte per organisation).
Uppgifterna kommer från analysen.
*/

const actors = [
    {
        aktor: "Al-Anon",
        beskrivning: { sv: "För anhöriga och vänner", en: "For family and friends", ar: "للأقارب والأصدقاء" },
        malgrupp: ["anhorig"],
        amne: ["alkohol"],
        typ: ["skriftligt"],
        anonymitet: "anges-inte",
        svarstid: null,
        oppettider: null,
        villkor: null,
        epostTips: true,
        kontakt: {
            href: "mailto:af@al-anon.se",
            text: { sv: "Skicka e-post till Al-Anon", en: "Email Al-Anon", ar: "أرسل بريدًا إلكترونيًا إلى Al-Anon"}
        },
        merInfo: "https://www.al-anon.se/kontakt"
    },
    {
        aktor: "Al-Anon",
        beskrivning: { sv: "Servicetelefon för anhöriga", en: "Support line for family and friends", ar: "خط هاتفي لدعم الأقارب" },
        malgrupp: ["anhorig"],
        amne: ["alkohol"],
        typ: "telefon",
        anonymitet: "anges-inte",
        svarstid: null,
        oppettider: { sv: "Måndagar 19-21", en: "Mondays 79 pm", ar: "أيام الاثنين 19–21" },
        villkor: null,
        epostTips: false,
        kontakt: {
        href: "tel:+46706109661",
        text: { sv: "Ring 070-610 96 61", en: "Call 070-610 96 61", ar: "اتصل بالرقم 070-610 96 61" }
        },
        merInfo: "https://www.al-anon.se/kontakt"
    },
    {
        aktor: "Al-Anon",
        beskrivning: { sv: "Möten för anhöriga och vänner", en: "Meetings for family and friends", ar: "اجتماعات للأقارب والأصدقاء" },
        malgrupp: ["anhorig"],
        amne: ["alkohol"],
        typ: "traffas",
        anonymitet: "anonymt",
        svarstid: null,
        oppettider: null,
        villkor: null,
        epostTips: false,
        kontakt: {
        href: "https://www.al-anon.se/moten",
        text: { sv: "Hitta ett möte", en: "Find a meeting", ar: "ابحث عن اجتماع" }
        },
        merInfo: "https://www.al-anon.se"
    },
 {
    aktor: "Alkoholhjälpen",
    beskrivning: { sv: "För dig som dricker och för anhöriga", en: "For people who drink and their families", ar: "لمن يشرب الكحول ولأقاربه" },
    malgrupp: ["sjalv", "anhorig"],
    amne: ["alkohol"],
    typ: "skriftligt",
    anonymitet: "pahittat-namn",
    svarstid: { sv: "Inom 3 dagar", en: "Within 3 days", ar: "خلال 3 أيام" },
    oppettider: null,
    villkor: { sv: "Kräver konto med e-post", en: "Requires an account with email", ar: "يتطلب حسابًا ببريد إلكتروني" },
    epostTips: true,
    kontakt: {
      href: "https://alkoholhjalpen.se/fraga",
      text: { sv: "Skriv till Alkoholhjälpen", en: "Write to Alkoholhjälpen", ar: "راسل Alkoholhjälpen" }
    },
    merInfo: "https://alkoholhjalpen.se"
  },
  {
    // Källa: https://alkoholhjalpen.se/linjen (hämtad 2026-12-02)
    // "Vi som jobbar här har tystnadsplikt och du behöver inte uppge några
    // personuppgifter när du ringer till oss. Vi kan heller inte se ditt telefonnummer."
    // Avvikande tider 22 juni–14 augusti: 11–16 (visas inte i vägvisaren)
    aktor: "Alkoholhjälpen",
    // "Vi erbjuder individuell rådgivning både till dig som vill förändra ditt drickande och till dig som är anhörig"
    beskrivning: { sv: "Stödlinje för dig som dricker och för anhöriga", en: "Support line for people who drink and their families", ar: "خط دعم لمن يشرب الكحول ولأقاربه" },
    malgrupp: ["sjalv", "anhorig"],
    amne: ["alkohol"],
    typ: "telefon",
    anonymitet: "anonymt",
    svarstid: null,
    oppettider: {
      sv: "Mån-tor 11-19, fre 11-16",
      en: "Mon-Thu 11 am-7 pm, Fri 11 am-4 pm",
      ar: "الاثنين–الخميس 11–19، الجمعة 11–16"
    },
    villkor: null,
    epostTips: false,
    kontakt: {
      href: "tel:+4620844448", // 020-84 44 48
      text: { sv: "Ring 020-84 44 48", en: "Call 020-84 44 48", ar: "اتصل بالرقم 020-84 44 48" }
    },
    merInfo: "https://alkoholhjalpen.se/linjen"
  },
  {
    aktor: "1177",
    beskrivning: { sv: "Sjukvårdsrådgivning dygnet runt", en: "Healthcare advice, 24 hours a day", ar: "استشارات صحية على مدار الساعة" },
    malgrupp: ["sjalv", "anhorig"],
    amne: ["alkohol", "narkotika", "lakemedel", "blandat"],
    typ: "telefon",
    anonymitet: "anges-inte",
    svarstid: null,
    oppettider: { sv: "Dygnet runt", en: "24 hours a day", ar: "على مدار الساعة" }, // KONTROLLERA
    villkor: null,
    epostTips: false,
    kontakt: {
      href: "tel:1177",
      text: { sv: "Ring 1177", en: "Call 1177", ar: "اتصل بالرقم 1177" }
    },
    merInfo: "https://www.1177.se/Uppsala-lan/sjukdomar--besvar/beroende-och-skadligt-bruk/"
  },
  /* ---------- Uppsala kommun, Råd- och behandlingsgruppen ----------
     Källa: https://www.uppsala.se/stod-och-omsorg/socialt-stod-till-vuxna/skadligt-bruk-och-beroende/stod-vid-alkohol--drog--eller-spelproblem/rad--och-behandlingsgruppen/
     (hämtad 2026-12-02). Villkor enligt sidan: 21 år eller äldre, folkbokförd i
     Uppsala kommun, egen problematik med alkohol eller droger, eller närstående
     till någon med problematik. "All kontakt är frivillig och kostnadsfri." */
  {
    aktor: "Uppsala kommun",
    beskrivning: {
      sv: "Råd- och behandlingsgruppen, rådgivande samtal",
      en: "Advice and Treatment Group, advice calls",
      ar: "مجموعة الاستشارة والعلاج، مكالمات استشارية"
    },
    malgrupp: ["sjalv", "anhorig"],
    amne: ["alkohol", "narkotika", "blandat"],
    typ: "telefon",
    anonymitet: "anges-inte",
    svarstid: null,
    oppettider: {
      sv: "Mån, tis, tor, fre 8-9, ons 12-13",
      en: "Mon, Tue, Thu, Fri 8-9 am, Wed 12-1 pm",
      ar: "الاثنين والثلاثاء والخميس والجمعة 8–9، الأربعاء 12–13"
    },
    villkor: {
      sv: "Upp till fem rådgivande samtal. Utanför telefontiden kan du lämna ett meddelande, så ringer de upp.",
      en: "Up to five advice calls. Outside phone hours you can leave a message and they will call you back.",
      ar: "حتى خمس مكالمات استشارية. خارج ساعات الاتصال يمكنك ترك رسالة وسيعاودون الاتصال بك."
    },
    epostTips: false,
    kontakt: {
      href: "tel:+46187271470", 
      text: { sv: "Ring 018-727 14 70", en: "Call 018-727 14 70", ar: "اتصل بالرقم 018-727 14 70" }
    },
    merInfo: "https://www.uppsala.se/stod-och-omsorg/socialt-stod-till-vuxna/skadligt-bruk-och-beroende/stod-vid-alkohol--drog--eller-spelproblem/rad--och-behandlingsgruppen/"
  },
  {
    aktor: "Uppsala kommun",
    beskrivning: {
      sv: "Råd- och behandlingsgruppen, e-post",
      en: "Advice and Treatment Group, email",
      ar: "مجموعة الاستشارة والعلاج، البريد الإلكتروني"
    },
    malgrupp: ["sjalv", "anhorig"], // Villkoren nämner även närstående
    amne: ["alkohol", "narkotika", "blandat"],
    typ: "skriftligt",
    anonymitet: "anges-inte",
    svarstid: null,
    oppettider: null,
    villkor: {
      sv: "För dig som är 21 år eller äldre och folkbokförd i Uppsala kommun.",
      en: "For people aged 21 or over who are registered as living in Uppsala municipality.",
      ar: "لمن يبلغ 21 عامًا أو أكثر ومسجل في سجل السكان في بلدية أوبسالا."
    },
    epostTips: true,
    kontakt: {
      href: "mailto:rad-ochbehandlingsgruppen@uppsala.se",
      text: { sv: "Skicka e-post till Uppsala kommun", en: "Email Uppsala municipality", ar: "أرسل بريدًا إلكترونيًا إلى بلدية أوبسالا" }
    },
    merInfo: "https://www.uppsala.se/stod-och-omsorg/socialt-stod-till-vuxna/skadligt-bruk-och-beroende/stod-vid-alkohol--drog--eller-spelproblem/rad--och-behandlingsgruppen/"
  },
  {
    // Gruppen för återfallsprevention 16 nov–11 dec är tidsbunden och visas inte
    aktor: "Uppsala kommun",
    beskrivning: {
      sv: "Råd- och behandlingsgruppen, samtal och grupper. Frivilligt och kostnadsfritt.",
      en: "Advice and Treatment Group, conversations and groups. Voluntary and free of charge.",
      ar: "مجموعة الاستشارة والعلاج، محادثات ومجموعات. طوعي ومجاني."
    },
    malgrupp: ["sjalv", "anhorig"],
    amne: ["alkohol", "narkotika", "blandat"],
    typ: "traffas",
    anonymitet: "anges-inte",
    svarstid: null,
    oppettider: null,
    villkor: {
      sv: "Kontakta gruppen först via telefon eller e-post. För dig som är 21 år eller äldre och folkbokförd i Uppsala kommun.",
      en: "Contact the group first by phone or email. For people aged 21 or over who are registered as living in Uppsala municipality.",
      ar: "تواصل مع المجموعة أولًا عبر الهاتف أو البريد الإلكتروني. لمن يبلغ 21 عامًا أو أكثر ومسجل في سجل السكان في بلدية أوبسالا."
    },
    epostTips: false,
    kontakt: {
      href: "https://www.uppsala.se/stod-och-omsorg/socialt-stod-till-vuxna/skadligt-bruk-och-beroende/stod-vid-alkohol--drog--eller-spelproblem/rad--och-behandlingsgruppen/",
      text: { sv: "Läs om att träffa gruppen", en: "Read about meeting the group", ar: "اقرأ عن لقاء المجموعة" }
    },
    merInfo: "https://www.uppsala.se/stod-och-omsorg/socialt-stod-till-vuxna/skadligt-bruk-och-beroende/stod-vid-alkohol--drog--eller-spelproblem/rad--och-behandlingsgruppen/"
  }
];