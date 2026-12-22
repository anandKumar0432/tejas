import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  ShieldCheck,
  Users,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import { TrainerModelIllustration } from '@/components/robotics/RoboticsIllustrations';
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildRoboticsServiceJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Certified AI & Robotics Trainers for Schools',
  description:
    'Tejas Fort Tech deploys vetted, fluent AI and Robotics trainers directly to partner schools for Grades 3 to 12 practical sessions, curriculum delivery, and competition mentoring.',
  alternates: {
    canonical: `${SITE_URL}/robotics-labs/trainers`,
  },
  openGraph: {
    title: 'Certified AI & Robotics Trainers for Schools | Tejas Fort Tech',
    description:
      'Dedicated full-time or scheduled robotics and AI instructors deployed to your campus with zero recruitment burden on your school.',
    url: `${SITE_URL}/robotics-labs/trainers`,
    type: 'website',
  },
};

const TRAINER_STANDARDS = [
  {
    icon: GraduationCap,
    title: 'Engineering & Pedagogy Vetted',
    detail:
      'Every trainer holds a technical degree in electronics, computer science, or robotics and passes classroom communication evaluations.',
  },
  {
    icon: ClipboardCheck,
    title: 'Timetable & Lesson Discipline',
    detail:
      'Trainers follow structured weekly lesson plans, maintain kit inventory logs after each period, and record term project assessments.',
  },
  {
    icon: Users,
    title: 'Flexible Campus Deployment',
    detail:
      'Choose a full-time resident lab instructor for larger schools or scheduled multi-day weekly cohorts for growing campuses.',
  },
  {
    icon: ShieldCheck,
    title: 'Continuous Continuity Guarantee',
    detail:
      'If a trainer is on leave or relocates, Tejas Fort Tech assigns a qualified substitute immediately so student classes never stop.',
  },
];

export default function RoboticsTrainersPage() {
  const roboticsJsonLd = buildRoboticsServiceJsonLd();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'AI & Robotics Labs', path: '/robotics-labs' },
    { name: 'Certified School Trainers', path: '/robotics-labs/trainers' },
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

        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <Link
            href="/robotics-labs"
            className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 hover:text-[#111111] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Robotics Labs Overview</span>
          </Link>

          {/* Hero Split */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#c6410e]">
                Dedicated STEM Faculty for Schools
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#111111] leading-[1.08] text-balance">
                Certified AI &amp; Robotics trainers deployed directly to your campus.
              </h1>
              <p className="mt-4 text-base sm:text-lg leading-relaxed text-neutral-600">
                Schools should not have to burden existing math or computer teachers with hardware wiring and microcontroller troubleshooting. Tejas Fort Tech recruits, trains, and deploys specialist instructors who run your lab every week.
              </p>

              <ul className="mt-6 space-y-2.5 text-sm text-neutral-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#c6410e] mt-0.5 shrink-0" />
                  <span>Clear bilingual instruction in English and regional languages</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#c6410e] mt-0.5 shrink-0" />
                  <span>Complete hardware prep, safety supervision, and student grading</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-[#c6410e] mt-0.5 shrink-0" />
                  <span>Mentorship for CBSE, ATL, and national STEM competitions</span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact?service=robotics-lab"
                  className="inline-flex items-center justify-center rounded-full bg-[#111111] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#c6410e] transition-colors whitespace-nowrap"
                >
                  Book a Trainer Demo Class
                </Link>
                <Link
                  href="/robotics-labs/curriculum"
                  className="inline-flex items-center gap-2 rounded-full bg-[#f5f5f6] border border-neutral-200 px-5 py-3.5 text-sm font-medium text-[#111111] hover:bg-neutral-200/70 transition-colors whitespace-nowrap"
                >
                  <span>View Grades 3–12 Syllabus</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-3 sm:p-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white">
                  <Image
                    src="/assets/images/robotics_trainer_mentoring_1797940478297.jpg"
                    alt="Certified AI and Robotics trainer mentoring students on ultrasonic sensor rovers and Arduino programming"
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

          {/* Trainer Standards Grid */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {TRAINER_STANDARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl bg-[#f5f5f6] border border-neutral-200/80 p-6"
                >
                  <Icon className="h-5 w-5 text-[#c6410e]" />
                  <h2 className="mt-4 font-display text-lg font-bold text-[#111111]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                    {item.detail}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="mt-14">
            <TrainerModelIllustration />
          </div>

          <div className="mt-14 rounded-3xl bg-[#111111] text-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-[#e65d28]">
                <Award className="h-4 w-4" />
                <span>Ready for your upcoming academic term</span>
              </div>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold text-white">
                Already have an unused ATL or computer lab? We can deploy trainers and refresh kits.
              </h2>
            </div>
            <Link
              href="/contact?service=robotics-lab"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c6410e] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#a6350a] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Request Trainer Deployment</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </main>
      </div>

      <SiteFooter />
    </>
  );
}
