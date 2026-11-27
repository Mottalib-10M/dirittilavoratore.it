/** Strumenti del sito (RECETTE §9.3): uno per pagina, nessuno in doppio. Ogni cifra viene dal motore
 *  (lib/engine/diritti.ts) e da params-2026.json; i valori di partenza sono quelli dell'unico personaggio di
 *  esempio (P.exemple). I riferimenti di legge stanno solo in `sources` (ripiegato), mai nel risultato. */
import type { MiniInput, MiniOut, MiniSpec } from './mini-types';
import * as M from './engine/diritti';
import { dayNum, fullYears, isWeekend } from './engine/dates';
import { dataLunga, dataBreve } from './date-fmt';
import { formatMoney, formatNumber } from './format';

const P = M.P;
const E = P.exemple.valeurs;
type V = Record<string, number>;
type Tr = (it: string, en: string) => string;

function kit(lang: string) {
  const t: Tr = (it, en) => (lang === 'en' ? en : it);
  const num = (x: number, d = 0) => formatNumber(x, d, lang);
  const eur = (x: number) => formatMoney(Math.round(x), 0, lang);
  const mens = (x: number) => `${num(x, x % 1 ? 1 : 0)} ${t('mensilità', x === 1 ? 'month of pay' : 'months of pay')}`;
  const gg = (x: number) => `${num(x)} ${t(x === 1 ? 'giorno' : 'giorni', x === 1 ? 'day' : 'days')}`;
  const data = (n: number) => dataLunga(n, lang);
  const fine = (n: number) => (isWeekend(n) ? t('Cade di sabato o domenica: muoviti entro il venerdì precedente, senza contare su proroghe.', 'It falls on a weekend: act by the Friday before and do not count on any extension.') : undefined);
  const siNo = (id: string, label: string, def: number, extra: Partial<MiniInput> = {}): MiniInput => ({ id, label, def, options: [{ value: '1', label: t('Sì', 'Yes') }, { value: '2', label: 'No' }], ...extra });
  const ret = (extra: Partial<MiniInput> = {}): MiniInput => ({ id: 'ret', label: t('Retribuzione lorda mensile', 'Gross monthly pay'), def: E.ret, unit: '€', max: 50000, remember: 'dl-ret', ...extra });
  const dip = (extra: Partial<MiniInput> = {}): MiniInput => ({ id: 'dip', label: t('Dipendenti del datore (sede o comune)', 'Employees of the firm (site or town)'), def: E.dip, max: 100000, remember: 'dl-dip', help: t(`Oltre ${P.licenziamento.sogliaUnita} nella sede o nel comune, oppure oltre ${P.licenziamento.sogliaTotale} in tutta Italia: l'azienda è « grande ».`, `Over ${P.licenziamento.sogliaUnita} at the site or in the town, or over ${P.licenziamento.sogliaTotale} across Italy: the firm counts as large.`), ...extra });
  const assunto = (): MiniInput => ({ id: 'ass', label: t('Data di assunzione', 'Date you were hired'), def: dayNum(E.assunto), date: true, remember: 'dl-assunto' });
  const dataIn = (id: string, label: string, iso: string, extra: Partial<MiniInput> = {}): MiniInput => ({ id, label, def: dayNum(iso), date: true, ...extra });
  const regimeNome = (r: M.Regime) => ({
    tc: t('Tutele crescenti, azienda grande', 'Rising protections (hired from 7 March 2015), large firm'),
    tcPiccola: t('Tutele crescenti, piccola impresa', 'Rising protections (hired from 7 March 2015), small firm'),
    art18: t('Statuto dei lavoratori, azienda grande', 'Workers’ Statute rules, large firm'),
    l604: t('Legge del 1966, piccola impresa', '1966 Act rules, small firm'),
  })[r];
  const lk = (it: string, en: string) => (lang === 'en' ? `/en/${en}/` : `/it/${it}/`);
  const breve = (n: number) => dataBreve(n, lang);
  /** Data di esempio contata da oggi (mai una data fissa già passata). */
  const oggiMeno = (joursAvant: number): Partial<MiniInput> => ({ dateExemple: { joursAvant, partie: 'jours' } });
  const termine = () => lk('termine-impugnazione-licenziamento', 'dismissal-challenge-deadline');
  return { t, num, eur, mens, gg, data, fine, siNo, ret, dip, assunto, dataIn, regimeNome, lk, breve, oggiMeno, termine };
}
const src = {
  lic: (t: Tr) => t('D.lgs. 23/2015 artt. 1, 3, 4, 9 (Corte cost. 194/2018, 150/2020, 118/2025); L. 300/1970 art. 18; L. 604/1966 art. 8 (Corte cost. 174/2026). Testi letti su normattiva.it il 26 novembre 2026.', 'Legislative Decree 23/2015 arts. 1, 3, 4, 9 (Constitutional Court 194/2018, 150/2020, 118/2025); Law 300/1970 art. 18; Law 604/1966 art. 8 (Constitutional Court 174/2026). Read on normattiva.it on 26 November 2026.'),
};

