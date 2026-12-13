SCHEDA_EN = String.raw`
%% ↑ First line: do not modify.  Below is the English text of the description, in Markdown:
%%   ## title   **bold**   *italic*   - list   formulas between $...$
%%   Do not use the backtick character.

# Line profile formation and curve of growth

## What the animation shows

This interactive simulation illustrates how an emergent spectral line profile forms in a stellar atmosphere and how its integrated area evolves as the column density of absorbing atoms along the line of sight increases.

In the formal solution of the radiative transfer equation for a uniform slab with source function $S_\nu$ and background continuum intensity $I_c$, the emergent intensity $I_\nu$ at each frequency $\nu$ is:

$$I_\nu = I_c\,e^{-\tau_\nu} + S_\nu\left(1 - e^{-\tau_\nu}\right)$$

where the optical depth $\tau_\nu = \tau_0\,\phi(\nu)/\phi(\nu_0)$ depends on the normalized atomic absorption profile $\phi(\nu)$, described by the **Voigt function** $H(a, v)$ with $v = (\nu - \nu_0)/\Delta\nu_D$. It arises from convolving the Gaussian broadening due to thermal and microturbulent motions (Doppler core of width $\Delta\nu_D$) with the Lorentzian profile produced by radiative and collisional damping (wings governed by the damping parameter $a = \Gamma / (4\pi\Delta\nu_D)$).

The area subtracted from the continuum (or added in emission) defines the **equivalent width**:

$$W_\nu = \int \left(1 - \frac{I_\nu}{I_c}\right) d\nu$$

shown in the main plot as the dashed rectangle sharing the exact area of the line profile. Plotting $\log(W_\nu/\Delta\nu_D)$ against the line-center optical depth $\tau_0 \propto N_l f_{lu}$ yields the **curve of growth**, which spans three distinct regimes:
1. **Linear regime** ($\tau_0 \ll 1$): optically thin line, with $W_\nu \propto N_l$.
2. **Saturated plateau** ($1 \lesssim \tau_0 \lesssim 10^2$): the line core saturates to the limiting depth $1 - S_\nu/I_c$ and $W_\nu$ grows very slowly ($W_\nu \propto \Delta\nu_D\sqrt{\ln \tau_0}$).
3. **Square-root (damping) regime** ($\tau_0 \gg 10^2$): absorption continues in the optically thin Lorentzian wings, scaling as $W_\nu \propto \sqrt{a\,N_l}$.

## Controls and adjustable parameters

- **Top tabs (1, 2, 3)**: switch between *Line profile & source function*, *Doppler core vs damping wings (Voigt)* (on a logarithmic scale), and *Curve of growth*.
- **Scan $N_l$ / Pause $N_l$ scan**: starts or pauses a continuous sweep of line-center optical depth $\tau_0$ to follow the transition across all three regimes on the curve of growth in real time.
- **Reset preset**: restores the default saturated photospheric line parameters.
- **Line-center optical depth $\tau_0$**: adjusts line-center opacity on a logarithmic scale (from $0.05$ to $2000$), proportional to absorber column density $N_l$.
- **Doppler width $\Delta\nu_D$**: sets the thermal and microturbulent width of the Gaussian core.
- **Damping parameter $a$**: controls the strength of the Lorentzian wings (from $0.001$ to $0.50$), set by radiative and collisional damping in the plasma.
- **Source-to-continuum ratio $S_\nu / I_c$**: determines whether the line appears in absorption ($S_\nu < I_c$, typical of the photosphere) or in emission ($S_\nu > I_c$, typical of the chromosphere or limb prominences).
- **Solar line regime / preset**: preset configurations representing weak photospheric lines, saturated lines, strong lines with damping wings (such as Na I D or Mg I b), and chromospheric emission lines.

## Plots and indicators

The upper-left panel displays the emergent profile $I_\nu/I_c$ and equivalent width area $W_\nu$; the upper-right panel compares the Voigt profile on a logarithmic scale against the pure Gaussian core and Lorentzian wings (or plots $\tau_\nu$ relative to the saturation threshold $\tau_\nu = 1$). The lower panel shows the curve of growth with the live operating point and a physical summary of the active regime.

`;  // ← Last line: do not modify.
