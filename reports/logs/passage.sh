#!/bin/bash
# Un passage sous le verrou : contrôles + captures ; si check:navigateur échoue, les contrôles restants sont lancés
# quand même (même tenue du verrou) pour connaître tous les défauts en une fois.
S=~/Documents/GitHub/a-publier/Mottalib-10M/dirittilavoratore.it; cd $S
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh $S auto $S/reports/test-naif-2026-11-27-tour03/captures --langue=it-IT --site=dirittilavoratore.it \
  /it/ /it/licenziamento/ /it/termine-impugnazione-licenziamento/ /it/preavviso-dimissioni/ /it/legge-104/ /it/permessi-legge-104/ /it/congedo-per-lutto/ \
  --neuf '/it/termine-impugnazione-licenziamento/|taper=#m-termine-ric=2026-11-16' \
         '/it/licenziamento/|taper=#m-licenziamento-ass=2012-04-02|taper=#m-licenziamento-lic=2026-11-16|taper=#m-licenziamento-dip=40|taper=#m-licenziamento-ret=1850' \
  --neuf '/it/preavviso-dimissioni/|cliquer=[data-choix="3"]|taper=#m-preavviso-anni=2|taper=#m-preavviso-com=2026-12-03|ouvrir=details[data-repli]:has(#m-preavviso-ret)|taper=#m-preavviso-ret=1500' \
  --neuf '/it/legge-104/|cliquer=[data-boutons] button:has-text("Un familiare che assisto")|cliquer=[data-boutons] button:has-text("Part-time verticale")|taper=#m-l104-pct=50' \
         '/it/permessi-legge-104/|cliquer=[data-choix="3"]|taper=#m-permessi104-mie=20'
R=$?; echo "exit=$R"
if [ $R -ne 0 ]; then echo "--- diagnostic : tous les contrôles navigateur ---"; for c in check-layout check-url-propre check-premier-ecran check-nombres check-contraste check-saisie; do echo "## $c"; node scripts/$c.mjs . 2>&1 | tail -40; echo "## $c exit=$?"; done; fi
exit $R
