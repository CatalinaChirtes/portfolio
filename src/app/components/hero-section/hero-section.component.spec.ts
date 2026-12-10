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
    expect(overlay?.className).toContain('bg-[#F3EADB]');
    expect(spans.length).toBe(2);
    expect(spans[0].textContent?.trim()).toBe('cătălina');
    expect(spans[1].textContent?.trim()).toBe('chirteș');
    expect(spans[0].classList.contains('font-extrabold')).toBe(true);
    expect(spans[1].classList.contains('font-extrabold')).toBe(true);
    expect(el.textContent).not.toContain('frontend developer');
    expect(el.textContent).not.toContain('scroll');
  });

  it('should compute zoom and fade signals cleanly from progress 0 to 1', async () => {
    fixture.componentRef.setInput('progress', 0);
    await fixture.whenStable();
    expect(component.knockoutTransform()).toBe('scale(1.0000)');
    expect(component.knockoutOpacity()).toBe(1);
    expect(component.isOverlayHidden()).toBe(false);

    fixture.componentRef.setInput('progress', 0.5);
    await fixture.whenStable();
    expect(component.knockoutTransform()).toBe('scale(2.5000)');
    expect(component.knockoutOpacity()).toBe(1);

    fixture.componentRef.setInput('progress', 1);
    await fixture.whenStable();
    expect(component.knockoutTransform()).toBe('scale(7.0000)');
    expect(component.knockoutOpacity()).toBe(0);
    expect(component.isOverlayHidden()).toBe(true);
  });
});
