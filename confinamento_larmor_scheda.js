SCHEDA = String.raw`
%% ↑ Prima riga: non modificare.  Sotto c'è il testo della scheda in Markdown:
%%   ## titolo   **grassetto**   *corsivo*   - elenco   formule tra $...$
%%   Non usare l'accento grave.
%%   Scheda di documentazione (IT) per confinamento_larmor.html (Capitolo 5).

# Confinamento magnetico e raggi di Larmor

## Che cosa mostra l'animazione

L'animazione visualizza in tre dimensioni come il plasma di una protuberanza solare resti confinato all'interno di un arco magnetico (*tubo di flusso*) attraverso la scomposizione del moto delle singole particelle cariche sotto l'azione della forza di Lorentz: $\vec{F} = q\,(\vec{v} \times \vec{B})$.

La simulazione collega la scala macroscopica dell'arco coronale — ancorato alla fotosfera ai due piedi di polarità magnetica opposta (sezione di iniziazione a sinistra, $l = 0$, e sezione di entrata a destra, $l = 1$) — con la scala microscopica delle traiettorie elicoidali di $6$ protoni ($p^+$) e $6$ elettroni ($e^-$) che avanzano lungo $12$ linee guida mescolate all'interno del fascio.

## Fisica rappresentata

- **Scomposizione del moto**: la velocità della particella si divide in una componente parallela al campo magnetico ($v_\parallel$), responsabile della traslazione uniforme lungo l'arco dalla sezione fotosferica di partenza fino al rientro nel piede opposto, e in una componente perpendicolare ($v_\perp$), che produce un moto circolare uniforme attorno alla linea guida (*centro di guida*).

- **Raggio di Larmor e rapporto di scala**: dall'equilibrio tra forza centripeta e forza di Lorentz segue $r_L = m\,v_\perp / (|q|\,B)$. A parità di energia cinetica trasversale $W_\perp = \frac{1}{2}\,m\,v_\perp^2$, il rapporto tra i raggi di Larmor di protone ed elettrone vale $r_{L,p} / r_{L,e} = \sqrt{m_p / m_e} \approx 42{,}8$. L'interfaccia permette di confrontare la scala didattica ($6 : 1$) con il rapporto fisico reale ($42{,}8 : 1$).

- **Chiralità opposta ($\sigma_q$)**: guardando nel verso di $\vec{B}$ (dal polo positivo a sinistra verso quello negativo a destra), i protoni ($q = +e > 0$, $\sigma_q = -1$) ruotano in senso orario formando eliche sinistrorse lungo le linee guida verdi, mentre gli elettroni ($q = -e < 0$, $\sigma_q = +1$) ruotano in senso antiorario a frequenza ciclotronica $\Omega_e \approx 1836\,\Omega_p$ formando eliche destrorse lungo le linee guida viola.

- **Particella di prova e diamagnetismo**: nel plasma reale le micro-correnti di girazione circolano nello stesso verso convenzionale generando un momento di dipolo magnetico $\vec{\mu} = -(W_\perp / B)\,\hat{b}$ opposto a $\vec{B}$ (*diamagnetismo del plasma*), mentre correnti longitudinali nette $J_\parallel$ producono la torsione elicoidale (*twist*) del tubo di flusso.

## Comandi e parametri personalizzabili

- **Tasto Sinistro Mouse (Ruota / Sposta)**: alterna la rotazione orbital 3D e la traslazione (*Pan*) lungo l'arco; in alternativa si possono usare il tasto destro, Maiusc + trascinamento o i tasti **WASD** / **Frecce**.

- **Inquadrature Rapide & Zoom**: quattro viste preimpostate — *1. Tubo Intero*, *2. Sezione & Fascio*, *3. Focus Protone ($p^+$)* e *4. Focus Elettrone ($e^-$)* — affiancate dal cursore di zoom logaritmico continuo (fino a $8000\times$).

- **Lunghezza Pacchetto / Coda**: regola l'estensione del treno di eliche lungo l'arco (dal $35\%$ al $92\%$ della lunghezza dell'arco).

- **Raggio di Larmor Base ($r_{L,p}$)**: modifica l'ampiezza trasversale delle eliche ciclotroniche.

- **Velocità Parallela ($v_\parallel$ / Passo)**: regola il passo delle spire lungo le linee di campo magnetico.

- **Velocità Tempo (Slow-Mo)**: permette di mettere in pausa o rallentare l'evoluzione temporale ($0{,}02\times$, $0{,}25\times$, $1{,}00\times$) per osservare il verso della velocità tangenziale $\vec{v}_\perp$.

- **Scala Raggi ($r_{L,p} : r_{L,e}$)**: commuta tra la visualizzazione didattica ($6 : 1$) e il rapporto fisico reale ($42{,}8 : 1$).

- **Opzioni visive**: nasconde la fotosfera per uno sfondo nero puro, attiva o disattiva il cerchio di Larmor con il raggio vettore $r_L$ e la freccia tangenziale $\vec{v}_\perp$, oppure mostra il vettore isolato $\vec{B}$ alla sommità dell'arco.

## Suggerimenti di utilizzo

Partire da *1. Tubo Intero* per osservare la geometria dell'arco ritorto ancorato alle due macchie fotosferiche, poi passare a *2. Sezione & Fascio* per vedere l'iniezione dei $12$ canali ($6\,p^+ + 6\,e^-$). Infine usare *3. Focus Protone* e *4. Focus Elettrone* rallentando il tempo a $0{,}02\times$ per verificare il verso opposto delle due rotazioni rispetto al campo $\vec{B}$.

`;  // ← Ultima riga: non modificare.
