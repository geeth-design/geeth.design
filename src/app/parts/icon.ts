import { Component, computed, input } from '@angular/core';

import { PATHS } from './icons.ts';

@Component({
  selector: 'gd-icon',
  host: { 'aria-hidden': 'true' },
  template: `<svg viewBox="0 0 24 24"><path [attr.d]="d()" /></svg>`,
  styles: `:host { display: inline-flex; } svg { width: 100%; height: 100%; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; }`,
})
export class Icon {
  readonly name = input.required<string>();
  protected readonly d = computed(() => PATHS[this.name()] ?? PATHS['plans']!);
}
