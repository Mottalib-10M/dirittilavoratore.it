# Portage D/D3/D4 (2026-11-27) : étape suivante, réponse, exemples propres à chaque outil, dates d'exemple, mémoire.
import sys
p = sys.argv[1]
s = open(p, encoding='utf-8').read()
def R(old, new, n=1):
    global s
    c = s.count(old)
    assert c == n, (c, old[:120])
    s = s.replace(old, new)

# kit : liens, date courte, date d'exemple depuis aujourd'hui
R("  return { t, num, eur, mens, gg, data, fine, siNo, ret, dip, assunto, dataIn, regimeNome };",
  "  const lk = (it: string, en: string) => (lang === 'en' ? `/en/${en}/` : `/it/${it}/`);\n"
  "  const breve = (n: number) => dataBreve(n, lang);\n"
  "  /** Data di esempio contata da oggi (mai una data fissa già passata). */\n"
  "  const oggiMeno = (joursAvant: number): Partial<MiniInput> => ({ dateExemple: { joursAvant, partie: 'jours' } });\n"
  "  const termine = () => lk('termine-impugnazione-licenziamento', 'dismissal-challenge-deadline');\n"
  "  return { t, num, eur, mens, gg, data, fine, siNo, ret, dip, assunto, dataIn, regimeNome, lk, breve, oggiMeno, termine };")
# Date de la lettre, de la contestation, du Terziario : mêmes clés de mémoire partout
R("const ESEMPIO = (lang: string) => P.exemple.description[lang === 'en' ? 'en' : 'it'];\n", "")
G60 = "${P.impugnazione.giorniStragiudiziale}"
G180 = "${P.impugnazione.giorniDeposito}"
LETTERA = "{ remember: 'dl-lettera', ...k.oggiMeno(25) }"

# 0. tutele
R("cta: t('Calcola le mensilità in gioco', 'Work out the months of pay at stake'), exemple: ESEMPIO(lang),",
  "cta: t('Calcola le mensilità in gioco', 'Work out the months of pay at stake'),\n"
  "    exemple: (v) => t(`Esempio: assunto il ${k.breve(v.ass)}, azienda di ${k.num(v.dip)} dipendenti.`, `Example: hired on ${k.breve(v.ass)}, a firm with ${k.num(v.dip)} employees.`),\n"
  f"    ensuite: {{ texte: t(`Se ti hanno licenziato, hai {G60} giorni dalla lettera per contestarlo per iscritto: calcola il tuo ultimo giorno.`, `If you have been dismissed, you have {G60} days from the letter to challenge it in writing: work out your last day.`), lien: [t('Calcola la scadenza →', 'Work out the deadline →'), k.termine()] }},")

# 1. licenziamento : condition sous la fourchette, barème dans « Dettagli »
R("title: t('Quante mensilità se il licenziamento è illegittimo', 'Months of pay if the dismissal is unlawful'), cta: '', exemple: ESEMPIO(lang),\n    inputs: [k.assunto(), k.dataIn('lic', t('Data del licenziamento', 'Date of dismissal'), E.lettera), k.dip(), k.ret()],",
  "title: t('Quante mensilità se il licenziamento è illegittimo', 'Months of pay if the dismissal is unlawful'), cta: '',\n"
  "    exemple: (v) => t(`Esempio: assunto il ${k.breve(v.ass)}, licenziato il ${k.breve(v.lic)}, azienda di ${k.num(v.dip)} dipendenti, ${k.eur(v.ret)} lordi al mese.`, `Example: hired on ${k.breve(v.ass)}, dismissed on ${k.breve(v.lic)}, a firm with ${k.num(v.dip)} employees, ${k.eur(v.ret)} gross a month.`),\n"
  f"    ensuite: {{ texte: t(`Contesta il licenziamento per iscritto entro {G60} giorni dalla lettera, poi deposita il ricorso al giudice entro {G180} giorni: calcola le due date.`, `Challenge the dismissal in writing within {G60} days of the letter, then file your claim in court within {G180} days: work out both dates.`), lien: [t('Calcola le scadenze →', 'Work out the deadlines →'), k.termine()] }},\n"
  f"    inputs: [k.assunto(), k.dataIn('lic', t('Data del licenziamento', 'Date of dismissal'), E.lettera, {LETTERA}), k.dip(), k.ret()],")
R("""      return { head: [t('Indennità possibile', 'Possible compensation'), `${k.eur(x.min * v.ret)} – ${k.eur(x.max * v.ret)}`],
        rows: [[t('Regime', 'Rules'), k.regimeNome(x.regime)], [t('In mensilità', 'In months of pay'), t(`da ${k.mens(x.min)} a ${k.mens(x.max)}`, `${k.num(x.min, x.min % 1 ? 1 : 0)} to ${k.mens(x.max)}`)], [t('Anni di servizio compiuti', 'Full years of service'), k.num(anni)],
          ...(tc ? [[t('Solo vizio di forma o di procedura', 'Formal or procedural defect only'), `${k.eur(f.min * v.ret)} – ${k.eur(f.max * v.ret)}`] as [string, string]] : [])],
        note: t('Tra il minimo e il massimo decide il giudice: anzianità, dimensioni dell’azienda, comportamento delle parti. La base è l’ultima retribuzione di riferimento, non il netto.', 'The judge sets the figure between the minimum and the maximum: length of service, size of the firm, conduct of both sides. The base is your last reference pay, not take-home pay.'),
        details: x.regime === 'l604' ?""",
  f"""      return {{ head: [t('Indennità possibile', 'Possible compensation'), `${{k.eur(x.min * v.ret)}} – ${{k.eur(x.max * v.ret)}}`],
        alert: t(`Solo se contesti il licenziamento entro {G60} giorni dalla lettera e il giudice ti dà ragione: è lui a fissare la cifra tra minimo e massimo.`, `Only if you challenge the dismissal within {G60} days of the letter and the judge finds in your favour: the judge sets the figure between the minimum and the maximum.`),
        rows: tc ? [[t('Se manca solo la forma o la procedura', 'If only the form or procedure is wrong'), `${{k.eur(f.min * v.ret)}} – ${{k.eur(f.max * v.ret)}}`]] : [],
        note: t('Il giudice guarda anzianità, dimensioni dell’azienda e comportamento delle parti. La base è l’ultima retribuzione di riferimento, lorda.', 'The judge weighs length of service, size of the firm and conduct of both sides. The base is your last reference pay, gross.'),
        details: [[t('Regime', 'Rules'), k.regimeNome(x.regime)], [t('In mensilità', 'In months of pay'), t(`da ${{k.mens(x.min)}} a ${{k.mens(x.max)}}`, `${{k.num(x.min, x.min % 1 ? 1 : 0)}} to ${{k.mens(x.max)}}`)], [t('Anni di servizio compiuti', 'Full years of service'), k.num(anni)], [t('Da sapere', 'Good to know'), x.regime === 'l604' ?""")
