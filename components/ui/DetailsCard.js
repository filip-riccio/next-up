import Collapse from "./Collapse";
import Spinner from "./Spinner";
import styles from "./DetailsCard.module.css";

// The card at the top of a details panel: a big title, an optional
// description, then anything else the panel adds (children). `below` goes
// under the card, e.g. the project's stat cards.
//
// `pending` shows a spinner beside the title while an edit is being saved.
// The spinner's slot is always there, so the title is the same width either
// way and never re-wraps when the spinner comes and goes.
//
// `collapsed` (while a tab is open) shrinks it all down to the title on one
// line, cut off with "…", plus a chevron that calls `onExpand`.
export default function DetailsCard({
  title,
  description,
  pending,
  collapsed = false,
  onExpand,
  below,
  children,
}) {
  return (
    <>
      <div
        className={
          collapsed ? `${styles.card} ${styles.collapsed}` : styles.card
        }
      >
        <div className={styles.top}>
          <h2 className={styles.title}>{title}</h2>
          <span className={styles.spinnerSlot}>{pending && <Spinner />}</span>
          {collapsed && (
            <button
              type="button"
              className={styles.expand}
              aria-label="Show details"
              title="Show details"
              onClick={onExpand}
            >
              {/* A chevron pointing down, like the back arrow turned. */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M6 9l6 6 6-6" />
              </svg>
            </button>
          )}
        </div>
        <Collapse open={!collapsed}>
          {description && <p className={styles.description}>{description}</p>}
          {children}
        </Collapse>
      </div>
      {below && <Collapse open={!collapsed}>{below}</Collapse>}
    </>
  );
}
