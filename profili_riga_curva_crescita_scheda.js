SCHEDA = String.raw`
%% ↑ Prima riga: non modificare.  Sotto c'è il testo della scheda in Markdown:
%%   ## titolo   **grassetto**   *corsivo*   - elenco   formule tra $...$
%%   Non usare l'accento grave.

# Formazione dei profili di riga spettrale e curva di crescita

## Che cosa mostra l'animazione

L'animazione illustra in modo interattivo come si forma il profilo di una riga spettrale emergente da un'atmosfera stellare e come la sua area integrata varia al crescere del numero di atomi assorbitori lungo la linea di vista.

Nella soluzione formale dell'equazione del trasporto radiativo per uno strato uniforme caratterizzato da funzione sorgente $S_\nu$ e intensità incidente del continuo $I_c$, l'intensità emergente $I_\nu$ a ogni frequenza $\nu$ è data da:

$$I_\nu = I_c\,e^{-\tau_\nu} + S_\nu\left(1 - e^{-\tau_\nu}\right)$$

dove la profondità ottica $\tau_\nu = \tau_0\,\phi(\nu)/\phi(\nu_0)$ dipende dal profilo atomico normalizzato $\phi(\nu)$, descritto dalla **funzione di Voigt** $H(a, v)$ con $v = (\nu - \nu_0)/\Delta\nu_D$. Essa nasce dalla convoluzione tra l'allargamento gaussiano dovuto ai moti termici e microturbolenti (nucleo Doppler di larghezza $\Delta\nu_D$) e il profilo lorentziano legato allo smorzamento radiativo e collisionale (ali governate dal parametro $a = \Gamma / (4\pi\Delta\nu_D)$).

L'area sottratta al continuo (o aggiunta in emissione) definisce la **larghezza equivalente**:

$$W_\nu = \int \left(1 - \frac{I_\nu}{I_c}\right) d\nu$$

visualizzata nel grafico principale dal rettangolo tratteggiato avente la stessa area del profilo. Riportando $\log(W_\nu/\Delta\nu_D)$ in funzione della profondità ottica al centro riga $\tau_0 \propto N_l f_{lu}$ si ottiene la **curva di crescita**, articolata in tre regimi:
1. **Regime lineare** ($\tau_0 \ll 1$): riga otticamente sottile, con $W_\nu \propto N_l$.
2. **Plateau saturo** ($1 \lesssim \tau_0 \lesssim 10^2$): il nucleo della riga satura al valore limite $1 - S_\nu/I_c$ e $W_\nu$ cresce molto lentamente ($W_\nu \propto \Delta\nu_D\sqrt{\ln \tau_0}$).
3. **Regime a radice quadrata** ($\tau_0 \gg 10^2$): l'assorbimento prosegue nelle ali lorentziane otticamente sottili, con $W_\nu \propto \sqrt{a\,N_l}$.

## Comandi e parametri personalizzabili

- **Schede superiori (1, 2, 3)**: selezionano la vista di approfondimento tra *Profilo di riga e sorgente*, *Nucleo Doppler vs ali (Voigt)* (in scala logaritmica) e *Curva di crescita*.
- **Scansiona $N_l$ / Ferma scansione**: avvia o sospende la variazione continua della profondità ottica $\tau_0$ per osservare in tempo reale il passaggio tra i tre regimi sulla curva di crescita.
- **Ripristina preset**: riporta i parametri al valore predefinito della riga fotosferica satura.
- **Profondità ottica centro riga $\tau_0$**: regola su scala logaritmica (da $0{,}05$ a $2000$) l'opacità al centro della transizione, proporzionale alla densità di colonna $N_l$.
- **Larghezza Doppler $\Delta\nu_D$**: controlla l'ampiezza termica e microturbolenta del nucleo gaussiano.
- **Parametro di smorzamento $a$**: regola il peso delle ali lorentziane (da $0{,}001$ a $0{,}50$), legato allo smorzamento radiativo e agli urti nel plasma.
- **Rapporto sorgente / continuo $S_\nu / I_c$**: determina se la riga appare in assorbimento ($S_\nu < I_c$, tipico della fotosfera) oppure in emissione ($S_\nu > I_c$, tipico della cromosfera o delle protuberanze osservate al lembo).
- **Regime / riga solare tipica**: menu di configurazioni preimpostate rappresentative di righe fotosferiche deboli, righe sature, righe forti con ali di smorzamento (come Na I D o Mg I b) e righe cromosferiche in emissione.

## Grafici e indicatori

Il riquadro superiore sinistro mostra il profilo emergente $I_\nu/I_c$ e l'area equivalente $W_\nu$; il riquadro superiore destro confronta in scala logaritmica il profilo di Voigt con il nucleo gaussiano e le ali lorentziane (oppure mostra l'andamento di $\tau_\nu$ rispetto alla soglia $\tau_\nu = 1$). Il pannello inferiore riporta la curva di crescita con il punto operativo corrente e la sintesi fisica del regime attivo.

`;  // ← Ultima riga: non modificare.
