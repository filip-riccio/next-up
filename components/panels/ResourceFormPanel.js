import Panel from "./Panel";

// The panel every create/edit form sits in. Looks like any other panel;
// it's its own component so all form panels change together if needed.
export default function ResourceFormPanel({ title, children }) {
  return <Panel title={title}>{children}</Panel>;
}
