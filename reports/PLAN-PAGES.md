# Plan de pages et paramètres — Diritti del lavoratore IT (site n° 16) — 2026-11-26

Liste fermée (§2.0.2, §3, §9.3). Langues : `it` + `en` (mêmes pages, mêmes outils). Une page = une requête-cible mesurée = **une question
et un outil qu'aucune autre page ne porte**, ni sur ce site ni sur un site du portefeuille. Chiffres : jamais dans le texte, toujours
`params-2026.json` / `params-2027.json` + moteur testé.

Statut des paramètres : **lu** = lu sur la source officielle citée le 2026-11-26 ; **extrait** = repris d'un résultat de recherche ou d'une
source secondaire, non relu sur le texte officiel ; **non lu** = à lire avant d'écrire la page concernée.

## Frontières avec le portefeuille (règle absolue)

| Site voisin | Ce qu'il porte | Ce que ce site NE fait PAS |
|---|---|---|
| **calcolalordonetto.it (PROTÉGÉ)** | netto, busta paga, RAL, TFR, buonuscita, tredicesima/quattordicesima, paga oraria, **ferie e permessi non goduti** (ROL, ex festività), costo aziendale | aucun calcul de net, de TFR, de ferie/ROL ; requête « ferie non godute » **retirée** ; « permessi retribuiti » limité aux permis par événement prévus par la loi (pas de ROL) ; « straordinari » = limites légales et majoration brute, jamais le net. **Aucun lien**, aucune mention. |
| quantonaspi.it | NASpI : montant, durée, demande, NASpI après licenciement/démission | aucun montant ni condition de NASpI ; on dit seulement « la NASpI est une autre question » sans lien (§6.5). |
| modulidacompilare.it | `dimissioni-online` : promemoria du formulaire, dernier jour selon un préavis tapé, 7 jours de révocation | requêtes « dimissioni online » et « dimissioni telematiche » **retirées** ; notre page « preavviso dimissioni » ne rend que la durée par CCNL × niveau × ancienneté et l'indemnité de préavis non effectué. |
| bonusisee.it | bonus mamme, nuovi nati, asilo nido, assegno unico | aucun bonus ; congés seulement (durée, indemnité INPS). |
| Registre `IDEES-DEJA-ETUDIEES.md` | « legge 104 IT 42 k », « malattia 63 k », « obblighi datore IT » NO-GO | ici côté salarié, sans duplication d'un site existant. |

## Compte de pages

| Bloc | IT | EN | Total |
|---|---|---|---|
| Accueil + 23 pages de contenu | 24 | 24 | 48 |
| Service (metodo e fonti, chi siamo, politica editoriale, contatti, note legali, privacy, cookie, widget) | 8 | 8 | 16 |
| Racine de redirection, `/embed/` | — | — | 2 |
| **Total** | | | **≈ 66 / 100** |

Réserve ≈ 30 pages : préavis et comporto par CCNL (« preavviso ccnl metalmeccanici », « comporto ccnl commercio »…) **seulement après mesure KP**
(non mesuré, §2.0.2).

Personnage d'exemple unique (`params.exemple`, §9.3) : dipendente privato a tempo pieno, CCNL Terziario (Confcommercio) IV livello,
assunto il 1/3/2019 (dopo il 7/3/2015, regime « tutele crescenti »), retribuzione mensile di riferimento 2 000 € lordi, azienda di 25 dipendenti,
5 giorni a settimana, un figlio nato il 10/9/2022.

## Les pages (IT ; EN = même outil sous `/en/<slug-en>/`)

