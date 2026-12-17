SCHEDA = String.raw`
%% ↑ Prima riga: non modificare.  Sotto c'è il testo della scheda in Markdown:
%%   ## titolo   **grassetto**   *corsivo*   - elenco   formule tra $...$
%%   Non usare l'accento grave.
%%   Scheda di documentazione (IT) per dinamica_tubo_flusso.html (Capitolo 5).

# Dinamica del Plasma in un Tubo di Flusso (Emersione, Larmor ed Equilibrio)

## Che cosa mostra l'animazione

L'animazione visualizza in tre dimensioni l'intero ciclo dinamico del plasma confinato all'interno di un arco magnetico coronale (*tubo di flusso* ritorto), seguendo l'evoluzione dalla risalita fotosferica fino all'equilibrio quasi-neutro all'apice:

- **Fase 1 — Emersione lenta lungo entrambe le colonne**: due fasci gemelli da $12$ particelle cariche ciascuno ($6$ protoni $p^+$ e $6$ elettroni $e^-$ mescolati), accompagnati da atomi neutri di idrogeno $H^0$, emergono dai due piedi fotosferici di polarità opposta (Colonna Sx, Polo $+$, $l = 0$ e Colonna Dx, Polo $-$, $l = 1$). La forza assiale di spinta $\vec{F}_\parallel$ decelera progressivamente durante l'ascesa fino ad annullarsi al raggiungimento dell'apice.
- **Fase 2 — Equilibrio quasi-neutro, neutri $H^0$ & Forze esterne**: all'apice dell'arco i protoni e gli elettroni restano confinati e **mescolati nello stesso volume sferoidale compatto** (quasi-neutralità locale per schermatura di Debye/campo ambipolare), insieme ai neutri $H^0$ accoppiati collisionalmente al fascio, animati dall'agitazione termica $T$ e soggetti a eventuali squilibri esterni lungo il tubo ($\Delta P$ ai piedi e spinta d'onda $F_2$).

## Fisica rappresentata

- **Confinamento trasversale e moto di Larmor**: per effetto della forza di Lorentz $\vec{F}_L = q\,(\vec{v}_\perp \times \vec{B})$, ciascuna particella carica descrive un'elica attorno alla propria linea guida magnetica con raggio $r_L = m\,v_\perp / (|q|\,B) \propto \sqrt{T}$. Guardando nel verso di $\vec{B}$, i protoni ($q > 0$) ruotano in senso orario lungo le linee guida verdi, mentre gli elettroni ($q < 0$) ruotano in senso antiorario lungo le linee guida viola con rapporto di scala selezionabile tra didattico ($6 : 1$) e fisico reale ($\sqrt{m_p/m_e} \approx 42{,}8 : 1$).

- **Atomi neutri $H^0$ e accoppiamento collisionale**: gli atomi neutri di idrogeno ($q = 0$) non sentono direttamente la forza di Lorentz né il campo magnetico $\vec{B}$ (non descrivono eliche di Larmor), ma restano solidali e mescolati al gruppo di cariche tramite urti e trascinamento collisionale con i protoni $p^+$, mostrando un lieve lampo agli urti e seguendo il moto collettivo del fascio e la propria agitazione termica.

- **Decelerazione verticale durante l'emersione (Fase 1)**: durante il galleggiamento magnetico dell'arco, la forza risultante parallela al tubo $\vec{F}_\parallel$ spinge il plasma verso l'alto ma diminuisce progressivamente man mano che il tubo raggiunge la quota di equilibrio idrostatico e magnetico ($\vec{F}_\parallel \to 0$).

- **Equilibrio quasi-neutro compatto e agitazione termica (Fase 2)**: in assenza di squilibri assiali ($F_1 = F_2 = 0$), il baricentro del pacchetto sferoidale resta fermo all'apice mentre le $12$ particelle cariche e i neutri $H^0$ oscillano in funzione della temperatura $T$. Attivando la **Forza 1 ($\Delta P$)** o la **Forza 2 ($F_2$)**, il pacchetto trasla lungo l'arco nel verso della forza risultante.

- **Vettore forza risultante $\vec{F}_{\text{ris}}$**: su un singolo protone campione e su un singolo elettrone campione una freccia oro 3D mostra in tempo reale la somma vettoriale $\vec{F}_{\text{ris}} = q(\vec{v}_\perp \times \vec{B}) + \vec{F}_{\text{est},\parallel}$, perpendicolare a $\vec{B}$ all'equilibrio e inclinata lungo $\pm\vec{B}$ in presenza di spinta assiale.

## Comandi e parametri personalizzabili

- **Stop & Zoom sul Fascio (tasto Spazio o pulsante dedicato)**: ferma istantaneamente la simulazione e avvicina fluidamente la telecamera sul fascio delle particelle per osservarne la disposizione spaziale, i neutri $H^0$, le eliche di Larmor e i vettori di forza; ripremendo il comando il moto riprende.
- **Inseguimento Colonna (Fase 1)**: permette di seguire la risalita partendo dalla **Colonna Sx ($+$)**, dalla **Colonna Dx ($-$)** oppure osservare l'**Arco Intero**.
- **Inquadrature Rapide & Zoom**: viste dirette su *1. Tubo Intero*, *2. Sfera Plasma (6+6)*, *3. Focus Protone ($p^+$)* e *4. Focus Elettrone ($e^-$)*, oltre allo zoom logaritmico fino a $8000\times$.
- **Temperatura $T$ (Agitazione Termica)**: aumenta o riduce contemporaneamente il raggio di Larmor $r_L \propto \sqrt{T}$ e l'ampiezza del moto termico parallelo.
- **Forza 1 ($\Delta P$) e Forza 2 ($F_2$)**: cursori bipolari indipendenti ($-100\% \leftrightarrow +100\%$, con $F_2$ pesata al $50\%$) per indurre un flusso di massa risultante seguito automaticamente dalla telecamera.
- **Atomi Neutri $H^0$ (trascinamento collisionale)**: attiva o nasconde gli atomi neutri non magnetizzati trascinati dagli urti con i protoni all'interno del fascio.

`;  // ← Ultima riga: non modificare.
