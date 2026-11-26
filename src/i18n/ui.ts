import type { Locale } from './routes';
const it = {
  updatedOn: 'Aggiornato il', editorialPolicy: 'Politica editoriale', contactLabel: 'Contatti', reviewedBy: 'Verificato da',
  skipToContent: 'Vai al contenuto', mainNav: 'Navigazione principale', breadcrumbLabel: 'Percorso', breadcrumbHome: 'Home', menuOpen: 'Apri il menu',
  faqTitle: 'Domande frequenti', relatedCalculators: 'Pagine e strumenti collegati', sourcesTitle: 'Fonti', writtenBy: 'Scritto da',
  asOf: 'Regole in vigore nel', lastUpdated: 'testi di legge riletti il',
  footerValidated: 'Fonti: leggi lette su normattiva.it, circolari e messaggi INPS, contratto collettivo del Terziario; citate in ogni pagina',
  footerBrowser: 'Senza registrazione · nessuna email, nessun telefono · calcolo nel tuo browser · gratis',
  footerDisclaimer: 'Sito indipendente di Radif Partners. Non è un ente pubblico, un sindacato, un patronato né uno studio legale, e non ti indirizza a nessun professionista. Date e importi sono calcolati dalla legge e dai contratti letti, ma non sostituiscono un parere sul tuo caso: prima di una scadenza, fatti assistere.',
  footerPopular: '', notFound: 'Questa pagina non esiste.',
};
const en: typeof it = {
  updatedOn: 'Updated on', editorialPolicy: 'Editorial policy', contactLabel: 'Contact', reviewedBy: 'Checked by',
  skipToContent: 'Skip to content', mainNav: 'Main navigation', breadcrumbLabel: 'Breadcrumb', breadcrumbHome: 'Home', menuOpen: 'Open menu',
  faqTitle: 'Frequently asked questions', relatedCalculators: 'Related pages and tools', sourcesTitle: 'Sources', writtenBy: 'Written by',
  asOf: 'Rules in force in', lastUpdated: 'statutes reread on',
  footerValidated: 'Sources: statutes read on normattiva.it, INPS circulars and messages, the Terziario collective agreement; cited on every page',
  footerBrowser: 'No sign-up · no email or phone number · worked out in your browser · free',
  footerDisclaimer: 'Independent site published by Radif Partners. Not a public body, a trade union, an advice centre or a law firm, and it refers you to no professional. Dates and amounts are worked out from the statutes and agreements we read, but this does not replace advice on your own case: before a deadline, get assistance.',
  footerPopular: '', notFound: 'This page does not exist.',
};
export function t(lang: Locale) { return lang === 'en' ? en : it; }
