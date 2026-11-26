/** Date in parole, nella lingua della pagina (fuso UTC: stesso testo al build e nel browser). */
const loc = (lang?: string) => (lang === 'en' ? 'en-GB' : 'it-IT');
export const dataLunga = (n: number, lang?: string): string => new Intl.DateTimeFormat(loc(lang), { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(n * 86400000);
export const dataBreve = (n: number, lang?: string): string => new Intl.DateTimeFormat(loc(lang), { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(n * 86400000);
