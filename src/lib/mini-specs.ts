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
  return { t, num, eur, mens, gg, data, fine, siNo, ret, dip, assunto, dataIn, regimeNome };
}
const ESEMPIO = (lang: string) => P.exemple.description[lang === 'en' ? 'en' : 'it'];
const src = {
  lic: (t: Tr) => t('D.lgs. 23/2015 artt. 1, 3, 4, 9 (Corte cost. 194/2018, 150/2020, 118/2025); L. 300/1970 art. 18; L. 604/1966 art. 8 (Corte cost. 174/2026). Testi letti su normattiva.it il 26 novembre 2026.', 'Legislative Decree 23/2015 arts. 1, 3, 4, 9 (Constitutional Court 194/2018, 150/2020, 118/2025); Law 300/1970 art. 18; Law 604/1966 art. 8 (Constitutional Court 174/2026). Read on normattiva.it on 26 November 2026.'),
};

const SPECS: Record<string, (lang: string) => MiniSpec> = {
  // 0. Accoglienza: quale regime mi protegge
  tutele: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Quale tutela hai contro il licenziamento', 'Which dismissal rules protect you'), cta: t('Calcola le mensilità in gioco', 'Work out the months of pay at stake'), exemple: ESEMPIO(lang),
    inputs: [k.assunto(), k.dip()],
    run: (v) => { const anni = fullYears(v.ass, dayNum(E.lettera)); const x = M.indennita(v.ass, v.dip, anni); return {
      head: [t('Il tuo regime', 'Your rules'), k.regimeNome(x.regime)],
      rows: [[t('Indennità se il licenziamento è ingiustificato', 'Compensation if the dismissal is unjustified'), t(`da ${k.mens(x.min)} a ${k.mens(x.max)}`, `${k.mens(x.min).replace(/ months? of pay/, '')} to ${k.mens(x.max)}`)],
        [t('Per impugnare, dalla lettera', 'To challenge it, from the letter'), k.gg(P.impugnazione.giorniStragiudiziale)],
        [t('Poi, per il ricorso al giudice', 'Then, to file in court'), k.gg(P.impugnazione.giorniDeposito)]],
      sources: src.lic(t) }; } }; },

  // 1. Licenziamento: forchetta in mensilità e in euro
  licenziamento: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Quante mensilità se il licenziamento è illegittimo', 'Months of pay if the dismissal is unlawful'), cta: '', exemple: ESEMPIO(lang),
    inputs: [k.assunto(), k.dataIn('lic', t('Data del licenziamento', 'Date of dismissal'), E.lettera), k.dip(), k.ret()],
    run: (v) => { const anni = Math.max(0, fullYears(v.ass, v.lic)); const x = M.indennita(v.ass, v.dip, anni); const f = M.formali(v.dip); const tc = x.regime === 'tc' || x.regime === 'tcPiccola';
      return { head: [t('Indennità possibile', 'Possible compensation'), `${k.eur(x.min * v.ret)} – ${k.eur(x.max * v.ret)}`],
        rows: [[t('Regime', 'Rules'), k.regimeNome(x.regime)], [t('In mensilità', 'In months of pay'), t(`da ${k.mens(x.min)} a ${k.mens(x.max)}`, `${k.num(x.min, x.min % 1 ? 1 : 0)} to ${k.mens(x.max)}`)], [t('Anni di servizio compiuti', 'Full years of service'), k.num(anni)],
          ...(tc ? [[t('Solo vizio di forma o di procedura', 'Formal or procedural defect only'), `${k.eur(f.min * v.ret)} – ${k.eur(f.max * v.ret)}`] as [string, string]] : [])],
        note: t('Tra il minimo e il massimo decide il giudice: anzianità, dimensioni dell’azienda, comportamento delle parti. La base è l’ultima retribuzione di riferimento, non il netto.', 'The judge sets the figure between the minimum and the maximum: length of service, size of the firm, conduct of both sides. The base is your last reference pay, not take-home pay.'),
        details: x.regime === 'l604' ? t(`Il datore può scegliere di riassumerti entro tre giorni al posto dell’indennità. Il massimo sale a ${P.licenziamento.l604.max10anni} mensilità oltre i dieci anni di anzianità e a ${P.licenziamento.l604.max20anni} oltre i venti, qualunque sia il numero dei dipendenti.`, `The employer may re-hire you within three days instead of paying. The maximum rises to ${P.licenziamento.l604.max10anni} months of pay beyond ten years of service and ${P.licenziamento.l604.max20anni} beyond twenty, whatever the headcount.`)
          : x.regime === 'art18' ? t('Nei casi più gravi (fatto inesistente, licenziamento nullo o discriminatorio) il giudice ordina la reintegrazione al posto dell’indennità.', 'In the most serious cases (the alleged fact did not happen, void or discriminatory dismissal) the judge orders reinstatement instead of compensation.')
          : t(`Se il fatto contestato non esiste, il giudice ordina la reintegrazione, con un’indennità fino a ${P.licenziamento.tc.reintegroMax} mensilità${x.regime === 'tcPiccola' ? ' (regola che non vale per le piccole imprese)' : ''}.`, `If the alleged fact did not happen, the judge orders reinstatement, with compensation of up to ${P.licenziamento.tc.reintegroMax} months of pay${x.regime === 'tcPiccola' ? ' (a rule that does not apply to small firms)' : ''}.`),
        sources: src.lic(t) }; } }; },

  // 2. Giusta causa: la procedura è regolare?
  giustacausa: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('La procedura del licenziamento disciplinare è regolare?', 'Was the disciplinary dismissal procedure followed?'), cta: '', exemple: ESEMPIO(lang),
    inputs: [k.siNo('con', t('Hai ricevuto prima una contestazione scritta?', 'Did you first receive a written charge?'), 1),
      k.dataIn('dc', t('Giorno in cui hai ricevuto la contestazione', 'Day you received the charge'), E.contestazione, { showIf: (v) => v.con === 1 }),
      k.dataIn('dl', t('Giorno in cui hai ricevuto il licenziamento', 'Day you received the dismissal'), E.lettera),
      k.siNo('mot', t('La lettera indica i motivi?', 'Does the letter state the reasons?'), 1), k.dip({ avance: true }), k.ret({ avance: true })],
    run: (v) => { const vizi = M.viziProcedura({ contestata: v.con === 1, contestazione: v.dc, licenziamento: v.dl, motivi: v.mot === 1 }); const f = M.formali(v.dip); const d = M.disciplinare(v.dc);
      const nomi = { contestazione: t('Nessuna contestazione scritta prima del licenziamento', 'No written charge before the dismissal'), cinqueGiorni: t(`Licenziamento prima che fossero passati ${P.disciplinare.giorniDifesa} giorni dalla contestazione`, `Dismissal before ${P.disciplinare.giorniDifesa} days had passed since the charge`), motivi: t('Lettera senza motivi', 'Letter without reasons') };
      return { verdict: true, head: [t('Sui punti controllati', 'On the points checked'), vizi.length ? t(`${vizi.length} ${vizi.length === 1 ? 'vizio' : 'vizi'} di procedura`, `${vizi.length} procedural ${vizi.length === 1 ? 'defect' : 'defects'}`) : t('Nessun vizio di calendario o di forma', 'No timing or formal defect')],
        rows: [...vizi.map((x, i) => [`${t('Vizio', 'Defect')} ${i + 1}`, nomi[x]] as [string, string]),
          ...(v.con === 1 ? [[t('Primo giorno utile per licenziarti', 'First day the employer could dismiss you'), k.data(d.sanzioneDal)] as [string, string]] : []),
          ...(vizi.length ? [[t('Indennità per solo vizio formale (assunti dal 7 marzo 2015)', 'Compensation for a formal defect only (hired from 7 March 2015)'), `${k.eur(f.min * v.ret)} – ${k.eur(f.max * v.ret)}`] as [string, string]] : [])],
        note: t('Questo controllo guarda le date e la forma, non se la giusta causa esiste davvero: quello lo valuta il giudice.', 'This check looks at dates and form, not at whether just cause really exists: that is for the judge.'),
        sources: t('L. 300/1970 art. 7; L. 604/1966 art. 2; d.lgs. 23/2015 artt. 4 e 9 (Corte cost. 150/2020); c.c. art. 2119. Letti su normattiva.it il 26 novembre 2026.', 'Law 300/1970 art. 7; Law 604/1966 art. 2; Legislative Decree 23/2015 arts. 4 and 9 (Constitutional Court 150/2020); Civil Code art. 2119. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 3. Giustificato motivo oggettivo: l'offerta di conciliazione
  offerta: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('L’offerta di conciliazione prevista dalla legge', 'The settlement offer set by law'), cta: '', exemple: ESEMPIO(lang),
    inputs: [{ id: 'anni', label: t('Anni di servizio', 'Years of service'), def: E.anni, max: 50, decimals: 1 }, k.ret(), k.dip()],
    run: (v) => { const m = M.offerta(v.anni, v.dip); const o = P.licenziamento.offerta; const piccola = !M.grande(v.dip);
      return { head: [t('Offerta di legge, esente da imposte e contributi', 'Statutory offer, free of income tax and contributions'), k.eur(m * v.ret)],
        rows: [[t('In mensilità', 'In months of pay'), k.mens(m)], [t('Minimo e massimo', 'Minimum and maximum'), t(`da ${k.mens(o.min / (piccola ? 2 : 1))} a ${k.mens(o.max / (piccola ? 2 : 1))}`, `${k.num(o.min / (piccola ? 2 : 1), piccola ? 1 : 0)} to ${k.mens(o.max / (piccola ? 2 : 1))}`)],
          [t('Dimensione del datore', 'Size of the firm'), piccola ? t('piccola impresa: importi dimezzati', 'small firm: amounts halved') : t('azienda grande', 'large firm')]],
        note: t('Vale per gli assunti dal 7 marzo 2015. L’offerta va fatta entro il termine per impugnare, con assegno circolare, in una sede protetta; accettarla chiude il rapporto e ogni causa sul licenziamento.', 'It applies to people hired from 7 March 2015. The offer must be made within the time limit to challenge, by banker’s draft, before a protected conciliation body; accepting it ends the job and any claim about the dismissal.'),
        sources: t('D.lgs. 23/2015 artt. 6 e 9. Letti su normattiva.it il 26 novembre 2026.', 'Legislative Decree 23/2015 arts. 6 and 9. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 4. Impugnazione: quanto costa la causa
  costocausa: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Quanto costa iniziare la causa', 'What it costs to start the case'), cta: '', exemple: ESEMPIO(lang),
    inputs: [{ id: 'red', label: t('Tuo reddito imponibile annuo', 'Your yearly taxable income'), def: E.reddito, unit: '€', max: 1000000, help: t('Dall’ultima dichiarazione dei redditi.', 'From your last tax return.') },
      { id: 'val', label: t('Valore della causa', 'Value of the claim'), def: E.ret * P.licenziamento.tc.min, unit: '€', max: 10000000, help: t('Per esempio le mensilità che chiedi.', 'For instance the months of pay you claim.') },
      { id: 'fam', label: t('Reddito di tutta la famiglia convivente', 'Income of the whole household'), def: E.reddito, unit: '€', max: 1000000, avance: true }],
    run: (v) => { const c = M.contributoUnificato(v.red, v.val); const pat = M.patrocinio(v.fam);
      return { head: [t('Contributo unificato, primo grado', 'Court fee, first instance'), c.esente ? t('0 €: sei esente', '€0: you are exempt') : formatMoney(c.importo, c.importo % 1 ? 2 : 0, lang)],
        rows: [[t('Esenzione fino a un reddito di', 'Exempt up to an income of'), formatMoney(c.soglia, 2, lang)],
          [t('Avvocato pagato dallo Stato', 'Lawyer paid by the State'), pat ? t('sì, puoi chiederlo', 'yes, you can apply') : t('no, reddito familiare oltre il limite', 'no, household income over the limit')],
          [t('Limite per il patrocinio a spese dello Stato', 'Income limit for state-funded legal aid'), formatMoney(P.causa.limitePatrocinio, 2, lang)]],
        note: t('Il compenso dell’avvocato non è fissato dalla legge e si aggiunge: chiedi un preventivo scritto. Sindacati e patronati assistono spesso gli iscritti.', 'The lawyer’s fee is not set by law and comes on top: ask for a written quote. Unions often assist their members.'),
        sources: t('DPR 115/2002 artt. 9 comma 1-bis, 13 commi 1 e 3, 76; limite aggiornato dal decreto del 22 aprile 2025 (G.U. 11 luglio 2025).', 'Presidential Decree 115/2002 arts. 9(1-bis), 13(1) and (3), 76; limit updated by the decree of 22 April 2025 (Official Gazette of 11 July 2025).') }; } }; },

  // 5. Termine di impugnazione: i due giorni da non superare
  termine: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Entro che giorno impugnare e fare ricorso', 'Your last day to challenge and to file'), cta: '', exemple: ESEMPIO(lang),
    inputs: [k.dataIn('ric', t('Giorno in cui hai ricevuto il licenziamento', 'Day you received the dismissal'), E.lettera, { help: t('O i motivi, se sono arrivati dopo.', 'Or the reasons, if they came later.') }),
      k.siNo('fatto', t('Hai già spedito l’impugnazione?', 'Have you already sent your challenge?'), 2),
      k.dataIn('imp', t('Giorno in cui l’hai spedita', 'Day you sent it'), E.impugnazione, { showIf: (v) => v.fatto === 1 })],
    run: (v) => { const I = P.impugnazione; const u60 = M.ultimoGiorno(v.ric, I.giorniStragiudiziale); const da = v.fatto === 1 ? v.imp : u60; const u180 = M.ultimoGiorno(da, I.giorniDeposito);
      return { head: [t('Ultimo giorno per impugnare per iscritto', 'Last day to challenge in writing'), k.data(u60)], alert: k.fine(u60),
        rows: [[t('Ultimo giorno per depositare il ricorso', 'Last day to file the court claim'), k.data(u180)],
          [t('Contati da', 'Counted from'), v.fatto === 1 ? t('la spedizione della tua impugnazione', 'the day you sent your challenge') : t('l’ultimo giorno utile per impugnare (se spedisci prima, anche questo termine si accorcia)', 'the last day to challenge (send earlier and this deadline moves earlier too)')],
          [t('Se chiedi la conciliazione e viene rifiutata', 'If you ask for conciliation and it is refused'), t(`${I.giorniDopoRifiuto} giorni dal rifiuto per il ricorso`, `${I.giorniDopoRifiuto} days from the refusal to file`)]],
        note: t('Il giorno della ricezione non si conta. Agosto non sospende questi termini. Spedisci con raccomandata o PEC e conserva la prova della data.', 'The day of receipt is not counted. August does not suspend these deadlines. Send by registered post or certified email and keep proof of the date.'),
        sources: t('L. 604/1966 art. 6 (Corte cost. 212/2020); c.p.c. art. 155; c.c. art. 2963; L. 742/1969 art. 3. Letti su normattiva.it il 26 novembre 2026.', 'Law 604/1966 art. 6 (Constitutional Court 212/2020); Code of Civil Procedure art. 155; Civil Code art. 2963; Law 742/1969 art. 3. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 6. Contestazione disciplinare: fino a quando difendersi
  contestazione: (lang) => { const k = kit(lang); const { t } = k; const D = P.disciplinare; return {
    title: t('Fino a quando puoi difenderti', 'How long you have to respond'), cta: '', exemple: ESEMPIO(lang),
    inputs: [k.dataIn('dc', t('Giorno in cui hai ricevuto la contestazione', 'Day you received the charge'), E.contestazione),
      k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1)],
    run: (v) => { const d = M.disciplinare(v.dc);
      return { head: [t('Ultimo giorno per le tue difese', 'Last day for your defence'), k.data(d.difeseEntro)], alert: k.fine(d.difeseEntro),
        rows: [[t('Prima data possibile di una sanzione', 'Earliest possible date of a sanction'), k.data(d.sanzioneDal)],
          ...(v.ter === 1 ? [[t('Terziario: sanzione da comunicare entro', 'Terziario: sanction must be notified by'), k.data(d.terziarioEntro)] as [string, string]] : []),
          [t('Multa massima', 'Maximum fine'), t(`${D.multaOre} ore di retribuzione base`, `${D.multaOre} hours of basic pay`)],
          [t('Sospensione massima', 'Maximum suspension'), k.gg(D.sospensioneGiorni)],
          [t('Per chiedere il collegio di conciliazione', 'To ask for the conciliation board'), t(`${D.giorniCollegio} giorni dalla sanzione`, `${D.giorniCollegio} days from the sanction`)]],
        note: t('Puoi rispondere per iscritto o chiedere di essere sentito, anche con un rappresentante sindacale. Il contratto collettivo può darti più di cinque giorni: controllalo.', 'You can answer in writing or ask to be heard, with a union representative if you wish. Your collective agreement may give you more than five days: check it.'),
        details: v.ter === 1 ? t(`Nel Terziario l’azienda può prorogare di ${P.ccnl.terziario.sanzioneProroga} giorni, avvisandoti per iscritto: in quel caso il limite diventa ${dataBreve(d.terziarioProroga, lang)}. Dopo ${D.anniRecidiva} anni una sanzione non conta più.`, `Under the Terziario agreement the firm may extend by ${P.ccnl.terziario.sanzioneProroga} days if it tells you in writing: the limit then becomes ${dataBreve(d.terziarioProroga, lang)}. After ${D.anniRecidiva} years a sanction no longer counts.`) : t(`Dopo ${D.anniRecidiva} anni una sanzione non conta più per la recidiva.`, `After ${D.anniRecidiva} years a sanction no longer counts against you.`),
        sources: t('L. 300/1970 art. 7; CCNL Terziario (Confcommercio) artt. 238 e 240. Legge letta su normattiva.it il 26 novembre 2026.', 'Law 300/1970 art. 7; Terziario agreement (Confcommercio) arts. 238 and 240. Statute read on normattiva.it on 26 November 2026.') }; } }; },

  // 7. Mobbing: cosa hai già in mano, e fino a quando puoi agire
  mobbing: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Cosa hai in mano, e fino a quando puoi agire', 'What you have in hand, and how long you have'), cta: '', exemple: ESEMPIO(lang),
    inputs: [k.siNo('scr', t('Hai un diario con date, fatti e messaggi conservati?', 'Do you keep a diary with dates, facts and saved messages?'), 2),
      k.siNo('tes', t('Qualcuno ha visto e può testimoniare?', 'Did someone see it and can testify?'), 2),
      k.siNo('med', t('Un medico ha certificato un danno alla salute?', 'Has a doctor certified harm to your health?'), 2),
      k.dataIn('ult', t('Data dell’ultimo episodio', 'Date of the last episode'), E.ultimoEpisodio)],
    run: (v) => { const n = [v.scr, v.tes, v.med].filter((x) => x === 1).length; const p = M.prescrizione(v.ult);
      const manca = [v.scr !== 1 && t('il diario scritto dei fatti', 'the written diary of events'), v.tes !== 1 && t('i testimoni', 'witnesses'), v.med !== 1 && t('il certificato medico', 'the medical certificate')].filter(Boolean).join(', ');
      return { verdict: true, head: [t('Prove già raccolte', 'Evidence gathered so far'), t(`${n} su 3`, `${n} out of 3`)],
        rows: [[t('Ti manca ancora', 'Still missing'), manca || t('niente tra questi tre elementi', 'none of these three')],
          [t('Azione contro il datore (obbligo di tutela), entro', 'Claim against the employer (duty of protection), by'), dataBreve(p.contrattuale, lang)],
          [t('Azione per fatto illecito, entro', 'Claim in tort, by'), dataBreve(p.illecito, lang)]],
        note: t('La legge italiana non definisce il mobbing: il giudice deve poter verificare fatti ripetuti, il danno e il legame tra i due. Senza prove scritte e datate una causa è difficile.', 'Italian law does not define workplace bullying: the judge must be able to verify repeated acts, the harm and the link between them. Without written, dated evidence a claim is hard to win.'),
        sources: t('C.c. artt. 2087, 2946, 2947. Letti su normattiva.it il 26 novembre 2026.', 'Civil Code arts. 2087, 2946, 2947. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 8. Preavviso di dimissioni
  preavviso: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Quanti giorni di preavviso devi dare', 'How many days of notice you must give'), cta: '', exemple: ESEMPIO(lang),
    inputs: [k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1),
      { id: 'liv', label: t('Livello', 'Grade'), def: E.livello, showIf: (v) => v.ter === 1, options: [{ value: '1', label: t('Quadri e I livello', 'Managers (quadri) and level I') }, { value: '2', label: t('II e III livello', 'Levels II and III') }, { value: '3', label: t('IV e V livello', 'Levels IV and V') }, { value: '4', label: t('VI e VII livello', 'Levels VI and VII') }] },
      { id: 'anni', label: t('Anni di servizio compiuti', 'Full years of service'), def: E.anni, max: 50, showIf: (v) => v.ter === 1 },
      { id: 'gg', label: t('Giorni di preavviso del tuo contratto', 'Notice days in your agreement'), def: 30, max: 400, showIf: (v) => v.ter !== 1, help: t('Li trovi nel contratto collettivo, alla voce « preavviso ».', 'Look under “preavviso” in your collective agreement.') },
      k.dataIn('com', t('Giorno in cui l’azienda riceve le dimissioni', 'Day the firm receives your resignation'), E.lettera), k.ret({ avance: true })],
    run: (v) => { const g = v.ter === 1 ? M.preavvisoTerziario(v.liv, v.anni) : v.gg; const f = M.finePreavviso(v.com, g, v.ter === 1);
      return { head: [t('Preavviso da dare', 'Notice to give'), t(`${k.gg(g)} di calendario`, `${k.num(g)} calendar days`)],
        rows: [[t('Il preavviso parte', 'Notice starts'), k.data(f.inizio)], [t('Ultimo giorno di lavoro', 'Last working day'), k.data(f.fine)],
          [t('Se non lo dai, l’azienda può trattenere circa', 'If you skip it, the firm may withhold about'), k.eur((v.ret * g) / 30)]],
        note: v.ter === 1 ? t('Nel Terziario il preavviso decorre dal 1° o dal 16 del mese. Se lo chiedi, l’azienda può rinunciarvi e chiudere subito.', 'Under the Terziario agreement notice runs from the 1st or the 16th of the month. If you ask, the firm may waive it and end the job at once.') : t('La durata la fissa il tuo contratto collettivo: qui calcoliamo le date dai giorni che inserisci.', 'Your collective agreement sets the length: we work out the dates from the days you enter.'),
        details: t('La trattenuta è una stima lorda (retribuzione mensile divisa per 30, per i giorni di preavviso), senza i ratei di tredicesima e quattordicesima. Le dimissioni si presentano con la procedura telematica del Ministero del lavoro.', 'The amount withheld is a gross estimate (monthly pay divided by 30, times the notice days), without the accrued 13th and 14th month. Resignations are filed through the Ministry of Labour’s online procedure.'),
        sources: t('C.c. art. 2118; CCNL Terziario (Confcommercio) art. 254.', 'Civil Code art. 2118; Terziario agreement (Confcommercio) art. 254.') }; } }; },

  // 9. Periodo di comporto
  comporto: (lang) => { const k = kit(lang); const { t } = k; const T = P.ccnl.terziario; return {
    title: t('Quanti giorni di malattia ti restano', 'How many sick days you have left'), cta: '', exemple: ESEMPIO(lang),
    inputs: [k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1),
      { id: 'dur', label: t('Giorni di comporto del tuo contratto', 'Protected sick days in your agreement'), def: 180, max: 1500, showIf: (v) => v.ter !== 1 },
      { id: 'fatti', label: t('Giorni di malattia già fatti nel periodo', 'Sick days already taken in the period'), def: 60, max: 1500 },
      k.dataIn('ini', t('Primo giorno della malattia in corso', 'First day of the current illness'), E.certificato)],
    run: (v) => { const dur = v.ter === 1 ? T.comporto : v.dur; const c = M.comporto(dur, v.fatti, v.ini);
      return { head: [t('Giorni che ti restano', 'Days you have left'), k.gg(c.restano)],
        alert: c.restano === 0 ? t('Hai raggiunto il limite: il datore può licenziarti per superamento del comporto.', 'You have reached the limit: the employer may dismiss you for exceeding protected sick leave.') : undefined,
        rows: [[t('Durata del comporto', 'Length of protection'), k.gg(dur)],
          ...(c.ultimo !== null ? [[t('Se la malattia continua senza pause, sei coperto fino a', 'If the illness continues without a break, you are covered until'), k.data(c.ultimo)] as [string, string]] : []),
          ...(v.ter === 1 ? [[t('Aspettativa non retribuita che puoi chiedere dopo', 'Unpaid leave you can then ask for'), k.gg(T.aspettativa)] as [string, string]] : [])],
        note: v.ter === 1 ? t('Nel Terziario il limite vale « in un anno solare ». L’aspettativa va chiesta con raccomandata prima del 180° giorno.', 'Under the Terziario agreement the limit applies “in a calendar year”. Unpaid leave must be requested by registered letter before the 180th day.') : t('Durata e modo di contare i giorni (per malattia o per sommatoria) dipendono dal tuo contratto collettivo.', 'Length and counting method (per illness or cumulative) depend on your collective agreement.'),
        sources: t('C.c. art. 2110; CCNL Terziario (Confcommercio) artt. 186 e 192.', 'Civil Code art. 2110; Terziario agreement (Confcommercio) arts. 186 and 192.') }; } }; },

  // 10. Orari della visita fiscale
  visita: (lang) => { const k = kit(lang); const { t } = k; const Ml = P.malattia; const fasce = Ml.fasce.map(([a, b]) => t(`${a}–${b}`, `${a}:00–${b}:00`)).join(t(' e ', ' and ')); return {
    title: t('Quando devi essere a casa, e cosa perdi se manchi', 'When to be home, and what you lose if you are out'), cta: '', exemple: ESEMPIO(lang),
    inputs: [k.dataIn('ini', t('Primo giorno del certificato', 'First day on the certificate'), E.certificato),
      { id: 'gg', label: t('Giorni di malattia del certificato', 'Sick days on the certificate'), def: E.giorniCertificato, max: 180 },
      { id: 'ass', label: t('Assenza alla visita', 'Missed check'), def: 1, options: [{ value: '1', label: t('Prima assenza', 'First time') }, { value: '2', label: t('Seconda assenza', 'Second time') }, { value: '3', label: t('Terza assenza', 'Third time') }] }, k.ret()],
    run: (v) => { const ultimo = v.ini + Math.max(1, v.gg) - 1; const perso = M.perditaVisita(v.ret, v.gg, Math.min(3, Math.max(1, v.ass)) as 1 | 2 | 3);
      return { head: [t('Devi essere reperibile ogni giorno', 'You must be reachable every day'), fasce],
        rows: [[t('Dal', 'From'), k.data(v.ini)], [t('Al', 'To'), k.data(ultimo)], [t('Sabato, domenica e festivi', 'Saturdays, Sundays and public holidays'), t('compresi', 'included')],
          [t('Indennità INPS che perdi con questa assenza', 'INPS benefit lost with this missed check'), k.eur(perso)]],
        note: t(`Stima sull’indennità INPS (retribuzione mensile divisa per 30): nulla nei primi ${Ml.carenza} giorni, poi ${Ml.pct1} % fino al ${Ml.finoGiorno}° giorno e ${k.num(Ml.pct2, 2)} % dopo. L’integrazione del datore dipende dal contratto.`, `Estimate based on the INPS benefit (monthly pay divided by 30): nothing for the first ${Ml.carenza} days, then ${Ml.pct1}% up to day ${Ml.finoGiorno} and ${k.num(Ml.pct2, 2)}% after. Any employer top-up depends on your agreement.`),
        sources: t('INPS, messaggio 4640/2023 e scheda « Indennità di malattia e visite mediche di controllo »; D.L. 463/1983 art. 5.', 'INPS, message 4640/2023 and the page on sickness benefit and medical checks; Decree-Law 463/1983 art. 5.') }; } }; },

  // 11. Legge 104: quali agevolazioni
  l104: (lang) => { const k = kit(lang); const { t } = k; const si = t('sì', 'yes'), no = 'no'; return {
    title: t('Quali agevolazioni di lavoro ti spettano', 'Which workplace benefits you can claim'), cta: t('Calcola le ore del mese', 'Work out this month’s hours'),
    inputs: [{ id: 'chi', label: t('Chi ha la disabilità grave riconosciuta?', 'Who has the recognised severe disability?'), def: 0, choisir: t('Scegli la tua situazione', 'Choose your situation'), options: [{ value: '1', label: t('Io', 'I do') }, { value: '2', label: t('Un familiare che assisto', 'A relative I care for') }] },
      { id: 'gr', label: t('Chi è per te', 'Their relation to you'), def: 1, showIf: (v) => v.chi === 2, options: [{ value: '1', label: t('Coniuge, unione civile o convivente di fatto', 'Spouse, civil partner or cohabiting partner') }, { value: '2', label: t('Parente o affine entro il 2° grado', 'Relative or in-law up to the 2nd degree') }, { value: '3', label: t('Parente o affine di 3° grado', 'Relative or in-law of the 3rd degree') }] },
      k.siNo('c3', t('I suoi genitori o il coniuge mancano, hanno 65 anni o più o sono invalidi?', 'Are their parents or spouse missing, aged 65 or over, or disabled?'), 2, { showIf: (v) => v.chi === 2 && v.gr === 3 }),
      k.siNo('ric', t('È ricoverato a tempo pieno?', 'Are they in full-time residential care?'), 2, { showIf: (v) => v.chi === 2 }),
      k.siNo('inv', t(`Invalidità di almeno il ${P.l104.invaliditaL106} % o malattia oncologica (tua o di un figlio minorenne)?`, `Disability rating of at least ${P.l104.invaliditaL106}% or cancer (yours or an under-age child’s)?`), 2)],
    run: (v) => { const io = v.chi === 1; const perm = io || (v.ric !== 1 && (v.gr < 3 || v.c3 === 1));
      return { verdict: true, head: [t(`${P.l104.giorniMese} giorni di permesso pagato al mese`, `${P.l104.giorniMese} paid days of leave a month`), perm ? si : no],
        rows: [[t(`In alternativa, ${P.l104.oreGiorno} ore al giorno`, `Or ${P.l104.oreGiorno} hours a day instead`), io ? si : t('no: solo per chi ha la disabilità', 'no: only for the disabled worker')],
          [t('Priorità per il lavoro agile', 'Priority for remote working'), perm ? si : no],
          [t(`${P.l104.oreL106} ore in più all’anno per visite e cure`, `${P.l104.oreL106} extra hours a year for appointments and treatment`), v.inv === 1 ? si : no],
          [t('Congedo straordinario fino a due anni', 'Extended carer leave of up to two years'), io ? t('no: è per chi assiste', 'no: it is for carers') : t('da verificare: serve la convivenza e c’è un ordine di priorità tra i familiari', 'to check: you must live together and relatives qualify in a set order')]],
        note: t('Serve il verbale che riconosce la disabilità in situazione di gravità. I permessi si chiedono all’INPS e al datore.', 'You need the official report recognising a severe disability. Leave is requested from INPS and from the employer.'),
        sources: t('L. 104/1992 art. 33; L. 106/2025 art. 2; d.lgs. 151/2001 art. 42. Letti su normattiva.it il 26 novembre 2026.', 'Law 104/1992 art. 33; Law 106/2025 art. 2; Legislative Decree 151/2001 art. 42. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 12. Permessi 104: giorni e ore del mese
  permessi104: (lang) => { const k = kit(lang); const { t } = k; return {
    title: t('Giorni e ore di permesso 104 questo mese', 'Law 104 leave days and hours this month'), cta: '', exemple: t('Esempio: tempo pieno, 40 ore su 5 giorni a settimana.', 'Example: full time, 40 hours over 5 days a week.'),
    inputs: [{ id: 'tipo', label: t('Il tuo orario', 'Your working pattern'), def: 1, options: [{ value: '1', label: t('Tempo pieno', 'Full time') }, { value: '2', label: t('Part-time orizzontale (tutti i giorni, meno ore)', 'Horizontal part-time (every day, fewer hours)') }, { value: '3', label: t('Part-time verticale o misto (solo alcuni giorni)', 'Vertical or mixed part-time (some days only)') }] },
      { id: 'ore', label: t('Le tue ore a settimana', 'Your hours a week'), def: 24, max: 60, decimals: 1, showIf: (v) => v.tipo !== 1 },
      { id: 'pieno', label: t('Ore a settimana del tempo pieno', 'Full-time hours a week'), def: E.ore, max: 60, decimals: 1 },
      { id: 'gs', label: t('Giorni lavorativi a settimana del tempo pieno', 'Full-time working days a week'), def: E.giorniSettimana, max: 7 }],
    run: (v) => { const x = M.permessi104({ tipo: v.tipo, ore: v.tipo === 1 ? v.pieno : v.ore, orePieno: v.pieno || 1, giorniPieno: v.gs || 1 }); const h = Math.floor(x.oreMese); const m = Math.round((x.oreMese - h) * 60);
      return { head: [t('Giorni di permesso al mese', 'Leave days a month'), k.gg(x.giorni)],
        rows: [[t('Se li usi a ore, al massimo', 'If you take them by the hour, at most'), t(`${h} ore${m ? ` e ${m} minuti` : ''}`, `${h} hours${m ? ` ${m} minutes` : ''}`)],
          ...(v.tipo !== 1 ? [[t('Percentuale del tuo part-time', 'Your part-time percentage'), `${k.num((v.ore / (v.pieno || 1)) * 100)}${t(' %', '%')}`] as [string, string]] : [])],
        note: v.tipo === 3 ? t(`Dal ${P.l104.sogliaPartTime} % in su i tre giorni restano interi; fino al 50 % l’INPS li riduce in proporzione e arrotonda.`, `From ${P.l104.sogliaPartTime}% up you keep all three days; up to 50% INPS reduces them in proportion and rounds.`) : t('Nel tempo pieno e nel part-time orizzontale i giorni restano tre.', 'In full-time and horizontal part-time work the days stay at three.'),
        sources: t('L. 104/1992 art. 33; INPS, messaggio 3114 del 7 agosto 2018 e circolare 45 del 19 marzo 2021.', 'Law 104/1992 art. 33; INPS message 3114 of 7 August 2018 and circular 45 of 19 March 2021.') }; } }; },

  // 13. Congedo straordinario: quanto al mese
  straordinario104: (lang) => { const k = kit(lang); const { t } = k; const S = P.straordinario104; return {
    title: t('Quanto ricevi al mese in congedo straordinario', 'What you get each month on extended carer leave'), cta: t('Vedi quanti giorni ti restano', 'See how many days you have left'), exemple: ESEMPIO(lang),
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
    title: t('Da quando a quando sei in maternità', 'Your maternity leave dates'), cta: '', exemple: t('Esempio: parto previsto il 10 febbraio 2027, 2.000 € lordi al mese.', 'Example: baby due on 10 February 2027, €2,000 gross a month.'),
    inputs: [k.dataIn('par', t('Data presunta del parto', 'Due date'), E.parto),
      { id: 'op', label: t('Come dividi i 5 mesi', 'How you split the 5 months'), def: 2, options: [{ value: '2', label: t('2 mesi prima, 3 dopo', '2 months before, 3 after') }, { value: '1', label: t('1 mese prima, 4 dopo', '1 month before, 4 after') }, { value: '0', label: t('Tutti e 5 dopo il parto', 'All 5 after the birth') }] }, k.ret()],
    run: (v) => { const x = M.maternita(v.par, v.op);
      return { head: [t('Inizio del congedo', 'Leave starts'), k.data(x.inizio)],
        rows: [[t('Fine del congedo', 'Leave ends'), k.data(x.fine)], [t(`Indennità INPS, ${Mt.pct} %`, `INPS allowance, ${Mt.pct}%`), `${k.eur((v.ret * Mt.pct) / 100)} ${t('al mese', 'a month')}`]],
        note: v.op !== 2 ? t('Per lavorare fino all’ottavo o al nono mese servono le attestazioni mediche che non c’è rischio per te e per il bambino.', 'Working into the eighth or ninth month requires medical certificates that there is no risk to you or the baby.') : t('Date calcolate sulla data presunta. Se il bambino nasce dopo, i giorni in più si aggiungono; se nasce prima, i giorni non goduti si recuperano dopo.', 'Dates are based on the due date. If the baby comes later, the extra days are added; if earlier, the unused days are taken afterwards.'),
        sources: t('D.lgs. 151/2001 artt. 16, 20, 22. Letti su normattiva.it il 26 novembre 2026.', 'Legislative Decree 151/2001 arts. 16, 20, 22. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 16. Maternità facoltativa: mesi che restano
  facoltativa: (lang) => { const k = kit(lang); const { t } = k; const mesi = (x: number) => t(`${x} ${x === 1 ? 'mese' : 'mesi'}`, `${x} ${x === 1 ? 'month' : 'months'}`); return {
    title: t('Quanti mesi di congedo facoltativo restano', 'How many months of optional leave are left'), cta: t('Vedi quanto è pagato ogni mese', 'See how each month is paid'),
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
    title: t('Quanto ti pagano il prossimo mese di congedo', 'How your next month of leave is paid'), cta: '', exemple: ESEMPIO(lang),
    inputs: [{ id: 'eta', label: t('Età del figlio, in anni compiuti', 'Child’s age in full years'), def: E.etaFiglio, max: 18 },
      { id: 'm80', label: t(`Mesi già pagati all’${Pp.pctAlto} % (voi due insieme)`, `Months already paid at ${Pp.pctAlto}% (both parents together)`), def: 0, max: 3 },
      { id: 'mi', label: t('Mesi già indennizzati in tutto (voi due insieme)', 'Months already paid in total (both parents together)'), def: 0, max: 11 }, k.ret(),
      { id: 'red', label: t('Tuo reddito annuo', 'Your yearly income'), def: E.reddito, unit: '€', max: 1000000, avance: true }],
    run: (v) => { const pct = M.parentalePct({ eta: v.eta, mesi80: v.m80, mesiIndennizzati: Math.max(v.mi, v.m80), reddito: v.red });
      return { head: [t('Il prossimo mese', 'Your next month'), pct ? `${k.eur((v.ret * pct) / 100)} (${pct}${t(' %', '%')})` : t('non indennizzato', 'unpaid')],
        rows: [[t(`Mesi all’${Pp.pctAlto} % ancora disponibili`, `Months at ${Pp.pctAlto}% still available`), v.eta < Pp.eta80 ? String(Math.max(0, Pp.mesi80 - v.m80)) : t(`0: solo fino ai ${Pp.eta80} anni`, `0: only until age ${Pp.eta80}`)],
          [t(`Mesi indennizzati ancora disponibili (su ${Pp.mesiIndennizzati})`, `Paid months still available (out of ${Pp.mesiIndennizzati})`), String(Math.max(0, Pp.mesiIndennizzati - Math.max(v.mi, v.m80)))],
          [t('Oltre, 30 % solo sotto un reddito di', 'Beyond that, 30% only below an income of'), formatMoney(M.sogliaRedditoParentale(), 2, lang)]],
        note: t('I tre mesi all’80 % valgono per i genitori il cui congedo di maternità o paternità è finito dopo il 31 dicembre 2024; per i figli più grandi chiedi all’INPS quanti te ne spettano.', 'The three months at 80% apply to parents whose maternity or paternity leave ended after 31 December 2024; for older children ask INPS how many you get.'),
        sources: t('D.lgs. 151/2001 art. 34; INPS, circolare 153 del 19 dicembre 2025 e messaggio 251 del 26 gennaio 2026.', 'Legislative Decree 151/2001 art. 34; INPS circular 153 of 19 December 2025 and message 251 of 26 January 2026.') }; } }; },

  // 18. Congedo di paternità
  paternita: (lang) => { const k = kit(lang); const { t } = k; const Pt = P.paternita; return {
    title: t('Quando puoi prendere i giorni di paternità', 'When you can take paternity leave'), cta: '', exemple: t('Esempio: parto previsto il 10 febbraio 2027, un solo bambino.', 'Example: baby due on 10 February 2027, one child.'),
    inputs: [k.dataIn('par', t('Data del parto (presunta o effettiva)', 'Birth date (due or actual)'), E.parto), k.siNo('plu', t('Parto gemellare?', 'Twins or more?'), 2),
      k.dataIn('pri', t('Primo giorno che vuoi prendere', 'First day you want to take'), E.parto, { avance: true })],
    run: (v) => { const x = M.paternita(v.par, v.plu === 1);
      return { head: [t('Giorni lavorativi pagati al 100 %', 'Working days paid at 100%'), k.num(x.giorni)],
        rows: [[t('Dal', 'From'), k.data(x.dal)], [t('Al', 'Until'), k.data(x.al)],
          [t('Avvisa il datore per iscritto entro', 'Tell your employer in writing by'), k.data(v.pri - Pt.preavviso)]],
        note: t('I giorni si possono prendere anche separati, non a ore, e anche mentre la madre è in maternità.', 'The days can be taken separately, not by the hour, and even while the mother is on maternity leave.'),
        sources: t('D.lgs. 151/2001 artt. 27-bis e 29. Letti su normattiva.it il 26 novembre 2026.', 'Legislative Decree 151/2001 arts. 27-bis and 29. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 19. Congedo matrimoniale
  matrimonio: (lang) => { const k = kit(lang); const { t } = k; const T = P.ccnl.terziario; return {
    title: t('Quanti giorni hai, e da quando', 'How many days you get, and from when'), cta: '', exemple: t('Esempio: matrimonio il 12 giugno 2027, contratto del Terziario (Confcommercio).', 'Example: wedding on 12 June 2027, Terziario agreement (Confcommercio).'),
    inputs: [k.dataIn('mat', t('Data del matrimonio', 'Wedding date'), E.matrimonio), k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1),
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
    inputs: [{ id: 'par', label: t('Chi è mancato', 'Who died'), def: 0, choisir: t('Scegli il legame', 'Choose the relationship'), options: [{ value: '1', label: t('Coniuge (anche separato)', 'Spouse (even if separated)') }, { value: '2', label: t('Genitore, figlio, fratello, nonno, nipote', 'Parent, child, sibling, grandparent, grandchild') }, { value: '3', label: t('Convivente nello stato di famiglia', 'Partner on your household register') }, { value: '4', label: t('Suocero, zio, cugino o altro', 'In-law, uncle, cousin or other') }] },
      { id: 'pre', label: t('Giorni di questo permesso già presi nell’anno', 'Days of this leave already taken this year'), def: 0, max: 3 },
      k.dataIn('ev', t('Data del decesso', 'Date of death'), E.lutto)],
    run: (v) => { const x = M.lutto(v.par, v.pre, v.ev);
      return { verdict: true, head: [t('Permesso pagato per legge', 'Paid leave under the statute'), x.ok ? t(`Sì: ${k.gg(x.restano)}`, `Yes: ${k.gg(x.restano)}`) : t('No, per legge', 'No, not by statute')],
        rows: x.ok ? [[t('Da usare entro', 'To be used by'), k.data(x.entro)], [t('Festivi e giorni non lavorativi', 'Public holidays and non-working days'), t('non si contano', 'are not counted')]] : [[t('Cosa puoi fare', 'What you can do'), t('guarda il tuo contratto collettivo: molti danno giorni anche per suoceri e altri parenti', 'check your collective agreement: many grant days for in-laws and other relatives too')]],
        note: t('Sono tre giorni lavorativi all’anno in tutto, anche per una grave infermità. Avvisa prima il datore dell’evento e dei giorni scelti.', 'It is three working days a year in total, serious illness included. Tell your employer beforehand about the event and the days you choose.'),
        sources: t('L. 53/2000 art. 4 comma 1; decreto 21 luglio 2000, n. 278, art. 1. Letti su normattiva.it il 26 novembre 2026.', 'Law 53/2000 art. 4(1); Decree 278 of 21 July 2000, art. 1. Read on normattiva.it on 26 November 2026.') }; } }; },

  // 21. Malattia del figlio
  figlio: (lang) => { const k = kit(lang); const { t } = k; const F = P.figlioMalato; return {
    title: t('Quanti giorni puoi stare a casa per il figlio malato', 'How many days you can stay home with a sick child'), cta: '', exemple: ESEMPIO(lang),
    inputs: [{ id: 'eta', label: t('Età del figlio, in anni compiuti', 'Child’s age in full years'), def: E.etaFiglio, max: 18 }, { id: 'pre', label: t('Giorni già presi da te quest’anno', 'Days you have already taken this year'), def: 0, max: 60 }],
    run: (v) => { const r = M.figlioMalato(v.eta, v.pre);
      return { head: [t('Giorni che ti restano quest’anno', 'Days you have left this year'), r === Infinity ? t('senza limite', 'no limit') : k.gg(r)],
        rows: [[t('Regola per questa età', 'Rule for this age'), v.eta < F.etaLibera ? t('per tutta la durata di ogni malattia', 'for as long as each illness lasts') : v.eta < F.etaMax ? t(`${F.giorniAnno} giorni lavorativi all’anno per genitore`, `${F.giorniAnno} working days a year per parent`) : t(`nessun congedo dai ${F.etaMax} anni`, `no leave from age ${F.etaMax}`)],
          [t('Retribuzione', 'Pay'), t('la legge non la prevede: guarda il contratto collettivo', 'none under the statute: check your collective agreement')],
          [t('I due genitori', 'The two parents'), t('si alternano, mai insieme', 'take turns, never both at once')]],
        note: t('Serve il certificato del pediatra o del medico del Servizio sanitario, che lo invia all’INPS. Nessuna visita fiscale per questo congedo.', 'You need a certificate from the paediatrician or a National Health Service doctor, who sends it to INPS. No home medical checks apply to this leave.'),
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
    inputs: [{ id: 'ev', label: t('L’evento', 'The event'), def: 0, choisir: t('Scegli l’evento', 'Choose the event'), rapides: ['1', '2', '3'], options: [{ value: '1', label: t('Lutto o grave infermità di un familiare', 'Death or serious illness of a relative') }, { value: '2', label: t('Donazione di sangue', 'Blood donation') }, { value: '3', label: t('Seggio elettorale (scrutatore, rappresentante)', 'Polling station duty') }, { value: '4', label: t('Esame scolastico o universitario', 'School or university exam') }, { value: '5', label: t('Visite e cure per malattia oncologica o invalidante', 'Appointments for cancer or a disabling illness') }, { value: '6', label: t('Assistenza a un familiare con disabilità grave', 'Caring for a relative with a severe disability') }] }],
    run: (v) => { const e = EV[v.ev] ?? EV[1];
      return { verdict: true, head: [t('Permesso pagato per legge', 'Statutory paid leave'), t('Sì', 'Yes')], rows: [[t('Durata', 'Length'), e.d], [t('Chi paga', 'Who pays'), e.p]],
        note: t('Le ore di riduzione dell’orario e le ex festività non sono in questo elenco: vengono dal contratto collettivo, non dalla legge.', 'Hours of reduced working time and former public holidays are not on this list: they come from the collective agreement, not from statute.'),
        sources: e.s }; } }; },

  // 23. Straordinari: i limiti di legge
  straordinari: (lang) => { const k = kit(lang); const { t } = k; const O = P.orario; const S = P.ccnl.terziario.straordinario; return {
    title: t('Stai superando i limiti di legge?', 'Are you over the legal limits?'), cta: '', exemple: t('Esempio: 46 ore a settimana in media, 180 ore di straordinario nell’anno.', 'Example: 46 hours a week on average, 180 hours of overtime in the year.'),
    inputs: [{ id: 'med', label: t(`Ore lavorate a settimana, media su ${O.mesiMedia} mesi`, `Hours worked a week, averaged over ${O.mesiMedia} months`), def: 46, max: 100, decimals: 1, help: t('Straordinari compresi.', 'Overtime included.') },
      { id: 'anno', label: t('Ore di straordinario dall’inizio dell’anno', 'Overtime hours since the start of the year'), def: 180, max: 2000 }],
    run: (v) => { const x = M.orario(v.med, v.anno); const fuori = x.oltreMedia > 0 || x.oltreAnno > 0;
      return { head: [t('Limiti di legge', 'Legal limits'), fuori ? t('Superati', 'Exceeded') : t('Rispettati', 'Respected')],
        rows: [[t(`Media settimanale (massimo ${O.mediaMax} ore)`, `Weekly average (maximum ${O.mediaMax} hours)`), x.oltreMedia > 0 ? t(`${k.num(x.oltreMedia, 1)} ore in più`, `${k.num(x.oltreMedia, 1)} hours over`) : t(`${k.num(O.mediaMax - v.med, 1)} ore di margine`, `${k.num(O.mediaMax - v.med, 1)} hours of margin`)],
          [t(`Straordinario annuo (massimo ${O.oreAnnoSenzaCcnl} ore)`, `Yearly overtime (maximum ${O.oreAnnoSenzaCcnl} hours)`), x.oltreAnno > 0 ? t(`${k.num(x.oltreAnno)} ore in più`, `${k.num(x.oltreAnno)} hours over`) : t(`${k.num(O.oreAnnoSenzaCcnl - v.anno)} ore di margine`, `${k.num(O.oreAnnoSenzaCcnl - v.anno)} hours of margin`)],
          [t('Maggiorazione lorda nel Terziario', 'Gross overtime premium, Terziario agreement'), t(`+${S.fino48} % fino alla 48ª ora, +${S.oltre48} % oltre, +${S.festivo} % nei festivi`, `+${S.fino48}% up to the 48th hour, +${S.oltre48}% beyond, +${S.festivo}% on holidays`)]],
        note: t('Il contratto collettivo può allungare il periodo su cui si calcola la media e fissare un altro tetto annuo: controlla il tuo.', 'A collective agreement may lengthen the averaging period and set a different yearly cap: check yours.'),
        sources: t('D.lgs. 66/2003 artt. 4 e 5; CCNL Terziario (Confcommercio) artt. 148 e 149.', 'Legislative Decree 66/2003 arts. 4 and 5; Terziario agreement (Confcommercio) arts. 148 and 149.') }; } }; },
};

export const KINDS = Object.keys(SPECS);
export function getSpec(kind: string, lang: string): MiniSpec {
  const f = SPECS[kind];
  if (!f) throw new Error(`mini-specs : aucun mini-simulateur « ${kind} » — à décrire dans src/lib/mini-specs.ts`);
  return f(lang);
}
export type { MiniOut };
