"use client";

import styles from "./ListToolbar.module.css";

// The bar above a list: sort buttons on the left, a search box on the
// right. Doesn't sort or search itself; useListControls does that and
// passes these props in.
export default function ListToolbar({
  sorts,
  sort,
  onSortChange,
  search,
  onSearchChange,
  searchLabel = "Search",
}) {
  return (
    <div className={styles.toolbar}>
      <div className={styles.sorts} role="group" aria-label="Sort by">
        <span className={styles.sortLabel}>Sort:</span>
        {sorts.map((option) => (
          <button
            key={option.id}
            type="button"
            className={styles.sort}
            aria-pressed={option.id === sort}
            onClick={() => onSortChange(option.id)}
          >
            {option.label}
          </button>
        ))}
      </div>

      <input
        type="search"
        className={styles.search}
        placeholder="Search…"
        aria-label={searchLabel}
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
      />
    </div>
  );
}
