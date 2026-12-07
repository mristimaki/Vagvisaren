/* ---------- Tillstånd och data ---------- */
// view: "steg", "resultat" eller "forsta"
const state = { lang: "sv", step: 1, view: "steg", vem: null, vad: null, kontakt: null };

// Stegen som data: fråga, fält i state där valet sparas, och valen
const steps = {
    1: { fraga: "fraga1", falt: "vem", val: ["sjalv", "anhorig", "veta_mer"] },
    2: { fraga: "fraga2", falt: "vad", val: ["alkohol", "narkotika", "lakemedel", "blandat", "vet_inte"] },
    3: { fraga: "fraga3", falt: "kontakt", val: ["skriftligt", "telefon", "traffas", "vet_inte"] }
};
const wizard = document.getElementById("vagvisare");

/* ---------- Hämta text på rätt språk ---------- */
// Från texts.js. Faller tillbaka på svenska om en översättning saknas
function t(nyckel, ersattning = {}) {
    let text = texts[state.lang][nyckel] ?? texts.sv[nyckel] ?? nyckel;
    for (const [namn, varde] of Object.entries(ersattning)) {
        text = text.replace(`{${namn}}`, varde);
    }
    return text;
}

// Från data.js, där texterna har formen { sv, en, ar }
function L(falt) {
    if (!falt) return null;
    return falt[state.lang] ?? falt.sv;
}

/* ---------- Ritar ett steg ---------- */
function renderStep(flyttaFokus = true) {
    const steg = steps[state.step];
    const forstaSteget = state.step === 1;

    // Valknappar: riktiga <button> fungerar med tangentbord och skärmläsare (K2)
    const knappar = steg.val.map(v =>
        `<button type="button" class="btn-choice" data-value="${v}">${t("val_" + v)}</button>`
    ).join("");

    // Stegindikatorn: de klara delarna får is-done
    const indikator = [1, 2, 3].map(n =>
        `<span class="${n <= state.step ? "is-done" : ""}"></span>`
    ).join("");

    wizard.innerHTML = `
        ${!forstaSteget ? `
            <div class="wizard-nav">
                <button type="button" data-action="back">${ikoner.tillbaka} ${t("tillbaka")}</button>
                <button type="button" data-action="restart">${t("borjaOm")}</button>
            </div>
        ` : ""}

        ${forstaSteget ? `
            <h1 id="vagvisare-rubrik" class="text-rubrik-stor" tabindex="-1">${t("introRubrik")}</h1>
            <p class="text-brodtext">${t("introText")}</p>
        ` : ""}

        <p>${t("steg", { n: state.step })}</p>
        <div class="steps" aria-hidden="true">${indikator}</div>

        ${forstaSteget
            ? `<h2 class="text-rubrik-fraga">${t(steg.fraga)}</h2>`
            : `<h1 id="vagvisare-rubrik" class="text-rubrik-fraga" tabindex="-1">${t(steg.fraga)}</h1>`
        }

        ${knappar}
    `;

    // Sidtitel och fokus (K7, K5)
    document.title = forstaSteget ? t("pageTitle") : t("titelSteg", { n: state.step });
    if (flyttaFokus) {
        document.getElementById("vagvisare-rubrik").focus();
    }
}

/* ---------- Ritar ett kort för en kontaktväg ---------- */
// kompakt = true används under "Andra sätt att få stöd"
function renderCard(a, kompakt = false) {
    // Anonymitet: tre nivåer, samma som i Figma (K1)
    const anonym = {
        "anonymt": t("anonymt"),
        "pahittat-namn": t("pahittatNamn"),
        "anges-inte": t("anonymSaknas", { aktor: a.aktor })
    }[a.anonymitet];
    
    // Ikon för anonymitet: sköld, eller info när den inte anges
    const anonymIkon = a.anonymitet === "anges-inte" ? ikoner.info : ikoner.anonym;

    // Extern länk: pil ↗ plus dold text för skärmläsare (K8)
    const extern = a.kontakt.href.startsWith("http");
    const kontaktLank = `
        <a href="${a.kontakt.href}">${L(a.kontakt.text)}${extern
        ? ` <span aria-hidden="true">↗</span><span class="visually-hidden">${t("externLank")}</span>`
        : ""}</a>`;

    // Kompakt kort: bara det viktigaste, ljust kort inuti "Andra sätt"
    if (kompakt) {
        return `
            <li class="card card-compact">
                <h3 class="text-kortrubrik">${a.aktor}</h3>
                <p>${L(a.beskrivning)}</p>
                <p class="anonym-rad">${anonymIkon} <span>${anonym}</span></p>
                ${kontaktLank}
            </li>`;
    }

    // Stort kort. Svarstid visas bara för skriftlig kontakt
    return `
        <li class="card card-result">
            <h2 class="text-kortrubrik">${a.aktor}</h2>
            <p>${L(a.beskrivning)}</p>
            <p class="badges">
                <span class="badge">${ikoner[a.typ]} ${t("typ_" + a.typ)}</span>
            </p>
            <p class="anonym-rad">${anonymIkon} <span>${anonym}</span></p>
            ${a.svarstid ? `<p>${t("svar")} ${L(a.svarstid)}</p>`
              : a.typ === "skriftligt" ? `<p>${t("svarstidSaknas")}</p>` : ""}
            ${a.oppettider ? `<p>${t("oppet")} ${L(a.oppettider)}</p>` : ""}
            ${a.villkor ? `<p>${L(a.villkor)}</p>` : ""}
            ${a.epostTips ? `<p>${t("epostTips")}</p>` : ""}
            <p>${kontaktLank}</p>
            <p><a href="${a.merInfo}">${t("merOm", { aktor: a.aktor })} <span aria-hidden="true">↗</span><span class="visually-hidden">${t("externLank")}</span></a></p>
        </li>`;
}

