import styles from "./Tabs.module.css";

// A row of evenly split tabs, e.g. "Tasks (5) | Milestones (5) | Comments (0)".
// It only draws the tabs. The parent keeps which one is active in state
// and shows the matching content.
//
//   tabs: [{ id: "tasks", label: "Tasks", count: 5 }, ...]
export default function Tabs({ tabs, active, onChange }) {
  return (
    <div className={styles.tabs} role="tablist">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          role="tab"
          aria-selected={tab.id === active}
          className={styles.tab}
          onClick={() => onChange(tab.id)}
        >
          {tab.label} ({tab.count})
        </button>
      ))}
    </div>
  );
}
