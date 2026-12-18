"use client";

import { useEffect, useRef, useState } from "react";
import { ParticlePortrait } from "@/components/particle-portrait";

const chapters = ["Hero", "Projects", "Experience", "Toolkit", "Services", "About", "Contact"];

const projects = [
  { number: "01", year: "2025", name: "Agency Website", domain: "mughalbusiness.vercel.app", description: "Digital solutions that help businesses grow online, built for real, long-term growth.", tech: ["TypeScript", "React.js", "JavaScript"], gradient: "project-gradient--amber" },
  { number: "02", year: "2025", name: "HomeVista", domain: "ahmedrealestate.vercel.app", description: "Find your perfect place to live: thousands of properties for sale and rent.", tech: ["TypeScript", "React.js", "JavaScript"], gradient: "project-gradient--teal" },
  { number: "03", year: "2026", name: "BawdicSoft", domain: "bawdicsoft.com", description: "AI solutions, blockchain platforms and scalable software products, from MVPs to SaaS.", tech: ["Next.js", "TypeScript", "React", "Tailwind"], gradient: "project-gradient--blue" },
  { number: "04", year: "2026", name: "TechOutLet", domain: "techoutlet.uk", description: "Laptop repair and a trusted electronics store on Tottenham Court Road.", tech: ["Next.js", "React", "Tailwind", "TypeScript"], gradient: "project-gradient--violet" },
  { number: "05", year: "2026", name: "HashFor", domain: "hashfor.com", description: "Audits every signal AI checks about a business and fixes what's broken, so AI recommends it.", tech: ["TypeScript", "React.js", "JavaScript"], gradient: "project-gradient--coral" },
  { number: "06", year: "2026", name: "Portfolio Website", domain: "portfolio-ahmed-umber.vercel.app", description: "The earlier version of my portfolio: modern, responsive and user-friendly.", tech: ["TypeScript", "React.js", "JavaScript"], gradient: "project-gradient--mint" },
];

const experiences = [
  { number: "01", role: "Junior Full Stack Developer", company: "BawdicSoft", period: "Present", type: "Full-time", summary: "Building and improving product features across frontend and backend, turning requirements into reliable user experiences.", bullets: ["responsive user-facing features and reusable UI components", "backend APIs, data integrations and ongoing product improvements"] },
  { number: "02", role: "Backend Developer Intern", company: "Teyzix Core", period: "Internship", type: "Internship", summary: "Hands-on backend work on server-side features, and how APIs and application data fit together.", bullets: ["building and testing backend endpoints and application logic", "databases, request validation and troubleshooting with the team"] },
  { number: "03", role: "MERN Stack Developer", company: "Coderatory", period: "Full-stack development", type: "Full-stack development", summary: "MongoDB, Express, React and Node.js, connecting polished interfaces with backend services.", bullets: ["responsive React interfaces integrated with REST APIs", "Node.js and Express services backed by MongoDB"] },
];

const toolkitRows = [
  ["Node.js", "Express", "REST APIs", "Prisma", "JWT / RBAC", "Swagger"],
  ["PostgreSQL", "MongoDB", "Supabase", "TypeScript", "JavaScript", "Python", "SQL"],
  ["React", "Tailwind CSS", "OpenCV", "YOLOv8", "TensorFlow.js", "LLM APIs", "Figma", "Web3"],
];

const services = [
  { number: "01", title: "Full Stack Development", description: "From a clear product idea to a polished, dependable web application.", tech: "Next.js, React, Node.js" },
  { number: "02", title: "Backend & API Development", description: "Reliable server-side systems, APIs and data flows built to scale.", tech: "Node.js, Express, MongoDB" },
  { number: "03", title: "Frontend & UI Development", description: "Responsive, accessible interfaces with thoughtful motion and detail.", tech: "TypeScript, React, CSS" },
];

const aboutText = "I'm Ahmed, a designer-minded developer who turns complex ideas into simple, useful experiences. I care about how things work, how they feel, and all the small details in between. Clean code, fast and reliable sites, and always learning something new.";

