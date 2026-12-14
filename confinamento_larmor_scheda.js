// © 2026 Carlo Casoli — "Il Sole: Osservazione e Fisica"
// Licenza CC BY-NC-ND 4.0: https://creativecommons.org/licenses/by-nc-nd/4.0/deed.it
// Scheda di documentazione (IT) per confinamento_larmor.html (Capitolo 5)

window.SCHEDA = {
  titolo: "Confinamento Magnetico e Raggi di Larmor",
  sottotitolo: "Capitolo 5 — Il campo magnetico del Sole",
  sezioni: [
    {
      intestazione: "1. Obiettivo fisico",
      testo:
        "Visualizzare in tre dimensioni come il plasma di una protuberanza solare resti confinato all’interno di un arco magnetico (tubo di flusso) attraverso la scomposizione del moto delle singole particelle cariche sotto l’azione della forza di Lorentz: F⃗ = q (v⃗ × B⃗). La simulazione collega la scala macroscopica dell’arco coronale (ancorato alla fotosfera ai due piedi di polarità opposta) con la scala microscopica delle traiettorie elicoidali di protoni (p⁺) ed elettroni (e⁻) attorno alle rispettive linee di forza."
    },
    {
      intestazione: "2. Fisica rappresentata",
      testo:
        "• Scomposizione del moto: la velocità si divide in una componente parallela al campo magnetico (v∥), responsabile della traslazione uniforme lungo l’arco dalla sezione fotosferica di partenza fino al rientro nel piede opposto, e in una componente perpendicolare (v⊥), che produce un moto circolare uniforme attorno alla linea guida (centro di guida).\n" +
        "• Raggio di Larmor e rapporto di scala: dall’equilibrio tra forza centripeta e forza di Lorentz segue r_L = m·v⊥ / (|q|·B). A parità di energia cinetica trasversale W⊥ = ½ m v⊥², il rapporto tra i raggi di Larmor di protone ed elettrone vale r_L,p / r_L,e = √(m_p / m_e) ≈ 42,8. È possibile alternare la scala didattica (6 : 1) con il rapporto fisico reale (42,8 : 1).\n" +
        "• Chiralità opposta (σ_q): guardando nel verso di B⃗ (dal polo positivo a sinistra verso quello negativo a destra), i protoni (q = +e) ruotano in senso orario formando eliche sinistrorse, mentre gli elettroni (q = −e) ruotano in senso antiorario a frequenza ciclotronica Ω_e ≈ 1836 Ω_p formando eliche destrorse.\n" +
        "• Particella di prova e diamagnetismo: nel plasma reale le micro-correnti di girazione circolano nello stesso verso convenzionale generando un momento di dipolo magnetico μ⃗ = −(W⊥ / B) b̂ opposto a B⃗ (diamagnetismo del plasma), mentre correnti longitudinali nette J∥ producono la torsione elicoidale (twist) del tubo di flusso."
    },
    {
      intestazione: "3. Guida ai comandi interattivi",
      testo:
        "• Navigazione 3D: trascinamento sinistro per ruotare, tasto destro / Shift + trascinamento / tasti WASD o pulsante 'Sposta (Pan)' per traslare lungo l’arco, rotella o pinch per lo zoom continuo.\n" +
        "• Viste rapide: '1. Tubo Intero' (arco completo sulla fotosfera), '2. Sezione & Fascio' (sezione interna con 6 linee guida verdi e 6 viola), '3. Focus Protone (p⁺)' e '4. Focus Elettrone (e⁻)' (inseguimento ravvicinato con cerchio di Larmor, raggio vettore e freccia tangenziale v⊥).\n" +
        "• Cursori fisici: regolazione in tempo reale del raggio di Larmor base (r_L,p), della velocità parallela (v∥), della lunghezza del pacchetto/coda e del fattore Slow-Mo."
    }
  ]
};
