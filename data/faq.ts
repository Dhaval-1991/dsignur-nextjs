export type FaqItem = {
  question: string;
  answer: string;
  category: string;
};

export const faqCategories = [
  'General',
  'Branding',
  'Social Media',
  'Website',
  'Video & Motion',
  'Pricing',
  'Process',
  'Revisions',
  'Payments',
  'Deliverables',
];

export const faqItems: FaqItem[] = [
  {
    category: 'General',
    question: 'What does DSIGNUR do?',
    answer:
      'DSIGNUR is an independent design studio. We build brand identities, websites, social media systems, video content, motion graphics, and packaging — for businesses that want to stand out without looking generic.',
  },
  {
    category: 'General',
    question: 'Where is DSIGNUR based?',
    answer:
      'We are based in Ahmedabad, India, and work with clients remotely across the world.',
  },
  {
    category: 'General',
    question: 'What types of businesses do you work with?',
    answer:
      'We work with startups, established companies, and independent brands across fintech, hospitality, healthcare, e-commerce, architecture, and culture.',
  },
  {
    category: 'Branding',
    question: 'How long does a brand identity take?',
    answer:
      'A complete brand identity typically takes 4 to 8 weeks, depending on scope. This includes research, naming (if needed), logo system, typography, colour, voice, and guidelines.',
  },
  {
    category: 'Branding',
    question: 'Do you redesign existing brands or only create new ones?',
    answer:
      'Both. We build new identities from scratch and rebrand existing businesses that have outgrown their current look or need to signal a shift.',
  },
  {
    category: 'Social Media',
    question: 'Do you manage social media accounts?',
    answer:
      'We design social media systems — templates, content frameworks, and motion assets — that your team can run. We do not manage daily posting or paid advertising.',
  },
  {
    category: 'Social Media',
    question: 'Can you create content templates we can use ourselves?',
    answer:
      'Yes. We deliver editable template libraries for Instagram, LinkedIn, and other platforms, along with a guide on how to use them consistently.',
  },
  {
    category: 'Website',
    question: 'Do you build the website or only design it?',
    answer:
      'Both. We design and develop websites using modern technology. We can also hand off design files to your internal team if you prefer to build in-house.',
  },
  {
    category: 'Website',
    question: 'What technology do you use for websites?',
    answer:
      'We typically build with Next.js, Tailwind CSS, and a headless CMS. For animation, we use GSAP. The stack is chosen for performance, maintainability, and content flexibility.',
  },
  {
    category: 'Video & Motion',
    question: 'Do you shoot video or only edit?',
    answer:
      'We edit, grade, and design motion graphics. If you need raw footage shot, we can arrange a shoot or work with footage you already have.',
  },
  {
    category: 'Video & Motion',
    question: 'Can you create motion graphics for our website?',
    answer:
      'Yes. We design scroll-driven animations, micro-interactions, and brand motion using GSAP and WebGL — but only where it earns its place.',
  },
  {
    category: 'Pricing',
    question: 'How do you price projects?',
    answer:
      'We price by project, not by hour. After an initial conversation, we send a fixed proposal with a clear scope, deliverables, timeline, and price.',
  },
  {
    category: 'Pricing',
    question: 'Do you offer payment plans?',
    answer:
      'Yes. For projects above a certain threshold, we split payment into milestones — typically 40% to start, 30% at midpoint, and 30% on delivery.',
  },
  {
    category: 'Process',
    question: 'What is your process?',
    answer:
      'Every project follows four phases: Discover (research and brief), Define (direction and concepts), Design (execution and refinement), and Deliver (files, guidelines, and handover).',
  },
  {
    category: 'Process',
    question: 'How involved are we in the process?',
    answer:
      'We work in weekly cycles with scheduled reviews. You see work at key milestones, not only at the end. We encourage feedback early and often.',
  },
  {
    category: 'Revisions',
    question: 'How many rounds of revisions are included?',
    answer:
      'Each project includes two rounds of revisions per deliverable. Additional rounds are billed at an agreed hourly rate. We rarely reach that point because we align on direction before executing.',
  },
  {
    category: 'Payments',
    question: 'What payment methods do you accept?',
    answer:
      'We accept bank transfers and major online payment methods. For international clients, we invoice in USD or EUR. For clients in India, we invoice in INR.',
  },
  {
    category: 'Deliverables',
    question: 'What files do we receive at the end?',
    answer:
      'You receive all final files in editable formats — vector sources, design files, code repositories, and exported assets — along with a brand or style guide.',
  },
  {
    category: 'Deliverables',
    question: 'Do we own the work after it is delivered?',
    answer:
      'Yes. On full payment, all rights to the final work transfer to you. We retain the right to show the work in our portfolio unless we have agreed otherwise.',
  },
];
