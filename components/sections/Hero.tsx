"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { NumberedNav } from "@/components/ui/NumberedNav";
import { MobileMenu } from "@/components/ui/MobileMenu";
import { ProfileCard } from "@/components/ui/ProfileCard";
import { RippleImage } from "@/components/ui/RippleImage";
import Image from "next/image";
import { heroCapabilities, heroImage, profile } from "@/content/profile";

const letters = profile.wordmark.split("");

/**
 * Registration marks, at the positions Fuel places them over its hero image.
 */
const crosshairs = [
  { left: "45%", top: "40%" },
  { left: "85%", top: "40%" },
  { left: "36%", top: "56%" },
  { left: "68%", top: "56%" },
];

function Crosshair() {
  return (
    <span aria-hidden="true" className="relative block size-3">
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-white/70" />
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-white/70" />
    </span>
  );
}

/** The tick ruler beside Fuel's copyright line. */
function Ruler() {
  return (
    <span aria-hidden="true" className="flex items-end gap-[3px] pb-[3px]">
      {Array.from({ length: 13 }).map((_, i) => (
        <span
          key={i}
          className="block w-px bg-white/45"
          style={{ height: i % 6 === 0 ? "11px" : "6px" }}
        />
      ))}
    </span>
  );
}

/**
 * Hero geometry is taken from Fuel measured at 1440x900:
 *   nav        top 6.1%, 12px
 *   intro copy top ~21%, "Explore Now" at 32.6%
 *   wordmark   right-aligned, top 79.2%, height 18.2%
 *   (c) line   top 95.1%, left 1.7% — beside the wordmark, not beneath it
 * Page gutter is 1.7% (24px), so px-6 throughout.
 */
