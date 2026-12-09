import { Component, ElementRef, afterNextRender, output, signal, viewChild } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';

export type FooterNavTarget = 'hero' | 'about' | 'work';

@Component({
  selector: 'app-footer',
  imports: [MatButtonModule],
  templateUrl: './footer.component.html',
  host: { class: 'block' },
})
export class FooterComponent {
  readonly currentYear = new Date().getFullYear();
  readonly navigate = output<FooterNavTarget>();
  readonly wordmarkViewBox = signal('0 0 820 97');

  private readonly wordmarkText = viewChild<ElementRef<SVGTextElement>>('wordmarkText');

  constructor() {
    afterNextRender({
      read: () => {
        this.fitWordmark();
        if (typeof document !== 'undefined' && document.fonts?.ready) {
          document.fonts.ready.then(() => this.fitWordmark());
        }
      },
    });
  }

  onNavigate(target: FooterNavTarget): void {
    this.navigate.emit(target);
  }

  private fitWordmark(): void {
    const textEl = this.wordmarkText()?.nativeElement;
    if (!textEl || typeof textEl.getBBox !== 'function') return;

    const bbox = textEl.getBBox();
    if (bbox.width > 0 && bbox.height > 0) {
      const top = bbox.y - 2;
      // Baseline is at y=95; +1.5 keeps the optical overshoot of curved letters (c, a, e, s)
      // while cropping the empty descender area so text sits flush with the page bottom.
      const bottom = 96.5;
      const height = Math.max(bottom - top, 1);
      this.wordmarkViewBox.set(`${bbox.x} ${top} ${bbox.width} ${height}`);
    }
  }
}
