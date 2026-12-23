export type FaqItem = {
  question: string;
  answer: string;
};

export const contactConfig = {
  heading: 'Let us make something considered.',
  intro:
    'Tell us about the work. We reply to every message within two working days. If a call is easier, leave a time that suits you.',
  email: 'dsignur01@gmail.com',
  phone: '+91 884 957 8108',
  phoneHref: 'tel:+918849578108',
  address: 'Sindhubhavan Road, Ahmedabad 380054, Gujarat, India',
  instagramHandle: '@dsignur.com_',
  instagramUrl: 'https://www.instagram.com/dsignur.com_/',
  availability: 'Booking projects for Q4 2026',
};

export const faqs: FaqItem[] = [
  {
    question: 'What does a typical engagement look like?',
    answer:
      'Most projects run between six and sixteen weeks. We start with a paid discovery to align on scope and strategy, then move into design and build with weekly reviews.',
  },
  {
    question: 'Do you work with early-stage companies?',
    answer:
      'Yes. We work with founders pre- and post-funding. For earlier-stage teams we offer a focused sprint that covers identity and a one-page site.',
  },
  {
    question: 'Can you work with our existing team?',
    answer:
      'We often embed with in-house design and engineering teams. We share working files, document decisions, and hand off cleanly so your team can carry the work forward.',
  },
  {
    question: 'What is your pricing model?',
    answer:
      'We work on fixed-fee project scopes, not hourly retainers. After discovery we provide a written quote with milestones and payment terms.',
  },
  {
    question: 'Where are you based, and do you travel?',
    answer:
      'We are in Ahmedabad, India and work with clients across the world. We travel for kickoffs and key reviews when it makes a difference.',
  },
];
