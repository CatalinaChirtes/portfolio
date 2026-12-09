import {
  AfterViewInit,
  Component,
  ElementRef,
  HostListener,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AboutSectionComponent } from './components/about-section/about-section.component';
import { DotIndicatorComponent } from './components/dot-indicator/dot-indicator.component';
import { FooterComponent } from './components/footer/footer.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { ProjectSectionComponent } from './components/project-section/project-section.component';
import { PROJECTS } from './data/projects.data';
import { NavTarget } from './shared/toolbar/toolbar.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    DotIndicatorComponent,
    HeroSectionComponent,
    AboutSectionComponent,
    ProjectSectionComponent,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
})
export class AppComponent implements AfterViewInit {
  readonly title = 'portfolio';
  readonly projects = PROJECTS;

  readonly showDots = signal(false);
  readonly activeProjectIndex = signal(0);

  private readonly scrollContainer = viewChild<ElementRef<HTMLDivElement>>('scrollContainer');
  private readonly heroEl = viewChild<ElementRef<HTMLElement>>('heroEl');
  private readonly aboutEl = viewChild<ElementRef<HTMLElement>>('aboutEl');
  private readonly projectEls = viewChildren<ElementRef<HTMLElement>>('projectEl');

  ngAfterViewInit(): void {
    this.updateScrollState();
  }

  @HostListener('window:resize')
  onWindowResize(): void {
    this.updateScrollState();
  }

  onScroll(): void {
    this.updateScrollState();
  }

  onNavigate(target: NavTarget): void {
    if (target === 'about') {
      this.aboutEl()?.nativeElement.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    this.scrollToProject(0);
  }

  scrollToProject(index: number): void {
    const projectEl = this.projectEls()[index]?.nativeElement;
    if (!projectEl) return;

    this.activeProjectIndex.set(index);
    projectEl.scrollIntoView({ behavior: 'smooth' });
  }

  private updateScrollState(): void {
    const container = this.scrollContainer()?.nativeElement;
    const hero = this.heroEl()?.nativeElement;
    const about = this.aboutEl()?.nativeElement;
    if (!container || !hero || !about) return;

    const scrollPosition = container.scrollTop;
    const totalHeightBeforeProjects = hero.getBoundingClientRect().height + about.scrollHeight;
    this.showDots.set(scrollPosition >= totalHeightBeforeProjects - 50);

    const projectElements = this.projectEls();
    for (let index = 0; index < projectElements.length; index++) {
      const section = projectElements[index].nativeElement;
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;

      if (
        scrollPosition >= sectionTop - sectionHeight / 2 &&
        scrollPosition < sectionTop + sectionHeight / 2
      ) {
        this.activeProjectIndex.set(index);
        break;
      }
    }
  }
}
