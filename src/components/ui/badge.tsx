import * as React from "react";
import { cn } from "@/lib/utils";

type BadgeProps = React.HTMLAttributes<HTMLSpanElement> & {
  tone?: "blue" | "green" | "amber" | "red" | "gray" | "teal";
};

export function Badge({ className, tone = "gray", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-2 py-1 text-xs font-semibold",
        tone === "blue" && "border-blue-200 bg-blue-50 text-blue-800",
        tone === "green" && "border-emerald-200 bg-emerald-50 text-emerald-800",
        tone === "amber" && "border-amber-200 bg-amber-50 text-amber-800",
        tone === "red" && "border-red-200 bg-red-50 text-red-800",
        tone === "teal" && "border-teal-200 bg-teal-50 text-teal-800",
        tone === "gray" && "border-slate-200 bg-slate-50 text-slate-700",
        className,
      )}
      {...props}
    />
  );
}
