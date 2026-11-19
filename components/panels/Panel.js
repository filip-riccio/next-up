import { ViewTransition } from "react";
import { PANEL_BACK } from "./panelMoves";
import "./panels.css";

export default function Panel({ title, header, className, children }) {
  return (
    // Only animates when the panel is removed by a back navigation.
    // The class name matches the ::view-transition-old() rule in the CSS.
    <ViewTransition
      exit={{
        [PANEL_BACK]: "panel-back",
        default: "none",
      }}
      default="none"
    >
      <section className={className ? `panel ${className}` : "panel"}>
        <div className="panel-title">{title}</div>
        {header}
        <div className="panel-body">{children}</div>
      </section>
    </ViewTransition>
  );
}
