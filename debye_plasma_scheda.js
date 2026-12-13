SCHEDA = String.raw`
%% ↑ Prima riga: non modificare.  Sotto c'è il testo della scheda in Markdown:
%%   ## titolo   **grassetto**   *corsivo*   - elenco   formule tra $...$
%%   Non usare l'accento grave.

# Modello 3D della schermatura di Debye e del trascinamento elettrostatico

## Che cosa mostra l'animazione

L'animazione rappresenta in tre dimensioni uno spazio aperto di plasma ionizzato composto da $N$ protoni (sfere rosse, carica $+e$) e $N$ elettroni (sfere blu, carica $-e$), lungo un asse orizzontale tratteggiato di riferimento con tacche metriche fisse. Al centro dell'attenzione si trova un **elettrone tracciante** (nucleo bianco-ciano luminoso con doppi anelli orbitali) circondato dalla propria **sfera di Debye** locale di raggio $\lambda_D$:

$$\lambda_D = \sqrt{\frac{\varepsilon_0 k_B T_e}{n_e e^2}}$$

In condizioni di equilibrio termico, l'agitazione tende a disperdere le particelle, ma la forza coulombiana mantiene una nube statistica locale attorno all'elettrone ionizzato. I protoni che transitano entro il raggio $\lambda_D$ subiscono una deflessione e un'attrazione elettrostatica (evidenziata dai vettori arancioni) che scherma parzialmente la carica negativa centrale, rendendo il plasma complessivamente quasi-neutro su scale maggiori di $\lambda_D$.

Attivando la **Forza Acceleratrice Esterna**, un campo elettrico applicato lungo l'asse orizzontale accelera direttamente gli elettroni leggeri verso destra. Poiché i protoni hanno una massa molto maggiore (nella realtà $m_p \approx 1836\,m_e$), non rispondono immediatamente alla spinta esterna; lo spostamento in avanti della nube elettronica genera quindi una separazione di carica che **richiama elettrostaticamente i protoni**, costringendoli a seguire gli elettroni in un moto collettivo (*trascinamento ambipolare*).

## Comandi e parametri personalizzabili

- **Pausa / Avvia**: sospende o riprende l'integrazione dinamica delle particelle.
- **Azzera**: ripristina le posizioni iniziali in equilibrio quasi-neutro e disattiva il campo esterno.
- **Applica Forza Acceleratrice Esterna**: attiva o disattiva la spinta direzionale sugli elettroni lungo l'asse di riferimento, mostrando la freccia gialla del campo applicato sull'elettrone tracciante.
- **Forza esterna (Campo E)**: regola l'intensità dell'accelerazione imposta agli elettroni (da $0\%$ a $100\%$).
- **Lunghezza di Debye ($\lambda_D$)**: modifica il raggio della sfera locale di schermatura elettrostatica e la portata del potenziale schermato di Yukawa-Debye.
- **Particelle plasma (coppie N)**: numero di coppie elettrone–protone presenti nella regione simulata.
- **Agitazione termica ($T$)**: regola l'energia cinetica casuale delle particelle; temperature elevate aumentano l'agitazione termica rispetto al legame elettrostatico.
- **Inerzia Protoni / Elettroni**: rapporto di massa simulato $m_p / m_e$ (scalato rispetto al valore reale $1836$ per rendere visibile in due tempi lo scatto degli elettroni e il successivo richiamo dei protoni).

## Contatori e vista 3D

Il pannello mostra in tempo reale il numero di elettroni e protoni presenti dentro la sfera $\lambda_D$, la carica netta residua nella sfera, lo spostamento relativo tra baricentro elettronico e protonico e il regime fisico attivo. Trascinando con il mouse o con il dito sulla scena è possibile ruotare la camera nello spazio 3D e ingrandire la sfera di Debye.

`;  // ← Ultima riga: non modificare.
