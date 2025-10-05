"use strict";

//-------------------------1. osa Ostukorv ------------------------

// ostukorv array
let korv = [];
const korviSisu = document.querySelector(".korv");
const lisaKorviNupud = document.querySelectorAll('[data-action="lisa_korvi"]');

// Lisa toode ostukorvi
lisaKorviNupud.forEach(lisaKorviNupp => {
    lisaKorviNupp.addEventListener('click', () => {
        const toodeInfo = lisaKorviNupp.parentNode;
        const toode = {
            nimi: toodeInfo.querySelector(".toode_nimi").innerText,
            hind: parseFloat(toodeInfo.querySelector(".toode_hind").innerText),
            kogus: 1
        };

        const onKorvis = korv.some(korvArtikkel => korvArtikkel.nimi === toode.nimi);
        if (!onKorvis) {
            korv.push(toode);
            lisaArtikkel(toode, lisaKorviNupp);
            lisaKorviNupp.innerText = 'Ostukorvis';
            lisaKorviNupp.disabled = true;
            arvutaKokku();
        }
    });
});

// Lisab uue rea ostukorvi ja sündmused ainult sellele reale
function lisaArtikkel(toode, lisaKorviNupp) {
    korviSisu.insertAdjacentHTML('beforeend', `
        <div class="korv_artikkel">
          <h3 class="korv_artikkel_nimi">${toode.nimi}</h3>
          <h3 class="korv_artikkel_hind">${toode.hind}</h3>    
          <div class="korv_artikkel_buttons">  
            <button class="btn-small" data-action="vahenda_artikkel">&minus;</button>
            <h3 class="korv_artikkel_kogus">${toode.kogus}</h3>
            <button class="btn btn-small" data-action="suurenda_artikkel">&plus;</button>
            <button class="btn btn-small" data-action="eemalda_artikkel">&times;</button>
          </div>
        </div>
    `);

    const korvArtikkelD = korviSisu.lastElementChild; // uus lisatud rida

    korvArtikkelD.querySelector('[data-action="suurenda_artikkel"]').addEventListener('click', () => {
        suurendaArtikkel(toode, korvArtikkelD);
    });

    korvArtikkelD.querySelector('[data-action="vahenda_artikkel"]').addEventListener('click', () => {
        decreaseItem(toode, korvArtikkelD, lisaKorviNupp);
    });

    korvArtikkelD.querySelector('[data-action="eemalda_artikkel"]').addEventListener('click', () => {
        eemaldaArtikkel(toode, korvArtikkelD, lisaKorviNupp);
    });

    lisaKorviJalus();
}

// suurenda kogust
function suurendaArtikkel(toode, korvArtikkelD) {
    korv.forEach(korvArtikkel => {
        if (korvArtikkel.nimi === toode.nimi) {
            korvArtikkel.kogus++;
            korvArtikkelD.querySelector('.korv_artikkel_kogus').innerText = korvArtikkel.kogus;
        }
    });
    arvutaKokku();
}

// vähenda kogust
function decreaseItem(toode, korvArtikkelD, lisaKorviNupp) {
    korv.forEach(korvArtikkel => {
        if (korvArtikkel.nimi === toode.nimi) {
            if (korvArtikkel.kogus > 1) {
                korvArtikkel.kogus--;
                korvArtikkelD.querySelector('.korv_artikkel_kogus').innerText = korvArtikkel.kogus;
            } else {
                eemaldaArtikkel(toode, korvArtikkelD, lisaKorviNupp);
            }
        }
    });
    arvutaKokku();
}

// eemalda toode
function eemaldaArtikkel(toode, korvArtikkelD, lisaKorviNupp) {
    korvArtikkelD.remove();
    korv = korv.filter(korvArtikkel => korvArtikkel.nimi !== toode.nimi);

    if (lisaKorviNupp) {
        lisaKorviNupp.innerText = 'Lisa ostukorvi';
        lisaKorviNupp.disabled = false;
    }

    if (korv.length === 0) {
        const jalus = document.querySelector('.korv-jalus');
        if (jalus) jalus.remove();
    }

    arvutaKokku();
}

// ostukorvi jalus
function lisaKorviJalus() {
    if (!document.querySelector('.korv-jalus')) {
        korviSisu.insertAdjacentHTML('afterend', `
            <div class="korv-jalus">
                <div class="korv_kokku">Kokku tasuda: <span id="korv_summa">0 €</span></div>
                <button class="btn" data-action="tyhjenda_korv">Tühjenda ostukorv</button>
                <button class="btn" data-action="kassa">Maksma</button>
            </div>
        `);

        document.querySelector('[data-action="tyhjenda_korv"]').addEventListener('click', tuhjendaKorv);
        document.querySelector('[data-action="kassa"]').addEventListener('click', kassa);
    }
}

