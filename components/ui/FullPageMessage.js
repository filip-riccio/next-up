import styles from "./FullPageMessage.module.css";

// A card in the middle of the whole screen, for pages that aren't part of
// the panels: page not found and something went wrong. `children` are
// the buttons under the message.
export default function FullPageMessage({ title, message, children }) {
  return (
    <main className={styles.page}>
      <div className={`${styles.card} p-6 sm:p-10`}>
        <h1 className={styles.title}>{title}</h1>
        <p className={styles.message}>{message}</p>
        <div className={styles.actions}>{children}</div>
      </div>
    </main>
  );
}
