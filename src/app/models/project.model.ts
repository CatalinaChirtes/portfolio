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
  /** Controls responsive max-height scaling ('tall' for center showcases, 'default' for split). */
  size?: 'default' | 'tall';
}

export type ProjectMockup = LaptopMockup | MobileMockup;

export interface ProjectLink {
  url: string;
  text?: string;
}

export interface Project {
  id: string;
  label: string;
  title: string;
  description: string;
  /** Background collage filename inside public/ (no leading slash so --base-href works). */
  backgroundImage: string;
  mockup: ProjectMockup;
  link?: ProjectLink;
  /** Optional override. When omitted, layouts alternate automatically (even = split, odd = center). */
  layout?: ProjectLayout;
  /** Desktop left/right column ratio for split layouts. Defaults to '50-50'. */
  splitRatio?: SplitRatio;
}
