'use client';

import { useState, useSyncExternalStore, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

type Division = 'Business Software & AI' | 'School AI & Robotics Lab';

const SOFTWARE_FOCUSES = [
  'Healthcare & Clinics',
  'Hotels & Boutique Stays',
  'Cafes & Restaurants',
  'Photography & Studios',
  'Retail & Local Commerce',
  'Wellness & Salons',
  'Custom Business Software',
];

const ROBOTICS_FOCUSES = [
  'Complete Turnkey AI & Robotics Lab + Trainer',
  'Certified Robotics & AI Trainer Only',
  'Starter Portable Kits + Weekly Sessions',
  'Grades 3 to 12 Curriculum & Competition Prep',
];

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export default function ContactForm() {
  const isClient = useIsClient();
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get('service');
  const initialIndustryParam = searchParams.get('industry');

  const initialDivision: Division =
    initialServiceParam === 'robotics-lab'
      ? 'School AI & Robotics Lab'
      : 'Business Software & AI';

  const [division, setDivision] = useState<Division>(initialDivision);
  const [focus, setFocus] = useState<string>(() => {
    if (initialDivision === 'School AI & Robotics Lab') {
      return ROBOTICS_FOCUSES[0];
    }
    if (initialIndustryParam) {
      const matched = SOFTWARE_FOCUSES.find((f) =>
        f.toLowerCase().includes(initialIndustryParam.toLowerCase())
      );
      if (matched) return matched;
    }
    return SOFTWARE_FOCUSES[0];
  });

  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<{
    referenceId: string;
    organization: string;
    division: string;
  } | null>(null);

  if (!isClient) {
    return (
      <div
        aria-busy="true"
        className="rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-6 sm:p-8 space-y-6"
      >
        <div className="h-14 rounded-2xl bg-white border border-neutral-200" />
        <div className="h-11 rounded-xl bg-white border border-neutral-200" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="h-11 rounded-xl bg-white border border-neutral-200" />
          <div className="h-11 rounded-xl bg-white border border-neutral-200" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="h-11 rounded-xl bg-white border border-neutral-200" />
          <div className="h-11 rounded-xl bg-white border border-neutral-200" />
        </div>
        <div className="h-28 rounded-xl bg-white border border-neutral-200" />
      </div>
    );
  }

  const focusOptions =
    division === 'School AI & Robotics Lab' ? ROBOTICS_FOCUSES : SOFTWARE_FOCUSES;

  function handleDivisionSwitch(nextDivision: Division) {
    setDivision(nextDivision);
    setFocus(
      nextDivision === 'School AI & Robotics Lab'
        ? ROBOTICS_FOCUSES[0]
        : SOFTWARE_FOCUSES[0]
    );
    setErrorMsg(null);
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErrorMsg(null);

    if (name.trim().length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (organization.trim().length < 2) {
      setErrorMsg(
        division === 'School AI & Robotics Lab'
          ? 'Please enter your school or institution name.'
          : 'Please enter your business name.'
      );
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (!/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      setErrorMsg('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (message.trim().length < 10) {
      setErrorMsg('Please briefly describe what you would like to build or set up.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          organization,
          email,
          phone,
          division,
          focus,
          message,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || 'Could not submit inquiry. Please try again.');
        return;
      }

      setReceipt({
        referenceId: data.referenceId,
        organization: data.summary.organization,
        division: data.summary.division,
      });
    } catch {
      setErrorMsg('Network error while submitting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  if (receipt) {
    return (
      <div className="rounded-3xl bg-[#f5f5f6] border border-neutral-200 p-8 sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#111111] text-white">
          <CheckCircle2 className="h-6 w-6 text-[#e65d28]" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-bold text-[#111111]">
          Consultation Request Sent
        </h2>
        <p className="mt-2 text-sm sm:text-base leading-relaxed text-neutral-600">
          Thank you, <span className="font-semibold text-[#111111]">{name}</span>. Your inquiry for{' '}
          <span className="font-semibold text-[#111111]">
            {receipt.organization}
          </span>{' '}
          ({receipt.division}) has been emailed directly to our desk at info.tejasforttech@gmail.com, and our team will respond within 1 business day.
        </p>

        <div className="mt-6 rounded-2xl bg-white border border-neutral-200 p-4 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div>
            <p className="text-neutral-500">Reference Number</p>
            <p className="mt-0.5 font-mono text-sm font-semibold text-[#111111] tabular-nums">
              {receipt.referenceId}
            </p>
          </div>
          <div>
            <p className="text-neutral-500">Selected Track</p>
            <p className="mt-0.5 font-semibold text-[#c6410e]">{focus}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            setReceipt(null);
            setMessage('');
          }}
          className="mt-6 inline-flex items-center justify-center rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#c6410e] transition-colors"
        >
          Send Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-6 sm:p-8 space-y-6"
    >
      {/* Service Division Segmented Control */}
      <div>
        <span className="block text-xs font-semibold text-neutral-600 mb-2">
          What can we help you build?
        </span>
        <div
          role="tablist"
          aria-label="Select Tejas Fort Tech division"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-1.5 rounded-2xl bg-white border border-neutral-200"
        >
          {(
            ['Business Software & AI', 'School AI & Robotics Lab'] as const
          ).map((item) => {
            const active = division === item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleDivisionSwitch(item)}
                className={cn(
                  'py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap',
                  active
                    ? 'bg-[#111111] text-white'
                    : 'text-neutral-600 hover:text-[#111111]'
                )}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      {/* Focus Area */}
      <div>
        <label
          htmlFor="focus-select"
          className="block text-xs font-semibold text-neutral-700 mb-2"
        >
          {division === 'School AI & Robotics Lab'
            ? 'School Program Type'
            : 'Business Industry / Solution'}
        </label>
        <select
          id="focus-select"
          value={focus}
          onChange={(e) => setFocus(e.target.value)}
          className="w-full h-11 rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#111111] focus:border-[#c6410e] focus:outline-none"
        >
          {focusOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold text-neutral-700 mb-2"
          >
            Your Full Name
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Rohan Deshmukh"
            className="w-full h-11 rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#111111] placeholder:text-neutral-400 focus:border-[#c6410e] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-org"
            className="block text-xs font-semibold text-neutral-700 mb-2"
          >
            {division === 'School AI & Robotics Lab'
              ? 'School / Institution Name'
              : 'Business / Clinic / Brand Name'}
          </label>
          <input
            id="contact-org"
            type="text"
            required
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder={
              division === 'School AI & Robotics Lab'
                ? 'e.g. Vidya Mandir Public School'
                : 'e.g. Courtyard Stay / Care Clinic'
            }
            className="w-full h-11 rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#111111] placeholder:text-neutral-400 focus:border-[#c6410e] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold text-neutral-700 mb-2"
          >
            Work Email
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.in"
            className="w-full h-11 rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#111111] placeholder:text-neutral-400 focus:border-[#c6410e] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-phone"
            className="block text-xs font-semibold text-neutral-700 mb-2"
          >
            Phone / WhatsApp Number
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 7070480432"
            className="w-full h-11 rounded-xl border border-neutral-200 bg-white px-3.5 text-sm text-[#111111] placeholder:text-neutral-400 focus:border-[#c6410e] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-semibold text-neutral-700 mb-2"
        >
          {division === 'School AI & Robotics Lab'
            ? 'Student Strength, Grades & Campus City'
            : 'Project Goals & Current Workflow'}
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            division === 'School AI & Robotics Lab'
              ? 'Share approximate student count, grades (e.g. 3 to 10), city, and whether you have a classroom ready.'
              : 'Tell us about your business, website or AI booking goals, and preferred launch timeline.'
          }
          className="w-full rounded-xl border border-neutral-200 bg-white p-3.5 text-sm text-[#111111] placeholder:text-neutral-400 focus:border-[#c6410e] focus:outline-none"
        />
      </div>

      {errorMsg && (
        <div
          role="alert"
          className="flex items-start gap-2.5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-xs font-medium text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p>{errorMsg}</p>
            <p className="text-[11px] text-red-700">
              You can also reach us directly at{' '}
              <a
                href={`mailto:info.tejasforttech@gmail.com?subject=${encodeURIComponent(
                  `${division}: ${organization || 'New Inquiry'}`
                )}&body=${encodeURIComponent(
                  `Name: ${name}\nOrganization: ${organization}\nPhone: ${phone}\nEmail: ${email}\n\n${message}`
                )}`}
                className="underline font-semibold"
              >
                info.tejasforttech@gmail.com
              </a>
              .
            </p>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
        <p className="text-xs text-neutral-500">
          Direct engineering response within 24 business hours.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#111111] px-7 py-3.5 text-sm font-medium text-white hover:bg-[#c6410e] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
        >
          {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
          <span>
            {division === 'School AI & Robotics Lab'
              ? 'Request Lab Proposal'
              : 'Submit Consultation Request'}
          </span>
        </button>
      </div>
    </form>
  );
}
