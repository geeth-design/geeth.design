import { DOCUMENT, ViewportScroller } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { STUDIO } from './about.ts';
import { COMPANY, SITES } from './company.ts';
import { Mark } from './parts/mark.ts';

@Component({
  selector: 'gd-root',
  imports: [Mark, RouterLink, RouterLinkActive, RouterOutlet],
  schemas: [CUSTOM_ELEMENTS_SCHEMA], // <geeth-theme> comes from Geeth Theme
  template: `
    <button class="skip" type="button" (click)="skip()">Skip to the text</button>
    <header class="top">
      <a class="name" routerLink="/" aria-label="Geeth Design, home">
        <gd-mark />
        <span>Geeth <b>Design</b></span>
      </a>
      <nav aria-label="Pages">
        <a routerLink="/features" routerLinkActive="here" ariaCurrentWhenActive="page">Features</a>
        <a routerLink="/" fragment="video">Video</a>
        <a routerLink="/blog" routerLinkActive="here" ariaCurrentWhenActive="page">Blog</a>
        <a routerLink="/company" routerLinkActive="here" ariaCurrentWhenActive="page">Company</a>
      </nav>
      <a class="button open" [href]="studio">Open the studio</a>
      <geeth-theme theme="calmdraft" font-folder="typefaces/"></geeth-theme>
    </header>
    <main id="text" tabindex="-1"><router-outlet /></main>
    <footer class="bottom">
      <div>
        <a class="name" routerLink="/"><gd-mark /> <span>Geeth <b>Design</b></span></a>
        <p>Design anything, on one canvas.</p>
        <address>
          {{ company.legalName }}<br />{{ company.street }}<br />{{ company.city }}, {{ company.region }} {{ company.postalCode }}, {{ company.countryName }}<br />
          <a [href]="'mailto:' + company.email">{{ company.email }}</a><br />
          <a [href]="'tel:' + company.phoneLink">{{ company.phone }}</a>
        </address>
      </div>
      <nav aria-label="This website">
        <h2>Studio</h2>
        <a routerLink="/features">Features</a>
        <a routerLink="/features" fragment="video">Video and drone shots</a>
        <a routerLink="/features" fragment="cad">Precise CAD drawing</a>
        <a routerLink="/" fragment="next">Coming next</a>
        <a routerLink="/blog">Blog</a>
        <a [href]="studio">Open the studio</a>
      </nav>
      <nav aria-label="The company">
        <h2>{{ company.brand }}</h2>
        <a routerLink="/company">Company</a>
        @for (site of sites; track site.name) {
          @if (!site.here) { <a [href]="site.url">{{ site.name }}</a> } @else { <a routerLink="/">{{ site.name }}</a> }
        }
        <a href="licences.txt">Licences</a>
      </nav>
      <p class="rights">© 2026 Geeth LLC. All rights reserved.</p>
    </footer>
  `,
})
export class App {
  protected readonly studio = STUDIO;
  protected readonly company = COMPANY;
  protected readonly sites = SITES;
  private readonly page = inject(DOCUMENT);

  constructor() {
    // Headings that a link leads to stay below the bar at the top.
    inject(ViewportScroller).setOffset(() => [0, (this.page.querySelector<HTMLElement>('.top')?.offsetHeight ?? 68) + 20]);
  }

  protected skip(): void {
    this.page.getElementById('text')?.focus();
  }
}
