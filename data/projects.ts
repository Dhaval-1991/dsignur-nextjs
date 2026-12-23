export type Project = {
  slug: string;
  index: string;
  title: string;
  client: string;
  year: string;
  category: string;
  services: string[];
  summary: string;
  cover: {
    src: string;
    alt: string;
  };
  gallery: {
    src: string;
    alt: string;
  }[];
  challenge: string;
  approach: string;
  outcome: string;
  metrics: { label: string; value: string }[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  accent: string;
};

export const projects: Project[] = [
  {
    slug: 'meridian-finance',
    index: '01',
    title: 'Meridian',
    client: 'Meridian Finance',
    year: '2025',
    category: 'Fintech',
    services: ['Brand Identity', 'Web Design', 'Development'],
    summary:
      'A rebrand and platform rebuild for a private banking firm moving out of legacy systems into a modern self-serve product.',
    cover: {
      src: 'https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Modern banking interface on a laptop',
    },
    gallery: [
      {
        src: 'https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Meridian dashboard overview',
      },
      {
        src: 'https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Meridian mobile account view',
      },
      {
        src: 'https://images.pexels.com/photos/3183132/pexels-photo-3183132.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Meridian team reviewing the product',
      },
    ],
    challenge:
      'Meridian carried two decades of trust but an interface that felt older than its clients. They needed to modernize without alienating the advisors who depended on them.',
    approach:
      'We rebuilt the identity around clarity and restraint — a serif wordmark, a single accent color, and a type system that scales from statement to footnote. The platform followed: a focused dashboard, fewer screens, and an onboarding flow that respects the reader.',
    outcome:
      'A calmer product that advisors adopted in three weeks instead of three months, and a brand that finally matches the firm it represents.',
    metrics: [
      { label: 'Onboarding time', value: '−74%' },
      { label: 'Advisor adoption', value: '3 wks' },
      { label: 'NPS', value: '+41' },
    ],
    testimonial: {
      quote:
        'DSIGNUR understood the business before they touched the design. The result is a product our advisors actually fought to keep.',
      author: 'Helena Voss',
      role: 'COO, Meridian Finance',
    },
    accent: '#2457FF',
  },
  {
    slug: 'field-notes',
    index: '02',
    title: 'Field Notes',
    client: 'Field Notes Co.',
    year: '2025',
    category: 'E-commerce',
    services: ['Web Design', 'Development', 'Motion & Interaction'],
    summary:
      'A storefront and editorial platform for an independent stationery brand, built to make paper feel tactile on a screen.',
    cover: {
      src: 'https://images.pexels.com/photos/6463340/pexels-photo-6463340.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Notebooks and stationery arranged on a wooden surface',
    },
    gallery: [
      {
        src: 'https://images.pexels.com/photos/6463340/pexels-photo-6463340.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Field Notes product lineup',
      },
      {
        src: 'https://images.pexels.com/photos/6210876/pexels-photo-6210876.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Close-up of notebook binding',
      },
      {
        src: 'https://images.pexels.com/photos/669454/pexels-photo-669454.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Writing in a Field Notes notebook',
      },
    ],
    challenge:
      'A loyal audience knew the product by feel. Online, that feeling disappeared. The brand needed a storefront that carried the same quiet confidence as the paper itself.',
    approach:
      'We built a typographic system around the printed page — generous margins, restrained color, and motion that mimics turning paper rather than swiping screens. Checkout was reduced to a single page.',
    outcome:
      'A store that converts at twice the industry average for the category, and an editorial platform the team runs without us.',
    metrics: [
      { label: 'Conversion', value: '2.4×' },
      { label: 'Avg. session', value: '4m 12s' },
      { label: 'Return rate', value: '−18%' },
    ],
    testimonial: {
      quote:
        'They treated the website like a product, not a brochure. It shows in every detail.',
      author: 'Marco Lindqvist',
      role: 'Founder, Field Notes Co.',
    },
    accent: '#F1E500',
  },
  {
    slug: 'atlas-collective',
    index: '03',
    title: 'Atlas Collective',
    client: 'Atlas Collective',
    year: '2024',
    category: 'Cultural',
    services: ['Brand Identity', 'Motion & Interaction', 'Strategy'],
    summary:
      'A living identity and digital home for a collective of independent photographers, built to flex across exhibitions, prints, and an online archive.',
    cover: {
      src: 'https://images.pexels.com/photos/167964/pexels-photo-167964.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Gallery wall with framed photographs',
    },
    gallery: [
      {
        src: 'https://images.pexels.com/photos/167964/pexels-photo-167964.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Atlas exhibition installation',
      },
      {
        src: 'https://images.pexels.com/photos/3494648/pexels-photo-3494648.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Atlas print catalog',
      },
      {
        src: 'https://images.pexels.com/photos/3617457/pexels-photo-3617457.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Photographer at work for Atlas',
      },
    ],
    challenge:
      'A collective of twelve photographers needed one identity that could hold twelve voices — and a site that could grow with every new show.',
    approach:
      'We designed an identity that changes with its content: a frame system that adapts to any image, a typeface that carries attribution without competing, and a CMS-driven archive that members update themselves.',
    outcome:
      'An identity the collective owns and extends, and a site that has hosted four exhibitions without a single ticket to us.',
    metrics: [
      { label: 'Exhibitions shipped', value: '4' },
      { label: 'Archive entries', value: '1,200+' },
      { label: 'Self-serve updates', value: '100%' },
    ],
    testimonial: {
      quote:
        'They gave us a system, not a poster. Two years on, it still feels like ours.',
      author: 'Yuki Tanaka',
      role: 'Curator, Atlas Collective',
    },
    accent: '#2457FF',
  },
  {
    slug: 'harbor-health',
    index: '04',
    title: 'Harbor',
    client: 'Harbor Health',
    year: '2024',
    category: 'Healthcare',
    services: ['Web Design', 'Development', 'Strategy'],
    summary:
      'A patient-facing platform for a network of clinics, designed to make booking care feel less like paperwork.',
    cover: {
      src: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Calm clinic waiting area with natural light',
    },
    gallery: [
      {
        src: 'https://images.pexels.com/photos/4173251/pexels-photo-4173251.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Harbor clinic interior',
      },
      {
        src: 'https://images.pexels.com/photos/263402/pexels-photo-263402.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Harbor booking interface',
      },
      {
        src: 'https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Patient using the Harbor platform',
      },
    ],
    challenge:
      'Harbor had grown to nine locations on five different booking systems. Patients were confused, staff were stretched, and the brand had not kept up.',
    approach:
      'We unified booking into a single flow, rebuilt the site around what patients actually need to find, and introduced a tone of voice that is warm without being clinical.',
    outcome:
      'A single platform across all locations, and a booking experience that cut support calls by more than half.',
    metrics: [
      { label: 'Support calls', value: '−58%' },
      { label: 'Booking completion', value: '+33%' },
      { label: 'Locations unified', value: '9' },
    ],
    testimonial: {
      quote:
        'The new site pays for itself in saved support hours every month. That was the brief, and they delivered it.',
      author: 'Dr. Idris Rahman',
      role: 'Director, Harbor Health',
    },
    accent: '#2457FF',
  },
  {
    slug: 'northwind-roastery',
    index: '05',
    title: 'Northwind',
    client: 'Northwind Roastery',
    year: '2023',
    category: 'Hospitality',
    services: ['Brand Identity', 'Web Design', 'Motion & Interaction'],
    summary:
      'A brand and site for a single-origin roastery, built around the rhythm of the roast and the people behind it.',
    cover: {
      src: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Coffee being poured in a roastery',
    },
    gallery: [
      {
        src: 'https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Northwind roastery counter',
      },
      {
        src: 'https://images.pexels.com/photos/4109743/pexels-photo-4109743.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Roast logs and packaging',
      },
      {
        src: 'https://images.pexels.com/photos/6830396/pexels-photo-6830396.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Barista at the Northwind bar',
      },
    ],
    challenge:
      'Northwind had a following and a flavor, but no system. Every touchpoint was improvised, and the online store could not keep up with demand.',
    approach:
      'We built an identity around the roast log — the daily record that already structured their work — and extended it across packaging, signage, and a storefront that tells you what is fresh today.',
    outcome:
      'A brand that scales with the business, and a store that sells out every roast within hours of listing.',
    metrics: [
      { label: 'Sell-out time', value: '< 4h' },
      { label: 'Subscription growth', value: '3.1×' },
      { label: 'Wholesale accounts', value: '+22' },
    ],
    testimonial: {
      quote:
        'They found the story we were already telling and made it visible. Sales followed.',
      author: 'Elena Brandt',
      role: 'Owner, Northwind Roastery',
    },
    accent: '#F1E500',
  },
  {
    slug: 'verdant-architecture',
    index: '06',
    title: 'Verdant',
    client: 'Verdant Architecture',
    year: '2023',
    category: 'Architecture',
    services: ['Brand Identity', 'Web Design', 'Development'],
    summary:
      'A portfolio platform for an architecture practice, built to present buildings the way they are experienced — in sequence and at scale.',
    cover: {
      src: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600',
      alt: 'Modern architectural building exterior',
    },
    gallery: [
      {
        src: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Verdant project facade',
      },
      {
        src: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Verdant interior space',
      },
      {
        src: 'https://images.pexels.com/photos/1838640/pexels-photo-1838640.jpeg?auto=compress&cs=tinysrgb&w=1600',
        alt: 'Verdant site model',
      },
    ],
    challenge:
      'Verdant had award-winning work and a website that buried it. Projects needed to lead, and the site needed to let the images breathe.',
    approach:
      'We designed a portfolio that behaves like a gallery — full-bleed imagery, generous pacing, and navigation that moves project to project without interruption. A CMS lets the studio add work without touching code.',
    outcome:
      'A site that finally matches the caliber of the work, and a shortlist for two international competitions within six months of launch.',
    metrics: [
      { label: 'Time on site', value: '+2.8×' },
      { label: 'Project inquiries', value: '+47%' },
      { label: 'Competition shortlists', value: '2' },
    ],
    testimonial: {
      quote:
        'Our work has never looked better. The site is quiet enough to let it speak.',
      author: 'Thomas Eichner',
      role: 'Partner, Verdant Architecture',
    },
    accent: '#2457FF',
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const projectSummaries = projects.map((p) => ({
  slug: p.slug,
  index: p.index,
  title: p.title,
  client: p.client,
  year: p.year,
  category: p.category,
  services: p.services,
  summary: p.summary,
  cover: p.cover,
  accent: p.accent,
}));
