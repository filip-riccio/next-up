"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { getPanelMove } from "./panelMoves";
import "./panels.css";

// The row that panels sit in. It tells the CSS how the last navigation
// moved the panels (data-panel-move), so a new panel only slides in when
// the row actually goes deeper, not when one panel is swapped for another.
export default function PanelArea({ children }) {
  const pathname = usePathname();
  const move = usePanelMove(pathname);

  return (
    <div
      // Full width on phones (no sidebar column), beside the sidebar from md up.
      className="panel-area col-span-full md:col-[2/-1]"
      data-panel-move={move?.kind}
      // How far right new panels start: one panel width per level gained,
      // so going two levels deeper slides both in as one row.
      style={
        move?.kind === "deeper"
          ? { "--enter-offset": `${move.levels * 100}%` }
          : undefined
      }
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
