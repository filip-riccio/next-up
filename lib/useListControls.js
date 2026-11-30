"use client";

import { useState } from "react";

// Sorting and searching a list in the browser, for ListToolbar.
//
//   sorts       [{ id, label, compare }], the first is the default.
//               `compare(a, b)` is the same as for Array.sort.
//   searchText  (item) => the text to search in, e.g. name + description.
//
//   const { shown, searching, toolbar } = useListControls(projects, {
//     sorts: projectSorts,
//     searchText: (project) => `${project.name} ${project.description}`,
//   });
//   <ListToolbar {...toolbar} />
//   <ProjectList projects={shown} />
export default function useListControls(items, { sorts, searchText }) {
  const [sort, setSort] = useState(sorts[0].id);
  const [search, setSearch] = useState("");

  const words = search.trim().toLowerCase();
  const { compare } = sorts.find((option) => option.id === sort);
  // toSorted makes a sorted copy, so the original list isn't changed.
  const shown = items
    .filter((item) => searchText(item).toLowerCase().includes(words))
    .toSorted(compare);

  return {
    shown,
    // So a list can say "Nothing matches" instead of "No projects yet."
    searching: words !== "",
    toolbar: {
      sorts,
      sort,
      onSortChange: setSort,
      search,
      onSearchChange: setSearch,
    },
  };
}
