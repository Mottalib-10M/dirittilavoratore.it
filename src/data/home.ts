/** Testi dell'accoglienza e della pagina « metodo », nelle due lingue. Ogni cifra viene dai parametri (h.P). */
import type { Helpers, FAQ } from '../lib/guide-types';
interface Home { title: string; description: string; h1: string; intro: (h: Helpers) => string; resume: (h: Helpers) => string; body: (h: Helpers) => string; faqs: (h: Helpers) => FAQ[]; fonti: string }
interface Metodo { title: string; description: string; h1: string; nav: string; body: (h: Helpers) => string; fonti: string }

const tab = (head: string[], rows: string[][]) => `<table><thead><tr>${head.map((x) => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;

export const HOME: Record<'it' | 'en', Home> = {
  it: {
    title: 'Diritti del lavoratore 2026: scadenze, mensilità, congedi',
    description: 'Diritti del lavoratore dipendente nel 2026: termine per impugnare il licenziamento, mensilità in gioco, preavviso, comporto, congedi e legge 104, calcolati.',
    h1: 'Diritti del lavoratore: le tue scadenze e i tuoi congedi, calcolati',
    intro: (h) => `Per conoscere i tuoi diritti di lavoratore, dimmi quando sei stato assunto e quanti dipendenti ha l’azienda: vedi quale regime ti protegge dal licenziamento e i ${h.P.impugnazione.giorniStragiudiziale} giorni per reagire.`,
    resume: (h) => { const L = h.P.licenziamento, I = h.P.impugnazione; return `In Italia i diritti di un lavoratore dipendente dipendono da tre dati: la data di assunzione, la dimensione del datore di lavoro e il contratto collettivo applicato. Chi è stato assunto dal ${h.date(L.pivot)} rientra nelle « tutele crescenti »: se il licenziamento è ingiustificato, il giudice riconosce da ${L.tc.min} a ${L.tc.max} mensilità, la metà nelle imprese fino a ${L.sogliaUnita} dipendenti. Chi è stato assunto prima resta sotto lo Statuto dei lavoratori (da ${L.art18.min} a ${L.art18.max} mensilità, o la reintegrazione) oppure, nelle piccole imprese, sotto la legge del 1966 (da ${h.num(L.l604.min, 1)} a ${L.l604.max} mensilità, fino a ${L.l604.max20anni} per le anzianità più lunghe). In tutti i casi il licenziamento va impugnato per iscritto entro ${I.giorniStragiudiziale} giorni dalla lettera, e il ricorso va depositato nei ${I.giorniDeposito} giorni successivi. Questo sito calcola quelle date al giorno, e fa lo stesso per preavviso, malattia, maternità, congedo parentale e legge 104, citando ogni volta la legge letta.`; },
    body: (h) => { const L = h.P.licenziamento, T = h.P.ccnl.terziario; return `
<h2>I quattro regimi di tutela contro il licenziamento</h2>
<p>La stessa lettera di licenziamento vale indennità molto diverse secondo il regime. La tabella riassume le forchette previste per un licenziamento senza giustificato motivo o giusta causa; tra il minimo e il massimo decide il giudice.</p>
${tab(['Assunzione', 'Datore di lavoro', 'Indennità in mensilità'], [
  [`Dal ${h.date(L.pivot)}`, `Oltre ${L.sogliaUnita} dipendenti`, `da ${L.tc.min} a ${L.tc.max}`],
  [`Dal ${h.date(L.pivot)}`, `Fino a ${L.sogliaUnita} dipendenti`, `da ${L.tc.min / 2} a ${L.tc.max / 2}`],
  ['Prima', `Oltre ${L.sogliaUnita} dipendenti`, `da ${L.art18.min} a ${L.art18.max}, o reintegrazione`],
  ['Prima', `Fino a ${L.sogliaUnita} dipendenti`, `da ${h.num(L.l604.min, 1)} a ${L.l604.max}; fino a ${L.l604.max10anni} oltre i dieci anni, ${L.l604.max20anni} oltre i venti`]])}
