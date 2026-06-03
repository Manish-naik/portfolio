import React from "react";
import { Heart } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { SectionTitle } from "./SectionTitle";

interface InterestsProps {
  interests: string[];
}

export function Interests({ interests }: InterestsProps) {
  return (
    <ScrollReveal id="interests" className="scroll-mt-28">
      <SectionTitle eyebrow="Resonance" title="Key Areas of Interest" />

      <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
        {interests.map((interest) => (
          <div
            key={interest}
            className="group flex items-center gap-4 rounded-xl border border-border bg-card/25 p-5 backdrop-blur-md hover:border-accent/40 hover:shadow-[0_5px_20px_-8px_var(--accent)] transition-all duration-300"
          >
            <div className="grid h-10 w-10 place-items-center rounded-lg bg-accent-soft text-accent shrink-0">
              <Heart size={18} className="group-hover:scale-115 transition-transform text-accent" />
            </div>
            <span className="text-sm font-semibold tracking-wide text-foreground/95">
              {interest}
            </span>
          </div>
        ))}
      </div>
    </ScrollReveal>
  );
}
