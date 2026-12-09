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

  it('should emit navigation targets when about or work is triggered', () => {
    const emitted: NavTarget[] = [];
    component.navigate.subscribe((target) => emitted.push(target));

    component.onNavigate('about');
    component.onNavigate('work');

    expect(emitted).toEqual(['about', 'work']);
  });

  it('should link to CV.pdf, LinkedIn, and GitHub', () => {
    const el = fixture.nativeElement as HTMLElement;
    const hrefs = Array.from(el.querySelectorAll('a')).map((a) => a.getAttribute('href'));
    expect(hrefs).toContain('CV.pdf');
    expect(hrefs).toContain('https://www.linkedin.com/in/catalina-adela-chirtes/');
    expect(hrefs).toContain('https://github.com/CatalinaChirtes');
  });
});
