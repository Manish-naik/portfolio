import React from "react";

export function BioluminescentBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <div className="cyber-sonar-grid" />
      {/* Dynamic drifting bio-bubbles with varied intervals and delays */}
      <div
        className="floating-bio-bubble w-36 h-36 left-[8%] top-[12%]"
        style={{ animationDelay: "0s", animationDuration: "14s" }}
      />
      <div
        className="floating-bio-bubble w-64 h-64 left-[70%] top-[22%]"
        style={{ animationDelay: "2s", animationDuration: "18s" }}
      />
      <div
        className="floating-bio-bubble w-48 h-48 left-[42%] top-[40%]"
        style={{ animationDelay: "5s", animationDuration: "16s" }}
      />
      <div
        className="floating-bio-bubble w-32 h-32 left-[82%] top-[55%]"
        style={{ animationDelay: "1s", animationDuration: "12s" }}
      />
      <div
        className="floating-bio-bubble w-44 h-44 left-[5%] top-[70%]"
        style={{ animationDelay: "7s", animationDuration: "15s" }}
      />
      <div
        className="floating-bio-bubble w-72 h-72 left-[48%] top-[82%]"
        style={{ animationDelay: "4s", animationDuration: "20s" }}
      />
    </div>
  );
}
