"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import SectionHeader from "./ui/SectionHeader";
import SectionBackground from "./ui/SectionBackground";

interface ConsoEvent {
  id: string;
  name: string;
  tag: string;
  description: string;
  date: string;
  day: string;
  icon: string;
  href: string;
}

const consoEvents: ConsoEvent[] = [
  {
    id: "investors-summit",
    name: "Investors Summit",
    tag: "Funding",
    date: "5 Feb",
    day: "Day 1",
    icon: "/assets/conso-events/investors-summit.svg",
    description:
      "Founders and investors sit down to discuss funding rounds, market opportunities, and what it takes to scale a startup from zero.",
    href: "https://consortium.ecellvnit.org/",
  },
  {
    id: "startup-expo",
    name: "Start-Up Expo",
    tag: "Exhibition",
    date: "5 Feb",
    day: "Day 1",
    icon: "/assets/conso-events/startup-expo.svg",
    description:
      "Student and early-stage startups set up stalls to exhibit their products, talk to real users, and collect live feedback.",
    href: "https://consortium.ecellvnit.org/",
  },
  {
    id: "internship-drive",
    name: "Internship Drive",
    tag: "Careers",
    date: "5 Feb",
    day: "Day 1",
    icon: "/assets/conso-events/internship-drive.svg",
    description:
      "A startup-focused fair where VNIT students connect directly with founding teams looking for motivated interns.",
    href: "https://consortium.ecellvnit.org/",
  },
  {
    id: "wall-street",
    name: "Wall Street",
    tag: "Finance",
    date: "6 Feb",
    day: "Day 2",
    icon: "/assets/conso-events/wall-street.svg",
    description:
      "Build a virtual stock portfolio and compete on returns — learn market mechanics, risk, and decision-making hands-on.",
    href: "https://wallstreet.ecellvnit.org/",
  },
  {
    id: "ipl-auction",
    name: "IPL Auction",
    tag: "Strategy",
    date: "6 Feb",
    day: "Day 2",
    icon: "/assets/conso-events/ipl-auction.svg",
    description:
      "Teams simulate a franchise auction under a fixed budget — negotiation, valuation, and pressure decisions in real time.",
    href: "https://consortium.ecellvnit.org/",
  },
  {
    id: "launchpad-pitches",
    name: "Launchpad Pitches",
    tag: "Pitching",
    date: "6 Feb",
    day: "Day 2",
    icon: "/assets/conso-events/launchpad-pitches.svg",
    description:
      "Selected Launchpad teams pitch their startup ideas to a live panel of mentors and industry experts.",
    href: "https://flagship.ecellvnit.org/",
  },
  {
    id: "founder-talks",
    name: "Founder Talks",
    tag: "Inspiration",
    date: "7 Feb",
    day: "Day 3",
    icon: "/assets/conso-events/founder-talks.svg",
    description:
      "Founders and operators who built from scratch share unfiltered lessons on product, hiring, failure, and growth.",
    href: "https://consortium.ecellvnit.org/",
  },
  {
    id: "startup-conclave",
    name: "Startup Conclave",
    tag: "Ecosystem",
    date: "7 Feb",
    day: "Day 3",
    icon: "/assets/conso-events/startup-conclave.svg",
    description:
      "A curated summit where student entrepreneurs, mentors, and investors discuss trends and emerging opportunities.",
    href: "https://startupconclave.ecellvnit.org/",
  },
];