<p>Due sentenze recenti della Corte costituzionale hanno cambiato le cifre delle piccole imprese: la n. 118 del 2025 ha cancellato il tetto di sei mensilità per gli assunti con le tutele crescenti, e la n. 174 del 2026 ha esteso a tutti i datori le maggiorazioni per anzianità della legge del 1966. Molte pagine in rete riportano ancora i vecchi limiti.</p>
<h2>Perché il contratto collettivo conta</h2>
<p>La legge non fissa la durata del preavviso, del periodo di comporto in malattia o del congedo matrimoniale: rinvia ai contratti collettivi. Abbiamo letto per intero il contratto del Terziario (Confcommercio), il più diffuso nel commercio e nei servizi: per un IV livello con meno di cinque anni di servizio il preavviso di dimissioni è di ${T.dimissioni[0][2]} giorni di calendario, il comporto è di ${T.comporto} giorni in un anno solare e il congedo matrimoniale di ${T.matrimonio} giorni. Per gli altri contratti gli strumenti ti chiedono la durata scritta nel tuo: non la indoviniamo.</p>
<h2>Cosa questo sito non calcola</h2>
<p>Non calcoliamo lo stipendio netto, il trattamento di fine rapporto, le ferie non godute né l’indennità di disoccupazione: sono altre domande, con altre regole. E nessuno strumento dice se il tuo licenziamento è legittimo nel merito: quello lo valuta chi legge la lettera e i fatti. Qui trovi le date da non superare e gli ordini di grandezza in gioco, per arrivare preparato dal sindacato, dal patronato o dall’avvocato.</p>`; },
    faqs: (h) => { const L = h.P.licenziamento, I = h.P.impugnazione; return [
      { q: 'Come faccio a sapere se ho le tutele crescenti o l’articolo 18?', a: `Conta la data di assunzione a tempo indeterminato: dal ${h.date(L.pivot)} si applicano le tutele crescenti, prima lo Statuto dei lavoratori se il datore supera i ${L.sogliaUnita} dipendenti nella sede o nel comune (o i ${L.sogliaTotale} in tutta Italia). Anche un contratto a termine trasformato dopo quella data rientra nelle tutele crescenti.` },
      { q: 'Qual è la prima scadenza dopo un licenziamento?', a: `L’impugnazione scritta entro ${I.giorniStragiudiziale} giorni da quando ricevi la lettera. Basta un atto scritto che manifesti la volontà di contestare, anche tramite il sindacato; senza, il licenziamento non si può più discutere. Spediscila con raccomandata o PEC e conserva la ricevuta.` },
      { q: 'I valori del 2027 sono già in questo sito?', a: 'No. Le regole di legge restano le stesse finché una nuova legge non le cambia, ma gli importi aggiornati ogni anno (trattamento minimo, tetto del congedo straordinario) per il 2027 non sono ancora pubblicati: li inseriremo alla circolare INPS di inizio anno.' },
      { q: 'Questi strumenti valgono anche per i dipendenti pubblici?', a: 'Solo in parte. Congedi di maternità e parentali, legge 104 e permessi per lutto valgono anche nel pubblico impiego; le regole sul licenziamento e i contratti collettivi citati riguardano invece il lavoro privato. Ogni strumento indica nelle fonti la legge che applica.' },
      { q: 'Il contratto collettivo può darmi meno di quanto prevede la legge?', a: 'No. Il contratto collettivo può migliorare le tutele di legge, non ridurle: più giorni di permesso, un comporto più lungo, un’integrazione della malattia. Fanno eccezione i punti in cui è la legge stessa a rinviare al contratto, come la durata del preavviso o il periodo su cui si calcola la media dell’orario.' },
      { q: 'A chi mi rivolgo dopo aver fatto i calcoli?', a: 'A un sindacato o a un patronato, che assistono gli iscritti spesso senza costi, oppure a un avvocato del lavoro; per le violazioni del datore c’è anche l’Ispettorato del lavoro. Porta la lettera, il contratto di assunzione, le ultime buste paga e le date che hai calcolato qui: fanno risparmiare tempo a chi ti assiste.' },
      { q: 'I dati che inserisco vengono salvati?', a: 'No. I calcoli avvengono nel tuo browser: date, retribuzione e risposte non vengono inviate a nessun server. Il dispositivo può ricordare la retribuzione e la data di assunzione per le altre pagine; puoi cancellarle con un tocco. A noi non arriva nulla.' }]; },
    fonti: 'Leggi, circolari INPS e contratto collettivo letti per questo sito; ultima rilettura il',
  },
  en: {
    title: 'Employee Rights in Italy 2026: Deadlines, Pay, Leave',
    description: 'Employee rights in Italy in 2026: the deadline to challenge a dismissal, months of pay at stake, notice, sick-leave protection, family leave and Law 104.',
    h1: 'Employee rights in Italy: your deadlines and leave, worked out',
    intro: (h) => `To see your employee rights in Italy, enter the date you were hired and the firm’s headcount: you see which rules protect you against dismissal and the ${h.P.impugnazione.giorniStragiudiziale} days you have to react.`,
    resume: (h) => { const L = h.P.licenziamento, I = h.P.impugnazione; return `In Italy an employee’s rights turn on three facts: the date of hiring, the size of the employer and the collective agreement that applies. People hired from ${h.date(L.pivot)} fall under the “rising protections” regime (tutele crescenti): if the dismissal is unjustified, the judge awards ${L.tc.min} to ${L.tc.max} months of pay, half that in firms with up to ${L.sogliaUnita} employees. People hired earlier remain under the Workers’ Statute (${L.art18.min} to ${L.art18.max} months of pay, or reinstatement) or, in small firms, under the 1966 Act (${h.num(L.l604.min, 1)} to ${L.l604.max} months, up to ${L.l604.max20anni} for the longest service). In every case the dismissal must be challenged in writing within ${I.giorniStragiudiziale} days of the letter, and the court claim filed within the following ${I.giorniDeposito} days. This site works out those dates to the day, and does the same for notice, sick leave, maternity, parental leave and Law 104, citing the statute it read each time.`; },
    body: (h) => { const L = h.P.licenziamento, T = h.P.ccnl.terziario; return `
