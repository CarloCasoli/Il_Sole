// © 2026 Carlo Casoli — "Il Sole: Osservazione e Fisica"
// Licenza CC BY-NC-ND 4.0: https://creativecommons.org/licenses/by-nc-nd/4.0/deed.it
// Scheda di documentazione bilingue (IT / EN) per confinamento_larmor.html (Capitolo 5)

(function () {
  const SCHEDA_DATA = {
    it: {
      titolo: "Confinamento Magnetico e Raggi di Larmor",
      sottotitolo: "Capitolo 5 — Il campo magnetico del Sole",
      chiudi: "Chiudi scheda",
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
            "• Viste rapide: '1. Tubo Intero' (arco completo sulla fotosfera), '2. Fascio (6p⁺ + 6e⁻)' (sezione interna con 6 linee guida verdi e 6 viola), '3. Protone (p⁺)' e '4. Elettrone (e⁻)' (inseguimento ravvicinato con cerchio di Larmor, raggio vettore e freccia tangenziale v⊥).\n" +
            "• Cursori fisici: regolazione in tempo reale del raggio di Larmor base (r_L,p), della velocità parallela (v∥), della lunghezza del pacchetto/coda e del fattore Slow-Mo."
        }
      ]
    },
    en: {
      titolo: "Magnetic Confinement and Larmor Radii",
      sottotitolo: "Chapter 5 — The magnetic field of the Sun",
      chiudi: "Close sheet",
      sezioni: [
        {
          intestazione: "1. Physical Objective",
          testo:
            "To illustrate in three dimensions how plasma inside a solar prominence remains magnetically confined within a coronal flux tube through the decomposition of charged-particle motion under the Lorentz force: F⃗ = q (v⃗ × B⃗). The simulation bridges the macroscopic scale of a magnetic arch anchored at both photospheric footpoints with the microscopic helical trajectories of protons (p⁺) and electrons (e⁻) gyrating around their respective magnetic field lines."
        },
        {
          intestazione: "2. Underlying Physics",
          testo:
            "• Motion decomposition: particle velocity splits into a field-aligned component (v∥), driving uniform translation along the arch from the injection footpoint to the opposite photospheric footpoint, and a perpendicular component (v⊥), producing uniform circular gyration around the guiding-center field line.\n" +
            "• Larmor radius and mass-ratio scaling: balancing centripetal and Lorentz forces gives r_L = m·v⊥ / (|q|·B). For equal perpendicular kinetic energy W⊥ = ½ m v⊥², the ratio between proton and electron gyroradii is r_L,p / r_L,e = √(m_p / m_e) ≈ 42.8. Users can switch between the educational scale (6 : 1) and the true physical ratio (42.8 : 1).\n" +
            "• Opposite chirality (σ_q): looking along B⃗ (from the left positive polarity to the right negative polarity), protons (q = +e) gyrate clockwise along left-handed helices, whereas electrons (q = −e) gyrate counter-clockwise at cyclotron frequency Ω_e ≈ 1836 Ω_p along tightly wound right-handed helices.\n" +
            "• Test-particle regime and plasma diamagnetism: in a self-consistent plasma, both gyration currents circulate in the same conventional direction, generating a magnetic dipole moment μ⃗ = −(W⊥ / B) b̂ antiparallel to B⃗ (plasma diamagnetism), while net parallel currents J∥ introduce flux-rope twist."
        },
        {
          intestazione: "3. Interactive Controls Guide",
          testo:
            "• 3D Navigation: left-drag to orbit, right-drag / Shift + drag / WASD keys or 'Sposta (Pan)' button to pan along the arch, scroll wheel or pinch gesture for continuous zoom.\n" +
            "• Camera Presets: '1. Full Flux Tube' (complete arch on the photosphere), '2. Bundle (6p⁺ + 6e⁻)' (12 mixed channels with 6 green and 6 purple guiding field lines), '3. Proton (p⁺)' and '4. Electron (e⁻)' (close tracking with Larmor ring, radius vector, and tangential velocity arrow v⊥).\n" +
            "• Physical Sliders: real-time adjustment of base Larmor radius (r_L,p), parallel velocity (v∥), packet/wake length, and Slow-Mo time factor."
        }
      ]
    }
  };

  function getLang() {
    const htmlLang = (document.documentElement.lang || "").toLowerCase();
    const urlLang = new URLSearchParams(window.location.search).get("lang");
    if (urlLang && urlLang.toLowerCase().startsWith("en")) return "en";
    if (htmlLang.startsWith("en")) return "en";
    return "it";
  }

  function creaModaleScheda() {
    if (document.getElementById("scheda-fisica-modal")) return;

    const overlay = document.createElement("div");
    overlay.id = "scheda-fisica-modal";
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:100;display:none;align-items:center;justify-content:center;" +
      "background:rgba(2,6,15,0.82);backdrop-filter:blur(8px);padding:20px;";

    const box = document.createElement("div");
    box.style.cssText =
      "max-width:740px;width:100%;max-height:85vh;overflow-y:auto;background:#0b1120;" +
      "border:1px solid rgba(148,163,184,0.35);border-radius:14px;padding:24px 28px;" +
      "color:#f1f5f9;box-shadow:0 20px 50px rgba(0,0,0,0.75);line-height:1.62;";

    box.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid rgba(148,163,184,0.22);padding-bottom:12px;margin-bottom:16px;">' +
      '  <div>' +
      '    <div id="scheda-sub" style="font-size:12px;color:#38bdf8;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;"></div>' +
      '    <h2 id="scheda-title" style="font-size:20px;color:#fff;margin-top:4px;"></h2>' +
      '  </div>' +
      '  <div style="display:flex;gap:8px;align-items:center;">' +
      '    <button id="scheda-lang-btn" style="background:#1e293b;color:#cbd5e1;border:1px solid rgba(148,163,184,0.35);padding:5px 10px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:600;">IT / EN</button>' +
      '    <button id="scheda-close-btn" style="background:#dc2626;color:#fff;border:none;padding:6px 12px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:700;"></button>' +
      '  </div>' +
      '</div>' +
      '<div id="scheda-body" style="font-size:14px;color:#cbd5e1;"></div>';

    overlay.appendChild(box);
    document.body.appendChild(overlay);

    let currentLang = getLang();

    function renderScheda(lang) {
      currentLang = lang;
      const d = SCHEDA_DATA[lang] || SCHEDA_DATA.it;
      document.getElementById("scheda-sub").textContent = d.sottotitolo;
      document.getElementById("scheda-title").textContent = d.titolo;
      document.getElementById("scheda-close-btn").textContent = d.chiudi;
      const body = document.getElementById("scheda-body");
      body.innerHTML = d.sezioni
        .map(
          (s) =>
            '<div style="margin-bottom:16px;">' +
            '  <h3 style="font-size:15.5px;color:#6ee7b7;margin-bottom:6px;">' +
            s.intestazione +
            "</h3>" +
            '  <p style="white-space:pre-line;">' +
            s.testo +
            "</p>" +
            "</div>"
        )
        .join("");
    }

    document.getElementById("scheda-lang-btn").addEventListener("click", function () {
      renderScheda(currentLang === "it" ? "en" : "it");
    });

    document.getElementById("scheda-close-btn").addEventListener("click", function () {
      overlay.style.display = "none";
    });

    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) overlay.style.display = "none";
    });

    window.apriScheda = function (forcedLang) {
      renderScheda(forcedLang || getLang());
      overlay.style.display = "flex";
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", creaModaleScheda);
  } else {
    creaModaleScheda();
  }
})();
