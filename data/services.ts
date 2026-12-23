export type Service = {
  slug: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  capabilities: string[];
  deliverables: string[];
  image: {
    src: string;
    alt: string;
  };
};

export const services: Service[] = [
  {
    slug: 'brand-identity',
    index: '01',
    title: 'Brand Identity',
    tagline: 'Names, marks, and systems that hold their shape.',
    description:
      'We build identities that are distinct, flexible, and built to last beyond a launch. From naming and positioning to logo systems, typography, and guidelines that teams actually use.',
    capabilities: [
      'Naming & positioning',
      'Logo & mark design',
      'Typography systems',
      'Visual language',
      'Brand guidelines',
    ],
    deliverables: [
      'Identity system',
      'Brand book',
      'Asset library',
      'Motion primer',
    ],
    image: {
      src: 'https://images.pexels.com/photos/6964078/pexels-photo-6964078.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Brand identity materials laid out on a studio table',
    },
  },
  {
    slug: 'graphic-design',
    index: '02',
    title: 'Graphic Design',
    tagline: 'Layouts that earn the page they sit on.',
    description:
      'Editorial, print, and digital design that treats composition as a discipline. We design with hierarchy, restraint, and a point of view — not templates.',
    capabilities: [
      'Editorial & print',
      'Poster & key visual',
      'Layout systems',
      'Typography',
      'Iconography',
    ],
    deliverables: [
      'Print collateral',
      'Editorial layouts',
      'Icon sets',
      'Design templates',
    ],
    image: {
      src: 'https://images.pexels.com/photos/1109541/pexels-photo-1109541.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Graphic design layouts and prints on a desk',
    },
  },
  {
    slug: 'social-media-design',
    index: '03',
    title: 'Social Media Design',
    tagline: 'Feeds that read like a brand, not a queue.',
    description:
      'We design social systems — templates, motion, and content frameworks — that keep brands consistent across every platform without flattening them into noise.',
    capabilities: [
      'Content templates',
      'Feed art direction',
      'Story & reel formats',
      'Campaign assets',
      'Platform guidelines',
    ],
    deliverables: [
      'Template library',
      'Motion stickers',
      'Content calendar',
      'Brand voice guide',
    ],
    image: {
      src: 'https://images.pexels.com/photos/6078124/pexels-photo-6078124.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Social media content on a phone screen',
    },
  },
  {
    slug: 'website-design',
    index: '04',
    title: 'Website Design',
    tagline: 'Sites that earn attention and keep it.',
    description:
      'Editorial layouts, considered typography, and interaction design that feels considered rather than decorative. We design sites that perform without sacrificing character.',
    capabilities: [
      'Art direction',
      'UX architecture',
      'Interface design',
      'Prototyping',
      'Design systems',
    ],
    deliverables: [
      'Site design',
      'Component library',
      'Prototypes',
      'Handover docs',
    ],
    image: {
      src: 'https://images.pexels.com/photos/1966452/pexels-photo-1966452.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Designer sketching website wireframes on a desk',
    },
  },
  {
    slug: 'video-editing',
    index: '05',
    title: 'Video Editing',
    tagline: 'Cuts with intention, not filler.',
    description:
      'We edit for clarity and rhythm — brand films, product launches, and social cutdowns that hold a viewer through the last frame instead of the first swipe.',
    capabilities: [
      'Brand films',
      'Product launches',
      'Social cutdowns',
      'Color grading',
      'Sound design',
    ],
    deliverables: [
      'Master edit',
      'Social cutdowns',
      'Color grade',
      'Audio master',
    ],
    image: {
      src: 'https://images.pexels.com/photos/3379934/pexels-photo-3379934.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Video editing timeline on a monitor',
    },
  },
  {
    slug: 'motion-graphics',
    index: '06',
    title: 'Motion Graphics',
    tagline: 'Movement with meaning, not decoration.',
    description:
      'Scroll-driven storytelling, micro-interactions, and brand motion. We use GSAP and WebGL where they earn their place, and leave them out when they do not.',
    capabilities: [
      'Scroll animation',
      'Micro-interactions',
      'Brand motion',
      'WebGL & 3D',
      'Lottie & video',
    ],
    deliverables: [
      'Motion system',
      'Interaction specs',
      'Prototype reels',
      'Lottie assets',
    ],
    image: {
      src: 'https://images.pexels.com/photos/7238759/pexels-photo-7238759.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Abstract light motion on a dark surface',
    },
  },
  {
    slug: 'packaging-design',
    index: '07',
    title: 'Packaging Design',
    tagline: 'Shelf presence that earns a second look.',
    description:
      'We design packaging that carries the brand from the box to the hand — structural, tactile, and visual decisions that make a product impossible to pass over.',
    capabilities: [
      'Structural design',
      'Label & sleeve',
      'Unboxing experience',
      'Material specification',
      'Production liaison',
    ],
    deliverables: [
      'Packaging system',
      'Die-lines',
      'Production files',
      'Mockup set',
    ],
    image: {
      src: 'https://images.pexels.com/photos/4465124/pexels-photo-4465124.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Designed packaging prototypes on a table',
    },
  },
  {
    slug: 'creative-direction',
    index: '08',
    title: 'Creative Direction',
    tagline: 'The through-line that holds it all together.',
    description:
      'We hold the creative brief across every discipline — from identity to launch — so the work reads as one voice, not eight disconnected deliverables.',
    capabilities: [
      'Concept & narrative',
      'Art direction',
      'Campaign planning',
      'Talent & production',
      'Brand stewardship',
    ],
    deliverables: [
      'Creative brief',
      'Art direction guide',
      'Campaign concept',
      'Review cadence',
    ],
    image: {
      src: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Creative direction session with mood boards',
    },
  },
];

export const serviceSummaries = services.map((s) => ({
  slug: s.slug,
  index: s.index,
  title: s.title,
  tagline: s.tagline,
}));