<h2>The four dismissal regimes</h2>
<p>The same dismissal letter is worth very different compensation depending on the regime. The table sums up the ranges for a dismissal without justified reason or just cause; the judge sets the figure between the minimum and the maximum.</p>
${tab(['Hired', 'Employer', 'Compensation in months of pay'], [
  [`From ${h.date(L.pivot)}`, `Over ${L.sogliaUnita} employees`, `${L.tc.min} to ${L.tc.max}`],
  [`From ${h.date(L.pivot)}`, `Up to ${L.sogliaUnita} employees`, `${L.tc.min / 2} to ${L.tc.max / 2}`],
  ['Before', `Over ${L.sogliaUnita} employees`, `${L.art18.min} to ${L.art18.max}, or reinstatement`],
  ['Before', `Up to ${L.sogliaUnita} employees`, `${h.num(L.l604.min, 1)} to ${L.l604.max}; up to ${L.l604.max10anni} beyond ten years, ${L.l604.max20anni} beyond twenty`]])}
<p>Two recent Constitutional Court rulings changed the figures for small firms: ruling 118 of 2025 struck down the six-month ceiling for workers under rising protections, and ruling 174 of 2026 extended the 1966 Act’s seniority uplifts to every employer. Many pages online still quote the old limits.</p>
<h2>Why the collective agreement matters</h2>
<p>Statute does not set the length of notice, of protected sick leave (comporto) or of marriage leave: it refers to collective agreements. We read in full the Confcommercio retail and services agreement (Terziario), the most common one in shops and services: for a level IV employee with under five years of service, resignation notice is ${T.dimissioni[0][2]} calendar days, sick-leave protection is ${T.comporto} days in a calendar year and marriage leave is ${T.matrimonio} days. For other agreements the tools ask for the length written in yours: we do not guess it.</p>
<h2>What this site does not work out</h2>
<p>We do not calculate take-home pay, severance pay (TFR), untaken holiday or unemployment benefit: those are different questions with different rules. And no tool says whether your dismissal is lawful on the merits: that is for whoever reads the letter and the facts. Here you find the dates you must not miss and the orders of magnitude at stake, so that you arrive prepared at the union, the advice centre or the lawyer.</p>`; },
    faqs: (h) => { const L = h.P.licenziamento, I = h.P.impugnazione; return [
      { q: 'How do I know whether rising protections or article 18 applies to me?', a: `What counts is the date you were hired on a permanent contract: from ${h.date(L.pivot)} rising protections apply; before that, the Workers’ Statute if the employer has more than ${L.sogliaUnita} employees at the site or in the town (or ${L.sogliaTotale} across Italy). A fixed-term contract converted after that date also falls under rising protections.` },
      { q: 'What is the first deadline after a dismissal in Italy?', a: `The written challenge within ${I.giorniStragiudiziale} days of receiving the letter. Any written act showing you contest the dismissal is enough, including one sent through a union; without it the dismissal can no longer be disputed. Send it by registered post or certified email.` },
      { q: 'Are the 2027 values already on this site?', a: 'No. The statutory rules stay the same until a new law changes them, but the amounts updated every year (minimum pension, cap on extended carer leave) have not been published for 2027: we will add them when INPS issues its start-of-year circular.' },
      { q: 'Do these tools apply to public employees too?', a: 'Only in part. Maternity and parental leave, Law 104 and bereavement leave also apply in the public sector; the dismissal rules and the collective agreement quoted here concern private employment. Each tool says in its sources which statute it applies, so you can check its scope.' },
      { q: 'Can a collective agreement give me less than Italian statute does?', a: 'No. A collective agreement can improve on statutory protection, not reduce it: more days of leave, a longer protected sick-leave period, a top-up of sick pay. The exceptions are the points where statute itself refers to the agreement, such as the length of notice or the period over which average working time is calculated.' },
      { q: 'Who should I turn to after doing the sums?', a: 'A trade union or an advice centre (patronato), which often assist members at no cost, or an employment lawyer; for breaches by the employer there is also the Labour Inspectorate. Bring the letter, your hiring contract, your latest payslips and the dates you worked out here: they save time for whoever assists you.' },
      { q: 'Is what I type stored anywhere?', a: 'No. Calculations run in your browser: dates, pay and answers are sent to no server. Your device may remember your pay and hiring date for the other pages; you can clear them with one tap. Nothing is sent to us at any time.' }]; },
    fonti: 'Statutes, INPS circulars and the collective agreement read for this site; last reread on',
  },
};

export const METODO: Record<'it' | 'en', Metodo> = {
  it: {
    title: 'Metodo e fonti: come Diritti Lavoratore calcola le scadenze',
    description: 'Come calcoliamo termini, mensilità e congedi: testi letti su normattiva.it e INPS, contratto del Terziario, cosa non abbiamo letto e quindi non pubblichiamo.',
    h1: 'Metodo e fonti', nav: 'Metodo e fonti',
    body: (h) => `
