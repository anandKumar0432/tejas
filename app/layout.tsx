import type { Metadata, Viewport } from 'next';
import './globals.css';
import {
  BRAND_NAME,
  SITE_URL,
  buildOrganizationJsonLd,
} from '@/lib/seo';
import PageTransition from '@/components/PageTransition';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';

export const viewport: Viewport = {
  themeColor: '#c6410e',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Tejas Fort Tech | Business Software, AI & Web Solutions',
    template: '%s | Tejas Fort Tech',
  },
  description:
    'Tejas Fort Tech builds custom websites, AI automation assistants, and operations software for clinics, hotels, cafes, photography studios, and businesses.',
  applicationName: BRAND_NAME,
  keywords: [
    'Tejas Fort Tech',
    'tejasforttech.in',
    'business software solutions India',
    'AI automation for business',
    'custom website development',
    'healthcare clinic booking software',
    'hotel direct booking website',
    'cafe restaurant ordering system',
    'photography studio client gallery',
    'school AI and robotics lab setup',
    'robotics trainer for schools',
  ],
  authors: [
    { name: 'Anand Kumar', url: SITE_URL },
    { name: 'Raushan Raj', url: SITE_URL },
    { name: BRAND_NAME, url: SITE_URL },
  ],
  creator: BRAND_NAME,
  publisher: BRAND_NAME,
  category: 'Technology',
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: SITE_URL,
    siteName: BRAND_NAME,
    title: 'Tejas Fort Tech | Business Software, AI & Web Solutions',
    description:
      'Custom websites, 24/7 AI assistants, and reliable business software engineered for healthcare, hospitality, cafes, studios, and growing enterprises.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tejas Fort Tech | Business Software, AI & Web Solutions',
    description:
      'Custom websites, 24/7 AI assistants, and reliable business software engineered for healthcare, hospitality, cafes, studios, and growing enterprises.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const organizationJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap"
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-[#111111] text-[#111111] antialiased selection:bg-[#c6410e] selection:text-white"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <SiteHeader />
        <div className="bg-white pt-16 min-h-[calc(100vh-18rem)] rounded-b-[2rem] md:rounded-b-[2.75rem] overflow-x-hidden">
          <PageTransition>{children}</PageTransition>
        </div>
        <SiteFooter />
      </body>
    </html>
  );
}
