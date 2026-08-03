import React from "react";
import { SKILL_GROUPS, TECHNICAL_PHILOSOPHY, EDUCATION, HONORS } from "../data/skills";
import { Code2, GraduationCap, Award, Wrench } from "lucide-react";

export const TechPhilosophy: React.FC = () => {
  return (
    <section id="skills" className="py-16 md:py-24 border-b border-[var(--border-main)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-12 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-teal)] uppercase tracking-wider">
            <Code2 className="w-4 h-4" />
            <span>Core Competencies &amp; Mindset</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Tech Philosophy &amp; Stack Breakdown
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
            A breakdown of technologies I build with daily and my overarching approach to software design.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column (2 spans): Grouped Skill Badges */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-lg font-bold text-[var(--text-primary)] flex items-center gap-2">
              <Wrench className="w-4 h-4 text-[var(--accent-teal)]" />
              <span>Grouped Technical Stack</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.category}
                  className="p-5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-[var(--accent-teal)]/40 transition-colors"
                >
                  <h4 className="text-xs font-mono font-semibold text-[var(--accent-teal)] uppercase tracking-wider mb-3">
                    {group.category}
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-mono px-2.5 py-1 rounded bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Education & Honors Cards */}
            <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Education */}
              <div className="p-5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-main)]">
                <h4 className="text-xs font-mono font-semibold text-[var(--accent-sky)] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4" />
                  <span>Education</span>
                </h4>
                <div className="space-y-3">
                  {EDUCATION.map((edu) => (
                    <div key={edu.institution} className="text-xs space-y-0.5">
                      <div className="font-bold text-[var(--text-primary)]">{edu.institution}</div>
                      <div className="text-[var(--text-secondary)]">{edu.degree}</div>
                      <div className="text-[var(--text-muted)] font-mono">{edu.timeline} {edu.gpa ? `• GPA: ${edu.gpa}` : ''}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Honors */}
              <div className="p-5 rounded-xl bg-[var(--bg-card)] border border-[var(--border-main)]">
                <h4 className="text-xs font-mono font-semibold text-[var(--accent-amber)] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <Award className="w-4 h-4" />
                  <span>Honors &amp; Recognition</span>
                </h4>
                {HONORS.map((hon) => (
                  <div key={hon.title} className="text-xs space-y-1">
                    <div className="font-bold text-[var(--text-primary)]">{hon.title}</div>
                    <div className="text-[var(--accent-amber)] font-mono text-[11px]">{hon.organization}</div>
                    <p className="text-[var(--text-secondary)] leading-relaxed mt-1">{hon.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column (1 span): 3-Sentence Technical Philosophy Card */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-[var(--text-primary)]">
              Technical Approach
            </h3>
            <div className="p-6 rounded-xl bg-[var(--bg-card)] border border-[var(--border-main)] space-y-4 shadow-sm relative overflow-hidden">
              <div className="w-1 h-full bg-[var(--accent-teal)] absolute left-0 top-0"></div>
              <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                {TECHNICAL_PHILOSOPHY.headline}
              </h4>
              <div className="space-y-3 text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {TECHNICAL_PHILOSOPHY.sentences.map((sentence, idx) => (
                  <p key={idx}>{sentence}</p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
