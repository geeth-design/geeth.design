import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { about } from '../about.ts';
import { dateOf, minutesOf, POSTS } from '../blog/posts.ts';
import { Fly } from '../parts/fly.ts';

@Component({
  selector: 'gd-blog',
  imports: [Fly, RouterLink],
  template: `
    <header class="page-head">
      <p class="kicker">Blog</p>
      <h1>Notes from the studio</h1>
      <p class="lead">How Geeth Design works: drone shots, video rendering, drawing with a Pencil, house plans and more.</p>
      <p class="small"><a href="blog/feed.xml">Follow by RSS</a></p>
    </header>
    <section class="band">
      <ul class="posts">
        @for (post of posts; track post.slug) {
          <li gdFly>
            <a class="post-card" [routerLink]="['/blog', post.slug]">
              <p class="meta"><time [attr.datetime]="post.date">{{ date(post) }}</time> · {{ minutes(post) }} min read</p>
              <h2>{{ post.title }}</h2>
              <p>{{ post.description }}</p>
              <span class="more">Read the post →</span>
            </a>
          </li>
        }
      </ul>
    </section>
  `,
})
export class Blog {
  protected readonly posts = POSTS;
  protected readonly date = dateOf;
  protected readonly minutes = minutesOf;

  constructor() {
    about('Blog · Geeth Design', 'Posts about Geeth Design: drone shots from house plans, rendering video in the browser, one canvas for everything, Apple Pencil and game controllers, and CAD.', 'blog/', { crumbs: [['Blog', 'blog/']] });
  }
}
