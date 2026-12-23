export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  image: { src: string; alt: string };
};

export type StudioValue = {
  index: string;
  title: string;
  description: string;
};

export type ProcessStep = {
  index: string;
  title: string;
  description: string;
};

export type Testimonial = {
  quote: string;
  author: string;
  role: string;
  company: string;
};

export const studio = {
  intro:
    'DSIGNUR is an independent creative and digital agency in Ahmedabad, India. We work with founders, cultural institutions, and teams who want their work taken seriously.',
  introLarge:
    'We are a creative agency for brands that refuse to blend in. Identity, digital, motion, and direction — built with intent, shipped with craft, and made to hold up after the launch post.',
  manifesto:
    'We believe the best work is quiet, precise, and a little stubborn. We do not chase trends, and we do not decorate. We build things that hold up after the launch post.',
  stats: [
    { label: 'Founded', value: '2019' },
    { label: 'Projects shipped', value: '60+' },
    { label: 'Team', value: '8' },
    { label: 'Agency', value: 'Ahmedabad' },
  ],
};

export const testimonials: Testimonial[] = [
  {
    quote:
      'DSIGNUR understood the business before they touched the design. The result is a product our advisors actually fought to keep.',
    author: 'Helena Voss',
    role: 'COO',
    company: 'Meridian Finance',
  },
  {
    quote:
      'They treated the website like a product, not a brochure. It shows in every detail.',
    author: 'Marco Lindqvist',
    role: 'Founder',
    company: 'Field Notes Co.',
  },
  {
    quote:
      'They gave us a system, not a poster. Two years on, it still feels like ours.',
    author: 'Yuki Tanaka',
    role: 'Curator',
    company: 'Atlas Collective',
  },
  {
    quote:
      'The new site pays for itself in saved support hours every month. That was the brief, and they delivered it.',
    author: 'Dr. Idris Rahman',
    role: 'Director',
    company: 'Harbor Health',
  },
  {
    quote:
      'They found the story we were already telling and made it visible. Sales followed.',
    author: 'Elena Brandt',
    role: 'Owner',
    company: 'Northwind Roastery',
  },
  {
    quote:
      'Our work has never looked better. The site is quiet enough to let it speak.',
    author: 'Thomas Eichner',
    role: 'Partner',
    company: 'Verdant Architecture',
  },
];

export const values: StudioValue[] = [
  {
    index: '01',
    title: 'Clarity over noise',
    description:
      'Every choice should make the work easier to understand. If it does not, it does not belong.',
  },
  {
    index: '02',
    title: 'Craft is not optional',
    description:
      'The details are not finishing touches. They are the work, and they are where trust is built.',
  },
  {
    index: '03',
    title: 'Built to be inherited',
    description:
      'We write code and systems that the next team can read, extend, and maintain without us.',
  },
  {
    index: '04',
    title: 'Honest timelines',
    description:
      'We tell you how long something takes, not how long you want to hear. Then we hit it.',
  },
];

export const process: ProcessStep[] = [
  {
    index: '01',
    title: 'Discover',
    description:
      'We start with the business, not the canvas. Interviews, audits, and a shared brief that defines what success looks like.',
  },
  {
    index: '02',
    title: 'Define',
    description:
      'Strategy, structure, and scope. We agree on what we are building and why before a single pixel moves.',
  },
  {
    index: '03',
    title: 'Design',
    description:
      'Identity, interface, and interaction — designed in the open, reviewed weekly, and pressure-tested against the brief.',
  },
  {
    index: '04',
    title: 'Build',
    description:
      'Production code in the same tools we design for. Accessible, performant, and documented for the team that inherits it.',
  },
  {
    index: '05',
    title: 'Launch & evolve',
    description:
      'We ship, measure, and stay close. The first launch is a milestone, not the finish line.',
  },
];

export const team: TeamMember[] = [
  {
    name: 'Lena Hartwig',
    role: 'Founder, Creative Director',
    bio: 'Twelve years across brand and product. Previously at agencies in Berlin and Copenhagen. Believes restraint is a competitive advantage.',
    image: {
      src: 'https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Portrait of Lena Hartwig',
    },
  },
  {
    name: 'Daniel Okafor',
    role: 'Technical Director',
    bio: 'Engineer focused on the web platform, accessibility, and performance. Has shipped sites for fintech, culture, and hospitality.',
    image: {
      src: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Portrait of Daniel Okafor',
    },
  },
  {
    name: 'Mira Sørensen',
    role: 'Design Lead',
    bio: 'Editorial design and typography. Came from publishing. Will fight you about line height, and be right about it.',
    image: {
      src: 'https://images.pexels.com/photos/3760187/pexels-photo-3760187.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Portrait of Mira Sørensen',
    },
  },
  {
    name: 'Jonas Frey',
    role: 'Motion & Interaction',
    bio: 'Builds the movement that makes a site feel alive without making it feel busy. GSAP, WebGL, and a healthy skepticism of both.',
    image: {
      src: 'https://images.pexels.com/photos/3760261/pexels-photo-3760261.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Portrait of Jonas Frey',
    },
  },
];

export const clients = [
  'Meridian Finance',
  'Field Notes Co.',
  'Atlas Collective',
  'Harbor Health',
  'Northwind Roastery',
  'Verdant Architecture',
  'Klang Records',
  'Stadt Wien',
  'Brenner Gallery',
  'Ode Publishing',
];
