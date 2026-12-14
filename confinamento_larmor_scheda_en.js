SCHEDA_EN = String.raw`
%% ↑ First line: do not modify.  Below is the English text of the description, in Markdown:
%%   ## title   **bold**   *italic*   - list   formulas between $...$
%%   Do not use the backtick character.
%%   English documentation sheet for confinamento_larmor.html (Chapter 5).

# Magnetic confinement and Larmor radii

## What the animation shows

The animation visualizes in three dimensions how plasma inside a solar prominence remains magnetically confined within a coronal arch (*flux tube*) through the decomposition of charged-particle motion under the Lorentz force: $\vec{F} = q\,(\vec{v} \times \vec{B})$.

The simulation bridges the macroscopic scale of a coronal magnetic arch — anchored to the photosphere at both footpoints of opposite polarity (initiation cross-section on the left, $l = 0$, and entry cross-section on the right, $l = 1$) — with the microscopic scale of the helical trajectories of $6$ protons ($p^+$) and $6$ electrons ($e^-$) traveling along $12$ mixed guiding field lines inside the bundle.

## Underlying physics

- **Motion decomposition**: particle velocity splits into a field-aligned component ($v_\parallel$), responsible for uniform translation along the arch from the left photospheric footpoint to the opposite footpoint, and a perpendicular component ($v_\perp$), producing uniform circular gyration around the guiding-center field line (*guiding center*).

- **Larmor radius and mass-ratio scaling**: balancing centripetal and Lorentz forces gives $r_L = m\,v_\perp / (|q|\,B)$. For equal perpendicular kinetic energy $W_\perp = \frac{1}{2}\,m\,v_\perp^2$, the ratio between proton and electron gyroradii is $r_{L,p} / r_{L,e} = \sqrt{m_p / m_e} \approx 42.8$. The interface lets you toggle between the educational scale ($6 : 1$) and the true physical ratio ($42.8 : 1$).

- **Opposite chirality ($\sigma_q$)**: looking along $\vec{B}$ (from the positive footpoint on the left toward the negative footpoint on the right), protons ($q = +e > 0$, $\sigma_q = -1$) gyrate clockwise along left-handed helices around the green guide lines, whereas electrons ($q = -e < 0$, $\sigma_q = +1$) gyrate counter-clockwise at cyclotron frequency $\Omega_e \approx 1836\,\Omega_p$ along tightly wound right-handed helices around the purple guide lines.

- **Test-particle regime and plasma diamagnetism**: in a self-consistent plasma, both gyration currents circulate in the same conventional direction, generating a magnetic dipole moment $\vec{\mu} = -(W_\perp / B)\,\hat{b}$ antiparallel to $\vec{B}$ (*plasma diamagnetism*), while net parallel currents $J_\parallel$ produce the helical *twist* of the flux tube.

## Controls and adjustable parameters

- **Left Mouse Button (Rotate / Pan)**: toggles between 3D orbital rotation and lateral translation (*Pan*) along the arch; alternatively, use right-drag, Shift + drag, or the **WASD** / **Arrow** keys.

- **Quick Views & Zoom**: four camera presets — *1. Full Tube*, *2. Cross-Section & Bundle*, *3. Proton Focus ($p^+$)*, and *4. Electron Focus ($e^-$)* — paired with a continuous logarithmic zoom slider (up to $8000\times$).

- **Packet / Tail Length**: adjusts the span of the helical particle packets along the arch (from $35\%$ to $92\%$ of the arch length).

- **Base Larmor Radius ($r_{L,p}$)**: scales the transverse amplitude of the cyclotron helices.

- **Parallel Velocity ($v_\parallel$ / Pitch)**: adjusts the helical pitch along the magnetic field lines.

- **Time Speed (Slow-Mo)**: pauses or slows down time evolution ($0.02\times$, $0.25\times$, $1.00\times$) to inspect the instantaneous direction of the tangential velocity vector $\vec{v}_\perp$.

- **Radii Scale ($r_{L,p} : r_{L,e}$)**: switches between the didactic ratio ($6 : 1$) and the true physical ratio ($42.8 : 1$).

- **Visual toggles**: hides the photosphere for a pure black background, toggles the Larmor circle with radius vector $r_L$ and tangential arrow $\vec{v}_\perp$, or displays the isolated $\vec{B}$ vector above the apex of the arch.

## Tips for use

Start from *1. Full Tube* to inspect the twisted flux rope anchored to both photospheric sunspots, then switch to *2. Cross-Section & Bundle* to view the $12$ mixed channels ($6\,p^+ + 6\,e^-$). Finally, select *3. Proton Focus* and *4. Electron Focus* at $0.02\times$ speed to compare their opposite handedness around $\vec{B}$.

`;  // ← Last line: do not modify.
