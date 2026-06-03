import React, { useEffect, useState } from "react";
import { Loader2, Terminal } from "lucide-react";

interface BootLoaderProps {
  onComplete: () => void;
}

export function BootLoader({ onComplete }: BootLoaderProps) {
  const [bootLogs, setBootLogs] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const logs = [
      ">> INITIALIZING UNDERSEA CORE ROUTINES...",
      ">> DEPLOYING BIOLUMINESCENT SONAR MATRIX [OKLCH MODE]",
      ">> MOUNTING SQLITE DATA KERNEL CORE [PORT 5000]",
      ">> SCANNING COORDINATES: Mangalore, IN [12.91° N, 74.85° E]",
      ">> CONNECTING REAL-TIME RECHARTS MATRIX OVERLAYS...",
      ">> ENGAGING RADAR SWEEP DECK...",
      ">> ALL SYSTEMS NOMINAL. LAUNCHING MISSION INTERLINK."
    ];

    // Log printer interval
    logs.forEach((log, index) => {
      setTimeout(() => {
        setBootLogs((prev) => [...prev, log]);
      }, index * 200);
    });

    // Smooth progress bar update
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 2;
      });
    }, 28);

    // Call onComplete after 1.5 - 1.7 seconds to let everything render nicely
    const timeout = setTimeout(() => {
      onComplete();
    }, 1650);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(timeout);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#03050a] text-accent p-6 font-mono selection:bg-accent/20">
      {/* Scanline CRT style overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none z-10 opacity-70" />

      <div className="w-full max-w-xl rounded-2xl border border-accent/20 bg-black/75 p-6 md:p-8 shadow-[0_0_50px_-10px_rgba(6,182,212,0.3)] space-y-6 relative overflow-hidden">
        {/* Hologram Grid Background */}
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />

        <div className="flex items-center justify-between border-b border-accent/25 pb-4">
          <div className="flex items-center gap-3">
            <span className="h-3 w-3 rounded-full bg-accent animate-ping" />
            <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-accent">
              Sub-Surface OS v4.2.1-SECURE
            </span>
          </div>
          <span className="text-xs text-accent font-bold tabular-nums">{progress}%</span>
        </div>

        {/* Cyber ASCII Art Header */}
        <pre className="text-[7px] md:text-[9px] leading-[1.1] text-cyan-400/80 font-bold select-none overflow-x-auto text-center py-2 border-b border-accent/10">
{`   __  ___ _  _  _ ___ ___ _  _   _  _  _  ____  __
  |  \\/  |/ \\| \\| |_ _/ __| || | | \\| |/ \\|_ _ |/ /
  | |\\/| | o | .\` || |\\__ \\ __ | | .\` | o | ||   < 
  |_|  |_|_n_|_|\\_|___|___/_||_| |_|\\_|_n_|___|_|\\_\\`}
        </pre>

        {/* Simulation terminal printout logs */}
        <div className="space-y-2.5 text-[11px] md:text-xs leading-relaxed min-h-[160px] max-h-[220px] overflow-y-auto pr-2 scrollbar-none font-semibold">
          {bootLogs.map((log, i) => (
            <p
              key={i}
              className={`${
                i === bootLogs.length - 1
                  ? "text-accent animate-pulse font-bold"
                  : "text-emerald-400/90"
              } font-mono animate-fade-in flex items-start gap-2`}
            >
              <span className="text-accent shrink-0">➔</span>
              <span>{log}</span>
            </p>
          ))}
        </div>

        {/* Interactive glowing loading progress bar */}
        <div className="space-y-2">
          <div className="h-1.5 w-full bg-cyan-950/50 rounded-full overflow-hidden border border-accent/15 p-[1px]">
            <div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full transition-all duration-100 shadow-[0_0_10px_#06b6d4]"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[9px] text-accent/65 font-semibold">
            <span className="flex items-center gap-1">
              <Loader2 size={10} className="animate-spin text-accent" />
              SWEEPING SCAN SECTORS...
            </span>
            <span>SECURE SYSTEM BRIDGE ACTIVE</span>
          </div>
        </div>
      </div>
    </div>
  );
}
