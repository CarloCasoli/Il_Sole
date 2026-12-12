/*
  © 2026 Carlo Casoli — "Il Sole: Osservazione e Fisica"
  Licenza CC BY-NC-ND 4.0: https://creativecommons.org/licenses/by-nc-nd/4.0/deed.it
  Scheda esplicativa (IT) per l'animazione 3D: Cammino casuale dei fotoni nel Sole.
*/
window.SCHEDA_IT = {
  title: "Cammino casuale 3D del fotone nel Sole",
  subtitle: "Diffusione radiativa isotropa su 4π steradianti e risalita convettiva dal nucleo alla fotosfera",
  sections: [
    {
      heading: "1. Cosa mostra la simulazione",
      body: [
        "L'animazione rappresenta in tre dimensioni il percorso compiuto dai fotoni generati dalle reazioni di fusione termonucleare nel nucleo solare fino alla loro emersione dalla fotosfera.",
        "La geometria rispetta le proporzioni radiali del Modello Solare Standard (posto R☉ = 1): il nucleo termonucleare (0 – 0,25 R☉), la zona radiativa (0,25 – 0,713 R☉) separata dalla tachocline, e la zona convettiva esterna (0,713 – 1,00 R☉)."
      ]
    },
    {
      heading: "2. La diffusione isotropa tridimensionale (4π steradianti)",
      body: [
        "Nel plasma densissimo del nucleo e della zona radiativa, un fotone gamma non viaggia in linea retta: dopo un cammino libero medio microscopico (dell'ordine del millimetro o del centimetro nella realtà), viene assorbito o diffuso da elettroni liberi e nuclei atomici.",
        "Ad ogni interazione il fotone viene riemesso in una direzione completamente casuale nello spazio tridimensionale, distribuita uniformemente sull'angolo solido intero di 4π steradianti. La simulazione riproduce esattamente questa isotropia sferica estraendo uniformemente cos(θ) ∈ [-1, 1] e l'azimut φ ∈ [0, 2π)."
      ]
    },
    {
      heading: "3. Dal cammino casuale al trasporto convettivo",
      body: [
        "In un moto browniano tridimensionale di N passi di lunghezza media ℓ, la distanza netta percorsa dal centro cresce solo come d ≈ ℓ · √N. Per coprire il raggio della zona radiativa sono necessari decine di miliardi di urti, corrispondenti a un tempo medio di diffusione dell'ordine di 10⁵ anni (circa 170.000 anni nei modelli solari moderni).",
        "Oltre la tachocline (0,713 R☉), l'opacità del plasma aumenta al punto da rendere inefficiente il trasporto radiativo: il gas diventa convettivamente instabile e l'energia risale verso la fotosfera tramite celle convettive macroscopiche, con un avanzamento radiale molto più rapido."
      ]
    },
    {
      heading: "4. Guida ai controlli interattivi",
      list: [
        "Mouse / Touch: trascina per ruotare la sfera solare in 3D, usa la rotella per lo zoom e il tasto destro per spostare l'inquadratura.",
        "Ruota / Sezione: attiva o ferma la rotazione automatica e taglia il Sole sul piano meridiano per osservare l'interno del nucleo.",
        "Durata visibilità tratto: regola la persistenza delle scie indipendentemente dalla lunghezza del singolo passo (a fondo scala, ∞, le tracce restano permanentemente in scena).",
        "Lunghezza tratto 3D: simula l'effetto del cammino libero medio; riducendolo aumenta drasticamente il numero di urti necessari per emergere dalla zona radiativa.",
        "Velocità zona convettiva: controlla il fattore di accelerazione radiale una volta superato il confine interno a 0,713 R☉."
      ]
    }
  ]
};
if (!window.SCHEDA) window.SCHEDA = window.SCHEDA_IT;
