import React from "react";
import { Target, Compass } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { SectionTitle } from "./SectionTitle";

interface CareerObjectiveProps {
  objective: string;
}

export function CareerObjective({ objective }: CareerObjectiveProps) {
  return (
    <ScrollReveal id="objective" className="scroll-mt-28">
      <SectionTitle eyebrow="System Protocol" title="Career Objective" />

      <div className="mt-8 relative max-w-4xl rounded-2xl border border-border bg-card/30 p-6 md:p-8 backdrop-blur-xl shadow-lg hover:border-accent/40 hover:shadow-[0_15px_40px_-20px_var(--accent)] transition-all duration-500">
        {/* Glow accent node */}
        <div className="absolute -left-1.5 top-1/2 -translate-y-1/2 h-10 w-3 bg-accent rounded-full blur-[1.5px] animate-pulse" />

        <div className="flex gap-4 items-start">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent shrink-0 shadow-inner">
            <Target size={24} className="animate-pulse" />
          </div>
          <div className="space-y-3">
            <blockquote className="text-base md:text-lg leading-relaxed text-foreground font-semibold italic">
              "{objective}"
            </blockquote>
            <p className="text-xs font-bold tracking-widest uppercase text-muted-foreground mt-2 flex items-center gap-1.5">
              <Compass size={12} className="text-accent animate-spin-slow" />— Navigation Course
              Standard
            </p>
          </div>
        </div>
      </div>
    </ScrollReveal>
  );
}
