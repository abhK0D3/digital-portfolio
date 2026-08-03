import React, { useState } from "react";
import { Sun, Moon, FileText, Menu, X, Terminal } from "lucide-react";
import { CONTACT_CONFIG } from "../data/contact";

interface NavbarProps {
  darkMode: boolean;
  setDarkMode: (val: boolean | ((prev: boolean) => boolean)) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ darkMode, setDarkMode }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Work", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Tech & Philosophy", href: "#skills" },
    { name: "Beyond Code", href: "#beyond-code" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[var(--bg-main)]/85 border-b border-[var(--border-main)] transition-colors duration-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand / Logo */}
        <a
          href="#"
          className="flex items-center gap-2 font-mono font-semibold text-lg text-[var(--text-primary)] hover:text-[var(--accent-teal)] transition-colors"
        >
          <span className="p-1.5 rounded-md bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--accent-teal)]">
            <Terminal className="w-4 h-4" />
          </span>
          <span>Abhiyan.dev</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline underline-offset-4 decoration-[var(--accent-teal)] transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Buttons: Theme Toggle & Resume PDF */}
        <div className="hidden md:flex items-center gap-3">
          {/* Dark / Light Toggle */}
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle dark/light theme"
            className="p-2 rounded-lg bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)] hover:border-[var(--accent-teal)] transition-all cursor-pointer"
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <Sun className="w-4 h-4 text-[var(--accent-amber)]" /> : <Moon className="w-4 h-4 text-[var(--accent-sky)]" />}
          </button>

          {/* Resume PDF Button */}
          <a
            href={CONTACT_CONFIG.resumePdfPath}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-mono font-medium px-3.5 py-1.5 rounded-lg bg-[var(--accent-teal)] text-white hover:opacity-90 transition-opacity shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resume (PDF)</span>
          </a>
        </div>

        {/* Mobile Menu Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setDarkMode((prev) => !prev)}
            aria-label="Toggle theme"
            className="p-2 rounded-lg bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)]"
          >
            {darkMode ? <Sun className="w-4 h-4 text-[var(--accent-amber)]" /> : <Moon className="w-4 h-4 text-[var(--accent-sky)]" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open menu"
            className="p-2 rounded-lg bg-[var(--tag-bg)] border border-[var(--tag-border)] text-[var(--text-primary)]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-[var(--border-main)] bg-[var(--bg-card)] px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] py-1"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-[var(--border-main)]">
            <a
              href={CONTACT_CONFIG.resumePdfPath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 text-xs font-mono font-medium w-full py-2.5 rounded-lg bg-[var(--accent-teal)] text-white"
            >
              <FileText className="w-4 h-4" />
              <span>Resume (PDF)</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
