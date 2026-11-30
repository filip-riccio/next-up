"use client";

import styles from "./ListToolbar.module.css";

// The bar above a list: sort buttons on the left, a search box on the
// right. Doesn't sort or search itself; useListControls does that and
// passes these props in. The active sort shows an arrow for its
// direction (up for A to Z / soonest first, down for the reverse), and
// tapping it again flips it. `onUse` (optional) is called when a sort is
// tapped or the search box gets focus, e.g. to collapse the details card.
export default function ListToolbar({
  sorts,
  sort,
  descending,
  onSortChange,
  search,
  onSearchChange,
  searchLabel = "Search",
  onUse,
}) {
  function handleSearchFocus() {
    onUse?.();
    // Phones scroll the whole page so the focused box isn't hidden by the
    // keyboard. If the details card collapses at the same moment, that
    // scroll is worked out before the box moves up, and the page ends up
    // pushed far too high. The app's page never needs scrolling (only the
    // panels scroll), so put it back at the top once the card has finished
    // collapsing, and again when the keyboard has opened.
    setTimeout(() => window.scrollTo(0, 0), 300);
    window.visualViewport?.addEventListener(
      "resize",
      () => window.scrollTo(0, 0),
      { once: true },
    );
  }

  return (
    <div className={styles.toolbar}>
      <div className={styles.sorts} role="group" aria-label="Sort by">
        {sorts.map((option) => {
          const active = option.id === sort;
          return (
            <button
              key={option.id}
              type="button"
              className={styles.sort}
              aria-pressed={active}
              // The arrow is hidden from screen readers, so say it here.
              aria-label={
                active
                  ? `${option.label}, ${descending ? "descending" : "ascending"}`
                  : option.label
              }
              onClick={() => {
                onSortChange(option.id);
                onUse?.();
              }}
            >
              {option.label}
              {active && (
                <svg
                  className={styles.arrow}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {descending ? (
                    <path d="M12 5v14M6 13l6 6 6-6" />
                  ) : (
                    <path d="M12 19V5M6 11l6-6 6 6" />
                  )}
                </svg>
              )}
            </button>
          );
        })}
      </div>

      <input
        type="search"
        className={styles.search}
        placeholder="Search…"
        aria-label={searchLabel}
        value={search}
        onChange={(event) => onSearchChange(event.target.value)}
        onFocus={handleSearchFocus}
      />
    </div>
  );
}
