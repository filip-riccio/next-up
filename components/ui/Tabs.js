import Link from "next/link";
import styles from "./Tabs.module.css";

// A row of evenly split tabs, e.g. "Tasks (5) | Milestones (5) | Comments (0)".
// It only draws the tabs. The parent keeps which one is active in state
// (null for none) and shows the matching content. Tapping the open tab
// closes it: onChange(null).
//
// A tab can have `addHref` (and `addLabel` for screen readers): the active
// tab then shows a small blue + beside its name that goes there, e.g. to
// the new task form. A link can't go inside a button, so each tab is a
// small group: the tab button, then the + link.
//
//   tabs: [{ id: "tasks", label: "Tasks", count: 5,
//            addHref: "/projects/1/tasks/new", addLabel: "New task" }, ...]
export default function Tabs({ tabs, active, onChange }) {
  return (
    <div className={styles.tabs} role="tablist">
      {tabs.map((tab) => {
        const selected = tab.id === active;
        return (
          <div
            key={tab.id}
            className={
              selected ? `${styles.tab} ${styles.selected}` : styles.tab
            }
          >
            <button
              type="button"
              role="tab"
              aria-selected={selected}
              className={styles.label}
              onClick={() => onChange(selected ? null : tab.id)}
            >
              {/* Separate spans so only the name can be cut off ("Comm…"),
                  never the count. */}
              <span className={styles.name}>{tab.label}</span>
              {/* A non-breaking space, so the text reads "Tasks (6)" for
                  screen readers and copy-paste, and never splits. */}
              <span className={styles.count}>
                {"\u00a0"}({tab.count})
              </span>
            </button>
            {selected && tab.addHref && (
              <Link
                href={tab.addHref}
                className={styles.add}
                aria-label={tab.addLabel}
                title={tab.addLabel}
              >
                {/* An SVG plus: the "+" character sits off-centre in DM Sans. */}
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </Link>
            )}
          </div>
        );
      })}
    </div>
  );
}