R("""`If the alleged fact did not happen, the judge orders reinstatement, with compensation of up to ${P.licenziamento.tc.reintegroMax} months of pay${x.regime === 'tcPiccola' ? ' (a rule that does not apply to small firms)' : ''}.`),
        sources: src.lic(t) }; } }; },""",
  """`If the alleged fact did not happen, the judge orders reinstatement, with compensation of up to ${P.licenziamento.tc.reintegroMax} months of pay${x.regime === 'tcPiccola' ? ' (a rule that does not apply to small firms)' : ''}.`)]],
        sources: src.lic(t) }; } }; },""")

# 2. giustacausa : étape selon les vices trouvés
R("title: t('La procedura del licenziamento disciplinare è regolare?', 'Was the disciplinary dismissal procedure followed?'), cta: '', exemple: ESEMPIO(lang),",
  "title: t('La procedura del licenziamento disciplinare è regolare?', 'Was the disciplinary dismissal procedure followed?'), cta: '',\n"
  "    exemple: (v) => t(`Esempio: contestazione ricevuta il ${k.breve(v.dc)}, licenziamento ricevuto il ${k.breve(v.dl)}.`, `Example: charge received on ${k.breve(v.dc)}, dismissal received on ${k.breve(v.dl)}.`),\n"
  f"    ensuite: {{ texte: t(`Contesta il licenziamento per iscritto entro {G60} giorni dalla lettera.`, `Challenge the dismissal in writing within {G60} days of the letter.`), lien: [t('Calcola la scadenza →', 'Work out the deadline →'), k.termine()] }},")
R("k.dataIn('dc', t('Giorno in cui hai ricevuto la contestazione', 'Day you received the charge'), E.contestazione, { showIf: (v) => v.con === 1 }),\n      k.dataIn('dl', t('Giorno in cui hai ricevuto il licenziamento', 'Day you received the dismissal'), E.lettera),",
  f"k.dataIn('dc', t('Giorno in cui hai ricevuto la contestazione', 'Day you received the charge'), E.contestazione, {{ showIf: (v) => v.con === 1, remember: 'dl-contestazione', ...k.oggiMeno(39) }}),\n      k.dataIn('dl', t('Giorno in cui hai ricevuto il licenziamento', 'Day you received the dismissal'), E.lettera, {LETTERA}),")
R("""          ...(vizi.length ? [[t('Indennità per solo vizio formale (assunti dal 7 marzo 2015)', 'Compensation for a formal defect only (hired from 7 March 2015)'), `${k.eur(f.min * v.ret)} – ${k.eur(f.max * v.ret)}`] as [string, string]] : [])],""",
  f"""          ...(vizi.length ? [[t('Indennità per solo vizio formale (assunti dal 7 marzo 2015)', 'Compensation for a formal defect only (hired from 7 March 2015)'), `${{k.eur(f.min * v.ret)}} – ${{k.eur(f.max * v.ret)}}`] as [string, string]] : [])],
        ensuite: vizi.length ? {{ texte: t(`Contesta il licenziamento per iscritto entro {G60} giorni dalla lettera e indica questi vizi.`, `Challenge the dismissal in writing within {G60} days of the letter and name these defects.`), lien: [t('Calcola la scadenza →', 'Work out the deadline →'), k.termine()] }}
          : {{ texte: t(`La forma è rispettata. Se pensi che la giusta causa non esista, contesta comunque entro {G60} giorni dalla lettera.`, `The form was followed. If you think there was no just cause, still challenge it within {G60} days of the letter.`), lien: [t('Calcola la scadenza →', 'Work out the deadline →'), k.termine()] }},""")

# 3. offerta
R("title: t('L’offerta di conciliazione prevista dalla legge', 'The settlement offer set by law'), cta: '', exemple: ESEMPIO(lang),",
  "title: t('L’offerta di conciliazione prevista dalla legge', 'The settlement offer set by law'), cta: '',\n"
  "    exemple: (v) => t(`Esempio: ${k.num(v.anni, v.anni % 1 ? 1 : 0)} anni di servizio, ${k.eur(v.ret)} lordi al mese, azienda di ${k.num(v.dip)} dipendenti.`, `Example: ${k.num(v.anni, v.anni % 1 ? 1 : 0)} years of service, ${k.eur(v.ret)} gross a month, a firm with ${k.num(v.dip)} employees.`),\n"
  f"    ensuite: {{ texte: t(`Accettare l’offerta chiude ogni causa sul licenziamento: prima di firmare confrontala con l’indennità che il giudice potrebbe darti.`, `Accepting the offer ends any claim about the dismissal: before signing, compare it with what a judge could award you.`), lien: [t('Calcola l’indennità →', 'Work out the compensation →'), k.lk('licenziamento', 'dismissal')] }},")

# 4. costocausa
R("title: t('Quanto costa iniziare la causa', 'What it costs to start the case'), cta: '', exemple: ESEMPIO(lang),",
  "title: t('Quanto costa iniziare la causa', 'What it costs to start the case'), cta: '',\n"
  "    exemple: (v) => t(`Esempio: reddito imponibile di ${k.eur(v.red)} all’anno, causa del valore di ${k.eur(v.val)}.`, `Example: taxable income of ${k.eur(v.red)} a year, a claim worth ${k.eur(v.val)}.`),\n"
  "    ensuite: { texte: t('Chiedi all’avvocato un preventivo scritto prima di depositare il ricorso: il suo compenso si aggiunge al contributo.', 'Ask the lawyer for a written quote before filing: their fee comes on top of the court fee.') },")
