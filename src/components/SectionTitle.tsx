import React from "react";

interface SectionTitleProps {
  eyebrow: string;
  title: string;
}

export function SectionTitle({ eyebrow, title }: SectionTitleProps) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-accent">{eyebrow}</p>
      <h2 className="mt-3 text-2xl font-extrabold tracking-tight md:text-4xl text-foreground">
        {title}
      </h2>
    </div>
  );
}
