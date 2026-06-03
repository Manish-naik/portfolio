import React from "react";

interface WaveDividerProps {
  flip?: boolean;
}

export function WaveDivider({ flip = false }: WaveDividerProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none pointer-events-none ${flip ? "rotate-180" : ""} select-none -my-1`}
    >
      <svg
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
        className="relative block w-full h-[48px] text-border/10 fill-current"
      >
        <path
          d="M985.66,92.83C906.67,72,823.78,31,743.84,14.19c-82.26-17.34-168.06-16.33-250.45.39-57.84,11.73-114,31.07-172,41.86A600.21,600.21,0,0,1,0,27.35V120H1200V30.27C1124.4,19,1060.1,112.5,985.66,92.83Z"
          className="opacity-30"
        ></path>
        <path
          d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,42.4V0Z"
          className="opacity-15"
        ></path>
      </svg>
    </div>
  );
}
