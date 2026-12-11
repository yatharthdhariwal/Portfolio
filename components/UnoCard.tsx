"use client";

import type { Project } from "@/data/portfolio";

interface UnoCardBackProps {
  className?: string;
}

/**
 * Classic UNO card back rendered purely with CSS & SVG.
 * Black rounded-rectangle, thin white border, tilted UNO red (#D72600) oval, bold italic "UNO" text.
 */
export function UnoCardBack({ className = "" }: UnoCardBackProps) {
  return (
    <div
      className={`relative w-full h-full rounded-2xl bg-black border-2 border-white shadow-[0_12px_32px_rgba(0,0,0,0.85)] overflow-hidden select-none p-2 ${className}`}
    >
      {/* Inner subtle card frame */}
      <div className="relative w-full h-full rounded-xl border border-white/20 bg-neutral-950 flex items-center justify-center overflow-hidden">
        {/* Subtle diagonal sheen */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.06),transparent_60%)]"
        />

        {/* Classic tilted UNO red oval */}
        <svg
          viewBox="0 0 180 260"
          className="w-full h-full"
          aria-hidden="true"
        >
          <ellipse
            cx="90"
            cy="130"
            rx="72"
            ry="104"
            transform="rotate(-24 90 130)"
            fill="#D72600"
            stroke="#ffffff"
            strokeWidth="2.5"
          />
          <text
            x="90"
            y="144"
            textAnchor="middle"
            fill="#000000"
            fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
            fontWeight="900"
            fontStyle="italic"
            fontSize="44"
            letterSpacing="-1.5"
            transform="rotate(-18 93 134)"
            opacity="0.45"
          >
            UNO
          </text>
          <text
            x="90"
            y="141"
            textAnchor="middle"
            fill="#ffffff"
            fontFamily="var(--font-space-grotesk), system-ui, sans-serif"
            fontWeight="900"
            fontStyle="italic"
            fontSize="44"
            letterSpacing="-1.5"
            transform="rotate(-18 90 130)"
          >
            UNO
          </text>
        </svg>
      </div>
    </div>
  );
}

interface UnoCardFrontProps {
  project: Project;
  cardNumber: number;
  isActive?: boolean;
  className?: string;
}

/**
 * Revealed project UNO card front rendered purely with CSS & SVG.
 * Black card, white border, large tilted red oval in center, corner numbers (1-N),
 * bold white project title in center, and tiny tech-stack line underneath.
 */
export function UnoCardFront({
  project,
  cardNumber,
  isActive = false,
  className = "",
}: UnoCardFrontProps) {
  return (
    <div
      className={`relative w-full h-full rounded-2xl bg-black border-2 transition-colors duration-200 shadow-[0_14px_34px_rgba(0,0,0,0.9)] overflow-hidden select-none p-2 ${
        isActive ? "border-[#D72600] ring-1 ring-[#D72600]/60" : "border-white"
      } ${className}`}
    >
      <div className="relative w-full h-full rounded-xl border border-white/20 bg-neutral-950 flex flex-col items-center justify-center overflow-hidden px-3 py-4">
        {/* Large tilted red oval in center */}
        <svg
          viewBox="0 0 180 260"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <ellipse
            cx="90"
            cy="130"
            rx="68"
            ry="100"
            transform="rotate(-24 90 130)"
            fill="#D72600"
            opacity="0.92"
          />
          <ellipse
            cx="90"
            cy="130"
            rx="68"
            ry="100"
            transform="rotate(-24 90 130)"
            fill="none"
            stroke="#ffffff"
            strokeWidth="1.5"
            opacity="0.35"
          />
        </svg>

        {/* Top-left corner number */}
        <span
          aria-hidden="true"
          className="absolute top-2.5 left-3 font-mono text-sm font-bold italic text-white leading-none drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
        >
          {cardNumber}
        </span>

        {/* Bottom-right corner number (inverted like real UNO cards) */}
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-3 font-mono text-sm font-bold italic text-white leading-none rotate-180 drop-shadow-[0_1px_2px_rgba(0,0,0,0.9)]"
        >
          {cardNumber}
        </span>

        {/* Center project title + tiny tech stack */}
        <div className="relative z-10 flex flex-col items-center text-center px-1.5">
          <h3 className="text-sm sm:text-[15px] font-bold text-white leading-snug tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] line-clamp-3">
            {project.title}
          </h3>
          <p className="mt-2 font-mono text-[10px] leading-tight text-white/90 bg-black/55 border border-white/20 rounded-md px-2 py-1 backdrop-blur-[2px] line-clamp-2">
            {project.tech}
          </p>
        </div>
      </div>
    </div>
  );
}
