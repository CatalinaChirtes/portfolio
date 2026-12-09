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

  it('should render all projects from the registry', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const projectSections = compiled.querySelectorAll('app-project-section');
    expect(projectSections.length).toBe(PROJECTS.length);
  });

  it('should alternate split (dark) and center (light) project sections', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const sections = compiled.querySelectorAll('app-project-section > section');

    expect(sections[0].classList.contains('bg-black')).toBe(true);
    expect(sections[1].classList.contains('bg-black')).toBe(false);
    expect(sections[2].classList.contains('bg-black')).toBe(true);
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

  it('should render the current year in the footer', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    const footer = compiled.querySelector('footer');
    expect(footer?.textContent).toContain(String(new Date().getFullYear()));
  });
});
