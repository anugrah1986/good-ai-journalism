// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2025-2026 Konsorsium Good AI

import {
  Users,
  Leaf,
  Compass,
  BookOpen,
  Microscope,
  Sparkles,
  FileText,
  Search,
  GraduationCap,
  Handshake,
  Newspaper,
  MessageCircle,
  Wrench,
  Layers,
} from "lucide-react";

const iconMap = {
  Users,
  Leaf,
  Compass,
  BookOpen,
  Microscope,
  Sparkles,
  FileText,
  Search,
  GraduationCap,
  Handshake,
  Newspaper,
  MessageCircle,
  Wrench,
  Layers,
} as const;

export function DynamicIcon({ name, className = "h-5 w-5" }: { name: string; className?: string }) {
  const IconComp = iconMap[name as keyof typeof iconMap] ?? Sparkles;
  return <IconComp className={className} />;
}
