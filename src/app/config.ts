import type { ApplicationConfig } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import type { Routes } from '@angular/router';

import { POSTS } from './blog/posts.ts';

export const ROUTES: Routes = [
  { path: '', pathMatch: 'full', loadComponent: async () => (await import('./pages/home.ts')).Home },
  { path: 'features', loadComponent: async () => (await import('./pages/features.ts')).Features },
  { path: 'company', loadComponent: async () => (await import('./pages/company.ts')).Company },
  { path: 'blog', pathMatch: 'full', loadComponent: async () => (await import('./pages/blog.ts')).Blog },
  // One route for each post, so that each is made ahead as its own page.
  ...POSTS.map(({ slug }) => ({ path: `blog/${slug}`, data: { slug }, loadComponent: async () => (await import('./pages/post.ts')).BlogPost })),
  { path: '404', loadComponent: async () => (await import('./pages/missing.ts')).Missing },
  { path: '**', loadComponent: async () => (await import('./pages/missing.ts')).Missing },
];

export const CONFIG: ApplicationConfig = {
  providers: [
    provideRouter(ROUTES, withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })),
    provideClientHydration(),
  ],
};
