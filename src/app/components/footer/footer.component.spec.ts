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

  it('should render the footer background SVG, tagline, and 800-weight wordmark without copyright or built-with text', () => {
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
    expect(el.textContent).not.toContain('©');
    expect(el.textContent).not.toContain('Built with Angular');
  });

  it('should emit navigation targets in order when Explore buttons are clicked', () => {
    const emitted: FooterNavTarget[] = [];
    component.navigate.subscribe((target) => emitted.push(target));

    const buttons = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('button')
    );
    buttons.forEach((btn) => btn.click());

    expect(emitted).toEqual(['hero', 'work', 'off-track', 'about']);
  });

  it('should include LinkedIn, GitHub, and Resume links in Connect', () => {
    const el = fixture.nativeElement as HTMLElement;
    const connectColumn = Array.from(el.querySelectorAll('div')).find(
      (d) => d.firstElementChild?.textContent?.trim() === 'Connect'
    );
    const connectHrefs = Array.from(connectColumn?.querySelectorAll('a') ?? []).map((a) =>
      a.getAttribute('href')
    );

    expect(connectHrefs).toEqual([
      'https://www.linkedin.com/in/catalina-adela-chirtes/',
      'https://github.com/CatalinaChirtes',
      'CV.pdf',
    ]);
  });
});
