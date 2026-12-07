"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MotionConfig, motion } from "framer-motion";
import Footer from "@/components/Footer";
import { speakersData } from "@/data/speakers";
import styles from "./home.module.css";

const aboutPoints = [
  { number: "01", title: "Try an idea", description: "Bring a thought to a workshop or competition and see where it can go." },
  { number: "02", title: "Learn from founders", description: "Meet people who have built companies and hear how they got started." },
  { number: "03", title: "Build together", description: "Work with other students, test your thinking, and learn by doing." },
];

const navItems = [
  { label: "About", href: "#about" },
  { label: "Events", href: "#events" },
  { label: "Speakers", href: "#speakers" },
];

function scrollToSection(id: string) {
  const section = document.getElementById(id);
  if (!section) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

function handleHeroScroll(event: React.MouseEvent<HTMLAnchorElement>) {
  event.preventDefault();
  scrollToSection("about");
}

function HomeNavigation() {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleSectionLink = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    setMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <nav aria-label="Main navigation" className={styles.navigation}>
      <Link href="/" aria-label="E-Cell VNIT home" className="shrink-0">
        <Image src="/assets/ecell-logo.webp" alt="E-Cell VNIT" width={64} height={64} priority className="h-11 w-11 object-contain brightness-0 invert sm:h-14 sm:w-14" />
      </Link>
      <div className="hidden items-center gap-8 md:flex">
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={(event) => handleSectionLink(event, item.href.slice(1))} className="inline-flex min-h-11 items-center text-xs font-semibold uppercase tracking-[0.16em] text-white/80 transition-colors hover:text-ecell-light">
            {item.label}
          </a>
        ))}
        <Link href="/team" className="inline-flex min-h-11 items-center text-xs font-semibold uppercase tracking-[0.16em] text-white/80 transition-colors hover:text-ecell-light">Team</Link>
      </div>
      <button type="button" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="home-mobile-menu" onClick={() => setMenuOpen((open) => !open)} className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 text-white transition-colors hover:bg-white/10 md:hidden">
        <span className="sr-only">Menu</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
          {menuOpen ? <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" /> : <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />}
        </svg>
      </button>
      {menuOpen && (
        <div id="home-mobile-menu" className={styles.mobileMenu}>
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={(event) => handleSectionLink(event, item.href.slice(1))} className="flex min-h-11 items-center justify-center text-sm font-semibold uppercase tracking-[0.16em] text-white/85">{item.label}</a>
          ))}
          <Link href="/team" onClick={() => setMenuOpen(false)} className="flex min-h-11 items-center justify-center text-sm font-semibold uppercase tracking-[0.16em] text-white/85">Team</Link>
        </div>
      )}
    </nav>
  );
}

const sectionHeading = "text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl";

export default function HomePage() {
  return (
    <MotionConfig reducedMotion="user">
      <main className={`${styles.homePage} w-full overflow-hidden bg-[#020617] text-white`}>
        <section id="home" aria-labelledby="home-title" className={styles.hero}>
          <Image src="/assets/BackgroundImage1.webp" alt="Tall glass buildings rising above the city" fill priority sizes="100vw" className={styles.heroImage} />
          <div className={styles.heroOverlay} aria-hidden="true" />
          <HomeNavigation />
          <div className={`${styles.heroContent} mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12`}>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, ease: "easeOut" }} className="max-w-3xl">
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.2em] text-ecell-light sm:text-sm">Entrepreneurship Cell · VNIT Nagpur</p>
              <h1 id="home-title" className="text-5xl font-bold leading-[0.98] tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">E-Cell VNIT</h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg md:text-xl">Discover how students at VNIT explore startup ideas, meet founders and learn by doing.</p>
              <a href="#about" onClick={handleHeroScroll} className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-ecell px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ecell-deep focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ecell-light">Explore our work <span aria-hidden="true">↓</span></a>
            </motion.div>
          </div>
          <a href="#about" onClick={handleHeroScroll} className={`${styles.scrollCue} hidden min-h-11 items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-white/70 transition-colors hover:text-white lg:flex`}>Scroll to explore <span aria-hidden="true">↓</span></a>
        </section>

        <section id="about" aria-labelledby="about-title" className="scroll-mt-20 bg-[#020617] py-16 sm:py-24 md:py-28">
          <div className="mx-auto w-full max-w-6xl px-5 sm:px-8 lg:px-12">
            <motion.div initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.45, ease: "easeOut" }}>
              <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-ecell-light">Who we are</p>
              <h2 id="about-title" className={`${sectionHeading} text-center`}>About E-Cell</h2>
              <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-relaxed text-white/75 sm:text-lg">E-Cell VNIT is a student club where you can explore business ideas, learn from founders, and try building something with others.</p>
            </motion.div>
            <div className="mt-10 grid gap-4 md:mt-14 md:grid-cols-3 md:gap-5">
              {aboutPoints.map((point, index) => (
                <motion.article key={point.number} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.08, ease: "easeOut" }} className="rounded-2xl border border-white/10 bg-[#061024] p-6 transition-transform duration-300 hover:-translate-y-1 sm:p-7">
                  <p className="text-xs font-bold tracking-[0.18em] text-ecell-light">{point.number}</p>
                  <h3 className="mt-3 text-xl font-semibold text-white">{point.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-white/70">{point.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="events" aria-labelledby="events-title" className="scroll-mt-20 bg-[#020617] py-16 sm:py-24 md:py-28">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ecell-light">Consortium &apos;27 · 5–7 February</p>
              <h2 id="events-title" className={sectionHeading}>Events</h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">A few ways to meet founders, test an idea, and see how startups grow.</p>
            </div>
          </div>
        </section>

        <section id="speakers" aria-labelledby="speakers-title" className="scroll-mt-20 bg-[#020617] py-16 sm:py-24 md:py-28">
          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
            <div className="text-center">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-ecell-light">People who have visited</p>
              <h2 id="speakers-title" className={sectionHeading}>Previous Speakers</h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">Meet some of the founders, leaders, and guests who have shared their experience with VNIT students.</p>
            </div>
            <div className="mt-10 grid grid-cols-1 gap-4 sm:mt-14 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
              {speakersData.map((speaker, index) => (
                <motion.article key={speaker.name} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.4, delay: (index % 3) * 0.06, ease: "easeOut" }} className="group flex min-h-28 items-center gap-4 rounded-2xl border border-white/10 bg-[#061024] p-4 transition-transform duration-300 hover:-translate-y-1 sm:gap-5 sm:p-5">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#091632] sm:h-24 sm:w-24">
                    <Image src={speaker.image} alt={`Portrait of ${speaker.name}`} fill sizes="96px" loading="lazy" className="object-cover object-top transition-transform duration-300 group-hover:scale-105" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-base font-bold leading-snug text-white sm:text-lg">{speaker.name}</h3>
                    <p className="mt-1.5 text-base leading-relaxed text-white/65">{speaker.designation}</p>
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-ecell-light">{speaker.event}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>
        <Footer />
      </main>
    </MotionConfig>
  );
}
