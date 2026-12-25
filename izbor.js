"use strict";

const dugmad = document.querySelectorAll("button[data-cena]");
const iznos = document.querySelector("output");

function izracunajCenu() {
    let zbir = 0;
    for (const dugme of dugmad) {
        if (dugme.getAttribute("aria-pressed") === "true") {
            zbir += Number(dugme.dataset.cena);
        }
    }
    iznos.textContent = zbir.toLocaleString("sr-RS") + " RSD";
}

for (const dugme of dugmad) {
    const naziv = dugme.parentElement.querySelector("h3").textContent;
    dugme.setAttribute("aria-label", naziv + " " + dugme.textContent.trim().replace("+", ""));
    dugme.addEventListener("click", function () {
        const izabrano = dugme.getAttribute("aria-pressed") === "true";
        dugme.setAttribute("aria-pressed", String(!izabrano));
        dugme.querySelector("span").textContent = izabrano ? "+" : "−";
        izracunajCenu();
    });
}
