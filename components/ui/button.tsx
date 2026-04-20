import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";

const buttonVariants = {
  default: "bg-emerald-950 text-white shadow-sm hover:bg-emerald-900",
  secondary: "bg-stone-100 text-stone-700 hover:bg-stone-200",
  ghost: "bg-transparent text-stone-700 hover:bg-stone-100",
  outline: "border border-stone-200 bg-white text-stone-700 hover:bg-stone-50",
};

const buttonSizes = {
  default: "h-11 px-5 py-2.5",
  lg: "h-12 px-6 py-3 text-base",
  sm: "h-9 px-4 py-2 text-sm",
  icon: "h-10 w-10",
};

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  asChild?: boolean;
  href?: string;
};

export function Button({ 
  className, 
  variant = "default", 
  size = "default", 
  type = "button",
  href,
  asChild,
  children,
  ...props 
}: ButtonProps) {
  const buttonClass = cn(
    "inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-900/30 disabled:pointer-events-none disabled:opacity-50",
    buttonVariants[variant],
    buttonSizes[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={buttonClass}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={buttonClass}
      {...props}
    >
      {children}
    </button>
  );
}