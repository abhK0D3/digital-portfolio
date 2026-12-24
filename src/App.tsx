import { useEffect, useState, type ReactNode } from "react";
import {
  education,
  email,
  experience,
  links,
  projects,
  skills,
  type Entry,
} from "./content";

const nav = [
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

// Education has no nav link, so nothing is marked while it's in view.
const sectionIds = ["skills", "experience", "projects", "education", "contact"];

// Which section is under the header right now, so the nav can mark it.
function useCurrentSection() {
  const [current, setCurrent] = useState("");

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let found = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) found = id;
      }
      setCurrent(atBottom ? "contact" : found);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return current;
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}

function Section({
  id,
  label,
  dark,
  children,
}: {
  id: string;
  label: string;
  dark?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={dark ? "section dark" : "section"}>
      <div className="container section-grid">
        <h2 className="label">{label}</h2>
        <div>{children}</div>
      </div>
    </section>
  );
}

function Cards({ entries, two }: { entries: Entry[]; two?: boolean }) {
  return (
    <ul className={two ? "cards two" : "cards"}>
      {entries.map((entry) => (
        <li key={entry.title} className={entry.wide ? "card wide" : "card"}>
          <div className="card-head">
            <h3>{entry.title}</h3>
            <span className="card-dates">{entry.dates}</span>
          </div>
          {entry.detail && <p className="card-detail">{entry.detail}</p>}
          {entry.summary && <p className="card-summary">{entry.summary}</p>}
          {entry.url && (
            <p className="card-link">
              <ExternalLink href={entry.url}>
                {entry.linkLabel ?? "View"} ↗
              </ExternalLink>
            </p>
          )}
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  const current = useCurrentSection();

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="wordmark">
            Abhiyan Sapkota
          </a>
          <nav aria-label="Sections">
            {nav.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={current === id ? "true" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <a href="/resume.pdf" className="button header-button">
            Resume
          </a>
        </div>
      </header>

      <main id="top">
        <div className="container hero">
          <div>
            <p className="eyebrow">Software engineer · Austin, TX</p>
            <h1>
              Abhiyan
              <br />
              Sapkota
            </h1>
          </div>
          <div className="hero-side">
            <p className="lead">
              I'm an AI engineer at Novus Group AI, where I build software that
              takes jewelers from a client conversation to a CAD model. Before
              that I worked on multiplayer game backends, hotel booking apps
              and an Android app for schools in Nepal.
            </p>
            <div className="link-row">
              {links.map((link) => (
                <ExternalLink key={link.label} href={link.href}>
                  {link.label}
                </ExternalLink>
              ))}
            </div>
          </div>
        </div>

        <Section id="skills" label="Skills" dark>
          <ul className="cards two">
            {skills.map((group) => (
              <li key={group.title} className="card skill">
                <h3>{group.title}</h3>
                <p>{group.items}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="experience" label="Experience">
          <Cards entries={experience} />
        </Section>

        <Section id="projects" label="Projects">
          <Cards entries={projects} />
        </Section>

        <Section id="education" label="Education">
          <Cards entries={education} two />
        </Section>

        <Section id="contact" label="Contact" dark>
          <p className="statement">
            Email is the quickest way to reach me.
            <br />
            <a href={`mailto:${email}`}>{email}</a>
          </p>
          <div className="link-row">
            {links.map((link) => (
              <ExternalLink key={link.label} href={link.href}>
                {link.label}
              </ExternalLink>
            ))}
          </div>
        </Section>
      </main>

      <footer className="site-footer dark">
        <div className="container">
          <div className="footer-inner">
            <span>© 2026 Abhiyan Sapkota</span>
            <span>Austin, TX</span>
          </div>
        </div>
      </footer>
    </>
  );
}
