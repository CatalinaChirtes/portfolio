import { Component, ElementRef, computed, input, linkedSignal, viewChild } from '@angular/core';
import { LaptopScreen } from '../../models/project.model';

@Component({
  selector: 'app-laptop-mockup',
  templateUrl: './laptop-mockup.component.html',
  host: { class: 'block w-full' },
})
export class LaptopMockupComponent {
  readonly screens = input.required<LaptopScreen[]>();
  readonly variant = input<'split' | 'center'>('split');
  readonly size = input<'default' | 'compact'>('default');

  readonly currentSlide = linkedSignal({
    source: this.screens,
    computation: () => 0,
  });

  readonly hasCarousel = computed(() => this.screens().length > 1);

  readonly containerClasses = computed(() => {
    const maxWidthVars =
      this.variant() === 'center'
        ? '[--laptop-max-w:60%] max-xl:[--laptop-max-w:70%] max-lg:[--laptop-max-w:80%] max-md:[--laptop-max-w:90%] max-sm:[--laptop-max-w:100%]'
        : '[--laptop-max-w:100%]';
    const maxHeightVar =
      this.size() === 'compact' ? '[--laptop-max-h:58svh]' : '[--laptop-max-h:69svh]';

    return `relative mx-auto w-full aspect-[4072/2520] max-w-[min(var(--laptop-max-w),calc(var(--laptop-max-h)*4072/2520))] ${maxWidthVars} ${maxHeightVar}`;
  });

  readonly viewportWidthClass = computed(() =>
    this.variant() === 'center' ? 'w-[76%]' : 'w-[75%]'
  );

  private readonly scrollViewport = viewChild<ElementRef<HTMLDivElement>>('scrollViewport');

  nextSlide(): void {
    const count = this.screens().length;
    if (count <= 1) return;

    this.currentSlide.update((index) => (index + 1) % count);

    const viewport = this.scrollViewport()?.nativeElement;
    if (viewport) {
      viewport.scrollTop = 0;
    }
  }
}
