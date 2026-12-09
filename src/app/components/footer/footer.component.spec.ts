import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FooterComponent, FooterNavTarget } from './footer.component';

describe('FooterComponent', () => {
  let component: FooterComponent;
  let fixture: ComponentFixture<FooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FooterComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(FooterComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the footer background SVG, tagline, year, and 800-weight wordmark', () => {
    const el = fixture.nativeElement as HTMLElement;
    const bgImg = el.querySelector('img[src="icons/footer.svg"]');
    const wordmark = el.querySelector('svg text');

    expect(bgImg).toBeTruthy();
    expect(wordmark?.textContent?.trim()).toBe('cătălina chirtes');
    expect(wordmark?.getAttribute('font-weight')).toBe('800');
    expect(el.textContent).toContain(
      'design & build interfaces that feel warm, honest & a little playful'
    );
    expect(el.textContent).not.toContain('a little playful.');
    expect(el.textContent).toContain(`© ${new Date().getFullYear()}`);
    expect(el.textContent).not.toContain('All rights reserved');
  });

  it('should emit navigation targets when Explore buttons are clicked', () => {
    const emitted: FooterNavTarget[] = [];
    component.navigate.subscribe((target) => emitted.push(target));

    const buttons = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('button')
    );
    buttons.forEach((btn) => btn.click());

    expect(emitted).toEqual(['hero', 'about', 'work']);
  });

  it('should include links to CV.pdf, LinkedIn, and GitHub', () => {
    const el = fixture.nativeElement as HTMLElement;
    const hrefs = Array.from(el.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('CV.pdf');
    expect(hrefs).toContain('https://www.linkedin.com/in/catalina-adela-chirtes/');
    expect(hrefs).toContain('https://github.com/CatalinaChirtes');
  });
});
