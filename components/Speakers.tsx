"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { Speaker } from "@/data/speakers";
import SectionHeader from "./ui/SectionHeader";
import SectionBackground from "./ui/SectionBackground";

interface SpeakersProps {
  speakers: Speaker[];
}

/* ─── Utility ─────────────────────────────────────────────────── */
const initialsFor = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/* ─────────────────────────────────────────────────────────────────
   MarqueeCard
   A tall portrait card used inside the scrolling tracks.
   Pauses the whole track on hover via CSS group.
───────────────────────────────────────────────────────────────── */
function MarqueeCard({
  speaker,
  priority = false,
}: {
  speaker: Speaker;
  priority?: boolean;
}) {
  const [imgErr, setImgErr] = useState(false);

  return (
    <article className="group/card relative mx-2.5 w-[200px] shrink-0 cursor-default overflow-hidden rounded-2xl border border-white/[0.09] bg-gradient-to-b from-[#06101f] to-[#030b18] shadow-[0_4px_24px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-y-2 hover:border-ecell/40 hover:shadow-[0_0_40px_rgba(59,130,246,0.18)] sm:w-[220px]">

      {/* ── Portrait ── */}
      <div className="relative h-[240px] w-full overflow-hidden sm:h-[260px]">
        {imgErr ? (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#061024] to-[#030b18]">
            <span className="text-5xl font-black text-ecell/15 select-none">
              {initialsFor(speaker.name)}
            </span>
          </div>
        ) : (
          <Image
            src={speaker.image}
            alt={`${speaker.name}`}
            fill
            sizes="220px"
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            className="object-cover object-top transition-transform duration-500 group-hover/card:scale-[1.06]"
            onError={() => setImgErr(true)}
          />
        )}

        {/* gradient fade into card body */}
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030b18] via-[#030b18]/80 to-transparent" />

        {/* event badge — floats over the photo */}
        <span className="absolute left-3 top-3 rounded-full border border-white/10 bg-black/60 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white/60 backdrop-blur-sm">
          {speaker.event}
        </span>

        {/* entrepreneurial glow dot */}
        {speaker.entrepreneurial && (
          <span className="absolute right-3 top-3 h-2 w-2 rounded-full bg-ecell shadow-[0_0_6px_2px_rgba(59,130,246,0.6)]" />
        )}
      </div>

      {/* ── Text ── */}
      <div className="px-4 pb-5 pt-2">
        <p className="truncate text-sm font-bold leading-tight text-white sm:text-base">
          {speaker.name}
        </p>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/50">
          {speaker.designation}
        </p>
      </div>

      {/* bottom accent bar on hover */}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-gradient-to-r from-ecell to-ecell-light transition-transform duration-300 group-hover/card:scale-x-100"
      />
    </article>
  );
}

/* ─────────────────────────────────────────────────────────────────
   MarqueeTrack
   Renders an infinite seamless scroll strip.
   direction: "left" | "right"  — controls which way it scrolls.
   Pauses on hover of the whole strip.
───────────────────────────────────────────────────────────────── */
function MarqueeTrack({
  speakers,
  direction = "left",
  speed = 38,
  priority = false,
}: {
  speakers: Speaker[];
  direction?: "left" | "right";
  speed?: number;
  priority?: boolean;
}) {
  // Duplicate for seamless loop
  const doubled = [...speakers, ...speakers];
  const dur = `${speed}s`;

  return (
    <div
      className="group relative overflow-hidden"
      /* fade masks on the sides */
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
      }}
    >
      <div
        className={`flex w-max ${
          direction === "left"
            ? "animate-marquee-left"
            : "animate-marquee-right"
        } group-hover:[animation-play-state:paused]`}
        style={{ "--marquee-dur": dur } as React.CSSProperties}
      >
        {doubled.map((speaker, i) => (
          <MarqueeCard
            key={`${speaker.name}-${i}`}
            speaker={speaker}
            priority={priority && i < speakers.length}
          />
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   Speakers Section
───────────────────────────────────────────────────────────────── */
export default function Speakers({ speakers }: SpeakersProps) {
  // Split into two rows — odd/even index
  const rowA = speakers.filter((_, i) => i % 2 === 0);
  const rowB = speakers.filter((_, i) => i % 2 === 1);

  return (
    <section
      id="speakers"
      aria-labelledby="speakers-title"
      className="scroll-mt-20 bg-black py-16 sm:py-24 overflow-hidden"
    >
      <SectionBackground variant="particles">
        {/* Header */}
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeader category="Keynote Luminaries" title="Past Speakers" />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
            className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-white/60 sm:text-lg"
          >
            Founders, investors, and leaders who have shared their experience
            with VNIT students.
          </motion.p>
        </div>

        {/* Marquee rows */}
        <div className="mt-12 flex flex-col gap-5">
          {/* Row 1 — scrolls left */}
          <MarqueeTrack speakers={rowA} direction="left" speed={40} priority />
          {/* Row 2 — scrolls right (opposite direction) */}
          <MarqueeTrack speakers={rowB} direction="right" speed={34} />
        </div>

        {/* Count line */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 text-center text-xs tracking-widest text-white/25 uppercase"
        >
          {speakers.length} speakers across Consortium &amp; TEDxVNIT
        </motion.p>
      </SectionBackground>
    </section>
  );
}
