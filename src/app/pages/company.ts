import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { about } from '../about.ts';
import { COMPANY, SITES } from '../company.ts';
import { Fly } from '../parts/fly.ts';

@Component({
  selector: 'gd-company',
  imports: [Fly, RouterLink],
  template: `
    <header class="page-head">
      <p class="kicker">Company</p>
      <h1>Geeth Design is made by GEETH</h1>
      <p class="lead">GEETH, legally {{ company.legalName }} ({{ company.name }}), is a business and technology company in
        Milwaukee, Wisconsin, founded in {{ company.founded }}. Geeth Design is its design studio in the browser.</p>
    </header>
    <section class="band">
      <h2>Four websites, one company</h2>
      <ul class="family">
        @for (site of sites; track site.name) {
          <li gdFly>
            <p class="kicker">{{ site.kind }}</p>
            <h3>@if (site.here) { <a routerLink="/">{{ site.name }}</a> } @else { <a [href]="site.url">{{ site.name }}</a> }</h3>
            <p>{{ site.says }}</p>
          </li>
        }
      </ul>
    </section>
    <section class="band wash">
      <div class="facts">
        <div>
          <h2>The company</h2>
          <dl>
            <dt>Name</dt><dd>{{ company.brand }}</dd>
            <dt>Legal name</dt><dd>{{ company.legalName }} ({{ company.name }})</dd>
            <dt>Founded</dt><dd>{{ company.founded }}</dd>
          </dl>
        </div>
        <div>
          <h2>Contact</h2>
          <address>
            {{ company.name }}<br />{{ company.street }}<br />{{ company.city }}, {{ company.region }} {{ company.postalCode }}<br />{{ company.countryName }}
          </address>
          <p><a [href]="'mailto:' + company.email">{{ company.email }}</a><br /><a [href]="'tel:' + company.phoneLink">{{ company.phone }}</a></p>
        </div>
      </div>
    </section>
  `,
})
export class Company {
  protected readonly company = COMPANY;
  protected readonly sites = SITES;

  constructor() {
    about('Company · Geeth Design', 'Geeth Design is made by GEETH (Geeth LLC), a business and technology company in Milwaukee, Wisconsin, founded in 2024. Address, contact and its four websites.', 'company/', { crumbs: [['Company', 'company/']] });
  }
}
