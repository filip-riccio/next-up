import { getCrumbs } from "@/components/navigation/crumbs";

// View transition types for navigations that remove panels. Links that go
// back pass these to Next (transitionTypes), and Panel.js turns them into
// exit animations.
export const PANEL_BACK = "panel-back";
export const PANEL_JUMP = "panel-jump";

// Works out how going from one URL to another changes the row of panels.
// There's one panel per crumb, so the panels that stay are the crumbs both
// URLs start with.
//
//   "deeper"  panels only added (levels = how many)
//   "back"    one panel removed
//   "jump"    two or more panels removed
//   "swap"    panels removed and added, e.g. task 1 -> task 2
//
// Returns null if nothing changes, or the URLs are in different sections
// (Projects -> Dashboard), which isn't a panel move at all.
export function getPanelMove(fromPathname, toPathname) {
  const before = getCrumbs(fromPathname);
  const after = getCrumbs(toPathname);

  let kept = 0;
  while (
    kept < before.length &&
    kept < after.length &&
    before[kept].href === after[kept].href
  ) {
    kept++;
  }

  const removed = before.length - kept;
  const added = after.length - kept;

  if (kept === 0 || (removed === 0 && added === 0)) return null;
  if (removed === 0) return { kind: "deeper", levels: added };
  if (added === 0) return { kind: removed === 1 ? "back" : "jump" };
  return { kind: "swap" };
}

// The transitionTypes to give a navigation, so leaving panels animate out.
// Undefined for anything that doesn't remove panels.
export function panelTransitionTypes(fromPathname, toPathname) {
  const kind = getPanelMove(fromPathname, toPathname)?.kind;
  if (kind === "back") return [PANEL_BACK];
  if (kind === "jump") return [PANEL_JUMP];
  return undefined;
}
