export type BlogCategory =
  | 'AI Automation'
  | 'Business Software'
  | 'Website Engineering'
  | 'School Robotics';

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  publishedAt: string; // ISO YYYY-MM-DD
  displayDate: string;
  readTime: string;
  author: string;
  authorRole: string;
  keywords: string[];
  sections: Array<{
    heading: string;
    paragraphs: string[];
  }>;
}

/**
 * To publish a new article for SEO, append a new BlogPost entry at the top of BLOG_POSTS.
 * It will automatically appear on /blog, generate /blog/[slug], register in /sitemap.xml,
 * and publish to /blog/rss.xml.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'ai-whatsapp-booking-for-clinics-and-salons',
    title: 'How 24/7 AI Receptionists Reduce Missed Bookings for Clinics and Salons',
    description:
      'Learn how grounded WhatsApp and web AI booking assistants answer patient questions, prevent double-booking, and recover after-hours leads.',
    category: 'AI Automation',
    publishedAt: '2026-12-18',
    displayDate: 'Dec 18, 2026',
    readTime: '4 min read',
    author: 'Anand Kumar',
    authorRole: 'Founder, Tejas Fort Tech',
    keywords: [
      'AI receptionist for clinics',
      'WhatsApp appointment booking bot',
      'healthcare automation India',
      'Tejas Fort Tech AI',
    ],
    sections: [
      {
        heading: 'Why inquiries slip away after 7 PM',
        paragraphs: [
          'Most patients, salon guests, and studio clients search for services in the evening after work. When a business relies solely on manual phone calls or delayed WhatsApp replies, prospective customers move on to the next listing on Google Maps.',
          'An AI front-desk assistant connected directly to your real appointment calendar bridges that gap, answering service pricing, doctor availability, and location queries in seconds.',
        ],
      },
      {
        heading: 'Grounded responses instead of generic chat',
        paragraphs: [
          'A reliable business AI never guesses prices or invents consultation hours. At Tejas Fort Tech, every assistant is constrained strictly to your verified tariff sheet, practitioner schedule, and clinic rules.',
          'Once a slot is confirmed, the system automatically records the booking in your staff dashboard and schedules a reminder 2 hours prior to the visit.',
        ],
      },
      {
        heading: 'Getting started without replacing your existing workflow',
        paragraphs: [
          'You do not need complex enterprise hardware to deploy AI automation. Your reception team keeps a single clean browser dashboard while the AI assistant handles repetitive scheduling and FAQs automatically.',
        ],
      },
    ],
  },
  {
    slug: 'direct-booking-websites-for-boutique-hotels',
    title: 'Why Boutique Hotels Lose Margin to Aggregators and How Direct Websites Fix It',
    description:
      'Discover how fast room showcase websites, instant GST invoicing, and AI concierge chat shift hospitality bookings back to zero-commission direct channels.',
    category: 'Website Engineering',
    publishedAt: '2026-12-10',
    displayDate: 'Dec 10, 2026',
    readTime: '5 min read',
    author: 'Raushan Raj',
    authorRole: 'Co-Founder & CEO, Tejas Fort Tech',
    keywords: [
      'hotel direct booking website',
      'hospitality software India',
      'zero commission room booking',
      'hotel SEO website',
    ],
    sections: [
      {
        heading: 'The hidden cost of high OTA commissions',
        paragraphs: [
          'Online travel aggregators help travelers discover properties, but paying 18% to 25% commission on repeat guests and Google-search visitors quickly erodes hotel profitability.',
          'When travelers look up your property name on Google, your own fast website should rank first and offer an effortless 3-step direct booking flow.',
        ],
      },
      {
        heading: 'What a high-converting hotel website needs',
        paragraphs: [
          'Real-time room inventory, transparent GST-inclusive pricing, mobile-friendly checkout, and instant confirmation receipts are essential. Slow templates with broken date pickers send guests right back to aggregators.',
          'Pairing your site with a multilingual AI concierge lets international and domestic guests ask about early check-in, breakfast timing, and airport pickup instantly.',
        ],
      },
    ],
  },
  {
    slug: 'setting-up-ai-and-robotics-lab-in-indian-schools',
    title: 'A Principal’s Guide to Launching an AI & Robotics Lab in 4 Weeks',
    description:
      'Everything K-12 schools need to know about classroom space, 3:1 student hardware kits, NEP 2020 alignment, and dedicated robotics trainers.',
    category: 'School Robotics',
    publishedAt: '2026-12-02',
    displayDate: 'Dec 02, 2026',
    readTime: '6 min read',
    author: 'Anand Kumar',
    authorRole: 'Founder, Tejas Fort Tech',
    keywords: [
      'school AI and robotics lab setup',
      'robotics trainer for schools',
      'NEP 2020 STEM lab',
      'K-12 robotics curriculum India',
    ],
    sections: [
      {
        heading: 'You only need one standard classroom to begin',
        paragraphs: [
          'Many school trustees assume a robotics lab requires costly civil renovation. In reality, a standard 400 to 600 sq. ft. room accommodates 10 student workbenches (30 students working in teams of 3), a testing arena mat, and secure kit cabinets.',
        ],
      },
      {
        heading: 'Why hardware alone is never enough without a trainer',
        paragraphs: [
          'Across India, hundreds of school labs sit locked after the first semester because existing science or computer teachers already carry full timetables. Providing a vetted, fluent AI & Robotics trainer ensures every scheduled period actually happens.',
          'From Grades 3–5 safe 5V circuits to Grades 11–12 Python computer vision projects, structured guidance keeps students building real prototypes every week.',
        ],
      },
    ],
  },
  {
    slug: 'modern-tech-stack-for-reliable-business-software',
    title: 'Why We Engineer Business Platforms with Next.js, TypeScript, and PostgreSQL',
    description:
      'A practical look at why reliable type-safe code, server-side SEO rendering, and transactional databases matter for growing local businesses.',
    category: 'Business Software',
    publishedAt: '2026-11-24',
    displayDate: 'Nov 24, 2026',
    readTime: '4 min read',
    author: 'Raushan Raj',
    authorRole: 'Co-Founder & CEO, Tejas Fort Tech',
    keywords: [
      'reliable business software stack',
      'Next.js SEO architecture',
      'custom web application India',
      'Tejas Fort Tech engineering',
    ],
    sections: [
      {
        heading: 'Speed and search visibility start at the architecture level',
        paragraphs: [
          'When local clinics, cafes, or photography studios launch a website, slow page builders filled with heavy plugins hurt both Google rankings and mobile visitors.',
          'Server-rendered Next.js paired with clean TypeScript interfaces ensures pages load almost instantaneously and search engines read every service and FAQ cleanly.',
        ],
      },
      {
        heading: 'Transactional integrity for bookings and billing',
        paragraphs: [
          'Spreadsheets break down as soon as two staff members update the same slot or invoice. Using PostgreSQL transactional databases guarantees accurate room counts, clinic queues, and GST invoices across every device.',
        ],
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
