import * as React from "react";

import { cn } from "@/lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  variant?: "default" | "outline" | "soft" | "success" | "warning";
};

const variants = {
  default: "bg-emerald-950 text-white",
  outline: "border border-stone-200 bg-white text-stone-700",
  soft: "border border-emerald-950/10 bg-emerald-950/5 text-emerald-950",
  success: "border border-green-200 bg-green-50 text-green-800",
  warning: "border border-yellow-200 bg-yellow-50 text-yellow-800",
};

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium", variants[variant], className)} {...props} />;
}