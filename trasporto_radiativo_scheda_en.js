SCHEDA_EN = String.raw`
%% First line: do not modify. Below is the description in Markdown:
%% ## heading  **bold**  *italic*  - list  math inside $...$
%% Do not use backticks inside the text.
%% Text for Chapter 2 of the book (capitolo2.tex).

# Radiative transfer equation and source function

## What the animation shows

This simulation illustrates the local balance between emission and absorption along a light ray governed by the radiative transfer equation $\mathrm{d}I_\nu / \mathrm{d}s = j_\nu - \alpha_\nu I_\nu$, rewritten in terms of optical depth $\mathrm{d}\tau_\nu = \alpha_\nu\,\mathrm{d}s$ and source function $S_\nu = j_\nu / \alpha_\nu$.

On the left, a radiative wave packet crosses a slab of optical thickness $\Delta\tau_\nu$ showing local emissions ($j_\nu$), absorptions ($\alpha_\nu I_\nu$), and the $\tau_\nu \le 1$ formation layer adjacent to the observer; on the right, profiles of $I_\nu$, $S_\nu$, the Planck function $B_\nu(T)$, and the contribution function $e^{-\tau_\nu}$ are plotted in real time.

## The four selectable regimes

- **1. Uniform slab:** for constant $S_\nu$, the intensity $I_\nu(\Delta\tau_\nu) = I_{\nu,0}e^{-\Delta\tau_\nu} + S_\nu(1 - e^{-\Delta\tau_\nu})$ grows if $I_{\nu,0} < S_\nu$, decays if $I_{\nu,0} > S_\nu$, and remains unchanged in equilibrium ($I_{\nu,0} = S_\nu$).
- **2. Thin vs thick ($\tau_\nu$):** contrasts the optically thin limit ($\Delta\tau_\nu \ll 1$, transparent medium with linear growth) with the optically thick limit ($\Delta\tau_\nu \gg 1$, asymptotic saturation $I_\nu \to S_\nu$).
- **3. Source gradient $S_\nu(\tau_\nu)$:** shows how the emergent intensity $I_\nu(0) = \int_0^\infty S_\nu(\tau_\nu)e^{-\tau_\nu}\,\mathrm{d}\tau_\nu$ predominantly samples layers around $\tau_\nu \approx 1$ (Eddington–Barbier relation), for both an outward-decreasing photospheric gradient and a chromospheric rise.
- **4. LTE vs non-LTE:** compares Local Thermodynamic Equilibrium ($S_\nu = B_\nu(T)$) with the non-LTE regime ($S_\nu = (1 - \varepsilon)J_\nu + \varepsilon B_\nu(T)$), where photon escape near the boundary drives $S_\nu$ below $B_\nu(T)$.

## Controls and customizable parameters

- **Top tabs (1–4):** select the physical regime to inspect.
- **Send wave packet / Auto stream ON–OFF / Reset packets:** control single or continuous propagation of wave packets across the slab.
- **Sliders $\Delta\tau_\nu$, $S_\nu$ (or $B_\nu$), and $I_{\nu,0}$:** adjust slab optical thickness, source strength, and incident intensity.
- **Sub-regime / profile menu:** quickly loads preset physical profiles for each tab.

## Didactic simplifications

Intensities $I_\nu$, $S_\nu$, and $B_\nu$ are expressed in normalized dimensionless units, packet propagation speed is scaled for visual clarity, and the non-LTE case uses a two-stream semi-infinite atmosphere solution.
`;
