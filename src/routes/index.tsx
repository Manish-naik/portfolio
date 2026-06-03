import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Compass } from "lucide-react";

// Import modular components
import { BioluminescentBackground } from "../components/BioluminescentBackground";
import { WaveDivider } from "../components/WaveDivider";
import { BootLoader } from "../components/BootLoader";
import { FloatingNav } from "../components/FloatingNav";
import { Hero } from "../components/Hero";
import { CareerObjective } from "../components/CareerObjective";
import { Education } from "../components/Education";
import { SkillsRadarChart } from "../components/SkillsRadarChart";
import { Projects } from "../components/Projects";
import { Interests } from "../components/Interests";
import { ContactForm } from "../components/ContactForm";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Manish Naik — Cyber-Ocean Portfolio" },
      {
        name: "description",
        content:
          "Computer Science Engineering student building full-stack applications, robust databases, and machine learning pipelines.",
      },
      { property: "og:title", content: "Manish Naik — Cyber-Ocean Portfolio" },
      {
        property: "og:description",
        content:
          "Computer Science Engineering & Web Development work — projects, education, skills, and interests.",
      },
    ],
  }),
  component: Portfolio,
});

/* -------------------------------------------------------------------------- */
/*  Fallback Portfolio Data (used if backend server is offline)               */
/* -------------------------------------------------------------------------- */

const PORTFOLIO_FALLBACK = {
  name: "Manish Naik",
  role: "Computer Science Engineering Student & Full-Stack Developer",
  headline: "Building intelligent, scalable full-stack applications and machine learning systems.",
  intro:
    "I am a Computer Science & Engineering student at Yenepoya Institute of Technology. I am deeply passionate about engineering end-to-end full-stack applications, designing robust databases, and developing real-time machine learning pipelines.",
  socials: {
    github: "https://github.com/manishnaik030",
    linkedin: "https://linkedin.com/in/manish-naik",
    email: "manishnaik030@gmail.com",
    phone: "+917760727474",
    address: "Shivanagara, Moodushedde, Vamanjoor, Mangalore-575028",
  },
  objective:
    "I want to secure a position in a company that challenges my skills, updates my current knowledge, and sharpens my training. I want to broaden my horizons and gain a different perspective so that I can look at the same thing from a variety of angles.",
  journey: [
    {
      period: "2022 — 2026",
      title: "Yenepoya Institute Of Technology",
      detail:
        "B.E in Computer Science Engineering (CSE) · Moodbidri, India. Focused on systems programming, web engineering, database systems, and core AI algorithms.",
    },
    {
      period: "2020 — 2022",
      title: "Padua Pre University College",
      detail:
        "PUC - Science (PCMC) · Mangalore, India. Strong foundation in mathematics, physics, and computer science.",
    },
  ],
  skills: [
    { name: "Python", category: "Programming Languages", highlight: true },
    { name: "Javascript", category: "Programming Languages", highlight: true },
    { name: "C", category: "Programming Languages", highlight: false },
    { name: "C++", category: "Programming Languages", highlight: false },
    { name: "MongoDB", category: "Database", highlight: true },
    { name: "SQL", category: "Database", highlight: true },
    { name: "React", category: "Web Development", highlight: true },
    { name: "Node.js", category: "Web Development", highlight: true },
    { name: "HTML", category: "Web Development", highlight: false },
    { name: "CSS", category: "Web Development", highlight: false },
    { name: "Machine learning libraries", category: "Others", highlight: true },
    { name: "Team work", category: "Soft Skills", highlight: false },
    { name: "Continuous learning", category: "Soft Skills", highlight: false },
  ],
  projects: [
    {
      title: "Blood Bank Management System",
      detail:
        "Built a management system focused on streamlining and automating all key processes in blood donation and inventory tracking.",
      tech: ["React", "Node.js", "Express", "MongoDB", "CSS"],
    },
    {
      title: "AI Chatbot (Swift Support)",
      detail:
        "Built a full-stack AI chatbot using Node.js/Express and Google Gemini with a user-attractive UI, chat history, and server-side logging.",
      tech: ["React", "Node.js", "Google Gemini API", "Express", "Tailwind"],
    },
    {
      title: "Road Hazard Detection and Alert System",
      detail:
        "Developed a real-time detection pipeline using machine learning algorithms to identify road hazards like potholes and obstacles. Integrated an instant alert system to warn drivers, enhancing vehicular safety and situational awareness.",
      tech: ["Python", "Machine Learning", "Computer Vision", "APIs", "Twilio"],
    },
  ],
  interests: ["Exploring new technologies", "AI project development", "Continuous Learner"],
};