function ThemeToggle({ theme, onToggle }: { theme: "light" | "dark"; onToggle: () => void }) {
  return (
    <button className="theme-toggle" type="button" onClick={onToggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
      <span className="theme-toggle__sun">☀</span>
      <span className="theme-toggle__track"><i /></span>
      <span className="theme-toggle__moon">☾</span>
    </button>
  );
}

export function CinematicPortfolio() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [chapter, setChapter] = useState(0);
  const cursorRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("aam-theme");
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = stored === "light" || stored === "dark" ? stored : systemDark ? "dark" : "light";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("aam-theme", theme);
  }, [theme, mounted]);

  useEffect(() => {
    const chapterNodes = [...document.querySelectorAll<HTMLElement>("[data-chapter]")];
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setChapter(chapterNodes.indexOf(visible.target as HTMLElement));
    }, { rootMargin: "-35% 0px -55%", threshold: [0, .1, .3, .6] });
    chapterNodes.forEach((node) => observer.observe(node));

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      document.documentElement.style.setProperty("--scroll-progress", `${max > 0 ? window.scrollY / max : 0}`);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const cursor = cursorRef.current;
    const moveCursor = (event: PointerEvent) => {
      if (!cursor) return;
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
    };
    const grow = () => cursor?.classList.add("is-hovering");
    const shrink = () => cursor?.classList.remove("is-hovering");
    window.addEventListener("pointermove", moveCursor, { passive: true });
    document.querySelectorAll("a, button").forEach((node) => {
      node.addEventListener("pointerenter", grow);
      node.addEventListener("pointerleave", shrink);
    });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", moveCursor);
      document.querySelectorAll("a, button").forEach((node) => {
        node.removeEventListener("pointerenter", grow);
        node.removeEventListener("pointerleave", shrink);
      });
    };
  }, []);

  useEffect(() => {
    const projectsSection = document.querySelector<HTMLElement>("#projects");
    const row = document.querySelector<HTMLElement>(".project-row");
    if (!projectsSection || !row) return;
    const update = () => {
      const rect = projectsSection.getBoundingClientRect();
      const travel = projectsSection.offsetHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, -rect.top / travel));
      row.style.transform = `translate3d(calc(${progress * -78}vw + ${progress * 120}px), 0, 0)`;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const section = document.querySelector<HTMLElement>("#about");
    const words = [...document.querySelectorAll<HTMLElement>(".about-word")];
    if (!section || !words.length) return;
    const update = () => {
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      const active = Math.floor(progress * words.length);
      words.forEach((word, index) => word.classList.toggle("is-lit", index <= active));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <div ref={cursorRef} className="custom-cursor" aria-hidden="true" />
      <ParticlePortrait />
      <header className="top-nav">
        <a className="nav-logo" href="#hero" aria-label="Ahmed Ali Mughal, back to top">AAM</a>
        <span className="nav-chapter" aria-live="polite">{String(chapter + 1).padStart(2, "0")} / 07 · {chapters[chapter]}</span>
        <div className="nav-actions">
          <ThemeToggle theme={theme} onToggle={() => setTheme((current) => current === "dark" ? "light" : "dark")} />
          <a className="talk-button" href="mailto:mughalahmedali692@gmail.com?subject=Let%27s%20work%20together">Let&apos;s talk <span>↗</span></a>
        </div>
      </header>

      <main>
        <section className="hero chapter" id="hero" data-chapter>
          <div className="hero-copy glass-panel">
            <p className="eyebrow">Full Stack · MERN Developer · Karachi</p>
            <h1><span>Ahmed</span><span>Ali Mughal</span></h1>
            <p className="hero-lead">I build modern, responsive, user-friendly web experiences, and turn ideas into products that are fast, reliable and a pleasure to use.</p>
            <div className="hero-actions">
              <a className="primary-button" href="#projects">Explore my work <span>↓</span></a>
              <a className="secondary-button" href="#about">A little about me <span>↘</span></a>
            </div>
          </div>
          <div className="hero-spacer" aria-hidden="true" />
        </section>

        <section className="projects chapter" id="projects" data-chapter>
          <div className="projects-sticky">
            <div className="section-heading">
              <p className="section-index">02 / 07 · Selected work</p>
              <h2>Projects I&apos;ve built<span>.</span></h2>
            </div>
            <div className="project-row">
              {projects.map((project) => (
                <article className="project-card glass-panel" key={project.name}>
                  <div className="browser-bar"><i /><i /><i /><span>{project.domain}</span></div>
                  <div className={`project-thumbnail ${project.gradient}`}><span>{project.name}</span></div>
                  <div className="project-meta"><span>{project.number} / 06</span><span>{project.year}</span></div>
                  <h3><a href={`https://${project.domain}`} target="_blank" rel="noreferrer">{project.name} ↗</a></h3>
                  <p>{project.description}</p>
                  <div className="tech-tags">{project.tech.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <a className="project-link" href={`https://${project.domain}`} target="_blank" rel="noreferrer">Visit project <span>↗</span></a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="experience chapter" id="experience" data-chapter>
          <div className="section-heading">
            <p className="section-index">03 / 07 · Experience</p>
            <h2>Where I&apos;ve worked<span>.</span></h2>
          </div>
          <div className="experience-list">
            {experiences.map((item) => (
              <article className="experience-entry glass-panel" key={item.company}>
                <span className="experience-number">{item.number}</span>
                <div className="experience-main">
                  <p className="experience-period">{item.period} · {item.type}</p>
                  <h3>{item.role}</h3>
                  <h4>{item.company}</h4>
                  <p>{item.summary}</p>
                  <ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="toolkit chapter" id="toolkit" data-chapter>
          <div className="section-heading">
            <p className="section-index">04 / 07 · Toolkit</p>
            <h2>Good work takes a good mix<span>.</span></h2>
          </div>
          <div className="marquee-wrap" aria-label="Technology toolkit">
            {toolkitRows.map((row, index) => (
              <div className={`marquee-row marquee-row--${index + 1}`} key={row.join("-")}>
                <div className="marquee-track">
                  {[...row, ...row].map((word, wordIndex) => <span className={wordIndex % 2 === index % 2 ? "outlined" : ""} key={`${word}-${wordIndex}`}>{word}</span>)}
                </div>
              </div>
            ))}
          </div>
          <div className="toolkit-notes">
            <article><span>01</span><h3>Backend &amp; APIs</h3><p>Reliable systems, structured data and integrations.</p></article>
            <article><span>02</span><h3>Data</h3><p>Clear schemas, useful queries and dependable pipelines.</p></article>
            <article><span>03</span><h3>Frontend / AI / Design</h3><p>Polished interfaces, useful intelligence and thoughtful details.</p></article>
          </div>
        </section>

        <section className="services chapter" id="services" data-chapter>
          <div className="section-heading">
            <p className="section-index">05 / 07 · Services</p>
            <h2>Services<span>.</span></h2>
          </div>
          <div className="service-list">
            {services.map((service) => (
              <article className="service-row glass-panel" key={service.number}>
                <span className="service-number">{service.number}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-tech">{service.tech}</span>
                <a href={`mailto:mughalahmedali692@gmail.com?subject=${encodeURIComponent(`Inquiry: ${service.title}`)}`}>Email me about this <span>→</span></a>
              </article>
            ))}
          </div>
        </section>

        <section className="about chapter" id="about" data-chapter>
          <div className="section-heading">
            <p className="section-index">06 / 07 · A little about me</p>
            <h2>About<span>.</span></h2>
          </div>
          <p className="about-paragraph">{aboutText.split(" ").map((word, index) => <span className="about-word" key={`${word}-${index}`}>{word} </span>)}</p>
          <div className="about-card glass-panel">
            <article>
              <p className="card-kicker">Education</p>
              <h3>BS Computer Science</h3>
              <p>Dawood University of Engineering &amp; Technology, Karachi</p>
              <span>2022–2026</span>
            </article>
            <article>
              <p className="card-kicker">Certifications</p>
              <ul>
                <li>Google Prompting Essentials</li>
                <li>Google AI Essentials</li>
                <li>Use AI as a Creative or Expert Partner</li>
                <li>Speed Up Data Analysis and Presentation Building</li>
              </ul>
            </article>
          </div>
        </section>

        <section className="contact chapter" id="contact" data-chapter>
          <div className="contact-inner glass-panel">
            <p className="section-index">07 / 07 · Contact</p>
            <h2>Got a good idea?<br />Let&apos;s make it real<span>.</span></h2>
            <a className="contact-email" href="mailto:mughalahmedali692@gmail.com">mughalahmedali692@gmail.com <span>↗</span></a>
            <div className="contact-details">
              <a href="tel:+923712561852">+92 371 256 1852</a>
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
