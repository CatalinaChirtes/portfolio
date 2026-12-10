export type ProjectLayout = 'split' | 'center';
export type SplitRatio = '50-50' | '60-40' | '40-60';

export interface LaptopScreen {
  src: string;
  alt: string;
}

export interface LaptopMockup {
  type: 'laptop';
  screens: LaptopScreen[];
  /** Controls max height on wide (16:9+) displays. Defaults to 'default'. */
  size?: 'default' | 'compact';
}

export interface MobileMockup {
  type: 'mobile';
  src: string;
  alt: string;
  /** Controls responsive max-height scaling ('tall' for extra-large desktop, 'default' otherwise). */
  size?: 'default' | 'tall';
}

export interface ResponsiveImageMockup {
  type: 'responsive-image';
  desktopSrc: string;
  mobileSrc: string;
  alt: string;
}

export type ProjectMockup = LaptopMockup | MobileMockup | ResponsiveImageMockup;

export interface ProjectLink {
  url: string;
  text?: string;
}

export interface StoreLink {
  url: string;
  badgeSrc: string;
  alt: string;
  ariaLabel: string;
}

export interface Project {
  id: string;
  label: string;
  title: string;
  description: string;
  /** Optional background collage path inside public/. Defaults to solid white for center layouts. */
  backgroundImage?: string;
  mockup: ProjectMockup;
  link?: ProjectLink;
  /** Optional app store badge links (replaces the standard Learn More link when provided). */
  storeLinks?: StoreLink[];
  /** Optional override. When omitted, layouts alternate automatically (even = center, odd = split). */
  layout?: ProjectLayout;
  /** Desktop left/right column ratio for split layouts. Defaults to '50-50'. */
  splitRatio?: SplitRatio;
}
