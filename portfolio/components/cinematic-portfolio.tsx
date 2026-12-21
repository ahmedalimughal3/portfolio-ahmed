"use client";

import { useEffect, useState } from "react";
import { SignalTerrain } from "@/components/signal-terrain";

const chapters = ["Overview", "Benchmarks", "Capabilities", "Signal Terrain", "Work", "About", "Contact"];

const metrics = [
  { index: "01", label: "Selected Projects", value: "06+", detail: "Responsive products built across agency, real estate, AI and SaaS." },
  { index: "02", label: "Professional Roles", value: "03", detail: "Hands-on full stack, backend and MERN development experience." },
  { index: "03", label: "Core Technologies", value: "12+", detail: "Modern frontend, backend, data and cloud development tools." },
  { index: "04", label: "Current Focus", value: "2026", detail: "Building useful products with clean systems and thoughtful interfaces." },
];

const capabilities = [
  { number: "01", label: "Full Stack", title: "End-to-End Product Development", text: "Clear interfaces, dependable APIs and scalable data flows designed as one connected system.", tags: "Next.js / React / Node.js" },
  { number: "02", label: "Backend", title: "Reliable APIs & Data Systems", text: "Structured server-side logic, authentication, database design and integrations built for real usage.", tags: "Express / MongoDB / Supabase" },
  { number: "03", label: "Frontend", title: "Responsive Interactive Interfaces", text: "Fast, accessible experiences with intentional motion, clean components and precise details.", tags: "TypeScript / Tailwind / Motion" },
  { number: "04", label: "AI & Automation", title: "Useful Intelligence in Products", text: "Practical AI workflows and data-driven features that improve products without adding friction.", tags: "LLM APIs / TensorFlow / Automation" },
];

const projects = [
  { number: "01", name: "Agency Website", domain: "mughalbusiness.vercel.app", description: "Digital solutions that help businesses grow online.", tech: "TypeScript · React · JavaScript", tone: "amber" },
  { number: "02", name: "HomeVista", domain: "ahmedrealestate.vercel.app", description: "A modern property search experience for buyers and renters.", tech: "TypeScript · React · JavaScript", tone: "teal" },
  { number: "03", name: "BawdicSoft", domain: "bawdicsoft.com", description: "AI, blockchain and scalable software product experiences.", tech: "Next.js · TypeScript · Tailwind", tone: "blue" },
  { number: "04", name: "TechOutLet", domain: "techoutlet.uk", description: "Laptop repair and trusted electronics retail for London customers.", tech: "Next.js · React · TypeScript", tone: "violet" },
  { number: "05", name: "HashFor", domain: "hashfor.com", description: "AI visibility audits that find and fix what businesses are missing.", tech: "React · TypeScript · AI", tone: "coral" },
  { number: "06", name: "Portfolio Website", domain: "portfolio-ahmed-umber.vercel.app", description: "A responsive earlier portfolio focused on modern product storytelling.", tech: "React · JavaScript · CSS", tone: "mint" },
];

