/** Rubrica « Matrimonio, lutto, eventi »: tre pagine sui permessi e congedi per un evento della vita. */
import type { PageDef } from '../lib/guide-types';

const pages: PageDef[] = [
  {
    id: 'matrimonio', group: 'permessi', order: 21, mini: 'matrimonio', related: ['permessi', 'lutto', 'paternita'], sources: ['ccnlTerziario', 'inpsMatrimonio'],
    it: {
      slug: 'congedo-matrimoniale', nav: 'Congedo matrimoniale', card: 'Quanti giorni hai per sposarti e da quando partono.',
      title: 'Congedo matrimoniale 2026: quanti giorni e chi li paga',
      description: 'Congedo matrimoniale: 15 giorni di calendario retribuiti nel contratto del Terziario, date di inizio e fine sul giorno delle nozze, e l’assegno INPS per operai.',
      h1: 'Congedo matrimoniale: quanti giorni hai e chi li paga',
      intro: (h) => `Lo fissa il contratto collettivo: nel Terziario sono ${h.P.ccnl.terziario.matrimonio} giorni di calendario retribuiti. Inserisci la data delle nozze e vedi da quando a quando.`,
      resume: (h) => { const T = h.P.ccnl.terziario; return `Il congedo matrimoniale è un periodo di assenza retribuita che spetta a chi si sposa. Oggi non è una legge a fissarne la durata: il regio decreto del 1937 che lo riconosceva agli impiegati è stato abrogato nel 2010, e il diritto vive nei contratti collettivi, che quasi sempre lo prevedono. Nel contratto del Terziario (Confcommercio) il lavoratore che non è in periodo di prova ha diritto a un congedo straordinario di ${T.matrimonio} giorni di calendario, durante il quale è considerato in servizio a tutti gli effetti e conserva la retribuzione di fatto. Compatibilmente con le esigenze dell’azienda, il datore deve concederlo con decorrenza dal terzo giorno antecedente la celebrazione; alla fine del congedo va esibita la documentazione del matrimonio. Per alcuni operai dell’industria e dell’artigianato esiste inoltre un assegno a carico dell’INPS, pari a ${h.P.matrimonioInps.giorni} giorni di retribuzione, da chiedere entro un anno dal matrimonio. Se il tuo contratto è un altro, la durata e le condizioni sono scritte lì: lo strumento ti chiede il numero di giorni.`; },
      body: (h) => { const T = h.P.ccnl.terziario; return `
<h2>Giorni di calendario</h2>
<p>I ${T.matrimonio} giorni si contano di seguito, compresi sabati, domeniche e festivi: non sono giorni lavorativi. Se parti dal terzo giorno prima delle nozze, il matrimonio cade nel quarto giorno di congedo. Lo strumento calcola l’ultimo giorno su questa ipotesi; con un accordo con l’azienda la partenza può essere diversa, ma il congedo resta legato all’evento e non si può spostare di mesi.</p>
<h2>Unioni civili e seconde nozze</h2>
<p>La legge del 2016 sulle unioni civili estende alle parti dell’unione le disposizioni che si riferiscono al matrimonio contenute nei contratti collettivi: il congedo spetta quindi anche a chi si unisce civilmente. Spetta di nuovo a chi si risposa, se il contratto non dispone diversamente.</p>
<h2>Chi non ne ha diritto</h2>
<p>Nel Terziario è escluso chi è ancora in periodo di prova. Il matrimonio solo religioso, senza effetti civili, in genere non dà diritto al congedo, perché manca il documento da esibire. Il congedo non si somma alle ferie già fissate: se le nozze cadono durante le ferie, chiedi per tempo di spostarle.</p>`; },
      faqs: (h) => [
        { q: 'Entro quando devo chiedere il congedo matrimoniale?', a: 'Il contratto del Terziario non fissa un termine di preavviso, ma lega la concessione alle esigenze dell’azienda: conviene chiederlo per iscritto con qualche settimana di anticipo. Altri contratti indicano un preavviso preciso.' },
        { q: 'Posso prendere il congedo matrimoniale mesi dopo le nozze?', a: 'Di regola no: il congedo è collegato alla celebrazione. Uno spostamento breve può essere concordato con il datore, ma va chiesto prima.' },
        { q: 'L’assegno INPS per congedo matrimoniale spetta agli impiegati?', a: `No. L’assegno di ${h.P.matrimonioInps.giorni} giorni riguarda alcuni operai e apprendisti dell’industria, dell’artigianato e delle cooperative. Agli impiegati la retribuzione del congedo è pagata dal datore secondo il contratto.` },
        { q: 'Durante il congedo matrimoniale maturo ferie e tredicesima?', a: 'Nel Terziario sì: il lavoratore è considerato in attività di servizio a ogni effetto. Verifica la regola corrispondente se il tuo contratto è un altro.' }],
    },
    en: {
      slug: 'marriage-leave', nav: 'Marriage leave', card: 'How many days you get to marry and when they start.',
      title: 'Marriage Leave in Italy 2026: How Many Days, Who Pays',
      description: 'Marriage leave in Italy: 15 paid calendar days under the retail and services agreement, start and end dates from your wedding day, and the INPS allowance.',
      h1: 'Marriage leave in Italy: how many days you get and who pays',
      intro: (h) => `Your collective agreement sets it: under the retail and services agreement (Terziario) it is ${h.P.ccnl.terziario.matrimonio} paid calendar days. Enter your wedding date to see from when to when.`,
      resume: (h) => { const T = h.P.ccnl.terziario; return `Marriage leave (congedo matrimoniale) is a period of paid absence for an employee who gets married in Italy. Today no statute sets its length: the 1937 royal decree that granted it to white-collar staff was repealed in 2010, and the right lives on in collective agreements, which almost always provide for it. Under the Confcommercio retail and services agreement (Terziario) a worker who is past probation is entitled to special leave of ${T.matrimonio} calendar days, during which they are treated as at work for all purposes and keep their actual pay. Subject to the firm’s needs, the employer must grant it starting from the third day before the ceremony; at the end of the leave you must show proof of the marriage. For some manual workers in industry and crafts there is also an allowance paid by INPS, the social security institute, equal to ${h.P.matrimonioInps.giorni} days of pay, to be claimed within a year of the wedding. If your agreement is a different one, length and conditions are written there: the tool asks you for the number of days.`; },
      body: (h) => { const T = h.P.ccnl.terziario; return `
<h2>Calendar days</h2>
<p>The ${T.matrimonio} days run consecutively, Saturdays, Sundays and public holidays included: they are not working days. If you start on the third day before the wedding, the ceremony falls on the fourth day of leave. The tool works out the last day on that basis; by agreement with the firm the start can differ, but the leave stays tied to the event and cannot be moved by months.</p>
<h2>Civil unions and second marriages</h2>
<p>The 2016 law on civil unions extends to civil partners the provisions of collective agreements that refer to marriage: the leave therefore also goes to people entering a civil union. It is due again on remarriage, unless the agreement says otherwise.</p>
<h2>Who is not entitled</h2>
<p>Under the Terziario agreement someone still on probation is excluded. A purely religious wedding with no civil effects generally gives no right to the leave, because there is no document to show. The leave does not add to holiday already booked: if the wedding falls during your holiday, ask in good time to move it.</p>`; },
      faqs: (h) => [
        { q: 'By when must I ask for marriage leave?', a: 'The Terziario agreement sets no notice period but ties the grant to the firm’s needs: it is wise to ask in writing a few weeks ahead. Other agreements state a precise notice period.' },
        { q: 'Can I take marriage leave months after the wedding?', a: 'As a rule no: the leave is linked to the ceremony. A short shift can be agreed with the employer, but it must be requested beforehand.' },
        { q: 'Do white-collar employees get the INPS marriage allowance?', a: `No. The ${h.P.matrimonioInps.giorni}-day allowance concerns some manual workers and apprentices in industry, crafts and cooperatives. For white-collar staff, pay during the leave comes from the employer under the agreement.` },
        { q: 'Do holiday and the 13th month accrue during marriage leave?', a: 'Under the Terziario agreement, yes: the worker is treated as in service for all purposes. Check the matching rule if your agreement is a different one.' }],
    },
  },
  {
    id: 'lutto', group: 'permessi', order: 22, mini: 'lutto', related: ['permessi', 'aspettativa', 'matrimonio'], sources: ['l53', 'dm278'],
    it: {
      slug: 'congedo-per-lutto', nav: 'Congedo per lutto', card: 'I tre giorni pagati: per chi spettano ed entro quando usarli.',
      title: 'Congedo per lutto 2026: 3 giorni, per quali parenti spettano',
      description: 'Congedo per lutto: 3 giorni lavorativi pagati l’anno per coniuge, parenti entro il secondo grado e conviventi. Controlla se ti spettano ed entro quando usarli.',
      h1: 'Congedo per lutto: ti spettano i tre giorni?',
      intro: (h) => `Hai ${h.P.lutto.giorniAnno} giorni lavorativi pagati l’anno per la morte del coniuge, di un parente entro il secondo grado o di un convivente, da usare entro ${h.P.lutto.entroGiorni} giorni. Scegli il legame.`,
      resume: (h) => { const Lu = h.P.lutto; return `La legge 53 del 2000 riconosce alla lavoratrice e al lavoratore un permesso retribuito di ${Lu.giorniAnno} giorni lavorativi all’anno in caso di decesso o di documentata grave infermità di un familiare. I familiari che danno diritto al permesso sono il coniuge, anche legalmente separato; i parenti entro il secondo grado, anche non conviventi, cioè genitori, figli, fratelli e sorelle, nonni e nipoti in linea retta; e chi fa parte della famiglia anagrafica del lavoratore, come il convivente che risulta nello stato di famiglia. Suoceri, cognati, zii e cugini non rientrano nella regola di legge, ma molti contratti collettivi li aggiungono. I ${Lu.giorniAnno} giorni sono complessivi nell’anno, non per ogni evento. Vanno utilizzati entro ${Lu.entroGiorni} giorni dal decesso, e nel conto non entrano i giorni festivi e quelli non lavorativi. Per usarli basta comunicare prima al datore l’evento e i giorni scelti; la retribuzione è a suo carico. Questi permessi si cumulano con quelli della legge 104.`; },
      body: (h) => { const Lu = h.P.lutto; return `
<h2>I gradi di parentela</h2>
<p>Il grado si conta salendo e scendendo le generazioni. Primo grado: genitori e figli. Secondo grado: fratelli e sorelle, nonni, nipoti figli dei tuoi figli. Zii e nipoti figli di fratelli sono parenti di terzo grado, i cugini di quarto. Suoceri, generi, nuore e cognati sono affini, non parenti: la legge sul lutto parla solo di parenti e di coniuge, ed è per questo che per un suocero conta il contratto collettivo.</p>
<h2>Tre giorni in tutto l’anno</h2>
<p>Se nello stesso anno hai già preso un giorno per la grave infermità di un genitore, per un lutto successivo te ne restano due. Lo strumento sottrae i giorni già usati. Per la grave infermità, al posto dei giorni puoi concordare per iscritto con il datore una diversa organizzazione del lavoro, con una riduzione di orario almeno equivalente.</p>
<h2>La finestra di ${Lu.entroGiorni} giorni</h2>
<p>I giorni non devono essere consecutivi né partire dal giorno del decesso, ma devono cadere entro ${Lu.entroGiorni} giorni dall’evento. Chi lavora dal lunedì al venerdì e perde un familiare di giovedì può per esempio usare il venerdì, il lunedì e il martedì successivi: sabato e domenica non si contano.</p>`; },
      faqs: (h) => [
        { q: 'Il congedo per lutto spetta per la morte di un suocero?', a: 'Per legge no, perché il suocero è un affine e non un parente. Molti contratti collettivi però riconoscono giorni di permesso anche per gli affini di primo grado: controlla il tuo.' },
        { q: 'Che documenti devo presentare per i giorni di lutto?', a: 'Il regolamento chiede di documentare l’evento: di regola il certificato di morte o una dichiarazione sostitutiva, da consegnare al rientro. Per il convivente serve la certificazione anagrafica della convivenza.' },
        { q: 'Se il decesso avviene durante le mie ferie i giorni si aggiungono?', a: 'La legge non lo prevede espressamente. I giorni devono comunque essere usati entro la finestra prevista; chiedi al datore di sospendere le ferie per quei giorni e controlla il tuo contratto.' },
        { q: 'I tre giorni valgono anche per i dipendenti pubblici?', a: `Sì, la regola dei ${h.P.lutto.giorniAnno} giorni riguarda i dipendenti di datori pubblici e privati; i contratti del pubblico impiego prevedono spesso condizioni proprie, più favorevoli.` }],
    },
    en: {
      slug: 'bereavement-leave', nav: 'Bereavement leave', card: 'The three paid days: who qualifies and by when to use them.',
      title: 'Bereavement Leave in Italy 2026: 3 Days, Which Relatives',
      description: 'Bereavement leave in Italy: 3 paid working days a year for a spouse, relatives up to the second degree and household members. Check if you qualify and by when.',
      h1: 'Bereavement leave in Italy: do you get the three days?',
      intro: (h) => `You have ${h.P.lutto.giorniAnno} paid working days a year for the death of a spouse, a relative up to the second degree or a household partner, to use within ${h.P.lutto.entroGiorni} days. Choose the relationship.`,
      resume: (h) => { const Lu = h.P.lutto; return `Italy’s Law 53 of 2000 gives every employee paid leave of ${Lu.giorniAnno} working days a year on the death or documented serious illness of a family member. The family members who trigger the leave are the spouse, even if legally separated; relatives up to the second degree, even if not living with you, meaning parents, children, brothers and sisters, grandparents and grandchildren; and anyone who is part of the worker’s registered household, such as a partner shown on the family register. Parents-in-law, brothers- and sisters-in-law, uncles, aunts and cousins fall outside the statutory rule, but many collective agreements add them. The ${Lu.giorniAnno} days are a total for the year, not per event. They must be used within ${Lu.entroGiorni} days of the death, and public holidays and non-working days are not counted. To use them you only need to tell the employer beforehand about the event and the days chosen; the employer pays. This leave can be combined with Law 104 leave.`; },
      body: (h) => { const Lu = h.P.lutto; return `
<h2>Degrees of kinship</h2>
<p>The degree is counted by going up and down the generations. First degree: parents and children. Second degree: brothers and sisters, grandparents, grandchildren. Uncles, aunts, nephews and nieces are third-degree relatives, cousins fourth. Parents-in-law, sons- and daughters-in-law and siblings-in-law are relatives by marriage, not by blood: the bereavement statute speaks only of relatives and the spouse, which is why for a parent-in-law the collective agreement decides.</p>
<h2>Three days for the whole year</h2>
<p>If in the same year you already took one day for a parent’s serious illness, two are left for a later bereavement. The tool subtracts the days already used. For serious illness, instead of the days you can agree in writing with the employer on a different work arrangement, with a reduction in hours at least equivalent.</p>
<h2>The ${Lu.entroGiorni}-day window</h2>
<p>The days need not be consecutive or start on the day of the death, but they must fall within ${Lu.entroGiorni} days of the event. Someone who works Monday to Friday and loses a relative on a Thursday can, for example, use Friday and the following Monday and Tuesday: Saturday and Sunday are not counted.</p>`; },
      faqs: (h) => [
        { q: 'Is bereavement leave due in Italy for the death of a parent-in-law?', a: 'Not by statute, because a parent-in-law is a relative by marriage. Many collective agreements, however, grant days for first-degree in-laws too: check yours.' },
        { q: 'What documents do I need for bereavement days?', a: 'The regulation requires the event to be documented: normally a death certificate or a self-declaration, handed in on your return. For a partner you need the register certificate showing you lived together.' },
        { q: 'If the death happens during my holiday, are the days added?', a: 'The statute does not say so expressly. The days must still be used within the set window; ask the employer to suspend your holiday for those days and check your agreement.' },
        { q: 'Do the three days apply to public employees too?', a: `Yes, the ${h.P.lutto.giorniAnno}-day rule covers employees of public and private employers alike; public-sector agreements often lay down their own, more favourable terms.` }],
    },
  },
  {
    id: 'permessi', group: 'permessi', order: 23, mini: 'permessi', related: ['lutto', 'permessi104', 'matrimonio'], sources: ['l53', 'l219', 'dpr361', 'statuto', 'l106', 'l104'],
    it: {
      slug: 'permessi-retribuiti', nav: 'Permessi retribuiti', card: 'Per quale evento la legge ti dà un permesso pagato.',
      title: 'Permessi retribuiti 2026: quali eventi copre la legge',
      description: 'Permessi retribuiti di legge: lutto, donazione di sangue, seggio elettorale, esami, visite per malattie gravi, legge 104. Scegli l’evento e vedi la durata.',
      h1: 'Permessi retribuiti: per quale evento hai un permesso pagato per legge',
      intro: () => 'Alcuni permessi pagati vengono direttamente dalla legge e valgono con qualunque contratto. Scegli l’evento: vedi quanto dura il permesso e chi lo paga.',
      resume: (h) => `Accanto ai permessi che ogni contratto collettivo aggiunge per conto suo, esiste un piccolo gruppo di permessi retribuiti che spettano per legge a tutti i lavoratori dipendenti. Per il decesso o la grave infermità del coniuge, di un parente entro il secondo grado o di un convivente: ${h.P.lutto.giorniAnno} giorni lavorativi l’anno. Per la donazione di sangue o di emocomponenti: l’intera giornata della donazione, con la normale retribuzione. Per chi svolge funzioni presso un seggio elettorale, compresi i rappresentanti di lista: tutti i giorni delle operazioni, considerati a ogni effetto giorni di lavoro. Per gli studenti lavoratori, anche universitari: i giorni delle prove d’esame. Per chi assiste un familiare con disabilità grave o ha lui stesso una disabilità grave: ${h.P.l104.giorniMese} giorni al mese. E dal 2026, per chi ha una malattia oncologica o un’invalidità di almeno il ${h.P.l104.invaliditaL106} per cento, o un figlio minorenne in quella condizione: ${h.P.l104.oreL106} ore l’anno per visite, esami e cure. Lo strumento ti dà durata e pagatore per ciascun evento.`,
      body: (h) => `
<h2>Cosa non trovi in questo elenco</h2>
<p>I permessi per riduzione dell’orario di lavoro e quelli che sostituiscono le festività soppresse non vengono dalla legge ma dal contratto collettivo: quante ore maturi, come si usano e cosa succede a quelle non godute è scritto lì. Lo stesso vale per i permessi per visite mediche ordinarie, traslochi o nascita di un figlio, che alcuni contratti riconoscono e altri no. Questa pagina si ferma ai permessi che valgono con qualunque contratto.</p>
<h2>Seggio elettorale</h2>
<p>Chi è presidente, segretario, scrutatore o rappresentante di lista ha diritto ad assentarsi per tutta la durata delle operazioni. Se queste comprendono giorni festivi o non lavorativi, come la domenica del voto, la legge del 1992 riconosce quote di retribuzione in più oppure riposi compensativi. Porta al datore l’attestazione firmata dal presidente del seggio.</p>
<h2>Donazione di sangue</h2>
<p>La giornata di riposo spetta per la donazione effettuata presso un centro autorizzato, che rilascia il certificato da consegnare al datore. Se risulti non idoneo alla donazione, la retribuzione è garantita solo per il tempo necessario all’accertamento. Il datore recupera la retribuzione pagata chiedendone il rimborso all’INPS.</p>
<h2>Le ${h.P.l104.oreL106} ore per visite e cure</h2>
<p>Servono la prescrizione del medico di medicina generale o di uno specialista e la certificazione della malattia. Le ore si aggiungono alle tutele già previste dalla legge e dai contratti, e sono coperte da un’indennità e dalla contribuzione figurativa.</p>`,
      faqs: () => [
        { q: 'I permessi per visite mediche sono retribuiti per legge?', a: 'Per una visita ordinaria no: dipende dal contratto collettivo o dagli accordi aziendali. La legge prevede ore retribuite solo per chi ha una malattia oncologica o un’invalidità elevata, e per i controlli prenatali delle lavoratrici in gravidanza.' },
        { q: 'Quanti permessi per esami spettano agli studenti lavoratori?', a: 'Lo Statuto dei lavoratori riconosce permessi giornalieri retribuiti per sostenere le prove di esame, senza fissarne un numero. Il datore può chiedere la certificazione dell’esame sostenuto.' },
        { q: 'Per la donazione di sangue spetta il giorno intero anche se dono al mattino?', a: 'Sì. La legge riconosce l’astensione dal lavoro per l’intera giornata in cui si effettua la donazione, con la normale retribuzione dell’intera giornata lavorativa.' },
        { q: 'Dove trovo i permessi previsti dal mio contratto?', a: 'Nel testo del contratto collettivo indicato nella tua lettera di assunzione o in busta paga, nei capitoli su orario, permessi e congedi. L’ufficio del personale e il sindacato devono fartelo consultare.' }],
    },
    en: {
      slug: 'paid-leave-for-events', nav: 'Paid leave by event', card: 'For which events statute gives you paid leave.',
      title: 'Paid Leave in Italy 2026: Which Events the Law Covers',
      description: 'Statutory paid leave in Italy: bereavement, blood donation, polling station duty, exams, care for serious illness, Law 104. Pick the event to see the length.',
      h1: 'Paid leave in Italy: the events for which statute gives you time off',
      intro: () => 'Some paid leave comes straight from statute and applies whatever your agreement. Choose the event to see how long the leave lasts and who pays.',
      resume: (h) => `Alongside the leave that each collective agreement adds on its own account, there is a small group of paid absences (permessi retribuiti) that Italian statute grants to every employee. For the death or serious illness of a spouse, a relative up to the second degree or a household partner: ${h.P.lutto.giorniAnno} working days a year. For donating blood or blood components: the whole day of the donation, on normal pay. For anyone serving at a polling station, list representatives included: every day of the operations, treated for all purposes as days worked. For working students, university students included: the days of their exams. For anyone who cares for a severely disabled relative or is severely disabled themselves: ${h.P.l104.giorniMese} days a month. And from 2026, for anyone with cancer or a disability rating of at least ${h.P.l104.invaliditaL106} per cent, or with an under-age child in that condition: ${h.P.l104.oreL106} hours a year for appointments, tests and treatment. The tool gives the length and the payer for each event.`,
      body: (h) => `
<h2>What you will not find on this list</h2>
<p>Hours of reduced working time and the hours that replace abolished public holidays do not come from statute but from the collective agreement: how many you accrue, how they are used and what happens to unused ones is written there. The same goes for leave for ordinary medical appointments, moving house or the birth of a child, which some agreements grant and others do not. This page stops at leave that applies whatever the agreement.</p>
<h2>Polling station duty</h2>
<p>A chair, secretary, teller or list representative is entitled to be absent for the whole of the operations. If these include public holidays or non-working days, such as voting Sunday, the 1992 law grants extra pay or compensatory rest. Give your employer the attestation signed by the chair of the polling station.</p>
<h2>Blood donation</h2>
<p>The day off is due for a donation made at an authorised centre, which issues the certificate to hand to your employer. If you turn out to be unfit to donate, pay is guaranteed only for the time needed for the check. The employer recovers the pay by claiming a refund from INPS.</p>
<h2>The ${h.P.l104.oreL106} hours for appointments and treatment</h2>
<p>You need a prescription from your GP or a specialist and certification of the illness. The hours come on top of the protection already given by statute and agreements, and carry an allowance and pension credits.</p>`,
      faqs: () => [
        { q: 'Is time off for medical appointments paid by law in Italy?', a: 'For an ordinary appointment, no: it depends on the collective agreement or company arrangements. Statute provides paid hours only for people with cancer or a high disability rating, and for antenatal checks during pregnancy.' },
        { q: 'How much exam leave do working students get?', a: 'The Workers’ Statute grants paid daily leave to sit exams, without fixing a number. The employer may ask for proof that the exam was taken.' },
        { q: 'Do I get the whole day for blood donation even if I donate in the morning?', a: 'Yes. Statute grants absence from work for the whole day of the donation, with normal pay for the entire working day.' },
        { q: 'Where do I find the leave in my own agreement?', a: 'In the text of the collective agreement named in your hiring letter or on your payslip, in the chapters on hours, leave and absences. The personnel office and the union must let you consult it.' }],
    },
  },
];
export default pages;
