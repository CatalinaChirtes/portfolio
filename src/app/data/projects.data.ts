import { Project } from '../models/project.model';

/**
 * Single source of truth for portfolio projects.
 *
 * - Reorder items here to change their order on the page and in the left dot navigation.
 * - Layouts automatically alternate between light center (even index) and dark split (odd index)
 *   unless `layout` is explicitly overridden on a project.
 */
export const PROJECTS: Project[] = [
  {
    id: 'the-inner-mapping-inside',
    label: 'Angular Ionic',
    title: 'The Inner: Mapping Inside',
    description: 'Mindfulness app made in Romania that starts from how you feel',
    mockup: {
      type: 'responsive-image',
      desktopSrc: 'projects/the-inner-mapping-inside/home-desktop.jpg',
      mobileSrc: 'projects/the-inner-mapping-inside/home-mobile.jpg',
      alt: 'The Inner: Mapping Inside app preview',
    },
    storeLinks: [
      {
        url: 'https://play.google.com/store/apps/details?id=com.inner.app&hl=en',
        badgeSrc: 'projects/the-inner-mapping-inside/Google-Play-Store.svg',
        alt: 'Get it on Google Play',
        ariaLabel: 'Get it on Google Play',
      },
      {
        url: 'https://apps.apple.com/ro/app/inner-mapping-inside/id6787031887',
        badgeSrc: 'projects/the-inner-mapping-inside/App-Store.svg',
        alt: 'Download on the App Store',
        ariaLabel: 'Download on the App Store',
      },
    ],
  },
  {
    id: 'jazz-in-the-park',
    label: 'Angular',
    title: 'Jazz in the Park Competition',
    description:
      'Voting platform used live during the 2025 edition of the Jazz in the Park music competition.',
    backgroundImage: 'projects/jazz-in-the-park/pages.jpg',
    mockup: {
      type: 'laptop',
      screens: [
        {
          src: 'projects/jazz-in-the-park/home.jpg',
          alt: 'Jazz in the Park Competition Homepage',
        },
      ],
      size: 'compact',
    },
    link: {
      url: 'https://jazzinthepark.ro/en/competition/',
    },
  },
  {
    id: 'google-books',
    label: 'Angular',
    title: 'Google Books Browser',
    description: 'A book search engine that gives users real-time updates.',
    backgroundImage: 'projects/google-books/pages.jpg',
    mockup: {
      type: 'laptop',
      screens: [
        {
          src: 'projects/google-books/home.jpg',
          alt: 'Google Books Browser Homepage',
        },
      ],
    },
    link: {
      url: 'https://github.com/CatalinaChirtes/GoogleBooks',
    },
  },
  {
    id: 'parking-portal',
    label: 'Angular',
    title: 'Parking Portal',
    description: 'A car plate registration system for university parking.',
    backgroundImage: 'projects/parking-portal/pages.jpg',
    splitRatio: '60-40',
    mockup: {
      type: 'laptop',
      screens: [
        {
          src: 'projects/parking-portal/home.jpg',
          alt: 'Parking Portal Homepage',
        },
      ],
    },
  },
  {
    id: 'thesis',
    label: 'Angular',
    title: 'Clothing Classification with Machine Learning',
    description:
      'A comparative analysis of three proposed CNN-based algorithms at the clothing classification task.',
    backgroundImage: 'projects/thesis/pages.jpg',
    mockup: {
      type: 'laptop',
      screens: [
        {
          src: 'projects/thesis/home.jpg',
          alt: 'Thesis Homepage',
        },
      ],
    },
    link: {
      url: 'https://github.com/CatalinaChirtes/Machine-Learning-Algorithms-for-Clothing-Articles-Classfication',
    },
  },
  {
    id: 'rent-a-bauhof',
    label: 'Adobe XD',
    title: 'Rent-A-Bauhof',
    description:
      'A platform for borrowing and renting machinery with the people in your community.',
    backgroundImage: 'projects/rent-a-bauhof/pages.jpg',
    splitRatio: '60-40',
    mockup: {
      type: 'laptop',
      screens: [
        {
          src: 'projects/rent-a-bauhof/home.jpg',
          alt: 'Rent-A-Bauhof Homepage',
        },
      ],
    },
  },
  {
    id: 'school',
    label: 'Adobe XD',
    title: 'Grundschule Elementary School',
    description: 'Homepage concept for an elementary school website.',
    backgroundImage: 'projects/school/pages.jpg',
    mockup: {
      type: 'laptop',
      screens: [
        {
          src: 'projects/school/home.jpg',
          alt: 'Elementary School',
        },
      ],
    },
  },
  {
    id: 'gemeinde-cms',
    label: 'Adobe XD',
    title: 'GemeindeCMS',
    description:
      'A mobile platform dedicated to news, alerts and events for the members of a community.',
    backgroundImage: 'projects/gemeinde-cms/pages.jpg',
    splitRatio: '40-60',
    mockup: {
      type: 'mobile',
      src: 'projects/gemeinde-cms/home.svg',
      alt: 'GemeindeCMS Home Page',
      size: 'default',
    },
  },
  {
    id: 'townhalls',
    label: 'Adobe XD',
    title: 'Townhall Websites',
    description:
      'Presentation websites with news and important information for townhalls.',
    backgroundImage: 'projects/townhalls/pages.jpg',
    mockup: {
      type: 'laptop',
      screens: [
        {
          src: 'projects/townhalls/home-1.jpg',
          alt: 'Townhall 1',
        },
        {
          src: 'projects/townhalls/home-2.jpg',
          alt: 'Townhall 2',
        },
      ],
    },
  },
  {
    id: 'wise-perform',
    label: 'Adobe XD',
    title: 'Wise Perform',
    description: 'Web platform for creating and supervising custom surveys.',
    backgroundImage: 'projects/wise-perform/pages.jpg',
    mockup: {
      type: 'laptop',
      screens: [
        {
          src: 'projects/wise-perform/home.jpg',
          alt: 'Wise Perform Homepage',
        },
      ],
      size: 'compact',
    },
  },
  {
    id: 'brew-buddy',
    label: 'Angular Ionic',
    title: 'Brew Buddy',
    description:
      'An intuitive mobile tea companion that allows users to manage their tea collection.',
    backgroundImage: 'projects/brew-buddy/pages.jpg',
    mockup: {
      type: 'mobile',
      src: 'projects/brew-buddy/home.svg',
      alt: 'Brew Buddy Home Page',
      size: 'default',
    },
    link: {
      url: 'https://github.com/CatalinaChirtes/brew-buddy',
    },
  },
  {
    id: 'solar-solutions',
    label: 'Figma',
    title: 'Solar Solutions',
    description:
      'Web platform for recommending and building solar panel solutions.',
    backgroundImage: 'projects/solar-solutions/pages.jpg',
    mockup: {
      type: 'laptop',
      screens: [
        {
          src: 'projects/solar-solutions/home.jpg',
          alt: 'Solar Solutions Homepage',
        },
      ],
      size: 'compact',
    },
  },
];
