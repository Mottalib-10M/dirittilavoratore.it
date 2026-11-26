/** Rubrica « Disabilità e assistenza »: quattro pagine sulla legge 104 e sui congedi di chi assiste. */
import type { PageDef } from '../lib/guide-types';

const pages: PageDef[] = [
  {
    id: 'l104', group: 'l104', order: 12, mini: 'l104', related: ['permessi104', 'straordinario104', 'aspettativa'], sources: ['l104', 'l106', 'tu151'],
    it: {
      slug: 'legge-104', nav: 'Legge 104: agevolazioni', card: 'Permessi, lavoro agile, congedo: cosa ti spetta secondo la tua situazione.',
      title: 'Legge 104 nel 2026: agevolazioni di lavoro che ti spettano',
      description: 'Legge 104 nel 2026: scopri in pochi tocchi se ti spettano i tre giorni di permesso, le due ore al giorno, il lavoro agile, il congedo e le 10 ore in più.',
      h1: 'Legge 104: quali agevolazioni di lavoro ti spettano',
      intro: (h) => `Con una disabilità grave riconosciuta, tua o di un familiare che assisti, hai diritto a ${h.P.l104.giorniMese} giorni di permesso pagato al mese. Scegli la tua situazione e vedi il resto.`,
      resume: (h) => { const A = h.P.l104; return `La legge 104 del 1992 riconosce agevolazioni di lavoro a due gruppi di persone: il lavoratore con una disabilità in situazione di gravità accertata, e il lavoratore che assiste una persona in quella situazione. Chi assiste ha diritto a ${A.giorniMese} giorni di permesso mensile retribuito, coperti da contribuzione figurativa, se la persona non è ricoverata a tempo pieno ed è il coniuge, la parte di un’unione civile, il convivente di fatto oppure un parente o affine entro il secondo grado; il terzo grado è ammesso solo se i genitori o il coniuge della persona mancano, sono deceduti, hanno compiuto sessantacinque anni o hanno patologie invalidanti. Il lavoratore con disabilità può scegliere tra gli stessi ${A.giorniMese} giorni al mese e ${A.oreGiorno} ore di permesso al giorno. Entrambi hanno priorità nell’accesso al lavoro agile. Dal 2026 la legge 106 del 2025 aggiunge ${A.oreL106} ore annue di permesso per visite, esami e cure a chi ha una malattia oncologica o un’invalidità di almeno il ${A.invaliditaL106} per cento, e ai genitori di un figlio minorenne in quella condizione.`; },
      body: (h) => `
<h2>Il verbale che serve</h2>
<p>Tutto parte dal verbale della commissione medica che riconosce la disabilità « in situazione di gravità » ai sensi dell’articolo 3, comma 3, della legge. Un’invalidità civile, anche al cento per cento, da sola non basta per i permessi; serve invece per le ${h.P.l104.oreL106} ore annue della legge del 2025, che guardano alla percentuale di invalidità o alla malattia oncologica.</p>
<h2>Più familiari per la stessa persona</h2>
<p>I permessi possono essere riconosciuti, su richiesta, a più lavoratori che assistono la stessa persona, ma si alternano: il totale resta di ${h.P.l104.giorniMese} giorni al mese. Per il congedo straordinario vale invece la regola opposta: non può essere riconosciuto a più di un lavoratore per la stessa persona, salvo i due genitori che si alternano per lo stesso figlio.</p>
<h2>Sede di lavoro e trasferimenti</h2>
<p>Chi assiste ha diritto a scegliere, quando è possibile, la sede di lavoro più vicina al domicilio della persona assistita, e non può essere trasferito senza il suo consenso. « Quando è possibile » significa che il datore può opporre ragioni organizzative reali: è un diritto condizionato, non automatico.</p>`,
      faqs: (h) => [
        { q: 'I permessi della legge 104 si possono usare per sé stessi?', a: `Sì, se la disabilità grave è tua: scegli ogni mese tra ${h.P.l104.giorniMese} giorni interi e ${h.P.l104.oreGiorno} ore al giorno. Chi assiste un familiare ha invece solo i giorni mensili, che può anche frazionare a ore.` },
        { q: 'Devo abitare con la persona che assisto per avere i permessi?', a: 'No, per i tre giorni mensili la convivenza non è richiesta. È invece una condizione del congedo straordinario fino a due anni.' },
        { q: 'I permessi 104 riducono ferie e tredicesima?', a: 'I giorni di permesso sono retribuiti e coperti da contribuzione figurativa. Gli effetti su ferie e mensilità aggiuntive dipendono dalla tua situazione e dal contratto: chiedi conferma all’ufficio del personale o al patronato.' },
        { q: 'Il datore di lavoro può rifiutare i permessi 104?', a: 'Non può negare un diritto riconosciuto dall’INPS, ma può chiederti di programmare le assenze quando è possibile. In caso di urgenza il permesso si prende comunque, avvisando appena puoi.' }],
    },
    en: {
      slug: 'law-104-benefits', nav: 'Law 104: benefits', card: 'Leave, remote work, carer leave: what you can claim in your situation.',
      title: 'Law 104 Italy 2026: Workplace Benefits You Can Claim',
      description: 'Law 104 in Italy in 2026: find out in a few taps whether you get the three paid days a month, two hours a day, remote-work priority and the 10 extra hours.',
      h1: 'Law 104 in Italy: which workplace benefits you can claim',
      intro: (h) => `With a recognised severe disability, yours or that of a relative you care for, you are entitled to ${h.P.l104.giorniMese} paid days of leave a month. Choose your situation to see the rest.`,
      resume: (h) => { const A = h.P.l104; return `Italy’s Law 104 of 1992 grants workplace benefits to two groups: the worker with a disability officially assessed as severe, and the worker who cares for a person in that situation. A carer is entitled to ${A.giorniMese} days of paid leave a month, with pension credits, if the person is not in full-time residential care and is the carer’s spouse, civil partner, cohabiting partner, or a relative or in-law up to the second degree; the third degree qualifies only if the person’s parents or spouse are missing, deceased, aged sixty-five or over, or have disabling conditions. A disabled worker may choose between the same ${A.giorniMese} days a month and ${A.oreGiorno} hours of leave a day. Both have priority for remote working. From 2026, Law 106 of 2025 adds ${A.oreL106} hours of leave a year for appointments, tests and treatment for people with cancer or a disability rating of at least ${A.invaliditaL106} per cent, and for parents of an under-age child in that condition.`; },
      body: (h) => `
<h2>The report you need</h2>
<p>Everything starts from the medical board’s report recognising a disability “in a situation of severity” under article 3(3) of the law. A civil-invalidity rating, even of one hundred per cent, is not enough for the monthly leave; it does matter for the ${h.P.l104.oreL106} hours a year under the 2025 law, which look at the invalidity percentage or a cancer diagnosis.</p>
<h2>Several relatives for the same person</h2>
<p>Leave can be granted, on request, to more than one worker caring for the same person, but they alternate: the total stays at ${h.P.l104.giorniMese} days a month. Extended carer leave follows the opposite rule: it cannot go to more than one worker for the same person, except two parents alternating for the same child.</p>
<h2>Workplace and transfers</h2>
<p>A carer has the right to choose, where possible, the workplace closest to the home of the person cared for, and cannot be transferred without consent. “Where possible” means the employer may raise genuine organisational reasons: it is a conditional right, not an automatic one.</p>`,
      faqs: (h) => [
        { q: 'Can Law 104 leave be used for yourself?', a: `Yes, if the severe disability is yours: each month you choose between ${h.P.l104.giorniMese} full days and ${h.P.l104.oreGiorno} hours a day. A carer has only the monthly days, which can also be split into hours.` },
        { q: 'Must I live with the person I care for to get the leave?', a: 'No, living together is not required for the three days a month. It is a condition for extended carer leave of up to two years.' },
        { q: 'Does Law 104 leave reduce holiday or the 13th month?', a: 'Leave days are paid and carry pension credits. The effect on holiday and extra monthly payments depends on your situation and agreement: ask the personnel office or an advice centre to confirm.' },
        { q: 'Can the employer refuse Law 104 leave?', a: 'It cannot deny a right recognised by INPS, but it can ask you to plan absences where possible. In an emergency you still take the leave and give notice as soon as you can.' }],
    },
  },
  {
    id: 'permessi104', group: 'l104', order: 13, mini: 'permessi104', related: ['l104', 'straordinario104', 'permessi'], sources: ['l104', 'inps3114', 'inps45'],
    it: {
      slug: 'permessi-legge-104', nav: 'Permessi 104: ore del mese', card: 'Giorni e ore di permesso al mese, anche con il part-time.',
      title: 'Permessi legge 104: giorni e ore al mese, anche part-time',
      description: 'Permessi legge 104: calcola giorni e ore di permesso al mese con il tuo orario, tempo pieno o part-time orizzontale e verticale, secondo le formule dell’INPS.',
      h1: 'Permessi legge 104: quante ore hai questo mese',
      intro: (h) => `A tempo pieno sono ${h.P.l104.giorniMese} giorni al mese. Con il part-time verticale fino al 50 per cento l’INPS li riduce: inserisci il tuo orario e vedi giorni e ore.`,
      resume: (h) => { const A = h.P.l104; return `I ${A.giorniMese} giorni di permesso mensile della legge 104 si possono prendere a giornate intere oppure a ore. Per chi lavora a tempo pieno il massimale orario del mese si ottiene dividendo l’orario settimanale per il numero di giorni lavorativi della settimana e moltiplicando per ${A.giorniMese}: con quaranta ore su cinque giorni sono ventiquattro ore. Il part-time orizzontale, cioè tutti i giorni con meno ore, non riduce i giorni: restano ${A.giorniMese}, ciascuno della durata della tua giornata. Il part-time verticale o misto, con attività solo in alcuni giorni, segue due regole fissate dall’INPS: se la tua percentuale è almeno del ${A.sogliaPartTime} per cento del tempo pieno, i giorni restano ${A.giorniMese}; se è fino al cinquanta per cento, si moltiplica ${A.giorniMese} per il rapporto tra il tuo orario settimanale e quello del tempo pieno e si arrotonda all’unità inferiore quando la frazione arriva fino a mezzo, a quella superiore quando lo supera. Lo strumento applica queste formule e gli esempi dell’INPS sono tra i suoi test.`; },
      body: (h) => `
<h2>Gli esempi dell’INPS</h2>
<p>Nel messaggio del 2018 l’INPS fa questo esempio: part-time verticale di 18 ore in un’azienda con tempo pieno di 38 ore. Il calcolo è 18 diviso 38 per ${h.P.l104.giorniMese}, cioè 1,42: la frazione non supera mezzo, quindi spetta un giorno al mese. Per il massimale orario lo stesso messaggio divide l’orario del part-time per i giorni lavorativi settimanali del tempo pieno: con 22 ore e cinque giorni sono 13 ore e 12 minuti al mese.</p>
<h2>Cosa è cambiato nel 2021</h2>
<p>La Cassazione ha ritenuto che il diritto ai permessi non possa essere compresso quando il part-time verticale supera la metà dell’orario ordinario. L’INPS si è adeguato con la circolare 45 del 2021: dal ${h.P.l104.sogliaPartTime} per cento in su i tre giorni spettano per intero. Chi aveva un part-time al 55 o al 60 per cento e riceveva due giorni può quindi chiedere il terzo.</p>
<h2>Giorni o ore, mese per mese</h2>
<p>Puoi usare nello stesso mese giorni interi e ore, finché non superi il massimale. Un permesso preso per un intero turno vale un giorno anche se il turno è notturno e cade a cavallo di due date. I giorni non usati non si riportano al mese successivo.</p>`,
      faqs: (h) => [
        { q: 'Nei mesi in cui lavoro a tempo pieno il part-time verticale riduce i permessi?', a: `No. La riduzione vale solo per i mesi in cui l’attività è limitata ad alcuni giorni: nei mesi lavorati a tempo pieno spettano ${h.P.l104.giorniMese} giorni interi.` },
        { q: 'Come si arrotonda il risultato della formula?', a: 'All’unità inferiore se la frazione arriva fino a 0,50, a quella superiore se la supera: 1,42 diventa 1 e 1,65 diventa 2. È la regola scritta dall’INPS.' },
        { q: 'I permessi a ore si possono prendere a mezz’ore?', a: 'L’INPS fissa il massimale in ore e minuti; la frazione minima utilizzabile dipende dall’organizzazione del datore e dal contratto collettivo. Chiedi all’ufficio del personale come vengono registrati.' },
        { q: 'Se assisto due familiari i giorni raddoppiano?', a: 'Sì, ma a una condizione: anche la seconda persona deve essere il coniuge, il partner o un parente o affine di primo grado; il secondo grado è ammesso solo se i suoi genitori o il coniuge hanno 65 anni, sono invalidi, deceduti o mancanti. La domanda si presenta all’INPS per ogni persona assistita.' }],
    },
    en: {
      slug: 'law-104-paid-leave-hours', nav: 'Law 104 leave: hours', card: 'Leave days and hours a month, part-time included.',
      title: 'Law 104 Paid Leave in Italy: Days and Hours per Month',
      description: 'Law 104 paid leave in Italy: work out days and hours of leave per month from your schedule, full time or horizontal and vertical part-time, using INPS formulas.',
      h1: 'Law 104 paid leave in Italy: how many hours you have this month',
      intro: (h) => `Full time, it is ${h.P.l104.giorniMese} days a month. With vertical part-time of up to 50 per cent INPS reduces them: enter your schedule to see days and hours.`,
      resume: (h) => { const A = h.P.l104; return `The ${A.giorniMese} days of monthly leave under Italy’s Law 104 can be taken as whole days or by the hour. For a full-time worker the monthly cap in hours is the weekly hours divided by the number of working days in the week, times ${A.giorniMese}: with forty hours over five days that is twenty-four hours. Horizontal part-time, meaning every day with fewer hours, does not reduce the days: they stay at ${A.giorniMese}, each as long as your working day. Vertical or mixed part-time, with work on some days only, follows two rules laid down by INPS, the social security institute: if your percentage is at least ${A.sogliaPartTime} per cent of full time, the days stay at ${A.giorniMese}; if it is up to fifty per cent, ${A.giorniMese} is multiplied by the ratio of your weekly hours to full-time hours and rounded down when the fraction is up to one half, up when it is more. The tool applies these formulas, and the INPS examples are among its tests.`; },
      body: (h) => `
<h2>The INPS examples</h2>
<p>In its 2018 message INPS gives this example: vertical part-time of 18 hours in a firm whose full time is 38 hours. The sum is 18 divided by 38 times ${h.P.l104.giorniMese}, that is 1.42: the fraction does not exceed one half, so one day a month is due. For the cap in hours the same message divides part-time hours by the full-time working days in the week: with 22 hours and five days that is 13 hours 12 minutes a month.</p>
<h2>What changed in 2021</h2>
<p>The Court of Cassation held that the right to leave cannot be cut back when vertical part-time exceeds half of ordinary hours. INPS followed with circular 45 of 2021: from ${h.P.l104.sogliaPartTime} per cent up, the three days are due in full. Someone on 55 or 60 per cent part-time who was getting two days can therefore ask for the third.</p>
<h2>Days or hours, month by month</h2>
<p>You can use whole days and hours in the same month as long as you stay within the cap. Leave taken for a whole shift counts as one day even if it is a night shift spanning two dates. Unused days do not carry over to the next month.</p>`,
      faqs: (h) => [
        { q: 'Does vertical part-time reduce leave in months I work full time?', a: `No. The reduction applies only to months when work is limited to some days: in months worked full time, ${h.P.l104.giorniMese} whole days are due.` },
        { q: 'How is the result of the formula rounded?', a: 'Down if the fraction is up to 0.50, up if it is more: 1.42 becomes 1 and 1.65 becomes 2. That is the rule INPS wrote.' },
        { q: 'Can hourly leave be taken in half-hours?', a: 'INPS sets the cap in hours and minutes; the smallest usable unit depends on how the employer is organised and on the collective agreement. Ask the personnel office how it is recorded.' },
        { q: 'If I care for two relatives, do the days double?', a: 'Yes, on one condition: the second person must also be your spouse, partner or a first-degree relative or in-law; the second degree qualifies only if their parents or spouse are 65 or over, disabled, deceased or missing. An application goes to INPS for each person cared for.' }],
    },
  },
  {
    id: 'straordinario104', group: 'l104', order: 14, mini: 'straordinario104', related: ['aspettativa', 'l104', 'permessi104'], sources: ['tu151', 'inps6'],
    it: {
      slug: 'congedo-straordinario-104', nav: 'Congedo straordinario', card: 'Quanto ricevi ogni mese e il tetto annuo dell’INPS.',
      title: 'Congedo straordinario legge 104: indennità e tetto 2026',
      description: 'Congedo straordinario legge 104: calcola l’indennità mensile sull’ultima retribuzione, il totale dell’anno e il confronto con il tetto INPS 2026 di 57.837 euro.',
      h1: 'Congedo straordinario legge 104: quanto prendi al mese',
      intro: (h) => `Ricevi un’indennità pari all’ultima retribuzione, voci fisse, entro un tetto annuo che nel 2026 è di ${h.eur(h.P.straordinario104.tettoAnnuo)} contributi compresi. Inserisci la tua.`,
      resume: (h) => { const S = h.P.straordinario104; return `Il congedo straordinario permette a chi convive con un familiare con disabilità grave di assentarsi dal lavoro fino a due anni nell’arco della vita lavorativa, conservando il posto e ricevendo un’indennità. Spetta secondo un ordine di priorità fissato dalla legge: prima il coniuge, la parte dell’unione civile o il convivente di fatto; poi, se mancano, sono deceduti o hanno patologie invalidanti, il padre o la madre; poi uno dei figli conviventi, uno dei fratelli o delle sorelle conviventi e infine un parente o affine convivente entro il terzo grado. Il datore deve concederlo entro trenta giorni dalla richiesta. L’indennità corrisponde all’ultima retribuzione, limitata alle voci fisse e continuative, ed è accompagnata dalla contribuzione figurativa; indennità e contributi insieme non possono superare un tetto annuo rivalutato ogni anno, pari a ${h.eur(S.tettoAnnuo)} nel 2026. Il valore del 2027 non è ancora pubblicato. La persona assistita non deve essere ricoverata a tempo pieno, salvo che i sanitari chiedano la presenza di chi assiste.`; },
      body: (h) => `
<h2>Perché l’indennità massima è più bassa del tetto</h2>
<p>Il tetto di ${h.eur(h.P.straordinario104.tettoAnnuo)} copre due cose: l’indennità che ricevi e i contributi figurativi accreditati per la pensione. L’INPS ricava quindi dal tetto un importo massimo di indennità più basso, pubblicato nella stessa circolare. Lo strumento confronta la tua indennità annua con il tetto intero e ti avverte quando lo superi; per retribuzioni vicine al limite il valore esatto è quello comunicato dall’INPS.</p>
<h2>Cosa non matura durante il congedo</h2>
<p>Durante il congedo straordinario non maturano ferie, tredicesima e trattamento di fine rapporto. Il periodo è però coperto da contribuzione figurativa, quindi conta per la pensione. Il congedo si può frazionare, anche a giorni: tra un periodo e l’altro serve la ripresa effettiva del lavoro, altrimenti i giorni non lavorati in mezzo vengono contati.</p>
<h2>Convivenza</h2>
<p>La convivenza è una condizione per tutti tranne i genitori. La legge precisa che il diritto spetta anche quando la convivenza viene instaurata dopo la richiesta di congedo: non è più necessario trasferirsi prima di presentare la domanda.</p>`,
      faqs: () => [
        { q: 'Chi paga il congedo straordinario?', a: 'L’indennità è anticipata dal datore di lavoro in busta paga, con le modalità della maternità, e poi recuperata sui contributi dovuti all’INPS. La domanda si presenta all’INPS.' },
        { q: 'Posso prendere permessi 104 e congedo straordinario nello stesso mese?', a: 'Sì, purché in giornate diverse: l’INPS ammette il cumulo nello stesso mese dei giorni di congedo straordinario e dei permessi mensili.' },
        { q: 'Due fratelli possono dividere i due anni per lo stesso genitore?', a: 'I due anni sono un tetto per ciascuna persona assistita: se un familiare ne usa una parte, agli altri resta solo la differenza. E il congedo non può essere riconosciuto a più di un lavoratore nello stesso periodo.' },
        { q: 'Durante il congedo posso lavorare altrove?', a: 'No. Il congedo serve all’assistenza: svolgere un’altra attività lavorativa nello stesso periodo è incompatibile e può avere conseguenze disciplinari e sull’indennità.' }],
    },
    en: {
      slug: 'extended-carer-leave', nav: 'Extended carer leave', card: 'What you get each month and the INPS yearly cap.',
      title: 'Extended Carer Leave in Italy 2026: Monthly Pay and Cap',
      description: 'Extended carer leave in Italy (congedo straordinario): work out the monthly allowance from your last pay, the yearly total and the 2026 INPS cap of €57,837.',
      h1: 'Extended carer leave in Italy: what you get each month',
      intro: (h) => `You receive an allowance equal to your last pay, fixed items only, within a yearly cap that in 2026 is ${h.eur(h.P.straordinario104.tettoAnnuo)} including contributions. Enter yours.`,
      resume: (h) => { const S = h.P.straordinario104; return `Extended carer leave (congedo straordinario) lets someone who lives with a severely disabled relative take up to two years off work over their working life, keeping the job and receiving an allowance. It goes in an order of priority set by statute: first the spouse, civil partner or cohabiting partner; then, if they are missing, deceased or have disabling conditions, the father or mother; then one of the children living with the person, one of the brothers or sisters living with them, and finally a relative or in-law up to the third degree living with them. The employer must grant it within thirty days of the request. The allowance matches the last pay, limited to fixed and continuing items, and comes with pension credits; allowance and credits together cannot exceed a yearly cap revalued each year, ${h.eur(S.tettoAnnuo)} in 2026. The 2027 figure has not been published yet. The person cared for must not be in full-time residential care, unless medical staff ask for the carer’s presence.`; },
      body: (h) => `
<h2>Why the maximum allowance is below the cap</h2>
<p>The cap of ${h.eur(h.P.straordinario104.tettoAnnuo)} covers two things: the allowance you receive and the notional contributions credited towards your pension. INPS therefore derives a lower maximum allowance from the cap, published in the same circular. The tool compares your yearly allowance with the whole cap and warns you when you exceed it; for pay close to the limit, the exact figure is the one INPS gives.</p>
<h2>What does not accrue during the leave</h2>
<p>During extended carer leave no holiday, 13th month or severance pay accrues. The period does carry pension credits, so it counts towards your pension. The leave can be split, even into days: between two periods you must actually return to work, otherwise the non-working days in between are counted.</p>
<h2>Living together</h2>
<p>Living with the person is a condition for everyone except parents. The statute specifies that the right also exists when cohabitation begins after the request for leave: you no longer need to move in before applying.</p>`,
      faqs: () => [
        { q: 'Who pays extended carer leave?', a: 'The employer advances the allowance through payroll, in the same way as maternity pay, and recovers it from contributions due to INPS. The application is made to INPS.' },
        { q: 'Can I take Law 104 leave and extended carer leave in the same month?', a: 'Yes, provided they fall on different days: INPS allows days of extended carer leave and monthly leave to be combined in the same month.' },
        { q: 'Can two siblings split the two years for the same parent?', a: 'The two years are a cap for each person cared for: if one relative uses part of it, only the balance is left for the others. And the leave cannot go to more than one worker in the same period.' },
        { q: 'Can I work elsewhere during the leave?', a: 'No. The leave exists for care: doing other work in the same period is incompatible and can have disciplinary consequences and affect the allowance.' }],
    },
  },
  {
    id: 'aspettativa', group: 'l104', order: 15, mini: 'aspettativa', related: ['straordinario104', 'l104', 'lutto'], sources: ['l53', 'dm278', 'tu151', 'l106'],
    it: {
      slug: 'aspettativa-retribuita-104', nav: 'Aspettativa: cosa resta', card: 'Quanti giorni restano sui due anni, pagati o non pagati.',
      title: 'Aspettativa retribuita 104: giorni che restano sui due anni',
      description: 'Aspettativa retribuita con la legge 104 o non retribuita per gravi motivi: calcola quanti giorni ti restano sul tetto comune di due anni nella vita lavorativa.',
      h1: 'Aspettativa retribuita 104 o non retribuita: quanto ti resta',
      intro: () => 'L’assenza pagata è il congedo straordinario; quella non pagata è il congedo per gravi motivi familiari. Hanno un solo tetto di due anni: inserisci i giorni già presi.',
      resume: (h) => { const S = h.P.straordinario104; return `Quando si parla di « aspettativa per la 104 » si intendono in realtà due congedi diversi. Il primo è il congedo straordinario per assistere un familiare convivente con disabilità grave: è retribuito, con un’indennità pari all’ultima retribuzione entro un tetto annuo. Il secondo è il congedo per gravi e documentati motivi familiari previsto dalla legge 53 del 2000: dura al massimo due anni, continuativi o frazionati, conserva il posto ma non dà diritto alla retribuzione, non conta nell’anzianità né ai fini della pensione, e durante il congedo non si può svolgere alcun lavoro. I due congedi non si sommano: il congedo straordinario si prende dentro il limite dei due anni del congedo per gravi motivi, quindi ogni giorno usato con l’uno riduce anche l’altro. Il limite è di due anni nell’arco di tutta la vita lavorativa, cioè ${S.giorniTotali} giorni; le frazioni inferiori al mese si sommano e ogni trenta giorni valgono un mese. Si contano anche i festivi e i giorni non lavorativi compresi nel periodo.`; },
      body: (h) => `
<h2>Quali sono i « gravi motivi »</h2>
<p>Il regolamento del 2000 li elenca: le necessità familiari che derivano dal decesso di un familiare; le situazioni che richiedono un impegno particolare nella cura o nell’assistenza; le situazioni di grave disagio personale, esclusa la malattia; le patologie acute o croniche di un familiare che richiedono assistenza continuativa o la partecipazione attiva nel trattamento. Riguardano la famiglia anagrafica, i familiari a cui la legge impone gli alimenti e i parenti o affini con disabilità entro il terzo grado, anche non conviventi.</p>
<h2>La risposta del datore</h2>
<p>Il contratto collettivo regola la procedura. Dove non la regola, il datore deve pronunciarsi entro dieci giorni dalla richiesta e motivare un eventuale rifiuto o un rinvio. Alla fine del rapporto di lavoro deve rilasciarti un’attestazione dei periodi di congedo già fruiti: serve al datore successivo per calcolare quanto resta.</p>
<h2>Il nuovo congedo per chi è malato</h2>
<p>Dal 2026 la legge 106 del 2025 prevede un congedo distinto, fino a ${h.P.straordinario104.mesiL106} mesi, per il dipendente che ha una malattia oncologica oppure invalidante o cronica con invalidità di almeno il ${h.P.l104.invaliditaL106} per cento. Non è retribuito, conserva il posto e decorre dopo l’esaurimento delle altre assenze giustificate. Riguarda la malattia del lavoratore, non l’assistenza a un familiare.</p>`,
      faqs: () => [
        { q: 'L’aspettativa non retribuita per gravi motivi si può riscattare per la pensione?', a: 'Sì. Il periodo non è coperto da contributi, ma la legge consente di riscattarlo o di versare i contributi secondo le regole della prosecuzione volontaria.' },
        { q: 'I due anni si contano per ogni datore di lavoro?', a: 'No, valgono per tutta la vita lavorativa. Per questo il datore rilascia l’attestazione dei periodi fruiti, da consegnare a chi ti assume dopo.' },
        { q: 'Un sabato e una domenica in mezzo al congedo contano?', a: 'Sì, i giorni festivi e non lavorativi compresi nel periodo di congedo si contano. Tra due periodi frazionati, invece, non contano se in mezzo hai ripreso davvero a lavorare.' },
        { q: 'Posso chiedere prima il congedo retribuito e poi quello non retribuito?', a: 'Sì, nell’ordine che preferisci, se hai i requisiti di entrambi. Ma la somma dei due non può superare i due anni: finito il tetto, non resta nulla né dell’uno né dell’altro.' }],
    },
    en: {
      slug: 'paid-carer-leave-or-unpaid', nav: 'Carer leave: what is left', card: 'How many days are left of the two years, paid or unpaid.',
      title: 'Paid or Unpaid Carer Leave in Italy: Days You Have Left',
      description: 'Paid carer leave under Law 104 or unpaid leave for serious family reasons in Italy: work out how many days you have left of the shared two-year lifetime cap.',
      h1: 'Paid or unpaid carer leave in Italy: what you have left',
      intro: () => 'The paid absence is extended carer leave; the unpaid one is leave for serious family reasons. They share one two-year cap: enter the days already taken.',
      resume: (h) => { const S = h.P.straordinario104; return `When people in Italy speak of “aspettativa for Law 104” they really mean two different kinds of leave. The first is extended carer leave to look after a severely disabled relative you live with: it is paid, with an allowance equal to your last pay within a yearly cap. The second is leave for serious, documented family reasons under Law 53 of 2000: it lasts at most two years, continuous or split, keeps your job but carries no pay, does not count towards length of service or pension, and no work of any kind may be done during it. The two do not add up: extended carer leave is taken within the two-year limit of leave for serious reasons, so each day used under one also reduces the other. The limit is two years over your whole working life, that is ${S.giorniTotali} days; periods shorter than a month are added together and every thirty days count as one month. Public holidays and non-working days falling within the period are counted too.`; },
      body: (h) => `
<h2>What counts as “serious reasons”</h2>
<p>The 2000 regulation lists them: family needs arising from the death of a relative; situations requiring particular commitment to care or assistance; situations of serious personal hardship, illness excluded; acute or chronic conditions of a relative needing continuous care or active involvement in treatment. They cover your registered household, relatives to whom the law says you owe maintenance, and disabled relatives or in-laws up to the third degree, even if not living with you.</p>
<h2>The employer’s answer</h2>
<p>The collective agreement governs the procedure. Where it does not, the employer must reply within ten days of the request and give reasons for any refusal or postponement. When the job ends it must give you a statement of leave already taken: the next employer needs it to work out what is left.</p>
<h2>The new leave for workers who are ill</h2>
<p>From 2026, Law 106 of 2025 provides a separate leave of up to ${h.P.straordinario104.mesiL106} months for an employee with cancer, or with a disabling or chronic illness rated at least ${h.P.l104.invaliditaL106} per cent. It is unpaid, keeps the job and starts once other justified absences are used up. It concerns the worker’s own illness, not care for a relative.</p>`,
      faqs: () => [
        { q: 'Can unpaid leave for serious reasons be bought back for pension purposes?', a: 'Yes. The period carries no contributions, but the law lets you redeem it or pay contributions under the voluntary-continuation rules.' },
        { q: 'Are the two years counted per employer?', a: 'No, they apply to your whole working life. That is why the employer issues a statement of periods taken, to hand to whoever hires you next.' },
        { q: 'Do a Saturday and Sunday in the middle of the leave count?', a: 'Yes, public holidays and non-working days within the leave period are counted. Between two separate periods they do not count if you actually went back to work in between.' },
        { q: 'Can I take the paid leave first and the unpaid one afterwards?', a: 'Yes, in whichever order you prefer, if you meet the conditions for both. But the two together cannot exceed two years: once the cap is reached nothing is left of either.' }],
    },
  },
];
export default pages;
