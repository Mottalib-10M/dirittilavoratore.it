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

---

# Relecture avant la phase de test — 2026-11-26

Détail des lectures, phrase par phrase, avec les URL : `reports/LECTURES-SOURCES-2026-11-26.md` (section « Relecture avant test »). Plan de test : `reports/PLAN-TEST.md`.

## État après relecture
- `npm run build` OK (68 pages) ; `npx vitest run` : 108 tests verts ; `npm run check:statique` : exit 0 (seo 0/52, trame 0/67, liens 0, sources 32 dont 0 morte, simulateurs 0, hreflang 0, cookies 0, droits 0, règles 0, mot-clé 0/48). Journal : `reports/logs/dirittilavoratore-check-statique-relecture-2026-11-26.log`.
- Toujours non faits : check:navigateur, captures, testeurs naïfs.

## Confirmé sur source officielle
- C. cost. 118/2025 et 174/2026 : lues sur gazzettaufficiale.it (G.U. 1ª s.s. n. 30 du 23/7/2025 et n. 43 du 28/10/2026), ajoutées comme sources de la page licenziamento. cortecostituzionale.it non ouvert (CAPTCHA).
- Patrocinio 13 659,64 € (normattiva, DPR 115/2002 art. 76, note 98 : DM 22/4/2025, G.U. 11/7/2025 n. 159) ; trattamento minimo 2026 : 7 954,05 € (circ. INPS 153/2025) ; plafond 57 837 € (circ. INPS 6/2026 § 12.3) ; msg INPS 4640/2023 et 251/2026 ; scheda INPS malattia ; scheda INPS assegno matrimoniale.
- Affirmations de la liste « non relues » : pause après 6 heures (d.lgs. 66/2003 art. 8) ; arrêt jusqu'à six mois pour l'employeur (d.lgs. 151/2001 art. 18) ; anticipation de la maternité (art. 17) ; congé parental à l'heure (art. 32 c. 1-ter) ; unions civiles (L. 76/2016 art. 1 c. 20) ; patto di prova écrit (c.c. 2096) ; L. 300/1970 art. 7 ; d.lgs. 66/2003 art. 4-5 ; DL 463/1983 art. 5 c. 14. L. 300/1970 art. 18 : relu sur normattiva (« tra un minimo di dodici e un massimo di ventiquattro mensilità » ; plus de quinze salariés dans l'unité ou la commune, plus de soixante en tout).

## Corrigé
7 corrections de fond (liste dans LECTURES) : délais de la sanction disciplinaire, déclaration de l'autre parent (ancien art. 51), fractions d'année de l'offerta, lavoro supplementare, ferie et préavis, préavis du congé parental, visite ambulatoriale.

## Retiré ou marqué
- Retiré : une douzaine d'affirmations écrites de mémoire (liste dans LECTURES), dont la date « 31 décembre 2024 » du troisième mois à 80 % (texte et note de l'outil).
- Marqué : CCNL Terziario (libellé de la source : chiffres lus sur le texte consolidé, pas encore confrontés à la copie CNEL) ; règles de jurisprudence dites comme telles.

## Forme
- Phrase d'attaque « mot-clé : » supprimée (`ContentPage.astro`, `HomePage.astro`) ; 40 chapeaux récrits pour porter le terme naturellement.
- FAQ : les fins de réponse de remplissage (« Chiedi il netto. », « Fatti consigliare prima. »…) remplacées par un fait lu ou un geste concret ; une soixantaine de réponses touchées dans les deux langues.
- Privacy et cookie : restes d'un autre site retirés (« numero di rate, stato dei pagamenti », lien de partage qui n'existe pas) ; la mémoire locale du navigateur (retribuzione, data di assunzione, dipendenti) est maintenant dite, alors que les pages affirmaient que rien n'était conservé.
- Libellés de trame italiens passés au tutoiement (copie du site `src/lib/libelles-trame.ts`).
- Nombres : « 4000 € » à côté de « 12.000 € » (it-IT ne groupe pas 4 chiffres) → `useGrouping: 'always'` dans `src/lib/format.ts`.
- Outils : « Contati da l'ultimo giorno » → « Contati dall'ultimo giorno » ; « Dal lunedì / Al domenica » → « Da / Fino a ».
- Accueil : le chapeau disait « due dati », le résumé « tre dati » → chapeau récrit.

