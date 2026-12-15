import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AboutSectionComponent } from './about-section.component';

describe('AboutSectionComponent', () => {
  let fixture: ComponentFixture<AboutSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AboutSectionComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(AboutSectionComponent);
    await fixture.whenStable();
  });

  it('should render the arched window photo about/about.jpg without hover-me text', () => {
    const el = fixture.nativeElement as HTMLElement;
    const img = el.querySelector('img[src="about/about.jpg"]');
    const frame = img?.parentElement;

    expect(img).toBeTruthy();
    expect(frame?.className).toContain('rounded-t-[999px]');
    expect(frame?.className).toContain('rounded-b-none');
    expect(el.textContent?.toLowerCase()).not.toContain('hover me');
  });

  it('should render straight Roboto Mono subtitle, emoji-free description, and straight resume CTA', () => {
    const el = fixture.nativeElement as HTMLElement;
    const subtitle = el.querySelector('span.font-mono');
    const resumeLink = el.querySelector('a[href="CV.pdf"]');

    expect(subtitle?.textContent?.trim()).toBe('about me');
    expect(subtitle?.className).not.toContain('rotate-');
    expect(el.textContent).toContain(
      'For the past five years, I have been working as a frontend developer using Angular, building both web and mobile apps.'
    );
    expect(el.textContent).toContain(
      'I love exploring my creativity, and as a UI/UX designer, I was able to bring my concepts to life with the help of tools such as Figma and Adobe XD.'
    );
    expect(el.textContent).not.toContain('💻');
    expect(el.textContent).not.toContain('🎨');
    expect(resumeLink?.textContent).toContain('download resume');
    expect(resumeLink?.className).not.toContain('rotate-');
  });

  it('should render the 2 interactive SVG stickers and toggle tilt on click', async () => {
    const el = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(el.querySelectorAll('button.about-sticker')) as HTMLButtonElement[];
    const srcs = buttons.map((b) => b.querySelector('img')?.getAttribute('src'));

    expect(srcs).toEqual(['about/book.svg', 'about/tea.svg']);
    expect(buttons[0].classList.contains('is-tilted')).toBe(false);

    buttons[0].click();
    await fixture.whenStable();
    expect(buttons[0].classList.contains('is-tilted')).toBe(true);

    buttons[0].click();
    await fixture.whenStable();
    expect(buttons[0].classList.contains('is-tilted')).toBe(false);
  });
});