/* ---------- Ritar resultat ---------- */
function renderResults(flyttaFokus = true) {
    state.view = "resultat";

    // Matchning: målgrupp från steg 1, ämne från steg 2 ("Vet inte" hoppar över ämnet)
    let matchar = actors.filter(a =>
        a.malgrupp.includes(state.vem) &&
        (state.vad === "vet_inte" || a.amne.includes(state.vad))
    );

    // Om inget passar visas allt, så att resultatet aldrig blir tomt
    const ingetPassar = matchar.length === 0;
    if (ingetPassar) matchar = actors;

    // Kontaktsättet från steg 3 visas först, resten under "Andra sätt"
    const forst = state.kontakt === "vet_inte"
        ? matchar
        : matchar.filter(a => a.typ === state.kontakt);
    const andra = matchar.filter(a => !forst.includes(a));

    // "Andra sätt": en utfällbar grupp per kontaktsätt som har träffar.
    // <details> och <summary> fungerar med tangentbord och skärmläsare utan extra JavaScript (K2)
    const andraGrupper = ["skriftligt", "telefon", "traffas"]
        .map(typ => {
            const iTyp = andra.filter(a => a.typ === typ);
            if (iTyp.length === 0) return "";
            return `
                <details class="andra-grupp">
                    <summary>${t("val_" + typ)} (${iTyp.length})</summary>
                    <ul class="result-list">${iTyp.map(a => renderCard(a, true)).join("")}</ul>
                </details>`;
        })
        .join("");

    wizard.innerHTML = `
        <div class="wizard-nav">
            <button type="button" data-action="back">${ikoner.tillbaka} ${t("tillbaka")}</button>
            <button type="button" data-action="restart">${t("borjaOm")}</button>
        </div>

        <h1 id="vagvisare-rubrik" class="text-rubrik-stor" tabindex="-1">${t("resultatRubrik_" + state.vem)}</h1>
        <p class="text-brodtext">${t("duValde")} ${t("val_" + state.vem)} · ${t("val_" + state.vad)} · ${t("val_" + state.kontakt)}</p>
        ${ingetPassar ? `<p>${t("inget")}</p>` : ""}

        <ul class="result-list">${forst.map(a => renderCard(a)).join("")}</ul>

        ${andraGrupper ? `
            <section class="card card-result andra-satt" aria-labelledby="andra-rubrik">
                <h2 id="andra-rubrik" class="text-rubrik-fraga">${t("andraSatt")}</h2>
                ${andraGrupper}
            </section>
        ` : ""}
    `;

    // Sidtitel och fokus (K7, K5)
    document.title = t("titelResultat");
    if (flyttaFokus) {
        document.getElementById("vagvisare-rubrik").focus();
    }
}

/* ---------- Ritar förstå beroende ---------- */
function renderForsta(flyttaFokus = true) {
    state.view = "forsta";

    // Länkar till källor som granskats i analysen
    const lankar = [
        { href: "https://alkoholhjalpen.se/fakta", text: "forstaLankFakta" },
        { href: "https://www.1177.se/Uppsala-lan/sjukdomar--besvar/beroende-och-skadligt-bruk/", text: "forstaLank1177" },
        { href: "https://alkoholhjalpen.se/program", text: "forstaLankProgram" },
        { href: "https://alkoholhjalpen.se/anhorigstodet", text: "forstaLankAnhorig" }
    ].map(l => `
        <li><a href="${l.href}">${t(l.text)} <span aria-hidden="true">↗</span><span class="visually-hidden">${t("externLank")}</span></a></li>
    `).join("");

    wizard.innerHTML = `
        <div class="wizard-nav">
            <button type="button" data-action="back">${ikoner.tillbaka} ${t("tillbaka")}</button>
        </div>

        <h1 id="vagvisare-rubrik" class="text-rubrik-stor" tabindex="-1">${t("forstaRubrik")}</h1>
        <p class="text-brodtext">${t("forstaIntro")}</p>
        <ul class="forsta-lankar">${lankar}</ul>

        <button type="button" class="btn-choice" data-action="restart">${t("forstaTillVagvisaren")}</button>
    `;

    // Sidtitel och fokus (K7, K5)
    document.title = t("titelForsta");
    if (flyttaFokus) {
        document.getElementById("vagvisare-rubrik").focus();
    }
}

