import { afterNextRender, DestroyRef, Directive, ElementRef, inject } from '@angular/core';

/**
 * A part that flies in from depth as it is scrolled into view. Browsers with scroll-driven animations do it in CSS
 * alone (styles.css); for the others this writes how far the part has come into --p, from 0 to 1.
 */
@Directive({ selector: '[gdFly]', host: { class: 'fly' } })
export class Fly {
  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroy = inject(DestroyRef);
    afterNextRender(() => {
      if (CSS.supports('animation-timeline: view()') || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      let frame = 0;
      const update = () => {
        frame = 0;
        // Where it rests, not where the transform has put it: offsetTop up the chain.
        let top = -window.scrollY;
        for (let at: HTMLElement | null = element; at; at = at.offsetParent as HTMLElement | null) top += at.offsetTop;
        const p = Math.min(1, Math.max(0, (innerHeight - top) / (innerHeight * 0.38)));
        element.style.setProperty('--p', p.toFixed(3));
      };
      const ask = () => { frame ||= requestAnimationFrame(update); };
      addEventListener('scroll', ask, { passive: true });
      addEventListener('resize', ask, { passive: true });
      update();
      destroy.onDestroy(() => {
        removeEventListener('scroll', ask);
        removeEventListener('resize', ask);
        cancelAnimationFrame(frame);
      });
    });
  }
}
