/** Date senza fuso orario: un giorno = il numero di giorni dal 1/1/1970 (UTC). Nessun « oggi »: il primo rendering
 *  non dipende dal giorno della visita (§17.5). */
export const dayNum = (iso: string): number => Math.round(Date.parse(`${iso}T00:00:00Z`) / 86400000);
export const isoOf = (n: number): string => new Date(n * 86400000).toISOString().slice(0, 10);
export const addDays = (n: number, d: number): number => n + d;
/** Calendario comune (c.c. art. 2963): stesso giorno del mese, o l'ultimo se manca. */
export function addMonths(n: number, m: number): number {
  const d = new Date(n * 86400000); const g = d.getUTCDate();
  const t = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + m, 1));
  const fine = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
  return Math.round(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), Math.min(g, fine)) / 86400000);
}
/** 0 = domenica … 6 = sabato. */
export const weekday = (n: number): number => new Date(n * 86400000).getUTCDay();
export const isWeekend = (n: number): boolean => weekday(n) === 0 || weekday(n) === 6;
/** Anni compiuti tra due giorni. */
export function fullYears(from: number, to: number): number {
  let y = 0; while (addMonths(from, (y + 1) * 12) <= to) y++; return y;
}
/** Primo giorno 1 o 16 del mese, dal giorno dato compreso (decorrenza del preavviso nel Terziario). */
export function next1or16(n: number): number {
  let x = n; while (![1, 16].includes(new Date(x * 86400000).getUTCDate())) x++; return x;
}
