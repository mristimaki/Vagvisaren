/* ---------- Tillstånd och data ---------- */
const state = { lang: "sv", step: 1, view: "steg", vem: null, vad: null, kontakt: null };
const steps = {
    1: { fraga: "fraga1", falt: "vem", val: ["sjalv", "anhorig", "veta_mer"] },
    2: { fraga: "fraga2", falt: "vad", val: ["alkohol", "narkotika", "lakemedel", "blandat", "vet_inte"] },
    3: { fraga: "fraga3", falt: "kontakt", val: ["skriftligt", "telefon", "traffas", "vet_inte"] }
}
const wizard = document.getElementById("vagvisare");

/* ---------- Hämta text på rätt språk ---------- */
function t(nyckel, ersattning = {}) {
    let text = texts[state.lang][nyckel] ?? texts.sv[nyckel] ?? nyckel;
    for (const [namn, varde] of Object.entries(ersattning)) {
        text = text.replace(`{${namn}}`, varde);
    }
    return text;
}

/* ---------- Ritar ett steg ---------- */
function renderStep(flyttaFokus = true) {
    const steg = steps[state.step];
    const forstaSteget = state.step === 1;

    // Valknappar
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
                <button type="button" data-action="back">${t("tillbaka")}</button>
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

/* ---------- Ritar resultat ---------- */
function renderResults() {
    console.log("Valen:", state);
}

/* ---------- Ritar förstå beroende ---------- */
function renderForsta() {
    console.log("Förstå beroende");
}

function choose(varde) {
    const falt = steps[state.step].falt;
    state[falt] = varde;

    if (varde === "veta_mer") {
        renderForsta();
        return;
    }

    if (state.step < 3) {
        state.step++;
        renderStep();
        return;
    }

    renderResults();
}

function goBack() {
    if (state.view === "resultat") {
        state.view = "steg";
    } else if (state.step > 1) {
        state.step--;
    }
    renderStep();
}

function restart() {
    state.vem = null;
    state.vad = null;
    state.kontakt = null;
    state.step = 1;
    state.view = "steg";
    renderStep();
}

/* ---------- Klick i vägvisaren ---------- */
wizard.addEventListener("click", (e) => {
    const knapp = e.target.closest("button");
    if (!knapp) return;

    if (knapp.dataset.value) choose(knapp.dataset.value);
    if (knapp.dataset.action === "back") goBack();
    if (knapp.dataset.action === "restart") restart();
});

/* ---------- Start ---------- */
renderStep(false);