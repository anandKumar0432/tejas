export interface IndustryBlueprint {
  id: string;
  category: 'Healthcare' | 'Hotels' | 'Cafes' | 'Photography' | 'Retail' | 'Wellness';
  title: string;
  summary: string;
  outcomeMetric: string;
  deliveryTimeline: string;
  websiteDeliverable: string;
  aiDeliverable: string;
  softwareDeliverable: string;
  previewType: 'clinic' | 'hotel' | 'cafe' | 'studio' | 'retail' | 'wellness';
}

export const INDUSTRY_BLUEPRINTS: IndustryBlueprint[] = [
  {
    id: 'healthcare-clinics',
    category: 'Healthcare',
    title: 'Healthcare & Multi-Specialty Clinics',
    summary:
      'Doctor discovery websites, automated WhatsApp appointment reminders, and digital patient queue & record management.',
    outcomeMetric: '38% fewer missed appointments within 60 days',
    deliveryTimeline: '3–4 weeks',
    websiteDeliverable:
      'Doctor profiles, specialty landing pages, local SEO schema, and mobile slot booking.',
    aiDeliverable:
      '24/7 AI reception assistant answering consultation fee, timing, and lab report queries.',
    softwareDeliverable:
      'Doctor calendar sync, digital visit summaries, and automated SMS/WhatsApp follow-ups.',
    previewType: 'clinic',
  },
  {
    id: 'hotels-hospitality',
    category: 'Hotels',
    title: 'Hotels, Resorts & Boutique Stays',
    summary:
      'Direct zero-commission room booking engines paired with multilingual AI concierge and housekeeping coordination.',
    outcomeMetric: '28% shift from OTA portals to direct room bookings',
    deliveryTimeline: '4–5 weeks',
    websiteDeliverable:
      'High-speed room showcase, real-time date availability, and instant GST invoice checkout.',
    aiDeliverable:
      'AI guest concierge handling check-in details, local recommendations, and room service requests.',
    softwareDeliverable:
      'Central reservation calendar, seasonal rate rules, and housekeeping status board.',
    previewType: 'hotel',
  },
  {
    id: 'cafes-restaurants',
    category: 'Cafes',
    title: 'Cafes, Bakeries & Restaurants',
    summary:
      'Interactive QR menus, commission-free pre-ordering, table reservations, and WhatsApp catering inquiries.',
    outcomeMetric: '22% faster table turnover during peak weekend hours',
    deliveryTimeline: '2–3 weeks',
    websiteDeliverable:
      'Visual menu with allergen tags, location map SEO, and instant table reservation widget.',
    aiDeliverable:
      'Automated WhatsApp order & party-catering quote assistant synced with kitchen slots.',
    softwareDeliverable:
      'Live menu pricing editor, repeat customer loyalty ledger, and daily revenue summary.',
    previewType: 'cafe',
  },
  {
    id: 'photography-studios',
    category: 'Photography',
    title: 'Photography & Creative Studios',
    summary:
      'Portfolio showcase sites, private high-speed client proofing galleries, and automated shoot booking workflows.',
    outcomeMetric: '4.5 hours saved weekly per photographer on client follow-ups',
    deliveryTimeline: '2–3 weeks',
    websiteDeliverable:
      'Curated full-bleed portfolio galleries, package comparisons, and inquiry calendar.',
    aiDeliverable:
      'Smart inquiry qualifier collecting event dates, venue details, and budget automatically.',
    softwareDeliverable:
      'Password-protected client photo selection portal, milestone invoicing, and delivery tracker.',
    previewType: 'studio',
  },
  {
    id: 'retail-d2c',
    category: 'Retail',
    title: 'Retail Stores & Local Brands',
    summary:
      'Fast digital storefronts with local delivery zones, inventory alerts, and an AI product sizing & stock advisor.',
    outcomeMetric: '2.1s average mobile checkout completion under 4 steps',
    deliveryTimeline: '3–4 weeks',
    websiteDeliverable:
      'Catalog search, instant UPI/card checkout, and structured product rich snippets for Google.',
    aiDeliverable:
      'AI catalog assistant recommending items by budget, availability, and delivery pincode.',
    softwareDeliverable:
      'Unified online + in-store stock ledger, automated order dispatch alerts, and GST billing.',
    previewType: 'retail',
  },
  {
    id: 'salons-wellness',
    category: 'Wellness',
    title: 'Salons, Spas & Fitness Studios',
    summary:
      'Stylist & trainer slot booking, recurring membership billing, and automated re-booking reminders.',
    outcomeMetric: '31% higher 90-day repeat client retention',
    deliveryTimeline: '2–3 weeks',
    websiteDeliverable:
      'Service menu, specialist availability, and zero-friction mobile appointment booking.',
    aiDeliverable:
      'AI front-desk bot managing reschedules, package queries, and post-visit feedback.',
    softwareDeliverable:
      'Staff commission tracking, membership credit wallet, and automated renewal alerts.',
    previewType: 'wellness',
  },
];

export interface AiWorkflowExample {
  id: string;
  label: string;
  businessName: string;
  channel: string;
  customerMessage: string;
  aiReply: string;
  automatedActions: Array<{ step: string; detail: string }>;
}

