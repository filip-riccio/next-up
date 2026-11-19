import "./panels.css";

// The row that panels sit in. See panels.css for the layout.
export default function PanelArea({ children }) {
  return <div className="panel-area">{children}</div>;
}