R("""        note: t('Il compenso dell’avvocato non è fissato dalla legge e si aggiunge: chiedi un preventivo scritto. Sindacati e patronati assistono spesso gli iscritti.', 'The lawyer’s fee is not set by law and comes on top: ask for a written quote. Unions often assist their members.'),""",
  """        note: t('Il compenso dell’avvocato non è fissato dalla legge. Sindacati e patronati assistono spesso gli iscritti.', 'The lawyer’s fee is not set by law. Unions often assist their members.'),
        ensuite: pat ? { texte: t('Il reddito di famiglia è sotto il limite: puoi chiedere l’avvocato pagato dallo Stato. Dillo all’avvocato al primo incontro.', 'Household income is under the limit: you can ask for a state-paid lawyer. Say so at your first meeting with the lawyer.') } : undefined,""")

# 5. termine : date du recours conditionnelle, mots courants
R("""title: t('Entro che giorno impugnare e fare ricorso', 'Your last day to challenge and to file'), cta: '', exemple: ESEMPIO(lang),
    inputs: [k.dataIn('ric', t('Giorno in cui hai ricevuto il licenziamento', 'Day you received the dismissal'), E.lettera, { help: t('O i motivi, se sono arrivati dopo.', 'Or the reasons, if they came later.') }),""",
  f"""title: t('Entro che giorno impugnare e fare ricorso', 'Your last day to challenge and to file'), cta: '',
    exemple: (v) => t(`Esempio: licenziamento ricevuto il ${{k.breve(v.ric)}}, contestazione non ancora spedita.`, `Example: dismissal received on ${{k.breve(v.ric)}}, challenge not sent yet.`),
    ensuite: {{ texte: t(`Spedisci con raccomandata o PEC una lettera in cui dici che contesti il licenziamento, entro {G60} giorni, e conserva la ricevuta.`, `Send a letter by registered post or certified email saying you challenge the dismissal, within {G60} days, and keep the receipt.`) }},
    inputs: [k.dataIn('ric', t('Giorno in cui hai ricevuto il licenziamento', 'Day you received the dismissal'), E.lettera, {{ remember: 'dl-lettera', ...k.oggiMeno(25), help: t('Se i motivi ti sono arrivati con una seconda lettera, metti la data di quella.', 'If the reasons came in a second letter, enter the date of that one.') }}),""")
R("k.dataIn('imp', t('Giorno in cui l’hai spedita', 'Day you sent it'), E.impugnazione, { showIf: (v) => v.fatto === 1 })],",
  "k.dataIn('imp', t('Giorno in cui l’hai spedita', 'Day you sent it'), E.impugnazione, { showIf: (v) => v.fatto === 1, ...k.oggiMeno(7) })],")
R("""      return { head: [t('Ultimo giorno per impugnare per iscritto', 'Last day to challenge in writing'), k.data(u60)], alert: k.fine(u60),
        rows: [[t('Ultimo giorno per depositare il ricorso', 'Last day to file the court claim'), k.data(u180)],
          [t('Contati', 'Counted from'), v.fatto === 1 ? t('dalla spedizione della tua impugnazione', 'the day you sent your challenge') : t('dall’ultimo giorno utile per impugnare (se spedisci prima, anche questo termine si accorcia)', 'the last day to challenge (send earlier and this deadline moves earlier too)')],
          [t('Se chiedi la conciliazione e viene rifiutata', 'If you ask for conciliation and it is refused'), t(`${I.giorniDopoRifiuto} giorni dal rifiuto per il ricorso`, `${I.giorniDopoRifiuto} days from the refusal to file`)]],
        note: t('Il giorno della ricezione non si conta. Agosto non sospende questi termini. Spedisci con raccomandata o PEC e conserva la prova della data.', 'The day of receipt is not counted. August does not suspend these deadlines. Send by registered post or certified email and keep proof of the date.'),""",
  """      return { head: [t('Ultimo giorno per contestare il licenziamento per iscritto (impugnazione)', 'Last day to challenge the dismissal in writing'), k.data(u60)], alert: k.fine(u60),
        rows: [[v.fatto === 1 ? t('Ultimo giorno per il ricorso al giudice', 'Last day to file your court claim') : t(`Ultimo giorno per il ricorso al giudice, se spedisci la contestazione il ${k.breve(u60)}`, `Last day to file your court claim, if you send the challenge on ${k.breve(u60)}`), k.data(u180)],
          [t('Se chiedi la conciliazione e viene rifiutata', 'If you ask for conciliation and it is refused'), t(`${I.giorniDopoRifiuto} giorni dal rifiuto per il ricorso`, `${I.giorniDopoRifiuto} days from the refusal to file`)]],
        note: v.fatto === 1 ? t('Il giorno della ricezione non si conta. Agosto non sospende questi termini.', 'The day of receipt is not counted. August does not suspend these deadlines.')
          : t(`Se spedisci prima, i ${I.giorniDeposito} giorni per il ricorso partono dal giorno in cui spedisci. Il giorno della ricezione non si conta. Agosto non sospende questi termini.`, `If you send it earlier, the ${I.giorniDeposito} days to file start from the day you send it. The day of receipt is not counted. August does not suspend these deadlines.`),
        ensuite: v.fatto === 1 ? { texte: t(`Entro il ${k.breve(u180)} deposita il ricorso al tribunale (giudice del lavoro), oppure comunica all’azienda la richiesta di conciliazione.`, `By ${k.breve(u180)} file your claim with the labour court, or send the firm a request for conciliation.`), lien: [t('Quanto costa la causa →', 'What the case costs →'), k.lk('impugnazione-licenziamento', 'challenging-a-dismissal')] }
          : { texte: t(`Entro il ${k.breve(u60)} spedisci con raccomandata o PEC una lettera in cui dici che contesti il licenziamento, e conserva la ricevuta.`, `By ${k.breve(u60)} send a letter by registered post or certified email saying you challenge the dismissal, and keep the receipt.`) },""")

