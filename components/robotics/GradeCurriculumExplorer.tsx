'use client';

import { useState } from 'react';
import { ArrowRight, CheckCircle2, Cpu, Layers } from 'lucide-react';
import { GRADE_TRACKS } from '@/lib/robotics-data';
import { cn } from '@/lib/utils';

export default function GradeCurriculumExplorer() {
  const [activeId, setActiveId] = useState(GRADE_TRACKS[1].id);
  const track =
    GRADE_TRACKS.find((item) => item.id === activeId) || GRADE_TRACKS[0];

  return (
    <section
      id="curriculum"
      aria-labelledby="curriculum-heading"
      className="scroll-mt-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#c6410e]">
            Structured Grades 3–12 Progression
          </p>
          <h2
            id="curriculum-heading"
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#111111] text-balance"
          >
            Select a grade level to see what students build and learn.
          </h2>
        </div>

        {/* Grade Tabs */}
        <div
          role="tablist"
          aria-label="Filter robotics curriculum by grade level"
          className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#f5f5f6] border border-neutral-200/80"
        >
          {GRADE_TRACKS.map((item) => {
            const selected = item.id === track.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(item.id)}
                className={cn(
                  'min-h-10 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0',
                  selected
                    ? 'bg-[#111111] text-white'
                    : 'text-neutral-700 hover:text-[#111111]'
                )}
              >
                {item.gradeLabel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Curriculum Card + Illustrated Signal Flow */}
      <div className="mt-8 rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between bg-white rounded-2xl border border-neutral-200 p-6">
          <div>
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <span className="font-semibold text-[#c6410e]">
                {track.gradeLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{track.codingLanguage}</span>
            </div>

            <h3 className="mt-2 font-display text-2xl font-bold text-[#111111]">
              {track.title}
            </h3>

            <p className="mt-3 text-sm sm:text-base leading-relaxed text-neutral-600">
              {track.focus}
            </p>

            <ul className="mt-5 space-y-2.5">
              {track.learningOutcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm text-neutral-700"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#c6410e] mt-0.5 shrink-0" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 pt-5 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <p className="font-semibold text-neutral-500">Hardware Kits Used</p>
              <p className="mt-1 font-medium text-[#111111]">{track.hardwareKit}</p>
            </div>
            <div>
              <p className="font-semibold text-neutral-500">Term Capstone Build</p>
              <p className="mt-1 font-medium text-[#c6410e]">
                {track.capstoneProject}
              </p>
            </div>
          </div>
        </div>

        {/* Illustrated Hardware-to-Action Schematic */}
        <div className="lg:col-span-6 rounded-2xl bg-[#111111] text-white p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-neutral-400">
                Illustrated Project Architecture
              </span>
              <Cpu className="h-4 w-4 text-[#e65d28]" />
            </div>
            <h4 className="mt-2 font-display text-xl font-bold text-white">
              How {track.gradeLabel} Students Wire & Program This Project
            </h4>
            <p className="mt-1 text-xs text-neutral-400">
              Every project follows a visual Sensor → Brain → Action learning loop.
            </p>

            {/* 4-Step Hardware Signal Pipeline */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {track.schematicNodes.map((node, index) => (
                <div
                  key={node.label}
                  className="rounded-xl bg-neutral-900 border border-neutral-800 p-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-mono text-[#e65d28] tabular-nums">
                      0{index + 1}
                    </span>
                    {index < track.schematicNodes.length - 1 && (
                      <ArrowRight className="h-3.5 w-3.5 text-neutral-500" />
                    )}
                  </div>
                  <p className="mt-2 text-sm font-semibold text-white">
                    {node.label}
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-400">{node.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-300">
            <span className="inline-flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-[#e65d28]" />
              <span>NEP 2020 & CBSE/ICSE Skill Aligned</span>
            </span>
            <span className="text-neutral-400">Teacher Rubric Included</span>
          </div>
        </div>
      </div>
    </section>
  );
}
