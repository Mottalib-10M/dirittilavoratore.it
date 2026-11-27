# Portage D5 (2026-11-27) : l'argent d'abord dans `rows`, barème dans `details`.
import sys
p = sys.argv[1]; s = open(p, encoding='utf-8').read()
def R(old, new):
    global s
    assert s.count(old) == 1, old[:100]
    s = s.replace(old, new)
# contestazione : barème des sanctions dans « Dettagli »
R("""          [t('Multa massima', 'Maximum fine'), t(`${D.multaOre} ore di retribuzione base`, `${D.multaOre} hours of basic pay`)],
          [t('Sospensione massima', 'Maximum suspension'), k.gg(D.sospensioneGiorni)],
          [t('Per chiedere il collegio di conciliazione', 'To ask for the conciliation board'), t(`${D.giorniCollegio} giorni dalla sanzione`, `${D.giorniCollegio} days from the sanction`)]],""",
  """          ],""")
R("""        details: v.ter === 1 ? t(`Nel Terziario""", """        details: [[t('Multa massima', 'Maximum fine'), t(`${D.multaOre} ore di retribuzione base`, `${D.multaOre} hours of basic pay`)],
          [t('Sospensione massima', 'Maximum suspension'), k.gg(D.sospensioneGiorni)],
          [t('Per chiedere il collegio di conciliazione', 'To ask for the conciliation board'), t(`${D.giorniCollegio} giorni dalla sanzione`, `${D.giorniCollegio} days from the sanction`)],
          [t('Da sapere', 'Good to know'), v.ter === 1 ? t(`Nel Terziario""")
R("""`After ${D.anniRecidiva} years a sanction no longer counts against you.`),
        sources""", """`After ${D.anniRecidiva} years a sanction no longer counts against you.`)]],
        sources""")
# offerta : barème dans « Dettagli »
R("""        rows: [[t('In mensilità', 'In months of pay'), k.mens(m)], [t('Minimo e massimo', 'Minimum and maximum')""",
  """        rows: [], details: [[t('In mensilità', 'In months of pay'), k.mens(m)], [t('Minimo e massimo', 'Minimum and maximum')""")
# costocausa : soglie dans « Dettagli »
R("""        rows: [[t('Esenzione fino a un reddito di', 'Exempt up to an income of'), formatMoney(c.soglia, 2, lang)],
          [t('Avvocato pagato dallo Stato', 'Lawyer paid by the State'), pat ? t('sì, puoi chiederlo', 'yes, you can apply') : t('no, reddito familiare oltre il limite', 'no, household income over the limit')],
          [t('Limite per il patrocinio a spese dello Stato', 'Income limit for state-funded legal aid'), formatMoney(P.causa.limitePatrocinio, 2, lang)]],""",
  """        rows: [[t('Avvocato pagato dallo Stato', 'Lawyer paid by the State'), pat ? t('sì, puoi chiederlo', 'yes, you can apply') : t('no, reddito familiare oltre il limite', 'no, household income over the limit')]],
        details: [[t('Esenzione fino a un reddito di', 'Exempt up to an income of'), formatMoney(c.soglia, 2, lang)],
          [t('Limite per il patrocinio a spese dello Stato', 'Income limit for state-funded legal aid'), formatMoney(P.causa.limitePatrocinio, 2, lang)]],""")
# visita : l'argent perdu d'abord ; week-end déjà dit dans l'étape suivante
R("""        rows: [[t('Da', 'From'), k.data(v.ini)], [t('Fino a', 'To'), k.data(ultimo)], [t('Sabato, domenica e festivi', 'Saturdays, Sundays and public holidays'), t('compresi', 'included')],
          [t('Indennità INPS che perdi con questa assenza', 'INPS benefit lost with this missed check'), k.eur(perso)]],""",
  """        rows: [[t('Indennità INPS che perdi con questa assenza', 'INPS benefit lost with this missed check'), k.eur(perso)], [t('Da', 'From'), k.data(v.ini)], [t('Fino a', 'To'), k.data(ultimo)]],""")
# parentale : mois restants et seuil dans « Dettagli »
R("""        rows: [[t(`Mesi all’${Pp.pctAlto}% ancora disponibili`""", """        rows: [], details: [[t(`Mesi all’${Pp.pctAlto}% ancora disponibili`""")
# straordinari : majorations du Terziario dans « Dettagli »
R("""          [t('Maggiorazione lorda nel Terziario', 'Gross overtime premium, Terziario agreement'), t(`+${S.fino48}% fino alla 48ª ora, +${S.oltre48}% oltre, +${S.festivo}% nei festivi`, `+${S.fino48}% up to the 48th hour, +${S.oltre48}% beyond, +${S.festivo}% on holidays`)]],""",
  """          ],
        details: [[t('Maggiorazione lorda nel Terziario', 'Gross overtime premium, Terziario agreement'), t(`+${S.fino48}% fino alla 48ª ora, +${S.oltre48}% oltre, +${S.festivo}% nei festivi`, `+${S.fino48}% up to the 48th hour, +${S.oltre48}% beyond, +${S.festivo}% on holidays`)]],""")
open(p, 'w', encoding='utf-8').write(s); print('ok')
