import React from "react";
import { Sparkles, Compass, MapPin, Phone, Mail, Github, Linkedin } from "lucide-react";

interface HeroProps {
  data: {
    name: string;
    role: string;
    intro: string;
    socials: {
      github: string;
      linkedin: string;
      email: string;
      phone: string;
      address: string;
    };
  };
}

export function Hero({ data }: HeroProps) {
  return (
    <section
      id="hero"
      className="pt-4 md:pt-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center scroll-mt-36"
    >
      <div className="md:col-span-7 space-y-6">
        <div className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent-soft px-3 py-1.5 text-xs font-bold tracking-wider uppercase text-accent glow-breathing">
          <Sparkles size={12} className="text-accent shrink-0" />
          <span>CYBER-OCEAN SYSTEM</span>
        </div>

        <h1 className="text-balance text-4xl font-extrabold leading-[1.02] tracking-tight md:text-6xl text-foreground">
          {data.name}
        </h1>

        <p className="text-lg font-bold text-accent leading-snug md:text-xl flex items-center gap-2">
          <Compass size={18} className="animate-spin-slow shrink-0" />
          {data.role}
        </p>

        <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
          {data.intro}
        </p>

        {/* Contact Info Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="flex items-center gap-3 rounded-xl border border-border/80 bg-card/40 p-3.5 text-sm text-foreground/80 backdrop-blur-md hover:border-accent/40 transition-colors">
            <MapPin size={16} className="text-accent shrink-0" />
            <span className="truncate" title={data.socials.address}>
              {data.socials.address.split(",").slice(-2).join(", ").trim()}
            </span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-border/80 bg-card/40 p-3.5 text-sm text-foreground/80 backdrop-blur-md hover:border-accent/40 transition-colors">
            <Phone size={16} className="text-accent shrink-0" />
            <span>{data.socials.phone}</span>
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-border/80 bg-card/40 p-3.5 text-sm text-foreground/80 backdrop-blur-md sm:col-span-2 hover:border-accent/40 transition-colors">
            <Mail size={16} className="text-accent shrink-0" />
            <span>{data.socials.email}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-4">
          <a
            href={data.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="group grid h-11 w-11 place-items-center rounded-full border border-border/80 bg-card/65 text-foreground/80 backdrop-blur transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_15px_-3px_var(--accent)]"
          >
            <Github size={18} />
          </a>
          <a
            href={data.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            className="group grid h-11 w-11 place-items-center rounded-full border border-border/80 bg-card/65 text-foreground/80 backdrop-blur transition-all hover:border-accent hover:text-accent hover:shadow-[0_0_15px_-3px_var(--accent)]"
          >
            <Linkedin size={18} />
          </a>
          <a
            href="#projects"
            className="rounded-full bg-accent px-5 py-2.5 text-sm font-bold tracking-wide text-accent-foreground shadow-[0_4px_20px_-4px_var(--accent)] hover:shadow-[0_4px_24px_0px_var(--accent)] transition-all hover:-translate-y-0.5"
          >
            Activate Scan
          </a>
        </div>
      </div>

      {/* Cyber Compass / Radar Profile Container */}
      <div className="md:col-span-5 flex justify-center md:justify-end">
        <div className="relative group float-slow">
          {/* Animated sonar scan aura behind */}
          <div className="absolute -inset-6 bg-gradient-to-tr from-accent/25 to-blue-500/10 rounded-full opacity-30 blur-2xl group-hover:opacity-50 transition-opacity duration-700 animate-pulse" />

          {/* Sonar Compass Ring */}
          <div className="cyber-radar-ring-outer" />
          <div className="cyber-radar-ring-inner" />

          {/* Glowing profile photo panel */}
          <div className="relative overflow-hidden rounded-full border border-accent/35 bg-card/75 p-3.5 backdrop-blur-2xl shadow-2xl glow-breathing max-w-[240px] aspect-square flex items-center justify-center">
            <img
              src="/profile_avatar.png"
              alt={data.name}
              className="w-full h-full object-cover rounded-full grayscale-[12%] contrast-[105%] group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                const parent = e.currentTarget.parentElement;
                if (parent) {
                  const fallback = document.createElement("div");
                  fallback.className =
                    "w-[180px] h-[180px] flex items-center justify-center bg-gradient-to-br from-accent/20 to-accent/5 rounded-full border border-accent/25 text-accent font-black text-4xl shadow-inner";
                  fallback.innerText = "MN";
                  parent.appendChild(fallback);
                }
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
