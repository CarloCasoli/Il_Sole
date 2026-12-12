SCHEDA_EN = String.raw`
%% ↑ First line: do not modify.  Below is the English text of the description, in Markdown:
%%   ## title   **bold**   *italic*   - list   formulas between $...$
%%   Do not use the backtick character.
%%   English description sheet for the 3D animation: fotoni_sole_3d.html

# 3D model of photon motion in the Core and Radiative Zone

## What the animation shows

The animation simulates in three dimensions the journey of a photon from the core to the surface of the Sun. Photons are born inside the thermonuclear core ($0 - 0.25\,R_\odot$) and proceed by three-dimensional *random walk*: at each collision they change direction isotropically over the full $4\pi$ steradian solid angle and travel a very short distance. In the radiative zone ($0.25 - 0.713\,R_\odot$, bounded by the *tachocline*) the motion is therefore a slow spherical zig-zag diffusion. Beyond the boundary with the convection zone ($0.713 - 1.00\,R_\odot$) the direction becomes predominantly radial with a slight angular drift, like a rising plasma bubble; once past the photosphere the photon continues in a straight line up to a final distance and is removed from the count of active photons. Each photon has a random color so that individual paths can be told apart.

Since the real diffusion times are on the order of over a hundred thousand years (roughly $170\,000$ years in modern solar models) and the real mean free path is on the order of millimeters to centimeters, the simulation is *not to scale*: collisions are enormously compressed and the simulated time is only a statistical indicator. The aim is to show why energy takes so long to cross the radiative zone even though photons travel at the speed of light between scatterings.

## Controls and adjustable parameters

- **Mouse / Touch**: drag to orbit the Sun in 3D, scroll to zoom, and right-drag to pan.

- **Start / Pause**: starts or suspends the simulation.

- **Clear**: clears all tracks and counters and resets the scene.

- **Auto-rotate**: toggles continuous automatic rotation of the 3D model.

- **Cutaway**: slices the Sun along a meridional plane so you can inspect the core interior and 3D diffusion directly.

- **Generation rate**: number of new photons emitted by the core per real second (from 0.2 to 15 per second; initial value 2.5).

- **Simulation speed**: number of steps computed for each photon per frame (from $\times 1$ to $\times 60$; initial value $\times 8$).

- **Trail persistence**: how long photon trails remain visible on screen (from 2 to 120 s; at maximum, $\infty$, trails stay permanently visible), independently of single-step length.

- **Step duration (simulated years)**: minimum–maximum interval (1–5000, initial 200–1500) from which the time associated with each single collision is drawn at random. It affects *only* the mean simulated time in the statistics.

- **Mean free path (3D units)**: minimum–maximum interval (0.2–12, initial 1.0–2.8) of the length of each step in 3D space. Smaller steps sharply increase the number of scatterings required to escape the radiative zone.

- **Convection zone speed**: multiplier (from $\times 2$ to $\times 50$, initial $\times 10$) applied to the step beyond the tachocline ($0.713\,R_\odot$).

- **Maximum simultaneous photons**: cap on the number of simultaneously active photons (from 50 to 2000; initial value 500).

## Counters

The panel displays in real time the active photons, the photons that have escaped the photosphere, the mean simulated escape time, and the total number of 3D segments currently visible.

## Tips for use

Enable the **Cutaway** button and reduce the *Mean free path (3D units)* with a low *Generation rate* to observe the dense scattering inside the core. Increasing the *Convection zone speed*, on the other hand, highlights the sharp transition between internal radiative diffusion and rapid outer convective ascent.

`;  // ← Last line: do not modify.
