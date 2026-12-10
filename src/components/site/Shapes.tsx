// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

export function ConcentricWavePattern({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle
        cx="150"
        cy="150"
        r="80"
        stroke="#59B0A0"
        strokeWidth="1"
        strokeOpacity="0.25"
        strokeDasharray="3 3"
      />
      <circle cx="150" cy="150" r="140" stroke="#52B1E0" strokeWidth="1" strokeOpacity="0.2" />
      <circle cx="150" cy="150" r="200" stroke="#4E427F" strokeWidth="1" strokeOpacity="0.15" />
      <circle cx="150" cy="150" r="260" stroke="#59B0A0" strokeWidth="1" strokeOpacity="0.12" />
      <circle cx="150" cy="150" r="320" stroke="#52B1E0" strokeWidth="1" strokeOpacity="0.08" />
      <circle cx="150" cy="150" r="380" stroke="#4E427F" strokeWidth="1" strokeOpacity="0.05" />

      {/* Subtle topographic contour waves */}
      <path
        d="M -50 220 Q 150 180 350 250 T 650 200"
        stroke="#59B0A0"
        strokeWidth="1"
        strokeOpacity="0.15"
        fill="none"
      />
      <path
        d="M -50 260 Q 150 220 350 290 T 650 240"
        stroke="#52B1E0"
        strokeWidth="1"
        strokeOpacity="0.12"
        fill="none"
      />
      <path
        d="M -50 300 Q 150 260 350 330 T 650 280"
        stroke="#4E427F"
        strokeWidth="1"
        strokeOpacity="0.1"
        fill="none"
      />
    </svg>
  );
}

export function BackgroundShapes() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden select-none">
      {/* Top Left Concentric Pattern */}
      <div className="absolute -top-32 -left-32 w-[600px] h-[600px] opacity-70">
        <ConcentricWavePattern className="w-full h-full" />
      </div>

      {/* Top Right Ambient Glow */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-radial from-[#52B1E0]/10 via-[#59B0A0]/5 to-transparent blur-3xl" />

      {/* Center Subtle Grid Waves */}
      <div className="absolute top-1/3 -right-40 w-[700px] h-[700px] opacity-60 rotate-45">
        <ConcentricWavePattern className="w-full h-full" />
      </div>

      {/* Bottom Left Ambient Glow */}
      <div className="absolute bottom-10 -left-20 w-[450px] h-[450px] rounded-full bg-radial from-[#4E427F]/8 via-[#59B0A0]/5 to-transparent blur-3xl" />
    </div>
  );
}
