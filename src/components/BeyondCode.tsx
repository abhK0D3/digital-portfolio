import React from "react";
import { PERSONAL_INTERESTS } from "../data/personal";
import { Cpu, Globe, BookOpen, Compass, HeartHandshake } from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
  Cpu: <Cpu className="w-5 h-5 text-[var(--accent-teal)]" />,
  Globe: <Globe className="w-5 h-5 text-[var(--accent-sky)]" />,
  BookOpen: <BookOpen className="w-5 h-5 text-[var(--accent-amber)]" />,
  Compass: <Compass className="w-5 h-5 text-[var(--accent-teal)]" />
};

export const BeyondCode: React.FC = () => {
  return (
    <section id="beyond-code" className="py-16 md:py-24 border-b border-[var(--border-main)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-[var(--accent-teal)] uppercase tracking-wider">
            <HeartHandshake className="w-4 h-4" />
            <span>Personal Interests &amp; Explorations</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Beyond the Code
          </h2>
          <p className="text-sm text-[var(--text-secondary)] max-w-2xl">
            Software engineering is a central passion, but context matters. Here is a glimpse into what keeps me curiosity-driven outside of daily commits.
          </p>
        </div>

        {/* Grid of 4 Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {PERSONAL_INTERESTS.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-xl bg-[var(--bg-card)] border border-[var(--border-main)] hover:border-[var(--accent-teal)]/50 transition-all duration-200"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2.5 rounded-lg bg-[var(--tag-bg)] border border-[var(--tag-border)]">
                  {ICON_MAP[item.iconName] || <Compass className="w-5 h-5 text-[var(--accent-teal)]" />}
                </div>
                <div>
                  <span className="text-[11px] font-mono text-[var(--text-muted)] uppercase tracking-wider block">
                    {item.category}
                  </span>
                  <h3 className="text-base font-bold text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
