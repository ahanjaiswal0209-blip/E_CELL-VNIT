"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import SectionHeader from "./ui/SectionHeader";
import SectionBackground from "./ui/SectionBackground";

/* ─────────────────────────────────────────────────────────────────
   DATA
───────────────────────────────────────────────────────────────── */
interface ConsoEvent {
  name: string;
  tag: string;
  description: string;
  href?: string;
  icon: string; /* emoji icon shown large in the card */
}

interface ConsoDay {
  label: string;
  date: string;
  fullDate: string;
  color: string;   /* tailwind text colour for the day accent */
  events: ConsoEvent[];
}

const consoSchedule: ConsoDay[] = [
  {
    label: "Day 1",
    date: "5 Feb",
    fullDate: "5 February 2027",
    color: "text-ecell-light",
    events: [
      {
        name: "Investors Summit",
        tag: "Funding",
        icon: "💰",
        description:
          "Founders and investors discuss funding rounds, market opportunities, and what it takes to scale a startup from zero.",
        href: "https://consortium.ecellvnit.org/",
      },
      {
        name: "Start-Up Expo",
        tag: "Exhibition",
        icon: "🚀",
        description:
          "Student and early-stage startups set up stalls to exhibit their products, talk to real users, and collect live feedback.",
        href: "https://consortium.ecellvnit.org/",
      },
      {
        name: "Internship Drive",
        tag: "Careers",
        icon: "🤝",
        description:
          "A startup-focused fair where VNIT students connect directly with founding teams looking for motivated interns.",
        href: "https://consortium.ecellvnit.org/",
      },
    ],
  },
  {
    label: "Day 2",
    date: "6 Feb",
    fullDate: "6 February 2027",
    color: "text-blue-300",
    events: [
      {
        name: "Wall Street",
        tag: "Finance",
        icon: "📈",
        description:
          "Build a virtual stock portfolio and compete on returns — learn market mechanics, risk, and decision-making hands-on.",
        href: "https://wallstreet.ecellvnit.org/",
      },
      {
        name: "IPL Auction",
        tag: "Strategy",
        icon: "🏏",
        description:
          "Teams simulate a franchise auction under a fixed budget — negotiation, valuation, and pressure decisions in real time.",
        href: "https://consortium.ecellvnit.org/",
      },
      {
        name: "Launchpad Pitches",
        tag: "Pitching",
        icon: "🎤",
        description:
          "Selected Launchpad teams pitch their startup ideas to a live panel of mentors and industry experts.",
        href: "https://flagship.ecellvnit.org/",
      },
    ],
  },
  {
    label: "Day 3",
    date: "7 Feb",
    fullDate: "7 February 2027",
    color: "text-sky-300",
    events: [
      {
        name: "Founder Talks",
        tag: "Inspiration",
        icon: "🧠",
        description:
          "Founders and operators who built from scratch share unfiltered lessons on product, hiring, failure, and growth.",
        href: "https://consortium.ecellvnit.org/",
      },
      {
        name: "Startup Conclave",
        tag: "Ecosystem",
        icon: "🌐",
        description:
          "A curated summit where student entrepreneurs, mentors, and investors discuss trends and emerging opportunities.",
        href: "https://startupconclave.ecellvnit.org/",
      },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────────
   ANIMATIONS
───────────────────────────────────────────────────────────────── */
const sectionIn = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

const cardIn = {
  hidden: { opacity: 0, x: -24, scale: 0.97 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.48, delay: i * 0.09, ease: [0.22, 1, 0.36, 1] },
  }),
};

const panelIn = {
  hidden: { opacity: 0, height: 0 },
  visible: { opacity: 1, height: "auto", transition: { duration: 0.32, ease: "easeOut" } },
  exit:   { opacity: 0, height: 0,    transition: { duration: 0.22, ease: "easeIn" } },
};

/* ─────────────────────────────────────────────────────────────────
   EVENT CARD
───────────────────────────────────────────────────────────────── */
function EventCard({
  event,
  index,
  dayIndex,
}: {
  event: ConsoEvent;
  index: number;
  dayIndex: number;
}) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.article
      custom={index + dayIndex * 3}
      variants={cardIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#07111f] transition-all duration-300 hover:border-ecell/50 hover:shadow-[0_0_48px_rgba(59,130,246,0.18)]"
    >
      {/* ── Top colour strip ── */}
      <div className="h-[3px] w-full bg-gradient-to-r from-ecell via-ecell-light to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* ── Card content ── */}
      <div className="p-5 sm:p-6">

        {/* Row 1: icon + number + tag */}
        <div className="flex items-start justify-between gap-3">
          {/* Large icon box */}
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-3xl transition-all duration-300 group-hover:border-ecell/30 group-hover:bg-ecell/10 group-hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]">
            {event.icon}
          </div>

          <div className="flex flex-1 flex-col items-end gap-1.5">
            {/* sequential number */}
            <span className="font-mono text-xs font-bold tracking-[0.2em] text-white/20">
              {String(index + 1).padStart(2, "0")}
            </span>
            {/* tag pill */}
            <span className="rounded-full border border-ecell/25 bg-ecell/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.18em] text-ecell-light">
              {event.tag}
            </span>
          </div>
        </div>

        {/* Row 2: event name */}
        <h4 className="mt-4 text-xl font-extrabold leading-snug text-white transition-colors duration-200 group-hover:text-ecell-light sm:text-2xl">
          {event.name}
        </h4>

        {/* Row 3: description — always visible, high contrast */}
        <p className="mt-3 text-sm leading-[1.75] text-white/80 sm:text-[15px]">
          {event.description}
        </p>

        {/* Row 4: CTA */}
        {event.href && (
          <div className="mt-5 flex items-center justify-between">
            <Link
              href={event.href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-lg border border-ecell/30 bg-ecell/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.14em] text-ecell-light transition-all duration-200 hover:border-ecell hover:bg-ecell hover:text-white"
            >
              Explore event
              <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>

            {/* glow dot — purely decorative */}
            <span className="h-2 w-2 rounded-full bg-ecell opacity-0 shadow-[0_0_8px_3px_rgba(59,130,246,0.6)] transition-opacity duration-300 group-hover:opacity-100" />
          </div>
        )}
      </div>

      {/* ── Subtle corner glow ── */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-ecell/5 opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
      />
    </motion.article>
  );
}

