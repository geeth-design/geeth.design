/**
 * The company behind the website, and its four websites. Plain data: the pages, the structured data and the files for
 * search engines (tools/seo.ts) all read it from here.
 */

/**
 * The address the pages are written with: the website's own domain. tools/online.ts swaps it for the real one (SITE)
 * when the website goes online somewhere else.
 */
export const SITE = 'https://geeth.design';

/** Where the studio itself is. */
export const STUDIO = 'https://studio.geeth.design';

export const COMPANY = {
  brand: 'GEETH',
  name: 'Geeth LLC',
  legalName: 'Geeth Limited Liability Co.',
  founded: '2024',
  street: '1431 Mohican Trl',
  city: 'Waukesha',
  region: 'WI',
  postalCode: '53189',
  country: 'US',
  countryName: 'USA',
  email: 'admin@geeth.consulting',
  phone: '+1 (269) 217-7377',
  phoneLink: '+12692177377',
};

export interface CompanySite { name: string; url: string; kind: string; says: string; here?: boolean }

export const SITES: CompanySite[] = [
  { name: 'GEETH Consulting', url: 'https://geeth-consulting.github.io/geeth.consulting/', kind: 'Business and technology', says: 'Business and technology consulting. The parent company’s own website.' },
  { name: 'Geeth Design', url: SITE, kind: 'Design studio', says: 'This website: one canvas for print, documents, websites, CAD, 3D and video.', here: true },
  { name: 'Geeth World', url: 'https://geeth.world/', kind: 'Identity platform', says: 'Sign-in, single sign-on and roles for the apps a company runs.' },
  { name: 'GeethDB', url: 'https://geethdb.github.io/geethdb.com/', kind: 'Database', says: 'One lightweight engine for SQL, documents, vectors and big data jobs.' },
];
