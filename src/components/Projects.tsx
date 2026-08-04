import React from "react";
import { PROJECTS_DATA } from "../data/projects";
import type { ProjectEntry } from "../data/projects";
import { ExternalLink, Sparkles, Layers, Cpu } from "lucide-react";
import { GithubIcon } from "./SocialIcons";

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-16 md:py-24 border-b border-[var(--border-main)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-teal)] uppercase tracking-wider">
            <Layers className="w-4 h-4" />
            <span>Featured Software Engineering Projects</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Systems &amp; Full-Stack Applications
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
            Key personal and open-architecture projects demonstrating full-stack system design, background workers, and algorithmic data structures.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROJECTS_DATA.map((project: ProjectEntry) => (
            <article
              key={project.id}
              className="flex flex-col justify-between p-6 rounded-xl bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-[var(--accent-teal)]/60 transition-all duration-200 shadow-sm"
            >
              <div className="space-y-4">
                {/* Title & Status Header */}
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-xs font-mono text-[var(--text-muted)] block mb-1">
                      {project.timeline}
                    </span>
                    <h3 className="text-xl font-bold text-[var(--text-primary)] flex items-center gap-2">
                      {project.title}
                      {project.id === "flash-ai" && (
                        <Sparkles className="w-4 h-4 text-[var(--accent-amber)]" />
                      )}
                    </h3>
                    <p className="text-xs font-medium text-[var(--accent-teal)]">
                      {project.subtitle}
                    </p>
                  </div>

                  {/* Status Badge */}
                  <span
                    className={`text-[11px] font-mono px-2.5 py-1 rounded-full border ${
                      project.status === "active"
                        ? "bg-[var(--accent-teal-soft)] border-[var(--accent-teal)]/30 text-[var(--accent-teal)]"
                        : "bg-[var(--tag-bg)] border-[var(--tag-border)] text-[var(--text-secondary)]"
                    }`}
                  >
                    {project.statusText}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                  {project.description}
                </p>

                {/* Key Features */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-xs font-mono font-semibold text-[var(--text-primary)] block">
                    Core Functionality:
                  </span>
                  <ul className="space-y-1 text-xs text-[var(--text-secondary)] list-disc list-inside">
                    {project.keyFeatures.map((feat, idx) => (
                      <li key={idx} className="leading-tight">
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Engineering Highlights */}
                <div className="space-y-1.5 pt-2 border-t border-[var(--border-main)]">
                  <span className="text-xs font-mono font-semibold text-[var(--text-primary)] flex items-center gap-1">
                    <Cpu className="w-3.5 h-3.5 text-[var(--accent-sky)]" />
                    <span>Engineering Deep Dive:</span>
                  </span>
                  <ul className="space-y-1 text-xs text-[var(--text-secondary)]">
                    {project.engineeringHighlights.map((hl, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-[var(--accent-teal)] font-mono select-none">&rsaquo;</span>
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Tech Badges & Links */}
              <div className="pt-6 mt-6 border-t border-[var(--border-main)] flex flex-col gap-3">
                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] font-mono px-2 py-0.5 rounded bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--tag-text)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* External Action Links */}
                {!project.hideLinks && (
                  <div className="flex items-center gap-3 pt-1 text-xs font-mono">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--text-secondary)] hover:text-[var(--accent-teal)] transition-colors"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Code Repository</span>
                      </a>
                    )}

                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[var(--accent-teal)] font-semibold hover:underline"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <span className="text-[var(--text-muted)] italic text-[11px]">
                        Live Demo / Architecture Spec Coming Soon
                      </span>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
