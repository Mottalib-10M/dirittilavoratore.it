/** Rubrica « Mi hanno licenziato »: cinque pagine, cinque strumenti diversi. Cifre dai parametri (h.P). */
import type { PageDef } from '../lib/guide-types';

const pages: PageDef[] = [
  {
    id: 'licenziamento', group: 'licenziamento', order: 1, mini: 'licenziamento', related: ['termine', 'costocausa', 'giustacausa', 'offerta'], sources: ['dlgs23', 'statuto', 'l604'],
    it: {
      slug: 'licenziamento', nav: 'Licenziamento: mensilità', card: 'Quante mensilità valgono, in euro, se il licenziamento è illegittimo.',
      title: 'Licenziamento illegittimo 2026: quante mensilità spettano',
      description: 'Licenziamento illegittimo: calcola le mensilità minime e massime secondo data di assunzione e dipendenti, con le sentenze della Consulta del 2025 e del 2026.',
      h1: 'Licenziamento illegittimo: quante mensilità ti spettano',
      intro: (h) => `Dipende da quando sei stato assunto e da quanti dipendenti ha l’azienda: da ${h.num(h.P.licenziamento.l604.min, 1)} a ${h.P.licenziamento.tc.max} mensilità. Inserisci i tuoi dati e vedi la tua forchetta in euro.`,
      resume: (h) => { const L = h.P.licenziamento; return `Se il giudice accerta che il licenziamento non ha un giustificato motivo né una giusta causa, l’indennità dipende dal regime che si applica a te. Per gli assunti dal ${h.date(L.pivot)} valgono le tutele crescenti: da ${L.tc.min} a ${L.tc.max} mensilità dell’ultima retribuzione di riferimento, non soggette a contributi; nelle imprese fino a ${L.sogliaUnita} dipendenti gli importi sono dimezzati, quindi da ${L.tc.min / 2} a ${L.tc.max / 2}, perché la Corte costituzionale nel 2025 ha cancellato il vecchio tetto di sei mensilità. Per gli assunti prima di quella data, nelle aziende più grandi si applica lo Statuto dei lavoratori, con un’indennità da ${L.art18.min} a ${L.art18.max} mensilità oppure la reintegrazione nei casi più gravi; nelle piccole imprese vale la legge del 1966, da ${h.num(L.l604.min, 1)} a ${L.l604.max} mensilità, che salgono fino a ${L.l604.max10anni} oltre i dieci anni di anzianità e a ${L.l604.max20anni} oltre i venti. Il giudice sceglie la cifra tra minimo e massimo.`; },
      body: (h) => { const L = h.P.licenziamento; return `
<h2>Come il giudice sceglie tra minimo e massimo</h2>
<p>Fino al 2018 le tutele crescenti prevedevano due mensilità per ogni anno di servizio: un calcolo automatico. La Corte costituzionale (sentenza n. 194 del 2018) ha cancellato quella formula: oggi il giudice parte dall’anzianità ma tiene conto anche del numero dei dipendenti, delle dimensioni dell’attività e del comportamento delle parti. Per questo lo strumento mostra una forchetta e non una cifra sola.</p>
<h2>Quando si torna al lavoro</h2>
<p>La reintegrazione resta possibile. Con le tutele crescenti, nelle aziende sopra la soglia, il giudice la ordina quando è dimostrato che il fatto contestato non esiste, anche nel licenziamento per motivo economico (sentenza n. 128 del 2024), con un’indennità per il periodo scoperto che non supera ${L.tc.reintegroMax} mensilità. Il licenziamento discriminatorio, orale o nullo porta sempre alla reintegrazione, in qualunque azienda.</p>
<h2>La soglia dei dipendenti</h2>
<p>L’azienda è « grande » se occupa più di ${L.sogliaUnita} dipendenti nella sede in cui lavori o nello stesso comune, oppure più di ${L.sogliaTotale} in tutta Italia. Se il datore supera la soglia con nuove assunzioni fatte dopo il ${h.date(L.pivot)}, le tutele crescenti si applicano anche a chi era stato assunto prima.</p>`; },
      faqs: (h) => { const L = h.P.licenziamento; return [
        { q: 'L’indennità per licenziamento illegittimo è tassata?', a: 'L’indennità delle tutele crescenti non è soggetta a contributi previdenziali; il trattamento fiscale dipende dalla natura della somma e va verificato con chi ti assiste. Solo l’offerta di conciliazione prevista dalla legge è espressamente esente da imposte e contributi.' },
        { q: 'Su quale retribuzione si calcolano le mensilità?', a: 'Con le tutele crescenti la base è l’ultima retribuzione di riferimento per il calcolo del trattamento di fine rapporto; con la legge del 1966 e lo Statuto è l’ultima retribuzione globale di fatto. In entrambi i casi si parte dal lordo, non dal netto in busta paga.' },
        { q: 'Lavoro in un’azienda con meno di 16 dipendenti: ho ancora il tetto di sei mensilità?', a: `No, se sei stato assunto dal ${h.date(L.pivot)}: la sentenza n. 118 del 2025 ha eliminato quel tetto e oggi la forchetta va da ${L.tc.min / 2} a ${L.tc.max / 2} mensilità. Se sei stato assunto prima, il massimo ordinario resta ${L.l604.max}, con le maggiorazioni per anzianità.` },
        { q: 'Posso ottenere l’indennità senza fare causa?', a: 'Sì, con un accordo: una conciliazione in sede sindacale o davanti all’Ispettorato chiude la vicenda con una somma concordata. Ma per poter trattare devi prima impugnare il licenziamento entro il termine, altrimenti perdi ogni forza negoziale.' }]; },
    },
    en: {
      slug: 'dismissal', nav: 'Dismissal: months of pay', card: 'How many months of pay, in euros, an unlawful dismissal is worth.',
      title: 'Unfair Dismissal Italy 2026: Months of Pay You Can Claim',
      description: 'Unfair dismissal in Italy: work out the minimum and maximum months of pay from your hiring date and the firm’s headcount, with the 2025 and 2026 court rulings.',
      h1: 'Unlawful dismissal in Italy: how many months of pay you can claim',
      intro: (h) => `It depends on when you were hired and on the firm’s headcount: from ${h.num(h.P.licenziamento.l604.min, 1)} to ${h.P.licenziamento.tc.max} months of pay. Enter your details to see your range in euros.`,
      resume: (h) => { const L = h.P.licenziamento; return `If the judge finds that the dismissal has neither a justified reason nor just cause, compensation depends on the regime that applies to you. For people hired from ${h.date(L.pivot)} the “rising protections” rules apply: ${L.tc.min} to ${L.tc.max} months of the last reference pay, free of social contributions; in firms with up to ${L.sogliaUnita} employees the amounts are halved, so ${L.tc.min / 2} to ${L.tc.max / 2}, because the Constitutional Court struck down the old six-month ceiling in 2025. For people hired before that date, larger firms fall under the Workers’ Statute, with ${L.art18.min} to ${L.art18.max} months of pay or reinstatement in the most serious cases; small firms fall under the 1966 Act, ${h.num(L.l604.min, 1)} to ${L.l604.max} months of pay, rising to ${L.l604.max10anni} beyond ten years of service and ${L.l604.max20anni} beyond twenty. The judge picks the figure between the minimum and the maximum.`; },
      body: (h) => { const L = h.P.licenziamento; return `
<h2>How the judge chooses between minimum and maximum</h2>
<p>Until 2018 rising protections meant two months of pay per year of service: an automatic sum. The Constitutional Court (ruling 194 of 2018) struck that formula down: today the judge starts from length of service but also weighs the headcount, the size of the business and the conduct of both sides. That is why the tool shows a range, not a single figure.</p>
<h2>When you get your job back</h2>
<p>Reinstatement is still possible. Under rising protections, in firms above the threshold, the judge orders it when it is shown that the alleged fact did not happen, including in a dismissal for economic reasons (ruling 128 of 2024), with compensation for the gap capped at ${L.tc.reintegroMax} months of pay. A discriminatory, oral or void dismissal always leads to reinstatement, in any firm.</p>
<h2>The headcount threshold</h2>
<p>A firm is “large” if it has more than ${L.sogliaUnita} employees at the site where you work or in the same town, or more than ${L.sogliaTotale} across Italy. If the employer crosses the threshold through hires made after ${h.date(L.pivot)}, rising protections also apply to people hired earlier.</p>`; },
      faqs: (h) => { const L = h.P.licenziamento; return [
        { q: 'Is compensation for unlawful dismissal taxed in Italy?', a: 'Compensation under rising protections is free of social contributions; its tax treatment depends on the nature of the sum and should be checked with whoever assists you. Only the statutory settlement offer is expressly free of both income tax and contributions.' },
        { q: 'Which pay figure are the months based on?', a: 'Under rising protections the base is the last pay used to compute severance (TFR); under the 1966 Act and the Workers’ Statute it is the last overall actual pay. Either way the starting point is gross pay, not the net figure on your payslip.' },
        { q: 'My firm has fewer than 16 employees: does the six-month ceiling still apply?', a: `No, if you were hired from ${h.date(L.pivot)}: ruling 118 of 2025 removed that ceiling and the range is now ${L.tc.min / 2} to ${L.tc.max / 2} months of pay. If you were hired earlier, the ordinary maximum stays at ${L.l604.max}, with the uplifts for long service.` },
        { q: 'Can I get compensation without going to court?', a: 'Yes, by agreement: a settlement signed at a union office or before the Labour Inspectorate closes the matter for an agreed sum. But to negotiate at all you must first challenge the dismissal in time, or you lose all bargaining power.' }]; },
    },
  },
  {
    id: 'giustacausa', group: 'licenziamento', order: 2, mini: 'giustacausa', related: ['termine', 'contestazione', 'licenziamento'], sources: ['statuto', 'l604', 'dlgs23', 'cc'],
    it: {
      slug: 'licenziamento-giusta-causa', nav: 'Giusta causa: procedura', card: 'Controlla se la procedura disciplinare prima del licenziamento è stata rispettata.',
      title: 'Licenziamento per giusta causa: la procedura è regolare?',
      description: 'Licenziamento per giusta causa: controlla contestazione scritta, cinque giorni per difenderti e motivi nella lettera, e vedi cosa vale un vizio di procedura.',
      h1: 'Licenziamento per giusta causa: la procedura è stata rispettata?',
      intro: (h) => `Anche con una giusta causa il datore deve prima contestarti il fatto per iscritto e aspettare ${h.P.disciplinare.giorniDifesa} giorni. Inserisci le date: vedi subito se c’è un vizio.`,
      resume: (h) => { const D = h.P.disciplinare, T = h.P.licenziamento.tc; return `Il licenziamento per giusta causa interrompe il rapporto senza preavviso, per un fatto così grave da non consentirne la prosecuzione nemmeno provvisoria. Resta però un licenziamento disciplinare, e segue la procedura dello Statuto dei lavoratori: il datore deve contestare l’addebito per iscritto, in modo specifico, e non può decidere prima che siano trascorsi ${D.giorniDifesa} giorni, durante i quali puoi difenderti a voce o per iscritto, anche con un rappresentante sindacale. La lettera di licenziamento deve poi indicare i motivi. Se manca la contestazione, se i ${D.giorniDifesa} giorni non sono stati rispettati o se i motivi non sono scritti, il licenziamento è viziato nella forma: per gli assunti con le tutele crescenti il giudice riconosce da ${T.formaliMin} a ${T.formaliMax} mensilità, la metà nelle piccole imprese, a meno che non accerti anche che la giusta causa non esiste, nel qual caso si applica la tutela più forte prevista per il licenziamento ingiustificato.`; },
      body: (h) => `
<h2>Cosa controlla lo strumento, e cosa no</h2>
<p>Lo strumento verifica tre punti oggettivi: l’esistenza di una contestazione scritta, il rispetto dei ${h.P.disciplinare.giorniDifesa} giorni tra contestazione e licenziamento, la presenza dei motivi nella lettera. Non valuta la tempestività della contestazione rispetto al fatto, né se il fatto è abbastanza grave: sono giudizi che dipendono dalle circostanze e dal codice disciplinare del tuo contratto collettivo.</p>
<h2>Il conto dei cinque giorni</h2>
<p>Il giorno in cui ricevi la contestazione non si conta. Se la ricevi di lunedì, i cinque giorni finiscono il sabato e il licenziamento non può arrivare prima della domenica. Molti contratti collettivi allungano questo termine: in quel caso vale il termine più lungo. Se hai già presentato le tue difese, il datore può decidere anche prima.</p>
<h2>Un vizio di forma non basta a tornare al lavoro</h2>
<p>Con le tutele crescenti il vizio di procedura dà diritto a un’indennità, non alla reintegrazione. Per questo conviene sempre contestare anche il merito: se la giusta causa cade, l’indennità è quella, più alta, del licenziamento ingiustificato.</p>`,
      faqs: (h) => [
        { q: 'Il datore può licenziarmi per giusta causa senza contestazione?', a: 'No. Senza una contestazione scritta e specifica del fatto il licenziamento disciplinare è viziato, qualunque sia la gravità del comportamento. È il primo punto che lo strumento controlla.' },
        { q: 'Durante la procedura posso essere sospeso?', a: 'Il datore può disporre una sospensione cautelare in attesa della decisione, se il contratto collettivo la prevede: non è una sanzione e di regola la retribuzione continua a essere dovuta. Le regole precise sono nel tuo contratto.' },
        { q: 'Con la giusta causa perdo il preavviso?', a: 'Sì: la giusta causa è proprio il recesso senza preavviso. Se però il giudice esclude la giusta causa, hai diritto anche all’indennità sostitutiva del preavviso, oltre all’indennità per il licenziamento.' },
        { q: 'Entro quando devo reagire a un licenziamento per giusta causa?', a: `Negli stessi termini di ogni licenziamento: impugnazione scritta entro ${h.P.impugnazione.giorniStragiudiziale} giorni dalla lettera, poi ricorso entro ${h.P.impugnazione.giorniDeposito} giorni. Il vizio di procedura non allunga questi termini.` }],
    },
    en: {
      slug: 'dismissal-for-just-cause', nav: 'Just cause: procedure', card: 'Check whether the disciplinary procedure before dismissal was followed.',
      title: 'Dismissal for Just Cause in Italy: Was Procedure Followed?',
      description: 'Dismissal for just cause in Italy: check the written charge, the five days to respond and the reasons in the letter, and see what a procedural defect is worth.',
      h1: 'Dismissal for just cause in Italy: was the procedure followed?',
      intro: (h) => `Even with just cause the employer must first put the charge to you in writing and wait ${h.P.disciplinare.giorniDifesa} days. Enter the dates to see at once whether there is a defect.`,
      resume: (h) => { const D = h.P.disciplinare, T = h.P.licenziamento.tc; return `Dismissal for just cause (giusta causa) ends the job without notice, for conduct so serious that the relationship cannot continue even temporarily. It is still a disciplinary dismissal, and it follows the procedure of the Workers’ Statute: the employer must put the charge to you in writing and in specific terms, and cannot decide before ${D.giorniDifesa} days have passed, during which you may respond orally or in writing, with a union representative if you wish. The dismissal letter must then state the reasons. If there was no written charge, if the ${D.giorniDifesa} days were not respected or if no reasons are given, the dismissal is formally defective: for people hired under rising protections the judge awards ${T.formaliMin} to ${T.formaliMax} months of pay, half that in small firms, unless the judge also finds that just cause does not exist, in which case the stronger protection for unjustified dismissal applies.`; },
      body: (h) => `
<h2>What the tool checks, and what it does not</h2>
<p>The tool checks three objective points: that a written charge exists, that ${h.P.disciplinare.giorniDifesa} days passed between the charge and the dismissal, and that the letter states reasons. It does not assess whether the charge came promptly after the facts, or whether the conduct is serious enough: those judgments depend on the circumstances and on the disciplinary code in your collective agreement.</p>
<h2>Counting the five days</h2>
<p>The day you receive the charge is not counted. If you receive it on a Monday, the five days end on Saturday and the dismissal cannot arrive before Sunday. Many collective agreements lengthen this period: the longer period then applies. If you have already submitted your defence, the employer may decide sooner.</p>
<h2>A formal defect alone does not get your job back</h2>
<p>Under rising protections a procedural defect entitles you to compensation, not reinstatement. So it is always worth challenging the substance too: if just cause falls, compensation is the higher one for unjustified dismissal.</p>`,
      faqs: (h) => [
        { q: 'Can an Italian employer dismiss for just cause without a written charge?', a: 'No. Without a written, specific charge the disciplinary dismissal is defective, however serious the conduct. It is the first point the tool checks.' },
        { q: 'Can I be suspended while the procedure runs?', a: 'The employer may order a precautionary suspension pending the decision if the collective agreement allows it: it is not a sanction and pay normally remains due. The exact rules are in your agreement.' },
        { q: 'Do I lose my notice period with just cause?', a: 'Yes: just cause means termination without notice. But if the judge rules out just cause, you are also owed pay in lieu of notice, on top of compensation for the dismissal.' },
        { q: 'How long do I have to react to a just-cause dismissal?', a: `The same limits as any dismissal: a written challenge within ${h.P.impugnazione.giorniStragiudiziale} days of the letter, then a court claim within ${h.P.impugnazione.giorniDeposito} days. A procedural defect does not extend these limits.` }],
    },
  },
  {
    id: 'offerta', group: 'licenziamento', order: 3, mini: 'offerta', related: ['licenziamento', 'termine', 'costocausa'], sources: ['dlgs23', 'l604'],
    it: {
      slug: 'giustificato-motivo-oggettivo', nav: 'Motivo oggettivo: offerta', card: 'L’offerta di conciliazione esentasse che la legge prevede, in euro.',
      title: 'Giustificato motivo oggettivo: offerta di conciliazione',
      description: 'Licenziamento per giustificato motivo oggettivo: calcola l’offerta di conciliazione di legge, una mensilità per anno, esentasse, e confrontala con la causa.',
      h1: 'Licenziamento per giustificato motivo oggettivo: l’offerta che ti propongono è quella di legge?',
      intro: (h) => `L’offerta di legge vale ${h.P.licenziamento.offerta.perAnno} mensilità per ogni anno di servizio, tra ${h.P.licenziamento.offerta.min} e ${h.P.licenziamento.offerta.max}, senza imposte né contributi. Calcola la tua.`,
      resume: (h) => { const O = h.P.licenziamento.offerta, L = h.P.licenziamento; return `Il licenziamento per giustificato motivo oggettivo è quello deciso per ragioni dell’azienda: soppressione del posto, riorganizzazione, calo di attività. Per chi è stato assunto dal ${h.date(L.pivot)} la legge offre al datore una via per chiudere senza causa: entro il termine per impugnare può proporti, in una sede protetta, una somma pari a ${O.perAnno} mensilità per ogni anno di servizio, non meno di ${O.min} e non più di ${O.max}, pagata con assegno circolare. Nelle imprese fino a ${L.sogliaUnita} dipendenti gli importi sono la metà. Questa somma è esente dall’imposta sul reddito e dai contributi: è il suo vantaggio rispetto a un’indennità ottenuta in giudizio, che può arrivare più in alto, tra ${L.tc.min} e ${L.tc.max} mensilità, ma dopo una causa e con un esito incerto. Accettare l’assegno estingue il rapporto alla data del licenziamento e comporta la rinuncia a impugnarlo: è una scelta definitiva, da fare con i numeri davanti.`; },
      body: (h) => { const L = h.P.licenziamento; return `
<h2>Come confrontare l’offerta con la causa</h2>
<p>L’offerta è certa, immediata e netta. La causa può valere di più, da ${L.tc.min} a ${L.tc.max} mensilità nelle aziende sopra la soglia, ma richiede tempo e la prova che il motivo economico non regge. Se il datore dimostra la soppressione del posto e l’impossibilità di ricollocarti, il licenziamento è legittimo e l’indennità è zero. Se invece il fatto addotto non esiste, la sentenza n. 128 del 2024 della Corte costituzionale ha aperto anche qui la strada alla reintegrazione.</p>
<h2>Un’offerta più bassa di quella di legge</h2>
<p>Il datore può proporre qualunque cifra, ma solo l’offerta fatta secondo l’articolo 6 del decreto, nella misura prevista e nella sede prevista, gode dell’esenzione fiscale completa. Una somma diversa, o pagata in altro modo, è una transazione ordinaria: confronta sempre il netto.</p>
<h2>Chi è stato assunto prima del 2015</h2>
<p>Per gli assunti prima del ${h.date(L.pivot)} questa offerta non esiste. Nelle aziende più grandi il licenziamento economico è preceduto da una procedura davanti all’Ispettorato del lavoro; un accordo resta sempre possibile, ma senza il regime fiscale speciale.</p>`; },
      faqs: (h) => { const O = h.P.licenziamento.offerta; return [
        { q: 'Entro quando il datore può farmi l’offerta di conciliazione?', a: `Entro il termine per l’impugnazione stragiudiziale, cioè nei ${h.P.impugnazione.giorniStragiudiziale} giorni dalla lettera. Per questo l’offerta arriva spesso insieme al licenziamento o subito dopo.` },
        { q: 'Se accetto l’offerta posso ancora impugnare il licenziamento?', a: 'No. L’accettazione dell’assegno comporta l’estinzione del rapporto alla data del licenziamento e la rinuncia all’impugnazione, anche se l’avevi già proposta.' },
        { q: 'Le frazioni di anno contano nell’offerta?', a: `La legge parla di ${O.perAnno} mensilità per ogni anno di servizio, con un minimo di ${O.min}: chi ha poca anzianità riceve comunque il minimo. Lo strumento accetta anche i decimali di anno, per avvicinarsi alla proporzione usata nella pratica.` },
        { q: 'Dove si firma l’accordo?', a: 'In una delle sedi protette indicate dalla legge: commissione di conciliazione presso l’Ispettorato del lavoro, sede sindacale, commissione di certificazione. Fuori da queste sedi la rinuncia può essere contestata.' }]; },
    },
    en: {
      slug: 'economic-dismissal', nav: 'Economic dismissal: offer', card: 'The tax-free settlement offer set by statute, in euros.',
      title: 'Economic Dismissal in Italy 2026: The Statutory Offer',
      description: 'Dismissal for economic reasons in Italy: work out the statutory settlement offer, one month of pay per year, tax-free, and compare it with a court claim.',
      h1: 'Dismissal for economic reasons in Italy: is the offer you got the statutory one?',
      intro: (h) => `The statutory offer is ${h.P.licenziamento.offerta.perAnno} month of pay per year of service, between ${h.P.licenziamento.offerta.min} and ${h.P.licenziamento.offerta.max}, free of tax and contributions. Work out yours.`,
      resume: (h) => { const O = h.P.licenziamento.offerta, L = h.P.licenziamento; return `A dismissal for “justified objective reason” (giustificato motivo oggettivo) is one decided for business reasons: the job is abolished, the firm reorganises, activity falls. For people hired from ${h.date(L.pivot)} the law gives the employer a way to close the matter without a court case: within the time limit for a challenge it may offer you, before a protected conciliation body, a sum equal to ${O.perAnno} month of pay per year of service, no less than ${O.min} and no more than ${O.max}, paid by banker’s draft. In firms with up to ${L.sogliaUnita} employees the amounts are halved. This sum is free of income tax and of social contributions: that is its advantage over compensation won in court, which can go higher, between ${L.tc.min} and ${L.tc.max} months of pay, but only after litigation with an uncertain outcome. Accepting the draft ends the employment on the dismissal date and waives any challenge: it is a final choice, to be made with the numbers in front of you.`; },
      body: (h) => { const L = h.P.licenziamento; return `
<h2>How to weigh the offer against a court claim</h2>
<p>The offer is certain, immediate and net. A court claim may be worth more, ${L.tc.min} to ${L.tc.max} months of pay in firms above the threshold, but it takes time and requires showing that the economic reason does not hold. If the employer proves that the job was abolished and that you could not be redeployed, the dismissal is lawful and compensation is nil. If instead the alleged fact does not exist, Constitutional Court ruling 128 of 2024 opened the door to reinstatement here too.</p>
<h2>An offer below the statutory one</h2>
<p>The employer may propose any figure, but only an offer made under article 6 of the decree, in the set amount and before the set body, enjoys the full tax exemption. A different sum, or one paid another way, is an ordinary settlement: always compare net amounts.</p>
<h2>People hired before 2015</h2>
<p>For people hired before ${h.date(L.pivot)} this offer does not exist. In larger firms an economic dismissal is preceded by a procedure before the Labour Inspectorate; an agreement is always possible, but without the special tax regime.</p>`; },
      faqs: (h) => { const O = h.P.licenziamento.offerta; return [
        { q: 'Until when can the employer make the settlement offer?', a: `Within the time limit for the out-of-court challenge, that is within ${h.P.impugnazione.giorniStragiudiziale} days of the letter. That is why the offer often comes with the dismissal or right after it.` },
        { q: 'If I accept the offer, can I still challenge the dismissal?', a: 'No. Accepting the draft ends the employment on the dismissal date and waives the challenge, even if you had already filed one.' },
        { q: 'Do part-years count in the offer?', a: `The statute speaks of ${O.perAnno} month of pay per year of service, with a minimum of ${O.min}: short service still earns the minimum. The tool accepts decimal years to approximate the proportion used in practice.` },
        { q: 'Where is the agreement signed?', a: 'Before one of the protected bodies named by statute: the conciliation board at the Labour Inspectorate, a union office, a certification board. Outside those bodies the waiver can be contested.' }]; },
    },
  },
  {
    id: 'costocausa', group: 'licenziamento', order: 4, mini: 'costocausa', related: ['termine', 'licenziamento', 'offerta'], sources: ['dpr115', 'l604'],
    it: {
      slug: 'impugnazione-licenziamento', nav: 'Impugnazione: costi', card: 'Contributo unificato, esenzione e avvocato pagato dallo Stato.',
      title: 'Impugnazione licenziamento 2026: quanto costa fare causa',
      description: 'Impugnazione del licenziamento: calcola il contributo unificato della causa, l’esenzione per reddito e se hai diritto al patrocinio a spese dello Stato.',
      h1: 'Impugnazione del licenziamento: quanto costa fare causa',
      intro: (h) => `Sotto ${h.eur(h.P.causa.limitePatrocinio * h.P.causa.moltiplicatoreEsenzione, 2)} di reddito non paghi il contributo unificato; sotto ${h.eur(h.P.causa.limitePatrocinio, 2)} lo Stato paga anche l’avvocato.`,
      resume: (h) => { const C = h.P.causa; return `Impugnare un licenziamento ha due tempi e due costi diversi. La prima impugnazione, quella scritta da spedire entro ${h.P.impugnazione.giorniStragiudiziale} giorni, non costa nulla: è una lettera, che puoi firmare tu o far inviare dal sindacato. Il ricorso al tribunale del lavoro richiede invece un avvocato e, in linea di principio, il contributo unificato, la tassa di iscrizione della causa. Nelle controversie individuali di lavoro questo contributo non è dovuto da chi ha un reddito imponibile fino a tre volte il limite del patrocinio a spese dello Stato, cioè fino a ${h.eur(C.limitePatrocinio * C.moltiplicatoreEsenzione, 2)}; sopra questa soglia si paga la metà dell’importo ordinario, che dipende dal valore della causa: da ${h.eur(C.scaglioni[0][1] / 2, 2)} a ${h.eur(C.scaglioni[C.scaglioni.length - 1][1] / 2)}. Chi ha un reddito familiare fino a ${h.eur(C.limitePatrocinio, 2)} può chiedere il patrocinio a spese dello Stato: l’avvocato viene pagato dallo Stato. Il compenso dell’avvocato, negli altri casi, non è fissato dalla legge.`; },
      body: (h) => { const C = h.P.causa; return `
<h2>Gli scaglioni del contributo unificato nel lavoro</h2>
<p>Per chi supera la soglia di esenzione, il contributo è la metà di quello civile ordinario. Gli importi qui sotto sono già dimezzati e valgono per il primo grado; in appello aumentano della metà.</p>
<table><thead><tr><th>Valore della causa</th><th>Contributo</th></tr></thead><tbody>${C.scaglioni.map(([max, imp], i) => `<tr><td>${max === null ? `oltre ${h.eur(C.scaglioni[i - 1][0] as number)}` : `fino a ${h.eur(max as number)}`}</td><td>${h.eur((imp as number) / 2, ((imp as number) / 2) % 1 ? 2 : 0)}</td></tr>`).join('')}</tbody></table>
<h2>Quale reddito conta</h2>
<p>Per l’esenzione dal contributo conta il tuo reddito imponibile personale, quello dell’ultima dichiarazione. Per il patrocinio a spese dello Stato si sommano invece i redditi di tutti i familiari conviventi, compresi quelli esenti. Il limite del patrocinio viene aggiornato ogni due anni con decreto: quello in vigore è del 22 aprile 2025; il prossimo aggiornamento non è ancora pubblicato.</p>
<h2>Se perdi la causa</h2>
<p>Il giudice può condannare chi perde a rimborsare le spese legali dell’altra parte. Il patrocinio a spese dello Stato copre il tuo avvocato, non questa condanna. È un rischio da valutare con chi ti assiste prima di depositare il ricorso.</p>`; },
      faqs: (h) => [
        { q: 'Posso impugnare il licenziamento da solo, senza avvocato?', a: 'La prima impugnazione sì: basta un atto scritto, firmato da te, che manifesti la volontà di contestare il licenziamento, spedito in modo da provare la data. Per il ricorso in tribunale serve invece un avvocato.' },
        { q: 'Il sindacato può impugnare al posto mio?', a: 'Sì. La legge ammette espressamente l’impugnazione fatta attraverso l’organizzazione sindacale. Assicurati che l’atto parta entro il termine e chiedi una copia con la prova di spedizione.' },
        { q: 'Come si chiede il patrocinio a spese dello Stato?', a: `Con una domanda al Consiglio dell’ordine degli avvocati del tribunale competente, con l’autocertificazione del reddito familiare, che non deve superare ${h.eur(h.P.causa.limitePatrocinio, 2)}. L’avvocato va scelto tra quelli iscritti nell’elenco apposito.` },
        { q: 'La conciliazione costa?', a: 'La richiesta di conciliazione davanti all’Ispettorato del lavoro o in sede sindacale non comporta il contributo unificato. Sospende anche la corsa verso il ricorso: se viene rifiutata, hai un nuovo termine per depositarlo.' }],
    },
    en: {
      slug: 'challenging-a-dismissal', nav: 'Challenging: costs', card: 'Court fee, exemption and a lawyer paid by the State.',
      title: 'Challenging a Dismissal in Italy 2026: What It Costs',
      description: 'Challenging a dismissal in Italy: work out the court fee for an employment claim, the income-based exemption and whether you qualify for state-funded legal aid.',
      h1: 'Challenging a dismissal in Italy: what a court claim costs',
      intro: (h) => `Below ${h.eur(h.P.causa.limitePatrocinio * h.P.causa.moltiplicatoreEsenzione, 2)} of income you pay no court fee; below ${h.eur(h.P.causa.limitePatrocinio, 2)} the State also pays your lawyer.`,
      resume: (h) => { const C = h.P.causa; return `Challenging a dismissal in Italy has two stages with two different costs. The first challenge, the written one to be sent within ${h.P.impugnazione.giorniStragiudiziale} days, costs nothing: it is a letter you can sign yourself or have a union send. The claim before the employment tribunal, by contrast, requires a lawyer and, in principle, the court fee known as the contributo unificato. In individual employment disputes this fee is not due from anyone whose taxable income is up to three times the legal-aid limit, that is up to ${h.eur(C.limitePatrocinio * C.moltiplicatoreEsenzione, 2)}; above that threshold you pay half the ordinary amount, which depends on the value of the claim: from ${h.eur(C.scaglioni[0][1] / 2, 2)} to ${h.eur(C.scaglioni[C.scaglioni.length - 1][1] / 2)}. Anyone with a household income of up to ${h.eur(C.limitePatrocinio, 2)} can apply for state-funded legal aid: the State then pays the lawyer. In all other cases the lawyer’s fee is not fixed by law.`; },
      body: (h) => { const C = h.P.causa; return `
<h2>Court fee bands in employment cases</h2>
<p>For people above the exemption threshold, the fee is half the ordinary civil one. The amounts below are already halved and apply at first instance; on appeal they rise by half.</p>
<table><thead><tr><th>Value of the claim</th><th>Fee</th></tr></thead><tbody>${C.scaglioni.map(([max, imp], i) => `<tr><td>${max === null ? `over ${h.eur(C.scaglioni[i - 1][0] as number)}` : `up to ${h.eur(max as number)}`}</td><td>${h.eur((imp as number) / 2, ((imp as number) / 2) % 1 ? 2 : 0)}</td></tr>`).join('')}</tbody></table>
<h2>Which income counts</h2>
<p>For the fee exemption what counts is your own taxable income from your last tax return. For state-funded legal aid the incomes of all household members are added together, including tax-exempt income. The legal-aid limit is updated every two years by decree: the one in force dates from 22 April 2025; the next update has not been published yet.</p>
<h2>If you lose</h2>
<p>The judge may order the losing side to refund the other side’s legal costs. Legal aid covers your own lawyer, not that order. It is a risk to weigh with whoever assists you before filing.</p>`; },
      faqs: (h) => [
        { q: 'Can I challenge a dismissal in Italy myself, without a lawyer?', a: 'The first challenge, yes: a written act signed by you, stating that you contest the dismissal and sent in a way that proves the date, is enough. The tribunal claim does require a lawyer.' },
        { q: 'Can a union challenge on my behalf?', a: 'Yes. The statute expressly allows a challenge made through a trade union. Make sure it leaves in time and ask for a copy with proof of sending.' },
        { q: 'How do I apply for state-funded legal aid?', a: `By applying to the Bar Council of the competent tribunal, with a self-declaration of household income, which must not exceed ${h.eur(h.P.causa.limitePatrocinio, 2)}. The lawyer must be chosen from the dedicated list.` },
        { q: 'Does conciliation cost anything?', a: 'A request for conciliation before the Labour Inspectorate or at a union office carries no court fee. It also pauses the run-up to the court claim: if it is refused, you get a fresh time limit to file.' }],
    },
  },
  {
    id: 'termine', group: 'licenziamento', order: 5, mini: 'termine', related: ['costocausa', 'licenziamento', 'giustacausa'], sources: ['l604', 'cpc', 'cc', 'l742'],
    it: {
      slug: 'termine-impugnazione-licenziamento', nav: 'Termine per impugnare', card: 'I due giorni da non superare: 60 giorni per impugnare, 180 per il ricorso.',
      title: 'Termine impugnazione licenziamento: 60 e 180 giorni, date',
      description: 'Termine di impugnazione del licenziamento: inserisci il giorno della lettera e vedi l’ultimo giorno dei 60 giorni e quello dei 180 per il ricorso al giudice.',
      h1: 'Termine di impugnazione del licenziamento: entro che giorno devi agire',
      intro: (h) => `Hai ${h.P.impugnazione.giorniStragiudiziale} giorni dalla lettera per impugnare per iscritto, poi ${h.P.impugnazione.giorniDeposito} per il ricorso. Inserisci la data: vedi i due ultimi giorni utili.`,
      resume: (h) => { const I = h.P.impugnazione; return `Il licenziamento va impugnato, a pena di decadenza, entro ${I.giorniStragiudiziale} giorni dalla ricezione della comunicazione scritta, oppure dalla comunicazione dei motivi se arrivano dopo. Basta qualsiasi atto scritto, anche non giudiziale, che renda nota la tua volontà di contestarlo: una raccomandata, una PEC, una lettera del sindacato. Questa prima impugnazione però perde efficacia se, entro i successivi ${I.giorniDeposito} giorni, non depositi il ricorso al tribunale del lavoro oppure non comunichi al datore la richiesta di un tentativo di conciliazione o di arbitrato. Se la conciliazione viene rifiutata o non si trova l’accordo per svolgerla, il ricorso va depositato entro ${I.giorniDopoRifiuto} giorni dal rifiuto. Nel conto non entra il giorno in cui ricevi la lettera; i festivi si contano; agosto non sospende nulla, perché la sospensione feriale non vale per le cause di lavoro. Superato anche uno solo di questi termini, il licenziamento diventa definitivo, anche se era illegittimo.`; },
      body: (h) => { const I = h.P.impugnazione; return `
<h2>Da quando partono i ${I.giorniDeposito} giorni</h2>
<p>La legge parla del « successivo termine » di ${I.giorniDeposito} giorni. Secondo l’orientamento dei giudici il secondo termine parte dal giorno in cui spedisci l’impugnazione, non dalla fine dei ${I.giorniStragiudiziale} giorni: chi impugna subito fa quindi partire subito anche il secondo conto. Lo strumento usa questa lettura, che è la più prudente: se non hai ancora impugnato, ti mostra la data più lontana possibile e ti avverte che spedendo prima si accorcia.</p>
<h2>Se l’ultimo giorno è festivo</h2>
<p>Il codice civile e il codice di procedura civile prorogano al primo giorno non festivo un termine che scade in un giorno festivo. Non conviene contarci: una raccomandata si spedisce senza difficoltà qualche giorno prima, e il sabato non è festivo per un atto stragiudiziale. Lo strumento segnala quando la scadenza cade nel fine settimana.</p>
<h2>La data che conta è quella di ricezione</h2>
<p>Il termine parte da quando la lettera arriva al tuo indirizzo, non da quando la leggi. Se non ritiri una raccomandata, la comunicazione si considera di regola avvenuta con il deposito dell’avviso: nel dubbio conta dal giorno dell’avviso di giacenza. Conserva la busta e ogni ricevuta.</p>`; },
      faqs: (h) => { const I = h.P.impugnazione; return [
        { q: 'Per rispettare i 60 giorni conta la spedizione o l’arrivo della mia impugnazione?', a: 'Per evitare la decadenza conta che tu spedisca l’atto entro il termine; ma deve poi arrivare al datore. Spedisci con raccomandata con ricevuta di ritorno o PEC, senza aspettare gli ultimi giorni.' },
        { q: 'Il licenziamento a voce ha un termine per essere impugnato?', a: `Il termine di ${I.giorniStragiudiziale} giorni decorre dalla comunicazione scritta. Un licenziamento solo orale è inefficace e non fa partire quel termine; restano i termini ordinari di prescrizione, ma conviene reagire subito per iscritto.` },
        { q: 'Ad agosto i termini si fermano?', a: 'No. La sospensione dei termini dal 1° al 31 agosto non si applica alle controversie di lavoro, e comunque riguarda i termini processuali: il conto dei giorni prosegue senza interruzione.' },
        { q: 'Che cosa succede se chiedo la conciliazione?', a: `La richiesta, comunicata al datore entro i ${I.giorniDeposito} giorni, mantiene efficace l’impugnazione. Se il datore rifiuta o non si raggiunge l’accordo per svolgerla, hai ${I.giorniDopoRifiuto} giorni dal rifiuto per depositare il ricorso.` }]; },
    },
    en: {
      slug: 'dismissal-challenge-deadline', nav: 'Deadline to challenge', card: 'The two days you must not miss: 60 days to challenge, 180 to file.',
      title: 'Dismissal Challenge Deadline Italy: 60 and 180 Days',
      description: 'Deadline to challenge a dismissal in Italy: enter the day you got the letter and see the last day of the 60-day limit and of the 180 days to file in court.',
      h1: 'Deadline to challenge a dismissal in Italy: your last day to act',
      intro: (h) => `You have ${h.P.impugnazione.giorniStragiudiziale} days from the letter to challenge in writing, then ${h.P.impugnazione.giorniDeposito} to file in court. Enter the date to see both last days.`,
      resume: (h) => { const I = h.P.impugnazione; return `In Italy a dismissal must be challenged, on pain of losing the right, within ${I.giorniStragiudiziale} days of receiving the written notice, or of receiving the reasons if they come later. Any written act, even out of court, that makes known your intention to contest it is enough: a registered letter, a certified email (PEC), a letter from a union. That first challenge, however, lapses unless, within the following ${I.giorniDeposito} days, you file a claim with the employment tribunal or notify the employer of a request for conciliation or arbitration. If conciliation is refused or no agreement is reached to hold it, the claim must be filed within ${I.giorniDopoRifiuto} days of the refusal. The day you receive the letter is not counted; public holidays are counted; August suspends nothing, because the summer suspension of court deadlines does not apply to employment cases. Miss any one of these limits and the dismissal becomes final, even if it was unlawful.`; },
      body: (h) => { const I = h.P.impugnazione; return `
<h2>When the ${I.giorniDeposito} days start</h2>
<p>The statute speaks of the “following period” of ${I.giorniDeposito} days. On the courts’ reading, the second period runs from the day you send your challenge, not from the end of the ${I.giorniStragiudiziale} days: challenge at once and the second count starts at once. The tool uses this reading, the more cautious one: if you have not challenged yet, it shows the latest possible date and warns that sending earlier brings it forward.</p>
<h2>If the last day is a holiday</h2>
<p>The Civil Code and the Code of Civil Procedure move a deadline that falls on a public holiday to the next working day. Do not rely on it: a registered letter can easily go a few days early, and Saturday is not a holiday for an out-of-court act. The tool flags a deadline that falls on a weekend.</p>
<h2>The date that counts is receipt</h2>
<p>Time runs from when the letter reaches your address, not from when you read it. If you do not collect a registered letter, notice is normally deemed given when the delivery slip is left: if in doubt, count from the day of the slip. Keep the envelope and every receipt.</p>`; },
      faqs: (h) => { const I = h.P.impugnazione; return [
        { q: 'For the 60 days, does sending or arrival of my challenge count?', a: 'To avoid losing the right, what matters is that you send the act within the limit; it must then reach the employer. Use registered post with return receipt or certified email, and do not wait for the last days.' },
        { q: 'Is there a deadline to challenge an oral dismissal?', a: `The ${I.giorniStragiudiziale}-day limit runs from written notice. A purely oral dismissal is ineffective and does not start that clock; ordinary limitation periods remain, but it is wise to react in writing at once.` },
        { q: 'Do the deadlines stop in August?', a: 'No. The suspension of time limits from 1 to 31 August does not apply to employment disputes, and in any case concerns procedural limits: the days keep running.' },
        { q: 'What happens if I ask for conciliation?', a: `The request, notified to the employer within the ${I.giorniDeposito} days, keeps your challenge alive. If the employer refuses or no agreement is reached to hold it, you have ${I.giorniDopoRifiuto} days from the refusal to file your claim.` }]; },
    },
  },
];
export default pages;
