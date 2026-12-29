import { afterNextRender, Component, DestroyRef, ElementRef, inject, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';

import { STUDIO } from '../company.ts';
import { drawScene, type Palette } from './scene.ts';

/**
 * The opening of the home page: a tall stretch whose picture stays on screen while the visitor scrolls, from the plan
 * to the flight around the finished house. The words are all in the page; without scripts or with reduced motion they
 * simply follow one another beside a still picture.
 */
@Component({
  selector: 'gd-flight',
  imports: [RouterLink],
  template: `
    <div class="flight">
      <div class="stage">
        <canvas #canvas aria-hidden="true"></canvas>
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
      drawScene(ctx, width, height, shown, still.matches ? 0 : time, palette);
      this.frameText().nativeElement.textContent = `Frame ${String(1 + Math.round(shown * 899)).padStart(4, '0')} / 0900`;
      if (visible && !still.matches && !document.hidden) frame = requestAnimationFrame(paint);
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
      resize.disconnect();
      seen.disconnect();
      theme.disconnect();
      still.removeEventListener('change', changed);
      document.removeEventListener('visibilitychange', ask);
    };
  }
}
