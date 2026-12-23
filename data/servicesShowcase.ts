export type ShowcaseService = {
  slug: string;
  index: string;
  title: string;
  shortLabel: string;
  description: string;
  cta: { label: string; href: string };
  images: { src: string; alt: string }[];
  imageVariant: 'landscape' | 'square' | 'poster';
  rotate: number;
  offsetX: number;
};

export const showcaseServices: ShowcaseService[] = [
  {
    slug: 'brand-identity',
    index: '01',
    title: 'Brand Identity',
    shortLabel: 'brand identity',
    description:
      'We shape distinctive identities with clear strategy, memorable visuals and systems built for consistent growth.',
    cta: { label: 'Explore Brand Identity', href: '/services/brand-identity' },
    images: [
      {
        src: 'https://images.pexels.com/photos/6964078/pexels-photo-6964078.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Brand identity materials laid out on a studio table',
      },
      {
        src: 'https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Meridian brand applied to a banking interface',
      },
    ],
    imageVariant: 'landscape',
    rotate: -1.4,
    offsetX: -4,
  },
  {
    slug: 'graphic-design',
    index: '02',
    title: 'Graphic Design',
    shortLabel: 'graphic design',
    description:
      'We turn ideas into focused visual communication across campaigns, print and everyday brand touchpoints.',
    cta: { label: 'Explore Graphic Design', href: '/services/graphic-design' },
    images: [
      {
        src: 'https://images.pexels.com/photos/1109541/pexels-photo-1109541.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Graphic design layouts and prints on a desk',
      },
    ],
    imageVariant: 'square',
    rotate: 1.2,
    offsetX: 6,
  },
  {
    slug: 'social-media-design',
    index: '03',
    title: 'Social Media Design',
    shortLabel: 'social media',
    description:
      'We create consistent social content designed to strengthen recognition, attention and engagement.',
    cta: { label: 'Explore Social Media', href: '/services/social-media-design' },
    images: [
      {
        src: 'https://images.pexels.com/photos/6078124/pexels-photo-6078124.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Social media content on a phone screen',
      },
    ],
    imageVariant: 'landscape',
    rotate: -0.8,
    offsetX: -3,
  },
  {
    slug: 'website-design',
    index: '04',
    title: 'Web Design & Development',
    shortLabel: 'web experiences',
    description:
      'We design and build responsive digital experiences that feel clear, fast and unmistakably yours.',
    cta: { label: 'Explore Web Projects', href: '/services/website-design' },
    images: [
      {
        src: 'https://images.pexels.com/photos/1966452/pexels-photo-1966452.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Designer sketching website wireframes on a desk',
      },
      {
        src: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Harbor responsive web experience',
      },
    ],
    imageVariant: 'landscape',
    rotate: 1.6,
    offsetX: 5,
  },
  {
    slug: 'video-editing',
    index: '05',
    title: 'Video Editing',
    shortLabel: 'video editing',
    description:
      'We transform raw footage into sharp, engaging stories with purposeful pacing, sound and visual rhythm.',
    cta: { label: 'Explore Video Work', href: '/services/video-editing' },
    images: [
      {
        src: 'https://images.pexels.com/photos/3379934/pexels-photo-3379934.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Video editing timeline on a monitor',
      },
    ],
    imageVariant: 'landscape',
    rotate: -1.2,
    offsetX: -5,
  },
  {
    slug: 'motion-graphics',
    index: '06',
    title: 'Motion Graphics',
    shortLabel: 'motion graphics',
    description:
      'We bring brands and messages to life through expressive, controlled and memorable motion.',
    cta: { label: 'Explore Motion Work', href: '/services/motion-graphics' },
    images: [
      {
        src: 'https://images.pexels.com/photos/7238759/pexels-photo-7238759.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Abstract light motion on a dark surface',
      },
    ],
    imageVariant: 'square',
    rotate: 0.9,
    offsetX: 4,
  },
  {
    slug: 'packaging-design',
    index: '07',
    title: 'Packaging Design',
    shortLabel: 'packaging',
    description:
      'We create packaging that communicates clearly, stands apart and feels consistent with the complete brand.',
    cta: { label: 'Explore Packaging', href: '/services/packaging-design' },
    images: [
      {
        src: 'https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Designed packaging prototypes on a table',
      },
      {
        src: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Northwind packaging applied to coffee',
      },
    ],
    imageVariant: 'poster',
    rotate: -1.6,
    offsetX: -6,
  },
  {
    slug: 'creative-direction',
    index: '08',
    title: 'Creative Direction',
    shortLabel: 'creative direction',
    description:
      'We connect strategy, visuals and execution into one focused creative direction across every channel.',
    cta: { label: 'Start a Project', href: '/contact' },
    images: [
      {
        src: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1400',
        alt: 'Creative direction session with mood boards',
      },
    ],
    imageVariant: 'landscape',
    rotate: 1.1,
    offsetX: 3,
  },
];
