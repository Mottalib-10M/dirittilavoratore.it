# Synthèse — tour 01 (2026-11-27), dirittilavoratore.it

Version testée : voir `version.txt`. Captures : passage du 27/11 sous verrou, sortie 0 (passage-03).
Consigne de l'éditeur : un seul tour, aucune correction après le tour. Toutes les décisions sont donc « non retenu pour ce tour » ; « à corriger » dans la raison signale ce qui mérite un correctif au prochain passage.

## Notes

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 — Daniela (licenziata) | 7 | 7 | 8 |
| 2 — Luca (dimissioni) | 8 | 8 | 9 |
| 3 — Franco (104) | 6 | 6 | 7 |
| Moyenne | **7,0** | **7,0** | **8,0** |

## Difficultés

| # | Testeur | Difficulté | Décision |
|---|---|---|---|
| 1 | T1 | 09 : la date du ricorso (14/7/2027) se lit comme acquise alors qu'elle vaut pour un envoi le 15/1 | non retenu pour ce tour — à corriger : marquer la date conditionnelle (« se spedisci il 15 gennaio… ») |
| 2 | T1 | 09/10 : jargon non traduit dans les résultats (impugnare per iscritto, ricorso, conciliazione, mensilità) | non retenu pour ce tour — à corriger : libellé courant + terme juridique entre parenthèses |
| 3 | T1 | 10 : fourchette 22.200–44.400 € sans ses conditions (juge ou accord, contestation dans les 60 jours) | non retenu pour ce tour — à corriger : une ligne de condition sous le montant |
| 4 | T1, T2 | Exemples pré-remplis pris pour de vrais résultats ; exemple bruité (figlio, IV livello sur des pages sans rapport) | non retenu pour ce tour — à corriger : exemple propre à chaque page (mémoire partagée de la trame en cause) |
| 5 | T1 | Accueil : pas d'outil unique « mi hanno licenziato » (date + euros) | non retenu pour ce tour — changement d'écran, maquette d'abord |
| 6 | T1 | 09 : bouton « Poi » vers les coûts au lieu de « quanto ottengo » | non retenu pour ce tour — à corriger : enchaîner vers /it/licenziamento/ |
| 7 | T1 | 09 : aide « O i motivi, se sono arrivati dopo. » obscure | non retenu pour ce tour — à corriger : « Se i motivi ti sono arrivati con una seconda lettera, metti la data di quella. » |
| 8 | T1 | « La regola in breve » en bloc d'une vingtaine de lignes | non retenu pour ce tour — à corriger : 3-4 puces |
| 9 | T2 | 11 : départ du préavis le 16/12 non expliqué à côté de la date | non retenu pour ce tour — à corriger : raison sous « Il preavviso parte » |
| 10 | T2 | 11 : procédure télématique obligatoire cachée dans « Dettagli » | non retenu pour ce tour — à corriger en priorité : risque de démission non valable, à sortir du repli |
| 11 | T2 | 11 : « Poi: Periodo di comporto » hors sujet | non retenu pour ce tour — à corriger : suite vers ferie/TFR après démission |
| 12 | T2 | Menu : « Preavviso di dimissioni » rangé sous « Malattia » | non retenu pour ce tour — à corriger : rubrique « Dimissioni » (vérifier l'en-tête à 1 024 px) |
| 13 | T2 | Accueil : ne parle que de licenciement | non retenu pour ce tour — maquette d'abord (entrées par situation) |
| 14 | T2 | « Cosa abbiamo ipotizzato » reste après saisie de la retribuzione | non retenu pour ce tour — composant de la trame (MiniSim), défaut de factory noté |
| 15 | T2 | Libellé « Giorno in cui l'azienda riceve le dimissioni » ambigu | non retenu pour ce tour — à corriger après vérification de la règle (date de transmission télématique) sur source officielle |
| 16 | T3 | 12 : après le choix « Un familiare che assisto », le résultat garde « Risposte di esempio » et « Inserisci i tuoi dati per vedere la risposta. » sous « 3 giorni » (vu sur la capture) | non retenu pour ce tour — à corriger en priorité : vrai défaut d'affichage (bandeau d'exemple et verdict d'attente tant que les listes à valeur d'exemple ne sont pas touchées ; mini-etat de la trame probablement en cause) |
| 17 | T3 | « 3 giorni » annoncé partout, puis « 1 giorno » en part-time sans prévenir | non retenu pour ce tour — à corriger : dans les chapeaux 104, « 3 giorni (meno se sei part-time verticale fino al 50%) » |
| 18 | T3 | Données personnelles : aucune réponse visible sur son parcours (privacy dans un pied de page fermé) | non retenu pour ce tour — à corriger : une ligne « I tuoi dati restano sul telefono » près du simulateur (la phrase mémoire existe mais n'apparaît qu'après saisie) |
| 19 | T3 | 13 : « 1 giorno » ou « 12 ore », lequel vaut ? | non retenu pour ce tour — à corriger : « oppure, se li prendi a ore, 12 ore in tutto » |
| 20 | T3 | 13 : seuil 50/51 % non expliqué pour son cas | non retenu pour ce tour — à corriger : phrase conditionnelle selon le pourcentage |
| 21 | T3 | Accueil : la 104 n'est pas visible | non retenu pour ce tour — maquette d'abord (même sujet que 5 et 13) |
| 22 | T3 | 12 : question « 74 % o malattia oncologica » embrouille | non retenu pour ce tour — à corriger : la poser seulement si « Io » |
| 23 | T3 | Sigles et jargon (INPS, verbale, CCNL) | non retenu pour ce tour — à corriger : sigle développé à la première mention |

## Verdict
Aucune note sous 6, moyennes 7,0 / 7,0 / 8,0 : seuil atteint de justesse (Franco à 6 en Clarté et Facilité). Priorités du prochain passage : 16 (affichage), 10 (validité de la démission), 1 et 3 (fausse sécurité sur date et montant), 17.