const menuItems = [
  { label: "Overview", href: "#overview" },
  { label: "Benchmarks", href: "#benchmarks" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Signal Terrain", href: "#terrain" },
  { label: "Selected Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "#contact" },
];

export function CinematicPortfolio() {
  const [chapter, setChapter] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const nodes = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
    const revealNodes = [...document.querySelectorAll<HTMLElement>("[data-reveal]")];

    const chapterObserver = new IntersectionObserver((entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setChapter(nodes.indexOf(visible.target as HTMLElement));
    }, { rootMargin: "-30% 0px -55%", threshold: [0, .2, .5] });

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    }, { threshold: .12 });

    nodes.forEach((node) => chapterObserver.observe(node));
    revealNodes.forEach((node) => revealObserver.observe(node));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--scroll-progress", `${max > 0 ? window.scrollY / max : 0}`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      chapterObserver.disconnect();
      revealObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.body.style.overflow = menuOpen ? "hidden" : "";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="kinetic-nav">
        <a className="kinetic-logo" href="#overview" aria-label="Ahmed Ali Mughal, back to top">
          <span>A</span>AAM
        </a>
        <span className="kinetic-chapter">{String(chapter + 1).padStart(2, "0")} / 07 · {chapters[chapter]}</span>
        <button
          className={`menu-button ${menuOpen ? "is-open" : ""}`}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <i /><i />
        </button>
      </header>

      <div className={`menu-overlay ${menuOpen ? "is-open" : ""}`} id="site-menu" aria-hidden={!menuOpen}>
        <div className="menu-overlay__inner">
          <p>Navigate / Ahmed Ali Mughal</p>
          <nav aria-label="Main navigation">
            {menuItems.map((item, index) => (
              <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="menu-contact" href="mailto:mughalahmedali692@gmail.com">Start a conversation ↗</a>
        </div>
      </div>

      <main>
        <section className="kinetic-hero chapter" id="overview" data-chapter>
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-kicker" data-reveal>
            <span>AAM / Autonomous Product Development</span>
            <span>Karachi · Pakistan · Available Worldwide</span>
          </div>
          <h1 className="hero-title" aria-label="Full Stack Developer">
            <span className="hero-line hero-line--one">FULL STACK</span>
            <span className="hero-line hero-line--two">DEVELOPER</span>
          </h1>
          <div className="hero-bottom" data-reveal>
            <p>I turn complex ideas into fast, reliable and useful digital products.</p>
            <a href="#capabilities">Explore capabilities <span>↓</span></a>
          </div>
        </section>

        <section className="benchmark-section chapter" id="benchmarks" data-chapter>
          <div className="section-heading" data-reveal>
            <p>Reference Metrics / Portfolio Dataset</p>
            <h2>Operational Benchmarks</h2>
          </div>
          <div className="metric-grid">
            {metrics.map((metric) => (
              <article className="metric-card" data-reveal key={metric.index}>
                <div className="metric-meta"><span>INDEX // {metric.index}</span><span>/</span><span>{metric.label}</span></div>
                <h3>{metric.value}</h3>
                <p>{metric.detail}</p>
                <span className="metric-status">Ready for new work</span>
              </article>
            ))}
          </div>
        </section>

        <div className="kinetic-ticker" aria-label="Core development disciplines">
          <div className="ticker-track">
            <span>FULL STACK DEVELOPMENT /// RESPONSIVE INTERFACES /// RELIABLE APIs /// CLEAN DATA SYSTEMS /// PRACTICAL AI /// </span>
            <span aria-hidden="true">FULL STACK DEVELOPMENT /// RESPONSIVE INTERFACES /// RELIABLE APIs /// CLEAN DATA SYSTEMS /// PRACTICAL AI /// </span>
          </div>
        </div>

        <section className="capabilities-section chapter" id="capabilities" data-chapter>
          <div className="section-heading section-heading--split" data-reveal>
            <div>
              <p>System Modules / Architecture</p>
              <h2>Core Capabilities</h2>
            </div>
            <span>SCROLL DOWN TO PROGRESS →</span>
          </div>
          <div className="capability-list">
            {capabilities.map((item) => (
              <article className="capability-card" data-reveal key={item.number}>
                <div className="capability-top">
                  <span>MODULE // {item.number}</span>
                  <span>{item.label}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <span className="capability-tag">{item.tags}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="terrain-section chapter" id="terrain" data-chapter data-terrain>
          <div className="terrain-copy" data-reveal>
            <p>Volumetric System / Live Terrain</p>
            <h2>SIGNAL TERRAIN</h2>
            <span>Move the cursor to probe the field. Scroll to change the phase.</span>
          </div>
          <SignalTerrain />
        </section>

        <section className="work-section chapter" id="work" data-chapter>
          <div className="section-heading" data-reveal>
            <p>Selected Work / Recent Projects</p>
            <h2>Built for the real world.</h2>
          </div>
          <div className="work-grid">
            {projects.map((project) => (
              <article className={`work-card work-card--${project.tone}`} data-reveal key={project.number}>
                <div className="work-card__visual" aria-hidden="true">
                  <span>{project.number}</span>
                  <i />
                </div>
                <div className="work-card__content">
                  <span className="work-number">PROJECT // {project.number}</span>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <span className="work-tech">{project.tech}</span>
                  <a href={`https://${project.domain}`} target="_blank" rel="noreferrer">Visit project <b>↗</b></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section chapter" id="about" data-chapter>
          <div className="section-heading" data-reveal>
            <p>About / Volume IV</p>
            <h2>THE EXTINCTION OF DIGITAL FRICTION</h2>
          </div>
          <article className="about-copy" data-reveal>
            <p>For too many products, design and engineering still live in separate worlds. Interfaces look polished but the system underneath is fragile. Backend logic works but the experience feels disconnected.</p>
            <blockquote>“The best digital products are not a collection of screens. They are a clear, dependable system from interface to database.”</blockquote>
            <p>I approach development as one connected architecture. Every interaction, API, data model and release decision should support the same goal: a product that feels simple to use and remains reliable as it grows.</p>
            <p>That means clean code, responsive interfaces, careful system design and constant attention to the small details that make software feel effortless.</p>
          </article>
        </section>

        <section className="contact-section chapter" id="contact" data-chapter>
          <div className="contact-inner" data-reveal>
            <p>07 / 07 · Contact</p>
            <h2>GOT A GOOD IDEA?<br />LET&apos;S MAKE IT REAL.</h2>
            <a className="contact-email" href="mailto:mughalahmedali692@gmail.com">mughalahmedali692@gmail.com ↗</a>
            <div className="contact-links">
              <a href="https://www.linkedin.com/in/ahmed-ali-mughal20/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
              <a href="https://github.com/ahmedalimughal3" target="_blank" rel="noreferrer">GitHub ↗</a>
              <a href="https://ahmedalimughal.vercel.app/resume/Ahmed-Ali-CV.pdf" target="_blank" rel="noreferrer">CV ↗</a>
            </div>
          </div>
          <footer>© 2026 Ahmed Ali Mughal · Karachi, Pakistan · Available worldwide</footer>
        </section>
      </main>
    </>
  );
}
