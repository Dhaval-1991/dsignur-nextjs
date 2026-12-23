export type Solution = {
  slug: string;
  index: string;
  title: string;
  titleLine1?: string;
  titleLine2?: string;
  tagline: string;
  description: string;
  problem: string;
  services: string[];
  deliverables: string[];
  relatedProjectSlugs: string[];
};

export const solutions: Solution[] = [
  {
    slug: 'build-a-brand',
    index: '01',
    title: 'Build a Brand',
    titleLine1: 'Build a',
    titleLine2: 'Brand',
    tagline: 'From blank page to brand ready to launch.',
    description:
      'A complete identity system — naming, logo, typography, voice, and guidelines — built for a business that needs to look established from day one.',
    problem:
      'You have a product or service, but no visual identity that signals trust, quality, or personality. Customers cannot tell you apart from competitors.',
    services: ['brand-identity', 'graphic-design', 'creative-direction'],
    deliverables: ['Identity system', 'Brand book', 'Asset library', 'Motion primer'],
    relatedProjectSlugs: ['atlas-collective', 'northwind-roastery'],
  },
  {
    slug: 'launch-a-website',
    index: '02',
    title: 'Launch a Website',
    titleLine1: 'Launch a',
    titleLine2: 'Website',
    tagline: 'A site that earns attention and keeps it.',
    description:
      'A designed and developed website that loads fast, reads clearly, and converts visitors into customers — built on modern technology.',
    problem:
      'Your current website is slow, outdated, or does not reflect the quality of your work. Visitors leave before they understand what you offer.',
    services: ['website-design', 'motion-graphics'],
    deliverables: ['Site design', 'Component library', 'Development', 'Handover docs'],
    relatedProjectSlugs: ['meridian-finance', 'field-notes'],
  },
  {
    slug: 'grow-online',
    index: '03',
    title: 'Grow Online',
    titleLine1: 'Grow',
    titleLine2: 'Online',
    tagline: 'A presence that compounds over time.',
    description:
      'Social media systems, content frameworks, and ongoing design support to keep your brand visible and consistent across every platform.',
    problem:
      'You post inconsistently, your feed looks disconnected, and you have no system for producing content that actually represents your brand.',
    services: ['social-media-design', 'video-editing', 'creative-direction'],
    deliverables: ['Template library', 'Content calendar', 'Motion stickers', 'Brand voice guide'],
    relatedProjectSlugs: ['harbor-health', 'atlas-collective'],
  },
  {
    slug: 'create-content',
    index: '04',
    title: 'Create Content',
    titleLine1: 'Create',
    titleLine2: 'Content',
    tagline: 'Films, motion, and visuals with intention.',
    description:
      'Brand films, product launches, social cutdowns, and motion graphics that hold a viewer through the last frame — not just the first swipe.',
    problem:
      'You need video content that looks premium, but your current output feels generic, rushed, or disconnected from your brand identity.',
    services: ['video-editing', 'motion-graphics'],
    deliverables: ['Master edit', 'Social cutdowns', 'Color grade', 'Audio master'],
    relatedProjectSlugs: ['verdant-architecture', 'field-notes'],
  },
  {
    slug: 'campaign-design',
    index: '05',
    title: 'Campaign Design',
    titleLine1: 'Campaign',
    titleLine2: 'Design',
    tagline: 'One idea, across every touchpoint.',
    description:
      'A creative campaign concept extended across print, digital, social, and motion — with art direction that holds together from billboard to story.',
    problem:
      'You have a campaign coming up, but no creative through-line to connect the different channels, formats, and teams involved.',
    services: ['creative-direction', 'graphic-design', 'social-media-design', 'motion-graphics'],
    deliverables: ['Creative brief', 'Art direction guide', 'Campaign concept', 'Review cadence'],
    relatedProjectSlugs: ['atlas-collective', 'northwind-roastery'],
  },
];

export function getSolution(slug: string): Solution | undefined {
  return solutions.find((s) => s.slug === slug);
}
