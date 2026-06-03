import React from "react";
import {
  Code,
  Database,
  Globe,
  Cpu,
  Award,
  Compass,
  Loader2,
} from "lucide-react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { ScrollReveal } from "./ScrollReveal";
import { SectionTitle } from "./SectionTitle";

interface SkillItem {
  name: string;
  category: string;
  highlight: boolean;
}

interface SkillsRadarChartProps {
  skills: SkillItem[];
  isMounted: boolean;
}

export function SkillsRadarChart({ skills, isMounted }: SkillsRadarChartProps) {
  const categories = Array.from(new Set(skills.map((s) => s.category)));

  // Tech Radar Data
  const radarData = [
    { subject: "Frontend (UI/React)", A: 90, fullMark: 100 },
    { subject: "Backend (Node/Py)", A: 85, fullMark: 100 },
    { subject: "Databases (SQL/Mongo)", A: 80, fullMark: 100 },
    { subject: "Machine Learning", A: 75, fullMark: 100 },
    { subject: "Systems (C/C++)", A: 70, fullMark: 100 },
  ];

  // Glow styles for skill blocks
  const glowColors: Record<
    string,
    { icon: React.ReactNode; shadow: string; border: string; accent: string }
  > = {
    "Programming Languages": {
      icon: <Code size={16} />,
      shadow: "hover:shadow-[0_0_20px_rgba(6,182,212,0.15)]",
      border: "hover:border-cyan-400/40",
      accent: "text-cyan-400",
    },
    Database: {
      icon: <Database size={16} />,
      shadow: "hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]",
      border: "hover:border-blue-400/40",
      accent: "text-blue-400",
    },
    "Web Development": {
      icon: <Globe size={16} />,
      shadow: "hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]",
      border: "hover:border-emerald-400/40",
      accent: "text-emerald-400",
    },
    Others: {
      icon: <Cpu size={16} />,
      shadow: "hover:shadow-[0_0_20px_rgba(168,85,247,0.15)]",
      border: "hover:border-purple-400/40",
      accent: "text-purple-400",
    },
    "Soft Skills": {
      icon: <Award size={16} />,
      shadow: "hover:shadow-[0_0_20px_rgba(245,158,11,0.15)]",
      border: "hover:border-amber-400/40",
      accent: "text-amber-400",
    },
  };

  return (
    <ScrollReveal id="skills" className="scroll-mt-28">
      <SectionTitle eyebrow="Core System" title="Technical Toolkit" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-10 items-center">
        {/* Left Side: Skills List Categorized */}
        <div className="lg:col-span-7 space-y-6">
          {categories.slice(0, 3).map((category) => {
            const cfg = glowColors[category] || {
              icon: <Code size={16} />,
              shadow: "hover:shadow-[0_0_20px_var(--accent)]",
              border: "hover:border-accent/40",
              accent: "text-accent",
            };

            return (
              <div
                key={category}
                className={`rounded-2xl border border-border bg-card/30 p-5 backdrop-blur-xl transition-all duration-300 shadow-sm ${cfg.shadow} ${cfg.border}`}
              >
                <div className="flex items-center gap-2 border-b border-border/60 pb-2 mb-3">
                  <span className={cfg.accent}>{cfg.icon}</span>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-foreground">
                    {category}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {skills
                    .filter((s) => s.category === category)
                    .map((s) => (
                      <span
                        key={s.name}
                        className={`rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide skill-card flex items-center gap-1.5 transition-all border ${
                          s.highlight
                            ? "bg-accent/15 text-accent border-accent/45 shadow-sm"
                            : "bg-card/45 text-foreground/80 border-border hover:text-accent"
                        }`}
                      >
                        {s.highlight && (
                          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                        )}
                        {s.name}
                      </span>
                    ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Glowing Radar Chart showing Competence */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 rounded-2xl border border-border/80 bg-card/30 backdrop-blur-xl hover:border-accent/35 transition-colors shadow-lg">
          <h4 className="text-xs font-bold uppercase tracking-wider text-accent mb-4 flex items-center gap-1.5">
            <Compass size={14} className="animate-spin-slow" />
            Core Strengths Matrix
          </h4>

          <div className="w-full h-[250px] flex items-center justify-center text-xs font-semibold">
            {isMounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="var(--color-border)" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fill: "var(--color-foreground)", fontSize: 10, fontWeight: 700 }}
                  />
                  <PolarRadiusAxis
                    angle={30}
                    domain={[0, 100]}
                    tick={{ fill: "var(--color-muted-foreground)", fontSize: 8 }}
                  />
                  <Radar
                    name="Competence"
                    dataKey="A"
                    stroke="var(--color-accent)"
                    fill="var(--color-accent)"
                    fillOpacity={0.25}
                  />
                </RadarChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center gap-2 text-muted-foreground font-mono">
                <Loader2 size={16} className="animate-spin text-accent" />
                <span>Loading Sonar Matrix...</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Renders bottom skill categories to ensure complete toolkit presentation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
        {categories.slice(3).map((category) => {
          const cfg = glowColors[category] || {
            icon: <Code size={16} />,
            shadow: "hover:shadow-[0_0_20px_var(--accent)]",
            border: "hover:border-accent/40",
            accent: "text-accent",
          };

          return (
            <div
              key={category}
              className={`rounded-2xl border border-border bg-card/30 p-5 backdrop-blur-xl transition-all duration-300 shadow-sm ${cfg.shadow} ${cfg.border}`}
            >
              <div className="flex items-center gap-2 border-b border-border/60 pb-2 mb-3">
                <span className={cfg.accent}>{cfg.icon}</span>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-foreground">
                  {category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {skills
                  .filter((s) => s.category === category)
                  .map((s) => (
                    <span
                      key={s.name}
                      className={`rounded-xl px-3 py-1.5 text-xs font-semibold tracking-wide skill-card flex items-center gap-1.5 transition-all border ${
                        s.highlight
                          ? "bg-accent/15 text-accent border-accent/45 shadow-sm"
                          : "bg-card/45 text-foreground/80 border-border hover:text-accent"
                      }`}
                    >
                      {s.highlight && (
                        <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                      )}
                      {s.name}
                    </span>
                  ))}
              </div>
            </div>
          );
        })}
      </div>
    </ScrollReveal>
  );
}