export const AI_WORKFLOW_EXAMPLES: AiWorkflowExample[] = [
  {
    id: 'clinic',
    label: 'Clinic AI',
    businessName: 'Arogya Dental & Skin Care',
    channel: 'WhatsApp & Web Chat',
    customerMessage:
      'Hi, I need an evening dental consultation for tooth sensitivity tomorrow after 5 PM.',
    aiReply:
      'Dr. Meera Nair has open slots tomorrow at 5:30 PM and 6:15 PM. Would you like me to reserve 5:30 PM and send the clinic directions?',
    automatedActions: [
      { step: 'Intent & Slot Check', detail: 'Matched Dental Consultation · Tomorrow 17:30 IST' },
      { step: 'Calendar Reservation', detail: 'Held 30-min slot on Doctor Portal #DN-204' },
      { step: 'Patient Confirmation', detail: 'Scheduled reminder 2 hours before visit' },
    ],
  },
  {
    id: 'hotel',
    label: 'Hotel AI',
    businessName: 'Sahyadri Courtyard Resort',
    channel: 'Direct Website Concierge',
    customerMessage:
      'Do you have 2 deluxe garden rooms available this Friday to Sunday with early check-in?',
    aiReply:
      'Yes, 2 Deluxe Garden Rooms are available for Friday–Sunday at direct booking tariff (₹6,400/night with breakfast). Early check-in from 11:00 AM is available on request.',
    automatedActions: [
      { step: 'Live Inventory Query', detail: 'Verified 2 Deluxe units · Fri–Sun availability' },
      { step: 'Direct Rate Applied', detail: 'Zero-commission direct package link generated' },
      { step: 'Front Desk Alert', detail: 'Flagged 11:00 AM early check-in preference' },
    ],
  },
  {
    id: 'cafe',
    label: 'Cafe AI',
    businessName: 'Roast & Crumb Bakery Cafe',
    channel: 'WhatsApp Business',
    customerMessage:
      'Can I book a table for 6 people at 7 PM and pre-order 2 sourdough platters?',
    aiReply:
      'Table 4 for 6 guests is reserved for 7:00 PM today. Your 2 sourdough platters are queued for fresh prep at 6:45 PM. Here is your quick confirmation pass.',
    automatedActions: [
      { step: 'Floor Capacity Check', detail: 'Assigned Table 4 (6-seater) · 19:00 IST' },
      { step: 'Kitchen Pre-Order', detail: 'Synced 2x Sourdough Platter to prep queue' },
      { step: 'Guest Pass Sent', detail: 'Dispatched QR check-in code via WhatsApp' },
    ],
  },
  {
    id: 'studio',
    label: 'Studio AI',
    businessName: 'Katha Frames Studio',
    channel: 'Web Portfolio Assistant',
    customerMessage:
      'We are looking for candid wedding coverage in November, 2 days, around 250 guests.',
    aiReply:
      'We have availability across November weekends. Based on 2-day candid + cinema coverage, our Classic Wedding Suite fits best. Shall I book a 15-minute call with our lead photographer?',
    automatedActions: [
      { step: 'Lead Qualification', detail: 'Captured November · 2 Days · 250 Guests' },
      { step: 'Date Availability', detail: 'Cross-checked lead team studio calendar' },
      { step: 'CRM & Call Link', detail: 'Created studio brief & sent discovery call slots' },
    ],
  },
];

export const TECH_STACK_ITEMS = [
  {
    name: 'Next.js & React',
    role: 'Websites & Portals',
    detail: 'Server-rendered pages for sub-second speed and clean Google indexing.',
  },
  {
    name: 'TypeScript',
    role: 'Type-Safe Engineering',
    detail: 'Strict end-to-end data contracts that prevent runtime billing or booking bugs.',
  },
  {
    name: 'Node.js & Python',
    role: 'APIs & AI Pipelines',
    detail: 'Reliable backend orchestration for bookings, webhooks, and AI agents.',
  },
  {
    name: 'PostgreSQL',
    role: 'Transactional Data',
    detail: 'ACID-compliant databases for appointments, invoices, and inventory records.',
  },
  {
    name: 'Enterprise AI Models',
    role: 'Controlled Automation',
    detail: 'Grounded assistants constrained strictly to your verified prices and policies.',
  },
  {
    name: 'Managed Cloud & SSL',
    role: 'Hosting & Backups',
    detail: 'Automated daily encrypted backups, HTTPS everywhere, and role-based access.',
  },
];

export const HOME_FAQS = [
  {
    question: 'What industries does Tejas Fort Tech build software and websites for?',
    answer:
      'We serve healthcare clinics, hotels and resorts, cafes and restaurants, photography studios, wellness salons, retail stores, and service businesses. Every system is customized to your real daily workflow rather than forcing a rigid generic template.',
  },
  {
    question: 'How do the three core modules work together?',
    answer:
      'First, your custom website attracts and converts local or online visitors with technical SEO. Second, our AI assistant handles 24/7 customer inquiries on your site or WhatsApp. Third, your operations dashboard stores bookings, client records, and billing in one place.',
  },
  {
    question: 'How long does it take to launch a business website or software system?',
    answer:
      'Most industry websites with integrated booking and AI inquiry capture launch within 2 to 4 weeks. Custom multi-location hospitality, clinic, or inventory platforms typically roll out in 4 to 6 weeks with staged testing.',
  },
  {
    question: 'Do we own our domain, source code, and customer data?',
    answer:
      'Yes. Your domain (such as your business .in or .com), customer database, and hosted assets remain 100% under your business ownership, with clean documentation and optional ongoing maintenance.',
  },
  {
    question: 'Is SEO included in every website you build?',
    answer:
      'Yes. Every website ships with semantic HTML, fast Core Web Vitals, canonical URLs, XML sitemaps, OpenGraph social cards, and Schema.org structured data tailored to your business category and city.',
  },
];
