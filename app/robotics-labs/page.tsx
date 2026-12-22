import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Cpu,
  GraduationCap,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import {
  LabFloorplanIllustration,
  TrainerModelIllustration,
} from '@/components/robotics/RoboticsIllustrations';
import GradeCurriculumExplorer from '@/components/robotics/GradeCurriculumExplorer';
import HomeFaqAccordion from '@/components/home/HomeFaqAccordion';
import {
  ROBOTICS_FAQS,
  SCHOOL_ROLLOUT_STEPS,
} from '@/lib/robotics-data';
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildRoboticsServiceJsonLd,
} from '@/lib/seo';

export const metadata: Metadata = {
  title: 'AI & Robotics Labs for Schools & Trainers',
  description:
    'Turnkey AI and Robotics lab setup for K-12 schools with structured Grades 3-12 kits, curriculum, and dedicated certified trainers deployed to your campus.',
  keywords: [
    'school AI and robotics lab setup',
    'robotics trainer for schools India',
    'STEM robotics lab curriculum CBSE ICSE',
    'NEP 2020 robotics lab',
    'Tejas Fort Tech robotics labs',
  ],
  alternates: {
    canonical: `${SITE_URL}/robotics-labs`,
  },
  openGraph: {
    title: 'AI & Robotics Labs for Schools & Trainers | Tejas Fort Tech',
    description:
      'Complete school AI & robotics laboratory setup plus certified full-time or visiting trainers for Grades 3 to 12.',
    url: `${SITE_URL}/robotics-labs`,
    type: 'website',
  },
};

