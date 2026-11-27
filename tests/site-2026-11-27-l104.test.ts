// Tour 03 (2026-11-27): la risposta in grande dell'outil l104 dipende dall'orario.
// Fonti lette il 27/11/2026: msg INPS 3114/2018 § 2 (formula, arrotondamento « fino allo 0,50 » per difetto),
// circ. INPS 45/2021 § 4.1 (orizzontale mai ridotto; verticale o misto « superiore al 50% » non ridotto).
import { describe, it, expect } from 'vitest';
import { getSpec } from '../src/lib/mini-specs';

const run = (v: Record<string, number>) => getSpec('l104', 'it').run({ chi: 2, gr: 1, c3: 2, ric: 2, inv: 2, ...v });
const visibile = (id: string, v: Record<string, number>) => !!getSpec('l104', 'it').inputs.find((i) => i.id === id)!.showIf?.(v);

describe('l104: giorni secondo l’orario', () => {
  it('tempo pieno: 3 giorni', () => {
    const o = run({ ora: 1, pct: 0 });
    expect(o.reponse).toBe('Sì: 3 giorni di permesso pagato al mese');
    expect(o.ton).toBe('favorable');
  });
  it('part-time orizzontale: 3 giorni, non ridotti', () => {
    expect(run({ ora: 2, pct: 0 }).reponse).toBe('Sì: 3 giorni di permesso pagato al mese');
  });
  it('part-time verticale al 50%: 3 × 50% = 1,5 → 1 giorno', () => {
    const o = run({ ora: 3, pct: 50 });
    expect(o.reponse).toBe('Sì: 1 giorno di permesso pagato al mese');
    expect(o.head[1]).toContain('1,50');
    expect(o.reponse).not.toContain('3 giorni');
  });
  it('part-time verticale oltre il 50%: 3 giorni', () => {
    expect(run({ ora: 3, pct: 60 }).reponse).toBe('Sì: 3 giorni di permesso pagato al mese');
    expect(run({ ora: 3, pct: 50.5 }).reponse).toBe('Sì: 3 giorni di permesso pagato al mese');
  });
  it('part-time verticale al 40%: 1,2 → 1 giorno; al 20%: 0,6 → 1', () => {
    expect(run({ ora: 3, pct: 40 }).reponse).toContain('1 giorno');
    expect(run({ ora: 3, pct: 20 }).reponse).toContain('1 giorno');
  });
  it('formula a 0 giorni: nessuna cifra, rinvio all’INPS', () => {
    const o = run({ ora: 3, pct: 10 });
    expect(o.reponse).toMatch(/INPS/);
    expect(o.ton).toBe('attention');
  });
  it('verticale senza percentuale: nessuna risposta', () => {
    expect(run({ ora: 3, pct: 0 }).vide).toBe(true);
  });
  it('lavoratore disabile a tempo pieno: giorni o 2 ore; in part-time solo i giorni', () => {
    expect(run({ chi: 1, ora: 1, pct: 0 }).reponse).toBe('Sì: 3 giorni al mese, o 2 ore al giorno');
    expect(run({ chi: 1, ora: 3, pct: 50 }).reponse).toBe('Sì: 1 giorno di permesso pagato al mese');
  });
  it('orario chiesto solo se ci sono permessi, percentuale solo in verticale', () => {
    expect(visibile('ora', { chi: 0 })).toBe(false);
    expect(visibile('ora', { chi: 2, gr: 1, ric: 2 })).toBe(true);
    expect(visibile('ora', { chi: 2, gr: 1, ric: 1 })).toBe(false);
    expect(visibile('pct', { ora: 3 })).toBe(true);
    expect(visibile('pct', { ora: 2 })).toBe(false);
  });
  it('nessun permesso: No', () => {
    const o = run({ ric: 1, ora: 0 });
    expect(o.reponse).toBe('No: niente permessi mensili');
    expect(o.ton).toBe('defavorable');
  });
});