function FlipCard({ event, index }: { event: ConsoEvent; index: number }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: none)");
    setIsTouch(mq.matches);
    const h = (e: MediaQueryListEvent) => setIsTouch(e.matches);
    mq.addEventListener("change", h);
    return () => mq.removeEventListener("change", h);
  }, []);

  const dayAccent =
    event.day === "Day 1"
      ? "text-ecell-light"
      : event.day === "Day 2"
      ? "text-ecell"
      : "text-ecell-light";

  return (
    <motion.div
      initial={{ opacity: 0, y: 32, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.55,
        delay: (index % 4) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      <div
        role="button"
        tabIndex={0}
        aria-label={`${event.name} — ${isTouch ? "tap" : "hover"} to see details`}
        aria-pressed={isFlipped}
        onClick={() => isTouch && setIsFlipped((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsFlipped((v) => !v);
          }
        }}
        className="flip-scene h-[280px] w-full cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-ecell focus-visible:ring-offset-2 focus-visible:ring-offset-black"
      >
        <div className={`flip-inner ${isFlipped ? "is-flipped" : ""}`}>

          {/* ══ FRONT ══ */}
          <div
            aria-hidden={isFlipped}
            className="flip-front flex flex-col items-center justify-between border border-ecell/20 bg-black p-5"
          >
            <div className="flex w-full items-center justify-between">
              <span className={`text-[10px] font-black uppercase tracking-[0.22em] ${dayAccent}`}>
                {event.day}
              </span>
              <span className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.14em] text-white/70">
                {event.date}
              </span>
            </div>

            <div className="relative mt-2 h-[72px] w-[72px]">
              <Image
                src={event.icon}
                alt={`${event.name} icon`}
                fill
                sizes="72px"
                className="object-contain drop-shadow-[0_0_16px_rgba(37,99,235,0.7)]"
              />
            </div>

            <div className="mt-2 flex flex-col items-center gap-1.5 text-center">
              <h4 className="text-lg font-extrabold uppercase leading-tight tracking-wide text-white">
                {event.name}
              </h4>
              <span className="rounded-full border border-ecell/40 bg-ecell/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.16em] text-white">
                {event.tag}
              </span>
            </div>

            <p className="mt-3 select-none text-[10px] font-semibold uppercase tracking-[0.2em] text-white/30">
              <span className="touch-hint hidden">Tap to explore</span>
              <span className="hover-hint">Hover to explore</span>
            </p>

            <div aria-hidden className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-ecell-deep/20 blur-2xl" />
            <div aria-hidden className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl bg-gradient-to-r from-ecell-deep via-ecell to-transparent opacity-60" />
          </div>

          {/* ══ BACK ══ */}
          <div
            aria-hidden={!isFlipped}
            className="flip-back flex flex-col justify-between border border-ecell/30 bg-black p-5"
          >
            <div className="flex items-center gap-3">
              <div className="relative h-9 w-9 shrink-0">
                <Image src={event.icon} alt="" fill sizes="36px" className="object-contain opacity-60" />
              </div>
              <div>
                <p className={`text-[10px] font-black uppercase tracking-[0.2em] ${dayAccent}`}>
                  {event.day} · {event.date}
                </p>
                <h4 className="text-base font-extrabold uppercase leading-tight text-white">
                  {event.name}
                </h4>
              </div>
            </div>

            <div className="my-3 h-px w-full bg-gradient-to-r from-ecell/20 to-transparent" />

            <p className="flex-1 text-sm leading-[1.85] text-white/90">
              {event.description}
            </p>

            <Link
              href={event.href}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={isFlipped ? 0 : -1}
              onClick={(e) => e.stopPropagation()}
              className="mt-4 inline-flex min-h-[2.75rem] w-full items-center justify-center gap-2 rounded-xl bg-ecell px-4 py-2.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-colors duration-200 hover:bg-ecell-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ecell-light"
            >
              Know more
              <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8h10M9 4l4 4-4 4" />
              </svg>
            </Link>

            <div aria-hidden className="pointer-events-none absolute -bottom-6 -left-6 h-28 w-28 rounded-full bg-ecell-deep/25 blur-2xl" />
          </div>

        </div>
      </div>
    </motion.div>
  );
}

function DayLabel({ day, date, count }: { day: string; date: string; count: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="col-span-full flex items-center gap-4"
    >
      <div>
        <p className="text-[10px] font-black uppercase tracking-[0.24em] text-white/30">{day}</p>
        <p className="text-xl font-black text-ecell-light leading-tight">{date}</p>
      </div>
      <div className="h-px flex-1 bg-gradient-to-r from-ecell/30 to-transparent" />
      <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/20">
        {count} event{count !== 1 ? "s" : ""}
      </span>
    </motion.div>
  );
}

export default function ConsoEvents() {
  const days = ["Day 1", "Day 2", "Day 3"] as const;
  const byDay = days.map((d) => ({
    day: d,
    date: consoEvents.find((e) => e.day === d)!.date,
    events: consoEvents.filter((e) => e.day === d),
  }));

  return (
    <section
      id="conso-events"
      aria-labelledby="conso-events-title"
      className="scroll-mt-20 bg-black py-16 sm:py-24"
    >
      <SectionBackground variant="particles">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">

          <SectionHeader category="Consortium '27 · 5–7 February" title="Summit Events" />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.42, delay: 0.1, ease: "easeOut" }}
            className="mx-auto mt-5 max-w-2xl text-center text-base leading-relaxed text-white/65 sm:text-lg"
          >
            Three days of pitches, investor meetings, founder talks and market
            simulations.{" "}
            <span className="text-ecell-light">Hover a card to see what happens inside.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.38, delay: 0.18 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-8 sm:gap-14"
          >
            {[
              { v: "3", l: "Days" },
              { v: `${consoEvents.length}`, l: "Events" },
              { v: "19th", l: "Edition" },
            ].map((s) => (
              <div key={s.l} className="flex flex-col items-center">
                <span className="text-3xl font-black text-white">{s.v}</span>
                <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-white/30">{s.l}</span>
              </div>
            ))}
          </motion.div>

          <div className="mt-8 h-px w-full bg-gradient-to-r from-transparent via-ecell/20 to-transparent" />

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {byDay.map(({ day, date, events }) => (
              <>
                <DayLabel key={`label-${day}`} day={day} date={date} count={events.length} />
                {events.map((event, i) => (
                  <FlipCard key={event.id} event={event} index={i} />
                ))}
              </>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 text-center text-xs text-white/25"
          >
            Schedule is tentative — times and venues to be confirmed.{" "}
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
