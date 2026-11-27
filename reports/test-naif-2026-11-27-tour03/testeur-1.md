# Testeur 1 — Daniela (licenziata) — tour 03, 2026-11-27 (modèle opus)

**Rapporto test ingenuo: Daniela, 45 anni, commessa, licenziata, lettera ricevuta lunedì 16/11/2026**

Ho aperto tutte le 40 immagini del lotto, nell'ordine indicato. Tra quelle di riferimento ho aperto solo 03-it-licenziamento-replis-suite1, per verificare una differenza tra due schermate (vedi punto 6.3).

---

### 1. Concept

**Dopo 5 secondi (09-…-1, arrivando da Google):** «È proprio quello che ho cercato. Il titolo dice "entro che giorno devi agire" e sotto c'è una casella per la data. Metto 16/11 e vedo il mio giorno.» Il titolo riprende il risultato Google («60 e 180 giorni»), quindi nessuna sorpresa.

**Dopo 2 minuti:** «È un sito che fa i conti per chi lavora come dipendente: le scadenze se ti licenziano, quanto ti spetta, e anche malattia, maternità e legge 104. Non è un avvocato, è una calcolatrice con le leggi.» Lo capisce dall'intestazione «Diritti Lavoratore», dalla Home («le tue scadenze e i tuoi congedi, calcolati») e dal menu «Licenziamento – Mi hanno licenziato».

- **È chiaro?** Sì, per la parte licenziamento è molto chiaro.
- **Per chi?** Per un dipendente privato che ha un problema adesso.
- **Beneficio concreto per lei:** due date precise («venerdì 15 gennaio 2027», «mercoledì 14 luglio 2027») e una cifra in euro («22.200 € – 44.400 €»).

### 2. «Tutti possono capire?»

**Verdict:** il cuore sì, perché date e cifre sono grandi e rosse. I testi intorno no.

Daniela legge il riquadro rosa e il «Passo successivo», poi smette. Il sito la perde in quattro punti:
- **Le parole tecniche:** «impugnazione», «ricorso», «conciliazione», «a pena di decadenza», «sospensione feriale», «retribuzione di riferimento», «regime», «Statuto dei lavoratori», «reintegrazione», «Fonti: L. 604/1966 art. 6…».
- **«La regola in breve»:** non è breve. Sono circa 20 righe di testo continuo sul telefono (09-suite2/3, 10-suite2/3), e lei non lo legge.
- **La frase grigia** «Se spedisci prima, i 180 giorni per il ricorso partono dal giorno in cui spedisci». È la più importante per non sbagliare ed è la meno visibile.
- **«Teniamo la tua scelta per le altre pagine… Cancella la mia scelta»:** «Quale scelta? Ho solo messo una data.»

### 3. Percorso schermata per schermata

| File | Cosa pensa / fa | Esito |
|---|---|---|
| 09-…-1 | «Inserisci la data: vedi i due ultimi giorni utili». Mette 16/11/2026. Domanda «Hai già spedito l'impugnazione?»: «Spedito cosa? Non ho spedito niente» → No. | Capito, con un'esitazione sulla parola «impugnazione» |
| 09-suite1 | «Venerdì 15 gennaio 2027», enorme. Poi «ricorso al giudice entro il mercoledì 14 luglio 2027»: «Allora ho tempo fino a luglio?». Il «Passo successivo» le dice cosa fare (raccomandata o PEC, conservare la ricevuta). È rassicurante. | Capito, ma rischio di capire male la data di luglio (vedi 6.1) |
| 09-suite1 (riquadro) | «Se chiedi la conciliazione e viene rifiutata – 60 giorni dal rifiuto per il ricorso»: «Conciliazione? Devo chiederla io?» | Si blocca |
| 09-suite2/3 | Muro di testo: lo salta. Vede il bottone verde «Poi: Licenziamento: mensilità →»: «E quanto mi danno? Vado.» | Il bottone verde funziona |
| 09-suite4/5 | Domande frequenti e pagine collegate. «Impugnazione: costi – avvocato pagato dallo Stato» le interessa. «Scritto da Radif Partners»: «Chi sono? Avvocati?» | Neutro |
| 10-…-1 / suite1 | 4 caselle: assunzione, licenziamento, dipendenti, stipendio lordo. Le sa tutte (sul lordo forse deve guardare la busta paga). Risultato: «22.200 € – 44.400 €». | Capito, risposta trovata |
| 10-suite1 (avviso arancione) | «Solo se contesti… e il giudice ti dà ragione». È chiaro e onesto: «Non sono soldi sicuri». | Capito |
| 10-suite2 (Dettagli aperto) | «Statuto dei lavoratori, azienda grande», «da 12 a 24 mensilità», «14 anni». «Fatto inesistente, licenziamento nullo o discriminatorio… reintegrazione»: non capisce se è il suo caso. | Parziale |
| 10-suite3/4 | Altro muro di testo, con date (2015) e leggi (1966) che non la riguardano. Domanda frequente «L'indennità… è tassata?»: «Ecco, questo volevo sapere: lordo o in tasca?» | Utile, ma nascosto in fondo |
| 02-menu | Ordinato. «Mi hanno licenziato» è esattamente la sua frase. «Motivo oggettivo: offerta», «Giusta causa: procedura»: «Quale sono io? La lettera dice "riduzione personale"…» | Capito, ma non sa in quale caso rientra |
| 01-accueil-1 / suite1 | La Home le chiede assunzione e dipendenti, con un esempio del 2019 e il risultato «Tutele crescenti, azienda grande». «Non è il mio, è un esempio.» La parola «Esempio» c'è, ma il risultato grande in rosso attira più di quella parola. | Ci si confonde un attimo |
| 01-suite2…9 | Lunga lista di schede. «Termine per impugnare», la cosa più urgente, è l'ultima della lista «Mi hanno licenziato». | Ordine delle schede discutibile |

