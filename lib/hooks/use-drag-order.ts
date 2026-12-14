"use client";

import { useState } from "react";

/**
 * Reorderable sibling-id list. Two input methods drive the same `onReorder`:
 *  - native HTML5 drag (desktop) via the onDrag* handler factories
 *  - `mover(id, ±1)` for touch devices, where HTML5 drag isn't usable
 * Local order is optimistic and re-syncs whenever the server ids change.
 */
export function useDragOrder(ids: string[], onReorder: (next: string[]) => void) {
  const [order, setOrder] = useState<string[]>(ids);
  const [draggedId, setDraggedId] = useState<string | null>(null);
  const [overId, setOverId] = useState<string | null>(null);
  // Re-sync to the server order when the id list changes (render-time
  // adjustment rather than an effect, per React's "you might not need an
  // effect" guidance).
  const key = ids.join(",");
  const [syncedKey, setSyncedKey] = useState(key);
  if (syncedKey !== key) {
    setSyncedKey(key);
    setOrder(ids);
  }

  const commit = (next: string[]) => {
    setOrder(next);
    onReorder(next);
  };

  const onDragStart = (id: string) => (e: React.DragEvent) => {
    setDraggedId(id);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", id);
  };

  const onDragOver = (id: string) => (e: React.DragEvent) => {
    if (!draggedId || draggedId === id) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    if (overId !== id) setOverId(id);
  };

  const onDragLeave = (id: string) => () => {
    if (overId === id) setOverId(null);
  };

  const onDragEnd = () => {
    setDraggedId(null);
    setOverId(null);
  };

  const onDrop = (targetId: string) => (e: React.DragEvent) => {
    e.preventDefault();
    const dragged = draggedId;
    onDragEnd();
    if (!dragged || dragged === targetId) return;
    const next = order.filter((id) => id !== dragged);
    next.splice(next.indexOf(targetId), 0, dragged);
    commit(next);
  };

  /** Swap `id` with its neighbour; returns undefined at the list edge so it
   *  can be passed straight to a disabled-when-missing button. */
  const mover = (id: string, delta: -1 | 1): (() => void) | undefined => {
    const from = order.indexOf(id);
    const to = from + delta;
    if (from < 0 || to < 0 || to >= order.length) return undefined;
    return () => {
      const next = [...order];
      [next[from], next[to]] = [next[to], next[from]];
      commit(next);
    };
  };

  return { order, draggedId, overId, onDragStart, onDragOver, onDragLeave, onDrop, onDragEnd, mover };
}
