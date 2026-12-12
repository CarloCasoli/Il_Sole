SCHEDA = String.raw`
%% ↑ Prima riga: non modificare.  Sotto c'è il testo della scheda in Markdown:
%%   ## titolo   **grassetto**   *corsivo*   - elenco   formule tra $...$
%%   Non usare l'accento grave.
%%   Testo della scheda dell'animazione 3D: fotoni_sole_3d.html

# Modello 3D del moto dei fotoni nel Nucleo e in Zona Radiativa

## Che cosa mostra l'animazione

L'animazione simula in tre dimensioni il viaggio di un fotone dal nucleo alla superficie del Sole. I fotoni nascono all'interno del nucleo termonucleare ($0 - 0{,}25\,R_\odot$) e procedono per *cammino casuale* (*random walk*) tridimensionale: a ogni urto cambiano direzione in modo isotropo sull'intero angolo solido di $4\pi$ steradianti e percorrono un tratto brevissimo. Nella zona radiativa ($0{,}25 - 0{,}713\,R_\odot$, delimitata dalla *tachocline*) il moto è quindi una lenta diffusione sferica a zig-zag. Oltre il confine con la zona convettiva ($0{,}713 - 1{,}00\,R_\odot$) la direzione diventa prevalentemente radiale con una lieve deriva angolare, come una bolla di plasma in risalita; una volta superata la fotosfera il fotone prosegue in linea retta fino a una distanza finale e viene tolto dal conteggio dei fotoni attivi. Ogni fotone ha un colore casuale per distinguere i singoli percorsi.

Poiché i veri tempi di diffusione sono dell'ordine di oltre centomila anni (circa $170\,000$ anni nei modelli solari moderni) e il cammino libero medio reale è dell'ordine del millimetro o del centimetro, la simulazione *non è in scala*: gli urti sono enormemente compressi e il tempo simulato è un indicatore statistico. L'obiettivo è mostrare perché l'energia impiegata per attraversare la zona radiativa richieda tempi così lunghi nonostante i fotoni viaggino alla velocità della luce tra un urto e l'altro.

## Comandi e parametri personalizzabili

- **Mouse / Touch**: trascina per ruotare la sfera solare in 3D, usa la rotella per lo zoom e il tasto destro per spostare l'inquadratura.

- **Avvia / Pausa**: avvia o sospende la simulazione.

- **Azzera**: cancella le tracce e i contatori e riporta la scena allo stato iniziale.

- **Ruota**: attiva o ferma la rotazione automatica del modello 3D.

- **Sezione**: taglia il Sole lungo un piano meridiano per osservare direttamente l'interno del nucleo e la diffusione tridimensionale.

- **Frequenza generazione**: numero di nuovi fotoni emessi dal nucleo al secondo reale (da 0,2 a 15 al secondo; valore iniziale 2,5).

- **Velocità simulazione**: numero di passi calcolati per ogni fotone a ogni fotogramma (da $\times 1$ a $\times 60$; valore iniziale $\times 8$).

- **Durata visibilità tratto**: tempo di permanenza delle scie in scena (da 2 a 120 s; a fondo scala, $\infty$, le tracce restano permanentemente visibili), indipendente dalla lunghezza del singolo passo.

- **Durata tratto (anni simulati)**: intervallo minimo–massimo (1–5000, iniziale 200–1500) da cui viene estratto casualmente il tempo associato a ogni singolo urto. Influenza *solo* il tempo simulato medio nelle statistiche.

- **Lunghezza tratto 3D**: intervallo minimo–massimo (0,2–12, iniziale 1,0–2,8) della lunghezza di ciascun passo nello spazio 3D. Passi più corti aumentano drasticamente il numero di urti necessari per emergere dalla zona radiativa.

- **Velocità zona convettiva**: moltiplicatore (da $\times 2$ a $\times 50$, iniziale $\times 10$) applicato al passo oltre la tachocline ($0{,}713\,R_\odot$).

- **Fotoni massimi contemporanei**: limite massimo al numero di fotoni attivi contemporaneamente (da 50 a 2000; valore iniziale 500).

## Contatori

Il pannello mostra in tempo reale il numero di fotoni attivi, i fotoni usciti dalla fotosfera, il tempo simulato medio di fuga e il numero complessivo di segmenti attualmente visibili in 3D.

## Suggerimenti di utilizzo

Attiva il pulsante **Sezione** e riduci la *Lunghezza tratto 3D* con una bassa *Frequenza generazione* per osservare la densità degli urti all'interno del nucleo. Aumentando invece la *Velocità zona convettiva* si apprezza il netto cambio di regime tra diffusione radiativa interna e risalita convettiva esterna.

`;  // ← Ultima riga: non modificare.