/* ─────────────────────────────────────────────────────────────────
   DAY PILLAR
───────────────────────────────────────────────────────────────── */
function DayPillar({ day, dayIndex }: { day: ConsoDay; dayIndex: number }) {
  return (
    <motion.div
      custom={dayIndex}
      variants={sectionIn}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.08 }}
      className="flex flex-col gap-4"
    >
      {/* Day header badge */}
      <div className="flex items-center gap-3">
        <div className="flex flex-col">
          <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-white/35">
            {day.label}
          </span>
          <span className={`text-2xl font-black leading-tight ${day.color}`}>
            {day.date}
          </span>
        </div>
        <div className="ml-2 h-px flex-1 bg-gradient-to-r from-ecell/30 to-transparent" />
        <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/25">
          {day.events.length} events
        </span>
      </div>

      {/* Event cards */}
      <div className="flex flex-col gap-4">
        {day.events.map((event, i) => (
          <EventCard key={event.name} event={event} index={i} dayIndex={dayIndex} />
        ))}
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────────────────────────
   SECTION
───────────────────────────────────────────────────────────────── */
export default function ConsoEvents() {
  const totalEvents = consoSchedule.reduce((n, d) => n + d.events.length, 0);

  return (
    <section
      id="conso-events"
      aria-labelledby="conso-events-title"
      className="scroll-mt-20 bg-black py-16 sm:py-24"
    >
      <SectionBackground variant="particles">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

          {/* ── Header ── */}
          <SectionHeader
            category="Consortium '27 · 5–7 February"
            title="Summit Events"
          />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
            className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Three days of pitches, investor meetings, founder talks and market
            simulations — built for students who want to{" "}
            <em className="not-italic text-ecell-light">do</em>, not just listen.
          </motion.p>

          {/* ── Stats strip ── */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-6 sm:gap-10"
          >
            {[
              { label: "Days", value: "3" },
              { label: "Events", value: `${totalEvents}` },
              { label: "Edition", value: "19th" },
            ].map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-0.5">
                <span className="text-3xl font-black text-white sm:text-4xl">{s.value}</span>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/35">{s.label}</span>
              </div>
            ))}
          </motion.div>

          {/* ── Divider ── */}
          <div className="mt-10 h-px w-full bg-gradient-to-r from-transparent via-ecell/25 to-transparent" />

          {/* ── 3-column day grid ── */}
          <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6 xl:gap-8">
            {consoSchedule.map((day, i) => (
              <DayPillar key={day.date} day={day} dayIndex={i} />
            ))}
          </div>

          {/* ── Footnote ── */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-10 text-center text-xs text-white/30"
          >
            Schedule is tentative — session times and venues to be confirmed.{" "}
            <Link
              href="https://consortium.ecellvnit.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ecell-light/50 underline underline-offset-2 transition-colors hover:text-ecell-light"
            >
              Check Consortium for updates.
            </Link>
          </motion.p>

        </div>
      </SectionBackground>
    </section>
  );
}
