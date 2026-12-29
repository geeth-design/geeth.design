import { DOCUMENT, ViewportScroller } from '@angular/common';
import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { STUDIO } from './about.ts';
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
        <a routerLink="/" fragment="make">What you can make</a>
        <a routerLink="/" fragment="next">Coming next</a>
      </nav>
      <a class="button open" [href]="studio">Open the studio</a>
      <geeth-theme theme="calmdraft" font-folder="typefaces/"></geeth-theme>
    </header>
    <main id="text" tabindex="-1"><router-outlet /></main>
    <footer class="bottom">
      <div>
        <a class="name" routerLink="/"><gd-mark /> <span>Geeth <b>Design</b></span></a>
        <p>Design anything, on one canvas.<br />© 2026 Geeth LLC. All rights reserved.</p>
      </div>
      <nav aria-label="More">
        <a routerLink="/features">Features</a>
        <a routerLink="/features" fragment="canvas">Draw anything</a>
        <a routerLink="/features" fragment="web">Websites and apps</a>
        <a routerLink="/features" fragment="cad">Precise CAD drawing</a>
        <a routerLink="/features" fragment="ai">The AI partner</a>
        <a routerLink="/" fragment="next">Coming next</a>
        <a [href]="studio">Open the studio</a>
        <a href="licences.txt">Licences</a>
      </nav>
    </footer>
  `,
})
export class App {
  protected readonly studio = STUDIO;
  private readonly page = inject(DOCUMENT);

  constructor() {
    // Headings that a link leads to stay below the bar at the top.
    inject(ViewportScroller).setOffset(() => [0, (this.page.querySelector<HTMLElement>('.top')?.offsetHeight ?? 68) + 20]);
  }

  protected skip(): void {
    this.page.getElementById('text')?.focus();
  }
}
