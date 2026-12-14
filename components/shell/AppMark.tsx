import { cn } from "@/lib/utils";

/** The gradient "T" logo square. Mirrored as a PNG in lib/brand/app-mark.tsx. */
export function AppMark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "relative size-7 shrink-0 rounded-md bg-gradient-to-br from-primary to-[oklch(0.74_0.14_175)] shadow-[0_0_20px_oklch(0.66_0.22_285/0.5)]",
        className
      )}
    >
      <div className="absolute inset-0 flex items-center justify-center text-[12px] font-bold text-white">
        T
      </div>
    </div>
  );
}
