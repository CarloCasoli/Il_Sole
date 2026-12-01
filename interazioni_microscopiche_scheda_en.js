SCHEDA_EN = String.raw`
%% First line: do not modify. Below is the description in Markdown:
%% ## heading  **bold**  *italic*  - list  math inside $...$
%% Do not use backticks inside the text.
%% Text for Chapter 2 (§ 2.7 and Deep Dive 2.5) of the book (capitolo2.tex).

# Microscopic interactions between radiation and matter

## What the animation shows

This simulation compares the four fundamental microscopic mechanisms through which electromagnetic radiation interacts with atoms, ions, and free electrons in the solar plasma: **bound–bound** transitions (spectral lines), **bound–free / free–bound** processes (ionization and recombination above the $E_{\mathrm{ion}} = 13.6\text{ eV}$ threshold), **free–free** interactions (*Bremsstrahlung* and inverse *Bremsstrahlung* in the Coulomb field of an ion $Z^+$), and **scattering** (Thomson, Rayleigh, and Compton).

On the right, the spectral panel builds up the resulting continuum and line features in real time.

## The four selectable regimes

- **1. Bound–bound (Spectral lines):** the bound electron absorbs the photon only when $h\nu$ falls within the resonance band $\Delta E \pm \delta E$ ($10.20\text{ eV}$ for $E_1 \to E_2$ and $12.10\text{ eV}$ for $E_1 \to E_3$), subsequently re-emitting isotropically and carving an absorption line into the continuum.
- **2. Bound–free / Free–bound (Ionization and recombination):** in photoionization ($h\nu \ge 13.6\text{ eV}$) the photon is absorbed, freeing the electron with kinetic energy $E_k = h\nu - E_{\mathrm{ion}}$; in recombination ($E > 13.6\text{ eV}$) a free electron is captured and emits a continuum photon.
- **3. Free–free (Bremsstrahlung and inverse):** a free electron deflected by the Coulomb field of an ion $Z^+$ emits or absorbs photons over a continuous energy range with no threshold.
- **4. Scattering (Thomson, Rayleigh, Compton):** in *Thomson* scattering a free electron scatters achromatically (constant $\sigma$); in *Rayleigh* scattering a bound electron scatters with $\sigma \propto \nu^4$; in *Compton* scattering the photon transfers part of its energy to the recoiling target electron.

## Controls and customizable parameters

- **Top tabs (1–4):** select the microscopic interaction mechanism.
- **Fire photon / Fire electron:** triggers a single microscopic event with the current settings.
- **Auto stream ON/OFF and Clear spectrum:** toggles continuous automatic firing and resets the accumulated spectral histogram.
- **Energy slider and Process/regime menu:** adjust the incident photon or electron energy and switch between sub-regimes.

## Didactic simplifications

Atomic sizes, wave packets, decay times ($\sim 10^{-8}\text{ s}$), resonance bandwidth ($\pm 0.08\text{ eV}$), and energy scales (including the Compton shift factor) are scaled so that kinematics, thresholds, and spectral profiles remain clearly visible.
`;
