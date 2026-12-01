window.SCHEDA = {
  titolo: "Interazioni microscopiche tra radiazione e materia",
  sottotitolo: "Capitolo 2 (§ 2.7 e Approfondimento 2.5) — Dal comportamento quantistico allo spettro osservato",
  sezioni: [
    {
      titolo: "Che cosa mostra l'animazione",
      testo: "La simulazione mette a confronto i quattro meccanismi microscopici fondamentali con cui la radiazione elettromagnetica interagisce con gli atomi, gli ioni e gli elettroni liberi del plasma solare: transizioni <b>bound–bound</b> (righe spettrali), processi <b>bound–free / free–bound</b> (ionizzazione e ricombinazione oltre la soglia E<sub>ion</sub> = 13,6 eV), interazioni <b>free–free</b> (Bremsstrahlung e Bremsstrahlung inverso nel campo coulombiano di uno ione Z<sup>+</sup>) e <b>diffusione</b> (Thomson, Rayleigh e Compton). A destra il pannello spettrale mostra in tempo reale l'effetto cumulativo sullo spettro continuo e sulle righe."
    },
    {
      titolo: "I quattro regimi selezionabili",
      lista: [
        "<b>1. Bound–bound (Righe spettrali):</b> l'elettrone legato assorbe il fotone solo quando l'energia hν cade nella banda di risonanza ΔE ± δE (10,20 eV per E₁→E₂ e 12,10 eV per E₁→E₃), riemettendo poi isotropicamente e scavando una riga scura nel continuo.",
        "<b>2. Bound–free / Free–bound (Ionizzazione e ricombinazione):</b> nella fotoionizzazione (hν ≥ 13,6 eV) il fotone viene assorbito liberando l'elettrone con energia cinetica E<sub>k</sub> = hν − E<sub>ion</sub>; nella ricombinazione (E > 13,6 eV) l'elettrone libero viene catturato emettendo un fotone nel continuo.",
        "<b>3. Free–free (Bremsstrahlung e inverso):</b> un elettrone libero deflesso dal campo elettrico di uno ione Z<sup>+</sup> emette o assorbe fotoni su un intervallo continuo di energie senza soglia.",
        "<b>4. Diffusione (Thomson, Rayleigh, Compton):</b> in <i>Thomson</i> l'elettrone libero diffonde senza selettività cromatica (σ costante); in <i>Rayleigh</i> l'elettrone legato diffonde con efficienza σ ∝ ν<sup>4</sup>; in <i>Compton</i> il fotone cede parte della propria energia facendo rinculare l'elettrone bersaglio."
      ]
    },
    {
      titolo: "Comandi e parametri personalizzabili",
      lista: [
        "<b>Schede in alto (1–4):</b> selezionano il meccanismo microscopico da osservare.",
        "<b>Lancia fotone / Lancia elettrone:</b> avvia un singolo evento microscopico con i parametri impostati.",
        "<b>Flusso ON/OFF e Azzera spettro:</b> attiva o sospende l'invio automatico continuo e ripulisce l'istogramma spettrale.",
        "<b>Cursore energia e menu Processo/regime:</b> regolano l'energia del fotone o dell'elettrone incidente e il verso o sottoregime dell'interazione."
      ]
    },
    {
      titolo: "Semplificazioni didattiche",
      testo: "Dimensioni atomiche, pacchetti d'onda, tempi di decadimento (~10<sup>−8</sup> s), larghezza della banda di risonanza (±0,08 eV) e scale energetiche (in particolare il fattore di spostamento Compton) sono scalati per rendere immediatamente leggibili cinematica, soglie e profili spettrali."
    }
  ]
};
