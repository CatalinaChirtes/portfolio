import { Component, computed, input, output } from '@angular/core';

@Component({
  selector: 'app-scroll-to-top',
  templateUrl: './scroll-to-top.component.html',
})
export class ScrollToTopComponent {
  /** Normalized scroll progress across the full page (0..1). */
  readonly progress = input<number>(0);
  readonly visible = input<boolean>(false);

  readonly scrollToTop = output<void>();

  readonly radius = 21;
  readonly circumference = 2 * Math.PI * this.radius;

  readonly clampedProgress = computed(() => Math.min(1, Math.max(0, this.progress())));
  readonly strokeDashoffset = computed(() => this.circumference * (1 - this.clampedProgress()));
  readonly isComplete = computed(() => this.clampedProgress() >= 0.98);
}