### 4. Funzioni

| Funzione | Trovata | Capita | Utile | Evidenza |
|---|---|---|---|---|
| Calcolo scadenza impugnazione (09) | sì, subito | sì | moltissimo | 5/5 |
| Data del ricorso (14 luglio) | sì | a metà (non coglie che si accorcia se spedisce prima) | sì | 3/5 |
| Calcolo mensilità in euro (10) | sì, con il bottone verde | sì | sì | 4/5 |
| Dettagli (regime, anni, reintegrazione) | sì, se apre «Dettagli» | poco | medio | 2/5 |
| «Passo successivo» | sì | sì | molto | 5/5 |
| Bottoni «Poi: …» tra le due pagine | sì | sì | sì | 5/5 |
| Fonti | sì | no (è solo una sigla) | rassicura senza essere letta | 2/5 |
| Domande frequenti | in fondo | sì, le domande sono in parole sue | sì (tassata? senza causa?) | 3/5 |
| Calcolatore della Home (regime) | sì | a metà | non per la sua domanda | 2/5 |
| «Teniamo la tua scelta / Cancella la mia scelta» | sì | no | nessuna per lei | 1/5 |

### 5. Concatenazione e navigazione

- **Buona.** Dalla pagina delle scadenze si arriva alle mensilità con «Poi: Licenziamento: mensilità →», e da lì si torna con «Calcola le scadenze →» e «Poi: Termine per impugnare». Le sue due domande sono collegate in due tocchi.
- **Il menu** è chiaro e raggruppato per situazione («Mi hanno licenziato»).
- **Dalla Home** il suo percorso non è il primo: il calcolatore della Home risponde a «che regime ho», non a «entro quando» né a «quanto».
- **Il «ricevuto il»/«del licenziamento» non passa da una pagina all'altra.** Su 10 deve ridigitare la data «16/11/2026» già messa su 09. Quello che ha scritto su 09 non le viene riproposto su 10, eppure il sito dice «Teniamo la tua scelta per le altre pagine».

### 6. Difficoltà (dalla più grave)

**1. La data di luglio può ingannare (09-suite1).**
- *Cosa vive:* legge «ricorso al giudice entro il mercoledì 14 luglio 2027» e pensa di avere fino a luglio. La precisazione «Se spedisci prima, i 180 giorni… partono dal giorno in cui spedisci» è in grigio, più sotto. Se spedisce la lettera il 1° dicembre, la data di luglio non vale più.
- *Raccomandazione:* mettere la condizione dentro la riga in grassetto.
- *Testo:* «Ricorso al giudice: entro 180 giorni dal giorno in cui spedisci la lettera. Se la spedisci il 15 gennaio → entro il 14 luglio 2027. Se la spedisci prima, la data arriva prima.» Meglio ancora: con «Sì» a «Hai già spedito», chiedere la data di spedizione e ricalcolare.

**2. «Impugnazione» non è una parola sua (09-…-1, domanda Sì/No).**
- *Cosa vive:* «Hai già spedito l'impugnazione?» la blocca.
- *Testo:* «Hai già mandato la lettera in cui contesti il licenziamento?»