# 6. contestazione
R("title: t('Fino a quando puoi difenderti', 'How long you have to respond'), cta: '', exemple: ESEMPIO(lang),\n    inputs: [k.dataIn('dc', t('Giorno in cui hai ricevuto la contestazione', 'Day you received the charge'), E.contestazione),\n      k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1)],",
  "title: t('Fino a quando puoi difenderti', 'How long you have to respond'), cta: '',\n"
  "    exemple: (v) => t(`Esempio: contestazione ricevuta il ${k.breve(v.dc)}, contratto del Terziario.`, `Example: charge received on ${k.breve(v.dc)}, Terziario agreement.`),\n"
  "    ensuite: { texte: t('Rispondi per iscritto o chiedi di essere sentito, anche con un rappresentante sindacale, entro l’ultimo giorno.', 'Answer in writing or ask to be heard, with a union representative if you wish, by the last day.') },\n"
  "    inputs: [k.dataIn('dc', t('Giorno in cui hai ricevuto la contestazione', 'Day you received the charge'), E.contestazione, { remember: 'dl-contestazione', ...k.oggiMeno(39) }),\n"
  "      k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1, { remember: 'dl-ter' })],")
R("""        note: t('Puoi rispondere per iscritto o chiedere di essere sentito, anche con un rappresentante sindacale. Il contratto collettivo può darti più di cinque giorni: controllalo.', 'You can answer in writing or ask to be heard, with a union representative if you wish. Your collective agreement may give you more than five days: check it.'),""",
  """        note: t('Il contratto collettivo può darti più di cinque giorni: controllalo.', 'Your collective agreement may give you more than five days: check it.'),
        ensuite: { texte: t(`Entro il ${k.breve(d.difeseEntro)} rispondi per iscritto o chiedi di essere sentito, anche con un rappresentante sindacale.`, `By ${k.breve(d.difeseEntro)} answer in writing or ask to be heard, with a union representative if you wish.`) },""")

# 7. mobbing
R("title: t('Cosa hai in mano, e fino a quando puoi agire', 'What you have in hand, and how long you have'), cta: '', exemple: ESEMPIO(lang),",
  "title: t('Cosa hai in mano, e fino a quando puoi agire', 'What you have in hand, and how long you have'), cta: '',\n"
  "    exemple: (v) => t(`Esempio: ultimo episodio il ${k.breve(v.ult)}, nessuna prova ancora raccolta.`, `Example: last episode on ${k.breve(v.ult)}, no evidence gathered yet.`),\n"
  "    ensuite: { texte: t('Raccogli prima le prove scritte e datate, poi falle leggere a un sindacato o a un avvocato.', 'Gather written, dated evidence first, then have a union or a lawyer read it.') },")
R("k.dataIn('ult', t('Data dell’ultimo episodio', 'Date of the last episode'), E.ultimoEpisodio)],",
  "k.dataIn('ult', t('Data dell’ultimo episodio', 'Date of the last episode'), E.ultimoEpisodio, k.oggiMeno(28))],")
R("""          [t('Azione per fatto illecito, entro', 'Claim in tort, by'), dataBreve(p.illecito, lang)]],""",
  """          [t('Azione per fatto illecito, entro', 'Claim in tort, by'), dataBreve(p.illecito, lang)]],
        ensuite: n < 3 ? { texte: t(`Prima di agire raccogli ${manca}: poi fai leggere le prove a un sindacato o a un avvocato.`, `Before acting, gather ${manca}: then have a union or a lawyer read the evidence.`) }
          : { texte: t(`Porta le tre prove a un sindacato o a un avvocato: l’azione contro il datore si prescrive il ${dataBreve(p.contrattuale, lang)}.`, `Take the three pieces of evidence to a union or a lawyer: the claim against the employer is time-barred on ${dataBreve(p.contrattuale, lang)}.`) },""")

# 8. preavviso : démission en ligne dans l'étape suivante (d.lgs. 151/2015 art. 26, relu le 27/11)
R("title: t('Quanti giorni di preavviso devi dare', 'How many days of notice you must give'), cta: '', exemple: ESEMPIO(lang),\n    inputs: [k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1),",
  "title: t('Quanti giorni di preavviso devi dare', 'How many days of notice you must give'), cta: '',\n"
  "    exemple: (v) => (v.ter === 1 ? t(`Esempio: Terziario, IV livello, ${k.num(v.anni)} anni di servizio, ${k.eur(v.ret)} lordi al mese.`, `Example: Terziario, level IV, ${k.num(v.anni)} years of service, ${k.eur(v.ret)} gross a month.`) : t(`Esempio: ${k.num(v.gg)} giorni di preavviso, ${k.eur(v.ret)} lordi al mese.`, `Example: ${k.num(v.gg)} days of notice, ${k.eur(v.ret)} gross a month.`)),\n"
  "    ensuite: { texte: t('Le dimissioni valgono solo se le invii con il modulo online del Ministero del lavoro (lavoro.gov.it), da solo o tramite patronato, sindacato o consulente del lavoro. Entro 7 giorni dall’invio puoi revocarle.', 'Your resignation is only valid if you send it with the Ministry of Labour’s online form (lavoro.gov.it), yourself or through a patronato, a union or a labour consultant. You can withdraw it within 7 days of sending.') },\n"
  "    inputs: [k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1, { remember: 'dl-ter' }),")
R("k.dataIn('com', t('Giorno in cui l’azienda riceve le dimissioni', 'Day the firm receives your resignation'), E.lettera), k.ret({ avance: true })],",
  "k.dataIn('com', t('Giorno in cui l’azienda riceve le dimissioni', 'Day the firm receives your resignation'), E.lettera, k.oggiMeno(0)), k.ret({ avance: true })],")
R("""        rows: [[t('Il preavviso parte', 'Notice starts'), k.data(f.inizio)], [t('Ultimo giorno di lavoro', 'Last working day'), k.data(f.fine)],""",
  """        rows: [[v.ter === 1 ? t('Il preavviso parte (nel Terziario il 1° o il 16 del mese)', 'Notice starts (Terziario: the 1st or the 16th)') : t('Il preavviso parte', 'Notice starts'), k.data(f.inizio)], [t('Ultimo giorno di lavoro', 'Last working day'), k.data(f.fine)],""")
