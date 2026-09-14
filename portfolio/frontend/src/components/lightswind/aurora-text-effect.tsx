import { cn } from "../../lib/utils";

export function AuroraTextEffect({
  text,
  className,
  textClassName,
  fontSize = "3rem",
}: any) {
  return (
    <div className={cn("relative flex", className)}>
      <span
        className={cn(
          "relative z-10 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400",
          textClassName
        )}
        style={{ fontSize }}
      >
        {text}
      </span>
      {/* Glow effect behind */}
      <span
        className={cn(
          "absolute inset-0 z-0 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400 blur-2xl opacity-50 select-none",
          textClassName
        )}
        style={{ fontSize }}
        aria-hidden="true"
      >
        {text}
      </span>
    </div>
  );
}
