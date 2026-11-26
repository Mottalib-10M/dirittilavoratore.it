import { describe, it, expect } from 'vitest';
import * as M from '../src/lib/engine/diritti';
import { dayNum, isoOf, next1or16, addMonths, isWeekend } from '../src/lib/engine/dates';
const d = dayNum;
describe('date', () => {
  it('calendario comune', () => { expect(isoOf(addMonths(d('2026-12-31'), 2))).toBe('2027-02-28'); expect(isoOf(addMonths(d('2027-02-10'), -2))).toBe('2026-12-10'); });
  it('1 o 16', () => { expect(isoOf(next1or16(d('2026-11-02')))).toBe('2026-11-16'); expect(isoOf(next1or16(d('2026-11-16')))).toBe('2026-11-16'); expect(isoOf(next1or16(d('2026-11-17')))).toBe('2026-12-01'); });
  it('fine settimana', () => { expect(isWeekend(d('2026-11-28'))).toBe(true); expect(isWeekend(d('2026-11-27'))).toBe(false); });
});
describe('licenziamento', () => {
  it('regimi e forchette', () => {
    expect(M.indennita(d('2019-03-01'), 25, 7)).toEqual({ regime: 'tc', min: 6, max: 36 });
    expect(M.indennita(d('2019-03-01'), 15, 7)).toEqual({ regime: 'tcPiccola', min: 3, max: 18 });
    expect(M.indennita(d('2015-03-06'), 16, 12)).toEqual({ regime: 'art18', min: 12, max: 24 });
    expect(M.indennita(d('2015-03-07'), 16, 12).regime).toBe('tc');
    expect(M.indennita(d('2010-01-01'), 8, 9)).toEqual({ regime: 'l604', min: 2.5, max: 6 });
    expect(M.indennita(d('2010-01-01'), 8, 11).max).toBe(10);
    expect(M.indennita(d('2000-01-01'), 8, 21).max).toBe(14);
  });
  it('vizi formali e offerta', () => {
    expect(M.formali(25)).toEqual({ min: 2, max: 12 }); expect(M.formali(10)).toEqual({ min: 1, max: 6 });
    expect(M.offerta(7, 25)).toBe(7); expect(M.offerta(1, 25)).toBe(3); expect(M.offerta(40, 25)).toBe(27);
    expect(M.offerta(7, 10)).toBe(3.5); expect(M.offerta(1, 10)).toBe(1.5); expect(M.offerta(40, 10)).toBe(13.5);
  });
  it('60 e 180 giorni, giorno iniziale escluso', () => {
    expect(isoOf(M.ultimoGiorno(d('2026-11-02'), 60))).toBe('2027-01-01');
    expect(isoOf(M.ultimoGiorno(d('2026-11-20'), 180))).toBe('2027-05-19');
  });
  it('procedura disciplinare', () => {
    const x = M.disciplinare(d('2026-10-19'));
    expect(isoOf(x.difeseEntro)).toBe('2026-10-24'); expect(isoOf(x.sanzioneDal)).toBe('2026-10-25'); expect(isoOf(x.terziarioEntro)).toBe('2026-11-08');
    expect(M.viziProcedura({ contestata: true, contestazione: d('2026-10-19'), licenziamento: d('2026-11-02'), motivi: true })).toEqual([]);
    expect(M.viziProcedura({ contestata: true, contestazione: d('2026-10-19'), licenziamento: d('2026-10-24'), motivi: false })).toEqual(['cinqueGiorni', 'motivi']);
    expect(M.viziProcedura({ contestata: false, contestazione: 0, licenziamento: d('2026-11-02'), motivi: true })).toEqual(['contestazione']);
  });
});
describe('costo della causa', () => {
  it('esenzione sotto 3 volte il limite', () => {
    expect(M.contributoUnificato(26000, 12000)).toMatchObject({ esente: true, importo: 0 });
    expect(M.contributoUnificato(40978.92, 12000).esente).toBe(true);
    expect(M.contributoUnificato(41000, 12000)).toMatchObject({ esente: false, importo: 118.5 });
    expect(M.contributoUnificato(41000, 1000).importo).toBe(21.5); expect(M.contributoUnificato(41000, 600000).importo).toBe(843);
    expect(M.patrocinio(13659.64)).toBe(true); expect(M.patrocinio(13659.65)).toBe(false);
  });
});
describe('preavviso e comporto (Terziario)', () => {
  it('tabella art. 254', () => {
    expect(M.preavvisoTerziario(3, 7)).toBe(20); expect(M.preavvisoTerziario(3, 5)).toBe(15); expect(M.preavvisoTerziario(1, 11)).toBe(90); expect(M.preavvisoTerziario(4, 30)).toBe(15);
    expect(M.preavvisoTerziario(1, 11, true)).toBe(120);
  });
  it('decorrenza e fine', () => { const x = M.finePreavviso(d('2026-11-02'), 20, true); expect(isoOf(x.inizio)).toBe('2026-11-16'); expect(isoOf(x.fine)).toBe('2026-12-05'); });
  it('comporto', () => { expect(M.comporto(180, 150, d('2026-11-09'))).toEqual({ restano: 30, ultimo: d('2026-12-08') }); expect(M.comporto(180, 200, d('2026-11-09')).ultimo).toBeNull(); });
});
describe('malattia e 104', () => {
  it('assenza alla visita', () => {
    const g = 2000 / 30;
    expect(M.perditaVisita(2000, 7, 1)).toBeCloseTo(g * 0.5 * 4, 6);   // giorni 4-7 al 50 %
    expect(M.perditaVisita(2000, 30, 1)).toBeCloseTo(g * 0.5 * 7, 6);  // giorni 4-10
    expect(M.perditaVisita(2000, 30, 3)).toBeCloseTo(g * 0.5 * 17 + g * 0.6666 * 10, 6);
    expect(M.perditaVisita(2000, 30, 2)).toBeCloseTo(g * 0.5 * 7 + (g * 0.5 * 10 + g * 0.6666 * 10) / 2, 6);
  });
  it('esempi INPS, messaggio 3114/2018', () => {
    expect(M.permessi104({ tipo: 3, ore: 18, orePieno: 38, giorniPieno: 5 }).giorni).toBe(1);
    // (22/40) × 3 = 1,65 → 2 nel messaggio del 2018 ; dal 2021 il 55 % dà i 3 giorni interi (circolare 45/2021)
    expect(M.permessi104({ tipo: 3, ore: 22, orePieno: 40, giorniPieno: 5 }).giorni).toBe(3);
    expect(M.permessi104({ tipo: 3, ore: 20, orePieno: 40, giorniPieno: 5 }).giorni).toBe(1); // 1,50 : frazione fino a 0,50 → unità inferiore
    expect(M.permessi104({ tipo: 3, ore: 19, orePieno: 36, giorniPieno: 5 }).giorni).toBe(3); // 52,8 %
    expect(M.permessi104({ tipo: 3, ore: 18, orePieno: 35, giorniPieno: 5 }).giorni).toBe(3); // 51,4 %
    expect(M.permessi104({ tipo: 3, ore: 18, orePieno: 38, giorniPieno: 3 }).oreMese).toBe(18);
    expect(M.permessi104({ tipo: 2, ore: 22, orePieno: 40, giorniPieno: 5 }).oreMese).toBeCloseTo(13.2, 6);
  });
  it('circolare 45/2021 e tempo pieno', () => {
    expect(M.permessi104({ tipo: 3, ore: 21, orePieno: 40, giorniPieno: 5 }).giorni).toBe(3);
    expect(M.permessi104({ tipo: 2, ore: 20, orePieno: 40, giorniPieno: 5 }).giorni).toBe(3);
    expect(M.permessi104({ tipo: 1, ore: 40, orePieno: 40, giorniPieno: 5 })).toEqual({ giorni: 3, oreMese: 24 });
  });
  it('tetto di due anni', () => { expect(M.residuoDueAnni(100, 30)).toEqual({ restano: 600, mesi: 20, giorni: 0 }); expect(M.residuoDueAnni(700, 100).restano).toBe(0); });
});
describe('genitori', () => {
  it('maternità', () => {
    expect(M.maternita(d('2027-02-10'), 2)).toEqual({ inizio: d('2026-12-10'), fine: d('2027-05-10') });
    expect(M.maternita(d('2027-02-10'), 0)).toEqual({ inizio: d('2027-02-10'), fine: d('2027-07-10') });
  });
  it('paternità', () => { expect(M.paternita(d('2027-02-10'), true)).toEqual({ giorni: 20, dal: d('2026-12-10'), al: d('2027-07-10') }); });
  it('mesi residui', () => {
    expect(M.parentaleResiduo(0, 0, false)).toEqual({ madre: 6, padre: 6, coppia: 10 });
    expect(M.parentaleResiduo(6, 3, false)).toEqual({ madre: 0, padre: 2, coppia: 2 });
    expect(M.parentaleResiduo(4, 0, true).madre).toBe(7);
  });
  it('percentuale del mese', () => {
    expect(M.parentalePct({ eta: 4, mesi80: 0, mesiIndennizzati: 0, reddito: 26000 })).toBe(80);
    expect(M.parentalePct({ eta: 4, mesi80: 3, mesiIndennizzati: 3, reddito: 26000 })).toBe(30);
    expect(M.parentalePct({ eta: 7, mesi80: 0, mesiIndennizzati: 0, reddito: 26000 })).toBe(30);
    expect(M.parentalePct({ eta: 7, mesi80: 0, mesiIndennizzati: 9, reddito: 26000 })).toBe(0);
    expect(M.parentalePct({ eta: 7, mesi80: 0, mesiIndennizzati: 9, reddito: 19000 })).toBe(30);
    expect(M.parentalePct({ eta: 14, mesi80: 0, mesiIndennizzati: 0, reddito: 0 })).toBe(0);
    expect(M.sogliaRedditoParentale()).toBeCloseTo(19885.125, 3);
  });
  it('figlio malato e lutto', () => {
    expect(M.figlioMalato(2, 50)).toBe(Infinity); expect(M.figlioMalato(4, 3)).toBe(7); expect(M.figlioMalato(14, 0)).toBe(0);
    expect(M.lutto(2, 1, d('2026-11-16'))).toEqual({ ok: true, restano: 2, entro: d('2026-11-23') }); expect(M.lutto(4, 0, 0).ok).toBe(false);
  });
});
describe('orario e prescrizione', () => {
  it('limiti', () => { expect(M.orario(50, 260)).toEqual({ oltreMedia: 2, oltreAnno: 10 }); expect(M.orario(44, 100)).toEqual({ oltreMedia: 0, oltreAnno: 0 }); });
  it('prescrizione', () => { expect(isoOf(M.prescrizione(d('2026-10-30')).contrattuale)).toBe('2036-10-30'); });
});