**3. Indennità lorda o netta? (10-suite1).**
- *Cosa vive:* «22.200 € – 44.400 €», ma lei vuole sapere quanto le arriva davvero. La risposta («è tassata?») è nelle domande frequenti, 3 schermate più giù.
- *Raccomandazione:* una riga sotto la cifra.
- *Testo:* «Cifra lorda: sopra si pagano le tasse, non i contributi. Vedi quanto resta ↓»
- *Incoerenza vista:* nell'esempio della pagina 03 (03-…-replis-suite1) c'è la riga «Se manca solo la forma o la procedura 4.000 € – 24.000 €». Nel suo risultato non c'è nessuna riga equivalente, e non sa se il suo caso ha una seconda forchetta.

**4. «Conciliazione» senza spiegazione (09-suite1).**
- *Cosa vive:* «Se chiedi la conciliazione e viene rifiutata»: non sa cosa sia né se deve chiederla.
- *Testo:* «Conciliazione (facoltativa): un incontro per trovare un accordo prima del giudice. Se la chiedi e l'azienda dice no, hai 60 giorni da quel no per il ricorso.»

**5. Non sa chi può aiutarla a scrivere la lettera (09, 10).**
- *Cosa vive:* «Spedisci con raccomandata o PEC una lettera…»: «Ma cosa scrivo? Posso andare al sindacato?» La domanda frequente «A chi mi rivolgo dopo aver fatto i calcoli?» esiste, ma solo in Home.
- *Raccomandazione:* aggiungere nel «Passo successivo» di 09 una riga con link.
- *Testo:* «Puoi farla scrivere dal sindacato o da un avvocato: chi ti aiuta →»

**6. I muri di testo della «regola in breve» (09-suite2/3, 10-suite2/3).**
- *Cosa vive:* 20 righe senza pause, piene di leggi e anni (2015, 1966, Corte costituzionale). Non le legge.
- *Raccomandazione:* 3 punti brevi; il resto va in «Guida completa».
- *Testo per 09:* «• 60 giorni per mandare la lettera. • Poi 180 giorni per andare dal giudice. • Se superi una data, perdi il diritto, anche se avevi ragione.»

**7. «Teniamo la tua scelta… Cancella la mia scelta» (09, 10).**
- *Cosa vive:* non capisce quale scelta, e la frase le fa nascere un dubbio sulla privacy.
- *Testo:* «I dati che hai scritto restano solo su questo telefono, non li mandiamo a nessuno. Cancella i miei dati»

**8. Home: l'urgenza è in fondo (01-accueil-replis-suite3).**
- *Cosa vive:* «Termine per impugnare» è la quinta scheda su cinque, dopo «Impugnazione: costi». Il calcolatore della Home le chiede dati per un «regime» che non le serve.
- *Raccomandazione:* in cima alla Home, un bottone unico.
- *Testo:* «Ti hanno licenziato? Calcola il tuo ultimo giorno per reagire →». Mettere «Termine per impugnare» come prima scheda.

### 7. Da tenere

- La data enorme con il giorno della settimana: «venerdì 15 gennaio 2027». È impossibile sbagliarla.
- Il riquadro «Passo successivo», un'azione concreta in una frase: «spedisci con raccomandata o PEC… conserva la ricevuta».
- L'avviso arancione onesto: «Solo se contesti… e il giudice ti dà ragione: è lui a fissare la cifra».
- La forchetta in euro, non solo in «mensilità».
- I bottoni verdi «Poi: …» che collegano le sue due domande.
- Il menu per situazioni («Mi hanno licenziato»).
- Domande frequenti con parole sue: «è tassata?», «Posso ottenere l'indennità senza fare causa?».
- «Avvocato pagato dallo Stato» in «Impugnazione: costi»: per lei è un argomento forte.

### 8. Voti

Clarté : 8/10
Facilité : 7/10
Utilité : 8/10

(Facilità: la data la trova da sola in meno di un minuto. Per la cifra deve cambiare pagina e riscrivere la data, e le parole tecniche la fanno esitare. Utilità: entrambe le risposte alla sua domanda ci sono, con i suoi numeri; mancano solo la differenza lordo/netto e il rischio di prendere per buona la data di luglio.)

Non ho controllato la correttezza giuridica delle date e delle cifre, perché il test chiede solo ciò che vede Daniela.