| # | Slug IT / EN | Requête-cible (tranche, enchère) | La question de la page | L'outil (unique) | Textes |
|---|---|---|---|---|---|
| 0 | `/` | — (hub) | Quale tutela mi spetta, in breve ? | Check : data di assunzione, dipendenti, CCNL → regime licenziamento (tutele crescenti / art. 18 / L. 604), preavviso, comporto, congedi disponibili | sintesi |
| 1 | `licenziamento` / `dismissal` | licenziamento (100 k – 1 M, 3,07 €) | Se il licenziamento è illegittimo, quante mensilità mi spettano ? | Data assunzione (prima/dopo 7/3/2015), dipendenti (soglie art. 18 c. 8), anni, retribuzione → fourchette min–max en mensualités et en € selon le régime | d.lgs. 23/2015 artt. 1, 3, 9 ; L. 300/1970 art. 18 ; L. 604/1966 art. 8 ; C. cost. 194/2018, 118/2025, 174/2026 |
| 2 | `licenziamento-giusta-causa` / `dismissal-for-just-cause` | licenziamento per giusta causa (1-10 k, 1,27 €) | La procedura del mio licenziamento disciplinare è regolare ? | Dates : contestazione, ricezione, difese, licenziamento → vizi (5 giorni non rispettati, nessuna contestazione, motivi mancanti) → tutela art. 4 (mensilità per vizio formale) | c.c. art. 2119 ; L. 300/1970 art. 7 ; L. 604/1966 art. 2 ; d.lgs. 23/2015 art. 4 ; C. cost. 150/2020 |
| 3 | `giustificato-motivo-oggettivo` / `economic-dismissal` | licenziamento per giustificato motivo oggettivo (1-10 k, 2,08 €) | L'offerta di conciliazione che mi propongono è quella di legge ? | Anni, retribuzione, dipendenti → offerta minima art. 6 (1 mensilità/anno, 3–27 ; dimezzata piccole imprese), esente IRPEF e contributi, scade col termine d'impugnazione | d.lgs. 23/2015 artt. 6, 9 ; C. cost. 128/2024 (reintegro se fatto insussistente) |
| 4 | `impugnazione-licenziamento` / `challenging-a-dismissal` | impugnazione licenziamento (1-10 k, 4,02 €) | Quanto mi costa fare causa ? | Reddito, valore → contributo unificato (esente sotto 3 × limite art. 76), patrocinio a spese dello Stato sì/no | DPR 115/2002 artt. 9 c. 1-bis, 13, 76 ; DM 22/4/2025 |
| 5 | `termine-impugnazione-licenziamento` / `dismissal-challenge-deadline` | termine impugnazione licenziamento (1-10 k, 4,27 €) | Entro che giorno devo impugnare e depositare ? | Data ricezione (o motivi) → ultimo giorno 60 gg ; data invio impugnazione → ultimo giorno 180 gg ; rifiuto conciliazione → +60 gg | L. 604/1966 art. 6 ; C. cost. 212/2020 ; computo termini (non lu) |
| 6 | `contestazione-disciplinare` / `disciplinary-charge` | contestazione disciplinare (1-10 k, 1,25 €) | Fino a quando posso difendermi e cosa rischio ? | Data ricezione → ultimo giorno difese (5 gg o CCNL), prima data possibile della sanzione, sanzioni massime (multa 4 ore, sospensione 10 gg) in € sur la paie de l'exemple, 20 gg pour le collegio | L. 300/1970 art. 7 |
| 7 | `mobbing` / `workplace-bullying` | mobbing (10-100 k, 0,77 €) | Ho gli elementi per parlare di mobbing ? | Diario : condotte, durata, effetti sanitari → elementi presenti/mancanti selon la Cassazione + date de prescription | c.c. art. 2087 (non lu) ; prescription (non lu) ; jurisprudence (non lu) |
| 8 | `preavviso-dimissioni` / `resignation-notice` | preavviso dimissioni (1-10 k, 0,25 €) | Quanti giorni di preavviso devo dare con il mio CCNL ? | CCNL × livello × anzianità → giorni, data di fine (décorrence 1/16 commerce), indemnité si non effectué | c.c. art. 2118 ; CCNL (non lu) |
| 9 | `periodo-di-comporto` / `sick-leave-job-protection` | periodo di comporto (1-10 k, 0,02 €) | Quanti giorni di malattia mi restano prima del comporto ? | CCNL × anzianità + jours déjà pris → jours restants, date de fin | c.c. art. 2110 ; CCNL (non lu) |
| 10 | `orari-visita-fiscale` / `sick-leave-home-visit-hours` | orari visita fiscale (10-100 k, 0,02 €) | Quando devo essere a casa, e cosa perdo se manco ? | Date du certificat → plages 10-12 / 17-19 chaque jour + perte d'indemnité 1re / 2e / 3e absence sur l'indemnité INPS de l'exemple | msg INPS 4640/2023 ; scheda INPS ; DL 463/1983 art. 5 c. 14 |
| 11 | `legge-104` / `law-104-benefits` | legge 104 (10-100 k, 1,48 €) | Quali agevolazioni di lavoro mi spettano con la 104 ? | Profil (lavoratore con disabilità grave / familiare : grado, convivenza, genitori > 65) → permessi, sede, lavoro agile, congedo straordinario, 10 ore L. 106/2025 : oui/non | L. 104/1992 art. 33 ; L. 106/2025 artt. 1-2 |
| 12 | `permessi-legge-104` / `law-104-paid-leave-hours` | permessi legge 104 (1-10 k, 1,82 €) | Quante ore di permesso 104 ho questo mese ? | Ore giornaliere, part-time (orizzontale/verticale/misto, %), giorni lavorati → 3 giorni o ore equivalenti, ou 2 h/1 h giornaliere | L. 104/1992 art. 33 c. 2, 3, 6 ; circ. INPS part-time (non lu) |
| 13 | `congedo-straordinario-104` / `extended-carer-leave` | congedo straordinario legge 104 (1-10 k, 1,63 €) | Quanto prendo al mese in congedo straordinario ? | Retribuzione voci fisse → indennità mensile, plafond annuel 2026/2027, giorni residui sui 2 anni | d.lgs. 151/2001 art. 42 cc. 5–5-ter ; circ. INPS 6/2026 |
| 14 | `aspettativa-retribuita-104` / `paid-carer-leave-or-unpaid` | aspettativa retribuita 104 (1-10 k, 1,44 €) | Mi spetta un'assenza pagata o solo non retribuita, e quanto ne resta ? | Jours déjà pris en congedo straordinario + congedo per gravi motivi → reste sur le plafond commun de 2 ans, retribuito ou non | L. 53/2000 art. 4 c. 2 ; d.lgs. 151/2001 art. 42 c. 5-bis ; L. 106/2025 art. 1 |
| 15 | `maternita-obbligatoria` / `compulsory-maternity-leave` | maternità obbligatoria (1-10 k, 4,12 €) | Da quando a quando sono in maternità e quanto prendo ? | Data presunta parto + option (2+3 / 1+4 / tutto dopo) → dates de début et fin, indemnité 80 % | d.lgs. 151/2001 artt. 16, 20, 22 |
| 16 | `maternita-facoltativa` / `optional-maternity-leave` | maternità facoltativa (1-10 k, 2,96 €) | Quanti mesi di congedo restano alla madre e alla coppia ? | Mois déjà pris par chaque parent, parent seul, père ≥ 3 mois → reste mère / père / couple (6, 6-7, 10-11, 11) | d.lgs. 151/2001 art. 32 |
| 17 | `congedo-parentale` / `parental-leave-pay` | congedo parentale (10-100 k, 1,82 €) | Quanto mi pagano per ogni mese di congedo parentale ? | Âge de l'enfant, mois déjà indemnisés, revenu → mois à 80 % / 30 % / non indemnisé (seuil 2,5 × TM), € par mois | d.lgs. 151/2001 art. 34 ; L. 199/2025 c. 219 ; msg INPS 251/2026 ; circ. INPS 153/2025 |
| 18 | `congedo-paternita` / `paternity-leave` | congedo paternità (1-10 k, 1,82 €) | Quando posso prendere i 10 giorni e quanto prendo ? | Data presunta/effettiva parto, parto plurimo → fenêtre (−2 mois / +5 mois), jours (10/20), indemnité 100 %, date de préavis (5 j) | d.lgs. 151/2001 artt. 27-bis, 29 |
| 19 | `congedo-matrimoniale` / `marriage-leave` | congedo matrimoniale (1-10 k, 0,14 €) | Quanti giorni ho e chi li paga ? | Qualifica (operaio/impiegato), settore, data matrimonio → jours CCNL, assegno INPS 7 giorni (operai non occupati), date limite demande (1 an) | INPS scheda ; CCNL (non lu) |
| 20 | `congedo-per-lutto` / `bereavement-leave` | congedo per lutto (1-10 k, 0,02 €) | Mi spettano i 3 giorni per questo lutto ? | Lien de parenté, convivenza, jours déjà pris dans l'année → droit oui/non, jours restants, fenêtre d'utilisation | L. 53/2000 art. 4 c. 1 ; DM 278/2000 (non lu) |
| 21 | `congedo-malattia-figlio` / `sick-child-leave` | congedo malattia figlio (1-10 k, 1,82 €) | Quanti giorni posso stare a casa per il figlio malato ? | Âge de l'enfant, jours déjà pris par chaque parent → illimité (< 3 ans) ou 10 jours/an (3-14 ans), reste | d.lgs. 151/2001 art. 47 ; L. 199/2025 (non lu) |
| 22 | `permessi-retribuiti` / `paid-leave-for-events` | permessi retribuiti (1-10 k, —) | Per questo evento ho un permesso pagato per legge ? | Événement (lutto/grave infermità, donazione sangue, seggio elettorale, visite L. 106/2025, 104…) → permis légal, durée, qui paie ; ROL/ex festività exclus (voir frontières) | L. 53/2000 art. 4 ; L. 106/2025 art. 2 ; autres (non lus) |
| 23 | `straordinari` / `overtime-limits` | straordinari (1-10 k, —) | Sto superando i limiti di legge sugli straordinari ? | Heures/semaine sur 4 mois, heures sup. de l'année → moyenne vs 48 h, total vs 250 h, majoration brute CCNL | d.lgs. 66/2003 artt. 4, 5 |

