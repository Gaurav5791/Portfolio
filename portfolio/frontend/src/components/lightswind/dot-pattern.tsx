import { cn } from "../../lib/utils";

export function DotPattern({
  width = 16,
  height = 16,
  x = 0,
  y = 0,
  cx = 1,
  cy = 1,
  cr = 1,
  className,
  glow = false,
  ...props
}: any) {
  return (
    <div className={cn("absolute inset-0 h-full w-full pointer-events-none", className)} {...props}>
      <svg className="absolute inset-0 h-full w-full" style={{ fill: "rgba(255,255,255,0.05)" }}>
        <defs>
          <pattern id="dot-pattern" width={width} height={height} patternUnits="userSpaceOnUse" x={x} y={y}>
            <circle id="pattern-circle" cx={cx} cy={cy} r={cr} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" strokeWidth={0} fill="url(#dot-pattern)" />
      </svg>
      {glow && (
        <div className="absolute inset-0 bg-[radial-gradient(circle_600px_at_50%_50%,rgba(255,255,255,0.04),transparent)]" />
      )}
    </div>
  );
}
