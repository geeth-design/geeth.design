import { DOCUMENT, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { COMPANY, SITE, SITES, STUDIO } from './company.ts';
import { GROUPS } from './pages/feature-list.ts';

export { SITE, STUDIO };

export interface About {
  hidden?: boolean;
  /** A blog post: its date (YYYY-MM-DD) and length, for BlogPosting. */
  article?: { headline: string; date: string; words: number; tags: string[] };
  /** The pages above this one and this one, as [name, path], after the home page. */
  crumbs?: [name: string, path: string][];
}

/**
 * Sets what the tab, search engines, AI assistants and links to this page show: the title, the description, the page's
 * one address (canonical), the card that social sites and chats draw for a link, and the structured data.
 */
export function about(title: string, description: string, path: string, options: About = {}): void {
  const meta = inject(Meta);
  const document = inject(DOCUMENT);
  // index.html names the address of the website, and tools/online.ts swaps it there: so the browser keeps the
  // same addresses as the pages made ahead.
  const site = document.head.querySelector<HTMLMetaElement>('meta[name="site-address"]')?.content.replace(/\/$/, '') || SITE;
  const url = `${site}/${path}`;
  const image = `${site}/og.png`;
  inject(Title).setTitle(title);
  const tags: Record<string, string>[] = [
    { name: 'description', content: description },
    { name: 'robots', content: options.hidden ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1' },
    { property: 'og:type', content: options.article ? 'article' : 'website' },
    { property: 'og:site_name', content: 'Geeth Design' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: image },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'Geeth Design: design anything, on one canvas' },
    { property: 'og:locale', content: 'en_US' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: image },
  ];
  for (const tag of tags) meta.updateTag(tag);
  meta.removeTag('property="article:published_time"');
  if (options.article) meta.addTag({ property: 'article:published_time', content: options.article.date });

  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  let data = document.head.querySelector<HTMLScriptElement>('script[type="application/ld+json"]');
  if (options.hidden) {
    link?.remove();
    data?.remove();
    return;
  }
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
  if (!data) {
    data = document.createElement('script');
    data.type = 'application/ld+json';
    document.head.appendChild(data);
  }
  data.textContent = JSON.stringify(graph(site, url, description, options)).replaceAll('<', '\\u003c');
}

/** schema.org: who makes the website, the website, the studio, this page's place in it and, on a post, the post. */
function graph(site: string, url: string, description: string, options: About) {
  const org = { '@id': `${site}/#org` };
  const nodes: object[] = [
    {
      '@type': 'Organization', '@id': org['@id'], name: COMPANY.name, legalName: COMPANY.legalName,
      alternateName: COMPANY.brand, foundingDate: COMPANY.founded, url: SITES[0]!.url, logo: `${site}/icon-512.png`,
      email: COMPANY.email, telephone: COMPANY.phoneLink,
      address: {
        '@type': 'PostalAddress', streetAddress: COMPANY.street, addressLocality: COMPANY.city,
        addressRegion: COMPANY.region, postalCode: COMPANY.postalCode, addressCountry: COMPANY.country,
      },
      brand: { '@type': 'Brand', name: 'Geeth Design', logo: `${site}/icon-512.png` },
      sameAs: SITES.filter((one) => !one.here).map((one) => one.url),
    },
    { '@type': 'WebSite', '@id': `${site}/#site`, name: 'Geeth Design', url: `${site}/`, inLanguage: 'en', publisher: org },
    {
      '@type': ['WebApplication', 'SoftwareApplication'], '@id': `${site}/#app`, name: 'Geeth Design', url: `${STUDIO}/`,
      applicationCategory: 'DesignApplication', operatingSystem: 'Any (in a web browser)',
      browserRequirements: 'A current web browser', image: `${site}/og.png`, publisher: org,
      description: 'An online design studio for anything on a canvas: posters, cards, documents, presentations, websites and live apps, team boards, games, precise CAD drawings with 3D, VR and AR, and video, audio and images. With an AI design partner and live teamwork.',
      featureList: GROUPS.map((group) => `${group.name}: ${group.says}`),
    },
  ];
  if (options.crumbs) {
    const trail: [string, string][] = [['Home', ''], ...options.crumbs];
    nodes.push({
      '@type': 'BreadcrumbList', '@id': `${url}#crumbs`,
      itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${site}/${path}` })),
    });
  }
  if (options.article) {
    nodes.push({
      '@type': 'BlogPosting', '@id': `${url}#post`, headline: options.article.headline, description, url,
      mainEntityOfPage: url, datePublished: options.article.date, dateModified: options.article.date, inLanguage: 'en',
      wordCount: options.article.words, keywords: options.article.tags.join(', '), image: `${site}/og.png`,
      author: { '@type': 'Organization', name: COMPANY.name, url: SITES[0]!.url }, publisher: org,
      isPartOf: { '@id': `${site}/#site` },
    });
  }
  return { '@context': 'https://schema.org', '@graph': nodes };
}
