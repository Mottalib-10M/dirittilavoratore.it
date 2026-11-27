# Plan de test — dirittilavoratore.it (site n° 16) — écrit le 2026-11-26

Site italien (it + en), droits du salarié. Rien n'a encore été vu dans un navigateur : ce plan sert à la phase de test.

## Réglages
- Port : **6516** (`npm run preview`, hôte 127.0.0.1).
- `--langue=it-IT` (les trois personas lisent l'italien ; le site a aussi `/en/`, non testé par les personas).
- `--site=dirittilavoratore.it`
- Dossier des captures : `reports/test-naif-AAAA-MM-JJ/captures/`
- Commande (sous le verrou, après les contrôles navigateur) :

```
bash ~/Documents/GitHub/_trame/test-naif/check-puis-captures.sh \
  ~/Documents/GitHub/a-publier/Mottalib-10M/dirittilavoratore.it 6516 \
  ~/Documents/GitHub/a-publier/Mottalib-10M/dirittilavoratore.it/reports/test-naif-AAAA-MM-JJ/captures \
  --langue=it-IT --site=dirittilavoratore.it \
  /it/ /it/licenziamento/ /it/termine-impugnazione-licenziamento/ /it/preavviso-dimissioni/ /it/legge-104/ /it/permessi-legge-104/ /it/congedo-per-lutto/ \
  --neuf '/it/termine-impugnazione-licenziamento/|taper=#m-termine-ric=2026-11-16' \
         '/it/licenziamento/|taper=#m-licenziamento-ass=2012-04-02|taper=#m-licenziamento-lic=2026-11-16|taper=#m-licenziamento-dip=40|taper=#m-licenziamento-ret=1850' \
  --neuf '/it/preavviso-dimissioni/|choisir=#m-preavviso-liv=3|taper=#m-preavviso-anni=2|taper=#m-preavviso-com=2026-12-03|taper=#m-preavviso-ret=1500' \
  --neuf '/it/legge-104/|cliquer=[data-boutons] button:nth-of-type(2)' \
         '/it/permessi-legge-104/|choisir=#m-permessi104-tipo=3|taper=#m-permessi104-mie=20|taper=#m-permessi104-pieno=40|taper=#m-permessi104-gs=5'
```

## Gestes de capture sur ce site
- **Boutons** (`[data-boutons] button`) : seulement les choix sans valeur d'avance (règle de la trame, `enBoutons`) :
  accueil : aucun ; `/it/legge-104/` (« Chi ha la disabilità grave riconosciuta? » : 1er bouton « Io », 2e « Un familiare che assisto ») ;
  `/it/congedo-per-lutto/` (« Chi è morto » : 4 boutons) ; `/it/permessi-retribuiti/` (l'événement). Geste : `cliquer=[data-boutons] button:nth-of-type(N)`.
- **Listes** (`select`) : les « Sì / No » et les choix qui ont une valeur d'exemple (niveau, contrat Terziario, type de temps partiel). Geste : `choisir=#m-<outil>-<champ>=<valeur>` (Sì = 1, No = 2).
- **Dates** : champs `type="date"`, à taper au format `AAAA-MM-JJ` (`taper=#m-termine-ric=2026-11-16`). À VÉRIFIER sur la première capture : le champ date de `MiniSim` a été ajouté dans la copie du site et n'a jamais été vu dans un navigateur.
- **Nombres** : `taper=#m-<outil>-<champ>=<nombre>` sans séparateur de milliers.
- Identifiants : `#m-<outil>-<champ>` (ex. `#m-licenziamento-ret`). Outils : `tutele` (accueil), `licenziamento`, `giustacausa`, `offerta`, `costocausa`, `termine`, `contestazione`, `mobbing`, `preavviso`, `comporto`, `visita`, `straordinari`, `l104`, `permessi104`, `straordinario104`, `aspettativa`, `maternita`, `facoltativa`, `parentale`, `paternita`, `figlio`, `matrimonio`, `lutto`, `permessi`.
- Replis : chaque page a une capture « -replis » (texte de fond, FAQ, sources ouverts).

## Un cas par persona (à écrire dans la consigne de chaque testeur)

### 1. Cœur de cible — Daniela, 45 ans, commessa in un supermercato, licenziata
Assunta il 2 aprile 2012, azienda di 40 dipendenti, 1.850 € lordi al mese. Ha ricevuto la lettera di licenziamento lunedì 16 novembre 2026. Sa usare il telefono, non sa nulla di diritto del lavoro, non legge i paragrafi lunghi. Sa questo prima del sito : il risultato Google « Termine impugnazione licenziamento: 60 e 180 giorni, date ».
- Page 1 : `/it/termine-impugnazione-licenziamento/` ; tapé : `#m-termine-ric = 2026-11-16`.
  Attendu (valeurs sorties du moteur le 2026-11-26) : dernier jour pour contester par écrit **vendredi 15 janvier 2027** ; dernier jour pour déposer le recours **mercredi 14 juillet 2027**.
- Page 2 : `/it/licenziamento/` ; tapé : embauche `2012-04-02`, licenciement `2026-11-16`, `40` salariés, `1850` €.
  Attendu : régime « Statuto dei lavoratori » (embauche avant le 7 mars 2015, plus de 15 salariés), 12 à 24 mensualités, soit **22.200 € – 44.400 €**.
- Sa question : « entro quando devo muovermi, e quanto posso ottenere ? »

### 2. Pressé — Luca, 24 ans, magazziniere, vuole dimettersi
Contratto del Terziario, V livello, 2 anni di servizio, 1.500 € lordi al mese. Vuole dare le dimissioni giovedì 3 dicembre 2026 e sapere l'ultimo giorno di lavoro. Zappe s'il ne comprend pas en quelques secondes. A vu avant : le résultat Google « Preavviso dimissioni 2026: giorni, decorrenza, ultimo giorno ».
- Page : `/it/preavviso-dimissioni/` ; contrat Terziario laissé sur « Sì » ; `#m-preavviso-liv = 3` (IV e V livello), `#m-preavviso-anni = 2`, `#m-preavviso-com = 2026-12-03`, `#m-preavviso-ret = 1500`.
  Attendu : **15 jours** de préavis ; départ le 16 décembre 2026 ; dernier jour de travail **mercredi 30 décembre 2026** ; retenue si préavis non donné ≈ 750 €.
- Sa question : « quanti giorni devo dare e qual è il mio ultimo giorno ? »

### 3. Senior méfiant — Franco, 61 ans, operaio, assiste la moglie
Sa moglie a une disabilité grave reconnue (verbale legge 104), elle vit à la maison. Lui travaille en part-time verticale : 20 ore a settimana su tre giorni, dans une entreprise où le temps plein est de 40 ore su 5 giorni. Téléphone pour WhatsApp et la météo, lit lentement, **lit couramment l'italien**, se méfie de l'e-mail et des sigles. A vu avant : le résultat Google « Permessi legge 104 ».
- Page 1 : `/it/legge-104/` ; cliqué : 2e bouton « Un familiare che assisto » (les champs « Chi è per te » = coniuge et « È ricoverato a tempo pieno? » = No restent sur leur valeur).
  Attendu : 3 jours de permis payés par mois, priorité au lavoro agile, congedo straordinario possible.
- Page 2 : `/it/permessi-legge-104/` ; `#m-permessi104-tipo = 3` (part-time verticale o misto), `#m-permessi104-mie = 20`, `#m-permessi104-pieno = 40`, `#m-permessi104-gs = 5`.
  Attendu (moteur ; formule du message INPS 3114/2018 : 3 × 20 / 40 = 1,5, fraction jusqu'à 0,5 arrondie vers le bas) : **1 jour** par mois ; plafond en heures 20 / 5 × 3 = **12 heures**.
- Sa question : « quanti giorni di permesso ho al mese per assistere mia moglie ? » ; second souci : « che cosa fanno dei miei dati ? » (pied de page, pages Privacy et Cookie dans les captures « -replis » du parcours).

## À relire soi-même avant de lancer les testeurs
1. Les trois captures de cas : la valeur tapée est bien affichée, le résultat a changé (pas l'exemple « 2.000 € lordi »).
2. Les champs date : format `gg/mm/aaaa` affiché en italien (`--langue=it-IT`).
3. L'en-tête à 1 024 px (6 rubriques) et le contraste de la charte rouge / vert (check:navigateur).
4. La mention d'exemple (« Esempio: dipendente a tempo pieno assunto il 1° marzo 2019… ») disparaît dès qu'un champ est modifié.
5. Dire aux testeurs que les pages longues sont coupées après 6 écrans et que les « -replis » montrent la page avec tout ouvert.

## Mise à jour du 2026-11-27 (portage des correctifs D, D3, D4, D5)
- Les Oui / Non et les listes de 5 options au plus sont des **boutons** `[data-boutons] [data-choix=<valeur>]` (plus de `<select>`) : niveau du Terziario, type d'horaire 104, « Chi ha la disabilità », etc.
- Gestes du tour 02 (`reports/logs/passage.sh`) : Luca `cliquer=[data-choix="3"]` (IV e V livello) ; Franco `/it/legge-104/|cliquer=[data-boutons] button:has-text("Un familiare che assisto")` (le Oui / Non « Invalidità… » est aussi en boutons : `[data-choix="2"]` n'est plus unique) ; `/it/permessi-legge-104/|cliquer=[data-choix="3"]`.
- Dates d'exemple calculées depuis aujourd'hui (lettre de licenciement = aujourd'hui − 25 jours, etc.) : les valeurs tapées des cas ne changent pas.
- Mémoire entre pages : la date de la lettre (`dl-lettera`) passe de `/it/termine-impugnazione-licenziamento/` à `/it/licenziamento/` ; retaper la même date = avertissement, pas anomalie.
- Captures : dossier `reports/test-naif-2026-11-27-tour02/captures/`.

## Tour 03 (2026-11-27 soir) — correction de fond 104
- Franco, page 1 : `/it/legge-104/` ; cliqué « Un familiare che assisto », puis « Il tuo orario » = « Part-time verticale o misto », puis `#m-l104-pct = 50` → attendu en gros « Sì: 1 giorno di permesso pagato al mese », ligne dessous « part-time verticale al 50%: 3 × 50% = 1,50, arrotondato a 1 ».
- Gestes (`reports/logs/passage.sh`) : `cliquer=[data-boutons] button:has-text("Part-time verticale")` (le `[data-choix="3"]` n'est pas unique : « Chi è per te » a aussi une option 3), `taper=#m-l104-pct=50`.
- Daniela : la 2e ligne de `/it/termine-impugnazione-licenziamento/` dit « Solo dopo aver contestato entro il … : ricorso al giudice entro il ».
- Luca : la rubrique du menu s'appelle « Contratto » (Dimissioni, malattia, orario), plus « Malattia ».
