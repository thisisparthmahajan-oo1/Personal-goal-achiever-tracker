"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "@/lib/utils";

/** Up/down reorder controls for touch devices, where HTML5 drag doesn't work.
 *  Hidden on hover-capable devices — those keep the drag grip. */
export function MoveButtons({
  onUp,
  onDown,
  className,
}: {
  onUp?: () => void;
  onDown?: () => void;
  className?: string;
}) {
  return (
    <div className={cn("flex shrink-0 flex-col can-hover:hidden", className)}>
      <button
        type="button"
        onClick={onUp}
        disabled={!onUp}
        aria-label="Move up"
        className="flex h-6 w-8 items-center justify-center text-muted-foreground/60 active:text-foreground disabled:opacity-25"
      >
        <ChevronUp className="size-4" />
      </button>
      <button
        type="button"
        onClick={onDown}
        disabled={!onDown}
        aria-label="Move down"
        className="flex h-6 w-8 items-center justify-center text-muted-foreground/60 active:text-foreground disabled:opacity-25"
      >
        <ChevronDown className="size-4" />
      </button>
    </div>
  );
}
