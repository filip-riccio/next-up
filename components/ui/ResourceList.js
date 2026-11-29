import { Children } from "react";
import PanelMessage from "./PanelMessage";
import styles from "./ResourceList.module.css";

// A list of rows. With no rows it shows the `empty` message instead, e.g.
// "No tasks yet.", so panels don't each have to check for an empty list.
export default function ResourceList({ empty, children }) {
  if (Children.count(children) === 0) {
    return <PanelMessage>{empty}</PanelMessage>;
  }

  return <ul className={styles.list}>{children}</ul>;
}
