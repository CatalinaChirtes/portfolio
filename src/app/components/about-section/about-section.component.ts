import { Component, signal } from '@angular/core';

export interface AboutSkill {
  label: string;
  bgClass: string;
  rotate: string;
}

export interface AboutSticker {
  id: string;
  src: string;
  alt: string;
  positionClass: string;
  baseRotate: string;
  hoverRotate: string;
}

@Component({
  selector: 'app-about-section',
  templateUrl: './about-section.component.html',
  host: { class: 'block' },
})
export class AboutSectionComponent {
  readonly tiltedStickerId = signal<string | null>(null);

  readonly stickers: readonly AboutSticker[] = [
    {
      id: 'book',
      src: 'about/book.svg',
      alt: 'Open book illustration',
      positionClass: '-bottom-10 -left-6 w-[116px] max-sm:-bottom-7 max-sm:left-0 max-sm:w-[84px]',
      baseRotate: '-6deg',
      hoverRotate: '8deg',
    },
    {
      id: 'tea',
      src: 'about/tea.svg',
      alt: 'Cup of tea illustration',
      positionClass: '-top-5 -right-5 w-[106px] max-sm:-top-3 max-sm:right-0 max-sm:w-[78px]',
      baseRotate: '6deg',
      hoverRotate: '-9deg',
    },
  ];

  readonly skills: readonly AboutSkill[] = [
    { label: 'angular', bgClass: 'bg-latte/55', rotate: '-3deg' },
    { label: 'figma', bgClass: 'bg-chestnut/25', rotate: '2deg' },
    { label: 'ionic', bgClass: 'bg-sand', rotate: '-2deg' },
    { label: 'adobe xd', bgClass: 'bg-latte/40', rotate: '3deg' },
    { label: 'tailwind', bgClass: 'bg-walnut/20', rotate: '-1deg' },
    { label: 'typescript', bgClass: 'bg-latte/55', rotate: '2deg' },
    { label: 'ai & llms', bgClass: 'bg-chestnut/25', rotate: '-3deg' },
  ];

  toggleSticker(id: string): void {
    this.tiltedStickerId.update((current) => (current === id ? null : id));
  }
}
