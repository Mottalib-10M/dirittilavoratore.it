# Synthèse — tour 02 (2026-11-27), dirittilavoratore.it

Version testée : voir `version.txt` (portage des correctifs D, D3, D4, D5 de la factory ; D6 non porté). Captures : passage-04 sous verrou, sortie 0, 130 images, 0 erreur JS. Testeurs neufs, modèle opus, lancés un par un.
Consigne : un seul tour, aucune correction après le tour. Toutes les décisions sont donc « non retenu pour ce tour » ; « à corriger » dans la raison signale ce qui mérite un correctif au prochain passage.

## Notes

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 — Daniela (licenziata) | 7 | 7 | 8 |
| 2 — Luca (dimissioni) | 7 | 8 | 9 |
| 3 — Franco (104) | 7 | 7 | 8 |
| Moyenne | **7,0** | **7,3** | **8,3** |

Tour 01 : 7,0 / 7,0 / 8,0 (Franco 6 / 6 / 7). Gardé en Clarté, amélioré en Facilité et Utilité ; plus aucune note à 6.

## Reproches du tour 01, vus ce tour
- 104 « Risposte di esempio » après le clic : disparu (capture 12, aucun testeur ne le relève).
- Démission en ligne obligatoire : dans l'étape suivante, relevée comme « utilissimo » par Luca.
- Date du recours conditionnelle et fourchette avec sa condition : la condition est lue (« avviso onesto ») ; la 2e date reste lue comme un risque par Daniela (ligne 1).
- « 3 giorni » / part-time : la réserve est dite mais en petit sous une réponse « Sì: 3 giorni » en gros (ligne 15).

## Difficultés

| # | Testeur | Difficulté | Décision |
|---|---|---|---|
| 1 | T1 | 09 : la 2e date (ricorso 14/7/2027) se lit encore comme « j'ai jusqu'en juillet » | non retenu pour ce tour — à corriger : la présenter comme un après (« Dopo aver spedito la lettera: … ») |
| 2 | T1 | 09 : « Hai già spedito l'impugnazione? » incompris ; « Esempio: No » sous les boutons | non retenu pour ce tour — à corriger : « Hai già mandato la lettera per contestare il licenziamento? » ; l'aspect du bouton d'exemple est une décision de l'éditeur (actuel gardé) |
| 3 | T1 | 09/10 : rien ne dit à qui s'adresser (syndicat, avocat) pour la lettre et le recours | non retenu pour ce tour — à corriger seulement avec une source lue (art. 6 L. 604/1966 ne le dit pas) |
| 4 | T1 | 10 : « Poi » renvoie à la page termine d'où elle vient (boucle) | non retenu pour ce tour — à corriger : `related[0]` de licenziamento → costocausa |
| 5 | T1 | 10 : l'indemnité s'ajoute-t-elle au TFR / à la NASpI ? | non retenu pour ce tour — TFR et NASpI hors site, aucune source lue |
| 6 | T1, T2, T3 | Jargon (impugnare, mensilità, ricorso, conciliazione, PEC, reintegrazione, lavoro agile) | non retenu pour ce tour — à corriger : mot courant + terme entre parenthèses |
| 7 | T1, T2, T3 | Accueil centré sur le licenciement : démission et 104 au 5e écran | non retenu pour ce tour — changement d'écran, maquette d'abord (entrées par situation) |
| 8 | T1 | Accueil : « Il tuo regime: Tutele crescenti » sur l'exemple, lu comme son cas | non retenu pour ce tour — la mention d'exemple est là ; libellé « Regime dell'esempio » à envisager |
| 9 | T1, T2, T3 | « La regola in breve » : bloc de 15-20 lignes | non retenu pour ce tour — paragraphe citable de 120 mots exigé (check-seo §21) ; puces à étudier |
| 10 | T2 | 11 : 15 jours mais dernier jour le 30/12 (relu deux fois) | non retenu pour ce tour — à corriger : ligne « lavori normalmente fino al 15/12 » |
| 11 | T2 | 11 : « Cambia gli altri dati (valori di esempio) » et « Cosa abbiamo ipotizzato » restent après saisie | non retenu pour ce tour — libellé du repli changé par D6 (non porté) ; composant de la trame |
| 12 | T2 | 11 : « Giorno in cui l'azienda riceve le dimissioni » ambigu | non retenu pour ce tour — règle envoi / réception non sourcée : ne rien affirmer |
| 13 | T2 | Menu : « Preavviso di dimissioni » rangé sous « Malattia » | non retenu pour ce tour — à corriger : rubrique « Dimissioni e malattia » (vérifier l'en-tête à 1 024 px) |
| 14 | T2 | 11 : « Poi: Periodo di comporto » hors sujet | non retenu pour ce tour — à corriger : `related` de preavviso |
| 15 | T3 | 12 : « Sì: 3 giorni » en gros, la réserve part-time en petit ; il est à 50 % | non retenu pour ce tour — à corriger en priorité : demander l'horaire dans l'outil l104 ou dire « 3 giorni a tempo pieno » dans la réponse |
| 16 | T3 | 13 : « 1 giorno » ou « 12 ore » : lequel vaut, et pourquoi 1,5 donne 1 | non retenu pour ce tour — à corriger : « oppure, a ore, fino a 12 ore in tutto » ; arrondi dit dans la note (msg INPS 3114/2018 lu) |
| 17 | T3 | Données personnelles : aucune phrase près de l'outil avant saisie | non retenu pour ce tour — phrase de mémoire de la trame (après saisie seulement) ; une ligne sous l'outil à envisager |
| 18 | T3 | 12 : « Invalidità… (tua o di un figlio minorenne) » lu comme celle de sa femme | non retenu pour ce tour — à corriger : « Sei tu, il lavoratore, …? » |
| 19 | T3 | 12 : « Congedo straordinario… da verificare » sans suite | non retenu pour ce tour — à corriger : lien vers la page congedo straordinario |
| 20 | T3 | « Radif Partners – editore di simulatori » : qui sont-ils ? | non retenu pour ce tour — page Chi siamo existante |

## Verdict
Aucune note sous 6, moyennes 7,0 / 7,3 / 8,3 : seuil atteint, notes gardées ou améliorées. Priorités du prochain passage : 15 (réponse 104 à temps plein trompeuse pour un part-time), 1 (2e date), 7 (accueil par situation, maquette), 13-14 (rangement de la démission).
