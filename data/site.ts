export type NavItem = {
  label: string;
  href: string;
  index: string;
};

export const siteConfig = {
  name: 'DSIGNUR',
  title: 'DSIGNUR — Everything is designed',
  description:
    'DSIGNUR is a creative agency in Ahmedabad, India. We build brand identities, digital experiences, campaigns and motion for businesses that refuse to blend in.',
  url: 'https://dsignur.studio',
  email: 'dsignur01@gmail.com',
  phone: '+91 884 957 8108',
  phoneHref: 'tel:+918849578108',
  whatsappHref: 'https://wa.me/918849578108',
  address: 'Sindhubhavan Road, Ahmedabad 380054, Gujarat, India',
  location: 'Ahmedabad, India',
  coordinates: { lat: 23.0225, lng: 72.5714 },
  timezone: 'Asia/Kolkata',
  foundedYear: 2019,
  tagline: 'everything is designed',
  hero: {
    line1: 'DESIGNED',
    line2: 'TO BE',
    cursiveWord: 'REMEMBERED.',
    supporting:
      'We create bold brands, digital experiences and motion that stay with people.',
    serviceLabel: 'CREATIVE AGENCY · AHMEDABAD',
    cta: 'Explore our work',
    ctaSecondary: 'Start a project',
  },
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/dsignur.com_/' },
  ],
} as const;

// Visible desktop header — only four primary points
export const headerNav: NavItem[] = [
  { label: 'Home', href: '/', index: '01' },
  { label: 'Work', href: '/work', index: '02' },
  { label: 'Services', href: '/services', index: '03' },
  { label: 'Contact', href: '/contact', index: '04' },
];

// Full menu — all pages, shown in the overlay
export const mainNav: NavItem[] = [
  { label: 'Home', href: '/', index: '01' },
  { label: 'Work', href: '/work', index: '02' },
  { label: 'Services', href: '/services', index: '03' },
  { label: 'Solutions', href: '/solutions', index: '04' },
  { label: 'About', href: '/about', index: '05' },
  { label: 'Blog', href: '/blog', index: '06' },
  { label: 'FAQ', href: '/faq', index: '07' },
  { label: 'Contact', href: '/contact', index: '08' },
];

export const footerNav = {
  navigation: [
    { label: 'Home', href: '/' },
    { label: 'Work', href: '/work' },
    { label: 'Services', href: '/services' },
    { label: 'Solutions', href: '/solutions' },
    { label: 'About', href: '/about' },
    { label: 'Blog', href: '/blog' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
  ],
  social: siteConfig.social,
};

export const marqueeText = 'AVAILABLE FOR PROJECTS · AHMEDABAD · INDIA · BRAND · DESIGN · DIGITAL · MOTION ·';

// Script-font accents per page
export const scriptAccents = {
  home: 'everything is designed',
  work: 'selected with intent',
  caseStudy: 'made to be remembered',
  services: 'built around your brand',
  serviceDetail: 'details make the difference',
  solutions: 'start with the right idea',
  solutionDetail: 'made for what comes next',
  about: 'independent by choice',
  blog: 'notes on making things matter',
  blogArticle: 'a thought worth sharing',
  faq: 'straight answers',
  contact: "let's make something good",
  search: 'find what matters',
  notFound: "this wasn't designed",
  privacy: 'the necessary details',
  terms: 'the necessary details',
} as const;
