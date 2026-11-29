import Spinner from "./Spinner";
import styles from "./DetailsCard.module.css";

// The card at the top of a details panel: a big title, an optional
// description, then anything else the panel adds (children).
// `pending` shows a spinner beside the title while an edit is being saved.
// The spinner's slot is always there, so the title is the same width either
// way and never re-wraps when the spinner comes and goes.
export default function DetailsCard({ title, description, pending, children }) {
  return (
    <div className={styles.card}>
      <div className={styles.top}>
        <h2 className={styles.title}>{title}</h2>
        <span className={styles.spinnerSlot}>{pending && <Spinner />}</span>
      </div>
      {description && <p className={styles.description}>{description}</p>}
      {children}
    </div>
  );
}
