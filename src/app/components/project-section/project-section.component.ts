import { Component, computed, input } from '@angular/core';
import {
  LaptopMockup,
  MobileMockup,
  Project,
  ProjectLayout,
  ResponsiveImageMockup,
} from '../../models/project.model';
import { LaptopMockupComponent } from '../../shared/laptop-mockup/laptop-mockup.component';
import { LearnMoreLinkComponent } from '../../shared/learn-more-link/learn-more-link.component';
import { ProjectLabelComponent } from '../../shared/project-label/project-label.component';
import { StoreLinksComponent } from '../../shared/store-links/store-links.component';

@Component({
  selector: 'app-project-section',
  imports: [
    ProjectLabelComponent,
    LaptopMockupComponent,
    LearnMoreLinkComponent,
    StoreLinksComponent,
  ],
  templateUrl: './project-section.component.html',
  host: { class: 'block' },
})
export class ProjectSectionComponent {
  readonly project = input.required<Project>();
  readonly index = input.required<number>();

  readonly effectiveLayout = computed<ProjectLayout>(
    () => this.project().layout ?? (this.index() % 2 === 0 ? 'center' : 'split')
  );

  readonly laptopMockup = computed<LaptopMockup | null>(() => {
    const mockup = this.project().mockup;
    return mockup.type === 'laptop' ? mockup : null;
  });

  readonly mobileMockup = computed<MobileMockup | null>(() => {
    const mockup = this.project().mockup;
    return mockup.type === 'mobile' ? mockup : null;
  });

  readonly responsiveImageMockup = computed<ResponsiveImageMockup | null>(() => {
    const mockup = this.project().mockup;
    return mockup.type === 'responsive-image' ? mockup : null;
  });

  readonly backgroundImageStyle = computed(() => {
    const bg = this.project().backgroundImage;
    return bg ? `url('${bg}')` : null;
  });

  readonly centerSectionClasses = computed(() => {
    const base =
      'relative flex h-svh w-full snap-start flex-col items-center justify-center bg-white bg-cover bg-center';
    return this.responsiveImageMockup()
      ? `${base} max-md:h-auto max-md:min-h-svh max-md:py-24`
      : base;
  });

  readonly leftColumnClasses = computed(() => {
    const base =
      'relative z-[2] flex h-svh flex-col items-center justify-center max-sm:w-full max-sm:overflow-hidden max-sm:bg-black/85';
    switch (this.project().splitRatio) {
      case '60-40':
        return `${base} w-[60%] max-lg:w-[70%] max-md:w-[80%]`;
      case '40-60':
        return `${base} w-[40%] max-xl:w-[60%] max-lg:w-[70%] max-md:w-[80%]`;
      default:
        return `${base} w-1/2 max-xl:w-[60%] max-lg:w-[70%] max-md:w-[80%]`;
    }
  });

  readonly rightColumnClasses = computed(() => {
    const base =
      'h-svh overflow-hidden bg-cover bg-left max-sm:absolute max-sm:inset-0 max-sm:z-[1] max-sm:w-full max-sm:bg-center';
    switch (this.project().splitRatio) {
      case '60-40':
        return `${base} w-[40%] max-lg:w-[30%] max-md:w-[20%]`;
      case '40-60':
        return `${base} w-[60%] max-xl:w-[40%] max-lg:w-[30%] max-md:w-[20%]`;
      default:
        return `${base} w-1/2 max-xl:w-[40%] max-lg:w-[30%] max-md:w-[20%]`;
    }
  });

  readonly mobileImageClasses = computed(() => {
    const mobile = this.mobileMockup();
    if (!mobile) return '';
    return mobile.size === 'tall'
      ? 'max-h-[80%] max-lg:max-h-[70%] max-md:max-h-[60%] max-sm:max-h-[50%]'
      : 'max-h-[70%] max-md:max-h-[60%] max-sm:max-h-[50%]';
  });
}
