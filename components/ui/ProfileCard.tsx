import Image from "next/image";
import { portrait, profile } from "@/content/profile";

/**
 * Fuel's "Meet the CEO" card: a light card floated over the dark hero with a
 * square thumbnail, a bold lead line, name and role, and an expand glyph in
 * the corner. Renders an initials tile until a portrait exists, so the layout
 * is identical with or without the photo.
 */
export function ProfileCard() {
  return (
    <a
      href="#about"
      className="group flex w-[15.5rem] items-center gap-3 rounded-xl bg-white p-2 text-black shadow-lg shadow-black/20"
    >
      <span className="relative block size-11 shrink-0 overflow-hidden rounded-lg bg-neutral-200">
        {portrait.src ? (
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            sizes="44px"
            className="object-cover"
          />
        ) : (
          <span className="text-label-lg flex size-full items-center justify-center font-medium tracking-[-0.3px] text-black/45">
            {profile.firstName[0]}
            {profile.lastName[0]}
          </span>
        )}
      </span>

      <span className="min-w-0 flex-1">
        <span className="text-label-lg block font-medium tracking-[-0.4px]">
          Meet the designer
        </span>
        <span className="text-label block truncate text-black/70">
          {profile.firstName} {profile.lastName}
        </span>
        <span className="text-label block text-black/40">{profile.role}</span>
      </span>

      <span
        aria-hidden="true"
        className="mr-1 mb-auto grid size-3 shrink-0 grid-cols-2 gap-[2px]"
      >
        <span className="block bg-black/15" />
        <span className="block bg-black" />
        <span className="block bg-black" />
        <span className="block bg-black/15" />
      </span>
    </a>
  );
}
