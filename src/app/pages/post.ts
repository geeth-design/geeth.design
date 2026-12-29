import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';

import { about, STUDIO } from '../about.ts';
import { AUTHOR, dateOf, minutesOf, POSTS, wordsOf } from '../blog/posts.ts';

@Component({
  selector: 'gd-post',
  imports: [RouterLink],
  template: `
    <article class="article">
      <nav class="crumbs" aria-label="Where you are"><a routerLink="/">Home</a> / <a routerLink="/blog">Blog</a></nav>
      <header>
        <h1>{{ post.title }}</h1>
        <p class="meta">By {{ author }} · <time [attr.datetime]="post.date">{{ date }}</time> · {{ minutes }} min read</p>
        <p class="lead">{{ post.description }}</p>
      </header>
      @for (block of post.body; track $index) {
        @if ('h' in block) { <h2>{{ block.h }}</h2> }
        @else if ('p' in block) { <p>{{ block.p }}</p> }
        @else { <ul>@for (line of block.list; track line) { <li>{{ line }}</li> }</ul> }
      }
      <footer>
        <p class="ways">
          <a class="button big" [href]="studio">Open the studio</a>
          <a class="button big quiet" routerLink="/features">See every feature</a>
        </p>
        <h2>Read next</h2>
        <ul class="next">
          @for (other of others; track other.slug) {
            <li><a [routerLink]="['/blog', other.slug]">{{ other.title }}</a></li>
          }
        </ul>
      </footer>
    </article>
  `,
})
export class BlogPost {
  private readonly index = POSTS.findIndex((one) => one.slug === inject(ActivatedRoute).snapshot.data['slug']);
  protected readonly post = POSTS[this.index]!;
  protected readonly others = [1, 2, 3].map((step) => POSTS[(this.index + step) % POSTS.length]!);
  protected readonly author = AUTHOR;
  protected readonly date = dateOf(this.post);
  protected readonly minutes = minutesOf(this.post);
  protected readonly studio = STUDIO;

  constructor() {
    const { title, description, slug, date, tags } = this.post;
    about(`${title} · Geeth Design`, description, `blog/${slug}/`, {
      article: { headline: title, date, words: wordsOf(this.post), tags },
      crumbs: [['Blog', 'blog/'], [title, `blog/${slug}/`]],
    });
  }
}
