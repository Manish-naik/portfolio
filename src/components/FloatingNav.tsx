import React from "react";
import { Waves, Sun, Moon } from "lucide-react";

interface FloatingNavProps {
  theme: "light" | "dark";
  onToggle: () => void;
  scrollDepth: number;
  activeSectionId: string;
}

export function FloatingNav({ theme, onToggle, scrollDepth, activeSectionId }: FloatingNavProps) {
  const links = [
    { href: "#objective", label: "Objective" },
    { href: "#education", label: "Education" },
    { href: "#skills", label: "Toolkit" },
    { href: "#projects", label: "Projects" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <header className="fixed left-1/2 top-5 z-50 -translate-x-1/2 w-[94%] max-w-2xl select-none">
      <nav
        className="flex items-center justify-between gap-2 rounded-full border border-border/80 bg-card/75 px-3 py-2 shadow-2xl backdrop-blur-2xl"
        aria-label="Submarine Control Panel"
      >
        {/* Sonar Depth gauge readout */}
        <div className="flex items-center gap-2 px-2 shrink-0">
          <Waves size={14} className="text-accent animate-pulse" />
          <div className="flex flex-col font-mono text-[9px] leading-tight text-accent font-bold tracking-wider">
            <span>SURVEY SCAN</span>
            <span className="text-[10px] tabular-nums">{scrollDepth}m DEPTH</span>
          </div>
        </div>

        <div className="flex items-center gap-0.5 sm:gap-1">
          {links.map((l) => {
            const id = l.href.slice(1);
            // Match custom sections if necessary (guestbook matches "guestbook" or "visitor portal")
            const isActive = activeSectionId === id;
            return (
              <a
                key={l.href}
                href={l.href}
                className={`rounded-full px-2 py-1 sm:px-3 sm:py-1.5 text-xs sm:text-sm font-bold tracking-wide transition-all duration-300 ${
                  isActive
                    ? "capsule-nav-active text-accent-foreground shadow-[0_0_15px_-2px_rgba(6,182,212,0.6)]"
                    : "text-foreground/80 hover:bg-accent-soft hover:text-foreground"
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </div>

        <button
          onClick={onToggle}
          aria-label="Toggle theme mode"
          className="grid h-8 w-8 sm:h-9 sm:w-9 place-items-center rounded-full border border-border/85 bg-background/70 text-foreground transition-all duration-500 hover:text-accent hover:border-accent/65"
        >
          <span className="relative h-4 w-4">
            <Sun
              size={16}
              className={`absolute inset-0 transition-all duration-500 ${
                theme === "light"
                  ? "rotate-0 scale-100 opacity-100"
                  : "-rotate-90 scale-50 opacity-0"
              }`}
            />
            <Moon
              size={16}
              className={`absolute inset-0 transition-all duration-500 ${
                theme === "dark" ? "rotate-0 scale-100 opacity-100" : "rotate-90 scale-50 opacity-0"
              }`}
            />
          </span>
        </button>
      </nav>
    </header>
  );
}
