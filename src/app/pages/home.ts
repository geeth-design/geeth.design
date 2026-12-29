import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { about, STUDIO } from '../about.ts';
import { Icon } from '../parts/icon.ts';
import { GROUPS } from './feature-list.ts';

/** The six that come first on the home page (each leads to its part of the features page). */
const BIG = ['plans', 'three-d', 'ai', 'start', 'together', 'devices'];

const DEVICES = [
  { icon: 'desktop', name: 'Computer', says: 'The whole studio in the browser, with the keyboard shortcuts of a drawing program. Nothing to install.' },
  { icon: 'pencil', name: 'iPad and Apple Pencil', says: 'The Pencil draws and fingers move the page, so a resting palm never draws. Two fingers undo, three redo.' },
  { icon: 'phone', name: 'Phone', says: 'Open a house on site, walk it with the phone in your hand, and show it to anyone.' },
  { icon: 'gamepad', name: 'Game controllers', says: 'Xbox, PlayStation and Nintendo controllers: a cursor on the right stick, walk the house on the left.' },
  { icon: 'vr', name: 'VR and AR', says: 'Walk the rooms in a headset at their real size, or stand the house in your own yard.' },
  { icon: 'app', name: 'As an app', says: 'Install it on the desktop or the home screen. It opens like any other app.' },
];

