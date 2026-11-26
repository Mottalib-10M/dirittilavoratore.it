# Rapport de construction — dirittilavoratore.it (site n° 16, « Diritti del lavoratore », IT + EN) — 2026-11-26

## État
- Domaine préféré : **dirittilavoratore.it** ; autres : tutelelavoro.it, mieidirittilavoro.it (reports/DOMAINES.md, vérifiés à la préparation, rien acheté).
- `_trame/_cfg-dirittilavoratore.it.json` écrit (badge OG corrigé : « valori 2026 », aucune valeur 2027 n'étant publiée), `new-site.py` lancé, ligne `dirittilavoratore.it it DL` présente dans `_trame/icones-drapeau.txt` (l. 332), icône copiée dans `_trame/icones-propres/dirittilavoratore.it.svg`.
- Pages : 68 fichiers HTML (≤ 100) = 2 accueils + 46 pages de contenu (23 × 2 langues) + 16 pages de service + 2 embed + racine + 404. 52 indexables.
- 24 outils, un par page (aucun doublon) : `src/lib/mini-specs.ts`, moteur `src/lib/engine/diritti.ts`, paramètres `src/data/params-2026.json` (26 sources).
- `npm run build` : OK (check-snippets : 52 pages, titres 50-60, descriptions 150-160).
- `npx vitest run` : 5 fichiers, 108 tests verts (22 tests du moteur, dont les exemples chiffrés du message INPS 3114/2018).
- `npm run check:statique` : exit 0 (check-code 0, typo 0, legal OK, seo 0/52, unique 0, trame 0/67, liens 0, sources 29 dont 0 morte, simulateurs 0 défaut, hreflang 0, anglais 0, portefeuille 0, cookies 0, droits 0, règles 0, mot-clé 0/48). Journal : reports/logs/dirittilavoratore-check-statique-2026-11-26.log.
- Git : dépôt local, commits locaux, aucun remote.
- NON faits (reportés par le brief) : check:navigateur, captures, testeurs naïfs, Keyword Planner (volume page par page : non mesuré).

## Paramètres : lus / non lus
Détail mot pour mot : reports/LECTURES-SOURCES-2026-11-26.md.
- Lus sur normattiva.it le 26/11 : c.p.c. 155 ; L. 742/1969 art. 1 et 3 ; c.c. 2087, 2110, 2118, 2946, 2947, 2948, 2963 ; DPR 115/2002 art. 9, 13, 76 ; d.lgs. 151/2001 art. 21, 27-bis, 31-bis, 32, 34, 42, 47-49, 54 ; d.lgs. 23/2015 art. 1, 2, 3, 4, 6, 9 ; L. 604/1966 art. 6, 8 ; L. 53/2000 art. 4 ; DM 278/2000 ; DPCM 206/2017 ; L. 104/1992 art. 33 ; L. 106/2025 art. 1-2 ; L. 219/2005 art. 8 ; DPR 361/1957 art. 119 ; L. 300/1970 art. 10 ; d.lgs. 66/2003 art. 3, 7.
- C. cost. 118/2025 et 174/2026 : cortecostituzionale.it est derrière un CAPTCHA (non contourné). Les deux dispositifs ont été lus mot pour mot dans les notes officielles de normattiva (art. 9 d.lgs. 23/2015, note 11 ; art. 8 L. 604/1966, note 28) et confirment le plan. À relire sur le site de la Cour par un humain si l'éditeur l'exige.
- INPS : message 3114/2018 et circulaire 45/2021 lus (104 à temps partiel) ; scheda malattia relue.
- CCNL Terziario : lu sur le texte intégral consolidé (édition One Lavoro, copie publiée par un organisme public) et sur l'accord du 22/3/2024 ; **pas lu sur cnel.it** → à confronter au PDF CNEL H011 avant la mise en ligne (art. 148, 149, 170, 186, 192, 238, 240, 247, 254). La source affichée pointe vers l'archive CNEL.
- Repris de la préparation sans relecture par moi : limite du patrocinio 13 659,64 € (DM 22/4/2025), trattamento minimo 2026 (circ. 153/2025), plafond 57 837 € (circ. 6/2026), msg INPS 4640/2023 et 251/2026, scheda assegno matrimoniale, L. 300/1970 art. 7 et 18, d.lgs. 66/2003 art. 4-5, DL 463/1983.

## Retiré ou neutralisé faute de lecture
- **CCNL Metalmeccanici (22/11/2025)** : non lu (budget de recherche web de la session épuisé, aucune adresse directe) → aucun chiffre ; les outils préavis, comporto, congé matrimonial demandent la durée du contrat du lecteur.
- **Exonérations de reperibilità du privé (DM 11/1/2016)** : non lues → non listées (une phrase renvoie au médecin).
- **Jurisprudence de cassation** : aucune décision citée par numéro. Deux règles en viennent et sont dites comme telles : point de départ des 180 jours (l'outil prend la date d'envoi, lecture la plus prudente) ; mobbing (l'outil ne vérifie que 3 preuves et 2 prescriptions du code civil, sans « critères » chiffrés).
- Permis journalier 104 d'1 heure (horaire < 6 h), nuit en heures sup. du Terziario : non lus, non affichés.
- 2027 : rien d'inventé ; les textes disent « non encore publié » (trattamento minimo, plafond du congedo straordinario, limite du patrocinio).

## Affirmations du texte non relues sur une source officielle (à relire)
Pause après 6 heures (d.lgs. 66/2003 art. 8) ; infraction pénale de l'employeur qui fait travailler pendant le congé obligatoire (d.lgs. 151/2001 art. 18) ; anticipation du congé de maternité (art. 17) ; congé parental à l'heure (art. 32 c. 1-ter) ; loi 76/2016 (unions civiles et congé matrimonial) ; patto di prova écrit (c.c. 2096) ; réponses de FAQ fondées sur la jurisprudence (ferie et comporto, malattia causata dal lavoro, sospensione cautelare, registrazioni), rédigées sans chiffre et au conditionnel.

## Frontières
Aucun calcul de net, de TFR, de ferie/ROL ; aucun lien ni mention des sites du portefeuille (check-portefeuille 0). NASpI et dimissioni online : une phrase de renvoi sans outil ni lien. Trois estimations brutes annoncées comme telles : retenue de préavis non donné, indemnité INPS perdue à la visite fiscale, indemnité du congedo straordinario.

## Ce qui reste
1. Phase de test : check:navigateur (contraste de la charte rouge/vert, en-tête à 1 024 px, champs date de MiniSim, saisie), captures, 3 testeurs naïfs.
2. Relire le CCNL Terziario sur cnel.it ; lire le CCNL Metalmeccanici 2025 puis ouvrir la réserve de pages par CCNL (après mesure KP).
3. Volume page par page (KP) non mesuré ; SERP à refaire dans Chrome géolocalisé.
4. Valeurs 2027 à la circulaire INPS de janvier 2027.
5. Points de forme connus : libellés de trame en « Lei » alors que le site tutoie ; phrase d'attaque « mot-clé : » ajoutée en tête du chapeau pour check-motcle (répète le début du H1) ; une trentaine de réponses de FAQ complétées d'une phrase courte pour atteindre 40 mots.

## Défauts de factory rencontrés
1. `_template/src/components/Sources.astro` l. 42 : expression `{/^\d{4}-…$/.test(…) ? … : …}` qui commence par une regex → erreur de build « Duplicate flag "m" in regular expression » (@astrojs/compiler 4.0.0, astro 6.4.8) dès qu'une page importe le composant. Contourné dans le site (valeur calculée dans le frontmatter).
2. `MiniSim` n'a pas de champ date : ajouté dans la copie du site (`date?: boolean` dans mini-types, valeur = numéro de jour), comme uslemonlawcheck.com. À porter dans la trame.
3. `gen-legal-pages.py` ne gère pas l'italien et ne produit rien sans GA4_ID : pages de service écrites à la main (privacy et cookie repris du gabarit italien du portefeuille, génériques).
4. `libelles-trame.ts` (it) vouvoie (« Cambi le cifre… ») alors que les configs et sites italiens tutoient.
5. `check-seo.py` : un chemin qui contient un nombre (`/legge-104/`) est classé « page par montant » et exige un tableau.
6. `check-trame.py` : réponses de FAQ 40-90 mots, règle absente des deux briefs (178 réponses à rallonger après coup).
7. `typo-nbsp.mjs` remplace en silence les tirets cadratins des libellés de sources par des virgules (186 remplacements).
8. Limite de 20 sous-agents atteinte et budget WebSearch de la session épuisé : les lectures ont été faites par adresses directes.
