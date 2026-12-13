SCHEDA_EN = String.raw`
%% ↑ First line: do not modify.  Below is the English text of the description, in Markdown:
%%   ## title   **bold**   *italic*   - list   formulas between $...$
%%   Do not use the backtick character.

# 3D model of Debye shielding and electrostatic drag

## What the animation shows

The animation represents in three dimensions an open region of ionized plasma composed of $N$ protons (red spheres, charge $+e$) and $N$ electrons (blue spheres, charge $-e$), along a horizontal dashed reference axis with fixed metric ticks. At the center of focus is a **target electron** (bright white-cyan core with dual orbital rings) surrounded by its local **Debye sphere** of radius $\lambda_D$:

$$\lambda_D = \sqrt{\frac{\varepsilon_0 k_B T_e}{n_e e^2}}$$

Under thermal equilibrium, thermal agitation tends to disperse the particles, while the Coulomb force maintains a local statistical cloud around the ionized electron. Protons passing within the radius $\lambda_D$ experience electrostatic attraction and deflection (highlighted by orange force vectors) that partially screens the central negative charge, leaving the plasma quasi-neutral on scales larger than $\lambda_D$.

When activating the **External Accelerating Force**, an applied electric field along the horizontal axis directly accelerates the light electrons to the right. Because protons have a much larger mass (in reality $m_p \approx 1836\,m_e$), they do not respond immediately to the external push; the forward displacement of the electron cloud creates a local charge separation that **electrostatically pulls the protons along**, forcing them to follow the electrons in a collective motion (*ambipolar drag*).

## Controls and adjustable parameters

- **Pause / Start**: suspends or resumes the dynamical integration of the particles.
- **Clear**: restores the initial quasi-neutral positions and turns off the external field.
- **Apply External Accelerating Force**: toggles the directional push on the electrons along the reference axis, displaying the yellow force vector on the target electron.
- **External Force (E-field)**: adjusts the strength of the acceleration applied to electrons (from $0\%$ to $100\%$).
- **Debye Length ($\lambda_D$)**: changes the radius of the local electrostatic screening sphere and the range of the screened Yukawa-Debye potential.
- **Plasma Particles (N pairs)**: number of electron–proton pairs in the simulated region.
- **Thermal Agitation ($T$)**: controls random thermal motion; higher temperatures increase thermal agitation relative to electrostatic binding.
- **Proton / Electron Inertia**: simulated mass ratio $m_p / m_e$ (scaled down from the real $1836$ value so the initial electron surge and subsequent proton pull remain clearly visible).

## Counters and 3D view

The panel displays in real time the count of electrons and protons inside the $\lambda_D$ sphere, the net residual charge inside the sphere, the relative displacement between the electron and proton centers of mass, and the active physical regime. Dragging with the mouse or finger rotates the 3D camera and zooms into the Debye sphere.

`;  // ← Last line: do not modify.
