# Synthèse — tour 03 (2026-11-27 soir), dirittilavoratore.it

Version testée : voir `version.txt` (correction de fond 104 : horaire demandé, jours vrais en part-time verticale ; portage D6 à D9 ; 2e date du recours ; rubrique « Contratto »). Captures : passage-05 sous verrou, sortie 0, 130 images, 0 erreur JS (console.error compris). Testeurs neufs, modèle opus, lancés un par un.
Consigne : un seul tour, aucune correction après le tour. Toutes les décisions sont donc « non retenu pour ce tour » ; « à corriger » dans la raison signale ce qui mérite un correctif au prochain passage.

## Notes

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 — Daniela (licenziata) | 8 | 7 | 8 |
| 2 — Luca (dimissioni) | 8 | 7 | 8 |
| 3 — Franco (104) | 7 | 7 | 8 |
| Moyenne | **7,7** | **7,0** | **8,0** |

Tour 02 : 7,0 / 7,3 / 8,3. Clarté en hausse, Facilité et Utilité en légère baisse, toutes au seuil ou au-dessus ; aucune note sous 7.

## Correction de fond, vue par les testeurs
- 104 : Franco lit « Sì: 1 giorno di permesso pagato al mese » et le calcul « 3 × 50% = 1,50, arrotondato a 1 » ; il le retrouve sur la 2e page (« coerenza lo rassicura »). Plus de « 3 giorni » en gros pour un part-time à 50 %.
- 2e date : Daniela lit encore « allora ho tempo fino a luglio? » (ligne 1), malgré « Solo dopo aver contestato entro il… ».
- Menu « Contratto » : Luca trouve la démission, « ma deve sapere che le dimissioni stanno sotto Contratto ».

## Difficultés

| # | Testeur | Difficulté | Décision |
|---|---|---|---|
| 1 | T1 | 09 : « ricorso entro il 14 luglio » encore lu comme acquis ; la phrase « se spedisci prima… » est grise et plus bas | non retenu pour ce tour — à corriger : dire dans la ligne « 180 giorni dal giorno in cui spedisci la lettera » |
| 2 | T1 | 09 : « Hai già spedito l'impugnazione? » incompris | non retenu pour ce tour — à corriger : « Hai già mandato la lettera in cui contesti il licenziamento? » |
| 3 | T1 | 10 : indemnité brute ou nette ? réponse en FAQ seulement | non retenu pour ce tour — à corriger avec une source fiscale lue |
| 4 | T1 | 09 : « conciliazione » non expliquée | non retenu pour ce tour — à corriger : mot simple + terme entre parenthèses |
| 5 | T1 | 09/10 : à qui demander de l'aide (syndicat, avocat) | non retenu pour ce tour — aucune source lue sur ce point |
| 6 | T1, T2, T3 | « La regola in breve » : bloc de texte long | non retenu pour ce tour — paragraphe citable exigé (check-seo §21) ; puces ou tableau à étudier |
| 7 | T1 | « Teniamo la tua scelta… » : quelle scelta ? | non retenu pour ce tour — libellé de la trame ; à remonter à la factory |
| 8 | T1, T2, T3 | Accueil centré sur le licenciement | non retenu pour ce tour — changement d'écran, maquette d'abord |
| 9 | T1 | 10 : la date tapée sur 09 n'est pas reprise sur 10 | non retenu pour ce tour — à vérifier : mémoire `dl-lettera` dans le geste de capture (téléphones neufs séparés ?) |
| 10 | T2 | 11 : « 15 giorni » en gros, l'ultimo giorno (30/12) plus petit | non retenu pour ce tour — à corriger : l'ultimo giorno en gros (maquette, la réponse change de nature) |
| 11 | T2 | 11 : parenthèse « (nel Terziario il 1° o il 16 del mese) » qui coupe la ligne | non retenu pour ce tour — à corriger : note sous la ligne |
| 12 | T2 | 11 : « Giorno in cui l'azienda riceve le dimissioni » ambigu | non retenu pour ce tour — règle envoi / réception non sourcée |
| 13 | T2 | 11 : « Terziario: Sì » préréglé | non retenu pour ce tour — à corriger : aide « lo trovi sulla busta paga (CCNL applicato) » |
| 14 | T2 | 11 : « Affina il calcolo… Cambia il risultato. Per ora » lu comme un ordre | non retenu pour ce tour — libellé D6 de la factory (validé par l'éditeur) ; remonté |
| 15 | T2 | 11 : « Poi: Periodo di comporto » hors sujet | non retenu pour ce tour — à corriger : `related` de preavviso |
| 16 | T2 | Menu : la démission sous « Contratto » pas évidente | non retenu pour ce tour — rubrique renommée ce tour ; à revoir avec l'accueil par situation |
| 17 | T3 | 13 : « 1 giorno » ou « 12 ore » : lequel vaut | non retenu pour ce tour — à corriger : « oppure, a ore, al massimo 12 ore in tutto nel mese (20 ore ÷ 5 giorni × 3) » (formule msg 3114 lue) |
| 18 | T3 | Données personnelles : rien près de l'outil avant saisie | non retenu pour ce tour — phrase de mémoire de la trame (après saisie) ; ligne sous l'outil à envisager |
| 19 | T3 | 13 : « arrotonda per difetto fino a ,50 » incompréhensible | non retenu pour ce tour — à corriger : « fino a mezzo giorno l'INPS arrotonda in giù » |
| 20 | T3 | 12 : % à calculer soi-même (aide « 20 ore su 40 = 50% ») | non retenu pour ce tour — à étudier : ses heures et celles du temps plein, comme sur la page 13 |
| 21 | T3 | 12 : « Invalidità… (tua o di un figlio minorenne) » ambigu | non retenu pour ce tour — à corriger : « Tu, che lavori, hai…? » |
| 22 | T3 | 13 : titre en heures pour qui cherche des jours | non retenu pour ce tour — à corriger : « quanti giorni (o ore) » |
| 23 | T3 | 12 : pastille « sì » au-dessus de « Sì: 1 giorno » redondante ; « lavoro agile » | non retenu pour ce tour — pastille = règle D8 de la factory (remontée) ; « lavoro agile » : mot simple à ajouter |
| 24 | T3 | 12/13 : boutons « Poi » qui renvoient l'un à l'autre | non retenu pour ce tour — `related` à revoir |

## Verdict
Aucune note sous 6, moyennes 7,7 / 7,0 / 8,0 : seuil atteint, site toujours VALIDÉ. Priorités du prochain passage : 1 (2e date, encore), 17 et 19 (heures et arrondi de la 104), 10 (ultimo giorno en gros, maquette), 8 (accueil par situation, maquette).
