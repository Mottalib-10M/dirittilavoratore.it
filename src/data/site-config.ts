/** Configuration centrale du site (générée par new-site.py). */
export const SITE_URL = "https://dirittilavoratore.it";
export const SITE_NAMES: Record<string, string> = {"it": "Diritti Lavoratore", "en": "Diritti Lavoratore"};
// Partie du nom affichée en couleur dans l'en-tête (RECETTE §10.3), « » pour aucune.
export const BRAND_ACCENT = "";
export const LANG_TAGS: Record<string, string> = {"it": "it-IT", "en": "en-IT"};
export const OG_LOCALES: Record<string, string> = {"it": "it_IT", "en": "en_GB"};
export const LOCALE_TAG = 'it-IT';
export const CURRENCY = 'EUR';
export const YEAR = 2026;
/** Année de création du site — signal d'ancienneté (RECETTE §8.0). */
export const SITE_FOUNDED = '2026-11-26';
export { date as LAST_UPDATED } from './date-maj.json';
export const AUTHOR_NAME = 'Radif Partners';
export const AUTHOR_ROLE: Record<string, string> = {"it": "Editore di simulatori indipendenti sui diritti del lavoratore dipendente in Italia: licenziamento e impugnazione, procedura disciplinare, preavviso e comporto, visita fiscale, congedi di maternità, paternità e parentali, legge 104", "en": "Publisher of independent calculators on employee rights in Italy: dismissal and how to challenge it, disciplinary procedure, notice and sick-leave protection, sick-leave home visits, maternity, paternity and parental leave, Law 104"};
export const AUTHOR_DESC: Record<string, string> = {"it": "Radif Partners legge per ogni simulatore il testo di legge su normattiva.it: legge 604 del 1966, Statuto dei lavoratori, decreto legislativo 23 del 2015 e le sentenze della Corte costituzionale che lo hanno modificato, testo unico maternità e paternità (d.lgs. 151/2001), legge 104 del 1992, legge 53 del 2000, legge 106 del 2025, decreto legislativo 66 del 2003, insieme a circolari e messaggi INPS. Da queste regole il browser calcola le tue scadenze al giorno, le mensilità in gioco e i giorni di congedo che ti restano. Non esaminiamo il singolo caso, non diamo consulenza legale e non ti indirizziamo a nessuno studio.", "en": "Radif Partners reads the statute behind every calculator on normattiva.it: Law 604/1966, the Workers' Statute, Legislative Decree 23/2015 and the Constitutional Court rulings that changed it, the maternity and paternity code (Decree 151/2001), Law 104/1992, Law 53/2000, Law 106/2025 and Decree 66/2003, together with INPS circulars and messages. From those rules your browser works out your deadlines to the day, the months of pay at stake and the leave you have left. We do not review individual cases, give no legal advice and refer you to no law firm."};
/** Sujets sur lesquels l'editeur est competent (schema.org knowsAbout). Ce sont les
 *  themes reellement traites par le site, pas une liste de mots-cles : un sujet
 *  declare ici sans page qui le couvre est une declaration fausse. */
export const KNOWS_ABOUT: Record<string, string[]> = {"it": ["Licenziamento illegittimo e tutele crescenti (d.lgs. 23/2015)", "Impugnazione del licenziamento: 60 e 180 giorni (art. 6 L. 604/1966)", "Procedura disciplinare (art. 7 Statuto dei lavoratori)", "Preavviso e periodo di comporto", "Visite fiscali e fasce di reperibilità", "Congedo di maternità, paternità e parentale", "Permessi e congedo straordinario legge 104", "Congedi per lutto e malattia del figlio"], "en": ["Unfair dismissal in Italy and the 2015 Jobs Act", "Deadlines to challenge a dismissal in Italy", "Disciplinary procedure under the Workers' Statute", "Notice periods and sick-leave job protection", "Sick-leave home visits and availability hours", "Maternity, paternity and parental leave in Italy", "Law 104 leave for carers and disabled workers", "Bereavement and sick-child leave"]};
export const CONTACT_EMAIL = "contatti@dirittilavoratore.it";
export const THEME_COLOR = '#7A1F2B';
export const LOGO_SYMBOL = 'DL';
export const BING_VERIFY_CODE = '';
export const GOOGLE_VERIFY_CODE = '';
/** Régime : 'none' pour tous les sites (RECETTE §15.6, décision de l'éditeur du 2026-10-06) :
 *  aucun bandeau ; Clarity chargé en mode sans cookie (consentv2 denied) ; GA4 avec cookies si GA4_ID.
 *  'opt-in' / 'notice' ne servent plus qu'aux sites anciens qui les portent encore. */
