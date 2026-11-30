"use client";

import { useState } from "react";

// Sorting and searching a list in the browser, for ListToolbar.
//
//   sorts       [{ id, label, value, descending }], the first is the
//               default. `value(item)` is what to sort by: text (A to Z)
//               or a number (low to high). `descending: true` starts it
//               the other way round, e.g. newest first.
//   searchText  (item) => the text to search in, e.g. name + description.
//
// Tapping the active sort again flips its direction.
//
//   const { shown, searching, toolbar } = useListControls(projects, {
//     sorts: projectSorts,
//     searchText: (project) => `${project.name} ${project.description}`,
//   });
//   <ListToolbar {...toolbar} />
//   <ProjectList projects={shown} />
export default function useListControls(items, { sorts, searchText }) {
  const [sort, setSort] = useState({
    id: sorts[0].id,
    descending: Boolean(sorts[0].descending),
  });
  const [search, setSearch] = useState("");

  function chooseSort(id) {
    if (id === sort.id) {
      setSort({ id, descending: !sort.descending });
    } else {
      const option = sorts.find((option) => option.id === id);
      setSort({ id, descending: Boolean(option.descending) });
    }
  }

  const words = search.trim().toLowerCase();
  const { value } = sorts.find((option) => option.id === sort.id);
  // toSorted makes a sorted copy, so the original list isn't changed.
  const shown = items
    .filter((item) => searchText(item).toLowerCase().includes(words))
    .toSorted((a, b) => compareValues(value(a), value(b), sort.descending));

  return {
    shown,
    // So a list can say "Nothing matches" instead of "No projects yet."
    searching: words !== "",
    toolbar: {
      sorts,
      sort: sort.id,
      descending: sort.descending,
      onSortChange: chooseSort,
      search,
      onSearchChange: setSearch,
    },
  };
}

// Text A to Z (ignoring case) or numbers low to high, or the other way
// round when descending. Missing values (no due date, nobody assigned)
// always go last, whichever way it's sorted.
function compareValues(a, b, descending) {
  const missingA = a === null || a === undefined || a === "";
  const missingB = b === null || b === undefined || b === "";
  if (missingA || missingB) return missingA - missingB;

  const order = typeof a === "number" ? a - b : a.localeCompare(b);
  return descending ? -order : order;
}