Règle §9.3 : aucune paire de pages ne porte le même outil. Paires sensibles vérifiées : 1 (fourchette d'indemnité sur le fond) ≠ 2 (vice
de procédure, art. 4) ≠ 3 (offre de conciliation, art. 6) ; 4 (coût) ≠ 5 (dates) ; 13 (montant) ≠ 14 (reste sur le plafond commun) ;
16 (mois restants) ≠ 17 (€ par mois) ; 20 (lutto seul) ≠ 22 (catalogue par événement, lutto renvoie à 20).

## Paramètres sourcés

URL normattiva : `https://www.normattiva.it/uri-res/N2Ls?<urn>~art<N>` (texte vigente lu le 2026-11-26). Valeurs identiques 2026 et 2027
sauf mention ; « 2027 non publié » = à reprendre à la circulaire INPS de janvier 2027.

| Paramètre | Valeur 2026 | 2027 | Source | Statut |
|---|---|---|---|---|
| Impugnazione stragiudiziale | 60 jours depuis la réception de la communication écrite (ou des motifs si séparés) | = | urn:nir:stato:legge:1966-07-15;604~art6 | lu |
| Dépôt / conciliation | 180 jours « successivi » ; si conciliation refusée ou sans accord : 60 jours depuis le refus | = | idem ; C. cost. 212/2020 (note lue en partie) | lu |
| Point de départ des 180 jours (date d'envoi de l'impugnazione) | jurisprudence de cassation | = | — | extrait |
| Computo dei termini (dies a quo, report au jour ouvré) ; sospensione feriale exclue en matière de travail (L. 742/1969 art. 3) | — | — | c.p.c. art. 155 ; L. 742/1969 | non lu |
| Forme du licenciement | écrit + motifs, sinon inefficace | = | urn:nir:stato:legge:1966-07-15;604~art2 | lu |
| Tutele crescenti : indemnité (licenciement sans motif) | 6 à 36 mensualités de la « retribuzione di riferimento TFR », non soumise à cotisations ; la formule « 2 par année » est censurée (C. cost. 194/2018) | = | urn:nir:stato:decreto.legislativo:2015-03-04;23~art3 | lu |
| Réintégration (fait matériel inexistant) | réintégration + indemnité ≤ 12 mensualités ; étendue au GMO (C. cost. 128/2024) | = | idem art. 3 c. 2 | lu |
| Vice de forme / procédure | 2 à 12 mensualités (formule « 1 par année » censurée, C. cost. 150/2020) | = | ~art4 | lu |
| Offerta di conciliazione | 1 mensualité par année ; min 3, max 27 ; non imposable IRPEF ni cotisations ; chèque de banque ; dans le délai d'impugnazione | = | ~art6 | lu |
| Petites entreprises (sous les seuils art. 18 c. 8-9) | montants des art. 3 c. 1, 4, 6 **divisés par deux** ; plafond de 6 supprimé (C. cost. 118/2025) → 3–18, 1–6, 1,5–13,5 (calcul) | = | ~art9 | lu |
| Seuils art. 18 | > 15 salariés par unité ou dans la commune (> 5 agricole) ; > 60 au total | = | urn:nir:stato:legge:1970-05-20;300~art18 | lu |
| Embauchés avant le 7/3/2015, > 15 salariés | indemnité 12 à 24 mensualités (« altre ipotesi ») | = | idem art. 18 | lu (partie) |
| Embauchés avant le 7/3/2015, petites entreprises | réembauche ou 2,5 à 6 mensualités ; jusqu'à 10 (> 10 ans) et 14 (> 20 ans) **quel que soit l'effectif** (C. cost. 174/2026, G.U. 28/10/2026) | = | urn:nir:stato:legge:1966-07-15;604~art8 | lu |
| Date pivot tutele crescenti | 7/3/2015 (entrée en vigueur du d.lgs. 23/2015) | = | page normattiva du décret (« in vigore dal 7-3-2015 ») ; art. 1 non lu | extrait |
| Procédure disciplinaire | 5 jours après la contestation écrite avant toute sanction plus grave que le rappel verbal ; multa ≤ 4 h de salaire de base ; suspension ≤ 10 jours ; 20 jours pour demander le collegio ; sanctions effacées après 2 ans | = | urn:nir:stato:legge:1970-05-20;300~art7 | lu |
| Giusta causa | rupture sans préavis ; salarié démissionnaire pour juste cause : indemnité de préavis | = | urn:nir:stato:regio.decreto:1942-03-16;262:2~art2119 | lu |
| Préavis | fixé par CCNL ; à défaut indemnité = salaire de la période | = | ~art2118 (même URN c.c.) | lu |
| Préavis Terziario (démission) | jusqu'à 5 ans : Quadri/I 45 j, II-III 20, IV-V 15, VI-VII 10 ; 5-10 ans : 60/30/20/15 ; décorrence 1er ou 16 | = | lexplain.it, résultats de recherche | **extrait — lire CCNL 22/3/2024 (CNEL H011)** |
| Préavis Metalmeccanici industria | 10 jours à 4 mois selon niveau et ancienneté | ? | leggeinchiaro.it | **extrait — lire CCNL 22/11/2025 (CNEL C011)** |
| Comporto (principe) | durée fixée par loi/CCNL ; ensuite licenciement possible art. 2118 ; absence comptée dans l'ancienneté | = | ~art2110 | lu |
| Comporto Terziario | 180 jours par année civile | ? | fiscoetasse.com | **extrait — lire CCNL** |
| Comporto Metalmeccanici | « 183-365 j » vs « 6/9/12 mois » selon ancienneté, contradictoire | ? | leggeinchiaro.it, pmi.it | **extrait contradictoire — lire CCNL 2025** |
| Indemnité maladie INPS | 50 % du 4e au 20e jour ; 66,66 % du 21e au 180e ; max 180 jours par année civile (CDI) | = | https://www.inps.it/it/it/dettaglio-approfondimento.schede-informative.indennit--di-malattia-e-visite-mediche-di-controllo.html | lu |
| Fasce di reperibilità | 10-12 et 17-19, tous les jours du certificat (samedi, dimanche, fériés), privé **et public** | = (jusqu'à nouveau DM) | msg INPS 4640 du 22/12/2023 (https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2023/12/Circolare_14389/Allegati/14553_Messaggio-numero-4640-del-22-12-2023.pdf) ; scheda INPS ci-dessus | lu |
| Absence à la visite | perte totale jusqu'à 10 jours, moitié ensuite ; INPS : 1re absence 10 jours, 2e 50 % du reste, 3e totalité | = | urn:nir:stato:decreto.legge:1983-09-12;463~art5 (c. 14) ; scheda INPS | lu |
| Exonérations de reperibilità | DM 206/2017 (public) / DM 11/1/2016 (privé) | — | — | non lu |
| Maternité | 2 mois avant + 3 après ; flexibilité 1 + 4 ; ou tout après la naissance dans les 5 mois (attestations médicales) ; jours non pris avant ajoutés après | = | urn:nir:stato:decreto.legislativo:2001-03-26;151~art16, ~art20 | lu |
| Indemnité maternité | 80 % de la rétribution | = | ~art22 | lu |
| Paternité | 10 jours ouvrables (20 si naissance multiple), de 2 mois avant à 5 mois après, préavis écrit 5 jours ; 100 % | = | ~art27bis, ~art29 | lu |
| Congé parental : limites | par enfant jusqu'à **14 ans** (dès 1/1/2026, salariés ; 12 ans pour gestione separata) ; mère 6 mois, père 6 (7), couple 10 (11 si père ≥ 3 mois), parent seul 11 | = | ~art32 ; L. 199/2025 c. 219 ; msg INPS 251 du 26/1/2026 (https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/01/Circolare_15144/Allegati/16535_Messaggio-numero-251-del-26-01-2026.pdf) | lu |
| Congé parental : indemnité | 3 mois non transférables par parent à 30 %, dont 2 + 1 mois portés à 80 % (au total, en alternance, jusqu'aux 6 ans) ; + 3 mois à 30 % en alternance ; parent seul 9 mois à 30 % ; au-delà 30 % si revenu < 2,5 × trattamento minimo ; jusqu'à 14 ans | = | ~art34 (notes L. 197/2022, 213/2023, 207/2024 sur les fins de maternité après le 31/12) | lu |
| Trattamento minimo | 611,85 €/mois, 7 954,05 €/an (provisoire, +1,4 %) → seuil 2,5 × = 19 885,13 € (calcul) | non publié | circ. INPS 153 du 19/12/2025 (https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2025/12/Circolare_15109/Allegati/16484_Circolare-numero-153-del-19-12-2025.pdf) | lu |
| Malattia figlio | sans limite jusqu'à 3 ans (en alternance) ; **10 jours ouvrables/an** par parent de 3 à 14 ans | = | ~art47 (texte vigente) | lu ; décorrence et rémunération (art. 48-49) non lues |
| Permessi 104 | 3 jours/mois rétribués (cotisations figuratives) ; parents/alliés jusqu'au 2e degré (3e si parents/conjoint > 65 ans, malades, décédés) ; 2 h/jour pour enfant < 3 ans en alternative au prolongement ; salarié handicapé : c. 2 ou c. 3 ; > 150 km : justificatif de voyage ; priorité lavoro agile | = | urn:nir:stato:legge:1992-02-05;104~art33 | lu |
| 104 et temps partiel | proratisation (vertical/mixte < 50 %) | — | circ./msg INPS, résultats de recherche | extrait — lire la circulaire INPS |
| 10 heures en plus (L. 106/2025) | 10 h/an pour visites et soins, invalidité ≥ 74 % ou maladie oncologique (aussi parent d'un mineur), indemnité maladie, dès le 1/1/2026 | = | urn:nir:stato:legge:2025-07-18;106~art2 | lu |
| Congé L. 106/2025 | jusqu'à 24 mois non rétribués, poste conservé, après épuisement des autres absences | = | ~art1 | lu |
| Congedo straordinario | 2 ans par personne assistée et sur la vie professionnelle, dans les 30 jours de la demande ; dernière rétribution (éléments fixes) | = | urn:nir:stato:decreto.legislativo:2001-03-26;151~art42 cc. 5, 5-bis, 5-ter | lu |
| Plafond congedo straordinario | **57 837 €** /an (rétribution + cotisations) | non publié | circ. INPS 6 du 30/1/2026 § 12.3 (https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2026/01/Circolare_15151/Allegati/16546_Circolare-numero-6-del-30-01-2026.pdf) | lu |
| Congé pour graves motifs familiaux | ≤ 2 ans, non rétribué, poste conservé, pas d'ancienneté | = | urn:nir:stato:legge:2000-03-08;53~art4 c. 2 | lu |
| Lutto / grave infermità | 3 jours ouvrables rétribués par an : conjoint, parent jusqu'au 2e degré, concubin (certificat anagrafique) | = | ~art4 c. 1 | lu |
| Fenêtre de 7 jours pour le lutto | DM 278/2000 | — | — | non lu |
| Congedo matrimoniale | 15 jours (CCNL) | — | — | non lu |
| Assegno INPS congedo matrimoniale | 7 jours de rétribution ; operai « non occupati » d'industrie/artisanat (15 j dans les 90 j avant) ; demande dans l'année | = | https://www.inps.it/it/it/dettaglio-scheda.it.schede-servizio-strumento.schede-servizi.assegno-per-congedo-matrimoniale-50089.assegno-per-congedo-matrimoniale-a-pagamento-diretto.html | lu |
| Temps de travail | moyenne ≤ 48 h par 7 jours, heures sup. comprises, sur ≤ 4 mois (6 ou 12 par CCNL) | = | urn:nir:stato:decreto.legislativo:2003-04-08;66~art4 | lu |
| Heures sup. | sans CCNL : accord et ≤ 250 h/an ; majorations fixées par CCNL | = | ~art5 | lu |
| Contributo unificato (travail) | exonéré si revenu imposable ≤ 3 × limite art. 76 (= 40 978,92 €, calcul) ; sinon art. 13 c. 1 lett. a) et c. 3 | = | urn:nir:stato:decreto.del.presidente.della.repubblica:2002-05-30;115~art9 | lu (c. 3 de l'art. 13 non lu) |
| Limite patrocinio a spese dello Stato | **13 659,64 €** | prochaine mise à jour biennale (2027) non publiée | DM Giustizia 22/4/2025, G.U. n. 159 du 11/7/2025 | lu |
| Dimissioni telematiche (rappel, page non construite) | formulaire du ministère, révocation 7 jours ; absence injustifiée > CCNL ou > 15 jours = démission de fait (c. 7-bis) | = | urn:nir:stato:decreto.legislativo:2015-09-14;151~art26 | lu |
| Mobbing | obligation de sécurité (c.c. art. 2087), prescription, critères de la Cassazione | — | — | non lu |
| TFR, NASpI | **hors site** (calcolalordonetto.it, quantonaspi.it) : aucun paramètre | — | c.c. art. 2120 ; d.lgs. 22/2015 | non utilisé |

## Ce qui n'est PAS encore lu sur la source (à faire avant d'écrire la page concernée)

1. CCNL Terziario (22/3/2024, CNEL H011) et Metalmeccanici industria (22/11/2025) : préavis, comporto, congé matrimonial, délai de défense
   disciplinaire, majorations des heures sup. — pages 6, 8, 9, 19, 23. Sans lecture, ces pages restent sur la règle de loi et demandent au
   lecteur la durée de son CCNL (champ libre), sans tableau.
2. c.p.c. art. 155 et L. 742/1969 art. 3 (computo et suspension) — page 5.
3. DM 278/2000 (lutto), DM 206/2017 et DM 11/1/2016 (exonérations reperibilità), art. 48-49 d.lgs. 151/2001 (malattia figlio) — pages 10, 20, 21.
4. Circulaire INPS 104 et temps partiel — page 12.
5. c.c. art. 2087 et jurisprudence mobbing — page 7.
6. DPR 115/2002 art. 13 c. 3 — page 4.
