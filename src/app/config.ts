import type { ApplicationConfig } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import type { Routes } from '@angular/router';

export const ROUTES: Routes = [
  { path: '', pathMatch: 'full', loadComponent: async () => (await import('./pages/home.ts')).Home },
  { path: 'features', loadComponent: async () => (await import('./pages/features.ts')).Features },
  { path: '404', loadComponent: async () => (await import('./pages/missing.ts')).Missing },
  { path: '**', loadComponent: async () => (await import('./pages/missing.ts')).Missing },
];

export const CONFIG: ApplicationConfig = {
  providers: [
    provideRouter(ROUTES, withInMemoryScrolling({ scrollPositionRestoration: 'enabled', anchorScrolling: 'enabled' })),
    provideClientHydration(),
  ],
};
