import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ScrollToTopComponent } from './scroll-to-top.component';

describe('ScrollToTopComponent', () => {
  let component: ScrollToTopComponent;
  let fixture: ComponentFixture<ScrollToTopComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScrollToTopComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(ScrollToTopComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should render caret-up.svg and the white progress ring', () => {
    const el = fixture.nativeElement as HTMLElement;
    const caret = el.querySelector('img[src="icons/caret-up.svg"]');
    const progressCircle = el.querySelector('circle[stroke="#ffffff"]');

    expect(caret).toBeTruthy();
    expect(progressCircle).toBeTruthy();
  });

  it('should compute strokeDashoffset and isComplete across progress 0 to 1', async () => {
    fixture.componentRef.setInput('progress', 0);
    await fixture.whenStable();
    expect(component.strokeDashoffset()).toBeCloseTo(component.circumference, 4);
    expect(component.isComplete()).toBe(false);

    fixture.componentRef.setInput('progress', 0.5);
    await fixture.whenStable();
    expect(component.strokeDashoffset()).toBeCloseTo(component.circumference / 2, 4);
    expect(component.isComplete()).toBe(false);

    fixture.componentRef.setInput('progress', 1);
    await fixture.whenStable();
    expect(component.strokeDashoffset()).toBeCloseTo(0, 4);
    expect(component.isComplete()).toBe(true);
  });

  it('should toggle visibility classes and emit scrollToTop on click', async () => {
    let clicked = false;
    component.scrollToTop.subscribe(() => (clicked = true));

    const btn = (fixture.nativeElement as HTMLElement).querySelector('button') as HTMLButtonElement;
    expect(btn.classList.contains('opacity-0')).toBe(true);

    fixture.componentRef.setInput('visible', true);
    await fixture.whenStable();
    expect(btn.classList.contains('opacity-100')).toBe(true);

    btn.click();
    expect(clicked).toBe(true);
  });
});
