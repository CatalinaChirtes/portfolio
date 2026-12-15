import { Component, ElementRef, computed, effect, input, viewChild } from '@angular/core';
import { HandwrittenGreetingComponent } from './handwritten-greeting/handwritten-greeting.component';

@Component({
  selector: 'app-hero-section',
  imports: [HandwrittenGreetingComponent],
  templateUrl: './hero-section.component.html',
  host: { class: 'block' },
})
export class HeroSectionComponent {
  /**
   * Normalized scroll progress through the hero stages:
   * - 0 -> 1: intro knockout zooms away to reveal full-display video
   * - 1 -> 2: video shrinks into a centered framed image over #1E3527 with counter-scrolling marquees behind it
   */
  readonly progress = input<number>(0);

  private readonly videoEl = viewChild<ElementRef<HTMLVideoElement>>('heroVideo');

  private readonly prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Phase 1 progress (0..1): knockout zoom reveal. */
  readonly introProgress = computed(() => Math.min(1, Math.max(0, this.progress())));

  /** Phase 2 progress (0..1): full video shrinking into framed still image. */
  readonly shrinkProgress = computed(() => Math.min(1, Math.max(0, this.progress() - 1)));

  /** Smoothstep easing for the shrink transition. */
  readonly shrinkEase = computed(() => {
    const t = this.shrinkProgress();
    return t * t * (3 - 2 * t);
  });

  readonly knockoutTransform = computed(() => {
    const p = this.introProgress();
    if (this.prefersReducedMotion) {
      return 'scale(1)';
    }
    // Matches the reference knockOut keyframe: scale(1) -> scale(7)
    const scale = 1 + 6 * p * p;
    return `scale(${scale.toFixed(4)})`;
  });

  readonly knockoutOpacity = computed(() => {
    const p = this.introProgress();
    // Matches the reference knockOut keyframe: stays 1 until 70%, fades to 0 by 100%
    if (p <= 0.7) return 1;
    return Math.max(0, 1 - (p - 0.7) / 0.3);
  });

  readonly isOverlayHidden = computed(() => this.introProgress() >= 0.995);

  readonly videoFrameWidth = computed(() => {
    const e = this.shrinkEase();
    if (e <= 0) return '100%';
    return `calc(100% - (100% - var(--hero-frame-w)) * ${e.toFixed(4)})`;
  });

  readonly videoFrameHeight = computed(() => {
    const e = this.shrinkEase();
    if (e <= 0) return '100%';
    return `calc(100% - (100% - var(--hero-frame-h)) * ${e.toFixed(4)})`;
  });

  readonly videoFrameTop = computed(() => {
    const e = this.shrinkEase();
    if (e <= 0) return '50%';
    return `calc(50% - (50% - var(--hero-frame-top)) * ${e.toFixed(4)})`;
  });

  readonly marqueeOpacity = computed(() => {
    const t = this.shrinkProgress();
    if (t <= 0.12) return 0;
    return Math.min(1, (t - 0.12) / 0.55);
  });

  readonly marqueeTransform = computed(() => {
    if (this.prefersReducedMotion) return 'scale(1)';
    const scale = 0.94 + 0.06 * this.shrinkEase();
    return `scale(${scale.toFixed(4)})`;
  });

  readonly imageTintOpacity = computed(() => Number((0.48 * this.shrinkEase()).toFixed(3)));

  readonly handwritingProgress = computed(() => {
    const t = this.shrinkProgress();
    if (t <= 0.28) return 0;
    return Math.min(1, (t - 0.28) / 0.68);
  });

  readonly isVideoPaused = computed(() => this.shrinkProgress() >= 0.98);

  private wasPaused = false;

  constructor() {
    effect(() => {
      const video = this.videoEl()?.nativeElement;
      const shouldPause = this.isVideoPaused();
      if (!video || shouldPause === this.wasPaused) return;
      this.wasPaused = shouldPause;

      try {
        if (shouldPause) {
          video.pause();
        } else {
          const playPromise = video.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
        }
      } catch {
        // Ignore playback errors in environments without media playback support (e.g. jsdom)
      }
    });
  }
}
