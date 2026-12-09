import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LaptopMockupComponent } from './laptop-mockup.component';

describe('LaptopMockupComponent', () => {
  let fixture: ComponentFixture<LaptopMockupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LaptopMockupComponent],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(LaptopMockupComponent);
  });

  it('should hide carousel controls when given a single screen', async () => {
    fixture.componentRef.setInput('screens', [{ src: 'a.jpg', alt: 'A' }]);
    await fixture.whenStable();

    const nextBtn = fixture.nativeElement.querySelector('button[aria-label="Next screen"]');
    expect(nextBtn).toBeNull();
  });

  it('should cycle slides when next button is clicked with multiple screens', async () => {
    fixture.componentRef.setInput('screens', [
      { src: 'projects/townhalls/home-1.jpg', alt: 'Townhall 1' },
      { src: 'projects/townhalls/home-2.jpg', alt: 'Townhall 2' },
    ]);
    await fixture.whenStable();

    const nextBtn = fixture.nativeElement.querySelector(
      'button[aria-label="Next screen"]'
    ) as HTMLButtonElement;
    expect(nextBtn).toBeTruthy();
    expect(fixture.componentInstance.currentSlide()).toBe(0);

    nextBtn.click();
    expect(fixture.componentInstance.currentSlide()).toBe(1);

    nextBtn.click();
    expect(fixture.componentInstance.currentSlide()).toBe(0);
  });

  it('should reset currentSlide to 0 via linkedSignal when screens input changes', async () => {
    fixture.componentRef.setInput('screens', [
      { src: 'a.jpg', alt: 'A' },
      { src: 'b.jpg', alt: 'B' },
    ]);
    await fixture.whenStable();

    fixture.componentInstance.nextSlide();
    expect(fixture.componentInstance.currentSlide()).toBe(1);

    fixture.componentRef.setInput('screens', [{ src: 'c.jpg', alt: 'C' }]);
    await fixture.whenStable();
    expect(fixture.componentInstance.currentSlide()).toBe(0);
  });

  it('should lock laptop container aspect ratio and apply variant max-width variables', async () => {
    fixture.componentRef.setInput('screens', [{ src: 'a.jpg', alt: 'A' }]);
    fixture.componentRef.setInput('variant', 'center');
    fixture.componentRef.setInput('size', 'compact');
    await fixture.whenStable();

    const classes = fixture.componentInstance.containerClasses();
    expect(classes).toContain('aspect-[4072/2520]');
    expect(classes).toContain('[--laptop-max-w:60%]');
    expect(classes).toContain('[--laptop-max-h:58svh]');
  });
});
