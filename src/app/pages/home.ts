import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { about, STUDIO } from '../about.ts';
import { dateOf, minutesOf, POSTS } from '../blog/posts.ts';
import { SITES } from '../company.ts';
import { Flight } from '../parts/flight.ts';
import { Fly } from '../parts/fly.ts';
import { Icon } from '../parts/icon.ts';
import { COMING, WORKSPACES } from './feature-list.ts';

/** Some of the families of drone shots, each with a small drawing of its path around a house. */
const MOVES = [
  { name: 'Circle orbits', says: 'All the way round the house.', d: 'M12 40C12 26 88 26 88 40S12 54 12 40' },
  { name: 'Lift and reveal', says: 'Start close, pull up and away.', d: 'M50 50C56 40 70 26 94 6' },
  { name: 'Spirals', says: 'Circle while climbing or sinking.', d: 'M14 48C14 40 86 40 86 34S20 30 20 22 80 16 80 8' },
  { name: 'FPV', says: 'Fast, low and banking.', d: 'M4 52C20 20 30 58 46 44S60 12 74 34s14 14 22-8' },
  { name: 'Roof flyovers', says: 'Over the top.', d: 'M6 46C26 2 74 2 94 46' },
  { name: 'Interior glides', says: 'A walk-height flight through the rooms.', d: 'M8 52C30 52 40 40 50 38s18 4 22 12' },
];

const DEVICES = [
  { icon: 'desktop', name: 'Computer', says: 'The whole studio in the browser, with the keyboard shortcuts of a drawing program. Nothing to install.' },
  { icon: 'pencil', name: 'iPad and Apple Pencil', says: 'The Pencil draws and fingers move the page, so a resting palm never draws. Two fingers undo, three redo.' },
  { icon: 'phone', name: 'Phone', says: 'Open a design anywhere, show it to anyone, and walk a building with the phone in your hand.' },
  { icon: 'gamepad', name: 'Game controllers', says: 'Xbox, PlayStation and Nintendo controllers: a cursor on the right stick, pan or walk on the left.' },
  { icon: 'vr', name: 'VR and AR', says: 'Step into a building at its real size in a headset, or stand it in your own yard.' },
  { icon: 'app', name: 'As an app', says: 'Install it on the desktop or the home screen. It opens like any other app and works offline.' },
];

