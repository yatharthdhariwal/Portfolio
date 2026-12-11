"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { RotateCcw, ExternalLink, Layers } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { UnoCardBack, UnoCardFront } from "./UnoCard";

interface UnoDeckProps {
  projects: Project[];
}

export function UnoDeck({ projects }: UnoDeckProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isDealt, setIsDealt] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const mobileScrollRef = useRef<HTMLDivElement | null>(null);

  const count = projects.length;

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const handleDeal = useCallback(() => {
    if (!isDealt) {
      setIsDealt(true);
      setActiveIndex(0);
    }
  }, [isDealt]);

  const handleShuffleBack = useCallback(() => {
    setIsDealt(false);
    setActiveIndex(null);
  }, []);

  const handleCardClick = useCallback((project: Project, index: number) => {
    setActiveIndex(index);
    const trimmedUrl = project.url.trim();
    if (trimmedUrl) {
      window.open(trimmedUrl, "_blank", "noopener,noreferrer");
    } else {
      setToastMessage("Link coming soon");
    }
  }, []);

  const handleMobileScroll = useCallback(() => {
    const container = mobileScrollRef.current;
    if (!container) return;
    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    const children = Array.from(container.children) as HTMLElement[];
    let closestIdx = 0;
    let minDistance = Infinity;
    children.forEach((child, idx) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const distance = Math.abs(containerCenter - childCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIdx = idx;
      }
    });
    setActiveIndex(closestIdx);
  }, []);

  const scrollToMobileCard = useCallback((index: number) => {
    setActiveIndex(index);
    const container = mobileScrollRef.current;
    if (!container) return;
    const target = container.children[index] as HTMLElement | undefined;
    if (target) {
      target.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [shouldReduceMotion]);

  // Compute generic fan transforms for any number of cards on desktop
  const getFanTransform = (index: number) => {
    const mid = (count - 1) / 2;
    const offset = index - mid;
    const maxSpreadAngle = count <= 1 ? 0 : Math.min(34, count * 6);
    const rotate = count <= 1 ? 0 : (offset / Math.max(mid, 1)) * (maxSpreadAngle / 2);
    // Keep horizontal spread within ~780px total so cards stay centered and unclipped
    const spacing = count <= 1 ? 0 : Math.min(132, 720 / Math.max(count - 1, 1));
    const x = offset * spacing;
    const y = Math.pow(Math.abs(offset), 1.8) * 6;
    return { x, y, rotate };
  };

  const activeProject =
    isDealt && activeIndex !== null && projects[activeIndex]
      ? projects[activeIndex]
      : null;

  return (
    <div id="projects" className="w-full flex flex-col items-center scroll-mt-24">
      {/* Stacked Deck View (Before Deal) */}
      {!isDealt && (
        <div className="flex flex-col items-center">
          <motion.div
            role="button"
            tabIndex={0}
            aria-label={`Project deck with ${count} cards. Press Enter or click to deal project cards.`}
            onClick={handleDeal}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleDeal();
              }
            }}
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    y: [0, -8, 0],
                  }
            }
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03, y: -6 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
            className="relative w-44 h-64 sm:w-52 sm:h-[300px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#D72600] rounded-2xl group"
          >
            {projects.map((project, idx) => {
              const reverseIdx = count - 1 - idx;
              const offsetX = (idx - (count - 1) / 2) * 3.5;
              const offsetY = -idx * 2.5;
              const tilt = (idx - (count - 1) / 2) * 1.4;

              return (
                <div
                  key={`${project.title}-${idx}`}
                  style={{
                    transform: `translate(${offsetX}px, ${offsetY}px) rotate(${tilt}deg)`,
                    zIndex: count - reverseIdx,
                  }}
                  className="absolute inset-0 transition-transform duration-300 group-hover:translate-y-[-2px]"
                >
                  <UnoCardBack />
                </div>
              );
            })}
          </motion.div>

          <p className="mt-7 font-mono text-xs sm:text-sm text-neutral-400 tracking-wide flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#D72600] animate-pulse" />
            Click the deck to see my projects.
          </p>
        </div>
      )}

      {/* Dealt Cards View */}
      {isDealt && (
        <div className="w-full flex flex-col items-center">
          {/* Desktop Hand-Like Fan Arc (lg+) */}
          <div className="hidden lg:flex relative w-full max-w-5xl h-[350px] items-center justify-center">
            {projects.map((project, index) => {
              const { x, y, rotate } = getFanTransform(index);
              const isHoveredOrFocused = activeIndex === index;

              return (
                <motion.div
                  key={`${project.title}-${index}`}
                  initial={
                    shouldReduceMotion
                      ? { opacity: 0 }
                      : { x: 0, y: 20, rotate: 0, scale: 0.9, opacity: 0 }
                  }
                  animate={{
                    x,
                    y: isHoveredOrFocused ? y - 28 : y,
                    rotate: isHoveredOrFocused ? 0 : rotate,
                    scale: isHoveredOrFocused ? 1.07 : 1,
                    opacity: 1,
                    zIndex: isHoveredOrFocused ? 50 : index + 1,
                  }}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0.15 }
                      : {
                          type: "spring",
                          stiffness: 230,
                          damping: 22,
                          delay: index * 0.06,
                        }
                  }
                  className="absolute w-48 h-72 perspective-1200"
                >
                  <motion.button
                    type="button"
                    onClick={() => handleCardClick(project, index)}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    aria-label={`Project ${index + 1}: ${project.title}. Tech: ${project.tech}. ${
                      project.url.trim() ? "Opens project link in new tab." : "Link coming soon."
                    }`}
                    initial={shouldReduceMotion ? { rotateY: 0 } : { rotateY: 180 }}
                    animate={{ rotateY: 0 }}
                    transition={
                      shouldReduceMotion
                        ? { duration: 0.15 }
                        : {
                            duration: 0.55,
                            delay: index * 0.06 + 0.08,
                            ease: [0.22, 1, 0.36, 1],
                          }
                    }
                    className="relative w-full h-full preserve-3d cursor-pointer text-left rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D72600]"
                  >
                    {/* Front (revealed) */}
                    <div className="absolute inset-0 backface-hidden">
                      <UnoCardFront
                        project={project}
                        cardNumber={index + 1}
                        isActive={isHoveredOrFocused}
                      />
                    </div>
                    {/* Back (visible during 3D flip) */}
                    <div
                      className="absolute inset-0 backface-hidden"
                      style={{ transform: "rotateY(180deg)" }}
                    >
                      <UnoCardBack />
                    </div>
                  </motion.button>
                </motion.div>
              );
            })}
          </div>

          {/* Mobile & Tablet Horizontally Swipeable Row (< lg) */}
          <div className="lg:hidden w-full">
            <div
              ref={mobileScrollRef}
              onScroll={handleMobileScroll}
              className="w-full flex overflow-x-auto snap-x snap-mandatory gap-4 px-6 py-4"
              aria-label="Project cards carousel"
            >
              {projects.map((project, index) => {
                const isSelected = activeIndex === index;
                return (
                  <motion.div
                    key={`${project.title}-mobile-${index}`}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 16, scale: 0.94 }
                    }
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{
                      duration: shouldReduceMotion ? 0.15 : 0.35,
                      delay: shouldReduceMotion ? 0 : index * 0.05,
                    }}
                    className="snap-center shrink-0 w-44 h-64 sm:w-48 sm:h-72 perspective-1200"
                  >
                    <button
                      type="button"
                      onClick={() => handleCardClick(project, index)}
                      onFocus={() => setActiveIndex(index)}
                      aria-label={`Project ${index + 1}: ${project.title}. Tech: ${project.tech}. ${
                        project.url.trim() ? "Opens project link in new tab." : "Link coming soon."
                      }`}
                      className="w-full h-full cursor-pointer text-left rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D72600]"
                    >
                      <UnoCardFront
                        project={project}
                        cardNumber={index + 1}
                        isActive={isSelected}
                      />
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile card selector pills */}
            <div className="flex items-center justify-center gap-1.5 mt-1" aria-label="Select project card">
              {projects.map((project, index) => {
                const isSelected = activeIndex === index;
                return (
                  <button
                    key={`dot-${project.title}-${index}`}
                    type="button"
                    onClick={() => scrollToMobileCard(index)}
                    aria-label={`View project ${index + 1}: ${project.title}`}
                    aria-current={isSelected ? "true" : undefined}
                    className={`h-6 min-w-6 px-1.5 rounded-full font-mono text-[11px] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D72600] ${
                      isSelected
                        ? "bg-[#D72600] text-white font-bold"
                        : "bg-neutral-900 border border-white/15 text-neutral-400 hover:text-white"
                    }`}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 font-mono text-[11px] text-neutral-500">
              Swipe cards or tap a number · Tap card to open
            </p>
          </div>

          {/* Description Panel Below Cards */}
          <div className="w-full max-w-2xl mt-4 px-4">
            <AnimatePresence mode="wait">
              {activeProject ? (
                <motion.div
                  key={activeProject.title}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{ duration: shouldReduceMotion ? 0.1 : 0.2 }}
                  className="rounded-xl border border-white/15 bg-neutral-950/90 p-5 text-left"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-[#D72600] text-white">
                        #{(activeIndex ?? 0) + 1}
                      </span>
                      <h4 className="font-bold text-base sm:text-lg text-white">
                        {activeProject.title}
                      </h4>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[11px] text-neutral-400">
                      <ExternalLink className="w-3.5 h-3.5" />
                      {activeProject.url.trim() ? "Click card to open" : "Link coming soon"}
                    </span>
                  </div>
                  <p className="text-sm text-neutral-300 leading-relaxed">
                    {activeProject.description}
                  </p>
                  <p className="mt-3 font-mono text-xs text-neutral-400">
                    <span className="text-white/70">Stack:</span> {activeProject.tech}
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key="hint"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="rounded-xl border border-white/10 bg-neutral-950/50 p-4 text-center font-mono text-xs text-neutral-400"
                >
                  Hover or focus a card to inspect details. Click any card to open the project.
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Shuffle Back Button */}
          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={handleShuffleBack}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/25 bg-black hover:border-[#D72600] hover:text-white text-neutral-200 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D72600]"
            >
              <RotateCcw className="w-3.5 h-3.5 text-[#D72600]" />
              Shuffle back
            </button>
            <span className="hidden sm:inline-flex items-center gap-1.5 font-mono text-xs text-neutral-500">
              <Layers className="w-3.5 h-3.5" />
              {count} cards dealt
            </span>
          </div>
        </div>
      )}

      {/* "Link coming soon" Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-neutral-950 border border-[#D72600] text-white font-mono text-xs shadow-[0_8px_30px_rgba(0,0,0,0.85)]"
          >
            <span className="w-2 h-2 rounded-full bg-[#D72600]" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
