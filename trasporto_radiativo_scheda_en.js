SCHEDA_EN = String.raw`
%% ↑ First line: do not modify. Below is the card text in Markdown:
%% ## heading  **bold**  *italic*  - list  formulas inside $...$
%% Do not use backticks.
%% Text for Chapter 2 of the book (capitolo2.tex).

# Radiative transfer equation and source function

## What the animation shows

The simulation illustrates the local balance between emission and absorption along a ray governed by the radiative transfer equation $\mathrm{d}I_\nu / \mathrm{d}s = j_\nu - \alpha_\nu I_\nu$, rewritten in terms of optical depth $\mathrm{d}\tau_\nu = \alpha_\nu\,\mathrm{d}s$ and source function $S_\nu = j_\nu / \alpha_\nu$.

- **Simulation and synchronized plots:** in the top-left panel a wave packet crosses the medium showing emission ($j_\nu$) and absorption ($\alpha_\nu I_\nu$) events while modulating wave amplitude and visual frequency; on the right, spatial profiles are plotted for $I_\nu$, $S_\nu$, the escape weight $e^{-\tau_\nu}$ and, in stratified regimes, normalized temperature $T/T_{\mathrm{ref}}$ and the Planck function $B_\nu(T)$.
- **Frequency and local spectrum:** the bottom-left panel displays the characteristic frequency $\nu$ synced with the packet together with the local spectrum $I(\nu)$, paired with the physical summary and solar regimes in the bottom-right panel.

## The three selectable regimes

- **1. Uniform slab:** with constant opacity $\alpha_\nu$ and source function $S_\nu$ across a geometric thickness $\Delta s$, the optical depth is $\Delta\tau_\nu = \alpha_\nu\,\Delta s$ and intensity follows $I_\nu(\Delta\tau_\nu) = I_{\nu,0}e^{-\Delta\tau_\nu} + S_\nu(1 - e^{-\Delta\tau_\nu})$. The selector compares amplification ($I_{\nu,0} < S_\nu$), attenuation ($I_{\nu,0} > S_\nu$), radiative equilibrium ($I_{\nu,0} = S_\nu$), optically thin ($\Delta\tau_\nu = 0.20 \ll 1$), formation threshold ($\Delta\tau_\nu = 1.00$) and optically thick ($\Delta\tau_\nu = 5.00 \gg 1$) regimes, plus $\gamma$-ray to far-infrared (FIR) processing in a cold cloud.
- **2. Interior -> chromosphere:** extends the path across the solar stratification from the sub-photospheric interior ($\sim 8200\text{ K}$) through the photosphere down to the temperature minimum ($\sim 4300\text{ K}$) and up into the chromosphere ($\sim 6400\text{ K}$). Under Local Thermodynamic Equilibrium (LTE), $S_\nu(s) = B_\nu(T(s))$, so the chromospheric temperature rise also lifts the source function.
- **3. LTE vs non-LTE:** keeps the same *Interior -> Photosphere -> Chromosphere* path and Planck curve $B_\nu(T(s))$ as the second tab, but replaces the profile selector with the collisional coupling slider $\varepsilon = C_{ul}/(C_{ul}+A_{ul})$ in $S_\nu(s) = (1 - \varepsilon)J_\nu(s) + \varepsilon B_\nu(T(s))$. In the dense interior collisions keep $S_\nu \approx B_\nu(T)$, whereas toward the outer photosphere and chromosphere, where density drops and photons escape, small $\varepsilon$ detaches $S_\nu(s)$ below $B_\nu(T(s))$ (as in the cores of $\mathrm{H}\alpha$ and Ca II H&K).

## Controls and customizable parameters

- **Top tabs (1-3):** select the physical regime to inspect.
- **Send wave packet / Reset packets:** launch a new wave packet along the ray or clear the display.
- **Sliders for $\alpha_\nu$, $\Delta s$, $S_\nu$ (or $B_\nu$) and $I_{\nu,0}$:** adjust local opacity, geometric thickness, source function (with a green realistic reference marker) and incident intensity.
- **Sub-regime / profile menu and $\varepsilon$ slider:** set preset profiles in the first two regimes or control collisional coupling in the non-LTE regime.

## Didactic simplifications

Intensities $I_\nu$, $S_\nu$ and $B_\nu$ are expressed in normalized dimensionless units, packet propagation speed is scaled to make spatial evolution clear, and non-LTE decoupling is modeled via a phenomenological parameterization of collisional coupling and photon escape across the stratified profile.
`;
