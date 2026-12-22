'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Bot,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  Lock,
  MessageSquare,
  Zap,
} from 'lucide-react';
import {
  AI_WORKFLOW_EXAMPLES,
  TECH_STACK_ITEMS,
} from '@/lib/software-data';
import { cn } from '@/lib/utils';

const STACK_ICONS = [Layers, Cpu, Zap, Database, Bot, Lock];

export default function AiWorkflowShowcase() {
  const [selectedId, setSelectedId] = useState(AI_WORKFLOW_EXAMPLES[0].id);

  const activeExample =
    AI_WORKFLOW_EXAMPLES.find((ex) => ex.id === selectedId) ||
    AI_WORKFLOW_EXAMPLES[0];

  return (
    <section
      id="tech-stack"
      aria-labelledby="tech-stack-heading"
      className="scroll-mt-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left Column: Reliable Stack & Value Statement */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <p className="text-sm font-medium text-[#c6410e]">
              Reliable Engineering & AI Architecture
            </p>
            <h2
              id="tech-stack-heading"
              className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance"
            >
              Give your business an AI front desk built on dependable code.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Your website and AI assistants are only as trustworthy as the infrastructure underneath. We build on battle-tested web, database, and AI frameworks so bookings never double-book and pages stay fast under heavy traffic.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#111111] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#c6410e] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Plan Your Architecture</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <span className="text-xs text-neutral-500">
                Full source & data ownership included
              </span>
            </div>
          </div>

          {/* Clean Stack Grid */}
          <div className="mt-10 pt-8 border-t border-neutral-200 grid grid-cols-2 sm:grid-cols-3 gap-x-5 gap-y-5">
            {TECH_STACK_ITEMS.map((tech, index) => {
              const Icon = STACK_ICONS[index % STACK_ICONS.length];
              return (
                <div key={tech.name} className="group">
                  <div className="flex items-center gap-2">
                    <Icon
                      aria-hidden="true"
                      className="h-4 w-4 text-[#111111] group-hover:text-[#c6410e] transition-colors shrink-0"
                    />
                    <span className="text-xs font-semibold text-[#111111]">
                      {tech.name}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-neutral-500">
                    {tech.role}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Framed Interactive AI Workflow Preview */}
        <div className="lg:col-span-7 rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-5 sm:p-8 flex flex-col justify-between">
          <div>
            {/* Selector Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-neutral-200/80">
              <div
                role="tablist"
                aria-label="Preview AI assistant workflows by business type"
                className="flex flex-wrap items-center gap-1.5"
              >
                {AI_WORKFLOW_EXAMPLES.map((example) => {
                  const isActive = example.id === activeExample.id;
                  return (
                    <button
                      key={example.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedId(example.id)}
                      className={cn(
                        'px-3.5 py-2 rounded-full text-xs font-medium transition-colors whitespace-nowrap shrink-0',
                        isActive
                          ? 'bg-[#111111] text-white'
                          : 'bg-white text-neutral-700 border border-neutral-200 hover:border-neutral-300'
                      )}
                    >
                      {example.label}
                    </button>
                  );
                })}
              </div>

              <span className="text-xs text-neutral-500">
                {activeExample.channel}
              </span>
            </div>

            {/* Active Simulation Panel */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between text-xs text-neutral-500">
                <span className="font-semibold text-[#111111]">
                  {activeExample.businessName}
                </span>
                <span>Automated Booking Pipeline</span>
              </div>

              {/* Customer Bubble */}
              <div className="ml-auto max-w-lg rounded-2xl rounded-tr-sm bg-white border border-neutral-200/90 p-4">
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-500">
                  <MessageSquare className="h-3.5 w-3.5 text-[#c6410e]" />
                  <span>Customer Inquiry</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-[#111111]">
                  &ldquo;{activeExample.customerMessage}&rdquo;
                </p>
              </div>

              {/* AI Response Bubble */}
              <div className="mr-auto max-w-xl rounded-2xl rounded-tl-sm bg-[#111111] p-4 text-white">
                <div className="flex items-center gap-2 text-xs font-medium text-neutral-300">
                  <Bot className="h-3.5 w-3.5 text-[#e65d28]" />
                  <span>Tejas Fort AI Assistant</span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-100">
                  {activeExample.aiReply}
                </p>
              </div>
            </div>
          </div>

          {/* Backend Action Execution Summary */}
          <div className="mt-6 rounded-2xl bg-white border border-neutral-200/90 p-4">
            <p className="text-xs font-semibold text-[#111111]">
              Behind the scenes in your software dashboard
            </p>
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {activeExample.automatedActions.map((action) => (
                <div
                  key={action.step}
                  className="rounded-xl bg-[#f5f5f6] p-3 border border-neutral-200/60"
                >
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#111111]">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#c6410e] shrink-0" />
                    <span className="truncate">{action.step}</span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-neutral-600">
                    {action.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
