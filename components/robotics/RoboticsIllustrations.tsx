import { Check, Cpu, GraduationCap, Shield, Wrench } from 'lucide-react';

export function LabFloorplanIllustration() {
  return (
    <div className="rounded-3xl bg-[#f5f5f6] border border-neutral-200/80 p-4 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-neutral-200">
        <div>
          <p className="text-xs font-semibold text-[#c6410e]">
            Illustrated Room Blueprint
          </p>
          <h3 className="font-display text-base sm:text-lg font-bold text-[#111111]">
            How a 30-Student Classroom Converts into an AI & Robotics Lab
          </h3>
        </div>
        <span className="text-xs font-mono text-neutral-600 tabular-nums">
          400–600 sq. ft. · 10 Team Stations
        </span>
      </div>

      {/* Crisp Architectural SVG Floorplan */}
      <div className="mt-4 overflow-hidden rounded-2xl bg-white border border-neutral-200 p-3 sm:p-5">
        <svg
          viewBox="0 0 760 430"
          role="img"
          aria-label="Illustrated architectural floorplan of a 30-student school AI and Robotics lab showing trainer demonstration board, 10 student workbenches, robot testing arena, and AI vision workstations"
          className="w-full h-auto"
        >
          {/* Subtle Architectural Grid */}
          <defs>
            <pattern
              id="lab-grid"
              width="24"
              height="24"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 24 0 L 0 0 0 24"
                fill="none"
                stroke="#f1f1f3"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="760" height="430" rx="14" fill="url(#lab-grid)" />

          {/* Outer Classroom Walls */}
          <rect
            x="24"
            y="24"
            width="712"
            height="382"
            rx="12"
            fill="none"
            stroke="#111111"
            strokeWidth="3"
          />

          {/* Zone A: Trainer Front Desk & Smart Board */}
          <rect
            x="56"
            y="42"
            width="360"
            height="14"
            rx="4"
            fill="#111111"
          />
          <text
            x="236"
            y="72"
            textAnchor="middle"
            fill="#111111"
            fontSize="11"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            SMART DISPLAY & CIRCUIT PROJECTION BOARD
          </text>

          <rect
            x="116"
            y="90"
            width="240"
            height="48"
            rx="8"
            fill="#fef3ee"
            stroke="#c6410e"
            strokeWidth="1.5"
          />
          <text
            x="236"
            y="112"
            textAnchor="middle"
            fill="#a6350a"
            fontSize="11"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            CERTIFIED TRAINER STATION
          </text>
          <text
            x="236"
            y="127"
            textAnchor="middle"
            fill="#52525b"
            fontSize="10"
            fontFamily="sans-serif"
          >
            Live coding demo · Hardware check
          </text>

          {/* Zone B: 10 Student Team Workbenches (2 columns x 5 rows or 2x3 + 2x2) */}
          {[
            { x: 56, y: 162, label: 'Bench 01' },
            { x: 186, y: 162, label: 'Bench 02' },
            { x: 316, y: 162, label: 'Bench 03' },
            { x: 56, y: 236, label: 'Bench 04' },
            { x: 186, y: 236, label: 'Bench 05' },
            { x: 316, y: 236, label: 'Bench 06' },
            { x: 56, y: 310, label: 'Bench 07' },
            { x: 186, y: 310, label: 'Bench 08' },
            { x: 316, y: 310, label: 'Bench 09' },
          ].map((bench) => (
            <g key={bench.label}>
              <rect
                x={bench.x}
                y={bench.y}
                width="106"
                height="52"
                rx="8"
                fill="#f5f5f6"
                stroke="#d4d4d8"
                strokeWidth="1.5"
              />
              {/* 3 Student stools */}
              <circle cx={bench.x + 22} cy={bench.y + 58} r="5" fill="#111111" />
              <circle cx={bench.x + 53} cy={bench.y + 58} r="5" fill="#111111" />
              <circle cx={bench.x + 84} cy={bench.y + 58} r="5" fill="#111111" />
              <text
                x={bench.x + 53}
                y={bench.y + 23}
                textAnchor="middle"
                fill="#111111"
                fontSize="11"
                fontWeight="700"
                fontFamily="sans-serif"
              >
                {bench.label}
              </text>
              <text
                x={bench.x + 53}
                y={bench.y + 39}
                textAnchor="middle"
                fill="#52525b"
                fontSize="9.5"
                fontFamily="sans-serif"
              >
                3 Students · 1 Kit
              </text>
            </g>
          ))}

          {/* Zone C: Robot Testing & Line-Follower Arena */}
          <rect
            x="458"
            y="48"
            width="250"
            height="172"
            rx="12"
            fill="#111111"
          />
          <text
            x="583"
            y="74"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="11.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            ROBOT TESTING ARENA
          </text>
          <text
            x="583"
            y="90"
            textAnchor="middle"
            fill="#a1a1aa"
            fontSize="9.5"
            fontFamily="sans-serif"
          >
            Line-follower & obstacle track mat
          </text>
          {/* Illustrated track loop */}
          <rect
            x="484"
            y="106"
            width="198"
            height="92"
            rx="28"
            fill="none"
            stroke="#e65d28"
            strokeWidth="3"
            strokeDasharray="8 5"
          />
          {/* Little rover icon */}
          <rect
            x="556"
            y="98"
            width="32"
            height="18"
            rx="4"
            fill="#ffffff"
          />
          <circle cx="564" cy="118" r="4" fill="#c6410e" />
          <circle cx="580" cy="118" r="4" fill="#c6410e" />

          {/* Zone D: AI Vision Workstations & Kit Storage */}
          <rect
            x="458"
            y="240"
            width="250"
            height="72"
            rx="10"
            fill="#f5f5f6"
            stroke="#111111"
            strokeWidth="1.5"
          />
          <text
            x="583"
            y="268"
            textAnchor="middle"
            fill="#111111"
            fontSize="11"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            AI & COMPUTER VISION STATIONS
          </text>
          <text
            x="583"
            y="286"
            textAnchor="middle"
            fill="#52525b"
            fontSize="9.5"
            fontFamily="sans-serif"
          >
            Raspberry Pi · HD Cameras · 3D Printer
          </text>

          <rect
            x="458"
            y="326"
            width="250"
            height="54"
            rx="10"
            fill="#fef3ee"
            stroke="#c6410e"
            strokeWidth="1.5"
          />
          <text
            x="583"
            y="350"
            textAnchor="middle"
            fill="#a6350a"
            fontSize="11"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            LABELED KIT STORAGE & SAFETY CABINET
          </text>
          <text
            x="583"
            y="366"
            textAnchor="middle"
            fill="#52525b"
            fontSize="9.5"
            fontFamily="sans-serif"
          >
            10 Grade-wise Sensor Bins · First-Aid · Spares
          </text>
        </svg>
      </div>

      {/* Clear Legend */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="rounded-xl bg-white border border-neutral-200 p-3">
          <p className="font-semibold text-[#111111]">3:1 Student-to-Kit Ratio</p>
          <p className="mt-0.5 text-neutral-600">
            Every student touches hardware with no crowded 10-student groups.
          </p>
        </div>
        <div className="rounded-xl bg-white border border-neutral-200 p-3">
          <p className="font-semibold text-[#111111]">Dedicated Arena Mat</p>
          <p className="mt-0.5 text-neutral-600">
            Students test autonomous rovers immediately after coding.
          </p>
        </div>
        <div className="rounded-xl bg-white border border-neutral-200 p-3">
          <p className="font-semibold text-[#111111]">5V Safe Electronics</p>
          <p className="mt-0.5 text-neutral-600">
            Age-appropriate low-voltage circuits for Grades 3–12 safety.
          </p>
        </div>
      </div>
    </div>
  );
}

export function TrainerModelIllustration() {
  return (
    <div className="rounded-3xl bg-white border border-neutral-200 p-6 sm:p-8">
      <div className="max-w-2xl">
        <p className="text-xs font-semibold text-[#c6410e]">
          Zero Burden on Existing School Staff
        </p>
        <h3 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#111111]">
          How Our School Partnership Works in Practice
        </h3>
        <p className="mt-2 text-sm sm:text-base text-neutral-600">
          Your school provides the classroom and timetable slots, while Tejas Fort Tech supplies the complete robotics hardware, structured curriculum, and dedicated instructors.
        </p>
      </div>

      {/* Illustrated 2-Sided Flow Diagram */}
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-11 gap-6 items-stretch">
        {/* School Side */}
        <div className="lg:col-span-4 rounded-2xl bg-[#f5f5f6] border border-neutral-200/80 p-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono font-semibold text-neutral-500">
              SCHOOL CONTRIBUTION
            </span>
            <h4 className="mt-2 font-display text-lg font-bold text-[#111111]">
              What Your School Provides
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-neutral-700">
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#111111] mt-0.5 shrink-0" />
                <span>One spare classroom (400–600 sq. ft.) with power points</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#111111] mt-0.5 shrink-0" />
                <span>1–2 weekly lab periods per section in the timetable</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Check className="h-4 w-4 text-[#111111] mt-0.5 shrink-0" />
                <span>Standard school Wi-Fi & projector/display screen</span>
              </li>
            </ul>
          </div>
          <p className="mt-6 pt-4 border-t border-neutral-200 text-xs text-neutral-500">
            No extra recruitment or teacher training load on your principal.
          </p>
        </div>

        {/* Center Connector Visual */}
        <div className="lg:col-span-3 flex flex-col items-center justify-center rounded-2xl bg-[#111111] text-white p-5 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#c6410e] text-white">
            <GraduationCap className="h-6 w-6" />
          </div>
          <p className="mt-3 font-display text-base font-bold">
            Integrated STEM Lab
          </p>
          <p className="mt-1 text-xs leading-relaxed text-neutral-300">
            Turnkey hardware + trained instructor working inside your school bell schedule.
          </p>
        </div>

        {/* Tejas Fort Tech Side */}
        <div className="lg:col-span-4 rounded-2xl bg-[#fef3ee]/60 border border-[#c6410e]/25 p-5 flex flex-col justify-between">
          <div>
            <span className="text-xs font-mono font-semibold text-[#c6410e]">
              TEJAS FORT TECH DELIVERS
            </span>
            <h4 className="mt-2 font-display text-lg font-bold text-[#111111]">
              What We Build & Teach
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-neutral-800">
              <li className="flex items-start gap-2.5">
                <Cpu className="h-4 w-4 text-[#c6410e] mt-0.5 shrink-0" />
                <span>Grade-wise Arduino, ESP32, AI Vision & Robotics kits</span>
              </li>
              <li className="flex items-start gap-2.5">
                <GraduationCap className="h-4 w-4 text-[#c6410e] mt-0.5 shrink-0" />
                <span>Vetted, fluent trainer stationed for every lab period</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Wrench className="h-4 w-4 text-[#c6410e] mt-0.5 shrink-0" />
                <span>Annual spares replacement & competition team coaching</span>
              </li>
            </ul>
          </div>
          <div className="mt-6 pt-4 border-t border-[#c6410e]/20 flex items-center gap-2 text-xs font-medium text-[#a6350a]">
            <Shield className="h-4 w-4 shrink-0" />
            <span>Guaranteed trainer continuity year-round</span>
          </div>
        </div>
      </div>
    </div>
  );
}
