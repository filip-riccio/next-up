import styles from "./Collapse.module.css";

// Shows or hides its children with a short shrink/grow animation.
// While closed the content is `inert`: it can't be tabbed to or read out.
export default function Collapse({ open, children }) {
  return (
    <div
      className={open ? styles.collapse : `${styles.collapse} ${styles.closed}`}
    >
      <div className={styles.inner} inert={!open}>
        {children}
      </div>
    </div>
  );
}
