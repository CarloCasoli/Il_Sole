/*
  © 2026 Carlo Casoli — "The Sun: Observation and Physics"
  License CC BY-NC-ND 4.0: https://creativecommons.org/licenses/by-nc-nd/4.0/deed.en
  Explanatory sheet (EN) for the 3D animation: Random walk of photons in the Sun.
*/
window.SCHEDA_EN = {
  title: "3D Random Walk of the Photon in the Sun",
  subtitle: "Isotropic radiative diffusion over 4π steradians and convective ascent from core to photosphere",
  lead: "Three-dimensional simulation of the random walk of photons generated in the solar core until they emerge from the photosphere.",
  punti: [
    "Radial geometry scaled to the Standard Solar Model (R☉ = 1): thermonuclear core (0 – 0.25 R☉), radiative zone (0.25 – 0.713 R☉), and outer convective zone (0.713 – 1.00 R☉).",
    "Isotropic 3D scattering: at each collision the photon is re-emitted in a direction uniformly distributed over the full 4π steradian solid angle.",
    "Transition at the tachocline (0.713 R☉): beyond this boundary energy transport switches from radiative diffusion to radial convective motion."
  ],
  fisica: [
    "Inside the extremely dense plasma of the core and radiative zone, a gamma-ray photon travels only a microscopic mean free path before being absorbed or scattered by free electrons and atomic nuclei.",
    "Exact spherical isotropy in 3D is achieved by sampling cos(θ) ∈ [-1, 1] and azimuth φ ∈ [0, 2π) uniformly. After N steps of mean length ℓ, the net radial displacement grows only as d ≈ ℓ · √N.",
    "Crossing the entire radiative zone requires tens of billions of scatterings, corresponding to a mean diffusion timescale on the order of 10⁵ years (roughly 170,000 years in modern solar models)."
  ],
  uso: [
    "Drag with the mouse (or one finger) to orbit the Sun in 3D, scroll to zoom, and right-drag to pan.",
    "Use «Auto-rotate» to toggle continuous rotation and «Cutaway» to slice the solar sphere along a meridional plane and inspect the core interior.",
    "«Trail persistence» sets how long trails remain visible independently of step length (at maximum, ∞, trails stay permanently on screen).",
    "«Mean free path (3D units)» scales the step size; «Convection zone speed» controls the radial ascent rate beyond 0.713 R☉."
  ],
  nota: "Step length and collision duration parameters are scaled for educational clarity so that a process taking over a hundred thousand years in reality can be observed within seconds.",
  sections: [
    {
      heading: "1. What the simulation shows",
      body: [
        "This 3D simulation illustrates the path followed by photons produced by thermonuclear fusion reactions in the solar core until they emerge from the photosphere.",
        "The geometry follows the radial proportions of the Standard Solar Model (setting R☉ = 1): the thermonuclear core (0 – 0.25 R☉), the radiative zone (0.25 – 0.713 R☉) bounded by the tachocline, and the outer convective zone (0.713 – 1.00 R☉)."
      ]
    },
    {
      heading: "2. Three-dimensional isotropic scattering (4π steradians)",
      body: [
        "Inside the extremely dense plasma of the core and radiative zone, a gamma-ray photon cannot travel in a straight line: after a microscopic mean free path (on the order of millimeters to centimeters in reality), it is absorbed or scattered by free electrons and atomic nuclei.",
        "At each interaction, the photon is re-emitted in a completely random 3D direction uniformly distributed over the full solid angle of 4π steradians. The simulation reproduces exact spherical isotropy by sampling cos(θ) ∈ [-1, 1] and azimuth φ ∈ [0, 2π) uniformly."
      ]
    },
    {
      heading: "3. From random walk to convective transport",
      body: [
        "In a 3D random walk of N steps of mean length ℓ, the net radial displacement grows only as d ≈ ℓ · √N. Crossing the radiative zone requires tens of billions of scatterings, resulting in a diffusion timescale on the order of 10⁵ years (roughly 170,000 years in modern solar models).",
        "Beyond the tachocline (0.713 R☉), plasma opacity rises enough to choke radiative transfer: the gas becomes convectively unstable and energy is carried upward toward the photosphere by macroscopic convective cells at a much faster radial pace."
      ]
    },
    {
      heading: "4. Interactive controls guide",
      list: [
        "Mouse / Touch: drag to orbit the Sun in 3D, scroll to zoom, and right-drag to pan.",
        "Auto-rotate / Cutaway: toggle continuous rotation and slice the solar sphere along a meridional plane to inspect the core interior.",
        "Trail persistence: sets how long photon trails remain visible independently of the single-step length (at maximum, ∞, trails stay permanently on screen).",
        "Mean free path (3D units): scales the step size; smaller values sharply increase the number of 3D scatterings required to escape the radiative zone.",
        "Convection zone speed: controls the radial step multiplier once a photon crosses the inner boundary at 0.713 R☉."
      ]
    }
  ]
};