R("""        note: v.ter === 1 ? t('Nel Terziario il preavviso decorre dal 1° o dal 16 del mese. Se lo chiedi, l’azienda può rinunciarvi e chiudere subito.', 'Under the Terziario agreement notice runs from the 1st or the 16th of the month. If you ask, the firm may waive it and end the job at once.')""",
  """        note: v.ter === 1 ? t('I giorni prima del 1° o del 16 si lavorano normalmente. Se lo chiedi, l’azienda può rinunciare al preavviso e chiudere subito.', 'The days before the 1st or the 16th are worked as normal. If you ask, the firm may waive notice and end the job at once.')""")
R(""" senza i ratei di tredicesima e quattordicesima. Le dimissioni si presentano con la procedura telematica del Ministero del lavoro.', 'The amount withheld is a gross estimate (monthly pay divided by 30, times the notice days), without the accrued 13th and 14th month. Resignations are filed through the Ministry of Labour’s online procedure.'),""",
  """ senza i ratei di tredicesima e quattordicesima.', 'The amount withheld is a gross estimate (monthly pay divided by 30, times the notice days), without the accrued 13th and 14th month.'),""")
R("""        sources: t('C.c. art. 2118; CCNL Terziario (Confcommercio) art. 254.', 'Civil Code art. 2118; Terziario agreement (Confcommercio) art. 254.') }; } }; },""",
  """        sources: t('C.c. art. 2118; CCNL Terziario (Confcommercio) art. 254; d.lgs. 151/2015 art. 26 (dimissioni online), letto su normattiva.it il 27 novembre 2026.', 'Civil Code art. 2118; Terziario agreement (Confcommercio) art. 254; Legislative Decree 151/2015 art. 26 (online resignation), read on normattiva.it on 27 November 2026.') }; } }; },""")

# 9. comporto
R("title: t('Quanti giorni di malattia ti restano', 'How many sick days you have left'), cta: '', exemple: ESEMPIO(lang),\n    inputs: [k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1),",
  "title: t('Quanti giorni di malattia ti restano', 'How many sick days you have left'), cta: '',\n"
  "    exemple: (v) => t(`Esempio: ${k.num(v.fatti)} giorni di malattia già fatti, malattia iniziata il ${k.breve(v.ini)}.`, `Example: ${k.num(v.fatti)} sick days already taken, illness started on ${k.breve(v.ini)}.`),\n"
  "    ensuite: { texte: t('Cerca nel tuo contratto collettivo, alla voce « comporto », come si contano i giorni e se puoi chiedere un’aspettativa.', 'Look under “comporto” in your collective agreement to see how the days are counted and whether you can ask for unpaid leave.') },\n"
  "    inputs: [k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1, { remember: 'dl-ter' }),")
R("k.dataIn('ini', t('Primo giorno della malattia in corso', 'First day of the current illness'), E.certificato)],",
  "k.dataIn('ini', t('Primo giorno della malattia in corso', 'First day of the current illness'), E.certificato, k.oggiMeno(18))],")
R("""        note: v.ter === 1 ? t('Nel Terziario il limite vale « in un anno solare ». L’aspettativa va chiesta con raccomandata prima del 180° giorno.', 'Under the Terziario agreement the limit applies “in a calendar year”. Unpaid leave must be requested by registered letter before the 180th day.')""",
  """        ensuite: v.ter === 1 ? { texte: t(`Se rischi di superare il limite, chiedi l’aspettativa non retribuita con raccomandata prima del ${T.comporto}° giorno.`, `If you may go over the limit, request unpaid leave by registered letter before day ${T.comporto}.`) } : undefined,
        note: v.ter === 1 ? t('Nel Terziario il limite vale « in un anno solare ».', 'Under the Terziario agreement the limit applies “in a calendar year”.')""")

# 10. visita
R("title: t('Quando devi essere a casa, e cosa perdi se manchi', 'When to be home, and what you lose if you are out'), cta: '', exemple: ESEMPIO(lang),\n    inputs: [k.dataIn('ini', t('Primo giorno del certificato', 'First day on the certificate'), E.certificato),",
  "title: t('Quando devi essere a casa, e cosa perdi se manchi', 'When to be home, and what you lose if you are out'), cta: '',\n"
  "    exemple: (v) => t(`Esempio: certificato di ${k.num(v.gg)} giorni dal ${k.breve(v.ini)}, ${k.eur(v.ret)} lordi al mese.`, `Example: a ${k.num(v.gg)}-day certificate from ${k.breve(v.ini)}, ${k.eur(v.ret)} gross a month.`),\n"
  "    ensuite: { texte: t(`Resta a casa nelle fasce ${fasce} per tutti i giorni del certificato, anche sabato, domenica e festivi.`, `Stay home during ${fasce} on every day of the certificate, weekends and holidays included.`) },\n"
  "    inputs: [k.dataIn('ini', t('Primo giorno del certificato', 'First day on the certificate'), E.certificato, k.oggiMeno(18)),")
R("""          [t('Indennità INPS che perdi con questa assenza', 'INPS benefit lost with this missed check'), k.eur(perso)]],""",
  """          [t('Indennità INPS che perdi con questa assenza', 'INPS benefit lost with this missed check'), k.eur(perso)]],
        ensuite: { texte: t(`Fino al ${k.breve(ultimo)} resta a casa nelle fasce ${fasce}, anche sabato, domenica e festivi.`, `Until ${k.breve(ultimo)} stay home during ${fasce}, weekends and holidays included.`) },""")

