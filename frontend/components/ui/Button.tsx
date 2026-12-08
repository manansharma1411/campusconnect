import type { ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

interface ActionButtonProps extends BaseButtonProps {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  onClick?: () => void;
  disabled?: boolean;
  "aria-label"?: string;
}

interface LinkButtonProps extends BaseButtonProps {
  href: string;
  onClick?: () => void;
  "aria-label"?: string;
}

export type ButtonProps = ActionButtonProps | LinkButtonProps;

const VARIANT_STYLES: Record<ButtonVariant, string> = {
  primary:
    "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-[0_0_24px_-6px_rgba(99,102,241,0.65)] hover:from-indigo-400 hover:to-violet-400 hover:shadow-[0_0_28px_-4px_rgba(139,92,246,0.75)] border border-indigo-400/30",
  secondary:
    "border border-white/12 bg-white/[0.04] text-slate-100 backdrop-blur-md hover:border-white/25 hover:bg-white/[0.08]",
  ghost:
    "border border-transparent text-slate-300 hover:bg-white/[0.05] hover:text-white",
};

const SIZE_STYLES: Record<ButtonSize, string> = {
  sm: "h-9 px-3.5 text-xs rounded-lg",
  md: "h-10.5 px-5 text-sm rounded-xl",
  lg: "h-12 px-6 text-sm sm:text-base rounded-xl",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 font-medium transition-all duration-200 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#060913] disabled:pointer-events-none disabled:opacity-50",
    VARIANT_STYLES[variant],
    SIZE_STYLES[size],
    className
  );

  if ("href" in props && props.href !== undefined) {
    return (
      <Link
        href={props.href}
        onClick={props.onClick}
        aria-label={props["aria-label"]}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      onClick={props.onClick}
      disabled={props.disabled}
      aria-label={props["aria-label"]}
      className={classes}
    >
      {children}
    </button>
  );
}
