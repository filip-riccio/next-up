"use client";

import { useEffect, useState } from "react";
import usePanelNavigate from "@/components/panels/usePanelNavigate";
import ConfirmDialog from "./ConfirmDialog";

// Asks "Discard changes?" before leaving a form that has unsaved changes.
// ResourceForm renders it, with `active` true while the fields differ from
// how they started (and nothing is saving).
//
// The App Router has no way to block a navigation, so instead this catches
// clicks on any link in the app (Back arrow, crumbs, sidebar, Cancel, rows)
// before the link itself sees them, and only follows the link if you pick
// Discard. Closing or reloading the tab gets the browser's own warning.
// The phone's back gesture isn't covered.
export default function LeaveGuard({ active }) {
  const [leavingTo, setLeavingTo] = useState(null);
  const goTo = usePanelNavigate();

  useEffect(() => {
    if (!active) return;

    function handleClick(event) {
      const link = event.target.closest("a[href]");
      if (!link) return;
      // Let new-tab clicks and links out of the app through.
      if (
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.button !== 0
      )
        return;
      if (link.target === "_blank" || link.origin !== location.origin) return;

      // Stop the link (and Next's Link) from navigating, and ask first.
      event.preventDefault();
      event.stopPropagation();
      setLeavingTo(link.pathname + link.search);
    }

    function handleUnload(event) {
      event.preventDefault();
    }

    // Capture phase, so this runs before React's own click handlers.
    document.addEventListener("click", handleClick, true);
    window.addEventListener("beforeunload", handleUnload);
    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("beforeunload", handleUnload);
    };
  }, [active]);

  function discard() {
    const href = leavingTo;
    setLeavingTo(null);
    goTo(href);
  }

  return (
    <ConfirmDialog
      open={leavingTo !== null}
      title="Discard changes?"
      message="You have changes that haven't been saved."
      cancelLabel="Keep editing"
      confirmLabel="Discard"
      onConfirm={discard}
      onCancel={() => setLeavingTo(null)}
    />
  );
}
