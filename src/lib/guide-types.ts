/** Una pagina di contenuto = una voce di `src/content/*.ts`, nelle due lingue. */
import type { SourceKey } from './engine/diritti';
export type Lang = 'it' | 'en';
export type Group = 'licenziamento' | 'disciplina' | 'malattia' | 'l104' | 'genitori' | 'permessi';
export interface FAQ { q: string; a: string }
/** Valori già formattati nella lingua della pagina: nessuna cifra scritta a mano nei testi. */
export interface Helpers {
  lang: Lang;
  /** Link interno verso una pagina del sito. */
  a: (id: string, text: string) => string;
  eur: (n: number, decimals?: number) => string;
  num: (n: number, decimals?: number) => string;
  date: (iso: string) => string;
  P: typeof import('./engine/diritti').P;
  M: typeof import('./engine/diritti');
}
export interface PageText {
  slug: string; nav: string; card: string;
  /** 50-60 caratteri, termine-chiave in testa (RECETTE §11). */
  title: string;
  /** 150-160 caratteri. */
  description: string;
  h1: string;
  /** La risposta in una o due righe. */
  intro: (h: Helpers) => string;
  /** Blocco citabile: UN paragrafo di almeno 120 parole (§21). */
  resume: (h: Helpers) => string;
  /** Testo di fondo (HTML), ripiegato sotto lo strumento. */
  body: (h: Helpers) => string;
  faqs: (h: Helpers) => FAQ[];
}
export interface PageDef { id: string; group: Group; order: number; mini: string; related: string[]; sources: SourceKey[]; it: PageText; en: PageText }
