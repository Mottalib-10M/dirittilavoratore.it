# SERP — Diritti del lavoratore (Italie) — 2026-11-26

**Méthode.** Pas de Chrome pour cette préparation : relevé par recherche web (moteur de l'outil, **non géolocalisé en Italie**),
six requêtes : « termine impugnazione licenziamento 60 giorni 180 giorni calcolo », « orari visita fiscale 2026 fasce reperibilità »,
« periodo di comporto CCNL commercio metalmeccanici giorni », « licenziamento illegittimo indennità quante mensilità calcolo jobs act »,
« preavviso dimissioni CCNL commercio tabella giorni livello », « permessi legge 104 2026 come funzionano ore part time ».
S'ajoutent les 4 SERP vus dans Google.it (hl=it, gl=it) par l'agent d'étude le 2026-11-25 (`../RAPPORT.md`, fiche 1 :
« impugnazione licenziamento », « licenziamento », « congedo parentale », « ferie non godute »).
Le quota de recherches de la session a été épuisé après ces six requêtes : « congedo parentale 2026 », « mobbing », « congedo straordinario 104 »
n'ont pas été relancées. Pas de capture : **à refaire dans Chrome, géolocalisé en Italie, avant la mise en ligne** (§2.1).

**Volume (§2.0).** ≈ 500 000 recherches par mois (499 640, `check-volumes.py`, bornes basses 158 000), 23 requêtes-cibles,
KP objetech 2026-11-25 (zone Italie, Italian), liste fermée `it-diritti-lavoratore-volumes-2026-11-25.csv`.
1 tête à 100 k – 1 M (licenziamento), 4 à 10 k – 100 k, 18 à 1 k – 10 k. Sans « licenziamento » : ≈ 183 000.
Enchère haute : 4,27 € (termine impugnazione), 4,12 € (maternità obbligatoria), 4,02 € (impugnazione), 3,07 € (licenziamento),
2,96 € (maternità facoltativa) ; médiane ≈ 1,48 €.
Trois requêtes de l'étude sont retirées pour frontière de portefeuille (voir `PLAN-PAGES.md`) : ferie non godute (calcolalordonetto.it,
site protégé), dimissioni online et dimissioni telematiche (modulidacompilare.it, page `dimissioni-online`).

## Top 10 consolidé (toutes requêtes)

| # | Site | Classe | Ce qu'on y voit |
|---|---|---|---|
| 1 | inps.it, lavoro.gov.it, cortecostituzionale.it | BLOQUÉ | Administration : messages, circulaires, communiqués. Aucun calcul par cas (INPS en 1 sur « congedo parentale », étude du 25). |
| 2 | cgil.it / lazio.cgil.it / cgil.milano.it, cislmarche.it, firstcisl.it, italuil.it, incalombardia.it | BLOQUÉ / DÉFENDU | Syndicats et patronati : textes et PDF ; « vieni in sede ». |
| 3 | ipsoa.it, altalex.com, wki.it, mysolution.it, fiscal-focus.it, certifico.com | DÉFENDU | Éditeurs juridiques (Wolters Kluwer, Giuffrè…) : articles datés (2015, 2018), en partie payants. |
| 4 | studiobclaw.it, avvocatolavoroasti.it, studiolegalealbini.it, avvocatocivilista.net, studiocataldi.it | DÉFENDU, leads | Cabinets et portail d'avocats : « impugnazione » = vente de consultation, aucun calcul du délai. |
| 5 | money.it, investireoggi.it, informazionefiscale.it, quotidiano.net, open.online, italiaoggi.it, fanpage.it, quifinanza.it, ilpost.it | PRENABLE / média | Presse : articles sans outil, plusieurs versions du même article (« 2023 », « 2025 », « 2026 » sur la même URL). |
| 6 | leggeinchiaro.it, pmi.it, fiscoetasse.com, lentepubblica.it, fiscomania.com, lexplain.it, orizzontescuola.it, brocardi.it | PRENABLE | Sites indépendants : articles, aucun simulateur vu ; chiffres contradictoires d'un site à l'autre (voir défauts). |
| 7 | skello.io, dipendentincloud.it, it.indeed.com | DÉFENDU | Logiciels RH et job board : articles d'appel. |
| 8 | it.wikipedia.org, wikilabour.it | PRENABLE / autorité | Encyclopédies, sans calcul. |
| 9 | iris.unina.it, air.unimi.it, thesis.unipd.it, csdle.lex.unict.it | PRENABLE | Thèses et articles universitaires (PDF) classés faute de mieux sur « indennità jobs act ». |
| 10 | ferienongodute.it | PRENABLE, leads | (requête retirée du site) « Acquista il nostro servizio », champs téléphone, aucun montant. |

**Décompte.**
- CLONE (site indépendant mono-sujet avec calculateur dédié, à jour) : **0 vu** sur les six requêtes et les quatre de l'étude.
- Indépendants (leggeinchiaro, pmi, fiscoetasse, lexplain, fiscomania, lentepubblica) et presse classés : le SERP **n'est pas imprenable**.

**Décision (§2.1) : GO.** Volume > 300 000, 0 CLONE vu, nombreux PRENABLE. Ce n'est pas un NO-GO.