# 11. l104 : la réponse en gros, « meno se sei part-time », étape selon la réponse
R("""      return { verdict: true, head: [t(`${P.l104.giorniMese} giorni di permesso pagato al mese`, `${P.l104.giorniMese} paid days of leave a month`), perm ? si : no],
        rows: [[t(`In alternativa, ${P.l104.oreGiorno} ore al giorno`, `Or ${P.l104.oreGiorno} hours a day instead`), io ? si : t('no: solo per chi ha la disabilità', 'no: only for the disabled worker')],
          [t('Priorità per il lavoro agile', 'Priority for remote working'), perm ? si : no],""",
  """      const G = P.l104.giorniMese;
      return { verdict: true, head: [t('Permessi pagati al mese', 'Paid leave a month'), perm ? t(`${G} giorni (meno se sei in part-time verticale o misto fino al 50%)`, `${G} days (fewer on vertical or mixed part-time up to 50%)`) : t('nessuno', 'none')],
        reponse: !perm ? t('No: niente permessi mensili', 'No: no monthly leave') : io ? t(`Sì: ${G} giorni al mese, o ${P.l104.oreGiorno} ore al giorno`, `Yes: ${G} days a month, or ${P.l104.oreGiorno} hours a day`) : t(`Sì: ${G} giorni di permesso pagato al mese`, `Yes: ${G} paid days of leave a month`),
        rows: [[t('Priorità per il lavoro agile', 'Priority for remote working'), perm ? si : no],""")
R("""        note: t('Serve il verbale che riconosce la disabilità in situazione di gravità. I permessi si chiedono all’INPS e al datore.', 'You need the official report recognising a severe disability. Leave is requested from INPS and from the employer.'),
        sources: t('L. 104/1992 art. 33; L. 106/2025 art. 2; d.lgs. 151/2001 art. 42.""",
  """        ensuite: perm ? { texte: t('Chiedi i permessi all’INPS e al tuo datore, con il verbale che riconosce la disabilità grave. Se lavori part-time, calcola i tuoi giorni.', 'Request the leave from INPS and from your employer, with the official report recognising the severe disability. If you work part-time, work out your days.'), lien: [t('Giorni e ore del mese →', 'Days and hours this month →'), k.lk('permessi-legge-104', 'law-104-paid-leave-hours')] }
          : { texte: t('Resta il congedo per gravi motivi familiari, fino a due anni non pagati: vedi quanti giorni ti restano.', 'Leave for serious family reasons remains, up to two unpaid years: see how many days you have left.'), lien: [t('Calcola i giorni →', 'Work out the days →'), k.lk('aspettativa-retribuita-104', 'paid-carer-leave-or-unpaid')] },
        sources: t('L. 104/1992 art. 33; L. 106/2025 art. 2; d.lgs. 151/2001 art. 42.""")
R("title: t('Quali agevolazioni di lavoro ti spettano', 'Which workplace benefits you can claim'), cta: t('Calcola le ore del mese', 'Work out this month’s hours'),",
  "title: t('Quali agevolazioni di lavoro ti spettano', 'Which workplace benefits you can claim'), cta: '',\n"
  "    ensuite: { texte: t('Chiedi i permessi all’INPS e al tuo datore, con il verbale che riconosce la disabilità grave.', 'Request the leave from INPS and from your employer, with the official report recognising the severe disability.') },")

# 12. permessi104
R("title: t('Giorni e ore di permesso 104 questo mese', 'Law 104 leave days and hours this month'), cta: '',",
  "title: t('Giorni e ore di permesso 104 questo mese', 'Law 104 leave days and hours this month'), cta: '',\n"
  "    ensuite: { texte: t('Chiedi i permessi all’INPS e al tuo datore, con il verbale che riconosce la disabilità grave.', 'Request the leave from INPS and from your employer, with the official report recognising the severe disability.') },")
R("""        rows: [[t('Se li usi a ore, al massimo', 'If you take them by the hour, at most'), t(`${h} ore${m ? ` e ${m} minuti` : ''}`, `${h} hours${m ? ` ${m} minutes` : ''}`)],
          ...(v.tipo !== 1 ? [[t('Percentuale del tuo part-time', 'Your part-time percentage'), `${k.num((v.mie / (v.pieno || 1)) * 100)}${'%'}`] as [string, string]] : [])],
        note: v.tipo === 3 ? t(`Dal ${P.l104.sogliaPartTime}% in su i tre giorni restano interi; fino al 50% l’INPS li riduce in proporzione e arrotonda.`, `From ${P.l104.sogliaPartTime}% up you keep all three days; up to 50% INPS reduces them in proportion and rounds.`)""",
  """      const pct = (v.mie / (v.pieno || 1)) * 100;
      return { head: [t('Giorni di permesso al mese', 'Leave days a month'), k.gg(x.giorni)],
        rows: [[t('Oppure, se li prendi a ore, in tutto al massimo', 'Or, if you take them by the hour, at most in total'), t(`${h} ore${m ? ` e ${m} minuti` : ''}`, `${h} hours${m ? ` ${m} minutes` : ''}`)]],
        note: v.tipo === 3 ? (pct >= P.l104.sogliaPartTime ? t(`Il tuo part-time è al ${k.num(pct)}% del tempo pieno: sopra il 50% i tre giorni restano interi.`, `Your part-time is ${k.num(pct)}% of full time: above 50% you keep all three days.`)
            : pct <= 50 ? t(`Il tuo part-time è al ${k.num(pct)}% del tempo pieno: fino al 50% l’INPS riduce i tre giorni in proporzione e arrotonda.`, `Your part-time is ${k.num(pct)}% of full time: up to 50% INPS reduces the three days in proportion and rounds.`)
            : t(`Dal ${P.l104.sogliaPartTime}% in su i tre giorni restano interi; fino al 50% l’INPS li riduce in proporzione e arrotonda.`, `From ${P.l104.sogliaPartTime}% up you keep all three days; up to 50% INPS reduces them in proportion and rounds.`))""")
R("""      return { head: [t('Giorni di permesso al mese', 'Leave days a month'), k.gg(x.giorni)],
      const pct""", """      const pct""")

# 13. straordinario104
R("cta: t('Vedi quanti giorni ti restano', 'See how many days you have left'), exemple: ESEMPIO(lang),",
  "cta: t('Vedi quanti giorni ti restano', 'See how many days you have left'),\n"
  "    exemple: (v) => t(`Esempio: ${k.eur(v.ret)} lordi al mese, ${k.num(v.mesi)} mesi di congedo.`, `Example: ${k.eur(v.ret)} gross a month, ${k.num(v.mesi)} months of leave.`),\n"
  "    ensuite: { texte: t('Chiedi il congedo al tuo datore: deve concederlo entro 30 giorni dalla richiesta.', 'Ask your employer for the leave: it must be granted within 30 days of your request.') },")

