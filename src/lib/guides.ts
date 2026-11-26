import type { PageDef, Group } from './guide-types';
const mods = import.meta.glob<{ default: PageDef[] }>('../content/*.ts', { eager: true });
export const PAGES: PageDef[] = Object.values(mods).flatMap((m) => m.default).sort((a, b) => a.order - b.order);
export const GROUPS: Group[] = ['licenziamento', 'disciplina', 'malattia', 'l104', 'genitori', 'permessi'];
export const pageById = (id: string) => PAGES.find((p) => p.id === id);
