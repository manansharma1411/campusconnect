import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type BadgeVariant = "default" | "accent" | "subtle" | "warning";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  default:
    "border-white/10 bg-white/[0.05] text-slate-200",
  accent:
    "border-indigo-400/25 bg-indigo-500/15 text-indigo-200",
  subtle:
    "border-white/[0.07] bg-slate-900/70 text-slate-300",
  warning:
    "border-amber-400/25 bg-amber-500/10 text-amber-200",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium tracking-wide backdrop-blur-sm",
        VARIANT_CLASSES[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
