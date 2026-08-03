import React from "react";
import { EXPERIENCE_DATA } from "../data/experience";
import type { ExperienceEntry } from "../data/experience";
import { Briefcase, CheckCircle2, Server, Terminal } from "lucide-react";

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-16 md:py-24 border-b border-[var(--border-main)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-teal)] uppercase tracking-wider">
            <Briefcase className="w-4 h-4" />
            <span>Commercial &amp; Enterprise Work</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Engineering Experience &amp; Systems Narrative
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
            Because commercial client implementations operate under closed source, these entries focus on backend microservice design, real-time sync systems, vector engines, and measurable impact.
          </p>
        </div>

        {/* Structured Engineering Cards */}
        <div className="space-y-8">
          {EXPERIENCE_DATA.map((entry: ExperienceEntry) => (
            <article
              key={entry.id}
              className="p-6 md:p-8 rounded-xl bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-[var(--accent-teal)]/40 transition-all duration-200 shadow-sm"
            >
              {/* Header: Title, Company, Timeline */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 pb-4 border-b border-[var(--border-main)]">
                <div>
                  <h3 className="text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
                    {entry.roleTitle}
                    <span className="text-sm font-normal text-[var(--accent-teal)]">
                      @ {entry.company}
                    </span>
                  </h3>
                  <span className="text-xs font-mono text-[var(--text-muted)]">
                    {entry.location}
                  </span>
                </div>
                <span className="inline-block text-xs font-mono px-3 py-1 rounded-full bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-secondary)] self-start md:self-auto">
                  {entry.timeline}
                </span>
              </div>

              {/* Tech Stack Badges */}
              <div className="py-4 flex flex-wrap gap-1.5">
                {entry.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-2.5 py-1 rounded bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              {/* 1. Problem / Technical Challenge */}
              <div className="mb-4 p-3.5 rounded-lg bg-[var(--bg-main)] border border-[var(--border-main)]">
                <span className="text-xs font-mono font-semibold text-[var(--accent-amber)] block mb-1">
                  The Technical Challenge:
                </span>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  {entry.problem}
                </p>
              </div>

              {/* 2. Key Engineering Highlights & Architecture */}
              <div className="space-y-2 mb-4">
                <span className="text-xs font-mono font-semibold text-[var(--text-primary)] flex items-center gap-1.5">
                  <Server className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
                  <span>Architecture &amp; Implementation Highlights:</span>
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-[var(--text-secondary)]">
                  {entry.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Terminal className="w-3.5 h-3.5 text-[var(--accent-teal)] mt-0.5 shrink-0" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 3. Outcome / Impact */}
              <div className="pt-3 border-t border-[var(--border-main)] flex items-center gap-2 text-xs sm:text-sm">
                <CheckCircle2 className="w-4 h-4 text-[var(--accent-teal)] shrink-0" />
                <span className="font-semibold text-[var(--text-primary)] font-mono">
                  Engineering Impact:
                </span>
                <span className="text-[var(--text-secondary)]">{entry.impact}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
