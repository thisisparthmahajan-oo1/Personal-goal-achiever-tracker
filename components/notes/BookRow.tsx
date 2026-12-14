"use client";

import { useTransition } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { StatusPill } from "./StatusPill";
import { EditableDateCell } from "./EditableDateCell";
import { deleteBookAction } from "@/app/actions/books";
import type { BookEntry } from "@/lib/schemas";
import { cn } from "@/lib/utils";

/** Desktop: one table row per book. */
export function BookRow({ book }: { book: BookEntry }) {
  return (
    <tr className="group border-b border-border/20 transition-colors hover:bg-card/30">
      <td className="px-3 py-2.5">
        <BookTitle book={book} />
      </td>
      <td className="px-3 py-2.5">
        <BookTypeBadge type={book.type} />
      </td>
      <td className="px-3 py-2.5">
        <BookDomains domains={book.domains} />
      </td>
      <td className="px-3 py-2.5">
        <StatusPill id={book._id} status={book.status} />
      </td>
      <td className="px-3 py-2.5">
        <EditableDateCell id={book._id} field="start_date" value={book.start_date} />
      </td>
      <td className="px-3 py-2.5">
        <EditableDateCell id={book._id} field="end_date" value={book.end_date} />
      </td>
      <td className="px-2 py-2.5 text-right">
        <BookDeleteButton book={book} />
      </td>
    </tr>
  );
}

/** Phones: the same fields stacked as a card. */
export function BookCard({ book }: { book: BookEntry }) {
  return (
    <li className="group space-y-2 px-4 py-3">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1 break-words">
          <BookTitle book={book} />
        </div>
        <BookDeleteButton book={book} />
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        <BookTypeBadge type={book.type} />
        <StatusPill id={book._id} status={book.status} />
        <BookDomains domains={book.domains} hideEmpty />
      </div>
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
        <EditableDateCell id={book._id} field="start_date" value={book.start_date} />
        <span>→</span>
        <EditableDateCell id={book._id} field="end_date" value={book.end_date} />
      </div>
    </li>
  );
}

function BookTitle({ book }: { book: BookEntry }) {
  return book.type === "non-fiction" ? (
    <Link
      href={`/library/books/${book._id}`}
      className="priv text-sm text-foreground underline-offset-2 hover:text-primary hover:underline"
    >
      {book.title}
    </Link>
  ) : (
    <span className="priv text-sm text-foreground">{book.title}</span>
  );
}

function BookTypeBadge({ type }: { type: BookEntry["type"] }) {
  return (
    <span
      className={cn(
        "rounded-md border px-2 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em]",
        type === "fiction"
          ? "border-[oklch(0.58_0.12_30)]/35 bg-[oklch(0.58_0.12_30)]/12 text-[oklch(0.82_0.12_30)]"
          : "border-[oklch(0.6_0.14_5)]/35 bg-[oklch(0.6_0.14_5)]/12 text-[oklch(0.82_0.14_5)]"
      )}
    >
      {type}
    </span>
  );
}

function BookDomains({
  domains,
  hideEmpty = false,
}: {
  domains: string[];
  hideEmpty?: boolean;
}) {
  if (domains.length === 0 && hideEmpty) return null;
  return (
    <div className="flex flex-wrap gap-1">
      {domains.map((d, i) => (
        <span
          key={i}
          className="priv rounded-md border border-border/40 bg-muted/30 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.12em] text-muted-foreground"
        >
          {d}
        </span>
      ))}
      {domains.length === 0 && (
        <span className="text-[10px] uppercase tracking-[0.14em] text-muted-foreground/40">
          —
        </span>
      )}
    </div>
  );
}

function BookDeleteButton({ book }: { book: BookEntry }) {
  const [pending, startTransition] = useTransition();
  return (
    <button
      type="button"
      onClick={() => {
        if (confirm(`Delete "${book.title}"?`))
          startTransition(() => deleteBookAction(book._id));
      }}
      disabled={pending}
      className="rounded p-1 text-muted-foreground transition-opacity can-hover:opacity-0 can-hover:group-hover:opacity-100 can-hover:group-focus-within:opacity-100 hover:bg-destructive/20 hover:text-destructive"
      title="Delete"
    >
      <Trash2 className="size-3.5" />
    </button>
  );
}
