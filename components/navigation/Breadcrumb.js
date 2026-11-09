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

// Types that only have an edit panel, so their ID on its own isn't a page.
const noDetailsPage = ["checklist-items"];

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

    // Skip the ID crumb for types with no details page, e.g. the 9 in
    // .../checklist-items/9/edit, so it doesn't link to a 404.
    if (noDetailsPage.includes(segments[index - 1])) return;

    const typeName = typeNames[segments[index - 1]];
    let label;

    if (segment === "edit" && noDetailsPage.includes(segments[index - 2])) {
      label = `Edit ${typeNames[segments[index - 2]].toLowerCase()}`;
    } else if (segment === "new") {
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
