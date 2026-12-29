import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { about, STUDIO } from '../about.ts';
import { Icon } from '../parts/icon.ts';
import { GROUPS } from './feature-list.ts';

@Component({
  selector: 'gd-features',
  imports: [Icon, RouterLink],
  template: `
    <header class="page-head">
      <p class="kicker">Features</p>
      <h1>Everything the studio does</h1>
      <p class="lead">{{ count }} features in {{ groups.length }} parts: from the first line of a plan to the drawings for
        the permit office, the house in 3D and the people you build it with.</p>
    </header>
    <div class="features">
      <nav class="index" aria-label="Parts">
        @for (group of groups; track group.id) {
          <a routerLink="/features" [fragment]="group.id">{{ group.name }}</a>
        }
      </nav>
      <div>
        @for (group of groups; track group.id) {
          <section class="group" [id]="group.id">
            <header>
              <span class="icon"><gd-icon [name]="group.icon" /></span>
              <div>
                <h2>{{ group.name }}</h2>
                <p>{{ group.says }}</p>
              </div>
            </header>
            <ul class="items">
              @for (item of group.items; track item.name) {
                <li><b>{{ item.name }}</b><span>{{ item.says }}</span></li>
              }
            </ul>
          </section>
        }
        <section class="group closing">
          <h2>See it for yourself</h2>
          <p class="lead">Open the studio and draw your first room.</p>
          <p class="ways"><a class="button big" [href]="studio">Open the studio</a></p>
        </section>
      </div>
    </div>
  `,
  styles: `.group > header .card { padding: 0; border: 0; box-shadow: none; background: none; }`,
})
export class Features {
  protected readonly groups = GROUPS;
  protected readonly count = GROUPS.reduce((n, g) => n + g.items.length, 0);
  protected readonly studio = STUDIO;

  constructor() {
    about('Features · Geeth Design', 'Everything Geeth Design does: plans, construction, permit sheets, 3D, AI, sharing, devices and more.');
  }
}
