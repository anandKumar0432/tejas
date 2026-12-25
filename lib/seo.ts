export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://tejasforttech.in';

export const BRAND_NAME = 'Tejas Fort Tech';
export const BRAND_DOMAIN = 'tejasforttech.in';
export const BRAND_INFO_EMAIL = 'info.tejasforttech@gmail.com';
export const BRAND_SUPPORT_EMAIL = 'support.tejasforttech@gmail.com';
export const BRAND_PHONE_PRIMARY = '+91 7070480432';
export const BRAND_PHONE_SECONDARY = '+91 8171143632';
export const BRAND_UDYAM_NO = 'UDYAM-BR-24-0062376';
export const BRAND_FOUNDER = 'Anand Kumar';
export const BRAND_COFOUNDER = 'Raushan Raj';
export const BRAND_COFOUNDER_ROLE = 'Co-Founder & CEO';
export const BRAND_LOGO_PATH = '/assets/tejas-emblem.png';
export const BRAND_EMBLEM_PATH = '/assets/tejas-emblem.png';

export interface SocialLinkItem {
  id: 'instagram' | 'facebook' | 'x' | 'linkedin' | 'youtube';
  name: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'instagram',
    name: 'Instagram',
    href: 'https://www.instagram.com/tejasforttech/',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    href: 'https://www.facebook.com/tejasforttech/',
  },
  {
    id: 'x',
    name: 'X',
    href: 'https://x.com/tejasforttech',
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/tejas-fort-tech/',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    href: 'https://www.youtube.com/@tejasforttech',
  },
];

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND_NAME,
    alternateName: 'TEJAS FORT TECH',
    url: SITE_URL,
    logo: `${SITE_URL}${BRAND_LOGO_PATH}`,
    email: BRAND_INFO_EMAIL,
    telephone: BRAND_PHONE_PRIMARY,
    sameAs: SOCIAL_LINKS.map((item) => item.href),
    identifier: {
      '@type': 'PropertyValue',
      name: 'MSME Udyam Registration Number',
      value: BRAND_UDYAM_NO,
    },
    founder: [
      {
        '@type': 'Person',
        name: BRAND_FOUNDER,
        jobTitle: 'Founder',
      },
      {
        '@type': 'Person',
        name: BRAND_COFOUNDER,
        jobTitle: BRAND_COFOUNDER_ROLE,
      },
    ],
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'Sales & Inquiries',
        email: BRAND_INFO_EMAIL,
        telephone: BRAND_PHONE_PRIMARY,
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'Technical Support',
        email: BRAND_SUPPORT_EMAIL,
        telephone: BRAND_PHONE_SECONDARY,
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    description:
      'MSME-registered technology company (UDYAM-BR-24-0062376) founded by Anand Kumar and Raushan Raj. Tejas Fort Tech builds custom websites, AI automation systems, and business software, alongside turnkey AI & Robotics labs and trained faculty for schools.',
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    knowsAbout: [
      'Business Software Development',
      'AI Workflow Automation',
      'Custom Website Engineering',
      'Healthcare Clinic Software',
      'Hotel & Hospitality Booking Systems',
      'School AI & Robotics Labs',
      'STEM Robotics Trainers',
    ],
  };
}

export function buildSoftwareServiceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'Business Software, AI Automation & Custom Web Development',
    provider: {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: SITE_URL,
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    description:
      'End-to-end business websites, 24/7 AI customer & booking assistants, and custom operational software for healthcare clinics, hotels, cafes, photography studios, and local enterprises.',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Business Software Core Modules',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Websites & Digital Storefronts',
            description:
              'Fast, SEO-engineered websites and booking portals tailored for clinics, hotels, cafes, and studios.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'AI Automation & Smart Assistants',
            description:
              'Automated WhatsApp and web AI receptionists for appointment booking, triage, and lead capture.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Custom Business Operations Software',
            description:
              'Bespoke management dashboards, POS integrations, client galleries, and invoicing workflows.',
          },
        },
      ],
    },
  };
}

export function buildRoboticsServiceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: 'School AI & Robotics Lab Setup and Certified Trainers',
    provider: {
      '@type': 'Organization',
      name: BRAND_NAME,
      url: SITE_URL,
    },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: 'School Administrators, Principals, and K-12 Institutions',
    },
    description:
      'Turnkey AI and Robotics laboratory setup, structured hardware kits, grade-wise curriculum (Grades 3-12), and dedicated trained STEM faculty deployed to schools.',
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'School Robotics & AI Lab Programs',
      itemListElement: [
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Turnkey AI & Robotics Lab Infrastructure',
            description:
              'Complete robotics workbenches, microcontroller and sensor kits, AI workstations, and safety layout.',
          },
        },
        {
          '@type': 'Offer',
          itemOffered: {
            '@type': 'Service',
            name: 'Certified AI & Robotics Trainers for Schools',
            description:
              'Vetted full-time and visiting trainers delivering structured hands-on AI and robotics classes.',
          },
        },
      ],
    },
  };
}

export function buildFaqJsonLd(items: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  crumbs: Array<{ name: string; path: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.path === '/' ? '' : crumb.path}`,
    })),
  };
}
