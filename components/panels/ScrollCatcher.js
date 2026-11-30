"use client";

import { useRef, useState } from "react";

// An invisible layer over a panel's list that catches the first scroll, so
// it can collapse the details card without the list moving. Phones only
// (it would block mouse hover on desktop).
//
// The layer has its own invisible scroll. A swipe scrolls that instead of
// the list, so nothing fights your finger. The first scroll calls
// `onCatch`. The layer stays while that finger is still down, and goes the
// moment it lifts (any flick momentum is dropped), so the list is free to
// scroll straight away. A flick that has already lifted, or a mouse
// wheel, just collapses the card and the layer goes at once.
//
// A tap can't pass through a layer that catches swipes, so a tap on it is
// handed to whatever is underneath (a task row, a checkbox...).
//
//   <ScrollCatcher active={isPhone && !collapsed} onCatch={collapse} />
export default function ScrollCatcher({ active, onCatch }) {
  // True from the catch until the finger lifts, so the layer outlives
  // `active` going false (the card collapsing) mid-swipe.
  const [lingering, setLingering] = useState(false);
  const fingerDown = useRef(false);

  if (!active && !lingering) return null;

  function handleScroll() {
    if (active && !lingering) {
      onCatch();
      // Only stay if a finger is still on it. A flick that's already
      // lifted gets the list back at once.
      if (fingerDown.current) setLingering(true);
    }
  }

  function handleTouchStart() {
    fingerDown.current = true;
  }

  function handleTouchEnd() {
    fingerDown.current = false;
    setLingering(false);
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
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onTouchCancel={handleTouchEnd}
      onClick={handleClick}
      aria-hidden="true"
    >
      <div className="scroll-catcher-room" />
    </div>
  );
}
