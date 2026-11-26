/** Rubriche « Contestazione o mobbing » e « Dimissioni, malattia, orario ». Cifre dai parametri (h.P). */
import type { PageDef } from '../lib/guide-types';

const pages: PageDef[] = [
  {
    id: 'contestazione', group: 'disciplina', order: 6, mini: 'contestazione', related: ['giustacausa', 'termine', 'mobbing'], sources: ['statuto', 'ccnlTerziario'],
    it: {
      slug: 'contestazione-disciplinare', nav: 'Contestazione disciplinare', card: 'L’ultimo giorno per difenderti e le sanzioni massime.',
      title: 'Contestazione disciplinare: termine per le giustificazioni',
      description: 'Contestazione disciplinare: inserisci il giorno in cui l’hai ricevuta e vedi l’ultimo giorno per le giustificazioni, la prima data della sanzione e i massimi.',
      h1: 'Contestazione disciplinare: fino a quando puoi difenderti',
      intro: (h) => `Hai almeno ${h.P.disciplinare.giorniDifesa} giorni dalla contestazione scritta per presentare le tue giustificazioni. Inserisci la data: vedi l’ultimo giorno e cosa rischi al massimo.`,
      resume: (h) => { const D = h.P.disciplinare, T = h.P.ccnl.terziario; return `Una contestazione disciplinare è la lettera con cui il datore ti addebita un fatto preciso prima di decidere una sanzione. Lo Statuto dei lavoratori vieta di applicare qualunque provvedimento più grave del rimprovero verbale prima che siano trascorsi ${D.giorniDifesa} giorni dalla contestazione scritta: in quel tempo puoi rispondere per iscritto o chiedere di essere sentito, facendoti assistere da un rappresentante del sindacato a cui aderisci o conferisci mandato. Le sanzioni hanno un tetto di legge: la multa non può superare ${D.multaOre} ore della retribuzione base e la sospensione dal lavoro e dalla retribuzione non può durare più di ${D.sospensioneGiorni} giorni; il datore non può cambiare in modo definitivo il tuo rapporto, salvo il licenziamento. Nel contratto del Terziario la sanzione deve esserti comunicata entro ${T.sanzioneEntro} giorni dalla scadenza del termine per le giustificazioni. Ricevuta la sanzione, hai ${D.giorniCollegio} giorni per chiedere un collegio di conciliazione e arbitrato, e la sanzione resta sospesa fino alla decisione. Dopo ${D.anniRecidiva} anni un provvedimento non conta più.`; },
      body: (h) => { const D = h.P.disciplinare, T = h.P.ccnl.terziario; return `
<h2>Cosa scrivere nelle giustificazioni</h2>
<p>Rispondi al fatto contestato, non ad altro: la data, il luogo, quello che è successo secondo te, chi può confermarlo. Se la contestazione è generica (« scarso rendimento », « comportamento scorretto ») scrivilo: una contestazione deve indicare il fatto in modo specifico, altrimenti non puoi difenderti. Spedisci le giustificazioni in un modo che provi la data, e conserva una copia.</p>
<h2>Il silenzio dell’azienda dopo le giustificazioni</h2>
<p>La legge non fissa un termine entro cui il datore deve decidere, ma molti contratti sì. Nel Terziario il provvedimento va comunicato entro ${T.sanzioneEntro} giorni dalla fine del termine per le controdeduzioni, prorogabili di ${T.sanzioneProroga} con un avviso scritto; passato quel termine, la sanzione non può più essere applicata. Lo strumento calcola questa data se il tuo contratto è il Terziario.</p>
<h2>Il codice disciplinare</h2>
<p>Le regole disciplinari devono essere portate a conoscenza dei lavoratori con l’affissione in un luogo accessibile a tutti. Se il comportamento contestato è vietato solo dal regolamento aziendale e quel regolamento non è mai stato esposto, la sanzione può essere contestata. Il tetto di ${D.multaOre} ore per la multa e di ${D.sospensioneGiorni} giorni per la sospensione vale in ogni caso.</p>`; },
      faqs: (h) => { const D = h.P.disciplinare; return [
        { q: 'I cinque giorni per le giustificazioni comprendono sabato e domenica?', a: `Sì, sono ${D.giorniDifesa} giorni di calendario, salvo che il tuo contratto collettivo parli di giorni lavorativi o preveda un termine più lungo. Il giorno in cui ricevi la contestazione non si conta.` },
        { q: 'Posso chiedere di essere sentito a voce?', a: 'Sì. Se lo chiedi entro il termine, il datore deve ascoltarti prima di decidere, e puoi presentarti con un rappresentante sindacale. Una sanzione decisa senza averti sentito, dopo una tua richiesta tempestiva, è viziata.' },
        { q: 'Una contestazione disciplinare porta sempre a una sanzione?', a: 'No. Dopo le giustificazioni il datore può archiviare. E un rimprovero verbale non richiede nemmeno la procedura scritta. La contestazione è solo l’apertura del procedimento.' },
        { q: 'Come contesto una sanzione già ricevuta?', a: `Hai ${D.giorniCollegio} giorni per promuovere, anche tramite il sindacato, la costituzione di un collegio di conciliazione e arbitrato presso l’Ispettorato del lavoro: la sanzione resta sospesa. In alternativa puoi rivolgerti al giudice.` }]; },
    },
    en: {
      slug: 'disciplinary-charge', nav: 'Disciplinary charge', card: 'Your last day to respond and the maximum sanctions.',
      title: 'Disciplinary Charge in Italy: Your Deadline to Respond',
      description: 'Disciplinary charge in Italy (contestazione disciplinare): enter the day you received it and see your last day to respond, the earliest sanction and the caps.',
      h1: 'Disciplinary charge in Italy: how long you have to respond',
      intro: (h) => `You have at least ${h.P.disciplinare.giorniDifesa} days from the written charge to submit your defence. Enter the date to see your last day and the most you risk.`,
      resume: (h) => { const D = h.P.disciplinare, T = h.P.ccnl.terziario; return `A disciplinary charge (contestazione disciplinare) is the letter in which the employer accuses you of a specific act before deciding on a sanction. The Workers’ Statute forbids any measure more serious than an oral reprimand before ${D.giorniDifesa} days have passed since the written charge: in that time you may answer in writing or ask to be heard, assisted by a representative of the union you belong to or instruct. Sanctions are capped by statute: a fine cannot exceed ${D.multaOre} hours of basic pay and a suspension from work and pay cannot last more than ${D.sospensioneGiorni} days; the employer cannot permanently alter your job, dismissal aside. Under the retail and services agreement (Terziario) the sanction must be notified within ${T.sanzioneEntro} days of the end of the defence period. Once sanctioned, you have ${D.giorniCollegio} days to ask for a conciliation and arbitration board, and the sanction is suspended until it decides. After ${D.anniRecidiva} years a sanction no longer counts.`; },
      body: (h) => { const D = h.P.disciplinare, T = h.P.ccnl.terziario; return `
<h2>What to write in your defence</h2>
<p>Answer the act you are charged with and nothing else: the date, the place, what happened on your account, who can confirm it. If the charge is vague (“poor performance”, “improper behaviour”) say so: a charge must state the act specifically, or you cannot defend yourself. Send your defence in a way that proves the date, and keep a copy.</p>
<h2>The firm’s silence after your defence</h2>
<p>Statute sets no time limit for the employer’s decision, but many agreements do. Under the Terziario agreement the measure must be notified within ${T.sanzioneEntro} days of the end of the defence period, extendable by ${T.sanzioneProroga} on written notice; after that the sanction can no longer be imposed. The tool works out this date if yours is the Terziario agreement.</p>
<h2>The disciplinary code</h2>
<p>Disciplinary rules must be brought to workers’ attention by posting them somewhere accessible to all. If the conduct is forbidden only by company rules that were never displayed, the sanction can be contested. The caps of ${D.multaOre} hours for a fine and ${D.sospensioneGiorni} days for a suspension apply in every case.</p>`; },
      faqs: (h) => { const D = h.P.disciplinare; return [
        { q: 'Do the five days to respond include Saturday and Sunday?', a: `Yes, they are ${D.giorniDifesa} calendar days, unless your collective agreement speaks of working days or gives a longer period. The day you receive the charge is not counted.` },
        { q: 'Can I ask to be heard in person?', a: 'Yes. If you ask within the period, the employer must hear you before deciding, and you may come with a union representative. A sanction decided without hearing you, after a timely request, is defective.' },
        { q: 'Does a disciplinary charge always end in a sanction?', a: 'No. After your defence the employer may drop the matter. And an oral reprimand does not even need the written procedure. The charge only opens the proceedings.' },
        { q: 'How do I contest a sanction I have already received?', a: `You have ${D.giorniCollegio} days to request, through a union if you wish, a conciliation and arbitration board at the Labour Inspectorate: the sanction is suspended meanwhile. Alternatively you can go to court.` }]; },
    },
  },
  {
    id: 'mobbing', group: 'disciplina', order: 7, mini: 'mobbing', related: ['contestazione', 'costocausa', 'comporto'], sources: ['cc'],
    it: {
      slug: 'mobbing', nav: 'Mobbing: prove e termini', card: 'Quali prove hai già e fino a quando puoi agire.',
      title: 'Mobbing sul lavoro: prove da raccogliere e prescrizione',
      description: 'Mobbing sul lavoro: controlla quali prove hai già (diario, testimoni, certificato medico) e calcola fino a che data puoi agire contro il datore di lavoro.',
      h1: 'Mobbing: hai gli elementi per agire, e fino a quando?',
      intro: () => 'Nessuna legge definisce il mobbing: conta ciò che puoi provare. Rispondi a tre domande e inserisci la data dell’ultimo episodio: vedi cosa ti manca e fino a quando puoi agire.',
      resume: (h) => { const Pr = h.P.prescrizione; return `In Italia non esiste una legge sul mobbing né una sua definizione legale. La tutela passa dall’articolo 2087 del codice civile, che obbliga l’imprenditore ad adottare le misure necessarie a tutelare l’integrità fisica e la personalità morale di chi lavora per lui. Chi subisce vessazioni ripetute, isolamento, demansionamenti o umiliazioni può quindi chiedere il risarcimento al datore, anche quando gli autori sono colleghi, perché il datore doveva impedirlo. In giudizio però spetta a chi agisce provare i fatti, il danno e il legame tra i due: per questo servono un diario con date e fatti, i messaggi conservati, i nomi di chi ha visto, e una certificazione medica del danno alla salute. L’azione fondata sull’obbligo di tutela del datore si prescrive in ${Pr.contrattuale} anni; quella per fatto illecito, per esempio contro il collega autore, in ${Pr.illecito} anni. Lo strumento conta questi termini dall’ultimo episodio, la data più prudente da cui partire.`; },
      body: (h) => `
<h2>Cosa tenere nel diario</h2>
<p>Annota ogni episodio il giorno stesso: data, ora, luogo, parole usate, persone presenti. Conserva email, messaggi, ordini di servizio, turni modificati, valutazioni. Un singolo episodio, anche grave, non è di solito trattato come mobbing; lo è una serie di comportamenti che si ripetono nel tempo con lo stesso bersaglio. Anche un solo fatto può comunque dare diritto a un risarcimento se viola l’obbligo di tutela.</p>
<h2>Il certificato medico</h2>
<p>Senza un danno documentato la domanda di risarcimento è fragile. Parla con il medico di base e chiedi una visita specialistica che descriva i disturbi e li metta in relazione con la situazione lavorativa. I periodi di malattia che ne derivano contano nel periodo di comporto: tienine il conto.</p>
<h2>Prima della causa</h2>
<p>Una segnalazione scritta al datore, o al responsabile del personale, serve a due cose: lo mette in condizione di intervenire e prova che sapeva. Puoi rivolgerti anche al rappresentante dei lavoratori per la sicurezza, al sindacato e al medico competente. La prescrizione di ${h.P.prescrizione.contrattuale} anni è lunga, ma le prove invecchiano in fretta: i testimoni cambiano lavoro e i messaggi si perdono.</p>`,
      faqs: (h) => [
        { q: 'Quanto deve durare il mobbing per essere riconosciuto?', a: 'La legge non fissa una durata minima. I giudici guardano se le condotte sono ripetute, protratte nel tempo e legate tra loro; un diario che copre più mesi è molto più convincente di un episodio isolato.' },
        { q: 'Posso dimettermi per mobbing senza dare il preavviso?', a: 'Se la situazione integra una giusta causa di dimissioni non devi il preavviso e hai diritto tu all’indennità sostitutiva. Ma la giusta causa va poi provata se il datore la contesta: prepara le prove prima di dimetterti.' },
        { q: 'Registrare una conversazione al lavoro è una prova utilizzabile?', a: 'È una questione delicata che dipende dalle circostanze, per esempio se eri presente alla conversazione e a quale scopo registri. Chiedi a chi ti assiste prima di farlo e prima di usarla.' },
        { q: 'Entro quando posso chiedere il risarcimento?', a: `L’azione contro il datore per violazione dell’obbligo di tutela si prescrive in ${h.P.prescrizione.contrattuale} anni, quella per fatto illecito in ${h.P.prescrizione.illecito}. Una lettera di messa in mora interrompe la prescrizione e la fa ripartire.` }],
    },
    en: {
      slug: 'workplace-bullying', nav: 'Bullying: evidence, time', card: 'Which evidence you already have and how long you have to act.',
      title: 'Workplace Bullying in Italy (Mobbing): Evidence and Limits',
      description: 'Workplace bullying in Italy (mobbing): check which evidence you already hold (diary, witnesses, medical certificate) and work out until when you can still act.',
      h1: 'Workplace bullying in Italy: do you have a case, and until when?',
      intro: () => 'No Italian statute defines mobbing: what counts is what you can prove. Answer three questions and enter the date of the last episode to see what is missing and how long you have.',
      resume: (h) => { const Pr = h.P.prescrizione; return `Italy has no statute on workplace bullying (mobbing) and no legal definition of it. Protection comes from article 2087 of the Civil Code, which obliges the employer to take the measures needed to protect the physical integrity and moral personality of the people who work for it. Someone subjected to repeated harassment, isolation, demotion or humiliation can therefore claim damages from the employer, even when the perpetrators are colleagues, because the employer should have prevented it. In court, though, it is for the claimant to prove the facts, the harm and the link between them: hence the need for a diary with dates and facts, saved messages, the names of people who saw it, and medical certification of the harm to health. A claim based on the employer’s duty of protection is time-barred after ${Pr.contrattuale} years; a claim in tort, for instance against the colleague responsible, after ${Pr.illecito} years. The tool counts these periods from the last episode, the safest starting date.`; },
      body: (h) => `
<h2>What to keep in the diary</h2>
<p>Note each episode the same day: date, time, place, words used, people present. Keep emails, messages, written orders, changed shifts, appraisals. A single episode, even a serious one, is not usually treated as mobbing; a series of acts repeated over time against the same target is. A single act may still give rise to damages if it breaches the duty of protection.</p>
<h2>The medical certificate</h2>
<p>Without documented harm a damages claim is fragile. Talk to your GP and ask for a specialist assessment that describes the symptoms and relates them to your work situation. Any sick leave that follows counts towards your protected sick-leave period: keep track of it.</p>
<h2>Before going to court</h2>
<p>A written report to the employer, or to the head of personnel, does two things: it lets them step in and it proves they knew. You can also turn to the workers’ safety representative, the union and the occupational doctor. The ${h.P.prescrizione.contrattuale}-year limitation period is long, but evidence ages fast: witnesses change jobs and messages get lost.</p>`,
      faqs: (h) => [
        { q: 'How long must bullying last to be recognised in Italy?', a: 'Statute sets no minimum duration. Judges look at whether the acts are repeated, sustained over time and connected; a diary covering several months is far more convincing than one isolated episode.' },
        { q: 'Can I resign because of bullying without giving notice?', a: 'If the situation amounts to just cause for resignation you owe no notice and are yourself owed pay in lieu. But just cause must then be proved if the employer disputes it: gather your evidence before resigning.' },
        { q: 'Is a recording of a workplace conversation usable evidence?', a: 'It is a delicate question that depends on the circumstances, such as whether you took part in the conversation and why you record. Ask whoever assists you before doing it and before using it.' },
        { q: 'Until when can I claim damages?', a: `A claim against the employer for breach of the duty of protection is time-barred after ${h.P.prescrizione.contrattuale} years, a claim in tort after ${h.P.prescrizione.illecito}. A formal letter of demand interrupts the period and restarts it.` }],
    },
  },
  {
    id: 'preavviso', group: 'malattia', order: 8, mini: 'preavviso', related: ['comporto', 'straordinari', 'licenziamento'], sources: ['cc', 'ccnlTerziario'],
    it: {
      slug: 'preavviso-dimissioni', nav: 'Preavviso di dimissioni', card: 'I giorni di preavviso del Terziario e l’ultimo giorno di lavoro.',
      title: 'Preavviso dimissioni 2026: giorni, decorrenza, ultimo giorno',
      description: 'Preavviso di dimissioni: giorni per livello e anzianità nel Terziario, decorrenza dal 1° o dal 16, ultimo giorno di lavoro e trattenuta se non lo dai.',
      h1: 'Preavviso di dimissioni: quanti giorni devi dare',
      intro: (h) => `La durata la fissa il contratto collettivo. Nel Terziario va da ${h.P.ccnl.terziario.dimissioni[0][3]} a ${h.P.ccnl.terziario.dimissioni[2][0]} giorni di calendario secondo livello e anzianità: scegli i tuoi e vedi l’ultimo giorno di lavoro.`,
      resume: (h) => { const T = h.P.ccnl.terziario.dimissioni; return `Chi si dimette da un contratto a tempo indeterminato deve dare il preavviso « nel termine e nei modi » stabiliti dal contratto collettivo: lo dice l’articolo 2118 del codice civile, che non indica alcun numero di giorni. Se non lo dai, devi al datore un’indennità pari alla retribuzione del periodo di preavviso, che di solito viene trattenuta dalle ultime competenze. Nel contratto del Terziario (Confcommercio) il preavviso di dimissioni si conta in giorni di calendario e decorre dal primo o dal sedicesimo giorno del mese: fino a cinque anni di servizio è di ${T[0][0]} giorni per quadri e primo livello, ${T[0][1]} per il secondo e terzo, ${T[0][2]} per il quarto e quinto, ${T[0][3]} per il sesto e settimo; tra cinque e dieci anni sale a ${T[1][0]}, ${T[1][1]}, ${T[1][2]} e ${T[1][3]} giorni; oltre i dieci anni a ${T[2][0]}, ${T[2][1]}, ${T[2][2]} e ${T[2][3]}. Sono termini più brevi di quelli che valgono quando è l’azienda a licenziare.`; },
      body: (h) => { const T = h.P.ccnl.terziario; const riga = (n: string, a: number[]) => `<tr><td>${n}</td>${a.map((x) => `<td>${x}</td>`).join('')}</tr>`; return `
<h2>La tabella del Terziario</h2>
<table><thead><tr><th>Anzianità</th><th>Quadri e I</th><th>II e III</th><th>IV e V</th><th>VI e VII</th></tr></thead><tbody>${riga('Dimissioni, fino a 5 anni', T.dimissioni[0])}${riga('Dimissioni, da 5 a 10 anni', T.dimissioni[1])}${riga('Dimissioni, oltre 10 anni', T.dimissioni[2])}${riga('Licenziamento, fino a 5 anni', T.licenziamento[0])}${riga('Licenziamento, da 5 a 10 anni', T.licenziamento[1])}${riga('Licenziamento, oltre 10 anni', T.licenziamento[2])}</tbody></table>
<p>Giorni di calendario. Il part-time ha gli stessi termini del tempo pieno.</p>
<h2>La decorrenza dal 1° o dal 16</h2>
<p>Se l’azienda riceve le dimissioni il 2 del mese, il preavviso comincia il 16; se le riceve il 17, comincia il 1° del mese successivo. I giorni tra la comunicazione e l’inizio del preavviso si lavorano normalmente. Per questo conviene far arrivare le dimissioni poco prima del 1° o del 16.</p>
<h2>Uscire prima</h2>
<p>Puoi chiedere al datore di rinunciare al preavviso: se accetta, il rapporto finisce subito e nessuno deve nulla. Se è l’azienda a volerti fuori prima della scadenza, deve pagarti l’indennità per il periodo che manca. Negli altri contratti collettivi durate e decorrenza sono diverse: lo strumento ti chiede i giorni scritti nel tuo.</p>`; },
      faqs: () => [
        { q: 'Durante il preavviso posso prendere ferie?', a: 'Di regola le ferie non si sovrappongono al preavviso, che serve all’azienda per sostituirti: se le prendi, il preavviso si allunga di altrettanto, salvo accordo diverso con il datore.' },
        { q: 'Se mi ammalo durante il preavviso che cosa succede?', a: 'Nel Terziario il lavoratore dimissionario che si ammala riceve il trattamento di malattia fino alla scadenza del preavviso. In altri contratti la malattia sospende il preavviso: controlla il tuo.' },
        { q: 'Nel periodo di prova devo dare il preavviso?', a: 'No. Durante la prova ciascuna parte può recedere senza preavviso e senza indennità, salvo che il contratto individuale preveda una durata minima della prova.' },
        { q: 'Chi si dimette per giusta causa deve il preavviso?', a: 'No. Con una giusta causa, per esempio stipendi non pagati, ti dimetti senza preavviso ed è il datore a doverti l’indennità sostitutiva. La giusta causa va però dimostrata se viene contestata.' }],
    },
    en: {
      slug: 'resignation-notice', nav: 'Resignation notice', card: 'Notice days under the Terziario agreement and your last working day.',
      title: 'Resignation Notice in Italy 2026: Days and Last Working Day',
      description: 'Resignation notice in Italy: days by grade and seniority under the retail and services agreement, start on the 1st or 16th, last working day and sum withheld.',
      h1: 'Resignation notice in Italy: how many days you must give',
      intro: (h) => `The collective agreement sets the length. Under the retail and services agreement (Terziario) it runs from ${h.P.ccnl.terziario.dimissioni[0][3]} to ${h.P.ccnl.terziario.dimissioni[2][0]} calendar days by grade and seniority: pick yours and see your last working day.`,
      resume: (h) => { const T = h.P.ccnl.terziario.dimissioni; return `An employee resigning from a permanent contract in Italy must give notice (preavviso) “within the time and in the manner” laid down by the collective agreement: so says article 2118 of the Civil Code, which names no number of days. If you do not give it, you owe the employer a sum equal to pay for the notice period, usually withheld from your final pay. Under the Confcommercio retail and services agreement (Terziario), resignation notice is counted in calendar days and runs from the first or the sixteenth of the month: up to five years of service it is ${T[0][0]} days for managers and level one, ${T[0][1]} for levels two and three, ${T[0][2]} for levels four and five, ${T[0][3]} for levels six and seven; between five and ten years it rises to ${T[1][0]}, ${T[1][1]}, ${T[1][2]} and ${T[1][3]} days; beyond ten years to ${T[2][0]}, ${T[2][1]}, ${T[2][2]} and ${T[2][3]}. These periods are shorter than those that apply when the firm dismisses.`; },
      body: (h) => { const T = h.P.ccnl.terziario; const riga = (n: string, a: number[]) => `<tr><td>${n}</td>${a.map((x) => `<td>${x}</td>`).join('')}</tr>`; return `
<h2>The Terziario table</h2>
<table><thead><tr><th>Service</th><th>Managers and I</th><th>II and III</th><th>IV and V</th><th>VI and VII</th></tr></thead><tbody>${riga('Resignation, up to 5 years', T.dimissioni[0])}${riga('Resignation, 5 to 10 years', T.dimissioni[1])}${riga('Resignation, over 10 years', T.dimissioni[2])}${riga('Dismissal, up to 5 years', T.licenziamento[0])}${riga('Dismissal, 5 to 10 years', T.licenziamento[1])}${riga('Dismissal, over 10 years', T.licenziamento[2])}</tbody></table>
<p>Calendar days. Part-time workers have the same periods as full-time workers.</p>
<h2>Starting on the 1st or the 16th</h2>
<p>If the firm receives your resignation on the 2nd, notice starts on the 16th; if on the 17th, it starts on the 1st of the next month. The days between the two are worked as normal. So it pays to have your resignation arrive just before the 1st or the 16th.</p>
<h2>Leaving sooner</h2>
<p>You can ask the employer to waive notice: if it agrees, the job ends at once and nobody owes anything. If it is the firm that wants you out before the end, it must pay you for the remaining period. Other collective agreements have different lengths and start rules: the tool asks for the days written in yours.</p>`; },
      faqs: () => [
        { q: 'Can I take holiday during my notice period?', a: 'As a rule holiday does not overlap with notice, which exists so the firm can replace you: if you take leave, notice is extended by the same amount, unless you agree otherwise with the employer.' },
        { q: 'What if I fall ill during notice?', a: 'Under the Terziario agreement a resigning worker who falls ill receives sick pay until the end of the notice period. In other agreements illness suspends notice: check yours.' },
        { q: 'Do I owe notice during the probation period?', a: 'No. During probation either side may terminate without notice or compensation, unless the individual contract sets a minimum length for the trial.' },
        { q: 'Does someone resigning for just cause owe notice?', a: 'No. With just cause, unpaid wages for example, you resign without notice and it is the employer who owes you pay in lieu. Just cause must be proved if disputed.' }],
    },
  },
  {
    id: 'comporto', group: 'malattia', order: 9, mini: 'comporto', related: ['visita', 'preavviso', 'licenziamento'], sources: ['cc', 'ccnlTerziario', 'inpsMalattia'],
    it: {
      slug: 'periodo-di-comporto', nav: 'Periodo di comporto', card: 'Quanti giorni di malattia restano prima di rischiare il posto.',
      title: 'Periodo di comporto 2026: giorni di malattia che restano',
      description: 'Periodo di comporto: calcola quanti giorni di malattia ti restano prima che il datore possa licenziarti, con i 180 giorni e l’aspettativa del Terziario.',
      h1: 'Periodo di comporto: quanti giorni di malattia ti restano',
      intro: (h) => `Durante il comporto il posto è protetto; finito quello, il datore può licenziare. Nel Terziario sono ${h.P.ccnl.terziario.comporto} giorni in un anno solare: inserisci quelli già fatti.`,
      resume: (h) => { const T = h.P.ccnl.terziario; return `Il periodo di comporto è il tempo durante il quale chi è assente per malattia o infortunio ha diritto a conservare il posto. Lo prevede l’articolo 2110 del codice civile, che però non ne fissa la durata: rinvia alla legge, ai contratti collettivi, agli usi. Finché il comporto non è superato il datore non può licenziare per la malattia; una volta trascorso può recedere con il preavviso, senza dover dimostrare altro. Nel contratto del Terziario (Confcommercio) il lavoratore non in prova conserva il posto per un massimo di ${T.comporto} giorni in un anno solare; chi li sta per esaurire può chiedere, prima del centottantesimo giorno e con raccomandata, un’aspettativa non retribuita fino a ${T.aspettativa} giorni, presentando i certificati medici. Per le patologie gravi che richiedono terapie salvavita il contratto prevede un’aspettativa ulteriore. Il periodo di assenza per malattia conta nell’anzianità di servizio. Altri contratti hanno durate diverse e distinguono il comporto « secco », per una sola malattia, da quello « per sommatoria » di più episodi.`; },
      body: (h) => { const T = h.P.ccnl.terziario; return `
<h2>Come si contano i giorni</h2>
<p>Si contano tutti i giorni coperti dai certificati, compresi sabati, domeniche e festivi che cadono dentro la malattia. Il contratto del Terziario parla di « ${T.comporto} giorni in un anno solare »: tieni un conto prudente, sommando tutte le assenze per malattia dell’anno, e chiedi all’ufficio del personale il conteggio aggiornato quando ti avvicini al limite. Gli infortuni sul lavoro seguono regole proprie.</p>
<h2>Chiedere l’aspettativa in tempo</h2>
<p>L’aspettativa non retribuita di ${T.aspettativa} giorni non scatta da sola: va chiesta con raccomandata prima della scadenza del comporto, accettando la condizione di presentare certificati regolari. Chi la chiede il giorno dopo può trovarsi già licenziato. Lo strumento ti dà l’ultimo giorno coperto, se la malattia in corso non si interrompe.</p>
<h2>Retribuzione e comporto sono due conti diversi</h2>
<p>L’INPS paga l’indennità di malattia per un massimo di ${h.P.malattia.maxGiorni} giorni nell’anno; il datore la integra secondo il contratto. Il comporto riguarda invece il posto di lavoro. Si può quindi restare senza indennità ma con il posto, durante l’aspettativa, o il contrario.</p>`; },
      faqs: () => [
        { q: 'Possono licenziarmi mentre sono in malattia?', a: 'Non per la malattia, finché il comporto non è superato. Resta possibile il licenziamento per giusta causa o per un motivo economico reale che nulla ha a che vedere con l’assenza; i suoi effetti, di regola, restano sospesi fino alla guarigione.' },
        { q: 'Le ferie interrompono il comporto?', a: 'Chi è vicino al limite può chiedere di trasformare l’assenza in ferie maturate, per fermare il conteggio. Il datore deve valutare la richiesta tenendo conto del tuo interesse a conservare il posto, ma non è obbligato ad accoglierla in ogni caso.' },
        { q: 'La malattia causata dal lavoro conta nel comporto?', a: 'Se la malattia dipende da una violazione degli obblighi di sicurezza del datore, quei giorni di regola non possono essere usati per licenziarti per superamento del comporto. Va però dimostrato il legame con il lavoro.' },
        { q: 'Superato il comporto il licenziamento è automatico?', a: 'No. Il datore può licenziare ma deve comunicarlo per iscritto e pagare l’indennità di preavviso. Se aspetta a lungo e ti lascia riprendere il lavoro, può aver rinunciato a quel potere.' }],
    },
    en: {
      slug: 'sick-leave-job-protection', nav: 'Sick-leave protection', card: 'How many sick days are left before your job is at risk.',
      title: 'Sick-Leave Job Protection in Italy 2026: Days You Have Left',
      description: 'Sick-leave job protection in Italy (periodo di comporto): work out how many sick days you have left before dismissal is possible, with the Terziario 180 days.',
      h1: 'Sick-leave job protection in Italy: how many days you have left',
      intro: (h) => `During the protected period (comporto) your job is safe; after it the employer may dismiss. Under the Terziario agreement it is ${h.P.ccnl.terziario.comporto} days in a calendar year: enter those already taken.`,
      resume: (h) => { const T = h.P.ccnl.terziario; return `The “periodo di comporto” is the time during which someone absent through illness or injury is entitled to keep their job in Italy. Article 2110 of the Civil Code provides for it but does not set its length: it refers to statute, collective agreements and custom. Until the period is exceeded the employer cannot dismiss because of the illness; once it has passed, the employer may terminate with notice, with nothing more to prove. Under the Confcommercio retail and services agreement (Terziario) a worker past probation keeps the job for up to ${T.comporto} days in a calendar year; someone about to run out may request, before the 180th day and by registered letter, unpaid leave of up to ${T.aspettativa} days, on condition of producing medical certificates. For serious conditions requiring life-saving treatment the agreement provides further leave. Time off sick counts towards length of service. Other agreements set different lengths and distinguish protection for a single illness from protection for the sum of several episodes.`; },
      body: (h) => { const T = h.P.ccnl.terziario; return `
<h2>How the days are counted</h2>
<p>Every day covered by the certificates counts, including Saturdays, Sundays and public holidays that fall within the illness. The Terziario agreement speaks of “${T.comporto} days in a calendar year”: keep a cautious tally, adding up all sickness absences in the year, and ask the personnel office for the current count as you near the limit. Workplace injuries follow their own rules.</p>
<h2>Asking for unpaid leave in time</h2>
<p>The ${T.aspettativa} days of unpaid leave do not start by themselves: they must be requested by registered letter before the protected period ends, accepting the condition of producing regular certificates. Ask a day late and you may already have been dismissed. The tool gives your last covered day, if the current illness is not interrupted.</p>
<h2>Pay and protection are two separate counts</h2>
<p>INPS pays sickness benefit for at most ${h.P.malattia.maxGiorni} days in the year; the employer tops it up as the agreement provides. Job protection is a different matter. You can therefore be without benefit but with your job, during unpaid leave, or the reverse.</p>`; },
      faqs: () => [
        { q: 'Can I be dismissed in Italy while on sick leave?', a: 'Not because of the illness, until the protected period is exceeded. Dismissal for just cause or for a genuine economic reason unrelated to the absence remains possible; its effects are normally suspended until you recover.' },
        { q: 'Does holiday stop the protected period running?', a: 'Someone close to the limit can ask to turn the absence into accrued holiday, to stop the count. The employer must weigh the request against your interest in keeping the job but is not bound to grant it in every case.' },
        { q: 'Does an illness caused by work count?', a: 'If the illness stems from a breach of the employer’s safety duties, those days normally cannot be used to dismiss you for exceeding the period. The link with work has to be proved, however.' },
        { q: 'Is dismissal automatic once the period is exceeded?', a: 'No. The employer may dismiss but must do so in writing and pay notice. If it waits a long time and lets you return to work, it may have waived that power.' }],
    },
  },
  {
    id: 'visita', group: 'malattia', order: 10, mini: 'visita', related: ['comporto', 'figlio', 'preavviso'], sources: ['inps4640', 'inpsMalattia', 'dl463', 'dm206'],
    it: {
      slug: 'orari-visita-fiscale', nav: 'Orari visita fiscale', card: 'Le fasce di reperibilità e quanto costa un’assenza.',
      title: 'Orari visita fiscale 2026: fasce e sanzioni per assenza',
      description: 'Orari della visita fiscale nel 2026: fasce 10-12 e 17-19 tutti i giorni del certificato, sabato e festivi compresi, e indennità INPS persa per ogni assenza.',
      h1: 'Orari della visita fiscale: quando devi essere a casa',
      intro: (h) => `Dalle ${h.P.malattia.fasce[0][0]} alle ${h.P.malattia.fasce[0][1]} e dalle ${h.P.malattia.fasce[1][0]} alle ${h.P.malattia.fasce[1][1]}, tutti i giorni del certificato, festivi compresi. Inserisci il certificato: vedi le date e cosa perdi se manchi.`,
      resume: (h) => { const Ml = h.P.malattia; return `Chi è in malattia deve farsi trovare al domicilio indicato nel certificato nelle fasce di reperibilità, per consentire la visita medica di controllo chiesta dal datore o disposta dall’INPS. Le fasce sono dalle ${Ml.fasce[0][0]} alle ${Ml.fasce[0][1]} e dalle ${Ml.fasce[1][0]} alle ${Ml.fasce[1][1]}, per tutti i giorni riportati nel certificato, compresi sabato, domenica e festivi. Dal dicembre 2023 l’INPS applica gli stessi orari anche ai dipendenti pubblici, dopo l’annullamento da parte del giudice amministrativo delle fasce più lunghe previste dal decreto del 2017. L’assenza non giustificata costa cara: alla prima si perde l’indennità per un massimo di ${Ml.assenza1Giorni} giorni di calendario dall’inizio della malattia; alla seconda, anche il ${Ml.assenza2Pct} per cento dell’indennità per il periodo restante; alla terza, tutta l’indennità da quella data. Il medico che non ti trova lascia un invito a presentarti alla visita ambulatoriale. Lo strumento traduce queste regole in euro sulla tua retribuzione, come stima dell’indennità INPS.`; },
      body: (h) => { const Ml = h.P.malattia; return `
<h2>Quando l’assenza è giustificata</h2>
<p>Puoi allontanarti nelle fasce per una visita medica, un accertamento o una terapia che non si potevano fare in altri orari, o per un motivo serio e documentabile. Conserva la prova: l’attestazione dell’ambulatorio con data e ora. Avvisa prima il datore e, se possibile, la sede INPS. Uscire per una commissione, anche breve, non è una giustificazione.</p>
<h2>L’indirizzo di reperibilità</h2>
<p>Conta l’indirizzo scritto nel certificato. Controllalo quando il medico lo invia: un numero civico sbagliato o un citofono senza nome equivalgono a un’assenza. Se durante la malattia ti sposti, per esempio dai genitori, comunica prima il nuovo indirizzo all’INPS e al datore.</p>
<h2>Quanto vale l’indennità che rischi</h2>
<p>L’INPS non paga i primi ${Ml.carenza} giorni; dal quarto al ${Ml.finoGiorno}° paga il ${Ml.pct1} per cento della retribuzione media giornaliera, poi il ${h.num(Ml.pct2, 2)} per cento, per un massimo di ${Ml.maxGiorni} giorni nell’anno. Il contratto collettivo aggiunge quasi sempre un’integrazione a carico del datore, che può essere persa anch’essa. Per i dipendenti privati esistono casi di esonero dalla reperibilità fissati da un decreto ministeriale: chiedi al tuo medico se il tuo caso vi rientra, perché deve indicarlo nel certificato.</p>`; },
      faqs: (h) => [
        { q: 'La visita fiscale può arrivare il primo giorno di malattia?', a: 'Sì. Il controllo può essere disposto fin dal primo giorno, anche più volte nello stesso periodo e anche di domenica o in un giorno festivo.' },
        { q: 'Fuori dalle fasce posso uscire di casa?', a: `Sì, fuori dagli orari ${h.P.malattia.fasce[0][0]}-${h.P.malattia.fasce[0][1]} e ${h.P.malattia.fasce[1][0]}-${h.P.malattia.fasce[1][1]} non hai l’obbligo di restare in casa, purché ciò che fai non ritardi la guarigione: un’attività incompatibile con la malattia può costare una sanzione disciplinare.` },
        { q: 'Cosa devo fare se non ero in casa quando è passato il medico?', a: 'Presentati alla visita ambulatoriale indicata nell’invito lasciato dal medico e porta la documentazione che giustifica l’assenza. La sanzione scatta se l’assenza resta senza giustificazione.' },
        { q: 'Gli orari sono diversi per i dipendenti pubblici?', a: 'Dal dicembre 2023 l’INPS applica a tutti le stesse fasce. Il decreto del 2017 prevedeva per il pubblico impiego orari più lunghi, ma quella parte è stata annullata dal giudice amministrativo.' }],
    },
    en: {
      slug: 'sick-leave-home-visit-hours', nav: 'Home-visit hours', card: 'The hours you must be home and what a missed check costs.',
      title: 'Sick-Leave Home Visit Hours Italy 2026: When to Be Home',
      description: 'Sick-leave home visit hours in Italy in 2026: 10 to 12 and 5 to 7 pm every day on the certificate, weekends included, and the INPS benefit lost if you are out.',
      h1: 'Sick-leave home visits in Italy: when you must be home',
      intro: (h) => `From ${h.P.malattia.fasce[0][0]}:00 to ${h.P.malattia.fasce[0][1]}:00 and from ${h.P.malattia.fasce[1][0]}:00 to ${h.P.malattia.fasce[1][1]}:00, every day on the certificate, holidays included. Enter your certificate to see the dates and what a missed check costs.`,
      resume: (h) => { const Ml = h.P.malattia; return `An employee on sick leave in Italy must be reachable at the address on the medical certificate during set availability hours, so that the medical check (visita fiscale) requested by the employer or ordered by INPS, the social security institute, can take place. The hours are ${Ml.fasce[0][0]}:00 to ${Ml.fasce[0][1]}:00 and ${Ml.fasce[1][0]}:00 to ${Ml.fasce[1][1]}:00, on every day shown on the certificate, Saturdays, Sundays and public holidays included. Since December 2023 INPS has applied the same hours to public employees, after an administrative court annulled the longer hours laid down in a 2017 decree. An unjustified absence is costly: the first time you lose benefit for up to ${Ml.assenza1Giorni} calendar days from the start of the illness; the second time, also ${Ml.assenza2Pct} per cent of benefit for the remaining period; the third time, all benefit from that date. A doctor who does not find you leaves an invitation to attend a clinic check. The tool turns these rules into euros on your pay, as an estimate of INPS benefit.`; },
      body: (h) => { const Ml = h.P.malattia; return `
<h2>When an absence is justified</h2>
<p>You may be out during the hours for a medical appointment, test or treatment that could not be done at another time, or for a serious reason you can document. Keep proof: the clinic’s attendance slip with date and time. Tell your employer beforehand and, if possible, the INPS office. Popping out on an errand, however brief, is no justification.</p>
<h2>The address on the certificate</h2>
<p>What counts is the address written on the certificate. Check it when the doctor sends it: a wrong house number or a doorbell without your name amounts to an absence. If you move during the illness, to your parents’ home for instance, tell INPS and your employer the new address first.</p>
<h2>What the benefit at risk is worth</h2>
<p>INPS pays nothing for the first ${Ml.carenza} days; from day four to day ${Ml.finoGiorno} it pays ${Ml.pct1} per cent of average daily pay, then ${h.num(Ml.pct2, 2)} per cent, for at most ${Ml.maxGiorni} days in the year. The collective agreement almost always adds an employer top-up, which can be lost as well. For private employees a ministerial decree lists cases exempt from the availability duty: ask your doctor whether yours is one, because it must be marked on the certificate.</p>`; },
      faqs: (h) => [
        { q: 'Can the medical check come on the first day of illness?', a: 'Yes. A check can be ordered from day one, more than once in the same period, and on a Sunday or public holiday too.' },
        { q: 'Can I leave home outside the set hours?', a: `Yes, outside ${h.P.malattia.fasce[0][0]}:00–${h.P.malattia.fasce[0][1]}:00 and ${h.P.malattia.fasce[1][0]}:00–${h.P.malattia.fasce[1][1]}:00 you need not stay in, provided what you do does not delay recovery: an activity incompatible with the illness can bring a disciplinary sanction.` },
        { q: 'What should I do if I was out when the doctor called?', a: 'Attend the clinic check stated in the invitation the doctor left and bring the documents that justify your absence. The penalty applies if the absence stays unjustified.' },
        { q: 'Are the hours different for public employees?', a: 'Since December 2023 INPS has applied the same hours to everyone. The 2017 decree set longer hours for the public sector, but that part was annulled by an administrative court.' }],
    },
  },
  {
    id: 'straordinari', group: 'malattia', order: 11, mini: 'straordinari', related: ['preavviso', 'comporto', 'permessi'], sources: ['dlgs66', 'ccnlTerziario'],
    it: {
      slug: 'straordinari', nav: 'Straordinari: limiti', card: 'Le 48 ore medie e le 250 ore annue: sei dentro o fuori.',
      title: 'Straordinari 2026: limiti di legge di 48 ore e 250 ore annue',
      description: 'Straordinari: controlla se superi la media di 48 ore settimanali e le 250 ore annue previste dalla legge, e le maggiorazioni lorde del contratto Terziario.',
      h1: 'Straordinari: stai superando i limiti di legge?',
      intro: (h) => `Al massimo ${h.P.orario.mediaMax} ore a settimana in media, straordinari compresi, e ${h.P.orario.oreAnnoSenzaCcnl} ore di straordinario l’anno se il contratto non dice altro. Inserisci le tue ore.`,
      resume: (h) => { const O = h.P.orario, S = h.P.ccnl.terziario.straordinario; return `Lo straordinario è il lavoro prestato oltre l’orario normale, che per legge è di quaranta ore settimanali o della durata minore fissata dal contratto collettivo. Il decreto legislativo 66 del 2003 pone due limiti. Il primo riguarda la durata complessiva: la media dell’orario non può superare ${O.mediaMax} ore ogni sette giorni, straordinari compresi, calcolata su un periodo non superiore a ${O.mesiMedia} mesi, che i contratti collettivi possono portare a sei o a dodici. Il secondo riguarda lo straordinario in sé: dove il contratto collettivo non lo regola, è ammesso solo con l’accordo tra datore e lavoratore e per non più di ${O.oreAnnoSenzaCcnl} ore l’anno. Le maggiorazioni sono fissate dai contratti: nel Terziario la paga oraria aumenta del ${S.fino48} per cento dalla quarantunesima alla quarantottesima ora settimanale, del ${S.oltre48} per cento oltre, e del ${S.festivo} per cento per lo straordinario festivo o domenicale. Lo strumento confronta le tue ore con i due limiti; non calcola il netto in busta paga.`; },
      body: (h) => { const O = h.P.orario, S = h.P.ccnl.terziario.straordinario; return `
<h2>Come si calcola la media</h2>
<p>Somma tutte le ore lavorate negli ultimi ${O.mesiMedia} mesi, straordinari compresi, e dividi per il numero di settimane. Ferie e malattia non entrano nel calcolo: quei periodi vengono neutralizzati. Una settimana da cinquantacinque ore non viola quindi la legge, se le altre riportano la media sotto ${O.mediaMax}.</p>
<h2>Puoi rifiutare lo straordinario?</h2>
<p>Se il contratto collettivo lo prevede, il datore può chiederlo entro i limiti fissati: nel Terziario fino a ${S.oreAnno} ore l’anno. Il rifiuto senza motivo può allora essere contestato. Gli studenti lavoratori non sono obbligati a prestare straordinario, e lo stesso vale durante i riposi settimanali. Oltre i limiti di legge o di contratto, il rifiuto è legittimo.</p>
<h2>Straordinario non pagato</h2>
<p>Le ore straordinarie devono risultare in busta paga con la loro maggiorazione, oppure essere compensate con riposi se il contratto lo consente. Annota ogni giorno l’orario di entrata e di uscita: in caso di lite spetta a te provare le ore fatte. I crediti di retribuzione si prescrivono in cinque anni.</p>`; },
      faqs: (h) => [
        { q: 'Quante ore si possono lavorare al massimo in un giorno?', a: 'La legge non fissa un tetto giornaliero diretto ma un riposo minimo di undici ore consecutive ogni ventiquattro: il resto è il massimo teorico, comprese le pause. I contratti collettivi fissano di solito limiti più bassi.' },
        { q: 'Il part-time può fare straordinari?', a: 'Nel part-time le ore oltre l’orario concordato ma entro il tempo pieno si chiamano lavoro supplementare e hanno regole e maggiorazioni proprie; lo straordinario comincia oltre l’orario normale del tempo pieno.' },
        { q: 'I quadri e i dirigenti hanno gli stessi limiti?', a: `I limiti di orario non si applicano ai dirigenti e a chi ha potere di decisione autonomo sul proprio tempo di lavoro. Per i quadri vale di regola il limite medio di ${h.P.orario.mediaMax} ore, salvo deroghe del contratto.` },
        { q: 'Dove trovo le maggiorazioni del mio contratto?', a: 'Nell’articolo del contratto collettivo dedicato al lavoro straordinario. Qui riportiamo solo quelle del Terziario, di cui abbiamo letto il testo; per gli altri contratti non pubblichiamo percentuali che non abbiamo verificato.' }],
    },
    en: {
      slug: 'overtime-limits', nav: 'Overtime: limits', card: 'The 48-hour average and the 250 hours a year: are you inside them.',
      title: 'Overtime Limits Italy 2026: 48-Hour Week, 250 Hours a Year',
      description: 'Overtime in Italy: check whether you exceed the 48-hour average and the 250 hours a year set by statute, with the gross premiums of the Terziario agreement.',
      h1: 'Overtime in Italy: are you over the legal limits?',
      intro: (h) => `At most ${h.P.orario.mediaMax} hours a week on average, overtime included, and ${h.P.orario.oreAnnoSenzaCcnl} hours of overtime a year unless the agreement says otherwise. Enter your hours.`,
      resume: (h) => { const O = h.P.orario, S = h.P.ccnl.terziario.straordinario; return `Overtime (straordinario) is work done beyond normal hours, which by Italian statute are forty a week or the shorter length set by the collective agreement. Legislative Decree 66 of 2003 sets two limits. The first concerns total working time: average hours cannot exceed ${O.mediaMax} in any seven days, overtime included, calculated over a period of no more than ${O.mesiMedia} months, which collective agreements may stretch to six or twelve. The second concerns overtime itself: where the collective agreement does not regulate it, it is allowed only by agreement between employer and worker and for no more than ${O.oreAnnoSenzaCcnl} hours a year. Premiums are set by the agreements: under the retail and services agreement (Terziario) hourly pay rises by ${S.fino48} per cent from the forty-first to the forty-eighth weekly hour, by ${S.oltre48} per cent beyond that, and by ${S.festivo} per cent for overtime on Sundays or public holidays. The tool compares your hours with the two limits; it does not work out take-home pay.`; },
      body: (h) => { const O = h.P.orario, S = h.P.ccnl.terziario.straordinario; return `
<h2>How the average is worked out</h2>
<p>Add up all hours worked in the last ${O.mesiMedia} months, overtime included, and divide by the number of weeks. Holiday and sickness are left out: those periods are neutralised. A fifty-five-hour week therefore does not break the law if the others bring the average below ${O.mediaMax}.</p>
<h2>Can you refuse overtime?</h2>
<p>If the collective agreement provides for it, the employer may ask for it within the set limits: under the Terziario agreement up to ${S.oreAnno} hours a year. An unreasoned refusal can then be challenged. Working students are not obliged to do overtime, and the same holds during weekly rest. Beyond the statutory or agreed limits, refusing is lawful.</p>
<h2>Unpaid overtime</h2>
<p>Overtime hours must appear on your payslip with their premium, or be offset by time off if the agreement allows. Note your start and finish times every day: in a dispute it is for you to prove the hours worked. Pay claims are time-barred after five years.</p>`; },
      faqs: (h) => [
        { q: 'What is the maximum working day in Italy?', a: 'Statute sets no direct daily cap but a minimum rest of eleven consecutive hours in every twenty-four: the remainder is the theoretical maximum, breaks included. Collective agreements usually set lower limits.' },
        { q: 'Can part-time employees do overtime?', a: 'In part-time work, hours beyond the agreed schedule but within full-time hours are called supplementary work and have their own rules and premiums; overtime begins beyond normal full-time hours.' },
        { q: 'Do managers have the same limits?', a: `Working-time limits do not apply to executives and to people with autonomous control over their own working time. Middle managers (quadri) are normally covered by the ${h.P.orario.mediaMax}-hour average, unless the agreement derogates.` },
        { q: 'Where do I find the premiums in my agreement?', a: 'In the article of the collective agreement on overtime work. We give only those of the Terziario agreement, whose text we read; for other agreements we publish no percentages we have not verified.' }],
    },
  },
];
export default pages;