// tühjenda ostukorv
function tuhjendaKorv() {
    korviSisu.querySelectorAll('.korv_artikkel').forEach(korvArtikkelD => korvArtikkelD.remove());
    korv = [];
    const jalus = document.querySelector('.korv-jalus');
    if (jalus) jalus.remove();
    lisaKorviNupud.forEach(nupp => {
        nupp.innerText = 'Lisa ostukorvi';
        nupp.disabled = false;
    });
    arvutaKokku();
}

// arvuta ostukorvi summa
function arvutaKokku() {
    let summa = 0;
    korv.forEach(toode => {
        summa += toode.hind * toode.kogus;
    });
    const summaElem = document.getElementById("korv_summa");
    if (summaElem) {
        summaElem.innerText = summa.toFixed(2) + " €";
    }
}

// --- Näide kassa funktsioonist ---

function kassa() {
    const summa = document.getElementById("korv_summa").innerText;
    alert(`Kokku tasuda: ${summa}`);

    const taimeriAeg = 60 * 2; // 2 minutit
    const kuva = document.getElementById("time");

    // Kui taimer pole veel käivitatud
    if (!kuva.dataset.timerRunning) {
        alustaTaimer(taimeriAeg, kuva);
        kuva.dataset.timerRunning = "true";
    }
}


//Ülesanne 5.2: lisa funktsioon, mis arvutab ostukorvi summa kokku.


//-------------------------2. osa Taimer ------------------------

//taimer
function alustaTaimer(kestvus, kuva) {
    let start = Date.now();

    const taimerInterval = setInterval(() => {
        let vahe = kestvus - Math.floor((Date.now() - start) / 1000);

        if (vahe < 0) {
            clearInterval(taimerInterval);
            kuva.textContent = "aeg läbi";
            return;
        }

        let minutid = Math.floor(vahe / 60);
        let sekundid = vahe % 60;

        if (minutid < 10) minutid = "0" + minutid;
        if (sekundid < 10) sekundid = "0" + sekundid;

        kuva.textContent = `${minutid}:${sekundid}`;
    }, 1000);
}


//-------------------------3. osa Tarne vorm ------------------------

const form = document.querySelector("form");
const eesnimi = document.getElementById("eesnimi");
const perenimi = document.getElementById("perenimi");
const kinnitus = document.getElementById("kinnitus");
const telefon = document.getElementById("telefon");

// minu kood - Korteri/maja number
const majaNumber = document.getElementById("maja_number");

const errorMessage = document.getElementById("errorMessage");

form.addEventListener("submit", (e) => {
    e.preventDefault();
    const errors = [];

    if (eesnimi.value.trim() === "") {
        errors.push("Sisesta eesnimi")
        } else if (/\d/.test(eesnimi.value)) {
        errors.push("Eesnimi ei tohi sisaldada numbreid");
    }

    if (perenimi.value.trim() === "") {
        errors.push("Sisesta perenimi");
        } else if (/\d/.test(perenimi.value)) {
        errors.push("Perenimi ei tohi sisaldada numbreid");
    }

    if (telefon.value.trim() === "") {
        errors.push("Sisesta telefon");
        } else if (!/^\d{6,}$/.test(telefon.value)) {
        errors.push("Telefoni number peab olema vähemalt 6 numbrit ja sisaldama ainult numbreid");
    }

    if (majaNumber.value.trim() === "") {
        errors.push("Sisesta maja number");
        } else if (!/^\d+[a-zA-Z]?$/.test(majaNumber.value.trim())) {
        errors.push("Korteri number/maja number peab olema number ja võib sisaldada tähte (nt 7a)");
    }

    if (!kinnitus.checked) {
    errors.push("Palun nõustu tingimustega");
}

    if (errors.length > 0) {
        e.preventDefault();
        errorMessage.innerHTML = errors.join(', ');
    }
    else {
        errorMessage.innerHTML = "";

    }

})

// ostukorvi summa arvutamine
function arvutaKokku() {
    let summa = 0;
    korv.forEach(toode => {
        summa += toode.hind * toode.kogus;
    });
    const summaElem = document.getElementById("korv_summa");
    if (summaElem) {
        summaElem.innerText = summa.toFixed(2) + " €";
    }
}

// ostukorvi tühjendamine
function tuhjendaKorv() {
    korviSisu.querySelectorAll('.korv_artikkel').forEach(korvArtikkelD => {
        korvArtikkelD.remove();
    });
    korv = [];
    document.querySelector('.korv-jalus').remove();
    lisaKorviNupud.forEach(lisaOstukorviNupp => {
        lisaOstukorviNupp.innerText = 'Lisa ostukorvi';
        lisaOstukorviNupp.disabled = false;
    });
    arvutaKokku();
}

// --- UUS FUNKTSIOON ---
// arvutab ostukorvi summa kokku ja kuvab selle "Kokku tasuda" reale
function arvutaKokku() {
    let summa = 0;
    korv.forEach(toode => {
        summa += toode.hind * toode.kogus;
    });

    const summaElem = document.getElementById("korv_summa");
    if (summaElem) {
        summaElem.innerText = summa.toFixed(2) + " €";
    }
}
