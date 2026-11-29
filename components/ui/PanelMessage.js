import { describeError } from "@/lib/api";
import styles from "./PanelMessage.module.css";

// A line of text in place of a panel's content: loading, empty, or (with
// `error`) something that went wrong.
export default function PanelMessage({ error, children }) {
  return (
    <p
      className={error ? styles.error : styles.message}
      role={error ? "alert" : undefined}
    >
      {children}
    </p>
  );
}

// What to show instead of a panel's content while its data loads, or when
// it can't be shown. Returns null once the data is ready.
//
//   loading      "Loading task…"
//   404          "Task not found."
//   `missing`    also "Task not found.": it loaded, but belongs somewhere
//                else (e.g. a task from another project in this URL)
//   other error  the API's message (describeError)
//
//   const status = loadingStatus({ loading, error, what: "task",
//     missing: task?.project.id !== projectId });
//   if (status) return <Panel title="Task Details">{status}</Panel>;
//
// notFound() only works in Server Components, and the data has to load in
// the browser (the token is in sessionStorage), hence a message instead.
export function loadingStatus({ loading, error, missing = false, what }) {
  const notFound = `${what[0].toUpperCase()}${what.slice(1)} not found.`;

  if (loading) return <PanelMessage>Loading {what}…</PanelMessage>;
  if (error?.status === 404)
    return <PanelMessage error>{notFound}</PanelMessage>;
  if (error) return <PanelMessage error>{describeError(error)}</PanelMessage>;
  if (missing) return <PanelMessage error>{notFound}</PanelMessage>;
  return null;
}
