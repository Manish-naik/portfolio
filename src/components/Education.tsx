import React from "react";
import { GraduationCap } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { SectionTitle } from "./SectionTitle";

interface EducationItem {
  period: string;
  title: string;
  detail: string;
}

interface EducationProps {
  journey: EducationItem[];
}

export function Education({ journey }: EducationProps) {
  return (
    <ScrollReveal id="education" className="scroll-mt-28">
      <SectionTitle eyebrow="Vessel Logs" title="Educational Qualification" />

      <div className="relative mt-12 ml-4 border-l border-border/80 pl-8 space-y-12">
        {journey.map((item, i) => (
          <div key={i} className="relative group">
            {/* Glowing active radar dot */}
            <span className="absolute -left-[41px] top-1.5 grid h-5 w-5 place-items-center rounded-full bg-background border-2 border-accent shadow-lg group-hover:scale-115 transition-transform">
              <span className="h-2.5 w-2.5 rounded-full bg-accent timeline-pulse-dot" />
            </span>

            <div className="space-y-2">
              <span className="inline-block rounded-full bg-accent-soft border border-accent/25 px-3 py-1 text-xs font-bold tracking-wider text-accent uppercase glow-breathing">
                {item.period}
              </span>

              <h3 className="text-xl font-extrabold tracking-tight md:text-2xl text-foreground flex items-center gap-2 group-hover:text-accent transition-colors">
                <GraduationCap size={20} className="text-accent shrink-0" />
                {item.title}
              </h3>

              <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground md:text-base">
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </div>
    </ScrollReveal>
  );
}
