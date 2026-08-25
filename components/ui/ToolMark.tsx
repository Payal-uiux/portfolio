/**
 * Brand marks for the tools marquee, drawn as inline SVG so they stay crisp at
 * any size and can take the dimensional treatment below.
 *
 * These are true 2D brand marks with a lighting treatment — a soft top-light
 * gradient plus a contact shadow — which reads as dimensional at marquee size.
 * Actual 3D renders would need modelled assets; if you want those, drop PNGs in
 * and this component swaps to <Image> without touching the marquee.
 */

type MarkProps = { className?: string };

function Figma({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 38 57" className={className} aria-hidden="true">
      <path fill="#1abcfe" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
      <path fill="#0acf83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 0 1-19 0z" />
      <path fill="#ff7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
      <path fill="#f24e1e" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
      <path fill="#a259ff" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
    </svg>
  );
}

function Photoshop({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="12" fill="#001e36" />
      <path
        fill="#31a8ff"
        d="M15 46V18.6c0-.3.1-.5.5-.5 2.7-.1 6-.2 9.6-.2 8.3 0 12.2 4.5 12.2 10.3 0 7.6-5.5 10.9-12.7 10.9-1 0-1.4 0-2.1-.1V46c0 .3-.1.4-.4.4h-6.7c-.3 0-.4-.1-.4-.4zm7.5-21.4v8.3c.6.1 1 .1 2 .1 2.9 0 5.3-1 5.3-4.3 0-2.6-1.6-4.2-4.9-4.2-1 0-1.8 0-2.4.1z"
      />
      <path
        fill="#31a8ff"
        d="M46.6 32.2c-2.5 0-3.3.9-3.3 1.7 0 .9.5 1.5 3.4 2.9 4.3 2 5.7 3.9 5.7 6.8 0 4.2-3.2 6.5-7.6 6.5-2.3 0-4.3-.5-5.4-1.2-.2-.1-.3-.3-.3-.5v-5.3c0-.3.2-.4.4-.2 1.6 1 3.4 1.5 5.1 1.5 1.8 0 2.6-.6 2.6-1.6 0-.8-.5-1.5-3.4-2.9-3.9-1.8-5.6-3.7-5.6-6.9 0-3.4 2.7-6.3 7.4-6.3 2.3 0 3.9.3 4.8.8.2.1.3.3.3.5v4.9c0 .3-.2.4-.5.3-1.1-.6-2.5-1-3.6-1z"
      />
    </svg>
  );
}

function Canva({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="canva-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#823af3" />
          <stop offset="0.5" stopColor="#4b66e1" />
          <stop offset="1" stopColor="#01f1c4" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="32" fill="url(#canva-g)" />
      <path
        fill="#fff"
        d="M41.3 37.4c-.4 0-.7.3-.9.8-1.6 3.7-4.3 6-7.4 6-3.5 0-5.8-3.1-5.8-8 0-8 4.1-13.2 7.7-13.2 1.7 0 2.7 1.1 2.7 2.7 0 2-1.1 3-1.1 3.8 0 .4.3.7.8.7 2 0 4.3-2.3 4.3-5.3 0-3-2.6-5.2-6.7-5.2-7.3 0-14 6.9-14 15.4 0 6.9 3.9 11.3 10 11.3 6.4 0 10.6-6.4 10.6-8.3 0-.5-.3-.7-.6-.7z"
      />
    </svg>
  );
}

function GitHub({ className = "" }: MarkProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="12" fill="#181717" />
      <path
        fill="#fff"
        d="M32 12c-9.9 0-18 8.1-18 18 0 8 5.1 14.7 12.3 17.1.9.2 1.2-.4 1.2-.9v-3.1c-5 1.1-6.1-2.4-6.1-2.4-.8-2.1-2-2.7-2-2.7-1.6-1.1.1-1.1.1-1.1 1.8.1 2.8 1.9 2.8 1.9 1.6 2.8 4.2 2 5.2 1.5.2-1.2.6-2 1.2-2.4-4-.5-8.2-2-8.2-8.9 0-2 .7-3.6 1.9-4.8-.2-.5-.8-2.3.2-4.8 0 0 1.5-.5 5 1.8 1.5-.4 3-.6 4.6-.6s3.1.2 4.6.6c3.5-2.4 5-1.8 5-1.8 1 2.5.4 4.4.2 4.8 1.2 1.3 1.9 2.9 1.9 4.8 0 6.9-4.2 8.4-8.2 8.9.6.6 1.2 1.7 1.2 3.4v5c0 .5.3 1.1 1.2.9C44.9 44.7 50 38 50 30c0-9.9-8.1-18-18-18z"
      />
    </svg>
  );
}

const marks = { figma: Figma, photoshop: Photoshop, canva: Canva, github: GitHub };

export type ToolMarkName = keyof typeof marks;

export function ToolMark({
  name,
  className = "",
}: {
  name: ToolMarkName;
  className?: string;
}) {
  const Mark = marks[name];
  return (
    <span
      className={`relative inline-flex items-center justify-center ${className}`}
    >
      <Mark className="size-full drop-shadow-[0_10px_18px_rgba(0,0,0,0.22)]" />
      {/* top-light sheen, which is what makes a flat mark read as dimensional */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[18%] bg-[linear-gradient(180deg,rgba(255,255,255,0.45)_0%,rgba(255,255,255,0.06)_38%,transparent_62%)] mix-blend-overlay"
      />
    </span>
  );
}
