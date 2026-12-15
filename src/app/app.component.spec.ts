import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { PROJECTS } from './data/projects.data';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it(`should have the 'portfolio' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance.title).toEqual('portfolio');
  });

  it('should render all projects from the registry with The Inner first', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const projectSections = compiled.querySelectorAll('app-project-section');

    expect(projectSections.length).toBe(PROJECTS.length);
    expect(projectSections[0].textContent).toContain('The Inner: Mapping Inside');
    expect(projectSections[0].textContent).toContain(
      'Mindfulness app made in Romania that starts from how you feel'
    );
    expect(projectSections[0].querySelector('a[aria-label="Get it on Google Play"]')).toBeTruthy();
    expect(
      projectSections[0].querySelector('a[aria-label="Download on the App Store"]')
    ).toBeTruthy();
  });

  it('should alternate center (light) and split (dark) project sections', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const sections = compiled.querySelectorAll('app-project-section > section');

    expect(sections[0].classList.contains('bg-black')).toBe(false);
    expect(sections[1].classList.contains('bg-black')).toBe(true);
    expect(sections[2].classList.contains('bg-black')).toBe(false);
  });

  it('should render one navigation dot per project when dots are visible', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    fixture.componentInstance.showDots.set(true);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const dots = compiled.querySelectorAll('app-dot-indicator button');
    expect(dots.length).toBe(PROJECTS.length);
  });

  it('should render the off track section, about section underneath it, and footer links', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const offTrack = compiled.querySelector('app-off-track-section') as HTMLElement;
    const about = compiled.querySelector('app-about-section') as HTMLElement;
    const footer = compiled.querySelector('footer');

    expect(offTrack?.textContent).toContain('off track.');
    expect(about?.textContent).toContain('about me');
    expect(
      Boolean(offTrack.compareDocumentPosition(about) & Node.DOCUMENT_POSITION_FOLLOWING)
    ).toBe(true);
    expect(footer?.textContent).toContain('Off Track');
    expect(footer?.textContent).toContain('Resume');
  });
});
