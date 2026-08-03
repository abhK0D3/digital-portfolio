import React, { useState } from "react";
import { CONTACT_CONFIG, getDecodedEmail } from "../data/contact";
import { Copy, Check, FileText, Mail, ShieldCheck } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";

export const ContactFooter: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    const email = getDecodedEmail();
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <footer id="contact" className="pt-16 pb-12 bg-[var(--bg-card)] border-t border-[var(--border-main)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        {/* Main Contact Invitation Box */}
        <div className="p-8 md:p-12 rounded-2xl bg-[var(--bg-main)] border border-[var(--border-main)] text-center space-y-6 max-w-3xl mx-auto shadow-sm">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--accent-teal)]">
            <Mail className="w-3.5 h-3.5" />
            <span>Get In Touch</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--text-primary)] tracking-tight">
            Let&apos;s Build Something Pragmatic Together
          </h2>

          <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed max-w-xl mx-auto">
            Whether you have a software engineering role, a technical consultation, or just want to connect regarding backend architecture and full-stack systems, feel free to reach out.
          </p>

          {/* Obfuscated Email Display & One-Click Copy Tool */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            {/* Scraper-Proof Obfuscated Email Box */}
            <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[var(--bg-card)] border border-[var(--border-main)] text-sm font-mono text-[var(--text-primary)]">
              <span>{CONTACT_CONFIG.displayEmailUser}</span>
              <span className="select-none text-[var(--accent-teal)] font-bold"> [at] </span>
              <span>{CONTACT_CONFIG.displayEmailDomain}</span>
            </div>

            {/* Copy Button */}
            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-2 text-xs font-mono font-semibold px-4 py-2.5 rounded-lg bg-[var(--accent-teal)] text-white hover:opacity-90 transition-all cursor-pointer shadow-sm"
              title="Copy decoded email address to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Address</span>
                </>
              )}
            </button>
          </div>

          {/* Anti-Scraping Privacy Badge */}
          <div className="pt-1 flex items-center justify-center gap-1.5 text-[11px] font-mono text-[var(--text-muted)]">
            <ShieldCheck className="w-3.5 h-3.5 text-[var(--accent-teal)]" />
            <span>Email is regex-obfuscated to prevent automated crawler harvesting</span>
          </div>
        </div>

        {/* Footer Navigation & Social Links */}
        <div className="mt-16 pt-8 border-t border-[var(--border-main)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[var(--text-muted)]">
          <div>
            &copy; {new Date().getFullYear()} {CONTACT_CONFIG.name}. Built with React, TypeScript &amp; Tailwind CSS.
          </div>

          <div className="flex items-center gap-4">
            <a
              href={CONTACT_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href={CONTACT_CONFIG.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 hover:text-[var(--text-primary)] transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5 text-[var(--accent-sky)]" />
              <span>LinkedIn</span>
            </a>

            <a
              href={CONTACT_CONFIG.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-[var(--accent-teal)] hover:underline"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
