"use client";

import { ViewTransition } from "react";
import { PANEL_BACK, PANEL_JUMP } from "./panelMoves";
import PanelBack from "./PanelBack";
import "./panels.css";

// `actions`: buttons on the right of the title row, e.g. New or Edit.
// `header`: anything that stays put above the scrolling area (tabs, etc).
// `overlay`: something laid over the scrolling area, e.g. a ScrollCatcher.
export default function Panel({
  title,
  actions,
  header,
  overlay,
  className,
  children,
}) {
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
        <div className="panel-body-area">
          <div className="panel-body">{children}</div>
          {overlay}
        </div>
      </section>
    </ViewTransition>
  );
}
