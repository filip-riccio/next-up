// URL words that say what type the next ID is. They aren't pages themselves.
const typeNames = {
  projects: "Project",
  tasks: "Task",
  milestones: "Milestone",
  "checklist-items": "Checklist item",
  comments: "Comment",
  team: "Member",
};

// Types that only have an edit panel, so their ID on its own isn't a page.
const noDetailsPage = ["checklist-items", "milestones", "comments"];

function capitalise(text) {
  return text[0].toUpperCase() + text.slice(1);
}

// Turns a pathname into breadcrumb entries. There's one crumb per panel,
// so crumbs.length is also how many panels deep the URL is.
export function getCrumbs(pathname) {
  const segments = pathname.split("/").filter(Boolean);
  const crumbs = [];

  segments.forEach((segment, index) => {
    // Skip type words like "tasks" in /projects/1/tasks/5, but keep the
    // first segment because /tasks is a real page.
    if (index > 0 && typeNames[segment]) return;

    // Skip the ID crumb for types with no details page, e.g. the 9 in
    // .../checklist-items/9/edit, so it doesn't link to a 404.
    // ("new" sits in the same spot but is a real page, so it stays.)
    if (noDetailsPage.includes(segments[index - 1]) && segment !== "new")
      return;

    const typeName = typeNames[segments[index - 1]];
    let label;

    // Edit and create pages are always the last crumb, and the panel title
    // already says what's being edited or made, so the crumb keeps it short.
    if (segment === "edit") {
      label = "Edit";
    } else if (segment === "new") {
      label = "Create";
    } else if (typeName) {
      // Just the type. IDs are long ULIDs, and the panel title and header
      // already say which project or task it is.
      label = typeName;
    } else {
      label = capitalise(segment);
    }

    crumbs.push({ label, href: "/" + segments.slice(0, index + 1).join("/") });
  });

  return crumbs;
}
