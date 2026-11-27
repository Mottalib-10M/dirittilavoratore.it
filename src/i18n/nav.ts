import { route, type Locale } from './routes';
import { PAGES, pageById, GROUPS } from '../lib/guides';
import type { Group } from '../lib/guide-types';
export interface NavLink { href: string; label: string } export interface NavCategory { label: string; sub?: string; links: NavLink[] }
const CORE: Record<Locale, Record<string, string>> = {
  it: { home: 'Le tue tutele', method: 'Metodo e fonti', about: 'Chi siamo', widget: 'Inserisci lo strumento', contact: 'Contatti', editorial: 'Politica editoriale', privacy: 'Privacy', terms: 'Note legali', cookies: 'Cookie' },
  en: { home: 'Your protections', method: 'Method and sources', about: 'About', widget: 'Embed the tool', contact: 'Contact', editorial: 'Editorial policy', privacy: 'Privacy', terms: 'Legal notice', cookies: 'Cookies' },
};
/** Menu per situazione (§17.9): sei rubriche corte, una riga `sub` ciascuna. */
export const GROUP_LABEL: Record<Locale, Record<Group, [string, string]>> = {
  it: { licenziamento: ['Licenziamento', 'Mi hanno licenziato'], disciplina: ['Disciplina', 'Contestazione o mobbing'], malattia: ['Contratto', 'Dimissioni, malattia, orario'], l104: ['Legge 104', 'Disabilità e assistenza'], genitori: ['Genitori', 'Nascita e figli'], permessi: ['Permessi', 'Matrimonio, lutto, eventi'] },
  en: { licenziamento: ['Dismissal', 'I have been dismissed'], disciplina: ['Discipline', 'Charges or bullying'], malattia: ['Contract', 'Resigning, sick leave, hours'], l104: ['Law 104', 'Disability and care'], genitori: ['Parents', 'Birth and children'], permessi: ['Leave', 'Wedding, bereavement, events'] },
};
export const label = (id: string, lang: Locale) => CORE[lang][id] ?? pageById(id)?.[lang].nav ?? id;
const link = (id: string, lang: Locale): NavLink => ({ href: route(id, lang), label: label(id, lang) });
export const inGroup = (g: Group, lang: Locale) => PAGES.filter((p) => p.group === g).map((p) => link(p.id, lang));
export const navCategories = (lang: Locale): NavCategory[] => GROUPS.map((g) => ({ label: GROUP_LABEL[lang][g][0], sub: GROUP_LABEL[lang][g][1], links: inGroup(g, lang) }));
export const navDirect = (_lang: Locale): NavLink[] => [];
export const footerColumns = (lang: Locale): NavCategory[] => [...navCategories(lang), { label: lang === 'it' ? 'Il sito' : 'Site', links: ['home', 'method', 'about', 'contact', 'editorial', 'widget', 'terms', 'privacy', 'cookies'].map((i) => link(i, lang)) }];
export const popularLinks = (_lang: Locale): NavLink[] => [];
