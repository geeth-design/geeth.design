import { afterNextRender, Component, DestroyRef, ElementRef, inject, signal, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

import { STUDIO } from '../company.ts';
import { drawScene, type Palette } from './scene.ts';

/**
 * The opening of the home page: a tall stretch whose picture stays on screen while the visitor scrolls. It opens on
 * a film about digital art (made in code, tools/film), which gives way to the drawing: from the plan to the flight
 * around the finished house. The film can be paused, rests while out of sight, and isn't loaded at all for visitors
 * who ask for reduced motion or less data. The words are all in the page; without scripts or with reduced motion they
 * simply follow one another beside a still picture.
 */
@Component({
  selector: 'gd-flight',
  imports: [RouterLink],
  template: `
    <div class="flight">
      <div class="stage">
        <video #film class="film" muted loop playsinline preload="none" poster="film/digital-art.webp" aria-hidden="true" tabindex="-1">
          <source src="film/digital-art-720.mp4" type="video/mp4" media="(max-width: 60rem)" />
          <source src="film/digital-art-1080.mp4" type="video/mp4" />
        </video>
        <canvas #canvas aria-hidden="true"></canvas>
        <button type="button" class="film-pause" [attr.aria-pressed]="paused()" (click)="togglePause()">
          {{ paused() ? 'Play the film' : 'Pause the film' }}
        </button>
        <div class="chapters">
          <div class="chapter first">
            <p class="kicker">The design studio in your browser</p>
            <h1>Design anything, on one canvas.</h1>
            <p class="lead">Posters and documents, websites and live apps, team boards, games, drawings exact enough to
              build from, and now video. With an AI partner and the people you work with.</p>
            <p class="ways">
              <a class="button big" [href]="studio">Open the studio</a>
              <a class="button big quiet" routerLink="/features">See every feature</a>
            </p>
            <p class="small">Free to start · computer, tablet and phone</p>
          </div>
          <div class="chapter">
            <p class="kicker">01 · The plan</p>
            <h2>Start with a line</h2>
            <p class="lead">Draw a rough rectangle and it becomes straight walls, to scale. Add doors, windows and rooms,
              with dimensions that follow the drawing.</p>
          </div>
          <div class="chapter">
            <p class="kicker">02 · The house</p>
            <h2>Watch it stand up</h2>
            <p class="lead">The plan is the model. Walls rise, and a roof in one of 22 styles comes down to meet them.
              Cut it open, light it with the real sun, walk inside.</p>
          </div>
          <div class="chapter">
            <p class="kicker">03 · The flight · New</p>
            <h2>Then fly it</h2>
            <p class="lead">Drone shots: 155 automatic camera moves around and through the house, rendered frame by frame
              to MP4. No drone, no keyframes.</p>
            <p class="ways"><a class="button quiet" routerLink="/" fragment="video">See the video tools</a></p>
          </div>
        </div>
        <p class="hud" aria-hidden="true"><span class="rec">Preview</span> <span #frame>Frame 0001 / 0900</span></p>
        <p class="cue" aria-hidden="true">Scroll to fly</p>
      </div>
    </div>
  `,
})
export class Flight {
  protected readonly studio = STUDIO;
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');
  private readonly film = viewChild.required<ElementRef<HTMLVideoElement>>('film');
  /** The visitor paused the film. */
  protected readonly paused = signal(false);
  /** Applies play or pause to the film at once (set while the opening is running). */
  private steerNow = () => {};

  protected togglePause(): void {
    this.paused.set(!this.paused());
    this.steerNow();
  }
  private readonly frameText = viewChild.required<ElementRef<HTMLElement>>('frame');

  constructor() {
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      const stop = this.fly();
      if (stop) destroy.onDestroy(stop);
    });
  }

  private fly(): (() => void) | undefined {
    const canvas = this.canvas().nativeElement;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const host = this.host.nativeElement;
    const tall = host.querySelector<HTMLElement>('.flight')!;
    const stage = host.querySelector<HTMLElement>('.stage')!;
    const chapters = [...host.querySelectorAll<HTMLElement>('.chapter')];
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    const colors = (): Palette => {
      const style = getComputedStyle(stage);
      const get = (name: string) => style.getPropertyValue(name).trim();
      return { ink: get('--ink'), faint: get('--faint'), accent: get('--accent'), second: get('--second'), panel: get('--panel'), page: get('--page') };
    };
    let palette = colors(), width = 0, height = 0, shown = -1, frame = 0, visible = true, last = -1;
    const film = this.film().nativeElement;
    film.muted = true;
    const lessData = () => (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;
    /** The film plays at the very top and is gone by the time the plan has begun. */
    const filmShare = (p: number) => (still.matches || lessData() ? 0 : 1 - Math.min(1, Math.max(0, (p - 0.03) / 0.1)));
    let share = 1;
    const steer = (next: number) => {
      share = next;
      stage.style.setProperty('--film', share.toFixed(3));
      stage.classList.toggle('filmed', share > 0.01);
      const play = share > 0.01 && visible && !document.hidden && !this.paused();
      if (play && film.paused) {
        film.preload = 'auto';
        film.play().catch(() => {}); // A browser may refuse; the still picture stays.
      } else if (!play && !film.paused) film.pause();
    };
    this.steerNow = () => steer(share);

    const progress = () => {
      const top = parseFloat(getComputedStyle(stage).top) || 0;
      const room = tall.offsetHeight - stage.offsetHeight;
      return room > 0 ? Math.min(1, Math.max(0, (top - tall.getBoundingClientRect().top) / room)) : 0;
    };
    const words = (p: number) => {
      if (still.matches) {
        for (const chapter of chapters) chapter.classList.remove('on', 'past');
        return;
      }
      const at = p < 0.12 ? 0 : p < 0.4 ? 1 : p < 0.66 ? 2 : 3;
      if (at === last) return;
      last = at;
      chapters.forEach((chapter, i) => {
        chapter.classList.toggle('on', i === at);
        chapter.classList.toggle('past', i < at);
      });
    };
    const paint = (time: number) => {
      frame = 0;
      const target = still.matches ? 0.58 : progress();
      shown = shown < 0 || still.matches || Math.abs(target - shown) < 0.001 ? target : shown + (target - shown) * 0.16;
      words(target);
      steer(filmShare(shown));
      drawScene(ctx, width, height, shown, still.matches ? 0 : time, palette);
      this.frameText().nativeElement.textContent = `Frame ${String(1 + Math.round(shown * 899)).padStart(4, '0')} / 0900`;
      if (visible && !still.matches && !document.hidden) frame = requestAnimationFrame(paint);
      else steer(0);
    };
    const ask = () => { frame ||= requestAnimationFrame(paint); };
    const size = () => {
      const ratio = Math.min(2, devicePixelRatio || 1);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      ask();
    };

    const resize = new ResizeObserver(size);
    resize.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => { visible = entry!.isIntersecting; ask(); });
    seen.observe(tall);
    // A visitor can choose another theme, palette or light and dark at any moment.
    const theme = new MutationObserver(() => requestAnimationFrame(() => { palette = colors(); ask(); }));
    theme.observe(document.documentElement, { attributes: true });
    const changed = () => { last = -1; ask(); };
    still.addEventListener('change', changed);
    document.addEventListener('visibilitychange', ask);
    size();
    return () => {
      cancelAnimationFrame(frame);
      film.pause();
      resize.disconnect();
      seen.disconnect();
      theme.disconnect();
      still.removeEventListener('change', changed);
      document.removeEventListener('visibilitychange', ask);
    };
  }
}
