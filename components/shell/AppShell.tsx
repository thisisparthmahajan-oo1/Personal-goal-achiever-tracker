import { SideNav } from "./SideNav";
import { TopBar } from "./TopBar";
import { BottomTabBar } from "./BottomTabBar";
import { getDashboardSummary } from "@/lib/repositories/goals";
import { list as listProfiles } from "@/lib/repositories/profiles";
import { getActiveProfileSlug } from "@/lib/profile";
import type { Profile } from "@/lib/schemas";

export async function AppShell({ children }: { children: React.ReactNode }) {
  let mongoOk = true;
  let activeGoals = 0;
  let avgProgress = 0;
  let goalsList: { _id: string; title: string }[] = [];
  let profiles: Profile[] = [];
  let activeSlug = "personal";
  try {
    [profiles, activeSlug] = await Promise.all([
      listProfiles(),
      getActiveProfileSlug(),
    ]);
  } catch {
    // Profiles collection unavailable — switcher just hides itself.
  }
  try {
    const summary = await getDashboardSummary();
    activeGoals = summary.length;
    avgProgress =
      summary.length === 0
        ? 0
        : Math.round(
            summary.reduce((s, g) => s + g.progress_pct, 0) / summary.length
          );
    goalsList = summary.map((g) => ({ _id: g._id, title: g.title }));
  } catch {
    mongoOk = false;
  }

  return (
    // Mobile (< md): column of top bar / scrolling main / bottom tab bar.
    // Desktop: fixed sidebar + top bar grid.
    <div className="flex h-dvh flex-col md:grid md:grid-cols-[220px_1fr] md:grid-rows-[56px_1fr]">
      <aside className="hidden border-r border-border/30 bg-background/50 backdrop-blur-md md:row-span-2 md:block">
        <SideNav profiles={profiles} activeSlug={activeSlug} />
      </aside>
      <header className="pt-safe shrink-0 border-b border-border/30 bg-background/30 backdrop-blur-md md:pt-0">
        <TopBar
          stats={{ activeGoals, avgProgress, mongoOk }}
          goals={goalsList}
          profiles={profiles}
          activeSlug={activeSlug}
        />
      </header>
      <main className="min-h-0 flex-1 overflow-y-auto overscroll-contain">{children}</main>
      <BottomTabBar />
    </div>
  );
}