/* ----------------------------- Custom Hooks -------------------------------- */

function useTheme() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    const stored = localStorage.getItem("ocean-theme") as "light" | "dark" | null;
    const prefersDark = window.matchMedia?.("(prefers-color-scheme: dark)").matches ?? true;
    const initial = stored ?? (prefersDark ? "dark" : "light");
    setTheme(initial);
    document.documentElement.classList.toggle("dark", initial === "dark");
  }, []);

  const toggle = () => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.classList.toggle("dark", next === "dark");
      localStorage.setItem("ocean-theme", next);
      return next;
    });
  };

  return { theme, toggle };
}

function useScrollDepth() {
  const [depth, setDepth] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight <= 0) return;
      const pct = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
      // Maps scroll percent to undersea depth metrics (0 to 3,000 meters)
      setDepth(Math.round(pct * 30));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return depth;
}

function useScrollspy(sectionIds: string[]) {
  const [activeId, setActiveId] = useState("");

  useEffect(() => {
    const callback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveId(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(callback, {
      rootMargin: "-25% 0px -55% 0px", // Optimizes matching active section in viewport center
      threshold: 0.0,
    });

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
}

/* -------------------------- Main Component -------------------------------- */

function Portfolio() {
  const { theme, toggle } = useTheme();
  const scrollDepth = useScrollDepth();

  // Navigation Scrollspy Anchor tracking
  const activeSectionId = useScrollspy([
    "hero",
    "objective",
    "education",
    "skills",
    "projects",
    "contact",
  ]);

  const [data, setData] = useState(PORTFOLIO_FALLBACK);
  const [visits, setVisits] = useState<number | null>(null);

  // Intro System Boot States
  const [isBooting, setIsBooting] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);

    // Fetch dynamic portfolio data from Flask backend
    fetch("http://127.0.0.1:5000/api/portfolio")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load backend dynamic data");
        return res.json();
      })
      .then((json) => {
        if (json && json.name && json.skills) {
          setData(json);
        }
      })
      .catch((err) => {
        console.warn(
          "Backend dynamic portfolio details could not be retrieved, using offline fallback:",
          err,
        );
      });

    // Fetch/Increment visitor hit-counter
    fetch("http://127.0.0.1:5000/api/stats")
      .then((res) => res.json())
      .then((json) => {
        if (json && typeof json.visits === "number") {
          setVisits(json.visits);
        }
      })
      .catch((err) => {
        console.warn("Visitor statistics endpoint failed or offline:", err);
      });
  }, []);

  if (isBooting) {
    return <BootLoader onComplete={() => setIsBooting(false)} />;
  }

  return (
    <div className="relative min-h-screen bg-background text-foreground antialiased selection:bg-accent/30 font-sans animate-fade-in duration-700">
      {/* Rich bioluminescent particles and grid layer */}
      <BioluminescentBackground />

      <FloatingNav
        theme={theme}
        onToggle={toggle}
        scrollDepth={scrollDepth}
        activeSectionId={activeSectionId}
      />

      <main className="relative z-10 mx-auto max-w-5xl px-6 pt-32 pb-24 md:px-10 space-y-24">
        <Hero data={data} />

        <WaveDivider />
        <CareerObjective objective={data.objective} />

        <WaveDivider flip />
        <Education journey={data.journey} />

        <WaveDivider />
        <SkillsRadarChart skills={data.skills} isMounted={isMounted} />

        <WaveDivider flip />
        <Projects projects={data.projects} />

        <WaveDivider />
        <Interests interests={data.interests} />

        <WaveDivider flip />
        <ContactForm />
      </main>

      <footer className="relative z-10 border-t border-border/60 mt-20">
        <div className="mx-auto max-w-5xl px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm tracking-wide text-muted-foreground md:px-10">
          <div className="flex items-center gap-2">
            <Compass size={16} className="text-accent animate-spin-slow" />
            <span>
              © {new Date().getFullYear()} {data.name}. Abyssal Engineering Deck.
            </span>
          </div>
          {visits !== null && (
            <div className="flex items-center gap-2 rounded-full border border-border bg-card/45 px-3 py-1 text-xs text-accent glow-breathing">
              <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span>{visits} sonar pings</span>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
}
