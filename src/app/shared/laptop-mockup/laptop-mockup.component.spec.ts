import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LaptopMockupComponent } from './laptop-mockup.component';

describe('LaptopMockupComponent', () => {
  let fixture: ComponentFixture<LaptopMockupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LaptopMockupComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(LaptopMockupComponent);
  });

  it('should hide carousel controls when given a single screen', () => {
    fixture.componentRef.setInput('screens', [{ src: 'a.jpg', alt: 'A' }]);
    fixture.detectChanges();

    const nextBtn = fixture.nativeElement.querySelector('button[aria-label="Next screen"]');
    expect(nextBtn).toBeNull();
  });

  it('should cycle slides when next button is clicked with multiple screens', () => {
    fixture.componentRef.setInput('screens', [
      { src: 'projects/townhalls/home-1.jpg', alt: 'Townhall 1' },
      { src: 'projects/townhalls/home-2.jpg', alt: 'Townhall 2' },
    ]);
    fixture.detectChanges();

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

  it('should lock laptop container aspect ratio and apply variant max-width variables', () => {
    fixture.componentRef.setInput('screens', [{ src: 'a.jpg', alt: 'A' }]);
    fixture.componentRef.setInput('variant', 'center');
    fixture.componentRef.setInput('size', 'compact');
    fixture.detectChanges();

    const classes = fixture.componentInstance.containerClasses();
    expect(classes).toContain('aspect-[4072/2520]');
    expect(classes).toContain('[--laptop-max-w:60%]');
    expect(classes).toContain('[--laptop-max-h:58svh]');
  });
});
