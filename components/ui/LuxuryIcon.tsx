"use client";

import {
  Award,
  BedDouble,
  BellRing,
  Crown,
  Maximize2,
  Sparkles,
  Users,
  Utensils,
  UtensilsCrossed,
  Waves,
  Wifi,
} from "lucide-react";

const iconRegistry = {
  Award,
  BedDouble,
  BellRing,
  Crown,
  Maximize2,
  Sparkles,
  Users,
  Utensils,
  UtensilsCrossed,
  Waves,
  Wifi,
};

interface LuxuryIconProps {
  name: string;
  className?: string;
}

export default function LuxuryIcon({
  name,
  className = "w-5 h-5",
}: LuxuryIconProps) {
  const Icon =
    iconRegistry[name as keyof typeof iconRegistry] ?? Sparkles;
  return <Icon className={className} />;
}
