SCHEDA_EN = String.raw`
%% ↑ First line: do not modify.  Below is the English text of the description, in Markdown:
%%   ## title   **bold**   *italic*   - list   formulas between $...$
%%   Do not use the backtick character.
%%   English documentation sheet for dinamica_tubo_flusso.html (Chapter 5).

# Plasma Dynamics in a Flux Tube (Emergence, Larmor Gyration & Equilibrium)

## What the animation shows

The animation visualizes in three dimensions the full dynamical cycle of plasma confined inside a twisted coronal magnetic arch (*flux tube*), following its evolution from photospheric emergence to quasi-neutral equilibrium at the apex:

- **Phase 1 — Slow emergence along both columns**: twin bundles of $12$ charged particles each ($6$ protons $p^+$ and $6$ electrons $e^-$ intermixed), accompanied by neutral hydrogen atoms $H^0$, rise from both photospheric footpoints of opposite magnetic polarity (Left Column, Pole $+$, $l = 0$ and Right Column, Pole $-$, $l = 1$). The upward axial force $\vec{F}_\parallel$ decelerates progressively during ascent until vanishing at the apex.
- **Phase 2 — Quasi-neutral equilibrium, neutrals $H^0$ & External forces**: at the summit of the arch, protons and electrons remain confined and **co-localized within the same compact spheroidal volume** (local quasi-neutrality via Debye shielding / ambipolar field), together with neutral $H^0$ atoms collisionally coupled to the bundle, agitated by thermal motion $T$ and subject to external axial imbalances ($\Delta P$ across the footpoints and wave push $F_2$).

## Underlying physics

- **Transverse confinement and Larmor gyration**: under the Lorentz force $\vec{F}_L = q\,(\vec{v}_\perp \times \vec{B})$, each charged particle spirals around its guiding magnetic field line with gyroradius $r_L = m\,v_\perp / (|q|\,B) \propto \sqrt{T}$. Looking along $\vec{B}$, protons ($q > 0$) gyrate clockwise around the green guide lines, while electrons ($q < 0$) gyrate counter-clockwise around the purple guide lines, with a toggle between the didactic ratio ($6 : 1$) and the true physical ratio ($\sqrt{m_p/m_e} \approx 42.8 : 1$).

- **Neutral $H^0$ atoms and collisional coupling**: neutral hydrogen atoms ($q = 0$) neither feel the Lorentz force nor experience magnetic gyration around $\vec{B}$, but stay grouped with the charged bundle through collisions and drag with protons $p^+$, flashing briefly on collisions while following the bundle motion and thermal jitter.

- **Vertical deceleration during emergence (Phase 1)**: as the magnetic arch emerges buoyantly, the net field-aligned force $\vec{F}_\parallel$ drives the plasma upward while decaying progressively until hydrostatic and magnetic equilibrium is reached ($\vec{F}_\parallel \to 0$).

- **Compact quasi-neutral equilibrium and thermal agitation (Phase 2)**: with zero axial imbalance ($F_1 = F_2 = 0$), the center of mass of the spheroidal packet remains stationary at the apex while all $12$ charged particles and $H^0$ neutrals jitter according to temperature $T$. Applying **Force 1 ($\Delta P$)** or **Force 2 ($F_2$)** drives a net bulk flow along the arch tracked by the camera.

- **Resultant force vector $\vec{F}_{\text{ris}}$**: on one sample proton and one sample electron, a 3D gold arrow displays in real time the vector sum $\vec{F}_{\text{ris}} = q(\vec{v}_\perp \times \vec{B}) + \vec{F}_{\text{est},\parallel}$, perpendicular to $\vec{B}$ at equilibrium and tilted along $\pm\vec{B}$ under axial forcing.

## Controls and adjustable parameters

- **Stop & Zoom on 12-Particle Bundle (Spacebar or dedicated button)**: immediately pauses time and smoothly zooms the camera onto the particle bundle to inspect particle arrangement, $H^0$ neutrals, Larmor helices, and force vectors; pressing again resumes motion.
- **Phase 1 Column Tracking**: follow the slow ascent starting from **Col. L (Pole $+$)**, **Col. R (Pole $-$)**, or view the **Full Arch**.
- **Quick Views & Zoom**: presets for *1. Full Tube*, *2. Plasma Sphere (6+6)*, *3. Proton Focus ($p^+$)*, and *4. Electron Focus ($e^-$)*, plus logarithmic zoom up to $8000\times$.
- **Plasma Temperature $T$**: simultaneously scales Larmor gyroradius $r_L \propto \sqrt{T}$ and parallel thermal jitter amplitude.
- **Force 1 ($\Delta P$) and Force 2 ($F_2$)**: independent bipolar sliders ($-100\% \leftrightarrow +100\%$, with $F_2$ weighted at $50\%$) to drive a net bulk flow automatically followed by the camera.
- **Neutral Atoms $H^0$ (collisional drag)**: toggles unmagnetized neutral atoms dragged by proton collisions inside the bundle.

`;  // ← Ultima riga: non modificare.
