import * as React from "react"
import { cn } from "../../lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline";
  size?: "default" | "lg";
}

function Badge({ className, variant = "default", size = "default", ...props }: BadgeProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors",
        variant === "default" && "border-transparent bg-zinc-100 text-black hover:bg-zinc-200",
        variant === "outline" && "text-zinc-100 border-zinc-800",
        size === "lg" && "px-4 py-1.5 text-sm",
        className
      )}
      {...props}
    />
  )
}
export { Badge }
