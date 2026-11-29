import { ViewTransition } from "react";
import { PANEL_BACK, PANEL_JUMP } from "./panelMoves";
import PanelBack from "./PanelBack";
import "./panels.css";

export default function Panel({ title, header, className, children }) {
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
        </div>
        {header}
        <div className="panel-body">{children}</div>
      </section>
    </ViewTransition>
  );
}
