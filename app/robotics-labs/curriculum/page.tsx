import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Cpu } from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import GradeCurriculumExplorer from '@/components/robotics/GradeCurriculumExplorer';
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRoboticsServiceJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Grades 3 to 12 AI & Robotics Curriculum for Schools',
  description:
    'Explore Tejas Fort Tech NEP 2020 and CBSE aligned AI & Robotics curriculum for Grades 3 to 12, from safe 5V circuits and Arduino rovers to Python computer vision.',
  alternates: {
    canonical: `${SITE_URL}/robotics-labs/curriculum`,
  },
  openGraph: {
    title: 'Grades 3 to 12 AI & Robotics Curriculum | Tejas Fort Tech',
    description:
      'Hands-on hardware kits, coding progression, and capstone robotics projects across every K-12 grade band.',
    url: `${SITE_URL}/robotics-labs/curriculum`,
    type: 'website',
  },
};

export default function RoboticsCurriculumPage() {
  const roboticsJsonLd = buildRoboticsServiceJsonLd();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'AI & Robotics Labs', path: '/robotics-labs' },
    { name: 'Grades 3 to 12 Curriculum', path: '/robotics-labs/curriculum' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(roboticsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="bg-white rounded-b-[2rem] md:rounded-b-[2.75rem] overflow-x-hidden">
        <SiteHeader />

        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16">
          <Link
            href="/robotics-labs"
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Robotics Labs Overview</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#c6410e]">
                NEP 2020 &amp; CBSE/ICSE Aligned Syllabus
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111] leading-[1.08] text-balance">
                A progressive Grades 3 to 12 robotics &amp; AI curriculum.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-neutral-600">
                Students advance systematically from visual circuit logic in primary school to microcontroller rovers, IoT telemetry, robotic arms, and Python computer vision in senior secondary grades.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact?service=robotics-lab"
                  className="inline-flex items-center justify-center rounded-full bg-[#111111] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#c6410e] transition-colors whitespace-nowrap"
                >
                  Request Full Syllabus PDF
                </Link>
                <Link
                  href="/robotics-labs/trainers"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f6] border border-neutral-200 px-5 py-3.5 text-sm font-medium text-[#111111] hover:bg-neutral-200/70 transition-colors whitespace-nowrap"
                >
                  <span>Meet Trainer Program</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-3 sm:p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white">
                  <Image
                    src="/assets/images/robotics_curriculum_kits_1797940477571.jpg"
                    alt="Isometric illustration of progressive school robotics kits from beginner circuits to AI computer vision"
                    fill
                    priority
                    quality={100}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          <GradeCurriculumExplorer />

          <div className="mt-8 rounded-3xl bg-[#111111] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#e65d28]">
                <Cpu className="h-4 w-4" />
                <span>Customized to your school timetable</span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                Want a custom kit list matched to your student enrollment?
              </h2>
            </div>
            <Link
              href="/contact?service=robotics-lab"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c6410e] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#a6350a] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request School Lab Proposal</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </main>
      </div>

      <SiteFooter />
    </>
  );
}
