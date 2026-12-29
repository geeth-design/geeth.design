import { DOCUMENT, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

/**
 * The address of the website. Pages are written with this one; tools/online.ts swaps it for the real one (SITE)
 * when the website goes online somewhere else, such as a github.io folder.
 */
export const SITE = 'https://geeth.design';

/** Where the studio itself is. */
export const STUDIO = 'https://studio.geeth.design';

/**
 * Sets what the tab, search engines and links to this page show: the title, the description, the page's one address
 * (canonical), and the card that social sites and chats draw for a link.
 */
export function about(title: string, description: string, path: string, options: { hidden?: boolean } = {}): void {
  const meta = inject(Meta);
  const document = inject(DOCUMENT);
  const url = `${SITE}/${path}`;
  inject(Title).setTitle(title);
  const tags: Record<string, string>[] = [
    { name: 'description', content: description },
    { name: 'robots', content: options.hidden ? 'noindex, follow' : 'index, follow, max-image-preview:large' },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: 'Geeth Design' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:url', content: url },
    { property: 'og:image', content: `${SITE}/og.png` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { property: 'og:image:alt', content: 'Geeth Design: design anything, on one canvas' },
    { property: 'og:locale', content: 'en_US' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
    { name: 'twitter:image', content: `${SITE}/og.png` },
  ];
  for (const tag of tags) meta.updateTag(tag);
  if (options.hidden) return;
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = url;
}