@Component({
  selector: 'gd-home',
  imports: [Icon, RouterLink],
  template: `
    <section class="hero">
      <div>
        <p class="kicker">House design in your browser</p>
        <h1>Design a house, from the first sketch to the permit set.</h1>
        <p class="lead">Floor plans, real 3D, an AI design partner and review with your people, in one place. Draw it, walk
          it, share it and build it.</p>
        <p class="ways">
          <a class="button big" [href]="studio">Open the studio</a>
          <a class="button big quiet" routerLink="/features">See every feature</a>
        </p>
        <p class="small">Free to start · computer, tablet and phone</p>
      </div>
      <figure class="sheet" aria-label="A floor plan in the studio">
        <div class="bar"><i></i><i></i><i></i><span>Ground floor · 1/4" = 1'-0"</span></div>
        <svg class="draw" viewBox="0 0 560 380" role="img" aria-label="A small house: living room, kitchen, two bedrooms, a study and a bath">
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
          <path class="pen" pathLength="1" d="M330 300c18-20 40-26 62-10" />
        </svg>
      </figure>
    </section>

    <section class="band">
      <header class="middle">
        <p class="kicker">Everything in one place</p>
        <h2>From an idea to drawings a builder can use</h2>
        <p class="lead">One studio for the whole house: the plan, the structure, the 3D, the pictures and the people you
          make it with.</p>
      </header>
      <div class="cards">
        @for (group of big; track group.id) {
          <a class="card" routerLink="/features" [fragment]="group.id">
            <span class="icon"><gd-icon [name]="group.icon" /></span>
            <h3>{{ group.name }}</h3>
            <p>{{ group.says }}</p>
            <span class="more">{{ group.items.length }} features →</span>
          </a>
        }
      </div>
    </section>

    <section class="band wash">
      <div class="show">
        <div>
          <p class="kicker">Plans</p>
          <h2>Drawings that are ready for the permit office</h2>
          <p class="lead">Draw walls, doors and windows to the quarter inch. Dimensions, schedules and the title block follow on
            their own, and code checks run while you draw.</p>
          <ul class="ticks">
            <li>Door, window and room schedules</li>
            <li>Framing, roofs, stairs and floor systems</li>
            <li>Plumbing, wiring and heating on their own sheets</li>
            <li>Print it, or export PDF and DXF</li>
          </ul>
        </div>
        <figure class="sheet" aria-label="A door schedule">
          <div class="bar"><i></i><i></i><i></i><span>A-601 · Door schedule</span></div>
          <svg class="draw" viewBox="0 0 520 300" role="img" aria-label="A table of doors with their marks, sizes and types">
            <rect class="fill" x="30" y="30" width="460" height="40" />
            <path class="thin" d="M30 30H490V270H30Z M30 70H490 M30 120H490 M30 170H490 M30 220H490 M110 30V270 M250 30V270 M370 30V270" />
            <text class="room" x="70" y="56">Mark</text><text class="room" x="180" y="56">Size</text><text class="room" x="310" y="56">Type</text><text class="room" x="430" y="56">Room</text>
            @for (row of schedule; track row[0]; let i = $index) {
              <text class="area" x="70" [attr.y]="100 + i * 50">{{ row[0] }}</text>
              <text class="area" x="180" [attr.y]="100 + i * 50">{{ row[1] }}</text>
              <text class="area" x="310" [attr.y]="100 + i * 50">{{ row[2] }}</text>
              <text class="area" x="430" [attr.y]="100 + i * 50">{{ row[3] }}</text>
            }
          </svg>
        </figure>
      </div>

      <div class="show flip">
        <div>
          <p class="kicker">3D</p>
          <h2>Walk through the house before you build it</h2>
          <p class="lead">Every level becomes a house you can turn, cut open and walk through, with real materials, sun and
            sky. Try floors, paint and furniture side by side.</p>
          <ul class="ticks">
            <li>Turn it, cut it open, or walk inside</li>
            <li>360° pictures and video tours of every room</li>
            <li>Phone, VR headset and AR in your yard</li>
          </ul>
        </div>
        <figure class="sheet" aria-label="A house in 3D">
          <div class="bar"><i></i><i></i><i></i><span>3D · Walk</span></div>
          <svg class="draw" viewBox="0 0 520 320" role="img" aria-label="A small house with a gable roof, drawn in 3D">
            <ellipse cx="260" cy="282" rx="200" ry="20" class="fill" />
            <path class="wall" pathLength="1" style="stroke-width: 3" d="M250 280L140 220V140L250 200Z M250 280L400 200V120L250 200Z M140 140L195 105L250 200 M195 105L345 30L400 120" />
            <path class="fill-2" d="M250 280L400 200V120L250 200Z" />
            <rect class="window" x="282" y="205" width="32" height="34" transform="skewY(-28)" />
            <rect class="window" x="340" y="235" width="32" height="34" transform="skewY(-28)" />
            <path class="door" d="M180 245V200L205 214V259" />
          </svg>
        </figure>
      </div>

      <div class="show">
        <div>
          <p class="kicker">AI</p>
          <h2>Ask for a plan. Decide what stays.</h2>
          <p class="lead">Describe the house you want. The assistant draws it on your page, checks the rooms, and makes
            pictures of every level. Nothing is final until you say so.</p>
          <ul class="ticks">
            <li>Plans and changes from a sentence</li>
            <li>Realistic pictures of the house</li>
            <li>Room sizes from photos of a room</li>
            <li>Every change kept in the history</li>
          </ul>
        </div>
        <figure class="sheet" aria-label="A chat with the assistant">
          <div class="bar"><i></i><i></i><i></i><span>Design partner</span></div>
          <div class="chat">
            <p class="me">A three-bedroom ranch, about 1,600 sq ft, with an open kitchen and a two-car garage.</p>
            <p class="ai">Done. Here is a first plan: three bedrooms, two baths, the kitchen open to the living room, and the
              garage on the east side. The bedrooms pass the code check.</p>
            <div class="chips"><span>Make the kitchen bigger</span><span>Show it in 3D</span><span>A picture from the street</span></div>
          </div>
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
        <h2>Three steps to a house</h2>
      </header>
      <ol class="steps">
        <li><h3>Describe or draw</h3><p>Tell the assistant what you want, sketch the rooms, or start from a plan or a photo
          you already have.</p></li>
        <li><h3>See it in 3D</h3><p>Walk the rooms, try floors, paint and furniture, and compare options side by side.</p></li>
        <li><h3>Share and build</h3><p>Print the sheets, export for your engineer, or send a live link to your family and
          your builder.</p></li>
      </ol>
    </section>

    <section class="band closing">
      <h2>Your next house starts with a page</h2>
      <p class="lead">Open the studio and describe what you want to build.</p>
      <p class="ways">
        <a class="button big" [href]="studio">Open the studio</a>
        <a class="button big quiet" routerLink="/features">See every feature</a>
      </p>
    </section>
  `,
})
export class Home {
  protected readonly studio = STUDIO;
  protected readonly big = BIG.map((id) => GROUPS.find((g) => g.id === id)!).filter(Boolean);
  protected readonly devices = DEVICES;
  protected readonly schedule = [
    ['D01', `3'-0" × 6'-8"`, 'Entry', 'Foyer'],
    ['D02', `2'-8" × 6'-8"`, 'Swing', 'Bedroom'],
    ['D03', `6'-0" × 6'-8"`, 'Slider', 'Living'],
    ['D04', `16'-0" × 7'-0"`, 'Overhead', 'Garage'],
  ];

  constructor() {
    about('Geeth Design · Design a house, from the first sketch to the permit set',
      'Floor plans, real 3D, an AI design partner and review with your people, in one place in your browser.');
  }
}
