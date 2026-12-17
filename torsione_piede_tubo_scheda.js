SCHEDA = String.raw`
%% ↑ Prima riga: non modificare.  Sotto c'è il testo della scheda in Markdown:
%%   ## titolo   **grassetto**   *corsivo*   - elenco   formule tra $...$
%%   Non usare l'accento grave.
%%   Scheda di documentazione (IT) per torsione_piede_tubo.html (Capitolo 5).

# Torsione del Piede, Corrente a Circuito Chiuso & Limite di Stabilità

## Codice cromatico e separazione fisica

Per distinguere senza ambiguità il dominio magnetico da quello elettrico, soprattutto nella regione sommersa sotto la fotosfera, l'animazione adotta un codice cromatico univoco:

- **Verde smeraldo e verde acqua ($ec{B}_\parallel$ e $\vec{B}_\phi$) — Campo Magnetico**: i due tronchi verticali risaliti dalla *tachocline*, le linee elicoidali nell'arco coronale e gli anelli azimutali $B_\phi$ attorno al tubo.
- **Oro ($ec{J}_\parallel$ e $\vec{J}_{\text{rit}} = \sigma\vec{E}$) — Circuito Elettrico**: il vettore della corrente coronale all'apice e il canale diffuso tratteggiato che chiude il circuito elettrico sotto la fotosfera (presente solo in presenza di torsione: si riduce fino a sparire quando $\Phi \to 0$).
- **Rosso ($p^+$) e Blu ($e^-$) — Portatori di carica**: protoni ed elettroni in contro-deriva lungo l'intero circuito chiuso.
- **Magenta ($\vec{F}_{\text{pinch}} = \vec{J}_\parallel \times \vec{B}_\phi$) — Forza magnetica radiale**: forze di schiacciamento verso l'asse del tubo.

## Che cosa mostra l'animazione

L'animazione visualizza in tre dimensioni il meccanismo magnetoidrodinamico (MHD) e cinetico attraverso cui la rotazione di un piede fotosferico (*line-tying*, in senso orario $+\Phi$ o antiorario $-\Phi$) avvolge un arco magnetico coronale, genera una corrente elettrica longitudinale $\vec{J}_\parallel$ in un circuito chiuso neutro e deforma progressivamente il tubo fino alla **soglia critica di stabilità di kink** ($|\Phi_{\text{crit}}| = 2{,}5\pi\text{ rad} = 1{,}25\text{ giri}$):

- **Fascio del campo magnetico originario $\vec{B}$ (verde)**: l'asse centrale, la corona interna e le 4 linee superficiali a $90^\circ$ (dotate di frecce direzionali dal Polo $+$ al Polo $-$) mostrano il campo inizialmente potenziale ($\Phi = 0$) curvarsi progressivamente ad elica, creando i binari magnetici lungo cui vengono accelerate le cariche.
- **Circuito chiuso di cariche ($36\text{ p}^+ + 36\text{ e}^-$)**: per $\Phi = 0$ le particelle oscillano localmente senza deriva netta ($\vec{J}_\parallel = 0$). Quando $\Phi \neq 0$, i **protoni (rossi)** avanzano lentamente nel verso della corrente convenzionale $\vec{J}_\parallel$ mentre gli **elettroni (azzurri)** scorrono più velocemente in direzione opposta ($\vec{J} = n e (\vec{v}_p - \vec{v}_e)$). Le cariche proseguono sotto la fotosfera (visibili in forma attenuata attraverso il filtro fotosferico semitrasparente) completando l'intero anello chiuso.

## Fisica rappresentata

- **Campo azimutale $B_\phi$, effetto *pinch* e sollevamento dell'arco**: la corrente longitudinale $\vec{J}_\parallel$ induce il campo azimutale $B_\phi$ (anelli ciano orientati secondo la regola della mano destra lungo l'intero arco fino alla base di entrambi i piedi e, in forma attenuata, anche attorno al flusso di ritorno sub-fotosferico, che **si infittiscono** con $|\Phi|$). La forza di Lorentz radiale $\vec{F}_{\text{pinch}} = \vec{J}_\parallel \times \vec{B}_\phi$ (frecce magenta centripete, sempre dirette verso l'asse indipendentemente dal segno di $\Phi$) **strizza radialmente la sezione centrale** del tubo (*pinch*), mentre l'aumento della pressione magnetica interna $B_\phi^2 / (2\mu_0)$ **solleva l'apice dell'arco** verso l'alto fino al raggiungimento della soglia critica di Kruskal–Shafranov ($|\Phi_{\text{crit}}| = 2{,}5\pi\text{ rad} = 1{,}25\text{ giri}$).

## Comandi e parametri personalizzabili

- **Torsione Piede $\Phi$ ($-1{,}25 \leftrightarrow +1{,}25$ giri)**: slider bipolare, preset rapidi e pulsanti **↺ −Limite** / **↻ +Limite** per osservare la torsione in entrambi i versi, lo strizzamento/sollevamento dell'arco e l'inversione della corrente $\vec{J}_\parallel$.
- **Inquadrature Rapide & Zoom**: viste su *1. Circuito Completo*, *2. Piede Rotante ($+$)*, *3. Flusso Opposto ($e^-/p^+$)* e *4. Ritorno Sub-Fotosferico*, oltre al tasto **Spazio (Stop & Zoom)**.

`;  // ← Ultima riga: non modificare.