<p>Ogni strumento del sito applica una regola scritta in una legge, in una circolare INPS o in un contratto collettivo. La regola è trascritta in un file di parametri con l’indirizzo della fonte e la data di lettura (${h.date(h.P.retrieved_at)}); il calcolo è fatto da funzioni verificate da test automatici, compresi gli esempi numerici che l’INPS pubblica nei suoi messaggi.</p>
<h2>Come contiamo i giorni</h2>
<p>Per i termini a giorni non si conta il giorno iniziale (codice di procedura civile, art. 155; codice civile, art. 2963): se ricevi la lettera il 2 del mese, il primo giorno è il 3. I termini a mesi e ad anni seguono il calendario comune. La sospensione di agosto non si applica alle cause di lavoro (legge 742 del 1969, art. 3). Quando l’ultimo giorno cade di sabato o di domenica lo strumento lo segnala e consiglia di muoversi prima: non costruiamo una scadenza su una proroga.</p>
<h2>Cosa viene dalla legge e cosa dal contratto</h2>
<p>Termini di impugnazione, indennità per licenziamento illegittimo, procedura disciplinare, maternità, paternità, congedo parentale, legge 104, lutto e limiti di orario sono fissati dalla legge e valgono per tutti i dipendenti privati. Preavviso, comporto, congedo matrimoniale e maggiorazioni dello straordinario sono fissati dai contratti collettivi: pubblichiamo solo quelli del Terziario (Confcommercio), di cui abbiamo letto il testo integrale in vigore dal 22 marzo 2024.</p>
<h2>Cosa non abbiamo letto, e quindi non pubblichiamo</h2>
<ul><li>Il contratto dei metalmeccanici e gli altri contratti collettivi: gli strumenti chiedono la durata scritta nel tuo contratto.</li><li>I valori 2027 di trattamento minimo, tetto del congedo straordinario e limite per il patrocinio a spese dello Stato: non sono ancora pubblicati.</li><li>L’elenco dei casi di esonero dalla reperibilità per i dipendenti privati: non lo riportiamo.</li><li>Le sentenze della Cassazione: non le citiamo per numero; dove la regola viene dalla giurisprudenza lo diciamo e scegliamo il calcolo più prudente.</li></ul>
<h2>Stime dichiarate</h2>
<p>Tre risultati sono stime e lo dicono: la trattenuta per il preavviso non dato e l’indennità di malattia persa per un’assenza alla visita dividono la retribuzione mensile per trenta; l’indennità del congedo straordinario non scorpora i contributi dal tetto annuo.</p>`,
    fonti: 'Ogni fonte con la data di pubblicazione e la data in cui l’abbiamo letta; ultima rilettura il',
  },
  en: {
    title: 'Method and Sources: How Diritti Lavoratore Works Out Dates',
    description: 'How we work out deadlines, months of pay and leave: texts read on normattiva.it, INPS, the Terziario agreement, and what we could not read and do not publish.',
    h1: 'Method and sources', nav: 'Method and sources',
    body: (h) => `
