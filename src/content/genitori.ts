/** Rubrica « Nascita e figli »: maternità, congedo parentale, paternità, malattia del figlio. */
import type { PageDef } from '../lib/guide-types';

const pages: PageDef[] = [
  {
    id: 'maternita', group: 'genitori', order: 16, mini: 'maternita', related: ['facoltativa', 'parentale', 'paternita'], sources: ['tu151'],
    it: {
      slug: 'maternita-obbligatoria', nav: 'Maternità obbligatoria', card: 'Le date di inizio e fine dei cinque mesi e l’indennità.',
      title: 'Maternità obbligatoria 2026: date di inizio, fine, indennità',
      description: 'Maternità obbligatoria: inserisci la data presunta del parto e scegli 2+3, 1+4 o cinque mesi dopo: vedi inizio e fine del congedo e l’indennità INPS all’80%.',
      h1: 'Maternità obbligatoria: da quando a quando, e quanto prendi',
      intro: (h) => `Sono cinque mesi in tutto, pagati all’${h.P.maternita.pct} per cento: ${h.P.maternita.mesiPrima} prima del parto e ${h.P.maternita.mesiDopo} dopo, oppure spostati verso il dopo. Inserisci la data presunta.`,
      resume: (h) => { const Mt = h.P.maternita; return `Il congedo di maternità è il periodo in cui la lavoratrice non può essere adibita al lavoro: non è una scelta, ed è per questo che si chiama obbligatorio. Dura cinque mesi. La regola generale lo colloca nei ${Mt.mesiPrima} mesi che precedono la data presunta del parto e nei ${Mt.mesiDopo} mesi successivi alla nascita. La legge consente due varianti, entrambe a condizione che il medico specialista del Servizio sanitario e il medico competente attestino che non c’è rischio per la salute della madre e del bambino: lavorare fino all’ottavo mese compiuto, con un mese prima e quattro dopo, oppure lavorare fino al parto e prendere tutti i cinque mesi dopo la nascita. Se il bambino nasce dopo la data presunta, i giorni tra le due date si aggiungono; se nasce prima, i giorni non goduti prima si recuperano dopo. Per tutto il periodo l’INPS paga un’indennità pari all’${Mt.pct} per cento della retribuzione; molti contratti collettivi la integrano fino al cento per cento.`; },
      body: (h) => `
<h2>Come sono calcolate le date</h2>
<p>Lo strumento parte dalla data presunta scritta nel certificato di gravidanza e conta i mesi secondo il calendario comune. Con la regola dei ${h.P.maternita.mesiPrima} mesi prima, il congedo inizia nello stesso giorno del mese di due mesi prima. Le date definitive le fissa l’INPS sulla domanda, e cambiano con la data effettiva del parto: quelle che vedi servono a organizzarti con il datore.</p>
<h2>Quando l’astensione comincia prima</h2>
<p>Se la gravidanza presenta complicanze, o se le condizioni di lavoro sono pregiudizievoli e non puoi essere spostata ad altre mansioni, l’astensione può essere anticipata con un provvedimento dell’azienda sanitaria o dell’Ispettorato del lavoro. Quel periodo si aggiunge ai cinque mesi e ha la stessa indennità.</p>
<h2>La domanda</h2>
<p>La domanda si presenta all’INPS in via telematica prima dell’inizio del congedo, con il certificato medico di gravidanza trasmesso dal medico. Dopo la nascita va comunicata la data del parto entro trenta giorni. Per le dipendenti l’indennità è di regola anticipata dal datore in busta paga.</p>`,
      faqs: (h) => [
        { q: 'Posso rinunciare alla maternità obbligatoria e continuare a lavorare?', a: 'No. È un divieto di adibire al lavoro posto a tutela della salute: puoi solo spostare i cinque mesi verso il dopo parto, con le attestazioni mediche richieste. Il datore che ti fa lavorare nel periodo vietato commette un reato, anche se eri d’accordo.' },
        { q: 'Se il parto avviene prima della data presunta perdo dei giorni?', a: 'No. I giorni non goduti prima del parto si aggiungono al periodo successivo, anche se in questo modo il congedo supera complessivamente i cinque mesi. Vale anche per un parto molto prematuro: tutto il periodo non goduto prima si sposta dopo la nascita.' },
        { q: `L’indennità dell’${h.P.maternita.pct} per cento si calcola sul netto?`, a: 'No, sulla retribuzione media giornaliera lorda del mese precedente l’inizio del congedo, secondo le regole dell’INPS. La cifra dello strumento è una stima sulla retribuzione mensile che inserisci. La busta paga del mese precedente il congedo è la guida migliore.' },
        { q: 'Durante la maternità maturo ferie e anzianità?', a: 'Sì. Il congedo di maternità è computato nell’anzianità di servizio a tutti gli effetti, compresi quelli relativi alla tredicesima e alle ferie. I mesi di congedo valgono come lavoro anche per la progressione di carriera: uno scatto legato all’anzianità non viene rinviato dall’assenza.' }],
    },
    en: {
      slug: 'compulsory-maternity-leave', nav: 'Maternity leave', card: 'Start and end dates of the five months, and the allowance.',
      title: 'Maternity Leave in Italy 2026: Start and End Dates, Pay',
      description: 'Maternity leave in Italy: enter your due date and choose 2+3, 1+4 or five months after the birth to see when leave starts and ends and the 80% INPS allowance.',
      h1: 'Compulsory maternity leave in Italy: your dates and your pay',
      intro: (h) => `It is five months in all, paid at ${h.P.maternita.pct} per cent: ${h.P.maternita.mesiPrima} before the birth and ${h.P.maternita.mesiDopo} after, or shifted towards after. Enter your due date.`,
      resume: (h) => { const Mt = h.P.maternita; return `Maternity leave in Italy is the period during which an employee may not be put to work: it is not a choice, which is why it is called compulsory. It lasts five months. The general rule places it in the ${Mt.mesiPrima} months before the due date and the ${Mt.mesiDopo} months after the birth. The law allows two variants, both on condition that the National Health Service specialist and the occupational doctor certify there is no risk to the health of mother or baby: working until the end of the eighth month, with one month before and four after, or working until the birth and taking all five months afterwards. If the baby is born after the due date, the days between the two dates are added; if earlier, the days not taken before are recovered afterwards. Throughout, INPS, the social security institute, pays an allowance of ${Mt.pct} per cent of pay; many collective agreements top it up to one hundred per cent.`; },
      body: (h) => `
<h2>How the dates are worked out</h2>
<p>The tool starts from the due date on the pregnancy certificate and counts months by the ordinary calendar. Under the rule of ${h.P.maternita.mesiPrima} months before, leave starts on the same day of the month two months earlier. INPS fixes the final dates on your application, and they move with the actual date of birth: the ones you see are for planning with your employer.</p>
<h2>When leave starts earlier</h2>
<p>If the pregnancy has complications, or if working conditions are harmful and you cannot be moved to other duties, leave can be brought forward by a decision of the local health authority or the Labour Inspectorate. That period is added to the five months and carries the same allowance.</p>
<h2>The application</h2>
<p>You apply to INPS online before leave starts, with the pregnancy certificate sent by the doctor. After the birth you must report the date of birth within thirty days. For employees the allowance is normally advanced by the employer through payroll.</p>`,
      faqs: (h) => [
        { q: 'Can I waive compulsory maternity leave in Italy and keep working?', a: 'No. It is a ban on work imposed to protect health: you can only shift the five months towards after the birth, with the medical certificates required. An employer who puts you to work during the banned period commits an offence, even if you agreed.' },
        { q: 'If the baby comes before the due date, do I lose days?', a: 'No. Days not taken before the birth are added to the period after it, even if leave then exceeds five months in total. This holds for a very premature birth too: the whole period you did not use before is moved to after the birth, when the baby most needs you.' },
        { q: `Is the ${h.P.maternita.pct} per cent allowance based on net pay?`, a: 'No, on average gross daily pay in the month before leave starts, under INPS rules. The tool’s figure is an estimate on the monthly pay you enter. Your payslip for the month before leave is the best guide to the real base INPS will use.' },
        { q: 'Do holiday and seniority accrue during maternity leave?', a: 'Yes. Maternity leave counts in full towards length of service, including for the 13th month and holiday. The months of leave are treated as time worked for career progression too, so a pay rise or grade linked to seniority is not pushed back by the absence.' }],
    },
  },
  {
    id: 'facoltativa', group: 'genitori', order: 17, mini: 'facoltativa', related: ['parentale', 'maternita', 'figlio'], sources: ['tu151', 'inps251'],
    it: {
      slug: 'maternita-facoltativa', nav: 'Maternità facoltativa', card: 'Quanti mesi restano alla madre, al padre e alla coppia.',
      title: 'Maternità facoltativa 2026: mesi che restano ai genitori',
      description: 'Maternità facoltativa (congedo parentale): calcola i mesi che restano alla madre, al padre e alla coppia, fino ai 14 anni, con il mese in più del padre.',
      h1: 'Maternità facoltativa: quanti mesi restano a te e alla coppia',
      intro: (h) => `La madre ha ${h.P.parentale.madre} mesi, il padre ${h.P.parentale.padre}, la coppia ${h.P.parentale.coppia} in tutto, fino ai ${h.P.parentale.etaMax} anni del figlio. Inserisci i mesi già presi.`,
      resume: (h) => { const Pp = h.P.parentale; return `Quella che molti chiamano ancora maternità facoltativa è il congedo parentale: un periodo di astensione dal lavoro che ciascun genitore può prendere dopo il congedo obbligatorio, per ogni figlio. Dal 2026 il diritto dura fino ai ${Pp.etaMax} anni di vita del bambino per i lavoratori dipendenti. I limiti sono tre e si combinano. La madre può astenersi per un periodo continuativo o frazionato non superiore a ${Pp.madre} mesi. Il padre può astenersi per ${Pp.padre} mesi, che diventano ${Pp.padreBonus} se ne prende almeno ${Pp.sogliaPadre}. I due insieme non possono superare ${Pp.coppia} mesi, elevati a ${Pp.coppiaBonus} quando il padre raggiunge quella soglia. Il genitore solo ha diritto a ${Pp.solo} mesi. I mesi che un genitore non usa non passano all’altro oltre il suo limite individuale: una madre che ha già preso ${Pp.madre} mesi non può prenderne altri, anche se il padre non ne ha usato nessuno. Lo strumento sottrae i mesi già presi e ti dice quanto resta a ciascuno e alla coppia.`; },
      body: (h) => { const Pp = h.P.parentale; return `
<h2>Mesi di congedo e mesi pagati non sono la stessa cosa</h2>
<p>Questa pagina conta quanti mesi puoi ancora assentarti. Quanti di quei mesi sono indennizzati, e in che misura, è un’altra domanda: su ${Pp.coppia} o ${Pp.coppiaBonus} mesi di congedo, solo ${Pp.mesiIndennizzati} sono pagati in ogni caso, e i restanti lo sono solo sotto una soglia di reddito. Lo trovi nella pagina sul congedo parentale.</p>
<h2>A giorni o a ore</h2>
<p>Il congedo si può prendere a mesi, a giorni e anche a ore, secondo le regole del contratto collettivo o, in mancanza, per metà dell’orario giornaliero. Per convertire in mesi i periodi frazionati si sommano i giorni: lo strumento accetta i decimali, per esempio 2,5 mesi.</p>
<h2>Genitore solo</h2>
<p>È genitore solo chi non può contare sull’altro: per morte, abbandono, mancato riconoscimento del figlio o affidamento esclusivo. In questi casi il limite individuale sale a ${Pp.solo} mesi. Con l’affidamento esclusivo spetta al genitore affidatario anche il congedo indennizzato riconosciuto complessivamente alla coppia.</p>`; },
      faqs: (h) => [
        { q: 'Maternità facoltativa e congedo parentale sono la stessa cosa?', a: 'Sì. « Maternità facoltativa » è il vecchio nome; la legge parla di congedo parentale, e spetta alla madre come al padre. La madre può iniziarlo subito dopo il congedo obbligatorio; il padre dalla nascita del figlio, anche mentre la madre è ancora in maternità.' },
        { q: 'Posso prendere il congedo parentale mentre l’altro genitore non lavora?', a: 'Sì. Il diritto di ciascun genitore non dipende dalla condizione lavorativa dell’altro: spetta anche se l’altro è disoccupato, autonomo o casalingo. I limiti di durata si contano invece insieme, per i due genitori, quando entrambi sono lavoratori dipendenti con diritto al congedo.' },
        { q: 'I due genitori possono prenderlo nello stesso periodo?', a: `Sì, anche contemporaneamente. Conta solo che ciascuno resti nel proprio limite e che insieme non superiate ${h.P.parentale.coppia} mesi, o ${h.P.parentale.coppiaBonus} con il mese in più del padre. I giorni presi insieme si contano due volte sul totale della coppia. Controllate prima il saldo.` },
        { q: 'Con due gemelli i mesi raddoppiano?', a: 'Sì. Il congedo parentale spetta per ogni bambino: con un parto gemellare ogni genitore ha i propri mesi per ciascun figlio. Lo stesso vale per l’adozione o l’affidamento di più minori: ogni bambino apre il proprio diritto, contato dal suo ingresso in famiglia.' }],
    },
    en: {
      slug: 'optional-maternity-leave', nav: 'Optional leave: months', card: 'How many months are left for the mother, the father and the couple.',
      title: 'Optional Maternity Leave in Italy 2026: Months Left',
      description: 'Optional maternity leave in Italy (parental leave): work out the months left for mother, father and the couple until the child is 14, with the father’s bonus.',
      h1: 'Optional maternity leave in Italy: how many months you have left',
      intro: (h) => `The mother has ${h.P.parentale.madre} months, the father ${h.P.parentale.padre}, the couple ${h.P.parentale.coppia} in all, until the child is ${h.P.parentale.etaMax}. Enter the months already taken.`,
      resume: (h) => { const Pp = h.P.parentale; return `What many Italians still call optional maternity leave (maternità facoltativa) is parental leave: time off work that each parent can take after compulsory leave, for each child. From 2026 the right lasts until the child is ${Pp.etaMax} for employees. There are three limits, which combine. The mother may be off for a continuous or split period of no more than ${Pp.madre} months. The father may be off for ${Pp.padre} months, which become ${Pp.padreBonus} if he takes at least ${Pp.sogliaPadre}. The two together cannot exceed ${Pp.coppia} months, raised to ${Pp.coppiaBonus} when the father reaches that threshold. A single parent is entitled to ${Pp.solo} months. Months one parent does not use do not pass to the other beyond that parent’s own limit: a mother who has already taken ${Pp.madre} months cannot take more, even if the father has used none. The tool subtracts the months already taken and tells you what is left for each parent and for the couple.`; },
      body: (h) => { const Pp = h.P.parentale; return `
<h2>Months of leave and paid months are not the same thing</h2>
<p>This page counts how many more months you can be off. How many of those months are paid, and at what rate, is another question: of ${Pp.coppia} or ${Pp.coppiaBonus} months of leave, only ${Pp.mesiIndennizzati} are paid in every case, and the rest only below an income threshold. See the page on parental leave pay.</p>
<h2>By the day or by the hour</h2>
<p>Leave can be taken in months, days or even hours, under the rules of the collective agreement or, failing that, for half the daily working time. To convert split periods into months, days are added up: the tool accepts decimals, for example 2.5 months.</p>
<h2>Single parent</h2>
<p>A single parent is one who cannot rely on the other: because of death, abandonment, non-recognition of the child or sole custody. In those cases the individual limit rises to ${Pp.solo} months. With sole custody, the custodial parent also gets the paid leave granted to the couple as a whole.</p>`; },
      faqs: (h) => [
        { q: 'Are optional maternity leave and parental leave the same thing in Italy?', a: 'Yes. “Maternità facoltativa” is the old name; the statute speaks of parental leave, and it belongs to the mother and the father alike. The mother can start it right after compulsory leave; the father from the birth of the child, even while the mother is still on maternity leave.' },
        { q: 'Can I take parental leave while the other parent is not working?', a: 'Yes. Each parent’s right does not depend on the other’s work status: it applies even if the other is unemployed, self-employed or at home. The only exception concerns the limits themselves, which are counted for the two parents together when both are employees.' },
        { q: 'Can both parents take it at the same time?', a: `Yes, even simultaneously. What matters is that each stays within their own limit and that together you do not exceed ${h.P.parentale.coppia} months, or ${h.P.parentale.coppiaBonus} with the father’s extra month. Days taken together are counted twice against the couple’s total. Check the couple’s balance first.` },
        { q: 'With twins, do the months double?', a: 'Yes. Parental leave is granted per child: with twins each parent has their own months for each child. The same holds for adoption or fostering of more than one child: each child opens its own entitlement, counted from the child’s arrival in the family.' }],
    },
  },
  {
    id: 'parentale', group: 'genitori', order: 18, mini: 'parentale', related: ['facoltativa', 'paternita', 'figlio'], sources: ['tu151', 'inps153', 'inps251'],
    it: {
      slug: 'congedo-parentale', nav: 'Congedo parentale: paga', card: 'Se il prossimo mese è pagato all’80 %, al 30 % o non pagato.',
      title: 'Congedo parentale 2026: quanto è pagato ogni mese (80%, 30%)',
      description: 'Congedo parentale 2026: scopri se il tuo prossimo mese è pagato all’80%, al 30% o non indennizzato, secondo età del figlio, mesi già usati e tuo reddito.',
      h1: 'Congedo parentale: quanto ti pagano per ogni mese',
      intro: (h) => `Fino a ${h.P.parentale.mesi80} mesi all’${h.P.parentale.pctAlto} per cento entro i ${h.P.parentale.eta80} anni del figlio, poi il ${h.P.parentale.pctBase} per cento fino a ${h.P.parentale.mesiIndennizzati} mesi in tutto. Inserisci la tua situazione.`,
      resume: (h) => { const Pp = h.P.parentale; return `Il congedo parentale non è pagato tutto allo stesso modo. Fino al quattordicesimo anno di vita del figlio, a ciascun genitore spettano tre mesi non trasferibili indennizzati al ${Pp.pctBase} per cento della retribuzione; a questi si aggiungono, in alternativa tra i genitori, altri tre mesi al ${Pp.pctBase} per cento. In tutto la coppia ha quindi ${Pp.mesiIndennizzati} mesi indennizzati, e altrettanti il genitore solo. Dentro questi mesi, l’indennità sale all’${Pp.pctAlto} per cento per un massimo complessivo di ${Pp.mesi80} mesi, da usare entro il sesto anno di vita del bambino, in alternativa tra i genitori. I mesi di congedo oltre i ${Pp.mesiIndennizzati} sono pagati al ${Pp.pctBase} per cento solo se il reddito individuale di chi li chiede è inferiore a ${h.num(Pp.moltiplicatore, 1)} volte il trattamento minimo di pensione, cioè ${h.eur(h.M.sogliaRedditoParentale(), 2)} con il valore provvisorio del 2026; altrimenti non sono indennizzati. Il valore del 2027 non è ancora pubblicato. Lo strumento ti dice in quale fascia cade il tuo prossimo mese.`; },
      body: (h) => { const Pp = h.P.parentale; return `
<h2>I tre mesi all’${Pp.pctAlto} per cento non valgono per tutti</h2>
<p>La misura all’${Pp.pctAlto} per cento è stata introdotta e ampliata da tre leggi di bilancio successive, ciascuna per i genitori il cui congedo di maternità o di paternità è terminato dopo una certa data. Il terzo mese riguarda chi lo ha concluso dopo il 31 dicembre 2024. Per un figlio nato prima, i mesi maggiorati sono meno, o nessuno: prima di contare sull’importo, verifica nel tuo fascicolo INPS quanti mesi maggiorati ti risultano.</p>
<h2>Come si calcola l’importo</h2>
<p>La base è la retribuzione media giornaliera del mese precedente l’inizio del congedo, come per la maternità. Lo strumento applica la percentuale alla retribuzione mensile che inserisci: è un ordine di grandezza. Molti contratti collettivi non integrano il congedo parentale, a differenza della maternità obbligatoria.</p>
<h2>La soglia di reddito</h2>
<p>Per i mesi oltre i ${Pp.mesiIndennizzati} conta il reddito individuale, non quello familiare, determinato con i criteri usati per l’integrazione al minimo delle pensioni. Il trattamento minimo del 2026 è fissato in via provvisoria in ${h.eur(Pp.trattamentoMinimoAnnuo, 2)} l’anno dalla circolare INPS di dicembre 2025.</p>`; },
      faqs: (h) => [
        { q: 'Il congedo parentale all’80 per cento spetta anche al padre?', a: `Sì. I mesi all’${h.P.parentale.pctAlto} per cento sono in alternativa tra i genitori: possono usarli tutti la madre, tutti il padre, oppure dividerli, fino al totale di ${h.P.parentale.mesi80}. L’INPS li conta sul bambino, non su ciascun genitore: controlla nel fascicolo quanti ne restano.` },
        { q: 'Dopo i 6 anni del figlio il congedo è ancora pagato?', a: `Sì, al ${h.P.parentale.pctBase} per cento, se non hai esaurito i ${h.P.parentale.mesiIndennizzati} mesi indennizzati della coppia. È la maggiorazione all’${h.P.parentale.pctAlto} per cento a valere solo entro il sesto anno. Prima di fare domanda verifica nel fascicolo INPS i mesi indennizzati che restano.` },
        { q: 'Durante il congedo parentale maturo tredicesima e ferie?', a: 'I periodi di congedo parentale sono computati nell’anzianità di servizio e non comportano riduzione di ferie, riposi e tredicesima, salvo gli emolumenti accessori legati alla presenza. Il contratto collettivo può essere più favorevole, mai meno della legge. Chiedi come comparirà in busta paga.' },
        { q: 'Come chiedo il congedo parentale?', a: 'Con la domanda telematica all’INPS prima dell’inizio del periodo e avvisando il datore con il preavviso previsto dal contratto collettivo. Per i periodi a ore le modalità sono nel contratto. Conserva la ricevuta dell’INPS e dai una copia al datore di lavoro.' }],
    },
    en: {
      slug: 'parental-leave-pay', nav: 'Parental leave: pay', card: 'Whether your next month is paid at 80%, 30% or not at all.',
      title: 'Parental Leave Pay in Italy 2026: Months at 80% and 30%',
      description: 'Parental leave pay in Italy in 2026: find out whether your next month is paid at 80%, at 30% or unpaid, from your child’s age, months already used and income.',
      h1: 'Parental leave pay in Italy: what you get for each month',
      intro: (h) => `Up to ${h.P.parentale.mesi80} months at ${h.P.parentale.pctAlto} per cent before the child turns ${h.P.parentale.eta80}, then ${h.P.parentale.pctBase} per cent up to ${h.P.parentale.mesiIndennizzati} months in all. Enter your situation.`,
      resume: (h) => { const Pp = h.P.parentale; return `Parental leave in Italy is not all paid at the same rate. Until the child’s fourteenth year, each parent is entitled to three non-transferable months paid at ${Pp.pctBase} per cent of pay; on top of these, shared between the parents, come three more months at ${Pp.pctBase} per cent. The couple thus has ${Pp.mesiIndennizzati} paid months in all, and so does a single parent. Within those months, the allowance rises to ${Pp.pctAlto} per cent for a combined maximum of ${Pp.mesi80} months, to be used before the child turns six, by either parent. Months of leave beyond the ${Pp.mesiIndennizzati} are paid at ${Pp.pctBase} per cent only if the individual income of the parent claiming them is below ${h.num(Pp.moltiplicatore, 1)} times the minimum pension, that is ${h.eur(h.M.sogliaRedditoParentale(), 2)} on the provisional 2026 figure; otherwise they are unpaid. The 2027 figure has not been published yet. The tool tells you which band your next month falls into.`; },
      body: (h) => { const Pp = h.P.parentale; return `
<h2>The three months at ${Pp.pctAlto} per cent are not for everyone</h2>
<p>The ${Pp.pctAlto} per cent rate was introduced and widened by three successive budget laws, each for parents whose maternity or paternity leave ended after a given date. The third month covers those who finished it after 31 December 2024. For a child born earlier there are fewer enhanced months, or none: before relying on the amount, check in your INPS file how many enhanced months you are shown.</p>
<h2>How the amount is worked out</h2>
<p>The base is average daily pay in the month before leave starts, as for maternity. The tool applies the percentage to the monthly pay you enter: it is an order of magnitude. Many collective agreements do not top up parental leave, unlike compulsory maternity leave.</p>
<h2>The income threshold</h2>
<p>For months beyond the ${Pp.mesiIndennizzati}, what counts is individual income, not household income, determined by the criteria used for minimum-pension supplements. The 2026 minimum pension is provisionally set at ${h.eur(Pp.trattamentoMinimoAnnuo, 2)} a year by the INPS circular of December 2025.</p>`; },
      faqs: (h) => [
        { q: 'Is parental leave at 80 per cent available to the father too?', a: `Yes. The months at ${h.P.parentale.pctAlto} per cent are shared between the parents: the mother can use them all, the father can, or they can split them, up to the total of ${h.P.parentale.mesi80}. INPS counts them on the child, not on each parent.` },
        { q: 'Is leave still paid after the child turns six?', a: `Yes, at ${h.P.parentale.pctBase} per cent, if the couple’s ${h.P.parentale.mesiIndennizzati} paid months are not used up. It is the ${h.P.parentale.pctAlto} per cent uplift that applies only before the sixth year. Check your remaining paid months in your INPS file before you apply.` },
        { q: 'Do the 13th month and holiday accrue during parental leave?', a: 'Periods of parental leave count towards length of service and do not reduce holiday, rest days or the 13th month, except for extras tied to actual attendance. Your collective agreement may be more generous, never less. Ask the personnel office how your payslip will show the leave.' },
        { q: 'How do I apply for parental leave in Italy?', a: 'By online application to INPS before the period starts, and by telling your employer with the notice your collective agreement requires. For hourly leave the arrangements are in the agreement. Keep the INPS receipt and give your employer a copy.' }],
    },
  },
  {
    id: 'paternita', group: 'genitori', order: 19, mini: 'paternita', related: ['parentale', 'facoltativa', 'maternita'], sources: ['tu151'],
    it: {
      slug: 'congedo-paternita', nav: 'Congedo di paternità', card: 'I dieci giorni al 100 %: da quando a quando puoi prenderli.',
      title: 'Congedo di paternità 2026: 10 giorni, quando e come usarli',
      description: 'Congedo di paternità 2026: 10 giorni lavorativi pagati al 100%, 20 per i gemelli. Inserisci la data del parto e vedi il periodo utile e la data per avvisare.',
      h1: 'Congedo di paternità: quando puoi prendere i 10 giorni',
      intro: (h) => `Sono ${h.P.paternita.giorni} giorni lavorativi pagati al ${h.P.paternita.pct} per cento, da ${h.P.paternita.mesiPrima} mesi prima a ${h.P.paternita.mesiDopo} mesi dopo il parto. Inserisci la data: vedi il periodo utile.`,
      resume: (h) => { const Pt = h.P.paternita; return `Il congedo di paternità obbligatorio spetta al padre lavoratore dipendente in occasione della nascita di un figlio: ${Pt.giorni} giorni lavorativi, che diventano ${Pt.giorniPlurimo} in caso di parto plurimo. Si possono prendere dai ${Pt.mesiPrima} mesi precedenti la data presunta del parto fino ai ${Pt.mesiDopo} mesi successivi alla nascita, tutti insieme o in giorni separati, ma non a ore. Il diritto vale anche durante il congedo di maternità della madre e non dipende dal fatto che la madre lavori; spetta anche in caso di morte perinatale del figlio. Per tutti i giorni il padre riceve un’indennità giornaliera pari al ${Pt.pct} per cento della retribuzione. Per usarlo deve comunicare al datore di lavoro, in forma scritta, i giorni scelti con un anticipo non inferiore a ${Pt.preavviso} giorni, dove possibile in relazione alla nascita, salve le condizioni più favorevoli del contratto collettivo. Questo congedo è diverso dal congedo di paternità « alternativo », che spetta al padre al posto della madre quando lei muore, è gravemente inferma, abbandona il figlio o il padre ne ha l’affidamento esclusivo.`; },
      body: (h) => { const Pt = h.P.paternita; return `
<h2>Giorni lavorativi, non di calendario</h2>
<p>I ${Pt.giorni} giorni sono giorni in cui avresti lavorato. Se lavori dal lunedì al venerdì e li prendi tutti di seguito, coprono due settimane: sabati e domeniche non si contano. Con turni o part-time verticale contano i giorni di lavoro previsti dal tuo orario.</p>
<h2>Il periodo utile</h2>
<p>La finestra si apre ${Pt.mesiPrima} mesi prima della data presunta e si chiude ${Pt.mesiDopo} mesi dopo la nascita effettiva. Lo strumento calcola entrambe le date sulla data che inserisci: se il bambino nasce dopo la data presunta, la chiusura si sposta in avanti di altrettanto. I giorni non usati entro la scadenza si perdono.</p>
<h2>Il datore non può dire di no</h2>
<p>Il congedo di paternità è un diritto e non richiede autorizzazione: il datore che lo ostacola rischia una sanzione amministrativa. Durante il congedo e fino al compimento di un anno di età del bambino il padre che ne ha fruito è protetto dal licenziamento, con regole analoghe a quelle della madre.</p>`; },
      faqs: (h) => [
        { q: 'Il congedo di paternità spetta anche se non siamo sposati?', a: 'Sì. Spetta al padre lavoratore dipendente in quanto tale: non conta se i genitori sono sposati o conviventi. Serve il riconoscimento legale del figlio. Il diritto esiste anche quando la madre non lavora o è una lavoratrice autonoma. Conta essere il padre.' },
        { q: 'Posso prendere i giorni prima della nascita?', a: `Sì, a partire dai ${h.P.paternita.mesiPrima} mesi precedenti la data presunta del parto, per esempio per assistere la madre nelle ultime settimane. Manda la comunicazione scritta in tempo, sulla data presunta; se il parto anticipa, avvisa il datore appena possibile. Tieni copia dell’avviso.` },
        { q: 'Chi paga il congedo di paternità?', a: `L’indennità, pari al ${h.P.paternita.pct} per cento della retribuzione, è a carico dell’INPS e di regola è anticipata dal datore in busta paga. In busta paga i giorni compaiono come voce a parte: non riducono le ferie e contano per intero nell’anzianità di servizio.` },
        { q: 'Con un’adozione il congedo di paternità spetta?', a: 'Sì, il congedo spetta anche al padre adottivo o affidatario; i termini si contano dall’ingresso del minore in famiglia o in Italia, secondo il tipo di adozione. Chiedi all’INPS quale data vale nel tuo caso prima di scegliere i giorni.' }],
    },
    en: {
      slug: 'paternity-leave', nav: 'Paternity leave', card: 'The ten days at 100%: from when to when you can take them.',
      title: 'Paternity Leave in Italy 2026: 10 Days, When to Take Them',
      description: 'Paternity leave in Italy in 2026: 10 working days paid at 100%, 20 for twins. Enter the birth date to see the window to take them and the date to give notice.',
      h1: 'Paternity leave in Italy: when you can take the 10 days',
      intro: (h) => `It is ${h.P.paternita.giorni} working days paid at ${h.P.paternita.pct} per cent, from ${h.P.paternita.mesiPrima} months before to ${h.P.paternita.mesiDopo} months after the birth. Enter the date to see your window.`,
      resume: (h) => { const Pt = h.P.paternita; return `Compulsory paternity leave in Italy belongs to an employed father on the birth of a child: ${Pt.giorni} working days, rising to ${Pt.giorniPlurimo} for a multiple birth. They can be taken from ${Pt.mesiPrima} months before the due date until ${Pt.mesiDopo} months after the birth, all together or as separate days, but not by the hour. The right applies even while the mother is on maternity leave and does not depend on whether she works; it also applies in the event of perinatal death. For every day the father receives a daily allowance equal to ${Pt.pct} per cent of pay. To use it he must tell the employer in writing which days he has chosen, at least ${Pt.preavviso} days in advance, where possible in relation to the birth, subject to any better terms in the collective agreement. This leave differs from “alternative” paternity leave, which goes to the father in place of the mother when she dies, is seriously ill, abandons the child or the father has sole custody.`; },
      body: (h) => { const Pt = h.P.paternita; return `
<h2>Working days, not calendar days</h2>
<p>The ${Pt.giorni} days are days you would have worked. If you work Monday to Friday and take them in a row, they cover two weeks: Saturdays and Sundays do not count. With shifts or vertical part-time, the working days in your schedule count.</p>
<h2>The window</h2>
<p>The window opens ${Pt.mesiPrima} months before the due date and closes ${Pt.mesiDopo} months after the actual birth. The tool works out both dates from the date you enter: if the baby is born after the due date, the closing date moves forward by the same amount. Days not used by the end are lost.</p>
<h2>The employer cannot say no</h2>
<p>Paternity leave is a right and needs no authorisation: an employer who obstructs it risks an administrative fine. During the leave and until the child’s first birthday a father who has taken it is protected against dismissal, under rules similar to the mother’s.</p>`; },
      faqs: (h) => [
        { q: 'Is paternity leave available in Italy if we are not married?', a: 'Yes. It belongs to the employed father as such: whether the parents are married or cohabiting is irrelevant. What is needed is legal recognition of the child. The right also exists when the mother does not work or is self-employed.' },
        { q: 'Can I take the days before the birth?', a: `Yes, from ${h.P.paternita.mesiPrima} months before the due date, for example to support the mother in the last weeks. Give the written notice in time, based on the due date; if the birth comes early, tell the employer as soon as possible.` },
        { q: 'Who pays paternity leave?', a: `The allowance, equal to ${h.P.paternita.pct} per cent of pay, is borne by INPS and normally advanced by the employer through payroll. On your payslip the days appear as a separate item; they do not reduce your holiday and they count in full towards length of service.` },
        { q: 'Does paternity leave apply to adoption?', a: 'Yes, it also goes to an adoptive or foster father; the time limits run from the child’s arrival in the family or in Italy, depending on the kind of adoption. Ask INPS which date applies in your case before you choose the days.' }],
    },
  },
  {
    id: 'figlio', group: 'genitori', order: 20, mini: 'figlio', related: ['parentale', 'visita', 'permessi'], sources: ['tu151'],
    it: {
      slug: 'congedo-malattia-figlio', nav: 'Malattia del figlio', card: 'Quanti giorni puoi assentarti quando il bambino è malato.',
      title: 'Congedo malattia figlio 2026: giorni fino ai 14 anni',
      description: 'Congedo per malattia del figlio nel 2026: senza limite fino a 3 anni, 10 giorni lavorativi l’anno per genitore da 3 a 14 anni. Calcola quanti te ne restano.',
      h1: 'Congedo per malattia del figlio: quanti giorni puoi stare a casa',
      intro: (h) => `Fino ai ${h.P.figlioMalato.etaLibera} anni puoi assentarti per tutta la durata di ogni malattia; dai ${h.P.figlioMalato.etaLibera} ai ${h.P.figlioMalato.etaMax} anni hai ${h.P.figlioMalato.giorniAnno} giorni lavorativi l’anno. Inserisci l’età e i giorni già presi.`,
      resume: (h) => { const F = h.P.figlioMalato; return `Quando un figlio si ammala, i genitori lavoratori dipendenti hanno diritto ad assentarsi dal lavoro, uno alla volta. Fino ai ${F.etaLibera} anni di età del bambino non c’è un limite di giorni: il congedo copre i periodi corrispondenti alle malattie di ciascun figlio. Dai ${F.etaLibera} ai ${F.etaMax} anni ciascun genitore ha ${F.giorniAnno} giorni lavorativi all’anno per le malattie di ogni figlio: il limite, portato a questa misura dall’ultima legge di bilancio, era in precedenza più basso e si fermava prima. La legge non prevede una retribuzione per questi giorni, salvo quanto dispone il contratto collettivo; li conta però nell’anzianità di servizio, esclusi gli effetti su ferie e tredicesima, e li copre con la contribuzione figurativa fino al terzo anno di vita del bambino. La malattia è attestata da un certificato del medico del Servizio sanitario nazionale o convenzionato che ha in cura il bambino, inviato per via telematica all’INPS, che lo inoltra al datore. I due genitori non possono assentarsi negli stessi giorni per lo stesso motivo.`; },
      body: (h) => { const F = h.P.figlioMalato; return `
<h2>Per ogni figlio e per ogni genitore</h2>
<p>I ${F.giorniAnno} giorni valgono per ciascun genitore e per ciascun figlio: con due bambini tra i ${F.etaLibera} e i ${F.etaMax} anni, ogni genitore ha ${F.giorniAnno} giorni per l’uno e ${F.giorniAnno} per l’altro. I giorni non usati da un genitore non passano all’altro. Lo strumento conta i giorni di un genitore per un figlio.</p>
<h2>Ricovero durante le ferie</h2>
<p>Se il bambino viene ricoverato in ospedale mentre sei in ferie, puoi chiedere che le ferie siano interrotte per la durata del ricovero e sostituite dal congedo. È una delle poche regole pensate apposta per non far perdere giorni di riposo ai genitori.</p>
<h2>Nessun controllo a domicilio</h2>
<p>A questo congedo non si applicano le regole sulle visite di controllo previste per la malattia del lavoratore: non ci sono fasce di reperibilità da rispettare. Il datore può però chiederti una dichiarazione che l’altro genitore non è in congedo negli stessi giorni per lo stesso motivo.</p>`; },
      faqs: (h) => [
        { q: 'Il congedo per malattia del figlio è pagato?', a: 'La legge non prevede retribuzione per i dipendenti privati; alcuni contratti collettivi riconoscono giorni retribuiti. Nel pubblico impiego una parte dei giorni è pagata nei primi anni di vita del bambino. Chiedi all’ufficio del personale quale regola prevede il tuo contratto prima di prendere i giorni.' },
        { q: 'Serve il certificato anche per un solo giorno?', a: 'Sì. Ogni assenza va coperta dal certificato del pediatra o del medico del Servizio sanitario, trasmesso per via telematica all’INPS. Il medico lo invia in via telematica e l’INPS lo inoltra al datore: tu devi solo avvisare l’azienda dell’assenza e del motivo.' },
        { q: 'Questi giorni riducono le ferie?', a: 'I periodi di congedo contano nell’anzianità di servizio ma non fanno maturare ferie e tredicesima per i giorni di assenza. Non consumano le ferie già maturate. Sono distinti anche dalla tua malattia e dal congedo parentale: un’assenza non si scala dall’altra.' },
        { q: 'Dopo i 14 anni del figlio non ho più nessun congedo?', a: `Il congedo per malattia del figlio finisce ai ${h.P.figlioMalato.etaMax} anni. Restano i permessi per grave infermità di un familiare e, se c’è una disabilità grave riconosciuta, quelli della legge 104. Alcuni contratti collettivi aggiungono giorni, pagati o no, per esigenze familiari.` }],
    },
    en: {
      slug: 'sick-child-leave', nav: 'Sick-child leave', card: 'How many days you can be off when your child is ill.',
      title: 'Sick-Child Leave in Italy 2026: Your Days Until Age 14',
      description: 'Leave for a sick child in Italy in 2026: no limit until age 3, then 10 working days a year per parent from 3 to 14. Work out how many days you have left.',
      h1: 'Leave for a sick child in Italy: how many days you can stay home',
      intro: (h) => `Until the child is ${h.P.figlioMalato.etaLibera} you can be off for as long as each illness lasts; from ${h.P.figlioMalato.etaLibera} to ${h.P.figlioMalato.etaMax} you have ${h.P.figlioMalato.giorniAnno} working days a year. Enter the age and the days already taken.`,
      resume: (h) => { const F = h.P.figlioMalato; return `When a child falls ill, employed parents in Italy are entitled to time off work, one at a time. Until the child is ${F.etaLibera} there is no limit on days: the leave covers the periods matching each child’s illnesses. From ${F.etaLibera} to ${F.etaMax} each parent has ${F.giorniAnno} working days a year for each child’s illnesses: the limit was raised to this level by the latest budget law, having previously been lower and ended earlier. Statute provides no pay for these days, apart from what the collective agreement grants; it does count them towards length of service, except for holiday and the 13th month, and covers them with pension credits until the child’s third birthday. The illness is certified by the National Health Service doctor treating the child, who sends the certificate electronically to INPS, which forwards it to the employer. The two parents cannot be off on the same days for the same reason.`; },
      body: (h) => { const F = h.P.figlioMalato; return `
<h2>Per child and per parent</h2>
<p>The ${F.giorniAnno} days are for each parent and each child: with two children between ${F.etaLibera} and ${F.etaMax}, each parent has ${F.giorniAnno} days for one and ${F.giorniAnno} for the other. Days one parent does not use do not pass to the other. The tool counts one parent’s days for one child.</p>
<h2>Hospital stay during holiday</h2>
<p>If the child is admitted to hospital while you are on holiday, you can ask for the holiday to be interrupted for the length of the stay and replaced by this leave. It is one of the few rules designed so that parents do not lose rest days.</p>
<h2>No home checks</h2>
<p>The rules on medical checks for a worker’s own illness do not apply to this leave: there are no availability hours to keep. The employer may, however, ask for a declaration that the other parent is not on leave on the same days for the same reason.</p>`; },
      faqs: (h) => [
        { q: 'Is sick-child leave paid in Italy?', a: 'Statute provides no pay for private employees; some collective agreements grant paid days. In the public sector some days are paid in the child’s first years. Ask your personnel office which rule your agreement contains before you take the days.' },
        { q: 'Do I need a certificate even for one day?', a: 'Yes. Every absence must be covered by a certificate from the paediatrician or National Health Service doctor, sent electronically to INPS. The doctor sends it online and INPS forwards it to your employer; you only need to tell the firm that you are absent and why.' },
        { q: 'Do these days reduce my holiday?', a: 'Leave periods count towards length of service but earn no holiday or 13th month for the days of absence. They do not use up holiday already accrued. They are also separate from your own sick leave and from parental leave.' },
        { q: 'Is there no leave at all once the child is 14?', a: `Sick-child leave ends at ${h.P.figlioMalato.etaMax}. What remains is leave for a relative’s serious illness and, where a severe disability is recognised, Law 104 leave. Some collective agreements add paid or unpaid days for family needs. Read the chapter on leave in yours.` }],
    },
  },
];
export default pages;
