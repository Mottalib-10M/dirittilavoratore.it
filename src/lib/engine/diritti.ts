/** Motore del sito: funzioni pure, ogni cifra viene da params-2026.json (fonte letta, vedi reports/LECTURES-SOURCES). */
import PJ from '../../data/params-2026.json';
import { addDays, addMonths, dayNum, fullYears, next1or16 } from './dates';
export const P = PJ;
export type SourceKey = keyof typeof PJ.sources;
const L = P.licenziamento;

/** Regime di tutela: assunti dal 7/3/2015 → tutele crescenti; prima, secondo la dimensione del datore. */
export type Regime = 'tc' | 'tcPiccola' | 'art18' | 'l604';
export const grande = (dip: number): boolean => dip > L.sogliaUnita;
export function regime(assunto: number, dip: number): Regime {
  const nuovo = assunto >= dayNum(L.pivot);
  return nuovo ? (grande(dip) ? 'tc' : 'tcPiccola') : (grande(dip) ? 'art18' : 'l604');
}
/** Forchetta dell'indennità, in mensilità, per un licenziamento senza giustificato motivo o giusta causa. */
export function indennita(assunto: number, dip: number, anni: number): { regime: Regime; min: number; max: number } {
  const r = regime(assunto, dip);
  if (r === 'tc') return { regime: r, min: L.tc.min, max: L.tc.max };
  if (r === 'tcPiccola') return { regime: r, min: L.tc.min / 2, max: L.tc.max / 2 }; // dimezzato; tetto di 6 caduto (C. cost. 118/2025)
  if (r === 'art18') return { regime: r, min: L.art18.min, max: L.art18.max };
  return { regime: r, min: L.l604.min, max: anni > 20 ? L.l604.max20anni : anni > 10 ? L.l604.max10anni : L.l604.max }; // senza soglia di organico (C. cost. 174/2026)
}
/** Vizi formali o di procedura, tutele crescenti: forchetta in mensilità (dimezzata sotto la soglia). */
export function formali(dip: number): { min: number; max: number } {
  const k = grande(dip) ? 1 : 2; return { min: L.tc.formaliMin / k, max: L.tc.formaliMax / k };
}
/** Offerta di conciliazione (d.lgs. 23/2015 art. 6): una mensilità per anno, tra 3 e 27; metà sotto la soglia. */
export function offerta(anni: number, dip: number): number {
  const o = L.offerta; const k = grande(dip) ? 1 : 2;
  return Math.min(o.max / k, Math.max(o.min / k, (anni * o.perAnno) / k));
}
/** Termini per impugnare: ultimo giorno = giorno iniziale escluso + N giorni. */
export const ultimoGiorno = (da: number, giorni: number): number => addDays(da, giorni);
/** Procedura disciplinare: ultimo giorno per difendersi e primo giorno utile per la sanzione. */
export function disciplinare(contestazione: number) {
  const fine = addDays(contestazione, P.disciplinare.giorniDifesa);
  const t = P.ccnl.terziario;
  return { difeseEntro: fine, sanzioneDal: addDays(fine, 1), terziarioEntro: addDays(fine, t.sanzioneEntro), terziarioProroga: addDays(fine, t.sanzioneEntro + t.sanzioneProroga) };
}
/** Vizi di procedura di un licenziamento disciplinare (controlli di calendario e di forma, non di merito). */
export function viziProcedura(o: { contestata: boolean; contestazione: number; licenziamento: number; motivi: boolean }): Array<'contestazione' | 'cinqueGiorni' | 'motivi'> {
  const v: Array<'contestazione' | 'cinqueGiorni' | 'motivi'> = [];
  if (!o.contestata) v.push('contestazione');
  else if (o.licenziamento < disciplinare(o.contestazione).sanzioneDal) v.push('cinqueGiorni');
  if (!o.motivi) v.push('motivi');
  return v;
}
/** Contributo unificato di una causa di lavoro in primo grado: 0 se il reddito non supera 3 volte il limite del patrocinio. */
export function contributoUnificato(reddito: number, valore: number): { esente: boolean; importo: number; soglia: number } {
  const c = P.causa; const soglia = c.limitePatrocinio * c.moltiplicatoreEsenzione;
  if (reddito <= soglia) return { esente: true, importo: 0, soglia };
  const s = c.scaglioni.find(([max]) => max === null || valore <= (max as number))!;
  return { esente: false, importo: (s[1] as number) / 2, soglia };
}
export const patrocinio = (redditoFamiliare: number): boolean => redditoFamiliare <= P.causa.limitePatrocinio;
/** Preavviso di dimissioni nel Terziario: livello 1 = quadri e I, 2 = II-III, 3 = IV-V, 4 = VI-VII. */
export function preavvisoTerziario(livello: number, anni: number, licenziamento = false): number {
  const t = P.ccnl.terziario; const riga = anni > 10 ? 2 : anni > 5 ? 1 : 0;
  return (licenziamento ? t.licenziamento : t.dimissioni)[riga][Math.min(4, Math.max(1, livello)) - 1];
}
/** Decorrenza dal 1° o dal 16 (Terziario) oppure dal giorno stesso; ultimo giorno lavorato = inizio + giorni − 1. */
export function finePreavviso(comunicato: number, giorni: number, dal1o16: boolean) {
  const inizio = dal1o16 ? next1or16(comunicato) : comunicato;
  return { inizio, fine: addDays(inizio, giorni - 1) };
}
/** Comporto: giorni che restano e, se la malattia continua senza interruzione, l'ultimo giorno coperto. */
export function comporto(durata: number, giaFatti: number, inizio: number) {
  const restano = Math.max(0, durata - giaFatti);
  return { restano, ultimo: restano > 0 ? addDays(inizio, restano - 1) : null };
}
/** Indennità INPS persa per un'assenza alla visita (stima: retribuzione mensile / 30 al giorno). */
export function perditaVisita(retMensile: number, giorniMalattia: number, assenza: 1 | 2 | 3): number {
  const m = P.malattia; const g = retMensile / 30;
  const ind = (d: number) => (d <= m.carenza ? 0 : d <= m.finoGiorno ? (g * m.pct1) / 100 : (g * m.pct2) / 100);
  let tot = 0, primi = 0;
  for (let d = 1; d <= giorniMalattia; d++) { tot += ind(d); if (d <= m.assenza1Giorni) primi += ind(d); }
  return assenza === 1 ? primi : assenza === 2 ? primi + ((tot - primi) * m.assenza2Pct) / 100 : tot;
}
/** Permessi 104 nel part-time (INPS, messaggio 3114/2018 e circolare 45/2021). tipo: 1 tempo pieno, 2 orizzontale, 3 verticale o misto. */
export function permessi104(o: { tipo: number; ore: number; orePieno: number; giorniPieno: number }): { giorni: number; oreMese: number } {
  // circ. INPS 45/2021 § 4.1: orizzontale mai ridotto; verticale o misto « superiore al 50% » mai ridotto
  const pct = (o.ore / o.orePieno) * 100; const pieno = o.tipo !== 3 || pct > 50;
  let giorni = P.l104.giorniMese;
  if (!pieno && o.tipo === 3) { const x = (o.ore / o.orePieno) * P.l104.giorniMese; giorni = x - Math.floor(x) > 0.5 ? Math.ceil(x) : Math.floor(x); }
  // massimale orario: l'orario del lavoratore diviso per i giorni settimanali del tempo pieno, per 3
  return { giorni, oreMese: ((o.tipo === 1 ? o.orePieno : o.ore) / o.giorniPieno) * P.l104.giorniMese };
}
/** Congedo straordinario e congedo per gravi motivi: un solo tetto di due anni. */
export function residuoDueAnni(straordinario: number, graviMotivi: number) {
  const r = Math.max(0, P.straordinario104.giorniTotali - straordinario - graviMotivi);
  return { restano: r, mesi: Math.floor(r / 30), giorni: r % 30 };
}
/** Maternità: inizio e fine sulla data presunta. prima = mesi prima del parto (2, 1 o 0); il totale resta 5. */
export function maternita(parto: number, prima: number) {
  const m = P.maternita; const tot = m.mesiPrima + m.mesiDopo;
  return { inizio: addMonths(parto, -prima), fine: addMonths(parto, tot - prima) };
}
export function paternita(parto: number, plurimo: boolean) {
  const p = P.paternita;
  return { giorni: plurimo ? p.giorniPlurimo : p.giorni, dal: addMonths(parto, -p.mesiPrima), al: addMonths(parto, p.mesiDopo) };
}
/** Congedo parentale: mesi che restano a madre, padre e coppia. */
export function parentaleResiduo(madre: number, padre: number, solo: boolean) {
  const p = P.parentale;
  if (solo) return { madre: Math.max(0, p.solo - madre), padre: 0, coppia: Math.max(0, p.solo - madre) };
  const bonus = padre >= p.sogliaPadre; const tot = bonus ? p.coppiaBonus : p.coppia;
  const coppia = Math.max(0, tot - madre - padre);
  return { madre: Math.min(coppia, Math.max(0, p.madre - madre)), padre: Math.min(coppia, Math.max(0, (bonus ? p.padreBonus : p.padre) - padre)), coppia };
}
export const sogliaRedditoParentale = (): number => P.parentale.trattamentoMinimoAnnuo * P.parentale.moltiplicatore;
/** Percentuale del prossimo mese di congedo parentale: 80, 30 o 0. */
export function parentalePct(o: { eta: number; mesi80: number; mesiIndennizzati: number; reddito: number }): number {
  const p = P.parentale;
  if (o.eta >= p.etaMax) return 0;
  if (o.mesiIndennizzati < p.mesiIndennizzati) return o.mesi80 < p.mesi80 && o.eta < p.eta80 ? p.pctAlto : p.pctBase;
  return o.reddito < sogliaRedditoParentale() ? p.pctBase : 0;
}
/** Malattia del figlio: giorni che restano al genitore nell'anno (Infinity sotto i 3 anni, 0 dai 14). */
export function figlioMalato(eta: number, presi: number): number {
  const f = P.figlioMalato;
  return eta < f.etaLibera ? Infinity : eta < f.etaMax ? Math.max(0, f.giorniAnno - presi) : 0;
}
/** Lutto o grave infermità: parentela 1 coniuge, 2 parente entro il 2° grado, 3 convivente / famiglia anagrafica, 4 altro. */
export function lutto(parentela: number, presi: number, evento: number) {
  const ok = parentela >= 1 && parentela <= 3;
  return { ok, restano: ok ? Math.max(0, P.lutto.giorniAnno - presi) : 0, entro: addDays(evento, P.lutto.entroGiorni) };
}
/** Orario: media settimanale e straordinario annuo rispetto ai limiti di legge. */
export function orario(mediaSettimanale: number, straordinarioAnno: number) {
  return { oltreMedia: Math.max(0, mediaSettimanale - P.orario.mediaMax), oltreAnno: Math.max(0, straordinarioAnno - P.orario.oreAnnoSenzaCcnl) };
}
export const prescrizione = (ultimo: number) => ({ contrattuale: addMonths(ultimo, 12 * P.prescrizione.contrattuale), illecito: addMonths(ultimo, 12 * P.prescrizione.illecito) });
export { addDays, addMonths, dayNum, fullYears };
