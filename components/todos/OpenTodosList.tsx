"use client";

import { useTransition } from "react";
import { GripVertical } from "lucide-react";
import { TodoRow } from "@/components/todos/TodoRow";
import { MoveButtons } from "@/components/motion/MoveButtons";
import { useDragOrder } from "@/lib/hooks/use-drag-order";
import { reorderTodosAction } from "@/app/actions/todos";
import type { Todo } from "@/lib/schemas";
import { cn } from "@/lib/utils";

type Item = {
  todo: Todo;
  sourceMeeting: { id: string; title: string } | null;
};

export function OpenTodosList({ items }: { items: Item[] }) {
  const [, startTransition] = useTransition();
  const drag = useDragOrder(
    items.map((i) => i.todo._id),
    (next) => startTransition(() => reorderTodosAction(next))
  );
  const byId = new Map(items.map((i) => [i.todo._id, i] as const));

  return (
    <div className="space-y-2">
      {drag.order.map((id) => {
        const item = byId.get(id);
        if (!item) return null;
        const isDragging = drag.draggedId === id;
        const isOver = drag.overId === id;
        return (
          <div
            key={id}
            draggable
            onDragStart={drag.onDragStart(id)}
            onDragOver={drag.onDragOver(id)}
            onDragLeave={drag.onDragLeave(id)}
            onDrop={drag.onDrop(id)}
            onDragEnd={drag.onDragEnd}
            className={cn(
              "group/drag relative flex items-stretch gap-1 transition-opacity",
              isDragging && "opacity-40",
              isOver &&
                "before:absolute before:-top-1 before:left-8 before:right-0 before:h-0.5 before:rounded-full before:bg-primary"
            )}
          >
            <div
              className="hidden shrink-0 cursor-grab items-center pl-1 pr-0.5 text-muted-foreground/40 opacity-0 transition-opacity group-hover/drag:opacity-100 active:cursor-grabbing can-hover:flex"
              title="Drag to reorder"
              aria-hidden
            >
              <GripVertical className="size-4" />
            </div>
            <MoveButtons
              className="justify-center"
              onUp={drag.mover(id, -1)}
              onDown={drag.mover(id, 1)}
            />
            <div className="min-w-0 flex-1">
              <TodoRow todo={item.todo} sourceMeeting={item.sourceMeeting} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
