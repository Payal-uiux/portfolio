"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { nav, profile } from "@/content/profile";

/**
 * Fuel drops its numbered nav for a hamburger below the md breakpoint. This is
 * the equivalent: a two-bar button that opens a full-screen panel listing the
 * same four destinations, with the item numbers kept as decorative marginalia.
 *
 * The panel is portalled to <body>. Rendering it in place puts it inside the
 * hero top bar's z-30 stacking context, where its own z-index is scoped to
 * that context and the hero copy (a later sibling, also z-30) paints on top
 * of it regardless of how high the panel's z-index goes.
 */

/** Matches the hero's top bar padding so the close sits exactly where the
 *  hamburger was — px-6 pt-14. */
const HEADER_PADDING = "px-6 pt-14";

export function MobileMenu({ className = "" }: { className?: string }) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => setMounted(true), []);

  // Lock the page behind the panel and allow Escape to dismiss it.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const ease = [0.65, 0, 0.35, 1] as const;

  const panel = (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={reduceMotion ? false : { y: "-100%" }}
          animate={{ y: 0 }}
          exit={reduceMotion ? undefined : { y: "-100%" }}
          transition={{ duration: 0.62, ease }}
          className={`bg-ink fixed inset-0 z-[100] flex flex-col pb-6 ${HEADER_PADDING}`}
        >
          <div className="flex items-start justify-between">
            <span className="text-label-lg flex items-center gap-2 tracking-[-0.5px] text-white">
              <span aria-hidden="true" className="grid grid-cols-2 gap-[2px]">
                <span className="block size-[5px] bg-white/35" />
                <span className="block size-[5px] bg-white" />
                <span className="block size-[5px] bg-white" />
                <span className="block size-[5px] bg-white/35" />
              </span>
              {profile.wordmark}
            </span>

            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="-my-1.5 flex size-9 items-center justify-center text-white"
            >
              <span aria-hidden="true" className="relative block size-7">
                <span className="absolute top-1/2 left-0 block h-px w-full -translate-y-1/2 rotate-45 bg-current" />
                <span className="absolute top-1/2 left-0 block h-px w-full -translate-y-1/2 -rotate-45 bg-current" />
              </span>
            </button>
          </div>

          <nav aria-label="Mobile" className="mt-auto mb-auto">
            <ul>
              {nav.map((item, i) => (
                <li key={item.href} className="border-b border-white/12">
                  <motion.a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: reduceMotion ? 0 : 0.26 + i * 0.07,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="display flex items-baseline justify-between py-5 text-[13vw] text-white"
                  >
                    {item.label}
                    <span aria-hidden="true" className="label-sm text-white/35">
                      {item.index}
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>
          </nav>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: reduceMotion ? 0 : 0.55 }}
            className="label flex items-end justify-between text-white/60"
          >
            <a href={`mailto:${profile.email}`} className="text-white">
              {profile.email}
            </a>
            <span>{profile.location}</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className="-my-1.5 flex size-9 items-center justify-center text-white"
      >
        <span aria-hidden="true" className="relative block size-7">
          <span className="absolute top-[calc(50%-4px)] left-0 block h-px w-full bg-current" />
          <span className="absolute top-[calc(50%+4px)] left-0 block h-px w-full bg-current" />
        </span>
      </button>

      {mounted && createPortal(panel, document.body)}
    </div>
  );
}
