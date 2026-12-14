// © 2026 Carlo Casoli — "The Sun: Observation and Physics"
// License CC BY-NC-ND 4.0: https://creativecommons.org/licenses/by-nc-nd/4.0/deed.en
// Documentation sheet (EN) for confinamento_larmor.html (Chapter 5)

window.SCHEDA_EN = {
  titolo: "Magnetic Confinement and Larmor Radii",
  sottotitolo: "Chapter 5 — The magnetic field of the Sun",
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
        "• Camera Presets: '1. Full Tube' (complete arch on the photosphere), '2. Cross-Section & Bundle' (12 mixed channels with 6 green and 6 purple guiding field lines), '3. Proton Focus (p⁺)' and '4. Electron Focus (e⁻)' (close tracking with Larmor ring, radius vector, and tangential velocity arrow v⊥).\n" +
        "• Physical Sliders: real-time adjustment of base Larmor radius (r_L,p), parallel velocity (v∥), packet/wake length, and Slow-Mo time factor."
    }
  ]
};