export const CONSENT_MODE: 'opt-in' | 'notice' | 'none' = 'none';
/** Propriété Google Analytics 4 (décision de l'éditeur du 2026-10-17, RECETTE §15.6) : GA4 normal,
 *  avec cookies _ga / _ga_<ID> (390 jours), sans bandeau, publicité refusée. Créée par
 *  `seo-platform/scripts/create-ga4.ts accounts/372759688` (RECETTE §15.3, étape 15), puis
 *  pages légales régénérées : `python3 scripts/gen-legal-pages.py .`. Vide = pas de GA4. */
export const GA4_ID = 'G-TMMDS1M483';
/** Projet Microsoft Clarity (compte amradif), chargé sans cookie. Vide = aucune mesure. */
export const CLARITY_ID = 'zkoy1iobil';
export const INDEXNOW_KEY = '11dbedac6e4adcfea52c6cbfa7d8e95e';

/* ------------------------------------------------------------------------- *
 * IDENTITÉ LÉGALE — À COMPLÉTER AVANT LA MISE EN LIGNE
 * Ces champs alimentent la mention légale du pays, la politique de confidentialité,
 * la page contact et le schema Organization. Un champ vide s'affiche en jaune
 * sur le site. Contrôle : `npm run check:legal`.
 * ------------------------------------------------------------------------- */
export interface LegalHosting { name: string; address: string; phone: string; url: string }
export interface LegalIdentity {
  entityName: string; legalForm: string; street: string; postalCode: string; city: string;
  country: string; phone: string; registerLabel: string; registerNumber: string;
  vatLabel: string; vatNumber: string; jurisdiction: string;
  supervisoryAuthority: string; supervisoryAuthorityUrl: string; hosting: LegalHosting;
}
export const LEGAL: LegalIdentity = {
  entityName: "Radif Partners",  // raison sociale (portefeuille : Radif Partners)
  legalForm: '',             // ex. entreprise individuelle, SASU, GmbH, eenmanszaak
  street: "49 rue du Ressort",
  postalCode: "63000",
  city: "Clermont-Ferrand",
  country: "Francia / France",
  phone: '',                 // ligne de contact publiée
  registerLabel: "SIREN",
  registerNumber: '',
  vatLabel: "VAT",
  vatNumber: '',             // laisser vide si non assujetti
  jurisdiction: "France",
  supervisoryAuthority: "Commission nationale de l'informatique et des libertés (CNIL)",
  supervisoryAuthorityUrl: "https://www.cnil.fr",
  hosting: { name: 'GitHub, Inc. (GitHub Pages)', address: '88 Colin P Kelly Jr Street, San Francisco, CA 94107, United States', phone: '', url: 'https://pages.github.com' },
};

/** Champs sans lesquels le site ne doit pas être mis en ligne. */
export const LEGAL_REQUIRED: Array<keyof LegalIdentity> = ['entityName', 'street', 'postalCode', 'city']; // legalForm vide à dessein, convention du portefeuille (2026-11-13)

/** Profils publics de l'auteur (schema.org sameAs). Laisser vide si aucun. */
export const AUTHOR_SAME_AS: string[] = [];

/** Rythme de revue éditoriale annoncé sur le site, en mois. */
export const REVIEW_CYCLE_MONTHS = 12;