const SPECS: Record<string, (lang: string) => MiniSpec> = {
  // 0. Accoglienza: quale regime mi protegge
  tutele: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Quale tutela hai contro il licenziamento', 'Which dismissal rules protect you'), cta: t('Calcola le mensilità in gioco', 'Work out the months of pay at stake'),
    exemple: (v) => t(`Esempio: assunto il ${k.breve(v.ass)}, azienda di ${k.num(v.dip)} dipendenti.`, `Example: hired on ${k.breve(v.ass)}, a firm with ${k.num(v.dip)} employees.`),
    ensuite: { texte: t(`Se ti hanno licenziato, hai ${P.impugnazione.giorniStragiudiziale} giorni dalla lettera per contestarlo per iscritto: calcola il tuo ultimo giorno.`, `If you have been dismissed, you have ${P.impugnazione.giorniStragiudiziale} days from the letter to challenge it in writing: work out your last day.`), lien: [t('Calcola la scadenza →', 'Work out the deadline →'), k.termine()] },
    inputs: [k.assunto(), k.dip()],
    run: (v) => { const anni = fullYears(v.ass, dayNum(E.lettera)); const x = M.indennita(v.ass, v.dip, anni); return {
      head: [t('Il tuo regime', 'Your rules'), k.regimeNome(x.regime)],
      rows: [[t('Indennità se il licenziamento è ingiustificato', 'Compensation if the dismissal is unjustified'), t(`da ${k.mens(x.min)} a ${k.mens(x.max)}`, `${k.mens(x.min).replace(/ months? of pay/, '')} to ${k.mens(x.max)}`)],
        [t('Per impugnare, dalla lettera', 'To challenge it, from the letter'), k.gg(P.impugnazione.giorniStragiudiziale)],
        [t('Poi, per il ricorso al giudice', 'Then, to file in court'), k.gg(P.impugnazione.giorniDeposito)]],
      sources: src.lic(t) }; } }; },

  // 1. Licenziamento: forchetta in mensilità e in euro
  licenziamento: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Quante mensilità se il licenziamento è illegittimo', 'Months of pay if the dismissal is unlawful'), cta: '',
    exemple: (v) => t(`Esempio: assunto il ${k.breve(v.ass)}, licenziato il ${k.breve(v.lic)}, azienda di ${k.num(v.dip)} dipendenti, ${k.eur(v.ret)} lordi al mese.`, `Example: hired on ${k.breve(v.ass)}, dismissed on ${k.breve(v.lic)}, a firm with ${k.num(v.dip)} employees, ${k.eur(v.ret)} gross a month.`),
    ensuite: { texte: t(`Contesta il licenziamento per iscritto entro ${P.impugnazione.giorniStragiudiziale} giorni dalla lettera, poi deposita il ricorso al giudice entro ${P.impugnazione.giorniDeposito} giorni: calcola le due date.`, `Challenge the dismissal in writing within ${P.impugnazione.giorniStragiudiziale} days of the letter, then file your claim in court within ${P.impugnazione.giorniDeposito} days: work out both dates.`), lien: [t('Calcola le scadenze →', 'Work out the deadlines →'), k.termine()] },
    inputs: [k.assunto(), k.dataIn('lic', t('Data del licenziamento', 'Date of dismissal'), E.lettera, { remember: 'dl-lettera', ...k.oggiMeno(25) }), k.dip(), k.ret()],
    run: (v) => { const anni = Math.max(0, fullYears(v.ass, v.lic)); const x = M.indennita(v.ass, v.dip, anni); const f = M.formali(v.dip); const tc = x.regime === 'tc' || x.regime === 'tcPiccola';
      return { head: [t('Indennità possibile', 'Possible compensation'), `${k.eur(x.min * v.ret)} – ${k.eur(x.max * v.ret)}`],
        alert: t(`Solo se contesti il licenziamento entro ${P.impugnazione.giorniStragiudiziale} giorni dalla lettera e il giudice ti dà ragione: è lui a fissare la cifra tra minimo e massimo.`, `Only if you challenge the dismissal within ${P.impugnazione.giorniStragiudiziale} days of the letter and the judge finds in your favour: the judge sets the figure between the minimum and the maximum.`),
        rows: tc ? [[t('Se manca solo la forma o la procedura', 'If only the form or procedure is wrong'), `${k.eur(f.min * v.ret)} – ${k.eur(f.max * v.ret)}`]] : [],
        note: t('Il giudice guarda anzianità, dimensioni dell’azienda e comportamento delle parti. La base è l’ultima retribuzione di riferimento, lorda.', 'The judge weighs length of service, size of the firm and conduct of both sides. The base is your last reference pay, gross.'),
        details: [[t('Regime', 'Rules'), k.regimeNome(x.regime)], [t('In mensilità', 'In months of pay'), t(`da ${k.mens(x.min)} a ${k.mens(x.max)}`, `${k.num(x.min, x.min % 1 ? 1 : 0)} to ${k.mens(x.max)}`)], [t('Anni di servizio compiuti', 'Full years of service'), k.num(anni)], [t('Da sapere', 'Good to know'), x.regime === 'l604' ? t(`Il datore può scegliere di riassumerti entro tre giorni al posto dell’indennità. Il massimo sale a ${P.licenziamento.l604.max10anni} mensilità oltre i dieci anni di anzianità e a ${P.licenziamento.l604.max20anni} oltre i venti, qualunque sia il numero dei dipendenti.`, `The employer may re-hire you within three days instead of paying. The maximum rises to ${P.licenziamento.l604.max10anni} months of pay beyond ten years of service and ${P.licenziamento.l604.max20anni} beyond twenty, whatever the headcount.`)
          : x.regime === 'art18' ? t('Nei casi più gravi (fatto inesistente, licenziamento nullo o discriminatorio) il giudice ordina la reintegrazione al posto dell’indennità.', 'In the most serious cases (the alleged fact did not happen, void or discriminatory dismissal) the judge orders reinstatement instead of compensation.')
          : t(`Se il fatto contestato non esiste, il giudice ordina la reintegrazione, con un’indennità fino a ${P.licenziamento.tc.reintegroMax} mensilità${x.regime === 'tcPiccola' ? ' (regola che non vale per le piccole imprese)' : ''}.`, `If the alleged fact did not happen, the judge orders reinstatement, with compensation of up to ${P.licenziamento.tc.reintegroMax} months of pay${x.regime === 'tcPiccola' ? ' (a rule that does not apply to small firms)' : ''}.`)]],
        sources: src.lic(t) }; } }; },

  // 2. Giusta causa: la procedura è regolare?
  giustacausa: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('La procedura del licenziamento disciplinare è regolare?', 'Was the disciplinary dismissal procedure followed?'), cta: '',
    exemple: (v) => t(`Esempio: contestazione ricevuta il ${k.breve(v.dc)}, licenziamento ricevuto il ${k.breve(v.dl)}.`, `Example: charge received on ${k.breve(v.dc)}, dismissal received on ${k.breve(v.dl)}.`),
    ensuite: { texte: t(`Contesta il licenziamento per iscritto entro ${P.impugnazione.giorniStragiudiziale} giorni dalla lettera.`, `Challenge the dismissal in writing within ${P.impugnazione.giorniStragiudiziale} days of the letter.`), lien: [t('Calcola la scadenza →', 'Work out the deadline →'), k.termine()] },
    inputs: [k.siNo('con', t('Hai ricevuto prima una contestazione scritta?', 'Did you first receive a written charge?'), 1),
      k.dataIn('dc', t('Giorno in cui hai ricevuto la contestazione', 'Day you received the charge'), E.contestazione, { showIf: (v) => v.con === 1, remember: 'dl-contestazione', ...k.oggiMeno(39) }),
      k.dataIn('dl', t('Giorno in cui hai ricevuto il licenziamento', 'Day you received the dismissal'), E.lettera, { remember: 'dl-lettera', ...k.oggiMeno(25) }),
      k.siNo('mot', t('La lettera indica i motivi?', 'Does the letter state the reasons?'), 1), k.dip({ avance: true }), k.ret({ avance: true })],
    run: (v) => { const vizi = M.viziProcedura({ contestata: v.con === 1, contestazione: v.dc, licenziamento: v.dl, motivi: v.mot === 1 }); const f = M.formali(v.dip); const d = M.disciplinare(v.dc);
      const nomi = { contestazione: t('Nessuna contestazione scritta prima del licenziamento', 'No written charge before the dismissal'), cinqueGiorni: t(`Licenziamento prima che fossero passati ${P.disciplinare.giorniDifesa} giorni dalla contestazione`, `Dismissal before ${P.disciplinare.giorniDifesa} days had passed since the charge`), motivi: t('Lettera senza motivi', 'Letter without reasons') };
      return { verdict: true, head: [t('Sui punti controllati', 'On the points checked'), vizi.length ? t(`${vizi.length} ${vizi.length === 1 ? 'vizio' : 'vizi'} di procedura`, `${vizi.length} procedural ${vizi.length === 1 ? 'defect' : 'defects'}`) : t('Nessun vizio di calendario o di forma', 'No timing or formal defect')],
        rows: [...vizi.map((x, i) => [`${t('Vizio', 'Defect')} ${i + 1}`, nomi[x]] as [string, string]),
          ...(v.con === 1 ? [[t('Primo giorno utile per licenziarti', 'First day the employer could dismiss you'), k.data(d.sanzioneDal)] as [string, string]] : []),
          ...(vizi.length ? [[t('Indennità per solo vizio formale (assunti dal 7 marzo 2015)', 'Compensation for a formal defect only (hired from 7 March 2015)'), `${k.eur(f.min * v.ret)} – ${k.eur(f.max * v.ret)}`] as [string, string]] : [])],
        ensuite: vizi.length ? { texte: t(`Contesta il licenziamento per iscritto entro ${P.impugnazione.giorniStragiudiziale} giorni dalla lettera e indica questi vizi.`, `Challenge the dismissal in writing within ${P.impugnazione.giorniStragiudiziale} days of the letter and name these defects.`), lien: [t('Calcola la scadenza →', 'Work out the deadline →'), k.termine()] }
          : { texte: t(`La forma è rispettata. Se pensi che la giusta causa non esista, contesta comunque entro ${P.impugnazione.giorniStragiudiziale} giorni dalla lettera.`, `The form was followed. If you think there was no just cause, still challenge it within ${P.impugnazione.giorniStragiudiziale} days of the letter.`), lien: [t('Calcola la scadenza →', 'Work out the deadline →'), k.termine()] },
        note: t('Questo controllo guarda le date e la forma, non se la giusta causa esiste davvero: quello lo valuta il giudice.', 'This check looks at dates and form, not at whether just cause really exists: that is for the judge.'),
        sources: t('L. 300/1970 art. 7; L. 604/1966 art. 2; d.lgs. 23/2015 artt. 4 e 9 (Corte cost. 150/2020); c.c. art. 2119. Letti su normattiva.it il 26 novembre 2026.', 'Law 300/1970 art. 7; Law 604/1966 art. 2; Legislative Decree 23/2015 arts. 4 and 9 (Constitutional Court 150/2020); Civil Code art. 2119. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 3. Giustificato motivo oggettivo: l'offerta di conciliazione
  offerta: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('L’offerta di conciliazione prevista dalla legge', 'The settlement offer set by law'), cta: '',
    exemple: (v) => t(`Esempio: ${k.num(v.anni, v.anni % 1 ? 1 : 0)} anni di servizio, ${k.eur(v.ret)} lordi al mese, azienda di ${k.num(v.dip)} dipendenti.`, `Example: ${k.num(v.anni, v.anni % 1 ? 1 : 0)} years of service, ${k.eur(v.ret)} gross a month, a firm with ${k.num(v.dip)} employees.`),
    ensuite: { texte: t(`Accettare l’offerta chiude ogni causa sul licenziamento: prima di firmare confrontala con l’indennità che il giudice potrebbe darti.`, `Accepting the offer ends any claim about the dismissal: before signing, compare it with what a judge could award you.`), lien: [t('Calcola l’indennità →', 'Work out the compensation →'), k.lk('licenziamento', 'dismissal')] },
    inputs: [{ id: 'anni', label: t('Anni di servizio', 'Years of service'), def: E.anni, max: 50, decimals: 1 }, k.ret(), k.dip()],
    run: (v) => { const m = M.offerta(v.anni, v.dip); const o = P.licenziamento.offerta; const piccola = !M.grande(v.dip);
      return { head: [t('Offerta di legge, esente da imposte e contributi', 'Statutory offer, free of income tax and contributions'), k.eur(m * v.ret)],
        rows: [], details: [[t('In mensilità', 'In months of pay'), k.mens(m)], [t('Minimo e massimo', 'Minimum and maximum'), t(`da ${k.mens(o.min / (piccola ? 2 : 1))} a ${k.mens(o.max / (piccola ? 2 : 1))}`, `${k.num(o.min / (piccola ? 2 : 1), piccola ? 1 : 0)} to ${k.mens(o.max / (piccola ? 2 : 1))}`)],
          [t('Dimensione del datore', 'Size of the firm'), piccola ? t('piccola impresa: importi dimezzati', 'small firm: amounts halved') : t('azienda grande', 'large firm')]],
        note: t('Vale per gli assunti dal 7 marzo 2015. L’offerta va fatta entro il termine per impugnare, con assegno circolare, in una sede protetta; accettarla chiude il rapporto e ogni causa sul licenziamento.', 'It applies to people hired from 7 March 2015. The offer must be made within the time limit to challenge, by banker’s draft, before a protected conciliation body; accepting it ends the job and any claim about the dismissal.'),
        sources: t('D.lgs. 23/2015 artt. 6 e 9. Letti su normattiva.it il 26 novembre 2026.', 'Legislative Decree 23/2015 arts. 6 and 9. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 4. Impugnazione: quanto costa la causa
  costocausa: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Quanto costa iniziare la causa', 'What it costs to start the case'), cta: '',
    exemple: (v) => t(`Esempio: reddito imponibile di ${k.eur(v.red)} all’anno, causa del valore di ${k.eur(v.val)}.`, `Example: taxable income of ${k.eur(v.red)} a year, a claim worth ${k.eur(v.val)}.`),
    ensuite: { texte: t('Chiedi all’avvocato un preventivo scritto prima di depositare il ricorso: il suo compenso si aggiunge al contributo.', 'Ask the lawyer for a written quote before filing: their fee comes on top of the court fee.') },
    inputs: [{ id: 'red', label: t('Tuo reddito imponibile annuo', 'Your yearly taxable income'), def: E.reddito, unit: '€', max: 1000000, help: t('Dall’ultima dichiarazione dei redditi.', 'From your last tax return.') },
      { id: 'val', label: t('Valore della causa', 'Value of the claim'), def: E.ret * P.licenziamento.tc.min, unit: '€', max: 10000000, help: t('Per esempio le mensilità che chiedi.', 'For instance the months of pay you claim.') },
      { id: 'fam', label: t('Reddito di tutta la famiglia convivente', 'Income of the whole household'), def: E.reddito, unit: '€', max: 1000000, avance: true }],
    run: (v) => { const c = M.contributoUnificato(v.red, v.val); const pat = M.patrocinio(v.fam);
      return { head: [t('Contributo unificato, primo grado', 'Court fee, first instance'), c.esente ? t('0 €: sei esente', '€0: you are exempt') : formatMoney(c.importo, c.importo % 1 ? 2 : 0, lang)],
        rows: [[t('Avvocato pagato dallo Stato', 'Lawyer paid by the State'), pat ? t('sì, puoi chiederlo', 'yes, you can apply') : t('no, reddito familiare oltre il limite', 'no, household income over the limit')]],
        details: [[t('Esenzione fino a un reddito di', 'Exempt up to an income of'), formatMoney(c.soglia, 2, lang)],
          [t('Limite per il patrocinio a spese dello Stato', 'Income limit for state-funded legal aid'), formatMoney(P.causa.limitePatrocinio, 2, lang)]],
        note: t('Il compenso dell’avvocato non è fissato dalla legge. Sindacati e patronati assistono spesso gli iscritti.', 'The lawyer’s fee is not set by law. Unions often assist their members.'),
        ensuite: pat ? { texte: t('Il reddito di famiglia è sotto il limite: puoi chiedere l’avvocato pagato dallo Stato. Dillo all’avvocato al primo incontro.', 'Household income is under the limit: you can ask for a state-paid lawyer. Say so at your first meeting with the lawyer.') } : undefined,
        sources: t('DPR 115/2002 artt. 9 comma 1-bis, 13 commi 1 e 3, 76; limite aggiornato dal decreto del 22 aprile 2025 (G.U. 11 luglio 2025).', 'Presidential Decree 115/2002 arts. 9(1-bis), 13(1) and (3), 76; limit updated by the decree of 22 April 2025 (Official Gazette of 11 July 2025).') }; } }; },

  // 5. Termine di impugnazione: i due giorni da non superare
  termine: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Entro che giorno impugnare e fare ricorso', 'Your last day to challenge and to file'), cta: '',
    exemple: (v) => t(`Esempio: licenziamento ricevuto il ${k.breve(v.ric)}, contestazione non ancora spedita.`, `Example: dismissal received on ${k.breve(v.ric)}, challenge not sent yet.`),
    ensuite: { texte: t(`Spedisci con raccomandata o PEC una lettera in cui dici che contesti il licenziamento, entro ${P.impugnazione.giorniStragiudiziale} giorni, e conserva la ricevuta.`, `Send a letter by registered post or certified email saying you challenge the dismissal, within ${P.impugnazione.giorniStragiudiziale} days, and keep the receipt.`) },
    inputs: [k.dataIn('ric', t('Giorno in cui hai ricevuto il licenziamento', 'Day you received the dismissal'), E.lettera, { remember: 'dl-lettera', ...k.oggiMeno(25), help: t('Se i motivi ti sono arrivati con una seconda lettera, metti la data di quella.', 'If the reasons came in a second letter, enter the date of that one.') }),
      k.siNo('fatto', t('Hai già spedito l’impugnazione?', 'Have you already sent your challenge?'), 2),
      k.dataIn('imp', t('Giorno in cui l’hai spedita', 'Day you sent it'), E.impugnazione, { showIf: (v) => v.fatto === 1, ...k.oggiMeno(7) })],
    run: (v) => { const I = P.impugnazione; const u60 = M.ultimoGiorno(v.ric, I.giorniStragiudiziale); const da = v.fatto === 1 ? v.imp : u60; const u180 = M.ultimoGiorno(da, I.giorniDeposito);
      return { head: [t('Ultimo giorno per contestare il licenziamento per iscritto (impugnazione)', 'Last day to challenge the dismissal in writing'), k.data(u60)], alert: k.fine(u60),
        rows: [[v.fatto === 1 ? t('Ultimo giorno per il ricorso al giudice', 'Last day to file your court claim') : t(`Solo dopo aver contestato entro il ${k.breve(u60)}: ricorso al giudice entro il`, `Only after challenging by ${k.breve(u60)}: file in court by`), k.data(u180)],
          [t('Se chiedi la conciliazione e viene rifiutata', 'If you ask for conciliation and it is refused'), t(`${I.giorniDopoRifiuto} giorni dal rifiuto per il ricorso`, `${I.giorniDopoRifiuto} days from the refusal to file`)]],
        note: v.fatto === 1 ? t('Il giorno della ricezione non si conta. Agosto non sospende questi termini.', 'The day of receipt is not counted. August does not suspend these deadlines.')
          : t(`Se spedisci prima, i ${I.giorniDeposito} giorni per il ricorso partono dal giorno in cui spedisci. Il giorno della ricezione non si conta. Agosto non sospende questi termini.`, `If you send it earlier, the ${I.giorniDeposito} days to file start from the day you send it. The day of receipt is not counted. August does not suspend these deadlines.`),
        ensuite: v.fatto === 1 ? { texte: t(`Entro il ${k.breve(u180)} deposita il ricorso al tribunale (giudice del lavoro), oppure comunica all’azienda la richiesta di conciliazione.`, `By ${k.breve(u180)} file your claim with the labour court, or send the firm a request for conciliation.`), lien: [t('Quanto costa la causa →', 'What the case costs →'), k.lk('impugnazione-licenziamento', 'challenging-a-dismissal')] }
          : { texte: t(`Entro il ${k.breve(u60)} spedisci con raccomandata o PEC una lettera in cui dici che contesti il licenziamento, e conserva la ricevuta.`, `By ${k.breve(u60)} send a letter by registered post or certified email saying you challenge the dismissal, and keep the receipt.`) },
        sources: t('L. 604/1966 art. 6 (Corte cost. 212/2020); c.p.c. art. 155; c.c. art. 2963; L. 742/1969 art. 3. Letti su normattiva.it il 26 novembre 2026.', 'Law 604/1966 art. 6 (Constitutional Court 212/2020); Code of Civil Procedure art. 155; Civil Code art. 2963; Law 742/1969 art. 3. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 6. Contestazione disciplinare: fino a quando difendersi
  contestazione: (lang) => { const k = kit(lang); const { t } = k; const D = P.disciplinare; return {
    title: t('Fino a quando puoi difenderti', 'How long you have to respond'), cta: '',
    exemple: (v) => t(`Esempio: contestazione ricevuta il ${k.breve(v.dc)}, contratto del Terziario.`, `Example: charge received on ${k.breve(v.dc)}, Terziario agreement.`),
    ensuite: { texte: t('Rispondi per iscritto o chiedi di essere sentito, anche con un rappresentante sindacale, entro l’ultimo giorno.', 'Answer in writing or ask to be heard, with a union representative if you wish, by the last day.') },
    inputs: [k.dataIn('dc', t('Giorno in cui hai ricevuto la contestazione', 'Day you received the charge'), E.contestazione, { remember: 'dl-contestazione', ...k.oggiMeno(39) }),
      k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1, { remember: 'dl-ter' })],
    run: (v) => { const d = M.disciplinare(v.dc);
      return { head: [t('Ultimo giorno per le tue difese', 'Last day for your defence'), k.data(d.difeseEntro)], alert: k.fine(d.difeseEntro),
        rows: [[t('Prima data possibile di una sanzione', 'Earliest possible date of a sanction'), k.data(d.sanzioneDal)],
          ...(v.ter === 1 ? [[t('Terziario: sanzione da comunicare entro', 'Terziario: sanction must be notified by'), k.data(d.terziarioEntro)] as [string, string]] : []),
          ],
        note: t('Il contratto collettivo può darti più di cinque giorni: controllalo.', 'Your collective agreement may give you more than five days: check it.'),
        ensuite: { texte: t(`Entro il ${k.breve(d.difeseEntro)} rispondi per iscritto o chiedi di essere sentito, anche con un rappresentante sindacale.`, `By ${k.breve(d.difeseEntro)} answer in writing or ask to be heard, with a union representative if you wish.`) },
        details: [[t('Multa massima', 'Maximum fine'), t(`${D.multaOre} ore di retribuzione base`, `${D.multaOre} hours of basic pay`)],
          [t('Sospensione massima', 'Maximum suspension'), k.gg(D.sospensioneGiorni)],
          [t('Per chiedere il collegio di conciliazione', 'To ask for the conciliation board'), t(`${D.giorniCollegio} giorni dalla sanzione`, `${D.giorniCollegio} days from the sanction`)],
          [t('Da sapere', 'Good to know'), v.ter === 1 ? t(`Nel Terziario l’azienda può prorogare di ${P.ccnl.terziario.sanzioneProroga} giorni, avvisandoti per iscritto: in quel caso il limite diventa ${dataBreve(d.terziarioProroga, lang)}. Dopo ${D.anniRecidiva} anni una sanzione non conta più.`, `Under the Terziario agreement the firm may extend by ${P.ccnl.terziario.sanzioneProroga} days if it tells you in writing: the limit then becomes ${dataBreve(d.terziarioProroga, lang)}. After ${D.anniRecidiva} years a sanction no longer counts.`) : t(`Dopo ${D.anniRecidiva} anni una sanzione non conta più per la recidiva.`, `After ${D.anniRecidiva} years a sanction no longer counts against you.`)]],
        sources: t('L. 300/1970 art. 7; CCNL Terziario (Confcommercio) artt. 238 e 240. Legge letta su normattiva.it il 26 novembre 2026.', 'Law 300/1970 art. 7; Terziario agreement (Confcommercio) arts. 238 and 240. Statute read on normattiva.it on 26 November 2026.') }; } }; },

  // 7. Mobbing: cosa hai già in mano, e fino a quando puoi agire
  mobbing: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Cosa hai in mano, e fino a quando puoi agire', 'What you have in hand, and how long you have'), cta: '',
    exemple: (v) => t(`Esempio: ultimo episodio il ${k.breve(v.ult)}, nessuna prova ancora raccolta.`, `Example: last episode on ${k.breve(v.ult)}, no evidence gathered yet.`),
    ensuite: { texte: t('Raccogli prima le prove scritte e datate, poi falle leggere a un sindacato o a un avvocato.', 'Gather written, dated evidence first, then have a union or a lawyer read it.') },
    inputs: [k.siNo('scr', t('Hai un diario con date, fatti e messaggi conservati?', 'Do you keep a diary with dates, facts and saved messages?'), 2),
      k.siNo('tes', t('Qualcuno ha visto e può testimoniare?', 'Did someone see it and can testify?'), 2),
      k.siNo('med', t('Un medico ha certificato un danno alla salute?', 'Has a doctor certified harm to your health?'), 2),
      k.dataIn('ult', t('Data dell’ultimo episodio', 'Date of the last episode'), E.ultimoEpisodio, k.oggiMeno(28))],
    run: (v) => { const n = [v.scr, v.tes, v.med].filter((x) => x === 1).length; const p = M.prescrizione(v.ult);
      const manca = [v.scr !== 1 && t('il diario scritto dei fatti', 'the written diary of events'), v.tes !== 1 && t('i testimoni', 'witnesses'), v.med !== 1 && t('il certificato medico', 'the medical certificate')].filter(Boolean).join(', ');
      return { verdict: true, head: [t('Prove già raccolte', 'Evidence gathered so far'), t(`${n} su 3`, `${n} out of 3`)],
        rows: [[t('Ti manca ancora', 'Still missing'), manca || t('niente tra questi tre elementi', 'none of these three')],
          [t('Azione contro il datore (obbligo di tutela), entro', 'Claim against the employer (duty of protection), by'), dataBreve(p.contrattuale, lang)],
          [t('Azione per fatto illecito, entro', 'Claim in tort, by'), dataBreve(p.illecito, lang)]],
        ensuite: n < 3 ? { texte: t(`Prima di agire raccogli ${manca}: poi fai leggere le prove a un sindacato o a un avvocato.`, `Before acting, gather ${manca}: then have a union or a lawyer read the evidence.`) }
          : { texte: t(`Porta le tre prove a un sindacato o a un avvocato: l’azione contro il datore si prescrive il ${dataBreve(p.contrattuale, lang)}.`, `Take the three pieces of evidence to a union or a lawyer: the claim against the employer is time-barred on ${dataBreve(p.contrattuale, lang)}.`) },
        note: t('La legge italiana non definisce il mobbing: il giudice deve poter verificare fatti ripetuti, il danno e il legame tra i due. Senza prove scritte e datate una causa è difficile.', 'Italian law does not define workplace bullying: the judge must be able to verify repeated acts, the harm and the link between them. Without written, dated evidence a claim is hard to win.'),
        sources: t('C.c. artt. 2087, 2946, 2947. Letti su normattiva.it il 26 novembre 2026.', 'Civil Code arts. 2087, 2946, 2947. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 8. Preavviso di dimissioni
  preavviso: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Quanti giorni di preavviso devi dare', 'How many days of notice you must give'), cta: '',
    exemple: (v) => (v.ter === 1 ? t(`Esempio: Terziario, IV livello, ${k.num(v.anni)} anni di servizio, ${k.eur(v.ret)} lordi al mese.`, `Example: Terziario, level IV, ${k.num(v.anni)} years of service, ${k.eur(v.ret)} gross a month.`) : t(`Esempio: ${k.num(v.gg)} giorni di preavviso, ${k.eur(v.ret)} lordi al mese.`, `Example: ${k.num(v.gg)} days of notice, ${k.eur(v.ret)} gross a month.`)),
    ensuite: { texte: t('Le dimissioni valgono solo se le invii con il modulo online del Ministero del lavoro (lavoro.gov.it), da solo o tramite patronato, sindacato o consulente del lavoro. Entro 7 giorni dall’invio puoi revocarle.', 'Your resignation is only valid if you send it with the Ministry of Labour’s online form (lavoro.gov.it), yourself or through a patronato, a union or a labour consultant. You can withdraw it within 7 days of sending.') },
    inputs: [k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1, { remember: 'dl-ter' }),
      { id: 'liv', label: t('Livello', 'Grade'), def: E.livello, showIf: (v) => v.ter === 1, options: [{ value: '1', label: t('Quadri e I livello', 'Managers (quadri) and level I') }, { value: '2', label: t('II e III livello', 'Levels II and III') }, { value: '3', label: t('IV e V livello', 'Levels IV and V') }, { value: '4', label: t('VI e VII livello', 'Levels VI and VII') }] },
      { id: 'anni', label: t('Anni di servizio compiuti', 'Full years of service'), def: E.anni, max: 50, showIf: (v) => v.ter === 1 },
      { id: 'gg', label: t('Giorni di preavviso del tuo contratto', 'Notice days in your agreement'), def: 30, max: 400, showIf: (v) => v.ter !== 1, help: t('Li trovi nel contratto collettivo, alla voce « preavviso ».', 'Look under “preavviso” in your collective agreement.') },
      k.dataIn('com', t('Giorno in cui l’azienda riceve le dimissioni', 'Day the firm receives your resignation'), E.lettera, k.oggiMeno(0)), k.ret({ avance: true })],
    run: (v) => { const g = v.ter === 1 ? M.preavvisoTerziario(v.liv, v.anni) : v.gg; const f = M.finePreavviso(v.com, g, v.ter === 1);
      return { head: [t('Preavviso da dare', 'Notice to give'), t(`${k.gg(g)} di calendario`, `${k.num(g)} calendar days`)],
        rows: [[v.ter === 1 ? t('Il preavviso parte (nel Terziario il 1° o il 16 del mese)', 'Notice starts (Terziario: the 1st or the 16th)') : t('Il preavviso parte', 'Notice starts'), k.data(f.inizio)], [t('Ultimo giorno di lavoro', 'Last working day'), k.data(f.fine)],
          [t('Se non lo dai, l’azienda può trattenere circa', 'If you skip it, the firm may withhold about'), k.eur((v.ret * g) / 30)]],
        note: v.ter === 1 ? t('I giorni prima del 1° o del 16 si lavorano normalmente. Se lo chiedi, l’azienda può rinunciare al preavviso e chiudere subito.', 'The days before the 1st or the 16th are worked as normal. If you ask, the firm may waive notice and end the job at once.') : t('La durata la fissa il tuo contratto collettivo: qui calcoliamo le date dai giorni che inserisci.', 'Your collective agreement sets the length: we work out the dates from the days you enter.'),
        details: t('La trattenuta è una stima lorda (retribuzione mensile divisa per 30, per i giorni di preavviso), senza i ratei di tredicesima e quattordicesima.', 'The amount withheld is a gross estimate (monthly pay divided by 30, times the notice days), without the accrued 13th and 14th month.'),
        sources: t('C.c. art. 2118; CCNL Terziario (Confcommercio) art. 254; d.lgs. 151/2015 art. 26 (dimissioni online), letto su normattiva.it il 27 novembre 2026.', 'Civil Code art. 2118; Terziario agreement (Confcommercio) art. 254; Legislative Decree 151/2015 art. 26 (online resignation), read on normattiva.it on 27 November 2026.') }; } }; },

  // 9. Periodo di comporto
  comporto: (lang) => { const k = kit(lang); const { t } = k; const T = P.ccnl.terziario; return {
    title: t('Quanti giorni di malattia ti restano', 'How many sick days you have left'), cta: '',
    exemple: (v) => t(`Esempio: ${k.num(v.fatti)} giorni di malattia già fatti, malattia iniziata il ${k.breve(v.ini)}.`, `Example: ${k.num(v.fatti)} sick days already taken, illness started on ${k.breve(v.ini)}.`),
    ensuite: { texte: t('Cerca nel tuo contratto collettivo, alla voce « comporto », come si contano i giorni e se puoi chiedere un’aspettativa.', 'Look under “comporto” in your collective agreement to see how the days are counted and whether you can ask for unpaid leave.') },
    inputs: [k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1, { remember: 'dl-ter' }),
      { id: 'dur', label: t('Giorni di comporto del tuo contratto', 'Protected sick days in your agreement'), def: 180, max: 1500, showIf: (v) => v.ter !== 1 },
      { id: 'fatti', label: t('Giorni di malattia già fatti nel periodo', 'Sick days already taken in the period'), def: 60, max: 1500 },
      k.dataIn('ini', t('Primo giorno della malattia in corso', 'First day of the current illness'), E.certificato, k.oggiMeno(18))],
    run: (v) => { const dur = v.ter === 1 ? T.comporto : v.dur; const c = M.comporto(dur, v.fatti, v.ini);
      return { head: [t('Giorni che ti restano', 'Days you have left'), k.gg(c.restano)],
        alert: c.restano === 0 ? t('Hai raggiunto il limite: il datore può licenziarti per superamento del comporto.', 'You have reached the limit: the employer may dismiss you for exceeding protected sick leave.') : undefined,
        rows: [[t('Durata del comporto', 'Length of protection'), k.gg(dur)],
          ...(c.ultimo !== null ? [[t('Se la malattia continua senza pause, sei coperto fino a', 'If the illness continues without a break, you are covered until'), k.data(c.ultimo)] as [string, string]] : []),
          ...(v.ter === 1 ? [[t('Aspettativa non retribuita che puoi chiedere dopo', 'Unpaid leave you can then ask for'), k.gg(T.aspettativa)] as [string, string]] : [])],
        ensuite: v.ter === 1 ? { texte: t(`Se rischi di superare il limite, chiedi l’aspettativa non retribuita con raccomandata prima del ${T.comporto}° giorno.`, `If you may go over the limit, request unpaid leave by registered letter before day ${T.comporto}.`) } : undefined,
        note: v.ter === 1 ? t('Nel Terziario il limite vale « in un anno solare ».', 'Under the Terziario agreement the limit applies “in a calendar year”.') : t('Durata e modo di contare i giorni (per malattia o per sommatoria) dipendono dal tuo contratto collettivo.', 'Length and counting method (per illness or cumulative) depend on your collective agreement.'),
        sources: t('C.c. art. 2110; CCNL Terziario (Confcommercio) artt. 186 e 192.', 'Civil Code art. 2110; Terziario agreement (Confcommercio) arts. 186 and 192.') }; } }; },

  // 10. Orari della visita fiscale
  visita: (lang) => { const k = kit(lang); const { t } = k; const Ml = P.malattia; const fasce = Ml.fasce.map(([a, b]) => t(`${a}–${b}`, `${a}:00–${b}:00`)).join(t(' e ', ' and ')); return {
    title: t('Quando devi essere a casa, e cosa perdi se manchi', 'When to be home, and what you lose if you are out'), cta: '',
    exemple: (v) => t(`Esempio: certificato di ${k.num(v.gg)} giorni dal ${k.breve(v.ini)}, ${k.eur(v.ret)} lordi al mese.`, `Example: a ${k.num(v.gg)}-day certificate from ${k.breve(v.ini)}, ${k.eur(v.ret)} gross a month.`),
    ensuite: { texte: t(`Resta a casa nelle fasce ${fasce} per tutti i giorni del certificato, anche sabato, domenica e festivi.`, `Stay home during ${fasce} on every day of the certificate, weekends and holidays included.`) },
    inputs: [k.dataIn('ini', t('Primo giorno del certificato', 'First day on the certificate'), E.certificato, k.oggiMeno(18)),
      { id: 'gg', label: t('Giorni di malattia del certificato', 'Sick days on the certificate'), def: E.giorniCertificato, max: 180 },
      { id: 'ass', label: t('Assenza alla visita', 'Missed check'), def: 1, options: [{ value: '1', label: t('Prima assenza', 'First time') }, { value: '2', label: t('Seconda assenza', 'Second time') }, { value: '3', label: t('Terza assenza', 'Third time') }] }, k.ret()],
    run: (v) => { const ultimo = v.ini + Math.max(1, v.gg) - 1; const perso = M.perditaVisita(v.ret, v.gg, Math.min(3, Math.max(1, v.ass)) as 1 | 2 | 3);
      return { head: [t('Devi essere reperibile ogni giorno', 'You must be reachable every day'), fasce],
        rows: [[t('Indennità INPS che perdi con questa assenza', 'INPS benefit lost with this missed check'), k.eur(perso)], [t('Da', 'From'), k.data(v.ini)], [t('Fino a', 'To'), k.data(ultimo)]],
        ensuite: { texte: t(`Fino al ${k.breve(ultimo)} resta a casa nelle fasce ${fasce}, anche sabato, domenica e festivi.`, `Until ${k.breve(ultimo)} stay home during ${fasce}, weekends and holidays included.`) },
        note: t(`Stima sull’indennità INPS (retribuzione mensile divisa per 30): nulla nei primi ${Ml.carenza} giorni, poi ${Ml.pct1}% fino al ${Ml.finoGiorno}° giorno e ${k.num(Ml.pct2, 2)}% dopo. L’integrazione del datore dipende dal contratto.`, `Estimate based on the INPS benefit (monthly pay divided by 30): nothing for the first ${Ml.carenza} days, then ${Ml.pct1}% up to day ${Ml.finoGiorno} and ${k.num(Ml.pct2, 2)}% after. Any employer top-up depends on your agreement.`),
        sources: t('INPS, messaggio 4640/2023 e scheda « Indennità di malattia e visite mediche di controllo »; D.L. 463/1983 art. 5.', 'INPS, message 4640/2023 and the page on sickness benefit and medical checks; Decree-Law 463/1983 art. 5.') }; } }; },

  // 11. Legge 104: quali agevolazioni
  l104: (lang) => { const k = kit(lang); const { t } = k; const si = t('sì', 'yes'), no = 'no'; return {
    title: t('Quali agevolazioni di lavoro ti spettano', 'Which workplace benefits you can claim'), cta: '',
    ensuite: { texte: t('Chiedi i permessi all’INPS e al tuo datore, con il verbale che riconosce la disabilità grave.', 'Request the leave from INPS and from your employer, with the official report recognising the severe disability.') },
    inputs: [{ id: 'chi', label: t('Chi ha la disabilità grave riconosciuta?', 'Who has the recognised severe disability?'), def: 0, choisir: t('Scegli la tua situazione', 'Choose your situation'), options: [{ value: '1', label: t('Io', 'I do') }, { value: '2', label: t('Un familiare che assisto', 'A relative I care for') }] },
      { id: 'gr', label: t('Chi è per te', 'Their relation to you'), def: 1, showIf: (v) => v.chi === 2, options: [{ value: '1', label: t('Coniuge, unione civile o convivente di fatto', 'Spouse, civil partner or cohabiting partner') }, { value: '2', label: t('Parente o affine entro il 2° grado', 'Relative or in-law up to the 2nd degree') }, { value: '3', label: t('Parente o affine di 3° grado', 'Relative or in-law of the 3rd degree') }] },
      k.siNo('c3', t('I suoi genitori o il coniuge mancano, hanno 65 anni o più o sono invalidi?', 'Are their parents or spouse missing, aged 65 or over, or disabled?'), 2, { showIf: (v) => v.chi === 2 && v.gr === 3 }),
      k.siNo('ric', t('È ricoverato a tempo pieno?', 'Are they in full-time residential care?'), 2, { showIf: (v) => v.chi === 2 }),
      k.siNo('inv', t(`Invalidità di almeno il ${P.l104.invaliditaL106}% o malattia oncologica (tua o di un figlio minorenne)?`, `Disability rating of at least ${P.l104.invaliditaL106}% or cancer (yours or an under-age child’s)?`), 2),
      // Il numero di giorni dipende dall'orario (msg INPS 3114/2018, circ. 45/2021): chiesto prima di dire « Sì: N giorni ».
      { id: 'ora', label: t('Il tuo orario di lavoro', 'Your working pattern'), def: 0, choisir: t('Scegli il tuo orario', 'Choose your working pattern'), showIf: (v) => v.chi === 1 || (v.chi === 2 && v.ric !== 1 && (v.gr < 3 || v.c3 === 1)),
        options: [{ value: '1', label: t('Tempo pieno', 'Full time') }, { value: '2', label: t('Part-time orizzontale (tutti i giorni, meno ore)', 'Horizontal part-time (every day, fewer hours)') }, { value: '3', label: t('Part-time verticale o misto (solo alcuni giorni)', 'Vertical or mixed part-time (some days only)') }] },
      { id: 'pct', label: t('Le tue ore in % del tempo pieno', 'Your hours as a % of full time'), def: 0, unit: '%', max: 100, decisif: true, showIf: (v) => v.ora === 3, help: t('Esempio: 20 ore su 40 = 50%.', 'Example: 20 hours out of 40 = 50%.') }],
    run: (v) => { const io = v.chi === 1; const perm = io || (v.ric !== 1 && (v.gr < 3 || v.c3 === 1));
      const G = P.l104.giorniMese; const vert = v.ora === 3;
      if (perm && vert && !v.pct) return { vide: true, head: [t('Permessi pagati al mese', 'Paid leave a month'), t('Scrivi la % del tuo part-time', 'Enter your part-time %')], rows: [] };
      const g = vert ? M.permessi104({ tipo: 3, ore: v.pct, orePieno: 100, giorniPieno: 1 }).giorni : G;
      const gg = (n: number) => t(n === 1 ? '1 giorno' : `${n} giorni`, n === 1 ? '1 day' : `${n} days`);
      const orario = !vert ? (v.ora === 2 ? t('part-time orizzontale: i giorni restano 3', 'horizontal part-time: the days stay at 3') : t('tempo pieno', 'full time'))
        : v.pct > 50 ? t(`part-time verticale al ${k.num(v.pct)}%: oltre il 50% i giorni restano 3`, `vertical part-time at ${k.num(v.pct)}%: above 50% the days stay at 3`)
        : t(`part-time verticale al ${k.num(v.pct)}%: 3 × ${k.num(v.pct)}% = ${k.num(3 * v.pct / 100, 2)}, arrotondato a ${k.num(g)}`, `vertical part-time at ${k.num(v.pct)}%: 3 × ${k.num(v.pct)}% = ${k.num(3 * v.pct / 100, 2)}, rounded to ${k.num(g)}`);
      // Sotto 0,5 giorni la formula dà 0: il messaggio INPS non tratta il caso, niente cifra.
      if (perm && g === 0) return { verdict: true, head: [t('Il tuo orario', 'Your pattern'), orario], ton: 'attention', rows: [],
        reponse: t('Da chiedere all’INPS: la formula dà 0 giorni', 'Ask INPS: the formula gives 0 days'),
        ensuite: { texte: t('Chiedi all’INPS quanti giorni ti spettano con il tuo part-time.', 'Ask INPS how many days you get on your part-time.') },
        sources: t('INPS, messaggio 3114 del 7 agosto 2018 e circolare 45 del 19 marzo 2021, letti il 27 novembre 2026.', 'INPS message 3114 of 7 August 2018 and circular 45 of 19 March 2021, read on 27 November 2026.') };
      return { verdict: true, head: [perm ? t('Il tuo orario', 'Your pattern') : t('Permessi pagati al mese', 'Paid leave a month'), perm ? orario : t('nessuno', 'none')], ton: perm ? 'favorable' : 'defavorable',
        reponse: !perm ? t('No: niente permessi mensili', 'No: no monthly leave') : io && v.ora === 1 ? t(`Sì: ${G} giorni al mese, o ${P.l104.oreGiorno} ore al giorno`, `Yes: ${G} days a month, or ${P.l104.oreGiorno} hours a day`) : t(`Sì: ${gg(g)} di permesso pagato al mese`, `Yes: ${gg(g)} of paid leave a month`),
        rows: [[t('Priorità per il lavoro agile', 'Priority for remote working'), perm ? si : no],
          [t(`${P.l104.oreL106} ore in più all’anno per visite e cure`, `${P.l104.oreL106} extra hours a year for appointments and treatment`), v.inv === 1 ? si : no],
          [t('Congedo straordinario fino a due anni', 'Extended carer leave of up to two years'), io ? t('no: è per chi assiste', 'no: it is for carers') : t('da verificare: serve la convivenza e c’è un ordine di priorità tra i familiari', 'to check: you must live together and relatives qualify in a set order')]],
        ensuite: perm ? { texte: io ? t('Chiedi i permessi all’INPS e al tuo datore, con il verbale che riconosce la tua disabilità grave: ogni mese scegli tra giorni e ore.', 'Request the leave from INPS and from your employer, with the official report recognising your severe disability: each month you choose days or hours.') : t('Chiedi i permessi all’INPS e al tuo datore, con il verbale che riconosce la disabilità grave del tuo familiare.', 'Request the leave from INPS and from your employer, with the official report recognising your relative’s severe disability.'), lien: [t('Giorni e ore del mese →', 'Days and hours this month →'), k.lk('permessi-legge-104', 'law-104-paid-leave-hours')] }
          : { texte: t('Resta il congedo per gravi motivi familiari, fino a due anni non pagati: vedi quanti giorni ti restano.', 'Leave for serious family reasons remains, up to two unpaid years: see how many days you have left.'), lien: [t('Calcola i giorni →', 'Work out the days →'), k.lk('aspettativa-retribuita-104', 'paid-carer-leave-or-unpaid')] },
        sources: t('L. 104/1992 art. 33; L. 106/2025 art. 2; d.lgs. 151/2001 art. 42, letti su normattiva.it. Part-time: INPS, messaggio 3114/2018 e circolare 45/2021 (settore privato), letti il 27 novembre 2026.', 'Law 104/1992 art. 33; Law 106/2025 art. 2; Legislative Decree 151/2001 art. 42, read on normattiva.it. Part-time: INPS message 3114/2018 and circular 45/2021 (private sector), read on 27 November 2026.') }; } }; },

  // 12. Permessi 104: giorni e ore del mese
  permessi104: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Giorni e ore di permesso 104 questo mese', 'Law 104 leave days and hours this month'), cta: '',
    ensuite: { texte: t('Chiedi i permessi all’INPS e al tuo datore, con il verbale che riconosce la disabilità grave.', 'Request the leave from INPS and from your employer, with the official report recognising the severe disability.') }, exemple: t('Esempio: tempo pieno, 40 ore su 5 giorni a settimana.', 'Example: full time, 40 hours over 5 days a week.'),
    inputs: [{ id: 'tipo', label: t('Il tuo orario', 'Your working pattern'), def: 1, options: [{ value: '1', label: t('Tempo pieno', 'Full time') }, { value: '2', label: t('Part-time orizzontale (tutti i giorni, meno ore)', 'Horizontal part-time (every day, fewer hours)') }, { value: '3', label: t('Part-time verticale o misto (solo alcuni giorni)', 'Vertical or mixed part-time (some days only)') }] },
      { id: 'mie', label: t('Le tue ore a settimana', 'Your hours a week'), def: 24, max: 60, decimals: 1, showIf: (v) => v.tipo !== 1 },
      { id: 'pieno', label: t('Ore a settimana del tempo pieno', 'Full-time hours a week'), def: E.ore, max: 60, decimals: 1 },
      { id: 'gs', label: t('Giorni lavorativi a settimana del tempo pieno', 'Full-time working days a week'), def: E.giorniSettimana, max: 7 }],
    run: (v) => { const x = M.permessi104({ tipo: v.tipo, ore: v.tipo === 1 ? v.pieno : v.mie, orePieno: v.pieno || 1, giorniPieno: v.gs || 1 }); const h = Math.floor(x.oreMese); const m = Math.round((x.oreMese - h) * 60);
      const pct = (v.mie / (v.pieno || 1)) * 100;
      return { head: [t('Giorni di permesso al mese', 'Leave days a month'), x.giorni ? k.gg(x.giorni) : t('da chiedere all’INPS (la formula dà 0)', 'ask INPS (the formula gives 0)')],
        rows: [[t('Oppure, se li prendi a ore, in tutto al massimo', 'Or, if you take them by the hour, at most in total'), t(`${h} ore${m ? ` e ${m} minuti` : ''}`, `${h} hours${m ? ` ${m} minutes` : ''}`)]],
        note: v.tipo === 3 ? (pct > 50 ? t(`Il tuo part-time è al ${k.num(pct)}% del tempo pieno: sopra il 50% i tre giorni restano interi.`, `Your part-time is ${k.num(pct)}% of full time: above 50% you keep all three days.`)
            : t(`Il tuo part-time è al ${k.num(pct)}% del tempo pieno: fino al 50% l’INPS fa 3 × ${k.num(pct)}% = ${k.num(3 * pct / 100, 2)} e arrotonda per difetto fino a ,50.`, `Your part-time is ${k.num(pct)}% of full time: up to 50% INPS works out 3 × ${k.num(pct)}% = ${k.num(3 * pct / 100, 2)} and rounds down up to .50.`)) : t('Nel tempo pieno e nel part-time orizzontale i giorni restano tre.', 'In full-time and horizontal part-time work the days stay at three.'),
        sources: t('L. 104/1992 art. 33; INPS, messaggio 3114 del 7 agosto 2018 e circolare 45 del 19 marzo 2021.', 'Law 104/1992 art. 33; INPS message 3114 of 7 August 2018 and circular 45 of 19 March 2021.') }; } }; },

  // 13. Congedo straordinario: quanto al mese
  straordinario104: (lang) => { const k = kit(lang); const { t } = k; const S = P.straordinario104; return {
    title: t('Quanto ricevi al mese in congedo straordinario', 'What you get each month on extended carer leave'), cta: t('Vedi quanti giorni ti restano', 'See how many days you have left'),
    exemple: (v) => t(`Esempio: ${k.eur(v.ret)} lordi al mese, ${k.num(v.mesi)} mesi di congedo.`, `Example: ${k.eur(v.ret)} gross a month, ${k.num(v.mesi)} months of leave.`),
    ensuite: { texte: t('Chiedi il congedo al tuo datore: deve concederlo entro 30 giorni dalla richiesta.', 'Ask your employer for the leave: it must be granted within 30 days of your request.') },
    inputs: [k.ret({ label: t('Ultima retribuzione mensile, voci fisse', 'Last monthly pay, fixed items only'), help: t('Senza straordinari e premi.', 'Without overtime or bonuses.') }),
      { id: 'mesi', label: t('Mesi di congedo in quest’anno', 'Months of leave this year'), def: 6, max: 12 }],
    run: (v) => { const anno = v.ret * v.mesi; const oltre = anno > S.tettoAnnuo;
      return { head: [t('Indennità mensile', 'Monthly allowance'), k.eur(oltre ? S.tettoAnnuo / Math.max(1, v.mesi) : v.ret)],
        alert: oltre ? t('Superi il tetto annuo: l’INPS riduce l’indennità.', 'You are over the yearly cap: INPS reduces the allowance.') : undefined,
        rows: [[t('Totale nell’anno', 'Total for the year'), k.eur(Math.min(anno, S.tettoAnnuo))], [t('Tetto 2026, indennità più contributi', '2026 cap, allowance plus contributions'), k.eur(S.tettoAnnuo)]],
        note: t('Il tetto comprende anche i contributi figurativi: l’indennità massima effettiva è quindi un po’ più bassa. Il tetto 2027 non è ancora pubblicato.', 'The cap also covers the notional contributions, so the real maximum allowance is somewhat lower. The 2027 cap has not been published yet.'),
        sources: t('D.lgs. 151/2001 art. 42 commi 5-ter; INPS, circolare 6 del 30 gennaio 2026.', 'Legislative Decree 151/2001 art. 42(5-ter); INPS circular 6 of 30 January 2026.') }; } }; },

  // 14. Aspettativa retribuita o no: cosa resta sui due anni
  aspettativa: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Quanto ti resta dei due anni di assenza', 'What is left of your two years of leave'), cta: '',
    ensuite: { texte: t('Se assisti un familiare con disabilità grave, il congedo straordinario è pagato: vedi quanto ricevi al mese.', 'If you care for a relative with a severe disability, extended carer leave is paid: see what you get each month.'), lien: [t('Calcola l’indennità →', 'Work out the allowance →'), k.lk('congedo-straordinario-104', 'extended-carer-leave')] },
    exemple: t('Esempio: 90 giorni di congedo straordinario già presi, nessun congedo per gravi motivi.', 'Example: 90 days of extended carer leave already taken, no leave for serious family reasons.'),
    inputs: [{ id: 'cs', label: t('Giorni di congedo straordinario già presi (pagati)', 'Days of extended carer leave already taken (paid)'), def: 90, max: 730 },
      { id: 'gm', label: t('Giorni di congedo per gravi motivi già presi (non pagati)', 'Days of leave for serious family reasons already taken (unpaid)'), def: 0, max: 730 }],
    run: (v) => { const r = M.residuoDueAnni(v.cs, v.gm);
      return { head: [t('Giorni che restano', 'Days left'), k.gg(r.restano)],
        rows: [[t('In mesi di 30 giorni', 'In 30-day months'), t(`${r.mesi} mesi e ${r.giorni} giorni`, `${r.mesi} months and ${r.giorni} days`)],
          [t('Pagati, se assisti un familiare con disabilità grave', 'Paid, if you care for a relative with a severe disability'), t('sì, come congedo straordinario', 'yes, as extended carer leave')],
          [t('Per altri gravi motivi familiari', 'For other serious family reasons'), t('non pagati, posto conservato', 'unpaid, job kept')]],
        note: t('I due congedi condividono un solo tetto di due anni nella vita lavorativa: ogni giorno preso con l’uno si toglie anche dall’altro.', 'Both kinds of leave share one two-year cap over your working life: each day taken under one reduces the other.'),
        sources: t('L. 53/2000 art. 4 comma 2; decreto 278/2000 art. 2; d.lgs. 151/2001 art. 42 comma 5-bis.', 'Law 53/2000 art. 4(2); Decree 278/2000 art. 2; Legislative Decree 151/2001 art. 42(5-bis).') }; } }; },

  // 15. Maternità obbligatoria: date e indennità
  maternita: (lang) => { const k = kit(lang); const { t } = k; const Mt = P.maternita; return {
    title: t('Da quando a quando sei in maternità', 'Your maternity leave dates'), cta: '',
    ensuite: { texte: t('Prima dell’inizio del congedo fai la domanda online all’INPS; il medico trasmette il certificato di gravidanza.', 'Before leave starts, apply online to INPS; the doctor sends the pregnancy certificate.') }, exemple: t('Esempio: parto previsto il 10 febbraio 2027, 2.000 € lordi al mese.', 'Example: baby due on 10 February 2027, €2,000 gross a month.'),
    inputs: [k.dataIn('par', t('Data presunta del parto', 'Due date'), E.parto),
      { id: 'op', label: t('Come dividi i 5 mesi', 'How you split the 5 months'), def: 2, options: [{ value: '2', label: t('2 mesi prima, 3 dopo', '2 months before, 3 after') }, { value: '1', label: t('1 mese prima, 4 dopo', '1 month before, 4 after') }, { value: '0', label: t('Tutti e 5 dopo il parto', 'All 5 after the birth') }] }, k.ret()],
    run: (v) => { const x = M.maternita(v.par, v.op);
      return { head: [t('Inizio del congedo', 'Leave starts'), k.data(x.inizio)],
        rows: [[t('Fine del congedo', 'Leave ends'), k.data(x.fine)], [t(`Indennità INPS, ${Mt.pct}%`, `INPS allowance, ${Mt.pct}%`), `${k.eur((v.ret * Mt.pct) / 100)} ${t('al mese', 'a month')}`]],
        ensuite: { texte: t(`Prima del ${k.breve(x.inizio)} fai la domanda online all’INPS; il medico trasmette il certificato di gravidanza.`, `Before ${k.breve(x.inizio)} apply online to INPS; the doctor sends the pregnancy certificate.`) },
        note: v.op !== 2 ? t('Per lavorare fino all’ottavo o al nono mese servono le attestazioni mediche che non c’è rischio per te e per il bambino.', 'Working into the eighth or ninth month requires medical certificates that there is no risk to you or the baby.') : t('Date calcolate sulla data presunta. Se il bambino nasce dopo, i giorni in più si aggiungono; se nasce prima, i giorni non goduti si recuperano dopo.', 'Dates are based on the due date. If the baby comes later, the extra days are added; if earlier, the unused days are taken afterwards.'),
        sources: t('D.lgs. 151/2001 artt. 16, 20, 22. Letti su normattiva.it il 26 novembre 2026.', 'Legislative Decree 151/2001 arts. 16, 20, 22. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 16. Maternità facoltativa: mesi che restano
  facoltativa: (lang) => { const k = kit(lang); const { t } = k; const mesi = (x: number) => t(`${x} ${x === 1 ? 'mese' : 'mesi'}`, `${x} ${x === 1 ? 'month' : 'months'}`); return {
    title: t('Quanti mesi di congedo facoltativo restano', 'How many months of optional leave are left'), cta: t('Vedi quanto è pagato ogni mese', 'See how each month is paid'),
    ensuite: { texte: t('Prima di iniziare fai la domanda online all’INPS e avvisa il datore almeno 5 giorni prima, con le date di inizio e di fine.', 'Before starting, apply online to INPS and tell your employer at least 5 days ahead, with the start and end dates.') },
    exemple: t('Esempio: la madre ha già preso 2 mesi, il padre nessuno.', 'Example: the mother has taken 2 months, the father none.'),
    inputs: [{ id: 'ma', label: t('Mesi già presi dalla madre', 'Months already taken by the mother'), def: 2, max: 11, decimals: 1 }, { id: 'pa', label: t('Mesi già presi dal padre', 'Months already taken by the father'), def: 0, max: 11, decimals: 1 },
      k.siNo('solo', t('Sei genitore solo?', 'Are you a single parent?'), 2)],
    run: (v) => { const r = M.parentaleResiduo(v.ma, v.pa, v.solo === 1); const Pp = P.parentale;
      return { head: [t('Restano alla madre', 'Left for the mother'), mesi(r.madre)],
        rows: [...(v.solo === 1 ? [] : [[t('Restano al padre', 'Left for the father'), mesi(r.padre)], [t('Restano alla coppia in tutto', 'Left for the couple in total'), mesi(r.coppia)]] as Array<[string, string]>),
          [t('Fino a che età del figlio', 'Until the child is'), t(`${Pp.etaMax} anni`, `${Pp.etaMax} years old`)]],
        note: v.solo === 1 ? t(`Al genitore solo spettano ${Pp.solo} mesi.`, `A single parent is entitled to ${Pp.solo} months.`) : t(`Se il padre prende almeno ${Pp.sogliaPadre} mesi, il suo limite sale a ${Pp.padreBonus} e quello della coppia a ${Pp.coppiaBonus}.`, `If the father takes at least ${Pp.sogliaPadre} months, his limit rises to ${Pp.padreBonus} and the couple’s to ${Pp.coppiaBonus}.`),
        sources: t('D.lgs. 151/2001 art. 32; INPS, messaggio 251 del 26 gennaio 2026.', 'Legislative Decree 151/2001 art. 32; INPS message 251 of 26 January 2026.') }; } }; },

  // 17. Congedo parentale: quanto è pagato il prossimo mese
  parentale: (lang) => { const k = kit(lang); const { t } = k; const Pp = P.parentale; return {
    title: t('Quanto ti pagano il prossimo mese di congedo', 'How your next month of leave is paid'), cta: '',
    exemple: (v) => t(`Esempio: figlio di ${k.num(v.eta)} anni, nessun mese di congedo ancora pagato, ${k.eur(v.ret)} lordi al mese.`, `Example: a child aged ${k.num(v.eta)}, no month of leave paid yet, ${k.eur(v.ret)} gross a month.`),
    ensuite: { texte: t('Prima di iniziare fai la domanda online all’INPS e avvisa il datore almeno 5 giorni prima, con le date di inizio e di fine.', 'Before starting, apply online to INPS and tell your employer at least 5 days ahead, with the start and end dates.') },
    inputs: [{ id: 'eta', label: t('Età del figlio, in anni compiuti', 'Child’s age in full years'), def: E.etaFiglio, max: 18, remember: 'dl-eta-figlio' },
      { id: 'm80', label: t(`Mesi già pagati all’${Pp.pctAlto}% (voi due insieme)`, `Months already paid at ${Pp.pctAlto}% (both parents together)`), def: 0, max: 3 },
      { id: 'mi', label: t('Mesi già indennizzati in tutto (voi due insieme)', 'Months already paid in total (both parents together)'), def: 0, max: 11 }, k.ret(),
      { id: 'red', label: t('Tuo reddito annuo', 'Your yearly income'), def: E.reddito, unit: '€', max: 1000000, avance: true, decisif: true }],
    run: (v) => { const pct = M.parentalePct({ eta: v.eta, mesi80: v.m80, mesiIndennizzati: Math.max(v.mi, v.m80), reddito: v.red });
      return { head: [t('Il prossimo mese', 'Your next month'), pct ? `${k.eur((v.ret * pct) / 100)} (${pct}${'%'})` : t('non indennizzato', 'unpaid')],
        rows: [], details: [[t(`Mesi all’${Pp.pctAlto}% ancora disponibili`, `Months at ${Pp.pctAlto}% still available`), v.eta < Pp.eta80 ? String(Math.max(0, Pp.mesi80 - v.m80)) : t(`0: solo fino ai ${Pp.eta80} anni`, `0: only until age ${Pp.eta80}`)],
          [t(`Mesi indennizzati ancora disponibili (su ${Pp.mesiIndennizzati})`, `Paid months still available (out of ${Pp.mesiIndennizzati})`), String(Math.max(0, Pp.mesiIndennizzati - Math.max(v.mi, v.m80)))],
          [t('Oltre, 30% solo sotto un reddito di', 'Beyond that, 30% only below an income of'), formatMoney(M.sogliaRedditoParentale(), 2, lang)]],
        note: t('I mesi all’80% sono stati introdotti da leggi di bilancio successive e non valgono per tutti i figli: verifica nel tuo fascicolo INPS quanti te ne risultano.', 'The months at 80% were brought in by successive budget laws and do not apply to every child: check in your INPS file how many are recorded for you.'),
        sources: t('D.lgs. 151/2001 art. 34; INPS, circolare 153 del 19 dicembre 2025 e messaggio 251 del 26 gennaio 2026.', 'Legislative Decree 151/2001 art. 34; INPS circular 153 of 19 December 2025 and message 251 of 26 January 2026.') }; } }; },

  // 18. Congedo di paternità
  paternita: (lang) => { const k = kit(lang); const { t } = k; const Pt = P.paternita; return {
    title: t('Quando puoi prendere i giorni di paternità', 'When you can take paternity leave'), cta: '',
    ensuite: { texte: t(`Comunica per iscritto al datore i giorni scelti almeno ${P.paternita.preavviso} giorni prima.`, `Tell your employer in writing which days you choose at least ${P.paternita.preavviso} days ahead.`) }, exemple: t('Esempio: parto previsto il 10 febbraio 2027, un solo bambino.', 'Example: baby due on 10 February 2027, one child.'),
    inputs: [k.dataIn('par', t('Data del parto (presunta o effettiva)', 'Birth date (due or actual)'), E.parto), k.siNo('plu', t('Parto gemellare?', 'Twins or more?'), 2),
      k.dataIn('pri', t('Primo giorno che vuoi prendere', 'First day you want to take'), E.parto, { avance: true })],
    run: (v) => { const x = M.paternita(v.par, v.plu === 1);
      return { head: [t('Giorni lavorativi pagati al 100%', 'Working days paid at 100%'), k.num(x.giorni)],
        rows: [[t('Da', 'From'), k.data(x.dal)], [t('Fino a', 'Until'), k.data(x.al)]],
        ensuite: { texte: t(`Comunica per iscritto al datore i giorni scelti entro il ${k.breve(v.pri - Pt.preavviso)}.`, `Tell your employer in writing which days you choose by ${k.breve(v.pri - Pt.preavviso)}.`) },
        note: t('I giorni si possono prendere anche separati, non a ore, e anche mentre la madre è in maternità.', 'The days can be taken separately, not by the hour, and even while the mother is on maternity leave.'),
        sources: t('D.lgs. 151/2001 artt. 27-bis e 29. Letti su normattiva.it il 26 novembre 2026.', 'Legislative Decree 151/2001 arts. 27-bis and 29. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 19. Congedo matrimoniale
  matrimonio: (lang) => { const k = kit(lang); const { t } = k; const T = P.ccnl.terziario; return {
    title: t('Quanti giorni hai, e da quando', 'How many days you get, and from when'), cta: '', exemple: t('Esempio: matrimonio il 12 giugno 2027, contratto del Terziario (Confcommercio).', 'Example: wedding on 12 June 2027, Terziario agreement (Confcommercio).'),
    ensuite: { texte: t('Se sei operaio di un’impresa industriale o artigiana, chiedi anche l’assegno all’INPS entro un anno dal matrimonio.', 'If you are a manual worker in an industrial or craft firm, also claim the allowance from INPS within one year of the wedding.') },
    inputs: [k.dataIn('mat', t('Data del matrimonio', 'Wedding date'), E.matrimonio), k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1, { remember: 'dl-ter' }),
      { id: 'gg', label: t('Giorni previsti dal tuo contratto', 'Days in your agreement'), def: 15, max: 60, showIf: (v) => v.ter !== 1 }],
    run: (v) => { const g = v.ter === 1 ? T.matrimonio : v.gg; const dal = v.mat - (v.ter === 1 ? T.matrimonioAnticipo : 0);
      return { head: [t('Congedo retribuito', 'Paid leave'), t(`${k.gg(g)} di calendario`, `${k.num(g)} calendar days`)],
        rows: [...(v.ter === 1 ? [[t('Può iniziare dal', 'Can start from'), k.data(dal)], [t('In quel caso finisce il', 'It then ends on'), k.data(dal + g - 1)]] as Array<[string, string]> : []),
          [t('Assegno INPS per operai', 'INPS allowance for manual workers'), t(`${P.matrimonioInps.giorni} giorni di retribuzione, domanda entro un anno`, `${P.matrimonioInps.giorni} days of pay, claim within one year`)]],
        note: t('Nessuna legge fissa oggi la durata: la stabilisce il contratto collettivo. L’assegno INPS riguarda solo alcuni operai di industria e artigianato.', 'No statute sets the length today: your collective agreement does. The INPS allowance only covers some manual workers in industry and crafts.'),
        sources: t('CCNL Terziario (Confcommercio) art. 170; INPS, scheda « Assegno per congedo matrimoniale ».', 'Terziario agreement (Confcommercio) art. 170; INPS page on the marriage leave allowance.') }; } }; },

  // 20. Congedo per lutto
  lutto: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Ti spettano i tre giorni per questo lutto?', 'Do you get the three days for this bereavement?'), cta: '',
    ensuite: { texte: t('Avvisa prima il datore dell’evento e dei giorni scelti.', 'Tell your employer beforehand about the event and the days you choose.') },
    inputs: [{ id: 'par', label: t('Chi è mancato', 'Who died'), def: 0, choisir: t('Scegli il legame', 'Choose the relationship'), options: [{ value: '1', label: t('Coniuge (anche separato)', 'Spouse (even if separated)') }, { value: '2', label: t('Genitore, figlio, fratello, nonno, nipote', 'Parent, child, sibling, grandparent, grandchild') }, { value: '3', label: t('Convivente nello stato di famiglia', 'Partner on your household register') }, { value: '4', label: t('Suocero, zio, cugino o altro', 'In-law, uncle, cousin or other') }] },
      { id: 'pre', label: t('Giorni di questo permesso già presi nell’anno', 'Days of this leave already taken this year'), def: 0, max: 3 },
      k.dataIn('ev', t('Data del decesso', 'Date of death'), E.lutto, k.oggiMeno(11))],
    run: (v) => { const x = M.lutto(v.par, v.pre, v.ev);
      return { verdict: true, head: [t('Permesso pagato per legge', 'Paid leave under the statute'), x.ok ? t(`Sì: ${k.gg(x.restano)}`, `Yes: ${k.gg(x.restano)}`) : t('No, per legge', 'No, not by statute')],
        rows: x.ok ? [[t('Da usare entro', 'To be used by'), k.data(x.entro)], [t('Festivi e giorni non lavorativi', 'Public holidays and non-working days'), t('non si contano', 'are not counted')]] : [],
        ensuite: x.ok ? { texte: t(`Avvisa prima il datore dell’evento e dei giorni scelti, e usali entro il ${k.breve(x.entro)}.`, `Tell your employer beforehand about the event and the days you choose, and use them by ${k.breve(x.entro)}.`) }
          : { texte: t('Guarda il tuo contratto collettivo: molti danno giorni anche per suoceri e altri parenti.', 'Check your collective agreement: many grant days for in-laws and other relatives too.') },
        note: t('Sono tre giorni lavorativi all’anno in tutto, anche per una grave infermità.', 'It is three working days a year in total, serious illness included.'),
        sources: t('L. 53/2000 art. 4 comma 1; decreto 21 luglio 2000, n. 278, art. 1. Letti su normattiva.it il 26 novembre 2026.', 'Law 53/2000 art. 4(1); Decree 278 of 21 July 2000, art. 1. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 21. Malattia del figlio
  figlio: (lang) => { const k = kit(lang); const { t } = k; const F = P.figlioMalato; return {
    title: t('Quanti giorni puoi stare a casa per il figlio malato', 'How many days you can stay home with a sick child'), cta: '',
    exemple: (v) => t(`Esempio: figlio di ${k.num(v.eta)} anni, nessun giorno ancora preso quest’anno.`, `Example: a child aged ${k.num(v.eta)}, no days taken yet this year.`),
    ensuite: { texte: t('Fatti fare il certificato dal pediatra o dal medico del Servizio sanitario, che lo invia all’INPS, e avvisa l’azienda dell’assenza.', 'Get a certificate from the paediatrician or a National Health Service doctor, who sends it to INPS, and tell your employer you will be off.') },
    inputs: [{ id: 'eta', label: t('Età del figlio, in anni compiuti', 'Child’s age in full years'), def: E.etaFiglio, max: 18, remember: 'dl-eta-figlio' }, { id: 'pre', label: t('Giorni già presi da te quest’anno', 'Days you have already taken this year'), def: 0, max: 60 }],
    run: (v) => { const r = M.figlioMalato(v.eta, v.pre);
      return { head: [t('Giorni che ti restano quest’anno', 'Days you have left this year'), r === Infinity ? t('senza limite', 'no limit') : k.gg(r)],
        rows: [[t('Regola per questa età', 'Rule for this age'), v.eta < F.etaLibera ? t('per tutta la durata di ogni malattia', 'for as long as each illness lasts') : v.eta < F.etaMax ? t(`${F.giorniAnno} giorni lavorativi all’anno per genitore`, `${F.giorniAnno} working days a year per parent`) : t(`nessun congedo dai ${F.etaMax} anni`, `no leave from age ${F.etaMax}`)],
          [t('Retribuzione', 'Pay'), t('la legge non la prevede: guarda il contratto collettivo', 'none under the statute: check your collective agreement')],
          [t('I due genitori', 'The two parents'), t('si alternano, mai insieme', 'take turns, never both at once')]],
        note: t('Nessuna visita fiscale per questo congedo.', 'No home medical checks apply to this leave.'),
        sources: t('D.lgs. 151/2001 artt. 47, 48, 49. Letti su normattiva.it il 26 novembre 2026.', 'Legislative Decree 151/2001 arts. 47, 48, 49. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 22. Permessi retribuiti: per quale evento
  permessi: (lang) => { const k = kit(lang); const { t } = k;
    const EV: Record<number, { d: string; p: string; s: string }> = {
      1: { d: t(`${P.lutto.giorniAnno} giorni lavorativi all’anno`, `${P.lutto.giorniAnno} working days a year`), p: t('il datore di lavoro', 'the employer'), s: t('L. 53/2000 art. 4; decreto 278/2000 art. 1.', 'Law 53/2000 art. 4; Decree 278/2000 art. 1.') },
      2: { d: t('tutta la giornata della donazione', 'the whole day of the donation'), p: t('retribuzione normale, rimborsata al datore', 'normal pay, refunded to the employer'), s: t('L. 219/2005 art. 8.', 'Law 219/2005 art. 8.') },
      3: { d: t('tutti i giorni delle operazioni di voto e scrutinio', 'every day of voting and counting'), p: t('il datore; riposo o paga in più per i festivi', 'the employer; time off or extra pay for holidays worked'), s: t('DPR 361/1957 art. 119; L. 69/1992 art. 1.', 'Presidential Decree 361/1957 art. 119; Law 69/1992 art. 1.') },
      4: { d: t('i giorni delle prove d’esame', 'the days of the exams'), p: t('il datore di lavoro', 'the employer'), s: t('L. 300/1970 art. 10.', 'Law 300/1970 art. 10.') },
      5: { d: t(`${P.l104.oreL106} ore all’anno`, `${P.l104.oreL106} hours a year`), p: t('indennità come per la malattia', 'an allowance on the sickness model'), s: t('L. 106/2025 art. 2.', 'Law 106/2025 art. 2.') },
      6: { d: t(`${P.l104.giorniMese} giorni al mese`, `${P.l104.giorniMese} days a month`), p: t('INPS, anticipata dal datore', 'INPS, advanced by the employer'), s: t('L. 104/1992 art. 33.', 'Law 104/1992 art. 33.') } };
    return { title: t('Per questo evento hai un permesso pagato per legge?', 'Is there statutory paid leave for this event?'), cta: '',
    sansEnsuite: 'La procedura per chiedere ogni permesso non è stata letta su fonte ufficiale per tutti gli eventi : étape donnée seulement pour le lutto et la 104, qui ont leur page.',
    inputs: [{ id: 'ev', label: t('L’evento', 'The event'), def: 0, choisir: t('Scegli l’evento', 'Choose the event'), rapides: ['1', '2', '3'], options: [{ value: '1', label: t('Lutto o grave infermità di un familiare', 'Death or serious illness of a relative') }, { value: '2', label: t('Donazione di sangue', 'Blood donation') }, { value: '3', label: t('Seggio elettorale (scrutatore, rappresentante)', 'Polling station duty') }, { value: '4', label: t('Esame scolastico o universitario', 'School or university exam') }, { value: '5', label: t('Visite e cure per malattia oncologica o invalidante', 'Appointments for cancer or a disabling illness') }, { value: '6', label: t('Assistenza a un familiare con disabilità grave', 'Caring for a relative with a severe disability') }] }],
    run: (v) => { const e = EV[v.ev] ?? EV[1];
      return { verdict: true, head: [t('Permesso pagato per legge', 'Statutory paid leave'), t('Sì', 'Yes')], rows: [[t('Durata', 'Length'), e.d], [t('Chi paga', 'Who pays'), e.p]],
        ensuite: v.ev === 1 ? { texte: t('Vedi per chi spettano i tre giorni ed entro quando usarli.', 'See who qualifies for the three days and by when to use them.'), lien: [t('Congedo per lutto →', 'Bereavement leave →'), k.lk('congedo-per-lutto', 'bereavement-leave')] }
          : v.ev === 6 ? { texte: t('Calcola i giorni e le ore del mese, anche se sei part-time.', 'Work out this month’s days and hours, part-time included.'), lien: [t('Permessi 104 →', 'Law 104 leave →'), k.lk('permessi-legge-104', 'law-104-paid-leave-hours')] } : undefined,
        note: t('Le ore di riduzione dell’orario e le ex festività non sono in questo elenco: vengono dal contratto collettivo, non dalla legge.', 'Hours of reduced working time and former public holidays are not on this list: they come from the collective agreement, not from statute.'),
        sources: e.s }; } }; },

  // 23. Straordinari: i limiti di legge
  straordinari: (lang) => { const k = kit(lang); const { t } = k; const O = P.orario; const S = P.ccnl.terziario.straordinario; return {
    title: t('Stai superando i limiti di legge?', 'Are you over the legal limits?'), cta: '',
    sansEnsuite: 'Aucune démarche officielle lue pour faire valoir les limites (d.lgs. 66/2003 art. 4-5 ne la donnent pas) : la note renvoie au contrat collectif.', exemple: t('Esempio: 46 ore a settimana in media, 180 ore di straordinario nell’anno.', 'Example: 46 hours a week on average, 180 hours of overtime in the year.'),
    inputs: [{ id: 'med', label: t(`Ore lavorate a settimana, media su ${O.mesiMedia} mesi`, `Hours worked a week, averaged over ${O.mesiMedia} months`), def: 46, max: 100, decimals: 1, help: t('Straordinari compresi.', 'Overtime included.') },
      { id: 'anno', label: t('Ore di straordinario dall’inizio dell’anno', 'Overtime hours since the start of the year'), def: 180, max: 2000 }],
    run: (v) => { const x = M.orario(v.med, v.anno); const fuori = x.oltreMedia > 0 || x.oltreAnno > 0;
      return { head: [t('Limiti di legge', 'Legal limits'), fuori ? t('Superati', 'Exceeded') : t('Rispettati', 'Respected')],
        rows: [[t(`Media settimanale (massimo ${O.mediaMax} ore)`, `Weekly average (maximum ${O.mediaMax} hours)`), x.oltreMedia > 0 ? t(`${k.num(x.oltreMedia, 1)} ore in più`, `${k.num(x.oltreMedia, 1)} hours over`) : t(`${k.num(O.mediaMax - v.med, 1)} ore di margine`, `${k.num(O.mediaMax - v.med, 1)} hours of margin`)],
          [t(`Straordinario annuo (massimo ${O.oreAnnoSenzaCcnl} ore)`, `Yearly overtime (maximum ${O.oreAnnoSenzaCcnl} hours)`), x.oltreAnno > 0 ? t(`${k.num(x.oltreAnno)} ore in più`, `${k.num(x.oltreAnno)} hours over`) : t(`${k.num(O.oreAnnoSenzaCcnl - v.anno)} ore di margine`, `${k.num(O.oreAnnoSenzaCcnl - v.anno)} hours of margin`)],
          ],
        details: [[t('Maggiorazione lorda nel Terziario', 'Gross overtime premium, Terziario agreement'), t(`+${S.fino48}% fino alla 48ª ora, +${S.oltre48}% oltre, +${S.festivo}% nei festivi`, `+${S.fino48}% up to the 48th hour, +${S.oltre48}% beyond, +${S.festivo}% on holidays`)]],
        note: t('Il contratto collettivo può allungare il periodo su cui si calcola la media e fissare un altro tetto annuo: controlla il tuo.', 'A collective agreement may lengthen the averaging period and set a different yearly cap: check yours.'),
        sources: t('D.lgs. 66/2003 artt. 4 e 5; CCNL Terziario (Confcommercio) artt. 148 e 149.', 'Legislative Decree 66/2003 arts. 4 and 5; Terziario agreement (Confcommercio) arts. 148 and 149.') }; } }; },
};

export const KINDS = () => Object.keys(SPECS);
export function getSpec(kind: string, lang: string): MiniSpec {
  const f = SPECS[kind];
  if (!f) throw new Error(`mini-specs : aucun mini-simulateur « ${kind} » — à décrire dans src/lib/mini-specs.ts`);
  return f(lang);
}
export type { MiniOut };
