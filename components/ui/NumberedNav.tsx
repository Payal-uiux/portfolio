"use client";

import { motion, useReducedMotion } from "motion/react";
import { nav } from "@/content/profile";

/**
 * Measured from Fuel at 1440x900: nav labels are 12px sentence case with
 * -0.5px tracking, sitting at 6.1% from the top and spanning roughly
 * 33%-68% of the viewport. The numerals are decorative — hidden from
 * assistive tech so links announce as "Home", not "Home 01".
 */
export function NumberedNav({ className = "" }: { className?: string }) {
  const reduceMotion = useReducedMotion();

  return (
    <nav aria-label="Primary" className={className}>
      <ul className="flex items-start gap-16 lg:gap-[6.5rem]">
        {nav.map((item, i) => (
          <motion.li
            key={item.href}
            initial={reduceMotion ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: reduceMotion ? 0 : 0.9 + i * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <a
              href={item.href}
              className="text-label-lg group flex items-start font-semibold tracking-[-0.3px] text-white transition-opacity duration-300 hover:opacity-70"
            >
              {item.label}
              <span
                aria-hidden="true"
                className="text-label ml-1.5 -translate-y-[3px] text-white/45 transition-colors duration-300 group-hover:text-white/70"
              >
                {item.index}
              </span>
            </a>
          </motion.li>
        ))}
      </ul>
    </nav>
  );
}
