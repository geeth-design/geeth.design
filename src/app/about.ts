import { inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

/** Sets what the tab, search engines and links to this page show. */
export function about(title: string, description: string): void {
  const meta = inject(Meta);
  inject(Title).setTitle(title);
  meta.updateTag({ name: 'description', content: description });
  meta.updateTag({ property: 'og:title', content: title });
  meta.updateTag({ property: 'og:description', content: description });
  meta.updateTag({ property: 'og:image', content: 'https://geeth.design/logo.svg' });
}

/** Where the studio itself is. */
export const STUDIO = 'https://studio.geeth.design';
