import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OffTrackSectionComponent } from './off-track-section.component';

describe('OffTrackSectionComponent', () => {
  let component: OffTrackSectionComponent;
  let fixture: ComponentFixture<OffTrackSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OffTrackSectionComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(OffTrackSectionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should render the off track heading and Roboto Mono subtitle on latte theme background', () => {
    const el = fixture.nativeElement as HTMLElement;
    const section = el.querySelector('section#offtrack');
    const heading = el.querySelector('h2');
    const subtitle = el.querySelector('p');

    expect(section?.className).toContain('bg-latte');
    expect(heading?.textContent).toContain('off track.');
    expect(subtitle?.textContent?.trim()).toBe('the stuff i love');
    expect(subtitle?.className).toContain('font-mono');
  });

  it('should render all 8 taped polaroids in order with descending z-index and monospace captions', () => {
    const el = fixture.nativeElement as HTMLElement;
    const polaroids = Array.from(el.querySelectorAll('figure.offtrack-polaroid')) as HTMLElement[];
    const imgs = polaroids.map((p) => p.querySelector('img')?.getAttribute('src'));
    const captions = polaroids.map((p) => p.querySelector('figcaption'));
    const captionTexts = captions.map((c) => c?.textContent?.trim());

    expect(polaroids.length).toBe(8);
    expect(imgs).toEqual([
      'off-track/travel.jpg',
      'off-track/parrot.jpg',
      'off-track/plants.jpg',
      'off-track/badminton.jpg',
      'off-track/baking.jpg',
      'off-track/hackathon.jpg',
      'off-track/concerts.jpg',
      'off-track/cats.jpg',
    ]);
    expect(captionTexts).toEqual([
      'traveling',
      'winnie',
      'plants',
      'badminton',
      'baking',
      'hackathons',
      'concerts',
      'țiți & miți',
    ]);
    expect(Number(polaroids[0].style.zIndex)).toBeGreaterThan(Number(polaroids[4].style.zIndex));
    expect(captions.every((c) => c?.className.includes('font-mono'))).toBe(true);
  });

  it('should render the infinite interests marquee with solid and outlined labels separated by dots', () => {
    const el = fixture.nativeElement as HTMLElement;
    const marquee = el.querySelector('.offtrack-marquee');
    const outlined = marquee?.querySelectorAll('.outline-esp');

    for (const label of [
      'traveling',
      'reading',
      'baking',
      'music',
      'f1',
      'movies',
      'badminton',
      'plants',
      'crosswords',
      'self-improvement',
    ]) {
      expect(marquee?.textContent).toContain(label);
    }
    expect(marquee?.textContent).toContain('•');
    expect(marquee?.textContent).not.toContain('✦');
    expect(outlined?.length).toBe(10); // 5 outlined items x 2 copies for seamless loop
  });
});
