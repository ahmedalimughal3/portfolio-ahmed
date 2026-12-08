"use client";

import { Icon } from "@/components/icon";
import { SectionReveal } from "@/components/section-reveal";
import type { ExperienceItem, Project } from "@/lib/portfolio";

const skillGroups = [
  {
    label: "Backend & APIs",
    tools: ["Node.js", "Express.js", "REST APIs", "Prisma", "JWT / RBAC", "Swagger"],
  },
  {
    label: "Data & languages",
    tools: ["PostgreSQL", "MongoDB", "Supabase", "TypeScript", "JavaScript", "Python", "SQL"],
  },
  {
    label: "Frontend & applied AI",
    tools: ["React", "Tailwind CSS", "OpenCV", "YOLOv8", "TensorFlow.js", "LLM APIs"],
  },
];

const certifications = [
  "Google Prompting Essentials",
  "Google AI Essentials",
  "Use AI as a Creative or Expert Partner",
  "Speed Up Data Analysis and Presentation Building",
];

export function ResumeSection({
  experience,
  projects,
}: {
  experience: ExperienceItem[];
  projects: Project[];
}) {
  return (
    <section
      className="resume-section page-section"
      id="resume"
      aria-labelledby="resume-title"
    >
      <SectionReveal className="resume-heading">
        <div>
          <span className="section-kicker">PROFILE / SELECTED DETAILS</span>
          <h2 id="resume-title">A closer look<span>.</span></h2>
        </div>
        <p>
          The short version, with the work and details behind it. Built to read
          right here; ready to take with you, too.
        </p>
      </SectionReveal>

      <div className="resume-dossier">
        <aside className="resume-profile">
          <div className="resume-profile-topline">
            <span>PERSONAL FILE</span>
            <span>NO. 001</span>
          </div>
          <div className="resume-monogram" aria-hidden="true">AA</div>
          <span className="resume-role-label">BACKEND DEVELOPER</span>
          <h3 id="resume-name">Ahmed<br /><span>Ali.</span></h3>
          <p className="resume-summary">
            Backend-focused developer building reliable REST APIs and full-stack
            applications. I care about secure authentication, thoughtful data
            design, and services that are easy to understand and maintain.
          </p>

          <div className="resume-profile-rule" />
          <span className="resume-profile-label">FIND ME</span>
          <a href="mailto:mughalahmedali692@gmail.com">
            mughalahmedali692@gmail.com <span aria-hidden="true">↗</span>
          </a>
          <a href="tel:+923712561852">+92 371 256 1852</a>
          <a
            href="https://www.linkedin.com/in/ahmed-ali-mughal20/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a
            href="https://github.com/ahmedalimughal3"
            target="_blank"
            rel="noreferrer"
          >
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <div className="resume-profile-footer">
            <span>KARACHI, PAKISTAN</span>
            <span>OPEN TO WHAT&apos;S NEXT <i /></span>
          </div>
        </aside>

        <div className="resume-document">
          <header className="resume-document-header">
            <div>
              <span className="resume-document-kicker">CURRICULUM VITAE</span>
              <h3>Building things<br />that work.</h3>
            </div>
            <button
              className="resume-download"
              onClick={() => window.print()}
              type="button"
            >
              <span>SAVE DESIGNED CV AS PDF</span>
              <Icon name="arrow" />
            </button>
          </header>

          <section className="resume-block" aria-labelledby="resume-experience">
            <div className="resume-block-heading">
              <span>01</span>
              <h4 id="resume-experience">Experience</h4>
            </div>
            {experience.length ? (
              <div className="resume-timeline">
                {experience.map((item, index) => (
                  <article className="resume-job" key={`${item.company}-${index}`}>
                    <span className="resume-job-index">{String(index + 1).padStart(2, "0")}</span>
                    <div className="resume-job-content">
                      <div className="resume-job-meta">
                        <span>{item.period}</span>
                        <span>{item.location}</span>
                      </div>
                      <h5>{item.role}</h5>
                      <p className="resume-company">{item.company}</p>
                      <p className="resume-job-summary">{item.summary}</p>
                      <ul>
                        {item.highlights.map((highlight) => (
                          <li key={highlight}>{highlight}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="resume-empty">Experience details are being updated.</p>
            )}
          </section>

          <section className="resume-block" aria-labelledby="resume-projects">
            <div className="resume-block-heading">
              <span>02</span>
              <h4 id="resume-projects">Selected projects</h4>
            </div>
            {projects.length ? (
              <div className="resume-project-grid">
                {projects.map((project) => (
                  <article className="resume-project" key={project.name}>
                    <div className="resume-project-topline">
                      <span>{project.category}</span>
                      <span>{project.year}</span>
                    </div>
                    <h5>{project.name}</h5>
                    <p>{project.description}</p>
                    <span className="resume-project-tools">{project.tags.join(" · ")}</span>
                  </article>
                ))}
              </div>
            ) : (
              <p className="resume-empty">Projects are being updated.</p>
            )}
          </section>

          <section className="resume-block" aria-labelledby="resume-toolkit">
            <div className="resume-block-heading">
              <span>03</span>
              <h4 id="resume-toolkit">My toolkit</h4>
            </div>
            <div className="resume-skill-groups">
              {skillGroups.map((group) => (
                <div className="resume-skill-group" key={group.label}>
                  <h5>{group.label}</h5>
                  <ul>
                    {group.tools.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="resume-bottom-grid">
            <div className="resume-block resume-education" aria-labelledby="resume-education">
              <div className="resume-block-heading">
                <span>04</span>
                <h4 id="resume-education">Education</h4>
              </div>
              <h5>BS Computer Science</h5>
              <p>Dawood University of Engineering &amp; Technology</p>
              <span>2022—2026 · Karachi</span>
            </div>
            <div className="resume-block resume-certifications" aria-labelledby="resume-certifications">
              <div className="resume-block-heading">
                <span>05</span>
                <h4 id="resume-certifications">Certifications</h4>
              </div>
              <ul>
                {certifications.map((certification) => (
                  <li key={certification}>{certification}<span>Google</span></li>
                ))}
              </ul>
            </div>
          </section>

          <footer className="resume-document-footer">
            <span>AHMED ALI <i>·</i> BACKEND DEVELOPER</span>
            <a href="/resume/Ahmed-Ali-CV.pdf" download="Ahmed-Ali-CV-original.pdf">
              DOWNLOAD ORIGINAL PDF <span aria-hidden="true">↓</span>
            </a>
          </footer>
        </div>
      </div>
    </section>
  );
}
