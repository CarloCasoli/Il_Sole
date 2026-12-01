SCHEDA = String.raw`
%% ↑ Prima riga: non modificare. Sotto c'è il testo della scheda in Markdown:
%% ## titolo  **grassetto**  *corsivo*  - elenco  formule tra $...$
%% Non usare l'accento grave.
%% Testo per il Capitolo 2 (§ 2.7 e Approfondimento 2.5) del libro (capitolo2.tex).

# Interazioni microscopiche tra radiazione e materia

## Che cosa mostra l'animazione

La simulazione mette a confronto i quattro meccanismi microscopici fondamentali con cui la radiazione elettromagnetica interagisce con gli atomi, gli ioni e gli elettroni liberi del plasma solare: transizioni **bound–bound** (righe spettrali), processi **bound–free / free–bound** (ionizzazione e ricombinazione oltre la soglia $E_{\mathrm{ion}} = 13{,}6\text{ eV}$), interazioni **free–free** (*Bremsstrahlung* e *Bremsstrahlung* inverso nel campo coulombiano di uno ione $Z^+$) e **diffusione** (Thomson, Rayleigh e Compton).

A destra, il pannello spettrale costruisce in tempo reale l'effetto cumulativo sullo spettro continuo e sulle righe.

## I quattro regimi selezionabili

- **1. Bound–bound (Righe spettrali):** l'elettrone legato assorbe il fotone solo quando l'energia $h\nu$ cade nella banda di risonanza $\Delta E \pm \delta E$ ($10{,}20\text{ eV}$ per $E_1 \to E_2$ e $12{,}10\text{ eV}$ per $E_1 \to E_3$), riemettendo poi isotropicamente e scavando una riga di assorbimento nel continuo.
- **2. Bound–free / Free–bound (Ionizzazione e ricombinazione):** nella fotoionizzazione ($h\nu \ge 13{,}6\text{ eV}$) il fotone viene assorbito liberando l'elettrone con energia cinetica $E_k = h\nu - E_{\mathrm{ion}}$; nella ricombinazione ($E > 13{,}6\text{ eV}$) un elettrone libero viene catturato emettendo un fotone nel continuo.
- **3. Free–free (Bremsstrahlung e inverso):** un elettrone libero deflesso dal campo elettrico di uno ione $Z^+$ emette o assorbe fotoni su un intervallo continuo di energie senza soglia.
- **4. Diffusione (Thomson, Rayleigh, Compton):** in *Thomson* l'elettrone libero diffonde senza selettività cromatica ($\sigma$ costante); in *Rayleigh* l'elettrone legato diffonde con efficienza $\sigma \propto \nu^4$; in *Compton* il fotone cede parte della propria energia facendo rinculare l'elettrone bersaglio.

## Comandi e parametri personalizzabili

- **Schede in alto (1–4):** selezionano il meccanismo microscopico da osservare.
- **Lancia fotone / Lancia elettrone:** avvia un singolo evento microscopico con i parametri impostati.
- **Flusso ON/OFF e Azzera spettro:** attiva o sospende l'invio automatico continuo e ripulisce l'istogramma spettrale.
- **Cursore energia e menu Processo/regime:** regolano l'energia del fotone o dell'elettrone incidente e il verso o sottoregime dell'interazione.

## Semplificazioni didattiche

Dimensioni atomiche, pacchetti d'onda, tempi di decadimento ($\sim 10^{-8}\text{ s}$), larghezza della banda di risonanza ($\pm 0{,}08\text{ eV}$) e scale energetiche (in particolare il fattore di spostamento Compton) sono scalati per rendere immediatamente leggibili cinematica, soglie e profili spettrali.
`;
