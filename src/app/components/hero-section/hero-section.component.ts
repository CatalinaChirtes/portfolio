import { Component, computed, input, output } from '@angular/core';
import { NavTarget, ToolbarComponent } from '../../shared/toolbar/toolbar.component';

@Component({
  selector: 'app-hero-section',
  imports: [ToolbarComponent],
  templateUrl: './hero-section.component.html',
  host: { class: 'block' },
})
export class HeroSectionComponent {
  /** Normalized scroll progress through the hero intro (0 = intro cover, 1 = full video revealed). */
  readonly progress = input<number>(0);

  readonly navigate = output<NavTarget>();

  private readonly prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  readonly clampedProgress = computed(() => Math.min(1, Math.max(0, this.progress())));

  readonly knockoutTransform = computed(() => {
    const p = this.clampedProgress();
    if (this.prefersReducedMotion) {
      return 'scale(1)';
    }
    // Matches the reference knockOut keyframe: scale(1) -> scale(7)
    const scale = 1 + 6 * p * p;
    return `scale(${scale.toFixed(4)})`;
  });

  readonly knockoutOpacity = computed(() => {
    const p = this.clampedProgress();
    // Matches the reference knockOut keyframe: stays 1 until 70%, fades to 0 by 100%
    if (p <= 0.7) return 1;
    return Math.max(0, 1 - (p - 0.7) / 0.3);
  });

  readonly isOverlayHidden = computed(() => this.clampedProgress() >= 0.995);
}