## Reste à relire par un humain
1. CCNL Terziario sur le PDF déposé au CNEL (H011) : art. 148, 149, 170, 186, 192, 238, 240, 247, 254.
2. L. 207/2024 art. 1 c. 217 (troisième mois à 80 % : date retirée de l'écran, non lue).
3. Texte de fond des 23 pages : relu en italien contre les articles ci-dessus ; la version anglaise n'a été relue que pour les FAQ, les chapeaux et les phrases modifiées.
4. Règles de jurisprudence (mobbing, comporto, 180 jours) : sans arrêt cité, à valider par un avocat du travail.
5. Tout ce qui est navigateur : champs date de MiniSim, contraste, en-tête à 1 024 px.

## Défauts de factory nouveaux
9. `src/lib/format.ts` (trame) : en `it-IT`, Intl n'insère pas le séparateur de milliers pour 4 chiffres (« 4000 € ») ; les montants à 5 chiffres et les textes en ont un. Corrigé dans le site par `useGrouping: 'always'`.
10. Gabarit italien privacy/cookie du portefeuille : parle de « rate » et de « link di condivisione », et dit que rien n'est conservé alors que `mini-etat.ts` écrit dans localStorage (`remember`).
11. `enBoutons` (mini-etat.ts l. 57) ne met en boutons que les champs `choisir` : les « Sì / No » avec valeur d'exemple restent des listes, alors que le brief dit « choix ≤ 5 options en boutons ». Non modifié (règle testée de la trame) ; le plan de test donne le geste `choisir=`.
12. `check-motcle` pousse à préfixer le chapeau par « mot-clé : » ; le constructeur l'avait fait par code (`attacco`). À interdire dans le brief.

## Phase de test (reprise du 2026-11-27) — VALIDÉ (check-test-naif : 0 défaut)
- Reprise : statique, `check:navigateur` (layout, URL, premier écran, nombres, contraste, saisie) à 0 dès le passage 02 ; mais ce passage sortait à 1 sur des gestes de capture : `taper=#m-preavviso-ret` (champ dans le repli « Cambia gli altri dati », fermé) et `taper=#m-permessi104-pieno/gs` (valeurs déjà affichées : écran inchangé). Gestes corrigés dans `reports/logs/passage.sh` (`ouvrir=details[data-repli]:has(#m-preavviso-ret)` ; gestes redondants retirés), passage 03 sous verrou : exit 0, 126 images, 0 erreur JS. Captures des 3 cas relues : valeurs tapées et résultats attendus (15/1/2027 et 14/7/2027 ; 22.200–44.400 € ; 15 jours, dernier jour 30/12/2026, 750 € ; 1 jour, 12 heures).
- Version testée : `reports/test-naif-2026-11-26-tour01/version.txt`. Un seul tour (consigne de l'éditeur), aucune correction après.
- Notes : Daniela 7/7/8 ; Luca 8/8/9 ; Franco 6/6/7 → moyennes Clarté 7,0, Facilité 7,0, Utilité 8,0.
- Priorités pour la suite (synthese.md, 23 lignes) : (16) `/it/legge-104/` garde « Risposte di esempio » et « Inserisci i tuoi dati » après le choix du bouton ; (10) procédure télématique de démission cachée dans « Dettagli » ; (1, 3) date du ricorso et fourchette en euros lues comme acquises ; (17) « 3 giorni » annoncé, « 1 giorno » en part-time sans prévenir.
- Défauts de factory : 13. `PLAN-TEST` / gestes : un champ `avance` (dans le repli « Cambia gli altri dati ») ne se tape pas sans `ouvrir=` d'abord ; le plan de test devrait le générer. 14. MiniSim/mini-etat : bandeau d'exemple et verdict d'attente restent quand les seules listes non touchées ont une valeur d'exemple (vu sur legge-104). 15. « Cosa abbiamo ipotizzato » reste affiché après saisie du champ avancé.

---

# Portage des correctifs D, D3, D4, D5 de la factory — 2026-11-27 (tour 02)

## Fait
- Fichiers de trame fusionnés à trois voies (base `6bc88c2` de banc-D, trame `_trame` d85355f puis D5 d176c91) : mini-etat, mini-types (champ `date` du site gardé), MiniSim (champ date du site gardé), MiniSimAutonome, kit, NumberField, PageLayout, format (version trame), libelles-trame (version trame, ligne `it` remise au tutoiement), Exemple.astro, exemple-page.ts, scripts de contrôle (check-charte, check-reste-autre-site, onglet-neuf nouveaux), tests 26c, 27, 27b, 27c, 27d. `check:statique` complété (charte, reste-autre-site, relever-statique).
- Specs (`src/lib/mini-specs.ts`, scripts `reports/logs/portage-D-specs.py` et `portage-D5-specs.py`) : étape suivante sur les 24 outils (par issue pour giustacausa, termine, mobbing, l104, lutto, comporto, costocausa, permessi ; `sansEnsuite` motivé pour permessi et straordinari), `reponse` en gros pour la 104, exemple propre à chaque outil (fonction des valeurs, plus la persona unique du site), dates d'exemple depuis aujourd'hui (`partie: 'jours'`), mémoire `dl-lettera`, `dl-contestazione`, `dl-ter`, `dl-eta-figlio`, `decisif` sur le revenu du congedo parentale, l'argent d'abord (barème dans « Dettagli » : licenziamento, offerta, costocausa, contestazione, parentale, straordinari, visita réordonné).
- Reproches du tour 01 traités : 104 « Risposte di esempio » après clic (D) ; démission en ligne obligatoire dans l'étape suivante (d.lgs. 151/2015 art. 26 relu le 27/11, LECTURES) — la règle envoi / réception non affirmée ; date du ricorso conditionnelle (« se spedisci la contestazione il … ») ; fourchette d'indemnité avec sa condition (alerte) ; « 3 giorni (meno se part-time verticale fino al 50%) » dans le chapeau et la réponse 104 ; part-time : phrase selon le pourcentage, « oppure, se li prendi a ore » ; aide « seconda lettera » ; « Poi » de la page termine vers licenziamento.
- Pas de `<Exemple>` : aucune page n'a de texte d'exemple chiffré sous l'outil (exemples dans le fond replié).
- Contrôles : build, tsc, vitest 171/171, check:statique 0 ; passage-04 sous verrou exit 0 (130 images, 0 erreur JS).
- D6 (libellé « Affiner le calcul : N autres données ») : NON porté (arrivé pendant que le passage était en file du verrou).
- Tour 02 des testeurs (opus, un par un) : Daniela 7/7/8, Luca 7/8/9, Franco 7/7/8 → 7,0 / 7,3 / 8,3 (tour 01 : 7,0 / 7,0 / 8,0). check-test-naif : 0 défaut. VALIDÉ. Arrêt : aucune correction après le tour.
- Priorités suivantes (synthese.md) : réponse « Sì: 3 giorni » de la 104 trompeuse pour un part-time (demander l'horaire) ; 2e date du recours lue comme acquise ; accueil par situation (maquette) ; démission rangée sous « Malattia » et « Poi » vers le comporto.
- Défauts de factory : « Cosa abbiamo ipotizzato » et « (valori di esempio) » restent après saisie du champ replié (MiniSim) ; `decoupe.py` met l'accueil avant le cas du testeur dans le lot (ETAT-D4 annonçait « son cas d'abord ») ; D6 arrivé pendant la file du verrou, non porté.

---

# Tour 03 — correction de fond (permessi 104 en part-time) et portage D6 à D9 — 2026-11-27 soir

## Erreur de fond corrigée
- AVANT : l'outil `/it/legge-104/` (spec `l104`) affichait en gros « Sì: 3 giorni di permesso pagato al mese » pour tout le monde ; la réserve « meno se sei in part-time verticale… » était en petit. Faux pour Franco (part-time verticale 50 % → 1 jour).
- APRÈS : l'outil demande « Il tuo orario di lavoro » en boutons (Tempo pieno / Part-time orizzontale / Part-time verticale o misto), visible dès que des permis sont dus (hors repli, `choisir` : pas de réponse avant le choix) ; en verticale, « Le tue ore in % del tempo pieno » (décisif, hors repli). Réponse en gros : « Sì: 1 giorno di permesso pagato al mese » à 50 %, ligne dessous « part-time verticale al 50%: 3 × 50% = 1,50, arrotondato a 1 » ; > 50 % et orizzontale : 3 jours ; formule à 0 jour : pas de chiffre, « Da chiedere all’INPS » (ton attention) ; « o 2 ore al giorno » seulement pour le travailleur handicapé à temps plein (heures journalières en part-time non lues). Ton : favorable (Sì), defavorable (No).
- Moteur `permessi104` : jours entiers si verticale « superiore al 50% » (avant : ≥ 51 %, 50,5 % donnait 2 jours). Outil `permessi104` : note « 3 × N% = x, arrotondato » ; 0 jour → « da chiedere all’INPS ».
- Sources LUES le 27/11/2026 (URL et phrases dans `LECTURES-SOURCES-2026-11-26.md`, section Tour 03) : L. 104/1992 art. 33 c. 3 (normattiva ; ne dit rien du part-time) ; msg INPS 3114/2018 § 2 (formule, « arrotondato all’unità inferiore o a quella superiore a seconda che la frazione sia fino allo 0,50 o superiore », orizzontale non réduit) ; circ. INPS 45/2021 § 4-4.1 (settore privato ; verticale/misto « superiore al 50% » non réduit ; « fino al 50% » formule du msg 3114).
- Test : `tests/site-2026-11-27-l104.test.ts` (temps plein, orizzontale, verticale 50 %, 50,5 %, 60 %, 40 %, 20 %, 10 % → INPS, % vide, visibilité des champs, No).

## Autres corrections (sûres)
- Licenciement, 2e date (`termine`, contestation non envoyée) : « Ultimo giorno per il ricorso al giudice, se spedisci la contestazione il … » → « Solo dopo aver contestato entro il 15 gennaio 2027: ricorso al giudice entro il mercoledì 14 luglio 2027 ».
- Menu : la rubrique « Malattia » (démission, comporto, visite, heures sup.) devient « Contratto » (« Dimissioni, malattia, orario ») ; en anglais « Contract ». Structure de l'accueil inchangée.

## Portage factory D6 à D9 (base `_trame` d176c91 = D5, trame HEAD 32a0731)
- Copie directe (fichiers non modifiés par le site) : `.gitignore`, `scripts/check-trame.py`, `MiniSimAutonome.tsx`, `kit.tsx`, `exemple-page.ts`, `mini-etat.ts`, tests 27, 27b, 27c, 27d, testeurs-naifs, testeurs-naifs-2026-11-14 ; nouveaux tests 27e, 27f, 27g.
- Fusion trois voies : `mini-types.ts` (sans conflit, champ `date` gardé) ; `MiniSim.tsx` (1 conflit d'imports : imports de la trame + `dayNum/isoOf/dataBreve` du champ date du site) ; `libelles-trame.ts` (table en conflit : trame prise, ligne `it` au tutoiement : « La tua risposta », « Le tue risposte, riprese dalla pagina precedente », pastilles Sì / Attenzione / No, « Affina il calcolo: N altri dati », « Cambiano il risultato. Per ora »).
- `.pyc` : 15 fichiers retirés de l'index (`git rm --cached`), `__pycache__/` dans `.gitignore`. Pas d'assouplissement l. 84 ni d'appel conditionnel d'`exempleEnLigne` dans ce site : rien à retirer.
- Ton : seule la spec `l104` a une `reponse` (jugement) ; les autres cartes `verdict` n'ont pas de `reponse` → pas de ton. Contraste des tons sur le fond réel du résultat (`--tinta` #FBEFF0) : favorable 6,35, attention 6,32, défavorable 7,40 ; pastilles 6,49 / 6,37 / 6,80.
- Contrôles : tsc 0, vitest 206/206, build OK, check:statique 0 (`reports/logs/check-statique-tour03.log`). Commits 84d82f2, de5754a.
- Passage 05 sous verrou (`reports/logs/passage-05.log`) : exit 0, 130 images, erreurs JS 0 (console.error compris, D9). Vu à l'écran : Franco « Sì: 1 giorno di permesso pagato al mese » en vert, pastille « Sì », ligne « 3 × 50% = 1,50, arrotondato a 1 » ; boutons d'exemple enfoncés (« No » de « È ricoverato », « Tempo pieno » de permessi104 avec la mention « Esempio: tempo pieno… ») ; Daniela « Solo dopo aver contestato entro il 15 gennaio 2027… » ; menu « Contratto ».
- Tour 03 des testeurs (opus, un par un) : Daniela 8/7/8, Luca 8/7/8, Franco 7/7/8 → 7,7 / 7,0 / 8,0 (tour 02 : 7,0 / 7,3 / 8,3). check-test-naif : 0 défaut. VALIDÉ. Arrêt : aucune correction après le tour.
- Reproches qui restent (synthese.md) : 2e date du recours encore lue « jusqu'en juillet » ; 104 « 1 giorno » ou « 12 ore » et phrase « arrotonda per difetto fino a ,50 » ; « 15 giorni » en gros au lieu de l'ultimo giorno ; accueil centré sur le licenciement.
- Défauts de factory : libellé D6 « Cambia il risultato. Per ora » lu comme un ordre (Luca) ; pastille D8 « Sì » redondante au-dessus d'une réponse qui commence déjà par « Sì: » (Franco) ; phrase de mémoire « Teniamo la tua scelta » sans dire quelle scelta (Daniela).
