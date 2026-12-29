import { Component, input } from '@angular/core';

/**
 * The mark of Geeth Design (the same drawing as public/favicon.svg): a G drawn as a floor plan. Its walls are the G,
 * the doorway on the right is its opening, the open door its bar and the door's swing its curve.
 */
@Component({
  selector: 'gd-mark',
  host: { 'aria-hidden': 'true' },
  template: `
    <svg viewBox="0 0 32 32" [attr.width]="size()" [attr.height]="size()">
      <rect width="32" height="32" rx="7" fill="#1f2430" />
      <rect x="0.5" y="0.5" width="31" height="31" rx="6.5" fill="none" stroke="#fff" stroke-opacity="0.09" />
      <path d="M19 8.5H6.5V23.5H19V16H13" fill="none" stroke="#f0f1f4" stroke-width="2.6" stroke-linecap="square" />
      <path d="M19 16H26.5" fill="none" stroke="#4d8eff" stroke-width="2.2" stroke-linecap="round" />
      <path d="M26.5 16A7.5 7.5 0 0 0 19 8.5" fill="none" stroke="#4d8eff" stroke-width="1.3" stroke-linecap="round" />
    </svg>
  `,
  styles: `:host { display: inline-flex; flex: none; }`,
})
export class Mark {
  readonly size = input(32);
}