// Ritar den vy som visas just nu
function render(flyttaFokus = true) {
    if (state.view === "resultat") renderResults(flyttaFokus);
    else if (state.view === "forsta") renderForsta(flyttaFokus);
    else renderStep(flyttaFokus);
}

// Fyller i ikoner i index.html (data-ikon="namn")
document.querySelectorAll("[data-ikon]").forEach(el => {
    el.innerHTML = ikoner[el.dataset.ikon] ?? "";
});

/* ---------- Användarens val ---------- */
// Språkbyte (K10): lang och dir på <html>, fasta texter och vägvisaren
function setLanguage(lang) {
    state.lang = lang;
    try { sessionStorage.setItem("lang", lang); } catch (e) {} // bara under besöket (K3)

    // Skärmläsaren byter uttal, och layouten speglas på arabiska
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

    // Markera aktuellt språk
    document.querySelectorAll("[data-lang]").forEach(knapp => {
        if (knapp.dataset.lang === lang) knapp.setAttribute("aria-current", "true");
        else knapp.removeAttribute("aria-current");
    });
    document.querySelector(".lang-switch").setAttribute("aria-label", t("langLabel"));

    // Byt alla fasta texter som har data-text
    document.querySelectorAll("[data-text]").forEach(el => {
        el.textContent = t(el.dataset.text);
    });

    // Rita om vägvisaren utan att flytta fokus (fokus stannar på språkknappen)
    render(false);
}

function choose(varde) {
    // Spara valet i rätt fält: vem, vad eller kontakt
    const falt = steps[state.step].falt;
    state[falt] = varde;

    // "Jag vill bara veta mer" hoppar över stegen
    if (varde === "veta_mer") {
        renderForsta();
        return;
    }

    // Steg 1 och 2: gå vidare. Steg 3: visa resultatet
    if (state.step < 3) {
        state.step++;
        renderStep();
        return;
    }

    renderResults();
}

// Från resultatet eller Förstå beroende: tillbaka till senaste steget.
// Annars: ett steg bakåt
function goBack() {
    if (state.view !== "steg") {
        state.view = "steg";
    } else if (state.step > 1) {
        state.step--;
    }
    renderStep();
}

// Tömmer alla val och börjar om från steg 1
function restart() {
    state.vem = null;
    state.vad = null;
    state.kontakt = null;
    state.step = 1;
    state.view = "steg";
    renderStep();
}

// Snabbutgång (K12): töm det som sparats och byt sida.
// replace() gör att bakåtknappen inte leder tillbaka hit
const EXIT_URL = "https://www.smhi.se";

function quickExit() {
    try { sessionStorage.clear(); } catch (e) {} // try: lagringen kan vara spärrad i vissa webbläsare
    window.location.replace(EXIT_URL);
}

/* ---------- Klick i vägvisaren ---------- */
// En lyssnare för hela vägvisaren, fungerar även för knappar som ritas om
wizard.addEventListener("click", (e) => {
    const knapp = e.target.closest("button");
    if (!knapp) return;

    if (knapp.dataset.value) choose(knapp.dataset.value);
    if (knapp.dataset.action === "back") goBack();
    if (knapp.dataset.action === "restart") restart();
});

/* ---------- Språkval ---------- */
document.querySelectorAll("[data-lang]").forEach(knapp => {
    knapp.addEventListener("click", () => setLanguage(knapp.dataset.lang));
});

/* ---------- Snabbutgång: knappen och den dolda länken ---------- */
document.querySelectorAll("[data-quick-exit]").forEach(lank => {
    lank.addEventListener("click", (e) => {
        e.preventDefault();
        quickExit();
    });
});

/* ---------- Snabbutgång: Shift tre gånger inom 5 sekunder ---------- */
let antalShift = 0;
let shiftTimer;

document.addEventListener("keydown", (e) => {
    if (e.key !== "Shift" || e.repeat) return; // bara Shift, och inte när den hålls nere

    antalShift++;
    if (antalShift === 1) {
        // Första trycket startar 5 sekunders nedräkning
        shiftTimer = setTimeout(() => {antalShift = 0; }, 5000);
    }
    if (antalShift >= 3) {
        clearTimeout(shiftTimer);
        quickExit();
    }
});

/* ---------- Chattkortet: skriv anonymt leder till vägvisaren (PT-02) ---------- */
document.getElementById("skriv-lank").addEventListener("click", (e) => {
    e.preventDefault();
    restart(); // börjar om från steg 1 och flyttar fokus dit

    // Visar var man hamnat: ramen tas bort och läggs till igen,
    // så att animationen startar om även vid flera klick
    wizard.classList.remove("highlight");
    void wizard.offsetWidth;
    wizard.classList.add("highlight");
    setTimeout(() => wizard.classList.remove("highlight"), 2000);
});

/* ---------- Kortet Förstå beroende ---------- */
document.getElementById("forsta-kort").addEventListener("click", (e) => {
    e.preventDefault();
    renderForsta();
    window.scrollTo(0, 0); // visa sidan uppifrån
});

/* ---------- Start ---------- */
let startSprak = "sv";
try { startSprak = sessionStorage.getItem("lang") || "sv"; } catch (e) {}
setLanguage(startSprak);