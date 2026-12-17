SCHEDA_EN = String.raw`
%% ↑ First line: do not modify.  Below is the English text of the description, in Markdown:
%%   ## title   **bold**   *italic*   - list   formulas between $...$
%%   Do not use the backtick character.
%%   English documentation sheet for torsione_piede_tubo.html (Chapter 5).

# Footpoint Twist, Closed-Loop Current & Stability Limit

## Color Code and Physical Separation

To separate the magnetic domain from the electrical domain without ambiguity—especially beneath the photosphere—the simulation uses a strict color convention:

- **Emerald & Mint-Teal Green ($ec{B}_\parallel$ and $\vec{B}_\phi$) — Magnetic Field**: the two vertical flux tubes risen from the tachocline, the helical coronal field lines, and the azimuthal $B_\phi$ rings wrapping the coronal arch.
- **Gold ($ec{J}_\parallel$ and $\vec{J}_{\text{ret}} = \sigma\vec{E}$) — Electrical Circuit**: the coronal net current vector at the apex and the wide dashed return channel closing the electrical loop beneath the photosphere (present only when twisted: shrinks and vanishes completely as $\Phi \to 0$).
- **Red ($p^+$) and Blue ($e^-$) — Charge Carriers**: counter-drifting protons and electrons circulating around the closed loop.
- **Magenta ($\vec{F}_{\text{pinch}} = \vec{J}_\parallel \times \vec{B}_\phi$) — Radial Pinch Force**: inward Lorentz squeeze toward the tube axis.

## What the animation shows

This 3D simulation illustrates the coupled magnetohydrodynamic (MHD) and kinetic mechanism by which rotating a photospheric footpoint (*line-tying*, clockwise $+\Phi$ or counter-clockwise $-\Phi$) twists a coronal magnetic arch, drives a field-aligned current $\vec{J}_\parallel$ around a closed neutral circuit, and progressively deforms the flux tube up to the **critical kink stability threshold** ($|\Phi_{\text{crit}}| = 5.5\pi\text{ rad} = 1.25\text{ turns}$):

- **Original magnetic field bundle $\vec{B}$ (green)**: the central axis, inner corona, and 4 surface lines at $90^\circ$ (with directional arrowheads from Pole $+$ to Pole $-$) show the initially potential field ($\Phi = 0$) progressively curving into helices that guide and accelerate the charges.
- **Closed-loop charges ($36\text{ p}^+ + 36\text{ e}^-$)**: at $\Phi = 0$, particles jitter locally with zero net drift ($\vec{J}_\parallel = 0$). When $\Phi \neq 0$, **protons (red)** drift slowly along $\vec{J}_\parallel$ while **electrons (cyan-blue)** stream faster in the opposite direction ($\vec{J} = n e (\vec{v}_p - \vec{v}_e)$). Both species continue beneath the photosphere—seen attenuated through the semi-transparent photospheric filter—completing the closed circuit.

## Underlying physics

- **Azimuthal field $B_\phi$, magnetic pinch, and arch lift**: the longitudinal current $\vec{J}_\parallel$ induces the azimuthal field $B_\phi$ (right-hand-rule cyan rings wrapping the entire arch down to both footpoints and, attenuated, around the sub-photospheric return flow, which **pack closer together** with $|\Phi|$). The inward radial Lorentz force $\vec{F}_{\text{pinch}} = \vec{J}_\parallel \times \vec{B}_\phi$ (inward magenta arrows, always pointing toward the tube axis regardless of the sign of $\Phi$) **radially pinches the central cross-section**, while increased internal magnetic pressure $B_\phi^2 / (2\mu_0)$ **lifts the arch apex** upward until the Kruskal–Shafranov critical threshold ($|\Phi_{\text{crit}}| = 5.5\pi\text{ rad} = 1.25\text{ turns}$) is reached.

## Controls and adjustable parameters

- **Footpoint Twist $\Phi$ ($-1.25 \leftrightarrow +1.25$ turns)**: bipolar slider, quick presets, and **↺ −Limit** / **↻ +Limit** buttons to explore both twist directions, tube pinch/lift deformation, and current reversal.
- **Quick Views & Zoom**: presets for *1. Full Loop & Return*, *2. Rotating Foot ($+$)*, *3. Counter-Flow ($e^-/p^+$)*, and *4. Sub-Photospheric Blob*, plus **Spacebar (Stop & Zoom)**.

`;  // ← Ultima riga: non modificare.
