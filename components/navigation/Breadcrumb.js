"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Breadcrumb.module.css";

// URL words that say what type the next ID is. They aren't pages themselves.
const typeNames = {
  projects: "Project",
  tasks: "Task",
  milestones: "Milestone",
  "checklist-items": "Checklist item",
};

function capitalise(text) {
  return text[0].toUpperCase() + text.slice(1);
}

export default function Breadcrumb() {
  const segments = usePathname().split("/").filter(Boolean);
  const crumbs = [];

  segments.forEach((segment, index) => {
    // Skip type words like "tasks" in /projects/1/tasks/5, but keep the
    // first segment because /tasks is a real page.
    if (index > 0 && typeNames[segment]) return;

    const typeName = typeNames[segments[index - 1]];
    let label;

    if (segment === "new") {
      label = typeName ? `New ${typeName.toLowerCase()}` : "New";
    } else if (typeName) {
      label = `${typeName} ${segment}`;
    } else {
      label = capitalise(segment);
    }

    crumbs.push({ label, href: "/" + segments.slice(0, index + 1).join("/") });
  });

  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
      <ol className={styles.list}>
        {crumbs.map((crumb, index) => (
          <li key={crumb.href} className={styles.item}>
            {index === crumbs.length - 1 ? (
              <span aria-current="page">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className={styles.link}>
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
