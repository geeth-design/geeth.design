import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { about } from '../about.ts';

@Component({
  selector: 'gd-missing',
  imports: [RouterLink],
  template: `
    <section class="plain">
      <h1>This page is not on the canvas</h1>
      <p>The address may have changed. <a routerLink="/">The home page</a> and <a routerLink="/features">every feature</a> are
        still where they were.</p>
    </section>
  `,
})
export class Missing {
  constructor() {
    about('Not found · Geeth Design', 'There is no page with this address.', '404', { hidden: true });
  }
}
