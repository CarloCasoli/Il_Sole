// © 2026 Carlo Casoli — "The Sun: Observation and Physics"
// License CC BY-NC-ND 4.0: https://creativecommons.org/licenses/by-nc-nd/4.0/deed.en
// Documentation sheet (EN) for confinamento_larmor.html (Chapter 5)

(function () {
  const SCHEDA_EN = {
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
          "• 3D Navigation: left-drag to orbit, right-drag / Shift + drag / WASD keys or 'Pan' button to translate along the arch, scroll wheel or pinch gesture for continuous zoom.\n" +
          "• Camera Presets: '1. Full Flux Tube' (complete arch on the photosphere), '2. Bundle (6p⁺ + 6e⁻)' (12 mixed channels with 6 green and 6 purple guiding field lines), '3. Proton (p⁺)' and '4. Electron (e⁻)' (close tracking with Larmor ring, radius vector, and tangential velocity arrow v⊥).\n" +
          "• Physical Sliders: real-time adjustment of base Larmor radius (r_L,p), parallel velocity (v∥), packet/wake length, and Slow-Mo time factor."
      }
    ]
  };

  function creaModaleEN(data) {
    if (document.getElementById("scheda-fisica-modal-en")) return;

    const overlay = document.createElement("div");
    overlay.id = "scheda-fisica-modal-en";
    overlay.style.cssText =
      "position:fixed;inset:0;z-index:100;display:none;align-items:center;justify-content:center;" +
      "background:rgba(2,6,15,0.82);backdrop-filter:blur(8px);padding:20px;";

    const box = document.createElement("div");
    box.style.cssText =
      "max-width:740px;width:100%;max-height:85vh;overflow-y:auto;background:#0b1120;" +
      "border:1px solid rgba(148,163,184,0.35);border-radius:14px;padding:24px 28px;" +
      "color:#f1f5f9;box-shadow:0 20px 50px rgba(0,0,0,0.75);line-height:1.62;";

    const bodyHtml = data.sezioni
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

    box.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;border-bottom:1px solid rgba(148,163,184,0.22);padding-bottom:12px;margin-bottom:16px;">' +
      '  <div>' +
      '    <div style="font-size:12px;color:#38bdf8;font-weight:700;text-transform:uppercase;letter-spacing:0.05em;">' + data.sottotitolo + '</div>' +
      '    <h2 style="font-size:20px;color:#fff;margin-top:4px;">' + data.titolo + '</h2>' +
      '  </div>' +
      '  <button id="scheda-en-close-btn" style="background:#dc2626;color:#fff;border:none;padding:6px 12px;border-radius:8px;cursor:pointer;font-size:12px;font-weight:700;">' + data.chiudi + '</button>' +
      '</div>' +
      '<div style="font-size:14px;color:#cbd5e1;">' + bodyHtml + '</div>';

    overlay.appendChild(box);
    document.body.appendChild(overlay);

    document.getElementById("scheda-en-close-btn").addEventListener("click", function () {
      overlay.style.display = "none";
    });
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) overlay.style.display = "none";
    });

    window.apriSchedaEN = function () {
      overlay.style.display = "flex";
    };
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => creaModaleEN(SCHEDA_EN));
  } else {
    creaModaleEN(SCHEDA_EN);
  }
})();
