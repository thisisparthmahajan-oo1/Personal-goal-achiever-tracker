"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { NAV_ITEMS, isNavItemActive } from "./nav-items";

/** Mobile primary navigation (below md). Desktop uses SideNav. */
export function BottomTabBar() {
  const pathname = usePathname();
  const items = NAV_ITEMS.filter((i) => i.enabled);
  return (
    <nav className="pb-safe border-t border-border/30 bg-background/70 backdrop-blur-xl md:hidden">
      <ul className="grid h-14" style={{ gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
        {items.map((item) => {
          const Icon = item.icon;
          const active = isNavItemActive(item, pathname);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-full flex-col items-center justify-center gap-1 text-[10px] uppercase tracking-[0.12em] transition-colors",
                  active ? "text-primary" : "text-muted-foreground active:text-foreground"
                )}
              >
                {active && (
                  <span
                    className="absolute top-0 h-0.5 w-8 rounded-full bg-primary"
                    style={{ boxShadow: "0 0 8px oklch(0.66 0.22 285)" }}
                  />
                )}
                <Icon className="size-5" />
                <span>{item.shortLabel}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
