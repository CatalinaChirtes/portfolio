import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NavTarget, ToolbarComponent } from './toolbar.component';

describe('ToolbarComponent', () => {
  let component: ToolbarComponent;
  let fixture: ComponentFixture<ToolbarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ToolbarComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(ToolbarComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render name, resume link, about, work, and contact without social icons', () => {
    const el = fixture.nativeElement as HTMLElement;
    const hrefs = Array.from(el.querySelectorAll('a')).map((a) => a.getAttribute('href'));

    expect(el.textContent).toContain('cătălina chirteș');
    expect(el.textContent).toContain('resume');
    expect(el.textContent).toContain('about');
    expect(el.textContent).toContain('work');
    expect(el.textContent).toContain('contact');
    expect(hrefs).toContain('CV.pdf');
    expect(hrefs).not.toContain('https://www.linkedin.com/in/catalina-adela-chirtes/');
    expect(hrefs).not.toContain('https://github.com/CatalinaChirtes');
  });

  it('should emit navigation targets for about, work, and contact', () => {
    const emitted: NavTarget[] = [];
    component.navigate.subscribe((target) => emitted.push(target));

    component.onNavigate('about');
    component.onNavigate('work');
    component.onNavigate('contact');

    expect(emitted).toEqual(['about', 'work', 'contact']);
  });

  it('should open the dark knockout mobile menu, navigate, and close it', async () => {
    const emitted: NavTarget[] = [];
    component.navigate.subscribe((target) => emitted.push(target));

    component.openMenu();
    await fixture.whenStable();

    const el = fixture.nativeElement as HTMLElement;
    const dialog = el.querySelector('#mobile-nav-menu');
    const nav = dialog?.querySelector('nav.mix-blend-multiply');
    const video = dialog?.querySelector('video source');
    const menuIcon = el.querySelector('img[src="icons/list.svg"]');
    const closeIcon = dialog?.querySelector('img[src="icons/x.svg"]');

    expect(menuIcon).toBeTruthy();
    expect(closeIcon).toBeTruthy();
    expect(dialog).toBeTruthy();
    expect(nav).toBeTruthy();
    expect(video?.getAttribute('src')).toBe('hero/animation.mp4');

    const contactBtn = Array.from(nav?.querySelectorAll('button') ?? []).find((b) =>
      b.textContent?.includes('contact')
    );
    contactBtn?.click();
    await fixture.whenStable();

    expect(emitted).toEqual(['contact']);
    expect(component.menuOpen()).toBe(false);
    expect(el.querySelector('#mobile-nav-menu')).toBeNull();
  });
});
