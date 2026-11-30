"use client";

import { useEffect, useRef, useState } from "react";

// For a details panel whose card shrinks when you scroll: while the card
// is open, the first scroll only collapses it, and the list stays put.
// Once that scroll has stopped, the list scrolls as normal.
//
//   const bodyRef = useFirstScrollCollapses(collapsed, () => setCollapsed(true));
//   <Panel bodyRef={bodyRef}>
//
// It returns a ref callback for the panel's scrolling area.
const IDLE_MS = 150; // no scroll events for this long = the scroll has stopped

export default function useFirstScrollCollapses(collapsed, onCollapse) {
  const [body, setBody] = useState(null);
  // The latest values, read inside the listener without re-adding it.
  const collapsedRef = useRef(collapsed);
  const onCollapseRef = useRef(onCollapse);
  useEffect(() => {
    collapsedRef.current = collapsed;
    onCollapseRef.current = onCollapse;
  });

  useEffect(() => {
    if (!body) return;

    let lastTop = body.scrollTop;
    // While held, the list is kept where it was when the scroll started.
    let held = false;
    let heldTop = 0;
    let idleTimer;

    function handleScroll() {
      // The first scroll down with the card open: collapse it, and hold
      // the list until this scroll (and any flick momentum) stops.
      if (!collapsedRef.current && !held && body.scrollTop > lastTop) {
        onCollapseRef.current();
        held = true;
        heldTop = lastTop;
      }

      if (held) {
        body.scrollTop = heldTop;
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => (held = false), IDLE_MS);
      }
      lastTop = body.scrollTop;
    }

    body.addEventListener("scroll", handleScroll);
    return () => {
      clearTimeout(idleTimer);
      body.removeEventListener("scroll", handleScroll);
    };
  }, [body]);

  return setBody;
}
