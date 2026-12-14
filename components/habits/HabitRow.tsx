"use client";

import { useEffect, useRef, useTransition } from "react";
import { Trash2 } from "lucide-react";
import { StreakChip } from "./StreakChip";
import { HabitStrip, type StripDay } from "./HabitStrip";
import { DayChipPicker } from "./DayChipPicker";
import { deleteHabitAction, setHabitWeekdaysAction } from "@/app/actions/habits";
import type { Task } from "@/lib/schemas";

export function HabitRow({
  task,
  days,
  weekdays,
  current,
  longest,
  goalTitle,
}: {
  task: Task;
  days: StripDay[];
  weekdays: number[];
  current: number;
  longest: number;
  goalTitle?: string;
}) {
  const [pending, startTransition] = useTransition();
  // On phones the 30-day strip scrolls horizontally; start at the newest end.
  const stripRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = stripRef.current;
    if (el) el.scrollLeft = el.scrollWidth;
  }, []);

  // Phones: [title · streaks · delete] / [day picker] / [strip], via order-*.
  // md+: everything on one row in DOM order.
  return (
    <div className="group flex flex-wrap items-center gap-x-3 gap-y-3 rounded-xl border border-border/30 bg-card/40 px-4 py-3 transition-colors hover:bg-card/60 md:flex-nowrap md:gap-4">
      <div className="order-1 min-w-0 flex-1 md:order-none">
        <h3 className="priv truncate text-sm font-medium">{task.title}</h3>
        {goalTitle && (
          <p className="priv mt-0.5 text-[10px] uppercase tracking-[0.14em] text-muted-foreground/70">
            via {goalTitle}
          </p>
        )}
      </div>

      <div className="order-4 basis-full md:order-none md:basis-auto md:shrink-0">
        <DayChipPicker
          value={weekdays}
          onChange={(next) =>
            startTransition(() => setHabitWeekdaysAction(task._id, next))
          }
          disabled={pending}
          size="sm"
        />
      </div>

      <div className="order-2 flex shrink-0 items-center gap-2 md:order-none">
        <StreakChip value={current} label="now" accent />
        <StreakChip value={longest} label="best" />
      </div>

      <div
        ref={stripRef}
        className="order-5 basis-full overflow-x-auto md:order-none md:basis-auto md:shrink-0 md:overflow-visible"
      >
        <HabitStrip taskId={task._id} goalId={task.goal_id} days={days} />
      </div>

      <button
        type="button"
        onClick={() => {
          if (confirm("Delete this habit?"))
            startTransition(() => deleteHabitAction(task._id));
        }}
        disabled={pending}
        title="Delete"
        className="order-3 rounded p-1 md:order-none text-muted-foreground transition-opacity can-hover:opacity-0 can-hover:group-hover:opacity-100 can-hover:group-focus-within:opacity-100 hover:bg-destructive/20 hover:text-destructive"
      >
        <Trash2 className="size-3.5" />
      </button>
    </div>
  );
}
