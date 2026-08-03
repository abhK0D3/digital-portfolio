import React from "react";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { CONTACT_CONFIG } from "../data/contact";

export const Hero: React.FC = () => {
  return (
    <section id="about" className="py-16 md:py-24 border-b border-[var(--border-main)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="space-y-6 max-w-3xl">
          {/* Status & Location badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-secondary)]">
            <span className="w-2 h-2 rounded-full bg-[var(--accent-teal)] animate-pulse"></span>
            <MapPin className="w-3 h-3 text-[var(--accent-teal)]" />
            <span>{CONTACT_CONFIG.location} &bull; Open for SDE Opportunities</span>
          </div>

          {/* Main Title */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[var(--text-primary)] leading-tight">
            Software Engineer building <span className="text-[var(--accent-teal)]">full-stack applications</span> &amp; pragmatic web systems.
          </h1>

          {/* Short Bio highlighting core stack */}
          <p className="text-base sm:text-lg text-[var(--text-secondary)] leading-relaxed">
            Hi, I&apos;m <strong className="text-[var(--text-primary)] font-semibold">{CONTACT_CONFIG.name}</strong>. I specialize in engineering functional, reliable web applications and distributed backends. My core stack centers on{" "}
            <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)]">Python / FastAPI</span>,{" "}
            <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)]">React</span>,{" "}
            <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)]">TypeScript</span>,{" "}
            <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)]">PostgreSQL</span>, and{" "}
            <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)]">Linux environments</span>.
          </p>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="flex items-center gap-2 text-sm font-medium px-4 py-2.5 rounded-lg bg-[var(--accent-teal)] text-white hover:opacity-90 transition-opacity shadow-sm"
            >
              <span>View Work</span>
              <ArrowDown className="w-4 h-4" />
            </a>

            <a
              href={CONTACT_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-mono px-4 py-2.5 rounded-lg bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)] hover:border-[var(--accent-teal)] transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub</span>
            </a>

            <a
              href={CONTACT_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-mono px-4 py-2.5 rounded-lg bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)] hover:border-[var(--accent-teal)] transition-all"
            >
              <LinkedinIcon className="w-4 h-4 text-[var(--accent-sky)]" />
              <span>LinkedIn</span>
            </a>

            <a
              href="#contact"
              className="flex items-center gap-2 text-sm font-mono px-4 py-2.5 rounded-lg bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)] hover:border-[var(--accent-teal)] transition-all"
            >
              <Mail className="w-4 h-4 text-[var(--accent-amber)]" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
