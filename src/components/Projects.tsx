import React, { useState } from "react";
import { Layers, ExternalLink } from "lucide-react";
import { ScrollReveal } from "./ScrollReveal";
import { SectionTitle } from "./SectionTitle";
import { ProjectBlueprintModal } from "./ProjectBlueprintModal";

interface Project {
  title: string;
  detail: string;
  tech: string[];
}

interface ProjectsProps {
  projects: Project[];
}

export function Projects({ projects }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleOpenBlueprint = (project: Project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleCloseBlueprint = () => {
    setSelectedProject(null);
    setIsModalOpen(false);
  };

  return (
    <ScrollReveal id="projects" className="scroll-mt-28">
      <SectionTitle eyebrow="Mission Briefings" title="Selected Projects" />

      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {projects.map((p) => (
          <article
            key={p.title}
            className="interactive-glass-card group flex flex-col justify-between rounded-2xl p-6 md:p-7 shadow-lg"
          >
            <div className="space-y-4">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent shadow-inner animate-pulse">
                <Layers size={18} />
              </div>

              <h3 className="text-lg font-bold tracking-tight md:text-xl text-foreground group-hover:text-accent transition-colors">
                {p.title}
              </h3>

              <p className="text-sm leading-relaxed text-muted-foreground md:text-[14px]">
                {p.detail}
              </p>
            </div>

            <div className="pt-6 mt-auto">
              {p.tech && (
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-bold tracking-wide uppercase px-2 py-0.5 rounded bg-background/50 border border-border text-muted-foreground"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <button
                onClick={() => handleOpenBlueprint(p)}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-accent mt-2 cursor-pointer group-hover:translate-x-1 transition-all duration-300 bg-transparent border-none focus:outline-none"
              >
                INITIATE INTERLINK
                <ExternalLink size={12} />
              </button>
            </div>
          </article>
        ))}
      </div>

      <ProjectBlueprintModal
        project={selectedProject}
        isOpen={isModalOpen}
        onClose={handleCloseBlueprint}
      />
    </ScrollReveal>
  );
}
