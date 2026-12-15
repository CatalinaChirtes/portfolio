import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeroSectionComponent } from './hero-section.component';

describe('HeroSectionComponent', () => {
  let component: HeroSectionComponent;
  let fixture: ComponentFixture<HeroSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroSectionComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroSectionComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should render the #F3EADB mix-blend-screen knockout overlay with stacked Inter 800 name', () => {
    const el = fixture.nativeElement as HTMLElement;
    const overlay = el.querySelector('.mix-blend-screen');
    const spans = Array.from(overlay?.querySelectorAll('span') ?? []);

    expect(overlay).toBeTruthy();
    expect(overlay?.className).toContain('bg-cream');
    expect(spans.length).toBe(2);
    expect(spans[0].textContent?.trim()).toBe('cătălina');
    expect(spans[1].textContent?.trim()).toBe('chirteș');
    expect(spans[0].classList.contains('font-extrabold')).toBe(true);
    expect(spans[1].classList.contains('font-extrabold')).toBe(true);
  });

  it('should render counter-scrolling lowercase marquees on #1E3527 behind the 16:9 video frame', () => {
    const el = fixture.nativeElement as HTMLElement;
    const stage = el.querySelector('.sticky');
    const topMarquee = el.querySelector('.hero-marquee-left');
    const bottomMarquee = el.querySelector('.hero-marquee-right');

    expect(stage?.className).toContain('bg-forest');
    expect(topMarquee?.textContent).toContain(
      'i design & build interfaces that feel warm, honest & a little playful'
    );
    expect(topMarquee?.textContent).not.toContain('✦');
    expect(topMarquee?.className).toContain('text-lime/[0.565]');
    expect(topMarquee?.className).toContain('font-mono');
    expect(topMarquee?.className).toContain('lowercase');
    expect(bottomMarquee?.textContent).toContain(
      'Frontend developer & UI/UX designer from Timișoara. Apps, websites, wireframes, logos and the odd mascots.'
    );
    expect(bottomMarquee?.textContent).not.toContain('✦');
    expect(bottomMarquee?.className).toContain('text-cream/[0.565]');
    expect(bottomMarquee?.className).toContain('lowercase');
    const handwritingSvg = el.querySelector('app-handwritten-greeting svg.handwriting-svg');
    const paths = handwritingSvg?.querySelectorAll('path.handwriting-stroke');
    expect(handwritingSvg).toBeTruthy();
    expect(handwritingSvg?.classList.contains('-rotate-[10deg]')).toBe(true);
    expect(paths?.length).toBe(14);
    expect(paths?.[0].classList.contains('stroke-lime')).toBe(true);
    expect(el.querySelector('.hero-image-tint')).toBeTruthy();
    expect(el.querySelector('.hero-caption-above')).toBeNull();
    expect(el.querySelector('.hero-caption-below')).toBeNull();
  });

  it('should compute zoom, 16:9 shrink, marquee reveal, and video pause states across progress 0 to 2', async () => {
    fixture.componentRef.setInput('progress', 0);
    await fixture.whenStable();
    expect(component.knockoutTransform()).toBe('scale(1.0000)');
    expect(component.knockoutOpacity()).toBe(1);
    expect(component.isOverlayHidden()).toBe(false);
    expect(component.videoFrameWidth()).toBe('100%');
    expect(component.videoFrameHeight()).toBe('100%');
    expect(component.marqueeOpacity()).toBe(0);
    expect(component.isVideoPaused()).toBe(false);

    fixture.componentRef.setInput('progress', 0.5);
    await fixture.whenStable();
    expect(component.knockoutTransform()).toBe('scale(2.5000)');
    expect(component.knockoutOpacity()).toBe(1);

    fixture.componentRef.setInput('progress', 1);
    await fixture.whenStable();
    expect(component.knockoutTransform()).toBe('scale(7.0000)');
    expect(component.knockoutOpacity()).toBe(0);
    expect(component.isOverlayHidden()).toBe(true);
    expect(component.videoFrameWidth()).toBe('100%');
    expect(component.videoFrameHeight()).toBe('100%');
    expect(component.handwritingProgress()).toBe(0);
    expect(component.imageTintOpacity()).toBe(0);
    expect(component.isVideoPaused()).toBe(false);

    fixture.componentRef.setInput('progress', 1.2);
    await fixture.whenStable();
    expect(component.handwritingProgress()).toBe(0);

    fixture.componentRef.setInput('progress', 1.6);
    await fixture.whenStable();
    expect(component.handwritingProgress()).toBeGreaterThan(0.4);
    expect(component.handwritingProgress()).toBeLessThan(0.6);
    expect(component.imageTintOpacity()).toBeGreaterThan(0.2);
    expect(component.isVideoPaused()).toBe(false);

    fixture.componentRef.setInput('progress', 2);
    await fixture.whenStable();
    expect(component.shrinkProgress()).toBe(1);
    expect(component.videoFrameWidth()).toContain('var(--hero-frame-w)');
    expect(component.videoFrameHeight()).toContain('var(--hero-frame-h)');
    expect(component.videoFrameTop()).toContain('var(--hero-frame-top)');
    expect(component.marqueeOpacity()).toBe(1);
    expect(component.handwritingProgress()).toBe(1);
    expect(component.imageTintOpacity()).toBe(0.48);
    expect(component.isVideoPaused()).toBe(true);
    const paths = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('path.handwriting-stroke')
    );
    expect(paths.every((p) => p.getAttribute('stroke-dashoffset') === '0')).toBe(true);
  });
});
