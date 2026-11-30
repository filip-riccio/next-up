"use client";

import { useRef, useState } from "react";

// An invisible layer over a panel's list that catches the first scroll, so
// it can collapse the details card without the list moving. Phones only
// (it would block mouse hover on desktop).
//
// The layer has its own invisible scroll. A swipe scrolls that instead of
// the list, so nothing fights your finger. The first scroll calls
// `onCatch`. The layer stays until that scroll (and any flick momentum)
// has stopped, then goes, and the list scrolls as normal.
//
// A tap can't pass through a layer that catches swipes, so a tap on it is
// handed to whatever is underneath (a task row, a checkbox...).
//
//   <ScrollCatcher active={isPhone && !collapsed} onCatch={collapse} />
const IDLE_MS = 150; // no scroll events for this long = the scroll has stopped

export default function ScrollCatcher({ active, onCatch }) {
  // True from the catch until the scroll stops, so the layer outlives
  // `active` going false (the card collapsing) mid-swipe.
  const [lingering, setLingering] = useState(false);
  const idleTimer = useRef(null);

  if (!active && !lingering) return null;

  function handleScroll() {
    if (!lingering) {
      setLingering(true);
      onCatch();
    }
    clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => setLingering(false), IDLE_MS);
  }

  function handleClick(event) {
    // Look under the layer, and click that instead.
    const layer = event.currentTarget;
    layer.style.pointerEvents = "none";
    const below = document.elementFromPoint(event.clientX, event.clientY);
    layer.style.pointerEvents = "";
    below?.click();
  }

  return (
    <div
      className="scroll-catcher"
      onScroll={handleScroll}
      onClick={handleClick}
      aria-hidden="true"
    >
      <div className="scroll-catcher-room" />
    </div>
  );
}
