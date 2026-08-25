"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import type { MotionValue } from "motion/react";
import type { Project } from "@/content/projects";
import { ProjectCard } from "@/components/ui/ProjectCard";

/**
 * Fuel's portfolio deck. Two things are happening at once:
 *
 *   1. each card is position:sticky with `top` stepped 40px per card, so they
 *      park one below the last;
 *   2. each card scales *down* as cards land on top of it, so the incoming
 *      card is always the largest and the stack tapers backwards.
 *
 * Measured off Fuel at 1440x900: the front card sits at 55.6% of the viewport
 * and each card behind is roughly 0.93x the one in front, centre-aligned —
 * which is what gives the stack its receding edges rather than a flat pile.
 */

const STICKY_BASE = 48;
const STICKY_STEP = 40;
/** Shrink per card stacked on top. */
const SCALE_STEP = 0.055;
/** Cards more than this far back are hidden anyway — capping stops the
 *  backmost card in a long list from collapsing to nothing. */
const MAX_DEPTH = 4;

function StackedCard({
  project,
  index,
  total,
  progress,
  enabled,
}: {
  project: Project;
  index: number;
  total: number;
  progress: MotionValue<number>;
  enabled: boolean;
}) {
  const scale = useTransform(progress, (p) => {
    // How many cards have arrived on top of this one, 0..MAX_DEPTH.
    const passed = p * (total - 1);
    const depth = Math.min(
      Math.max(passed - index, 0),
      Math.min(MAX_DEPTH, total - 1 - index),
    );
    return 1 - depth * SCALE_STEP;
  });

  return (
    <div
      className="md:sticky"
      style={{ top: `${STICKY_BASE + index * STICKY_STEP}px` }}
    >
      <motion.div
        // origin-top keeps each card's top edge pinned where it parked, so the
        // stack reads as a set of receding edges rather than drifting upward.
        className="origin-top"
        style={enabled ? { scale } : undefined}
      >
        <ProjectCard project={project} index={index} />
      </motion.div>
    </div>
  );
}

export function WorkStack({ projects }: { projects: readonly Project[] }) {
  const columnRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [stacked, setStacked] = useState(false);

  // The taper only makes sense where the cards actually stack (md and up).
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const sync = () => setStacked(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: columnRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={columnRef}
      className="flex flex-col gap-16 md:col-start-3 md:col-end-11 lg:gap-24"
    >
      {projects.map((project, i) => (
        <StackedCard
          key={project.slug}
          project={project}
          index={i}
          total={projects.length}
          progress={scrollYProgress}
          enabled={stacked && !reduceMotion}
        />
      ))}
    </div>
  );
}
