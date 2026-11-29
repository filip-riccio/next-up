"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { getPanelMove } from "./panelMoves";
import { getCrumbs } from "@/components/navigation/crumbs";
import "./panels.css";

// The row that panels sit in. It tells the CSS how the last navigation
// moved the panels (data-panel-move), so a new panel only slides in when
// the row actually goes deeper, not when one panel is swapped for another.
export default function PanelArea({ children }) {
  const pathname = usePathname();
  const move = usePanelMove(pathname);
  // One panel per crumb, so this is how many panels are in the row.
  const panelCount = getCrumbs(pathname).length;

  return (
    <div
      className={[
        "panel-area",
        // Full width on phones (no sidebar column), beside the sidebar from md up.
        "col-span-full md:col-[2/-1]",
        // Hide panels pushed off the left, so Tab and screen readers skip
        // them: every panel but the last on phones (max-md), all but the
        // last two from md up. They wait 300ms to hide so they can slide
        // away first.
        "max-md:[&>.panel:nth-last-child(n+2)]:invisible md:[&>.panel:nth-last-child(n+3)]:invisible",
        "max-md:motion-safe:[&>.panel:nth-last-child(n+2)]:[transition-delay:0s,0s,300ms] md:motion-safe:[&>.panel:nth-last-child(n+3)]:[transition-delay:0s,0s,300ms]",
      ].join(" ")}
      data-panel-move={move?.kind}
      style={{
        "--panel-count": panelCount,
        // How far right new panels start: one panel width per level gained,
        // so going two levels deeper slides both in as one row.
        ...(move?.kind === "deeper" && {
          "--enter-offset": `${move.levels * 100}%`,
        }),
      }}
    >
      {children}
    </div>
  );
}

// The move that led to the current pathname. It's worked out during render
// (React's "adjust state when a prop changes" pattern) so the attribute
// lands in the same commit as the new panels. The CSS needs it the moment
// they're inserted.
function usePanelMove(pathname) {
  const [last, setLast] = useState({ pathname, move: null });

  if (last.pathname !== pathname) {
    const next = { pathname, move: getPanelMove(last.pathname, pathname) };
    setLast(next);
    return next.move;
  }

  return last.move;
}