# 14. aspettativa
R("title: t('Quanto ti resta dei due anni di assenza', 'What is left of your two years of leave'), cta: '',",
  "title: t('Quanto ti resta dei due anni di assenza', 'What is left of your two years of leave'), cta: '',\n"
  "    ensuite: { texte: t('Se assisti un familiare con disabilità grave, il congedo straordinario è pagato: vedi quanto ricevi al mese.', 'If you care for a relative with a severe disability, extended carer leave is paid: see what you get each month.'), lien: [t('Calcola l’indennità →', 'Work out the allowance →'), k.lk('congedo-straordinario-104', 'extended-carer-leave')] },")

# 15. maternita
R("""        rows: [[t('Fine del congedo', 'Leave ends'), k.data(x.fine)], [t(`Indennità INPS, ${Mt.pct}%`, `INPS allowance, ${Mt.pct}%`), `${k.eur((v.ret * Mt.pct) / 100)} ${t('al mese', 'a month')}`]],""",
  """        rows: [[t('Fine del congedo', 'Leave ends'), k.data(x.fine)], [t(`Indennità INPS, ${Mt.pct}%`, `INPS allowance, ${Mt.pct}%`), `${k.eur((v.ret * Mt.pct) / 100)} ${t('al mese', 'a month')}`]],
        ensuite: { texte: t(`Prima del ${k.breve(x.inizio)} fai la domanda online all’INPS; il medico trasmette il certificato di gravidanza.`, `Before ${k.breve(x.inizio)} apply online to INPS; the doctor sends the pregnancy certificate.`) },""")
R("title: t('Da quando a quando sei in maternità', 'Your maternity leave dates'), cta: '',",
  "title: t('Da quando a quando sei in maternità', 'Your maternity leave dates'), cta: '',\n"
  "    ensuite: { texte: t('Prima dell’inizio del congedo fai la domanda online all’INPS; il medico trasmette il certificato di gravidanza.', 'Before leave starts, apply online to INPS; the doctor sends the pregnancy certificate.') },")

# 16-17. facoltativa, parentale
ENS_PAR = "    ensuite: { texte: t('Prima di iniziare fai la domanda online all’INPS e avvisa il datore almeno 5 giorni prima, con le date di inizio e di fine.', 'Before starting, apply online to INPS and tell your employer at least 5 days ahead, with the start and end dates.') },"
R("cta: t('Vedi quanto è pagato ogni mese', 'See how each month is paid'),",
  "cta: t('Vedi quanto è pagato ogni mese', 'See how each month is paid'),\n" + ENS_PAR)
R("title: t('Quanto ti pagano il prossimo mese di congedo', 'How your next month of leave is paid'), cta: '', exemple: ESEMPIO(lang),",
  "title: t('Quanto ti pagano il prossimo mese di congedo', 'How your next month of leave is paid'), cta: '',\n"
  "    exemple: (v) => t(`Esempio: figlio di ${k.num(v.eta)} anni, nessun mese di congedo ancora pagato, ${k.eur(v.ret)} lordi al mese.`, `Example: a child aged ${k.num(v.eta)}, no month of leave paid yet, ${k.eur(v.ret)} gross a month.`),\n" + ENS_PAR)
R("inputs: [{ id: 'eta', label: t('Età del figlio, in anni compiuti', 'Child’s age in full years'), def: E.etaFiglio, max: 18 },\n      { id: 'm80'",
  "inputs: [{ id: 'eta', label: t('Età del figlio, in anni compiuti', 'Child’s age in full years'), def: E.etaFiglio, max: 18, remember: 'dl-eta-figlio' },\n      { id: 'm80'")
R("{ id: 'red', label: t('Tuo reddito annuo', 'Your yearly income'), def: E.reddito, unit: '€', max: 1000000, avance: true }],",
  "{ id: 'red', label: t('Tuo reddito annuo', 'Your yearly income'), def: E.reddito, unit: '€', max: 1000000, avance: true, decisif: true }],")

# 18. paternita
R("title: t('Quando puoi prendere i giorni di paternità', 'When you can take paternity leave'), cta: '',",
  "title: t('Quando puoi prendere i giorni di paternità', 'When you can take paternity leave'), cta: '',\n"
  "    ensuite: { texte: t(`Comunica per iscritto al datore i giorni scelti almeno ${P.paternita.preavviso} giorni prima.`, `Tell your employer in writing which days you choose at least ${P.paternita.preavviso} days ahead.`) },")
R("""        rows: [[t('Da', 'From'), k.data(x.dal)], [t('Fino a', 'Until'), k.data(x.al)],
          [t('Avvisa il datore per iscritto entro', 'Tell your employer in writing by'), k.data(v.pri - Pt.preavviso)]],""",
  """        rows: [[t('Da', 'From'), k.data(x.dal)], [t('Fino a', 'Until'), k.data(x.al)]],
        ensuite: { texte: t(`Comunica per iscritto al datore i giorni scelti entro il ${k.breve(v.pri - Pt.preavviso)}.`, `Tell your employer in writing which days you choose by ${k.breve(v.pri - Pt.preavviso)}.`) },""")

# 19. matrimonio
R("inputs: [k.dataIn('mat', t('Data del matrimonio', 'Wedding date'), E.matrimonio), k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1),",
  "ensuite: { texte: t('Se sei operaio di un’impresa industriale o artigiana, chiedi anche l’assegno all’INPS entro un anno dal matrimonio.', 'If you are a manual worker in an industrial or craft firm, also claim the allowance from INPS within one year of the wedding.') },\n"
  "    inputs: [k.dataIn('mat', t('Data del matrimonio', 'Wedding date'), E.matrimonio), k.siNo('ter', t('Il tuo contratto è il Terziario (Confcommercio)?', 'Is your agreement the retail and services one (Terziario)?'), 1, { remember: 'dl-ter' }),")

