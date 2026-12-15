import {
  Component,
  ElementRef,
  afterNextRender,
  computed,
  signal,
  viewChild,
  viewChildren,
} from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AboutSectionComponent } from './components/about-section/about-section.component';
import { DotIndicatorComponent } from './components/dot-indicator/dot-indicator.component';
import { FooterComponent, FooterNavTarget } from './components/footer/footer.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { OffTrackSectionComponent } from './components/off-track-section/off-track-section.component';
import { ProjectSectionComponent } from './components/project-section/project-section.component';
import { PROJECTS } from './data/projects.data';
import { ScrollToTopComponent } from './shared/scroll-to-top/scroll-to-top.component';
import { NavTarget, ToolbarComponent } from './shared/toolbar/toolbar.component';

type AppNavTarget = FooterNavTarget | NavTarget;

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    ToolbarComponent,
    ScrollToTopComponent,
    DotIndicatorComponent,
    HeroSectionComponent,
    AboutSectionComponent,
    ProjectSectionComponent,
    OffTrackSectionComponent,
    FooterComponent,
  ],
  templateUrl: './app.component.html',
  host: {
    '(window:resize)': 'onWindowResize()',
  },
})
export class AppComponent {
  readonly title = 'portfolio';
  readonly projects = PROJECTS;

  readonly heroProgress = signal(0);
  readonly scrollProgress = signal(0);
  readonly showScrollTop = computed(() => this.scrollProgress() > 0.02);
  readonly showToolbar = signal(true);
  readonly showDots = signal(false);
  readonly activeProjectIndex = signal(0);

  private readonly scrollContainer = viewChild<ElementRef<HTMLDivElement>>('scrollContainer');
  private readonly heroEl = viewChild<ElementRef<HTMLElement>>('heroEl');
  private readonly aboutEl = viewChild<ElementRef<HTMLElement>>('aboutEl');
  private readonly offTrackEl = viewChild<ElementRef<HTMLElement>>('offTrackEl');
  private readonly footerEl = viewChild<ElementRef<HTMLElement>>('footerEl');
  private readonly projectEls = viewChildren<ElementRef<HTMLElement>>('projectEl');

  constructor() {
    afterNextRender({
      read: () => this.updateScrollState(),
    });
  }

  onWindowResize(): void {
    this.updateScrollState();
  }

  onScroll(): void {
    this.updateScrollState();
  }

  scrollToTop(): void {
    this.scrollContainer()?.nativeElement.scrollTo({ top: 0, behavior: 'smooth' });
  }

  onNavigate(target: AppNavTarget): void {
    if (target === 'hero') {
      this.scrollToTop();
      return;
    }

    if (target === 'about') {
      this.aboutEl()?.nativeElement.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (target === 'off-track') {
      this.offTrackEl()?.nativeElement.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    if (target === 'contact') {
      this.footerEl()?.nativeElement.scrollIntoView({ behavior: 'smooth' });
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
    const viewportHeight = container.clientHeight || window.innerHeight || 1;
    this.heroProgress.set(Math.min(2, Math.max(0, scrollPosition / viewportHeight)));

    const maxScroll = container.scrollHeight - container.clientHeight;
    this.scrollProgress.set(maxScroll > 0 ? Math.min(1, Math.max(0, scrollPosition / maxScroll)) : 0);

    const totalHeightBeforeProjects = hero.getBoundingClientRect().height + about.scrollHeight;

    const offTrack = this.offTrackEl()?.nativeElement;
    const isBeforeOffTrack =
      !offTrack ||
      offTrack.clientHeight === 0 ||
      scrollPosition < offTrack.offsetTop - viewportHeight / 2;

    const footer = this.footerEl()?.nativeElement;
    const isBeforeFooter =
      !footer ||
      footer.clientHeight === 0 ||
      scrollPosition < footer.offsetTop - footer.clientHeight / 2;

    this.showToolbar.set(isBeforeFooter);
    this.showDots.set(
      scrollPosition >= totalHeightBeforeProjects - 50 && isBeforeOffTrack && isBeforeFooter
    );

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