export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const wordmarkY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const chromeOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0]);

  /*
    Scroll-linked styles are withheld until after mount. The server renders
    scrollYProgress at 0, but a browser that restores scroll position hydrates
    with a different value — which React reports as a hydration mismatch.
    Applying them only on the client keeps both renders identical.
  */
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const animate = mounted && !reduceMotion;
  const chromeStyle = animate ? { opacity: chromeOpacity } : undefined;

  return (
    <div ref={ref} className="relative h-svh">
      {/* pinned so the next panel slides up over it, as Fuel does */}
      <section
        id="home"
        className="bg-ink sticky top-0 h-svh w-full overflow-hidden"
      >
        {/*
          Fuel runs a full-bleed photograph here ("Women in Orange BG").
          Until a real image exists this is a CSS stand-in tuned to the same
          warm/cool split lighting — replace with <Image fill> and keep the
          scrim beneath the type.
        */}
        <div aria-hidden="true" className="absolute inset-0 z-0">
          {/*
            The still settles from a slight overscale via CSS. The canvas does
            NOT — CSS-scaling it stretches an already-rendered frame while the
            shader's cover-fit stays put, which reads as the image sliding
            rather than zooming. It runs the same easing on a `u_zoom` uniform
            instead, so the framing is resolved in texture space.
          */}
          <motion.div
            className="absolute inset-0"
            initial={reduceMotion ? false : { scale: 1.14 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={heroImage.mobileSrc}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_22%] sm:hidden"
            />
            <Image
              src={heroImage.src}
              alt=""
              fill
              priority
              sizes="100vw"
              className="hidden object-cover object-[58%_18%] sm:block"
            />
          </motion.div>

          {/* WebGL ripple, layered over the still on pointer-capable screens */}
          <RippleImage
            src={heroImage.src}
            className="absolute inset-0 hidden size-full sm:block"
          />
          {/*
            Multiply for the warm key: the wall behind her is a light neutral,
            and multiplying orange into it produces Fuel's lit-seamless look
            while leaving her hair and top dark. Screen would blow the wall out.
          */}
          <div className="absolute inset-0 bg-[radial-gradient(125%_110%_at_0%_28%,#ff9752_0%,#f76c28_22%,#d24d14_42%,#7d2b0b_64%,#2e1005_84%)] mix-blend-multiply" />
          <div className="absolute inset-0 bg-[radial-gradient(80%_70%_at_6%_26%,rgba(255,150,74,0.5)_0%,transparent_58%)] mix-blend-overlay" />
          {/* cool rim on the opposite side */}
          <div className="absolute inset-0 bg-[radial-gradient(70%_70%_at_97%_45%,rgba(38,180,214,0.55)_0%,rgba(12,74,105,0.28)_40%,transparent_72%)] mix-blend-screen" />
          {/* sink the bottom so the wordmark and copyright stay legible */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_42%,rgba(0,0,0,0.45)_76%,rgba(0,0,0,0.82)_100%)]" />
          {/*
            Mobile sits much closer to her face, so the copy would otherwise
            land on her mouth. Darkening from the chin down puts the text and
            wordmark on a clean field while leaving her eyes lit.
          */}
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_16%,rgba(0,0,0,0.42)_42%,rgba(0,0,0,0.72)_66%,rgba(0,0,0,0.9)_100%)] sm:hidden" />
          <div className="absolute inset-0 bg-black/12" />
        </div>

        {crosshairs.map((pos, i) => (
          <motion.div
            key={i}
            style={animate ? { ...pos, opacity: chromeOpacity } : pos}
            className="absolute z-10 hidden md:block"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: reduceMotion ? 0 : 1.4 + i * 0.08 }}
          >
            <Crosshair />
          </motion.div>
        ))}

        {/* top bar — nav lands at 6.1% */}
        <motion.div
          style={chromeStyle}
          className="absolute inset-x-0 top-0 z-30 px-6 pt-14"
        >
          <div className="relative flex items-start justify-between gap-6">
            <motion.a
              href="#home"
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: reduceMotion ? 0 : 0.8 }}
              className="text-label-lg flex shrink-0 items-center gap-2 tracking-[-0.5px] text-white"
            >
              <span aria-hidden="true" className="grid grid-cols-2 gap-[2px]">
                <span className="block size-[5px] bg-white/35" />
                <span className="block size-[5px] bg-white" />
                <span className="block size-[5px] bg-white" />
                <span className="block size-[5px] bg-white/35" />
              </span>
              {profile.wordmark}
              <span aria-hidden="true" className="text-label -translate-y-1">
                &reg;
              </span>
            </motion.a>

            {/* pinned to the container top rather than relying on static
                position, which shifts as siblings change height */}
            <NumberedNav className="absolute top-0 left-1/2 hidden -translate-x-1/2 md:block" />

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: reduceMotion ? 0 : 1.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="hidden shrink-0 sm:block"
            >
              <ProfileCard />
            </motion.div>

            {/* no negative margin here — the button applies its own, and
                doubling it knocks the hamburger 6px out of line with the
                close button inside the panel */}
            <MobileMenu className="shrink-0 sm:hidden" />
          </div>
        </motion.div>

        {/* intro statement — copy at ~21%, link at 32.6% */}
        <motion.div
          style={chromeStyle}
          className="absolute top-[31%] left-6 z-30 w-[calc(100%-3rem)] max-w-[20rem] sm:top-[21%]"
        >
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: reduceMotion ? 0 : 1.05,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-body tracking-[-0.5px] text-white"
          >
            {profile.tagline}
          </motion.p>
          <motion.a
            href="#work"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              delay: reduceMotion ? 0 : 1.2,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-body group mt-10 flex items-center justify-between border-b border-white/40 pb-3 tracking-[-0.5px] text-white transition-colors duration-300 hover:border-white"
          >
            Explore work
            <span
              aria-hidden="true"
              className="size-2.5 border-t border-r border-white/60 transition-colors duration-300 group-hover:border-white"
            />
          </motion.a>
        </motion.div>

        {/* capability stack, sitting just above the wordmark as Fuel's does */}
        <motion.ul
          style={chromeStyle}
          className="text-body absolute top-[69%] left-6 z-20 tracking-[-0.5px] text-white sm:top-[46%] sm:left-[18%]"
        >
          {heroCapabilities.map((item, i) => (
            <motion.li
              key={item}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.7,
                delay: reduceMotion ? 0 : 1.25 + i * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="leading-[1.55]"
            >
              {i === 0 && <span className="text-white/50">01/ </span>}
              {item}
            </motion.li>
          ))}
        </motion.ul>

        {/* bottom band — copyright sits beside the wordmark, both baseline-aligned */}
        {/*
          Fuel stacks these on mobile — wordmark left-aligned across the full
          gutter width, copyright on its own line beneath — and sets them side
          by side from sm up.
        */}
        <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col gap-2 px-6 pb-6 sm:flex-row sm:items-end sm:gap-6">
          <motion.div
            style={chromeStyle}
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: reduceMotion ? 0 : 1.5 }}
            className="text-body order-2 flex shrink-0 items-end gap-3 tracking-[-0.5px] text-white/70 sm:order-1"
          >
            <span className="text-white">&copy; {profile.portfolioYear}</span>
            <Ruler />
            <span className="hidden sm:block">26&rsquo;</span>
          </motion.div>

          <motion.div
            style={animate ? { y: wordmarkY } : undefined}
            aria-hidden="true"
            className="order-1 flex min-w-0 flex-1 justify-start sm:order-2 sm:justify-end"
          >
            <span className="wordmark flex text-[min(29.2vw,40vh)] sm:text-[min(24vw,40vh)]">
              {letters.map((letter, i) => (
                <span key={i} className="block overflow-hidden pb-[0.04em]">
                  <motion.span
                    className="chrome block"
                    initial={reduceMotion ? false : { y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{
                      duration: 1.1,
                      delay: reduceMotion ? 0 : 0.15 + i * 0.07,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    {letter}
                  </motion.span>
                </span>
              ))}
            </span>
          </motion.div>
        </div>

        <h1 className="sr-only">
          {profile.firstName} {profile.lastName} — {profile.role}
        </h1>
      </section>
    </div>
  );
}
