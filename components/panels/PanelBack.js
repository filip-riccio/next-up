"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getCrumbs } from "@/components/navigation/crumbs";
import { panelTransitionTypes } from "./panelMoves";

// The back arrow before a panel's title. It goes up one level (the crumb
// before the current page), which closes the last panel with the same
// slide as the breadcrumbs. Every panel renders it, but panels.css only
// shows it on the last one, the panel it would close. None at the top level.
export default function PanelBack() {
  const pathname = usePathname();
  const parent = getCrumbs(pathname).at(-2);

  if (!parent) return null;

  return (
    <Link
      href={parent.href}
      className="panel-back"
      aria-label={`Back to ${parent.label}`}
      transitionTypes={panelTransitionTypes(pathname, parent.href)}
    >
      {/* A plain chevron. The "‹" character is tiny in DM Sans. */}
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15 18l-6-6 6-6" />
      </svg>
    </Link>
  );
}