# 20. lutto
R("title: t('Ti spettano i tre giorni per questo lutto?', 'Do you get the three days for this bereavement?'), cta: '',",
  "title: t('Ti spettano i tre giorni per questo lutto?', 'Do you get the three days for this bereavement?'), cta: '',\n"
  "    ensuite: { texte: t('Avvisa prima il datore dell’evento e dei giorni scelti.', 'Tell your employer beforehand about the event and the days you choose.') },")
R("k.dataIn('ev', t('Data del decesso', 'Date of death'), E.lutto)],",
  "k.dataIn('ev', t('Data del decesso', 'Date of death'), E.lutto, k.oggiMeno(11))],")
R("""        rows: x.ok ? [[t('Da usare entro', 'To be used by'), k.data(x.entro)], [t('Festivi e giorni non lavorativi', 'Public holidays and non-working days'), t('non si contano', 'are not counted')]] : [[t('Cosa puoi fare', 'What you can do'), t('guarda il tuo contratto collettivo: molti danno giorni anche per suoceri e altri parenti', 'check your collective agreement: many grant days for in-laws and other relatives too')]],
        note: t('Sono tre giorni lavorativi all’anno in tutto, anche per una grave infermità. Avvisa prima il datore dell’evento e dei giorni scelti.', 'It is three working days a year in total, serious illness included. Tell your employer beforehand about the event and the days you choose.'),""",
  """        rows: x.ok ? [[t('Da usare entro', 'To be used by'), k.data(x.entro)], [t('Festivi e giorni non lavorativi', 'Public holidays and non-working days'), t('non si contano', 'are not counted')]] : [],
        ensuite: x.ok ? { texte: t(`Avvisa prima il datore dell’evento e dei giorni scelti, e usali entro il ${k.breve(x.entro)}.`, `Tell your employer beforehand about the event and the days you choose, and use them by ${k.breve(x.entro)}.`) }
          : { texte: t('Guarda il tuo contratto collettivo: molti danno giorni anche per suoceri e altri parenti.', 'Check your collective agreement: many grant days for in-laws and other relatives too.') },
        note: t('Sono tre giorni lavorativi all’anno in tutto, anche per una grave infermità.', 'It is three working days a year in total, serious illness included.'),""")

# 21. figlio
R("title: t('Quanti giorni puoi stare a casa per il figlio malato', 'How many days you can stay home with a sick child'), cta: '', exemple: ESEMPIO(lang),\n    inputs: [{ id: 'eta', label: t('Età del figlio, in anni compiuti', 'Child’s age in full years'), def: E.etaFiglio, max: 18 },",
  "title: t('Quanti giorni puoi stare a casa per il figlio malato', 'How many days you can stay home with a sick child'), cta: '',\n"
  "    exemple: (v) => t(`Esempio: figlio di ${k.num(v.eta)} anni, nessun giorno ancora preso quest’anno.`, `Example: a child aged ${k.num(v.eta)}, no days taken yet this year.`),\n"
  "    ensuite: { texte: t('Fatti fare il certificato dal pediatra o dal medico del Servizio sanitario, che lo invia all’INPS, e avvisa l’azienda dell’assenza.', 'Get a certificate from the paediatrician or a National Health Service doctor, who sends it to INPS, and tell your employer you will be off.') },\n"
  "    inputs: [{ id: 'eta', label: t('Età del figlio, in anni compiuti', 'Child’s age in full years'), def: E.etaFiglio, max: 18, remember: 'dl-eta-figlio' },")
R("""        note: t('Serve il certificato del pediatra o del medico del Servizio sanitario, che lo invia all’INPS. Nessuna visita fiscale per questo congedo.', 'You need a certificate from the paediatrician or a National Health Service doctor, who sends it to INPS. No home medical checks apply to this leave.'),""",
  """        note: t('Nessuna visita fiscale per questo congedo.', 'No home medical checks apply to this leave.'),""")

# 22. permessi
R("""    return { title: t('Per questo evento hai un permesso pagato per legge?', 'Is there statutory paid leave for this event?'), cta: '',""",
  """    return { title: t('Per questo evento hai un permesso pagato per legge?', 'Is there statutory paid leave for this event?'), cta: '',
    sansEnsuite: 'La procedura per chiedere ogni permesso non è stata letta su fonte ufficiale per tutti gli eventi : étape donnée seulement pour le lutto et la 104, qui ont leur page.',""")
R("""      return { verdict: true, head: [t('Permesso pagato per legge', 'Statutory paid leave'), t('Sì', 'Yes')], rows: [[t('Durata', 'Length'), e.d], [t('Chi paga', 'Who pays'), e.p]],""",
  """      return { verdict: true, head: [t('Permesso pagato per legge', 'Statutory paid leave'), t('Sì', 'Yes')], rows: [[t('Durata', 'Length'), e.d], [t('Chi paga', 'Who pays'), e.p]],
        ensuite: v.ev === 1 ? { texte: t('Vedi per chi spettano i tre giorni ed entro quando usarli.', 'See who qualifies for the three days and by when to use them.'), lien: [t('Congedo per lutto →', 'Bereavement leave →'), k.lk('congedo-per-lutto', 'bereavement-leave')] }
          : v.ev === 6 ? { texte: t('Calcola i giorni e le ore del mese, anche se sei part-time.', 'Work out this month’s days and hours, part-time included.'), lien: [t('Permessi 104 →', 'Law 104 leave →'), k.lk('permessi-legge-104', 'law-104-paid-leave-hours')] } : undefined,""")

# 23. straordinari
R("""title: t('Stai superando i limiti di legge?', 'Are you over the legal limits?'), cta: '',""",
  """title: t('Stai superando i limiti di legge?', 'Are you over the legal limits?'), cta: '',
    sansEnsuite: 'Aucune démarche officielle lue pour faire valoir les limites (d.lgs. 66/2003 art. 4-5 ne la donnent pas) : la note renvoie au contrat collectif.',""")

assert 'ESEMPIO' not in s, 'ESEMPIO restant'
open(p, 'w', encoding='utf-8').write(s)
print('ok')
