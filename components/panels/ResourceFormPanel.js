import Panel from "./Panel";

// A Panel with the form background, so create/edit panels feel different
// from details panels.
export default function ResourceFormPanel({ title, children }) {
  return (
    <Panel title={title} className="panel-form">
      {children}
    </Panel>
  );
}