export default function RoboticsLabsPage() {
  const roboticsJsonLd = buildRoboticsServiceJsonLd();
  const faqJsonLd = buildFaqJsonLd(ROBOTICS_FAQS);
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'AI & Robotics Labs for Schools', path: '/robotics-labs' },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(roboticsJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <div className="bg-white rounded-b-[2rem] md:rounded-b-[2.75rem] overflow-x-hidden">
        <SiteHeader />

        <main>
          {/* 1. Split Hero with Real Classroom Lab Illustration */}
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <p className="text-sm font-medium text-[#c6410e]">
                  For Schools, Principals &amp; Academic Trustees
                </p>
                <h1 className="mt-3 font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#111111] leading-[1.08] text-balance">
                  AI &amp; Robotics Labs built and taught for your school.
                </h1>
                <p className="mt-5 text-base sm:text-lg leading-relaxed text-neutral-600">
                  Tejas Fort Tech sets up complete hands-on AI &amp; Robotics laboratories inside your campus and provides dedicated, skilled trainers who teach students across Grades 3 to 12 with clarity and care.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link
                    href="/contact?service=robotics-lab"
                    className="inline-flex items-center justify-center rounded-full bg-[#111111] px-6 py-3.5 text-sm font-medium text-white hover:bg-[#c6410e] transition-colors whitespace-nowrap shrink-0"
                  >
                    Request School Lab Proposal
                  </Link>
                  <Link
                    href="/robotics-labs/curriculum"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#f5f5f6] border border-neutral-200 px-5 py-3.5 text-sm font-medium text-[#111111] hover:bg-neutral-200/70 transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Explore Curriculum</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>

                <div className="mt-8 pt-6 border-t border-neutral-200 grid grid-cols-3 gap-4 text-xs">
                  <div>
                    <p className="font-display text-xl font-bold text-[#111111] tabular-nums">
                      Grades 3–12
                    </p>
                    <p className="mt-0.5 text-neutral-500">Structured syllabus</p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-[#111111] tabular-nums">
                      3:1 Ratio
                    </p>
                    <p className="mt-0.5 text-neutral-500">Students per kit</p>
                  </div>
                  <div>
                    <p className="font-display text-xl font-bold text-[#c6410e]">
                      Turnkey
                    </p>
                    <p className="mt-0.5 text-neutral-500">Lab &amp; Certified Trainer</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-3 sm:p-4">
                  <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-neutral-200">
                    <Image
                      src="/assets/images/robotics_lab_classroom_hero_1797940479053.jpg"
                      alt="Illustration of a bright Indian K-12 school AI and robotics laboratory with students collaborating at workbenches"
                      fill
                      priority
                      quality={100}
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-3 px-2 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-600">
                    <span className="font-semibold text-[#111111]">
                      Inside a Tejas Fort Tech Campus AI &amp; Robotics Lab
                    </span>
                    <span>Organized workbenches, 3D printers, robotic arms &amp; team kits</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Two Core School Pillars with Distinct Hardware & Trainer Illustrations */}
          <section
            aria-labelledby="pillars-heading"
            className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-200/80"
          >
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#c6410e]">
                Complete School STEM Solution
              </p>
              <h2
                id="pillars-heading"
                className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111]"
              >
                Two pillars: hardware that inspires and trainers who genuinely teach.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Pillar 1: Lab Setup & Kits Illustration */}
              <div className="rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white border border-neutral-200">
                    <Image
                      src="/assets/images/robotics_curriculum_kits_1797940477571.jpg"
                      alt="Isometric illustration of four school robotics learning kits: beginner 5V circuit board, ultrasonic rover, robotic arm, and AI computer vision station"
                      fill
                      quality={100}
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-sm font-mono font-semibold text-neutral-500 tabular-nums">
                      01
                    </span>
                    <Cpu className="h-5 w-5 text-[#c6410e]" />
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-[#111111]">
                    01. Turnkey AI &amp; Robotics Lab Setup
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-neutral-600">
                    We transform an ordinary classroom into a clean, safe engineering studio stocked with age-graded microcontroller kits, sensors, robotic arms, AI vision stations, and testing tracks.
                  </p>
                </div>

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="rounded-2xl bg-white border border-neutral-200 p-4">
                    <Wrench className="h-4 w-4 text-[#c6410e]" />
                    <p className="mt-2 font-semibold text-[#111111]">
                      Benches &amp; Power Safety
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      Ergonomic worktables, surge-protected outlets, and 5V safe student circuits.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white border border-neutral-200 p-4">
                    <BookOpen className="h-4 w-4 text-[#c6410e]" />
                    <p className="mt-2 font-semibold text-[#111111]">
                      Organized Kit Bins
                    </p>
                    <p className="mt-1 text-xs text-neutral-600">
                      10 labeled team stations with spares so zero class time is wasted sorting parts.
                    </p>
                  </div>
                </div>
              </div>

              {/* Pillar 2: Dedicated Trainers Illustration */}
              <div className="rounded-3xl bg-[#111111] text-white p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-neutral-900 border border-neutral-800">
                    <Image
                      src="/assets/images/robotics_trainer_mentoring_1797940478297.jpg"
                      alt="Illustration of a certified robotics and AI trainer teaching three school students around a workbench with an ultrasonic sensor rover and laptop"
                      fill
                      quality={100}
                      sizes="(max-width: 1024px) 100vw, 45vw"
                      referrerPolicy="no-referrer"
                      className="object-cover"
                    />
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-sm font-mono font-semibold text-neutral-400 tabular-nums">
                      02
                    </span>
                    <GraduationCap className="h-5 w-5 text-[#e65d28]" />
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold text-white">
                    02. Dedicated Certified AI &amp; Robotics Trainers
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-neutral-300">
                    A great lab fails without a great teacher. We deploy trained engineering instructors to your school who communicate clearly with young students, run disciplined practicals, and mentor competition teams.
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                    <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-4">
                      <Users className="h-4 w-4 text-[#e65d28]" />
                      <p className="mt-2 font-semibold text-white">
                        Full-Time or Scheduled Visits
                      </p>
                      <p className="mt-1 text-xs text-neutral-400">
                        Flexible deployment matching your school’s enrollment and timetable.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-neutral-900 border border-neutral-800 p-4">
                      <Award className="h-4 w-4 text-[#e65d28]" />
                      <p className="mt-2 font-semibold text-white">
                        Project Grading &amp; Fairs
                      </p>
                      <p className="mt-1 text-xs text-neutral-400">
                        Term progress reports for parents plus annual STEM exhibition prep.
                      </p>
                    </div>
                  </div>

                  <Link
                    href="/robotics-labs/trainers"
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#e65d28] hover:text-white transition-colors"
                  >
                    <span>Read full trainer deployment model</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* 3. Architectural Room Layout Blueprint (Complementary Technical Floorplan) */}
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
            <LabFloorplanIllustration />
          </section>

          {/* 4. Interactive Grades 3–12 Curriculum & Hardware Signal Flow */}
          <GradeCurriculumExplorer />

          {/* 5. Annual STEM Exhibition & Competition Arena Illustration */}
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-200/80">
            <div className="rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7">
                <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-white border border-neutral-200">
                  <Image
                    src="/assets/images/robotics_competition_arena_1797940480722.jpg"
                    alt="Illustration of an annual school STEM and robotics exhibition where students demonstrate autonomous line-following rovers and a robotic sorting arm"
                    fill
                    quality={100}
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    referrerPolicy="no-referrer"
                    className="object-cover"
                  />
                </div>
              </div>

              <div className="lg:col-span-5">
                <p className="text-xs font-semibold text-[#c6410e]">
                  Visible Learning Outcomes for Parents &amp; Trustees
                </p>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
                  Annual School STEM Exhibitions &amp; Competition Readiness
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600">
                  Every academic year culminates in a live parent and trustee showcase where students demonstrate line-following rovers, automated sorting arms, and AI vision prototypes they built themselves.
                </p>

                <ul className="mt-5 space-y-2.5 text-sm text-neutral-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#c6410e] mt-0.5 shrink-0" />
                    <span>Live robot arena demonstrations on Parents’ Day</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#c6410e] mt-0.5 shrink-0" />
                    <span>Mentoring for CBSE, ATL, and national robotics olympiads</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#c6410e] mt-0.5 shrink-0" />
                    <span>Term-wise project rubrics and student completion certificates</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* 6. Illustrated School Partnership Model */}
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
            <TrainerModelIllustration />
          </section>

          {/* 7. 4-Step School Rollout Timeline */}
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 border-t border-neutral-200/80">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#c6410e]">
                Fast, Predictable Deployment
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111]">
                From empty room to live student robotics classes in 4 weeks.
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {SCHOOL_ROLLOUT_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl bg-[#f5f5f6] border border-neutral-200/80 p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="font-semibold text-[#c6410e] tabular-nums">
                        {item.step}
                      </span>
                      <span className="text-neutral-500">{item.timeline}</span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 8. School Principal FAQs */}
          <section
            aria-labelledby="robotics-faq-heading"
            className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-16"
          >
            <div className="mb-8">
              <p className="text-sm font-medium text-[#c6410e]">
                School Administrator FAQ
              </p>
              <h2
                id="robotics-faq-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight text-[#111111]"
              >
                Common questions from principals &amp; school trusts.
              </h2>
            </div>

            <HomeFaqAccordion items={ROBOTICS_FAQS} />
          </section>

          {/* 9. Bottom School Proposal CTA */}
          <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 pb-20">
            <div className="rounded-3xl bg-[#111111] text-white px-6 py-12 sm:px-12 sm:py-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-medium text-[#e65d28]">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Custom lab quotes &amp; live demo session for school management</span>
                </div>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                  Bring a modern AI &amp; Robotics Lab to your campus this academic year.
                </h2>
                <p className="mt-3 text-base text-neutral-300">
                  Share your student strength and available room size, and we will prepare an illustrated lab layout, kit list, and trainer schedule for your board.
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href="/contact?service=robotics-lab"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#c6410e] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#a6350a] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Request School Lab Proposal</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>

      <SiteFooter />
    </>
  );
}