@Component({
  selector: 'gd-home',
  imports: [Flight, Fly, Icon, RouterLink],
  template: `
    <gd-flight />

    <section class="band reel" id="video">
      <header class="middle">
        <p class="kicker">New in the studio</p>
        <h2>Draw the house. Direct the film.</h2>
        <p class="lead">Video, audio and images are now kinds of project. In 3D, the camera flies by itself; in the editor,
          you have the last cut.</p>
      </header>
      <div class="deck">
        <figure class="sheet editor" gdFly aria-label="The video editor: a picture above a timeline of clips, titles and music">
          <div class="bar"><i></i><i></i><i></i><span>Video · House tour</span></div>
          <div class="screen"><span>Lift and reveal from the front</span></div>
          <div class="tracks" aria-hidden="true">
            <p><b>Video</b><i style="--w: 3"></i><i style="--w: 2"></i><i style="--w: 4"></i><i style="--w: 2"></i></p>
            <p class="titles"><b>Text</b><i style="--w: 3"></i><i class="gap" style="--w: 6"></i><i style="--w: 2"></i></p>
            <p class="music"><b>Music</b><i style="--w: 11"></i></p>
          </div>
        </figure>
        <ul class="figures-3d">
          <li gdFly><b>155</b> <span>automatic camera moves: orbits, reveals, flyovers, FPV, room glides and stories</span></li>
          <li gdFly><b>8</b> <span>speed ramps, with a live preview before you render</span></li>
          <li gdFly><b>4K</b> <span>MP4, drawn frame by frame; 8K where the browser can encode it</span></li>
          <li gdFly><b>5</b> <span>shapes of screen, 16:9 to 9:16, at 24, 30 or 60 fps</span></li>
        </ul>
      </div>
      <div class="moves">
        @for (move of moves; track move.name) {
          <article class="move" gdFly>
            <svg viewBox="0 0 100 60" aria-hidden="true">
              <path class="house" d="M38 46V30l12-10 12 10v16z" />
              <path class="track" [attr.d]="move.d" />
            </svg>
            <h3>{{ move.name }}</h3>
            <p>{{ move.says }}</p>
          </article>
        }
      </div>
      <div class="extras">
        <article gdFly><h3>A marketing video in one click</h3><p>An opener, the best rooms and a pull-away, with titles and original music cut to the beat.</p></article>
        <article gdFly><h3>One video per room</h3><p>Every room of the plan gets a film of its own, and a still picture too.</p></article>
        <article gdFly><h3>Video, audio and images editors</h3><p>Trim, split and speed-ramp on a timeline; record and edit sound; turn pictures into a slideshow.</p></article>
      </div>
      <p class="ways center"><a class="button big quiet" routerLink="/features" fragment="video">Every video feature</a></p>
    </section>

    <section class="band" id="make">
      <header class="middle">
        <p class="kicker">What you can make</p>
        <h2>One studio, twelve kinds of work</h2>
        <p class="lead">Pick a workspace and it brings the right sizes and tools, or start on a free canvas with no edges
          at all.</p>
      </header>
      <div class="cards">
        @for (w of workspaces; track w.name) {
          <a class="card" gdFly routerLink="/features" [fragment]="w.group">
            <span class="top-line">
              <span class="icon"><gd-icon [name]="w.icon" /></span>
              @if (w.early) { <span class="badge">Early</span> }
              @if (w.fresh) { <span class="badge fresh">New</span> }
            </span>
            <h3>{{ w.name }}</h3>
            <p>{{ w.says }}</p>
            <span class="more">See what it does →</span>
          </a>
        }
      </div>
    </section>

    <section class="band wash">
      <div class="show">
        <div>
          <p class="kicker">The canvas</p>
          <h2>Shapes, words and pictures, all in one place</h2>
          <p class="lead">About 70 shapes, lines with arrows, a smooth brush, rich text in about 70 typefaces, tables that
            count, and some 15,000 icons. Fix a photo, or describe one and the AI makes it.</p>
          <ul class="ticks">
            <li>Gradients, shadows, blur and frosted glass</li>
            <li>Layers, smart guides and exact gaps</li>
            <li>Pictures from words, changed with words</li>
            <li>PDF, PowerPoint, Word and JPEG, or print</li>
          </ul>
        </div>
        <figure class="sheet" gdFly aria-label="A chat with the assistant">
          <div class="bar"><i></i><i></i><i></i><span>Design partner</span></div>
          <div class="chat">
            <p class="me">A poster for the summer fair on June 14, with a big sun and bold type.</p>
            <p class="ai">Done. The poster is on your page: a warm sky, the sun in the middle and the date at the bottom.
              Every change I made can be undone with one click.</p>
            <div class="chips"><span>Make it a social post</span><span>Add a QR code</span><span>Try cooler colors</span></div>
          </div>
        </figure>
      </div>

      <div class="show flip">
        <div>
          <p class="kicker">Websites and apps</p>
          <h2>Design a page, make it move, put it online</h2>
          <p class="lead">See it on a phone, a tablet and a desktop as you design. Add motion and rules, then publish the
            live page with one click.</p>
          <ul class="ticks">
            <li>When this happens, do that: show, hide, play or go</li>
            <li>11 motion effects on load, scroll, hover or click</li>
            <li>Maps, video, calendars and QR codes</li>
          </ul>
        </div>
        <figure class="sheet" gdFly aria-label="A website on a desktop and a phone">
          <div class="bar"><i></i><i></i><i></i><span>Preview · Desktop and phone</span></div>
          <svg class="draw" viewBox="0 0 520 320" role="img" aria-label="The same page drawn on a desktop screen and on a phone">
            <g style="--d: 0.1s">
              <rect class="box" x="26" y="30" width="330" height="236" rx="10" />
              <path class="thin" d="M26 56h330" />
              <rect class="fill" x="44" y="74" width="294" height="78" rx="6" />
              <path class="ink" d="M62 100h120 M62 118h86" />
              <rect class="dot" x="62" y="130" width="64" height="14" rx="7" />
              <rect class="fill-2" x="44" y="168" width="90" height="78" rx="6" />
              <rect class="fill-2" x="146" y="168" width="90" height="78" rx="6" />
              <rect class="fill-2" x="248" y="168" width="90" height="78" rx="6" />
            </g>
            <g style="--d: 0.5s">
              <rect class="box" x="384" y="54" width="110" height="226" rx="18" />
              <rect class="fill" x="396" y="80" width="86" height="64" rx="6" />
              <path class="ink" d="M400 102h50 M400 116h34" />
              <rect class="dot" x="400" y="126" width="40" height="11" rx="5.5" />
              <rect class="fill-2" x="396" y="156" width="86" height="44" rx="6" />
              <rect class="fill-2" x="396" y="210" width="86" height="44" rx="6" />
            </g>
            <path class="pen" pathLength="1" d="M300 20c18 10 26 26 18 42s4 30 22 36" />
          </svg>
        </figure>
      </div>

      <div class="show">
        <div>
          <p class="kicker">Precise CAD drawing</p>
          <h2>Exact enough to build from</h2>
          <p class="lead">When it has to be right to the inch: a drawing scale, dimensions and layers, DWG and DXF in and out,
            and for buildings, a full permit set and the house in 3D.</p>
          <ul class="ticks">
            <li>Snapping, guide lines and zoom from 2% to 6400%</li>
            <li>DWG, DXF and IFC in; DWG and DXF out</li>
            <li>Roofs, stairs, framing, schedules and code checks</li>
            <li>Walk it in 3D, VR and AR</li>
          </ul>
        </div>
        <figure class="sheet" gdFly aria-label="A floor plan in the studio">
          <div class="bar"><i></i><i></i><i></i><span>Ground floor · 1/4" = 1'-0"</span></div>
          <svg class="draw" viewBox="0 0 560 380" role="img" aria-label="A small house: living room, kitchen, two bedrooms and a bath">
            <rect class="fill" x="60" y="60" width="250" height="150" />
            <rect class="fill-2" x="310" y="60" width="190" height="150" />
            <path class="wall" pathLength="1" d="M60 60H500V330H60Z M310 60V210 M60 210H500 M230 210V330 M400 210V330" />
            <rect class="window" x="130" y="54" width="90" height="12" rx="2" />
            <rect class="window" x="380" y="54" width="70" height="12" rx="2" />
            <rect class="window" x="494" y="250" width="12" height="50" rx="2" />
            <path class="door" d="M140 210V178 M330 210V178 M260 210V242 M420 210V242" />
            <path class="swing" d="M140 178A32 32 0 0 1 172 210 M330 178A32 32 0 0 0 298 210 M260 242A32 32 0 0 1 228 210 M420 242A32 32 0 0 0 452 210" />
            <text class="room" x="185" y="140">Living</text><text class="area" x="185" y="160">312 sq ft</text>
            <text class="room" x="405" y="140">Kitchen</text><text class="area" x="405" y="160">238 sq ft</text>
            <text class="room" x="145" y="275">Bedroom</text><text class="area" x="145" y="295">180 sq ft</text>
            <text class="room" x="315" y="275">Bedroom</text>
            <text class="room" x="450" y="275">Bath</text>
            <text class="dim" x="280" y="40">36' 8"</text>
            <text class="dim" x="34" y="200" transform="rotate(-90 34 200)">22' 6"</text>
          </svg>
        </figure>
      </div>
    </section>

    <section class="band" id="devices">
      <header>
        <p class="kicker">Devices</p>
        <h2>Draw with what is in your hand</h2>
        <p class="lead">A mouse, a Pencil, a finger or a game controller. The studio knows each one and does what you
          expect.</p>
      </header>
      <div class="devices">
        @for (d of devices; track d.name) {
          <article class="device" gdFly>
            <gd-icon [name]="d.icon" />
            <h3>{{ d.name }}</h3>
            <p>{{ d.says }}</p>
          </article>
        }
      </div>
    </section>

    <section class="band wash" id="how">
      <header class="middle">
        <p class="kicker">How it works</p>
        <h2>From an idea to something you can share</h2>
      </header>
      <ol class="steps">
        <li gdFly><h3>Pick what to make</h3><p>A poster, a deck, a website, a board, a plan, or a free canvas with no edges.</p></li>
        <li gdFly><h3>Design it</h3><p>Draw, type, bring in pictures and files, or tell the AI what you want and keep what you
          like.</p></li>
        <li gdFly><h3>Share it</h3><p>Print it, export it, send a protected link, embed it in your website, or publish it
          live.</p></li>
      </ol>
    </section>

    <section class="band" id="next">
      <header>
        <p class="kicker">Coming next</p>
        <h2>What we are building now</h2>
        <p class="lead">The studio grows every week. These are on the way; they are not in the studio yet.</p>
      </header>
      <ul class="coming">
        @for (c of coming; track c.name) {
          <li><gd-icon name="coming" /><b>{{ c.name }}</b><span>{{ c.says }}</span></li>
        }
      </ul>
    </section>

    <section class="band wash" id="blog">
      <header>
        <p class="kicker">Blog</p>
        <h2>Notes from the studio</h2>
      </header>
      <ul class="posts">
        @for (post of posts; track post.slug) {
          <li gdFly>
            <a class="post-card" [routerLink]="['/blog', post.slug]">
              <p class="meta"><time [attr.datetime]="post.date">{{ date(post) }}</time> · {{ minutes(post) }} min read</p>
              <h3>{{ post.title }}</h3>
              <p>{{ post.description }}</p>
            </a>
          </li>
        }
      </ul>
      <p class="ways center"><a class="button quiet" routerLink="/blog">All posts</a></p>
    </section>

    <section class="band" id="company">
      <header class="middle">
        <p class="kicker">The company</p>
        <h2>Made by GEETH in Milwaukee</h2>
        <p class="lead">Geeth Design is part of GEETH (Geeth LLC), founded in 2024. <a routerLink="/company">About the company</a>.</p>
      </header>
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

    <section class="band closing">
      <h2>Your next idea starts on a canvas</h2>
      <p class="lead">Open the studio and make the first thing on your list.</p>
      <p class="ways">
        <a class="button big" [href]="studio">Open the studio</a>
        <a class="button big quiet" routerLink="/features">See every feature</a>
      </p>
    </section>
  `,
})
export class Home {
  protected readonly studio = STUDIO;
  protected readonly workspaces = WORKSPACES;
  protected readonly devices = DEVICES;
  protected readonly coming = COMING;
  protected readonly moves = MOVES;
  protected readonly posts = POSTS.slice(0, 3);
  protected readonly sites = SITES;
  protected readonly date = dateOf;
  protected readonly minutes = minutesOf;

  constructor() {
    about('Geeth Design · Design anything, on one canvas',
      'An online design studio: posters, documents, websites, team boards, games, precise CAD with 3D, and new video tools with drone shots, with an AI partner.',
      '');
  }
}
