// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import logoOptImg from "@/assets/logo-opt.webp";

interface LogoProps {
  variant?: "full-color" | "monochrome-dark" | "monochrome-light";
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export function Logo({ variant = "full-color", className = "", size = "md" }: LogoProps) {
  const sizeClasses = {
    sm: "h-9 md:h-10 w-auto",
    md: "h-12 md:h-14 w-auto",
    lg: "h-16 md:h-20 w-auto",
    xl: "h-22 md:h-28 w-auto",
  };

  const filterClass =
    variant === "monochrome-light"
      ? "brightness-0 invert"
      : variant === "monochrome-dark"
        ? "brightness-0"
        : "";

  return (
    <div className={`inline-flex items-center select-none ${className}`}>
      <img
        src={logoOptImg}
        alt="AI for Good Journalism"
        width={320}
        height={178}
        decoding="async"
        className={`${sizeClasses[size]} object-contain ${filterClass}`}
      />
    </div>
  );
}

export function LogoIcon({
  variant = "full-color",
  className = "h-9 w-auto",
}: {
  variant?: LogoProps["variant"];
  className?: string;
}) {
  const filterClass =
    variant === "monochrome-light"
      ? "brightness-0 invert"
      : variant === "monochrome-dark"
        ? "brightness-0"
        : "";

  return (
    <img
      src={logoOptImg}
      alt="AI for Good Journalism Logo"
      width={320}
      height={178}
      decoding="async"
      className={`${className} object-contain ${filterClass}`}
    />
  );
}
