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
