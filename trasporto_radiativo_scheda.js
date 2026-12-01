SCHEDA = String.raw`
%% ↑ Prima riga: non modificare. Sotto c'è il testo della scheda in Markdown:
%% ## titolo  **grassetto**  *corsivo*  - elenco  formule tra $...$
%% Non usare l'accento grave.
%% Testo per il Capitolo 2 del libro (capitolo2.tex).

# Equazione del trasporto radiativo e funzione sorgente

## Che cosa mostra l'animazione

La simulazione illustra il bilancio locale tra emissione e assorbimento lungo un raggio luminoso governato dall'equazione del trasporto radiativo $\mathrm{d}I_\nu / \mathrm{d}s = j_\nu - \alpha_\nu I_\nu$, riscritta rispetto alla profondità ottica $\mathrm{d}\tau_\nu = \alpha_\nu\,\mathrm{d}s$ e alla funzione sorgente $S_\nu = j_\nu / \alpha_\nu$.

A sinistra un pacchetto radiativo attraversa uno strato di spessore ottico $\Delta\tau_\nu$ mostrando emissioni locali ($j_\nu$), assorbimenti ($\alpha_\nu I_\nu$) e la fascia $\tau_\nu \le 1$ adiacente all'osservatore; a destra vengono tracciati i profili di $I_\nu$, $S_\nu$, della funzione di Planck $B_\nu(T)$ e della funzione contributo $e^{-\tau_\nu}$.

## I quattro regimi selezionabili

- **1. Strato uniforme:** con $S_\nu$ costante, l'intensità $I_\nu(\Delta\tau_\nu) = I_{\nu,0}e^{-\Delta\tau_\nu} + S_\nu(1 - e^{-\Delta\tau_\nu})$ cresce se $I_{\nu,0} < S_\nu$, decresce se $I_{\nu,0} > S_\nu$ e resta invariata in equilibrio ($I_{\nu,0} = S_\nu$).
- **2. Sottile vs spesso ($\tau_\nu$):** confronta il regime otticamente sottile ($\Delta\tau_\nu \ll 1$, mezzo trasparente con crescita lineare) con quello otticamente spesso ($\Delta\tau_\nu \gg 1$, saturazione asintotica $I_\nu \to S_\nu$).
- **3. Gradiente $S_\nu(\tau_\nu)$:** mostra come l'intensità emergente $I_\nu(0) = \int_0^\infty S_\nu(\tau_\nu)e^{-\tau_\nu}\,\mathrm{d}\tau_\nu$ campioni soprattutto gli strati intorno a $\tau_\nu \approx 1$ (approssimazione di Eddington–Barbier), sia con gradiente fotosferico decrescente sia con risalita cromosferica.
- **4. ETL vs non-ETL:** confronta il caso di Equilibrio Termodinamico Locale ($S_\nu = B_\nu(T)$) con il regime non-ETL ($S_\nu = (1 - \varepsilon)J_\nu + \varepsilon B_\nu(T)$), in cui la fuga dei fotoni vicino al bordo fa scendere $S_\nu$ al di sotto di $B_\nu(T)$.

## Comandi e parametri personalizzabili

- **Schede in alto (1–4):** selezionano il regime fisico da analizzare.
- **Lancia pacchetto radiativo / Flusso ON–OFF / Azzera pacchetti:** controllano l'invio singolo o continuo dei pacchetti lungo il raggio.
- **Cursori $\Delta\tau_\nu$, $S_\nu$ (o $B_\nu$) e $I_{\nu,0}$:** regolano spessore ottico dello strato, intensità della sorgente e radiazione incidente.
- **Menu Sottoregime / profilo:** imposta rapidamente profili predefiniti per ciascuna scheda.

## Semplificazioni didattiche

Le intensità $I_\nu$, $S_\nu$ e $B_\nu$ sono espresse in unità adimensionali normalizzate, la velocità di propagazione dei pacchetti è scalata per rendere visibile l'evoluzione spaziale e il caso non-ETL adotta un modello a due flussi in strato semi-infinito.
`;
