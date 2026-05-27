"use client";

import { clsx } from "clsx";
import Link from "next/link";

interface ButtonProps {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gold";
  size?: "sm" | "md" | "lg";
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className,
  type = "button",
  disabled = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium tracking-wider uppercase transition-all duration-300 ease-out";

  const variants = {
    primary:
      "bg-wikka-gold text-white hover:bg-wikka-gold-dark shadow-lg hover:shadow-xl",
    secondary:
      "bg-wikka-green text-white hover:bg-wikka-green-light shadow-lg hover:shadow-xl",
    outline:
      "border-2 border-wikka-gold text-wikka-gold hover:bg-wikka-gold hover:text-white",
    ghost:
      "text-wikka-gold hover:bg-wikka-gold/10",
    gold:
      "gold-gradient text-white hover:opacity-90 shadow-lg hover:shadow-xl",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-base",
  };

  const classes = clsx(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} disabled={disabled}>
      {children}
    </button>
  );
}
