export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readTime: string;
  content: string[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: 'why-identity-systems-outlast-logos',
    title: 'Why identity systems outlast logos',
    excerpt:
      'A logo is a mark. An identity system is a set of rules that lets a brand grow without losing itself. Here is why the difference matters.',
    category: 'Brand',
    date: '2025-06-18',
    readTime: '5 min',
    content: [
      'A logo is a single point. An identity system is the grammar that connects every point a brand makes — from the sign on a door to the footer of an email.',
      'When we build an identity, we start with the constraints: what must stay fixed, and what is allowed to change. A wordmark rarely flexes. A colour palette might. Typography scales. Voice adapts. The system is the set of rules that govern that flexibility.',
      'The brands that last decades are not the ones with the best logo. They are the ones with the clearest system — the ones where any designer, anywhere, can produce work that still reads as belonging.',
    ],
  },
  {
    slug: 'the-case-for-slow-design',
    title: 'The case for slow design',
    excerpt:
      'Speed is a feature of delivery, not of thinking. The best design decisions are the ones that survive a week of scrutiny.',
    category: 'Process',
    date: '2025-05-02',
    readTime: '4 min',
    content: [
      'There is a difference between moving fast and shipping early. The first is a discipline. The second is a gamble.',
      'Slow design does not mean taking three months to choose a typeface. It means giving every decision enough time to be tested against the brief, the audience, and the business — before it ships.',
      'The work we are most proud of was never the fastest. It was the work that held up six months later, when the launch buzz faded and the brand still felt right.',
    ],
  },
  {
    slug: 'motion-as-identity',
    title: 'Motion as identity, not decoration',
    excerpt:
      'How a brand moves is part of what it says. We treat motion as a design discipline, not a post-production effect.',
    category: 'Motion',
    date: '2025-03-21',
    readTime: '6 min',
    content: [
      'Motion is the dimension most brands treat as an afterthought. A logo animation here, a page transition there. But motion is behaviour — and behaviour is identity.',
      'When we design motion, we ask the same questions we ask of typography: what does it say about the brand? Is it confident or cautious? Generous or restrained? Does it earn its place, or is it decoration?',
      'The best motion design is invisible. It guides attention without announcing itself. It makes a product feel considered, not flashy.',
    ],
  },
  {
    slug: 'designing-for-trust-in-fintech',
    title: 'Designing for trust in fintech',
    excerpt:
      'Trust is not a feature you can add at the end. It is the sum of every design decision — from type weight to error messages.',
    category: 'Digital',
    date: '2025-02-10',
    readTime: '7 min',
    content: [
      'In financial products, trust is the product. If users do not trust the interface, they will not trust the company behind it.',
      'Trust is built through clarity: clear language, predictable interactions, and visual signals that match the seriousness of the task. A banking app should not feel like a game. It should feel like a well-designed tool.',
      'When we designed Meridian, we removed more than we added. Every element that survived had to justify its place. The result was a product that advisors trusted within three weeks.',
    ],
  },
  {
    slug: 'the-studio-model',
    title: 'The studio model: why generalists win',
    excerpt:
      'A studio is not a collection of specialists. It is a team of generalists who can hold the whole picture.',
    category: 'Studio',
    date: '2024-12-05',
    readTime: '5 min',
    content: [
      'The agency model divides work into departments: strategy, design, development, motion. The studio model holds the work together.',
      'A generalist is not someone who does everything poorly. A generalist is someone who understands enough of every discipline to make decisions that hold across all of them.',
      'When one person holds the creative through-line — from brand to website to campaign — the work reads as one voice. That is the studio model, and it is why we structure DSIGNUR the way we do.',
    ],
  },
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}