<p>Every tool on the site applies a rule written in a statute, an INPS circular or a collective agreement. The rule is transcribed into a parameter file with the address of the source and the date it was read (${h.date(h.P.retrieved_at)}); the calculation is done by functions checked by automated tests, including the worked examples INPS publishes in its messages.</p>
<h2>How we count days</h2>
<p>For time limits in days the first day is not counted (Code of Civil Procedure art. 155; Civil Code art. 2963): if you receive the letter on the 2nd, day one is the 3rd. Limits in months and years follow the ordinary calendar. The August suspension of court deadlines does not apply to employment cases (Law 742 of 1969, art. 3). When the last day falls on a Saturday or Sunday the tool says so and advises acting earlier: we do not build a deadline on an extension.</p>
<h2>What comes from statute and what from the agreement</h2>
<p>Challenge deadlines, compensation for unlawful dismissal, disciplinary procedure, maternity, paternity, parental leave, Law 104, bereavement and working-time limits are set by statute and apply to all private employees. Notice, protected sick leave, marriage leave and overtime premiums are set by collective agreements: we publish only those of the Confcommercio retail and services agreement (Terziario), whose full text in force since 22 March 2024 we read.</p>
<h2>What we did not read, and so do not publish</h2>
<ul><li>The metalworkers’ agreement and other collective agreements: the tools ask for the length written in your own agreement.</li><li>The 2027 values of the minimum pension, the cap on extended carer leave and the legal-aid income limit: not yet published.</li><li>The list of exemptions from availability hours for private employees: we do not reproduce it.</li><li>Court of Cassation rulings: we do not cite them by number; where a rule comes from case law we say so and choose the more cautious calculation.</li></ul>
<h2>Declared estimates</h2>
<p>Three results are estimates and say so: the amount withheld for notice not given and the sickness benefit lost for a missed medical check divide monthly pay by thirty; the extended carer leave allowance does not strip contributions out of the yearly cap.</p>`,
    fonti: 'Each source with its publication date and the date we read it; last reread on',
  },
};
