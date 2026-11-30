"use client";

import { useRef, ViewTransition } from "react";
import { PANEL_BACK, PANEL_JUMP } from "./panelMoves";
import PanelBack from "./PanelBack";
import "./panels.css";

// `actions`: buttons on the right of the title row, e.g. New or Edit.
// `header`: anything that stays put above the scrolling area (tabs, etc).
// `onScrollDown`: called when the scrolling area is scrolled down, e.g. to
// shrink the details card. Only down: when the area gets taller and the
// browser pulls the scroll position back, that isn't a scroll down.
export default function Panel({
  title,
  actions,
  header,
  onScrollDown,
  className,
  children,
}) {
  const lastScrollTop = useRef(0);

  function handleScroll(event) {
    const top = event.currentTarget.scrollTop;
    if (top > lastScrollTop.current) onScrollDown?.();
    lastScrollTop.current = top;
  }

  return (
    // Only animates when the panel is removed by a back or jump navigation.
    // The class names match the ::view-transition-old() rules in the CSS.
    <ViewTransition
      exit={{
        [PANEL_BACK]: "panel-back",
        [PANEL_JUMP]: "panel-jump",
        default: "none",
      }}
      default="none"
    >
      <section className={className ? `panel ${className}` : "panel"}>
        <div className="panel-title">
          <PanelBack />
          {title}
          {actions && <div className="panel-actions">{actions}</div>}
        </div>
        {header}
        <div className="panel-body" onScroll={onScrollDown && handleScroll}>
          {children}
        </div>
      </section>
    </ViewTransition>
  );
}
