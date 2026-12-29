import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { about, STUDIO } from '../about.ts';
import { Icon } from '../parts/icon.ts';
import { COMING, GROUPS } from './feature-list.ts';

@Component({
  selector: 'gd-features',
  imports: [Icon, RouterLink],
  template: `
    <header class="page-head">
      <p class="kicker">Features</p>
      <h1>Everything the studio does</h1>
      <p class="lead">{{ count }} features in {{ groups.length }} parts: drawing, text and pictures, documents,
        websites, games, precise CAD and buildings, 3D, video and audio, the AI partner, and the people you make it with.</p>
    </header>
    <div class="features">
      <nav class="index" aria-label="Parts">
        @for (group of groups; track group.id) {
          <a routerLink="/features" [fragment]="group.id">{{ group.name }}</a>
        }
        <a routerLink="/features" fragment="coming">Coming next</a>
      </nav>
      <div>
        @for (group of groups; track group.id) {
          <section class="group" [id]="group.id">
            <header>
              <span class="icon"><gd-icon [name]="group.icon" /></span>
              <div>
                <h2>{{ group.name }} @if (group.early) { <span class="badge">Early</span> } @if (group.fresh) { <span class="badge fresh">New</span> }</h2>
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
        <section class="group" id="coming">
          <header>
            <span class="icon"><gd-icon name="coming" /></span>
            <div>
              <h2>Coming next</h2>
              <p>On the way, and not in the studio yet.</p>
            </div>
          </header>
          <ul class="coming">
            @for (c of coming; track c.name) {
              <li><gd-icon name="coming" /><b>{{ c.name }}</b><span>{{ c.says }}</span></li>
            }
          </ul>
        </section>
        <section class="group closing">
          <h2>See it for yourself</h2>
          <p class="lead">Open the studio and make the first thing on your list.</p>
          <p class="ways"><a class="button big" [href]="studio">Open the studio</a></p>
        </section>
      </div>
    </div>
  `,
})
export class Features {
  protected readonly groups = GROUPS;
  protected readonly count = GROUPS.reduce((n, g) => n + g.items.length, 0);
  protected readonly coming = COMING;
  protected readonly studio = STUDIO;

  constructor() {
    about('Features · Geeth Design', 'Everything Geeth Design does: drawing, text, pictures and AI art, documents and presentations, websites and live apps, games, precise CAD, 3D, video, audio and drone shots, and working together.', 'features/', { crumbs: [['Features', 'features/']] });
  }
}
