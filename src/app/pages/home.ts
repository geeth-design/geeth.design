import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { about, STUDIO } from '../about.ts';
import { Icon } from '../parts/icon.ts';
import { COMING, WORKSPACES } from './feature-list.ts';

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
  imports: [Icon, RouterLink],
  template: `
    <section class="hero">
      <div>
        <p class="kicker">The design studio in your browser</p>
        <h1>Design anything, on one canvas.</h1>
        <p class="lead">Posters and cards, documents and presentations, websites and live apps, team boards, games, and
          drawings exact enough to build from. With an AI partner and the people you work with.</p>
        <p class="ways">
          <a class="button big" [href]="studio">Open the studio</a>
          <a class="button big quiet" routerLink="/features">See every feature</a>
        </p>
        <p class="small">Free to start · computer, tablet and phone</p>
      </div>
      <figure class="sheet" aria-label="A canvas in the studio">
        <div class="bar"><i></i><i></i><i></i><span>My canvas · 100%</span></div>
        <svg class="draw" viewBox="0 0 560 380" role="img"
          aria-label="One canvas with a poster, a document, a phone app, a star, a cube, a floor plan and a brush stroke">
          <g style="--d: 0.15s">
            <rect class="box" x="30" y="28" width="150" height="206" rx="6" />
            <rect class="fill-2" x="42" y="40" width="126" height="112" rx="4" />
            <circle class="dot" cx="105" cy="88" r="24" />
            <path class="ink" d="M48 140c18-14 34-14 52 0s34 14 52 0" />
            <text class="room" x="105" y="180">Summer Fair</text>
            <text class="area" x="105" y="200">June 14 · 10 am</text>
          </g>
          <g style="--d: 0.45s">
            <rect class="box" x="200" y="28" width="140" height="206" rx="6" />
            <path class="ink" d="M216 56h74" style="stroke-width: 5" />
            <path class="ink" d="M216 80h108 M216 94h108 M216 108h86" />
            <path class="thin" d="M216 128h108v84H216z M216 156h108 M216 184h108 M252 128v84 M288 128v84" />
            <rect class="fill" x="216" y="128" width="108" height="28" />
          </g>
          <g style="--d: 0.75s">
            <rect class="box" x="360" y="28" width="100" height="206" rx="16" />
            <rect class="fill" x="372" y="50" width="76" height="52" rx="6" />
            <path class="ink" d="M374 120h60 M374 134h44" />
            <rect class="fill-2" x="372" y="150" width="35" height="30" rx="5" />
            <rect class="fill-2" x="413" y="150" width="35" height="30" rx="5" />
            <rect class="dot" x="376" y="196" width="68" height="20" rx="10" />
          </g>
          <g style="--d: 1.05s">
            <path class="dot-2" d="M507 64l8.4 17 18.8 2.7-13.6 13.3 3.2 18.7L507 107l-16.8 8.8 3.2-18.7-13.6-13.3 18.8-2.7z" />
            <rect class="sel" x="476" y="56" width="62" height="64" />
            <rect class="handle" x="472" y="52" width="8" height="8" /><rect class="handle" x="534" y="52" width="8" height="8" />
            <rect class="handle" x="472" y="116" width="8" height="8" /><rect class="handle" x="534" y="116" width="8" height="8" />
          </g>
          <g style="--d: 1.25s">
            <path class="fill-2" d="M478 286l32-16 32 16v38l-32 16-32-16z" />
            <path class="ink" style="stroke-width: 2" d="M478 286l32-16 32 16v38l-32 16-32-16z M478 286l32 16 32-16 M510 302v38" />
          </g>
          <path class="wall" pathLength="1" style="stroke-width: 4" d="M232 262H440V354H232Z M326 262V354 M232 306H326" />
          <path class="door" d="M380 354V330" />
          <path class="swing" d="M380 330A24 24 0 0 1 404 354" />
          <text class="dim" x="336" y="252">24' 0"</text>
          <path class="pen" pathLength="1" d="M44 330c16-42 42-46 58-14s38 34 58-6" />
        </svg>
      </figure>
    </section>

    <section class="band" id="make">
      <header class="middle">
        <p class="kicker">What you can make</p>
        <h2>One studio, nine kinds of work</h2>
        <p class="lead">Pick a workspace and it brings the right sizes and tools, or start on a free canvas with no edges
          at all.</p>
      </header>
      <div class="cards">
        @for (w of workspaces; track w.name) {
          <a class="card" routerLink="/features" [fragment]="w.group">
            <span class="top-line">
              <span class="icon"><gd-icon [name]="w.icon" /></span>
              @if (w.early) { <span class="badge">Early</span> }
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
        <figure class="sheet" aria-label="A chat with the assistant">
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
        <figure class="sheet" aria-label="A website on a desktop and a phone">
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
        <figure class="sheet" aria-label="A floor plan in the studio">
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
          <article class="device">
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
        <li><h3>Pick what to make</h3><p>A poster, a deck, a website, a board, a plan, or a free canvas with no edges.</p></li>
        <li><h3>Design it</h3><p>Draw, type, bring in pictures and files, or tell the AI what you want and keep what you
          like.</p></li>
        <li><h3>Share it</h3><p>Print it, export it, send a protected link, embed it in your website, or publish it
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

  constructor() {
    about('Geeth Design · Design anything, on one canvas',
      'An online design studio: posters, cards, documents, presentations, websites, team boards, games and precise CAD drawings, with an AI partner and live teamwork.',
      '');
  }
}
