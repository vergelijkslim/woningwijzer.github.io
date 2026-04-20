import { registerLinks, type AffiliateLink } from './affiliates';

const links: AffiliateLink[] = [
  {
    id: 'isolatie-offerte',
    network: 'direct',
    merchant: 'Offerteadviseur',
    url: 'https://www.offerteadviseur.nl/isolatie/',
    niche: 'woningverbetering',
    label: 'Gratis isolatie-offertes aanvragen',
    commissionType: 'cpa',
    commissionValue: '€40-€120 per lead (na Daisycon registratie)',
  },
  {
    id: 'warmtepomp-offerte',
    network: 'direct',
    merchant: 'Offerteadviseur',
    url: 'https://www.offerteadviseur.nl/warmtepomp/',
    niche: 'woningverbetering',
    label: 'Vergelijk warmtepompen',
    commissionType: 'cpa',
    commissionValue: '€50-€150 per lead (na Daisycon registratie)',
  },
  {
    id: 'verbouwing-offerte',
    network: 'direct',
    merchant: 'Offerteadviseur',
    url: 'https://www.offerteadviseur.nl/verbouwen/',
    niche: 'woningverbetering',
    label: 'Gratis verbouwoffertes aanvragen',
    commissionType: 'cpa',
    commissionValue: '€40-€100 per lead (na Daisycon registratie)',
  },
  {
    id: 'kozijnen-offerte',
    network: 'direct',
    merchant: 'Offerteadviseur',
    url: 'https://www.offerteadviseur.nl/kozijnen/',
    niche: 'woningverbetering',
    label: 'Vergelijk kozijnen-aanbieders',
    commissionType: 'cpa',
    commissionValue: '€30-€80 per lead (na Daisycon registratie)',
  },
  {
    id: 'subsidie-check',
    network: 'direct',
    merchant: 'Verbeterjehuis / Milieu Centraal',
    url: 'https://www.verbeterjehuis.nl/energiesubsidiewijzer/',
    niche: 'woningverbetering',
    label: 'Check jouw subsidie',
    commissionType: 'cpa',
    commissionValue: 'geen commissie (informatief)',
  },
  {
    id: 'aannemer-vergelijk',
    network: 'direct',
    merchant: 'Werkspot',
    url: 'https://www.werkspot.nl/',
    niche: 'woningverbetering',
    label: 'Vind een aannemer',
    commissionType: 'cpa',
    commissionValue: '€20-€60 per lead (na Awin registratie)',
  },
];

registerLinks(links);

export default links;
