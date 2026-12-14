import { Target, Library, Repeat, LayoutGrid, ListTodo } from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  /** Label for the mobile tab bar, where width is tight. */
  shortLabel: string;
  icon: typeof Target;
  enabled: boolean;
};

/** Single source of truth for primary navigation — rendered by the desktop
 *  SideNav and the mobile BottomTabBar. */
export const NAV_ITEMS: NavItem[] = [
  { href: "/", label: "Goals", shortLabel: "Goals", icon: Target, enabled: true },
  { href: "/habits", label: "Habits", shortLabel: "Habits", icon: Repeat, enabled: true },
  { href: "/todos", label: "Daily TODOs", shortLabel: "TODOs", icon: ListTodo, enabled: true },
  { href: "/library", label: "Library", shortLabel: "Library", icon: Library, enabled: true },
  { href: "/aggregator", label: "Aggregator", shortLabel: "Feed", icon: LayoutGrid, enabled: false },
];

export function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (!item.enabled) return false;
  if (item.href === "/") return pathname === "/" || pathname.startsWith("/goals");
  return pathname === item.href || pathname.startsWith(item.href + "/");
}
