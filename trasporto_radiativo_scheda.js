SCHEDA = String.raw`
%% ↑ Prima riga: non modificare. Sotto c'è il testo della scheda in Markdown:
%% ## titolo  **grassetto**  *corsivo*  - elenco  formule tra $...$
%% Non usare l'accento grave.
%% Testo per il Capitolo 2 del libro (capitolo2.tex).

# Equazione del trasporto radiativo e funzione sorgente

## Che cosa mostra l'animazione

La simulazione illustra il bilancio locale tra emissione e assorbimento lungo un raggio luminoso governato dall'equazione del trasporto radiativo $\mathrm{d}I_\nu / \mathrm{d}s = j_\nu - \alpha_\nu I_\nu$, riscritta in termini di profondità ottica $\mathrm{d}\tau_\nu = \alpha_\nu\,\mathrm{d}s$ e di funzione sorgente $S_\nu = j_\nu / \alpha_\nu$.

- **Simulazione e grafici sincronizzati:** nel riquadro superiore sinistro un pacchetto radiativo attraversa il mezzo mostrando gli eventi di emissione ($j_\nu$) e assorbimento ($\alpha_\nu I_\nu$) e modulando ampiezza e frequenza visiva dell'onda; a destra vengono tracciati i profili lungo il cammino di $I_\nu$, $S_\nu$, del peso di fuga $e^{-\tau_\nu}$ e, nei regimi stratificati, della temperatura normalizzata $T/T_{\mathrm{ref}}$ e della funzione di Planck $B_\nu(T)$.
- **Frequenza e spettro locale:** nel riquadro inferiore sinistro vengono mostrate l'evoluzione della frequenza caratteristica $\nu$ sincronizzata con il pacchetto e la curva dello spettro locale $I(\nu)$, affiancate dalla sintesi fisica e dai regimi solari nel riquadro inferiore destro.

## I tre regimi selezionabili

- **1. Strato uniforme:** con opacità $\alpha_\nu$ e funzione sorgente $S_\nu$ costanti su uno spessore geometrico $\Delta s$, la profondità ottica vale $\Delta\tau_\nu = \alpha_\nu\,\Delta s$ e l'intensità segue la legge $I_\nu(\Delta\tau_\nu) = I_{\nu,0}e^{-\Delta\tau_\nu} + S_\nu(1 - e^{-\Delta\tau_\nu})$. Il menu permette di confrontare amplificazione ($I_{\nu,0} < S_\nu$), attenuazione ($I_{\nu,0} > S_\nu$), equilibrio radiativo ($I_{\nu,0} = S_\nu$), i regimi otticamente sottile ($\Delta\tau_\nu = 0{,}20 \ll 1$), di soglia ($\Delta\tau_\nu = 1{,}00$) e otticamente spesso ($\Delta\tau_\nu = 5{,}00 \gg 1$), oltre alla degradazione dai raggi $\gamma$ al lontano infrarosso (FIR) in una nube fredda.
- **2. Interno -> cromosfera:** estende il cammino attraverso la stratificazione solare dall'interno sub-fotosferico ($\sim 8200\text{ K}$) alla fotosfera fino al minimo termico ($\sim 4300\text{ K}$) e alla risalita cromosferica ($\sim 6400\text{ K}$). In Equilibrio Termodinamico Locale (ETL) vale $S_\nu(s) = B_\nu(T(s))$, così l'aumento di temperatura nella cromosfera fa risalire anche la funzione sorgente.
- **3. ETL vs non-ETL:** mantiene lo stesso percorso *Interno -> Fotosfera -> Cromosfera* e la stessa curva di Planck $B_\nu(T(s))$ del secondo pulsante, ma introduce il cursore dell'accoppiamento collisionale $\varepsilon = C_{ul}/(C_{ul}+A_{ul})$ in $S_\nu(s) = (1 - \varepsilon)J_\nu(s) + \varepsilon B_\nu(T(s))$. Nell'interno denso le collisioni mantengono $S_\nu \approx B_\nu(T)$, mentre verso la fotosfera esterna e la cromosfera, dove la densità cala e i fotoni fuggono, un piccolo $\varepsilon$ stacca $S_\nu(s)$ sotto $B_\nu(T(s))$ (come nei nuclei delle righe $\mathrm{H}\alpha$ e Ca II H&K).

## Comandi e parametri personalizzabili

- **Schede in alto (1-3):** selezionano il regime fisico da analizzare.
- **Lancia pacchetto radiativo / Azzera pacchetti:** inviano un nuovo pacchetto lungo il raggio o ripuliscono la scena.
- **Cursori $\alpha_\nu$, $\Delta s$, $S_\nu$ (o $B_\nu$) e $I_{\nu,0}$:** regolano opacità locale, spessore geometrico, funzione sorgente (con indicatore verde di riferimento realistico) e intensità incidente.
- **Menu Sottoregime / profilo e cursore $\varepsilon$:** impostano i profili predefiniti nei primi due regimi oppure controllano l'accoppiamento collisionale nel regime non-ETL.

## Semplificazioni didattiche

Le intensità $I_\nu$, $S_\nu$ e $B_\nu$ sono espresse in unità adimensionali normalizzate, la velocità di propagazione dei pacchetti è scalata per rendere visibile l'evoluzione spaziale e il distacco non-ETL è modellato tramite una parametrizzazione fenomenologica dell'accoppiamento collisionale e della fuga dei fotoni lungo il profilo stratificato.
`;