**Réserves dites franchement.**
- Recherche non géolocalisée et SERP vu sur 10 requêtes sur 23 : à refaire dans Chrome géolocalisé (Google.it), au moins sur les 5 têtes.
- AI Overview non vérifié (recherche web) ; l'étude du 25 n'en avait pas vu sur 4 requêtes.
- YMYL juridique : chaque paramètre relu sur la loi (fait pour les paramètres « lu » de `PLAN-PAGES.md`) ; les durées par CCNL restent à lire
  sur le texte déposé au CNEL avant d'écrire les pages préavis et comporto.
- « licenziamento » (tête 100 k – 1 M) est générique : Wikipedia, Altalex et la CGIL tiennent le haut ; les clics viendront d'abord des
  requêtes datées et chiffrées (« entro quando », « quante mensilità »).

## Défauts constatés (§2.4)

1. **Faux ou périmé.**
   - Visite fiscale : lentepubblica.it donne encore aux fonctionnaires les plages 9-13 / 15-18 ; ces plages (DM 206/2017) ont été annulées
     par le TAR Lazio (n. 16305/2023) et l'INPS applique 10-12 / 17-19 tous les jours depuis le message n. 4640 du 22/12/2023 (lu).
     Un guide PDF INPS encore en ligne porte l'ancienne règle : les sites qui le recopient se trompent.
   - Indemnité de licenciement : les articles classés (ipsoa 2015 et 2018, ilpost 2018, pensionioggi) ignorent Corte cost. n. 118/2025
     (plafond de 6 mensualités supprimé pour les petites entreprises, art. 9 d.lgs. 23/2015) et Corte cost. n. 174/2026 (G.U. 28/10/2026 :
     majoration de l'art. 8 L. 604/1966 jusqu'à 10 et 14 mensualités sans condition d'effectif), toutes deux lues sur normattiva.it.
2. **Contradictoire.** Comporto métallurgie : « 183 à 365 jours » (leggeinchiaro) contre « 6, 9 ou 12 mois » (pmi.it) ; le renouvellement
   du 22/11/2025 a changé le texte et personne ne le date. Préavis commerce : money.it publie un tableau illisible et incomplet.
3. **Leads sans résultat.** Cabinets (studiobclaw, avvocatolavoroasti, studiolegalealbini) et ferienongodute.it : le délai et le montant
   renvoient à une consultation payante.
4. **Le droit n'est pas transformé en date.** Personne ne rend « ultimo giorno per impugnare : … » (60 jours) puis « deposito entro : … »
   (180 jours depuis l'envoi), « la sanzione non può arrivare prima del … » (art. 7 St. lav.), « il comporto finisce il … »,
   « congedo di paternità : dal … al … ».

## Ce qu'on fait de mieux que chaque classé

- Presse et indépendants : un calcul sur chaque page (date, mensualités, jours restants), paramètres 2026 et 2027 datés, loi citée avec lien normattiva.
- Cabinets : la date limite et la fourchette d'indemnité tout de suite, sans formulaire ni téléphone, avec la mention « fai verificare il caso ».
- INPS et syndicats : la règle générale devient le cas du lecteur (son CCNL, son ancienneté, la taille de l'entreprise, la date de réception).
- Éditeurs juridiques : jurisprudence constitutionnelle 2024-2026 intégrée (128/2024, 118/2025, 174/2026), gratuite.

## Actif de données (§2.2)

- Régimes d'indemnité de licenciement : date d'embauche (avant / après le 7/3/2015) × effectif (seuils art. 18 c. 8 St. lav.) × vice
  (art. 3, 4 d.lgs. 23/2015 ; art. 18 St. lav. ; art. 8 L. 604/1966) × arrêts de la Corte costituzionale.
- CCNL × niveau × ancienneté : préavis et comporto (Terziario, Metalmeccanici industria, puis 4-6 CCNL les plus appliqués) — **à lire sur le
  texte déposé au CNEL**.
- Congés : maternité / paternité / parental (14 ans dès 2026, 3 mois à 80 %), malattia figlio (10 jours 3-14 ans), 104, congé extraordinaire
  plafonné (57 837 € en 2026), loi 106/2025 (10 heures, 24 mois).

## Leads (§2.3)

Cabinets et ferienongodute.it vendent la consultation : ouverture. La v1 donne la date et la fourchette sans rien demander ; aucune mise en relation.

## Sources lues (2026-11-26)

- Pages de résultats des six recherches ci-dessus (non géolocalisées) et `../RAPPORT.md` (SERP Google.it du 2026-11-25).
- https://www.inps.it/content/dam/inps-site/it/scorporati/circolari-e-messaggi/2023/12/Circolare_14389/Allegati/14553_Messaggio-numero-4640-del-22-12-2023.pdf (lu)
- https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:decreto.legislativo:2015-03-04;23~art9 et https://www.normattiva.it/uri-res/N2Ls?urn:nir:stato:legge:1966-07-15;604~art8 (lus, avec notes des arrêts)
- Lois : voir `PLAN-PAGES.md`, section « Paramètres ».
