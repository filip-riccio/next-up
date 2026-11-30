"use client";

import { useEffect, useRef, useState } from "react";

// For a details panel whose card shrinks when you scroll: the first scroll
// down collapses the card, and the scroll itself carries on as normal.
// Only down: when the area gets taller and the browser pulls the scroll
// position back, that isn't a scroll down.
//
//   const bodyRef = useCollapseOnScroll(collapsed, () => setCollapsed(true));
//   <Panel bodyRef={bodyRef}>
//
// It returns a ref callback for the panel's scrolling area.
export default function useCollapseOnScroll(collapsed, onCollapse) {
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
    function handleScroll() {
      if (!collapsedRef.current && body.scrollTop > lastTop) {
        onCollapseRef.current();
      }
      lastTop = body.scrollTop;
    }

    body.addEventListener("scroll", handleScroll, { passive: true });
    return () => body.removeEventListener("scroll", handleScroll);
  }, [body]);

  return setBody;
}
